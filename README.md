# Ritsu（律）

個人健康紀錄應用程式。目前提供可切換淺色與深色的前端起始頁。

## 本機開發

首次設定時，pnpm 會安裝專案指定的 Node.js 24.11.0。之後直接執行 `pnpm dev`，pnpm 會以專案指定的 Node.js 啟動。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 檢查

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```
