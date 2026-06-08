export interface Session {
  id: string;
  time: string;
  title: string;
  speaker?: string;
  track: string;
  day: number;
  description: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  bio: string;
  imgUrl: string;
  keynote?: boolean;
}

export interface Registration {
  id: string;
  name: string;
  phone: string;
  email: string;
  ticketType: 'STANDARD' | 'VIP' | 'ALL-PASS';
  seat: string;
  registeredAt: string;
}

export interface SeatStatus {
  id: string; // e.g. "A1", "B4"
  row: string; // "A" - "E"
  number: number; // 1 - 8
  isReserved: boolean;
  type: 'STANDARD' | 'VIP';
}
