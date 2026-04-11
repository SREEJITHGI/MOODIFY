
import React, { useState, useCallback, useEffect } from 'react';
import { analyzeEmotionFromImage, getSongRecommendations } from './services/geminiService';
import { AppState, Mood, Language, PlaylistGoal, Song } from './types';
import { LANGUAGES, MOODS } from './constants';
import CameraView from './components/CameraView';
import MoodResultView from './components/MoodResultView';
import PlaylistView from './components/PlaylistView';
import PlayerControls from './components/PlayerControls';
import Loader from './components/Loader';
import { SpotifyLogo } from './components/icons';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.CAMERA);
  const [detectedMood, setDetectedMood] = useState<Mood | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(LANGUAGES[0]);
  const [playlistGoal, setPlaylistGoal] = useState<PlaylistGoal>(PlaylistGoal.MAINTAIN);
  const [playlist, setPlaylist] = useState<Song[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleCapture = useCallback(async (imageBase64: string) => {
    setAppState(AppState.DETECTING);
    setError(null);
    try {
      const mood = await analyzeEmotionFromImage(imageBase64);
      const matchedMood = MOODS.find(m => m.name.toLowerCase() === mood.toLowerCase());
      if (matchedMood) {
        setDetectedMood(matchedMood.name);
        setAppState(AppState.MOOD_CONFIRM);
      } else {
         setError(`Could not detect a face or valid emotion. Please try again.`);
         setAppState(AppState.CAMERA);
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing your mood. Please try again.');
      setAppState(AppState.CAMERA);
    }
  }, []);

  const handleGeneratePlaylist = useCallback(async () => {
    if (!detectedMood || !selectedLanguage) return;
    setAppState(AppState.GENERATING);
    setError(null);
    try {
      const songs = await getSongRecommendations(detectedMood, selectedLanguage, playlistGoal);
      setPlaylist(songs);
      setCurrentSongIndex(0);
      setIsPlaying(true);
      setAppState(AppState.PLAYLIST);
    } catch (e) {
      console.error(e);
      setError('Could not generate a playlist. Please try again.');
      setAppState(AppState.MOOD_CONFIRM);
    }
  }, [detectedMood, selectedLanguage, playlistGoal]);
  
  const handleReset = () => {
    setAppState(AppState.CAMERA);
    setDetectedMood(null);
    setPlaylist([]);
    setCurrentSongIndex(null);
    setIsPlaying(false);
    setError(null);
  };

  const handlePlayPause = () => {
    if (currentSongIndex !== null) {
      setIsPlaying(prev => !prev);
    }
  };

  const handleNextSong = () => {
    if (currentSongIndex !== null && currentSongIndex < playlist.length - 1) {
      setCurrentSongIndex(prev => prev! + 1);
      setIsPlaying(true);
    }
  };

  const handlePrevSong = () => {
    if (currentSongIndex !== null && currentSongIndex > 0) {
      setCurrentSongIndex(prev => prev! - 1);
      setIsPlaying(true);
    }
  };

  const handleSelectSong = (index: number) => {
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  const currentSong = currentSongIndex !== null ? playlist[currentSongIndex] : null;

  return (
    <div className="bg-black text-white min-h-screen font-sans flex flex-col items-center justify-center p-2">
      <div className="w-full max-w-sm h-[90vh] max-h-[800px] bg-[#121212] rounded-3xl shadow-2xl flex flex-col overflow-hidden relative">
        <header className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <SpotifyLogo />
                <h1 className="text-2xl font-bold">Moodify</h1>
            </div>
            {appState !== AppState.CAMERA && (
                <button onClick={handleReset} className="text-sm text-gray-400 hover:text-white transition-colors">Restart</button>
            )}
        </header>
        <main className="flex-grow overflow-y-auto px-4 pb-4">
            {error && <div className="bg-red-500/20 text-red-300 p-3 rounded-lg text-center mb-4">{error}</div>}
            
            {(appState === AppState.DETECTING || appState === AppState.GENERATING) && <Loader state={appState} />}

            {appState === AppState.CAMERA && <CameraView onCapture={handleCapture} />}
            
            {appState === AppState.MOOD_CONFIRM && detectedMood && (
                <MoodResultView 
                    detectedMood={detectedMood}
                    setDetectedMood={setDetectedMood}
                    selectedLanguage={selectedLanguage}
                    setSelectedLanguage={setSelectedLanguage}
                    playlistGoal={playlistGoal}
                    setPlaylistGoal={setPlaylistGoal}
                    onGenerate={handleGeneratePlaylist}
                />
            )}

            {appState === AppState.PLAYLIST && currentSong && (
                <PlaylistView 
                    playlist={playlist}
                    currentSongIndex={currentSongIndex}
                    onSelectSong={handleSelectSong}
                />
            )}
        </main>
        {appState === AppState.PLAYLIST && currentSong && (
          <footer className="mt-auto">
            <PlayerControls 
              song={currentSong}
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onNext={handleNextSong}
              onPrev={handlePrevSong}
            />
          </footer>
        )}
      </div>
    </div>
  );
};

export default App;
