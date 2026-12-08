import React, { useState } from 'react';
import { Check, Lock, Sparkles, Unlock } from 'lucide-react';
import { PetAnimationState, PetSpeciesId } from '../types';
import { PET_SPECIES } from '../data/gameData';
import { PetCharacter } from './PetCharacter';
import { GoldStarCoin, PinkRibbonBow } from './KawaiiDecor';

interface CollectionViewProps {
  activePetId: PetSpeciesId;
  unlockedPetIds: PetSpeciesId[];
  points: number;
  onSelectPet: (id: PetSpeciesId) => void;
  onUnlockPet: (id: PetSpeciesId) => void;
  onUnlockAllDemo: () => void;
}

export const CollectionView: React.FC<CollectionViewProps> = ({
  activePetId,
  unlockedPetIds,
  points,
  onSelectPet,
  onUnlockPet,
  onUnlockAllDemo,
}) => {
  const [previewMode, setPreviewMode] = useState<'idle' | 'hungry' | 'happy'>(
    'idle'
  );

  const animState: PetAnimationState =
    previewMode === 'hungry'
      ? 'hungry'
      : previewMode === 'happy'
      ? 'happy'
      : 'idle';

  const allUnlocked = unlockedPetIds.length === PET_SPECIES.length;

  return (
    <div className="storybook-card p-5 md:p-6 relative">
      <PinkRibbonBow className="w-12 h-9 absolute -top-4 left-6 pointer-events-none" />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pl-2">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-[#5D3D46] flex items-center gap-2">
            ⭐ คอลเลกชันสัตว์เลี้ยงทั้ง 8 ตัว (My Collection)
          </h2>
          <p className="text-xs md:text-sm text-[#8F6976]">
            เลือกน้องสัตว์เลี้ยงสุดน่ารักมาอยู่ประจำห้อง (ทุกตัวมีแอนิเมชันขยับได้และอ้าปากหิวสุดคิวท์!)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Live Animation Mode Switcher for ALL 8 Pets! */}
          <div className="flex items-center gap-1 bg-[#FFF1F6] p-1 rounded-full border border-[#F5C6D6]">
            {(
              [
                { id: 'idle', label: '😊 ปกติ' },
                { id: 'hungry', label: '😮 อ้าปากหิว!' },
                { id: 'happy', label: '✨ กระโดดดีใจ' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPreviewMode(m.id)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                  previewMode === m.id
                    ? 'bg-[#F38BAE] text-white shadow-sm'
                    : 'text-[#8B6170] hover:text-[#5D3D46]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {!allUnlocked && (
            <button
              type="button"
              onClick={onUnlockAllDemo}
              className="soft-action-btn px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5"
            >
              <Unlock className="w-3.5 h-3.5 text-[#D85E8A]" />
              ปลดล็อกครบ 8 ตัว (โหมด Demo)
            </button>
          )}
        </div>
      </div>

      {/* 8-Pet Pastel Crayon Gallery Grid (inspired directly by Reference Image 2!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PET_SPECIES.map((pet) => {
          const unlocked = unlockedPetIds.includes(pet.id);
          const isActive = activePetId === pet.id;
          const canAfford = points >= pet.unlockCost;

          return (
            <div
              key={pet.id}
              className={`rounded-3xl border-2 p-4 flex flex-col justify-between transition relative overflow-hidden ${
                isActive
                  ? 'border-[#EB739D] shadow-[0_8px_22px_rgba(235,115,157,0.28)] ring-2 ring-[#FFC6DA]'
                  : 'border-[#F5C9D8] hover:border-[#EE99B8]'
              }`}
              style={{
                background: `linear-gradient(180deg, ${pet.cardBg} 0%, #FFFFFF 72%)`,
              }}
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/85 text-[#754B59] border border-white">
                  {pet.voiceSound}
                </span>
                {isActive ? (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F38BAE] text-white flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3" /> กำลังเลี้ยง
                  </span>
                ) : !unlocked ? (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/85 text-[#9C7380] flex items-center gap-1">
                    <Lock className="w-3 h-3" /> ล็อกอยู่
                  </span>
                ) : (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/85 text-[#469657]">
                    พร้อมเลือก ✓
                  </span>
                )}
              </div>

              {/* Animated Pet Portrait */}
              <div className="flex justify-center py-2 relative">
                <div className={!unlocked ? 'opacity-80' : ''}>
                  <PetCharacter
                    species={pet.id}
                    state={animState}
                    forceOpenMouth={previewMode === 'hungry'}
                    size={156}
                  />
                </div>
              </div>

              {/* Pet Info */}
              <div className="text-center mt-1">
                <h3 className="text-base font-bold text-[#5D3D46]">
                  {pet.defaultName}
                </h3>
                <div className="text-xs font-bold text-[#C7678A]">
                  {pet.thaiSpecies}
                </div>
                <p className="text-[11px] text-[#8E6976] mt-1 leading-snug min-h-[32px]">
                  {pet.tagline}
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-3">
                {isActive ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-2 rounded-full text-xs font-bold bg-[#FFE6F0] text-[#D85A88] border-2 border-[#F4B6CB] flex items-center justify-center gap-1"
                  >
                    <Check className="w-4 h-4" /> อยู่ในห้องแล้ว ♡
                  </button>
                ) : unlocked ? (
                  <button
                    type="button"
                    onClick={() => onSelectPet(pet.id)}
                    className="pink-btn w-full py-2 rounded-full text-xs font-bold"
                  >
                    เลือกเลี้ยงน้องตัวนี้ ♡
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onUnlockPet(pet.id)}
                    className={`w-full py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                      canAfford
                        ? 'soft-action-btn'
                        : 'bg-[#F3E2E8] text-[#B38B99] cursor-not-allowed border border-[#E8CFD7]'
                    }`}
                  >
                    <GoldStarCoin className="w-4 h-4" />
                    ปลดล็อก ({pet.unlockCost} pts)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
