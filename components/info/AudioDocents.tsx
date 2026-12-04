import { ChevronRight, Headphones } from "lucide-react";
import { days } from "@/lib/itinerary";

// 일정표(lib/itinerary.ts)에서 docentUrl이 있는 미술관만 모읍니다.
const docents = days.flatMap((d) =>
  d.spots
    .filter((s) => s.docentUrl)
    .map((s) => ({ day: d, spot: s, url: s.docentUrl! })),
);

export function AudioDocents() {
  if (docents.length === 0) return null;

  return (
    <section className="bg-card rounded-2xl border border-line p-4 space-y-4">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-accent">관람 전 들어 보세요</p>
        <h2 className="font-serif font-bold text-lg mt-1 flex items-center gap-2">
          <Headphones className="h-5 w-5 text-accent" />
          오디오 도슨트
        </h2>
        <p className="text-sm text-ink-sub leading-relaxed mt-2">
          전시 해설을 휴대폰으로 들을 수 있습니다. 이어폰을 챙겨 오시면 관람하면서 편하게 들을 수 있어요.
        </p>
      </div>

      <ul className="rounded-xl border border-line divide-y divide-line overflow-hidden">
        {docents.map(({ day, spot, url }) => (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-3 min-h-14 active:bg-paper transition"
            >
              <span className="tabular text-xs font-bold text-accent bg-accent-soft rounded-full px-2 py-1 shrink-0">
                {day.dayNumber}일차
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold leading-snug">{spot.name}</span>
                {spot.exhibition && (
                  <span className="block text-xs text-ink-faint mt-0.5 leading-snug">{spot.exhibition}</span>
                )}
              </span>
              <ChevronRight className="h-4 w-4 text-ink-faint shrink-0" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
