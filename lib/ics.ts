import { createEvents, EventAttributes } from 'ics';
import { ShiftEntry } from '@/app/page';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export function generateICS(shifts: ShiftEntry[], imageName: string) {
  const events: EventAttributes[] = shifts.map((shift) => {
    const date = dayjs(shift.date.replace(/年|月|日/g, '-'), 'YYYY-MM-DD');
    const [startHour, startMin] = shift.startTime.split(':').map(Number);
    const [endHour, endMin] = shift.endTime.split(':').map(Number);
    
    const startDate = date.hour(startHour).minute(startMin).second(0);
    const endDate = date.hour(endHour).minute(endMin).second(0);

    return {
      title: 'melyで勤務',
      description: `勤務コード: ${shift.code}\n元画像: ${imageName}`,
      start: [
        startDate.year(),
        startDate.month() + 1,
        startDate.date(),
        startDate.hour(),
        startDate.minute(),
      ],
      end: [
        endDate.year(),
        endDate.month() + 1,
        endDate.date(),
        endDate.hour(),
        endDate.minute(),
      ],
      uid: `${startDate.year()}${(startDate.month() + 1).toString().padStart(2, '0')}${startDate.date().toString().padStart(2, '0')}-${shift.code}-${generateHash()}`,
      calName: 'mely勤務スケジュール',
    };
  });

  const { error, value } = createEvents(events);

  if (error) {
    console.error('ICS generation error:', error);
    alert('ICSファイルの生成に失敗しました');
    return;
  }

  // Download ICS file
  const blob = new Blob([value as string], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `mely_shift_${dayjs().format('YYYYMMDDHHmmss')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function generateHash(): string {
  return Math.random().toString(36).substring(2, 11);
}

