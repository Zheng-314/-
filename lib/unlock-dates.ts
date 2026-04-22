export const UNLOCK_DATES = {
  exam_end:        new Date('2026-06-08T18:00:00+08:00'),
  scores_released: new Date('2026-06-25T09:00:00+08:00'),
} as const;

export type UnlockType = keyof typeof UNLOCK_DATES;

export const UNLOCK_LABELS: Record<UnlockType, string> = {
  exam_end:        '高考结束后（2026年6月8日）',
  scores_released: '成绩公布后（约2026年6月25日）',
};

export function getUnlockDate(unlockType: UnlockType): Date {
  return UNLOCK_DATES[unlockType];
}

export function isUnlocked(unlockType: UnlockType): boolean {
  return Date.now() >= UNLOCK_DATES[unlockType].getTime();
}
