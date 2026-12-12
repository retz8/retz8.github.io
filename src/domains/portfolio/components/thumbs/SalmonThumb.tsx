import ThumbFrame from "./ThumbFrame";
import { useLocale } from "@/lib/locale";

// The diagram's words, per language.
const TEXT = {
  en: {
    finding: "worked around locally",
    pullRequest: "Pull request · draft",
    failsWithoutFix: "fails without the fix",
    ciPasses: "CI checks pass",
    contributing: "CONTRIBUTING followed",
    file: "File when you approve",
  },
  ko: {
    finding: "로컬에서 우회 중",
    pullRequest: "Pull request · 초안",
    failsWithoutFix: "수정 없이 실패하는 테스트",
    ciPasses: "CI 통과",
    contributing: "CONTRIBUTING 준수",
    file: "승인하면 제출",
  },
};

const mono = "'Geist Mono', 'Noto Sans KR', monospace";

// Salmon: a fix worked around locally swims upstream as a draft pull request
// that is filed only once you approve it. On phones only the pull request stays.
// Drawn on the portfolio redesign canvas; markup kept as drawn.
export default function SalmonThumb() {
  const t = TEXT[useLocale()];
  const checks = [t.failsWithoutFix, t.ciPasses, t.contributing];
  return (
    <ThumbFrame tone="light" style={{ backgroundColor: "#f5f5f4", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "14px" }}>
      <div className="max-sm:hidden!" style={{ flex: "0 0 132px", padding: "10px 12px", borderRadius: "8px", background: "#ffffff", border: "1px dashed #a8a29e", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "6px", fontFamily: mono, fontSize: "10px" }}>
        <span style={{ color: "#78716c" }}>finding</span>
        <span style={{ color: "#1c1917", fontSize: "11px", lineHeight: "15px" }}>{t.finding}</span>
        <span style={{ width: "70%", height: "4px", borderRadius: "2px", background: "#e7e5e4" }} />
      </div>
      <div className="max-sm:hidden!" style={{ flex: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
        {/* The logo from retz8/salmon's assets/salmon.svg; its gradient id is
            renamed so it cannot clash with another SVG on the page. */}
        <svg role="img" aria-label="A salmon swimming upstream" width="96" height="64" viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="salmonBodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9574a" />
              <stop offset="0.55" stopColor="#f08a6c" />
              <stop offset="1" stopColor="#f9d3c2" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="#5aa9d6" strokeWidth="3" strokeLinecap="round">
            <path d="M8 138 q14 -10 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" />
            <path d="M30 152 q14 -8 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" opacity="0.6" />
          </g>
          <g transform="rotate(-18 120 80)">
            <path d="M48 80 L16 54 Q26 80 16 106 Z" fill="#c9483c" />
            <path d="M108 52 Q122 30 142 50 Z" fill="#c9483c" />
            <path d="M118 108 Q128 124 142 107 Z" fill="#e0705a" />
            <path d="M44 80 C72 42 156 40 202 74 C207 78 207 82 202 86 C156 120 72 118 44 80 Z" fill="url(#salmonBodyGrad)" stroke="#a83a30" strokeWidth="2" />
            <path d="M168 62 Q160 80 168 99" fill="none" stroke="#a83a30" strokeWidth="2" strokeLinecap="round" />
            <circle cx="184" cy="74" r="5" fill="#fff" />
            <circle cx="185" cy="74" r="2.6" fill="#2b2b2b" />
            <path d="M203 84 Q194 88 186 86" fill="none" stroke="#a83a30" strokeWidth="2" strokeLinecap="round" />
            <g fill="#8f2f27" opacity="0.55">
              <circle cx="92" cy="66" r="2" />
              <circle cx="108" cy="62" r="2" />
              <circle cx="124" cy="60" r="2" />
              <circle cx="140" cy="61" r="2" />
              <circle cx="100" cy="76" r="1.8" />
              <circle cx="118" cy="72" r="1.8" />
              <circle cx="136" cy="71" r="1.8" />
              <circle cx="152" cy="68" r="1.8" />
            </g>
          </g>
        </svg>
        <span style={{ fontFamily: mono, fontSize: "10px", color: "#57534e" }}>upstream →</span>
      </div>
      <div className="max-sm:[zoom:.82]" style={{ flex: "0 1 220px", minWidth: "0", padding: "10px 12px", borderRadius: "8px", background: "#ffffff", border: "1px solid #d6d3d1", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px", color: "#1c1917" }}>
        <span style={{ fontFamily: mono, fontSize: "10px", color: "#78716c" }}>{t.pullRequest}</span>
        {checks.map((check) => (
          <span key={check} style={{ display: "flex", gap: "7px", whiteSpace: "nowrap" }}>
            <span style={{ color: "#16a34a" }}>✓</span>
            {check}
          </span>
        ))}
        <span style={{ alignSelf: "flex-start", marginTop: "2px", padding: "3px 10px", borderRadius: "4px", background: "#1c1917", color: "#fafaf9", fontSize: "10px" }}>{t.file}</span>
      </div>
    </ThumbFrame>
  );
}
