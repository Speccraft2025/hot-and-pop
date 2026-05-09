import React from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Music, 
  BookOpen, 
  Settings, 
  LogOut,
  Bell
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-[#050505] text-white overflow-hidden">
      {/* Admin Sidebar */}
      <aside className="w-64 border-r border-white/5 flex flex-col glass z-50">
        <div className="p-8 border-b border-white/5">
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-editorial text-xl font-black tracking-tighter text-white">
              HOT <span className="text-brand-orange">&</span> POP
            </span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-brand-orange/70 ml-0.5 font-bold">
              Editor's Studio
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2">
          {[
            { name: "Overview", icon: LayoutDashboard, href: "/admin" },
            { name: "Stories", icon: FileText, href: "/admin/content" },
            { name: "Artists", icon: Users, href: "/admin/artists" },
            { name: "Music", icon: Music, href: "/admin/music" },
            { name: "Issues", icon: BookOpen, href: "/admin/issues" },
          ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all group"
            >
              <item.icon size={20} className="text-white/40 group-hover:text-brand-orange transition-colors" />
              <span className="text-sm font-bold uppercase tracking-widest text-white/70 group-hover:text-white">
                {item.name}
              </span>
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5 space-y-2">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-white/40 hover:text-white">
            <Settings size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Settings</span>
          </button>
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-brand-red/60 hover:text-brand-red">
            <LogOut size={20} />
            <span className="text-sm font-bold uppercase tracking-widest">Logout</span>
          </button>
        </div>
      </aside>

      {/* Admin Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 glass shrink-0">
          <h2 className="text-lg font-editorial font-black uppercase tracking-tight">
            Dashboard
          </h2>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-white/40 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-orange rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-white/5">
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold">Admin User</span>
                <span className="text-[10px] text-white/30 uppercase font-black">Chief Editor</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center font-black text-brand-orange">
                AU
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}
