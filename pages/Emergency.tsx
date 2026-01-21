import React from 'react';
import NavBar from '../components/NavBar';

const Emergency: React.FC = () => {
  return (
    <div className="bg-background-light font-display text-text-main min-h-screen flex flex-col">
      <NavBar logoText="SafeRoads" transparent />

      {/* Emergency Banner */}
      <section className="w-full bg-primary text-text-main py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "24px 24px" }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-10 items-start lg:items-center justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-3xl">sos</span>
                <h2 className="text-lg font-bold uppercase tracking-wider opacity-80">Emergency Response</h2>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 tracking-tight">
                24/7 Helpline Support
              </h1>
              <p className="text-lg font-medium opacity-90 leading-relaxed max-w-md">
                Immediate assistance for road accidents and hazards. Services are available round the clock.
              </p>
            </div>
            {/* Emergency Numbers Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
              <a href="tel:108" className="group flex items-center gap-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border-2 border-transparent hover:border-black transition-all cursor-pointer min-w-[240px]">
                <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">ambulance</span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-gray-600">Ambulance</p>
                  <p className="text-4xl font-black text-text-main group-hover:underline decoration-4 decoration-primary underline-offset-4">108</p>
                </div>
              </a>
              <a href="tel:100" className="group flex items-center gap-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border-2 border-transparent hover:border-black transition-all cursor-pointer min-w-[240px]">
                <div className="bg-blue-50 text-blue-600 p-3 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">local_police</span>
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-gray-600">Police</p>
                  <p className="text-4xl font-black text-text-main group-hover:underline decoration-4 decoration-primary underline-offset-4">100</p>
                </div>
              </a>
            </div>
          </div>
          {/* Secondary Helpline Strip */}
          <div className="mt-8 pt-6 border-t border-black/10 flex flex-wrap gap-x-8 gap-y-2 text-sm font-bold opacity-80">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">car_crash</span>
              <span>Roadside Assistance: <span className="underline">1033</span></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">woman</span>
              <span>Women's Helpline: <span className="underline">1091</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Action Center Grid */}
      <section className="flex-1 py-16 bg-neutral-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-text-main tracking-tight">Take Action</h2>
              <p className="text-gray-600 mt-2 text-lg">Join us in making our roads safer for everyone.</p>
            </div>
            <div className="hidden md:block h-px flex-1 bg-gray-200 ml-8 mb-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            
            {/* Card 1: Campaign */}
            <div className="flex flex-col h-full rounded-xl overflow-hidden bg-white shadow-sm border border-gray-100 group hover:shadow-md transition-shadow">
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                <img 
                  alt="Group of volunteers" 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvQrjTie3pZzRiJPdMk_3dgPu6mckz29B5SbQE330_bOOUpP_FzGmxMrL4QAZmI23XXEnWVht_NAJdcG3r-yGsbSyaxzfDaGeUWJ3KMgeEoXcN2ip1peFnTIvZ_fCb0SxPodN6CWEYJPDw-bZbwm9GonoNGKsK75p5I84-ZuWmegWjYarH-JmmjqVCtYb7ZzqvWyN2KBYRHwl1OMkGJHRj02dT2qbzYrOSTE6dmcwI1PQ0VB2CGa7hglZpBuhsDpeVe9aD-ugaByQ"
                />
                <div className="absolute bottom-0 left-0 p-6 z-20">
                  <span className="inline-block px-2 py-1 mb-2 text-xs font-bold uppercase tracking-wider text-black bg-primary rounded-sm">New Campaign</span>
                  <h3 className="text-2xl font-bold text-white leading-tight">Road Safety Hero</h3>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-gray-600 mb-6 flex-1">
                  Pledge to follow traffic rules, assist in emergencies, and protect your community. Join over 10,000 active heroes today.
                </p>
                <button className="w-full py-3 px-4 bg-primary hover:bg-primary-dark text-text-main font-bold rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <span>Take the Pledge</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Card 2: Resources */}
            <div className="flex flex-col h-full rounded-xl bg-white shadow-sm border border-gray-100 p-6 lg:p-8">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-3xl">campaign</span>
              </div>
              <h3 className="text-xl font-bold text-text-main mb-3">Share Awareness</h3>
              <p className="text-gray-600 mb-6 flex-1">
                Education is prevention. Download our digital kit including posters, social media graphics, and safety checklists to spread the word in your school or office.
              </p>
              <div className="space-y-3 mt-auto">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <span className="material-symbols-outlined text-gray-500">folder_zip</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">Social_Media_Kit_v2.zip</p>
                    <p className="text-xs text-gray-500">12.5 MB • Updated yesterday</p>
                  </div>
                </div>
                <button className="w-full py-3 px-4 bg-transparent border-2 border-gray-200 hover:border-black text-text-main font-bold rounded-lg flex items-center justify-center gap-2 transition-colors">
                  <span className="material-symbols-outlined">download</span>
                  <span>Download Kit</span>
                </button>
              </div>
            </div>

            {/* Card 3: Report Form */}
            <div className="flex flex-col h-full rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 lg:p-8 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center">
                      <span className="material-symbols-outlined">report_problem</span>
                    </div>
                    <h3 className="text-xl font-bold text-text-main">Report Issue</h3>
                  </div>
                  <div className="flex items-center gap-1 opacity-50" title="Official Submission Portal">
                    <span className="material-symbols-outlined text-sm">verified_user</span>
                    <span className="text-xs font-bold uppercase">Official</span>
                  </div>
                </div>
                <form className="flex flex-col gap-4 flex-1">
                  <div>
                    <label htmlFor="location" className="block text-sm font-bold text-gray-700 mb-1">Location</label>
                    <div className="relative">
                      <input type="text" id="location" placeholder="e.g. Main St & 5th Ave" className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow" />
                      <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">location_on</span>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="issue-type" className="block text-sm font-bold text-gray-700 mb-1">Issue Type</label>
                    <div className="relative">
                      <select id="issue-type" className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-900 focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none transition-shadow">
                        <option>Pothole / Road Damage</option>
                        <option>Broken Traffic Light</option>
                        <option>Missing Signage</option>
                        <option>Dangerous Obstruction</option>
                        <option>Other</option>
                      </select>
                      <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-400 text-lg">category</span>
                      <span className="material-symbols-outlined absolute right-3 top-2.5 text-gray-400 text-lg pointer-events-none">expand_more</span>
                    </div>
                  </div>
                  <div className="flex-1 min-h-[100px]">
                    <label htmlFor="description" className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                    <textarea id="description" rows={3} placeholder="Describe the hazard..." className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow resize-none h-full"></textarea>
                  </div>
                  <button type="button" className="mt-2 w-full py-3 px-4 bg-text-main text-white hover:bg-gray-800 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors">
                    <span>Submit Report</span>
                    <span className="material-symbols-outlined text-lg">send</span>
                  </button>
                </form>
              </div>
              <div className="h-1.5 bg-gray-100 border-t border-gray-200" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/diagmonds-light.png')" }}></div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Emergency;