
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, Calendar, LayoutDashboard, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAdmin = location.pathname.startsWith('/admin');
  const isDarkText = isAdmin && !scrolled;
  const textColorClass = isDarkText ? 'text-gray-900' : 'text-white';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-red-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-red-600/40">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className={`text-2xl font-oswald font-bold tracking-tighter uppercase leading-none block ${textColorClass} transition-colors`}>Devil's Soccer</span>
              <span className="text-[10px] text-red-500 font-black tracking-[0.3em] uppercase">Verviers</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            <Link to="/" className={`text-sm font-bold uppercase tracking-widest hover:text-red-500 transition-colors ${textColorClass}`}>Accueil</Link>
            <Link to="/booking" className={`group relative flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all overflow-hidden ${isDarkText ? 'bg-gray-900 text-white hover:bg-red-600' : 'bg-white text-black hover:bg-red-600 hover:text-white'}`}>
              <Calendar className="w-4 h-4" />
              Réserver
            </Link>
            {!isAdmin ? (
              <Link to="/admin" className={`text-xs font-bold uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2 ${scrolled ? 'text-gray-400' : 'text-gray-400'}`}>
                <LayoutDashboard className="w-4 h-4" />
                Admin
              </Link>
            ) : (
              <Link to="/" className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-2">
                <X className="w-4 h-4" /> Quitter Admin
              </Link>
            )}
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-gray-950 border-b border-white/10 p-6 flex flex-col gap-6 md:hidden animate-reveal">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-xl font-oswald font-bold">ACCUEIL</Link>
          <Link to="/booking" onClick={() => setMobileMenuOpen(false)} className="text-xl font-oswald font-bold text-red-600">RÉSERVER</Link>
          <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="text-xl font-oswald font-bold text-gray-500">ESPACE ADMIN</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
