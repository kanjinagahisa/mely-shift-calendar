import { createWorker } from 'tesseract.js';
import { ShiftEntry } from '@/app/page';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

const SHIFT_TIMES = {
  C: { start: '09:00', end: '18:00' },
  B: { start: '08:45', end: '17:45' },
  M: { start: '08:30', end: '17:30' },
};

const SHIFT_CODES = ['C', 'B', 'M', '休', '希'];

export async function parseShiftImage(imageData: string): Promise<ShiftEntry[]> {
  const worker = await createWorker('jpn+eng');
  try {
    const { data: { text, words } } = await worker.recognize(imageData);
    const yearMonth = extractYearMonth(text);
    if (!yearMonth) throw new Error('年月を検出できませんでした');
    const entries = parseSchedule(text, words, yearMonth.year, yearMonth.month);
    return entries;
  } finally {
    await worker.terminate();
  }
}

function extractYearMonth(text: string): { year: number; month: number } | null {
  const patterns = [/(\d{4})年(\d{1,2})月/, /令和(\d+)年(\d{1,2})月/, /平成(\d+)年(\d{1,2})月/];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      let year = parseInt(match[1]);
      const month = parseInt(match[2]);
      if (pattern === patterns[1]) year = 2018 + year - 1;
      else if (pattern === patterns[2]) year = 1988 + year - 1;
      if (year >= 2000 && year <= 2100 && month >= 1 && month <= 12) return { year, month };
    }
  }
  return null;
}

function parseSchedule(text: string, words: any[], year: number, month: number): ShiftEntry[] {
  const entries: ShiftEntry[] = [];
  const today = dayjs().tz('Asia/Tokyo').startOf('day');
  for (let day = 1; day <= 31; day++) {
    const patterns = [
      new RegExp(`^${day}(\\s|日|/|\\.)`),
      new RegExp(`^${day}$`),
      new RegExp(`\\b${day}\\b`),
    ];
    let shiftCode: string | null = null;
    for (const word of words) {
      for (const pattern of patterns) {
        if (pattern.test(word.text)) {
          for (const w of words) {
            const yDiff = Math.abs(w.bbox.y0 - word.bbox.y0);
            const xDiff = w.bbox.x0 - word.bbox.x0;
            if (yDiff < 100 && xDiff > 0 && xDiff < 500) {
              const code = normalizeShiftCode(w.text);
              if (SHIFT_CODES.includes(code)) { shiftCode = code; break; }
            }
          }
          break;
        }
      }
      if (shiftCode) break;
    }
    if (shiftCode) {
      const date = dayjs().tz('Asia/Tokyo').year(year).month(month - 1).date(day);
      if (date.isAfter(today)) {
        const isSkipped = shiftCode === '休' || shiftCode === '希';
        const times = shiftCode !== '休' && shiftCode !== '希' ? SHIFT_TIMES[shiftCode as keyof typeof SHIFT_TIMES] : null;
        entries.push({ date: date.format('YYYY年MM月DD日'), code: shiftCode, startTime: times?.start || '-', endTime: times?.end || '-', skipped: isSkipped });
      }
    }
  }
  entries.sort((a, b) => a.date.localeCompare(b.date));
  return entries;
}

function normalizeShiftCode(text: string): string {
  const trimmed = text.trim();
  const normalized = trimmed.toUpperCase().replace(/[０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0)).replace(/[Ａ-Ｚ]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));
  if (SHIFT_CODES.includes(normalized)) return normalized;
  return trimmed;
}
