import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Download, FileArchive } from "lucide-react";
import {
  COUNTERPARTY,
  DAILY_WON,
  EVIDENCE_BYTES,
  EVIDENCE_HREF,
  EVIDENCE_NAME,
  EVIDENCE_SHOTS,
  PRINCIPAL_WON,
  START_LABEL,
  formatBytes,
  formatRemain,
  formatWon,
  ledgerAt,
} from "@/lib/ledger";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const ledger = ledgerAt(now);
  const progress = Math.min(100, Math.max(0, ledger.dayProgress * 100));

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col gap-6 px-5 py-10">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-seal">차용 원장 · {COUNTERPARTY}</p>
          <h1 className="mt-1 font-display text-5xl leading-tight">매일 10원</h1>
        </div>
        <Seal />
      </header>

      <p className="text-pretty text-base leading-relaxed text-muted">
        {START_LABEL}에 빌린 원금 {formatWon(PRINCIPAL_WON)}원. 한국 시간 00시 00분이 되면 10원이
        자동으로 더해집니다.
      </p>

      <section className="rounded-3xl border border-line bg-sheet px-6 py-7 shadow-sm">
        <p className="text-sm font-medium text-muted">지금 금액</p>
        <p className="mt-2 flex items-baseline gap-1" suppressHydrationWarning>
          <span className="font-display text-6xl leading-none tabular-nums">
            {formatWon(ledger.amount)}
          </span>
          <span className="font-display text-2xl">원</span>
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-3">
          <Stat label="지난 날" value={`${formatWon(ledger.days)}일`} />
          <Stat label="더해진 돈" value={`+${formatWon(ledger.added)}원`} />
        </dl>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="size-4 text-seal" aria-hidden="true" />
              다음 10원까지
            </span>
            <span className="tabular-nums text-muted" suppressHydrationWarning>
              {formatRemain(ledger.msUntil)}
            </span>
          </div>
          <div
            className="h-1.5 overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-label="다음 가산까지 오늘 진행"
          >
            <div
              className="h-full bg-seal motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted" suppressHydrationWarning>
            {ledger.days === 0
              ? "아직 자정을 한 번도 넘기지 않았습니다. 넘기는 순간 5,010원이 됩니다."
              : `자정을 ${formatWon(ledger.days)}번 넘겨, 하루에 ${formatWon(DAILY_WON)}원씩 더했습니다.`}
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-line bg-sheet px-6 py-6">
        <h2 className="font-display text-2xl">계산</h2>
        <ul className="mt-4 divide-y divide-line text-sm">
          <Row label="원금" value={`${formatWon(PRINCIPAL_WON)}원`} />
          <Row
            label={`${formatWon(DAILY_WON)}원 × ${formatWon(ledger.days)}일`}
            value={`+${formatWon(ledger.added)}원`}
          />
          <Row label="합계" value={`${formatWon(ledger.amount)}원`} strong />
        </ul>
      </section>

      <section className="rounded-3xl border border-line bg-sheet px-6 py-6">
        <h2 className="font-display text-2xl">증거 파일</h2>
        <div className="mt-4 flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-paper text-seal">
            <FileArchive className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium">{EVIDENCE_NAME}</p>
            <p className="mt-0.5 text-sm text-muted">
              {formatBytes(EVIDENCE_BYTES)} · 스크린샷 {EVIDENCE_SHOTS}장
            </p>
          </div>
        </div>
        <a
          href={EVIDENCE_HREF}
          download={EVIDENCE_NAME}
          className="mt-5 flex h-12 items-center justify-center gap-2 rounded-2xl bg-seal text-base font-medium text-on-seal transition-opacity hover:opacity-90"
        >
          <Download className="size-5" aria-hidden="true" />
          파일 다운로드
        </a>
      </section>

      <p className="text-sm leading-relaxed text-muted">
        금액은 기기에 저장하지 않습니다. 페이지를 켜 둔 채로 자정이 되어도, 나중에 다시 열어도 같은
        날짜 기준으로 계산됩니다.
      </p>
    </main>
  );
}

function Seal() {
  return (
    <div
      className="grid size-16 shrink-0 place-items-center rounded-full border-2 border-seal text-seal"
      aria-hidden="true"
    >
      <span className="font-display text-lg leading-none">차용</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-paper px-4 py-3">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-display text-2xl tabular-nums" suppressHydrationWarning>
        {value}
      </dd>
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <li className={`flex items-baseline justify-between gap-4 py-3 ${strong ? "font-semibold" : ""}`}>
      <span className={strong ? "text-ink" : "text-muted"}>{label}</span>
      <span className="tabular-nums" suppressHydrationWarning>
        {value}
      </span>
    </li>
  );
}
