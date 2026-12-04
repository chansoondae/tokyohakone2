import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { AudioDocents } from "@/components/info/AudioDocents";
import { VisitJapanWeb } from "@/components/info/VisitJapanWeb";
import { pageMetadata } from "@/lib/seo";

const sections = [
  {
    emoji: "💴",
    title: "환전",
    content: "패키지 여행이라 숙박·교통·입장료·주요 식사가 포함되어 있어, 생각보다 돈 쓸 일이 많지 않습니다. 간식·음료, 개인 쇼핑 정도만 준비하시면 됩니다.\n\n일본은 아직 현금을 쓰는 곳이 많으니 엔화를 조금 환전해 가세요. 공항 환전보다 시중 은행이나 환전소가 유리할 수 있습니다.",
  },
  {
    emoji: "📱",
    title: "유심/로밍",
    content: "국내 통신사 데이터 로밍 또는 인천공항 유심 수령을 추천합니다. 일본 전역에서 데이터 사용이 가능한 상품을 선택하세요. 공항 수령 시 당일 출발 2시간 전까지 신청해야 합니다.",
  },
  {
    emoji: "🛡️",
    title: "여행자보험",
    content: "여행자보험은 투어 요금에 포함되어 있습니다. 보장 내용이 궁금하시면 인솔자에게 문의해 주세요.",
  },
  {
    emoji: "🔐",
    title: "귀중품 보관",
    content: "여권은 항상 안전하게 보관하세요. 호텔 룸 세이프(금고)나 프런트에 맡기는 것을 권장합니다. 분실 시 대사관 연락처: 주일 한국대사관 +81-3-3452-7611",
  },
  {
    emoji: "👕",
    title: "옷차림",
    content: "12월 초 도쿄는 초겨울 날씨로, 낮 12°C 안팎에 아침저녁은 5°C 안팎까지 내려갑니다. 산간 지역인 하코네는 더 추워 아침저녁 영하 가까이 떨어질 수 있으니 따뜻한 외투와 겹쳐 입을 옷을 챙기세요. 미술관 관람이 많으므로 편한 신발 필수입니다.",
  },
  {
    emoji: "🍽️",
    title: "식사",
    content: "항공권은 불포함이며, 1일차 12:30 나리타 공항 제1터미널(T1) C1에서 만납니다. 1일차 점심은 불포함입니다. 아시아나·대한항공은 기내식을 드시고 11:30쯤 도착하고, LCC는 기내식 없이 10:30쯤 도착하니 미팅 전에 T1 4층 식당가에서 간단히 식사하시길 권해요. 2·3일차 점심은 현지식, 4일차 점심은 폴라 미술관 레스토랑입니다.\n\n알레르기나 식이 제한이 있으신 분은 사전에 인솔자에게 알려주세요. 불포함 식사(개인 간식, 음료 등)는 개별 부담입니다.",
  },
  {
    emoji: "📞",
    title: "비상연락처",
    content: "인솔자 차가운순대: 010-5663-5153\n주일 한국대사관: +81-3-3452-7611\n일본 긴급: 110(경찰) / 119(소방·구급)",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "여행 정보",
  description: "비짓재팬웹 등록, 환전, 옷차림, 식사 등 출발 전에 꼭 알아야 할 여행 정보입니다.",
  path: "/info",
});

export default function InfoPage() {
  return (
    <div className="space-y-6 px-4 py-6">
      <header>
        <p className="text-xs font-bold tracking-[0.2em] text-accent">TRAVEL INFO</p>
        <h1 className="font-serif font-bold text-3xl mt-1">여행 정보</h1>
      </header>

      <ContactCTA />

      <VisitJapanWeb />

      <AudioDocents />

      <section className="bg-card rounded-2xl border border-line divide-y divide-line">
        {sections.map((s) => (
          <div key={s.title} className="p-4 space-y-1.5">
            <h3 className="font-bold text-base flex items-center gap-2">
              <span aria-hidden>{s.emoji}</span>
              {s.title}
            </h3>
            <p className="text-sm text-ink-sub leading-relaxed whitespace-pre-line">{s.content}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
