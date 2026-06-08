import { useState } from 'react';
import { Registration } from '../types';
import SeatMap from './SeatMap';
import { FormEvent } from 'react';
import { Info, User, Phone, Mail, ChevronRight, Ticket, Armchair } from 'lucide-react';

interface RegistrationFormProps {
  onRegisterSuccess: (registration: Registration) => void;
}

export default function RegistrationForm({ onRegisterSuccess }: RegistrationFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedSeat, setSelectedSeat] = useState('');
  const [ticketType, setTicketType] = useState<'STANDARD' | 'VIP'>('STANDARD');
  const [step, setStep] = useState<1 | 2>(1); // 1: Info, 2: Seat Selection

  const handlePhoneChange = (val: string) => {
    // Basic automatic phone hyphenation helper
    const cleaned = val.replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length > 3 && cleaned.length <= 7) {
      formatted = `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
    } else if (cleaned.length > 7) {
      formatted = `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7, 11)}`;
    }
    setPhone(formatted);
  };

  const nextStep = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert('모든 필수 인적 사항을 입력해 주셔야 다음 단계로 이동합니다.');
      return;
    }
    setStep(2);
  };

  const handleSelectSeat = (seatId: string, seatType: 'STANDARD' | 'VIP') => {
    setSelectedSeat(seatId);
    setTicketType(seatType);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSeat) {
      alert('입장권 교환 및 배치를 확인받기 위해 좌석을 먼저 선택해 주세요.');
      return;
    }

    const uniqueId = `KP-${Date.now().toString().slice(-4)}-${Math.floor(100+Math.random()*900)}`;

    const newReg: Registration = {
      id: uniqueId,
      name: name.trim(),
      phone: phone,
      email: email.trim(),
      ticketType: ticketType === 'VIP' ? 'VIP' : 'STANDARD',
      seat: selectedSeat,
      registeredAt: new Date().toISOString()
    };

    onRegisterSuccess(newReg);
  };

  return (
    <div className="bg-surface-container border border-outline-variant/30 p-5 md:p-6 rounded-none mask-ticket relative">
      {/* Visual background accents */}
      <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none border border-dashed border-outline-variant/10 m-2"></div>

      {/* Progress Indicators */}
      <div className="relative z-10 flex border-b border-outline-variant/15 pb-4 mb-5 items-center justify-between text-xs font-mono">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`flex items-center gap-1.5 pb-1 ${
            step === 1 ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant/50'
          }`}
        >
          <span>01. CUSTOMER INFO</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-on-surface-variant/30" />
        <button
          type="button"
          disabled={!name || !phone || !email}
          onClick={() => setStep(2)}
          className={`flex items-center gap-1.5 pb-1 ${
            step === 2 ? 'text-primary border-b-2 border-primary font-bold' : 'text-on-surface-variant/50'
          }`}
        >
          <span>02. SEAT SELECTION</span>
        </button>
      </div>

      <div className="relative z-10">
        {step === 1 ? (
          <form onSubmit={nextStep} className="space-y-4">
            {/* NAME FIELD */}
            <div className="space-y-1.5">
              <label className="block font-label-mono text-xs text-on-surface-variant" htmlFor="name">
                NAME <span className="text-primary-container">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant/40">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="w-full bg-surface border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface p-3 pl-10 font-sans transition-colors rounded-none outline-none"
                />
              </div>
            </div>

            {/* PHONE FIELD */}
            <div className="space-y-1.5">
              <label className="block font-label-mono text-xs text-on-surface-variant" htmlFor="phone">
                PHONE <span className="text-primary-container">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant/40">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full bg-surface border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface p-3 pl-10 font-sans transition-colors rounded-none outline-none"
                />
              </div>
            </div>

            {/* EMAIL FIELD */}
            <div className="space-y-1.5">
              <label className="block font-label-mono text-xs text-on-surface-variant" htmlFor="email">
                EMAIL <span className="text-primary-container">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-on-surface-variant/40">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full bg-surface border border-outline-variant/50 focus:border-primary focus:ring-1 focus:ring-primary text-on-surface p-3 pl-10 font-sans transition-colors rounded-none outline-none"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-primary text-on-primary font-sans font-extrabold text-sm text-center rounded-none hover:bg-primary-container hover:text-on-primary-container transition-all active:scale-95 glow-primary uppercase tracking-wider cursor-pointer"
              >
                좌석 선택하러 가기 &rarr;
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* SEAT MAP */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <label className="block font-label-mono text-xs text-on-surface-variant">
                  SELECT SECTOR &amp; SEAT
                </label>
                {selectedSeat && (
                  <span className="font-mono text-xs text-primary font-bold">
                    선택 좌석: {selectedSeat} ({ticketType === 'VIP' ? 'VIP석' : '일반석'})
                  </span>
                )}
              </div>
              
              <SeatMap selectedSeat={selectedSeat} onSelectSeat={handleSelectSeat} />
            </div>

            {/* Booking Pricing summary details */}
            <div className="bg-surface border border-outline-variant/15 p-3.5 space-y-2 text-xs">
              <div className="flex justify-between text-on-surface-variant font-sans">
                <span>신청 항목 / 등급:</span>
                <span className="font-bold text-on-surface font-mono">
                  {selectedSeat ? `${selectedSeat} [${ticketType === 'VIP' ? 'VIP PASS' : 'STANDARD PASS'}]` : '미선택'}
                </span>
              </div>
              <div className="flex justify-between text-on-surface-variant font-sans">
                <span>등록 예약자 본인:</span>
                <span className="font-bold text-on-surface">{name}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-dashed border-outline-variant/30 text-sm font-bold text-primary">
                <span>등록 금액 (PRICE):</span>
                <span>{selectedSeat ? (ticketType === 'VIP' ? '₩150,000 (무료 등록)' : '₩80,000 (무료 등록)') : '₩0'}</span>
              </div>
              <p className="text-[10px] text-on-surface-variant/50 leading-relaxed pt-1 flex items-center gap-1.5">
                <Info className="w-3 h-3 text-primary-container shrink-0" />
                <span>체크 완료 후, 상생 및 비저너리 콘퍼런스 참가비가 전액 특별 무료 지원됩니다.</span>
              </p>
            </div>

            {/* NAV COMPONENT */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-4 border border-outline-variant hover:border-primary text-on-surface font-sans text-xs text-center transition-colors rounded-none outline-none uppercase tracking-wide cursor-pointer"
              >
                이전 복귀
              </button>
              <button
                type="submit"
                disabled={!selectedSeat}
                className="flex-1 py-4 bg-primary text-on-primary font-sans font-extrabold text-xs text-center rounded-none hover:bg-primary-container hover:text-on-primary-container disabled:bg-surface-container-highest disabled:text-on-surface-variant/30 disabled:border-dashed disabled:cursor-not-allowed transition-all active:scale-95 glow-primary uppercase tracking-wider cursor-pointer"
              >
                신청 완료하기
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
