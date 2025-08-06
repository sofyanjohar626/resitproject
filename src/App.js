import React from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import Footer from './Footer';
import HelpIcon from './components/HelpIcon';
import './styles/components.css';

function App() {
  return (
    <div className="App">
      <Dashboard />
      <Footer />
      <HelpIcon />
    </div>
  );
}

export default App;
