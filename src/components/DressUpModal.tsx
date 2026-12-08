import React from 'react';
import { Camera, Check, Sparkles, X } from 'lucide-react';
import { AccessoryId, ShopItem } from '../types';
import { SHOP_ITEMS } from '../data/gameData';
import { PinkRibbonBow } from './KawaiiDecor';

interface DressUpModalProps {
  ownedAccessories: AccessoryId[];
  equippedAccessory: AccessoryId;
  onEquip: (acc: AccessoryId) => void;
  onGoToShop: () => void;
  onClose: () => void;
}

export const DressUpModal: React.FC<DressUpModalProps> = ({
  ownedAccessories,
  equippedAccessory,
  onEquip,
  onGoToShop,
  onClose,
}) => {
  const accessories = SHOP_ITEMS.filter((i) => i.category === 'accessory');

  return (
    <div className="fixed inset-0 z-50 bg-[#5C3144]/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="storybook-card w-full max-w-lg p-5 relative">
        <PinkRibbonBow className="w-11 h-8 absolute -top-4 left-6 pointer-events-none" />
        <div className="flex items-center justify-between mb-4 pl-2">
          <div>
            <h3 className="text-lg font-bold text-[#5D3D46]">
              🎀 ตู้เสื้อผ้าแต่งตัวน้อง (Dress Up)
            </h3>
            <p className="text-xs text-[#916B78]">
              เลือกเครื่องประดับน่ารักๆ ใส่ให้สัตว์เลี้ยงของคุณ
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#FFF0F5] border border-[#F5C0D2] flex items-center justify-center text-[#9E5F74]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {/* Remove Accessory Option */}
          <button
            type="button"
            onClick={() => onEquip('none')}
            className={`p-3 rounded-2xl border-2 text-center transition ${
              equippedAccessory === 'none'
                ? 'bg-[#FFE5EF] border-[#EB78A0]'
                : 'bg-white border-[#F6D2DE] hover:bg-[#FFF6F9]'
            }`}
          >
            <div className="text-2xl mb-1">🚫</div>
            <div className="text-xs font-bold text-[#5D3D46]">ไม่ใส่เครื่องประดับ</div>
          </button>

          {accessories.map((item) => {
            const accId = item.accessoryId || 'none';
            const owned = ownedAccessories.includes(accId);
            const active = equippedAccessory === accId;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!owned}
                onClick={() => onEquip(accId)}
                className={`p-3 rounded-2xl border-2 text-center transition relative ${
                  active
                    ? 'bg-[#FFE5EF] border-[#EB78A0] shadow-sm'
                    : owned
                    ? 'bg-white border-[#F6D2DE] hover:bg-[#FFF6F9]'
                    : 'bg-[#FAF3F6] border-[#EED9E0] opacity-65 cursor-not-allowed'
                }`}
              >
                {active && (
                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#F38BAE] text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </span>
                )}
                <div className="text-3xl mb-1">{item.emoji}</div>
                <div className="text-xs font-bold text-[#5D3D46]">
                  {item.name}
                </div>
                <div className="text-[10px] text-[#9A717E] mt-0.5">
                  {owned ? 'พร้อมใส่' : `ซื้อในร้าน (${item.price} pts)`}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToShop();
            }}
            className="soft-action-btn px-4 py-2 rounded-full text-xs font-bold"
          >
            🛍️ ไปซื้อเครื่องประดับเพิ่ม
          </button>
          <button
            type="button"
            onClick={onClose}
            className="pink-btn px-5 py-2 rounded-full text-xs font-bold"
          >
            เสร็จสิ้น ♡
          </button>
        </div>
      </div>
    </div>
  );
};

interface FeedModalProps {
  foodInventory: Record<string, number>;
  onFeedWithItem: (item: ShopItem) => void;
  onOpenAIScan: () => void;
  onGoToShop: () => void;
  onClose: () => void;
}

export const FeedModal: React.FC<FeedModalProps> = ({
  foodInventory,
  onFeedWithItem,
  onOpenAIScan,
  onGoToShop,
  onClose,
}) => {
  const foodItems = SHOP_ITEMS.filter((i) => i.category === 'food');
  const totalFood = foodItems.reduce(
    (sum, item) => sum + (foodInventory[item.id] || 0),
    0
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#5C3144]/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="storybook-card w-full max-w-md p-5 relative">
        <PinkRibbonBow className="w-11 h-8 absolute -top-4 left-6 pointer-events-none" />
        <div className="flex items-center justify-between mb-4 pl-2">
          <div>
            <h3 className="text-lg font-bold text-[#5D3D46]">
              🥣 เลือกอาหารป้อนน้อง
            </h3>
            <p className="text-xs text-[#916B78]">
              อาหารได้จากการถ่ายรูปทำความดีในโรงเรียนให้ AI ตรวจ!
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#FFF0F5] border border-[#F5C0D2] flex items-center justify-center text-[#9E5F74]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          {foodItems.map((item) => {
            const qty = foodInventory[item.id] || 0;
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#FFF9FB] border-2 border-[#F6CAD8]"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#F5C7D7] flex items-center justify-center text-3xl shrink-0">
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[#5D3D46]">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[#8E6876]">
                    ⚡ +{item.energyBoost} พลังงาน • 🩷 +{item.happinessBoost} ความสุข
                  </div>
                  <div className="text-[11px] font-bold text-[#D85A88] mt-0.5">
                    คงเหลือ: {qty} ชิ้น
                  </div>
                </div>
                <button
                  type="button"
                  disabled={qty <= 0}
                  onClick={() => {
                    onFeedWithItem(item);
                    onClose();
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 ${
                    qty > 0
                      ? 'pink-btn'
                      : 'bg-[#F1DCE4] text-[#B38A99] cursor-not-allowed'
                  }`}
                >
                  ป้อนเลย!
                </button>
              </div>
            );
          })}
        </div>

        {totalFood === 0 && (
          <div className="mt-3 p-3 rounded-2xl bg-[#FFF3F7] border border-[#F5C0D2] text-center">
            <p className="text-xs font-bold text-[#B54B72]">
              อาหารหมดแล้ว! ไปทำความดีในโรงเรียนแล้วถ่ายรูปให้ AI ตรวจรับอาหารฟรีได้เลย ✨
            </p>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAIScan();
            }}
            className="pink-btn py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Camera className="w-3.5 h-3.5" />
            ส่งภาพความดีรับอาหาร
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToShop();
            }}
            className="soft-action-btn py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E59835]" />
            ซื้อขนมเพิ่มในร้าน
          </button>
        </div>
      </div>
    </div>
  );
};
