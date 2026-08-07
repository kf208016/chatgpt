# GPT 好好學｜ChatGPT 新手互動教學

給第一次接觸 AI 的使用者，一條能安心走完的 ChatGPT 學習路線。從第一句對話、提示詞組裝，到檔案、搜尋、隱私與查證觀念，約 45 分鐘完成。

## 🚀 DEMO

**[立即開啟線上教學網站](https://kf208016.github.io/chatgpt/)**

## 網站功能

- 6 關循序漸進的 ChatGPT 新手課程
- 電腦版與手機版教學切換
- 學習進度自動保存在目前裝置
- 提示詞組裝機與一鍵複製
- 檔案、搜尋、隱私與資訊查證教學
- 響應式桌面與手機介面

## 本機開發

需要 Node.js `>=22.13.0`。

```bash
npm ci
npm run dev
```

正式建置與檢查：

```bash
npm run lint
npm run build
npm run pages:build
```

## GitHub Pages

推送至 `main` 後，[GitHub Actions](./.github/workflows/deploy-pages.yml) 會自動建立靜態版本並發布到：

<https://kf208016.github.io/chatgpt/>
