
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
// Fixed: replaced startOfToday with startOfDay as it is sometimes missing in certain builds/versions
import { format, addDays, startOfDay, isSameDay } from 'date-fns';
// Fixed: importing locale specifically to avoid "no exported member" errors from the main locale index
import { fr } from 'date-fns/locale/fr';
import { Calendar as CalendarIcon, Clock, CreditCard, ChevronRight, CheckCircle2, Trophy, Lock, ShieldCheck, Shirt, CircleParking, Beer } from 'lucide-react';
import { TERRAINS, PRICE_PER_HOUR } from '../constants';
import { getAvailability, saveBooking, generateId } from '../services/bookingService';
import { BookingStatus, TimeSlot } from '../types';

const BookingCalendar: React.FC = () => {
  const navigate = useNavigate();
  // Fixed: using startOfDay(new Date()) instead of startOfToday() for compatibility
  const today = startOfDay(new Date());
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTerrain, setSelectedTerrain] = useState(TERRAINS[0]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'bancontact'
  });

  const [availability, setAvailability] = useState<TimeSlot[]>([]);

  useEffect(() => {
    const slots = getAvailability(format(selectedDate, 'yyyy-MM-dd'), selectedTerrain.id);
    setAvailability(slots);
    setSelectedSlot(null);
  }, [selectedDate, selectedTerrain]);

  const dates = Array.from({ length: 14 }).map((_, i) => addDays(today, i));

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    const newBooking = {
      id: generateId(),
      customerName: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: format(selectedDate, 'yyyy-MM-dd'),
      startTime: selectedSlot,
      endTime: `${parseInt(selectedSlot.split(':')[0]) + 1}:00`,
      terrainId: selectedTerrain.id,
      status: BookingStatus.CONFIRMED,
      totalPrice: PRICE_PER_HOUR,
      paymentMethod: formData.paymentMethod,
      createdAt: new Date().toISOString()
    };

    saveBooking(newBooking);
    setStep(3); // Success step
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-32">
      {/* Progress Stepper Modernized */}
      <div className="mb-20">
        <div className="flex items-center justify-between max-w-lg mx-auto relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0"></div>
          {[1, 2, 3].map((s) => (
            <div key={s} className="relative z-10 flex flex-col items-center">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl border-2 transition-all duration-500 ${
                step >= s ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/40 rotate-12' : 'bg-gray-900 border-white/10 text-gray-500'
              }`}>
                {step > s ? <CheckCircle2 className="w-8 h-8" /> : s}
              </div>
              <span className={`mt-4 text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-red-500' : 'text-gray-500'}`}>
                {s === 1 ? 'Terrain' : s === 2 ? 'Check-out' : 'Victoire'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="space-y-12 animate-reveal">
          {/* Info Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-red-600/10 border border-red-600/20 p-6 rounded-3xl backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <Shirt className="text-red-500 w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Chasubles fournies</span>
            </div>
            <div className="flex items-center gap-3">
              <Beer className="text-red-500 w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Buvette sur place</span>
            </div>
            <div className="flex items-center gap-3">
              <CircleParking className="text-red-500 w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Parking gratuit devant</span>
            </div>
          </div>

          {/* Terrain Choice */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TERRAINS.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTerrain(t)}
                className={`relative group p-8 rounded-3xl border-2 text-left transition-all overflow-hidden ${
                  selectedTerrain.id === t.id 
                    ? 'border-red-600 bg-red-600/5 shadow-2xl' 
                    : 'border-white/5 bg-white/5 hover:bg-white/10'
                }`}
              >
                <Trophy className={`w-8 h-8 mb-4 transition-colors ${selectedTerrain.id === t.id ? 'text-red-500' : 'text-gray-500'}`} />
                <h3 className="text-2xl font-oswald font-bold text-white uppercase">{t.name}</h3>
                <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-bold">{t.type}</p>
                {selectedTerrain.id === t.id && (
                  <div className="absolute top-4 right-4 animate-devil-glow">
                    <CheckCircle2 className="w-6 h-6 text-red-600" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Date Picker */}
          <div className="bg-white/5 p-8 rounded-[40px] border border-white/10 backdrop-blur-md">
            <h3 className="text-xl font-oswald font-bold mb-6 flex items-center gap-2 uppercase italic">
              <CalendarIcon className="text-red-600 w-5 h-5" /> Sélectionner la Date
            </h3>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {dates.map((date) => (
                <button
                  key={date.toISOString()}
                  onClick={() => setSelectedDate(date)}
                  className={`flex flex-col items-center min-w-[100px] p-6 rounded-2xl border-2 transition-all duration-300 ${
                    isSameDay(selectedDate, date)
                      ? 'border-red-600 bg-red-600 text-white shadow-xl rotate-3'
                      : 'border-white/5 bg-gray-900 text-gray-400 hover:border-white/20'
                  }`}
                >
                  <span className="text-[10px] uppercase font-black tracking-[0.2em] mb-1">{format(date, 'EEE', { locale: fr })}</span>
                  <span className="text-3xl font-oswald font-bold">{format(date, 'd')}</span>
                  <span className="text-[10px] uppercase font-bold opacity-60">{format(date, 'MMM', { locale: fr })}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Slots */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {availability.map((slot) => (
              <button
                key={slot.time}
                disabled={!slot.available}
                onClick={() => setSelectedSlot(slot.time)}
                className={`relative flex flex-col items-center justify-center p-8 rounded-3xl border-2 font-bold transition-all min-h-[100px] ${
                  !slot.available 
                    ? 'bg-gray-900/50 border-white/5 text-gray-700 cursor-not-allowed opacity-50 grayscale'
                    : selectedSlot === slot.time
                      ? 'border-red-600 bg-red-600 text-white shadow-2xl scale-105 z-10'
                      : 'border-white/5 bg-white/5 text-gray-300 hover:border-red-600/50 hover:bg-red-600/10'
                }`}
              >
                <span className="text-3xl font-oswald italic tracking-tighter">
                  {slot.time}
                </span>
                {!slot.available ? (
                  <span className="text-[10px] font-black uppercase text-red-900 mt-2">Indisponible</span>
                ) : (
                  <span className={`text-[10px] font-black uppercase mt-2 ${selectedSlot === slot.time ? 'text-white' : 'text-green-500'}`}>Libre</span>
                )}
              </button>
            ))}
          </div>

          {selectedSlot && (
            <div className="sticky bottom-8 z-30 p-8 bg-white text-black rounded-[30px] shadow-2xl flex flex-col md:flex-row items-center justify-between animate-reveal">
              <div className="mb-4 md:mb-0">
                <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Votre sélection</p>
                <h4 className="text-3xl font-oswald font-black uppercase italic leading-none">
                  {selectedTerrain.name} • {format(selectedDate, 'd MMMM', { locale: fr })} • {selectedSlot}
                </h4>
              </div>
              <div className="flex items-center gap-8">
                 <div className="text-right">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">70€ / Heure</p>
                    <p className="text-4xl font-oswald font-black text-red-600">7€ / Joueur</p>
                    <p className="text-[9px] font-bold text-gray-500 uppercase">(Conseillé: 10 joueurs)</p>
                 </div>
                 <button 
                  onClick={() => setStep(2)}
                  className="bg-red-600 hover:bg-red-700 text-white h-20 px-12 rounded-2xl font-black text-xl flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-red-600/30 uppercase italic tracking-tighter"
                >
                  Suivant <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div className="max-w-4xl mx-auto animate-reveal">
           <div className="bg-white/5 rounded-[40px] border border-white/10 p-12 backdrop-blur-xl">
             <button onClick={() => setStep(1)} className="text-red-500 font-black text-xs uppercase tracking-widest mb-8 flex items-center gap-2 hover:gap-4 transition-all">
               <ChevronRight className="rotate-180 w-4 h-4" /> Retour au planning
             </button>

             <form onSubmit={handleBooking} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div className="space-y-8">
                   <h3 className="text-4xl font-oswald font-black italic uppercase text-white tracking-tighter mb-4">
                     Vos <span className="text-red-600">Coordonnées</span>
                   </h3>
                   <div className="space-y-6">
                      <div className="group">
                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">Nom Complet</label>
                        <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-900 border-2 border-white/5 rounded-2xl px-6 py-5 text-white focus:border-red-600 outline-none transition-all font-bold" />
                      </div>
                      <div className="group">
                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">E-mail</label>
                        <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-900 border-2 border-white/5 rounded-2xl px-6 py-5 text-white focus:border-red-600 outline-none transition-all font-bold" />
                      </div>
                      <div className="group">
                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 group-focus-within:text-red-500 transition-colors">Téléphone</label>
                        <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full bg-gray-900 border-2 border-white/5 rounded-2xl px-6 py-5 text-white focus:border-red-600 outline-none transition-all font-bold" />
                      </div>
                   </div>
                </div>

                <div className="space-y-8">
                   <h3 className="text-4xl font-oswald font-black italic uppercase text-white tracking-tighter mb-4">
                     Check<span className="text-red-600">out</span>
                   </h3>
                   <div className="bg-gray-900/50 p-8 rounded-3xl border-2 border-white/5 space-y-6">
                      <div className="flex justify-between items-end border-b border-white/5 pb-6">
                         <div>
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Acompte à régler</p>
                            <p className="text-5xl font-oswald font-black text-white italic">{PRICE_PER_HOUR}€</p>
                         </div>
                         <ShieldCheck className="w-10 h-10 text-green-500" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs text-gray-400 leading-relaxed italic">
                          Le paiement est 100% sécurisé.
                        </p>
                        <p className="text-xs text-gray-400 italic">
                          • Chasubles fournies sur place.
                        </p>
                        <p className="text-xs text-gray-400 italic">
                          • Parking gratuit devant le centre.
                        </p>
                      </div>
                      <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-2xl text-xl font-black uppercase italic tracking-tighter transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-red-600/20">
                        Confirmer le match
                      </button>
                   </div>
                </div>
             </form>
           </div>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-2xl mx-auto text-center animate-reveal">
           <div className="relative inline-block mb-12">
              <div className="absolute inset-0 bg-red-600 blur-[60px] opacity-40 animate-pulse"></div>
              <div className="relative w-32 h-32 bg-red-600 rounded-[40px] flex items-center justify-center rotate-12 mx-auto">
                 <CheckCircle2 className="w-16 h-16 text-white" />
              </div>
           </div>
           
           <h2 className="text-6xl md:text-8xl font-oswald font-black uppercase italic text-white tracking-tighter mb-6 leading-none">
             C'EST <span className="text-red-600 underline decoration-red-600/30">CONFIRMÉ !</span>
           </h2>
           <p className="text-xl text-gray-400 font-light mb-12 leading-relaxed">
             Bravo {formData.name}, le terrain est à vous. Préparez vos crampons, le coup d'envoi approche.
           </p>

           <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] text-left mb-12 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 -translate-y-12 translate-x-12 rotate-45"></div>
              <h4 className="text-xs font-black text-red-500 uppercase tracking-[0.3em] mb-6">Récapitulatif de Match</h4>
              <div className="grid grid-cols-2 gap-8">
                 <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Terrain</p>
                    <p className="text-xl font-oswald font-bold text-white uppercase italic">{selectedTerrain.name}</p>
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Horaire</p>
                    <p className="text-xl font-oswald font-bold text-white uppercase italic">{selectedSlot}</p>
                 </div>
                 <div className="col-span-2">
                    <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Date</p>
                    <p className="text-xl font-oswald font-bold text-white uppercase italic">{format(selectedDate, 'EEEE d MMMM yyyy', { locale: fr })}</p>
                 </div>
              </div>
           </div>

           <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button onClick={() => navigate('/')} className="px-12 py-5 bg-white text-black font-black uppercase text-xs tracking-widest rounded-xl hover:bg-gray-200 transition-all">
                Retour au lobby
              </button>
              <button onClick={() => window.print()} className="px-12 py-5 bg-red-600 text-white font-black uppercase text-xs tracking-widest rounded-xl hover:bg-red-700 transition-all shadow-xl shadow-red-600/20">
                Imprimer le Pass
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default BookingCalendar;
