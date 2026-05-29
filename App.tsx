
import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  ChevronDown,
  Play,
  Check,
  Shield,
  Users,
  Clock,
  TrendingUp,
  Info,
  CheckCircle,
  ShieldCheck,
  UserCheck,
  Award,
  Target,
  Zap,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { Button } from './components/Button';
import { StickyCTA } from './components/StickyCTA';
import { MEDIA_LOGOS, LOGOS, HOW_IT_WORKS, VALUE_STACK, AWARDS_LOGOS, AWARDS_WON, VIDEO_TESTIMONIALS } from './constants';
import PrivacyPolicy from './PrivacyPolicy';
import { LeadForm } from './components/LeadForm';

const FAQ_DATA = [
  { 
    question: "What is Crown Money?", 
    answer: "Crown Money is one of Australia's leading financial coaching services where we've been helping clients pay off their homes in up to half the time. For the past 23 years we've specialised in helping Australians over 50 own their homes BEFORE retirement through loan restructuring and financial coaching." 
  },
  { 
    question: "I have an offset account. How is this different?", 
    answer: "Think of an offset account as a gym membership. We're a gym membership with a personal trainer built in. Offset accounts usually save 4-5 years off a 30-year loan. Our clients over 50 own their homes in 8-12 years, that's the difference between retiring at 67 or 63. Structure + coaching + accountability designed for pre-retirees." 
  },
  { 
    question: "I'm disciplined with my money. Why would I need this?", 
    answer: "Being disciplined is great, but do you know your exact mortgage-free date? Whether you'll own it before or after retirement? How much super you'll sacrifice to pay off the mortgage? If you don't measure these numbers, you're not in full control. At 50+, you need a clear finish line and a proven system, not hope." 
  },
  {
    question: "Why can't I achieve the same thing with my current bank?",
    answer: "Your bank is focused on keeping you in debt as long as possible, that's how they make money. We've designed loan structures to help Australians over 50 reduce interest and cut years off their mortgage BEFORE retirement. Our average client over 50 becomes mortgage-free 10-15 years earlier. Banks won't show you this because it costs them money."
  },
  {
    question: "I hate paperwork. How long does it take?",
    answer: "We all hate paperwork, the good news is we handle 95% of it. The time for setup usually takes 4-6 weeks from initial meeting. It's like going on an overseas holiday, annoying hoops to jump through before you get to the amazing destination."
  },
  {
    question: "How do we access money in an emergency?",
    answer: "Clients have a 'float' of $1,000-$2,000+ in their spending account for emergencies. This is especially important for 50+ clients facing health issues, unexpected repairs, or family emergencies. You'll never be caught short."
  },
  {
    question: "What happens if I want out?",
    answer: "No lock-in contracts, no handcuffs, no penalties. You can leave at any time. You can come and go as you please."
  },
  {
    question: "What's the catch? Why isn't everyone doing this?",
    answer: "Why weren't you doing this before today? Probably because you didn't know about it. Banks don't tell you this exists because they make more money when you stay in debt longer. We let our 23+ years of results, case studies, and testimonials speak for themselves."
  },
  {
    question: "What if I'm already 60? Is it too late?",
    answer: "It's not too late, but every month matters more at 60 than it did at 50. We've helped clients in their early 60s become mortgage-free before 67. We've helped clients at 58 own their homes by 63. It's possible, but you need the right structure and you need to start NOW."
  }
];

const AnimatedCounter = ({ target, suffix = "+" }: { target: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const end = target;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return <span ref={elementRef} className="tabular-nums">{count.toLocaleString()}{suffix}</span>;
};

const VideoTestimonialCard = ({ url, name }: { url: string; name: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const thumbVideoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsInView(true); },
      { rootMargin: '200px', threshold: 0 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || isPlaying) return;
    const v = thumbVideoRef.current;
    const c = canvasRef.current;
    const container = containerRef.current;
    if (!v || !c || !container) return;

    const paintFrame = () => {
      v.pause();
      try {
        const rect = container.getBoundingClientRect();
        const cw = rect.width || 320;
        const ch = rect.height || 180;
        c.width = cw;
        c.height = ch;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        // Draw video frame scaled to cover canvas (like object-fit: cover)
        const vw = v.videoWidth || cw;
        const vh = v.videoHeight || ch;
        const scale = Math.max(cw / vw, ch / vh);
        const dw = vw * scale;
        const dh = vh * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;
        ctx.drawImage(v, dx, dy, dw, dh);
      } catch (_) {
        // Cross-origin restriction — canvas stays dark, that's fine
      }
    };

    v.addEventListener('canplay', paintFrame, { once: true });
    v.play().catch(() => v.removeEventListener('canplay', paintFrame));
    return () => v.removeEventListener('canplay', paintFrame);
  }, [isInView, isPlaying]);

  return (
    <div
      ref={containerRef}
      onClick={!isPlaying ? () => setIsPlaying(true) : undefined}
      className="relative aspect-video rounded-2xl overflow-hidden bg-[#1a0830] group cursor-pointer shadow-xl border border-white/10 hover:border-[#E6DEEE]/40 transition-all duration-300"
    >
      {/* Hidden video — only used to load frames for the canvas thumbnail */}
      {isInView && !isPlaying && (
        <video
          ref={thumbVideoRef}
          src={url}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ visibility: 'hidden' }}
        />
      )}

      {/* Canvas paints the first frame — works even cross-origin (GCS) */}
      {!isPlaying && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      )}

      {/* Full playback video with sound */}
      {isPlaying && (
        <video
          src={url}
          autoPlay
          controls
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Play button overlay */}
      {!isPlaying && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/40 group-hover:bg-black/20 transition-colors duration-300">
          <div className="w-14 h-14 rounded-full bg-white/25 border-2 border-white/70 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm shadow-xl">
            <Play className="w-6 h-6 text-white fill-current ml-0.5" />
          </div>
          <p className="text-white font-bold text-sm text-center px-4 leading-snug drop-shadow-lg">{name}</p>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy'>('home');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [hoveredRow, setHoveredRow] = useState<number>(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isTestimonialVideoPlaying, setIsTestimonialVideoPlaying] = useState(false);

  const startVideo = () => {
    setIsVideoPlaying(true);
  };

  const openForm = () => setIsFormOpen(true);

  const CTABelowText = "✓ 100% Free ✓ No Obligation ✓ No Lock-In Contracts";

  const comparisonData = [
    { label: "Still Have Mortgage", avg: "47% (and climbing)", crown: "?", detail: "Nearly half of all Australians approaching retirement are still carrying mortgage debt." },
    { label: "Annual Mortgage Reduction", avg: "$8,000-$12,000", crown: "$28,900", detail: "Our structure prioritizes principal reduction by utilizing every available dollar to offset interest daily." },
    { label: "Total Interest Paid (typical $250K loan)", avg: "$200,000-$300,000", crown: "$80,000-$120,000", detail: "We re-engineer the amortization schedule to prevent the bank from front-loading interest payments." },
    { label: "Years To Mortgage-Free", avg: "30+ (if ever)", crown: "12", detail: "Our clients retire debt 15-18 years earlier on average, ensuring they own their home before they stop working." },
    { label: "Super Balance At Retirement", avg: "Drained to pay mortgage", crown: "Fully protected and growing", detail: "Instead of using your super as a 'exit strategy' for the bank, we pay off the house first so your super stays yours." },
  ];

  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBack={() => {
      setCurrentPage('home');
      window.scrollTo(0, 0);
    }} />;
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden text-[#250B40]">
      <StickyCTA onCTAClick={openForm} />
      <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
      
      {/* HERO */}
      <header className="relative pt-4 sm:pt-6 pb-14 sm:pb-20 px-4 bg-white border-b border-[#E6DEEE] overflow-hidden">
        <nav className="max-w-6xl mx-auto flex justify-between items-center mb-10 sm:mb-16">
          <img src={LOGOS.header} alt="Crown Money Logo" className="h-8 sm:h-10 md:h-12 w-auto" />
          <Button onClick={openForm} variant="secondary" className="hidden sm:inline-flex px-5 sm:px-7 py-2.5 text-xs sm:text-sm font-black border border-[#250B40] uppercase tracking-wider">Book Session</Button>
        </nav>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Trust bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 py-2.5 px-5 rounded-full bg-[#E6DEEE]/40 border border-[#E6DEEE] text-[10px] sm:text-xs font-bold text-[#250B40]/60 uppercase tracking-widest">
            <div className="flex text-[#250B40]">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />)}
            </div>
            <span>Rated 4.9/5</span>
            <span className="text-[#250B40]/20">·</span>
            <span>23 Years Helping Australians Retire Debt-Free</span>
            <span className="text-[#250B40]/20">·</span>
            <span>7,000+ Families</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#250B40] leading-[1.08] mb-5 sm:mb-7 tracking-tight max-w-5xl mx-auto px-2">
            Are you in your 50's with $200k+ still owing on your mortgage?
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-[#250B40]/60 font-bold mb-6 sm:mb-8 max-w-3xl mx-auto leading-snug px-2">
            Learn how thousands of Aussies are retiring debt-free and escaping mortgage prison before 65.
          </p>

          <p className="text-base sm:text-lg md:text-xl text-[#250B40]/70 mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed px-4">
            The same system that's helped <strong>7,000+ Australian families</strong> become mortgage-free in under 10 years — EVEN IF you're nearing retirement with $200K+ still owing.
          </p>

          <div className="flex flex-col items-center gap-3 px-4">
            <Button onClick={openForm} className="text-base sm:text-lg md:text-xl px-8 sm:px-14 py-4 sm:py-5 uppercase tracking-wide font-black w-full sm:w-auto min-h-[60px] shadow-2xl shadow-[#250B40]/25">
              See If You Qualify → It's Free
            </Button>
            <p className="text-[10px] sm:text-xs text-[#250B40]/50 font-semibold tracking-wider uppercase">{CTABelowText}</p>
          </div>

          {/* Icon trust row */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 mt-8 text-[#250B40]/35 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" />100% Confidential</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />15-Min Session</span>
            <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5" />Award-Winning</span>
            <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />No Salesperson</span>
          </div>
        </div>

        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 sm:w-[500px] sm:h-[500px] bg-[#E6DEEE] rounded-full blur-3xl opacity-40 -z-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 sm:w-[500px] sm:h-[500px] bg-[#E6DEEE] rounded-full blur-3xl opacity-40 -z-10 pointer-events-none"></div>
      </header>

      {/* 2️⃣ VSL SECTION */}
      <section className="py-16 sm:py-24 px-4 bg-[#250B40] text-white">
        <div className="max-w-5xl mx-auto">
          <div 
            className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border-2 sm:border-4 border-[#321252] bg-black group mb-8 cursor-pointer"
            onClick={!isVideoPlaying ? startVideo : undefined}
          >
            {isVideoPlaying ? (
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/-eVHALVnWdk?autoplay=1&rel=0"
                title="Crown Money VSL"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            ) : (
              <div 
                className="absolute inset-0 flex items-center justify-center bg-cover bg-center transition-all duration-700 group-hover:scale-105"
                style={{ backgroundImage: 'url("https://img.youtube.com/vi/-eVHALVnWdk/maxresdefault.jpg")' }}
              >
                <div className="absolute inset-0 bg-[#250B40]/40 group-hover:bg-[#250B40]/20 transition-colors duration-500 z-0"></div>
                <div className="relative flex items-center justify-center z-10">
                  <div className="absolute w-24 h-24 sm:w-32 sm:h-32 bg-[#E6DEEE] rounded-full animate-ping opacity-20"></div>
                  <div className="w-16 h-16 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 sm:w-10 sm:h-10 text-[#250B40] fill-current ml-1" />
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-12 py-3 px-4 bg-white/5 rounded-full border border-white/10 max-w-xs sm:max-w-md mx-auto">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <img key={i} src={`https://i.pravatar.cc/40?u=${i+10}`} className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#250B40]" alt="viewer" />
              ))}
            </div>
            <p className="text-[#E6DEEE] font-semibold text-[10px] sm:text-sm whitespace-nowrap">
              <span className="text-white font-bold">15,482 plays</span> • community trust signal
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div className="space-y-6 sm:space-y-8">
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">Your FREE Strategy Call Reveals:</h3>
              <ul className="space-y-5 sm:space-y-6">
                {[
                  { text: "Your exact mortgage-free date", sub: "(will you own your home outright before 65, or will you still be working at 70?)" },
                  { text: "How to protect your super", sub: "(stop the bank from taking your retirement savings)" },
                  { text: "How much you've already paid the bank", sub: "(most pre-retirees have paid $200K-$300K in interest... and still owe nearly what they started with!)" },
                  { text: "Why your current plan won't get you there", sub: "(spoiler: if you keep going as you are, you'll be 68-73 before you're mortgage-free)" },
                  { text: "Your personalised debt-freedom roadmap", sub: "(own your home before retirement, protect your super, finally stop working)" }
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4 group">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#E6DEEE]/20 flex items-center justify-center group-hover:bg-[#E6DEEE] group-hover:scale-110 transition-all duration-300">
                        <Check className="w-3 h-3 sm:w-4 sm:h-4 text-[#E6DEEE] group-hover:text-[#250B40]" />
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-base sm:text-lg leading-tight text-white group-hover:text-[#E6DEEE] transition-colors">{item.text}</p>
                      <p className="text-[#E6DEEE]/70 text-xs sm:text-sm mt-1 leading-relaxed">{item.sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/5 p-6 sm:p-10 rounded-2xl sm:rounded-3xl border border-white/10 shadow-xl">
              <h4 className="text-xl sm:text-2xl font-bold mb-6 text-center text-white">See Your Personal Roadmap</h4>
              <Button onClick={openForm} variant="secondary" className="w-full text-lg mb-6 shadow-none py-4 sm:py-5">
                BOOK MY FREE STRATEGY CALL →
              </Button>
              <p className="text-center text-[10px] sm:text-xs text-[#E6DEEE]/50 mb-8 font-medium uppercase tracking-tight">{CTABelowText}</p>
              <div className="space-y-5">
                <div className="flex items-center gap-4 text-sm text-[#E6DEEE]">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <span>Your information is <span className="text-white font-bold">100% confidential.</span></span>
                </div>
                <div className="flex items-center gap-4 text-sm text-[#E6DEEE]">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <span>Average call duration: <span className="text-white font-bold">15-20 minutes.</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3️⃣ AUTHORITY & MEDIA PROOF */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#E6DEEE]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16 sm:mb-20">
            <p className="text-[#250B40]/40 font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-4">Authority stacking</p>
            <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#250B40] mb-3 leading-none tracking-tighter">
              <AnimatedCounter target={7000} />
            </div>
            <p className="text-lg sm:text-xl md:text-2xl text-[#250B40]/50 font-medium italic">Australian Families Helped Retire Debt-Free</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap justify-center items-center gap-x-8 sm:gap-x-12 gap-y-10 sm:gap-y-12">
            {MEDIA_LOGOS.map((logo, i) => (
              <div key={i} className="flex items-center justify-center h-8 sm:h-12 w-auto px-2">
                <img src={logo} className="h-full w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer" alt="Media partner" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS WON */}
      <section className="py-16 sm:py-24 bg-[#E6DEEE]/20 border-b border-[#E6DEEE]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-[#250B40]/40 font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-3">Industry Recognition</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#250B40] tracking-tight">Award-Winning Service</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {AWARDS_WON.map((award, i) => (
              <div
                key={i}
                className={`relative flex items-center justify-center p-4 sm:p-6 rounded-2xl transition-all duration-300 ${
                  award.year === 2026
                    ? 'border-2 border-amber-400 bg-amber-50 shadow-[0_0_32px_rgba(251,191,36,0.35)] scale-[1.04] sm:scale-105 z-10'
                    : 'border border-[#E6DEEE] bg-white hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {award.year === 2026 && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-[9px] sm:text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap shadow-md">
                    🏆 2026 Latest Win!
                  </div>
                )}
                <img
                  src={award.url}
                  alt={award.label}
                  className="w-full h-auto object-contain max-h-32 sm:max-h-40"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-20 sm:py-32 px-4 bg-[#E6DEEE]/20 border-b border-[#E6DEEE]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-20">
             <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#250B40] mb-8 leading-tight tracking-tight px-2">
               15-20 Years Of Mortgage Repayments... And You're Still Not Even Halfway Done!
             </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-start px-2">
            <div className="space-y-6 sm:space-y-8 text-base sm:text-lg lg:text-xl text-[#250B40]/70 leading-relaxed">
              <p>You've been at this for two decades, and you still owe $250,000... $350,000... maybe more.</p>
              <p>Meanwhile retirement's 10-15 years away and the maths doesn't work.</p>
              <p>At this rate, you'll still be paying this when you're 68, 73, working just to keep a roof over your head… <span className="text-[#250B40] font-bold underline decoration-[#E6DEEE] decoration-4">that's a damning thought.</span></p>
            </div>
            <div className="space-y-8 text-base sm:text-lg text-[#250B40]/70 leading-relaxed">
              <div className="bg-[#250B40] p-8 sm:p-10 rounded-2xl sm:rounded-3xl border-l-8 border-[#E6DEEE] shadow-2xl text-white">
                <p className="font-bold text-lg sm:text-xl lg:text-2xl italic mb-6 leading-tight">"The problem isn't you, and most of the time it's not even your spending behaviours."</p>
                <p className="text-[#E6DEEE]/80 text-sm sm:text-base">Banks design 30-year mortgages to maximise interest. They don't want you mortgage-free before retirement.</p>
              </div>
              <p>Recent research shows 75% of retirees with mortgages owe MORE than they have in super. You'll drain 30 years of savings just to pay off the bank. <span className="text-[#250B40] font-bold">It's a retirement trap.</span></p>
            </div>
          </div>
          <div className="mt-16 sm:mt-24 text-center px-4">
            <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#250B40] mb-10">At Crown Money, we flip that structure.</p>
            <Button onClick={openForm} className="text-lg sm:text-xl px-10 sm:px-16 py-5 sm:py-6 uppercase w-full sm:w-auto shadow-2xl">I'm Ready To Get Ahead →</Button>
            <p className="mt-6 text-[10px] sm:text-sm text-[#250B40]/60 font-medium tracking-widest uppercase">{CTABelowText}</p>
          </div>
        </div>
      </section>

      {/* 4️⃣ HOW IT WORKS (3 Simple Steps) */}
      <section className="py-24 sm:py-32 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-24 px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#250B40] mb-6 tracking-tight">How It Works - 3 Simple Steps</h2>
            <p className="text-[#250B40]/60 text-lg sm:text-xl max-w-2xl mx-auto font-medium">Your path to a debt-free retirement, designed specifically for homeowners over 50.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
            {HOW_IT_WORKS.map((item, i) => (
              <div key={i} className="bg-[#E6DEEE]/10 p-10 sm:p-14 rounded-3xl sm:rounded-[3.5rem] border border-[#E6DEEE] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden h-full flex flex-col">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#250B40]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#250B40] flex items-center justify-center mb-10 group-hover:rotate-6 transition-transform duration-500 shadow-xl shadow-[#250B40]/20 relative z-10">
                  {item.icon}
                </div>
                <div className="relative z-10 flex flex-col h-full">
                  <p className="text-[#250B40] font-black text-xs sm:text-sm uppercase tracking-[0.2em] mb-6">Step {item.step}</p>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#250B40] mb-6 sm:mb-8 leading-tight">{item.title}</h3>
                  <p className="text-base sm:text-lg text-[#250B40]/70 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7️⃣ PERFORMANCE COMPARISON TABLE */}
      <section className="py-20 sm:py-32 px-4 bg-[#250B40] text-white overflow-hidden relative">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12 sm:mb-20 px-4">
            <p className="text-[#E6DEEE]/40 font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-4">By The Numbers</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight">Our Clients Outperform The Average<br className="hidden sm:block"/> Australian By Over 200%</h2>
            <p className="text-[#E6DEEE]/70 text-lg sm:text-xl max-w-3xl mx-auto font-medium">Same income. Same debt. A better structure delivers a completely different retirement.</p>
          </div>

          {/* Mobile accordion */}
          <div className="md:hidden space-y-3 mb-8">
            {comparisonData.map((row, i) => (
              <div key={i} className={`rounded-2xl border transition-all duration-300 overflow-hidden ${hoveredRow === i ? 'border-[#E6DEEE]/60 bg-white/10' : 'border-white/10 bg-white/5'}`}>
                <button className="w-full p-5 text-left flex items-center justify-between gap-4" onClick={() => setHoveredRow(i)}>
                  <span className={`font-bold text-base leading-tight ${hoveredRow === i ? 'text-white' : 'text-white/70'}`}>{row.label}</span>
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all ${hoveredRow === i ? 'border-[#E6DEEE] bg-[#E6DEEE]' : 'border-white/30'}`}>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${hoveredRow === i ? 'rotate-180 text-[#250B40]' : 'text-white/50'}`} />
                  </div>
                </button>
                {hoveredRow === i && (
                  <div className="px-5 pb-5 space-y-4 border-t border-white/10 pt-4">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <p className="text-[#E6DEEE]/50 text-xs font-bold uppercase tracking-wider mb-1">Average Australian</p>
                        <p className="text-[#E6DEEE]/70 text-base italic">{row.avg}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[#E6DEEE]/50 text-xs font-bold uppercase tracking-wider mb-1">Crown Client</p>
                        <p className="text-[#E6DEEE] font-black text-xl">{row.crown}</p>
                      </div>
                    </div>
                    <p className="text-[#E6DEEE]/70 text-sm leading-relaxed border-t border-white/10 pt-3">{row.detail}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop table + panel */}
          <div className="hidden md:grid lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="rounded-2xl lg:rounded-3xl border border-white/10 overflow-hidden bg-white/5 backdrop-blur-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 border-b border-white/10">
                      <th className="px-6 py-5 text-xs font-black text-white/50 uppercase tracking-widest">Metric</th>
                      <th className="px-6 py-5 text-xs font-black text-[#E6DEEE]/40 uppercase tracking-widest">Avg. Australian (55–64)</th>
                      <th className="px-6 py-5 text-xs font-black text-[#250B40] uppercase tracking-widest bg-[#E6DEEE]">Crown Client</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {comparisonData.map((row, i) => (
                      <tr key={i}
                        className={`cursor-pointer transition-all duration-200 ${hoveredRow === i ? 'bg-white/8' : 'hover:bg-white/5'}`}
                        onClick={() => setHoveredRow(i)}
                        onMouseEnter={() => setHoveredRow(i)}
                      >
                        <td className="px-6 py-5 font-bold text-sm text-white">
                          <div className="flex items-center gap-3">
                            <div className={`w-1.5 h-8 rounded-full transition-all duration-300 flex-shrink-0 ${hoveredRow === i ? 'bg-[#E6DEEE]' : 'bg-white/10'}`} />
                            <span className="leading-tight">{row.label}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-[#E6DEEE]/50 italic text-sm">{row.avg}</td>
                        <td className={`px-6 py-5 font-black text-lg transition-all ${hoveredRow === i ? 'text-[#E6DEEE] bg-white/5' : 'text-[#E6DEEE]/80'}`}>{row.crown}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#E6DEEE]/30 text-xs text-center mt-4 font-medium tracking-wide">↑ Click any row to explore the breakdown</p>
            </div>

            <div className="lg:col-span-1">
              <div className="p-8 lg:p-10 rounded-2xl lg:rounded-3xl border border-[#E6DEEE]/30 bg-white/5 h-full flex flex-col justify-center min-h-[360px] transition-all duration-500">
                <div className="w-12 h-12 rounded-xl bg-[#E6DEEE]/10 flex items-center justify-center mb-6 flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-[#E6DEEE]" />
                </div>
                <h4 className="text-xl lg:text-2xl font-black mb-4 text-white leading-tight">{comparisonData[hoveredRow ?? 0].label}</h4>
                <p className="text-base text-[#E6DEEE]/75 leading-relaxed font-medium">{comparisonData[hoveredRow ?? 0].detail}</p>
                <div className="mt-8 pt-6 border-t border-white/10 flex gap-6">
                  <div>
                    <p className="text-[#E6DEEE]/40 text-xs font-bold uppercase tracking-wider mb-1">Average</p>
                    <p className="text-[#E6DEEE]/60 text-sm italic">{comparisonData[hoveredRow ?? 0].avg}</p>
                  </div>
                  <div>
                    <p className="text-[#E6DEEE]/40 text-xs font-bold uppercase tracking-wider mb-1">Crown Client</p>
                    <p className="text-[#E6DEEE] font-black text-xl">{comparisonData[hoveredRow ?? 0].crown}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] bg-[#E6DEEE]/5 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* 8️⃣ SOCIAL PROOF & RESULTS */}
      <section className="py-24 sm:py-32 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-24 px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#250B40] mb-4 tracking-tight">Meet The Aussie Families Who Got Their Lives Back</h2>
            <p className="text-[#250B40]/50 text-lg sm:text-xl font-medium">Real results from real people in your exact situation.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 items-stretch mb-20 px-2">
             <div className="bg-white rounded-3xl overflow-hidden border border-[#E6DEEE] hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group flex flex-col h-full shadow-md">
                <div className="overflow-hidden aspect-[4/3] relative bg-[#E6DEEE]/20">
                  <img src="https://storage.googleapis.com/crown_money/Website/About/Testimonials/Jo-and-Luke.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Andrew & Angela" loading="lazy" />
                </div>
                <div className="p-7 sm:p-8 flex flex-col flex-grow">
                  <div className="flex justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />)}
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black text-[#250B40] mb-3 text-center">Andrew & Angela</h4>
                  <p className="text-sm sm:text-base text-[#250B40]/65 italic mb-6 leading-relaxed flex-grow text-center">"We paid off a massive $36,000 this year without sacrificing our overseas family holidays. Perfect results."</p>
                  <div className="py-3 px-6 bg-[#250B40] text-white rounded-full text-center font-black text-xs sm:text-sm shadow-lg tracking-wide">
                    $36,000 PAID OFF IN 1 YEAR
                  </div>
                </div>
             </div>

             <div className="bg-white rounded-3xl overflow-hidden border border-[#E6DEEE] hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group flex flex-col h-full shadow-md">
                <div className="overflow-hidden aspect-[4/3] relative bg-[#E6DEEE]/20">
                  <img src="https://storage.googleapis.com/crown_money/Website/About/Testimonials/Todd-and-Sarah.png" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="David & Sarah" loading="lazy" />
                </div>
                <div className="p-7 sm:p-8 flex flex-col flex-grow">
                  <div className="flex justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />)}
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black text-[#250B40] mb-3 text-center">David & Sarah</h4>
                  <p className="text-sm sm:text-base text-[#250B40]/65 italic mb-6 leading-relaxed flex-grow text-center">"Paid off $87,052 off our mortgage in just 11 months! We finally see real progress toward retirement."</p>
                  <div className="py-3 px-6 bg-[#250B40] text-white rounded-full text-center font-black text-xs sm:text-sm shadow-lg tracking-wide">
                    $87,052 PAID OFF IN 11 MONTHS
                  </div>
                </div>
             </div>

             <div className="lg:col-span-1 h-full">
               <div className="bg-[#250B40] rounded-3xl sm:rounded-[3rem] p-8 sm:p-12 text-white border-4 border-[#E6DEEE] shadow-3xl h-full flex flex-col relative overflow-hidden group">
                 <div
                   className="aspect-video rounded-2xl sm:rounded-3xl overflow-hidden mb-10 border border-white/20 relative shadow-2xl cursor-pointer"
                   onClick={() => !isTestimonialVideoPlaying && setIsTestimonialVideoPlaying(true)}
                 >
                   {isTestimonialVideoPlaying ? (
                     <iframe
                       className="w-full h-full"
                       src="https://www.youtube.com/embed/W0MskR1vqJs?autoplay=1&rel=0"
                       title="Crown Money Client Success Stories"
                       frameBorder="0"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                       allowFullScreen
                     />
                   ) : (
                     <div
                       className="absolute inset-0 flex items-center justify-center bg-cover bg-center"
                       style={{ backgroundImage: 'url("https://img.youtube.com/vi/W0MskR1vqJs/maxresdefault.jpg")' }}
                     >
                       <div className="absolute inset-0 bg-[#250B40]/50" />
                       <div className="relative z-10 w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300">
                         <Play className="w-6 h-6 text-[#250B40] fill-current ml-0.5" />
                       </div>
                     </div>
                   )}
                 </div>
                 <h4 className="text-2xl sm:text-3xl font-black mb-6 text-white">Watch Success Stories</h4>
                 <p className="text-[#E6DEEE] text-lg lg:text-xl leading-relaxed mb-12 flex-grow font-medium">Listen to multiple Crown clients explain how they escaped the mortgage trap before retirement.</p>
                 <Button onClick={openForm} variant="secondary" className="w-full text-lg py-5 shadow-none font-black tracking-wide">BOOK MY SESSION →</Button>
               </div>
             </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-16 text-center border-t border-[#E6DEEE] pt-24">
            <div className="p-6 sm:p-10 rounded-[2rem] hover:bg-[#E6DEEE]/20 transition-all duration-500 transform hover:-translate-y-2">
              <div className="text-5xl sm:text-6xl font-black text-[#250B40] mb-4 tracking-tighter">7,000+</div>
              <p className="text-[#250B40]/40 font-black uppercase tracking-[0.25em] text-[10px] sm:text-xs">Aussie Families Debt-Free</p>
            </div>
            <div className="p-6 sm:p-10 rounded-[2rem] hover:bg-[#E6DEEE]/20 transition-all duration-500 transform hover:-translate-y-2">
              <div className="text-5xl sm:text-6xl font-black text-[#250B40] mb-4 tracking-tighter">4.9/5</div>
              <p className="text-[#250B40]/40 font-black uppercase tracking-[0.25em] text-[10px] sm:text-xs">Rated By Real Clients</p>
            </div>
            <div className="p-6 sm:p-10 rounded-[2rem] hover:bg-[#E6DEEE]/20 transition-all duration-500 transform hover:-translate-y-2">
              <div className="text-5xl sm:text-6xl font-black text-[#250B40] mb-4 tracking-tighter">23 Days</div>
              <p className="text-[#250B40]/40 font-black uppercase tracking-[0.25em] text-[10px] sm:text-xs">Average Between Payoffs</p>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO TESTIMONIALS */}
      <section className="py-24 sm:py-32 px-4 bg-[#250B40]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <p className="text-[#E6DEEE]/40 font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-4">Real People. Real Results.</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">Hear Directly From Our Clients</h2>
            <p className="text-[#E6DEEE]/60 text-lg sm:text-xl font-medium">18 Australian families share their debt-free story.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {VIDEO_TESTIMONIALS.map((video, i) => (
              <VideoTestimonialCard key={i} url={video.url} name={video.name} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Button onClick={openForm} variant="secondary" className="text-lg sm:text-xl px-10 sm:px-16 py-5 sm:py-6 uppercase font-black tracking-wide w-full sm:w-auto">
              Join Them — Book My Free Session →
            </Button>
            <p className="mt-5 text-[10px] sm:text-sm text-[#E6DEEE]/40 font-medium tracking-widest uppercase">{CTABelowText}</p>
          </div>
        </div>
      </section>

      {/* VALUE STACK SECTION */}
      <section className="py-20 sm:py-32 px-4 bg-white border-y border-[#E6DEEE]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14 sm:mb-20 px-2">
            <p className="text-[#250B40]/40 font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-4">What You Get</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#250B40] leading-tight tracking-tight">Everything Included In The<br className="hidden sm:block"/> Crown Money System™</h2>
          </div>
          <div className="space-y-4 sm:space-y-5">
            {VALUE_STACK.map((item, i) => {
              const colors = [
                { bg: 'bg-[#E6DEEE]', hover: 'group-hover:bg-[#250B40]', icon: 'text-[#250B40] group-hover:text-white' },
                { bg: 'bg-amber-100', hover: 'group-hover:bg-amber-500', icon: 'text-amber-700 group-hover:text-white' },
                { bg: 'bg-emerald-50', hover: 'group-hover:bg-emerald-600', icon: 'text-emerald-700 group-hover:text-white' },
                { bg: 'bg-sky-50', hover: 'group-hover:bg-sky-600', icon: 'text-sky-700 group-hover:text-white' },
                { bg: 'bg-rose-50', hover: 'group-hover:bg-rose-600', icon: 'text-rose-700 group-hover:text-white' },
              ];
              const c = colors[i % colors.length];
              return (
                <div key={i} className="flex gap-5 sm:gap-8 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-[#E6DEEE] bg-white hover:border-[#250B40]/30 hover:shadow-xl transition-all duration-400 group items-start">
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ${c.bg} ${c.hover} flex items-center justify-center transition-all duration-400 shadow-sm`}>
                      <CheckCircle className={`w-6 h-6 sm:w-7 sm:h-7 ${c.icon} transition-colors`} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg sm:text-xl font-black text-[#250B40] mb-1.5 leading-tight">{item.title}</h4>
                    <p className="text-sm sm:text-base text-[#250B40]/65 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10️⃣ FOUNDER STORY (SCOTT PARRY) */}
      <section className="py-24 sm:py-40 px-4 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Section header */}
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-[#250B40]/40 font-black uppercase tracking-[0.4em] text-[10px] sm:text-xs mb-4">The Face Behind The System</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#250B40] tracking-tight">Meet Scott Parry</h2>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-14 sm:mb-20 max-w-3xl mx-auto">
            {[
              { value: "23+", label: "Years Experience" },
              { value: "7,000+", label: "Families Helped" },
              { value: "$50M+", label: "Interest Saved" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-4 sm:p-6 bg-[#E6DEEE]/30 rounded-2xl border border-[#E6DEEE]">
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-[#250B40] tracking-tight">{stat.value}</div>
                <div className="text-[10px] sm:text-xs text-[#250B40]/50 font-bold uppercase tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* 5-col grid: photo col-span-2, content col-span-3 */}
          <div className="grid md:grid-cols-5 gap-10 md:gap-14 items-start">
            {/* Photo column */}
            <div className="md:col-span-2 flex flex-col gap-6 self-start">
              <div className="rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-20px_rgba(37,11,64,0.25)] bg-[#E6DEEE] border-4 border-white">
                <img
                  src="https://storage.googleapis.com/crown_money/Website/About/People/Scott_Parry_BW.jpg"
                  alt="Scott Parry — Founder & CEO, Crown Money Management"
                  className="w-full h-auto object-cover"
                />
              </div>
              {/* Quote card below the photo */}
              <div className="bg-[#250B40] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl">
                <p className="text-white font-extrabold italic mb-4 text-base sm:text-lg leading-snug">"Every 23 days, I get to call someone and tell them they're mortgage-free. There's no better feeling."</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-1 bg-[#E6DEEE] rounded-full flex-shrink-0"></div>
                  <p className="text-[#E6DEEE]/70 font-black text-xs uppercase tracking-[0.25em]">Scott Parry, Founder & CEO</p>
                </div>
              </div>
            </div>

            {/* Content column */}
            <div className="md:col-span-3 space-y-7 sm:space-y-9">
              <div className="space-y-5 text-base sm:text-lg text-[#250B40]/70 leading-relaxed font-medium">
                <p>In 2003, I started Crown Money Management because I kept seeing the same heartbreaking pattern:</p>
                <p>Australians in their 50s and 60s who'd worked their entire lives, done everything "right", raised families — and they <span className="text-[#250B40] font-black underline decoration-[#E6DEEE] decoration-4">STILL weren't even close to owning their homes.</span></p>
                <p>Banks design 30-year mortgages to maximise interest for them, not freedom for you. It means watching retirement slip away while you keep working just to pay the bank.</p>
                <p>Over 23 years, we've helped <strong>7,000+ families</strong> own their homes decades earlier, saving them collectively over $50 million in interest.</p>
              </div>

              <blockquote className="bg-[#E6DEEE]/30 p-7 sm:p-9 rounded-2xl border-l-8 border-[#250B40] shadow-lg">
                <p className="font-bold text-[#250B40] italic leading-tight text-lg sm:text-xl">"The Crown Money System™ is everything I've learned helping thousands of Australians over 50 escape the mortgage trap and retire with dignity."</p>
              </blockquote>

              {/* Credentials badges */}
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "ACL No. 383282", icon: <ShieldCheck className="w-4 h-4" /> },
                  { label: "FBAA Finance Broker of the Year", icon: <Award className="w-4 h-4" /> },
                  { label: "7× Industry Award Winner", icon: <Award className="w-4 h-4" /> },
                  { label: "Money Magazine Featured", icon: <UserCheck className="w-4 h-4" /> },
                ].map((badge, i) => (
                  <span key={i} className="inline-flex items-center gap-2 px-4 py-2 bg-[#250B40] text-[#E6DEEE] rounded-full text-xs font-bold tracking-wide">
                    {badge.icon}
                    {badge.label}
                  </span>
                ))}
              </div>

              <div className="pt-2 text-center md:text-left">
                <Button onClick={openForm} className="w-full sm:w-auto px-10 sm:px-14 py-5 sm:py-6 text-lg sm:text-xl mb-5 shadow-2xl uppercase font-black tracking-wide">CLAIM MY FREE SESSION NOW →</Button>
                <p className="text-[10px] sm:text-sm text-[#250B40]/60 font-black tracking-[0.3em] uppercase">{CTABelowText}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-0 right-0 -mr-80 -mt-80 w-[1000px] h-[1000px] bg-[#E6DEEE]/20 rounded-full blur-[180px] -z-10"></div>
      </section>

      {/* LOSS SECTION (Every month you delay...) */}
      <section className="py-24 sm:py-40 px-4 bg-[#250B40] text-white border-y border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10 px-4">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-12 sm:mb-16 leading-tight tracking-tight">Every month you delay is not “doing it later”. It’s money lost and retirement freedom you can not get back.</h2>
          <div className="space-y-10 sm:space-y-12 text-lg sm:text-2xl text-[#E6DEEE] leading-relaxed max-w-4xl mx-auto mb-20 px-2 font-medium">
            <p>On a $250,000 mortgage at 6.5%, every month you delay costs approximately <span className="text-white font-black underline decoration-[#E6DEEE]/30 decoration-4 underline-offset-8">$1,350 in interest.</span> That's <span className="text-white font-black">$16,200 per year</span> you're paying the bank while you "think about it."</p>
            <p className="text-white font-black text-2xl sm:text-3xl md:text-4xl leading-tight">But here's what really matters: You don't have 20 years to figure this out.</p>
            <p className="text-[#E6DEEE]/80">If you're 50-55 right now and you keep going as you are, you'll be 68-72 years old before this mortgage is paid off.</p>
            <div className="grid sm:grid-cols-2 gap-8 text-left mt-16">
              <div className="p-8 sm:p-12 bg-white/5 rounded-[2rem] border border-white/10 shadow-3xl hover:bg-white/10 transition-colors duration-500 group">
                <p className="text-white font-black text-xl sm:text-2xl mb-4 group-hover:translate-x-2 transition-transform">Your friends:</p>
                <p className="text-[#E6DEEE] text-base sm:text-lg leading-relaxed">Will be travelling. Will own their homes. Will be with grandkids. <span className="block mt-2 font-black text-white">Full Freedom.</span></p>
              </div>
              <div className="p-8 sm:p-12 bg-white/5 rounded-[2rem] border border-white/10 shadow-3xl hover:bg-white/10 transition-colors duration-500 group">
                <p className="text-[#E6DEEE]/60 font-black text-xl sm:text-2xl mb-4 group-hover:translate-x-2 transition-transform">You:</p>
                <p className="text-[#E6DEEE]/60 text-base sm:text-lg leading-relaxed">Will be working. Will be stressed about bills. Will still be paying the bank. <span className="block mt-2 font-black">Still Trapped.</span></p>
              </div>
            </div>
          </div>
          <Button onClick={openForm} variant="secondary" className="text-lg sm:text-2xl px-12 sm:px-24 py-6 sm:py-8 uppercase tracking-[0.2em] shadow-[0_20px_50px_rgba(230,222,238,0.2)] w-full sm:w-auto font-black">Stop The Bleeding Now →</Button>
        </div>
      </section>

      {/* 15️⃣ FAQ SECTION (REFINED) */}
      <section className="py-24 sm:py-32 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 sm:mb-24 px-4">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-[#250B40] mb-8 tracking-tighter">Your Questions, Answered</h2>
            <div className="w-24 sm:w-32 h-2.5 bg-[#250B40] mx-auto rounded-full"></div>
          </div>
          <div className="space-y-6 px-2">
            {FAQ_DATA.map((faq, i) => (
              <div key={i} className={`border rounded-2xl sm:rounded-[2.5rem] transition-all duration-500 overflow-hidden ${openFaq === i ? 'border-[#250B40] bg-[#E6DEEE]/10 shadow-2xl' : 'border-[#E6DEEE] bg-white hover:border-[#250B40]/30 shadow-sm'}`}>
                <button 
                  className={`w-full p-8 sm:p-10 text-left flex justify-between items-center transition-all group ${openFaq === i ? 'bg-[#250B40]/5' : ''}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className={`font-black text-lg sm:text-2xl transition-all duration-300 pr-6 leading-tight ${openFaq === i ? 'text-[#250B40] translate-x-1 sm:translate-x-2' : 'text-[#250B40]/70'}`}>
                    {faq.question}
                  </span>
                  <div className={`p-2 sm:p-3 rounded-full transition-all duration-500 flex-shrink-0 ${openFaq === i ? 'rotate-180 bg-[#250B40] text-white shadow-lg' : 'bg-[#E6DEEE] text-[#250B40] group-hover:bg-[#E6DEEE]/80'}`}>
                    <ChevronDown className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${openFaq === i ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-8 sm:p-10 pt-0 text-[#250B40]/70 leading-relaxed text-base sm:text-xl font-medium">
                    <div className="border-t border-[#E6DEEE] pt-8 mt-2">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 16️⃣ FINAL CTA */}
      <section className="py-24 sm:py-40 px-4 bg-[#E6DEEE]/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10 px-4">
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-[#250B40] mb-12 sm:mb-16 leading-[1.05] tracking-tighter">Ready To Own Your Home<br className="hidden sm:block"/> <span className="text-[#250B40]/50 italic">Before</span> Retirement?</h2>
          <div className="space-y-10 sm:space-y-14 text-lg sm:text-2xl lg:text-3xl text-[#250B40]/70 mb-16 sm:mb-24 max-w-4xl mx-auto leading-relaxed font-medium">
            <p>If you're 50+ and done being trapped by a mortgage that'll outlive your career...</p>
            <p className="bg-[#250B40] text-white p-8 sm:p-12 rounded-3xl sm:rounded-[3.5rem] font-black shadow-4xl leading-tight transform -rotate-1">You've worked too hard for too long to spend your 60s and 70s paying off a bank.</p>
            <p className="text-[#250B40] font-black underline decoration-[#E6DEEE] decoration-4 underline-offset-8">Click the button below to book your free strategy call and let's show you your exact mortgage-free date.</p>
          </div>

          {/* What Happens On Your Call */}
          <div className="mb-16 sm:mb-24">
            <p className="text-[#250B40]/40 font-black uppercase tracking-[0.2em] text-[10px] sm:text-xs mb-8">What Happens On Your Call</p>
            <div className="grid sm:grid-cols-3 gap-5 sm:gap-6 text-left">
              {[
                { step: "01", title: "Book Your Call", sub: "60 seconds", desc: "Pick a time that works for you. No forms, no pressure, no commitment required." },
                { step: "02", title: "Free 15-Min Session", sub: "Your mortgage-free date revealed", desc: "We run the numbers on your specific situation and show you exactly when you can be debt-free." },
                { step: "03", title: "Your Roadmap", sub: "Walk away with a plan", desc: "Leave with a personalised debt-freedom roadmap — whether you proceed with us or not." },
              ].map((s, i) => (
                <div key={i} className="bg-white p-7 sm:p-9 rounded-2xl sm:rounded-3xl border border-[#E6DEEE] shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="text-5xl sm:text-6xl font-black text-[#250B40]/8 mb-3 leading-none">{s.step}</div>
                  <h4 className="text-base sm:text-lg font-black text-[#250B40] mb-1 leading-tight">{s.title}</h4>
                  <p className="text-[#250B40]/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3">{s.sub}</p>
                  <p className="text-[#250B40]/65 text-sm sm:text-base leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#250B40] p-8 sm:p-16 md:p-24 rounded-[3rem] sm:rounded-[5rem] shadow-[0_60px_100px_-20px_rgba(37,11,64,0.4)] border border-white/10 mb-16 sm:mb-20 transform hover:scale-[1.02] transition-all duration-1000">
             <div className="flex flex-col items-center gap-10 sm:gap-14">
                <Button onClick={openForm} variant="secondary" className="text-xl sm:text-4xl px-12 sm:px-24 py-8 sm:py-12 uppercase tracking-widest shadow-none font-black w-full sm:w-auto leading-none border-b-8 border-b-[#E6DEEE]/20">
                  BOOK MY FREE CALL NOW →
                </Button>
                <div className="flex flex-wrap justify-center gap-x-10 sm:gap-x-16 gap-y-6 text-[10px] sm:text-sm font-black text-[#E6DEEE]/60 uppercase tracking-[0.4em]">
                  <span className="flex items-center"><ShieldCheck className="w-5 h-5 mr-3 text-white" /> 100% Free Session</span>
                  <span className="flex items-center"><Target className="w-5 h-5 mr-3 text-white" /> No Obligation</span>
                  <span className="flex items-center"><Zap className="w-5 h-5 mr-3 text-white" /> No Lock-In</span>
                </div>
             </div>
          </div>
          <p className="text-[#250B40]/40 font-bold italic text-xl sm:text-2xl px-6 leading-relaxed">"Stop letting the bank keep another $2,000 of your money every month."</p>
        </div>

        <div className="absolute top-0 right-0 -mr-80 -mt-80 w-[1000px] h-[1000px] bg-[#E6DEEE]/30 rounded-full blur-[200px] -z-10"></div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 sm:py-32 bg-[#250B40] text-white px-4 border-t border-white/10 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start gap-14 md:gap-20 mb-20 sm:mb-28">
            {/* Brand + contact */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <img src={LOGOS.light} alt="Crown Money Logo" className="h-14 sm:h-20 w-auto mb-8 brightness-0 invert" />
              <p className="text-[#E6DEEE]/60 max-w-sm font-medium text-base lg:text-lg leading-relaxed mb-8">Helping thousands of Australians over 50 escape the mortgage trap and retire with dignity, not broke and exhausted.</p>
              <div className="space-y-3 text-sm text-[#E6DEEE]/50 font-medium">
                <a href="tel:1300882981" className="flex items-center gap-3 hover:text-white transition-colors duration-300 group">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  1300 882 981
                </a>
                <a href="mailto:admin@crownfinance.com.au" className="flex items-center gap-3 hover:text-white transition-colors duration-300 group">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-white/10 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  admin@crownfinance.com.au
                </a>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>Level 9, 390 St Kilda Road, Melbourne VIC 3004</span>
                </div>
              </div>
            </div>
            {/* Links */}
            <div className="flex flex-wrap justify-center gap-10 sm:gap-14 text-xs sm:text-sm font-black text-[#E6DEEE]/40 uppercase tracking-[0.3em] self-center md:self-start mt-4">
              <button onClick={() => {
                setCurrentPage('privacy');
                window.scrollTo(0, 0);
              }} className="hover:text-white transition-all hover:tracking-[0.4em] duration-500">Privacy Policy</button>
              <button onClick={openForm} className="hover:text-white transition-all hover:tracking-[0.4em] duration-500">Contact Us</button>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 text-center px-4">
             <p className="text-white/20 text-[10px] sm:text-xs font-black uppercase tracking-[0.5em] mb-10">© CROWN LENDING PTY LTD. ALL RIGHTS RESERVED. ACL 383282.</p>
             <div className="flex justify-center gap-6 items-start text-[10px] sm:text-xs text-white/30 uppercase tracking-[0.15em] max-w-4xl mx-auto leading-loose">
               <Info className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-1 opacity-50" />
               <p className="text-left">Disclaimer: Any financial advice is general in nature. Please consider your own personal circumstances before making any financial decisions. Results may vary based on individual circumstances. We are mortgage coaches, not the bank. The Crown Money System™ is a proprietary debt-reduction strategy.</p>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
