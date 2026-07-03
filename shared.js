'use client';
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const fmtDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const todayStr = () => fmtDate(new Date());
export const fmtNum = (n, dg = 0) => (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: dg }).replace(/,/g, ' ');
export const initials = (name) => (name || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export const UZ_MONTHS = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
export const MEMBER_COLORS = ['#2440D0','#12876F','#E8A21B','#D2402F','#C4257A','#0E7490','#7C3AED','#4D7C0F'];
export const PRIORITY = {
  low: { label: 'Past', color: 'var(--jade)' },
  medium: { label: "O'rta", color: 'var(--warn)' },
  high: { label: 'Yuqori', color: 'var(--danger)' },
};

export async function loadKV(key, fallback) {
  try {
    const r = await fetch(`/api/kv?key=${encodeURIComponent(key)}`);
    const j = await r.json();
    return j.value ?? fallback;
  } catch { return fallback; }
}
export async function saveKV(key, value) {
  await fetch('/api/kv', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, value }) });
}

export function useDebouncedSave(key, data, ready, setStatus) {
  const { useEffect, useRef } = require('react');
  const timer = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (!ready) return;
    if (first.current) { first.current = false; return; }
    if (timer.current) clearTimeout(timer.current);
    setStatus('Saqlanmoqda…');
    timer.current = setTimeout(async () => {
      try { await saveKV(key, data); setStatus('Saqlandi ✓'); setTimeout(() => setStatus(''), 1200); }
      catch { setStatus('Xatolik'); }
    }, 600);
  }, [data, ready, key, setStatus]);
}

export function Avatar({ name, color, size = 24 }) {
  return (
    <span style={{ width: size, height: size, borderRadius: '50%', background: color, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: size * 0.4, flexShrink: 0 }}>
      {initials(name)}
    </span>
  );
}
export function defaultBoard() {
  return {
    columns: [
      { id: uid(), name: 'Reja', isDone: false, color: '#2440D0' },
      { id: uid(), name: 'Jarayonda', isDone: false, color: '#E8A21B' },
      { id: uid(), name: 'Bajarildi', isDone: true, color: '#12876F' },
    ],
    members: [], tasks: [],
  };
}
