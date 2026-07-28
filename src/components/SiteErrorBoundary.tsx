import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  failed: boolean;
};

export class SiteErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // 錯誤畫面刻意不輸出技術堆疊或可能含敏感資訊的內容。
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="siteError" role="alert">
          <span>妃</span>
          <h1>網站內容暫時無法完整顯示</h1>
          <p>請重新整理頁面；政策資料與影片本身不會因此遺失。</p>
          <button type="button" onClick={() => window.location.reload()}>
            重新整理
          </button>
        </main>
      );
    }
    return this.props.children;
  }
}
