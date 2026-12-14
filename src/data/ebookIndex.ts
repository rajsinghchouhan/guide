import type { Chapter, Language } from '../types/ebook';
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

import { chaptersPart1En } from './en/chaptersPart1En';
import { chaptersPart2En } from './en/chaptersPart2En';
import { chaptersPart3En } from './en/chaptersPart3En';
import { chaptersPart4En } from './en/chaptersPart4En';
import { chaptersPart5En } from './en/chaptersPart5En';
import { chaptersPart6En } from './en/chaptersPart6En';
import {
  BOOK_META_EN,
  BOOK_PARTS_EN,
  CONCLUSION_SECTIONS_EN,
  DISCLAIMER_SECTIONS_EN,
  INTRODUCTION_SECTIONS_EN,
  TEMPLATE_RESOURCES_EN,
  VERIFIED_REFERENCES_EN,
} from './en/frontAndBackMatterEn';

export const ALL_CHAPTERS: Chapter[] = [
  ...chaptersPart1,
  ...chaptersPart2,
  ...chaptersPart3,
  ...chaptersPart4,
  ...chaptersPart5,
  ...chaptersPart6,
];

export const ALL_CHAPTERS_EN: Chapter[] = [
  ...chaptersPart1En,
  ...chaptersPart2En,
  ...chaptersPart3En,
  ...chaptersPart4En,
  ...chaptersPart5En,
  ...chaptersPart6En,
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

export const EBOOK_DATA_EN = {
  meta: BOOK_META_EN,
  parts: BOOK_PARTS_EN,
  introduction: INTRODUCTION_SECTIONS_EN,
  disclaimer: DISCLAIMER_SECTIONS_EN,
  chapters: ALL_CHAPTERS_EN,
  templates: TEMPLATE_RESOURCES_EN,
  conclusion: CONCLUSION_SECTIONS_EN,
  references: VERIFIED_REFERENCES_EN,
};

export type EbookDataset = typeof EBOOK_DATA;

export function getEbookData(lang: Language): EbookDataset {
  return lang === 'en' ? EBOOK_DATA_EN : EBOOK_DATA;
}

export function getChapterByNumber(num: number, lang: Language = 'hi'): Chapter | undefined {
  return getEbookData(lang).chapters.find((c) => c.number === num);
}
