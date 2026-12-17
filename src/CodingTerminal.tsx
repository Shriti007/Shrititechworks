import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const code = `// Hello, world. I'm Shriti.
const developer = {
  name: 'Shriti Srivastava',
  stack: ['React', 'Node.js', 'Java'],
  passion: 'Web development + AI',
  projects: ['BuildVerse', 'ShareVault']
};

// From an idea to an experience.
console.log('Ready to build!');`;

export default function CodingTerminal() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (reduced || !playing || !visible || count >= code.length) return;
    const timer = window.setTimeout(() => setCount(n => n + 1), 28);
    return () => window.clearTimeout(timer);
  }, [count, playing, visible, reduced]);
  const shown = reduced ? code : code.slice(0, count);
  return <div ref={ref} className="coding-terminal" aria-label="Illustrative coding terminal">
    <div className="terminal-top"><span className="terminal-lights" aria-hidden="true"><i/><i/><i/></span><span>shriti / developer.js</span><span>JS</span></div>
    <div className="terminal-body" aria-hidden="true"><div className="terminal-command">❯ <span>cat developer.js</span></div><pre>{shown.split('\n').map((line, i, lines) => <span className={line.startsWith('//') ? 'terminal-comment' : 'terminal-line'} key={i}>{line}{i === lines.length - 1 && <b className="terminal-caret"/>}{i < lines.length - 1 ? '\n' : ''}</span>)}</pre></div>
    <span className="terminal-sr">{code}</span>
    <div className="terminal-footer"><span><i/> {count >= code.length || reduced ? 'Ready to build' : playing ? 'Typing code' : 'Paused'}</span><div>{!reduced && <><button type="button" onClick={() => setPlaying(p => !p)} disabled={count >= code.length}>{playing ? 'Pause' : 'Play'}</button><button type="button" onClick={() => { setCount(0); setPlaying(true); }}>Replay</button></>}</div></div>
  </div>;
}
