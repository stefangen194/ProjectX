import React from 'react';
import { ArrowRight, Send, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';

const coreValues = [
  { value: "Honesty", description: "Truth as our foundation" },
  { value: "Competitiveness", description: "Always aiming higher" },
  { value: "Resilience", description: "Unstoppable force" },
  { value: "Trust", description: "Building lasting partnerships" },
  { value: "Integrity", description: "Actions speak louder" }
];

interface AboutUsProps {
  setCurrentPage: (page: string) => void;
  setIsSchedulingOpen: (isOpen: boolean) => void;
}

export function AboutUs({ setCurrentPage, setIsSchedulingOpen }: AboutUsProps) {
  const [activeValue, setActiveValue] = React.useState<number | null>(null);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0C0C14] text-white">
      <div className="relative min-h-screen">
        {/* Hero Section */}
        <div className="relative">

          {/* Top Text Bar */}
          <div className="relative z-10 bg-[#0C0C14]/90 backdrop-blur-sm border-b border-[#B829F7]/20 md:mt-20">
            <div className="container mx-auto px-4 py-8">
              <h1 className="text-3xl md:text-5xl font-audiowide text-center bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                We're Not Here to Play
              </h1>
            </div>
          </div>

          {/* Hero Image Section */}
          <div className="relative">
            <div className="w-full h-[50vh] md:h-[60vh]">
              {/* Desktop Image */}
              <img 
                src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYXxd7f30pew02CnWASBMEDjlY9Ry47GcosvQb" 
                alt="About Us Background" 
                className="hidden md:block w-full h-full object-contain transform scale-110 translate-x-4"
                loading="lazy"
                fetchPriority="high"
                decoding="async"
                onLoad={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.opacity = '1';
                }}
                style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
              />
              
              {/* Mobile Image */}
              <img 
                src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYGtwxVV5bRbgo4jDO7hlMqJs96Az1nCyp8I3K" 
                alt="About Us Background" 
                className="block md:hidden w-full h-full object-contain"
                loading="lazy"
                fetchPriority="high"
                decoding="async"
                onLoad={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.opacity = '1';
                }}
                style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
              />
              
              {/* Animated Grid Overlay */}
              <div className="absolute inset-0 opacity-20">
                <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center] animate-[circuit_20s_linear_infinite]" />
              </div>
            </div>
          </div>

          {/* Bottom Text Bar */}
          <div className="relative z-10 bg-[#0C0C14]/90 backdrop-blur-sm border-t border-[#B829F7]/20">
            <div className="container mx-auto px-4 py-8">
              <h2 className="text-3xl md:text-5xl font-audiowide text-center bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                We're Here to Take Over
              </h2>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="relative container mx-auto px-4 py-20 flex flex-col md:flex-row">
          {/* Left Content */}
          <div className="w-full md:w-1/2 md:pr-12 mb-8 md:mb-0">
            <div className="sticky top-32">              
              <div className="space-y-8 text-lg text-gray-300">
                <p>
                  We are a diverse collective of relentless innovators—young, fierce with a proud heart beating from Romania.
                </p>
                
                <p>
                  Our mission isn't about fitting in—it's about shattering limits and rewriting the rules.
                </p>
                
                <p>
                  We build AI-powered solutions that don't just compete; they dominate.
                </p>
                
                <p>
                  While others settle for being participants, we're the game-changers, the trailblazers who leave competitors scrambling in the dark.
                </p>
                
                <p>
                  Our methods remain shrouded in mystery, but our results speak volumes.
                </p>
                
                <p>
                  Curious yet? Dare to step into a future where every challenge is an opportunity to rise.
                </p>
              </div>
              
              {/* Mobile CTA - shown only on mobile */}
              <div className="mt-12 md:hidden">
                <button 
                  onClick={() => setIsSchedulingOpen(true)}
                  className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 py-4 rounded-full text-lg font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-2 w-full"
                >
                  Dominate Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Desktop CTA - hidden on mobile */}
              <div className="mt-12 hidden md:block">
                <button 
                  onClick={() => setIsSchedulingOpen(true)}
                  className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 py-4 rounded-full text-lg font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-2"
                >
                  Dominate Now
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Content - Core Values */}
          <div className="w-full md:w-1/2 md:pl-12">
            <div className="space-y-4">
              {coreValues.map((item, index) => (
                <div
                  key={index}
                  className="relative group"
                  onMouseEnter={() => setActiveValue(index)}
                  onMouseLeave={() => setActiveValue(null)}
                >
                  <div className={cn(
                    "border border-[#B829F7]/20 rounded-xl py-4 px-5 flex items-center justify-center text-center transition-all duration-500 overflow-hidden",
                    "hover:border-[#00F7EF]/50 hover:shadow-lg hover:shadow-[#B829F7]/20",
                    "bg-[#0C0C14]/80 backdrop-blur-lg",
                    activeValue === index ? "scale-105" : ""
                  )}>
                    {/* Background Effects */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#FF2E6C]/10 to-[#00F7EF]/10" />
                      <div className="absolute inset-0 bg-[linear-gradient(transparent_1px,transparent_1px),linear-gradient(90deg,#B829F7_1px,transparent_1px)] bg-[size:10px_10px] opacity-20" />
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-xl font-audiowide bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] to-[#00F7EF] mb-1">
                        {item.value}
                      </h3>
                      <p className={cn(
                        "text-sm text-gray-400 transition-all duration-500",
                        activeValue === index ? "opacity-100 transform translate-y-0" : "opacity-0 transform translate-y-4"
                      )}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="w-full py-20 relative overflow-hidden bg-[#0C0C14]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-audiowide mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
            Ready to Break the Limits?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join the relentless innovators who refuse to settle for ordinary. Your empire awaits.
          </p>
          <button 
            onClick={() => setIsSchedulingOpen(true)}
            className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 md:px-12 py-4 md:py-6 rounded-full text-lg md:text-xl font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-3 mx-auto"
          >
            Start Your Domination
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-[#0C0C14] border-t border-[#B829F7]/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            {/* Logo and Description */}
            <div className="col-span-1 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <img src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYaWmsvE6R4mb9izf3UZtT5djcqv1AkYLCIGpW" alt="Project X Logo" className="w-10 h-10 object-contain" />
                <span className="font-audiowide text-xl text-white">Project X</span>
              </div>
              <p className="text-gray-400">
                We're Building the Systems<br />
                You Break the Limits.
              </p>
            </div>
            
            {/* Sitemap */}
            <div className="col-span-1 text-center">
              <div>
                <h3 className="font-audiowide bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] mb-4">Navigation</h3>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => {
                        setCurrentPage('home');
                        window.scrollTo(0, 0);
                      }}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setCurrentPage('about')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setCurrentPage('contact')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="col-span-1 text-center">
              <div>
                <h3 className="font-audiowide bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] mb-4">Services</h3>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => setCurrentPage('ai-assistant')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      AI Assistant
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setCurrentPage('branding')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      Branding
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setCurrentPage('social-media')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      Social Media
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setCurrentPage('phone-callers')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      Phone Callers
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setCurrentPage('ai-creatives')}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      AI Creatives
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-[#B829F7]/20 pt-3 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Project X. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}