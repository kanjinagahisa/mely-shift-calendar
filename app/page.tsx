'use client';

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';
import PreviewSchedule from '@/components/PreviewSchedule';
import { parseShiftImage } from '@/lib/ocr';
import { generateICS } from '@/lib/ics';

export interface ShiftEntry {
  date: string;
  code: string;
  startTime: string;
  endTime: string;
  skipped: boolean;
}

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [shifts, setShifts] = useState<ShiftEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageProcess = async (imageData: string, fileName: string) => {
    setImage(imageData);
    setImageName(fileName);
    setLoading(true);
    setError(null);
    
    try {
      const parsed = await parseShiftImage(imageData);
      setShifts(parsed);
    } catch (err) {
      console.error('OCR Error:', err);
      setError('画像の解析に失敗しました。もう一度お試しください。');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadICS = () => {
    if (shifts.length === 0) {
      alert('カレンダーに追加する予定がありません');
      return;
    }

    const filteredShifts = shifts.filter(s => !s.skipped);
    
    generateICS(filteredShifts, imageName);
  };

  return (
    <main className="min-h-screen p-4 max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-2">mely</h1>
        <p className="text-center text-gray-600 mb-6">シフトカレンダー反映システム</p>
        
        {!image ? (
          <ImageUpload onProcess={handleImageProcess} />
        ) : (
          <div>
            <div className="mb-4">
              <div className="max-w-full rounded-lg border-2 border-gray-200 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="シフト表" className="w-full h-auto" />
              </div>
              <button
                onClick={() => {
                  setImage(null);
                  setShifts([]);
                  setError(null);
                }}
                className="mt-2 text-sm text-gray-600 hover:text-gray-800"
              >
                ← 別の画像を選択
              </button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-gray-600">画像を解析中...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            {!loading && shifts.length > 0 && (
              <>
                <PreviewSchedule shifts={shifts} />
                <button
                  onClick={handleDownloadICS}
                  className="w-full bg-primary hover:bg-opacity-90 text-white font-bold py-4 px-6 rounded-lg text-lg mt-6 shadow-md transition-all"
                >
                  カレンダーに追加 📅
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <footer className="text-center text-sm text-gray-500 mt-8">
        <p>全ての処理はお使いの端末内で実行されます</p>
        <p>画像や個人情報が外部に送信されることはありません</p>
      </footer>
    </main>
  );
}

