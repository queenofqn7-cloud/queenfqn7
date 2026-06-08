import { Registration } from '../types';
import { motion } from 'motion/react';
import { Check, Calendar, MapPin, Armchair, Ticket, X } from 'lucide-react';

interface TicketPassProps {
  registration: Registration;
  onCancel: () => void;
}

export default function TicketPass({ registration, onCancel }: TicketPassProps) {
  // Generate pseudo barcode bars
  const barcodeBars = Array.from({ length: 48 }, (_, i) => {
    // Semi-random widths for procedural barcode styling
    const widths = ['w-[1px]', 'w-[2px]', 'w-[3px]', 'w-[1.5px]'];
    const gap = ['mr-[1px]', 'mr-[2px]', 'mr-[1.5px]'];
    const idxW = (i * 7 + 13) % widths.length;
    const idxG = (i * 3 + 29) % gap.length;
    return `${widths[idxW]} ${gap[idxG]} h-10 bg-on-surface`;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="relative max-w-md mx-auto"
    >
      {/* Decorative success banner */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 bg-primary-container text-on-primary font-bold text-xs uppercase px-4 py-1 flex items-center gap-1 glow-primary rounded-none">
        <Check className="w-3.5 h-3.5" />
        신청 완료 (REGISTERED)
      </div>

      {/* Main Ticket Box with custom perforated mask-ticket styling */}
      <div className="bg-surface-container border border-outline-variant/35 relative overflow-hidden mask-ticket mt-4">
        {/* Neon Orange Pulse indicator line at the top */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary-container via-primary to-primary-container"></div>

        <div className="p-6 pb-2">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="font-label-mono text-[10px] text-primary tracking-widest uppercase">OFFICIAL PASS</span>
              <h4 className="font-sans font-extrabold text-2xl tracking-tighter text-on-surface leading-none mt-1">
                KINETIC PULSE
              </h4>
              <p className="font-sans font-bold text-lg text-primary leading-none mt-0.5">2024</p>
            </div>
            
            <button
              onClick={onCancel}
              className="p-1 border border-outline-variant/30 hover:border-primary/50 text-on-surface-variant hover:text-primary transition-all duration-150 rounded-none bg-surface"
              title="등록 취소"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Details Section */}
          <div className="space-y-4 border-y border-outline-variant/20 py-4 my-4">
            {/* Attendee details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block font-label-mono text-[9px] text-on-surface-variant tracking-wider">ATTENDEE</span>
                <span className="font-sans font-bold text-on-surface text-base">{registration.name}</span>
              </div>
              <div>
                <span className="block font-label-mono text-[9px] text-on-surface-variant tracking-wider">TICKET ID</span>
                <span className="font-mono text-sm text-primary font-bold">{registration.id}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block font-label-mono text-[9px] text-on-surface-variant tracking-wider">CONTACT</span>
                <span className="font-mono text-xs text-on-surface text-ellipsis overflow-hidden block">
                  {registration.email}
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant block">
                  {registration.phone}
                </span>
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <span className="block font-label-mono text-[9px] text-on-surface-variant tracking-wider">SEAT ASSIGNMENT</span>
                  <div className="flex items-center gap-1.5 mt-0.5 text-primary text-sm font-bold font-mono">
                    <Armchair className="w-4 h-4 text-primary-container" />
                    <span>{registration.seat}</span>
                    <span className="text-[9px] font-sans px-1.5 py-0.2 bg-primary/20 text-primary border border-primary/20 uppercase">
                      {registration.ticketType}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Event Info */}
            <div className="space-y-2 pt-2 border-t border-outline-variant/10 text-xs text-on-surface-variant">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                <span className="font-mono">2024.11.15 FRI - 11.16 SAT</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary/70 shrink-0" />
                <span>서울 코엑스 오디토리움 (Coex Auditorium)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Perforated Divider Visualizer (CSS Mask provides the cutout on container sides, we draw the dashed line here) */}
        <div className="relative flex items-center justify-center my-1">
          {/* Inner dashed separator */}
          <div className="w-[88%] border-b border-dashed border-outline-variant/50"></div>
          {/* Decorative left/right ring holes */}
          <div className="absolute left-[-6px] w-3 h-3 rounded-full border border-outline-variant/30 bg-surface"></div>
          <div className="absolute right-[-6px] w-3 h-3 rounded-full border border-outline-variant/30 bg-surface"></div>
        </div>

        {/* Barcode Footer Block */}
        <div className="p-6 pt-2 flex flex-col items-center">
          <div className="h-10 flex items-end justify-center opacity-85 mb-2 overflow-hidden bg-white/5 p-1 px-4 border border-outline-variant/10 w-full">
            {barcodeBars.map((cls, idx) => (
              <div key={idx} className={cls}></div>
            ))}
          </div>
          <span className="font-mono text-[10px] text-on-surface-variant tracking-widest uppercase">
            * SECURITY GENUINE PASS COEX *
          </span>
        </div>
      </div>

      <p className="text-center font-label-mono text-[11px] text-on-surface-variant mt-4 leading-relaxed">
        위 모바일 패스를 소지하시고 이벤트 당일 리셉션에 제시해 주세요.<br/>
        <span className="text-primary-container">Coex 3F Welcome Booth에서 입장 팔찌 교환 가능.</span>
      </p>
    </motion.div>
  );
}
