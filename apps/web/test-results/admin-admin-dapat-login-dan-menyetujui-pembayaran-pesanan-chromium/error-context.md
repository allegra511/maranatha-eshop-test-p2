# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin.spec.ts >> admin dapat login dan menyetujui pembayaran pesanan
- Location: e2e/admin.spec.ts:4:1

# Error details

```
Error: click: Test ended.
Call log:
  - waiting for getByRole('button', { name: 'Masuk' })
    - locator resolved to <button type="submit" class="w-full rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white">Masuk</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <vite-error-overlay></vite-error-overlay> intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <vite-error-overlay></vite-error-overlay> intercepts pointer events
    - retrying click action
      - waiting 100ms
    35 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <vite-error-overlay></vite-error-overlay> intercepts pointer events
     - retrying click action
       - waiting 500ms
    - waiting for element to be visible, enabled and stable

```

```
Error: close: Test ended.
Browser logs:

<launching> /Users/allegra/Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-x64/chrome-headless-shell --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-edgeupdater --disable-extensions --disable-features=AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,HttpsUpgrades,HttpsFirstBalancedModeAutoEnable,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,AvoidCorsURLLoaderRestartOnRedirect,TcpPortRandomizationWin,OptimizationHints,NetworkTimeServiceQuerying,AimEnabled,PreconnectToSearch,msForceBrowserSignIn,msEdgeUpdateLaunchServicesPreferredVersion --enable-features=CDPScreenshotNewSurface,SkipListAccountsWithoutGaiaCookies --allow-pre-commit-input --disable-hang-monitor --disable-ipc-flooding-protection --disable-popup-blocking --disable-prompt-on-repost --disable-renderer-backgrounding --disable-updater-scheduler --force-color-profile=srgb --metrics-recording-only --no-first-run --password-store=basic --use-mock-keychain --no-service-autorun --disable-search-engine-choice-screen --unsafely-disable-devtools-self-xss-warnings --enable-unsafe-swiftshader --edge-skip-compat-layer-relaunch --disable-stack-profiler --disable-infobars --disable-sync --do-not-de-elevate --headless --hide-scrollbars --mute-audio --blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4 --no-sandbox --user-data-dir=/var/folders/26/nphphp1s1rj89qlrpvdfprbr0000gn/T/playwright_chromiumdev_profile-o7N4sK --remote-debugging-pipe --no-startup-window
<launched> pid=66623
[pid=66623][err] [1204/175410.833342:ERROR:ui/display/mac/cv_display_link_mac.mm:192] CVDisplayLinkCreateWithCGDisplay failed. CVReturn: -6670
[pid=66623][err] [1204/175411.183117:ERROR:ui/display/mac/cv_display_link_mac.mm:192] CVDisplayLinkCreateWithCGDisplay failed. CVReturn: -6670
[pid=66623][err] [1204/175411.548537:INFO:CONSOLE:934] "[vite] connecting...", source: http://localhost:5173/@vite/client (934)
[pid=66623][err] [1204/175411.694329:INFO:CONSOLE:1043] "[vite] connected.", source: http://localhost:5173/@vite/client (1043)
[pid=66623][err] [1204/175414.072501:INFO:CONSOLE:29] "ADD TO CART DIPANGGIL", source: http://localhost:5173/src/routes/products/[id]/+page.svelte (29)
[pid=66623][err] [1204/175414.072665:INFO:CONSOLE:30] "Product ID: 1", source: http://localhost:5173/src/routes/products/[id]/+page.svelte (30)
[pid=66623][err] [1204/175414.072768:INFO:CONSOLE:31] "Quantity: 1", source: http://localhost:5173/src/routes/products/[id]/+page.svelte (31)
[pid=66623][err] [1204/175414.072846:INFO:CONSOLE:41] "%c[svelte] console_log_state
[pid=66623][err] %cYour `console.log` contained `$state` proxies. Consider using `$inspect(...)` or `$state.snapshot(...)` instead
[pid=66623][err] https://svelte.dev/e/console_log_state font-weight: bold font-weight: normal", source: http://localhost:5173/node_modules/.vite/deps/warnings-BncIlMox.js?v=9539bcfc (41)
[pid=66623][err] [1204/175414.072962:INFO:CONSOLE:4788] "%c[snapshot] color: grey PERSIST DIPANGGIL: [object Object]", source: http://localhost:5173/node_modules/.vite/deps/index-client-C5d2REG2.js?v=9539bcfc (4788)
[pid=66623][err] [1204/175414.073074:INFO:CONSOLE:39] "PERSIST DIPANGGIL: [object Proxy]", source: http://localhost:5173/src/lib/stores/cart.svelte.ts (39)
[pid=66623][err] [1204/175414.073162:INFO:CONSOLE:41] "LOCAL STORAGE: {"1":1}", source: http://localhost:5173/src/lib/stores/cart.svelte.ts (41)
[pid=66623][err] [1204/175414.073243:INFO:CONSOLE:41] "%c[svelte] console_log_state
[pid=66623][err] %cYour `console.log` contained `$state` proxies. Consider using `$inspect(...)` or `$state.snapshot(...)` instead
[pid=66623][err] https://svelte.dev/e/console_log_state font-weight: bold font-weight: normal", source: http://localhost:5173/node_modules/.vite/deps/warnings-BncIlMox.js?v=9539bcfc (41)
[pid=66623][err] [1204/175414.073400:INFO:CONSOLE:4788] "%c[snapshot] color: grey Cart setelah ditambahkan: [object Object]", source: http://localhost:5173/node_modules/.vite/deps/index-client-C5d2REG2.js?v=9539bcfc (4788)
[pid=66623][err] [1204/175414.073525:INFO:CONSOLE:33] "Cart setelah ditambahkan: [object Proxy]", source: http://localhost:5173/src/routes/products/[id]/+page.svelte (33)
[pid=66623][err] [1204/175414.328650:INFO:CONSOLE:934] "[vite] connecting...", source: http://localhost:5173/@vite/client (934)
[pid=66623][err] [1204/175414.396779:INFO:CONSOLE:1043] "[vite] connected.", source: http://localhost:5173/@vite/client (1043)
[pid=66623][err] [1204/175414.458789:ERROR:ui/display/mac/cv_display_link_mac.mm:192] CVDisplayLinkCreateWithCGDisplay failed. CVReturn: -6670
[pid=66623][err] [1204/175416.185918:INFO:CONSOLE:41] "%c[svelte] console_log_state
[pid=66623][err] %cYour `console.log` contained `$state` proxies. Consider using `$inspect(...)` or `$state.snapshot(...)` instead
[pid=66623][err] https://svelte.dev/e/console_log_state font-weight: bold font-weight: normal", source: http://localhost:5173/node_modules/.vite/deps/warnings-BncIlMox.js?v=9539bcfc (41)
[pid=66623][err] [1204/175416.186091:INFO:CONSOLE:4788] "%c[snapshot] color: grey PERSIST DIPANGGIL: [object Object]", source: http://localhost:5173/node_modules/.vite/deps/index-client-C5d2REG2.js?v=9539bcfc (4788)
[pid=66623][err] [1204/175416.186429:INFO:CONSOLE:39] "PERSIST DIPANGGIL: [object Proxy]", source: http://localhost:5173/src/lib/stores/cart.svelte.ts (39)
[pid=66623][err] [1204/175416.186677:INFO:CONSOLE:41] "LOCAL STORAGE: {}", source: http://localhost:5173/src/lib/stores/cart.svelte.ts (41)
[pid=66623][err] [1204/175416.633843:ERROR:ui/display/mac/cv_display_link_mac.mm:192] CVDisplayLinkCreateWithCGDisplay failed. CVReturn: -6670
[pid=66623][err] [1204/175416.711705:INFO:CONSOLE:934] "[vite] connecting...", source: http://localhost:5173/@vite/client (934)
[pid=66623][err] [1204/175416.843978:INFO:CONSOLE:1043] "[vite] connected.", source: http://localhost:5173/@vite/client (1043)
[pid=66623] <gracefully close start>
[pid=66623] <forcefully close>
[pid=66623] <kill>
[pid=66623] <will force kill>
```