import { Home, Zap, Ticket, PlayCircle, LayoutGrid } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeView: string;
  onViewChange: (view: any) => void;
}

export default function BottomNav({ activeView, onViewChange }: BottomNavProps) {
  const items = [
    { icon: Home, label: 'Home', value: 'Home' },
    { icon: Zap, label: 'Live', value: 'Live' },
    { icon: Ticket, label: 'My Bets', value: 'My Bets' },
    { icon: PlayCircle, label: 'Virtuals', value: 'Virtuals' },
    { icon: LayoutGrid, label: 'Menu', value: 'Menu' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 h-16 flex items-center justify-around px-2 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {items.map((item, idx) => (
        <button 
          key={idx} 
          onClick={() => onViewChange(item.value)}
          className="flex flex-col items-center justify-center gap-1 group w-full relative"
        >
          <item.icon 
            className={cn(
              "w-6 h-6 transition-all",
              activeView === item.value ? "text-pawa-black scale-110" : "text-pawa-muted group-hover:text-pawa-black"
            )} 
          />
          <span className={cn(
            "text-[9px] font-black uppercase tracking-tighter",
            activeView === item.value ? "text-pawa-black" : "text-pawa-muted"
          )}>
            {item.label}
          </span>
          {activeView === item.value && <div className="absolute bottom-0 w-1/3 h-1 bg-pawa-vibrant rounded-t-full" />}
        </button>
      ))}
    </nav>
  );
}
