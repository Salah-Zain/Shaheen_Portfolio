import Image from 'next/image';
import type { PhotoSlot, SceneKind } from '@/lib/content';

const scenes: Record<SceneKind, string> = {
  portrait: '<circle cx="200" cy="205" r="78" fill="#2b6b3e"/><path d="M70 520c0-95 58-160 130-160s130 65 130 160z" fill="#2b6b3e"/>',
  crowd: '<g fill="#2b6b3e"><circle cx="90" cy="300" r="34"/><circle cx="200" cy="280" r="40"/><circle cx="310" cy="300" r="34"/><path d="M30 520c0-70 26-150 60-150s60 80 60 150z"/><path d="M130 520c0-90 30-180 70-180s70 90 70 180z"/><path d="M250 520c0-70 26-150 60-150s60 80 60 150z"/></g>',
  radio: '<rect x="150" y="150" width="100" height="170" rx="50" fill="#2b6b3e"/><path d="M110 260a90 90 0 0 0 180 0" stroke="#2b6b3e" stroke-width="16" fill="none"/><rect x="190" y="350" width="20" height="70" fill="#2b6b3e"/>',
  photo: '<rect x="70" y="170" width="260" height="190" rx="18" fill="#2b6b3e"/><circle cx="160" cy="240" r="26" fill="#0A2214"/><path d="M90 340l80-70 60 50 40-30 50 50z" fill="#0A2214"/>',
  stage: '<rect x="60" y="330" width="280" height="22" rx="6" fill="#2b6b3e"/><circle cx="200" cy="200" r="44" fill="#2b6b3e"/><path d="M130 330c0-60 30-90 70-90s70 30 70 90z" fill="#2b6b3e"/><rect x="186" y="250" width="8" height="70" fill="#6EBA0F"/>',
};

function dots() {
  let s = '';
  for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) s += `<circle cx="${226 + i * 19}" cy="${40 + j * 19}" r="${(1.5 + i * 0.55).toFixed(2)}" fill="#6EBA0F" opacity="${(0.18 + i * 0.08).toFixed(2)}"/>`;
  return s;
}

/** Shows the real photo when `photo` is set, otherwise a branded demo placeholder. */
export default function Photo({ slot, priority = false, sizes = '(max-width: 900px) 80vw, 420px' }: { slot: PhotoSlot; priority?: boolean; sizes?: string }) {
  if (slot.photo) {
    return (
      <div className="ph">
        <Image src={slot.photo} alt={slot.label} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
      </div>
    );
  }
  const id = 'g' + slot.label.replace(/[^a-z0-9]/gi, '');
  const svg = `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Demo image: ${slot.label}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d5232"/><stop offset="1" stop-color="#0A2214"/></linearGradient></defs><rect width="400" height="500" fill="url(#${id})"/>${dots()}<circle cx="398" cy="97" r="7" fill="#9be03c"/>${scenes[slot.scene]}<text x="200" y="470" text-anchor="middle" fill="#FBFCF8" font-family="Poppins,sans-serif" font-size="20" font-weight="600">${slot.label}</text></svg>`;
  return (
    <div className="ph">
      <div className="ph-svg" dangerouslySetInnerHTML={{ __html: svg }} />
      <span className="tag">Demo image</span>
    </div>
  );
}
