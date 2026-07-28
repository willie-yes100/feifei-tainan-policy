# 妃妃市長 8 大政策｜接棒台南

台南市長候選人陳亭妃的公開政策影音網站。網站以 8 支政策動畫為入口，集中呈現科技、農漁牧、觀光、文化、美食、福利、交通與親子友善政策。

本專案是獨立的 Vite + React + TypeScript 靜態網站：

- 不需要 ChatGPT 或 Workspace 登入。
- 不依賴 `chatgpt.site`、私人 API 或資料庫。
- 手機、平板、桌機與競選總部大螢幕均可瀏覽。
- 推送到 `main` 後，由 GitHub Actions 自動部署 GitHub Pages。

正式網址：

`https://willie-yes100.github.io/feifei-tainan-policy/`

## 技術

- Node.js 24
- Vite 8
- React 19
- TypeScript 7
- 純 CSS
- GitHub Pages + GitHub Actions

## 本機安裝

```bash
npm ci
```

如果是第一次建立 lockfile，可使用：

```bash
npm install
```

## 本機預覽

```bash
npm run dev
```

Vite 會顯示本機預覽網址。網站正式部署在 Repository 子目錄，因此不要把資源路徑改成寫死的 `/assets/...`。

## Build

```bash
npm run build
```

產出位置：

```text
dist/
```

完整檢查：

```bash
npm run check
```

## GitHub Pages 部署

部署工作流位於：

```text
.github/workflows/deploy-pages.yml
```

觸發方式：

- 推送到 `main`
- 在 GitHub Actions 手動執行 `workflow_dispatch`

Repository 設定：

1. 開啟 `Settings`
2. 選擇 `Pages`
3. 在 `Build and deployment` 將 `Source` 設為 `GitHub Actions`
4. 等待 `Deploy GitHub Pages` 完成

工作流只使用 GitHub 官方 Pages Actions，不需要 Personal Access Token。

## 目錄

```text
.
├── .github/workflows/deploy-pages.yml
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero/
│   │   │   ├── policies/
│   │   │   ├── maps/
│   │   │   ├── og/
│   │   │   └── ui/
│   │   ├── videos/
│   │   ├── subtitles/
│   │   └── documents/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── 404.html
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts
```

## 修改政策資料

8 大政策統一集中在：

```text
src/data/policies.ts
```

每一筆政策包含：

- `id`
- `slug`
- `episode`
- `title`
- `shortTitle`
- `hook`
- `headline`
- `description`
- `stats`
- `actions`
- `locations`
- `relatedPolicies`
- `videoUrl`
- `posterUrl`
- `subtitleUrl`
- `sources`
- `updatedAt`
- `themeColor`
- `accentColor`

修改政策時不需要逐頁改 React 元件。

地圖節點：

```text
src/data/mapLocations.ts
```

政策來源：

```text
src/data/sources.ts
```

## 替換影片

影片依政策存放：

```text
public/assets/videos/<policy>/
```

建議規格：

- MP4
- H.264
- AAC
- 16:9
- 1280×720 或 1920×1080
- 建議單支控制在 25 MB 內
- 加入 Fast Start，讓瀏覽器可提早播放

替換步驟：

1. 上傳網站版 MP4。
2. 到 `src/data/policies.ts` 更新 `videoUrl`。
3. 把 WebP 封面放入 `public/assets/images/policies/`。
4. 更新 `posterUrl`。
5. 如果有 WebVTT 字幕，放入 `public/assets/subtitles/` 並更新 `subtitleUrl`。
6. 執行 `npm run build`。

網站同一時間只建立一個政策播放器，不會在首屏一次下載 8 支影片。

不要提交：

- ProRes
- 數 GB 未壓縮母帶
- Premiere、Final Cut、DaVinci Resolve 工程檔
- 未授權配樂
- 未授權字型

影片若超過 GitHub Pages 合理使用範圍，將 `videoUrl` 改成 Cloudflare R2、Vimeo 或 YouTube 的公開 HTTPS 網址即可；元件不需要重寫。

### GitHub Pages 影片建置

目前已上線的影片以二進位分段保存在 `.media-chunks/`。執行
`npm run build` 時，`scripts/restore-media.mjs` 會先還原 MP4，並以檔案大小與
SHA-256 驗證內容，再交由 Vite 建置。這讓 Repository 可以透過 GitHub App
安全提交大型影片，也不需要把 Token、外部影片主機或登入憑證寫進專案。

## 圖片與社群分享

政策封面：

```text
public/assets/images/policies/
```

Open Graph 圖：

```text
public/assets/images/og/feifei-policy-og.jpg
```

OG 圖固定使用 1200×630。更新圖後同步確認 `index.html` 的 OG 與 Twitter meta。

## 字幕

字幕使用 WebVTT：

```text
public/assets/subtitles/<policy>.vtt
```

在 `src/data/policies.ts` 設定對應的 `subtitleUrl` 後，播放器會自動出現繁體中文字幕軌。

## 政策白皮書

正式白皮書預留位置：

```text
public/assets/documents/policy-white-paper.pdf
```

文件核定後：

1. 放入 PDF。
2. 把 `src/components/PolicyArchive.tsx` 的 disabled 按鈕改為下載連結。
3. 更新檔案日期與版本說明。

## GitHub Pages 子目錄

`vite.config.ts` 已設定：

```ts
base: "/feifei-tainan-policy/"
```

React 元件使用 `import.meta.env.BASE_URL` 產生資源網址。不要改成：

```text
/assets/...
```

否則部署到 GitHub Pages 後會找不到圖片與影片。

## 自訂網域

確定正式網域後：

1. 先在 GitHub 驗證網域。
2. 到 Repository `Settings → Pages` 填入 `Custom domain`。
3. 在 DNS 服務商設定 CNAME 或 A 紀錄。
4. 等待 TLS 憑證生效。
5. 開啟 `Enforce HTTPS`。
6. 更新 `index.html`、`robots.txt` 與 `sitemap.xml` 裡的正式網址。
7. GitHub 產生 `CNAME` 後保留該檔案。

沒有核定網域前，不要加入假的 `CNAME`。

## 安全

本網站不需要任何前端秘密。禁止提交：

- GitHub 帳號密碼
- Personal Access Token
- API Key
- 私鑰
- `.env`
- 私人證件
- 未公開內部文件

`VITE_*` 環境變數會被打包到瀏覽器，不能存放秘密。

更多說明見 [SECURITY.md](SECURITY.md)。

## 目前素材狀態

已上線：

- EP01 科技
- EP02 農漁牧
- EP08 姐姐

待補：

- EP03 觀光正式影片、封面、字幕
- EP04 文化正式影片、封面、字幕
- EP05 美食正式影片、封面、字幕
- EP06 福利正式影片、封面、字幕
- EP07 交通正式影片、封面、字幕
- 三支現有影片的正式 WebVTT 字幕
- 正式政策白皮書 PDF
- 各政策可公開查核的外部來源連結

## Copyright

使用與授權說明見 [COPYRIGHT.md](COPYRIGHT.md)。
