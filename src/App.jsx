import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeedWidget from './components/FeedWidget';
import FloatingContact from './components/FloatingContact';
import './index.css';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <FeedWidget />
      </main>
      <FloatingContact />
      <footer style={{ textAlign: 'center', padding: '40px', color: '#666', borderTop: '1px solid rgba(212,175,55,0.1)', marginTop: '60px' }}>
        <p>&copy; {new Date().getFullYear()} Mary Williams. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
