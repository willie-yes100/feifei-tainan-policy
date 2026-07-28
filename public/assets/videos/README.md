# Website video assets

正式網站影片統一使用 MP4（H.264 + AAC）與 16:9 比例。

檔名與資料位置由 `src/data/policies.ts` 集中管理。替換影片時：

1. 將網站版影片放到對應政策資料夾。
2. 更新該政策的 `videoUrl`。
3. 同步替換封面與字幕 URL。
4. 執行 `npm run build` 確認檔案路徑。

建議單支網站影片控制在 25 MB 內。不要放入 ProRes、剪輯工程檔或數 GB 母帶。
