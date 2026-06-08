import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  User, 
  Calendar, 
  MapPin, 
  Home, 
  Compass, 
  Users, 
  Ticket, 
  X, 
  Armchair, 
  Terminal, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import { Registration } from './types';
import RegistrationForm from './components/RegistrationForm';
import TicketPass from './components/TicketPass';
import Speakers from './components/Speakers';
import Schedule from './components/Schedule';

export default function App() {
  const [activeTab, setActiveTab] = useState<'hero' | 'schedule' | 'speakers' | 'registration'>('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [registration, setRegistration] = useState<Registration | null>(null);

  // Load registration from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('kinetic_pulse_registration');
    if (saved) {
      try {
        setRegistration(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse registration info', e);
      }
    }
  }, []);

  // Real-time ticking Countdown state
  const [timeLeft, setTimeLeft] = useState({
    days: '14',
    hours: '08',
    minutes: '42',
    seconds: '51'
  });

  useEffect(() => {
    const targetDate = new Date('2026-06-22T20:52:19Z').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const m = Math.floor((difference / 1000 / 60) % 60);
        const s = Math.floor((difference / 1000) % 60);

        setTimeLeft({
          days: d < 10 ? `0${d}` : `${d}`,
          hours: h < 10 ? `0${h}` : `${h}`,
          minutes: m < 10 ? `0${m}` : `${m}`,
          seconds: s < 10 ? `0${s}` : `${s}`
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleRegisterSuccess = (regInfo: Registration) => {
    setRegistration(regInfo);
    localStorage.setItem('kinetic_pulse_registration', JSON.stringify(regInfo));
    // Scroll smoothly to registration block to showcase the ticket
    setTimeout(() => {
      scrollToSection('registration');
    }, 200);
  };

  const handleCancelRegistration = () => {
    if (window.confirm('정말로 콘퍼런스 참가 등록을 취소하시겠습니까? 등록된 좌석이 초기화됩니다.')) {
      setRegistration(null);
      localStorage.removeItem('kinetic_pulse_registration');
    }
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for fixed TopAppBar
      const offset = 64; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Simple intersection observer to highlight currently active section on scroll
  useEffect(() => {
    const sections = ['hero', 'schedule', 'speakers', 'registration'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section as any);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col font-sans selection:bg-primary-container selection:text-on-primary-container">
      
      {/* 1. Header (TopAppBar) */}
      <header className="fixed top-0 w-full z-40 border-b border-outline-variant/30 bg-surface/90 backdrop-blur-md flex items-center justify-between px-4 h-16 transition-all duration-300">
        {/* Hamburger Menu Toggle Button */}
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="p-1 px-2 text-primary hover:text-white transition-colors active:scale-95"
          aria-label="메뉴 열기"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Core title matching CSS display style */}
        <h1 
          onClick={() => scrollToSection('hero')} 
          className="font-sans font-extrabold text-[22px] md:text-2xl uppercase tracking-tighter text-primary select-none cursor-pointer text-center flex items-center gap-1.5"
        >
          <span>KINETIC PULSE</span>
          <span className="text-on-surface-variant font-mono font-normal text-sm border border-outline-variant/30 px-1.5 py-0.2 select-none tracking-normal">2024</span>
        </h1>

        {/* Account indicator toggle button */}
        <button 
          onClick={() => setIsAccountOpen(true)}
          className="p-1 px-2 text-on-surface-variant hover:text-primary transition-colors active:scale-95 relative"
          aria-label="계정 및 티켓 보기"
        >
          <User className="w-5 h-5" />
          {registration && (
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-primary rounded-full animate-bounce"></span>
          )}
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-grow pt-16">
        
        {/* Section 1: Hero */}
        <section 
          id="hero" 
          className="relative min-h-[calc(100vh-64px)] flex flex-col justify-center px-4 py-16 overflow-hidden bg-surface-lowest border-b border-outline-variant/40"
        >
          {/* Futuristic ambient radial glow decoration */}
          <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ff571a 0%, transparent 60%)' }}></div>
          {/* Subtle design matrix guidelines */}
          <div className="absolute inset-y-0 left-10 md:left-24 w-[1px] bg-outline-variant/10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-10 md:right-24 w-[1px] bg-outline-variant/10 pointer-events-none"></div>

          <div className="relative z-10 max-w-4xl mx-auto w-full space-y-6">
            
            {/* Pulsing registration badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-surface-container border border-primary/30 rounded-none font-mono text-xs text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              REGISTRATION OPEN
            </div>

            {/* Brutalist Hero Title */}
            <h2 className="font-sans font-extrabold text-5xl md:text-7xl uppercase tracking-tight text-on-surface leading-[0.9] select-none">
              KINETIC PULSE <br/>
              <span className="text-primary-container filter drop-shadow-[0_0_15px_rgba(255,87,26,0.3)]">2024</span>
            </h2>

            {/* Mono metadata blocks */}
            <div className="font-mono text-xs md:text-sm text-on-surface-variant space-y-2 mt-4 max-w-lg">
              <p className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-primary" /> 
                <span className="font-bold text-on-surface">2024.11.15 FRI - 11.16 SAT</span>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" /> 
                <span>서울 코엑스 오디토리움 (Coex Auditorium, 3F)</span>
              </p>
            </div>

            {/* Brutalist Countdown widget */}
            <div className="grid grid-cols-4 gap-2 md:gap-4 my-8 border-y border-outline-variant/30 py-6 max-w-2xl">
              <div className="text-center bg-surface-container-lowest/50 border border-outline-variant/10 p-2 sm:p-4">
                <span className="block font-sans font-extrabold text-3xl sm:text-5xl text-primary font-mono">{timeLeft.days}</span>
                <span className="font-mono text-[9px] sm:text-xs text-on-surface-variant/60 tracking-widest mt-1 block">DAYS</span>
              </div>
              <div className="text-center bg-surface-container-lowest/50 border border-outline-variant/10 p-2 sm:p-4">
                <span className="block font-sans font-extrabold text-3xl sm:text-5xl text-on-surface font-mono">{timeLeft.hours}</span>
                <span className="font-mono text-[9px] sm:text-xs text-on-surface-variant/60 tracking-widest mt-1 block">HRS</span>
              </div>
              <div className="text-center bg-surface-container-lowest/50 border border-outline-variant/10 p-2 sm:p-4">
                <span className="block font-sans font-extrabold text-3xl sm:text-5xl text-on-surface font-mono">{timeLeft.minutes}</span>
                <span className="font-mono text-[9px] sm:text-xs text-on-surface-variant/60 tracking-widest mt-1 block">MIN</span>
              </div>
              <div className="text-center bg-surface-container-lowest/50 border border-outline-variant/10 p-2 sm:p-4">
                <span className="block font-sans font-extrabold text-3xl sm:text-5xl text-on-surface font-mono">{timeLeft.seconds}</span>
                <span className="font-mono text-[9px] sm:text-xs text-on-surface-variant/60 tracking-widest mt-1 block">SEC</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="max-w-md pt-2">
              <button
                onClick={() => scrollToSection('registration')}
                className="block w-full py-4.5 bg-primary text-on-primary font-sans font-extrabold text-base md:text-lg text-center rounded-none hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95 glow-primary uppercase tracking-widest cursor-pointer"
              >
                {registration ? '내 예약 티켓 보기 / 변경' : '지금 신청하기 (RESERVE SEAT)'}
              </button>
            </div>

          </div>
        </section>

        {/* Section 2: Overview */}
        <section 
          id="overview" 
          className="px-4 py-20 bg-surface border-b border-outline-variant/30"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="font-sans font-extrabold text-[28px] md:text-3.5xl text-primary uppercase tracking-tight border-l-4 border-primary pl-4">
              OVERVIEW
            </h3>
            
            <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed font-normal whitespace-pre-line">
              미래를 향한 박동, 새로운 연결의 시작.
              {"\n"}
              기술과 예술의 경계를 허무는 혁신적인 경험을 통해 차세대 크리에이터와 비저너리들이 한자리에 모입니다.
              {"\n"}{"\n"}
              올해 Kinetic Pulse는 인공지능(AI) 혁신과 미디어 아트 크리에이티브 시너지의 최전선을 논하고자 합니다. 깊이 있는 기조 세션부터, 직접 호흡하는 부스 피드백, 세련된 대면 좌석 네트워킹까지 마련되어 있습니다. 당신의 한계를 뛰어넘을 이틀간의 여정에 동참해 보십시오.
            </p>

            {/* Value Highlights Bento grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 bg-surface-container border border-outline-variant/20">
                <span className="font-mono text-xs text-primary font-bold">01. INSPIRATION</span>
                <h5 className="font-sans font-extrabold text-base mt-1 text-on-surface">초격차 기술 기조세션</h5>
                <p className="text-xs text-on-surface-variant mt-2">HCI 대가들과 에이전트 인공지능 전문가들이 전하는 인터랙티브 디자인 어젠다.</p>
              </div>
              <div className="p-4 bg-surface-container border border-outline-variant/20">
                <span className="font-mono text-xs text-primary font-bold">02. SEATING VIP</span>
                <h5 className="font-sans font-extrabold text-base mt-1 text-on-surface">선착순 맞춤형 지정좌석</h5>
                <p className="text-xs text-on-surface-variant mt-2">코엑스 정면 1열 오케스트라 레이아웃을 포함한 인터랙티브 무작위 우선 배치 배정.</p>
              </div>
              <div className="p-4 bg-surface-container border border-outline-variant/20">
                <span className="font-mono text-xs text-primary font-bold">03. COMMUNICATE</span>
                <h5 className="font-sans font-extrabold text-base mt-1 text-on-surface">전문가 일대일 네트워킹</h5>
                <p className="text-xs text-on-surface-variant mt-2">발표 연사, 미디어 세일즈 리더, 테크 구도자들과 친밀하게 만나는 공식 교류 기회.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Schedule/Timetable */}
        <section 
          id="schedule" 
          className="px-4 py-20 bg-surface-container-lowest border-b border-outline-variant/30"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="font-sans font-extrabold text-[28px] md:text-3.5xl text-primary uppercase tracking-tight border-l-4 border-primary pl-4">
              TIMETABLE
            </h3>
            
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg font-sans">
              원하는 트랙별 세션을 클릭하시면 상세 세부 안내와 패널 세션을 확인해 보관함에 담을 수 있습니다.
            </p>

            <Schedule />
          </div>
        </section>

        {/* Section 4: Speakers */}
        <section 
          id="speakers" 
          className="px-4 py-20 bg-surface border-b border-outline-variant/30"
        >
          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="font-sans font-extrabold text-[28px] md:text-3.5xl text-primary uppercase tracking-tight border-l-4 border-primary pl-4">
              SPEAKERS
            </h3>
            
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mb-4 font-sans">
              기술과 크리에이티브 시각 디자인의 중심에 선 글로벌 자문 및 미디어 아티스트 진용을 만나보세요.
            </p>

            <Speakers />
          </div>
        </section>

        {/* Section 5: Registration Form / Ticket Pass */}
        <section 
          id="registration" 
          className="px-4 py-20 bg-surface-lowest"
        >
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center max-w-md mx-auto space-y-2">
              <h3 className="font-sans font-extrabold text-3xl text-primary uppercase tracking-tight">
                REGISTRATION
              </h3>
              <p className="text-xs text-on-surface-variant font-sans">
                {registration 
                  ? '티켓 신청이 완벽히 인가되었습니다. 아래 스마트 티켓을 확인해 주십시오.' 
                  : '본 세미나 콘퍼런스는 한정 무료 초청권 배부에 따라 전자기석 예약이 선착순으로 완결 마감됩니다.'}
              </p>
            </div>

            {registration ? (
              <TicketPass 
                registration={registration} 
                onCancel={handleCancelRegistration} 
              />
            ) : (
              <div className="max-w-lg mx-auto">
                <RegistrationForm onRegisterSuccess={handleRegisterSuccess} />
              </div>
            )}
          </div>
        </section>

      </main>

      {/* Account Info Sidebar / Ticket Drawer */}
      <AnimatePresence>
        {isAccountOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
            {/* Backdrop slide-in */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAccountOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            {/* Sidebar drawer body */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-full max-w-sm bg-surface-container border-l border-outline-variant/40 h-full shadow-2xl flex flex-col justify-between z-10"
            >
              <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
                  <div className="flex items-center gap-1 text-primary">
                    <Ticket className="w-5 h-5 text-primary-container" />
                    <span className="font-mono text-sm font-bold uppercase tracking-wider">MY BOX</span>
                  </div>
                  <button 
                    onClick={() => setIsAccountOpen(false)}
                    className="p-1 hover:bg-white/5 text-on-surface-variant hover:text-primary transition-all duration-150 rounded-none border border-outline-variant/20"
                    aria-label="닫기"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {registration ? (
                  <div className="space-y-4">
                    <div className="bg-surface-container-low border border-outline-variant/30 p-4">
                      <p className="font-mono text-[10px] text-primary uppercase font-bold tracking-widest">ACTIVATED TICKEYS</p>
                      <h4 className="font-sans font-bold text-lg text-on-surface mt-1">{registration.name}님의 예약 입장권</h4>
                      <p className="font-mono text-xs text-on-surface-variant mt-0.5">ID: {registration.id}</p>
                      
                      <div className="mt-4 pt-4 border-t border-outline-variant/20 space-y-2 text-xs font-mono">
                        <div className="flex justify-between">
                          <span className="text-on-surface-variant/70">지정 장소/좌석:</span>
                          <span className="text-primary font-bold">{registration.seat}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-on-surface-variant/70">패스 등급:</span>
                          <span className="text-on-surface font-sans uppercase font-bold">{registration.ticketType} PASS</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setIsAccountOpen(false);
                          scrollToSection('registration');
                        }}
                        className="w-full py-2.5 mt-5 bg-primary/10 border border-primary text-primary font-sans text-xs font-bold uppercase hover:bg-primary hover:text-on-primary transition-all rounded-none block text-center"
                      >
                        상세 티켓패스 인쇄 / 출력
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm('참가 취소 시 좌석 선택 내역이 상실됩니다.')) {
                          setRegistration(null);
                          localStorage.removeItem('kinetic_pulse_registration');
                          setIsAccountOpen(false);
                        }
                      }}
                      className="w-full text-center text-xs text-red-400 hover:text-red-300 underline font-sans py-2"
                    >
                      온라인 티켓 발권 취소
                    </button>
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-4 font-sans text-on-surface-variant">
                    <Terminal className="w-8 h-8 text-on-surface-variant/35 mx-auto" />
                    <p className="text-sm">아직 예약된 세미나 티켓이 없습니다.</p>
                    <p className="text-xs text-on-surface-variant/60 leading-relaxed px-4">
                      Kinetic Pulse 2024의 특별 초청 혜택을 받기 위해 하단 등록 폼에서 이름을 기재하고 좌석을 지정해 완성하십시오.
                    </p>
                    <button
                      onClick={() => {
                        setIsAccountOpen(false);
                        scrollToSection('registration');
                      }}
                      className="px-5 py-2.5 bg-primary text-on-primary text-xs font-bold tracking-widest uppercase transition-all rounded-none"
                    >
                      좌석지정 빠른등록 &rarr;
                    </button>
                  </div>
                )}
              </div>

              {/* Drawer developer credit footer */}
              <div className="p-6 bg-surface-container-low border-t border-outline-variant/15 text-[10px] font-mono text-on-surface-variant/40 text-center">
                SYSTEM MODULES LOADED OK • PORT 3000
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hamburger Navigation menu Drawer Slider (from left) */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden flex justify-start">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            {/* Sidebar drawer body */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="relative w-full max-w-sm bg-surface-container border-r border-outline-variant/40 h-full shadow-2xl flex flex-col justify-between z-10"
            >
              <div className="p-6 space-y-6 overflow-y-auto flex-grow">
                <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
                  <div className="font-sans font-extrabold text-lg text-primary tracking-tight">
                    KINETIC PULSE
                  </div>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="p-1 hover:bg-white/5 text-on-surface-variant hover:text-primary transition-all duration-150 rounded-none border border-outline-variant/20"
                    aria-label="닫기"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Custom quick Navigation tree */}
                <nav className="flex flex-col gap-2">
                  <button
                    onClick={() => scrollToSection('hero')}
                    className="flex items-center gap-3.5 px-4 py-3 border border-outline-variant/10 hover:border-primary/40 bg-surface/20 text-left font-sans text-xs font-bold uppercase transition-colors"
                  >
                    <Home className="w-4 h-4 text-primary" />
                    <span>홈 화면 (MAIN LANDING)</span>
                  </button>
                  <button
                    onClick={() => scrollToSection('overview')}
                    className="flex items-center gap-3.5 px-4 py-3 border border-outline-variant/10 hover:border-primary/40 bg-surface/20 text-left font-sans text-xs font-bold uppercase transition-colors"
                  >
                    <Compass className="w-4 h-4 text-primary" />
                    <span>콘퍼런스 개요 (OVERVIEW)</span>
                  </button>
                  <button
                    onClick={() => scrollToSection('schedule')}
                    className="flex items-center gap-3.5 px-4 py-3 border border-outline-variant/10 hover:border-primary/40 bg-surface/20 text-left font-sans text-xs font-bold uppercase transition-colors"
                  >
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>세션 타임테이블 (PLANNER)</span>
                  </button>
                  <button
                    onClick={() => scrollToSection('speakers')}
                    className="flex items-center gap-3.5 px-4 py-3 border border-outline-variant/10 hover:border-primary/40 bg-surface/20 text-left font-sans text-xs font-bold uppercase transition-colors"
                  >
                    <Users className="w-4 h-4 text-primary" />
                    <span>주요 어카운팅 연사 (SPEAKERS)</span>
                  </button>
                  <button
                    onClick={() => scrollToSection('registration')}
                    className="flex items-center gap-3.5 px-4 py-3 border border-outline-variant/10 hover:border-primary/40 bg-surface/20 text-left font-sans text-xs font-bold uppercase transition-colors"
                  >
                    <Ticket className="w-4 h-4 text-primary" />
                    <span>지정좌석 즉시예약 (REGIST)</span>
                  </button>
                </nav>

                <div className="border-t border-outline-variant/15 pt-5 space-y-3.5">
                  <span className="font-mono text-[10px] text-on-surface-variant/50 uppercase tracking-widest block">ADMIN DEBUG</span>
                  <div className="flex flex-col gap-2 font-mono text-[10px]">
                    <button
                      onClick={() => {
                        if (confirm('모든 즐겨찾기 및 세션 매핑 데이터를 복원 및 초기화하시겠습니까?')) {
                          localStorage.clear();
                          setRegistration(null);
                          setIsMenuOpen(false);
                          alert('성공적으로 로컬 캐시가 리셋되었습니다.');
                          window.location.reload();
                        }
                      }}
                      className="w-full text-left py-2 text-red-400 hover:text-red-300 transition-colors"
                    >
                      &gt; RESET_ALL_LOCAL_DATABASE
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-surface-container-low border-t border-outline-variant/15 text-[10px] font-mono text-on-surface-variant/40 space-y-1">
                <p>COEX AUDITORIUM SEOUL KOREA</p>
                <p>© KINETIC PULSE INC.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. BottomNavBar (Mobile Only Tabs) */}
      <nav className="md:hidden fixed bottom-0 w-full z-35 bg-surface-container-highest border-t border-outline-variant/40 flex justify-around items-center px-4 py-3 pb-safe pb-5">
        <button 
          onClick={() => scrollToSection('hero')}
          className={`flex flex-col items-center justify-center transition-all duration-150 p-1 cursor-pointer flex-1 ${
            activeTab === 'hero' ? 'text-primary' : 'text-on-surface-variant/60 hover:text-primary'
          }`}
        >
          <Home className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] font-bold">홈</span>
        </button>
        
        <button 
          onClick={() => scrollToSection('schedule')}
          className={`flex flex-col items-center justify-center transition-all duration-150 p-1 cursor-pointer flex-1 ${
            activeTab === 'schedule' ? 'text-primary' : 'text-on-surface-variant/60 hover:text-primary'
          }`}
        >
          <Calendar className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] font-bold">일정</span>
        </button>

        <button 
          onClick={() => scrollToSection('speakers')}
          className={`flex flex-col items-center justify-center transition-all duration-150 p-1 cursor-pointer flex-1 ${
            activeTab === 'speakers' ? 'text-primary' : 'text-on-surface-variant/60 hover:text-primary'
          }`}
        >
          <Users className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] font-bold">연사</span>
        </button>

        <button 
          onClick={() => scrollToSection('registration')}
          className={`flex flex-col items-center justify-center rounded-sm px-3 py-1 transition-all duration-150 flex-1 ${
            activeTab === 'registration' 
              ? 'bg-primary-container text-on-primary' 
              : 'text-on-surface-variant/60 hover:text-primary'
          }`}
        >
          <Ticket className="w-5 h-5 mb-1" />
          <span className="font-mono text-[9px] font-bold">신청</span>
        </button>
      </nav>

      {/* 3. Footer */}
      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/20 flex flex-col items-center gap-4 px-4 py-10 mb-16 md:mb-0">
        <div className="font-sans font-extrabold text-lg text-primary tracking-tighter uppercase select-none">
          KINETIC PULSE
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-[11px] text-on-surface-variant">
          <a className="hover:text-primary transition-colors" href="#">이용약관</a>
          <span className="text-outline-variant/30 font-sans">•</span>
          <a className="hover:text-primary transition-colors" href="#">개인정보처리방침</a>
          <span className="text-outline-variant/30 font-sans">•</span>
          <a className="hover:text-primary transition-colors" href="#">취소 및 환불 정책</a>
        </div>
        
        <div className="font-mono text-[10px] text-on-surface-variant/55 text-center mt-2 leading-relaxed">
          © 2024 Kinetic Pulse. All rights reserved.<br/>
          Designed for Kinetic Pulse 2024 Seoul Coex Auditorium.
        </div>
      </footer>

    </div>
  );
}

