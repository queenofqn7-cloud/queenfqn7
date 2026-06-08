import { useState } from 'react';
import { SeatStatus } from '../types';

interface SeatMapProps {
  selectedSeat: string;
  onSelectSeat: (seatId: string, seatType: 'STANDARD' | 'VIP') => void;
}

// Generate static list of seats with some pre-reserved ones
const ROWS = ['A', 'B', 'C', 'D', 'E'];
const COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8];
const PRE_RESERVED = ['A3', 'A4', 'B1', 'B8', 'C5', 'D2', 'E7'];

export default function SeatMap({ selectedSeat, onSelectSeat }: SeatMapProps) {
  return (
    <div className="bg-surface-container-low border border-outline-variant/30 p-4 rounded-none">
      <div className="text-center mb-6">
        {/* Stage visualizer */}
        <div className="w-full h-2 bg-gradient-to-r from-primary-container via-primary to-primary-container rounded-full glow-primary opacity-80 mb-2"></div>
        <span className="font-label-mono text-xs text-on-surface-variant tracking-widest uppercase">STAGE</span>
      </div>

      {/* Seat grid */}
      <div className="flex flex-col gap-3">
        {ROWS.map((row) => {
          const isVipRow = row === 'A' || row === 'B';
          return (
            <div key={row} className="flex items-center justify-between gap-1">
              {/* Row identifier */}
              <span className="font-label-mono text-xs text-primary font-bold w-4">{row}</span>

              {/* Seats in this row */}
              <div className="flex gap-2 justify-center flex-1">
                {COLUMNS.map((col) => {
                  const seatId = `${row}${col}`;
                  const isReserved = PRE_RESERVED.includes(seatId);
                  const isSelected = selectedSeat === seatId;

                  let seatBg = 'bg-surface border-outline-variant/35 text-on-surface-variant';
                  let hoverStyle = 'hover:border-primary hover:text-primary';

                  if (isReserved) {
                    seatBg = 'bg-surface-container-highest border-dashed border-outline-variant/20 text-on-surface-variant/30 cursor-not-allowed';
                    hoverStyle = '';
                  } else if (isSelected) {
                    seatBg = 'bg-primary-container border-primary text-on-primary font-bold glow-primary scale-105';
                  } else if (isVipRow) {
                    seatBg = 'bg-surface border-primary/40 text-primary-fixed';
                  }

                  return (
                    <button
                      key={seatId}
                      type="button"
                      disabled={isReserved}
                      onClick={() => onSelectSeat(seatId, isVipRow ? 'VIP' : 'STANDARD')}
                      className={`w-7 h-7 md:w-8 md:h-8 font-mono text-[10px] md:text-xs flex items-center justify-center border transition-all rounded-none duration-150 active:scale-95 ${seatBg} ${hoverStyle}`}
                      title={`${seatId} (${isVipRow ? 'VIP' : 'Standard'})${isReserved ? ' - Reserved' : ''}`}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>

              {/* Row identifier (right) */}
              <span className="font-label-mono text-xs text-primary font-bold w-4 text-right">{row}</span>
            </div>
          );
        })}
      </div>

      {/* Legends */}
      <div className="flex justify-center gap-6 mt-6 pt-4 border-t border-outline-variant/20 font-label-mono text-[10px] text-on-surface-variant">
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 border border-primary/40 bg-surface"></div>
          <span>VIP 석</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 border border-outline-variant/30 bg-surface"></div>
          <span>일반 석</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3.5 h-3.5 border border-primary bg-primary-container"></div>
          <span>선택됨</span>
        </div>
        <div className="flex items-center gap-1.5 text-on-surface-variant/40">
          <div className="w-3.5 h-3.5 border border-dashed border-outline-variant/20 bg-surface-container-highest"></div>
          <span>예약됨</span>
        </div>
      </div>
    </div>
  );
}
