import React, { useState, useEffect, useRef } from 'react';
import { Bot, Palette, Share2, Phone, Wand2, X, ChevronDown, Instagram, Send, Globe, ArrowRight, Menu, Play, Home, User, Mail } from 'lucide-react';
import { FAQSection } from './components/ui/faq-section';
import { SchedulingPopup } from './components/ui/scheduling-popup';
import { Mobile } from './components/Mobile';
import { RevolutionHubSection } from './components/RevolutionHubSection';

// Lazy load page components for better performance
const AboutUs = React.lazy(() => import('./pages/AboutUs').then(module => ({ default: module.AboutUs })));
const AIAssistant = React.lazy(() => import('./pages/AIAssistant').then(module => ({ default: module.AIAssistant })));
const Branding = React.lazy(() => import('./pages/Branding').then(module => ({ default: module.Branding })));
const SocialMedia = React.lazy(() => import('./pages/SocialMedia').then(module => ({ default: module.SocialMedia })));
const PhoneCallers = React.lazy(() => import('./pages/PhoneCallers').then(module => ({ default: module.PhoneCallers })));
const AICreatives = React.lazy(() => import('./pages/AICreatives').then(module => ({ default: module.AICreatives })));
const Contact = React.lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));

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
    extendedBenefits: [
      "Intelligent virtual agents",
      "Smart call & meeting booking",
      "Integrated with CRM systems"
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
    extendedBenefits: [
      "Custom brand identity",
      "Design and brand storytelling", 
      "Content & brand growth"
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
    extendedBenefits: [
      "Automated posting",
      "Power outreach at scale",
      "Personalized outreach"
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
    extendedBenefits: [
      "Inbound and outbound AI calls",
      "Automated follow-ups",
      "Smart AI sales call handling"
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
    extendedBenefits: [
      "AI image and video generation",
      "Custom made visuals",
      "Auto-designed brand assets"
    ],
    cta: "Unleash Bold Ideas"
  }
];

const quizQuestions = [];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'ai-assistant' | 'branding' | 'social-media' | 'phone-callers' | 'ai-creatives' | 'contact'>('home');
  const servicesRef = useRef<HTMLDivElement>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'ro'>('en');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isSchedulingOpen, setIsSchedulingOpen] = useState(false);
  const [mobileServiceIndex, setMobileServiceIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  // Detect mobile device and set state
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Preload critical resources
  useEffect(() => {
    // Preload hero video on desktop
    if (!isMobile && heroVideoRef.current) {
      heroVideoRef.current.load();
    }
  }, [isMobile]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Auto-advance mobile carousel
  useEffect(() => {
    if (currentPage === 'home') {
      const interval = setInterval(() => {
        setMobileServiceIndex((prev) => (prev + 1) % services.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [currentPage, services.length]);

  const handleAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = answerIndex;
    setAnswers(newAnswers);
    
    if (questionIndex < quizQuestions.length - 1) {
      setTimeout(() => setCurrentQuestion(questionIndex + 1), 500);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowQuiz(true);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsVideoPlaying(true);
    }
  };
  
  return (
    <div className="min-h-screen bg-[#0C0C14] text-white overflow-x-hidden">
      {/* Mobile Layout - Always use Mobile component on mobile */}
      {isMobile && (
        <Mobile setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />
      )}
      <div className="hidden md:block">
          {/* Navigation */}
          <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0C0C14]/95 backdrop-blur-md border-b border-[#B829F7]/20">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between h-20">
                {/* Logo */}
                <button 
                  onClick={() => {
                    setCurrentPage('home');
                    window.scrollTo(0, 0);
                  }} 
                  className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                >
                  <img src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYaWmsvE6R4mb9izf3UZtT5djcqv1AkYLCIGpW" alt="Project X Logo" className="w-20 h-20 md:w-28 md:h-28 object-contain" />
                </button>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center space-x-8 relative">
                  <button 
                    onClick={() => setCurrentPage('about')}
                    className="font-audiowide text-white hover:text-[#00F7EF] transition-colors"
                  >
                    About Us
                  </button>
                  
                  {/* Services Dropdown */}
                  <div ref={servicesRef} className="relative group">
                    <button 
                      className="flex items-center space-x-1 font-audiowide text-white hover:text-[#00F7EF] transition-colors"
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                    >
                      <span>Services</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {isServicesOpen && (
                      <div className="absolute top-full left-0 mt-2 w-48 bg-[#0C0C14] border border-[#B829F7]/20 rounded-lg shadow-lg shadow-[#B829F7]/10 backdrop-blur-md">
                        <div className="py-2 space-y-1">
                          {services.map((service, index) => (
                            <a
                              key={index}
                              onClick={() => {
                                if (service.title === 'AI Assistant') {
                                  setCurrentPage('ai-assistant');
                                } else if (service.title === 'Branding') {
                                  setCurrentPage('branding');
                                } else if (service.title === 'Social Media') {
                                  setCurrentPage('social-media');
                                } else if (service.title === 'Phone Callers') {
                                  setCurrentPage('phone-callers');
                                } else if (service.title === 'AI Creatives') {
                                  setCurrentPage('ai-creatives');
                                }
                                setIsServicesOpen(false);
                              }}
                              className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-[#B829F7]/10 transition-colors cursor-pointer"
                            >
                              {service.title}
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <button 
                    onClick={() => setCurrentPage('contact')}
                    className="font-audiowide text-white hover:text-[#00F7EF] transition-colors"
                  >
                    Contact
                  </button>
                </div>

                {/* CTA Button */}
                <div className="flex items-center gap-2 md:gap-4">
                  {/* Mobile Burger Menu - Right */}
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-white hover:text-[#B829F7] transition-colors duration-300 z-50"
                  >
                    {isMobileMenuOpen ? (
                      <X className="w-6 h-6" />
                    ) : (
                      <Menu className="w-6 h-6" />
                    )}
                  </button>

                  <button
                    onClick={() => setIsSchedulingOpen(true)}
                    className="hidden md:flex bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-6 py-3 rounded-full font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 items-center gap-2"
                  >
                    Book a Call
                    <ArrowRight className="w-4 h-4" />
                  </button>
                    
                  {/* Mobile Menu */}
                  {isMobileMenuOpen && (
                    <div className="fixed inset-0 z-50 md:hidden">
                      {/* Backdrop with smooth fade */}
                      <div
                        className="absolute inset-0 bg-black/95 backdrop-blur-lg transition-opacity duration-300"
                        onClick={() => setIsMobileMenuOpen(false)}
                      />
                      
                      {/* Menu Content - Slide in from right */}
                      <div className="absolute right-0 top-0 h-full w-80 bg-[#0C0C14] border-l border-[#B829F7]/30 shadow-2xl shadow-[#B829F7]/20 transform transition-transform duration-300 ease-out">
                        {/* Header with close button */}
                        <div className="flex items-center justify-between p-6 border-b border-[#B829F7]/20">
                          <div className="flex items-center gap-3">
                            <img src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYaWmsvE6R4mb9izf3UZtT5djcqv1AkYLCIGpW" alt="Project X" className="w-8 h-8 object-contain" />
                            <span className="font-audiowide text-lg bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] to-[#00F7EF]">Menu</span>
                          </div>
                          <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="w-10 h-10 rounded-full bg-[#B829F7]/10 hover:bg-[#B829F7]/20 flex items-center justify-center text-white hover:text-[#00F7EF] transition-all duration-200 hover:scale-105"
                            aria-label="Close menu"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                        
                        {/* Navigation */}
                        <nav className="p-6">
                          <div className="flex flex-col space-y-2">
                            {/* About Us */}
                            <button 
                              onClick={() => {
                                setCurrentPage('about');
                                setIsMobileMenuOpen(false);
                              }} 
                              className="font-audiowide text-left hover:bg-white/10 rounded-lg text-white px-4 py-3"
                            >
                              ABOUT US
                            </button>
                            
                            {/* Services Dropdown */}
                            <button 
                              className="font-audiowide flex items-center justify-between w-full hover:bg-white/10 rounded-lg text-white px-4 py-3"
                              onClick={() => setIsServicesOpen(!isServicesOpen)}
                            >
                              SERVICES
                              <ChevronDown 
                                size={16} 
                                className={`transition-transform duration-300 text-[#B829F7] ${isServicesOpen ? 'rotate-90' : ''} ml-2`}
                              />
                            </button>
                              
                              {/* Services Submenu with smooth animation */}
                              {isServicesOpen && (
                                <div className="space-y-1 bg-white/5 rounded-lg py-2 font-audiowide">
                                  <a 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setCurrentPage('ai-assistant');
                                      setIsMobileMenuOpen(false);
                                      setIsServicesOpen(false);
                                    }}
                                    href="#"
                                    className="block text-sm text-[#B829F7]/80 hover:text-[#B829F7] transition-colors duration-300 py-2.5 px-6 hover:bg-white/10 cursor-pointer"
                                  >
                                    AI Assistant
                                  </a>
                                  <a 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setCurrentPage('phone-callers');
                                      setIsMobileMenuOpen(false);
                                      setIsServicesOpen(false);
                                    }}
                                    href="#"
                                    className="block text-sm text-[#B829F7]/80 hover:text-[#B829F7] transition-colors duration-300 py-2.5 px-6 hover:bg-white/10 cursor-pointer"
                                  >
                                    Phone Callers
                                  </a>
                                  <a 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setCurrentPage('branding');
                                      setIsMobileMenuOpen(false);
                                      setIsServicesOpen(false);
                                    }}
                                    href="#"
                                    className="block text-sm text-[#B829F7]/80 hover:text-[#B829F7] transition-colors duration-300 py-2.5 px-6 hover:bg-white/10 cursor-pointer"
                                  >
                                    Branding
                                  </a>
                                  <a 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setCurrentPage('social-media');
                                      setIsMobileMenuOpen(false);
                                      setIsServicesOpen(false);
                                    }}
                                    href="#"
                                    className="block text-sm text-[#B829F7]/80 hover:text-[#B829F7] transition-colors duration-300 py-2.5 px-6 hover:bg-white/10 cursor-pointer"
                                  >
                                    Social Media
                                  </a>
                                  <a 
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setCurrentPage('ai-creatives');
                                      setIsMobileMenuOpen(false);
                                      setIsServicesOpen(false);
                                    }}
                                    href="#"
                                    className="block text-sm text-[#B829F7]/80 hover:text-[#B829F7] transition-colors duration-300 py-2.5 px-6 hover:bg-white/10 cursor-pointer"
                                  >
                                    AI Creatives
                                  </a>
                                </div>
                              )}
                            
                            {/* Contact */}
                            <button 
                              onClick={() => {
                                setCurrentPage('contact');
                                setIsMobileMenuOpen(false);
                              }} 
                              className="font-audiowide text-left hover:bg-white/10 rounded-lg text-white px-4 py-3"
                            >
                              CONTACT
                            </button>
                          </div>
                        </nav>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </nav>

          {/* Hero Section */}
          {currentPage !== 'home' ? (
            <React.Suspense fallback={
              <div className="min-h-screen bg-[#0C0C14] flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#B829F7] border-t-transparent rounded-full animate-spin"></div>
              </div>
            }>
              {currentPage === 'about' && <AboutUs setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
              {currentPage === 'ai-assistant' && <AIAssistant setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
              {currentPage === 'branding' && <Branding setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
              {currentPage === 'social-media' && <SocialMedia setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
              {currentPage === 'phone-callers' && <PhoneCallers setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
              {currentPage === 'ai-creatives' && <AICreatives setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
              {currentPage === 'contact' && <Contact setCurrentPage={setCurrentPage} setIsSchedulingOpen={setIsSchedulingOpen} />}
            </React.Suspense>
          ) : (
            <>
              <div className="relative min-h-screen bg-[#0C0C14]">
                <div className="absolute inset-0 w-full h-full">
                  <video
                    ref={heroVideoRef}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onError={() => setIsVideoLoaded(false)}
                    preload="metadata"
                    defaultMuted
                    webkit-playsinline="true"
                    x-webkit-airplay="allow"
                    onLoadStart={(e) => {
                      const video = e.target as HTMLVideoElement;
                      video.muted = true;
                      video.volume = 0;
                      video.style.opacity = '1';
                      // Force play on desktop
                      const playPromise = video.play();
                      if (playPromise !== undefined) {
                        playPromise.then(() => {
                          // Video started successfully
                        }).catch(() => {
                          // Auto-play was prevented, try again after user interaction
                          document.addEventListener('click', () => {
                            video.muted = true;
                            video.volume = 0;
                            video.play().catch(() => {});
                          }, { once: true });
                        });
                      }
                    }}
                    onCanPlay={(e) => {
                      const video = e.target as HTMLVideoElement;
                      video.style.opacity = '1';
                      video.muted = true;
                      video.volume = 0;
                      if (video.paused) {
                        video.play().then(() => {
                          // Video started successfully
                        }).catch(() => {});
                      }
                    }}
                    onLoadedData={(e) => {
                      const video = e.target as HTMLVideoElement;
                      video.style.opacity = '1';
                      video.muted = true;
                      video.volume = 0;
                      if (video.paused) {
                        video.play().then(() => {
                          // Video started successfully
                        }).catch(() => {});
                      }
                    }}
                    style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                  >
                    <source src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elY73eaq6EMaM9hmetpgXN1xCHYkUcnuFobfA4d" type="video/mp4" />
                  </video>
                  
                  {/* Dark Overlay */}
                  <div className="block md:hidden w-full h-full bg-[#0C0C14]"></div>
                </div>
                <div className="relative h-full flex items-center z-20">
                  <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                      <div className="mb-8 relative">
                        <X className="w-24 h-24 mx-auto text-[#B829F7] animate-pulse" />
                      </div>
                      <h1 className="text-4xl md:text-6xl font-audiowide mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                        {currentLanguage === 'en' ? 'JOIN THE AI REVOLUTION' : 'ALĂTURĂ-TE REVOLUȚIEI AI'}
                      </h1>
                      <p className="text-lg md:text-2xl mb-8 font-audiowide bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                        {currentLanguage === 'en' 
                          ? "We're Building the Systems—You Break the Limits"
                          : "Noi Construim Sistemele—Ca Tu Să Poți Depăși Limitele"
                        }
                      </p>
                      <div className="w-full max-w-4xl mx-auto mb-12 aspect-video border border-[#B829F7] rounded-lg bg-black/50 flex items-center justify-center">
                        <div className="relative w-full h-full rounded-lg overflow-hidden">
                          <video
                            ref={videoRef}
                            className="w-full h-full object-cover filter blur-sm transition-all duration-300"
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
                            playsInline
                            webkit-playsinline="true"
                            x-webkit-airplay="allow"
                            onClick={(e) => {
                              const video = e.target as HTMLVideoElement;
                              const playButton = video.parentElement?.querySelector('.play-button') as HTMLElement;
                              if (video.paused) {
                                video.controls = true;
                                video.classList.remove('blur-sm');
                                video.play().then(() => {
                                  video.classList.remove('blur-sm');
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
                                video.controls = false;
                                video.classList.add('blur-sm');
                                if (playButton) {
                                  playButton.style.display = 'flex';
                                }
                              }
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                            onLoadedData={(e) => {
                              const video = e.target as HTMLVideoElement;
                              video.style.opacity = '1';
                              // Force Safari to show the blurred preview
                              video.currentTime = 0.1;
                            }}
                          >
                            <source src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYq03GQZlY7edtXbuByQvpVP39l02Eo5CNrWcn" type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                          <div className="play-button absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                            <div className="w-20 h-20 bg-[#B829F7]/80 rounded-full flex items-center justify-center backdrop-blur-sm border border-[#B829F7]">
                              <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => setIsSchedulingOpen(true)}
                        className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 py-4 rounded-full text-lg font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20"
                      >
                        Schedule Your Free Consultation
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services Slider */}
              <div className="py-8 bg-black/80 backdrop-blur overflow-hidden">
                <div className="w-full">
                  <div className="flex flex-col items-center mb-8 relative">
                    <h2 className="text-4xl md:text-6xl font-audiowide bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] tracking-wider text-center px-4">
                      Revolution Hub
                    </h2>
                  </div>
                  
                  <div className="services-container h-[500px] md:h-[400px] relative overflow-hidden px-0">
                    {/* Desktop Grid */}
                    <div className="services-slices hidden md:grid grid-cols-1 md:grid-cols-5 w-full h-full gap-4 md:gap-0 px-4 md:px-0">
                      {services.map((service, index) => (
                        <div
                          key={index}
                          className="service-slice relative h-full bg-[#0C0C14] transform md:-skew-x-12 overflow-visible group hover:scale-105 transition-all duration-300 ease-out border border-[#B829F7]/20 md:border-r md:last:border-r-0 rounded-lg md:rounded-none"
                          style={{
                            zIndex: services.length - index,
                            transform: `${window.innerWidth >= 768 ? `skew(-12deg) translateX(calc(${index === 4 ? -5 : 0}% + ${index * 5}px))` : 'none'}`,
                            boxShadow: '0 0 30px rgba(184, 41, 247, 0.1)'
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-[#B829F7]/10 via-[#00F7EF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                          
                          {/* Content container (unskewed) */}
                          <div className="absolute inset-0 transform skew-x-12 py-4 px-6 flex flex-col items-center justify-center text-center"
                               style={{ transform: 'skew(12deg)' }}>
                            <div className="absolute top-16 left-1/2 -translate-x-1/2 flex flex-col items-center" style={{ width: 'calc(100% - 3rem)' }}>
                              {React.createElement(service.icon, {
                                className: "w-12 h-12 text-[#B829F7] transform group-hover:scale-110 transition-all duration-500"
                              })}
                              
                              <h3 className="text-lg font-audiowide mt-2 text-[#B829F7] leading-tight group-hover:text-[#00F7EF] transition-colors duration-300">
                                {service.title}
                              </h3>
                            </div>
                            
                            {/* Pre-hover benefits */}
                            <ul className="absolute top-44 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-100 group-hover:opacity-0 transition-all duration-300 w-full max-w-[90%] font-audiowide">
                              {service.benefits.map((benefit, i) => (
                                <li key={i} className="text-[#00F7EF] flex items-center justify-center text-sm w-full px-2" style={{
                                  transform: `translateX(${-i * 20}px)`,
                                  width: '100%',
                                  marginTop: i === 0 ? '0' : i === 1 ? '2rem' : '2rem'
                                }}>
                                  <span className="w-2 h-2 bg-[#B829F7] rounded-full mr-3 animate-pulse" />
                                  {benefit.includes('\n') ? (
                                    <span>
                                      {benefit.split('\n').map((line, index) => (
                                        <span key={index}>
                                          {line}
                                          {index < benefit.split('\n').length - 1 && <br />}
                                        </span>
                                      ))}
                                    </span>
                                  ) : (
                                    benefit
                                  )}
                                </li>
                              ))}
                            </ul>
                            
                            {/* Post-hover benefits */}
                            <ul className="benefits absolute inset-0 flex flex-col items-center pt-44 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-[#0C0C14]/95 px-4 font-audiowide">
                              {service.extendedBenefits.map((benefit, i) => (
                                <li key={`ext-${i}`} className="text-[#00F7EF] flex items-center justify-center text-sm transition-all duration-300 w-full max-w-[90%] px-2" style={{
                                  transitionDelay: `${(i + 3) * 100}ms`,
                                  width: '100%',
                                  marginTop: i === 0 ? '0' : i === 1 ? '1.5rem' : '1.5rem'
                                }}>
                                  <span className="w-2 h-2 bg-[#B829F7] rounded-full mr-3 animate-pulse" />
                                  {benefit.includes('\n') ? (
                                    <span>
                                      {benefit.split('\n').map((line, index) => (
                                        <span key={index}>
                                          {line}
                                          {index < benefit.split('\n').length - 1 && <br />}
                                        </span>
                                      ))}
                                    </span>
                                  ) : (
                                    benefit
                                  )}
                                </li>
                              ))}
                              
                              {/* CTA Button */}
                              <div className="mt-6 mb-4 opacity-0 group-hover:opacity-100 transition-all duration-300" style={{ transitionDelay: '600ms' }}>
                                <button 
                                  onClick={() => {
                                    if (service.title === 'AI Assistant') {
                                      setCurrentPage('ai-assistant');
                                    } else if (service.title === 'Branding') {
                                      setCurrentPage('branding');
                                    } else if (service.title === 'Social Media') {
                                      setCurrentPage('social-media');
                                    } else if (service.title === 'Phone Callers') {
                                      setCurrentPage('phone-callers');
                                    } else if (service.title === 'AI Creatives') {
                                      setCurrentPage('ai-creatives');
                                    }
                                  }}
                                  className="w-full bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-3 py-2 rounded-full font-audiowide transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 text-xs opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2"
                                  style={{ transitionDelay: '600ms' }}
                                >
                                  {service.cta}
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                  </div>
                  
                  {/* Cyberpunk Transition Bar - Optimized */}
                  <div className="relative w-full h-48 overflow-hidden bg-gradient-to-b from-[#0C0C14] via-[#1A0B2E] to-[#0C0C14]">
                    {/* Simplified background effects for better performance */}
                    <div className="absolute inset-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/20 via-[#00F7EF]/20 to-[#B829F7]/20 opacity-30" />
                      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_1px,#B829F7_1px,transparent_2px)] bg-[size:20px_20px] opacity-10 animate-pulse" />
                    </div>
                  </div>
                  
                  {/* AI Takeover 3-Step Process */}
                  <div className="w-full py-20 relative overflow-hidden bg-[#0C0C14]">
                    {/* Cyberpunk Background */}
                    <div className="absolute inset-0">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#00F7EF]/10 to-[#FF2E6C]/10" />
                      <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center] opacity-20 animate-[circuit_20s_linear_infinite]" />
                    </div>
                    
                    <div className="container mx-auto px-4 relative z-10">
                      <h2 className="text-4xl md:text-6xl font-audiowide text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                        Your AI Takeover in 3 Simple Steps
                      </h2>
                      
                      {/* Steps Container */}
                      <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
                          {/* Connecting Lines - Desktop Only */}
                          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-[#B829F7] via-[#00F7EF] to-[#B829F7] opacity-50 -translate-y-1/2 z-0">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7] via-[#00F7EF] to-[#B829F7] animate-pulse" />
                          </div>
                          
                          {/* Step 1 */}
                          <div className="relative group">
                            <div className="bg-[#0C0C14]/80 backdrop-blur-lg border border-[#B829F7]/30 rounded-2xl p-8 shadow-lg shadow-[#B829F7]/20 hover:shadow-[#B829F7]/40 transition-all duration-500 hover:scale-105 relative overflow-hidden h-64">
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
                            <div className="bg-[#0C0C14]/80 backdrop-blur-lg border border-[#00F7EF]/30 rounded-2xl p-8 shadow-lg shadow-[#00F7EF]/20 hover:shadow-[#00F7EF]/40 transition-all duration-500 hover:scale-105 relative overflow-hidden h-64">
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
                            <div className="bg-[#0C0C14]/80 backdrop-blur-lg border border-[#FF2E6C]/30 rounded-2xl p-8 shadow-lg shadow-[#FF2E6C]/20 hover:shadow-[#FF2E6C]/40 transition-all duration-500 hover:scale-105 relative overflow-hidden h-64">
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
                        <div className="text-center mt-16">
                          <button 
                            onClick={() => setIsSchedulingOpen(true)}
                            className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-12 py-6 rounded-full text-xl font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-3 mx-auto"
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
                      <h2 className="text-4xl md:text-6xl font-audiowide mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
                        Ready to Dominate Your Market?
                      </h2>
                      <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                        Stop watching competitors win. Start building the AI-powered empire that leaves them in the dust.
                      </p>
                      <button 
                        onClick={() => setIsSchedulingOpen(true)}
                        className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 md:px-12 py-4 md:py-6 rounded-full text-lg md:text-xl font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-3 mx-auto"
                      >
                        Book Your Free Consultation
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
                                  onClick={() => setCurrentPage('home')}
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
              </div>
            </>
          )}
      </div>
      
      {isSchedulingOpen && (
        <SchedulingPopup 
          isOpen={isSchedulingOpen} 
          onClose={() => setIsSchedulingOpen(false)} 
        />
      )}
    </div>
  );
}

export default App;