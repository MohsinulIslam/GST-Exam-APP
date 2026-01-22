
import { Phase } from './types';

export const TOTAL_PAGES = 350;
export const TOTAL_DAYS = 78;
export const START_DATE = new Date('2026-01-22');
export const EXAM_DATE = new Date('2026-04-10');

export const PHASES: Phase[] = [
  { startDay: 1, endDay: 25, pagesPerDay: 14, title: "ধাপ ১: গভীর পড়াশোনা (১ম রিভিশন)" },
  { startDay: 26, endDay: 40, pagesPerDay: 24, title: "ধাপ ২: দ্রুত ঝালাই (২য় রিভিশন)" },
  { startDay: 41, endDay: 55, pagesPerDay: 24, title: "ধাপ ৩: পুনরাবৃত্তি (৩য় রিভিশন)" },
  { startDay: 56, endDay: 67, pagesPerDay: 29, title: "ধাপ ৪: মেমোরি চেক (৪র্থ রিভিশন)" },
  { startDay: 68, endDay: 78, pagesPerDay: 32, title: "ধাপ ৫: চূড়ান্ত রিভিশন (৫ম রিভিশন)" }
];

export const CONTENT_MAP: Record<number, string> = {
  1: "GST (২০২০-২৩)", 4: "SUST, MBSTU (২০১৯-২০)", 6: "HSTU, PUST (২০১৯-২০)",
  8: "IU, SUST (২০১৮-১৯)", 11: "JUST, BSMRSTU (২০১৮-১৯)", 13: "JnU, MBSTU (২০১৭-১৮)",
  17: "SUST (২০১৬-১৭)", 21: "বাকি বিশ্ববিদ্যালয় (২০১৬-১৭)"
};
