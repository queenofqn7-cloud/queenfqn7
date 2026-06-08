import { useState } from 'react';
import { Speaker } from '../types';
import { SPEAKERS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, BookOpen, User, X } from 'lucide-react';

export default function Speakers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  const filteredSpeakers = SPEAKERS.filter((speaker) => {
    const term = searchTerm.toLowerCase();
    return (
      speaker.name.toLowerCase().includes(term) ||
      speaker.role.toLowerCase().includes(term) ||
      speaker.bio.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <div className="relative">
        <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant pointer-events-none">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="연사 이름 또는 세션 토픽 검색..."
          className="w-full bg-surface-container-lowest border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface p-3 pl-10 font-sans transition-all rounded-none outline-none text-sm placeholder:text-on-surface-variant/40"
        />
      </div>

      {/* Speakers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
        {filteredSpeakers.map((speaker, idx) => (
          <motion.div
            key={speaker.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            onClick={() => setSelectedSpeaker(speaker)}
            className="bg-surface-container border border-outline-variant/30 rounded-none overflow-hidden group cursor-pointer hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Image with grayscale hover zoom effect */}
              <div className="h-56 bg-surface-container-highest relative overflow-hidden">
                <img
                  alt={speaker.name}
                  src={speaker.imgUrl}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-in-out"
                />
                {/* Floating Role or Keynote tag */}
                {speaker.keynote && (
                  <div className="absolute top-3 left-3 bg-primary-container text-on-primary font-bold font-mono text-[9px] px-2 py-0.5 glow-primary uppercase">
                    KEYNOTE
                  </div>
                )}
              </div>

              {/* Speaker card body */}
              <div className="p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-sans font-extrabold text-xl text-on-surface group-hover:text-primary transition-colors">
                    {speaker.name}
                  </h4>
                </div>
                <p className="font-label-mono text-xs text-primary font-bold mt-1.5 uppercase tracking-wide">
                  {speaker.role}
                </p>
                <p className="font-sans text-xs text-on-surface-variant mt-3 leading-relaxed line-clamp-2">
                  {speaker.bio}
                </p>
              </div>
            </div>

            {/* Read bio action flag */}
            <div className="px-5 pb-4 pt-1 flex justify-end">
              <span className="font-label-mono text-[10px] text-primary/70 group-hover:text-primary group-hover:underline transition-all flex items-center gap-1">
                프로필 상세보기 &rarr;
              </span>
            </div>
          </motion.div>
        ))}

        {filteredSpeakers.length === 0 && (
          <div className="col-span-full py-16 text-center border border-dashed border-outline-variant/30 text-on-surface-variant bg-surface-container-lowest">
            <User className="w-8 h-8 mx-auto text-on-surface-variant/40 mb-3" />
            <p className="text-sm font-sans mb-1">일치하는 연사가 없습니다.</p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-primary underline"
            >
              필터 초기화
            </button>
          </div>
        )}
      </div>

      {/* Speaker detailed profile Overlay */}
      <AnimatePresence>
        {selectedSpeaker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop black overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpeaker(null)}
              className="absolute inset-0 bg-black/95 cursor-zoom-out"
            ></motion.div>

            {/* Card Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.35 }}
              className="relative bg-surface border border-outline-variant w-full max-w-lg overflow-hidden flex flex-col rounded-none z-10 glow-primary"
            >
              {/* Image banner */}
              <div className="h-64 sm:h-72 bg-surface-container-highest relative">
                <img
                  alt={selectedSpeaker.name}
                  src={selectedSpeaker.imgUrl}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Cancel button */}
                <button
                  type="button"
                  onClick={() => setSelectedSpeaker(null)}
                  className="absolute top-4 right-4 bg-surface-container-lowest border border-outline-variant/30 hover:border-primary text-on-surface hover:text-primary p-2 transition-all rounded-none"
                  aria-label="닫기"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Speaker Category */}
                <div className="absolute bottom-4 left-4 bg-primary text-on-primary font-bold font-mono text-[10px] px-3 py-1 uppercase">
                  PRESENTING SPEAKER
                </div>
              </div>

              {/* Profile Details */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-sans font-extrabold text-2xl text-on-surface">
                    {selectedSpeaker.name}
                  </h3>
                  <p className="font-label-mono text-sm text-primary font-bold mt-1 uppercase tracking-wide">
                    {selectedSpeaker.role}
                  </p>
                </div>

                <div className="border-t border-outline-variant/30 pt-4 space-y-3">
                  <div className="flex gap-2 text-on-surface-variant">
                    <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <p className="font-sans text-sm leading-relaxed text-on-surface">
                      {selectedSpeaker.bio}
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant/20 p-3.5 space-y-2 mt-2">
                  <div className="flex items-center gap-2 text-primary font-label-mono text-xs font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-primary-container" />
                    <span>대표 발표 분야</span>
                  </div>
                  <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                    본 연사는 Kinetic Pulse 2024의 신생 기술 패러다임 브레이크스루 세션에서 차세대 HCI 인터페이스, 고신뢰도 디자인 철학 및 인간 협력 알고리즘을 중심으로 주요 어젠다를 이끌어 갑니다.
                  </p>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => setSelectedSpeaker(null)}
                    className="px-6 py-2.5 bg-primary text-on-primary font-sans text-xs font-bold uppercase transition-all duration-150 active:scale-95 hover:bg-primary-container hover:text-on-primary-container"
                  >
                    확인
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
