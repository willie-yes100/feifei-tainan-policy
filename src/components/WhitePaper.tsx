export function WhitePaper() {
  return (
    <section className="whitePaperSection" aria-labelledby="white-paper-title">
      <div>
        <span>POLICY WHITE PAPER</span>
        <p>完整政策・正式版本・持續更新</p>
      </div>
      <div>
        <h2 id="white-paper-title">妃妃市長 8 大政策白皮書</h2>
        <p>
          正式 PDF 尚待核定。上線時只要把文件放到
          <code> public/assets/documents/policy-white-paper.pdf</code>
          ，就能直接開放下載，不需要重做網站。
        </p>
      </div>
      <div className="whitePaperAction">
        <button type="button" disabled aria-disabled="true">
          完整白皮書整理中
        </button>
        <small>預留版本日期、檔案大小與更新紀錄</small>
      </div>
    </section>
  );
}
