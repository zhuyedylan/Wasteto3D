import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-500 py-10 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="font-bold text-lg text-stone-300">WasteTo3D Project</span>
          <p className="text-sm mt-1">Based on the research "From Waste to 3D" by Hogwarts Girls</p>
        </div>
        <div className="flex space-x-6 text-sm">
          <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Contact</a>
        </div>
        <div className="mt-4 md:mt-0 text-xs">
          © {new Date().getFullYear()} Open Source Initiative. MIT License.
        </div>
      </div>
    </footer>
  );
};