import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { uploadVideo } from '../store/slices/videoSlice';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVideo, 
  faStop, 
  faPlay, 
  faTimes, 
  faSave,
  faDesktop,
  faUser,
  faMicrophone,
  faMicrophoneSlash
} from '@fortawesome/free-solid-svg-icons';

const VideoRecorderPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.videos);
  
  const [recording, setRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [privacy, setPrivacy] = useState('private');
  const [recordingMode, setRecordingMode] = useState('screen+camera'); // 'screen', 'camera', 'screen+camera'
  const [audioEnabled, setAudioEnabled] = useState(true);
  
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    try {
      const constraints = {
        audio: audioEnabled ? {
          echoCancellation: true,
          noiseSuppression: true
        } : false,
        video: false
      };

      let screenStream = null;
      let cameraStream = null;

      // Get screen capture
      if (recordingMode === 'screen' || recordingMode === 'screen+camera') {
        screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: { mediaSource: 'screen' },
          audio: false
        });
      }

      // Get camera
      if (recordingMode === 'camera' || recordingMode === 'screen+camera') {
        cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false
        });
      }

      // Combine streams
      const streams = [];
      if (screenStream) streams.push(screenStream);
      if (cameraStream) streams.push(cameraStream);
      
      let audioStream = null;
      if (audioEnabled) {
        audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streams.push(audioStream);
      }

      const combinedStream = new MediaStream();
      streams.forEach(stream => {
        stream.getTracks().forEach(track => combinedStream.addTrack(track));
      });

      streamRef.current = combinedStream;

      // Display preview
      if (videoRef.current) {
        videoRef.current.srcObject = combinedStream;
      }

      // Setup MediaRecorder
      const options = {
        mimeType: 'video/webm;codecs=vp8,opus'
      };

      if (!MediaRecorder.isTypeSupported(options.mimeType)) {
        options.mimeType = 'video/webm';
        if (!MediaRecorder.isTypeSupported(options.mimeType)) {
          options.mimeType = '';
        }
      }

      const mediaRecorder = new MediaRecorder(combinedStream, options);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedBlob(blob);
        
        // Stop all tracks
        if (screenStream) screenStream.getTracks().forEach(track => track.stop());
        if (cameraStream) cameraStream.getTracks().forEach(track => track.stop());
        if (audioStream) audioStream.getTracks().forEach(track => track.stop());
        
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
      };

      mediaRecorder.start();
      setRecording(true);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('Error starting recording:', error);
      toast.error('Failed to start recording. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  const cancelRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      chunksRef.current = [];
      setRecordedBlob(null);
      setRecordingTime(0);
      
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    } else if (recordedBlob) {
      setRecordedBlob(null);
      setRecordingTime(0);
    }
  };

  const handleSave = async () => {
    if (!recordedBlob || !videoTitle.trim()) {
      toast.error('Please provide a title for your video');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('video', recordedBlob, `${videoTitle}.webm`);
      formData.append('title', videoTitle);
      formData.append('description', videoDescription);
      formData.append('privacy', privacy);
      formData.append('duration', recordingTime.toString());

      await dispatch(uploadVideo(formData)).unwrap();
      toast.success('Video uploaded successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error || 'Failed to upload video');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-3xl font-bold text-black dark:text-white mb-6">
              New Recording
            </h1>

            {/* Recording Mode Selection */}
            {!recording && !recordedBlob && (
              <div className="card mb-6">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                  Recording Mode
                </h2>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <button
                    onClick={() => setRecordingMode('screen')}
                    className={`p-4 border-2 transition-colors ${
                      recordingMode === 'screen'
                        ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                        : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FontAwesomeIcon icon={faDesktop} className="text-2xl mb-2" />
                    <div className="font-medium">Screen</div>
                  </button>
                  <button
                    onClick={() => setRecordingMode('camera')}
                    className={`p-4 border-2 transition-colors ${
                      recordingMode === 'camera'
                        ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                        : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FontAwesomeIcon icon={faUser} className="text-2xl mb-2" />
                    <div className="font-medium">Camera</div>
                  </button>
                  <button
                    onClick={() => setRecordingMode('screen+camera')}
                    className={`p-4 border-2 transition-colors ${
                      recordingMode === 'screen+camera'
                        ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                        : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FontAwesomeIcon icon={faVideo} className="text-2xl mb-2" />
                    <div className="font-medium">Both</div>
                  </button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setAudioEnabled(!audioEnabled)}
                    className={`p-2 border-2 transition-colors ${
                      audioEnabled
                        ? 'border-black dark:border-white bg-black dark:bg-white text-white dark:text-black'
                        : 'border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <FontAwesomeIcon icon={audioEnabled ? faMicrophone : faMicrophoneSlash} />
                  </button>
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {audioEnabled ? 'Audio enabled' : 'Audio disabled'}
                  </span>
                </div>
              </div>
            )}

            {/* Video Preview */}
            <div className="card mb-6">
              <div className="relative aspect-video bg-black overflow-hidden">
                {recordedBlob ? (
                  <video
                    ref={videoRef}
                    src={URL.createObjectURL(recordedBlob)}
                    controls
                    className="w-full h-full"
                  />
                ) : (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-full"
                  />
                )}
                
                {recording && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 flex items-center space-x-2">
                    <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                    <span className="font-medium">{formatTime(recordingTime)}</span>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-center space-x-4 mt-6">
                {!recording && !recordedBlob && (
                  <button
                    onClick={startRecording}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faPlay} />
                    <span>Start Recording</span>
                  </button>
                )}
                
                {recording && (
                  <button
                    onClick={stopRecording}
                    className="btn-primary flex items-center space-x-2 bg-red-500 hover:bg-red-600"
                  >
                    <FontAwesomeIcon icon={faStop} />
                    <span>Stop Recording</span>
                  </button>
                )}
                
                {(recording || recordedBlob) && (
                  <button
                    onClick={cancelRecording}
                    className="btn-outline flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faTimes} />
                    <span>Cancel</span>
                  </button>
                )}
              </div>
            </div>

            {/* Video Details Form */}
            {recordedBlob && (
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                  Video Details
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={videoTitle}
                      onChange={(e) => setVideoTitle(e.target.value)}
                      placeholder="Enter video title"
                      className="input-field"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={videoDescription}
                      onChange={(e) => setVideoDescription(e.target.value)}
                      placeholder="Enter video description"
                      rows="4"
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Privacy
                    </label>
                    <select
                      value={privacy}
                      onChange={(e) => setPrivacy(e.target.value)}
                      className="input-field"
                    >
                      <option value="private">Private</option>
                      <option value="unlisted">Unlisted</option>
                      <option value="public">Public</option>
                    </select>
                  </div>
                  
                  <button
                    onClick={handleSave}
                    disabled={isLoading || !videoTitle.trim()}
                    className="btn-primary w-full flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <span className="loader"></span>
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faSave} />
                        <span>Save Video</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default VideoRecorderPage;
