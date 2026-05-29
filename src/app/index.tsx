import React, { useState } from 'react';
import LoginScreen from '../components/LoginScreen';
import HomeScreen from '../components/HomeScreen';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <HomeScreen />;
  }

  return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
}
