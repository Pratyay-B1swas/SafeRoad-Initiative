import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border-light bg-background-light">
      <div className="px-4 md:px-10 lg:px-40 py-10 flex flex-col items-center">
        <div className="flex flex-wrap items-center justify-center gap-6 mb-8 text-center">
          <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">Accessibility</a>
          <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">Terms of Use</a>
          <a href="#" className="text-gray-500 text-sm hover:text-primary transition-colors">Emergency Contacts</a>
        </div>
        <div className="flex gap-6 mb-8">
          <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">public</span>
          </a>
          <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">group</span>
          </a>
          <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">photo_camera</span>
          </a>
        </div>
        <p className="text-gray-500 text-sm text-center">© 2024 SafeRoads Initiative. Committed to safer roads for everyone.</p>
      </div>
    </footer>
  );
};

export default Footer;