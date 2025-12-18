
import React, { useState, useMemo, useEffect } from 'react';
import { getBookings, updateBookingStatus, deleteBooking, saveBooking, generateId } from '../services/bookingService';
import { BookingStatus, Booking } from '../types';
import { TERRAINS, PRICE_PER_HOUR, PUBLIC_START_HOUR, PUBLIC_END_HOUR } from '../constants';
import { 
  Users, 
  TrendingUp, 
  Calendar as CalendarIcon, 
  CheckCircle, 
  XCircle, 
  Download,
  Search,
  LayoutGrid,
  List,
  Plus,
  Trash2,
  Lock,
  ChevronLeft,
  ChevronRight,
  Filter,
  DollarSign
} from 'lucide-react';
// Fixed: replaced startOfToday and parseISO with more reliable alternatives
import { format, isToday, addDays, startOfDay, isSameDay } from 'date-fns';
// Fixed: importing locale specifically to resolve "no exported member" errors from the main locale index
import { fr } from 'date-fns/locale/fr';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'list'>('overview');
  const [bookings, setBookings] = useState(getBookings());
  const [filter, setFilter] = useState('');
  // Fixed: using startOfDay(new Date()) instead of startOfToday()
  const [selectedDate, setSelectedDate] = useState(startOfDay(new Date()));

  const refreshData = () => {
    setBookings(getBookings());
  };

  const stats = useMemo(() => {
    // Fixed: replaced parseISO with new Date() as it handles ISO strings correctly in most environments
    const todayBookings = bookings.filter(b => isToday(new Date(b.date)) && b.status !== BookingStatus.CANCELLED);
    const confirmed = bookings.filter(b => b.status === BookingStatus.CONFIRMED).length;
    const revenue = bookings.reduce((acc, b) => b.status === BookingStatus.CONFIRMED ? acc + b.totalPrice : acc, 0);
    const pending = bookings.filter(b => b.status === BookingStatus.PENDING).length;
    
    return {
      total: bookings.length,
      today: todayBookings.length,
      confirmed,
      revenue,
      pending
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => 
      b.customerName.toLowerCase().includes(filter.toLowerCase()) ||
      b.email.toLowerCase().includes(filter.toLowerCase()) ||
      b.id.toLowerCase().includes(filter.toLowerCase())
    ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [bookings, filter]);

  const handleStatusChange = (id: string, status: BookingStatus) => {
    updateBookingStatus(id, status);
    refreshData();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer cette réservation ?')) {
      deleteBooking(id);
      refreshData();
    }
  };

  const handleBlockSlot = (terrainId: number, time: string) => {
    const newBlock: Booking = {
      id: generateId(),
      customerName: 'BLOCAGE ADMIN',
      email: 'admin@devilssoccer.be',
      phone: '-',
      date: format(selectedDate, 'yyyy-MM-dd'),
      startTime: time,
      endTime: `${parseInt(time.split(':')[0]) + 1}:00`,
      terrainId,
      status: BookingStatus.BLOCKED,
      totalPrice: 0,
      paymentMethod: 'system',
      createdAt: new Date().toISOString()
    };
    saveBooking(newBlock);
    refreshData();
  };

  const exportCSV = () => {
    const headers = ['ID', 'Nom', 'Email', 'Date', 'Heure', 'Terrain', 'Status', 'Prix'];
    const rows = filteredBookings.map(b => [
      b.id, b.customerName, b.email, b.date, b.startTime, b.terrainId, b.status, b.totalPrice
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `reservations_devils_soccer_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">Admin Panel</span>
              <h1 className="text-4xl font-oswald font-extrabold text-gray-900 uppercase italic">Control <span className="text-red-600">Center</span></h1>
            </div>
            <p className="text-gray-500 font-medium">Gérez vos terrains et optimisez l'occupation en temps réel.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={exportCSV}
              className="flex items-center gap-2 bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 px-5 py-3 rounded-2xl font-bold transition-all shadow-sm"
            >
              <Download className="w-5 h-5" />
              Exporter CSV
            </button>
            <button 
              className="flex items-center gap-2 bg-gray-900 text-white hover:bg-black px-6 py-3 rounded-2xl font-bold transition-all shadow-xl"
            >
              <Plus className="w-5 h-5" />
              Nouveau Blocage
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Revenu Total', value: `${stats.revenue}€`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100', detail: 'Confirmés uniquement' },
            { label: 'Matchs Aujourd\'hui', value: stats.today, icon: CalendarIcon, color: 'text-red-600', bg: 'bg-red-100', detail: 'Toutes réservations' },
            { label: 'En Attente', value: stats.pending, icon: TrendingUp, color: 'text-yellow-600', bg: 'bg-yellow-100', detail: 'Nouveaux messages' },
            { label: 'Total Historique', value: stats.total, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100', detail: 'Depuis l\'ouverture' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${stat.bg} ${stat.color} rounded-2xl transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.detail}</span>
              </div>
              <p className="text-4xl font-oswald font-black text-gray-900">{stat.value}</p>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-1">{stat.label}</h3>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex bg-white p-2 rounded-3xl border border-gray-100 shadow-sm mb-8 w-fit">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'overview' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <TrendingUp className="w-5 h-5" /> Vue d'ensemble
          </button>
          <button 
            onClick={() => setActiveTab('calendar')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'calendar' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <LayoutGrid className="w-5 h-5" /> Calendrier Live
          </button>
          <button 
            onClick={() => setActiveTab('list')}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${activeTab === 'list' ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <List className="w-5 h-5" /> Liste Complète
          </button>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-[3rem] shadow-xl border border-gray-100 overflow-hidden min-h-[600px]">
          
          {activeTab === 'overview' && (
            <div className="p-12">
              <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-8">
                  <h3 className="text-2xl font-oswald font-bold uppercase italic text-gray-900 flex items-center gap-3">
                    <TrendingUp className="text-red-600" /> Activité Récente
                  </h3>
                  <div className="space-y-4">
                    {filteredBookings.slice(0, 5).map((b) => (
                      <div key={b.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-3xl border border-transparent hover:border-red-100 transition-all group">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${
                            b.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                          }`}>
                            {b.customerName[0]}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{b.customerName}</p>
                            <p className="text-xs text-gray-500">#{b.id} • Terrain {b.terrainId} • {b.startTime}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-gray-900">{b.totalPrice}€</p>
                          {/* Fixed: replaced parseISO with new Date() */}
                          <p className="text-[10px] font-bold text-gray-400 uppercase">{format(new Date(b.date), 'dd MMM')}</p>
                        </div>
                      </div>
                    ))}
                    {filteredBookings.length === 0 && <p className="text-gray-400 italic">Aucune donnée récente.</p>}
                  </div>
                </div>
                <div className="bg-gray-900 rounded-[2rem] p-8 text-white">
                  <h3 className="text-xl font-oswald font-bold uppercase mb-6 flex items-center gap-2">
                    <CheckCircle className="text-green-500" /> Tips de Gestion
                  </h3>
                  <ul className="space-y-6 text-sm text-gray-400 font-medium">
                    <li className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-[10px] text-white">1</div>
                      Vérifiez les réservations "Pending" chaque matin à 10h.
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-[10px] text-white">2</div>
                      Prévoyez 10 min entre les matchs pour le nettoyage.
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-[10px] text-white">3</div>
                      Bloquez les terrains dès qu'une maintenance est prévue.
                    </li>
                  </ul>
                  <div className="mt-12 p-6 bg-red-600 rounded-2xl text-center">
                    <p className="text-xs font-black uppercase tracking-widest mb-2">Taux d'occupation</p>
                    <p className="text-5xl font-oswald font-black italic">68%</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div className="flex flex-col h-full">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center gap-4">
                   <button onClick={() => setSelectedDate(addDays(selectedDate, -1))} className="p-2 hover:bg-white rounded-xl transition-all shadow-sm border border-gray-100"><ChevronLeft /></button>
                   <h3 className="text-2xl font-oswald font-bold uppercase italic text-gray-900">
                     {format(selectedDate, 'EEEE d MMMM yyyy', { locale: fr })}
                   </h3>
                   <button onClick={() => setSelectedDate(addDays(selectedDate, 1))} className="p-2 hover:bg-white rounded-xl transition-all shadow-sm border border-gray-100"><ChevronRight /></button>
                </div>
                {/* Fixed: using startOfDay(new Date()) instead of startOfToday() */}
                <button onClick={() => setSelectedDate(startOfDay(new Date()))} className="text-xs font-black uppercase tracking-widest text-red-600 border-b-2 border-red-600 pb-1">Aujourd'hui</button>
              </div>
              
              <div className="overflow-x-auto">
                <div className="min-w-[800px] grid grid-cols-[100px_repeat(3,1fr)] bg-white">
                  {/* Headers */}
                  <div className="h-16 border-b border-r border-gray-100"></div>
                  {TERRAINS.map(t => (
                    <div key={t.id} className="h-16 flex items-center justify-center border-b border-r border-gray-100 bg-gray-900 text-white font-oswald font-bold uppercase italic text-lg tracking-tighter">
                      {t.name}
                    </div>
                  ))}

                  {/* Body Slots */}
                  {Array.from({ length: PUBLIC_END_HOUR - PUBLIC_START_HOUR }).map((_, i) => {
                    const hour = PUBLIC_START_HOUR + i;
                    const time = `${hour}:00`;
                    return (
                      <React.Fragment key={time}>
                        <div className="flex items-center justify-center font-bold text-gray-400 border-b border-r border-gray-100 bg-gray-50/50 text-sm">
                          {time}
                        </div>
                        {TERRAINS.map(t => {
                          const currentBookings = bookings.filter(b => b.date === format(selectedDate, 'yyyy-MM-dd') && b.terrainId === t.id && b.startTime === time && b.status !== BookingStatus.CANCELLED);
                          const booking = currentBookings[0];
                          
                          return (
                            <div key={`${t.id}-${time}`} className="relative h-24 border-b border-r border-gray-50 group">
                              {booking ? (
                                <div className={`absolute inset-2 rounded-2xl p-3 flex flex-col justify-between overflow-hidden shadow-sm transition-all hover:scale-[1.02] cursor-pointer ${
                                  booking.status === BookingStatus.BLOCKED ? 'bg-gray-800 text-white' : 'bg-red-50 border border-red-100 text-red-900'
                                }`}>
                                  <div className="flex justify-between items-start">
                                    <p className="text-[10px] font-black uppercase leading-tight truncate">{booking.customerName}</p>
                                    <button onClick={() => handleStatusChange(booking.id, BookingStatus.CANCELLED)} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-200 rounded text-red-600 transition-opacity">
                                      <XCircle className="w-3 h-3" />
                                    </button>
                                  </div>
                                  <p className="text-[9px] font-bold opacity-60">ID: {booking.id}</p>
                                  {booking.status === BookingStatus.BLOCKED && <Lock className="absolute bottom-2 right-2 w-3 h-3 text-gray-500" />}
                                </div>
                              ) : (
                                <button 
                                  onClick={() => handleBlockSlot(t.id, time)}
                                  className="absolute inset-0 w-full h-full flex items-center justify-center opacity-0 group-hover:opacity-100 bg-gray-50 text-gray-300 transition-all hover:bg-gray-100"
                                >
                                  <Lock className="w-5 h-5" />
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'list' && (
            <div className="flex flex-col h-full">
              <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 bg-gray-50/50">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="Rechercher par nom, email ou ID..." 
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-3xl focus:ring-4 focus:ring-red-100 transition-all outline-none text-sm font-bold shadow-sm"
                  />
                </div>
                <div className="flex items-center gap-4">
                   <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-white border border-gray-200 px-4 py-3 rounded-2xl shadow-sm">
                      <Filter className="w-4 h-4" />
                      Filtrer par statut
                   </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-900 text-[10px] font-black uppercase tracking-widest text-white/50">
                    <tr>
                      <th className="px-8 py-5">Référence / Client</th>
                      <th className="px-8 py-5">Détails Terrain</th>
                      <th className="px-8 py-5">Date & Heure</th>
                      <th className="px-8 py-5">Statut</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredBookings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-8 py-20 text-center text-gray-400 italic">Aucune réservation trouvée pour ce critère.</td>
                      </tr>
                    ) : filteredBookings.map((b) => (
                      <tr key={b.id} className="hover:bg-red-50/30 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="font-black text-gray-900 uppercase italic">{b.customerName}</div>
                          <div className="text-[10px] text-gray-400 font-bold uppercase mt-1">Ref: #{b.id} • {b.email}</div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="font-bold text-gray-900">Terrain {b.terrainId}</div>
                          <div className="text-[10px] text-red-600 font-black uppercase tracking-widest">Synthétique Pro</div>
                        </td>
                        <td className="px-8 py-6">
                          {/* Fixed: Replaced parseISO with new Date() for robust parsing */}
                          <div className="font-bold text-gray-900">{format(new Date(b.date), 'dd MMMM yyyy', { locale: fr })}</div>
                          <div className="text-[10px] text-gray-500 font-black uppercase mt-1">{b.startTime} - {b.endTime}</div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-2 ${
                            b.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-700' :
                            b.status === BookingStatus.CANCELLED ? 'bg-red-100 text-red-700' :
                            b.status === BookingStatus.BLOCKED ? 'bg-gray-900 text-white' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              b.status === BookingStatus.CONFIRMED ? 'bg-green-500' :
                              b.status === BookingStatus.CANCELLED ? 'bg-red-500' :
                              b.status === BookingStatus.BLOCKED ? 'bg-white' :
                              'bg-yellow-500'
                            }`}></span>
                            {b.status === BookingStatus.BLOCKED ? 'BLOQUÉ' : b.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {b.status === BookingStatus.PENDING && (
                              <button 
                                onClick={() => handleStatusChange(b.id, BookingStatus.CONFIRMED)}
                                className="p-3 bg-green-100 text-green-600 hover:bg-green-600 hover:text-white rounded-2xl transition-all shadow-sm"
                                title="Valider"
                              >
                                <CheckCircle className="w-5 h-5" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleDelete(b.id)}
                              className="p-3 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white rounded-2xl transition-all shadow-sm"
                              title="Supprimer"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
