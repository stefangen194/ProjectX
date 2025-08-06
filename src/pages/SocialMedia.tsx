import React from 'react';
import { Share2, Zap, TrendingUp, Rocket, Check, ArrowRight, Send, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';

const benefits = [
  {
    icon: TrendingUp,
    title: "Viral Content Creation",
    iconGradient: "from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]",
    benefits: [
      "Generate scroll-stopping posts in seconds",
      "Spark shares, comments, and viral reach",
      "Build an evergreen content library that converts"
    ],
    gradient: "from-[#B829F7] to-[#FF2E6C]",
    iconPath: "m22 7-8.5 8.5-5-5L1 18"
  },
  {
    icon: Share2,
    title: "Automated Engagement",
    iconGradient: "from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]",
    benefits: [
      "Auto-reply to DMs, comments, and mentions",
      "Schedule perfectly-timed posts across platforms",
      "Maintain a 24/7 presence without lifting a finger"
    ],
    gradient: "from-[#FF2E6C] to-[#00F7EF]",
    iconPath: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"
  },
  {
    icon: Zap,
    title: "Growth Acceleration",
    iconGradient: "from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]",
    benefits: [
      "Convert followers into customers on autopilot",
      "Build a loyal, high-value community fast",
      "Scale your presence without adding headcount"
    ],
    gradient: "from-[#00F7EF] to-[#B829F7]",
    iconPath: "M13 2 3 14h9l-1 8L21 10h-9l1-8z"
  }
];

interface SocialMediaProps {
  setCurrentPage: (page: string) => void;
  setIsSchedulingOpen: (isOpen: boolean) => void;
}

export function SocialMedia({ setCurrentPage, setIsSchedulingOpen }: SocialMediaProps) {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0C0C14] text-white">
      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-center">
        {/* Cyberpunk Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0">
            {/* Background Image */}
            <img 
              src="https://zutxmtfi1x.ufs.sh/f/6AmMSyPL9elYd2LsOvKZPDFeJioEUHMQfnW13zqAysLBm6rb" 
              alt="Social Media Background" 
              className="w-full h-full object-cover"
              loading="lazy"
              fetchPriority="high"
              decoding="async"
              onLoad={(e) => {
                const img = e.target as HTMLImageElement;
                img.style.opacity = '1';
              }}
              style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[#0C0C14]/85" />
            
            {/* Animated Grid */}
            <div className="absolute inset-0 opacity-20">
              <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center] animate-[circuit_20s_linear_infinite]" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-audiowide mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] leading-tight">
              Create once. Scale everywhere.<br />
              Engage. Convert. Grow.
            </h1>
            <p className="text-xl md:text-2xl text-[#00F7EF] mb-12">
              Your followers are ready to buy—if your content knows how to sell.
            </p>
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0C0C14] to-transparent" />
      </div>

      {/* Benefits Section */}
      <div className="relative py-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-b from-[#B829F7]/20 to-[#00F7EF]/20" />
          <div className="h-full w-full bg-[linear-gradient(transparent_1px,#0C0C14_1px),linear-gradient(90deg,transparent_1px,#0C0C14_1px)] bg-[size:20px_20px] [background-position:center]" />
        </div>

        <div className="container mx-auto px-4">
          <div className="relative max-w-6xl mx-auto">
            {/* Desktop Layout */}
            <div className="md:block hidden">
              {benefits.map((benefit, index) => (
                <React.Fragment key={index}>
                  <div 
                    className={cn(
                      "group relative w-[700px] bg-[#0C0C14]/80 backdrop-blur-lg border border-[#B829F7]/20 rounded-xl p-6",
                      "hover:scale-[1.02] transition-all duration-300 hover:shadow-lg hover:shadow-[#B829F7]/20",
                      index === 0 ? "mx-auto" : 
                      index === 1 ? "ml-0" : 
                      "ml-auto"
                    )}
                    style={{
                      marginTop: index === 0 ? "0" : "3rem"
                    }}
                  >
                    {/* Hover Effect Background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/5 to-[#00F7EF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={cn(
                          "w-16 h-16 rounded-xl relative overflow-hidden bg-[#B829F7]/10",
                          "group-hover:bg-[#B829F7]/20 transition-all duration-300"
                        )}>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#B829F7"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-10 h-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                          >
                            <path d={benefit.iconPath} />
                          </svg>
                        </div>
                        <h3 className="text-2xl font-audiowide text-[#B829F7] group-hover:text-[#B829F7]/80 transition-colors duration-300">
                          {benefit.title}
                        </h3>
                      </div>
                      
                      <ul className="space-y-3">
                        {benefit.benefits.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <Check className="w-5 h-5 flex-shrink-0 mt-1 text-[#B829F7] group-hover:text-[#B829F7]/80 transition-colors duration-300" />
                            <span className="text-[#00F7EF] text-lg whitespace-nowrap">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Decorative Corner */}
                    <div className="absolute -bottom-px -right-px w-16 h-16 overflow-hidden">
                      <div className={cn(
                        "absolute bottom-0 right-0 w-4 h-4 transform rotate-45 translate-y-1/2 translate-x-1/2",
                        "bg-gradient-to-br",
                        benefit.gradient
                      )} />
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            
            {/* Mobile Layout */}
            <div className="block md:hidden space-y-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="group relative bg-[#0C0C14]/80 backdrop-blur-lg border border-[#B829F7]/20 rounded-xl p-4 hover:scale-[1.02] transition-all duration-300 hover:shadow-lg hover:shadow-[#B829F7]/20"
                >
                  {/* Hover Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/5 to-[#00F7EF]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl relative overflow-hidden bg-[#B829F7]/10 group-hover:bg-[#B829F7]/20 transition-all duration-300">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#B829F7"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-7 h-7 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                        >
                          <path d={benefit.iconPath} />
                        </svg>
                      </div>
                      <h3 className="text-lg font-audiowide text-[#B829F7] group-hover:text-[#B829F7]/80 transition-colors duration-300">
                        {benefit.title}
                      </h3>
                    </div>
                    
                    <ul className="space-y-2">
                      {benefit.benefits.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-4 h-4 flex-shrink-0 mt-1 text-[#B829F7] group-hover:text-[#B829F7]/80 transition-colors duration-300" />
                          <span className="text-[#00F7EF] text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute -bottom-px -right-px w-12 h-12 overflow-hidden">
                    <div className={cn(
                      "absolute bottom-0 right-0 w-3 h-3 transform rotate-45 translate-y-1/2 translate-x-1/2",
                      "bg-gradient-to-br",
                      benefit.gradient
                    )} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Test It Section */}
      <div className="w-full py-16 relative">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-audiowide mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
              Watch It. Share It. Profit From It.
            </h2>
            <p className="text-xl text-[#00F7EF] leading-relaxed">
              Don't just post content—create movements.<br />
              Experience the power of social media automation that turns every post into a profit opportunity and every follower into a potential customer.
            </p>
            
            {/* CTA Button */}
            <div className="mt-12 mb-16">
              <button 
                onClick={() => setIsSchedulingOpen(true)}
                className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-12 py-6 rounded-full text-xl font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-3 mx-auto"
              >
                Book a Call
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            
            {/* KPI Section */}
            <div className="mt-16 w-screen relative left-1/2 right-1/2 -mx-[50vw]">
              <h3 className="text-xl md:text-4xl font-audiowide mb-12 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] md:whitespace-nowrap">
                Businesses are already going viral and cashing in.
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
                {/* Engagement Rate */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#FF2E6C]/10 to-[#00F7EF]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="relative bg-[#0C0C14]/80 border border-[#B829F7]/20 rounded-xl p-4 group-hover:border-[#00F7EF]/30 transition-all duration-300 h-[320px] flex flex-col justify-between">
                    <div className="flex items-center justify-center mb-4">
                      <Zap className="w-8 h-8 text-[#B829F7]" />
                    </div>
                    <div className="text-4xl font-audiowide text-center text-[#00F7EF] mb-2">
                      500%
                    </div>
                    <p className="text-gray-400 text-center text-sm mb-3">
                      Engagement Increase
                    </p>
                    <div className="text-sm text-[#00F7EF] flex-1 flex flex-col justify-between">
                      <ul className="space-y-2 flex-1 mt-2">
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Create content people share</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Build a community that actively engages</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Turn every post into a conversation starter</span>
                        </li>
                      </ul>
                      <p className="mt-3 text-[#B829F7] text-sm font-semibold">Viral Content Strategy</p>
                    </div>
                  </div>
                </div>
                
                {/* Follower Growth */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#FF2E6C]/10 to-[#00F7EF]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="relative bg-[#0C0C14]/80 border border-[#B829F7]/20 rounded-xl p-4 group-hover:border-[#00F7EF]/30 transition-all duration-300 h-[320px] flex flex-col justify-between">
                    <div className="flex items-center justify-center mb-4">
                      <TrendingUp className="w-8 h-8 text-[#B829F7]" />
                    </div>
                    <div className="text-4xl font-audiowide text-center text-[#00F7EF] mb-2">
                      10x Faster
                    </div>
                    <p className="text-gray-400 text-center text-sm mb-3">
                      Follower Growth
                    </p>
                    <div className="text-sm text-[#00F7EF] flex-1 flex flex-col justify-between">
                      <ul className="space-y-2 flex-1 mt-2">
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Attract your ideal audience automatically</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Convert followers into loyal customers</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Build a massive, engaged community</span>
                        </li>
                      </ul>
                      <p className="mt-3 text-[#B829F7] text-sm font-semibold">Targeted Audience Building</p>
                    </div>
                  </div>
                </div>
                
                {/* Revenue Growth */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#B829F7]/10 via-[#FF2E6C]/10 to-[#00F7EF]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="relative bg-[#0C0C14]/80 border border-[#B829F7]/20 rounded-xl p-4 group-hover:border-[#00F7EF]/30 transition-all duration-300 h-[320px] flex flex-col justify-between">
                    <div className="flex items-center justify-center mb-4">
                      <Rocket className="w-8 h-8 text-[#B829F7]" />
                    </div>
                    <div className="text-4xl font-audiowide text-center text-[#00F7EF] mb-2">
                      300%
                    </div>
                    <p className="text-gray-400 text-center text-sm mb-3">
                      Revenue Growth
                    </p>
                    <div className="text-sm text-[#00F7EF] flex-1 flex flex-col justify-between">
                      <ul className="space-y-2 flex-1 mt-2">
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Turn social media into a sales machine</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Generate leads while you sleep</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-2 h-2 bg-[#B829F7] rounded-full mt-2 flex-shrink-0"></span>
                          <span className="text-xs">Scale revenue without scaling effort</span>
                        </li>
                      </ul>
                      <p className="mt-3 text-[#B829F7] text-sm font-semibold">Automated Revenue Generation</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-24 space-y-2 px-4">
                <div className="text-lg md:text-3xl font-audiowide text-center bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] md:whitespace-nowrap">
                  Will you be the business posting into the void
                </div>
                <div className="text-lg md:text-3xl font-audiowide text-center bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF] md:whitespace-nowrap">
                  —or the one building an empire?
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Section */}
      <div className="w-full py-20 relative overflow-hidden bg-[#0C0C14]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-audiowide mb-8 bg-clip-text text-transparent bg-gradient-to-r from-[#B829F7] via-[#FF2E6C] to-[#00F7EF]">
            Build Your Social Empire
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Stop posting into the void. Start building a social media machine that converts followers into revenue streams.
          </p>
          <button 
            onClick={() => setIsSchedulingOpen(true)}
            className="bg-[#B829F7] hover:bg-[#B829F7]/80 text-white px-8 md:px-12 py-4 md:py-6 rounded-full text-lg md:text-xl font-audiowide transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#B829F7]/20 flex items-center justify-center gap-3 mx-auto"
          >
            Dominate Social Media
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