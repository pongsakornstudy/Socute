import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ClipboardList,
  Home,
  Lock,
  Plus,
  Settings,
  ShoppingCart,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  AIAnalysisResult,
  AISettings,
  AccessoryId,
  FurnitureId,
  GoodDeedMission,
  GoodDeedRecord,
  NavTab,
  PetAnimationState,
  PetSpeciesId,
  ShopItem,
} from './types';
import { PET_SPECIES, SHOP_ITEMS } from './data/gameData';
import {
  GoldStarCoin,
  PawPrintBadge,
  PinkRibbonBow,
  SleepingCatBannerArt,
  SparkleStar,
} from './components/KawaiiDecor';
import { PetCharacter } from './components/PetCharacter';
import { PetRoom } from './components/PetRoom';
import { MissionsPanel } from './components/MissionsPanel';
import { AIGoodDeedModal } from './components/AIGoodDeedModal';
import { ShopView } from './components/ShopView';
import { CollectionView } from './components/CollectionView';
import { DressUpModal, FeedModal } from './components/DressUpModal';
import { SettingsView } from './components/SettingsView';
import { sfx } from './utils/sound';

const STORAGE_KEY = 'socute_pet_paradise_v1';

interface SavedState {
  points: number;
  activePetId: PetSpeciesId;
  unlockedPetIds: PetSpeciesId[];
  petNames: Partial<Record<PetSpeciesId, string>>;
  happiness: number;
  energy: number;
  equippedAccessory: AccessoryId;
  ownedAccessories: AccessoryId[];
  ownedFurniture: FurnitureId[];
  ownedToys: string[];
  foodInventory: Record<string, number>;
  completedMissionIds: string[];
  deedHistory: GoodDeedRecord[];
  settings: AISettings;
}

const DEFAULT_STATE: SavedState = {
  points: 1250,
  activePetId: 'whiteCat',
  unlockedPetIds: ['whiteCat', 'puppy', 'hamster', 'glassesCat'],
  petNames: {},
  happiness: 82,
  energy: 70,
  equippedAccessory: 'pink-bow',
  ownedAccessories: ['pink-bow'],
  ownedFurniture: ['paw-bed', 'teddy-bear'],
  ownedToys: [],
  foodInventory: {
    'food-kibble': 3,
    'food-cookie': 1,
    'food-cake': 0,
  },
  completedMissionIds: [],
  deedHistory: [],
  settings: {
    mode: 'demo',
    geminiApiKey: '',
    soundEnabled: true,
    studentName: 'นักเรียน ม.ปลาย ♡',
    schoolName: 'โรงเรียนสาธิต AI',
  },
};

function loadInitialState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      settings: {
        ...DEFAULT_STATE.settings,
        ...(parsed.settings || {}),
      },
      foodInventory: {
        ...DEFAULT_STATE.foodInventory,
        ...(parsed.foodInventory || {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function App() {
  const [state, setState] = useState<SavedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [petAnimState, setPetAnimState] = useState<PetAnimationState>('idle');
  const [speechText, setSpeechText] = useState<string>(
    'เมี้ยว~ ♡ วันนี้ไปทำความดีที่โรงเรียนกันเถอะ!'
  );
  const [flyingFoodEmoji, setFlyingFoodEmoji] = useState<string | null>(null);

  // Modals
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiInitialMissionId, setAiInitialMissionId] = useState<
    string | undefined
  >(undefined);
  const [dressUpOpen, setDressUpOpen] = useState(false);
  const [feedModalOpen, setFeedModalOpen] = useState(false);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const animTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors if user uploads huge photos
    }
  }, [state]);

  const activePet = useMemo(
    () =>
      PET_SPECIES.find((p) => p.id === state.activePetId) || PET_SPECIES[0],
    [state.activePetId]
  );

  const activePetName =
    state.petNames[state.activePetId] || activePet.defaultName;

  const totalFoodCount = useMemo(
    () =>
      Object.values(state.foodInventory).reduce((sum, n) => sum + (n || 0), 0),
    [state.foodInventory]
  );

  // Derived idle/hungry state when not doing an active temporary animation
  const effectivePetState: PetAnimationState =
    petAnimState !== 'idle'
      ? petAnimState
      : state.energy < 35
      ? 'hungry'
      : 'idle';

  // Gentle periodic energy decay so the pet feels alive
  useEffect(() => {
    const timer = setInterval(() => {
      setState((prev) => ({
        ...prev,
        energy: Math.max(20, prev.energy - 1),
      }));
    }, 45000);
    return () => clearInterval(timer);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  };

  const triggerTempAnim = (
    anim: PetAnimationState,
    quote: string,
    durationMs = 2600
  ) => {
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    setPetAnimState(anim);
    setSpeechText(quote);
    animTimerRef.current = window.setTimeout(() => {
      setPetAnimState('idle');
    }, durationMs);
  };

  const pickRandom = (arr: string[]) =>
    arr[Math.floor(Math.random() * arr.length)];

  // Pet interaction handlers
  const handlePetClick = () => {
    sfx.petCute(state.settings.soundEnabled);
    setState((prev) => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 3),
    }));
    triggerTempAnim('happy', pickRandom(activePet.happyQuotes), 2000);
  };

  const handlePlayWithPet = () => {
    sfx.petCute(state.settings.soundEnabled);
    const toyBonus = state.ownedToys.length > 0 ? 8 : 0;
    const isNewMission = !state.completedMissionIds.includes('play-with-pet');

    setState((prev) => ({
      ...prev,
      happiness: Math.min(100, prev.happiness + 12 + toyBonus),
      energy: Math.max(15, prev.energy - 6),
      points: isNewMission ? prev.points + 15 : prev.points,
      completedMissionIds: isNewMission
        ? [...prev.completedMissionIds, 'play-with-pet']
        : prev.completedMissionIds,
    }));

    triggerTempAnim(
      'playing',
      `เย้~ เล่นด้วยกันสนุกจังเลย! ${activePet.voiceSound}`,
      2800
    );

    if (isNewMission) {
      showToast('🎮 สำเร็จภารกิจ "เล่นกับสัตว์เลี้ยง" รับ +15 pts!');
    }
  };

  const handleFeedWithItem = (item: ShopItem) => {
    const currentQty = state.foodInventory[item.id] || 0;
    if (currentQty <= 0) return;

    sfx.chomp(state.settings.soundEnabled);
    setFlyingFoodEmoji(item.emoji);
    setTimeout(() => setFlyingFoodEmoji(null), 1600);

    const isNewMission = !state.completedMissionIds.includes('feed-pet-once');

    setState((prev) => ({
      ...prev,
      foodInventory: {
        ...prev.foodInventory,
        [item.id]: Math.max(0, (prev.foodInventory[item.id] || 0) - 1),
      },
      energy: Math.min(100, prev.energy + (item.energyBoost || 22)),
      happiness: Math.min(100, prev.happiness + (item.happinessBoost || 12)),
      points: isNewMission ? prev.points + 15 : prev.points,
      completedMissionIds: isNewMission
        ? [...prev.completedMissionIds, 'feed-pet-once']
        : prev.completedMissionIds,
    }));

    triggerTempAnim('eating', pickRandom(activePet.eatingQuotes), 2800);

    showToast(
      isNewMission
        ? `🥣 ป้อน ${item.name} สำเร็จ! +15 pts จากภารกิจรายวัน`
        : `🥣 ป้อน ${item.name} ให้น้อง ${activePetName} แล้ว! อร่อยสุดๆ ♡`
    );
  };

  const handleQuickEmotion = (emotion: PetAnimationState) => {
    if (emotion === 'hungry') {
      sfx.scream(state.settings.soundEnabled);
      triggerTempAnim('hungry', pickRandom(activePet.hungryQuotes), 3200);
    } else if (emotion === 'happy') {
      sfx.petCute(state.settings.soundEnabled);
      triggerTempAnim('happy', pickRandom(activePet.happyQuotes), 2600);
    } else if (emotion === 'sleepy') {
      sfx.pop(state.settings.soundEnabled);
      triggerTempAnim('sleepy', 'ง่วงจังเลย... ของีบแป๊บนะ Zzz 💤', 3500);
    }
  };

  // AI Good Deed Verified handler
  const handleDeedVerified = ({
    mission,
    imageDataUrl,
    caption,
    result,
  }: {
    mission: GoodDeedMission;
    imageDataUrl: string;
    caption: string;
    result: AIAnalysisResult;
  }) => {
    if (!result.approved) return;

    const nowStr = new Date().toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newRecord: GoodDeedRecord = {
      id: `deed-${Date.now()}`,
      missionId: mission.id,
      missionTitle: mission.title,
      caption,
      imageDataUrl,
      timestamp: `วันนี้ ${nowStr} น.`,
      approved: true,
      confidence: result.confidence,
      pointsEarned: result.pointsAwarded,
      foodEarned: result.foodAwarded,
      aiFeedback: result.aiFeedback,
      detectedObjects: result.detectedObjects,
    };

    setState((prev) => {
      const nextHistory = [newRecord, ...prev.deedHistory].slice(0, 12);
      const nextCompleted = new Set(prev.completedMissionIds);
      nextCompleted.add(mission.id);

      let bonusPts = 0;
      let bonusFood = 0;
      if (nextHistory.length >= 3 && !prev.completedMissionIds.includes('good-deed-hero')) {
        nextCompleted.add('good-deed-hero');
        bonusPts = 120;
        bonusFood = 5;
      }

      return {
        ...prev,
        points: prev.points + result.pointsAwarded + bonusPts,
        foodInventory: {
          ...prev.foodInventory,
          'food-kibble':
            (prev.foodInventory['food-kibble'] || 0) +
            result.foodAwarded +
            bonusFood,
        },
        happiness: Math.min(100, prev.happiness + 8),
        completedMissionIds: Array.from(nextCompleted),
        deedHistory: nextHistory,
      };
    });

    triggerTempAnim(
      'happy',
      `เย้! AI ยืนยันความดีแล้ว ได้อาหาร +${result.foodAwarded} ชิ้นมาป้อนหนูด้วยนะ! ♡`,
      3400
    );
    showToast(
      `🎉 ทำความดีผ่าน AI! รับ +${result.pointsAwarded} pts และ +${result.foodAwarded} อาหารสัตว์เลี้ยง!`
    );
  };

  // Shop handler
  const handleBuyItem = (item: ShopItem) => {
    if (state.points < item.price) return;
    sfx.buy(state.settings.soundEnabled);

    setState((prev) => {
      const next: SavedState = {
        ...prev,
        points: prev.points - item.price,
      };
      if (item.category === 'food') {
        next.foodInventory = {
          ...prev.foodInventory,
          [item.id]: (prev.foodInventory[item.id] || 0) + 1,
        };
      } else if (item.category === 'accessory' && item.accessoryId) {
        next.ownedAccessories = Array.from(
          new Set([...prev.ownedAccessories, item.accessoryId])
        );
        next.equippedAccessory = item.accessoryId;
      } else if (item.category === 'furniture' && item.furnitureId) {
        next.ownedFurniture = Array.from(
          new Set([...prev.ownedFurniture, item.furnitureId])
        );
      } else if (item.category === 'toy') {
        next.ownedToys = Array.from(new Set([...prev.ownedToys, item.id]));
      }
      return next;
    });

    showToast(`🛍️ ซื้อ "${item.name}" เรียบร้อยแล้ว!`);
  };

  // Collection handlers
  const handleSelectPet = (id: PetSpeciesId) => {
    const target = PET_SPECIES.find((p) => p.id === id);
    if (!target) return;
    sfx.petCute(state.settings.soundEnabled);
    setState((prev) => ({
      ...prev,
      activePetId: id,
    }));
    setSpeechText(target.idleQuotes[0]);
    setActiveTab('home');
    triggerTempAnim('happy', `สวัสดี! ${target.defaultName} พร้อมอยู่กับเธอแล้ว ♡`, 2400);
    showToast(`🐾 เปลี่ยนสัตว์เลี้ยงเป็น ${target.defaultName} แล้ว!`);
  };

  const handleUnlockPet = (id: PetSpeciesId) => {
    const target = PET_SPECIES.find((p) => p.id === id);
    if (!target || state.points < target.unlockCost) return;
    sfx.aiSuccess(state.settings.soundEnabled);
    setState((prev) => ({
      ...prev,
      points: prev.points - target.unlockCost,
      unlockedPetIds: Array.from(new Set([...prev.unlockedPetIds, id])),
      activePetId: id,
    }));
    setSpeechText(target.idleQuotes[0]);
    showToast(`🎉 ปลดล็อก ${target.defaultName} (${target.thaiSpecies}) สำเร็จ!`);
  };

  const handleUnlockAllDemo = () => {
    sfx.aiSuccess(state.settings.soundEnabled);
    setState((prev) => ({
      ...prev,
      unlockedPetIds: PET_SPECIES.map((p) => p.id),
    }));
    showToast('✨ ปลดล็อกสัตว์เลี้ยงครบทั้ง 8 ตัวสำหรับโหมด Demo แล้ว!');
  };

  const handleOpenPhotoMission = (missionId?: string) => {
    setAiInitialMissionId(missionId);
    setAiModalOpen(true);
    sfx.pop(state.settings.soundEnabled);
  };

  const handleQuickActionMission = (missionId: string) => {
    if (missionId === 'feed-pet-once') {
      setActiveTab('home');
      setFeedModalOpen(true);
    } else if (missionId === 'play-with-pet') {
      setActiveTab('home');
      handlePlayWithPet();
    } else {
      handleOpenPhotoMission();
    }
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    setSpeechText(PET_SPECIES[0].idleQuotes[0]);
    setActiveTab('home');
    sfx.pop(true);
    showToast('🔄 รีเซ็ตข้อมูล Demo กลับเป็นค่าเริ่มต้นเรียบร้อย!');
  };

  const navItems: {
    id: NavTab;
    label: string;
    sub: string;
    icon: React.ReactNode;
    highlight?: boolean;
  }[] = [
    { id: 'home', label: 'หน้าหลัก', sub: 'Home', icon: <Home className="w-4 h-4" /> },
    {
      id: 'ai-scan',
      label: 'ส่งความดี AI',
      sub: 'AI Scan',
      icon: <Camera className="w-4 h-4" />,
      highlight: true,
    },
    {
      id: 'missions',
      label: 'ภารกิจความดี',
      sub: 'Missions',
      icon: <ClipboardList className="w-4 h-4" />,
    },
    {
      id: 'shop',
      label: 'ร้านค้า',
      sub: 'Shop',
      icon: <ShoppingCart className="w-4 h-4" />,
    },
    {
      id: 'collection',
      label: 'สัตว์เลี้ยง (8)',
      sub: 'Collection',
      icon: <Star className="w-4 h-4" />,
    },
    {
      id: 'settings',
      label: 'ตั้งค่า & AI',
      sub: 'Settings',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between relative pb-10">
      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-[60] bg-white/95 border-2 border-[#F194B5] text-[#5D3D46] px-4 py-2.5 rounded-2xl shadow-lg text-sm font-bold flex items-center gap-2 animate-bounce">
          <span>{toast}</span>
        </div>
      )}

      {/* Main Centered Storybook Container */}
      <div className="w-full max-w-[1400px] mx-auto px-3 sm:px-5 pt-4 md:pt-6 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT SIDEBAR (matching Reference Image 1!) */}
          <aside className="lg:col-span-2 storybook-card p-4 relative flex flex-col justify-between lg:sticky lg:top-5">
            <PinkRibbonBow className="w-14 h-10 absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-none" />

            <div>
              {/* Brand Logo */}
              <div className="text-center pt-3 pb-4 border-b border-[#F8D8E3]">
                <div className="inline-flex items-center justify-center gap-1">
                  <span className="font-display text-2xl font-bold tracking-tight text-[#EE7CA3] drop-shadow-[0_2px_0_#FFF]">
                    SoCute
                  </span>
                  <PawPrintBadge className="w-6 h-6 -mt-2" />
                </div>
                <div className="font-display text-base font-bold text-[#E66B97] -mt-1">
                  Pet Paradise
                </div>
                <p className="text-[11px] font-semibold text-[#9C7280] mt-1 leading-tight">
                  ทำความดี • AI ตรวจภาพ
                  <br />• รับแต้มอาหารเลี้ยงน้อง!
                </p>
              </div>

              {/* Navigation Buttons */}
              <nav className="mt-4 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-1 gap-1.5">
                {navItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        sfx.pop(state.settings.soundEnabled);
                      }}
                      className={`w-full px-3 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center lg:justify-start gap-2.5 transition ${
                        active
                          ? 'pink-btn'
                          : item.highlight
                          ? 'bg-[#FFE7F0] text-[#D85A88] border-2 border-[#F5B4CA] hover:bg-[#FFD9E8]'
                          : 'text-[#7A515F] hover:bg-[#FFF0F5] border-2 border-transparent'
                      }`}
                    >
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Cute Peeking Mascot (just like Reference Image 1!) */}
            <div className="hidden lg:flex flex-col items-center mt-6 pt-4 border-t border-[#F8D8E3]">
              <div className="relative bg-[#FFF8FA] border-2 border-[#F5C5D5] rounded-2xl px-3 py-1.5 text-[11px] font-bold text-[#8A5F6E] text-center mb-1">
                ขอให้เป็นวันที่น่ารักนะ! ♡
              </div>
              <PetCharacter
                species={activePet.id}
                state="idle"
                size={92}
                showAuraLines={false}
              />
            </div>
          </aside>

          {/* RIGHT MAIN AREA */}
          <div className="lg:col-span-10 space-y-5">
            {/* TOP STATUS BAR (matching Reference Image 1!) */}
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Points Pill + Add Button */}
                <div className="storybook-pill px-3.5 py-1.5 rounded-full flex items-center gap-2">
                  <GoldStarCoin className="w-7 h-7" />
                  <span className="font-display font-bold text-lg text-[#5D3D46]">
                    {state.points.toLocaleString()} pts
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenPhotoMission()}
                    className="w-7 h-7 rounded-full pink-btn flex items-center justify-center"
                    title="ส่งภาพทำความดีรับแต้มและอาหาร!"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                  </button>
                </div>

                {/* Food Stock Pill */}
                <button
                  type="button"
                  onClick={() => setFeedModalOpen(true)}
                  className="storybook-pill px-3.5 py-1.5 rounded-full flex items-center gap-2 hover:bg-[#FFEBF2] transition"
                >
                  <span className="text-lg">🥣</span>
                  <span className="text-xs sm:text-sm font-bold text-[#6A4451]">
                    อาหาร: <span className="text-[#D85A88]">{totalFoodCount}</span> ชิ้น
                  </span>
                </button>

                {/* School Good Deeds Counter */}
                <button
                  type="button"
                  onClick={() => setActiveTab('missions')}
                  className="storybook-pill px-3.5 py-1.5 rounded-full hidden sm:flex items-center gap-1.5 hover:bg-[#FFEBF2] transition"
                >
                  <span>🌸</span>
                  <span className="text-xs font-bold text-[#7A515F]">
                    ความดีผ่าน AI: {state.deedHistory.length} ครั้ง
                  </span>
                </button>
              </div>

              {/* Student Profile Pill */}
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="storybook-pill pl-2 pr-4 py-1 rounded-full flex items-center gap-2 hover:bg-[#FFEBF2] transition"
              >
                <div className="w-8 h-8 rounded-full bg-[#FFEAF1] border border-[#F5B9CE] flex items-center justify-center overflow-hidden">
                  <PetCharacter
                    species={activePet.id}
                    size={36}
                    showAuraLines={false}
                  />
                </div>
                <div className="text-left leading-tight">
                  <div className="text-xs font-bold text-[#5D3D46]">
                    {state.settings.studentName}
                  </div>
                  <div className="text-[10px] text-[#9A717E]">
                    {state.settings.schoolName}
                  </div>
                </div>
              </button>
            </header>

            {/* ACTIVE TAB CONTENT */}
            {activeTab === 'home' && (
              <div className="space-y-5">
                {/* Top Hero Row: PetRoom + MissionsPanel (exact Reference Image 1 layout!) */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                  <div className="xl:col-span-8">
                    <PetRoom
                      petSpecies={activePet}
                      petName={activePetName}
                      onRenamePet={(newName) =>
                        setState((prev) => ({
                          ...prev,
                          petNames: {
                            ...prev.petNames,
                            [prev.activePetId]: newName,
                          },
                        }))
                      }
                      happiness={state.happiness}
                      energy={state.energy}
                      petState={effectivePetState}
                      speechText={speechText}
                      equippedAccessory={state.equippedAccessory}
                      ownedFurniture={state.ownedFurniture}
                      totalFoodCount={totalFoodCount}
                      flyingFoodEmoji={flyingFoodEmoji}
                      onPetClick={handlePetClick}
                      onOpenFeed={() => setFeedModalOpen(true)}
                      onPlayWithPet={handlePlayWithPet}
                      onOpenDressUp={() => setDressUpOpen(true)}
                      onOpenAIScan={() => handleOpenPhotoMission()}
                      onQuickEmotion={handleQuickEmotion}
                    />
                  </div>

                  <div className="xl:col-span-4">
                    <MissionsPanel
                      compact
                      completedMissionIds={state.completedMissionIds}
                      verifiedDeedsCount={state.deedHistory.length}
                      deedHistory={state.deedHistory}
                      onStartPhotoMission={(id) => handleOpenPhotoMission(id)}
                      onQuickActionMission={handleQuickActionMission}
                      onSeeAll={() => setActiveTab('missions')}
                    />
                  </div>
                </div>

                {/* Bottom Row: 3 Cards matching Reference Image 1 (Shop Preview, My Collection Preview, Cute Banner!) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                  {/* Shop Preview Card */}
                  <div className="md:col-span-5 storybook-card p-4 relative">
                    <PinkRibbonBow className="w-10 h-7 absolute -top-3.5 left-4 pointer-events-none" />
                    <div className="flex items-center justify-between mb-3 pl-8">
                      <h3 className="text-base font-bold text-[#5D3D46]">
                        ร้านค้า (Shop)
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('shop')}
                        className="text-xs font-bold text-[#C96B8D] hover:underline"
                      >
                        ดูทั้งหมด →
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        { label: 'อาหาร', emoji: '🥣', price: 40 },
                        { label: 'โบว์/แว่น', emoji: '🎀', price: 140 },
                        { label: 'แต่งห้อง', emoji: '🏰', price: 320 },
                        { label: 'ของเล่น', emoji: '🧶', price: 110 },
                      ].map((s, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveTab('shop')}
                          className="rounded-2xl bg-[#FFF6F9] hover:bg-[#FFE9F1] border-2 border-[#F6CBD9] p-2 text-center transition"
                        >
                          <div className="text-2xl mb-1">{s.emoji}</div>
                          <div className="text-[11px] font-bold text-[#5D3D46] truncate">
                            {s.label}
                          </div>
                          <div className="text-[10px] font-bold text-[#DF8B2B] mt-0.5">
                            ⭐ {s.price}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* My Collection Quick Switcher Card */}
                  <div className="md:col-span-4 storybook-card p-4 relative">
                    <PinkRibbonBow className="w-10 h-7 absolute -top-3.5 left-4 pointer-events-none" />
                    <div className="flex items-center justify-between mb-3 pl-8">
                      <h3 className="text-base font-bold text-[#5D3D46]">
                        สัตว์เลี้ยงของฉัน ({state.unlockedPetIds.length}/8)
                      </h3>
                      <button
                        type="button"
                        onClick={() => setActiveTab('collection')}
                        className="text-xs font-bold text-[#C96B8D] hover:underline"
                      >
                        ดูทั้งหมด →
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {PET_SPECIES.slice(0, 4).map((pet) => {
                        const unlocked = state.unlockedPetIds.includes(pet.id);
                        const isActive = state.activePetId === pet.id;
                        return (
                          <button
                            key={pet.id}
                            type="button"
                            onClick={() =>
                              unlocked
                                ? handleSelectPet(pet.id)
                                : setActiveTab('collection')
                            }
                            className={`rounded-2xl p-1.5 border-2 flex flex-col items-center transition ${
                              isActive
                                ? 'bg-[#FFE5EF] border-[#EB78A0] shadow-sm'
                                : 'bg-[#FFF8FA] border-[#F6D0DD] hover:bg-[#FFEFF5]'
                            }`}
                          >
                            {unlocked ? (
                              <PetCharacter
                                species={pet.id}
                                size={48}
                                showAuraLines={false}
                              />
                            ) : (
                              <div className="w-12 h-12 flex items-center justify-center text-[#CBA2B1]">
                                <Lock className="w-5 h-5" />
                              </div>
                            )}
                            <span className="text-[10px] font-bold text-[#5D3D46] truncate w-full text-center">
                              {pet.defaultName.split(' ')[0]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cozy Motivation Banner Card (matching bottom-right of Reference Image 1!) */}
                  <div className="md:col-span-3 storybook-card p-4 bg-gradient-to-br from-[#FFF9FB] to-[#FFE7F1] flex flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex items-center gap-1 text-xs font-bold text-[#D95F8B]">
                        <SparkleStar className="w-3.5 h-3.5" />
                        โครงงาน AI เพื่อความดี
                      </div>
                      <p className="text-sm font-bold text-[#5D3D46] mt-1 leading-snug">
                        สะสมความดีในโรงเรียน
                        <br />
                        เติมความสุขให้น้อง! ♡
                      </p>
                    </div>
                    <div className="flex items-end justify-between mt-2">
                      <button
                        type="button"
                        onClick={() => handleOpenPhotoMission()}
                        className="pink-btn px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1 relative z-10"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        ส่งภาพเลย
                      </button>
                      <SleepingCatBannerArt className="w-24 h-16 -mb-2 -mr-2" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai-scan' && (
              <AIGoodDeedModal
                initialMissionId={aiInitialMissionId}
                settings={state.settings}
                onDeedVerified={handleDeedVerified}
              />
            )}

            {activeTab === 'missions' && (
              <MissionsPanel
                completedMissionIds={state.completedMissionIds}
                verifiedDeedsCount={state.deedHistory.length}
                deedHistory={state.deedHistory}
                onStartPhotoMission={(id) => handleOpenPhotoMission(id)}
                onQuickActionMission={handleQuickActionMission}
              />
            )}

            {activeTab === 'shop' && (
              <ShopView
                points={state.points}
                foodInventory={state.foodInventory}
                ownedAccessories={state.ownedAccessories}
                ownedFurniture={state.ownedFurniture}
                ownedToys={state.ownedToys}
                onBuyItem={handleBuyItem}
              />
            )}

            {activeTab === 'collection' && (
              <CollectionView
                activePetId={state.activePetId}
                unlockedPetIds={state.unlockedPetIds}
                points={state.points}
                onSelectPet={handleSelectPet}
                onUnlockPet={handleUnlockPet}
                onUnlockAllDemo={handleUnlockAllDemo}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={state.settings}
                onUpdateSettings={(nextSettings) =>
                  setState((prev) => ({ ...prev, settings: nextSettings }))
                }
                onResetDemo={handleResetDemo}
              />
            )}
          </div>
        </div>
      </div>

      {/* Cute Scalloped Pink Gingham Footer Trim (directly inspired by Reference Image 1!) */}
      <div className="fixed bottom-0 left-0 right-0 pointer-events-none z-20">
        <div className="scallop-top h-3 w-full" />
        <div className="gingham-pink h-5 w-full border-t border-white/50" />
      </div>

      {/* MODALS */}
      {aiModalOpen && (
        <AIGoodDeedModal
          isModal
          initialMissionId={aiInitialMissionId}
          settings={state.settings}
          onClose={() => setAiModalOpen(false)}
          onDeedVerified={handleDeedVerified}
        />
      )}

      {dressUpOpen && (
        <DressUpModal
          ownedAccessories={state.ownedAccessories}
          equippedAccessory={state.equippedAccessory}
          onEquip={(acc) => {
            sfx.pop(state.settings.soundEnabled);
            setState((prev) => ({ ...prev, equippedAccessory: acc }));
          }}
          onGoToShop={() => setActiveTab('shop')}
          onClose={() => setDressUpOpen(false)}
        />
      )}

      {feedModalOpen && (
        <FeedModal
          foodInventory={state.foodInventory}
          onFeedWithItem={handleFeedWithItem}
          onOpenAIScan={() => handleOpenPhotoMission()}
          onGoToShop={() => setActiveTab('shop')}
          onClose={() => setFeedModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
