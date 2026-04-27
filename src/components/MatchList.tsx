import { motion } from 'motion/react';
import { Match, Odds } from '../types';
import { formatOdds } from '../lib/utils';
import { Clock } from 'lucide-react';

interface MatchListProps {
  matches: Match[];
  onSelectOdd: (match: Match, selection: keyof Odds) => void;
  selectedBets: Record<string, keyof Odds>;
}

export default function MatchList({ matches, onSelectOdd, selectedBets }: MatchListProps) {
  return (
    <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-sm mx-4 mt-2">
      {/* Table Header */}
      <div className="grid grid-cols-12 bg-gray-50/80 p-3 border-b border-gray-100 text-[10px] font-black uppercase text-gray-400 tracking-wider">
        <div className="col-span-6">Match / Time</div>
        <div className="col-span-2 text-center">1</div>
        <div className="col-span-2 text-center">X</div>
        <div className="col-span-2 text-center">2</div>
      </div>

      {matches.map((match) => (
        <div key={match.id} className="grid grid-cols-12 p-3 border-b border-gray-50 items-center hover:bg-gray-50/50 transition-colors">
          <div className="col-span-6 pr-2">
            <div className="flex items-center gap-2 mb-1.5">
              {match.isLive ? (
                <span className="text-[9px] text-[#00BA4E] font-black uppercase animate-pulse">Live {match.minute}</span>
              ) : (
                <span className="text-[9px] text-gray-400 font-bold uppercase">{new Date(match.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              )}
            </div>
            <h3 className="text-sm font-bold leading-tight">
              {match.homeTeam} <span className="text-gray-300 mx-1">vs</span> {match.awayTeam}
            </h3>
            {match.isLive && (
               <div className="text-xs font-black text-pawa-black mt-1">{match.score}</div>
            )}
            {match.aiScorePrediction && (
              <div className="flex items-center gap-1.5 mt-2 bg-pawa-vibrant/10 w-fit px-2 py-0.5 rounded border border-pawa-vibrant/20">
                <span className="text-[8px] font-black uppercase text-pawa-black">AI Pick:</span>
                <span className="text-[10px] font-black italic tracking-tighter text-pawa-black">{match.aiScorePrediction}</span>
              </div>
            )}
          </div>
          
          <div className="col-span-6 grid grid-cols-3 gap-1.5 py-1">
            {(['home', 'draw', 'away'] as const).map((type) => {
              const isSelected = selectedBets[match.id] === type;
              const oddsValue = formatOdds(match.odds[type]);
              
              return (
                <button
                  key={type}
                  onClick={() => onSelectOdd(match, type)}
                  className={`
                    flex flex-col items-center justify-center h-12 rounded border transition-all duration-200
                    ${isSelected 
                      ? 'bg-pawa-vibrant border-pawa-vibrant text-pawa-black scale-[1.05] shadow-lg shadow-pawa-vibrant/20 ring-2 ring-pawa-vibrant' 
                      : 'bg-pawa-bg border-gray-100 text-pawa-black font-bold hover:bg-pawa-vibrant hover:border-pawa-vibrant'}
                  `}
                >
                  <motion.span 
                    key={oddsValue}
                    initial={match.isLive ? { scale: 1.1, color: '#00BA4E' } : {}}
                    animate={{ scale: 1, color: isSelected ? '#111111' : '#111111' }}
                    transition={{ duration: 0.5 }}
                    className="text-xs font-black"
                  >
                    {oddsValue}
                  </motion.span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
