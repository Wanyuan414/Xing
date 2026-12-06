import "./App.css";

const features = [
  {
    number: "01",
    icon: "✳",
    title: "灵感，即刻生成",
    description: "输入一个想法，AI 就能帮你拓展方向、整理思路，让创意从第一步就变得简单。",
    tag: "AI 灵感引擎",
  },
  {
    number: "02",
    icon: "⌘",
    title: "复杂工作，轻松完成",
    description: "把繁琐任务交给 AI 助手。分析资料、撰写内容、总结重点，专注真正重要的事。",
    tag: "智能工作流",
  },
  {
    number: "03",
    icon: "◈",
    title: "团队协作，自然流畅",
    description: "在共享空间中沉淀知识、同步进度，让每位成员都能和 AI 一起高效协作。",
    tag: "团队知识库",
  },
];

function ArrowUpRight() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#" aria-label="NOVA 首页">
          <span className="brand-mark">✳</span>
          <span>NOVA</span>
        </a>

        <div className="nav-links">
          <a href="#features">产品功能</a>
          <a href="#stories">用户故事</a>
          <a href="#about">关于 NOVA</a>
        </div>

        <a className="nav-cta" href="#signup">
          免费体验 <ArrowUpRight />
        </a>
      </nav>

      <section className="hero" id="about">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            下一代 AI 工作空间
          </div>

          <h1>
            让想象力
            <br />
            <span>成为生产力。</span>
          </h1>

          <p className="hero-description">
            NOVA 将强大的 AI 能力融入每一天的工作。
            <br className="desktop-break" />
            从灵感到成果，让每个好想法都更进一步。
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#signup">
              开始免费体验 <ArrowUpRight />
            </a>
            <a className="text-link" href="#features">
              探索产品功能 <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="social-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>林</span>
              <span>陈</span>
              <span>周</span>
              <span>+</span>
            </div>
            <p>
              已有 <strong>12,000+</strong> 位创意者加入
            </p>
          </div>
        </div>

        <div className="hero-visual" aria-label="NOVA AI 工作空间预览">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="glow-orb">
            <div className="orb-core">✳</div>
          </div>

          <div className="floating-card card-prompt">
            <span className="card-icon">✦</span>
            <div>
              <small>灵感助手</small>
              <p>帮我开启新的可能...</p>
            </div>
          </div>

          <div className="floating-card card-result">
            <div className="result-heading">
              <span className="result-sparkle">✳</span>
              <span>灵感已准备就绪</span>
              <span className="result-check">✓</span>
            </div>
            <div className="result-line line-long" />
            <div className="result-line line-medium" />
            <div className="result-pills">
              <span>创意方向</span>
              <span>下一步计划</span>
            </div>
          </div>

          <div className="floating-label label-left">
            <span>✦</span> 思考更进一步
          </div>
          <div className="floating-label label-right">
            <span>●</span> 在线协作中
          </div>
        </div>
      </section>

      <section className="trust-bar" aria-label="用户评价">
        <p>为好奇心而造，被优秀团队所信赖</p>
        <div className="trust-logos">
          <span>◉&nbsp; northstar</span>
          <span>✳&nbsp; FORM</span>
          <span>◈&nbsp; studio.01</span>
          <span>⌘&nbsp; craftworks</span>
        </div>
      </section>

      <section className="features section" id="features">
        <div className="section-heading">
          <div>
            <div className="eyebrow">更好的工作方式</div>
            <h2>
              AI 不只是工具，
              <br />
              更是你的 <span>新搭档。</span>
            </h2>
          </div>
          <p>
            从灵感捕捉到团队协作，
            <br />
            让每一步都清晰、顺畅、有创造力。
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-topline">
                <span className="feature-icon">{feature.icon}</span>
                <span className="feature-number">{feature.number}</span>
              </div>
              <span className="feature-tag">{feature.tag}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#signup" className="feature-link" aria-label={`${feature.title}，了解更多`}>
                了解更多 <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="story section" id="stories">
        <div className="story-card">
          <div className="story-visual">
            <div className="story-ring ring-a" />
            <div className="story-ring ring-b" />
            <div className="story-center">N</div>
            <span className="story-star star-a">✦</span>
            <span className="story-star star-b">✳</span>
          </div>
          <div className="story-copy">
            <div className="eyebrow">来自用户的真实故事</div>
            <blockquote>
              “NOVA 帮我们把零散的灵感变成了真正的产品。现在，我们把时间花在创造上，而不是寻找方向。”
            </blockquote>
            <div className="story-author">
              <div className="author-avatar">J</div>
              <div>
                <strong>Jamie Lin</strong>
                <span>Northstar 创意总监</span>
              </div>
            </div>
          </div>
          <div className="story-metric">
            <strong>3.2<span>×</span></strong>
            <span>团队创意产出提升</span>
          </div>
        </div>
      </section>

      <section className="signup section" id="signup">
        <div className="signup-glow" />
        <div className="eyebrow">从一个好想法开始</div>
        <h2>
          下一步，交给 <span>NOVA。</span>
        </h2>
        <p>免费开启你的 AI 工作空间，让想法更快抵达未来。</p>
        <a className="button button-light" href="mailto:hello@nova.ai">
          免费注册 <ArrowUpRight />
        </a>
        <small>无需信用卡 · 几秒钟即可开始</small>
      </section>

      <footer className="footer">
        <a className="brand" href="#" aria-label="NOVA 首页">
          <span className="brand-mark">✳</span>
          <span>NOVA</span>
        </a>
        <span>© 2025 NOVA AI. 为创造而生。</span>
        <a href="mailto:hello@nova.ai">联系我们 ↗</a>
      </footer>
    </main>
  );
}

export default App;