import { Search, Menu } from 'lucide-react';

export default function TopNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-pawa-black text-white h-16 flex items-center justify-between px-6 shadow-xl">
      <div className="flex items-center gap-6">
        <Menu className="w-6 h-6 cursor-pointer text-pawa-vibrant" />
        <div className="flex flex-col -space-y-2">
          <span className="text-xl font-black tracking-tighter text-pawa-vibrant italic uppercase">FAVOUR</span>
          <span className="text-xl font-black tracking-tighter text-white italic uppercase ml-4">WIN</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Search className="w-5 h-5 cursor-pointer text-gray-400 hover:text-pawa-vibrant" />
        <button className="text-xs font-bold uppercase py-2 px-4 border border-white/20 rounded hover:bg-white/10 transition-colors">Login</button>
        <button className="text-xs font-bold uppercase py-2 px-4 bg-pawa-vibrant text-black rounded shadow-[0_0_15px_rgba(219,249,1,0.3)]">Join Now</button>
      </div>
    </nav>
  );
}
