import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { socialMetadata } from "@/lib/metadata";

const URL = `${SITE.url}/privacy`;

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "보험계산기.kr 사이트의 개인정보 처리방침입니다.",
  alternates: { canonical: URL },
  // 공유 주소(og:url)는 루트 레이아웃의 홈 주소를 상속하므로 페이지마다 명시한다.
  ...socialMetadata({
    title: "개인정보 처리방침",
    description: "보험계산기.kr 사이트의 개인정보 처리방침입니다.",
    url: URL,
  }),
};

export default function PrivacyPage() {
  return (
      <article className="container-base py-12 max-w-3xl">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">개인정보 처리방침</h1>
        <div className="prose-seo">
          <p>
            본 사이트(이하 “보험계산기.kr”)는 이용자의 개인정보를 소중하게 생각하며,
            관련 법령을 준수합니다.
          </p>

          <h2>1. 수집하는 개인정보 항목</h2>
          <p>
            보험계산기.kr은{" "}
            <strong>
              이름, 연락처, 주민등록번호 등 개인을 식별할 수 있는 정보를 직접 수집하지 않습니다.
            </strong>{" "}
            모든 계산은 이용자의 브라우저 안에서만 처리되며, 입력값은 서버로 전송·저장되지 않습니다.
          </p>

          <h2>2. 개인정보 수집 여부</h2>
          <p>
            현재 본 사이트에는 회원가입, 상담 신청, 문의 폼 등 개인정보를 입력하는 기능이 없습니다.
            따라서 이용자는 보험 계산기를 사용할 때 이름, 연락처, 주소, 건강정보 등을 입력할 필요가 없습니다.
          </p>

          <h2>3. 개인정보 보호 책임</h2>
          <p>
            본 사이트는 개인정보 입력 기능을 제공하지 않으며, 향후 개인정보 수집 기능이 추가되는 경우
            수집 항목, 이용 목적, 보유 기간, 동의 절차를 명확히 안내하겠습니다.
          </p>

          <h2>4. 정책 변경</h2>
          <p>
            본 방침은 관련 법령 및 서비스 변경에 따라 개정될 수 있으며, 변경 시 본 페이지에 공지합니다.
          </p>
        </div>
      </article>
  );
}