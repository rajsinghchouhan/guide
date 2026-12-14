import type { DiagramId } from '../types/ebook';
import { diagramsPartA } from './diagramsA';
import { diagramsPartB } from './diagramsB';

const ALL_DIAGRAMS: Partial<Record<DiagramId, () => string>> = {
  ...diagramsPartA,
  ...diagramsPartB,
};

export function renderDiagramSvg(id: DiagramId): string {
  const fn = ALL_DIAGRAMS[id];
  if (fn) {
    return fn();
  }
  return `<svg viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="180" rx="12" fill="#F3EFE7" stroke="#D6CEBE"/><text x="380" y="95" text-anchor="middle" font-family="Noto Sans Devanagari, sans-serif" font-size="14" fill="#3D5A47">${id}</text></svg>`;
}
