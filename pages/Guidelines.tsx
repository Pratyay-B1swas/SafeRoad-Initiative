import React from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const Guidelines: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      <NavBar logoText="RoadWise" />
      
      <main className="flex-grow flex flex-col items-center justify-center py-16 px-4 sm:px-8 lg:px-40 bg-white">
        <div className="w-full max-w-6xl flex flex-col gap-12">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold uppercase tracking-wide text-yellow-700">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Safety Awareness
            </div>
            <h1 className="text-text-main text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Safety for Everyone <br className="hidden sm:block"/> on the Road
            </h1>
            <p className="text-gray-500 text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
              Whether you are behind the wheel, on foot, or on two wheels, we all share the responsibility to keep our roads safe. Follow these essential guidelines.
            </p>
          </div>

          {/* Guidelines Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Driver Card */}
            <div className="group flex flex-col h-full bg-white border border-border-light rounded-xl p-6 md:p-8 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:border-primary/50 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex flex-col gap-6 flex-grow">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full bg-primary flex items-center justify-center text-text-main shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-3xl">directions_car</span>
                  </div>
                  <h3 className="text-2xl font-bold text-text-main">Drivers</h3>
                </div>
                <div className="w-full h-px bg-border-light"></div>
                <ul className="flex flex-col gap-4 text-gray-600 text-base leading-relaxed">
                  {["Obey all posted speed limits, especially in school zones.", "Never text and drive. Keep your eyes on the road.", "Yield to pedestrians at all crosswalks and intersections.", "Always check blind spots before changing lanes."].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-primary mt-1 text-xs">
                        <span className="material-symbols-outlined fill text-lg">square</span>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-dashed border-border-light">
                <a href="#" className="inline-flex items-center gap-2 text-text-main font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
                  Driver's Manual
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Pedestrian Card */}
            <div className="group flex flex-col h-full bg-white border border-border-light rounded-xl p-6 md:p-8 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:border-primary/50 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex flex-col gap-6 flex-grow">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full bg-primary flex items-center justify-center text-text-main shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-3xl">directions_walk</span>
                  </div>
                  <h3 className="text-2xl font-bold text-text-main">Pedestrians</h3>
                </div>
                <div className="w-full h-px bg-border-light"></div>
                <ul className="flex flex-col gap-4 text-gray-600 text-base leading-relaxed">
                   {["Use designated crosswalks whenever possible.", "Look left-right-left before stepping into the street.", "Wear reflective clothing or carry a light at night.", "Avoid phone distractions while walking near traffic."].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-primary mt-1 text-xs">
                        <span className="material-symbols-outlined fill text-lg">square</span>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-dashed border-border-light">
                <a href="#" className="inline-flex items-center gap-2 text-text-main font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
                  Walking Tips
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
              </div>
            </div>

            {/* Cyclist Card */}
            <div className="group flex flex-col h-full bg-white border border-border-light rounded-xl p-6 md:p-8 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:border-primary/50 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex flex-col gap-6 flex-grow">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full bg-primary flex items-center justify-center text-text-main shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-3xl">directions_bike</span>
                  </div>
                  <h3 className="text-2xl font-bold text-text-main">Cyclists</h3>
                </div>
                <div className="w-full h-px bg-border-light"></div>
                <ul className="flex flex-col gap-4 text-gray-600 text-base leading-relaxed">
                   {["Wear a properly fitted helmet on every ride.", "Use clear hand signals when turning or stopping.", "Ride with the flow of traffic, not against it.", "Equip your bike with front and rear lights for night safety."].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-primary mt-1 text-xs">
                        <span className="material-symbols-outlined fill text-lg">square</span>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-6 border-t border-dashed border-border-light">
                <a href="#" className="inline-flex items-center gap-2 text-text-main font-bold text-sm uppercase tracking-wide group-hover:gap-3 transition-all">
                  Cycling Safety
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Tip Banner */}
          <div className="mt-8 w-full bg-neutral-50 border border-border-light rounded-lg p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary text-3xl shrink-0">lightbulb</span>
              <div>
                <h4 className="text-lg font-bold text-text-main mb-1">Did you know?</h4>
                <p className="text-gray-600 text-sm max-w-xl">
                  Accidents are 90% preventable if all parties follow basic rules of the road. Awareness is the first step towards zero fatalities.
                </p>
              </div>
            </div>
            <Link to="/statistics" className="whitespace-nowrap px-5 py-2.5 rounded-lg border border-text-main text-text-main font-bold text-sm hover:bg-text-main hover:text-white transition-colors">
              View Statistics
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Guidelines;