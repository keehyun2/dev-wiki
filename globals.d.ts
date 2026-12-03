declare module "*.scss" {
  const scss: string
  export default scss
}

declare module "*.inline" {
  const inline: string
  export default inline
}

type ContentIndex = Record<
  import("./quartz/util/path").FullSlug,
  import("./quartz/plugins/emitters/contentIndex").ContentDetails
>

interface CustomEventMap {
  nav: CustomEvent<{ url: import("./quartz/util/path").FullSlug }>
  prenav: CustomEvent<Record<string, never>>
  themechange: CustomEvent<{ theme: "light" | "dark" }>
  readermodechange: CustomEvent<{ mode: "on" | "off" }>
}

interface Document {
  addEventListener<K extends keyof CustomEventMap>(
    type: K,
    listener: (this: Document, ev: CustomEventMap[K]) => void,
    options?: boolean | AddEventListenerOptions,
  ): void
  removeEventListener<K extends keyof CustomEventMap>(
    type: K,
    listener: (this: Document, ev: CustomEventMap[K]) => void,
    options?: boolean | EventListenerOptions,
  ): void
}

interface Window {
  addCleanup: (fn: (...args: any[]) => void) => void
  spaNavigate: (url: URL, isBack?: boolean) => Promise<void>
}

declare const fetchData: Promise<ContentIndex>
