
import React from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import BookingCalendar from './components/BookingCalendar';
import AdminDashboard from './components/AdminDashboard';
import { Trophy, Shield, MapPin, Zap, Beer, Shirt, CircleParking, ArrowRight, Star, Quote } from 'lucide-react';

const HomePage: React.FC = () => (
  <div className="space-y-0">
    <Hero />

    {/* Features Section - Redesigned for "Wow" effect */}
    <section className="py-32 bg-gray-950 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-[-10%] w-[40%] h-[40%] bg-red-600/10 blur-[120px] rounded-full opacity-50"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[40%] h-[40%] bg-red-900/10 blur-[120px] rounded-full opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="animate-reveal stagger-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-red-600"></div>
              <span className="text-xs font-black text-red-500 uppercase tracking-[0.5em]">L'excellence sportive</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-oswald font-black text-white leading-[0.9] italic uppercase tracking-tighter mb-8">
              ZÉRO <span className="devil-text-stroke">LIMITE.</span> <br />
              <span className="text-red-600">L'EXPÉRIENCE.</span>
            </h2>
          </div>
          <div className="animate-reveal stagger-2 relative">
            <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl relative overflow-hidden group hover:border-red-600/30 transition-all duration-500">
              <Quote className="absolute -top-4 -left-4 w-24 h-24 text-white/5 -rotate-12 group-hover:text-red-600/10 transition-colors" />
              <p className="text-2xl md:text-3xl font-light italic leading-relaxed text-gray-300 relative z-10">
                "Seulement <span className="text-white font-black underline decoration-red-600 decoration-4 underline-offset-8">7€ par personne</span> pour un match d'anthologie sur des terrains de classe mondiale."
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-1 bg-red-600"></div>
                <span className="text-xs font-bold uppercase tracking-widest text-red-500">Devil's Standard</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Features */}
        <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-2 gap-6 h-auto md:h-[600px]">
          {/* Main Feature - Panneaux Pro */}
          <div className="md:col-span-3 md:row-span-2 bg-gradient-to-br from-gray-900 to-black border border-white/10 p-12 rounded-[3rem] relative overflow-hidden group hover:border-red-600/50 transition-all duration-700">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-red-600/20 transition-all"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center mb-8 shadow-2xl shadow-red-600/40 rotate-3 group-hover:rotate-12 transition-transform">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl font-oswald font-black text-white mb-6 italic tracking-tighter uppercase">Panneaux Pro <br /><span className="text-red-600">Non-Stop</span></h3>
                <p className="text-gray-400 text-lg font-medium leading-relaxed max-w-sm">
                  Nos terrains sont entièrement clos par des panneaux rigides. Le ballon ne sort jamais, l'intensité ne baisse jamais. C'est du soccer pur.
                </p>
              </div>
              <div className="mt-12">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500 bg-red-600/10 px-4 py-2 rounded-full border border-red-600/20">Technologie Indoor</span>
              </div>
            </div>
          </div>

          {/* Feature 2 - Eclairage */}
          <div className="md:col-span-3 bg-white/5 border border-white/10 p-8 rounded-[2.5rem] relative overflow-hidden group hover:bg-white/10 transition-all">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-oswald font-bold text-white uppercase italic">Éclairage LED 4K</h3>
                <p className="text-gray-400 text-sm font-medium mt-1">Visibilité chirurgicale sans zones d'ombre pour une précision totale.</p>
              </div>
            </div>
          </div>

          {/* Feature 3 - Parking */}
          <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-600 p-8 rounded-[2.5rem] relative overflow-hidden group hover:scale-[1.02] transition-all cursor-default">
              <CircleParking className="w-10 h-10 text-white mb-6" />
              <h3 className="text-xl font-oswald font-bold text-white uppercase italic mb-2">Parking <br />Gratuit</h3>
              <p className="text-red-100 text-xs font-medium">Juste devant l'entrée. Arrivez, jouez, repartez sans stress.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] flex flex-col justify-between group hover:border-red-600/30 transition-all">
              <MapPin className="w-8 h-8 text-red-600 mb-4" />
              <div>
                <h3 className="text-lg font-oswald font-bold text-white uppercase italic">Accès Premium</h3>
                <p className="text-gray-500 text-xs font-medium">Situé Rue de Limbourg, au coeur de Verviers.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Small Details Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          <div className="flex items-center gap-6 p-8 bg-gray-900/50 border border-white/5 rounded-3xl hover:border-white/20 transition-all group">
            <Shirt className="w-8 h-8 text-red-500 group-hover:scale-110 transition-transform" />
            <div>
              <h4 className="text-white font-bold uppercase text-sm tracking-wider">Chasubles Pro</h4>
              <p className="text-gray-500 text-xs">Fournies et propres pour chaque équipe.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 p-8 bg-gray-900/50 border border-white/5 rounded-3xl hover:border-white/20 transition-all group">
            <Beer className="w-8 h-8 text-red-500 group-hover:scale-110 transition-transform" />
            <div>
              <h4 className="text-white font-bold uppercase text-sm tracking-wider">La Buvette</h4>
              <p className="text-gray-500 text-xs">Boissons fraîches et espace détente après-match.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 p-8 bg-red-600/10 border border-red-600/20 rounded-3xl hover:bg-red-600/20 transition-all group lg:col-span-1 sm:col-span-2">
            <Trophy className="w-8 h-8 text-red-500 group-hover:animate-bounce" />
            <div>
              <h4 className="text-white font-bold uppercase text-sm tracking-wider">7€ / Joueur</h4>
              <p className="text-gray-500 text-xs">Le meilleur rapport qualité/prix de la région.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Gallery Section with "Wow" Grid */}
    <section className="py-32 bg-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center mb-16">
          <div className="lg:col-span-8">
            <h2 className="text-6xl md:text-8xl font-oswald font-black text-white italic leading-none uppercase">
              NOTRE <span className="text-red-600">ARÈNE</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link to="/booking" className="inline-flex items-center gap-3 text-white border-b-2 border-red-600 pb-2 font-bold uppercase tracking-widest hover:text-red-600 transition-all">
              Voir tous les terrains <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-12 grid-rows-2 gap-4 h-[700px]">
          {/* Large Main Image */}
          <div className="col-span-12 md:col-span-6 row-span-2 relative group overflow-hidden rounded-3xl">
            <img src="/gallery-1.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Verviers Main Arena" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-8 left-8">
              <span className="text-red-600 font-black tracking-widest uppercase text-xs">Verviers Main Arena</span>
              <h4 className="text-4xl font-oswald font-bold text-white uppercase">Terrain Central</h4>
            </div>
          </div>

          {/* Top Row Small Images */}
          <div className="col-span-6 md:col-span-3 row-span-1 relative group overflow-hidden rounded-3xl">
            <img src="/gallery-2.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Gallery 2" />
            <div className="absolute inset-0 bg-red-600/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="col-span-6 md:col-span-3 row-span-1 relative group overflow-hidden rounded-3xl">
            <img src="/gallery-3.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Gallery 3" />
            <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* Bottom Row Small Images */}
          <div className="col-span-6 md:col-span-3 row-span-1 relative group overflow-hidden rounded-3xl">
            <img src="/gallery-4.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Gallery 4" />
            <div className="absolute inset-0 bg-red-600/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
          <div className="col-span-6 md:col-span-3 row-span-1 relative group overflow-hidden rounded-3xl">
            <img src="/gallery-5.jpg" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="Gallery 5" />
            <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>
        </div>
      </div>
    </section>

    {/* CTA Banner */}
    <section className="py-20 bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative rounded-[40px] bg-red-600 p-12 md:p-24 overflow-hidden text-center group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>

          <div className="relative z-10">
            <Trophy className="w-20 h-20 text-white mx-auto mb-8 animate-bounce" />
            <h2 className="text-5xl md:text-8xl font-oswald font-black text-white italic mb-8 tracking-tighter uppercase leading-none">
              DEVENEZ LE ROI <br /> DU TERRAIN
            </h2>
            <Link
              to="/booking"
              className="inline-flex items-center gap-4 bg-white text-red-600 px-12 py-6 rounded-2xl text-2xl font-black uppercase tracking-tighter hover:scale-110 transition-transform shadow-2xl active:scale-95"
            >
              RESERVER MAINTENANT
              <Zap className="w-8 h-8 fill-current" />
            </Link>
            <div className="mt-8 flex flex-col items-center gap-2">
              <p className="text-white font-black uppercase tracking-[0.2em] text-lg italic">
                70€ / Heure <span className="text-white/60 font-medium">(soit 7€ par joueur à 10)</span>
              </p>
              <p className="text-white/70 font-bold uppercase tracking-widest text-xs">
                Parking gratuit • Chasubles fournies • Buvette
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-950">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/booking" element={<BookingCalendar />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
