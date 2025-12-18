import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PlayCircle, Zap, Star } from 'lucide-react';

const Hero: React.FC = () => {
  // Photos de profils d'hommes pour la communauté (Unsplash IDs spécifiques)
  const maleAvatars = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
  ];

  return (
    <div className="relative min-h-[95vh] flex items-center overflow-hidden bg-black">
      {/* Background with multiple layers */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=2400"
          alt="Action de soccer intense"
          className="w-full h-full object-cover object-center opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-gray-950/40"></div>
        <div className="absolute inset-0 bg-grid-white pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-reveal stagger-1">
            <div className="inline-flex items-center gap-3 bg-red-600/10 border border-red-600/30 px-4 py-2 mb-8 rounded-full backdrop-blur-md">
              <Star className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span className="text-red-500 text-xs font-black uppercase tracking-[0.3em]">N°1 à Verviers</span>
            </div>

            <h1 className="text-7xl md:text-[120px] font-oswald font-extrabold text-white uppercase leading-[0.8] mb-6 tracking-tighter italic">
              DEVIL'S <br />
              <span className="text-red-600 devil-text-stroke relative">
                SOCCER
                <span className="absolute -bottom-2 left-0 w-full h-3 bg-red-600/20 -skew-x-12"></span>
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed font-light max-w-xl border-l-2 border-red-600/50 pl-6 italic">
              Le foot, entre amis, comme vous l’aimez. Fun, fair-play et passion à chaque match.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                to="/booking"
                className="group relative inline-flex items-center justify-center gap-3 bg-red-600 text-white px-12 py-6 rounded-xl text-xl font-bold overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute inset-0 w-3 bg-white/20 -skew-x-12 -translate-x-full group-hover:translate-x-[400px] transition-transform duration-1000"></div>
                RÉSERVER LE TERRAIN
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button className="inline-flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white px-12 py-6 rounded-xl text-xl font-bold backdrop-blur-xl border border-white/10 transition-all">
                VOIR LE COMPLEXE
                <PlayCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-16 flex items-center gap-8 animate-reveal stagger-2">
              <div className="flex -space-x-4">
                {maleAvatars.map((url, i) => (
                  <img key={i} src={url} className="w-12 h-12 rounded-full border-2 border-gray-950 object-cover" alt="Joueur" />
                ))}
                <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-xs font-bold border-2 border-gray-950 text-white">
                  +2k
                </div>
              </div>
              <p className="text-sm text-gray-400 font-medium">
                <span className="text-white font-bold">Rejoins la communauté</span> <br />
                Plus de 2000 joueurs par mois
              </p>
            </div>
          </div>

          <div className="hidden lg:block relative animate-reveal stagger-3 px-8">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-all duration-700 group">
              <img src="/field-photo.jpg" className="w-full transition-transform duration-700 group-hover:scale-110" alt="Terrain Devil Soccer" />
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 to-transparent opacity-60"></div>
            </div>

            {/* 100% INTENSE Card - Fixed positioning to prevent clipping */}
            <div className="absolute bottom-4 -left-4 z-20 bg-gray-900/90 border border-red-600/30 p-6 rounded-3xl shadow-[0_20px_50px_rgba(220,38,38,0.4)] backdrop-blur-2xl -rotate-6 hover:rotate-0 transition-all duration-500 group cursor-default max-w-[280px]">
              <div className="flex items-center gap-4 mb-3">
                <div className="p-3 bg-red-600 rounded-xl shadow-lg shadow-red-600/20">
                  <Zap className="w-6 h-6 text-white fill-white animate-pulse" />
                </div>
                <div>
                  <p className="text-2xl font-oswald font-black leading-none text-white italic tracking-tighter uppercase">100% INTENSE</p>
                  <p className="text-[10px] text-red-500 font-black uppercase tracking-[0.2em] mt-1 whitespace-nowrap">Zéro Temps Mort</p>
                </div>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mt-4">
                <div className="h-full bg-red-600 w-full animate-[shimmer_2s_infinite]"></div>
              </div>
            </div>

            {/* Subtle light effect behind the card */}
            <div className="absolute bottom-0 -left-10 w-48 h-48 bg-red-600/10 blur-[80px] rounded-full z-10 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;