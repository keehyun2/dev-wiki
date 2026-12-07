# 위키 작업 로그

## 2026-10-01

### [18:13:23] create | Created concept page: vip-ha-load-balancing

- **타입**: Concept Page
- **위치**: content/concepts/devops/vip-ha-load-balancing.md
- **내용**: VIP(논리 IP, Keepalived/VRRP failover 동작), Active/Standby 이중화(Hot/Cold·Active/Active 비교), 라운드 로빈(DNS vs L4 로드밸런서, 한계, Weighted/Least Connection/IP Hash 비교) 및 세 개념의 관계 정리
- **업데이트**: index.md DevOps 섹션에 항목 추가

## 2026-09-14

### [15:55:56] create | Created exploration page: oracle-nls-territory-date-conversion

- **타입**: Exploration Page (첫 explorations 페이지)
- **위치**: content/explorations/oracle-nls-territory-date-conversion.md
- **내용**: NLS_TERRITORY(VIETNAM)로 인한 날짜 암묵 형변환 오류 트러블슈팅 — 재현(ALTER SESSION SET NLS_TERRITORY), NLS 파라미터 우선순위, territory별 기본 NLS_DATE_FORMAT(KOREA RR/MM/DD vs VIETNAM DD-MM-RRRR), 해결·예방(포맷 마스크 명시, ANSI DATE 리터럴)
- **업데이트**: index.md 데이터베이스 섹션에 항목 추가, oracle-19c-time-format.md에 역링크 추가

### [16:07:47] update | oracle-nls-territory-date-conversion 원인 분석 정정 — 관용적 파싱(폴백) 반영

- **정정**: "KOREA 기본 RR/MM/DD에서는 YYYYMMDD가 어차피 실패(RR=20, MM=24)" 주장 철회 — 실측 `TO_DATE('20261020', 'RR/MM/DD')` 에러 없이 동작 확인
- **근거**: Oracle 문서 String-to-Date Conversion Rules의 대체 요소 폴백(RR→RRRR, YY→YYYY, MM→MON/MONTH) — 연도 우선 포맷은 8자리 YYYYMMDD를 흡수, 일 우선(DD-MM-RRRR)은 무효 월로 실패
- **수정**: 한 줄 결론·재현 블록(통과/실패 대비)·원인 분석 4~5절 재작성, 참고 자료에 Format Models 문서 링크 추가

### [16:29:32] update | title 길이 가이드라인 추가 — 탐색기 한 줄 유지

- **스킬**: wiki-page-creator SKILL.md에 제목 길이 제한 추가('Oracle NLS_TERRITORY 날짜' 수준, 좌측 탐색기 줄바꿈 방지) 및 구 "No YAML frontmatter" 규칙을 현행 스키마(title 프론트매터 필수)에 맞게 정정
- **가이드 문서**: AGENTS.md·CLAUDE.md·content/AGENTS.md에 동일 제목 길이 규칙 추가
- **적용**: oracle-nls-territory-date-conversion.md 제목 "Oracle NLS_TERRITORY 날짜 암묵 형변환 오류" → "Oracle NLS_TERRITORY 날짜" 단축

## 2026-08-24

### [13:50:00] lint | 전체 문서 검토·수정 — 잘못된 내용·가독성·통일성 보완

- **대상**: summaries/·concepts/ 전체 33개 문서 전수 검토
- **기술적 오류 수정**:
  - sorting-algorithms.md — 셸 정렬 customInsertionSort의 잘못된 for 루프 제거·gap 간격 이동으로 수정, gap 서로소 오역 교정("근사적으로 소수"→"서로소"), ISBN 자릿수 d=1→10, Java 7+ Arrays.sort(Dual-Pivot Quicksort/TimSort) 주석 추가
  - binary-tree.md — 레벨 공식 (d^l-1)(d-1) → (d^l-1)/(d-1), 자식 인덱스 주석 left→right, 루트 경로 예시 12→5→2→1 → →0
  - binary-search-tree.md — "B tree로 균형" 서술을 자가 균형 트리(AVL·레드블랙) 기준으로 교정, 구글 검색 URL 정리
  - heap-priority-queue.md — "first-int"→"first-in", PriorityQueue 인터페이스→클래스, comparTo→compareTo, 회전→교환(sift-up), 한 파일 public class 2개 컴파일 오류 수정, raw type 제네릭 명시
  - bitmask.md — Integer.numberOfTrainingZeros→numberOfTrailingZeros, 2^k-1→2^(N-1), NOT 비트표기·시프트 예시(12→13) 수정, 잘못된 set -= (1<<p) 삭제, 괄호 정리
  - linked-list-stack-queue.md — 큐 "선입선출(LIFO)"→FIFO, toString() 오버라이드 public 누락(컴파일 에러) 수정, 스택 java.util.Deque/ArrayDeque 권장으로 보완
  - coding-test-language-basics.md — nodejs 두 정수 합이 문자열 연결되는 버그(Number 변환 추가), str 변수명 섀도잉 제거
  - java-json-parsing.md — String result 중복 선언 컴파일 오류 수정, RestfulTemplate→RestTemplate
  - java-8-stream-map.md — Java 코드의 `#` 주석 → `//`
  - oracle-sql.md — TOP-N 쿼리 ROWNUM·ORDER BY 순서 버그 → ROW_NUMBER() OVER 방식으로 수정
  - oracle-19c-time-format.md — EXTRACT(HOUR FROM SYSDATE) ORA-30076 오류(TIMESTAMP 캐스팅), TRUNC 'HH24'→'HH', FF3 밀리초 SYSDATE→SYSTIMESTAMP, "반올림"→"버림" 제목 정정
  - totp-google-otp.md — 종료된 chart.googleapis.com QR API 경고 추가, 깨진 이미지 URL 제거
  - nfs-samba-server.md — NFC→NFS 표기 오류 3건
  - docker-usage.md — docker exec가 "컨테이너 생성"이라는 오류 수정
  - eclipse-shortcut.md / ide-shortcut-common-patterns.md — 이클립스 줄 복사 Alt+Shift+↑/↓ → Ctrl+Alt+↑/↓, 줄 이동 Alt+↑/↓로 정정, "동일 키, 다른 순서" 오류 패턴 재분석
- **가독성·통일성**:
  - ide-shortcut-common-patterns.md — "macOS에서는大部分"(중국어 혼입) → "대부분"
  - windows-dev-tips.md — mklink를 powershell→cmd 블록으로 수정(내장 명령·관리자 권한 명시)
  - windows-cmd-commands.md — cmd에 # 주석 없음을 명시하는 노트 추가
  - java-debugging.md "힘프"→"힙", gcd-lcm lcm 오버플로 주의 추가, 다수 오타·조사 교정(std:begin→std::begin, 예방습니다→예방합니다, 온셥→옵션 등)
  - totp·java-nio 등 문서 말미 링크 형식 통일, "참고 자료"→"관련 페이지" 섹션 통일, 제목 앞 빈 줄 9개 파일 정리

## 2026-07-13

### [08:40:00] create | Created summary page: eclipse-tag-selection-shortcut

- **타입**: Summary Page
- **위치**: content/summaries/eclipse-tag-selection-shortcut.md
- **내용**: 이클립스에서 여는태그와 닫는태그를 한번에 선택하는 단축키 (Alt+Shift+A)에 대한 요약
- **소스**: content/sources/eclipse-shortcuts.md

### [08:40:00] create | Created source document: eclipse-shortcuts

- **타입**: Source Document
- **위치**: content/sources/eclipse-shortcuts.md
- **내용**: 이클립스 단축키 전체 가이드 including 태그 선택 관련 단축키

### [08:40:00] create | Initialized wiki structure

- **작업**: content/ 하위 디렉토리 구조 생성 (summaries/, concepts/, explorations/, sources/)
- **업데이트**: index.md, log.md 생성

### [08:42:00] update | Added code formatting shortcut

- **작업**: 자동정렬 단축키 (Ctrl+Shift+F) 추가
- **업데이트 파일**:
  - content/sources/eclipse-shortcuts.md (코드 정렬 섹션 추가)
  - content/summaries/eclipse-tag-selection-shortcut.md (관련 단축키 섹션에 추가)

### [08:45:00] create | Created VSCode shortcuts pages

- **타입**: Summary Page & Source Document
- **생성 파일**:
  - content/summaries/vscode-shortcuts.md
  - content/sources/vscode-shortcuts.md
- **내용**: VSCode 태그 선택(더블 클릭, Alt+Shift+→) 및 자동 정렬(Shift+Alt+F) 단축키
- **업데이트**: index.md에 VSCode 페이지 추가

### [08:50:00] create | Created developer cheat sheet pages from temp.md

- **타입**: Summary Pages & Source Document
- **생성 파일**:
  - content/sources/developers-cheatsheet.md (전체 치트시트)
  - content/summaries/linux-commands.md (Linux 명령어)
  - content/summaries/git-commands.md (Git 명령어)
  - content/summaries/docker-commands.md (Docker 명령어)
  - content/summaries/oracle-sql.md (Oracle SQL 문법)
  - content/summaries/cmake-guide.md (CMake 빌드 가이드)
  - content/summaries/java-debugging.md ( Java 실행/디버깅)
- **내용**: 개발자가 자주 검색하는 명령어와 문법 정리
- **업데이트**: index.md에 7개 페이지 추가

### [08:55:00] reorganize | Reorganized wiki into category folders

- **작업**: summaries/ 하위에 카테고리별 폴더 구조 생성
- **생성된 폴더**:
  - content/summaries/development/ (개발 도구)
  - content/summaries/database/ (데이터베이스)
  - content/summaries/ide/ (IDE 도구)
  - content/summaries/frontend/ (프론트엔드 - 예정)
- **파일 이동**:
  - linux-commands.md, git-commands.md, docker-commands.md, cmake-guide.md, java-debugging.md → development/
  - oracle-sql.md → database/
  - vscode-shortcuts.md, eclipse-tag-selection-shortcut.md → ide/
- **업데이트 파일**:
  - 모든 요약 페이지의 wikilink 경로 업데이트
  - index.md를 카테고리별 구조로 재구성
  - log.md에 재구성 기록 추가

### [09:20:00] create | Created concept page: ide-shortcut-common-patterns

- **타입**: Concept Page
- **위치**: content/concepts/ide-shortcut-common-patterns.md
- **내용**: 이클립스와 VSCode 단축키 공통 패턴 분석 (선택 확장, 수정자 조합, 탐색 패턴)
- **소스**: content/sources/eclipse-shortcuts.md, content/sources/vscode-shortcuts.md
- **업데이트**: index.md에 컨셉 카테고리 및 페이지 추가

## 2026-07-15

### [12:30:00] create | Created summary page: java-nio-file-operations

- **타입**: Summary Page (한국어)
- **위치**: content/summaries/java-nio-file-operations.md
- **내용**: Java NIO 파일 작업 가이드 (Path, Files API, 읽기/쓰기, 디렉토리 순회, Java 버전 차이)
- **소스**: content/sources/java-nio-file-operations.md
- **작업**: 원본 문서를 sources/로 이동하고 한국어 요약본 생성
- **업데이트**: index.md에 Java 카테고리 및 페이지 추가

## 2026-08-04

### [09:15:00] create | Created concept pages from momo.md topics

- **타입**: Concept Pages (Quick Reference/Cheatsheets)
- **생성 파일**:
  - content/concepts/windows-cmd-commands.md (Windows CMD 필수 명령어)
  - content/concepts/powershell-commands.md (PowerShell 필수 명령어)
  - content/concepts/nfs-samba-server.md (NFS 및 Samba 서버 설정)
  - content/concepts/java-8-stream-map.md (Java 8 Stream map 사용법)
  - content/concepts/oracle-19c-time-format.md (Oracle 19c 시간 포맷팅)
  - content/concepts/java-ehcache.md (Java Ehcache 가이드)
- **내용**: 개발 관련 주제들에 대한 빠른 참조용 페이지 생성 (명령어, 설정, 문법)
- **업데이트**: index.md에 Concepts 섹션에 6개 페이지 추가

### [09:45:00] simplify | Simplified concept pages for better readability

- **작업**: 6개 컨셉 페이지를 간결하게 재작성 (정의, 쓰임새, 간단한 예시 중심)
- **수정 파일**:
  - content/concepts/windows-cmd-commands.md (주요 명령어 + 유용한 패턴)
  - content/concepts/powershell-commands.md (핵심 Cmdlets + 파이프라인)
  - content/concepts/nfs-samba-server.md (정의 + 선택 가이드 + 기본 명령어)
  - content/concepts/java-8-stream-map.md (기본 사용법 + 실전 패턴)
  - content/concepts/oracle-19c-time-format.md (기본 포맷 + 실전 패턴)
  - content/concepts/java-ehcache.md (기본 사용법 + 설정 가이드라인)
- **변경사항**: 장황한 내용 제거, 핵심 개념과 예시 중심, 한글과 영어 적절히 혼합

## 2026-08-21

### [10:00:00] create | Created concept page: eclipse-plugin-development

- **타입**: Concept Page
- **위치**: content/concepts/eclipse-plugin-development.md
- **내용**: 이클립스 플러그인 개발 기초 (OSGi 번들 구조, Extension Point, PDE/Target Platform, 주요 확장 포인트, View/Handler 예제, 3.x vs e4, 실행/디버깅, 배포)
- **업데이트**: index.md Concepts 섹션에 페이지 추가

## 2026-08-23

### [11:50:00] ingest | Google Keep 마크다운 백업에서 유용한 문서 15개 위키로 이관

- **소스**: ~/Downloads/markdown-20260823T001406Z-1-001/markdown (2017~2019년 학습 노트)
- **선별 기준**: 미완성(작성중/빈 파일) 제외, 오래된 기술(bower, AngularJS, bintray/jCenter, Selenium 3+IE, Rinkeby) 제외, 민감 정보 포함 문서(사내 시스템, 계정/비밀번호) 제외
- **생성 파일**:
  - content/concepts/sorting-algorithms.md (기본정렬알고리즘 — typo 수정: 기수 정열→정렬, Buket→Bucket)
  - content/concepts/binary-tree.md (Binary Tree)
  - content/concepts/binary-search-tree.md (Binary Search Tree)
  - content/concepts/heap-priority-queue.md (Heap, Priority Queue)
  - content/concepts/linked-list-stack-queue.md (Linked List)
  - content/concepts/bitmask.md (BitMask)
  - content/concepts/algorithm-coding-mistakes.md (알고리즘 문제 해결 전략 정리)
  - content/concepts/gcd-lcm-euclidean.md (gcd/lcm 유클리드 호제법 — 헤딩 구조 조정)
  - content/concepts/coding-test-language-basics.md (입출력 + 반복문/조건문 두 문서를 언어별 비교 형태로 통합)
  - content/concepts/docker-usage.md (Docker 사용법 — boot2docker/docker toolbox 오래된 섹션 제거, 작성 시점 주석 추가)
  - content/concepts/redis-java-client.md (Redis — 사내 관련 문구·URL 제거, khphub.com→127.0.0.1, Windows 설치 안내 WSL2 기준으로 수정)
  - content/concepts/java-json-parsing.md (Json Data Parse in java)
  - content/concepts/totp-google-otp.md (PHP Google OTP — 제목 일반화, 원리 언어 무관 주석 추가)
  - content/concepts/windows-dev-tips.md (Windows Vista 유용한 기능 — 기존 windows-cmd/powershell 페이지와 중복 없는 부분만)
  - content/summaries/database/mysql-query-log.md (Mysql Query log — DB명 일반화)
- **공통 작업**: 각 페이지 말미에 [[wikilink]] 관련 페이지 섹션 추가
- **업데이트**: index.md에 '알고리즘 · 자료구조' 카테고리 신설(9페이지), 데이터베이스·컨셉 섹션에 6페이지 추가

### [12:30:00] restructure | concepts/ 폴더 주제별 분할 + 전체 페이지 한글 제목 부여

- **폴더 분할**: content/concepts/ 하위 22개 파일을 7개 주제 폴더로 이동 (git mv)
  - algorithm/ (9): sorting-algorithms, binary-tree, binary-search-tree, heap-priority-queue, linked-list-stack-queue, bitmask, gcd-lcm-euclidean, algorithm-coding-mistakes, coding-test-language-basics
  - java/ (4): java-8-stream-map, java-ehcache, java-json-parsing, redis-java-client
  - database/ (1): oracle-19c-time-format
  - windows/ (3): windows-cmd-commands, powershell-commands, windows-dev-tips
  - devops/ (2): docker-usage, nfs-samba-server
  - ide/ (2): eclipse-plugin-development, ide-shortcut-common-patterns
  - security/ (1): totp-google-otp
- **한글 제목**: 빌드되는 모든 페이지(38개)에 `title` frontmatter 추가 — 탐색기/검색/브라우저 탭에 한글 표시, 폴더명·파일명은 영문 kebab-case 유지
- **링크 정리**: index.md 카탈로그를 새 폴더 구조에 맞게 재구성(Windows·DevOps·보안 섹션 신설), eclipse-plugin-development.md 내 wikilink 경로 수정
- **가이드라인**: AGENTS.md·CLAUDE.md·wiki-page-creator 스킬의 프론트매터 규칙을 "한글 title 허용"으로 업데이트

## [2026-10-02 10:06:48] create | Created concept page: java-functional-interface-generics

- **파일**: content/concepts/java/java-functional-interface-generics.md
- **내용**: Java 함수형 인터페이스(@FunctionalInterface 조건, 람다, 메서드 레퍼런스 4종, java.util.function 표, 기본형 특화, effectively final)와 제네릭(기본 문법, bounded type, PECS 와일드카드, 타입 소거 제약) 정리 + 두 개념의 결합(target typing, 제네릭 함수형 인터페이스 정의)
- **업데이트**: index.md Java 섹션에 항목 추가

## [2026-10-02 10:06:48] fix | 메인 페이지 html title 수정 + 본문 H1 제목 중복 제거

- **index.md**: frontmatter title `홈` → `dev-wiki` (브라우저 탭 제목 수정, ArticleTitle에도 반영)
- **H1 중복 제거(32페이지)**: ArticleTitle(frontmatter title)과 본문 첫 `#` 헤딩이 같은 제목을 이중으로 출력하던 페이지에서 본문 H1 삭제 — concepts 21페이지, summaries 10페이지, explorations 1페이지
  - 완전 중복 18페이지 + 사소한 표기 차이만 있던 중복 14페이지(영문/한글 병기, 괄호 부연 등) 포함
  - `sources/`는 원본 문서라 미수정
- **유지**: heap-priority-queue, linked-list-stack-queue — 첫 H1이 제목 중복이 아닌 섹션 헤더(`# Heap(히프)`/`# Priority queue` 등 병렬 구조)라 제거하면 구조 깨짐
- **검증**: 빌드 후 전체 HTML 스캔 — 모든 페이지 본문 h1 1개, index.html `<title>dev-wiki</title>` 확인

## [2026-10-02 10:06:48] restructure | 함수형 인터페이스·제네릭 통합 페이지를 2개로 분할

- **분리**: java-functional-interface-generics.md → java-functional-interface.md(람다, 메서드 레퍼런스, java.util.function, 기본형 특화, 캡처 규칙, target typing, 실전 패턴) + java-generics.md(기본 문법, 타입 한정, PECS, 타입 소거, 런타임 타입 정보, 주의사항)
- **상호 링크**: 두 페이지가 서로 wikilink로 연결, 각각 java-8-stream-map과도 연결
- **index.md**: 기존 1개 항목을 2개 항목으로 교체

## [2026-10-06 18:28:29] create | Created exploration page: browser-cache-clearing

- **파일**: content/explorations/browser-cache-clearing.md
- **내용**: 브라우저 캐시 초기화 정리 (Chrome·Edge 공통) — 단축키 표(F5/Ctrl+Shift+R/Ctrl+Shift+Del/F12/Ctrl+Shift+N), 강제 새로고침과 Empty Cache and Hard Reload, 설정에서 전체 삭제(쿠키 주의), DevTools 활용(Disable cache, 명령 팔레트, Clear site data), 상황별 방법 선택 표
- **업데이트**: index.md 프론트엔드 섹션에 항목 추가(첫 번째 프론트엔드 페이지)

## [2026-11-06 10:06:33] create | Created concept page: java-exceptions

- **파일**: content/concepts/java/java-exceptions.md
- **내용**: Java 주요 예외 정리 — 예외 계층 구조(Throwable/Error/Exception), Checked vs Unchecked 비교표, 자주 만나는 RuntimeException 11종(NPE, NumberFormatException, ConcurrentModificationException 등 예방 코드 포함), Checked Exception 7종(try-with-resources), JSON 파싱 예외 라이브러리별 비교(gson JsonParseException/Jackson JsonProcessingException/org.json JSONException/RestTemplate), 예외 처리 베스트 프랙티스 6가지
- **링크**: java-json-parsing, java-nio-file-operations, java-debugging, java-8-stream-map과 상호 wikilink
- **업데이트**: index.md Java 섹션에 항목 추가

## [2026-11-26 11:30:38] create | Created concept page: sql-for-update

- **파일**: content/concepts/database/sql-for-update.md
- **내용**: SELECT ... FOR UPDATE 정리 — Lost Update 경쟁 조건 예시, 기본 사용법, 핵심 동작(트랜잭션 종료까지 잠금 유지, 일반 SELECT는 비차단, 최신 커밋 값 읽기), 대기 옵션(NOWAIT/WAIT n/SKIP LOCKED), 조인과 OF 절, DBMS별 차이표(Oracle/MySQL 8.0/PostgreSQL 문법·오류 코드), DBMS별 주의점(Oracle Full Table Scan 전체 잠금·커서 루프 내 COMMIT 시 ORA-01002, InnoDB 인덱스·갭 락·대기 초과 시 문장만 롤백, PostgreSQL lock_timeout), 데드락 예방, FOR UPDATE 없이 해결하는 방법(조건부 UPDATE·낙관적 잠금), Spring @Transactional 사용 시 주의점
- **검증**: Oracle 19c SQL Language Reference, MySQL 8.0/8.4 Reference Manual, PostgreSQL 문서, MariaDB 10.6.0 릴리스 노트와 대조 — MySQL에는 WAIT n이 없다는 점 확인
- **업데이트**: index.md 데이터베이스 섹션에 항목 추가, oracle-sql.md 관련 페이지에 링크 추가

## [2026-12-03 12:23:51] lint | 사이트 전반 점검 및 설정·콘텐츠 일괄 개선

- **설정/브랜딩**: `quartz.config.ts`의 `baseUrl`(`keehyun2.github.io`), `pageTitleSuffix`(` | Dev Wiki`), 한글 폰트(`IBM Plex Sans KR`), `analytics: null`, 미사용 `TagPage` 정리, 커스텀 `icon.png`·`og-image.png` 생성
- **레이아웃/UX**: Footer 링크 교체, Explorer 최상위/하위 폴더 정렬 및 한글 표시명 매핑, `custom.scss` 한국어 어절 줄바꿈(`keep-all`) 및 탐색기 말줄임 추가, 홈 화면 최근 업데이트(`RecentNotes`) 추가, `ko-KR.ts` 미번역 문구 정리, 검색 스니펫 하이라이트(`includes` + 정규식 이스케이프) 개선
- **콘텐츠 정합성**: 깨진 내부 링크 4건 수정(`index.md`, `java-generics.md`, `sources/java-nio-file-operations.md`), 12개 문서의 한국어 볼드(`**`) 미파싱 수정, `summaries/java-nio-file-operations.md` → `summaries/java/` 이동 및 빈 `summaries/frontend/` 제거, H1 중복 제거(`index.md` 및 알고리즘 3개 문서), 고립 페이지 상호 `[[wikilinks]]` 보강
- **개발환경/CI**: `tsconfig.json`·`.prettierrc`·`.prettierignore` 복구, `deploy-pages.yml` npm 캐싱 추가, 미사용 `netlify.toml` 제거 및 문서 현행화

## [2026-12-07 15:33:04] delete | 알고리즘·자료구조 컨셉 페이지 전체 삭제

- **삭제 파일**: content/concepts/algorithm/ 디렉토리 9개 (sorting-algorithms, binary-tree, binary-search-tree, heap-priority-queue, linked-list-stack-queue, bitmask, gcd-lcm-euclidean, algorithm-coding-mistakes, coding-test-language-basics)
- **사유**: 작성한지 오래된 내용으로 유지 필요성 없음 (사용자 요청)
- **정리**: index.md 알고리즘·자료구조 섹션 제거, quartz.layout.ts의 algorithm 폴더 순서·표시명·페이지 displayName 매핑 제거
- **영향 확인**: algorithms 간 상호 wikilink만 존재하고 외부 페이지 참조 없음을 확인 후 삭제. sources/summaries/explorations에는 관련 파일 없음
