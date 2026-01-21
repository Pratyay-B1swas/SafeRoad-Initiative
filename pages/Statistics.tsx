import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import NavBar from '../components/NavBar';

const data = [
  { year: '2019', rate: 100 },
  { year: '2020', rate: 85 },
  { year: '2021', rate: 65 },
  { year: '2022', rate: 45 },
  { year: '2023', rate: 30 },
  { year: '2024', rate: 22 },
];

const Statistics: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <NavBar logoText="Road Safety Initiative" />
      
      <main className="bg-[#212121] text-white w-full py-16 md:py-24 flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-16">
          
          {/* Header Group */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-primary mb-3">
                <span className="material-symbols-outlined">analytics</span>
                <span className="uppercase tracking-widest text-xs font-bold">Annual Impact Report</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4">
                Safety by the Numbers: <br />The Real Impact
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                While significant progress is being made in urban planning and driver education, road safety requires constant vigilance. Here is the data driving our latest initiatives for the 2024 fiscal year.
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-sm text-gray-400 font-medium">Data updated: October 2024</span>
              <button className="flex items-center gap-2 text-primary hover:text-white transition-colors font-bold text-sm">
                <span>View Methodology</span>
                <span className="material-symbols-outlined text-sm">arrow_outward</span>
              </button>
            </div>
          </div>

          {/* Key Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { val: "-15%", icon: "trending_down", title: "Reduction in urban collisions", desc: "Compared to 2022 baseline statistics across major metropolitan areas.", color: "green" },
              { val: "2.5M", icon: "check_circle", title: "Safe trips recorded", desc: "Successfully monitored trips without safety infractions this year.", color: "primary" },
              { val: "500+", icon: "favorite", title: "Lives estimated saved", desc: "Direct result of new intersection safety protocols and rapid response.", color: "primary" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-3 group">
                <div className="flex items-center justify-between">
                  <span className="text-primary text-5xl md:text-6xl font-extrabold tracking-tight">{stat.val}</span>
                  <span className={`material-symbols-outlined ${stat.color === 'green' ? 'text-green-500 bg-green-500/10' : 'text-primary bg-primary/10'} text-3xl p-2 rounded-full`}>{stat.icon}</span>
                </div>
                <div className="h-0.5 w-full bg-white/10 group-hover:bg-primary/50 transition-colors"></div>
                <p className="text-lg font-medium text-white">{stat.title}</p>
                <p className="text-sm text-gray-400">{stat.desc}</p>
              </div>
            ))}
          </div>

          {/* Visualizations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
            
            {/* Main Chart */}
            <div className="lg:col-span-8 bg-white/5 border border-white/10 rounded-xl p-6 md:p-8">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Accident Rate Decline</h3>
                  <p className="text-sm text-gray-400">5-Year Trend Analysis (2019 - 2024)</p>
                </div>
                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_downward</span>
                  22% Overall Decrease
                </div>
              </div>
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ffc800" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ffc800" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="year" stroke="#6b7280" tick={{fill: '#9ca3af'}} axisLine={false} tickLine={false} dy={10} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', color: '#000' }}
                      itemStyle={{ color: '#000', fontWeight: 'bold' }}
                      cursor={{ stroke: '#ffc800', strokeWidth: 1, strokeDasharray: '5 5' }}
                    />
                    <Area type="monotone" dataKey="rate" stroke="#ffc800" strokeWidth={3} fillOpacity={1} fill="url(#colorRate)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Secondary Chart: Compliance Metrics */}
            <div className="lg:col-span-4 flex flex-col justify-between bg-white/5 border border-white/10 rounded-xl p-6 md:p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">Safety Compliance</h3>
                <p className="text-sm text-gray-400">Current adherence to safety regulations</p>
              </div>
              <div className="flex flex-col gap-8 flex-1 justify-center">
                {[
                  { label: "Seatbelt Usage", val: 94, icon: "airline_seat_recline_extra" },
                  { label: "Speed Limit Adherence", val: 78, icon: "speed" },
                  { label: "Helmet Compliance", val: 82, icon: "sports_motorsports" },
                  { label: "Sobriety Checks", val: 98, icon: "no_drinks" }
                ].map((item, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-medium text-white flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-lg">{item.icon}</span>
                        {item.label}
                      </span>
                      <span className="text-lg font-bold text-primary">{item.val}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: `${item.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="bg-primary rounded-2xl p-8 md:p-12 relative overflow-hidden mt-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/5 rounded-full -ml-10 -mb-10 blur-xl"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-2xl">
                <h3 className="text-2xl md:text-3xl font-bold text-text-main mb-2">Dive deeper into the annual safety audit</h3>
                <p className="text-text-main/80 text-lg">Download the comprehensive 2024 report containing granular data by region, vehicle type, and demographic.</p>
              </div>
              <div className="flex-shrink-0">
                <button className="bg-background-dark hover:bg-black text-white px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  <span className="material-symbols-outlined">download</span>
                  Download Full Report (PDF)
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-white/5">
            <p className="text-xs text-gray-500 uppercase tracking-widest">Source: National Transport Department Statistics • Validated October 15, 2024</p>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500">© 2024 Road Safety Initiative. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-text-main transition-colors"><span className="material-symbols-outlined">social_leaderboard</span></a>
            <a href="#" className="text-gray-400 hover:text-text-main transition-colors"><span className="material-symbols-outlined">close</span></a>
            <a href="#" className="text-gray-400 hover:text-text-main transition-colors"><span className="material-symbols-outlined">post_add</span></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Statistics;