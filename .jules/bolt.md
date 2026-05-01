## 2025-02-27 - LocalStorage Parsing Bottleneck in List Rendering
**Learning:** Calling `localStorage.getItem` and `JSON.parse` inside a `useEffect` for every item in a virtualized list causes significant main-thread blocking and stuttering during scroll, as every new item mounted triggers synchronous parsing of potentially large storage strings.
**Action:** Memoize/cache `localStorage` reads at the module level when accessed by frequently rendered child components, updating the cache on writes and cross-tab `storage` events.
