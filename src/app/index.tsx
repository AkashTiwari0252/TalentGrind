import React, { useState } from 'react';
import { ThemeProvider } from '../context/ThemeContext';
import LoginScreen from '../components/LoginScreen';
import HomeScreen from '../components/HomeScreen';
import ProfileScreen from '../components/ProfileScreen';
import CompeteScreen from '../components/CompeteScreen';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    if (!isLoggedIn) {
      return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
    }
    
    if (activeTab === 'profile') {
      return <ProfileScreen onNavigate={setActiveTab} onLogout={() => { setIsLoggedIn(false); setActiveTab('home'); }} />;
    }

    if (activeTab === 'compete') {
      return <CompeteScreen onNavigate={setActiveTab} />;
    }
    
    return <HomeScreen onNavigate={setActiveTab} />;
  };

  return (
    <ThemeProvider>
      {renderContent()}
    </ThemeProvider>
  );
}
