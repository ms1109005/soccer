
import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, CircleParking } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-oswald uppercase mb-6 tracking-tighter">Devil's Soccer <span className="text-red-600">Verviers</span></h2>
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
              Le complexe de football en salle le plus moderne de la région. Performance, plaisir et passion du jeu au cœur de Verviers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-red-500 mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-red-600" />
                Rue de Limbourg, 4800 Verviers
              </li>
              <li className="flex items-center gap-3">
                <CircleParking className="w-5 h-5 text-red-600" />
                Parking gratuit juste devant
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-red-600" />
                +32 (0) 87 00 00 00
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-red-600" />
                contact@devilssoccer.be
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-red-500 mb-6">Horaires Public</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Lundi - Dimanche</span>
                <span className="font-bold text-white">16h00 - 23h00</span>
              </li>
              <li className="mt-4 pt-4 border-t border-white/5">
                <p className="text-[10px] uppercase font-bold text-gray-500">Matinées & Après-midis</p>
                <p className="text-xs italic">Réservé aux écoles et associations (sur demande)</p>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
          <p>© 2025 Devil's Soccer Verviers.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique RGPD</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
