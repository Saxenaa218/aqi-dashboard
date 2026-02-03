import React, { useState, useRef, useEffect } from 'react';

const { ipcRenderer, desktopCapturer } = window.require ? window.require('electron') : { ipcRenderer: null, desktopCapturer: null };

interface Source {
  id: string;
  name: string;
  thumbnail: {
    toDataURL: () => string;
  };
}

const Recorder: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [sources, setSources] = useState<Source[]>([]);
  const [selectedSource, setSelectedSource] = useState<string>('');
  const [estimatedSize, setEstimatedSize] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!ipcRenderer) return;

    // Load available sources
    loadSources();

    // Listen for recording events from main process
    ipcRenderer.on('recording-started', () => {
      console.log('Recording started from tray');
    });

    ipcRenderer.on('recording-stopped', () => {
      handleStopRecording();
    });

    ipcRenderer.on('recording-time-update', (_event: any, elapsed: number) => {
      setRecordingTime(elapsed);
    });

    return () => {
      ipcRenderer.removeAllListeners('recording-started');
      ipcRenderer.removeAllListeners('recording-stopped');
      ipcRenderer.removeAllListeners('recording-time-update');
    };
  }, []);

  const loadSources = async () => {
    if (!ipcRenderer) return;

    try {
      const availableSources = await ipcRenderer.invoke('get-sources');
      setSources(availableSources);

      // Auto-select first screen
      const firstScreen = availableSources.find((s: Source) => s.name.includes('Screen') || s.name.includes('Entire'));
      if (firstScreen) {
        setSelectedSource(firstScreen.id);
      }
    } catch (error) {
      console.error('Error loading sources:', error);
    }
  };

  const handleStartRecording = async () => {
    if (!selectedSource || !ipcRenderer) {
      alert('Please select a source to record');
      return;
    }

    try {
      // Get the stream for the selected source
      const stream = await (navigator.mediaDevices as any).getUserMedia({
        audio: false,
        video: {
          mandatory: {
            chromeMediaSource: 'desktop',
            chromeMediaSourceId: selectedSource,
            minWidth: 1280,
            maxWidth: 1920,
            minHeight: 720,
            maxHeight: 1080
          }
        }
      });

      streamRef.current = stream;

      // Create MediaRecorder
      const options = { mimeType: 'video/webm; codecs=vp9' };
      const mediaRecorder = new MediaRecorder(stream, options);

      mediaRecorderRef.current = mediaRecorder;
      recordedChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
          // Estimate size (rough approximation)
          const totalSize = recordedChunksRef.current.reduce((acc, chunk) => acc + chunk.size, 0);
          setEstimatedSize(totalSize);
        }
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const buffer = await blob.arrayBuffer();

        // Save the recording
        const result = await ipcRenderer.invoke('save-recording', buffer);
        if (result.success) {
          alert(`Recording saved to: ${result.path}`);
        } else {
          alert(`Failed to save recording: ${result.message}`);
        }

        // Clean up
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
        recordedChunksRef.current = [];
        setEstimatedSize(0);
      };

      // Start recording
      mediaRecorder.start(1000); // Capture data every second
      setIsRecording(true);
      ipcRenderer.send('start-recording');

    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Failed to start recording. Please make sure you granted screen recording permissions.');
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      setRecordingTime(0);
      if (ipcRenderer) {
        ipcRenderer.send('stop-recording');
      }
    }
  };

  const handlePauseResume = () => {
    if (!mediaRecorderRef.current) return;

    if (isPaused) {
      mediaRecorderRef.current.resume();
      setIsPaused(false);
    } else {
      mediaRecorderRef.current.pause();
      setIsPaused(true);
    }
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!ipcRenderer) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-md p-6 max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Screen Recorder</h1>
          <p className="text-gray-600">This app must be run in Electron environment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Screen Recorder</h1>

          {/* Recording Status */}
          {isRecording && (
            <div className="mb-6 p-4 bg-red-50 border-2 border-red-500 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-lg font-semibold text-red-700">
                    {isPaused ? 'PAUSED' : 'RECORDING'}
                  </span>
                </div>
                <span className="text-2xl font-mono text-gray-800">
                  {formatTime(recordingTime)}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                Estimated size: {formatSize(estimatedSize)}
              </div>
            </div>
          )}

          {/* Source Selection */}
          {!isRecording && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Source to Record
              </label>
              <select
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select a screen or window --</option>
                {sources.map((source) => (
                  <option key={source.id} value={source.id}>
                    {source.name}
                  </option>
                ))}
              </select>
              <button
                onClick={loadSources}
                className="mt-2 text-sm text-blue-600 hover:text-blue-800"
              >
                Refresh Sources
              </button>
            </div>
          )}

          {/* Source Thumbnails */}
          {!isRecording && sources.length > 0 && (
            <div className="mb-6">
              <div className="grid grid-cols-2 gap-4">
                {sources.slice(0, 4).map((source) => (
                  <div
                    key={source.id}
                    onClick={() => setSelectedSource(source.id)}
                    className={`cursor-pointer border-2 rounded-lg p-2 transition-all ${
                      selectedSource === source.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={source.thumbnail.toDataURL()}
                      alt={source.name}
                      className="w-full h-24 object-cover rounded mb-2"
                    />
                    <p className="text-xs text-gray-700 truncate">{source.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="space-y-3">
            {!isRecording ? (
              <button
                onClick={handleStartRecording}
                disabled={!selectedSource}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Start Recording
              </button>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={handlePauseResume}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  onClick={handleStopRecording}
                  className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Stop Recording
                </button>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">How to use:</h3>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Select a screen or window to record</li>
              <li>• Click "Start Recording" to begin</li>
              <li>• Use the menu bar icon to control recording</li>
              <li>• Click "Stop Recording" when done</li>
              <li>• Recording will be saved to your chosen location</li>
            </ul>
          </div>
        </div>

        {/* Features List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Features</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Menu bar integration - control recording from taskbar</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Screen and window selection</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Pause/Resume recording</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Real-time recording timer</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>Estimated file size display</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>WebM format (high quality, small size)</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span>System tray status indicator</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Recorder;
