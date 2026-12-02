import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, RefObject } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export function MotionText({ text, typing = false }: { text: string; typing?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });
  const reduced = useReducedMotion();
  let glyphIndex = 0;
  let dotIndex = 0;

  return <span ref={ref} className={visible && !reduced ? 'title-playing' : undefined}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {text.split(/(\s+)/).map((word, wordIndex) => /^\s+$/.test(word) ? word :
        <span key={wordIndex} className="title-word">{[...word].map((letter, index) => {
          const dotted = letter === 'i' || letter === '.';
          const delay = glyphIndex++ * 24;
          return <span key={index} className={typing ? 'title-glyph' : undefined} style={{ animationDelay: `${delay}ms` }}>
            {dotted ? <span className={letter === 'i' ? 'title-i' : 'title-period'}>
              {letter === 'i' ? 'ı' : null}
              <span className="title-dot" style={{ animationDelay: `${(typing ? delay : 0) + dotIndex++ * 65}ms` }}>
                {letter === '.' ? '.' : null}
              </span>
            </span> : letter}
          </span>;
        })}</span>)}
    </span>
  </span>;
}

export function PortraitReveal({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const [full, setFull] = useState(false);

  function reveal(event: PointerEvent<HTMLDivElement>) {
    if (reduced || full || (event.type === 'pointermove' && event.pointerType !== 'mouse' && !event.buttons)) return;
    const frame = event.currentTarget;
    const bounds = frame.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    frame.style.setProperty('--portrait-x', `${x * 100}%`);
    frame.style.setProperty('--portrait-y', `${y * 100}%`);
    frame.style.setProperty('--portrait-drift-x', `${(.5 - x) * 16}px`);
    frame.style.setProperty('--portrait-drift-y', `${(.5 - y) * 16}px`);
    frame.classList.add('portrait-peek');
  }

  const reset = () => ref.current?.classList.remove('portrait-peek');

  return <>
    <div ref={ref} id="portfolio-portrait" className={`portrait-frame h-64 sm:h-72 ${full ? 'portrait-full' : ''}`}
      onPointerDown={reveal} onPointerMove={reveal} onPointerLeave={reset}
      onPointerUp={event => { if (event.pointerType !== 'mouse') reset(); }} onPointerCancel={reset}>
      <motion.img src={src} alt={alt} className="portrait-original" fetchPriority="high"
        style={{ y: reduced ? 0 : y, scale: 1.11 }} />
      <div className="portrait-underlay" aria-hidden="true"><img src="/portrait-engraving.jpg" alt="" /></div>
    </div>
    <button type="button" className="portrait-switch" aria-controls="portfolio-portrait"
      onClick={() => { reset(); setFull(value => !value); }}>
      {full ? 'Show portrait' : 'Show engraving'}
    </button>
  </>;
}

export function PortfolioCursor() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 380, damping: 32 });
  const smoothY = useSpring(y, { stiffness: 380, damping: 32 });

  useEffect(() => {
    if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ring = ref.current;
    if (!ring) return;
    let visible = false;
    const move = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      if (!visible) {
        smoothX.jump(event.clientX);
        smoothY.jump(event.clientY);
        visible = true;
      }
      ring.classList.add('cursor-visible');
      ring.classList.toggle('cursor-active', event.target instanceof Element && !!event.target.closest('button, a, summary'));
    };
    const hide = () => { visible = false; ring.classList.remove('cursor-visible'); };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, [reduced, x, y, smoothX, smoothY]);

  return <motion.div ref={ref} className="portfolio-cursor" style={{ x: smoothX, y: smoothY }} aria-hidden="true" />;
}

export function FooterChariot() {
  const track = useRef<HTMLDivElement>(null);
  const visible = useInView(track, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  return <div ref={track} className="chariot-track" aria-hidden="true">
    {visible && !reduced && <img src="/footer-chariot.svg" alt="" className="chariot-rider" />}
  </div>;
}

export function ScrollRail({ target }: { target: RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 75%', 'end 55%'] });
  const reduced = useReducedMotion();
  return <motion.div className="experience-scroll-rail" aria-hidden="true" style={{ scaleY: reduced ? 1 : scrollYProgress }} />;
}
