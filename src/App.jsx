// src/App.js
import React from 'react';
import './App.css';
import WelcomeCard from './Components/WelcomeCard';
import Counter from './Components/Counter';

import ThemeToggle from './Components/ThemeToggle';

function App() {
  return (
    <div className="App" style={appStyles.container}>
      <h1> Props & State Playground 🧩</h1>
      
      <div style={appStyles.grid}>
        <WelcomeCard name="Kabirah" />
        <WelcomeCard name="React Explorer" />
        
        <Counter />
        <Counter />
        
      
        
        <ThemeToggle />
      </div>
    </div>
  );
}

const appStyles = {
  container: {
    padding: '40px 20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '30px',
    padding: '0 20px',
  },
};

export default App;

