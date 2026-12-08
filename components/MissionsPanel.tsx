import React, { useState } from 'react';
import { Camera, Check, Sparkles } from 'lucide-react';
import { GoodDeedMission, GoodDeedRecord } from '../types';
import { GOOD_DEED_MISSIONS } from '../data/gameData';
import { PinkRibbonBow, SparkleStar } from './KawaiiDecor';

interface MissionsPanelProps {
  completedMissionIds: string[];
  verifiedDeedsCount: number;
  deedHistory: GoodDeedRecord[];
  compact?: boolean;
  onStartPhotoMission: (missionId: string) => void;
  onQuickActionMission: (missionId: string) => void;
  onSeeAll?: () => void;
}

export const MissionsPanel: React.FC<MissionsPanelProps> = ({
  completedMissionIds,
  verifiedDeedsCount,
  deedHistory,
  compact = false,
  onStartPhotoMission,
  onQuickActionMission,
  onSeeAll,
}) => {
  const [tab, setTab] = useState<'daily' | 'weekly' | 'special'>('daily');

  const missions = GOOD_DEED_MISSIONS.filter((m) => m.category === tab);
  const displayList = compact ? missions.slice(0, 5) : missions;

  return (
    <div className="space-y-5">
      <div className="storybook-card p-4 md:p-5 relative">
        <PinkRibbonBow className="w-11 h-8 absolute -top-4 left-4 pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between mb-3.5 pl-9">
          <div className="flex items-center gap-1.5">
            <h2 className="text-lg md:text-xl font-bold text-[#5D3D46]">
              ภารกิจความดี
            </h2>
            <SparkleStar className="w-4 h-4 animate-twinkle" />
          </div>
          {compact && onSeeAll && (
            <button
              type="button"
              onClick={onSeeAll}
              className="text-xs font-bold text-[#C96B8D] bg-[#FFEBF2] hover:bg-[#FFD9E7] px-3 py-1 rounded-full border border-[#F5C1D2] transition"
            >
              ดูทั้งหมด →
            </button>
          )}
        </div>

        {/* Category Tabs matching Reference Image 1 */}
        <div className="grid grid-cols-3 gap-1.5 bg-[#FFF1F6] p-1 rounded-full border border-[#F7CAD8] mb-3.5">
          {(
            [
              { id: 'daily', label: 'รายวัน' },
              { id: 'weekly', label: 'รายสัปดาห์' },
              { id: 'special', label: 'พิเศษ' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`py-1.5 rounded-full text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-[#F38BAE] text-white shadow-sm'
                  : 'text-[#8E6473] hover:text-[#5D3D46]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Mission List */}
        <div className="space-y-2.5">
          {displayList.map((m: GoodDeedMission) => {
            const isHero = m.id === 'good-deed-hero';
            const progress = isHero
              ? Math.min(verifiedDeedsCount, m.targetCount)
              : completedMissionIds.includes(m.id)
              ? m.targetCount
              : 0;
            const done =
              completedMissionIds.includes(m.id) || progress >= m.targetCount;

            return (
              <div
                key={m.id}
                className={`rounded-2xl p-3 border-2 transition flex items-center gap-3 ${
                  done
                    ? 'bg-[#FFF9FB] border-[#F6D5E0]'
                    : 'bg-white border-[#F6C8D7] hover:border-[#EE99B8]'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFF0F5] border border-[#F7C7D7] flex items-center justify-center text-xl shrink-0">
                  {m.emoji}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-xs md:text-sm font-bold text-[#5D3D46] leading-snug">
                    {m.title}
                  </div>
                  {!compact && (
                    <div className="text-[11px] text-[#946E7B] mt-0.5">
                      {m.description}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-[11px] font-bold text-[#E08D2B]">
                      +{m.pointsReward} pts
                    </span>
                    {m.foodReward > 0 && (
                      <span className="text-[11px] font-bold text-[#D95F8B]">
                        +{m.foodReward} อาหาร 🥣
                      </span>
                    )}
                    {isHero && (
                      <span className="text-[10px] font-bold text-[#956A78]">
                        ({progress}/{m.targetCount})
                      </span>
                    )}
                  </div>
                  {isHero && (
                    <div className="w-full h-1.5 bg-[#FFEBF2] rounded-full mt-1.5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#FFCC5C] to-[#F38BAE] rounded-full transition-all"
                        style={{
                          width: `${(progress / m.targetCount) * 100}%`,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Action / Done Pill */}
                <div className="shrink-0">
                  {done ? (
                    <span className="w-8 h-8 rounded-full bg-[#F5A8C3] text-white flex items-center justify-center shadow-sm">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  ) : m.requiresPhoto ? (
                    <button
                      type="button"
                      onClick={() => onStartPhotoMission(m.id)}
                      className="pink-btn px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      ส่งภาพ
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onQuickActionMission(m.id)}
                      className="soft-action-btn px-3 py-1.5 rounded-full text-xs font-bold"
                    >
                      ไปทำเลย
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Good Deed Photo Diary (when viewing full Missions tab) */}
      {!compact && (
        <div className="storybook-card p-5 relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#5D3D46] flex items-center gap-2">
                📖 สมุดบันทึกภาพความดีที่ผ่าน AI ({deedHistory.length} รายการ)
              </h3>
              <p className="text-xs text-[#916B78]">
                หลักฐานการทำความดีในโรงเรียนทั้งหมดที่ระบบ AI ตรวจสอบแล้ว
              </p>
            </div>
            <Sparkles className="w-5 h-5 text-[#F4A62A]" />
          </div>

          {deedHistory.length === 0 ? (
            <div className="text-center py-8 bg-[#FFF8FA] rounded-2xl border-2 border-dashed border-[#F5C8D7]">
              <div className="text-3xl mb-2">📸</div>
              <p className="text-sm font-bold text-[#6E4955]">
                ยังไม่มีประวัติภาพความดี
              </p>
              <p className="text-xs text-[#997280] mt-1">
                ลองกดปุ่ม "ส่งภาพ" ที่ภารกิจด้านบนเพื่อให้ AI ตรวจและบันทึกความดีแรกของคุณ!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deedHistory.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-[#FFF9FB] border-2 border-[#F6CAD8] rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[3/2] bg-[#FFEBF2]">
                    <img
                      src={rec.imageDataUrl}
                      alt={rec.missionTitle}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 right-2 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E6F8E9]/95 text-[#2E8540] border border-[#9CDAA8] shadow-sm">
                      ✓ AI {rec.confidence}%
                    </span>
                  </div>
                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-sm font-bold text-[#5D3D46]">
                        {rec.missionTitle}
                      </div>
                      <p className="text-xs text-[#8C6673] mt-0.5 line-clamp-2">
                        {rec.caption}
                      </p>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-[#F6D7E1] flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#D95E8B]">
                        +{rec.pointsEarned} pts • +{rec.foodEarned} 🥣
                      </span>
                      <span className="text-[#A88290]">{rec.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
