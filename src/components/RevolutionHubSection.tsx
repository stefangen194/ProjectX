import React from 'react';
import { Bot, Palette, Share2, Phone, Wand2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Define the Page type here as it's used for navigation within this component
type Page = 'home' | 'about' | 'ai-assistant' | 'branding' | 'social-media' | 'phone-callers' | 'ai-creatives' | 'contact';

// Define the services array, moved from Mobile.tsx
const services = [
  {
    icon: Bot,
    title: "AI Assistant",
    description: "24/7 automated customer support",
    benefits: [
      "Instant 24/7 support",
      "Capture leads effortlessly",
      "Boost sales with automation"
    ],
    cta: "Automate Smarter Today"
  },
  {
    icon: Palette,
    title: "Branding",
    description: "Market-leading brand identity",
    benefits: [
      "Turn identity into market magnet",
      "Stand out with bold design",
      "Build trust through consistency"
    ],
    cta: "Redefine Your Look"
  },
  {
    icon: Share2,
    title: "Social Media",
    description: "Automated social engagement",
    benefits: [
      "Boost reach with automation",
      "Drive engagement everywhere",
      "Strategic content that sells"
    ],
    cta: "Dominate Feeds Instantly"
  },
  {
    icon: Phone,
    title: "Phone Callers",
    description: "AI-powered calling system",
    benefits: [
      "Increase conversions with AI calls",
      "Speed up sales through outreach",
      "Reach more, automatically"
    ],
    cta: "Reinvent Client Calls"
  },
  {
    icon: Wand2,
    title: "AI Creatives",
    description: "AI-powered creative suite",
    benefits: [
      "Attract attention with AI visuals",
      "Generate engaging content",
      "Convert ideas into brand assets"
    ],
    cta: "Unleash Bold Ideas"
  }
];

interface RevolutionHubSectionProps {
  handlePageNavigation: (page: Page) => void;
}

export function RevolutionHubSection({ handlePageNavigation }: RevolutionHubSectionProps) {
  return (
    <div className="relative py-20 overflow-hidden bg-black">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#B829F7]/20 to-[#00F7EF]/20" />
        <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center]" />
      </div>

      <div className="relative">
        <h2 className="text-3xl md:text-5xl font-audiowide text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
          Revolution Hub
        </h2>
        
        {/* Horizontal Carousel Services */}
        <div className="overflow-x-auto px-4">
          <div 
            className="flex gap-6 pb-4" 
            style={{ width: 'max-content' }}
          >
            {services.map((service, index) => (
              <div
                key={index}
                className="w-72 flex-shrink-0"
              >
                <div 
                  className="relative h-[420px] bg-[#0C0C14]/80 backdrop-blur-lg border border-[#B829F7]/20 rounded-xl overflow-hidden cursor-pointer group shadow-lg shadow-[#B829F7]/10"
                  onClick={() => {
                    if (service.title === 'AI Assistant') {
                      handlePageNavigation('ai-assistant');
                    } else if (service.title === 'Branding') {
                      handlePageNavigation('branding');
                    } else if (service.title === 'Social Media') {
                      handlePageNavigation('social-media');
                    } else if (service.title === 'Phone Callers') {
                      handlePageNavigation('phone-callers');
                    } else if (service.title === 'AI Creatives') {
                      handlePageNavigation('ai-creatives');
                    }
                  }}
                >
                  {/* Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/5 to-[#00F7EF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                  
                  <div className="relative h-full flex flex-col justify-between p-6">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="w-16 h-16 rounded-xl bg-[#B829F7]/10 group-hover:bg-[#B829F7]/20 transition-all duration-300 flex items-center justify-center group-hover:scale-110">
                        {React.createElement(service.icon, {
                          className: "w-8 h-8 text-[#B829F7] group-hover:text-[#00F7EF] transition-colors duration-300"
                        })}
                      </div>
                      <h3 className="text-lg font-audiowide text-[#B829F7] group-hover:text-[#00F7EF] transition-colors duration-300 leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>
                    
                    {/* Benefits List */}
                    <div className="flex-1 flex flex-col justify-center space-y-2 max-w-xs mx-auto">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2 text-left">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0 animate-pulse" />
                          <span className="text-[#00F7EF] text-sm leading-relaxed font-audiowide">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-auto">
                      <button className="w-full bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-3 py-2 rounded-full font-audiowide transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 text-xs opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2">
                        {service.cta}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Decorative Corner */}
                    <div className="absolute -bottom-px -right-px w-12 h-12 overflow-hidden">
                      <div className="absolute bottom-0 right-0 w-3 h-3 transform rotate-45 translate-y-1/2 translate-x-1/2 bg-gradient-to-br from-[#B829F7] to-[#00F7EF]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}