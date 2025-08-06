import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

interface SchedulingPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SchedulingPopup({ isOpen, onClose }: SchedulingPopupProps) {
  useEffect(() => {
    if (isOpen) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
      
      return () => {
        document.body.removeChild(script);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#0C0C14]/90 backdrop-blur-sm z-50 flex items-start md:items-center justify-center p-4 pt-16 md:p-4 overflow-y-auto">
      <div className="bg-[#0C0C14] rounded-2xl border border-[#B829F7]/20 shadow-2xl max-w-[1440px] w-full p-8 relative animate-[fadeIn_0.3s_ease-out] backdrop-blur-md" onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute -top-2 -right-2 bg-[#0C0C14] rounded-full p-1.5 text-white hover:text-[#B829F7] transition-colors duration-300 border border-[#B829F7]/20"
        >
          <X size={24} />
        </button>
        
        <div className="flex flex-col md:flex-row md:gap-12">
          <div className="w-full md:w-1/2 flex flex-col justify-center mb-8 md:mb-0">
            <h2 className="text-4xl font-audiowide bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] mb-6">Unlock Your AI Growth Blueprint</h2>
            <p className="text-white text-lg">
              <span className="text-[#00F7EF]">Secure one of our limited 30‑minute discovery sessions—slots are vanishing fast.</span>
              <br /><br />
              On the call, you'll learn how to:
              <br />
              <ul className="space-y-2 mt-4">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-[#B829F7] rounded-full" />
                  Turn every lead into revenue
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-[#B829F7] rounded-full" />
                  Automate repetitive tasks to cut costs
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-[#B829F7] rounded-full" />
                  Get back hours each week with AI
                </li>
              </ul>
              <br />
              <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">Book Your Session Now</span>
            </p>
          </div>

          <div className="w-full md:w-1/2">
            <div 
              className="calendly-inline-widget" 
              data-url="https://cal.com/project.x/30-min-discovery-call?background_color=0C0C14&text_color=ffffff&primary_color=B829F7&hide_gdpr_banner=1&embed_type=inline&hide_landing_page_details=1" 
              style={{ minWidth: '280px', height: '600px' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}