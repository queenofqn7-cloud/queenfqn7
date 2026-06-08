import { useState, useEffect, MouseEvent } from 'react';
import { Session } from '../types';
import { SESSIONS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Search, Star, Info, MapPin } from 'lucide-react';

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [selectedTrack, setSelectedTrack] = useState<string>('ALL');
  const [sessionSearch, setSessionSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [expandedSession, setExpandedSession] = useState<string | null>(null);

  // Load initial favorites from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('kinetic_pulse_favorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse favorites', e);
      }
    }
  }, []);

  const toggleFavorite = (id: string, e: MouseEvent) => {
    e.stopPropagation(); // Prevent expanding session on clicking star
    let updated: string[];
    if (favorites.includes(id)) {
      updated = favorites.filter((favId) => favId !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem('kinetic_pulse_favorites', JSON.stringify(updated));
  };

  const tracks = ['ALL', 'MAIN STAGE', 'TRACK A', 'TRACK B'];

  const filteredSessions = SESSIONS.filter((session) => {
    const matchesDay = session.day === selectedDay;
    const matchesTrack = selectedTrack === 'ALL' || session.track === selectedTrack;
    
    const matchesSearch =
      sessionSearch === '' ||
      session.title.toLowerCase().includes(sessionSearch.toLowerCase()) ||
      (session.speaker && session.speaker.toLowerCase().includes(sessionSearch.toLowerCase())) ||
      session.description.toLowerCase().includes(sessionSearch.toLowerCase());

    return matchesDay && matchesTrack && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Filters (Day Toggle) */}
      <div className="flex border border-outline-variant/30 bg-surface-container-low p-1">
        <button
          onClick={() => setSelectedDay(1)}
          className={`flex-1 py-3 text-center font-sans text-xs uppercase transition-all font-bold cursor-pointer rounded-none ${
            selectedDay === 1
              ? 'bg-primary text-on-primary glow-primary'
              : 'text-on-surface hover:bg-surface-variant/30'
          }`}
        >
          DAY 1 : 11.15 FRI
        </button>
        <button
          onClick={() => setSelectedDay(2)}
          className={`flex-1 py-3 text-center font-sans text-xs uppercase transition-all font-bold cursor-pointer rounded-none ${
            selectedDay === 2
              ? 'bg-primary text-on-primary glow-primary'
              : 'text-on-surface hover:bg-surface-variant/30'
          }`}
        >
          DAY 2 : 11.16 SAT
        </button>
      </div>

      {/* Sub Filters & Search */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Track dropdown / button pills */}
        <div className="md:col-span-2 flex gap-1 overflow-x-auto pb-1 scrollbar-none scroll-smooth">
          {tracks.map((track) => (
            <button
              key={track}
              onClick={() => setSelectedTrack(track)}
              className={`px-3 py-2 border text-[10px] md:text-xs font-label-mono uppercase shrink-0 transition-all rounded-none cursor-pointer ${
                selectedTrack === track
                  ? 'border-primary bg-primary/10 text-primary font-bold'
                  : 'border-outline-variant/30 hover:border-on-surface-variant/50 text-on-surface-variant'
              }`}
            >
              {track === 'ALL' ? '전체 트랙' : track}
            </button>
          ))}
        </div>

        {/* Local session search */}
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant/40 pointer-events-none">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input
            type="text"
            value={sessionSearch}
            onChange={(e) => setSessionSearch(e.target.value)}
            placeholder="세션, 연사 검색..."
            className="w-full bg-surface border border-outline-variant/20 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface p-2 pl-9 font-sans text-xs transition-colors rounded-none outline-none placeholder:text-on-surface-variant/35"
          />
        </div>
      </div>

      {/* Favorites Banner / Tracker */}
      {favorites.length > 0 && (
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-label-mono text-[11px] text-primary">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span>MY SCHEDULE PLANNER: {favorites.length}개 세션 등록됨</span>
          </div>
          <button
            onClick={() => {
              setFavorites([]);
              localStorage.removeItem('kinetic_pulse_favorites');
            }}
            className="font-mono text-[10px] text-on-surface-variant hover:text-primary underline cursor-pointer"
          >
            모두 비우기
          </button>
        </div>
      )}

      {/* Schedule List */}
      <div className="space-y-3.5">
        <AnimatePresence mode="popLayout">
          {filteredSessions.map((session, index) => {
            const isFav = favorites.includes(session.id);
            const isExpanded = expandedSession === session.id;

            return (
              <motion.div
                key={session.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                onClick={() => setExpandedSession(isExpanded ? null : session.id)}
                className={`bg-surface-container border transition-all duration-250 cursor-pointer ${
                  isExpanded
                    ? 'border-primary ring-1 ring-primary/30'
                    : 'border-outline-variant/30 hover:border-on-surface-variant/40 hover:bg-surface-container-high/40'
                } rounded-none overflow-hidden`}
              >
                {/* Session main block */}
                <div className="p-4 sm:p-5 flex items-start gap-4">
                  {/* Left row: Session Time */}
                  <div className="w-20 sm:w-28 shrink-0 flex flex-col justify-between self-stretch">
                    <span className="font-label-mono text-xs text-primary font-bold tracking-widest block mt-0.5">
                      {session.time.split(' ')[0]}
                    </span>
                    <span className="font-label-mono text-[10px] text-on-surface-variant/50 max-sm:hidden block">
                      {session.time.includes('-') ? session.time.split(' - ')[1] : ''}
                    </span>
                  </div>

                  {/* Right row: Session Info details */}
                  <div className="flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* Track Indicator tag */}
                      <span className="font-label-mono text-[9px] px-1.5 py-0.5 border border-primary/20 bg-primary/5 text-primary tracking-wider uppercase font-bold">
                        {session.track}
                      </span>
                      {session.speaker && (
                        <span className="font-sans text-xs font-bold text-on-surface font-label-mono">
                          | {session.speaker}
                        </span>
                      )}
                    </div>

                    <h4 className="font-sans font-extrabold text-sm sm:text-base text-on-surface transition-colors pr-8">
                      {session.title}
                    </h4>
                  </div>

                  {/* Actions (Star Bookmark Icon) */}
                  <div className="flex items-center self-center shrink-0">
                    <button
                      type="button"
                      onClick={(e) => toggleFavorite(session.id, e)}
                      className="p-1.5 hover:bg-white/5 transition-all text-on-surface-variant hover:text-primary outline-none"
                      title={isFav ? "My 플래너에서 지우기" : "My 플래너에 담기"}
                    >
                      <Star
                        className={`w-4 h-4 transition-transform duration-200 active:scale-125 ${
                          isFav ? 'fill-primary text-primary' : 'text-on-surface-variant/40 hover:text-primary'
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Expanded Session description */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-outline-variant/20 bg-surface-container-low px-4 sm:px-5 py-4 space-y-3 font-sans text-xs text-on-surface-variant"
                  >
                    <p className="leading-relaxed text-on-surface">
                      {session.description}
                    </p>

                    <div className="flex items-center gap-4 text-[10px] text-on-surface-variant/60 font-mono">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary/70" />
                        <span>데이 {selectedDay} 전체 세션</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary/70" />
                        <span>COEX Auditorium</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredSessions.length === 0 && (
          <div className="py-16 text-center border border-dashed border-outline-variant/30 text-on-surface-variant bg-surface-container-lowest">
            <Info className="w-8 h-8 mx-auto text-on-surface-variant/40 mb-3" />
            <p className="text-sm font-sans mb-1">인기 세션을 포함해 일치하는 세션 일정이 없습니다.</p>
            <p className="text-xs text-on-surface-variant/60">세션 필터를 초기화해 보세요.</p>
            <button
              onClick={() => {
                setSelectedTrack('ALL');
                setSessionSearch('');
              }}
              className="text-xs text-primary underline mt-2"
            >
              필터 전부 초기화
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
