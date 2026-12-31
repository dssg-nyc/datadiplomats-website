import PropTypes from 'prop-types';
import './Venn.css';

// The three-circle diagram used on Home and Volunteer. The keys keep the colours:
// biz is navy (top left), eng orange (top right), sci green (bottom).
const CIRCLES = [['biz', 292, 391], ['eng', 788, 391], ['sci', 540, 787]];
const CALLOUTS = [['biz', 270, 112], ['eng', 810, 112], ['civic', 540, 200], ['gtm', 226, 917], ['policy', 854, 917], ['sci', 540, 1039]];

const Lines = ({ className, x, y, step, lines }) => (
  <text className={className} x={x} y={y}>
    {lines.map((line, index) => <tspan key={line} x={x} dy={index ? step : 0}>{line}</tspan>)}
  </text>
);

Lines.propTypes = {
  className: PropTypes.string.isRequired,
  x: PropTypes.number.isRequired,
  y: PropTypes.number.isRequired,
  step: PropTypes.number.isRequired,
  lines: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const Venn = ({ label, words, calls }) => (
  <div className="academy-graphic">
    <svg className="academy-svg" viewBox="47 61 986 1090" role="img"
      aria-label={label}>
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
        {CIRCLES.map(([key, x, y]) => (
          <g key={key}>
            <Lines className={`ac-h ac-h-${key}`} x={x} y={y} step={53} lines={words[key].lines} />
            <text className={`ac-tag ac-tag-${key}`} x={x} y={y + 101}>{words[key].tag}</text>
          </g>
        ))}
      </g>
      <g className="ac-callouts" textAnchor="middle">
        {CALLOUTS.map(([key, x, y]) => <Lines key={key} className={`ac-call ac-call-${key}`} x={x} y={y} step={43} lines={calls[key]} />)}
      </g>
    </svg>
  </div>
);

Venn.propTypes = {
  label: PropTypes.string.isRequired,
  words: PropTypes.object.isRequired,
  calls: PropTypes.object.isRequired,
};

export default Venn;
