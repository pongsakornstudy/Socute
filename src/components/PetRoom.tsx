import React, { useState } from 'react';
import {
  Camera,
  Check,
  Gamepad2,
  Pencil,
  Shirt,
  Sparkles,
  Utensils,
} from 'lucide-react';
import {
  AccessoryId,
  FurnitureId,
  PetAnimationState,
  PetSpecies,
} from '../types';
import { PetCharacter } from './PetCharacter';
import { PinkRibbonBow } from './KawaiiDecor';

interface PetRoomProps {
  petSpecies: PetSpecies;
  petName: string;
  onRenamePet: (name: string) => void;
  happiness: number;
  energy: number;
  petState: PetAnimationState;
  speechText: string;
  equippedAccessory: AccessoryId;
  ownedFurniture: FurnitureId[];
  totalFoodCount: number;
  flyingFoodEmoji: string | null;
  onPetClick: () => void;
  onOpenFeed: () => void;
  onPlayWithPet: () => void;
  onOpenDressUp: () => void;
  onOpenAIScan: () => void;
  onQuickEmotion: (emotion: PetAnimationState) => void;
}

export const PetRoom: React.FC<PetRoomProps> = ({
  petSpecies,
  petName,
  onRenamePet,
  happiness,
  energy,
  petState,
  speechText,
  equippedAccessory,
  ownedFurniture,
  totalFoodCount,
  flyingFoodEmoji,
  onPetClick,
  onOpenFeed,
  onPlayWithPet,
  onOpenDressUp,
  onOpenAIScan,
  onQuickEmotion,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(petName);
  const [floatingHearts, setFloatingHearts] = useState<
    { id: number; x: number; y: number; symbol: string }[]
  >([]);

  const handleRoomPetClick = () => {
    onPetClick();
    const symbols = ['♡', '✨', '💕', '🌸'];
    const burst = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: 34 + Math.random() * 32,
      y: 35 + Math.random() * 25,
      symbol: symbols[i % symbols.length],
    }));
    setFloatingHearts((prev) => [...prev.slice(-8), ...burst]);
    setTimeout(() => {
      setFloatingHearts((prev) =>
        prev.filter((h) => !burst.some((b) => b.id === h.id))
      );
    }, 1500);
  };

  const moodInfo =
    petState === 'eating'
      ? { emoji: '😋', label: 'กำลังกินอร่อย! ♡' }
      : petState === 'playing'
      ? { emoji: '😆', label: 'กำลังเล่นสนุก!' }
      : petState === 'sleepy'
      ? { emoji: '😴', label: 'ง่วงนอนแล้ว... Zzz' }
      : energy < 35
      ? { emoji: '🥺', label: 'หิวอาหารแล้ว!' }
      : happiness >= 75
      ? { emoji: '😊', label: 'มีความสุขมาก! ♡' }
      : { emoji: '🙂', label: 'อารมณ์ดี ~' };

  const saveRename = () => {
    const trimmed = nameInput.trim();
    if (trimmed) onRenamePet(trimmed);
    setEditingName(false);
  };

  return (
    <div className="relative rounded-[28px] border-2 border-[#F6C4D4] overflow-hidden shadow-[0_10px_28px_-8px_rgba(232,134,166,0.24)] bg-[#FFF0F5]">
      <div className="grid grid-cols-1 xl:grid-cols-12 min-h-[400px]">
        {/* Left/Main Illustrated Cozy Pink Room (inspired by Reference Image 1) */}
        <div className="xl:col-span-8 relative min-h-[360px] md:min-h-[410px] overflow-hidden flex flex-col justify-end">
          {/* Illustrated Pastel Pink Room Background SVG */}
          <svg
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <defs>
              <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE9F1" />
                <stop offset="100%" stopColor="#FFDCE8" />
              </linearGradient>
              <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F9DFD4" />
                <stop offset="100%" stopColor="#F3CEBF" />
              </linearGradient>
              <linearGradient id="sunBeam" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#FFFDF2" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Wall */}
            <rect width="640" height="295" fill="url(#wallGrad)" />
            {/* Subtle cute wall polka dots / hearts */}
            <g fill="#FFB8CF" opacity="0.22">
              <circle cx="45" cy="45" r="5" />
              <circle cx="380" cy="40" r="4" />
              <circle cx="560" cy="70" r="6" />
              <circle cx="490" cy="145" r="4" />
              <circle cx="600" cy="210" r="5" />
            </g>

            {/* Wooden pastel floor */}
            <rect y="295" width="640" height="125" fill="url(#floorGrad)" />
            <line x1="0" y1="295" x2="640" y2="295" stroke="#EBC0B1" strokeWidth="4" />
            <g stroke="#EBC2B4" strokeWidth="1.5" opacity="0.65">
              <line x1="0" y1="330" x2="640" y2="330" />
              <line x1="0" y1="368" x2="640" y2="368" />
              <line x1="0" y1="404" x2="640" y2="404" />
            </g>

            {/* Fairy Lights (if owned) */}
            {ownedFurniture.includes('fairy-lights') && (
              <g>
                <path
                  d="M 10 18 Q 160 58 320 22 Q 480 60 630 18"
                  fill="none"
                  stroke="#D998B0"
                  strokeWidth="2.5"
                />
                {[65, 145, 225, 315, 405, 495, 575].map((lx, i) => (
                  <g key={i}>
                    <circle
                      cx={lx}
                      cy={i % 2 === 0 ? 36 : 42}
                      r="11"
                      fill="#FFF1A8"
                      opacity="0.45"
                    />
                    <circle
                      cx={lx}
                      cy={i % 2 === 0 ? 36 : 42}
                      r="5"
                      fill="#FFE169"
                      stroke="#E5B13A"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}
              </g>
            )}

            {/* Cozy Window with Curtains */}
            <g transform="translate(55, 24)">
              {/* Sky outside */}
              <rect
                x="18"
                y="14"
                width="206"
                height="168"
                rx="10"
                fill="#FFEBF2"
                stroke="#DFB6A5"
                strokeWidth="6"
              />
              <rect x="22" y="18" width="198" height="90" fill="#FFF7FA" opacity="0.7" />
              {/* Window panes */}
              <line x1="121" y1="14" x2="121" y2="182" stroke="#DFB6A5" strokeWidth="6" />
              <line x1="18" y1="98" x2="224" y2="98" stroke="#DFB6A5" strokeWidth="6" />
              {/* Sunbeam */}
              <polygon points="24,182 222,182 320,340 80,340" fill="url(#sunBeam)" />
              {/* Window Sill */}
              <rect x="6" y="178" width="230" height="14" rx="6" fill="#F2CFC0" stroke="#D5A694" strokeWidth="2.5" />
              {/* Potted Plant on Sill */}
              <g transform="translate(46, 126)">
                <path d="M16,52 L11,26 L41,26 L36,52 Z" fill="#FFF8F5" stroke="#C99C8E" strokeWidth="2.5" />
                <ellipse cx="26" cy="20" rx="9" ry="13" fill="#9FD98E" stroke="#6E9E60" strokeWidth="2" />
                <ellipse cx="14" cy="22" rx="8" ry="11" transform="rotate(-28 14 22)" fill="#8AD078" stroke="#6E9E60" strokeWidth="2" />
                <ellipse cx="38" cy="22" rx="8" ry="11" transform="rotate(28 38 22)" fill="#8AD078" stroke="#6E9E60" strokeWidth="2" />
              </g>
              {/* Left & Right Pastel Curtains */}
              <path
                d="M 8 10 L 54 10 C 46 65, 36 105, 20 124 C 36 140, 44 172, 46 198 L 6 198 Z"
                fill="#FFD1E0"
                stroke="#E49CB4"
                strokeWidth="2.5"
              />
              <path
                d="M 234 10 L 188 10 C 196 65, 206 105, 222 124 C 206 140, 198 172, 196 198 L 236 198 Z"
                fill="#FFD1E0"
                stroke="#E49CB4"
                strokeWidth="2.5"
              />
              {/* Curtain tie bows */}
              <circle cx="24" cy="124" r="6" fill="#FF9CBC" stroke="#CE6B8D" strokeWidth="2" />
              <circle cx="218" cy="124" r="6" fill="#FF9CBC" stroke="#CE6B8D" strokeWidth="2" />
            </g>

            {/* Wall Shelf with Books & Cute Framed Bow Picture */}
            <g transform="translate(348, 36)">
              <rect x="0" y="64" width="160" height="11" rx="5" fill="#F0C7B5" stroke="#CE9B86" strokeWidth="2.5" />
              {/* Books */}
              <rect x="44" y="18" width="17" height="46" rx="3" fill="#FFD1DC" stroke="#CE8B9B" strokeWidth="2" />
              <rect x="63" y="12" width="16" height="52" rx="3" fill="#D4E8FF" stroke="#8FB2D9" strokeWidth="2" />
              <rect x="81" y="22" width="16" height="42" rx="3" fill="#FFF0B8" stroke="#D1B76B" strokeWidth="2" />
              <rect x="99" y="16" width="17" height="48" rx="3" fill="#E3D4FF" stroke="#A68FD1" strokeWidth="2" />
              {/* Small plant on shelf */}
              <path d="M12,64 L9,45 L33,45 L30,64 Z" fill="#F7C299" stroke="#C78E64" strokeWidth="2" />
              <circle cx="21" cy="37" r="10" fill="#9ED98C" stroke="#6E9E60" strokeWidth="2" />
              {/* Jar */}
              <rect x="124" y="34" width="24" height="30" rx="8" fill="#FFF6F9" stroke="#D7A1B3" strokeWidth="2" />
              <rect x="127" y="28" width="18" height="7" rx="3" fill="#FFA8C5" stroke="#CE6B8D" strokeWidth="1.8" />
            </g>

            {/* Framed Ribbon Picture on Wall */}
            <g transform="translate(534, 46)">
              <rect x="0" y="0" width="58" height="68" rx="8" fill="#FFFDFD" stroke="#E4B1C1" strokeWidth="4" />
              <path d="M 29 34 C 18 22, 10 29, 15 38 C 19 44, 25 40, 29 36 Z" fill="#FFB2CC" stroke="#D97497" strokeWidth="2" />
              <path d="M 29 34 C 40 22, 48 29, 43 38 C 39 44, 33 40, 29 36 Z" fill="#FFB2CC" stroke="#D97497" strokeWidth="2" />
              <circle cx="29" cy="35" r="4" fill="#FF8EB4" />
            </g>

            {/* Teddy Bear & Gingham Pillow on Left (if owned) */}
            {ownedFurniture.includes('teddy-bear') && (
              <g transform="translate(38, 224)">
                {/* Teddy */}
                <circle cx="38" cy="24" r="10" fill="#E5B994" stroke="#9A6D4E" strokeWidth="2.5" />
                <circle cx="72" cy="24" r="10" fill="#E5B994" stroke="#9A6D4E" strokeWidth="2.5" />
                <ellipse cx="55" cy="74" rx="28" ry="26" fill="#EBC29E" stroke="#9A6D4E" strokeWidth="2.5" />
                <circle cx="55" cy="40" r="23" fill="#EBC29E" stroke="#9A6D4E" strokeWidth="2.5" />
                <ellipse cx="55" cy="45" rx="10" ry="7.5" fill="#FFF2E4" />
                <circle cx="47" cy="37" r="2.5" fill="#5D3D46" />
                <circle cx="63" cy="37" r="2.5" fill="#5D3D46" />
                <ellipse cx="55" cy="43" rx="3.2" ry="2.2" fill="#7D523A" />
                {/* Teddy pink bow */}
                <path d="M 46 61 L 55 66 L 46 70 Z" fill="#FF9EBF" stroke="#CE6B8D" strokeWidth="1.8" />
                <path d="M 64 61 L 55 66 L 64 70 Z" fill="#FF9EBF" stroke="#CE6B8D" strokeWidth="1.8" />
                <circle cx="55" cy="66" r="3.5" fill="#FF80AB" />
                {/* Checkered Pink Cushion */}
                <rect x="-4" y="64" width="52" height="46" rx="14" fill="#FFD1E0" stroke="#D78FA7" strokeWidth="2.5" />
                <line x1="12" y1="64" x2="12" y2="110" stroke="#FFF" strokeWidth="4" opacity="0.55" />
                <line x1="30" y1="64" x2="30" y2="110" stroke="#FFF" strokeWidth="4" opacity="0.55" />
                <line x1="-4" y1="82" x2="48" y2="82" stroke="#FFF" strokeWidth="4" opacity="0.55" />
                <line x1="-4" y1="98" x2="48" y2="98" stroke="#FFF" strokeWidth="4" opacity="0.55" />
              </g>
            )}

            {/* Pastel Cat Condo (if bought in shop!) */}
            {ownedFurniture.includes('cat-condo') && (
              <g transform="translate(495, 165)">
                <rect x="26" y="75" width="16" height="82" fill="#E8C39E" stroke="#AD835E" strokeWidth="2.5" />
                <rect x="66" y="42" width="16" height="115" fill="#E8C39E" stroke="#AD835E" strokeWidth="2.5" />
                <rect x="6" y="148" width="96" height="14" rx="6" fill="#FFC5D8" stroke="#D5859F" strokeWidth="2.5" />
                <rect x="10" y="70" width="52" height="12" rx="6" fill="#FFD8E6" stroke="#D5859F" strokeWidth="2.5" />
                <rect x="44" y="34" width="60" height="13" rx="6" fill="#FFC5D8" stroke="#D5859F" strokeWidth="2.5" />
                {/* Hanging pom-pom */}
                <line x1="56" y1="47" x2="56" y2="66" stroke="#D5859F" strokeWidth="2" />
                <circle cx="56" cy="69" r="6" fill="#FF92B7" />
              </g>
            )}

            {/* Mini Sakura Bonsai (if bought in shop!) */}
            {ownedFurniture.includes('sakura-plant') && (
              <g transform="translate(268, 224)">
                <path d="M16,66 L10,42 L44,42 L38,66 Z" fill="#FFF4F7" stroke="#D58EA6" strokeWidth="2.5" />
                <path d="M27,42 C25,28 32,20 28,12" stroke="#8F5D47" strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cx="20" cy="18" r="13" fill="#FFB5CE" />
                <circle cx="35" cy="18" r="12" fill="#FF9EBF" />
                <circle cx="27" cy="9" r="12" fill="#FFD0E0" />
              </g>
            )}

            {/* Pink Paw Print Pet Bed (if owned) */}
            {ownedFurniture.includes('paw-bed') && (
              <g transform="translate(396, 266)">
                <ellipse cx="64" cy="46" rx="58" ry="26" fill="#FFB8D0" stroke="#D87D9C" strokeWidth="3" />
                <ellipse cx="64" cy="36" rx="44" ry="17" fill="#FFE6EF" stroke="#E5A2B9" strokeWidth="2" />
                {/* Paw print emblem on front of bed */}
                <ellipse cx="64" cy="62" rx="7" ry="5" fill="#DF7E9F" />
                <circle cx="55" cy="56" r="2.6" fill="#DF7E9F" />
                <circle cx="61" cy="53" r="2.6" fill="#DF7E9F" />
                <circle cx="67" cy="53" r="2.6" fill="#DF7E9F" />
                <circle cx="73" cy="56" r="2.6" fill="#DF7E9F" />
              </g>
            )}

            {/* Fluffy Pastel Pink Rug in Center */}
            <g transform="translate(115, 315)">
              <ellipse
                cx="165"
                cy="42"
                rx="156"
                ry="44"
                fill="#FFC6DA"
                stroke="#EAA0BA"
                strokeWidth="3"
                strokeDasharray="10 4"
              />
              <ellipse cx="165" cy="42" rx="136" ry="34" fill="#FFD9E7" opacity="0.7" />
            </g>
          </svg>

          {/* Speech Bubble (matching Reference Image 1!) */}
          <div className="relative z-10 flex justify-center md:justify-end md:pr-10 pt-5 px-4">
            <div className="relative bg-white/95 border-2 border-[#F4BDD0] rounded-2xl px-4 py-2.5 shadow-sm max-w-[260px]">
              <p className="text-xs md:text-sm font-semibold text-[#694350] leading-snug text-center">
                {speechText}
              </p>
              <div className="w-3.5 h-3.5 bg-white border-b-2 border-r-2 border-[#F4BDD0] rotate-45 absolute -bottom-2 left-1/2 -translate-x-1/2 md:left-10" />
            </div>
          </div>

          {/* Interactive Animated Pet Centerpiece */}
          <div className="relative z-10 flex-1 flex items-end justify-center pb-6 pt-2">
            {/* Floating Hearts on Click */}
            {floatingHearts.map((h) => (
              <span
                key={h.id}
                className="animate-float-up absolute text-2xl pointer-events-none select-none z-20"
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
              >
                {h.symbol}
              </span>
            ))}

            {/* Flying Food Animation */}
            {flyingFoodEmoji && (
              <div className="animate-bounce absolute top-6 right-[32%] z-30 text-4xl drop-shadow-md pointer-events-none">
                {flyingFoodEmoji}
              </div>
            )}

            <div className="relative group">
              <PetCharacter
                species={petSpecies.id}
                state={petState}
                accessory={equippedAccessory}
                size={235}
                onClick={handleRoomPetClick}
                className="transition-transform duration-200 group-hover:scale-105"
              />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold bg-white/90 text-[#CE638A] px-2.5 py-0.5 rounded-full border border-[#F5C0D2] shadow-sm pointer-events-none">
                คลิกลูบหัวน้องได้นะ! ♡
              </span>
            </div>
          </div>

          {/* Quick Animation Preview Pills (great for presenting animations!) */}
          <div className="relative z-10 px-3 pb-3 flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold text-[#9A6F7D] bg-white/80 px-2 py-1 rounded-full border border-[#F6CAD9]">
              ลองท่าทางน้อง:
            </span>
            <button
              type="button"
              onClick={() => onQuickEmotion('hungry')}
              className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/90 hover:bg-[#FFE4EE] text-[#7D4F5E] border border-[#F4C4D4] transition"
            >
              😮 อ้าปากหิว
            </button>
            <button
              type="button"
              onClick={() => onQuickEmotion('happy')}
              className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/90 hover:bg-[#FFE4EE] text-[#7D4F5E] border border-[#F4C4D4] transition"
            >
              ✨ กระโดดดีใจ
            </button>
            <button
              type="button"
              onClick={() => onQuickEmotion('sleepy')}
              className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/90 hover:bg-[#FFE4EE] text-[#7D4F5E] border border-[#F4C4D4] transition"
            >
              💤 งีบหลับ
            </button>
          </div>
        </div>

        {/* Right Floating Pet Stats & Action Card (exact aesthetic of Reference Image 1's Mochi card!) */}
        <div className="xl:col-span-4 bg-gradient-to-b from-[#FFFDFD] to-[#FFF4F8] border-t-2 xl:border-t-0 xl:border-l-2 border-[#F6C8D7] p-4 md:p-5 relative flex flex-col justify-between">
          <PinkRibbonBow className="w-11 h-8 absolute -top-3.5 right-4 pointer-events-none" />

          <div>
            {/* Pet Name + Editable */}
            <div className="flex items-center gap-2 pr-8">
              {editingName ? (
                <div className="flex items-center gap-1.5 flex-1">
                  <input
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && saveRename()}
                    className="w-full px-2.5 py-1 text-sm font-bold rounded-xl border-2 border-[#F29CB9] bg-white focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={saveRename}
                    className="p-1.5 rounded-full bg-[#FFE1EC] text-[#D85A88]"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-[#5D3D46] truncate">
                    {petName}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setNameInput(petName);
                      setEditingName(true);
                    }}
                    className="w-6 h-6 rounded-full bg-[#FFEAF1] flex items-center justify-center text-[#D86A92] hover:bg-[#FFD6E5] transition"
                    title="เปลี่ยนชื่อสัตว์เลี้ยง"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
            <p className="text-xs font-semibold text-[#A47987] mt-0.5">
              {petSpecies.thaiSpecies} • {petSpecies.voiceSound}
            </p>

            {/* Happiness Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1.5 text-[#6D4753]">
                  <span className="text-base">🩷</span> ความสุข (Happiness)
                </span>
                <span className="text-[#8E6271] font-display">
                  {Math.round(happiness)} / 100
                </span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-[#FFE9F1] border border-[#F7C6D7] overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF9EC0] to-[#F36E9E] transition-all duration-500"
                  style={{ width: `${Math.max(4, Math.min(100, happiness))}%` }}
                />
              </div>
            </div>

            {/* Energy / Fullness Bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="flex items-center gap-1.5 text-[#6D4753]">
                  <span className="text-base">⚡</span> พลังงาน / ความอิ่ม
                </span>
                <span className="text-[#8E6271] font-display">
                  {Math.round(energy)} / 100
                </span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-[#FFF4DC] border border-[#F5D693] overflow-hidden p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FFD66E] to-[#F7AD3B] transition-all duration-500"
                  style={{ width: `${Math.max(4, Math.min(100, energy))}%` }}
                />
              </div>
            </div>

            {/* Mood Box */}
            <div className="mt-3.5 rounded-2xl bg-[#FFF0F5] border border-[#F7C8D8] px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-xs font-bold text-[#9A6B7B] flex items-center gap-1">
                อารมณ์ <Sparkles className="w-3.5 h-3.5 text-[#F28BB0]" />
              </span>
              <span className="text-sm font-bold text-[#5D3D46] flex items-center gap-1.5">
                <span className="text-lg">{moodInfo.emoji}</span>
                {moodInfo.label}
              </span>
            </div>
          </div>

          {/* Action Buttons matching Image 1 */}
          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={onOpenFeed}
              className="soft-action-btn w-full py-2.5 px-3.5 rounded-full font-bold text-xs flex items-center justify-between gap-2"
            >
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Utensils className="w-4 h-4 text-[#DF6E95] shrink-0" />
                ให้อาหาร
              </span>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white text-[#D85A88] border border-[#F4C2D3] whitespace-nowrap shrink-0">
                🥣 {totalFoodCount} ชิ้น
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onPlayWithPet}
                className="soft-action-btn py-2.5 px-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Gamepad2 className="w-3.5 h-3.5 text-[#B678E0] shrink-0" />
                เล่นสนุก
              </button>
              <button
                type="button"
                onClick={onOpenDressUp}
                className="soft-action-btn py-2.5 px-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Shirt className="w-3.5 h-3.5 text-[#DF6E95] shrink-0" />
                แต่งตัว
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenAIScan}
              className="pink-btn w-full py-2.5 px-3 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <Camera className="w-4 h-4 shrink-0" />
              ถ่ายรูปความดีรับอาหาร ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
