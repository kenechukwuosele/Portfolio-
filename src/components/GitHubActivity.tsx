import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const snapshot = {
  levels: '00000100000100000010000000000000000001000000000000100000000000000000000000000010110420000000000000000111100000000000000000000000000000000000000000000000000000000000000000000001110010',
  from: '2026-06-04',
  to: '2026-12-02',
};
const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export function GitHubActivity() {
  const [calendar, setCalendar] = useState(snapshot);
  const reduced = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github-activity', { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error('Calendar unavailable');
      return response.json();
    }).then(({ levels, from, to }) => {
      if (typeof levels === 'string' && /^[0-4]{182}$/.test(levels) &&
          /^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to) &&
          Number.isFinite(Date.parse(from)) && Number.isFinite(Date.parse(to))) {
        setCalendar({ levels, from, to });
      }
    }).catch(() => {
      // Keep the dated snapshot when the live calendar is unavailable.
    });
    return () => controller.abort();
  }, []);

  const activeDays = [...calendar.levels].filter(level => level !== '0').length;
  return <section id="github-activity" className="px-6 sm:px-12 pb-14 max-w-6xl mx-auto" aria-labelledby="github-activity-title">
    <motion.div initial={reduced ? false : { opacity: .55, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .2 }} transition={{ duration: .6 }}
      className="rounded-[28px] border border-white/[0.08] bg-[#161617] p-6 sm:p-8">
      <h2 id="github-activity-title" className="apple-headline text-3xl font-bold text-white">GitHub activity</h2>
      <p className="apple-body mt-2">{activeDays} active days from {dateFormat.format(new Date(calendar.from))} to {dateFormat.format(new Date(calendar.to))}. Includes public commits and other GitHub contributions.</p>
      <div className="contribution-grid mt-5" aria-hidden="true">
        {[...calendar.levels].map((level, index) => <span key={index} data-level={level} />)}
      </div>
      <a className="mt-5 inline-block text-sky-300 hover:text-white" href="https://github.com/kenechukwuosele#contributions">View calendar on GitHub</a>
    </motion.div>
  </section>;
}
