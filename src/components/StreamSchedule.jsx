import { motion } from 'framer-motion';
import { CalendarPlus, Clock, Radio } from 'lucide-react';
import { useState } from 'react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { SectionHeading } from './ui/SectionHeading';

function buildWeeklyIcs(vtuberName, days) {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${vtuberName}//Stream Schedule//EN`,
  ];

  const now = new Date();
  days.forEach((slot, idx) => {
    if (slot.isOffline) return;
    const eventDate = new Date(now);
    eventDate.setDate(now.getDate() + ((idx + 1 - now.getDay() + 7) % 7 || 7));
    const y = eventDate.getUTCFullYear();
    const m = String(eventDate.getUTCMonth() + 1).padStart(2, '0');
    const d = String(eventDate.getUTCDate()).padStart(2, '0');
    lines.push(
      'BEGIN:VEVENT',
      `UID:stream-${slot.shortDay.toLowerCase()}-${y}${m}${d}@vtuber-template`,
      `DTSTART:${y}${m}${d}T230000Z`,
      `DTEND:${y}${m}${d}T020000Z`,
      `SUMMARY:${vtuberName} — ${slot.title} (${slot.category})`,
      `DESCRIPTION:Scheduled ${slot.day} stream at ${slot.time}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function StreamSchedule() {
  const { schedule, meta } = siteContent;
  const [downloaded, setDownloaded] = useState(false);

  const handleAddToCalendar = () => {
    const ics = buildWeeklyIcs(meta.vtuberName, schedule.days);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vtuber-stream-schedule.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 4500);
  };

  return (
    <section id="schedule" tabIndex={-1} aria-labelledby="schedule-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="schedule-heading"
          eyebrow={schedule.eyebrow}
          title={schedule.heading}
          subtitle={schedule.subtitle}
        />

        {/* Timezone & Add to Calendar Bar */}
        <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-md sm:flex-row">
          <div className="flex items-center gap-2.5 text-sm text-[var(--color-text-muted)]">
            <Clock className="h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]" aria-hidden="true" />
            <span>{schedule.timezoneNote}</span>
          </div>
          <Button size="sm" onClick={handleAddToCalendar}>
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            {schedule.addToCalendarLabel}
          </Button>
        </div>

        {downloaded && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 rounded-xl border border-[var(--color-accent-cyan)]/40 bg-[var(--color-accent-cyan)]/10 px-4 py-3 text-center text-sm text-[var(--color-accent-cyan)]"
          >
            {schedule.calendarToast}
          </div>
        )}

        {/* 7-Day Schedule Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {schedule.days.map((slot, idx) => (
            <motion.div
              key={slot.day}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="flex"
            >
              <Card
                className={`flex w-full flex-col justify-between p-4 ${
                  slot.isOffline
                    ? 'opacity-75 border-dashed border-white/15'
                    : 'border-[var(--color-border)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-extrabold tracking-widest text-[var(--color-accent-cyan)] uppercase">
                      {slot.shortDay}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        slot.isOffline
                          ? 'bg-white/10 text-[var(--color-text-subtle)]'
                          : 'bg-[var(--color-accent-pink)]/15 text-[var(--color-accent-pink)]'
                      }`}
                    >
                      {!slot.isOffline && <Radio className="h-2.5 w-2.5" aria-hidden="true" />}
                      {slot.category}
                    </span>
                  </div>

                  <p className="mt-2 text-xs font-medium text-[var(--color-text-muted)]">
                    {slot.day}
                  </p>
                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-white">
                    {slot.title}
                  </h3>
                </div>

                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="text-xs font-semibold text-[var(--color-accent-purple)]">
                    {slot.time}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
