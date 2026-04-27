/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import MatchList from './components/MatchList';
import BetSlip from './components/BetSlip';
import Jackpot from './components/Jackpot';
import { MOCK_MATCHES, CATEGORIES, SPORTS } from './constants';
import { Match, Odds, Bet } from './types';
import { Search, ChevronRight, User, Ticket, Zap, PlaySquare } from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const [selectedBets, setSelectedBets] = useState<Record<string, keyof Odds>>({});
  const [isSlipOpen, setIsSlipOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Popular');
  const [activeSport, setActiveSport] = useState('Football');
  const [activeView, setActiveView] = useState<'Home' | 'Live' | 'My Bets' | 'Virtuals' | 'Jackpot' | 'Menu'>('Home');
  const [showProfileForm, setShowProfileForm] = useState(false);
  
  // Profile Information State
  const [userInfo, setUserInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const filteredMatches = useMemo(() => {
    return MOCK_MATCHES.filter(match => {
      // Sport Filter
      if (match.sport !== activeSport) return false;

      // Category Filter
      if (activeCategory === 'Live Now') return match.isLive;
      if (activeCategory === 'Upcoming') return !match.isLive;
      if (activeCategory === 'Popular') return true; // Show all for popular
      
      return true;
    });
  }, [activeCategory, activeSport]);

  const bets: Bet[] = useMemo(() => {
    return Object.entries(selectedBets).map(([id, selection]) => {
      const match = MOCK_MATCHES.find(m => m.id === id);
      if (!match) return null;
      const oddsValue = match.odds[selection as keyof Odds];
      return {
        matchId: match.id,
        matchName: `${match.homeTeam} v ${match.awayTeam}`,
        team: selection === 'home' ? '1' : selection === 'draw' ? 'X' : '2',
        odds: oddsValue
      };
    }).filter((b): b is Bet => b !== null);
  }, [selectedBets]);

  const handleSelectOdd = (match: Match, selection: keyof Odds) => {
    setSelectedBets(prev => {
      const newBets = { ...prev };
      if (newBets[match.id] === selection) {
        delete newBets[match.id];
      } else {
        newBets[match.id] = selection;
      }
      return newBets;
    });
  };

  const removeBet = (matchId: string) => {
    setSelectedBets(prev => {
      const newBets = { ...prev };
      delete newBets[matchId];
      return newBets;
    });
  };

  return (
    <div className="min-h-screen pb-32">
      <TopNav />
      
      <main className="pt-16 px-0 min-h-screen">
        {activeView === 'Home' && (
          <>
            {/* Horizontal Categories */}
            <div className="bg-white border-b border-gray-100 sticky top-16 z-40 overflow-x-auto whitespace-nowrap scrollbar-hide flex px-4 h-12 items-center gap-6 shadow-sm">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    if (cat === 'Jackpot') setActiveView('Jackpot');
                    else if (cat === 'Virtuals') setActiveView('Virtuals');
                    else if (cat === 'Live Now') setActiveView('Live');
                    else setActiveCategory(cat);
                  }}
                  className={`text-[10px] font-black uppercase tracking-widest h-full px-2 border-b-2 transition-colors ${
                    (activeCategory === cat && activeView === 'Home') ? 'border-pawa-vibrant text-pawa-black' : 'border-transparent text-gray-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Hero / Banners */}
            <div className="p-4 bg-pawa-bg">
              <div className="bg-pawa-black rounded-2xl p-6 text-white flex justify-between items-center overflow-hidden relative shadow-xl">
                 <div className="flex flex-col relative z-10 w-2/3">
                   <span className="text-[9px] font-black uppercase tracking-[0.2em] text-pawa-vibrant">Weekend Special</span>
                   <h2 className="text-3xl font-black italic tracking-tighter leading-none mt-2">1000% WIN BONUS</h2>
                   <p className="text-[10px] font-bold mt-3 opacity-70 leading-relaxed uppercase tracking-wide">Select 3+ games to boost your winnings automatically</p>
                   <button className="mt-5 bg-pawa-vibrant text-pawa-black text-[10px] font-black uppercase py-3 px-6 rounded-lg w-max shadow-lg shadow-pawa-vibrant/20 active:scale-95 transition-all">Play Now</button>
                 </div>
                 <div className="absolute right-[-10px] bottom-[-20px] opacity-10">
                    <Ticket className="w-40 h-40 text-pawa-vibrant rotate-12" />
                 </div>
              </div>
            </div>

            {/* Sports Selector */}
            <div className="bg-white px-4 py-4 flex gap-6 overflow-x-auto scrollbar-hide border-b border-gray-100">
              {SPORTS.map(sport => (
                <button 
                  key={sport.name} 
                  onClick={() => setActiveSport(sport.name)}
                  className="flex flex-col items-center gap-2 group min-w-[64px]"
                >
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center transition-all",
                    activeSport === sport.name 
                      ? "bg-pawa-vibrant shadow-[0_4px_12px_rgba(219,249,1,0.4)]" 
                      : "bg-gray-50 group-hover:bg-pawa-vibrant/20"
                  )}>
                     <span className="text-2xl">{sport.icon}</span>
                  </div>
                  <span className={cn(
                    "text-[9px] font-black uppercase tracking-widest transition-colors",
                    activeSport === sport.name ? "text-pawa-black" : "text-gray-400"
                  )}>{sport.name}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Header */}
            <div className="px-6 py-4 flex justify-between items-center">
               <h2 className="text-xl font-black italic text-pawa-black uppercase tracking-tighter">
                {activeCategory} {activeSport}
               </h2>
               <div className="flex items-center gap-2">
                 <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest bg-white py-1.5 px-4 rounded-full border border-gray-200">
                   {filteredMatches.length} Markets
                 </span>
               </div>
            </div>

            {/* Match List */}
            <MatchList 
              matches={filteredMatches} 
              onSelectOdd={handleSelectOdd} 
              selectedBets={selectedBets}
            />

            {/* Empty State */}
            {filteredMatches.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 px-10 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Search className="text-gray-300 w-8 h-8" />
                </div>
                <h3 className="font-black text-lg uppercase tracking-tighter">No Matches Found</h3>
                <p className="text-[10px] text-gray-400 uppercase font-bold mt-2">Try selecting a different sport or category.</p>
              </div>
            )}
          </>
        )}

        {activeView === 'Jackpot' && (
          <Jackpot />
        )}

        {activeView === 'My Bets' && (
          <div className="p-6 flex flex-col gap-6">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter">My Bets</h2>
            <div className="bg-white rounded-3xl p-10 text-center flex flex-col items-center gap-6 shadow-sm border border-gray-100">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                  <Ticket className="w-10 h-10 text-gray-200" />
                </div>
                <div>
                   <h3 className="font-black text-xl uppercase tracking-tighter">No Settled Bets</h3>
                   <p className="text-[10px] text-gray-400 font-bold uppercase mt-2 max-w-[200px] leading-relaxed">Place your first bet to track your winnings in real-time.</p>
                </div>
                <button 
                  onClick={() => setActiveView('Home')}
                  className="bg-pawa-vibrant text-pawa-black font-black px-10 py-4 rounded-xl uppercase text-xs tracking-widest shadow-lg shadow-pawa-vibrant/20"
                >
                  Start Betting
                </button>
            </div>
          </div>
        )}

        {activeView === 'Live' && (
          <div className="p-6 flex flex-col gap-6">
             <div className="flex justify-between items-end">
               <h2 className="text-3xl font-black italic uppercase tracking-tighter">Live Right Now</h2>
               <span className="text-[10px] font-black bg-pawa-vibrant px-2 py-1 rounded text-pawa-black uppercase">
                 {MOCK_MATCHES.filter(m => m.isLive).length} matches
               </span>
             </div>
             <MatchList 
                matches={MOCK_MATCHES.filter(m => m.isLive)} 
                onSelectOdd={handleSelectOdd} 
                selectedBets={selectedBets}
              />
          </div>
        )}

        {activeView === 'Virtuals' && (
           <div className="p-6 flex flex-col items-center justify-center min-h-[60vh] text-center gap-4">
              <div className="w-20 h-20 bg-pawa-black rounded-3xl flex items-center justify-center shadow-xl shadow-pawa-vibrant/10 mb-4 animate-bounce">
                <PlaySquare className="w-10 h-10 text-pawa-vibrant" />
              </div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter">VIRTUAL SPORTS</h1>
              <div className="bg-pawa-vibrant text-pawa-black px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                Engine Start v2.1
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase max-w-[250px] mt-2">
                Real-time virtual simulations generated by AI. Coming in next update.
              </p>
           </div>
        )}

        {activeView === 'Menu' && (
          <div className="p-8 grid grid-cols-2 gap-4">
             {['Profile', 'Rewards', 'Results', 'Rules', 'Support', 'Log Out'].map(item => (
               <button key={item} className="bg-white p-6 rounded-3xl text-center shadow-sm border border-gray-100 font-black uppercase text-xs tracking-widest hover:bg-pawa-black hover:text-pawa-vibrant transition-all">
                 {item}
               </button>
             ))}
          </div>
        )}

        {/* Empty State */}
        {activeView === 'Home' && filteredMatches.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 px-10 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="text-gray-300 w-8 h-8" />
            </div>
            <h3 className="font-black text-lg uppercase tracking-tighter">No Matches Found</h3>
            <p className="text-[10px] text-gray-400 uppercase font-bold mt-2">Try selecting a different sport or category.</p>
          </div>
        )}

        {/* Information Request Trigger */}
        {activeView === 'Home' && (
          <div className="p-10 flex flex-col items-center gap-6 bg-white mt-6 mx-4 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden group mb-10">
            <div className="absolute top-0 left-0 w-full h-1 bg-pawa-vibrant opacity-0 group-hover:opacity-100 transition-opacity" />
            <User className="w-14 h-14 text-pawa-black" />
            <div className="text-center">
              <h3 className="font-black text-2xl italic tracking-tighter uppercase">Complete Your Profile</h3>
              <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-wide font-bold">Provide your information to start winning with FAVOUR WIN.</p>
            </div>
            <button 
              onClick={() => setShowProfileForm(true)}
              className="bg-pawa-vibrant text-pawa-black font-black px-10 py-4 rounded-xl uppercase text-xs tracking-widest shadow-lg shadow-pawa-vibrant/20 hover:translate-y-[-2px] active:translate-y-[1px] transition-all"
            >
              Enter My Information
            </button>
          </div>
        )}
      </main>

      <BetSlip 
        bets={bets} 
        onRemove={removeBet} 
        isOpen={isSlipOpen} 
        onToggle={() => setIsSlipOpen(!isSlipOpen)} 
      />

      <BottomNav activeView={activeView} onViewChange={setActiveView} />

      {/* Profile Form Modal */}
      {showProfileForm && (
        <div className="fixed inset-0 z-[100] bg-pawa-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300 border-2 border-pawa-vibrant">
            <div className="bg-pawa-black p-8 text-white text-center">
              <h2 className="text-2xl font-black italic text-pawa-vibrant">JOIN FAVOUR WIN</h2>
              <p className="text-[9px] font-black text-gray-500 mt-2 uppercase tracking-[0.3em]">Verification Gateway</p>
            </div>
            <div className="p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. John Doe" 
                  className="w-full bg-gray-50 border border-transparent focus:border-pawa-vibrant rounded-xl p-4 text-sm font-bold shadow-inner outline-none transition-all"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                <div className="flex bg-gray-50 rounded-xl shadow-inner border border-transparent focus-within:border-pawa-vibrant transition-all">
                  <span className="px-4 py-4 text-sm font-black border-r border-gray-100">+254</span>
                  <input 
                    type="tel" 
                    placeholder="700 000 000" 
                    className="w-full bg-transparent p-4 text-sm font-bold outline-none"
                    value={userInfo.phone}
                    onChange={(e) => setUserInfo({...userInfo, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="w-full bg-gray-50 border border-transparent focus:border-pawa-vibrant rounded-xl p-4 text-sm font-bold shadow-inner outline-none transition-all"
                  value={userInfo.email}
                  onChange={(e) => setUserInfo({...userInfo, email: e.target.value})}
                />
              </div>
              <button 
                onClick={() => {
                  alert(`Registration Successful for ${userInfo.name}!\nWelcome to FAVOUR WIN.`);
                  setShowProfileForm(false);
                }}
                className="w-full bg-pawa-vibrant text-pawa-black font-black py-4 rounded-2xl mt-4 uppercase text-xs tracking-widest shadow-xl shadow-pawa-vibrant/20 hover:brightness-110"
              >
                Submit Information
              </button>
              <button 
                onClick={() => setShowProfileForm(false)}
                className="w-full text-gray-400 font-bold py-2 text-[10px] uppercase tracking-widest hover:text-pawa-black transition-colors"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
