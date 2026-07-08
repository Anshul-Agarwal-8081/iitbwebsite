import React, { createContext, useContext, useState, useEffect } from 'react';
import audioSynth from '../utils/audioSynth';

const SystemContext = createContext();

export function SystemProvider({ children }) {
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [systemStatus, setSystemStatus] = useState('OFFLINE');
  const [neuralSyncLevel, setNeuralSyncLevel] = useState(0);
  const [visitedDistricts, setVisitedDistricts] = useState([]);
  const [isDayMode, setIsDayMode] = useState(false);
  const [easterEggActive, setEasterEggActive] = useState(false);

  // Determine initial Day/Night mode based on current local hours (e.g., 6 AM - 6 PM is Day)
  useEffect(() => {
    const hours = new Date().getHours();
    const isDay = hours >= 6 && hours < 18;
    setIsDayMode(isDay);
    
    // Set custom CSS variable depending on day/night mode
    document.documentElement.style.setProperty(
      '--bg-black',
      isDay ? '#0b0c16' : '#020205'
    );
  }, []);

  // Update dynamic CSS theme variables when DayMode changes
  useEffect(() => {
    const root = document.documentElement;
    if (isDayMode) {
      root.style.setProperty('--bg-black', '#0b0c1b');
      root.style.setProperty('--bg-dark-navy', '#10122e');
      root.style.setProperty('--primary-glow', '#00f3ff');
      root.style.setProperty('--secondary-glow', '#bd00ff');
    } else {
      root.style.setProperty('--bg-black', '#020205');
      root.style.setProperty('--bg-dark-navy', '#060612');
      root.style.setProperty('--primary-glow', '#00f3ff');
      root.style.setProperty('--secondary-glow', '#8b00ff');
    }
  }, [isDayMode]);

  // Synchronize audio mute state with the synthesizer helper
  const toggleMute = () => {
    const newMute = !isAudioMuted;
    setIsAudioMuted(newMute);
    audioSynth.setMute(newMute);
  };

  // Add a district to visited districts log
  const visitDistrict = (districtName) => {
    if (!visitedDistricts.includes(districtName)) {
      setVisitedDistricts((prev) => [...prev, districtName]);
    }
  };

  // Mission progress increases as user visits unique pages
  const missionProgress = Math.min(
    10 + visitedDistricts.length * 15,
    100
  );

  return (
    <SystemContext.Provider
      value={{
        isAudioMuted,
        toggleMute,
        systemStatus,
        setSystemStatus,
        neuralSyncLevel,
        setNeuralSyncLevel,
        visitedDistricts,
        visitDistrict,
        missionProgress,
        isDayMode,
        setIsDayMode,
        easterEggActive,
        setEasterEggActive,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
}

export function useSystem() {
  return useContext(SystemContext);
}
