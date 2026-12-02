import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

interface Highlight {
  label: string;
  title: string;
  description: string;
  href: string;
}

export function PortfolioHighlights({ capstone, fcmb }: { capstone: boolean; fcmb: boolean }) {
  const reduced = useReducedMotion();
  const highlights: Highlight[] = [
    ...(capstone ? [{
      label: 'Final-year capstone', title: 'CatsoopV2',
      description: 'Live quizzes with hints grounded in course material.', href: '#project-card-catsoopv2',
    }] : []),
    ...(fcmb ? [{
      label: 'Experience', title: 'Network operations at FCMB',
      description: 'Branch telemetry and network incident reporting.', href: '#experience-card-exp-fcmb',
    }] : []),
    { label: 'Open source', title: 'GitHub activity',
      description: 'See six months of public contributions.', href: '#github-activity' },
  ];

  return <section className="mx-auto max-w-6xl px-6 sm:px-12" aria-labelledby="highlights-title">
    <h2 id="highlights-title" className="apple-headline mb-4 text-xl font-semibold">Start here</h2>
    <div className="grid gap-px overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3">
      {highlights.map((item, index) =>
        <motion.a key={item.href} href={item.href}
          initial={reduced ? false : { opacity: .7, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .2 }}
          transition={{ delay: reduced ? 0 : index * .09, duration: .4 }}
          className="group relative block bg-[#161617] p-5 pr-10 text-white outline-offset-[-4px] transition-colors hover:bg-[#1b242a] focus-visible:outline-2 focus-visible:outline-sky-300">
          <span className="text-xs text-sky-300">{item.label}</span>
          <span className="mt-1 block text-lg font-semibold leading-snug">{item.title}</span>
          <span className="mt-2 block text-sm text-[#b1b1b6]">{item.description}</span>
          <ArrowDownRight className="absolute right-4 top-5 h-4 w-4 text-sky-300 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </motion.a>
      )}
    </div>
  </section>;
}
