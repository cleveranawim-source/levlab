import PageShell, { ComingSoon } from "../components/PageShell";

export default function ResourcesPage() {
  return (
    <PageShell
      title="수업 자료"
      sub="수업 슬라이드·활동지·여는 영상은 따로 모아 두지 않고, 각 수업 페이지에서 수업 흐름과 함께 받으실 수 있습니다."
    >
      <ComingSoon
        title="수업 페이지에서 만나세요"
        note="학년별 핵심 15차시마다 수업 슬라이드(PPT), 활동지(PDF·Word), 여는 영상을 올려 두었습니다. 일부 차시에는 이야기 카드나 오려 쓰는 카드도 있습니다. SEL 수업에서 차시를 고른 뒤 ‘수업 자료 받기’를 누르세요. 학교 수업과 교사 연수에서 자유롭게 쓰시되 출처(레브랩)를 밝혀 주세요."
        actions={[{ to: "/curriculum", label: "SEL 수업 보기" }, { to: "/tools", label: "SEL 콘텐츠 체험" }]}
      />
    </PageShell>
  );
}
