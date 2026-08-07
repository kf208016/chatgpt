"use client";

import { useEffect, useMemo, useState } from "react";

type Device = "desktop" | "mobile";

type Lesson = {
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  eyebrow: string;
  intro: string;
  steps: string[];
  example?: string;
  pass: string;
};

const lessons: Lesson[] = [
  {
    number: 1,
    eyebrow: "先把壓力放下",
    title: "ChatGPT 不是考試，是你的對話助手",
    subtitle: "先學會聊天，不用背任何術語",
    duration: "4 分",
    intro:
      "你只要用平常說話的方式交代事情。回答不符合期待，也不用重來——直接補充條件，它會接著改。",
    steps: [
      "打開 ChatGPT，先說一件你今天真的想完成的小事。",
      "看到回答後，追問「可以更簡單一點嗎？」或「請舉一個例子」。",
      "把它當成會反覆溝通的同事，不是一次就要答對的搜尋框。",
    ],
    example: "我第一次用 ChatGPT。請用三句話告訴我，你今天能幫我完成哪些事？",
    pass: "你已經送出第一個問題，而且知道可以繼續追問。",
  },
  {
    number: 2,
    eyebrow: "認得畫面就不會慌",
    title: "登入、開新對話、找到歷史紀錄",
    subtitle: "手機和電腦只差在選單位置",
    duration: "7 分",
    intro:
      "主要畫面只有三個重點：輸入框、新對話、舊對話。先認得這三個位置，就能安心開始。",
    steps: [
      "到 chatgpt.com 或開啟官方 App，依畫面提示登入。",
      "在輸入框打字並送出；需要換主題時，就按「新對話」。",
      "舊對話會出現在側邊選單；手機上通常要先點左上角選單圖示。",
    ],
    pass: "你能找到輸入框、新對話與一則舊對話。",
  },
  {
    number: 3,
    eyebrow: "學會最重要的一招",
    title: "用「任務 × 背景 × 要求 × 格式」說清楚",
    subtitle: "好提示詞不是長，是資訊剛剛好",
    duration: "10 分",
    intro:
      "不要只丟一個關鍵字。告訴它要做什麼、為什麼、有哪些限制、最後要長什麼樣子，答案會穩很多。",
    steps: [
      "任務：先說你要它做什麼，例如改寫、整理、規劃。",
      "背景：補上對象、情境與已知資訊。",
      "要求：說清楚語氣、長度、一定要包含或避開的內容。",
      "格式：指定條列、表格、三個版本或可直接貼上的成品。",
    ],
    example:
      "幫我寫一封活動提醒信。對象是已報名但還沒付款的學員；語氣親切、不施壓；120 字內；給我 2 個主旨和可直接寄出的內文。",
    pass: "你能用四個積木，寫出一段可直接使用的提示詞。",
  },
  {
    number: 4,
    eyebrow: "讓回答越改越準",
    title: "追問、改稿、請它先問你",
    subtitle: "第一版只是草稿，第二輪才開始好用",
    duration: "8 分",
    intro:
      "當資訊還不完整，可以先叫 ChatGPT 問你問題；收到草稿後，再指出哪裡太長、太硬或不夠具體。",
    steps: [
      "資訊不足時加一句：「先問我 3 個問題，確認後再開始。」",
      "不要只說不好；指出哪一段、希望改成什麼感覺。",
      "重要內容請它列出假設、可能錯誤與需要查證的地方。",
    ],
    example: "先不要直接回答。請先問我 3 個問題，確認受眾、目的與限制，再幫我完成。",
    pass: "你成功讓同一份回答至少改善一次。",
  },
  {
    number: 5,
    eyebrow: "把日常工作交給它",
    title: "檔案、圖片與即時資訊怎麼用",
    subtitle: "能上傳就少複製，會搜尋就要看來源",
    duration: "10 分",
    intro:
      "依你的方案與介面，可使用檔案、圖片、語音或網頁搜尋等工具。功能名稱可能更新，但使用原則不變。",
    steps: [
      "上傳前先移除身分證號、密碼、客戶機密等敏感內容。",
      "處理文件時說清楚要摘要、比較、擷取，還是改寫成新格式。",
      "詢問最新資訊時，要求附來源與日期，並親自打開關鍵連結核對。",
    ],
    example: "請整理這份文件的 5 個重點，標出每一點來自哪一頁；不確定的地方請直接說不確定。",
    pass: "你知道上傳前要去敏、查最新資訊要核對來源。",
  },
  {
    number: 6,
    eyebrow: "畢業考 · 安心使用",
    title: "驗證答案，保護資料，保留你的判斷",
    subtitle: "AI 可以很有幫助，但不是最後決定者",
    duration: "6 分",
    intro:
      "ChatGPT 可能自信地答錯。醫療、法律、財務、合約與重要數字，都要找原始資料或專業人士確認。",
    steps: [
      "不貼密碼、驗證碼、完整個資與未授權的公司資料。",
      "重要結論至少核對一個可靠的第一手來源。",
      "要寄出、公開、付款或改資料前，由你做最後檢查與決定。",
    ],
    pass: "你能說出：不貼敏感資料、重要資訊要查證、最後決定在人。",
  },
];

const faqs = [
  {
    q: "一定要付費才能學嗎？",
    a: "不用。免費方案就能練習基本對話與提示詞；部分模型、工具與使用額度會依方案和當下介面而異。先用免費方案完成六關，再決定是否需要升級。",
  },
  {
    q: "為什麼別人的按鈕和我不一樣？",
    a: "ChatGPT 的介面與功能會持續更新，手機、電腦、地區與方案也可能不同。請認功能名稱與目的，不用死背位置。",
  },
  {
    q: "回答看起來很有道理，還要查證嗎？",
    a: "要。流暢不等於正確。尤其是最新消息、數字、醫療、法律、財務與重要決策，請要求來源並回到原始資料核對。",
  },
  {
    q: "可以把工作文件直接丟進去嗎？",
    a: "先確認公司政策與你是否有權上傳，再移除客戶個資、商業機密、帳密和未公開內容。不確定時，改用虛構範例或只貼必要片段。",
  },
];

export default function Home() {
  const [device, setDevice] = useState<Device>("desktop");
  const [activeLesson, setActiveLesson] = useState(1);
  const [completed, setCompleted] = useState<number[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const [goal, setGoal] = useState("幫我規劃一篇介紹新產品的社群貼文");
  const [context, setContext] = useState("讀者是第一次認識我們的上班族");
  const [tone, setTone] = useState("親切、清楚、不浮誇");
  const [format, setFormat] = useState("200 字內，先給 3 個標題，再給完整內文");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = window.localStorage.getItem("gpt-school-progress");
      if (!saved) return;
      try {
        const parsed = JSON.parse(saved) as number[];
        setCompleted(parsed.filter((item) => item >= 1 && item <= lessons.length));
      } catch {
        window.localStorage.removeItem("gpt-school-progress");
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem("gpt-school-progress", JSON.stringify(completed));
  }, [completed]);

  const progress = Math.round((completed.length / lessons.length) * 100);

  const generatedPrompt = useMemo(
    () =>
      [`任務：${goal}`, `背景：${context}`, `要求：${tone}`, `輸出格式：${format}`, "如果資訊不足，請先問我最多 3 個問題再開始。"].join(
        "\n",
      ),
    [goal, context, tone, format],
  );

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  const toggleComplete = (lessonNumber: number) => {
    setCompleted((current) =>
      current.includes(lessonNumber)
        ? current.filter((item) => item !== lessonNumber)
        : [...current, lessonNumber].sort((a, b) => a - b),
    );
  };

  const startLearning = () => {
    const next = lessons.find((lesson) => !completed.includes(lesson.number))?.number ?? 1;
    setActiveLesson(next);
    document.getElementById(`lesson-${next}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <main id="top">
      <div className="notice" role="note">
        <span aria-hidden="true">✦</span>
        免費方案就能開始；功能與使用額度會依你的方案及介面更新。
      </div>

      <nav className="course-nav" aria-label="課程進度與裝置選擇">
        <a className="brand" href="#top" aria-label="GPT 好好學首頁">
          <span className="brand-mark" aria-hidden="true">G</span>
          <span>GPT 好好學</span>
        </a>
        <div className="nav-progress" aria-label={`課程完成度 ${progress}%`}>
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <strong>{progress}%</strong>
        </div>
        <div className="device-switch" aria-label="選擇使用裝置">
          <button
            className={device === "desktop" ? "active" : ""}
            onClick={() => setDevice("desktop")}
            aria-pressed={device === "desktop"}
          >
            電腦版
          </button>
          <button
            className={device === "mobile" ? "active" : ""}
            onClick={() => setDevice("mobile")}
            aria-pressed={device === "mobile"}
          >
            手機版
          </button>
        </div>
      </nav>

      <header className="hero section-shell">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="mascot" aria-hidden="true">
          <div className="mascot-face">G</div>
          <div className="mascot-shadow" />
        </div>
        <div className="eyebrow">✦ 免費 · 跟著做就會</div>
        <h1>
          ChatGPT
          <span>新手好好學</span>
        </h1>
        <p className="hero-copy">
          完全不懂 AI 也沒關係。從第一句話到提示詞、檔案與安全觀念，
          <strong> 一關一關練到真的會用。</strong>
        </p>
        <div className="hero-meta" aria-label="課程資訊">
          <span>◷ 約 45 分鐘</span>
          <span>{device === "desktop" ? "▣ 電腦瀏覽器" : "▤ iOS / Android"}</span>
          <span>✓ 完全零基礎</span>
        </div>
        <button className="primary-button" onClick={startLearning}>
          {progress === 0 ? "開始上第 1 課" : progress === 100 ? "重新複習課程" : "繼續我的進度"}
          <span aria-hidden="true">→</span>
        </button>
        <div className="hero-links">
          <a href="#prompt-lab">先玩提示詞練習機</a>
          <a href="#safety">先看安全守則</a>
        </div>
      </header>

      <section className="fear-section section-shell" aria-labelledby="fear-heading">
        <div className="section-kicker">準備出發 · 共 6 關</div>
        <h2 id="fear-heading">你是不是也這樣想？</h2>
        <div className="fear-grid">
          <div className="fear-card">
            <span aria-hidden="true">“</span>
            <p>不知道第一句<br />要打什麼…</p>
          </div>
          <div className="fear-card offset">
            <span aria-hidden="true">?</span>
            <p>回答看起來厲害，<br />卻不敢相信…</p>
          </div>
          <div className="fear-card">
            <span aria-hidden="true">↗</span>
            <p>按鈕好多，<br />怕自己用錯…</p>
          </div>
        </div>
        <div className="reassurance">
          <div className="reassurance-icon" aria-hidden="true">✓</div>
          <div>
            <strong>放心，你不需要一次學會全部。</strong>
            <p>每一關只做一件事，附上可以直接複製的例句；做完按「完成」，進度會留在這台裝置。</p>
          </div>
        </div>
      </section>

      <section className="roadmap section-shell" aria-labelledby="roadmap-heading">
        <div className="roadmap-heading">
          <div>
            <div className="section-kicker">先選你現在最需要的</div>
            <h2 id="roadmap-heading">你的 ChatGPT 學習路線</h2>
          </div>
          <p>第一次用先走完整六關；趕時間的人，可以直接跳到提示詞練習或安全守則。</p>
        </div>
        <div className="route-grid">
          <a className="route-card route-main" href="#lessons">
            <span>主教室 · 6 關</span>
            <strong>從 0 開始學 ChatGPT</strong>
            <p>對話、提示詞、檔案、搜尋與查證，一次打好底。</p>
            <em>留在本頁上課 →</em>
          </a>
          <a className="route-card route-lab" href="#prompt-lab">
            <span>練習教室</span>
            <strong>提示詞組裝機</strong>
            <p>填四格，自動組成一段好用、可複製的提示詞。</p>
            <em>現在就試試 →</em>
          </a>
          <a className="route-card route-safe" href="#safety">
            <span>安心教室</span>
            <strong>AI 安全守則</strong>
            <p>哪些資料不能貼、哪些答案一定要回頭查證。</p>
            <em>先保護自己 →</em>
          </a>
        </div>
      </section>

      <section className="lessons section-shell" id="lessons" aria-labelledby="lessons-heading">
        <div className="lessons-title">
          <div>
            <div className="section-kicker">主教室 · 一次一小步</div>
            <h2 id="lessons-heading">六關學會，真的動手做</h2>
          </div>
          <div className="lesson-counter">
            <strong>{completed.length}</strong> / {lessons.length} 完成
          </div>
        </div>

        <div className="lesson-list">
          {lessons.map((lesson) => {
            const isOpen = activeLesson === lesson.number;
            const isDone = completed.includes(lesson.number);
            return (
              <article
                className={`lesson-card ${isOpen ? "open" : ""} ${isDone ? "done" : ""}`}
                id={`lesson-${lesson.number}`}
                key={lesson.number}
              >
                <button
                  className="lesson-summary"
                  onClick={() => setActiveLesson(isOpen ? 0 : lesson.number)}
                  aria-expanded={isOpen}
                  aria-controls={`lesson-content-${lesson.number}`}
                >
                  <span className="lesson-number">{isDone ? "✓" : lesson.number}</span>
                  <span className="lesson-heading-copy">
                    <small>第 {lesson.number} 課 · {lesson.eyebrow}</small>
                    <strong>{lesson.title}</strong>
                    <em>{lesson.subtitle}</em>
                  </span>
                  <span className="lesson-duration">{lesson.duration}</span>
                  <span className="lesson-toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div className="lesson-content" id={`lesson-content-${lesson.number}`}>
                    <p className="lesson-intro">{lesson.intro}</p>
                    <ol>
                      {lesson.steps.map((step, index) => (
                        <li key={step}>
                          <span>{index + 1}</span>
                          <p>{step}</p>
                        </li>
                      ))}
                    </ol>
                    {lesson.example && (
                      <div className="copy-example">
                        <div>
                          <small>可以直接試這句</small>
                          <p>{lesson.example}</p>
                        </div>
                        <button onClick={() => copyText(lesson.example ?? "", `lesson-${lesson.number}`)}>
                          {copied === `lesson-${lesson.number}` ? "已複製 ✓" : "複製例句"}
                        </button>
                      </div>
                    )}
                    <div className="lesson-pass">
                      <span aria-hidden="true">★</span>
                      <p><strong>過關標準：</strong>{lesson.pass}</p>
                    </div>
                    <button
                      className={`complete-button ${isDone ? "completed" : ""}`}
                      onClick={() => toggleComplete(lesson.number)}
                    >
                      {isDone ? "已完成這一關 ✓" : "我做到了，完成這一關 →"}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="prompt-lab section-shell" id="prompt-lab" aria-labelledby="lab-heading">
        <div className="lab-copy">
          <div className="section-kicker light">練習教室 · 四格就夠</div>
          <h2 id="lab-heading">提示詞組裝機</h2>
          <p>把腦中的模糊想法拆成四格。右邊會自動組成一段可直接貼到 ChatGPT 的完整提示詞。</p>
          <div className="formula">
            <span>任務</span><b>×</b><span>背景</span><b>×</b><span>要求</span><b>×</b><span>格式</span>
          </div>
        </div>
        <div className="lab-workspace">
          <div className="lab-fields">
            <label>
              <span>1. 想完成什麼？</span>
              <textarea value={goal} onChange={(event) => setGoal(event.target.value)} rows={2} />
            </label>
            <label>
              <span>2. 有什麼背景？</span>
              <textarea value={context} onChange={(event) => setContext(event.target.value)} rows={2} />
            </label>
            <label>
              <span>3. 有哪些要求？</span>
              <textarea value={tone} onChange={(event) => setTone(event.target.value)} rows={2} />
            </label>
            <label>
              <span>4. 想要什麼格式？</span>
              <textarea value={format} onChange={(event) => setFormat(event.target.value)} rows={2} />
            </label>
          </div>
          <div className="prompt-output">
            <div className="output-top">
              <span><i /> 你的完整提示詞</span>
              <button onClick={() => copyText(generatedPrompt, "builder")}>{copied === "builder" ? "已複製 ✓" : "複製全部"}</button>
            </div>
            <pre>{generatedPrompt}</pre>
            <a href="https://chatgpt.com/" target="_blank" rel="noreferrer">開啟 ChatGPT 貼上試試 ↗</a>
          </div>
        </div>
      </section>

      <section className="feature-section section-shell" aria-labelledby="features-heading">
        <div className="section-kicker">畢業生加碼 · 不用一次全學</div>
        <h2 id="features-heading">你會在 ChatGPT 看到的四種能力</h2>
        <p className="section-lead">功能是否可用、名稱與額度會依方案和介面更新。先知道「什麼時候用」，比記按鈕位置更重要。</p>
        <div className="feature-grid">
          <article>
            <span aria-hidden="true">Aa</span>
            <small>每天最常用</small>
            <h3>對話與寫作</h3>
            <p>腦力激盪、改寫、摘要、翻譯、規劃與學習。</p>
          </article>
          <article>
            <span aria-hidden="true">▤</span>
            <small>資料很多時</small>
            <h3>檔案與圖片</h3>
            <p>上傳後指定要擷取、比較、分析，還是轉換格式。</p>
          </article>
          <article>
            <span aria-hidden="true">⌕</span>
            <small>資訊會變動時</small>
            <h3>網頁搜尋</h3>
            <p>查最新資料時請它附來源、日期，再親自核對。</p>
          </article>
          <article>
            <span aria-hidden="true">◉</span>
            <small>不方便打字時</small>
            <h3>語音與影像</h3>
            <p>用說的討論、看圖理解；仍要留意環境與隱私。</p>
          </article>
        </div>
      </section>

      <section className="safety section-shell" id="safety" aria-labelledby="safety-heading">
        <div className="safety-card">
          <div className="safety-copy">
            <div className="section-kicker light">安心教室 · 三步保護自己</div>
            <h2 id="safety-heading">貼之前停一下，信之前查一下</h2>
            <p>AI 不是保險箱，也不是最後裁判。記住這三件事，就能避開大多數新手風險。</p>
          </div>
          <div className="safety-rules">
            <div><span>01</span><p><strong>先去敏</strong>不貼密碼、驗證碼、完整個資與公司機密。</p></div>
            <div><span>02</span><p><strong>再查證</strong>數字、時效資訊與重要結論回到原始來源。</p></div>
            <div><span>03</span><p><strong>人決定</strong>寄出、公開、付款、醫療與法律決策由你把關。</p></div>
          </div>
        </div>
        <div className="privacy-note">
          <span aria-hidden="true">◌</span>
          <p>
            想調整對話是否用於改善模型，可到 <strong>設定 → Data Controls</strong> 查看；需要額外隱私時，也可了解「暫時對話」。
          </p>
          <a href="https://help.openai.com/en/articles/7730893-chatgpt-data-controls-faq" target="_blank" rel="noreferrer">官方說明 ↗</a>
        </div>
      </section>

      <section className="faq section-shell" aria-labelledby="faq-heading">
        <div className="section-kicker">卡住先看這裡</div>
        <h2 id="faq-heading">新手最常問的問題</h2>
        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}<span aria-hidden="true">＋</span></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="final-cta section-shell">
        <div className="cta-orbit cta-orbit-one" />
        <div className="cta-orbit cta-orbit-two" />
        <div className="mini-mascot" aria-hidden="true">G</div>
        <div className="section-kicker light">現在輪到你了</div>
        <h2>{progress === 100 ? "六關完成，恭喜你畢業！" : "學會 ChatGPT，從真的問一句開始。"}</h2>
        <p>{progress === 100 ? "把這頁留著，需要時回來複習提示詞與安全守則。" : "不用等準備好。打開第一關，照著例句做一次，你就已經開始了。"}</p>
        <div className="cta-actions">
          <button onClick={startLearning}>{progress === 0 ? "開始第一課 →" : "繼續上課 →"}</button>
          <a href="https://chatgpt.com/" target="_blank" rel="noreferrer">開啟 ChatGPT ↗</a>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#top"><span>G</span> GPT 好好學</a>
        <p>為第一次接觸 AI 的你，做一條安心、能真的走完的學習路線。</p>
        <div>
          <a href="https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq" target="_blank" rel="noreferrer">ChatGPT 官方入門</a>
          <a href="https://help.openai.com/en/articles/9237897-chatgpt-search" target="_blank" rel="noreferrer">搜尋功能說明</a>
          <button onClick={() => setCompleted([])}>清除學習進度</button>
        </div>
      </footer>
    </main>
  );
}
