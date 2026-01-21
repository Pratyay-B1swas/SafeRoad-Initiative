import React, { useState } from 'react';
import NavBar from '../components/NavBar';

const Resources: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All Resources');
  const filters = ['All Resources', 'Video Tutorials', 'Infographics', 'PDF Guides'];

  return (
    <div className="flex flex-col min-h-screen font-display bg-background-light text-text-main overflow-x-hidden antialiased">
      <NavBar logoText="SafeRoads Initiative" />

      <main className="flex flex-col flex-grow">
        {/* Hero */}
        <section className="w-full bg-white pt-12 pb-8 px-4 border-b border-neutral-surface">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[#8d835e] text-sm font-medium uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">local_library</span>
                <span>Library</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                Road Safety <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-600">Educational Resources</span>
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
                Explore our comprehensive collection of expert guides, training videos, and statistical data designed to keep our community safe on the road.
              </p>
            </div>
          </div>
        </section>

        {/* Filters & Search */}
        <section className="w-full bg-white py-6 px-4 sticky top-20 z-40 shadow-sm">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              {/* Chips */}
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
                {filters.map(filter => (
                  <button 
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 h-9 px-5 rounded-full text-sm font-medium transition-all ${activeFilter === filter ? 'bg-text-main text-white shadow-lg' : 'bg-neutral-surface text-text-main hover:bg-gray-200'}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              {/* Search */}
              <div className="relative w-full md:w-72">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </span>
                <input 
                  type="text" 
                  className="w-full h-10 pl-10 pr-4 rounded-lg bg-white border border-gray-200 text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-gray-400" 
                  placeholder="Search topics..."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="w-full bg-[#FAFAFA] py-12 px-4 grow">
          <div className="max-w-[960px] mx-auto">
            {/* Featured Item */}
            <div className="mb-12">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">star</span>
                Featured Resource
              </h3>
              <div className="flex flex-col md:flex-row items-stretch overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100">
                <div className="relative w-full md:w-3/5 h-64 md:h-auto bg-cover bg-center group cursor-pointer" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUtPc0xw39aLZgWLZlr6XSFTclNR5cG-OnQH_jeT4yjM9XzSKLEliN2cMlsNLMgJA_o0wjLDzjr5NL1gXGF2n3hZN0JUSf6MaHSd9vW5upyGfLXierimpYXlHsAXSyka0ciBxWsO4rjbwrtmAE2WxtuJS2TqLaF59bmG4pxouVJ5mVwA1I01CQwk7kxzfpsScH6QP9rqSeAWX3JOPYoO6LaBZwA33DnUvsU5zdZ_ASXBMsVBl0eW3JFbMxbUE1wcAbhGBn9rIUCEA')"}}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-16 rounded-full bg-primary/90 flex items-center justify-center backdrop-blur-sm shadow-lg transform group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-text-main text-[32px] ml-1">play_arrow</span>
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-bold px-2 py-1 rounded">12:45</div>
                </div>
                <div className="flex flex-col p-6 justify-center w-full md:w-2/5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">Course</span>
                  </div>
                  <h3 className="text-2xl font-bold text-text-main mb-2 leading-tight">Mastering Defensive Driving</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    A comprehensive video module covering situational awareness, hazard perception, and emergency braking techniques.
                  </p>
                  <button className="w-full h-10 flex items-center justify-center gap-2 bg-primary hover:bg-yellow-400 text-text-main text-sm font-bold rounded-lg transition-colors">
                    <span>Start Course</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Resource Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  type: "Video",
                  icon: "videocam",
                  title: "Cyclist Right of Way",
                  desc: "Understanding lane sharing rules and interactions at intersections.",
                  meta: "05:12",
                  bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuAADiQtD8Ma_q_oSf_L6IkdmN0PVC5mohr86Mc14wfe9FFGTU_zN7Kz4P2_25Yyvwx-XogjHwrjF-tYrXdH-7V_pqpuUTsLFIoL63QwhBqET3ieOaSgu9G9gaeY4j1nAWJS7YyfP_K_XlwYwXxYJMBrzi7-Sr4BsDoY-JSH3ZOUY4FLLXsqXbz6YMF-TQSDNtpRNYRMxdygxMqFXDLv04Wdqt-GCEeca6vDcxfdBRJMM2aYGG6h8i8-k_3HzvYRn7XaVfcz3x8ohZY",
                  cta: "Watch Now",
                  ctaIcon: "play_circle"
                },
                {
                  type: "PDF Guide",
                  icon: "picture_as_pdf",
                  title: "Child Seat Manual 2024",
                  desc: "Official installation guide for all age groups and vehicle types.",
                  meta: "2.4 MB",
                  bg: null,
                  isPdf: true,
                  cta: "Download",
                  ctaIcon: "download"
                },
                {
                  type: "Infographic",
                  icon: "bar_chart",
                  title: "Stopping Distances @ 50km/h",
                  desc: "Visual chart breaking down reaction time versus braking distance.",
                  meta: "PNG",
                  bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0OXJGAGsWlfNkNzgpJHhm3MAZ4xig6ksgi-SZLm8-J4bmNNMsTfMIMrgkF7kiWyOSCZNSOormUbbaVMGZm-y17nwW_7sNBel-HlBmQzHNhkLYWpnDwxo6cX0rFwlgcFcDe9WeFdAO8_xPu8gJrJ9uY9ZUlAevsxLjGoS8edXn6FO7DZSojEnin7s1oozJdqs-nmUi8Y_0aP-NsqA87ikMx9QT_X0WYuQfZWQ1eMzOnk8PZT1Qjql-_LI_zJjEy4T53IT8su1Uc3k",
                  cta: "View",
                  ctaIcon: "visibility"
                },
                 {
                  type: "Video",
                  icon: "videocam",
                  title: "Winter Tire Guide",
                  desc: "When to switch, tread depth requirements, and handling on ice.",
                  meta: "08:30",
                  bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4JbBtqi9Mya7QonEek_K7TdAt1aa4SqVgRmdDUOb9MEym_Xl555rqubgTx5nVezme5wsZIQMg_4cge7VRIUmLq89ICDXluUIuHhqhpfhccCJKn0JpW5SniQU6MilHaAzPsLwPZyLEiePQyKUQUSBFMXlYU7aUut1IVDKTfgbLRy0obj8MONDA7vXUA1-_euSNFLv_4U9cE1459sL7xx6CS2jKSbLrv-TrJ74b-J_5Bao2NYyPPJEyfIc2KNaOi2C7Xx5-8GRDA8Y",
                  cta: "Watch Now",
                  ctaIcon: "play_circle"
                },
                {
                  type: "PDF Guide",
                  icon: "picture_as_pdf",
                  title: "Teen Driver Handbook",
                  desc: "A complete guide for new drivers and their parents.",
                  meta: "5.1 MB",
                  bg: null,
                  isPdf: true,
                  cta: "Download",
                  ctaIcon: "download"
                },
                 {
                  type: "Video",
                  icon: "videocam",
                  title: "Pedestrian Awareness",
                  desc: "Key signals and right-of-way rules every driver must know.",
                  meta: "04:15",
                  bg: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx6SIh9EUi9tWzH04PVwv3VtZr4zAZeaqCQOXOeEMHsctpNVvrMYB9OFnu6R8dHnwgS6qTAlLimcQbCS0tngKdHQ014234Jk7KWt-bs4ZH2NRriqq6Pb_wDDqy0zRs9jd5axEQbs6J6hc5NFfdzzBEt8D5jHk1RKyUpUe-1nfUOOR7zeIxT7wieM5xY2VrUo7cIrMpVm2dGyT6SSc3NhK6SKbSu0qjEnaq8lwIdoSiAPzqImfFlkVZtONz_6twXooRacToaSW66Ps",
                  cta: "Watch Now",
                  ctaIcon: "play_circle"
                }
              ].map((card, i) => (
                <div key={i} className="group flex flex-col bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  {card.isPdf ? (
                    <div className="relative aspect-video w-full bg-neutral-100 flex items-center justify-center p-6">
                      <div className="w-full h-full bg-white shadow-sm border border-gray-200 rounded flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 size-12 bg-red-500/10 rounded-bl-full"></div>
                        <span className="material-symbols-outlined text-4xl text-red-500 mb-2">picture_as_pdf</span>
                        <span className="text-[10px] font-bold text-neutral-400 uppercase">PDF Guide</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-video w-full bg-cover bg-center" style={{backgroundImage: `url('${card.bg}')`}}>
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1">
                        <span className={`material-symbols-outlined text-[14px] ${card.type === 'Infographic' ? 'text-purple-600' : 'text-primary'}`}>{card.icon}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wide">{card.type}</span>
                      </div>
                      {card.type === 'Video' && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="size-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-text-main">play_arrow</span>
                          </div>
                        </div>
                      )}
                      {card.type !== 'Infographic' && !card.isPdf && <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">{card.meta}</span>}
                      {card.type === 'Infographic' && <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>}
                    </div>
                  )}
                  
                  <div className="p-4 flex flex-col flex-1">
                    <h4 className="font-bold text-text-main text-lg leading-snug mb-2">{card.title}</h4>
                    <p className="text-sm text-neutral-500 mb-4 line-clamp-2">{card.desc}</p>
                    <div className="mt-auto flex items-center justify-between gap-3">
                      {card.isPdf || card.type === 'Infographic' ? <span className="text-xs font-mono text-neutral-400">{card.meta}</span> : null}
                      <button className={`w-full py-2 px-4 ${card.type === 'Video' ? 'bg-primary/10 hover:bg-primary text-text-main' : 'border border-gray-200 hover:border-primary hover:bg-primary/5 text-text-main'} font-bold text-sm rounded-lg transition-all flex items-center justify-center gap-2 group/btn`}>
                        {card.cta}
                        <span className="material-symbols-outlined text-[16px] transition-transform group-hover/btn:translate-x-1">{card.ctaIcon}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-12 flex justify-center">
              <button className="bg-white border border-gray-200 text-text-main px-8 py-3 rounded-full font-medium hover:bg-neutral-surface transition-colors shadow-sm">
                Load More Resources
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="w-full bg-text-main text-white py-16 px-4">
          <div className="max-w-[960px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h3 className="text-2xl font-bold mb-2 text-primary">Stay Safe. Stay Informed.</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Sign up for our seasonal safety alerts, new regulation updates, and monthly educational digests.</p>
            </div>
            <div className="w-full max-w-md">
              <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
                <input className="flex-1 px-4 py-3 rounded-lg bg-[#2a2a2a] border border-[#444] text-white text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="Enter your email" type="email" />
                <button className="px-6 py-3 bg-primary hover:bg-yellow-400 text-text-main font-bold rounded-lg transition-colors whitespace-nowrap">
                  Sign Up
                </button>
              </form>
              <p className="text-xs text-gray-500 mt-2">We care about your data in our privacy policy.</p>
            </div>
          </div>
        </section>

        {/* Footer Small */}
        <footer className="bg-white border-t border-gray-100 py-8 px-4">
          <div className="max-w-[960px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-text-main">
              <span className="material-symbols-outlined text-primary">health_and_safety</span>
              <span className="font-bold text-sm">SafeRoads Initiative</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Accessibility</a>
            </div>
            <div className="text-xs text-gray-400">
              © 2024 SafeRoads Initiative. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Resources;