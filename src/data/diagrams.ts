import type { DiagramId, Language } from '../types/ebook';
import { diagramsPartA } from './diagramsA';
import { diagramsPartB } from './diagramsB';
import { diagramsPartAEn } from './en/diagramsAEn';
import { diagramsPartBEn } from './en/diagramsBEn';

const ALL_DIAGRAMS_HI: Partial<Record<DiagramId, () => string>> = {
  ...diagramsPartA,
  ...diagramsPartB,
};

const ALL_DIAGRAMS_EN: Partial<Record<DiagramId, () => string>> = {
  ...diagramsPartAEn,
  ...diagramsPartBEn,
};

export function renderDiagramSvg(id: DiagramId, lang: Language = 'hi'): string {
  const map = lang === 'en' ? ALL_DIAGRAMS_EN : ALL_DIAGRAMS_HI;
  const fn = map[id] ?? ALL_DIAGRAMS_HI[id];
  if (fn) {
    return fn();
  }
  const font = lang === 'en' ? 'Plus Jakarta Sans, sans-serif' : 'Noto Sans Devanagari, sans-serif';
  return `<svg viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="180" rx="12" fill="#F3EFE7" stroke="#D6CEBE"/><text x="380" y="95" text-anchor="middle" font-family="${font}" font-size="14" fill="#3D5A47">${id}</text></svg>`;
}
