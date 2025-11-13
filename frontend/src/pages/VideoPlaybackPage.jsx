import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVideo, addComment } from '../store/slices/videoSlice';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlay, 
  faPause, 
  faVolumeUp, 
  faVolumeMute,
  faExpand,
  faShare,
  faCopy,
  faArrowLeft,
  faPaperPlane,
  faDownload
} from '@fortawesome/free-solid-svg-icons';

const VideoPlaybackPage = () => {
  const { videoId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentVideo, isLoading } = useSelector((state) => state.videos);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  
  const [comment, setComment] = useState('');
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  
  const videoRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    dispatch(fetchVideo(videoId));
  }, [dispatch, videoId]);

  useEffect(() => {
    if (currentVideo && videoRef.current) {
      const video = videoRef.current;
      
      const updateTime = () => setCurrentTime(video.currentTime);
      const updateDuration = () => setDuration(video.duration);
      
      video.addEventListener('timeupdate', updateTime);
      video.addEventListener('loadedmetadata', updateDuration);
      
      return () => {
        video.removeEventListener('timeupdate', updateTime);
        video.removeEventListener('loadedmetadata', updateDuration);
      };
    }
  }, [currentVideo]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (playing) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setMuted(newVolume === 0);
    }
  };

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !muted;
      setMuted(!muted);
    }
  };

  const handleProgressClick = (e) => {
    if (videoRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = percent * duration;
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const handleSpeedChange = (speed) => {
    setPlaybackRate(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  };

  const handleCopyLink = () => {
    const link = window.location.href;
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard!');
  };

  const handleDownload = async () => {
    try {
      if (!currentVideo || !currentVideo.url) {
        toast.error('Video URL not available');
        return;
      }
      
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const videoUrl = currentVideo.url.startsWith('http') 
        ? currentVideo.url 
        : `${API_URL.replace('/api', '')}${currentVideo.url}`;
      
      // Create a temporary link and trigger download
      const link = document.createElement('a');
      link.href = videoUrl;
      link.download = `${currentVideo.title || 'video'}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast.success('Download started');
    } catch (error) {
      toast.error('Failed to download video');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    if (!isAuthenticated) {
      toast.error('Please login to comment');
      navigate('/login');
      return;
    }
    
    try {
      await dispatch(addComment({ videoId, text: comment })).unwrap();
      setComment('');
      toast.success('Comment added successfully');
    } catch (error) {
      toast.error(error || 'Failed to add comment');
    }
  };

  const formatTime = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }

  if (!currentVideo) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-black dark:text-white mb-4">
            Video not found
          </h1>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const videoUrl = currentVideo.url.startsWith('http') 
    ? currentVideo.url 
    : `${API_URL.replace('/api', '')}${currentVideo.url}`;

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 px-4 py-4 sticky top-0 bg-white dark:bg-black z-50">
        <div className="container mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-black dark:text-white hover:opacity-70"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            <span>Back</span>
          </button>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handleCopyLink}
              className="btn-outline flex items-center space-x-2"
            >
              <FontAwesomeIcon icon={faShare} />
              <span>Share</span>
            </button>
            {isAuthenticated && (
              <>
                <button
                  onClick={handleDownload}
                  className="btn-outline flex items-center space-x-2"
                >
                  <FontAwesomeIcon icon={faDownload} />
                  <span>Download</span>
                </button>
                <Link to="/dashboard" className="btn-secondary">
                  Dashboard
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Video Section */}
          <div className="lg:col-span-2">
            {/* Video Player */}
            <div className="relative aspect-video bg-black mb-6 rounded overflow-hidden">
              <video
                ref={videoRef}
                src={videoUrl}
                className="w-full h-full"
                onClick={handlePlayPause}
              />
              
              {/* Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                {/* Progress Bar */}
                <div
                  ref={progressRef}
                  onClick={handleProgressClick}
                  className="w-full h-2 bg-white/30 rounded-full mb-4 cursor-pointer"
                >
                  <div
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                
                {/* Controls */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handlePlayPause}
                    className="text-white hover:opacity-70"
                  >
                    <FontAwesomeIcon icon={playing ? faPause : faPlay} className="text-xl" />
                  </button>
                  
                  <div className="flex items-center space-x-2 flex-1">
                    <button
                      onClick={handleMute}
                      className="text-white hover:opacity-70"
                    >
                      <FontAwesomeIcon icon={muted ? faVolumeMute : faVolumeUp} />
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={muted ? 0 : volume}
                      onChange={handleVolumeChange}
                      className="flex-1"
                    />
                  </div>
                  
                  <span className="text-white text-sm">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <select
                      value={playbackRate}
                      onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
                      className="bg-black/50 text-white px-2 py-1 rounded border border-white/30"
                    >
                      <option value="0.5">0.5x</option>
                      <option value="0.75">0.75x</option>
                      <option value="1">1x</option>
                      <option value="1.25">1.25x</option>
                      <option value="1.5">1.5x</option>
                      <option value="2">2x</option>
                    </select>
                    
                    <button
                      onClick={handleFullscreen}
                      className="text-white hover:opacity-70"
                    >
                      <FontAwesomeIcon icon={faExpand} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Video Info */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                {currentVideo.title}
              </h1>
              <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400 mb-4">
                <span>{currentVideo.views || 0} views</span>
                <span>•</span>
                <span>{new Date(currentVideo.createdAt).toLocaleDateString()}</span>
              </div>
              {currentVideo.description && (
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {currentVideo.description}
                </p>
              )}
            </div>
            
            {/* Comments Section */}
            <div>
              <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                Comments ({currentVideo.comments?.length || 0})
              </h2>
              
              {isAuthenticated ? (
                <form onSubmit={handleCommentSubmit} className="mb-6">
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Add a comment..."
                      className="input-field flex-1"
                    />
                    <button type="submit" className="btn-primary p-3">
                      <FontAwesomeIcon icon={faPaperPlane} />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-900 rounded">
                  <p className="text-gray-700 dark:text-gray-300 mb-2">
                    Please <Link to="/login" className="text-black dark:text-white underline">login</Link> to comment
                  </p>
                </div>
              )}
              
              <div className="space-y-4">
                {currentVideo.comments && currentVideo.comments.length > 0 ? (
                  currentVideo.comments.map((comment, index) => (
                    <div key={index} className="card">
                      <div className="flex items-start space-x-3">
                        <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-semibold">
                          {comment.user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-semibold text-black dark:text-white">
                              {comment.user?.name || 'Anonymous'}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(comment.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600 dark:text-gray-400">
                    No comments yet. Be the first to comment!
                  </p>
                )}
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div>
            <div className="card mb-6">
              <h3 className="font-semibold text-black dark:text-white mb-4">
                Video Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Duration:</span>
                  <span className="text-black dark:text-white">
                    {formatTime(currentVideo.duration || 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Privacy:</span>
                  <span className="text-black dark:text-white capitalize">
                    {currentVideo.privacy}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Uploaded:</span>
                  <span className="text-black dark:text-white">
                    {new Date(currentVideo.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
            
            {currentVideo.owner && (
              <div className="card">
                <h3 className="font-semibold text-black dark:text-white mb-4">
                  Creator
                </h3>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-semibold">
                    {currentVideo.owner.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="font-medium text-black dark:text-white">
                      {currentVideo.owner.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {currentVideo.owner.email}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlaybackPage;
