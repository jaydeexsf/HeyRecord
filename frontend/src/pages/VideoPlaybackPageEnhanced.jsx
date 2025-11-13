import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { fetchVideo, addComment } from '../store/slices/videoSlice';
import { generateDummyVideoAI, generateDummyReactions, generateDummyVideos } from '../utils/dummyData';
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
  faDownload,
  faThumbsUp,
  faHeart,
  faFire,
  faHands,
  faComments,
  faEye,
  faCalendar,
  faUser,
  faTag,
  faFolder,
  faEdit,
  faTrash,
  faCog,
  faQrcode,
  faLink,
  faLanguage,
  faChevronDown,
  faChevronUp,
  faAt,
  faPin,
  faCheckCircle,
  faTimes
} from '@fortawesome/free-solid-svg-icons';

const VideoPlaybackPageEnhanced = () => {
  const { videoId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentVideo, isLoading } = useSelector((state) => state.videos);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  
  // Video player state
  const [comment, setComment] = useState('');
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showChapters, setShowChapters] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  
  // AI features state
  const [aiData, setAiData] = useState(null);
  const [reactions, setReactions] = useState([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [showCreatorTools, setShowCreatorTools] = useState(false);
  const [visibility, setVisibility] = useState('public');
  const [embedParams, setEmbedParams] = useState({
    autoplay: false,
    muted: false,
    hideOwner: false,
    hideShare: false,
    hideTitle: false,
    startTime: 0,
    loop: false
  });
  
  // Comments state
  const [comments, setComments] = useState([]);
  const [pinnedComments, setPinnedComments] = useState([]);
  const [showComments, setShowComments] = useState(true);
  
  // Recommended videos
  const [recommendedVideos, setRecommendedVideos] = useState([]);
  
  const videoRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    dispatch(fetchVideo(videoId));
    fetchVideoAI();
    fetchReactions();
    fetchComments();
    fetchRecommendedVideos();
  }, [dispatch, videoId]);

  useEffect(() => {
    if (currentVideo && videoRef.current) {
      const video = videoRef.current;
      
      const updateTime = () => setCurrentTime(video.currentTime);
      const updateDuration = () => setDuration(video.duration);
      
      video.addEventListener('timeupdate', updateTime);
      video.addEventListener('loadedmetadata', updateDuration);
      video.addEventListener('play', () => setPlaying(true));
      video.addEventListener('pause', () => setPlaying(false));
      video.addEventListener('ended', () => setPlaying(false));
      
      return () => {
        video.removeEventListener('timeupdate', updateTime);
        video.removeEventListener('loadedmetadata', updateDuration);
        video.removeEventListener('play', () => setPlaying(true));
        video.removeEventListener('pause', () => setPlaying(false));
        video.removeEventListener('ended', () => setPlaying(false));
      };
    }
  }, [currentVideo]);

  const fetchVideoAI = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/${videoId}/ai`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setAiData(response.data.ai);
      }
    } catch (error) {
      // Use dummy data
      setAiData(generateDummyVideoAI(videoId));
    }
  };

  const fetchReactions = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/${videoId}/reactions`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setReactions(response.data.reactions);
      }
    } catch (error) {
      // Use dummy data
      setReactions(generateDummyReactions(videoId));
    }
  };

  const fetchComments = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/${videoId}/comments`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setComments(response.data.comments || []);
        setPinnedComments(response.data.pinnedComments || []);
      }
    } catch (error) {
      // Use dummy data
      setComments([
        {
          id: 1,
          text: 'Great video! Very helpful.',
          user: { name: 'John Doe', email: 'john@example.com' },
          timestamp: 30,
          createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          replies: []
        },
        {
          id: 2,
          text: 'This is exactly what I needed!',
          user: { name: 'Jane Smith', email: 'jane@example.com' },
          timestamp: 90,
          createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          replies: []
        }
      ]);
    }
  };

  const fetchRecommendedVideos = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/${videoId}/recommended`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setRecommendedVideos(response.data.videos);
      }
    } catch (error) {
      // Use dummy data
      setRecommendedVideos(generateDummyVideos(5));
    }
  };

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

  const handleChapterClick = (startTime) => {
    if (videoRef.current) {
      videoRef.current.currentTime = startTime;
      setPlaying(true);
      videoRef.current.play();
    }
  };

  const handleTranscriptClick = (startTime) => {
    if (videoRef.current) {
      videoRef.current.currentTime = startTime;
      setPlaying(true);
      videoRef.current.play();
    }
  };

  const handleReaction = async (type) => {
    if (!isAuthenticated) {
      toast.error('Please login to react');
      navigate('/login');
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.post(`${API_URL}/videos/${videoId}/reactions`, { type }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReactions(reactions.map(r => 
        r.type === type 
          ? { ...r, count: r.userReacted ? r.count - 1 : r.count + 1, userReacted: !r.userReacted }
          : r
      ));
    } catch (error) {
      // Simulate success in demo mode
      setReactions(reactions.map(r => 
        r.type === type 
          ? { ...r, count: r.userReacted ? r.count - 1 : r.count + 1, userReacted: !r.userReacted }
          : r
      ));
      toast.success('Reaction added successfully');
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
      await dispatch(addComment({ videoId, text: comment, timestamp: currentTime })).unwrap();
      setComment('');
      toast.success('Comment added successfully');
      fetchComments();
    } catch (error) {
      toast.error(error || 'Failed to add comment');
    }
  };

  const handleCopyLink = () => {
    const link = window.location.href;
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard!');
  };

  const handleCopyEmbedCode = () => {
    const embedUrl = `${window.location.origin}/watch/${videoId}`;
    const params = [];
    if (embedParams.autoplay) params.push('autoplay=1');
    if (embedParams.muted) params.push('muted=1');
    if (embedParams.hideOwner) params.push('hide_owner=true');
    if (embedParams.hideShare) params.push('hide_share=true');
    if (embedParams.hideTitle) params.push('hide_title=true');
    if (embedParams.startTime > 0) params.push(`start_time=${embedParams.startTime}`);
    if (embedParams.loop) params.push('loop=1');
    
    const embedCode = `<iframe src="${embedUrl}${params.length > 0 ? '?' + params.join('&') : ''}" width="560" height="315" frameborder="0" allowfullscreen></iframe>`;
    navigator.clipboard.writeText(embedCode);
    toast.success('Embed code copied to clipboard!');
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

  const formatTime = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isOwner = currentVideo && user && currentVideo.owner?._id === user._id;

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
              onClick={() => setShowShareModal(true)}
              className="btn-outline flex items-center space-x-2"
            >
              <FontAwesomeIcon icon={faShare} />
              <span>Share</span>
            </button>
            {isOwner && (
              <button
                onClick={() => setShowCreatorTools(true)}
                className="btn-outline flex items-center space-x-2"
              >
                <FontAwesomeIcon icon={faCog} />
                <span>Edit</span>
              </button>
            )}
            {isAuthenticated && (
              <button
                onClick={handleDownload}
                className="btn-outline flex items-center space-x-2"
              >
                <FontAwesomeIcon icon={faDownload} />
                <span>Download</span>
              </button>
            )}
            {isAuthenticated && (
              <Link to="/home" className="btn-secondary">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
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
              
              {/* Reactions Overlay */}
              <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
                {reactions.map((reaction) => (
                  <button
                    key={reaction.type}
                    onClick={() => handleReaction(reaction.type)}
                    className={`flex items-center space-x-2 px-3 py-2 bg-black/70 text-white rounded-full hover:bg-black/90 transition-colors ${
                      reaction.userReacted ? 'bg-white/90 text-black' : ''
                    }`}
                  >
                    <FontAwesomeIcon 
                      icon={
                        reaction.type === 'like' ? faThumbsUp :
                        reaction.type === 'love' ? faHeart :
                        reaction.type === 'fire' ? faFire :
                        faHands
                      } 
                    />
                    <span>{reaction.count}</span>
                  </button>
                ))}
              </div>
              
              {/* Controls Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                {/* Progress Bar */}
                <div
                  ref={progressRef}
                  onClick={handleProgressClick}
                  className="w-full h-2 bg-white/30 rounded-full mb-4 cursor-pointer relative"
                >
                  <div
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                  {/* Chapter markers */}
                  {aiData?.chapters && aiData.chapters.map((chapter, index) => (
                    <div
                      key={index}
                      className="absolute top-0 h-full w-0.5 bg-yellow-400"
                      style={{ left: `${(chapter.startTime / duration) * 100}%` }}
                      title={chapter.title}
                    />
                  ))}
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
            
            {/* Metadata Bar */}
            <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded">
              <div className="flex items-center space-x-4">
                {currentVideo.owner && (
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-semibold">
                      {currentVideo.owner.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="font-medium text-black dark:text-white">
                        {currentVideo.owner.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {currentVideo.workspace?.name || 'Personal'}
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <FontAwesomeIcon icon={faCalendar} />
                    <span>{new Date(currentVideo.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <FontAwesomeIcon icon={faEye} />
                    <span>{currentVideo.views || 0} views</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Video Info */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                {aiData?.title || currentVideo.title}
              </h1>
              {aiData?.summary && (
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {aiData.summary}
                </p>
              )}
              {currentVideo.description && (
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap mb-4">
                  {currentVideo.description}
                </p>
              )}
              {currentVideo.tags && currentVideo.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {currentVideo.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm flex items-center space-x-1"
                    >
                      <FontAwesomeIcon icon={faTag} />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* AI Features Tabs */}
            <div className="mb-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex space-x-4">
                <button
                  onClick={() => { setShowChapters(true); setShowTranscript(false); }}
                  className={`px-4 py-2 font-medium transition-colors ${
                    showChapters
                      ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  Chapters
                </button>
                <button
                  onClick={() => { setShowTranscript(true); setShowChapters(false); }}
                  className={`px-4 py-2 font-medium transition-colors ${
                    showTranscript
                      ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                      : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                  }`}
                >
                  Transcript
                </button>
                {aiData?.languages && aiData.languages.length > 1 && (
                  <div className="flex items-center space-x-2 ml-auto">
                    <FontAwesomeIcon icon={faLanguage} />
                    <select
                      value={selectedLanguage}
                      onChange={(e) => setSelectedLanguage(e.target.value)}
                      className="bg-transparent text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 rounded px-2 py-1"
                    >
                      {aiData.languages.map(lang => (
                        <option key={lang} value={lang}>{lang.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            </div>
            
            {/* Chapters Panel */}
            {showChapters && aiData?.chapters && (
              <div className="card mb-6">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                  Chapters
                </h2>
                <div className="space-y-3">
                  {aiData.chapters.map((chapter, index) => (
                    <button
                      key={index}
                      onClick={() => handleChapterClick(chapter.startTime)}
                      className="w-full text-left p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-black dark:text-white">
                            {chapter.title}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {formatTime(chapter.startTime)} - {formatTime(chapter.startTime + chapter.duration)}
                          </p>
                        </div>
                        <FontAwesomeIcon icon={faPlay} className="text-gray-400" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Transcript Panel */}
            {showTranscript && aiData?.transcript && (
              <div className="card mb-6 max-h-96 overflow-y-auto">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                  Transcript
                </h2>
                <div className="space-y-3">
                  {aiData.transcript.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleTranscriptClick(item.startTime)}
                      className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors rounded"
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-sm text-gray-600 dark:text-gray-400 min-w-[60px]">
                          {formatTime(item.startTime)}
                        </span>
                        <p className="text-gray-700 dark:text-gray-300 flex-1">
                          {item.text}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Comments Section */}
            {showComments && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-black dark:text-white flex items-center space-x-2">
                    <FontAwesomeIcon icon={faComments} />
                    <span>Comments ({comments.length + pinnedComments.length})</span>
                  </h2>
                  <button
                    onClick={() => setShowComments(!showComments)}
                    className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                  >
                    <FontAwesomeIcon icon={showComments ? faChevronUp : faChevronDown} />
                  </button>
                </div>
                
                {/* Pinned Comments */}
                {pinnedComments.length > 0 && (
                  <div className="mb-4 space-y-3">
                    {pinnedComments.map((comment) => (
                      <div key={comment.id} className="card border-yellow-400 border-2">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-semibold">
                            {comment.user?.name?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-black dark:text-white">
                                {comment.user?.name || 'Anonymous'}
                              </span>
                              <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded flex items-center space-x-1">
                                <FontAwesomeIcon icon={faPin} />
                                <span>Pinned</span>
                              </span>
                              {comment.timestamp && (
                                <button
                                  onClick={() => {
                                    if (videoRef.current) {
                                      videoRef.current.currentTime = comment.timestamp;
                                      setPlaying(true);
                                      videoRef.current.play();
                                    }
                                  }}
                                  className="text-sm text-blue-500 hover:underline"
                                >
                                  {formatTime(comment.timestamp)}
                                </button>
                              )}
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">
                              {comment.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {isAuthenticated ? (
                  <form onSubmit={handleCommentSubmit} className="mb-6">
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Add a comment... (Use @ to mention someone)"
                        className="input-field flex-1"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (videoRef.current) {
                            const timestamp = videoRef.current.currentTime;
                            setComment(prev => prev + ` @${formatTime(timestamp)}`);
                          }
                        }}
                        className="btn-outline p-3"
                        title="Add timestamp"
                      >
                        <FontAwesomeIcon icon={faAt} />
                      </button>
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
                  {comments.length > 0 ? (
                    comments.map((comment) => (
                      <div key={comment.id} className="card">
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
                              {comment.timestamp && (
                                <button
                                  onClick={() => {
                                    if (videoRef.current) {
                                      videoRef.current.currentTime = comment.timestamp;
                                      setPlaying(true);
                                      videoRef.current.play();
                                    }
                                  }}
                                  className="text-sm text-blue-500 hover:underline"
                                >
                                  @{formatTime(comment.timestamp)}
                                </button>
                              )}
                            </div>
                            <p className="text-gray-700 dark:text-gray-300">
                              {comment.text}
                            </p>
                            {comment.replies && comment.replies.length > 0 && (
                              <div className="mt-3 ml-6 space-y-2">
                                {comment.replies.map((reply, index) => (
                                  <div key={index} className="flex items-start space-x-2">
                                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center font-semibold text-sm">
                                      {reply.user?.name?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <div>
                                      <p className="font-medium text-black dark:text-white text-sm">
                                        {reply.user?.name || 'Anonymous'}
                                      </p>
                                      <p className="text-gray-700 dark:text-gray-300 text-sm">
                                        {reply.text}
                                      </p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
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
            )}
          </div>
          
          {/* Sidebar */}
          <div>
            {/* Video Details */}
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
            
            {/* Recommended Videos */}
            {recommendedVideos.length > 0 && (
              <div className="card mb-6">
                <h3 className="font-semibold text-black dark:text-white mb-4">
                  More from {currentVideo.owner?.name || 'this creator'}
                </h3>
                <div className="space-y-4">
                  {recommendedVideos.map((video) => (
                    <Link
                      key={video._id}
                      to={`/watch/${video._id}`}
                      className="flex items-center space-x-3 group"
                    >
                      <div className="relative w-32 aspect-video bg-gray-200 dark:bg-gray-800 rounded overflow-hidden flex-shrink-0">
                        {video.thumbnail ? (
                          <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <FontAwesomeIcon icon={faPlay} className="text-gray-400" />
                          </div>
                        )}
                        <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 py-0.5">
                          {formatTime(video.duration || 0)}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-black dark:text-white group-hover:underline line-clamp-2">
                          {video.title}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {video.views || 0} views
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-black p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-black dark:text-white">
                Share Video
              </h2>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Copy Link */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Share Link
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={window.location.href}
                    readOnly
                    className="input-field flex-1"
                  />
                  <button
                    onClick={handleCopyLink}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faCopy} />
                    <span>Copy</span>
                  </button>
                </div>
              </div>
              
              {/* QR Code */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  QR Code
                </label>
                <div className="flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 rounded">
                  <FontAwesomeIcon icon={faQrcode} className="text-4xl text-gray-400" />
                </div>
              </div>
              
              {/* Visibility Controls */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Visibility
                </label>
                <select
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value)}
                  className="input-field w-full"
                >
                  <option value="private">Only me</option>
                  <option value="workspace">Workspace members</option>
                  <option value="unlisted">Anyone with link</option>
                  <option value="public">Public</option>
                </select>
              </div>
              
              {/* Social Sharing */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Share on Social Media
                </label>
                <div className="grid grid-cols-4 gap-4">
                  <button className="btn-outline p-3">Twitter</button>
                  <button className="btn-outline p-3">LinkedIn</button>
                  <button className="btn-outline p-3">Facebook</button>
                  <button className="btn-outline p-3">Email</button>
                </div>
              </div>
              
              {/* Embed Option */}
              <div>
                <button
                  onClick={() => {
                    setShowShareModal(false);
                    setShowEmbedModal(true);
                  }}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <FontAwesomeIcon icon={faLink} />
                  <span>Get Embed Code</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Embed Modal */}
      {showEmbedModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-black p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-black dark:text-white">
                Embed Video
              </h2>
              <button
                onClick={() => setShowEmbedModal(false)}
                className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Embed Parameters */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Autoplay
                  </label>
                  <input
                    type="checkbox"
                    checked={embedParams.autoplay}
                    onChange={(e) => setEmbedParams({ ...embedParams, autoplay: e.target.checked })}
                    className="w-4 h-4"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Muted
                  </label>
                  <input
                    type="checkbox"
                    checked={embedParams.muted}
                    onChange={(e) => setEmbedParams({ ...embedParams, muted: e.target.checked })}
                    className="w-4 h-4"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Hide Owner
                  </label>
                  <input
                    type="checkbox"
                    checked={embedParams.hideOwner}
                    onChange={(e) => setEmbedParams({ ...embedParams, hideOwner: e.target.checked })}
                    className="w-4 h-4"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Hide Share Button
                  </label>
                  <input
                    type="checkbox"
                    checked={embedParams.hideShare}
                    onChange={(e) => setEmbedParams({ ...embedParams, hideShare: e.target.checked })}
                    className="w-4 h-4"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Hide Title
                  </label>
                  <input
                    type="checkbox"
                    checked={embedParams.hideTitle}
                    onChange={(e) => setEmbedParams({ ...embedParams, hideTitle: e.target.checked })}
                    className="w-4 h-4"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Loop
                  </label>
                  <input
                    type="checkbox"
                    checked={embedParams.loop}
                    onChange={(e) => setEmbedParams({ ...embedParams, loop: e.target.checked })}
                    className="w-4 h-4"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Time (seconds)
                  </label>
                  <input
                    type="number"
                    value={embedParams.startTime}
                    onChange={(e) => setEmbedParams({ ...embedParams, startTime: parseInt(e.target.value) })}
                    className="input-field w-full"
                    min="0"
                    max={duration}
                  />
                </div>
              </div>
              
              {/* Embed Code */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Embed Code
                </label>
                <textarea
                  value={(() => {
                    const embedUrl = `${window.location.origin}/watch/${videoId}`;
                    const params = [];
                    if (embedParams.autoplay) params.push('autoplay=1');
                    if (embedParams.muted) params.push('muted=1');
                    if (embedParams.hideOwner) params.push('hide_owner=true');
                    if (embedParams.hideShare) params.push('hide_share=true');
                    if (embedParams.hideTitle) params.push('hide_title=true');
                    if (embedParams.startTime > 0) params.push(`start_time=${embedParams.startTime}`);
                    if (embedParams.loop) params.push('loop=1');
                    const queryString = params.length > 0 ? '?' + params.join('&') : '';
                    return `<iframe src="${embedUrl}${queryString}" width="560" height="315" frameborder="0" allowfullscreen></iframe>`;
                  })()}
                  readOnly
                  className="input-field w-full h-32 font-mono text-sm"
                />
                <button
                  onClick={handleCopyEmbedCode}
                  className="btn-primary mt-2 w-full flex items-center justify-center space-x-2"
                >
                  <FontAwesomeIcon icon={faCopy} />
                  <span>Copy Embed Code</span>
                </button>
              </div>
              
              {/* Live Preview */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Preview
                </label>
                <div className="border border-gray-200 dark:border-gray-800 rounded p-4 bg-gray-50 dark:bg-gray-900">
                  <div className="aspect-video bg-black rounded flex items-center justify-center">
                    <p className="text-white text-sm">Embed Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Creator Tools Modal */}
      {showCreatorTools && isOwner && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-black p-6 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-black dark:text-white">
                Creator Tools
              </h2>
              <button
                onClick={() => setShowCreatorTools(false)}
                className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-black dark:text-white mb-4">
                  Edit Video
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <button className="btn-outline p-3">Trim</button>
                  <button className="btn-outline p-3">Cut</button>
                  <button className="btn-outline p-3">Combine</button>
                  <button className="btn-outline p-3">AI Cleanup</button>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-black dark:text-white mb-4">
                  Video Settings
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={currentVideo.title}
                      className="input-field w-full"
                      placeholder="Video title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      value={currentVideo.description || ''}
                      className="input-field w-full h-24"
                      placeholder="Video description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Thumbnail
                    </label>
                    <button className="btn-outline w-full p-3">
                      Upload Thumbnail
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Visibility
                    </label>
                    <select
                      value={currentVideo.privacy}
                      className="input-field w-full"
                    >
                      <option value="private">Private</option>
                      <option value="unlisted">Unlisted</option>
                      <option value="public">Public</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Enable AI Summaries
                    </label>
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="btn-primary flex-1">
                  Save Changes
                </button>
                <button className="btn-outline flex-1 text-red-500 border-red-500">
                  Delete Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-12 py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <Link to="/" className="hover:text-black dark:hover:text-white">
                Create your own Loom
              </Link>
              <span>•</span>
              <Link to="/" className="hover:text-black dark:hover:text-white">
                Download desktop app
              </Link>
              <span>•</span>
              <Link to="/privacy" className="hover:text-black dark:hover:text-white">
                Privacy Policy
              </Link>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Powered by Loom Clone
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default VideoPlaybackPageEnhanced;

