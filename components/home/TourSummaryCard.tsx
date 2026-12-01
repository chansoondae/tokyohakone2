import { Calendar, User, Bus, Hotel, MapPin } from "lucide-react";

const items = [
  { icon: Calendar, label: "기간", value: "2026.12.10(목) ~ 12.13(일) · 3박 4일" },
  { icon: User, label: "인솔자", value: "차가운순대 · 010-5663-5153" },
  { icon: Bus, label: "교통편", value: "전용차량" },
  { icon: Hotel, label: "숙소", value: "호텔 메트로폴리탄 이케부쿠로 2박 · 스스키노하라 이치노유(하코네) 1박" },
];

const meetings = [
  { label: "만남", date: "12/10(목) 12:30", place: "나리타 공항 제1터미널(T1) C1" },
  { label: "해산", date: "12/13(일) 16:30", place: "나리타 공항" },
];

export function TourSummaryCard() {
  return (
    <section className="bg-card rounded-2xl border border-line p-4">
      <h2 className="font-serif font-bold text-lg mb-3">투어 요약</h2>
      <dl className="divide-y divide-line">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3 py-2.5">
            <Icon className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <dt className="text-sm text-ink-faint w-14 shrink-0">{label}</dt>
            <dd className="text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="font-bold text-sm mt-4 mb-1">만나는 곳 · 헤어지는 곳</h3>
      <p className="text-xs text-ink-faint mb-2.5">항공권은 불포함입니다. 각자 예약하신 항공편으로 나리타 공항에 와 주세요.</p>
      <ul className="rounded-xl bg-paper px-3.5 py-3 space-y-1.5">
        {meetings.map((m) => (
          <li key={m.label} className="flex items-start gap-2 text-sm">
            <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <span className="font-bold w-8 shrink-0">{m.label}</span>
            <span className="text-ink-sub">
              <span className="tabular text-ink-faint">{m.date}</span> {m.place}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
