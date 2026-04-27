import { motion } from 'motion/react';
import { Ticket, Trophy } from 'lucide-react';

export default function Jackpot() {
  const matches = [
    { id: 1, home: 'Man Utd', away: 'Liverpool', pick: '2 - 1' },
    { id: 2, home: 'Arsenal', away: 'Chelsea', pick: '2 - 0' },
    { id: 3, home: 'Real Madrid', away: 'Atletico', pick: '1 - 1' },
    { id: 4, home: 'Bayern', away: 'Leipzig', pick: '3 - 1' },
    { id: 5, home: 'Juventus', away: 'Milan', pick: '1 - 0' },
    { id: 6, home: 'PSG', away: 'Marseille', pick: '2 - 1' },
    { id: 7, home: 'Ajax', away: 'PSV', pick: '2 - 2' },
    { id: 8, home: 'Benfica', away: 'Porto', pick: '1 - 2' },
    { id: 9, home: 'Napoli', away: 'Inter', pick: '0 - 0' },
    { id: 10, home: 'Dortmund', away: 'Leverkusen', pick: '2 - 1' },
  ];

  return (
    <div className="p-6">
      <div className="bg-pawa-black rounded-3xl p-8 mb-6 relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-pawa-vibrant">MEGA JACKPOT</span>
          <h2 className="text-4xl font-black italic tracking-tighter text-white mt-2 leading-none text-wrap break-all uppercase">1,000,000,000 FCFA</h2>
          <p className="text-[10px] font-bold text-gray-500 uppercase mt-4 tracking-widest">Predict 10 matches correctly to win</p>
        </div>
        <Trophy className="absolute right-[-20px] bottom-[-20px] w-48 h-48 text-pawa-vibrant opacity-10 rotate-12" />
      </div>

      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
        <div className="bg-gray-50 p-4 border-b border-gray-100 flex justify-between items-center">
            <span className="text-[10px] font-black uppercase text-gray-400">Match Selection</span>
            <span className="text-[10px] font-black uppercase text-pawa-vibrant bg-black px-2 py-1 rounded">10 Games</span>
        </div>
        {matches.map((m, idx) => (
          <div key={m.id} className="p-4 border-b border-gray-50 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black text-gray-300">#0{idx + 1}</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-pawa-vibrant bg-pawa-black/5 px-2 rounded">SOCCER</span>
                <span className="text-[9px] font-black bg-pawa-vibrant/20 text-pawa-black px-2 py-0.5 rounded uppercase italic">AI Pick: {m.pick}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold w-1/3 text-right">{m.home}</span>
              <span className="text-xs font-black italic text-gray-200 mx-4">vs</span>
              <span className="text-sm font-bold w-1/3">{m.away}</span>
            </div>
            <div className="flex gap-2">
              {['1', 'X', '2'].map(choice => (
                <button key={choice} className="flex-1 py-3 border border-gray-100 rounded-xl font-black text-xs hover:bg-pawa-vibrant transition-all">
                  {choice}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full bg-pawa-vibrant text-pawa-black font-black py-5 rounded-3xl mt-6 uppercase tracking-widest shadow-xl sticky bottom-20">
        Submit Jackpot Ticket
      </button>
    </div>
  );
}
