import React, { useEffect, useState } from 'react';
import { AccessoryId, PetAnimationState, PetSpeciesId } from '../types';

interface PetCharacterProps {
  species: PetSpeciesId;
  state?: PetAnimationState;
  accessory?: AccessoryId;
  size?: number;
  forceOpenMouth?: boolean;
  showAuraLines?: boolean;
  className?: string;
  onClick?: () => void;
}

const OUTLINE = '#453237';

export const PetCharacter: React.FC<PetCharacterProps> = ({
  species,
  state = 'idle',
  accessory = 'none',
  size = 220,
  forceOpenMouth = false,
  showAuraLines = true,
  className = '',
  onClick,
}) => {
  // For eating state, toggle between open mouth and chewing mouth
  const [chewOpen, setChewOpen] = useState(true);

  useEffect(() => {
    if (state !== 'eating') return;
    const interval = setInterval(() => {
      setChewOpen((prev) => !prev);
    }, 240);
    return () => clearInterval(interval);
  }, [state]);

  const isWideOpen =
    forceOpenMouth ||
    state === 'hungry' ||
    (state === 'eating' && chewOpen);

  const isChewing = state === 'eating' && !chewOpen;
  const isHappy = state === 'happy' || state === 'playing';
  const isSleepy = state === 'sleepy';

  const bodyAnimClass =
    state === 'happy' || state === 'playing'
      ? 'animate-pet-happy'
      : state === 'hungry'
      ? 'animate-pet-hungry'
      : state === 'eating'
      ? 'animate-pet-eating'
      : state === 'sleepy'
      ? 'animate-pet-sleepy'
      : 'animate-pet-idle';

  const filterId = `crayon-${species}`;

  // Reusable eyes helper
  const renderEyes = (
    lx: number,
    rx: number,
    y: number,
    r = 4.3,
    extraGlasses = false
  ) => (
    <g>
      {extraGlasses && (
        <g>
          <circle
            cx={lx}
            cy={y}
            r="14.5"
            fill="#FFFFFF"
            fillOpacity="0.45"
            stroke="#EA6E99"
            strokeWidth="3.5"
          />
          <circle
            cx={rx}
            cy={y}
            r="14.5"
            fill="#FFFFFF"
            fillOpacity="0.45"
            stroke="#EA6E99"
            strokeWidth="3.5"
          />
          <path
            d={`M ${lx + 14.5} ${y} Q ${(lx + rx) / 2} ${y - 3} ${rx - 14.5} ${y}`}
            stroke="#EA6E99"
            strokeWidth="3.2"
            fill="none"
          />
        </g>
      )}
      {isSleepy ? (
        <g stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d={`M ${lx - 6} ${y} Q ${lx} ${y + 5} ${lx + 6} ${y}`} />
          <path d={`M ${rx - 6} ${y} Q ${rx} ${y + 5} ${rx + 6} ${y}`} />
        </g>
      ) : isHappy ? (
        <g stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d={`M ${lx - 7} ${y + 2} Q ${lx} ${y - 7} ${lx + 7} ${y + 2}`} />
          <path d={`M ${rx - 7} ${y + 2} Q ${rx} ${y - 7} ${rx + 7} ${y + 2}`} />
        </g>
      ) : (
        <g className="animate-eye-blink">
          <circle cx={lx} cy={y} r={r} fill={OUTLINE} />
          <circle cx={lx - 1.3} cy={y - 1.4} r={r * 0.32} fill="#FFFFFF" />
          <circle cx={rx} cy={y} r={r} fill={OUTLINE} />
          <circle cx={rx - 1.3} cy={y - 1.4} r={r * 0.32} fill="#FFFFFF" />
        </g>
      )}
    </g>
  );

  // Reusable expressive wide-open / smile / chewing mouth (non-beak animals)
  const renderMammalMouth = (
    cx: number,
    cy: number,
    scale = 1,
    hasBuckTeeth = false
  ) => {
    if (isWideOpen) {
      return (
        <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
          {/* Iconic wide-open mouth from reference image 2! */}
          <path
            d="M -23 -8 C -23 -20, 23 -20, 23 -8 C 26 14, 15 24, 0 24 C -15 24, -26 14, -23 -8 Z"
            fill="#8E2E2B"
            stroke={OUTLINE}
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Tongue */}
          <path
            d="M -16 12 C -10 2, 10 2, 16 12 C 11 21, -11 21, -16 12 Z"
            fill="#F2888A"
            stroke="#B44D4F"
            strokeWidth="1.5"
          />
          {/* Cute little buck teeth for hamster & glasses cat */}
          {hasBuckTeeth && (
            <g>
              <rect
                x="-6"
                y="-15"
                width="6"
                height="7.5"
                rx="2"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="1.8"
              />
              <rect
                x="0"
                y="-15"
                width="6"
                height="7.5"
                rx="2"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="1.8"
              />
            </g>
          )}
        </g>
      );
    }

    if (isChewing) {
      return (
        <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
          <path
            d="M -12 0 Q -6 7 0 1 Q 6 7 12 0"
            fill="none"
            stroke={OUTLINE}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="-15" cy="2" r="4" fill="#FFB3C9" opacity="0.65" />
          <circle cx="15" cy="2" r="4" fill="#FFB3C9" opacity="0.65" />
        </g>
      );
    }

    if (isHappy) {
      return (
        <g transform={`translate(${cx}, ${cy - 2}) scale(${scale})`}>
          <path
            d="M -11 -2 Q 0 14 11 -2 Z"
            fill="#F48A95"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </g>
      );
    }

    // Idle cute cat/animal smile
    return (
      <g transform={`translate(${cx}, ${cy - 4}) scale(${scale})`}>
        <path
          d="M -10 0 Q -5 7 0 1 Q 5 7 10 0"
          fill="none"
          stroke={OUTLINE}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  };

  // Overlay wearable accessories on top of any pet!
  const renderAccessory = () => {
    if (accessory === 'none') return null;

    if (accessory === 'pink-bow') {
      return (
        <g transform="translate(122, 42) rotate(14)">
          <path
            d="M 0 8 C -15 -7, -28 2, -22 14 C -17 22, -6 17, 0 11 Z"
            fill="#FFA6C4"
            stroke={OUTLINE}
            strokeWidth="2.6"
          />
          <path
            d="M 4 8 C 19 -7, 32 2, 26 14 C 21 22, 10 17, 4 11 Z"
            fill="#FFA6C4"
            stroke={OUTLINE}
            strokeWidth="2.6"
          />
          <circle cx="2" cy="9" r="6" fill="#FF89B0" stroke={OUTLINE} strokeWidth="2.4" />
          <circle cx="0" cy="7" r="1.8" fill="#FFE8F0" />
        </g>
      );
    }

    if (accessory === 'round-glasses' && species !== 'glassesCat') {
      const gy = species === 'budgie' || species === 'duck' || species === 'chicken' ? 88 : 80;
      return (
        <g>
          <circle cx="80" cy={gy} r="14" fill="#FFFFFF" fillOpacity="0.35" stroke="#EC6E9B" strokeWidth="3.4" />
          <circle cx="120" cy={gy} r="14" fill="#FFFFFF" fillOpacity="0.35" stroke="#EC6E9B" strokeWidth="3.4" />
          <line x1="94" y1={gy} x2="106" y2={gy} stroke="#EC6E9B" strokeWidth="3.4" />
        </g>
      );
    }

    if (accessory === 'blue-scarf' && species !== 'glassesCat') {
      return (
        <g transform="translate(0, 6)">
          <path
            d="M 60 132 Q 100 146 140 132 L 136 148 Q 100 160 64 148 Z"
            fill="#B5D8FA"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M 114 140 L 128 168 L 112 166 L 104 144 Z"
            fill="#9CC9F7"
            stroke={OUTLINE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </g>
      );
    }

    if (accessory === 'flower-crown') {
      return (
        <g transform="translate(100, 44)">
          <path d="M -36 4 Q 0 -10 36 4" stroke="#74B974" strokeWidth="5" fill="none" strokeLinecap="round" />
          {[-28, -10, 10, 28].map((fx, i) => (
            <g key={i} transform={`translate(${fx}, ${i === 1 || i === 2 ? -5 : 1})`}>
              <circle cx="0" cy="-5" r="5" fill="#FFB3CE" />
              <circle cx="5" cy="0" r="5" fill="#FFB3CE" />
              <circle cx="0" cy="5" r="5" fill="#FFB3CE" />
              <circle cx="-5" cy="0" r="5" fill="#FFB3CE" />
              <circle cx="0" cy="0" r="4" fill="#FFE066" stroke={OUTLINE} strokeWidth="1.2" />
            </g>
          ))}
        </g>
      );
    }

    if (accessory === 'princess-crown') {
      return (
        <g transform="translate(100, 32)">
          <path
            d="M -22 14 L -26 -8 L -10 4 L 0 -14 L 10 4 L 26 -8 L 22 14 Z"
            fill="#FFE066"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="4" r="3.5" fill="#FF7CA8" />
          <circle cx="-14" cy="7" r="2.5" fill="#8ED6FF" />
          <circle cx="14" cy="7" r="2.5" fill="#8ED6FF" />
        </g>
      );
    }

    if (accessory === 'student-cap') {
      return (
        <g transform="translate(100, 34)">
          <rect x="-20" y="2" width="40" height="14" rx="4" fill="#5D4B6E" stroke={OUTLINE} strokeWidth="2.5" />
          <polygon
            points="0,-14 36,0 0,12 -36,0"
            fill="#6E5A82"
            stroke={OUTLINE}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M 32 1 L 34 22" stroke="#FFD24C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="23" r="4" fill="#FFD24C" stroke={OUTLINE} strokeWidth="1.6" />
        </g>
      );
    }

    return null;
  };

  // Render the specific species from reference Image 2
  const renderPetBody = () => {
    switch (species) {
      case 'puppy':
        return (
          <g>
            {/* Wagging tail */}
            <path
              className="animate-tail"
              d="M 145 152 Q 172 136 164 118"
              fill="none"
              stroke="#E6B27E"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              className="animate-tail"
              d="M 145 152 Q 172 136 164 118"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray="1 0"
              opacity="0.35"
            />
            {/* Body */}
            <path
              d="M 62 128 C 54 156, 58 184, 72 186 L 128 186 C 142 184, 146 156, 138 128 Z"
              fill="#F3CA9E"
              stroke={OUTLINE}
              strokeWidth="3.8"
              strokeLinejoin="round"
            />
            {/* Cream tummy */}
            <ellipse cx="100" cy="162" rx="22" ry="20" fill="#FFF2E2" />
            {/* Cute front paws */}
            <ellipse cx="76" cy="178" rx="11" ry="8" fill="#F3CA9E" stroke={OUTLINE} strokeWidth="3.2" />
            <ellipse cx="124" cy="178" rx="11" ry="8" fill="#F3CA9E" stroke={OUTLINE} strokeWidth="3.2" />
            {/* Floppy Ears */}
            <g className="animate-ear-left">
              <path
                d="M 60 64 C 34 52, 24 84, 34 98 C 44 108, 60 98, 62 84 Z"
                fill="#D99B63"
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
            </g>
            <g className="animate-ear-right">
              <path
                d="M 140 64 C 166 52, 176 84, 166 98 C 156 108, 140 98, 138 84 Z"
                fill="#D99B63"
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
            </g>
            {/* Fluffy Puppy Head */}
            <path
              d="M 54 96 C 48 64, 72 48, 100 48 C 128 48, 152 64, 146 96 C 152 114, 142 134, 100 134 C 58 134, 48 114, 54 96 Z"
              fill="#F5CEA6"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Lighter snout & forehead patch */}
            <ellipse cx="100" cy="108" rx="34" ry="22" fill="#FFF6EC" opacity="0.88" />
            {/* Rosy cheeks */}
            <ellipse cx="64" cy="100" rx="8" ry="5" fill="#FF9EBA" opacity="0.55" />
            <ellipse cx="136" cy="100" rx="8" ry="5" fill="#FF9EBA" opacity="0.55" />
            {/* Eyes */}
            {renderEyes(82, 118, 82, 4.3)}
            {/* Big Cute Brown Nose */}
            <ellipse cx="100" cy="86" rx="9" ry="6.2" fill="#6E4736" stroke={OUTLINE} strokeWidth="2.4" />
            <ellipse cx="97.5" cy="84.2" rx="2.5" ry="1.4" fill="#B2846E" />
            {/* Mouth */}
            {renderMammalMouth(100, 108, 0.95, false)}
          </g>
        );

      case 'hamster':
        return (
          <g>
            {/* Chubby Hamster Body */}
            <path
              d="M 55 126 C 42 146, 46 184, 72 186 L 128 186 C 154 184, 158 146, 145 126 Z"
              fill="#FFFDFB"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Caramel side patches */}
            <path d="M 53 142 Q 66 155 58 176" stroke="#F4BA79" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.7" />
            <path d="M 147 142 Q 134 155 142 176" stroke="#F4BA79" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.7" />
            {/* Round Hamster Ears */}
            <g className="animate-ear-left">
              <circle cx="64" cy="58" r="14" fill="#F2B472" stroke={OUTLINE} strokeWidth="3.6" />
              <circle cx="64" cy="59" r="7" fill="#FFBFD0" />
            </g>
            <g className="animate-ear-right">
              <circle cx="136" cy="58" r="14" fill="#F2B472" stroke={OUTLINE} strokeWidth="3.6" />
              <circle cx="136" cy="59" r="7" fill="#FFBFD0" />
            </g>
            {/* Chubby Cheeks Head */}
            <path
              d="M 54 90 C 52 60, 74 50, 100 50 C 126 50, 148 60, 146 90 C 158 106, 148 134, 100 134 C 52 134, 42 106, 54 90 Z"
              fill="#FFFDFB"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Golden caramel cap on forehead */}
            <path
              d="M 56 85 C 58 58, 78 51, 100 51 C 122 51, 142 58, 144 85 C 132 76, 118 72, 100 78 C 82 72, 68 76, 56 85 Z"
              fill="#F3B778"
            />
            {/* Cute whiskers */}
            <g stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round">
              <line x1="42" y1="94" x2="54" y2="96" />
              <line x1="40" y1="104" x2="53" y2="103" />
              <line x1="158" y1="94" x2="146" y2="96" />
              <line x1="160" y1="104" x2="147" y2="103" />
            </g>
            {/* Rosy chubby cheeks */}
            <ellipse cx="64" cy="100" rx="10" ry="6.5" fill="#FFA6C1" opacity="0.65" />
            <ellipse cx="136" cy="100" rx="10" ry="6.5" fill="#FFA6C1" opacity="0.65" />
            {/* Eyes */}
            {renderEyes(78, 122, 82, 4.3)}
            {/* Tiny nose */}
            <ellipse cx="100" cy="86" rx="4.2" ry="3" fill="#5D3B3E" />
            {/* Mouth with tiny buck teeth! */}
            {renderMammalMouth(100, 108, 0.92, true)}
            {/* Cute little front paws clasped together */}
            <path
              d="M 80 144 C 86 136, 94 140, 92 152 C 88 156, 78 152, 80 144 Z"
              fill="#FFE4D6"
              stroke={OUTLINE}
              strokeWidth="2.8"
            />
            <path
              d="M 120 144 C 114 136, 106 140, 108 152 C 112 156, 122 152, 120 144 Z"
              fill="#FFE4D6"
              stroke={OUTLINE}
              strokeWidth="2.8"
            />
          </g>
        );

      case 'glassesCat':
        return (
          <g>
            {/* Cute cat tail */}
            <path
              className="animate-tail"
              d="M 140 164 C 166 164, 174 136, 160 124"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              className="animate-tail"
              d="M 140 164 C 166 164, 174 136, 160 124"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            {/* Body with Pink-White Striped Sweater (exact match to Image 2!) */}
            <path
              d="M 62 134 C 55 158, 56 184, 68 186 L 132 186 C 144 184, 145 158, 138 134 Z"
              fill="#FFF9FB"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Sweater pink stripes */}
            <path d="M 61 152 L 139 152" stroke="#FFC4D8" strokeWidth="9" />
            <path d="M 60 172 L 140 172" stroke="#FFC4D8" strokeWidth="9" />
            <path
              d="M 62 134 C 55 158, 56 184, 68 186 L 132 186 C 144 184, 145 158, 138 134 Z"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Cat Ears */}
            <g className="animate-ear-left">
              <path
                d="M 58 76 L 52 40 L 82 56 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path d="M 61 70 L 58 49 L 75 59 Z" fill="#FFB9CD" />
            </g>
            <g className="animate-ear-right">
              <path
                d="M 142 76 L 148 40 L 118 56 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path d="M 139 70 L 142 49 L 125 59 Z" fill="#FFB9CD" />
            </g>
            {/* Head */}
            <ellipse
              cx="100"
              cy="94"
              rx="48"
              ry="42"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Wavy whiskers */}
            <g stroke={OUTLINE} strokeWidth="2.5" fill="none" strokeLinecap="round">
              <path d="M 38 88 Q 45 84 52 90" />
              <path d="M 36 100 Q 44 96 52 100" />
              <path d="M 162 88 Q 155 84 148 90" />
              <path d="M 164 100 Q 156 96 148 100" />
            </g>
            {/* Rosy blush */}
            <ellipse cx="64" cy="94" rx="7" ry="4" fill="#FFA4C0" opacity="0.65" />
            <ellipse cx="136" cy="94" rx="7" ry="4" fill="#FFA4C0" opacity="0.65" />
            {/* Signature Pink Round Glasses + Eyes */}
            {renderEyes(83, 117, 78, 4, true)}
            {/* Mouth */}
            {renderMammalMouth(100, 110, 0.94, true)}
            {/* Signature Pastel Blue Scarf */}
            <path
              d="M 63 130 Q 100 144 137 130 L 135 144 Q 100 156 65 144 Z"
              fill="#B8DCFA"
              stroke={OUTLINE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M 108 139 L 120 165 L 106 164 L 98 143 Z"
              fill="#9CC9F5"
              stroke={OUTLINE}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
          </g>
        );

      case 'whiteCat':
        return (
          <g>
            {/* Swishing White Tail */}
            <path
              className="animate-tail"
              d="M 138 164 C 168 164, 178 132, 162 118 C 154 112, 146 120, 152 128"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              className="animate-tail"
              d="M 138 164 C 168 164, 178 132, 162 118"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Fluffy Body */}
            <path
              d="M 66 130 C 58 152, 60 184, 74 186 L 126 186 C 140 184, 142 152, 134 130 Z"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Cute paws */}
            <ellipse cx="77" cy="179" rx="10" ry="7" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.2" />
            <ellipse cx="123" cy="179" rx="10" ry="7" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.2" />
            {/* Pointy Cat Ears */}
            <g className="animate-ear-left">
              <path
                d="M 56 78 L 54 44 L 82 58 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path d="M 60 72 L 59 53 L 75 61 Z" fill="#FFBCD1" />
            </g>
            <g className="animate-ear-right">
              <path
                d="M 144 78 L 146 44 L 118 58 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              <path d="M 140 72 L 141 53 L 125 61 Z" fill="#FFBCD1" />
            </g>
            {/* Round Fluffy White Head */}
            <path
              d="M 52 94 C 52 60, 74 52, 100 52 C 126 52, 148 60, 148 94 C 148 122, 128 136, 100 136 C 72 136, 52 122, 52 94 Z"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Signature Squiggly Whiskers from Image 2! */}
            <g stroke={OUTLINE} strokeWidth="2.6" fill="none" strokeLinecap="round">
              <path d="M 30 88 Q 37 80 43 88 T 54 88" />
              <path d="M 32 104 Q 39 97 45 104 T 54 103" />
              <path d="M 170 88 Q 163 80 157 88 T 146 88" />
              <path d="M 168 104 Q 161 97 155 104 T 146 103" />
            </g>
            {/* Rosy Cheeks */}
            <ellipse cx="66" cy="98" rx="8" ry="5" fill="#FFA8C3" opacity="0.65" />
            <ellipse cx="134" cy="98" rx="8" ry="5" fill="#FFA8C3" opacity="0.65" />
            {/* Eyes */}
            {renderEyes(81, 119, 82, 4.3)}
            {/* Cute pink button nose */}
            <ellipse cx="100" cy="87" rx="3.8" ry="2.6" fill="#FF92B3" />
            {/* Expressive Mouth */}
            {renderMammalMouth(100, 109, 0.96, false)}
          </g>
        );

      case 'budgie':
        return (
          <g>
            {/* Little Feet */}
            <g stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round">
              <line x1="84" y1="176" x2="80" y2="188" />
              <line x1="84" y1="176" x2="88" y2="188" />
              <line x1="116" y1="176" x2="112" y2="188" />
              <line x1="116" y1="176" x2="120" y2="188" />
            </g>
            {/* Flapping Wings */}
            <g className="animate-wing-left">
              <path
                d="M 58 124 C 34 134, 34 166, 54 168 C 64 168, 68 150, 66 132 Z"
                fill="#FBF28C"
                stroke={OUTLINE}
                strokeWidth="3.6"
              />
            </g>
            <g className="animate-wing-right">
              <path
                d="M 142 124 C 166 134, 166 166, 146 168 C 136 168, 132 150, 134 132 Z"
                fill="#FBF28C"
                stroke={OUTLINE}
                strokeWidth="3.6"
              />
            </g>
            {/* Plump Pear-Shaped Budgie Body (Yellow Top, Pastel Green Belly!) */}
            <path
              d="M 54 134 C 52 84, 68 50, 100 50 C 132 50, 148 84, 146 134 C 145 166, 128 180, 100 180 C 72 180, 55 166, 54 134 Z"
              fill="#FDF085"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Soft Green Belly Feather Patch */}
            <path
              d="M 56 132 C 74 120, 126 120, 144 132 C 143 164, 126 178, 100 178 C 74 178, 57 164, 56 132 Z"
              fill="#B9EA8C"
            />
            {/* Re-stroke body outline cleanly */}
            <path
              d="M 54 134 C 52 84, 68 50, 100 50 C 132 50, 148 84, 146 134 C 145 166, 128 180, 100 180 C 72 180, 55 166, 54 134 Z"
              fill="none"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Rosy Cheeks */}
            <ellipse cx="69" cy="103" rx="8" ry="5.5" fill="#FF9EB9" opacity="0.72" />
            <ellipse cx="131" cy="103" rx="8" ry="5.5" fill="#FF9EB9" opacity="0.72" />
            {/* Eyes */}
            {renderEyes(78, 122, 88, 4.3)}
            {/* Budgie Beak / Wide Open Chirping Mouth! */}
            <ellipse cx="100" cy="91" rx="6" ry="4" fill="#B9D7F5" stroke={OUTLINE} strokeWidth="2.2" />
            {isWideOpen ? (
              <g>
                <path
                  d="M 85 104 C 85 93, 115 93, 115 104 C 117 122, 109 130, 100 130 C 91 130, 83 122, 85 104 Z"
                  fill="#8E2E2B"
                  stroke={OUTLINE}
                  strokeWidth="3.2"
                />
                <ellipse cx="100" cy="121" rx="9" ry="5" fill="#F2888A" />
                {/* Upper tiny beak tip */}
                <path d="M 94 93 Q 100 101 106 93 Z" fill="#C7C2C6" stroke={OUTLINE} strokeWidth="2.2" />
              </g>
            ) : (
              <path
                d="M 93 95 Q 100 109 107 95 Z"
                fill="#F7C259"
                stroke={OUTLINE}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
            )}
          </g>
        );

      case 'turtle':
        return (
          <g>
            {/* Dark green outer shell rim behind body */}
            <ellipse
              cx="100"
              cy="152"
              rx="48"
              ry="34"
              fill="#4D9E63"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Stubby green arms */}
            <ellipse cx="52" cy="148" rx="13" ry="9" transform="rotate(-24 52 148)" fill="#8AD27F" stroke={OUTLINE} strokeWidth="3.4" />
            <ellipse cx="148" cy="148" rx="13" ry="9" transform="rotate(24 148 148)" fill="#8AD27F" stroke={OUTLINE} strokeWidth="3.4" />
            {/* Stubby green feet */}
            <ellipse cx="64" cy="178" rx="12" ry="9" fill="#8AD27F" stroke={OUTLINE} strokeWidth="3.4" />
            <ellipse cx="136" cy="178" rx="12" ry="9" fill="#8AD27F" stroke={OUTLINE} strokeWidth="3.4" />
            {/* Cream/Yellow Belly Shell (Plastron) with grid lines like Image 2! */}
            <ellipse
              cx="100"
              cy="156"
              rx="35"
              ry="28"
              fill="#FFF4CE"
              stroke={OUTLINE}
              strokeWidth="3.4"
            />
            <line x1="100" y1="129" x2="100" y2="183" stroke="#C5A96C" strokeWidth="2.5" />
            <path d="M 68 149 Q 100 155 132 149" stroke="#C5A96C" strokeWidth="2.5" fill="none" />
            <path d="M 71 167 Q 100 172 129 167" stroke="#C5A96C" strokeWidth="2.5" fill="none" />
            {/* Cute Round Green Turtle Head */}
            <ellipse
              cx="100"
              cy="92"
              rx="42"
              ry="39"
              fill="#8FD583"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Rosy cheeks */}
            <ellipse cx="68" cy="96" rx="7.5" ry="4.8" fill="#FFA6BE" opacity="0.65" />
            <ellipse cx="132" cy="96" rx="7.5" ry="4.8" fill="#FFA6BE" opacity="0.65" />
            {/* Eyes */}
            {renderEyes(78, 122, 82, 4.3)}
            {/* Cute little nostrils */}
            <circle cx="96" cy="84" r="1.6" fill={OUTLINE} />
            <circle cx="104" cy="84" r="1.6" fill={OUTLINE} />
            {/* Expressive Mouth */}
            {renderMammalMouth(100, 108, 0.9, false)}
          </g>
        );

      case 'duck':
        return (
          <g>
            {/* Orange Webbed Feet */}
            <path
              d="M 68 176 L 58 188 L 72 186 L 80 189 L 84 176 Z"
              fill="#FFA73B"
              stroke={OUTLINE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M 132 176 L 142 188 L 128 186 L 120 189 L 116 176 Z"
              fill="#FFA73B"
              stroke={OUTLINE}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Flapping Cute Duck Wings */}
            <g className="animate-wing-left">
              <path
                d="M 56 122 C 30 116, 26 144, 48 150 C 56 152, 62 142, 62 132 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="3.6"
              />
            </g>
            <g className="animate-wing-right">
              <path
                d="M 144 122 C 170 116, 174 144, 152 150 C 144 152, 138 142, 138 132 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="3.6"
              />
            </g>
            {/* Plump Snow-White Duck Body & Head */}
            <path
              d="M 58 100 C 58 64, 76 52, 100 52 C 124 52, 142 64, 142 100 C 154 124, 150 176, 100 178 C 50 176, 46 124, 58 100 Z"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Rosy Cheeks */}
            <ellipse cx="70" cy="96" rx="7.5" ry="4.8" fill="#FFA6BE" opacity="0.65" />
            <ellipse cx="130" cy="96" rx="7.5" ry="4.8" fill="#FFA6BE" opacity="0.65" />
            {/* Eyes */}
            {renderEyes(81, 119, 82, 4.1)}
            {/* Duck Bill (Open Quacking vs Closed Cute Bill!) */}
            {isWideOpen ? (
              <g>
                {/* Wide-open yellow rimmed duck bill from Image 2! */}
                <ellipse cx="100" cy="108" rx="22" ry="18" fill="#F9C953" stroke={OUTLINE} strokeWidth="3.4" />
                <ellipse cx="100" cy="109" rx="16" ry="13" fill="#9A3632" stroke={OUTLINE} strokeWidth="2.4" />
                <ellipse cx="100" cy="116" rx="11" ry="5.5" fill="#F48A8E" />
                <path d="M 80 98 Q 100 84 120 98 Q 100 103 80 98 Z" fill="#FCD668" stroke={OUTLINE} strokeWidth="2.8" />
              </g>
            ) : isHappy ? (
              <g>
                <ellipse cx="100" cy="98" rx="15" ry="9" fill="#FCD262" stroke={OUTLINE} strokeWidth="3" />
                <path d="M 88 99 Q 100 108 112 99" fill="#F48A8E" stroke={OUTLINE} strokeWidth="2.4" />
              </g>
            ) : (
              <g>
                <ellipse cx="100" cy="97" rx="15" ry="8" fill="#FCD262" stroke={OUTLINE} strokeWidth="3" />
                <path d="M 87 98 Q 100 103 113 98" fill="none" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" />
              </g>
            )}
          </g>
        );

      case 'chicken':
        return (
          <g>
            {/* Tiny Chicken Feet */}
            <g stroke="#E39335" strokeWidth="3.5" strokeLinecap="round">
              <line x1="84" y1="174" x2="78" y2="188" />
              <line x1="84" y1="174" x2="88" y2="188" />
              <line x1="116" y1="174" x2="112" y2="188" />
              <line x1="116" y1="174" x2="122" y2="188" />
            </g>
            {/* Signature Heart-Shaped Red Comb on top of head! */}
            <path
              d="M 100 54 C 98 40, 82 36, 84 50 C 86 58, 96 62, 100 62 C 104 62, 114 58, 116 50 C 118 36, 102 40, 100 54 Z"
              fill="#EA5A4F"
              stroke={OUTLINE}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Plump Tear-Drop White Chicken Body */}
            <path
              d="M 52 134 C 52 84, 72 56, 100 56 C 128 56, 148 84, 148 134 C 150 166, 132 178, 100 178 C 68 178, 50 166, 52 134 Z"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.8"
            />
            {/* Little side wings */}
            <path
              className="animate-wing-left"
              d="M 54 128 Q 42 142 54 154"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              className="animate-wing-right"
              d="M 146 128 Q 158 142 146 154"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Rosy Cheeks */}
            <ellipse cx="68" cy="104" rx="8" ry="5.5" fill="#FFA6BE" opacity="0.68" />
            <ellipse cx="132" cy="104" rx="8" ry="5.5" fill="#FFA6BE" opacity="0.68" />
            {/* Eyes */}
            {renderEyes(80, 120, 88, 4.2)}
            {/* Red Wattle under beak */}
            <path
              d="M 88 112 C 84 124, 94 128, 100 122 C 106 128, 116 124, 112 112 Z"
              fill="#EA5A4F"
              stroke={OUTLINE}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Chicken Beak */}
            {isWideOpen ? (
              <g>
                <ellipse cx="100" cy="106" rx="13" ry="11" fill="#8E2E2B" stroke={OUTLINE} strokeWidth="2.8" />
                <ellipse cx="100" cy="112" rx="8" ry="4" fill="#F2888A" />
                <path d="M 90 98 Q 100 88 110 98 Z" fill="#F59E3D" stroke={OUTLINE} strokeWidth="2.6" />
              </g>
            ) : (
              <path
                d="M 92 100 Q 100 90 108 100 Q 100 110 92 100 Z"
                fill="#F59E3D"
                stroke={OUTLINE}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            )}
          </g>
        );
    }
  };

  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 200 205"
        width={size}
        height={size}
        className="overflow-visible drop-shadow-[0_6px_12px_rgba(220,120,152,0.2)]"
      >
        <defs>
          {/* Subtle hand-drawn crayon texture filter */}
          <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* Ground Shadow */}
        <ellipse
          cx="100"
          cy="188"
          rx="48"
          ry="10"
          fill="#E59BB5"
          opacity="0.28"
        />

        {/* Animated Action Aura Lines (like the crayon bursts in Reference Image 2!) */}
        {showAuraLines && (isWideOpen || isHappy) && (
          <g
            stroke={isWideOpen ? '#F59BB6' : '#FFD166'}
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.85"
          >
            <line x1="28" y1="42" x2="40" y2="54" />
            <line x1="172" y1="42" x2="160" y2="54" />
            <line x1="20" y1="86" x2="34" y2="88" />
            <line x1="180" y1="86" x2="166" y2="88" />
            <line x1="100" y1="16" x2="100" y2="30" />
          </g>
        )}

        {/* Sleepy Zzz */}
        {isSleepy && (
          <g fill="#E589A8" fontWeight="bold" fontFamily="Fredoka, sans-serif">
            <text x="140" y="54" fontSize="16" opacity="0.8">z</text>
            <text x="154" y="38" fontSize="22" opacity="0.9">Z</text>
          </g>
        )}

        {/* Main Animated Pet Group */}
        <g className={bodyAnimClass} filter={`url(#${filterId})`}>
          {renderPetBody()}
          {renderAccessory()}
        </g>
      </svg>
    </div>
  );
};
