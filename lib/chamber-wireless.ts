export const wirelessIds = {
  'Wi-Fi': ['wifi', 'kaknet', 'gate', 'nullLot', 'market', 'board', 'seer', 'dyadic'],
  Bluetooth: ['mokka', 'jbl', 'parker', 'ghost', 'counter', 'maria', 'sam']
} as const;
export type WirelessMode = keyof typeof wirelessIds;
export type WirelessId = typeof wirelessIds[WirelessMode][number];

// Names of occasional signals are original desk fiction, drawn from the Chamber places and people index.
export const stations: Record<WirelessId, { name: string; type: string; location: string }> = {
  wifi: { name: 'Gogo’s Guest', type: 'Guest network', location: 'Shop counter' },
  kaknet: { name: 'kakNET Studios', type: 'Studio network', location: 'Channel 666' },
  gate: { name: 'Melville Gate', type: 'Guest network', location: 'Gatehouse' },
  nullLot: { name: 'Null-Lot Relay', type: 'Research network', location: 'Knight’s district' },
  market: { name: 'Market of Whispers', type: 'Market hotspot', location: 'Trading floor' },
  board: { name: 'Festive Board Guest', type: 'Guest network', location: 'Dining room' },
  seer: { name: 'Seer College', type: 'Campus network', location: 'Reading room' },
  dyadic: { name: 'Dyadic Seat', type: 'Studio network', location: 'Knight & Ghost' },
  mokka: { name: 'Adriaan’s Opel Mokka', type: 'Car stereo', location: 'Opel Mokka' },
  jbl: { name: 'PJ’s JBL', type: 'Portable speaker', location: 'Gogo’s Grocer' },
  parker: { name: 'Parker’s earpiece', type: 'Headset', location: 'Gatehouse' },
  ghost: { name: 'Ghost’s MIDI keys', type: 'MIDI keyboard', location: 'Dyadic Seat' },
  counter: { name: 'Gogo’s scanner', type: 'Barcode reader', location: 'Shop counter' },
  maria: { name: 'Maria’s keyboard', type: 'Keyboard', location: 'HR office' },
  sam: { name: 'Sam’s radio', type: 'Radio receiver', location: 'Festive Board' }
};

export function scanStations(mode: WirelessMode): WirelessId[] {
  const ids = wirelessIds[mode];
  const base = mode === 'Wi-Fi' ? 3 : 2;
  const visible: WirelessId[] = ids.slice(0, base);
  const guests = ids.slice(base);
  if (Math.random() < .7) visible.push(guests[Math.floor(Math.random() * guests.length)]);
  return visible;
}
