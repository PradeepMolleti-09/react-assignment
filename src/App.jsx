import { Routes, Route, useLocation } from 'react-router-dom';
import { useState } from 'react';
import MobileFrame from './components/MobileFrame';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import './App.css';

export default function App() {
  const location = useLocation();
  
  // Initialize with null or empty so we can check if it's set
  const [user, setUser] = useState(null);

  const handleUpdateUser = (userData) => {
    setUser(userData);
  };

  return (
    <MobileFrame>
      <div className="page-transition h-full">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login onLogin={handleUpdateUser} />} />
          <Route path="/signup" element={<Signup onSignup={handleUpdateUser} />} />
          <Route path="/profile" element={<Profile user={user} />} />
        </Routes>
      </div>
    </MobileFrame>
  );
}
