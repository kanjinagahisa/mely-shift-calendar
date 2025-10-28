'use client';

import { ShiftEntry } from '@/app/page';

interface PreviewScheduleProps {
  shifts: ShiftEntry[];
}

export default function PreviewSchedule({ shifts }: PreviewScheduleProps) {
  if (shifts.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded">
        画像から予定を抽出できませんでした
      </div>
    );
  }

  const activeShifts = shifts.filter(s => !s.skipped);
  const skippedCount = shifts.filter(s => s.skipped).length;

  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold mb-4">予定のプレビュー</h2>
      
      {skippedCount > 0 && (
        <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded mb-4 text-sm">
          {skippedCount}件の予定はスキップされました（休/希/過去日/隣接月）
        </div>
      )}

      {activeShifts.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 text-gray-600 px-4 py-8 text-center rounded">
          カレンダーに追加する予定がありません
        </div>
      ) : (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">日付</th>
                <th className="px-4 py-2 text-left">コード</th>
                <th className="px-4 py-2 text-left">勤務時間</th>
              </tr>
            </thead>
            <tbody>
              {shifts.map((shift, idx) => (
                <tr
                  key={idx}
                  className={`
                    border-t border-gray-100
                    ${shift.skipped ? 'bg-gray-50 text-gray-400' : 'hover:bg-gray-50'}
                  `}
                >
                  <td className="px-4 py-2">{shift.date}</td>
                  <td className="px-4 py-2">
                    {shift.code}
                    {shift.skipped && ' (スキップ)'}
                  </td>
                  <td className="px-4 py-2">
                    {shift.skipped ? '-' : `${shift.startTime} - ${shift.endTime}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div className="bg-gray-50 px-4 py-2 text-sm text-gray-600 border-t border-gray-200">
            {activeShifts.length}件の予定をカレンダーに追加します
          </div>
        </div>
      )}
    </div>
  );
}

