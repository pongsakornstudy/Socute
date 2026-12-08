import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Cpu,
  ImagePlus,
  RefreshCw,
  ScanSearch,
  Sparkles,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import {
  AIAnalysisResult,
  AISettings,
  GoodDeedMission,
  SampleDeedPhoto,
} from '../types';
import {
  GOOD_DEED_MISSIONS,
  SAMPLE_DEED_PHOTOS,
  generateSamplePhotoDataUrl,
} from '../data/gameData';
import { verifyGoodDeedPhoto } from '../utils/aiVerifier';
import { PinkRibbonBow } from './KawaiiDecor';
import { sfx } from '../utils/sound';

interface AIGoodDeedModalProps {
  initialMissionId?: string;
  settings: AISettings;
  isModal?: boolean;
  onClose?: () => void;
  onDeedVerified: (payload: {
    mission: GoodDeedMission;
    imageDataUrl: string;
    caption: string;
    result: AIAnalysisResult;
  }) => void;
}

const PIPELINE_LABELS = [
  'กำลังปรับแสงและเตรียมภาพ (Image Preprocessing)...',
  'AI กำลังตรวจจับวัตถุและกิจกรรม (Object Detection)...',
  'กำลังจำแนกประเภทความดีในโรงเรียน (Good-Deed Classifier)...',
  'กำลังคำนวณคะแนนความเชื่อมั่นและแต้มอาหาร (Reward Engine)...',
];

export const AIGoodDeedModal: React.FC<AIGoodDeedModalProps> = ({
  initialMissionId,
  settings,
  isModal = false,
  onClose,
  onDeedVerified,
}) => {
  const photoMissions = GOOD_DEED_MISSIONS.filter((m) => m.requiresPhoto);
  const [selectedMissionId, setSelectedMissionId] = useState<string>(
    initialMissionId && photoMissions.some((m) => m.id === initialMissionId)
      ? initialMissionId
      : photoMissions[0].id
  );
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [activeSample, setActiveSample] = useState<SampleDeedPhoto | null>(null);
  const [caption, setCaption] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStage, setScanStage] = useState(0);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [claimed, setClaimed] = useState(false);

  // Live Camera state
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedMission =
    photoMissions.find((m) => m.id === selectedMissionId) || photoMissions[0];

  useEffect(() => {
    if (
      initialMissionId &&
      photoMissions.some((m) => m.id === initialMissionId)
    ) {
      setSelectedMissionId(initialMissionId);
    }
  }, [initialMissionId]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    setResult(null);
    setClaimed(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);
    } catch {
      setCameraError(
        'ไม่สามารถเปิดกล้องได้ (อาจไม่ได้อนุญาตสิทธิ์กล้อง หรือไม่มีกล้องในอุปกรณ์) — สามารถอัปโหลดภาพหรือเลือกภาพตัวอย่างด้านล่างแทนได้เลย!'
      );
    }
  };

  const captureFromCamera = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
      setImageDataUrl(dataUrl);
      setActiveSample(null);
      sfx.pop(settings.soundEnabled);
    }
    stopCamera();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
        setActiveSample(null);
        setResult(null);
        setClaimed(false);
        setErrorMsg(null);
        sfx.pop(settings.soundEnabled);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: SampleDeedPhoto) => {
    stopCamera();
    const url = generateSamplePhotoDataUrl(sample.sceneType);
    setImageDataUrl(url);
    setActiveSample(sample);
    setSelectedMissionId(sample.missionId);
    setCaption(sample.caption);
    setResult(null);
    setClaimed(false);
    setErrorMsg(null);
    sfx.pop(settings.soundEnabled);
  };

  const handleRunAI = async () => {
    if (!imageDataUrl) return;
    setIsScanning(true);
    setResult(null);
    setErrorMsg(null);
    setClaimed(false);
    setScanStage(0);

    // Animate through the 4 AI pipeline stages so students/teachers see how AI works!
    for (let i = 0; i < PIPELINE_LABELS.length; i++) {
      setScanStage(i);
      sfx.scanTick(settings.soundEnabled);
      await new Promise((r) => setTimeout(r, 420));
    }

    try {
      const analysis = await verifyGoodDeedPhoto({
        imageDataUrl,
        mission: selectedMission,
        caption,
        settings,
        sampleMeta: activeSample,
      });
      setResult(analysis);
      if (analysis.approved) {
        sfx.aiSuccess(settings.soundEnabled);
      } else {
        sfx.aiReject(settings.soundEnabled);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการวิเคราะห์ภาพ'
      );
      sfx.aiReject(settings.soundEnabled);
    } finally {
      setIsScanning(false);
    }
  };

  const handleClaimReward = () => {
    if (!result || !imageDataUrl || claimed) return;
    setClaimed(true);
    sfx.buy(settings.soundEnabled);
    onDeedVerified({
      mission: selectedMission,
      imageDataUrl,
      caption: caption || selectedMission.title,
      result,
    });
    if (isModal && onClose) {
      setTimeout(() => onClose(), 550);
    }
  };

  const resetAll = () => {
    setImageDataUrl(null);
    setActiveSample(null);
    setResult(null);
    setCaption('');
    setErrorMsg(null);
    setClaimed(false);
  };

  const content = (
    <div className="storybook-card relative p-5 md:p-6">
      <PinkRibbonBow className="w-12 h-9 absolute -top-4 left-6 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pl-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFE6F0] text-[#D85A88] border border-[#F7B9CE]">
              <Cpu className="w-3.5 h-3.5" />
              {settings.mode === 'gemini' && settings.geminiApiKey
                ? 'Gemini Vision API (Live)'
                : 'AI Vision Good-Deed Scanner (Demo)'}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-[#5D3D46] mt-1.5 flex items-center gap-2">
            📸 ส่งภาพทำความดีในโรงเรียนให้ AI ตรวจรับอาหาร
          </h2>
          <p className="text-sm text-[#8F6976]">
            ถ่ายรูปหรืออัปโหลดภาพความดีที่โรงเรียน ระบบ AI จะตรวจสอบและเปลี่ยนเป็นแต้ม + อาหารให้สัตว์เลี้ยงทันที!
          </p>
        </div>

        {isModal && onClose && (
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-[#FFF0F5] border-2 border-[#F5C0D2] flex items-center justify-center text-[#9E5F74] hover:bg-[#FFE1EC] transition"
            aria-label="ปิดหน้าต่าง"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Mission Selection & Photo Input */}
        <div className="lg:col-span-7 space-y-4">
          {/* Mission selector */}
          <div className="bg-[#FFF7FA] border-2 border-[#F7D0DD] rounded-2xl p-3.5">
            <label className="block text-sm font-bold text-[#6A4550] mb-2">
              1. เลือกภารกิจความดีที่ทำในโรงเรียน
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {photoMissions.map((m) => {
                const active = m.id === selectedMissionId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setSelectedMissionId(m.id);
                      setResult(null);
                      setClaimed(false);
                      sfx.pop(settings.soundEnabled);
                    }}
                    className={`text-left px-3 py-2.5 rounded-xl border-2 transition flex items-center gap-2.5 ${
                      active
                        ? 'bg-[#FFE4EE] border-[#F08CAE] shadow-sm'
                        : 'bg-white border-[#F6D6E1] hover:bg-[#FFF3F7]'
                    }`}
                  >
                    <span className="text-xl shrink-0">{m.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[#5D3D46] truncate">
                        {m.title}
                      </div>
                      <div className="text-[11px] font-semibold text-[#D66B8F]">
                        +{m.pointsReward} pts • +{m.foodReward} อาหาร 🥣
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Photo Preview / Camera / Upload Box */}
          <div className="bg-[#FFF7FA] border-2 border-[#F7D0DD] rounded-2xl p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="text-sm font-bold text-[#6A4550]">
                2. ถ่ายรูปหรืออัปโหลดภาพความดี
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="soft-action-btn text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  เลือกไฟล์ภาพ
                </button>
                <button
                  type="button"
                  onClick={cameraOpen ? stopCamera : startCamera}
                  className="soft-action-btn text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  {cameraOpen ? 'ปิดกล้อง' : 'เปิดกล้อง'}
                </button>
                {imageDataUrl && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="text-xs font-semibold text-[#A57584] hover:text-[#D85A88] px-2 py-1"
                  >
                    ล้างภาพ
                  </button>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {cameraError && (
              <div className="mb-2.5 text-xs bg-[#FFF0F0] border border-[#F5B7B7] text-[#B84545] rounded-xl px-3 py-2">
                {cameraError}
              </div>
            )}

            {/* Viewport */}
            <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFF1F6] to-[#FFE4EE] border-2 border-dashed border-[#F3B6CA] flex items-center justify-center">
              {cameraOpen ? (
                <div className="relative w-full h-full bg-black">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={captureFromCamera}
                    className="pink-btn absolute bottom-3 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2"
                  >
                    <Camera className="w-4 h-4" />
                    กดถ่ายภาพนี้!
                  </button>
                </div>
              ) : imageDataUrl ? (
                <div className="relative w-full h-full">
                  <img
                    src={imageDataUrl}
                    alt="Good deed preview"
                    className="w-full h-full object-cover"
                  />

                  {/* Scanning Laser Overlay */}
                  {isScanning && (
                    <div className="absolute inset-0 bg-[#3B1E2A]/35 backdrop-blur-[1px]">
                      <div className="animate-scan-beam absolute left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#FF7EB3] to-transparent shadow-[0_0_18px_4px_#FF7EB3]" />
                      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-25 pointer-events-none">
                        {Array.from({ length: 24 }).map((_, i) => (
                          <div key={i} className="border border-white/40" />
                        ))}
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 bg-white/95 rounded-xl px-3.5 py-2.5 border-2 border-[#F5B4CA] shadow-lg">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#D85A88]">
                          <ScanSearch className="w-4 h-4 animate-spin" />
                          <span>{PIPELINE_LABELS[scanStage]}</span>
                        </div>
                        <div className="w-full h-2 bg-[#FFE6F0] rounded-full mt-1.5 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#FF8EB7] to-[#F4B942] transition-all duration-300"
                            style={{
                              width: `${((scanStage + 1) / PIPELINE_LABELS.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* AI Detected Bounding Boxes Overlay */}
                  {!isScanning &&
                    result &&
                    result.boundingBoxes.map((box, idx) => (
                      <div
                        key={idx}
                        className="absolute rounded-xl pointer-events-none transition-all duration-500"
                        style={{
                          left: `${box.x}%`,
                          top: `${box.y}%`,
                          width: `${box.w}%`,
                          height: `${box.h}%`,
                          border: `3px solid ${box.color}`,
                          boxShadow: `0 0 0 2px rgba(255,255,255,0.75) inset`,
                        }}
                      >
                        <span
                          className="absolute -top-6 left-0 px-2 py-0.5 rounded-full text-[11px] font-bold text-white whitespace-nowrap shadow"
                          style={{ backgroundColor: box.color }}
                        >
                          {box.label} {box.confidence}%
                        </span>
                      </div>
                    ))}
                </div>
              ) : (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="text-center p-6 cursor-pointer hover:scale-[1.02] transition"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-white border-2 border-[#F6C4D4] flex items-center justify-center text-[#EE7FA6] mb-3 shadow-sm">
                    <ImagePlus className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-bold text-[#6A4550]">
                    คลิกเพื่ออัปโหลดภาพความดี หรือเปิดกล้องถ่ายรูป
                  </p>
                  <p className="text-xs text-[#9C7380] mt-1">
                    รองรับไฟล์ JPG, PNG หรือเลือก "ภาพตัวอย่าง Demo" ด้านล่างเพื่อทดสอบทันที!
                  </p>
                </div>
              )}
            </div>

            {/* Optional Caption */}
            <div className="mt-3">
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="เขียนเล่าความดีสั้นๆ (เช่น เก็บขวดน้ำหน้าอาคาร 2 ทิ้งลงถังรีไซเคิล)..."
                className="w-full px-3.5 py-2 text-sm rounded-xl bg-white border-2 border-[#F5CEDB] focus:outline-none focus:border-[#EE82A7] text-[#5D3D46] placeholder:text-[#BA96A3]"
              />
            </div>
          </div>

          {/* 1-Click Sample School Photos for Easy Demo Presentation! */}
          <div className="bg-[#FFF9FB] border-2 border-[#F7D4DF] rounded-2xl p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#7C5160] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F4A62A]" />
                ภาพตัวอย่างสำหรับทดสอบ Demo (กด 1 คลิกเพื่อลองให้ AI สแกน!)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {SAMPLE_DEED_PHOTOS.map((s) => {
                const isSelected = activeSample?.id === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSelectSample(s)}
                    className={`group rounded-xl p-1.5 border-2 text-left transition ${
                      isSelected
                        ? 'bg-[#FFE5EF] border-[#EC79A1] shadow-sm scale-[1.02]'
                        : 'bg-white border-[#F6D7E1] hover:border-[#F0A4BF]'
                    }`}
                  >
                    <img
                      src={generateSamplePhotoDataUrl(s.sceneType)}
                      alt={s.title}
                      className="w-full aspect-[3/2] object-cover rounded-lg mb-1"
                    />
                    <div className="text-[10px] font-bold text-[#5D3D46] leading-tight line-clamp-2">
                      {s.title}
                    </div>
                    <span
                      className={`inline-block mt-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        s.isPositive
                          ? 'bg-[#E5F7E7] text-[#358546]'
                          : 'bg-[#FFE6E6] text-[#C94444]'
                      }`}
                    >
                      {s.badgeText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: AI Verification Action & Detailed Explainable AI Report */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Scan Trigger Card */}
          <div className="bg-gradient-to-b from-[#FFF5F9] to-[#FFEAF2] border-2 border-[#F6C4D5] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-[#5D3D46]">
                3. ให้ AI วิเคราะห์และตรวจสอบภาพ
              </span>
              <span className="text-xs font-bold text-[#D9638D]">
                +{selectedMission.pointsReward} pts • +{selectedMission.foodReward} 🥣
              </span>
            </div>

            <button
              type="button"
              disabled={!imageDataUrl || isScanning}
              onClick={handleRunAI}
              className={`w-full py-3 rounded-2xl text-base font-bold flex items-center justify-center gap-2 transition ${
                !imageDataUrl || isScanning
                  ? 'bg-[#F3D5E0] text-[#B58999] cursor-not-allowed border-2 border-[#EBC5D3]'
                  : 'pink-btn'
              }`}
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  AI กำลังวิเคราะห์ภาพ...
                </>
              ) : (
                <>
                  <ScanSearch className="w-5 h-5" />
                  เริ่มสแกนตรวจความดีด้วย AI ✨
                </>
              )}
            </button>

            {errorMsg && (
              <div className="mt-3 p-3 rounded-xl bg-[#FFF0F0] border border-[#F5B7B7] text-xs text-[#B84545]">
                {errorMsg}
              </div>
            )}
          </div>

          {/* AI Result Report Panel */}
          <div className="flex-1 bg-white border-2 border-[#F7D0DD] rounded-2xl p-4 flex flex-col justify-between">
            {!result ? (
              <div className="my-auto text-center py-6 px-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF2F7] border-2 border-[#F7CAD9] flex items-center justify-center mb-3 text-3xl">
                  🤖
                </div>
                <h3 className="text-base font-bold text-[#5D3D46]">
                  พร้อมวิเคราะห์ภาพด้วย AI Vision
                </h3>
                <p className="text-xs text-[#926D7A] mt-1.5 leading-relaxed">
                  เลือกภาพความดีทางด้านซ้าย (หรือกดภาพตัวอย่าง Demo 1 คลิก) แล้วกด{' '}
                  <b>"เริ่มสแกนตรวจความดีด้วย AI"</b> เพื่อดูผลการจำแนกวัตถุ คะแนนความเชื่อมั่น และรับอาหารไปให้น้อง!
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-left text-[11px]">
                  <div className="bg-[#FFF8FA] border border-[#F6D7E1] rounded-xl p-2.5">
                    <div className="font-bold text-[#D9638D]">🔍 Object Detection</div>
                    <div className="text-[#8E6976]">ตรวจจับวัตถุพร้อมกรอบ Bounding Box</div>
                  </div>
                  <div className="bg-[#FFF8FA] border border-[#F6D7E1] rounded-xl p-2.5">
                    <div className="font-bold text-[#D9638D]">🛡️ Anti-Fake Check</div>
                    <div className="text-[#8E6976]">คัดกรองภาพที่ไม่ตรงกับภารกิจความดี</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                {/* Verdict Banner */}
                <div
                  className={`rounded-2xl p-3.5 border-2 flex items-start gap-3 ${
                    result.approved
                      ? 'bg-[#F0FBF2] border-[#A7E0B1]'
                      : 'bg-[#FFF2F2] border-[#F5B4B4]'
                  }`}
                >
                  {result.approved ? (
                    <CheckCircle2 className="w-7 h-7 text-[#379B4C] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-7 h-7 text-[#D94B4B] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-sm font-bold ${
                        result.approved ? 'text-[#2B7A3C]' : 'text-[#B53737]'
                      }`}
                    >
                      {result.approved
                        ? 'ผ่านการตรวจสอบความดี! 🎉'
                        : 'ไม่ผ่านการตรวจสอบ ✗'}
                    </div>
                    <div className="text-xs font-semibold text-[#5D3D46] mt-0.5">
                      {result.detectedDeed}
                    </div>
                    <div className="text-[11px] text-[#7D5E69] mt-1 leading-relaxed">
                      {result.aiFeedback}
                    </div>
                  </div>
                </div>

                {/* Confidence Bar */}
                <div className="bg-[#FFF8FA] border border-[#F5D3DF] rounded-xl p-3">
                  <div className="flex items-center justify-between text-xs font-bold mb-1">
                    <span className="text-[#6E4956]">ความเชื่อมั่นของ AI (Confidence)</span>
                    <span
                      className={
                        result.approved ? 'text-[#2E8B44]' : 'text-[#D64545]'
                      }
                    >
                      {result.confidence}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-[#FFE8F0] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        result.approved
                          ? 'bg-gradient-to-r from-[#6DD58C] to-[#34A853]'
                          : 'bg-gradient-to-r from-[#FF8A80] to-[#E53935]'
                      }`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {result.detectedObjects.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#F4C7D7] text-[#7E4F60]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Explainable AI 4-Step Pipeline Log */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-[#8E6574] flex items-center justify-between">
                    <span>กระบวนการวิเคราะห์ AI Pipeline</span>
                    <span>{result.processingTimeMs} ms</span>
                  </div>
                  {result.analysisSteps.map((st, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-[11px] bg-[#FFFBFD] border border-[#F8DCE5] rounded-lg px-2.5 py-1.5"
                    >
                      <span className="mt-0.5">
                        {st.status === 'pass'
                          ? '✅'
                          : st.status === 'warn'
                          ? '⚠️'
                          : '❌'}
                      </span>
                      <div>
                        <div className="font-bold text-[#5D3D46]">{st.step}</div>
                        <div className="text-[#8E6B77]">{st.detail}</div>
                      </div>
                    </div>
                  ))}
                  <div className="text-[10px] text-[#AD8895] text-right">
                    Engine: {result.modelUsed}
                  </div>
                </div>

                {/* Claim Reward Button */}
                {result.approved ? (
                  <button
                    type="button"
                    disabled={claimed}
                    onClick={handleClaimReward}
                    className={`w-full py-3 rounded-2xl text-sm font-bold transition flex items-center justify-center gap-2 ${
                      claimed
                        ? 'bg-[#DDF5E2] text-[#2F8544] border-2 border-[#9ADBA8]'
                        : 'pink-btn'
                    }`}
                  >
                    {claimed ? (
                      <>✅ รับรางวัลเรียบร้อยแล้ว!</>
                    ) : (
                      <>
                        🎁 รับ +{result.pointsAwarded} pts & +{result.foodAwarded} อาหารไปให้น้อง!
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="soft-action-btn w-full py-2.5 rounded-2xl text-sm font-bold"
                  >
                    🔄 ลองส่งภาพความดีใหม่อีกครั้ง
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-[#5C3144]/40 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto">
        <div className="w-full max-w-5xl my-auto max-h-[92vh] overflow-y-auto rounded-[28px]">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
