import React from 'react';
import {
  Cpu,
  KeyRound,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AISettings } from '../types';
import { PinkRibbonBow } from './KawaiiDecor';

interface SettingsViewProps {
  settings: AISettings;
  onUpdateSettings: (next: AISettings) => void;
  onResetDemo: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetDemo,
}) => {
  return (
    <div className="space-y-5">
      <div className="storybook-card p-5 md:p-6 relative">
        <PinkRibbonBow className="w-12 h-9 absolute -top-4 left-6 pointer-events-none" />
        <div className="pl-2 mb-5">
          <h2 className="text-xl md:text-2xl font-bold text-[#5D3D46]">
            ⚙️ ตั้งค่าระบบ AI & โครงงาน (Settings)
          </h2>
          <p className="text-xs md:text-sm text-[#8F6976]">
            ปรับโหมดการทำงานของ AI Vision สำหรับการนำเสนอโครงงานคอมพิวเตอร์
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* AI Engine Mode Card */}
          <div className="bg-[#FFF8FA] border-2 border-[#F6CAD8] rounded-3xl p-4 space-y-4">
            <div className="flex items-center gap-2 font-bold text-[#5D3D46]">
              <Cpu className="w-5 h-5 text-[#E66B97]" />
              โหมดการตรวจจับความดีด้วย AI (AI Vision Engine)
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, mode: 'demo' })
                }
                className={`p-3.5 rounded-2xl border-2 text-left transition ${
                  settings.mode === 'demo'
                    ? 'bg-[#FFE4EE] border-[#EC79A1] shadow-sm'
                    : 'bg-white border-[#F6D3DF] hover:bg-[#FFF4F8]'
                }`}
              >
                <div className="text-sm font-bold text-[#5D3D46]">
                  ✨ Demo AI Mode (แนะนำ)
                </div>
                <p className="text-[11px] text-[#8E6876] mt-1 leading-relaxed">
                  พร้อมใช้งานทันทีไม่ต้องใช้ API Key มีภาพตัวอย่าง 5 แบบ (รวมเคสปฏิเสธ) พร้อม Bounding Box & Pipeline
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, mode: 'gemini' })
                }
                className={`p-3.5 rounded-2xl border-2 text-left transition ${
                  settings.mode === 'gemini'
                    ? 'bg-[#FFE4EE] border-[#EC79A1] shadow-sm'
                    : 'bg-white border-[#F6D3DF] hover:bg-[#FFF4F8]'
                }`}
              >
                <div className="text-sm font-bold text-[#5D3D46]">
                  🚀 Live Gemini Vision API
                </div>
                <p className="text-[11px] text-[#8E6876] mt-1 leading-relaxed">
                  เชื่อมต่อ Gemini 2.5 Flash Vision จริงเพื่อวิเคราะห์ภาพถ่ายจากกล้องหรือไฟล์จริงของนักเรียน
                </p>
              </button>
            </div>

            {settings.mode === 'gemini' && (
              <div className="bg-white border-2 border-[#F5C6D6] rounded-2xl p-3.5 space-y-2">
                <label className="text-xs font-bold text-[#6A4550] flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-[#DF6E95]" />
                  Google Gemini API Key (เก็บเฉพาะในเครื่องของคุณ)
                </label>
                <input
                  type="password"
                  value={settings.geminiApiKey}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      geminiApiKey: e.target.value,
                    })
                  }
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-2 text-sm rounded-xl bg-[#FFF9FB] border-2 border-[#F4C8D7] focus:outline-none focus:border-[#E9749D]"
                />
                <p className="text-[11px] text-[#9A7280]">
                  * หากยังไม่ได้ใส่ Key หรือใช้ภาพตัวอย่าง SVG ระบบจะสลับไปใช้ Demo AI Simulation ให้อัตโนมัติ
                </p>
              </div>
            )}
          </div>

          {/* Profile & Audio & Reset */}
          <div className="bg-[#FFF8FA] border-2 border-[#F6CAD8] rounded-3xl p-4 space-y-4">
            <div className="font-bold text-[#5D3D46]">
              🎀 ข้อมูลนักเรียนและการตั้งค่าทั่วไป
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#7A515F] mb-1">
                  ชื่อนักเรียน
                </label>
                <input
                  type="text"
                  value={settings.studentName}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      studentName: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl bg-white border-2 border-[#F5CEDB] focus:outline-none focus:border-[#E9749D]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#7A515F] mb-1">
                  โรงเรียน / ห้องเรียน
                </label>
                <input
                  type="text"
                  value={settings.schoolName}
                  onChange={(e) =>
                    onUpdateSettings({
                      ...settings,
                      schoolName: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl bg-white border-2 border-[#F5CEDB] focus:outline-none focus:border-[#E9749D]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between bg-white border-2 border-[#F6D3DF] rounded-2xl p-3">
              <div className="flex items-center gap-2.5">
                {settings.soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-[#E56D98]" />
                ) : (
                  <VolumeX className="w-5 h-5 text-[#B48A99]" />
                )}
                <div>
                  <div className="text-sm font-bold text-[#5D3D46]">
                    เสียงเอฟเฟกต์น่ารักๆ (Sound FX)
                  </div>
                  <div className="text-[11px] text-[#9A7280]">
                    เสียงเคี้ยวอาหาร เสียงปุ่มกด เสียงสแกน AI
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    soundEnabled: !settings.soundEnabled,
                  })
                }
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                  settings.soundEnabled
                    ? 'bg-[#F38BAE] text-white'
                    : 'bg-[#F2DCE4] text-[#9A7280]'
                }`}
              >
                {settings.soundEnabled ? 'เปิดอยู่' : 'ปิดเสียง'}
              </button>
            </div>

            <button
              type="button"
              onClick={onResetDemo}
              className="w-full py-2.5 rounded-2xl border-2 border-[#F3B7CA] bg-white hover:bg-[#FFF0F5] text-[#C8537C] text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-4 h-4" />
              รีเซ็ตข้อมูล Demo กลับเป็นค่าเริ่มต้น
            </button>
          </div>
        </div>
      </div>

      {/* School Computer Project AI Explainer Card (helps student present to teacher!) */}
      <div className="storybook-card p-5 md:p-6 bg-gradient-to-br from-white to-[#FFF3F8]">
        <h3 className="text-lg font-bold text-[#5D3D46] flex items-center gap-2 mb-3">
          <Sparkles className="w-5 h-5 text-[#F4A62A]" />
          แนวคิดโครงงานคอมพิวเตอร์ AI: SoCute Pet Paradise
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          {[
            {
              step: '1. Input (ถ่ายภาพความดี)',
              desc: 'นักเรียนทำความดีในโรงเรียน เช่น เก็บขยะ รดน้ำต้นไม้ ปิดไฟ แล้วถ่ายภาพส่งเข้าระบบ',
              icon: '📷',
            },
            {
              step: '2. AI Vision Analysis',
              desc: 'โมเดล Computer Vision ตรวจจับวัตถุ พฤติกรรม และคัดกรองภาพที่ไม่ตรงกับภารกิจ',
              icon: '🤖',
            },
            {
              step: '3. Gamification Reward',
              desc: 'แปลงความดีที่ผ่านการตรวจสอบเป็นแต้ม (Points) และอาหารสัตว์เลี้ยงโดยอัตโนมัติ',
              icon: '🥣',
            },
            {
              step: '4. Pet Care Motivation',
              desc: 'จูงใจให้นักเรียนทำความดีต่อเนื่องเพื่อเลี้ยงดู แต่งตัว และปลดล็อกสัตว์เลี้ยงทั้ง 8 ตัว',
              icon: '🐾',
            },
          ].map((c, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-[#F6CBD9] rounded-2xl p-3.5"
            >
              <div className="text-2xl mb-1.5">{c.icon}</div>
              <div className="font-bold text-[#5D3D46] mb-1">{c.step}</div>
              <p className="text-[#8E6876] leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
