import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Topics from './components/Topics';
import WhoWillMeet from './components/WhoWillMeet';
import WhyAttend from './components/WhyAttend';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-royal-900 text-white selection:bg-gold-500 selection:text-royal-900 font-sans">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero / Landing Section */}
      <Hero />

      {/* Event Overview Section */}
      <Overview />

      {/* Topic Highlights Section */}
      <Topics />

      {/* Attendees / Who You Will Meet Section */}
      <WhoWillMeet />

      {/* Why Attend Section */}
      <WhyAttend />

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
