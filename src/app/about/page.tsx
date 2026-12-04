import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { socialMetadata } from "@/lib/metadata";

const URL = `${SITE.url}/about`;
const DISPLAY_DOMAIN = SITE.displayUrl.replace(/^https:\/\//, "");

export const metadata: Metadata = {
  title: "사이트 소개",
  description:
      "보험계산기.kr은 해지환급금·사망보장·보장 공백부터 실손보험 자기부담금까지, 보험 의사결정에 필요한 숫자를 입력한 값으로 계산하는 참고용 사이트입니다. 운영 목적과 정보의 한계를 안내합니다.",
  alternates: { canonical: URL },
  // 공유 주소(og:url)는 루트 레이아웃의 홈 주소를 상속하므로 페이지마다 명시한다.
  ...socialMetadata({
    title: "사이트 소개",
    description: "보험계산기.kr의 운영 목적과 제공하는 계산기, 정보의 한계를 안내합니다.",
    url: URL,
  }),
};

export default function AboutPage() {
  return (
      <article className="container-base py-10">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            사이트 소개
          </h1>
          <p className="mt-3 text-slate-600 leading-relaxed">
            보험계산기.kr은 복잡한 보험 계산을 누구나 쉽게 할 수 있도록 만든 참고용 무료 계산기
            사이트입니다.
          </p>
        </header>

        <section className="prose-seo">
          <h2>운영 주체</h2>
          <p>보험계산기.kr은 인컴랩이 운영합니다.</p>

          <h2>사이트 운영 목적</h2>
          <p>
            보험은 종류가 많고 구조가 복잡해, 정작 <strong>지금 해지하는 게 나은지, 보장이 얼마나 부족한지</strong>
            같은 실질적인 판단을 하기 어렵습니다. 본 사이트는 이용자가 이미 알고 있는 값을 입력하면 그 값으로
            보험 의사결정에 필요한 숫자를 계산해 주는 것을 목표로 합니다. 어느 쪽이 유리한지 단정하거나 특정
            상품을 추천하지 않고, <strong>판단에 필요한 숫자만 제공</strong>합니다.
          </p>

          <h2>제공하는 계산기</h2>
          <ul>
            <li>
              <strong>실손보험 자기부담금 계산기 (2·3·4·5세대):</strong> 공개된 자기부담률을 적용해 병원비 중
              본인부담금과 보험 적용 금액을 계산합니다.
            </li>
            <li>
              <strong>손익 판단 계산기:</strong> 해지환급금, 앞으로 낼 보험료, 해지 vs 유지 — 지금 해지하면
              받는 금액과 유지하면 앞으로 낼 금액을 계산해 나란히 비교합니다.
            </li>
            <li>
              <strong>보장 설계 계산기:</strong> 사망보장, 유족 생활비, 보장 공백 — 유족에게 필요한 자금과
              이미 준비된 자금을 입력하면 필요한 보장금액과 현재 보장과의 차이를 계산합니다.
            </li>
          </ul>

          <h2>계산 방식과 한계</h2>
          <p>
            대부분의 계산기는 이용자가 입력한 값을 산수로 계산하므로, <strong>사이트가 임의의 평균값이나 추정
            상수를 만들어 넣지 않습니다.</strong> 입력이 정확하면 결과도 정확합니다. 다만 실제 보험료·보험금은
            보험사의 상품, 약관, 가입 시기, 특약 등에 따라 달라질 수 있으므로, 정확한 내역은 반드시 가입하신
            보험사의 공식 채널 또는 금융감독원 통합공시 등을 통해 확인하시기 바랍니다.
          </p>
          <p>
            본 사이트는 특정 보험 상품의 가입을 권유하거나 보험·금융·법률 자문을 제공하지 않으며, 모든
            가입 결정은 이용자 본인의 판단과 책임으로 이루어져야 합니다.
          </p>
          <p>
            {DISPLAY_DOMAIN}의 계산 결과는 참고용 정보이며, 실제 보험 가입·청구·보상 판단은 반드시 보험사
            약관과 전문가 상담을 통해 확인해야 합니다.
          </p>

          <h2>개인정보</h2>
          <p>
            보험계산기.kr은 <strong>이름, 연락처, 주민등록번호 등 개인정보를 일절 수집하지 않습니다.</strong>{" "}
            모든 입력값은 사용자의 브라우저 안에서만 계산에 사용되며 서버로 전송되지 않습니다. 자세한
            내용은{" "}
            <a href="/privacy" className="text-brand-600 underline">
              개인정보 처리방침
            </a>
            을 참고해주시기 바랍니다.
          </p>

          <h2>문의</h2>
          <p>
            사이트 이용 중 오류나 개선 제안이 있으시면 <strong>support@{DISPLAY_DOMAIN}</strong>로 연락해
            주시기 바랍니다. 보내주신 의견은 사이트 개선에 큰 도움이 됩니다.
          </p>
        </section>
      </article>
  );
}
