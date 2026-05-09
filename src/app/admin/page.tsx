import React from "react";
import { 
  TrendingUp, 
  Users, 
  Eye, 
  MessageSquare,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

const stats = [
  { name: "Total Readers", value: "24.5k", change: "+12.5%", icon: Users, color: "text-brand-orange" },
  { name: "Story Views", value: "142k", change: "+8.2%", icon: Eye, color: "text-blue-400" },
  { name: "Engagement", value: "18.3%", change: "+2.4%", icon: TrendingUp, color: "text-green-400" },
  { name: "Comments", value: "1.2k", change: "+5.1%", icon: MessageSquare, color: "text-purple-400" },
];

const recentStories = [
  { id: 1, title: "The Future of Afro-Electronica", status: "Published", author: "Kelvin M.", time: "2h ago" },
  { id: 2, title: "Nairobi Streetwear: A Visual Diary", status: "Draft", author: "Sarah J.", time: "5h ago" },
  { id: 3, title: "Underground Sounds of Kampala", status: "Review", author: "Derrick O.", time: "1d ago" },
  { id: 4, title: "Interview: The Sound of the City", status: "Published", author: "Kelvin M.", time: "2d ago" },
];

export default function AdminPage() {
  return (
    <div className="space-y-10">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="glass p-8 rounded-3xl border border-white/5 group hover:border-brand-orange/30 transition-all duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-white/5 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-[10px] font-black text-green-400 flex items-center gap-1">
                <ArrowUpRight size={12} /> {stat.change}
              </span>
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">{stat.name}</h3>
            <p className="text-3xl font-editorial font-black">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Content */}
        <div className="lg:col-span-8 glass p-10 rounded-3xl border border-white/5">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-editorial font-black uppercase">Recent Content</h3>
            <button className="text-[10px] font-black uppercase tracking-widest text-brand-orange hover:text-white transition-colors">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {recentStories.map((story) => (
              <div key={story.id} className="flex items-center justify-between p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-xl bg-surface-muted flex items-center justify-center font-black text-white/20">
                    #{story.id}
                  </div>
                  <div>
                    <h4 className="font-bold text-white group-hover:text-brand-orange transition-colors">
                      {story.title}
                    </h4>
                    <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mt-1">
                      By {story.author} • {story.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    {story.status === "Published" ? (
                      <CheckCircle2 size={14} className="text-green-400" />
                    ) : story.status === "Draft" ? (
                      <Clock size={14} className="text-yellow-400" />
                    ) : (
                      <AlertCircle size={14} className="text-blue-400" />
                    )}
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      story.status === "Published" ? "text-green-400" : 
                      story.status === "Draft" ? "text-yellow-400" : "text-blue-400"
                    }`}>
                      {story.status}
                    </span>
                  </div>
                  <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions / Activity */}
        <div className="lg:col-span-4 space-y-8">
           <div className="glass p-10 rounded-3xl border border-white/5">
            <h3 className="text-xl font-editorial font-black uppercase mb-8">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-4">
              <button className="w-full py-4 bg-brand-orange text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-white hover:text-black transition-all">
                New Article
              </button>
              <button className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-white/10 transition-all">
                Schedule Issue
              </button>
              <button className="w-full py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-white/10 transition-all">
                Manage Artists
              </button>
            </div>
          </div>

          <div className="glass p-10 rounded-3xl border border-white/5">
            <h3 className="text-xl font-editorial font-black uppercase mb-8">Latest Comments</h3>
            <div className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/10" />
                    <span className="text-[10px] font-black text-white/50">User #2049</span>
                  </div>
                  <p className="text-xs text-white/70 line-clamp-2">
                    "This interview with Xenia is exactly what the scene needs. More of this please!"
                  </p>
                  <span className="text-[8px] font-black uppercase text-brand-orange/50">on Story: The Future of Afro-Electronica</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
