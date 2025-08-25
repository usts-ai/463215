import React, { useEffect } from 'react';
import './App.css';
import HomePage from './pages/HomePage';

function App() {
  useEffect(() => {
    // Add Tailwind CSS via CDN (already configured)
    const tailwindCDN = document.createElement('link');
    tailwindCDN.rel = 'stylesheet';
    tailwindCDN.href = 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css';
    document.head.appendChild(tailwindCDN);
    
    return () => {
      document.head.removeChild(tailwindCDN);
    };
  }, []);

  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;
