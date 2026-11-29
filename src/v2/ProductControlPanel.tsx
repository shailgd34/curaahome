import { useEffect, useState } from 'react';
import { modes, storyHeight, storyWidth } from './productStoryV2.data';

const litSegments = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];
const segmentPaths = {
  a: 'M4 1H16L18 3L16 5H4L2 3Z',
  b: 'M18 4L20 6V15L18 17L16 15V6Z',
  c: 'M18 18L20 20V29L18 31L16 29V20Z',
  d: 'M4 30H16L18 32L16 34H4L2 32Z',
  e: 'M2 18L4 20V29L2 31L0 29V20Z',
  f: 'M2 4L4 6V15L2 17L0 15V6Z',
  g: 'M4 15H16L18 17L16 19H4L2 17Z',
};

export function ProductControlPanel({ onModeChange }: { onModeChange: (mode: number | null) => void }) {
  const [preview, setPreview] = useState<number | null>(null);
  const [run, setRun] = useState<{ mode: number; start: number } | null>(null);
  const [now, setNow] = useState(0);
  const pulse = run?.mode === 2;
  const runEnd = run ? run.start + modes[run.mode].duration * 1000 : 0;
  const seconds = pulse ? Math.floor((now - run.start) / 1000) % 100 : Math.max(0, Math.ceil((runEnd - now) / 1000));
  const active = pulse || seconds > 0;
  const mode = preview ?? (active ? run?.mode ?? null : null);

  useEffect(() => {
    onModeChange(mode);
  }, [mode, onModeChange]);

  useEffect(() => () => onModeChange(null), [onModeChange]);

  useEffect(() => {
    if (!active) return;
    const interval = window.setInterval(() => setNow(Date.now()), 125);
    return () => window.clearInterval(interval);
  }, [active]);

  const start = (mode: number) => {
    const time = Date.now();
    setNow(time);
    setRun({ mode, start: time });
  };

  const stopPulse = () => {
    setRun(current => current?.mode === 2 ? null : current);
  };

  return (
    <div className="cps-panel">
      <div className="cps-led" data-seconds={seconds} role="img" aria-label={`${seconds} seconds ${pulse ? 'elapsed' : 'remaining'}`}>
        <svg viewBox="0 0 46 36" aria-hidden="true">
          {Array.from(String(seconds).padStart(2, '0'), (digit, index) => (
            <g key={index} transform={`translate(${index * 25 + 1} 1)`}>
              {Object.entries(segmentPaths).map(([segment, d]) => (
                <path key={segment} d={d} data-lit={litSegments[Number(digit)].includes(segment)} />
              ))}
            </g>
          ))}
        </svg>
      </div>
      {modes.map(({ name, duration, x, y }, index) => (
        <button
          key={name}
          type="button"
          className="cps-panel-button"
          style={{ left: `${x / storyWidth * 100}%`, top: `${y / storyHeight * 100}%` }}
          aria-label={duration ? `${name}, ${duration} seconds` : 'Pulse Blend, press and hold'}
          aria-pressed={active && run?.mode === index}
          onPointerEnter={() => setPreview(index)}
          onPointerLeave={() => setPreview(null)}
          onFocus={() => setPreview(index)}
          onClick={() => {
            if (index === 2) return;
            if (active && (index === 0 || run?.mode === index)) setRun(null);
            else start(index);
          }}
          onPointerDown={event => {
            if (index !== 2 || !event.isPrimary || event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            start(index);
          }}
          onLostPointerCapture={index === 2 ? stopPulse : undefined}
          onPointerUp={index === 2 ? stopPulse : undefined}
          onPointerCancel={index === 2 ? stopPulse : undefined}
          onKeyDown={event => {
            if (index !== 2 || ![' ', 'Enter'].includes(event.key)) return;
            event.preventDefault();
            if (!event.repeat) start(index);
          }}
          onKeyUp={event => {
            if (index === 2 && [' ', 'Enter'].includes(event.key)) stopPulse();
          }}
          onBlur={() => {
            setPreview(null);
            if (index === 2) stopPulse();
          }}
        />
      ))}
      <span className="sr-only" role="status">{active && run ? `${modes[run.mode].name} running` : 'Demo idle'}</span>
    </div>
  );
}

