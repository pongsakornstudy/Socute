import {
  AIAnalysisResult,
  AISettings,
  BoundingBox,
  GoodDeedMission,
  SampleDeedPhoto,
} from '../types';

/**
 * Inspects image pixels via Canvas to extract basic visual statistics
 * (brightness, green ratio, resolution) for realistic Demo AI analysis.
 */
async function inspectImageFeatures(dataUrl: string): Promise<{
  width: number;
  height: number;
  avgBrightness: number;
  greenRatio: number;
  isVeryDark: boolean;
}> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const w = 64;
        const h = 64;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({
            width: img.width || 600,
            height: img.height || 400,
            avgBrightness: 165,
            greenRatio: 0.2,
            isVeryDark: false,
          });
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;
        let totalLum = 0;
        let greenPixels = 0;
        const pixels = w * h;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          totalLum += 0.299 * r + 0.587 * g + 0.114 * b;
          if (g > r + 15 && g > b + 15) greenPixels++;
        }
        const avgBrightness = totalLum / pixels;
        resolve({
          width: img.width || 600,
          height: img.height || 400,
          avgBrightness,
          greenRatio: greenPixels / pixels,
          isVeryDark: avgBrightness < 42,
        });
      } catch {
        resolve({
          width: 600,
          height: 400,
          avgBrightness: 160,
          greenRatio: 0.2,
          isVeryDark: false,
        });
      }
    };
    img.onerror = () =>
      resolve({
        width: 600,
        height: 400,
        avgBrightness: 160,
        greenRatio: 0.2,
        isVeryDark: false,
      });
    img.src = dataUrl;
  });
}

function getDemoDetectionForMission(
  mission: GoodDeedMission,
  isNegative: boolean
): {
  objects: string[];
  boxes: BoundingBox[];
  feedback: string;
  deedName: string;
} {
  if (isNegative) {
    return {
      deedName: 'ไม่พบพฤติกรรมการทำความดีตามภารกิจ',
      objects: ['หน้าจอเกมมือถือ', 'สภาพแวดล้อมไม่ตรงภารกิจ', 'ไม่พบหลักฐานความดี'],
      boxes: [
        {
          label: 'หน้าจอเกม / บันเทิง',
          confidence: 92,
          x: 22,
          y: 23,
          w: 56,
          h: 52,
          color: '#EF5350',
        },
      ],
      feedback:
        'ระบบ AI ตรวจสอบแล้วพบว่าภาพนี้ไม่ตรงกับภารกิจทำความดีที่เลือกไว้ (ตรวจพบภาพหน้าจอเกม/ไม่พบการทำความดีในโรงเรียน) ลองถ่ายภาพการทำความดีจริงแล้วส่งใหม่อีกครั้งนะ!',
    };
  }

  switch (mission.id) {
    case 'pick-litter':
    case 'recycle-sort':
      return {
        deedName: 'การเก็บและคัดแยกขยะในโรงเรียน',
        objects: ['ขวดพลาสติก / ขยะ', 'ถังขยะรีไซเคิล', 'มือกำลังทิ้งขยะ', 'บริเวณโรงเรียน'],
        boxes: [
          {
            label: 'ถังขยะรีไซเคิล',
            confidence: 96,
            x: 60,
            y: 44,
            w: 22,
            h: 41,
            color: '#F59E0B',
          },
          {
            label: 'ขยะ / ขวดพลาสติก',
            confidence: 94,
            x: 56,
            y: 25,
            w: 14,
            h: 18,
            color: '#EC4899',
          },
          {
            label: 'พฤติกรรมเก็บขยะ',
            confidence: 91,
            x: 26,
            y: 30,
            w: 29,
            h: 20,
            color: '#10B981',
          },
        ],
        feedback:
          'ยอดเยี่ยมมาก! AI ตรวจพบการเก็บและทิ้งขยะลงถังอย่างถูกวิธี ช่วยให้โรงเรียนสะอาดน่าอยู่ขึ้นมากเลย น้องสัตว์เลี้ยงดีใจจนพร้อมกินอาหารอร่อยๆ แล้วนะ! ♡',
      };

    case 'water-plants':
      return {
        deedName: 'การดูแลและรดน้ำต้นไม้ในโรงเรียน',
        objects: ['ต้นไม้ / ดอกไม้', 'บัวรดน้ำ', 'หยดน้ำ', 'พื้นที่สีเขียวในโรงเรียน'],
        boxes: [
          {
            label: 'บัวรดน้ำ',
            confidence: 95,
            x: 45,
            y: 16,
            w: 34,
            h: 32,
            color: '#EC4899',
          },
          {
            label: 'ต้นไม้และดอกไม้',
            confidence: 97,
            x: 22,
            y: 48,
            w: 56,
            h: 38,
            color: '#10B981',
          },
        ],
        feedback:
          'น่ารักมากเลย! AI ตรวจพบการช่วยรดน้ำดูแลต้นไม้ในโรงเรียน ทำให้พื้นที่สีเขียวสดชื่นขึ้น รับแต้มและอาหารสัตว์เลี้ยงไปป้อนน้องได้เลย! 🌱✨',
      };

    case 'tidy-classroom':
    case 'help-friend':
      return {
        deedName: 'การจัดระเบียบหนังสือ / ช่วยเหลืองานในห้องเรียน',
        objects: ['ชั้นหนังสือ / โต๊ะเรียน', 'หนังสือที่จัดเรียบร้อย', 'มือกำลังจัดเก็บ', 'ห้องเรียน / ห้องสมุด'],
        boxes: [
          {
            label: 'ชั้นหนังสือเรียบร้อย',
            confidence: 95,
            x: 16,
            y: 20,
            w: 48,
            h: 58,
            color: '#8B5CF6',
          },
          {
            label: 'กำลังจัดเรียงหนังสือ',
            confidence: 92,
            x: 56,
            y: 24,
            w: 28,
            h: 34,
            color: '#EC4899',
          },
        ],
        feedback:
          'เก่งมากๆ! AI ตรวจพบความมีจิตอาสาในการจัดระเบียบหนังสือและห้องเรียน ช่วยแบ่งเบาภาระคุณครูและทำให้เพื่อนๆ ใช้งานสะดวกขึ้น รับรางวัลไปเลย! 📚♡',
      };

    case 'save-energy':
      return {
        deedName: 'การปิดไฟ-พัดลมเพื่อประหยัดพลังงาน',
        objects: ['แผงสวิตช์ไฟ OFF', 'สัญลักษณ์ประหยัดพลังงาน', 'การปิดสวิตช์', 'ห้องเรียน'],
        boxes: [
          {
            label: 'สวิตช์ไฟ/พัดลม (OFF)',
            confidence: 94,
            x: 55,
            y: 28,
            w: 27,
            h: 46,
            color: '#10B981',
          },
          {
            label: 'การปิดอุปกรณ์ไฟฟ้า',
            confidence: 90,
            x: 72,
            y: 44,
            w: 24,
            h: 24,
            color: '#EC4899',
          },
        ],
        feedback:
          'เยี่ยมยอด! AI ตรวจพบการปิดไฟและพัดลมเรียบร้อยก่อนออกจากห้องเรียน ช่วยประหยัดพลังงานและลดโลกร้อนได้จริง น้องสัตว์เลี้ยงภูมิใจมาก! 💡🌿',
      };

    default:
      return {
        deedName: mission.title,
        objects: ['กิจกรรมจิตอาสา', 'สภาพแวดล้อมโรงเรียน', 'การทำความดี'],
        boxes: [
          {
            label: 'พฤติกรรมทำความดี',
            confidence: 93,
            x: 22,
            y: 22,
            w: 56,
            h: 56,
            color: '#EC4899',
          },
        ],
        feedback:
          'ขอบคุณที่ร่วมทำความดีในโรงเรียน! AI ตรวจสอบภาพเรียบร้อยแล้ว ผ่านเกณฑ์ความถูกต้อง รับแต้มสะสมและอาหารไปดูแลน้องได้เลย! 🌸✨',
      };
  }
}

async function analyzeWithGeminiLive(
  imageDataUrl: string,
  mission: GoodDeedMission,
  caption: string,
  apiKey: string
): Promise<AIAnalysisResult> {
  const start = performance.now();

  // Extract mime type and base64 payload
  const match = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) {
    throw new Error(
      'ภาพตัวอย่าง SVG ไม่สามารถส่งตรงเข้า Gemini API ได้ กรุณาอัปโหลดรูปถ่ายจริง (JPG/PNG) เมื่อใช้โหมด Live Gemini API'
    );
  }
  const [, mimeType, base64Data] = match;

  const prompt = `คุณคือระบบ AI ตรวจจับและยืนยันการทำความดีในโรงเรียนสำหรับโครงงานคอมพิวเตอร์ของนักเรียน
ภารกิจที่นักเรียนเลือก: "${mission.title}" (${mission.description})
คำอธิบายจากนักเรียน: "${caption || 'ไม่ได้ระบุ'}"

จงวิเคราะห์ภาพนี้และตอบกลับเป็น JSON เท่านั้น (ห้ามใส่ markdown code fence) ตามรูปแบบนี้:
{
  "approved": true หรือ false,
  "confidence": ตัวเลข 0-100,
  "detectedDeed": "สรุปสิ่งที่เห็นในภาพเป็นภาษาไทยสั้นๆ",
  "detectedObjects": ["วัตถุ1", "วัตถุ2", "วัตถุ3"],
  "aiFeedback": "คำชมเชยหรือคำแนะนำภาษาไทยที่อบอุ่นน่ารักสำหรับนักเรียน 1-2 ประโยค"
}`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              {
                inlineData: {
                  mimeType,
                  data: base64Data,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json',
        },
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API Error (${res.status}): ${errText.slice(0, 140)}`);
  }

  const json = await res.json();
  const rawText: string =
    json?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const cleaned = rawText.replace(/```json|```/g, '').trim();
  const parsed = JSON.parse(cleaned);

  const approved = Boolean(parsed.approved);
  const confidence = Math.max(
    10,
    Math.min(99, Number(parsed.confidence) || (approved ? 91 : 28))
  );
  const elapsed = Math.round(performance.now() - start);

  return {
    approved,
    confidence,
    detectedDeed: parsed.detectedDeed || mission.title,
    detectedObjects: Array.isArray(parsed.detectedObjects)
      ? parsed.detectedObjects.slice(0, 5)
      : ['วัตถุจากภาพถ่าย'],
    boundingBoxes: approved
      ? [
          {
            label: parsed.detectedDeed || mission.title,
            confidence: Math.round(confidence),
            x: 16,
            y: 18,
            w: 68,
            h: 64,
            color: '#10B981',
          },
        ]
      : [
          {
            label: 'ไม่ตรงเงื่อนไขภารกิจ',
            confidence: Math.round(confidence),
            x: 18,
            y: 20,
            w: 64,
            h: 60,
            color: '#EF5350',
          },
        ],
    aiFeedback:
      parsed.aiFeedback ||
      (approved
        ? 'AI ตรวจสอบภาพจริงแล้วผ่านเกณฑ์! ขอบคุณที่ทำความดีในโรงเรียนนะ ♡'
        : 'AI ตรวจสอบแล้วภาพยังไม่ชัดเจนว่าตรงกับภารกิจ ลองถ่ายใหม่อีกครั้งนะ'),
    pointsAwarded: approved ? mission.pointsReward : 0,
    foodAwarded: approved ? Math.max(1, mission.foodReward) : 0,
    modelUsed: 'Gemini 2.5 Flash Vision (Live API)',
    processingTimeMs: elapsed,
    analysisSteps: [
      {
        step: '1. Image Encoding & Preprocessing',
        detail: 'เข้ารหัสภาพฐาน 64 และปรับแสงสำหรับการวิเคราะห์ Vision AI',
        status: 'pass',
      },
      {
        step: '2. Gemini Vision Object Detection',
        detail: `ตรวจพบ: ${(parsed.detectedObjects || []).join(', ') || 'องค์ประกอบภาพ'}`,
        status: 'pass',
      },
      {
        step: '3. Good Deed Context Verification',
        detail: approved
          ? `ตรงกับภารกิจ "${mission.title}" (${confidence}%)`
          : `ไม่ตรงกับภารกิจที่เลือก (${confidence}%)`,
        status: approved ? 'pass' : 'fail',
      },
      {
        step: '4. Reward Distribution',
        detail: approved
          ? `อนุมัติ +${mission.pointsReward} pts และ +${Math.max(1, mission.foodReward)} อาหารสัตว์เลี้ยง`
          : 'ไม่อนุมัติแต้ม — กรุณาส่งภาพที่ชัดเจนขึ้น',
        status: approved ? 'pass' : 'fail',
      },
    ],
  };
}

export async function verifyGoodDeedPhoto(params: {
  imageDataUrl: string;
  mission: GoodDeedMission;
  caption: string;
  settings: AISettings;
  sampleMeta?: SampleDeedPhoto | null;
}): Promise<AIAnalysisResult> {
  const { imageDataUrl, mission, caption, settings, sampleMeta } = params;

  // If Live Gemini Mode is enabled and user uploaded a real raster photo (not sample SVG)
  if (
    settings.mode === 'gemini' &&
    settings.geminiApiKey.trim().length > 10 &&
    !imageDataUrl.startsWith('data:image/svg+xml')
  ) {
    return analyzeWithGeminiLive(
      imageDataUrl,
      mission,
      caption,
      settings.geminiApiKey
    );
  }

  // Otherwise run our intelligent Demo AI Vision Engine
  const start = performance.now();
  const imgStats = await inspectImageFeatures(imageDataUrl);

  // Detect negative test case (either explicit negative sample OR negative keywords OR pitch-black photo)
  const lowerCaption = caption.toLowerCase();
  const negativeWords = ['เล่นเกม', 'game', 'ไม่ทำ', 'แกล้ง', 'ปลอม', 'หลอก'];
  const hasNegativeText = negativeWords.some((w) => lowerCaption.includes(w));
  const isNegative =
    sampleMeta?.isPositive === false || hasNegativeText || imgStats.isVeryDark;

  const detection = getDemoDetectionForMission(mission, isNegative);
  const confidence = isNegative
    ? Number((18 + Math.random() * 16).toFixed(1))
    : Number((91.4 + Math.random() * 6.8).toFixed(1));

  const elapsed = Math.max(820, Math.round(performance.now() - start + 980));

  return {
    approved: !isNegative,
    confidence,
    detectedDeed: detection.deedName,
    detectedObjects: detection.objects,
    boundingBoxes: detection.boxes,
    aiFeedback: imgStats.isVeryDark && sampleMeta?.isPositive !== false
      ? 'ภาพมืดเกินไปจนระบบ AI ไม่สามารถตรวจจับรายละเอียดการทำความดีได้ ลองถ่ายในที่มีแสงสว่างมากขึ้นนะ!'
      : detection.feedback,
    pointsAwarded: isNegative ? 0 : mission.pointsReward,
    foodAwarded: isNegative ? 0 : Math.max(1, mission.foodReward),
    modelUsed: 'SoCute Vision AI v1.0 (Demo Simulation)',
    processingTimeMs: elapsed,
    analysisSteps: [
      {
        step: '1. Image Preprocessing & Quality Check',
        detail: `ความละเอียด ${imgStats.width}×${imgStats.height}px • ความสว่างเฉลี่ย ${Math.round(
          imgStats.avgBrightness
        )}/255`,
        status: imgStats.isVeryDark ? 'fail' : 'pass',
      },
      {
        step: '2. Object & Action Detection (CNN/Vision)',
        detail: `ตรวจพบวัตถุ: ${detection.objects.slice(0, 3).join(', ')}`,
        status: isNegative ? 'warn' : 'pass',
      },
      {
        step: '3. School Good-Deed Classifier',
        detail: isNegative
          ? `ความเชื่อมั่น ${confidence}% (ต่ำกว่าเกณฑ์ขั้นต่ำ 75%)`
          : `ตรงกับภารกิจ "${mission.title}" • ความเชื่อมั่น ${confidence}%`,
        status: isNegative ? 'fail' : 'pass',
      },
      {
        step: '4. Pet Food & Point Reward Engine',
        detail: isNegative
          ? 'ปฏิเสธการให้แต้มเพื่อป้องกันการส่งภาพไม่ตรงเงื่อนไข'
          : `อนุมัติรางวัล +${mission.pointsReward} pts และ +${Math.max(
              1,
              mission.foodReward
            )} อาหารสัตว์เลี้ยง`,
        status: isNegative ? 'fail' : 'pass',
      },
    ],
  };
}
