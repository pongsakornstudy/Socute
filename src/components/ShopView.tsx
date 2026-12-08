import React, { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { AccessoryId, FurnitureId, ShopItem } from '../types';
import { SHOP_ITEMS } from '../data/gameData';
import { GoldStarCoin, PinkRibbonBow } from './KawaiiDecor';

interface ShopViewProps {
  points: number;
  foodInventory: Record<string, number>;
  ownedAccessories: AccessoryId[];
  ownedFurniture: FurnitureId[];
  ownedToys: string[];
  onBuyItem: (item: ShopItem) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  points,
  foodInventory,
  ownedAccessories,
  ownedFurniture,
  ownedToys,
  onBuyItem,
}) => {
  const [category, setCategory] = useState<
    'all' | 'food' | 'accessory' | 'furniture' | 'toy'
  >('all');

  const items =
    category === 'all'
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((i) => i.category === category);

  const isOwnedNonConsumable = (item: ShopItem) => {
    if (item.category === 'accessory' && item.accessoryId) {
      return ownedAccessories.includes(item.accessoryId);
    }
    if (item.category === 'furniture' && item.furnitureId) {
      return ownedFurniture.includes(item.furnitureId);
    }
    if (item.category === 'toy') {
      return ownedToys.includes(item.id);
    }
    return false;
  };

  return (
    <div className="storybook-card p-5 md:p-6 relative">
      <PinkRibbonBow className="w-12 h-9 absolute -top-4 left-6 pointer-events-none" />

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pl-2">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-[#5D3D46] flex items-center gap-2">
            🛍️ ร้านค้า Pet Paradise Shop
          </h2>
          <p className="text-xs md:text-sm text-[#8F6976]">
            นำแต้มจากการทำความดีในโรงเรียนมาซื้อขนม อาหาร เครื่องประดับ และของแต่งห้องให้น้อง!
          </p>
        </div>
        <div className="storybook-pill px-4 py-1.5 rounded-full flex items-center gap-2">
          <GoldStarCoin className="w-6 h-6" />
          <span className="font-display font-bold text-base text-[#5D3D46]">
            {points.toLocaleString()} pts
          </span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {(
          [
            { id: 'all', label: '✨ ทั้งหมด' },
            { id: 'food', label: '🥣 อาหาร & ขนม' },
            { id: 'accessory', label: '🎀 เครื่องประดับ' },
            { id: 'furniture', label: '🛋️ เฟอร์นิเจอร์ห้อง' },
            { id: 'toy', label: '🧶 ของเล่น' },
          ] as const
        ).map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold border-2 transition ${
              category === c.id
                ? 'bg-[#F38BAE] text-white border-[#E47198] shadow-sm'
                : 'bg-[#FFF5F9] text-[#7D5361] border-[#F6CBD9] hover:bg-[#FFE8F1]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Shop Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map((item) => {
          const owned = isOwnedNonConsumable(item);
          const count =
            item.category === 'food' ? foodInventory[item.id] || 0 : 0;
          const canAfford = points >= item.price;

          return (
            <div
              key={item.id}
              className="bg-white border-2 border-[#F6CAD8] rounded-3xl p-4 flex flex-col justify-between hover:border-[#EE96B5] hover:shadow-md transition"
            >
              <div>
                <div className="relative h-24 rounded-2xl bg-gradient-to-br from-[#FFF5F9] to-[#FFE7F0] border border-[#F7D2DF] flex items-center justify-center text-5xl mb-3">
                  <span>{item.emoji}</span>
                  {item.category === 'food' && count > 0 && (
                    <span className="absolute top-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#D65D88] border border-[#F4C2D3]">
                      มี {count} ชิ้น
                    </span>
                  )}
                  {owned && (
                    <span className="absolute top-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#E6F8E9] text-[#2F8544] border border-[#A3DBA8] flex items-center gap-0.5">
                      <Check className="w-3 h-3" /> มีแล้ว
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-[#5D3D46]">
                  {item.name}
                </h3>
                <p className="text-[11px] text-[#9A7280] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F8DCE5] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 font-display font-bold text-sm text-[#6B434F]">
                  <GoldStarCoin className="w-5 h-5" />
                  {item.price === 0 ? 'ฟรี' : `${item.price} pts`}
                </div>

                {owned ? (
                  <span className="text-xs font-bold text-[#469A58] bg-[#EDF9EF] px-3 py-1.5 rounded-full border border-[#B2E2BB]">
                    เป็นเจ้าของแล้ว ✓
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onBuyItem(item)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition ${
                      canAfford
                        ? 'pink-btn'
                        : 'bg-[#F3DDE5] text-[#B48A99] cursor-not-allowed border border-[#E8C8D4]'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    {canAfford ? 'ซื้อเลย' : 'แต้มไม่พอ'}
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
