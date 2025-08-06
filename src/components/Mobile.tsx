import React from 'react';
import { Bot, Palette, Share2, Phone, Wand2, ArrowRight, Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FAQSection } from './ui/faq-section';

// Lazy load page components for better performance
const AboutUs = React.lazy(() => import('../pages/AboutUs').then(module => ({ default: module.AboutUs })));
const AIAssistant = React.lazy(() => import('../pages/AIAssistant').then(module => ({ default: module.AIAssistant })));
const Branding = React.lazy(() => import('../pages/Branding').then(module => ({ default: module.Branding })));
const SocialMedia = React.lazy(() => import('../pages/SocialMedia').then(module => ({ default: module.SocialMedia })));
const PhoneCallers = React.lazy(() => import('../pages/PhoneCallers').then(module => ({ default: module.PhoneCallers })));
const AICreatives = React.lazy(() => import('../pages/AICreatives').then(module => ({ default: module.AICreatives })));
const Contact = React.lazy(() => import('../pages/Contact').then(module => ({ default: module.Contact })));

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

type Page = 'home' | 'about' | 'ai-assistant' | 'branding' | 'social-media' | 'phone-callers' | 'ai-creatives' | 'contact';

interface MobileProps {
  setCurrentPage: (page: Page) => void;
  setIsSchedulingOpen: (isOpen: boolean) => void;
}

export function Mobile({ setCurrentPage, setIsSchedulingOpen }: MobileProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [currentPage, setCurrentPageState] = React.useState<Page>('home');
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = React.useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = React.useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = React.useState(false);
  const heroVideoRef = React.useRef<HTMLVideoElement>(null);
  const vslVideoRef = React.useRef<HTMLVideoElement>(null);

  const handlePageNavigation = (page: Page) => {
    setCurrentPageState(page);
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Optimize video loading
  React.useEffect(() => {
    if (currentPage === 'home') {
      // Preload hero video
      if (heroVideoRef.current) {
        heroVideoRef.current.load();
      }
      // Lazy load VSL video
      if (vslVideoRef.current) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const video = entry.target as HTMLVideoElement;
              video.load();
              observer.unobserve(video);
            }
          });
        });
        observer.observe(vslVideoRef.current);
        return () => observer.disconnect();
      }
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-[#0C0C14] text-white block md:hidden" style={{ isolation: 'isolate' }}>
      {/* Top Navigation Bar - Logo + Burger Menu */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-black border-b border-[#B829F7]/20" style={{ isolation: 'isolate', backgroundColor: '#000000' }}>
        <div className="flex items-center justify-between p-2">
          {/* Large Logo - Top Left */}
          <button 
            onClick={() => handlePageNavigation('home')}
            className="flex items-center"
          >
            <img 
              src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYaWmsvE6R4mb9izf3UZtT5djcqv1AkYLCIGpW" 
              alt="Project X Logo" 
              className="w-16 h-16 object-contain" 
            />
          </button>

          {/* Burger Menu Button - Top Right */}
          <button
            onClick={() => {
              setIsMobileMenuOpen(!isMobileMenuOpen);
              setIsServicesDropdownOpen(false);
            }}
            className="p-2 text-white hover:text-[#B829F7] transition-colors duration-300 relative z-[70]"
            aria-label="Toggle menu"
            style={{ isolation: 'isolate' }}
          >
            <div className="relative w-6 h-6">
              <Menu 
                className={cn(
                  "absolute inset-0 transition-all duration-300",
                  isMobileMenuOpen ? "opacity-0 rotate-180 scale-75" : "opacity-100 rotate-0 scale-100"
                )} 
                size={24} 
              />
              <X 
                className={cn(
                  "absolute inset-0 transition-all duration-300",
                  isMobileMenuOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-180 scale-75"
                )} 
                size={24} 
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu Dropdown */}
        <div className={cn(
          "absolute top-full left-0 right-0 border-b border-[#B829F7]/20 transition-all duration-300 overflow-hidden z-[65]",
          isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        )} style={{ isolation: 'isolate', backgroundColor: '#000000' }}>
          <div className="px-4 py-6 space-y-4" style={{ backgroundColor: '#000000' }}>
            <button
              onClick={() => handlePageNavigation('about')}
              className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
              style={{ isolation: 'isolate' }}
            >
              About Us
            </button>
            
            {/* Services Section */}
            <div>
              <button
                onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                className="flex items-center justify-between w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
                style={{ isolation: 'isolate' }}
              >
                <span>Services</span>
                <ChevronDown 
                  className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isServicesDropdownOpen ? "rotate-180" : ""
                  )}
                />
              </button>
              <div className={cn(
                "ml-4 space-y-2 overflow-hidden transition-all duration-300",
                isServicesDropdownOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
              )}>
                <button
                  onClick={() => handlePageNavigation('ai-assistant')}
                  className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
                  style={{ isolation: 'isolate' }}
                >
                  - AI Assistant
                </button>
                <button
                  onClick={() => handlePageNavigation('branding')}
                  className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
                  style={{ isolation: 'isolate' }}
                >
                  - Branding
                </button>
                <button
                  onClick={() => handlePageNavigation('social-media')}
                  className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
                  style={{ isolation: 'isolate' }}
                >
                  - Social Media
                </button>
                <button
                  onClick={() => handlePageNavigation('phone-callers')}
                  className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
                  style={{ isolation: 'isolate' }}
                >
                  - Phone Callers
                </button>
                <button
                  onClick={() => handlePageNavigation('ai-creatives')}
                  className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
                  style={{ isolation: 'isolate' }}
                >
                  - AI Creatives
                </button>
              </div>
            </div>
            
            <button
              onClick={() => handlePageNavigation('contact')}
              className="block w-full text-left text-white hover:text-[#B829F7] transition-colors duration-300 font-audiowide py-2 px-3 rounded-lg hover:bg-[#B829F7]/10 relative"
              style={{ isolation: 'isolate' }}
            >
              Contact
            </button>
            
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="pt-20">
      {currentPage === 'home' ? (
        <>
          {/* Hero Section with Video */}
          <div className="relative min-h-[70vh] bg-black flex items-center justify-center overflow-hidden pt-4">
            {/* Background Video */}
            <video
              ref={heroVideoRef}
              className="absolute inset-0 w-full h-full object-cover z-0"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              webkit-playsinline="true"
              x-webkit-airplay="allow"
              onLoadedData={() => setIsVideoLoaded(true)}
              onCanPlay={(e) => {
                const video = e.target as HTMLVideoElement;
                video.muted = true;
                video.volume = 0;
                video.style.opacity = '1';
                if (video.paused) {
                  video.play().catch(() => {
                    // Fallback for autoplay restrictions
                    document.addEventListener('touchstart', () => {
                      video.play().catch(() => {});
                    }, { once: true });
                  });
                }
              }}
              style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
            >
              <source src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elY73eaq6EMaM9hmetpgXN1xCHYkUcnuFobfA4d" type="video/mp4" />
            </video>
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50 z-5" />
            
            {/* Hero Content */}
            <div className="relative z-10 text-center px-4 w-full">
              <h1 className="text-3xl font-audiowide mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] leading-tight">
                JOIN THE AI REVOLUTION
              </h1>
              <p className="text-lg bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] mb-8 max-w-sm mx-auto">
                We're Building the Systems—You Break the Limits
              </p>
              
              {/* VSL Space */}
              <div className="w-full max-w-sm mx-auto mb-8 aspect-video border-2 border-[#B829F7] rounded-lg bg-black/50 flex items-center justify-center">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <video
                    ref={vslVideoRef}
                    className="w-full h-full object-cover filter blur-sm hover:blur-none transition-all duration-300"
                    poster=""
                    preload="metadata"
                    controls={false}
                    controlsList="nodownload"
                    playsInline
                    webkit-playsinline="true"
                    x-webkit-airplay="allow"
                    onLoadedData={(e) => {
                      const video = e.target as HTMLVideoElement;
                      video.currentTime = 0.1; // Force Safari to show first frame
                      video.style.opacity = '1';
                    }}
                    onClick={(e) => {
                      const video = e.target as HTMLVideoElement;
                      if (video.paused) {
                        video.muted = false;
                        video.controls = true;
                        video.classList.remove('blur-sm');
                        video.play().then(() => {
                          const playButton = video.parentElement?.querySelector('.play-button') as HTMLElement;
                          if (playButton) {
                            playButton.style.display = 'none';
                          }
                        }).catch(console.error);
                      } else {
                        video.pause();
                        video.controls = false;
                        video.classList.add('blur-sm');
                        const playButton = video.parentElement?.querySelector('.play-button') as HTMLElement;
                        if (playButton) {
                          playButton.style.display = 'flex';
                        }
                      }
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                    onLoadedData={(e) => {
                      const video = e.target as HTMLVideoElement;
                      video.style.opacity = '1';
                    }}
                    style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                  >
                    <source src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYq03GQZlY7edtXbuByQvpVP39l02Eo5CNrWcn" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <div className="play-button absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <div className="w-16 h-16 bg-[#B829F7]/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-[#B829F7]">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={() => setIsSchedulingOpen(true)}
                className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-4 py-2 rounded-full text-xs font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-1 mx-auto"
              >
                Schedule Your Free Consultation
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Revolution Hub Section with Continuous Scroll - Desktop Colors Preserved */}
          <div className="relative py-20 overflow-hidden bg-black">
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-b from-[#B829F7]/10 to-[#00F7EF]/10" />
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
                            <button className="w-full bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-3 py-2 rounded-full font-audiowide transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 text-xs flex items-center justify-center gap-2">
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

          {/* Cyberpunk Transition Bar */}
          <div className="relative w-full h-32 overflow-hidden bg-gradient-to-b from-[#0C0C14] to-[#0C0C14]">
            {/* Simplified background for mobile performance */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#00F7EF]/10 to-[#B829F7]/10 opacity-50" />
            </div>
          </div>

          {/* Your AI Takeover in 3 Simple Steps */}
          <div className="w-full py-20 relative overflow-hidden bg-[#0C0C14]">
            {/* Cyberpunk Background */}
            {/* Background Effects */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#00F7EF]/10 to-[#FF2E6C]/10" />
              <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center] opacity-20 animate-[circuit_20s_linear_infinite]" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
              <h2 className="text-4xl font-audiowide text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                Your AI Takeover in 3 Simple Steps
              </h2>
              
              {/* Steps Container */}
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 gap-8 relative">
                  
                  {/* Step 1 */}
                  <div className="relative group">
                    <div className="bg-[#0C0C14]/80 backdrop-blur-lg border border-[#B829F7]/30 rounded-2xl p-8 shadow-lg shadow-[#B829F7]/20 hover:shadow-[#B829F7]/40 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#B829F7]/10 via-transparent to-[#00F7EF]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10 text-center">
                        {/* Icon */}
                        <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#B829F7]/20 flex items-center justify-center group-hover:bg-[#B829F7]/30 transition-all duration-300">
                          <svg className="w-8 h-8 text-[#B829F7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M8 8l8 8M16 8l-8 8" opacity="0.3" />
                          </svg>
                        </div>
                        
                        <h3 className="text-2xl font-audiowide text-[#B829F7] mb-3 group-hover:text-[#00F7EF] transition-colors duration-300">
                          Let's Talk Strategy
                        </h3>
                        <p className="text-gray-300 text-lg">
                          Your Vision. Our Blueprint.
                        </p>
                      </div>
                      
                      {/* Step Number */}
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#B829F7] rounded-full flex items-center justify-center text-white font-audiowide text-sm shadow-lg shadow-[#B829F7]/50">
                        1
                      </div>
                    </div>
                  </div>
                  
                  {/* Step 2 */}
                  <div className="relative group">
                    <div className="bg-[#0C0C14]/80 backdrop-blur-lg border border-[#00F7EF]/30 rounded-2xl p-8 shadow-lg shadow-[#00F7EF]/20 hover:shadow-[#00F7EF]/40 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#00F7EF]/10 via-transparent to-[#B829F7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10 text-center">
                        {/* Icon */}
                        <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#00F7EF]/20 flex items-center justify-center group-hover:bg-[#00F7EF]/30 transition-all duration-300">
                          <svg className="w-8 h-8 text-[#00F7EF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        
                        <h3 className="text-2xl font-audiowide text-[#00F7EF] mb-3 group-hover:text-[#B829F7] transition-colors duration-300">
                          We Build the Machine
                        </h3>
                        <p className="text-gray-300 text-lg">
                          Custom-Built. Impactful.
                        </p>
                      </div>
                      
                      {/* Step Number */}
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#00F7EF] rounded-full flex items-center justify-center text-black font-audiowide text-sm shadow-lg shadow-[#00F7EF]/50">
                        2
                      </div>
                    </div>
                  </div>
                  
                  {/* Step 3 */}
                  <div className="relative group">
                    <div className="bg-[#0C0C14]/80 backdrop-blur-lg border border-[#FF2E6C]/30 rounded-2xl p-8 shadow-lg shadow-[#FF2E6C]/20 hover:shadow-[#FF2E6C]/40 transition-all duration-500 hover:scale-105 relative overflow-hidden">
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#FF2E6C]/10 via-transparent to-[#B829F7]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      <div className="relative z-10 text-center">
                        {/* Icon */}
                        <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-[#FF2E6C]/20 flex items-center justify-center group-hover:bg-[#FF2E6C]/30 transition-all duration-300">
                          <svg className="w-8 h-8 text-[#FF2E6C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09zM12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M9 12l2 2 4-4" opacity="0.6" />
                          </svg>
                        </div>
                        
                        <h3 className="text-2xl font-audiowide text-[#FF2E6C] mb-3 group-hover:text-[#00F7EF] transition-colors duration-300">
                          You Hit Play
                        </h3>
                        <p className="text-gray-300 text-lg">
                          Live. Profitable. Effortless.
                        </p>
                      </div>
                      
                      {/* Step Number */}
                      <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#FF2E6C] rounded-full flex items-center justify-center text-white font-audiowide text-sm shadow-lg shadow-[#FF2E6C]/50">
                        3
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* CTA Button */}
                <div className="mt-12 text-center">
                  <button 
                    onClick={() => setIsSchedulingOpen(true)}
                    className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 py-4 rounded-full text-lg font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-3 mx-auto"
                  >
                    Build It for Me
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <FAQSection />

          {/* CTA Section */}
          <div className="w-full py-20 relative overflow-hidden bg-[#0C0C14]">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-4xl font-audiowide mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                Ready to Dominate Your Market?
              </h2>
              <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                Stop watching competitors win. Start building the AI-powered empire that leaves them in the dust.
              </p>
              <button 
                onClick={() => setIsSchedulingOpen(true)}
                className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-5 py-2.5 rounded-full text-sm font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-1.5 mx-auto"
              >
                Book Your Free Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Footer */}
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
                            handlePageNavigation('home');
                            window.scrollTo(0, 0);
                          }}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          Home
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => handlePageNavigation('about')}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          About Us
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => handlePageNavigation('contact')}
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
                          onClick={() => handlePageNavigation('ai-assistant')}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          AI Assistant
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => handlePageNavigation('branding')}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          Branding
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => handlePageNavigation('social-media')}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          Social Media
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => handlePageNavigation('phone-callers')}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          Phone Callers
                        </button>
                      </li>
                      <li>
                        <button
                          onClick={() => handlePageNavigation('ai-creatives')}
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
        </>
      ) : (
        <React.Suspense fallback={<div className="min-h-screen bg-[#0C0C14] flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
          {currentPage === 'about' && <AboutUs setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
          {currentPage === 'ai-assistant' && <AIAssistant setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
          {currentPage === 'branding' && <Branding setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
          {currentPage === 'social-media' && <SocialMedia setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
          {currentPage === 'phone-callers' && <PhoneCallers setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
          {currentPage === 'ai-creatives' && <AICreatives setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
          {currentPage === 'contact' && <Contact setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
        </React.Suspense>
      )}
      </div>
    </div>
  );
}