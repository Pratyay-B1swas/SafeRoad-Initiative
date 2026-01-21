import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavBarProps {
  theme?: 'light' | 'dark';
  logoText?: string;
  transparent?: boolean;
}

const NavBar: React.FC<NavBarProps> = ({ theme = 'light', logoText = "SafeRoads", transparent = false }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isDark = theme === 'dark';
  const textColor = isDark ? 'text-white' : 'text-text-main';
  const hoverColor = 'hover:text-primary';
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Safety Guides', path: '/guidelines' },
    { name: 'Resources', path: '/resources' },
    { name: 'Statistics', path: '/statistics' },
    { name: 'Emergency', path: '/emergency' },
  ];

  const getLinkClasses = (path: string) => {
    const isActive = location.pathname === path;
    const base = `text-sm font-medium transition-colors ${hoverColor}`;
    const activeState = isActive ? 'text-primary font-bold' : (isDark ? 'text-gray-300' : 'text-text-main');
    return `${base} ${activeState}`;
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-colors duration-200 ${transparent ? 'bg-transparent' : (isDark ? 'bg-background-dark/95 border-b border-white/10' : 'bg-white/95 border-b border-neutral-200')} backdrop-blur-sm`}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-text-main shadow-sm group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>security</span>
          </div>
          <span className={`text-xl font-bold tracking-tight ${textColor}`}>{logoText}</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className={getLinkClasses(link.path)}>
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link to="/emergency" className={`hidden md:flex h-10 px-4 items-center justify-center rounded-lg border ${isDark ? 'border-neutral-700 hover:bg-white/5 text-white' : 'border-neutral-200 hover:bg-neutral-50 text-text-main'} bg-transparent text-sm font-bold transition-colors`}>
            <span className="mr-2 material-symbols-outlined text-[18px]">emergency</span>
            Emergency Support
          </Link>
          <button className="flex h-10 px-5 items-center justify-center rounded-lg bg-primary hover:bg-yellow-400 text-text-main text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5">
            Donate/Join
          </button>
          
          {/* Mobile Menu Button */}
          <button 
            className={`lg:hidden p-2 ${textColor}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`lg:hidden absolute top-20 left-0 w-full ${isDark ? 'bg-background-dark border-b border-neutral-700' : 'bg-white border-b border-neutral-200'} p-4 shadow-lg animate-fade-in`}>
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`py-2 px-4 rounded-lg ${location.pathname === link.path ? 'bg-primary/10 text-primary' : textColor} font-medium`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default NavBar;