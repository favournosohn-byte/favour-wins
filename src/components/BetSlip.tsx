import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, X, TrendingUp } from 'lucide-react';
import { Bet } from '../types';
import { useState } from 'react';

interface BetSlipProps {
  bets: Bet[];
  onRemove: (matchId: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function BetSlip({ bets, onRemove, isOpen, onToggle }: BetSlipProps) {
  const [stake, setStake] = useState<string>('100');
  const [isPlaced, setIsPlaced] = useState(false);
  
  const totalOdds = bets.reduce((acc, bet) => acc * bet.odds, 1);
  const count = bets.length;
  
  // Accumulator Bonus (e.g., 5% bonus per game after 3 games)
  const bonusMultiplier = count >= 3 ? 1 + (count * 0.05) : 1;
  const potentialWin = parseFloat(stake || '0') * totalOdds * bonusMultiplier;

  if (count === 0 && !isPlaced) return null;

  if (isPlaced) {
    return (
      <div className="fixed inset-0 z-[100] bg-pawa-black/90 backdrop-blur-md flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-8 w-full max-w-sm text-center border-t-8 border-pawa-vibrant"
        >
          <div className="w-20 h-20 bg-pawa-vibrant rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-pawa-vibrant/40">
            <TrendingUp className="w-10 h-10 text-pawa-black" />
          </div>
          <h2 className="text-2xl font-black italic uppercase tracking-tighter">BET PLACED!</h2>
          <p className="text-gray-400 text-xs font-bold uppercase mt-2 tracking-widest leading-relaxed">
            Good luck! Your ticket is active. <br/> Win potential: <span className="text-pawa-black">{potentialWin.toLocaleString()} FCFA</span>
          </p>
          <button 
            onClick={() => {
              setIsPlaced(false);
              onToggle();
              window.location.reload(); // Simple way to clear state for demo
            }}
            className="w-full bg-pawa-black text-pawa-vibrant font-black py-4 rounded-2xl mt-8 uppercase text-xs tracking-widest"
          >
            Back to Games
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            className="fixed inset-0 bg-black/50 z-[60]"
          />
        )}
      </AnimatePresence>

      <motion.div
        className="fixed bottom-[64px] left-0 right-0 z-[70] bg-white border-t border-gray-200 shadow-2xl overflow-hidden"
        initial={{ y: "100%" }}
        animate={{ y: isOpen ? 0 : "calc(100% - 48px)" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        <div 
          className="h-12 bg-pawa-black text-white flex items-center justify-between px-4 cursor-pointer"
          onClick={onToggle}
        >
          <div className="flex items-center gap-2">
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-pawa-vibrant" />
              <span className="absolute -top-2 -right-2 bg-pawa-vibrant text-pawa-black text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest">Betslip</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-black text-pawa-vibrant">ODDS: {totalOdds.toFixed(2)}</span>
            <span className="text-[10px] font-bold uppercase text-gray-400">{isOpen ? 'Close' : 'View'}</span>
          </div>
        </div>

        {isOpen && (
          <div className="max-h-[60vh] overflow-y-auto p-4 bg-pawa-bg">
            <div className="flex flex-col gap-3">
              {bets.map((bet) => (
                <div key={bet.matchId} className="bg-white p-3 rounded-lg shadow-sm border-l-4 border-pawa-vibrant flex justify-between items-center transition-all hover:translate-x-1">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[9px] text-pawa-muted uppercase font-black tracking-tight">{bet.matchName}</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-black">Selection: {bet.team}</span>
                      <span className="text-xs font-black text-pawa-black bg-pawa-vibrant px-1 rounded">@{bet.odds.toFixed(2)}</span>
                    </div>
                  </div>
                  <X className="w-4 h-4 text-pawa-muted cursor-pointer hover:text-red-500" onClick={() => onRemove(bet.matchId)} />
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex flex-col gap-3 bg-white p-4 rounded-xl shadow-inner border border-gray-100">
              <div className="flex flex-col gap-2 mb-4">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Your Stake (FCFA)</label>
                <input 
                  type="number" 
                  value={stake}
                  onChange={(e) => setStake(e.target.value)}
                  className="w-full bg-gray-50 border border-transparent focus:border-pawa-vibrant rounded-xl p-4 text-sm font-black outline-none transition-all"
                />
              </div>

              <div className="flex justify-between items-center text-sm font-bold border-b border-gray-100 pb-2">
                <span className="uppercase text-[9px] tracking-widest text-gray-400">Total Odds</span>
                <span className="text-pawa-black font-black">{totalOdds.toFixed(2)}</span>
              </div>

              {count >= 3 && (
                <div className="flex justify-between items-center text-sm font-bold border-b border-gray-100 pb-2">
                  <span className="uppercase text-[9px] tracking-widest text-pawa-vibrant bg-black px-1.5 rounded">FAVOUR Bonus ({(bonusMultiplier * 100 - 100).toFixed(0)}%)</span>
                  <span className="text-pawa-black font-black">+{((potentialWin / bonusMultiplier) * (bonusMultiplier - 1)).toFixed(0)}</span>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <span className="uppercase text-[10px] tracking-widest font-black text-pawa-black">Potential Win</span>
                <span className="text-pawa-black font-black text-xl italic">{potentialWin.toLocaleString(undefined, { maximumFractionDigits: 0 })} FCFA</span>
              </div>

              <button 
                onClick={() => setIsPlaced(true)}
                className="w-full bg-pawa-black text-pawa-vibrant font-black py-4 rounded-xl uppercase text-xs tracking-widest shadow-xl shadow-pawa-vibrant/20 active:scale-[0.98] transition-all hover:brightness-110 mt-4"
              >
                Place Bet
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}
