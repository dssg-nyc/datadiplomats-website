import './Ecosystem.css';

// The three-discipline diagram, directly under the Home hero.
const Ecosystem = () => (
    <section className="home-block academy-preview" aria-labelledby="academy-preview-title">
      <div className="home-wrap academy-preview-wrap">
        <div className="academy-preview-copy">
          <p className="eyebrow">The fellowship at a glance</p>
          <h2 className="display-heading" id="academy-preview-title">Data Diplomats Ecosystem</h2>
          <p>Science, innovation and engineering: three ways to tackle a community problem.</p>
          <dl>
            <div><dt>Social entrepreneurship</dt><dd>Start with a problem a community wants to solve.</dd></div>
            <div><dt>Human-centered AI</dt><dd>Build technology with the people who will use it.</dd></div>
            <div><dt>Social impact analytics and policy research</dt><dd>Use evidence to understand what changed and who benefited.</dd></div>
          </dl>
        </div>
        <div className="academy-preview-player">
          <div className="academy-graphic">
            <svg className="academy-svg" viewBox="47 61 986 1090" role="img"
              aria-label="Three overlapping disciplines: Social Entrepreneurship (Business), Human-Centered AI (Engineering), and Social Impact Analytics (Science). Outside callouts point to the circles and their overlaps.">
              <defs>
                <filter id="acGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="16" />
                </filter>
                <filter id="acGlowCivic" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
                <marker id="acArrowbiz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="ac-arrow-fill ac-arrow-fill-biz" d="M0 0L10 5L0 10Z" /></marker>
                <marker id="acArroweng" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="ac-arrow-fill ac-arrow-fill-eng" d="M0 0L10 5L0 10Z" /></marker>
                <marker id="acArrowsci" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="ac-arrow-fill ac-arrow-fill-sci" d="M0 0L10 5L0 10Z" /></marker>
                <marker id="acArrowcivic" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="ac-arrow-fill ac-arrow-fill-civic" d="M0 0L10 5L0 10Z" /></marker>
                <marker id="acArrowgtm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="ac-arrow-fill ac-arrow-fill-gtm" d="M0 0L10 5L0 10Z" /></marker>
                <marker id="acArrowpolicy" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path className="ac-arrow-fill ac-arrow-fill-policy" d="M0 0L10 5L0 10Z" /></marker>
              </defs>
              <g className="ac-circles">
                <circle className="ac-circle ac-biz" cx="310" cy="487" r="251" />
                <circle className="ac-circle ac-eng" cx="770" cy="487" r="251" />
                <circle className="ac-circle ac-sci" cx="540" cy="714" r="241" />
              </g>
              <g className="ac-lenses" aria-hidden="true">
                <g className="ac-glows" filter="url(#acGlow)">
                  <path className="ac-lens ac-glow-gtm" d="M561 474A251 251 0 0 1 300 738A241 241 0 0 1 561 474Z" />
                  <path className="ac-lens ac-glow-policy" d="M519 474A251 251 0 0 0 780 738A241 241 0 0 0 519 474Z" />
                  <path className="ac-lens ac-glow-core" d="M519 474A241 241 0 0 1 561 474A251 251 0 0 1 540 587.5A251 251 0 0 1 519 474Z" />
                </g>
                <g className="ac-glows" filter="url(#acGlowCivic)">
                  <circle className="ac-lens ac-glow-civic" cx="540" cy="482" r="118" />
                </g>
                <path className="ac-lens ac-lens-civic" d="M540 386.5A251 251 0 0 1 540 587.5A251 251 0 0 1 540 386.5Z" />
                <path className="ac-lens ac-lens-gtm" d="M561 474A251 251 0 0 1 300 738A241 241 0 0 1 561 474Z" />
                <path className="ac-lens ac-lens-policy" d="M519 474A251 251 0 0 0 780 738A241 241 0 0 0 519 474Z" />
                <path className="ac-lens ac-lens-core" d="M519 474A241 241 0 0 1 561 474A251 251 0 0 1 540 587.5A251 251 0 0 1 519 474Z" />
              </g>
              <g className="ac-dots" aria-hidden="true">
                <circle className="ac-dot-biz" cx="505" cy="634" r="8" />
                <circle className="ac-dot-eng" cx="540" cy="634" r="8" />
                <circle className="ac-dot-sci" cx="575" cy="634" r="8" />
              </g>
              <g aria-hidden="true">
                <path className="ac-arrow ac-arrow-biz" d="M 270 179 V 215 Q 270 232 258 244 L 225 301" markerEnd="url(#acArrowbiz)" />
                <path className="ac-arrow ac-arrow-eng" d="M 810 179 V 215 Q 810 232 822 244 L 855 301" markerEnd="url(#acArroweng)" />
                <path className="ac-arrow ac-arrow-civic" d="M 540 267 V 428" markerEnd="url(#acArrowcivic)" />
                <path className="ac-arrow ac-arrow-gtm" d="M 226 874 L 400 681" markerEnd="url(#acArrowgtm)" />
                <path className="ac-arrow ac-arrow-policy" d="M 854 874 L 680 681" markerEnd="url(#acArrowpolicy)" />
                <path className="ac-arrow ac-arrow-sci" d="M 540 994 V 919" markerEnd="url(#acArrowsci)" />
              </g>
              <g className="ac-words" textAnchor="middle">
                <text className="ac-h ac-h-biz" x="292" y="391"><tspan x="292">Social</tspan><tspan x="292" dy="53">Entrepreneurship</tspan></text>
                <text className="ac-tag ac-tag-biz" x="292" y="492">Business</text>
                <text className="ac-h ac-h-eng" x="788" y="391"><tspan x="788">Human-Centered</tspan><tspan x="788" dy="53">AI</tspan></text>
                <text className="ac-tag ac-tag-eng" x="788" y="492">Engineering</text>
                <text className="ac-h ac-h-sci" x="540" y="787"><tspan x="540">Social Impact</tspan><tspan x="540" dy="53">Analytics</tspan></text>
                <text className="ac-tag ac-tag-sci" x="540" y="888">Science</text>
              </g>
              <g className="ac-callouts">
                <text className="ac-call ac-call-biz" x="270" y="112" textAnchor="middle"><tspan x="270">Ventures that solve</tspan><tspan x="270" dy="43">community issues</tspan></text>
                <text className="ac-call ac-call-eng" x="810" y="112" textAnchor="middle"><tspan x="810">Technology designed</tspan><tspan x="810" dy="43">with and for people</tspan></text>
                <text className="ac-call ac-call-civic" x="540" y="200" textAnchor="middle"><tspan x="540">Civic tech built</tspan><tspan x="540" dy="43">for nonprofits</tspan></text>
                <text className="ac-call ac-call-gtm" x="226" y="917" textAnchor="middle"><tspan x="226">Go to market</tspan><tspan x="226" dy="43">impact analysis</tspan></text>
                <text className="ac-call ac-call-policy" x="854" y="917" textAnchor="middle"><tspan x="854">AI policy on</tspan><tspan x="854" dy="43">socioeconomics</tspan></text>
                <text className="ac-call ac-call-sci" x="540" y="1039" textAnchor="middle"><tspan x="540">Evidence on work, wages and opportunity;</tspan><tspan x="540" dy="43">graduates join think tanks</tspan><tspan x="540" dy="43">and research institutes</tspan></text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
);

export default Ecosystem;
