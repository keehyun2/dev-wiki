import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/keehyun2/dev-wiki",
      RSS: "/index.xml",
    },
  }),
}

// 좌측 탐색기 메뉴:
// - 최상위/하위 폴더 순서: folderOrder에 정의된 폴더를 우선 배치하고, 나머지는 한국어 기준 가나다/알파벳순.
// - 최상위/하위 폴더 표시명과 긴 파일 제목은 mapFn에서 정리하며, custom.scss의 한 줄 말줄임(ellipsis)이 보조.
// - (sortFn/mapFn은 브라우저에서 문자열로 실행되므로 외부 변수를 참조하면 안 됨)
const explorer = Component.Explorer({
  sortFn: (a, b) => {
    const folderOrder = [
      // 최상위 폴더
      "concepts",
      "summaries",
      "explorations",
      "sources",
      // 주제별 하위 폴더
      "java",
      "database",
      "development",
      "ide",
      "devops",
      "windows",
      "security",
      "algorithm",
    ]
    if (a.isFolder && b.isFolder) {
      const ai = folderOrder.indexOf(a.slugSegment)
      const bi = folderOrder.indexOf(b.slugSegment)
      if (ai !== -1 && bi !== -1) return ai - bi
      if (ai !== -1) return -1
      if (bi !== -1) return 1
    }
    if ((!a.isFolder && !b.isFolder) || (a.isFolder && b.isFolder)) {
      return a.displayName.localeCompare(b.displayName, "ko", {
        numeric: true,
        sensitivity: "base",
      })
    }
    if (!a.isFolder && b.isFolder) {
      return 1
    } else {
      return -1
    }
  },
  mapFn: (node) => {
    if (node.isFolder) {
      const folderNames: Record<string, string> = {
        concepts: "개념",
        summaries: "요약",
        explorations: "탐색",
        sources: "원본",
        java: "Java",
        database: "Database",
        development: "Development",
        ide: "IDE",
        devops: "DevOps",
        windows: "Windows",
        security: "Security",
        algorithm: "Algorithm",
      }
      const mapped = folderNames[node.slugSegment]
      if (mapped) {
        node.displayName = mapped
      }
      return
    }
    const displayNames: Record<string, string> = {
      "concepts/algorithm/coding-test-language-basics": "코딩테스트 기본 문법",
      "concepts/algorithm/gcd-lcm-euclidean": "최대공약수·최소공배수",
      "concepts/ide/eclipse-plugin-development": "이클립스 플러그인 개발",
      "concepts/security/totp-google-otp": "Google OTP 인증",
      "sources/eclipse-shortcuts": "이클립스 단축키",
      "sources/java-nio-file-operations": "Java NIO 파일",
      "sources/vscode-shortcuts": "VSCode 단축키",
      "summaries/database/mysql-query-log": "MySQL 쿼리 로그",
      "summaries/ide/eclipse-shortcut": "이클립스 태그 선택",
      "summaries/ide/vscode-shortcuts": "VSCode 태그·정렬",
    }
    const displayName = displayNames[node.slug]
    if (displayName) {
      node.displayName = displayName
    }
  },
})

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ConditionalRender({
      component: Component.ContentMeta({ showReadingTime: false }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.RecentNotes({
        title: "최근 업데이트",
        limit: 5,
        showTags: false,
        filter: (f) => f.slug !== "index" && !f.slug?.startsWith("sources/"),
      }),
      condition: (page) => page.fileData.slug === "index",
    }),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    explorer,
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs(),
    Component.ArticleTitle(),
    Component.ContentMeta({ showReadingTime: false }),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    explorer,
  ],
  right: [],
}
