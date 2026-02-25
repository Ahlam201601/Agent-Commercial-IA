import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import Chat from './pages/Chat';
import Tracking from './pages/Tracking';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-souk-sand via-souk-cream to-souk-cream">
        <Navbar />
        <main className="flex-grow pt-28 md:pt-32 pb-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/suivi" element={<Tracking />} />
          </Routes>
        </main>

        {/* Simple Footer */}
        <footer className="bg-souk-emerald text-emerald-100 py-8 border-t border-emerald-800">
          <div className="container mx-auto px-4 text-center">
            <p className="font-serif text-xl text-white mb-2 italic">Souk Digital Marocain</p>
            <p className="text-sm opacity-60">© 2026 Art de Vivre Marocain - Tous droits réservés.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
