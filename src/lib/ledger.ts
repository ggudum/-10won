/** 2026-11-25 00:00:00 in Korea (KST, UTC+9). */
export const START_MS = Date.UTC(2026, 10, 24, 15, 0, 0);

export const PRINCIPAL_WON = 5000;
export const DAILY_WON = 10;
export const COUNTERPARTY = "박서연";
export const START_LABEL = "2026년 11월 25일";

export const EVIDENCE_NAME = "돈빌린증거(박서연).zip";
export const EVIDENCE_BYTES = 6867820;
export const EVIDENCE_SHOTS = 10;
export const EVIDENCE_HREF = "/files/" + encodeURIComponent(EVIDENCE_NAME);

const DAY_MS = 24 * 60 * 60 * 1000;

export type LedgerSnapshot = {
  days: number;
  amount: number;
  added: number;
  msUntil: number;
  dayProgress: number;
};

export function ledgerAt(now: number): LedgerSnapshot {
  if (now <= START_MS) {
    return {
      days: 0,
      amount: PRINCIPAL_WON,
      added: 0,
      msUntil: START_MS - now || DAY_MS,
      dayProgress: 0,
    };
  }

  const elapsed = now - START_MS;
  const days = Math.floor(elapsed / DAY_MS);
  const intoDay = elapsed % DAY_MS;

  return {
    days,
    amount: PRINCIPAL_WON + days * DAILY_WON,
    added: days * DAILY_WON,
    msUntil: DAY_MS - intoDay,
    dayProgress: intoDay / DAY_MS,
  };
}

export function formatWon(value: number): string {
  return new Intl.NumberFormat("ko-KR").format(value);
}

export function formatRemain(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)}MB`;
}
