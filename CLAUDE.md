# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 및 커뮤니케이션 규칙

- **기본 응답 언어**: 한국어
- **코드 주석**: 한국어로 작성
- **커밋 메시지**: 한국어로 작성
- **문서화**: 한국어로 작성
- **변수명/함수명**: 영어 (코드 표준 준수)

## 프로젝트 개요

최신 React (v19.1.1) + Vite (v7.1.2) 학습 프로젝트입니다.

## 개발 명령어

```bash
# 개발 서버 실행 (HMR 활성화)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 프리뷰
npm run preview

# 린트 검사
npm run lint
```

## 프로젝트 구조

```
src/
├── main.jsx     # React 앱 진입점 (StrictMode 포함)
├── App.jsx      # 메인 컴포넌트
├── App.css      # 앱 스타일
├── index.css    # 전역 스타일
└── assets/      # 정적 자산
```

## 기술 스택

- **React 19.1.1**: 최신 버전 React 사용
- **Vite 7.1.2**: 빠른 빌드 도구
- **SWC**: @vitejs/plugin-react-swc를 통한 빠른 트랜스파일링
- **ESLint 9**: 코드 품질 관리

## 아키텍처 가이드라인

### 컴포넌트 구조
- 함수형 컴포넌트 사용
- React Hooks 활용 (useState, useEffect 등)
- StrictMode로 감싸진 앱 실행

### 스타일링
- CSS 모듈 또는 일반 CSS 파일 사용
- 컴포넌트별 스타일 파일 분리 권장

### 상태 관리
- 간단한 상태는 useState 사용
- 복잡한 상태 관리가 필요한 경우 Context API 또는 상태 관리 라이브러리 도입 고려

## ESLint 설정

- React Hooks 규칙 적용
- React Refresh 플러그인 활성화
- 대문자로 시작하는 미사용 변수 허용 (`varsIgnorePattern: '^[A-Z_]'`)

## 개발 시 주의사항

1. **Hot Module Replacement (HMR)**: Vite의 HMR 기능이 활성화되어 있으므로 파일 수정 시 자동으로 브라우저가 새로고침됩니다.

2. **React StrictMode**: 개발 모드에서 컴포넌트가 두 번 렌더링될 수 있습니다. 이는 정상적인 동작입니다.

3. **정적 파일**: public 폴더의 파일은 `/` 경로로 직접 접근 가능합니다.

4. **Asset Import**: 이미지 등의 자산은 import 문을 통해 가져올 수 있습니다.

## 커밋 메시지 규칙

한국어로 작성하며 다음 형식을 따릅니다:

```
[타입] 변경 사항 요약

상세 설명 (선택사항)
```

타입 예시:
- `[기능]` 새로운 기능 추가
- `[수정]` 버그 수정
- `[리팩토링]` 코드 구조 개선
- `[스타일]` 코드 포맷팅, 세미콜론 추가 등
- `[문서]` 문서 수정
- `[테스트]` 테스트 추가 또는 수정
- `[설정]` 빌드 설정, 패키지 매니저 등