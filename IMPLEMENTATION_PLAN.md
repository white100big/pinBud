# webPinBud 스크롤리텔링 랜딩 페이지 구현 계획

"솔의 눈" 브랜드 리브랜딩을 위한 최상급(Apple 스타일) 시네마틱 스크롤리텔링 랜딩 페이지를 설계하고 구현합니다. '보태니컬-테크(Botanical-Tech)' 컨셉을 통해 단순한 음료를 넘어선 '정신적 명료함'을 제공하는 솔루션으로 포지셔닝합니다.

## 사용자 검토 필요 사항

> [!IMPORTANT]
> **이미지 시퀀스 리소스**: 120프레임의 고화질 이미지 시퀀스가 준비되어 있어야 합니다. (현재 `picSamples` 디렉토리 확인 필요)
> **배경색 일치**: 캔버스 이미지의 배경색과 웹사이트의 배경색(#03140A)이 완벽하게 일치해야 부드러운 플로팅 효과가 납니다.

## MCP 도구 활용 방안 (Project Synergy)

이번 프로젝트의 완성도를 극대화하기 위해 다음과 같은 MCP 도구들을 전략적으로 활용합니다:

### 1. Magic MCP (디자인 및 브랜딩)
- **UI 컴포넌트 (`magic_component_builder`)**: 애플 수준의 프리미엄 UI를 위해 `21st.dev`에서 영감을 받은 고퀄리티 컴포넌트를 생성하고 통합합니다.
- **로고 검색 (`logo_search`)**: "SOL" 브랜드의 아이덴티티를 살릴 수 있는 고해상도 SVG 로고 소스를 확보하거나 디자인에 참고합니다.

### 2. TaskMaster MCP (작업 및 진행 관리)
- **작업 구조화 (`parse_prd`)**: 대표님의 요구사항을 정교한 작업 단위로 분해하고 `tasks.json`을 통해 체계적으로 관리합니다.
- **실시간 추적 (`set_task_status`, `update_subtask`)**: 모든 구현 과정의 진행 상태를 실시간으로 기록하여 대표님께 투명하게 보고합니다.

### 3. Playwright MCP (검증 및 최적화)
- **브라우저 테스팅**: 스크롤에 따른 캔버스 애니메이션이 모든 브라우저에서 매끄럽게 작동하는지 실제 브라우저 환경에서 자동 측정하고 디버깅합니다.

---

## 제안된 변경 사항


### [프레임워크 및 환경 설정]
#### [NEW] [package.json](file:///C:/Users/baeka/Documents/AI/AI%20City%20Builder/webPinBud/package.json)
- Next.js 14 프로젝트 초기화.
- 필수 라이브러리 설치: `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`.

### [디자인 시스템 구성]
#### [MODIFY] [tailwind.config.ts](file:///C:/Users/baeka/Documents/AI/AI%20City%20Builder/webPinBud/tailwind.config.ts)
- "Deep Forest Luxury" 컬러 팔레트 추가:
  - 메인 배경: `#03140A` (깊은 숲색)
  - 보조 배경: `#062112`
  - 포인트: `#00FF94` (네온 파인 그린), `#A6F0FF` (아이스 시안)
- 타이포그래피: Inter 및 Helvetica Now 스타일의 레이아웃 설정.

### [핵심 컴포넌트 개발]
#### [NEW] [Navbar.tsx](file:///C:/Users/baeka/Documents/AI/AI%20City%20Builder/webPinBud/components/Navbar.tsx)
- 글래스모피즘(Glassmorphism) 효과가 적용된 고정 상단바.
- "Refresh Now" (지금 새로고침) 글로잉 테두리 버튼 포함.

#### [NEW] [ScrollCanvas.tsx](file:///C:/Users/baeka/Documents/AI/AI%20City%20Builder/webPinBud/components/ScrollCanvas.tsx)
- HTML5 Canvas를 이용한 120프레임 이미지 시퀀스 렌더링.
- 스크롤 위치와 프레임 번호를 동기화하는 로직 구현.
- 이미지 프리로딩 및 캐싱 처리로 끊김 없는 애니메이션 제공.

### [페이지 레이아웃 및 스토리텔링]
#### [MODIFY] [page.tsx](file:///C:/Users/baeka/Documents/AI/AI%20City%20Builder/webPinBud/app/page.tsx)
- 4단계 스크롤 섹션 구성:
  1. **INTRO (0-15%)**: 시원함과 질감을 강조한 히어로 샷.
  2. **ORIGIN (15-40%)**: 캔이 열리며 숲의 정수를 보여주는 단계.
  3. **SCIENCE (40-85%)**: 초저온 추출 기술을 시각화한 모션.
  4. **FINAL (85-100%)**: 재조립 및 최종 구매 유도(CTA).

## 검증 계획

### 자동화 테스트
- `npm run build`: 전체 프로젝트 빌드 성공 여부 확인.
- 브라우저 테스트: 스크롤에 따른 캔버스 프레임 업데이트 정확도 확인.

### 수동 검증
- 캔버스 배경과 CSS 배경색의 이질감 유무 확인.
- 텍스트 오버레이의 페이드 인/아웃 타이밍 확인.
- 모바일 환경에서의 스크롤 부드러움 및 반응형 레이아웃 확인.
