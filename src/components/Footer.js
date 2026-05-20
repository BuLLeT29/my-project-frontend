import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-[#333333] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_cd20b0a7-03cf-49ec-b8ac-7afcc80b8512/artifacts/j8jse3wa_image.png" 
              alt="Atlas Lore" 
              className="h-8 w-auto"
            />
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-[#A1A1AA]">
            <span>Crafted with</span>
            <Heart size={16} className="text-[#FF7F50]" fill="#FF7F50" />
            <span>for readers and storytellers</span>
          </div>
          
          <div className="text-sm text-[#A1A1AA]">
            © {new Date().getFullYear()} Atlas Lore. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;