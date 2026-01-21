import React from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden bg-background-light">
      <NavBar logoText="SafeRoads" />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-background-light">
          <div className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
              {/* Content Column */}
              <div className="lg:col-span-5 flex flex-col justify-center px-6 py-12 md:px-12 lg:pl-20 lg:pr-12 xl:pl-32">
                <div className="flex flex-col gap-6 max-w-lg">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 w-fit">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs font-bold uppercase tracking-wide text-gray-600">Annual Safety Report Released</span>
                  </div>
                  <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-black leading-[1.05] tracking-tight text-text-main">
                    Your Safety,<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-600">Our Priority.</span>
                  </h1>
                  <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-normal">
                    Together, we can create safer streets for pedestrians, cyclists, and drivers. Learn the rules, share the road, and save lives.
                  </p>
                  <div className="flex flex-wrap gap-4 mt-4">
                    <Link to="/emergency" className="flex h-12 md:h-14 px-8 items-center justify-center rounded-lg bg-primary hover:bg-yellow-400 text-text-main text-base font-bold shadow-lg shadow-yellow-500/20 transition-all hover:scale-[1.02]">
                      Take the Safety Pledge
                      <span className="material-symbols-outlined ml-2">arrow_forward</span>
                    </Link>
                    <Link to="/statistics" className="flex h-12 md:h-14 px-6 items-center justify-center rounded-lg bg-white border-2 border-neutral-200 hover:border-text-main text-text-main text-base font-bold transition-all">
                      View Safety Statistics
                    </Link>
                  </div>
                  
                  {/* Trust Indicators */}
                  <div className="mt-12 pt-8 border-t border-neutral-200">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Trusted Partners</p>
                    <div className="flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                      <div className="h-8 w-8 bg-current rounded-full" title="Partner 1"></div>
                      <div className="h-8 w-8 bg-current rounded-full" title="Partner 2"></div>
                      <div className="h-8 w-8 bg-current rounded-full" title="Partner 3"></div>
                      <div className="h-8 w-8 bg-current rounded-full" title="Partner 4"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Column */}
              <div className="lg:col-span-7 relative min-h-[400px] lg:h-auto">
                <div className="absolute inset-0 m-4 lg:m-6 rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    alt="Aerial view of a clean organized safe urban intersection" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzP61pnLJeMphZluKGtU5qSe_GV8dym3sxDVWn2vdJByerNK-7USuhIIUvLs7_iqEMfGOwPyE0cjyFLxeiQwXWcnX6wRz41asknqxYXH4eWPl85yP1yD7QTxFdGqHXFoV5aDkJskzfGU4YFMUE_JV8Lbd8B1Hh2rCZ80pXm9wJ3LpenO-K-mbzHf5xlJdfexW-bknIy4E9NjdLFVxy827CbFhQm_KdUWaOkPJOCOeuqShFULGnVExqcKBLcJ8vMCu5EB8B8FORBE0"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Floating Stat Card */}
                  <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-5 rounded-xl border border-white/20 shadow-lg max-w-xs hidden md:block animate-fade-in">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-green-100 rounded-lg text-green-700">
                        <span className="material-symbols-outlined">trending_down</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-medium">Accidents Reduced</p>
                        <p className="text-2xl font-bold text-text-main">-24% <span className="text-sm font-normal text-gray-500">this year</span></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 md:px-8 bg-neutral-50">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
              <div className="max-w-xl">
                <h2 className="text-3xl font-bold tracking-tight text-text-main mb-2">Impact in Action</h2>
                <p className="text-gray-600">See how our community initiatives are transforming dangerous intersections into safe zones for everyone.</p>
              </div>
              <Link to="/resources" className="flex items-center gap-1 text-sm font-bold text-text-main hover:underline decoration-2 underline-offset-4">
                View All Initiatives
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "School Safety Zones",
                  category: "Education",
                  icon: "school",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqnRHFNU4Ji_IWg_Cby9g3aWeOJpoK3F-y9bR1TCTeeaVC-A8nf8kIWfNdimc8oxgd7gQFVraGZvXociPx9PsbQxSraQzRreDpAWC27Q-8R_ZjaUVGl8Udf7hkpGQDIs20RQDpMwq7YmYLChcAz1DZbakIRY7p5sPk8ClyzliksU-gbm_chplrNc4ln4rZlwCpNvXQlauIs1zZT1y_maqY4cyqjW-A5eESuTaURVWvLxH3Xi90nKMvHNDufpIHNz_v3tsap3S9yJI"
                },
                {
                  title: "Expanded Bike Lanes",
                  category: "Infrastructure",
                  icon: "directions_bike",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDm7DKAf2eKfSi6uVdfLI4R6Rw8con-GypSjoC0tQhdOu7Ev3mp48hH_XYpsYOb0LPc87XmIuVR7EkRkA_-LfqA1H_6Z6zXzCe6FeWlTwg2Z-VVubTuQrnqeEIOcJsNRP6xOMKrwe4Lh_PwsU9TtzgjMjH6mBQApUB43ulZJAJZ07hIWzCBWzKTkbb5n6yUbFM-zORSce4lFMNYvQbGKX_zuhlOjTOfc1PliQzpvcl0byAZPzMQGa0Yl71zHfOdBxr22raKY1szI6c"
                },
                {
                  title: "Data-Driven Policy",
                  category: "Analysis",
                  icon: "analytics",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAR9Z2X4WX86pgYeEmlX7el3o2YHL1-8_EXkK7qUZrKuu6XJ3h61jPAhPdfmj8TRrt3Bru94d8BYI-yS8kUsU3bopviBzrdfN9PZ0OQxJzc-4a21DTqV4XIlVvqEWpb7NfM8WSUcMXeuoKN272T0UruZNPJxvg4GpjK8yMhb2-vbcaSIvPR8h-bfNqmXP9fEHPmS9nQy56FuPuDGaHSVFhpDfozWkCHy1G4HFSutqvM911a9YHw0P4wsx-ZZAOv-TgRcl_bD3eVstI"
                },
                {
                  title: "Local Action Groups",
                  category: "Community",
                  icon: "groups",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5RnCM-3KkksKq6uezse0NeAzF8Vg95QDdnXoKE_2j1_yJ7gAE3aQpoMnoIEehyjU_ffvaVw9Lkds0Vx_mWMqdMxHv5pDmFULzVriB6XhbknDQya8wB8O-gDAcvtJYdZhIwIpJOuKjVjicxBvTQJuJJ0hXvGAD3ythU8DmtKAl-zn8ziZWo37f5xbn-aDfav5I2g17f-gVfNvc5zaYEIqKXYKWdy-lHUTSDy22Nf5av-aJslpbZYqb6uP1seYbjSQwx94hcZPfhfk"
                }
              ].map((card, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md transition-all cursor-pointer">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img alt={card.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={card.image} />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-symbols-outlined text-primary text-[20px]">{card.icon}</span>
                      <span className="text-xs font-bold text-gray-500 uppercase">{card.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-text-main group-hover:text-primary transition-colors">{card.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;