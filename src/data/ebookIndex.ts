import type { Chapter } from '../types/ebook';
import { chaptersPart1 } from './chaptersPart1';
import { chaptersPart2 } from './chaptersPart2';
import { chaptersPart3 } from './chaptersPart3';
import { chaptersPart4 } from './chaptersPart4';
import { chaptersPart5 } from './chaptersPart5';
import { chaptersPart6 } from './chaptersPart6';
import {
  BOOK_META,
  BOOK_PARTS,
  CONCLUSION_SECTIONS,
  DISCLAIMER_SECTIONS,
  INTRODUCTION_SECTIONS,
  TEMPLATE_RESOURCES,
  VERIFIED_REFERENCES,
} from './frontAndBackMatter';

export const ALL_CHAPTERS: Chapter[] = [
  ...chaptersPart1,
  ...chaptersPart2,
  ...chaptersPart3,
  ...chaptersPart4,
  ...chaptersPart5,
  ...chaptersPart6,
];

export const EBOOK_DATA = {
  meta: BOOK_META,
  parts: BOOK_PARTS,
  introduction: INTRODUCTION_SECTIONS,
  disclaimer: DISCLAIMER_SECTIONS,
  chapters: ALL_CHAPTERS,
  templates: TEMPLATE_RESOURCES,
  conclusion: CONCLUSION_SECTIONS,
  references: VERIFIED_REFERENCES,
};

export function getChapterByNumber(num: number): Chapter | undefined {
  return ALL_CHAPTERS.find((c) => c.number === num);
}
