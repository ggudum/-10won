import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Clock, n as FileArchive, r as Download } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DUI0x-8K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** 2026-11-25 00:00:00 in Korea (KST, UTC+9). */
var START_MS = Date.UTC(2026, 10, 24, 15, 0, 0);
var PRINCIPAL_WON = 5e3;
var COUNTERPARTY = "박서연";
var START_LABEL = "2026년 11월 25일";
var EVIDENCE_NAME = "돈빌린증거(박서연).zip";
var EVIDENCE_BYTES = 6867820;
var EVIDENCE_HREF = "/files/" + encodeURIComponent(EVIDENCE_NAME);
var DAY_MS = 864e5;
function ledgerAt(now) {
	if (now <= START_MS) return {
		days: 0,
		amount: PRINCIPAL_WON,
		added: 0,
		msUntil: START_MS - now || DAY_MS,
		dayProgress: 0
	};
	const elapsed = now - START_MS;
	const days = Math.floor(elapsed / DAY_MS);
	const intoDay = elapsed % DAY_MS;
	return {
		days,
		amount: PRINCIPAL_WON + days * 10,
		added: days * 10,
		msUntil: DAY_MS - intoDay,
		dayProgress: intoDay / DAY_MS
	};
}
function formatWon(value) {
	return new Intl.NumberFormat("ko-KR").format(value);
}
function formatRemain(ms) {
	const total = Math.max(0, Math.ceil(ms / 1e3));
	const hours = Math.floor(total / 3600);
	const minutes = Math.floor(total % 3600 / 60);
	const seconds = total % 60;
	const pad = (n) => String(n).padStart(2, "0");
	return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}
function formatBytes(bytes) {
	return `${(bytes / 1048576).toFixed(1)}MB`;
}
function Home() {
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const ledger = ledgerAt(now);
	const progress = Math.min(100, Math.max(0, ledger.dayProgress * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen w-full max-w-xl flex-col gap-6 px-5 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-medium text-seal",
					children: ["차용 원장 · ", COUNTERPARTY]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 font-display text-5xl leading-tight",
					children: "매일 10원"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seal, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-pretty text-base leading-relaxed text-muted",
				children: [
					START_LABEL,
					"에 빌린 원금 ",
					formatWon(PRINCIPAL_WON),
					"원. 한국 시간 00시 00분이 되면 10원이 자동으로 더해집니다."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-sheet px-6 py-7 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-muted",
						children: "지금 금액"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex items-baseline gap-1",
						suppressHydrationWarning: true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-6xl leading-none tabular-nums",
							children: formatWon(ledger.amount)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl",
							children: "원"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-6 grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "지난 날",
							value: `${formatWon(ledger.days)}일`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "더해진 돈",
							value: `+${formatWon(ledger.added)}원`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center justify-between gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										className: "size-4 text-seal",
										"aria-hidden": "true"
									}), "다음 10원까지"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-muted",
									suppressHydrationWarning: true,
									children: formatRemain(ledger.msUntil)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 overflow-hidden rounded-full bg-line",
								role: "progressbar",
								"aria-valuemin": 0,
								"aria-valuemax": 100,
								"aria-valuenow": Math.round(progress),
								"aria-label": "다음 가산까지 오늘 진행",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-seal motion-reduce:transition-none",
									style: { width: `${progress}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted",
								suppressHydrationWarning: true,
								children: ledger.days === 0 ? "아직 자정을 한 번도 넘기지 않았습니다. 넘기는 순간 5,010원이 됩니다." : `자정을 ${formatWon(ledger.days)}번 넘겨, 하루에 ${formatWon(10)}원씩 더했습니다.`
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-sheet px-6 py-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl",
					children: "계산"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 divide-y divide-line text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "원금",
							value: `${formatWon(PRINCIPAL_WON)}원`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: `${formatWon(10)}원 × ${formatWon(ledger.days)}일`,
							value: `+${formatWon(ledger.added)}원`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							label: "합계",
							value: `${formatWon(ledger.amount)}원`,
							strong: true
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-sheet px-6 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl",
						children: "증거 파일"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-11 shrink-0 place-items-center rounded-2xl bg-paper text-seal",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileArchive, {
								className: "size-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-medium",
								children: EVIDENCE_NAME
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-sm text-muted",
								children: [
									formatBytes(EVIDENCE_BYTES),
									" · 스크린샷 ",
									10,
									"장"
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: EVIDENCE_HREF,
						download: EVIDENCE_NAME,
						className: "mt-5 flex h-12 items-center justify-center gap-2 rounded-2xl bg-seal text-base font-medium text-on-seal transition-opacity hover:opacity-90",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "size-5",
							"aria-hidden": "true"
						}), "파일 다운로드"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-muted",
				children: "금액은 기기에 저장하지 않습니다. 페이지를 켜 둔 채로 자정이 되어도, 나중에 다시 열어도 같은 날짜 기준으로 계산됩니다."
			})
		]
	});
}
function Seal() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid size-16 shrink-0 place-items-center rounded-full border-2 border-seal text-seal",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-lg leading-none",
			children: "차용"
		})
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl bg-paper px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 font-display text-2xl tabular-nums",
			suppressHydrationWarning: true,
			children: value
		})]
	});
}
function Row({ label, value, strong }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: `flex items-baseline justify-between gap-4 py-3 ${strong ? "font-semibold" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: strong ? "text-ink" : "text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "tabular-nums",
			suppressHydrationWarning: true,
			children: value
		})]
	});
}
//#endregion
export { Home as component };
