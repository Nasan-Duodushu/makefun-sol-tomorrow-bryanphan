// SOL Tomorrow: The Sharpest One-Line Call (u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4)
// Written 2026-12-09 ~23:55 CST, in-session, for the Dec 10 call.
//
// Market facts at build time (Finnhub + Gate/CoinCentral/CryptoDaily/InvestingLive, Dec 9):
// - SOL $62.86 at 15:55 UTC, +6.34% on the day; open $59.10, high $63.27, low $58.60.
// - Dec 8 closed $59.70 off a $58.58 low; three-year low $52.10 just behind us.
// - 4h resistance sits at ~$63.00; first daily resistance $67, support $52.
// - US spot Solana funds bled $134.8M over six straight weeks (Oct 26-Dec 7);
//   XRP funds have now passed them in net assets.
// - Tomorrow (Dec 10, 8:30 AM ET) brings the November CPI print plus jobless
//   claims — the one scheduled catalyst that decides whether the bounce holds.
// - The field clusters on the soft-CPI bull case ($64-$65, perp shorts covering).
//   This entry takes the contrarian side: a hot print ends cut hopes, and the
//   funds that have been selling for six weeks use the $63 rejection to exit,
//   dragging SOL back to just above the Dec 8 low.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "SOL closes Dec 10 at $58.90 as a hot November CPI print kills cut hopes and the funds behind six weeks of $134.8M outflows sell into the $63 rejection.";

function gate(text: string): string {
  const lines = text.split("\n").filter((line) => line.length > 0);
  if (lines.length !== 1) throw new Error(`expected one sentence, got ${lines.length} lines`);
  // The sealed gate reads the file, newline included, so validate that too.
  const fileText = text + "\n";
  if (fileText.length < 1 || fileText.length > 160) {
    throw new Error(`entry file must be 1-160 chars, got ${fileText.length}`);
  }
  if (!/\$\d+\.\d{2}/.test(text)) throw new Error("call needs an exact price level");
  if (!/Dec 10/.test(text)) throw new Error("call needs the day");
  if (!/CPI/.test(text)) throw new Error("call needs its catalyst");
  return fileText;
}

const fileText = gate(CALL);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fileText, "utf8");
console.log(`${fileText.trimEnd().length} chars (+newline) written to /output/entry.txt`);
console.log(fileText.trimEnd());
