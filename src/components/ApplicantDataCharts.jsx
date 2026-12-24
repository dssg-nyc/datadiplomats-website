import data from '../data/applicantPool2026.json';
import './ApplicantPoolStory.css';

const [prior, current] = data.periods;
const p = (a, n) => Math.round(a / n * 100);

export function VolumeChart() {
  const x = (day) => 38 + day / 39 * 440;
  const y = (value) => 220 - value / 140 * 194;
  return <figure className="ap-card ap-volume">
    <figcaption><h3>Applications accelerated late</h3><p>Cumulative unique applicants since the first submission in each cycle</p></figcaption>
    <svg viewBox="0 0 510 260" role="img" aria-labelledby="ap-chart-title ap-chart-desc">
      <title id="ap-chart-title">Cumulative unique applicants by day of recruiting cycle</title>
      <desc id="ap-chart-desc">Both cycles reached 31 applicants by day 28. The earlier cycle ended after 31 days with 37 applicants. The newer had 53 on day 31 and ended on day 39 with 134. Full values are in the chart data table.</desc>
      {[0, 35, 70, 105, 140].map((v) => <g key={v} className="ap-axis"><path d={`M 38 ${y(v)} H 478`} /><text textAnchor="end" x="30" y={y(v)+4}>{v}</text></g>)}
      {[0, 7, 14, 21, 28, 39].map((v) => <text className="ap-tick" key={v} textAnchor="middle" x={x(v)} y="245">{v === 0 ? 'Start' : v}</text>)}
      {[1, 2].map((j) => <g key={j} className={`ap-line-${j}`}>
        <polyline points={data.trajectory.filter((row) => row[j] !== null).map((r) => `${x(r[0])},${y(r[j])}`).join(' ')} />
        {data.trajectory.filter((row) => row[j] !== null && row[0] > 0).map((r) => <circle key={r[0]} cx={x(r[0])} cy={y(r[j])} r="4" />)}
      </g>)}
      <text className="ap-chart-number ap-chart-prior" x={x(31)+9} y={y(37)+5}>37</text>
      <text className="ap-chart-number ap-chart-current" x={x(39)+12} y={y(134)+5}>134</text>
    </svg>
    <div className="ap-legend"><span><i /> {prior.label}</span><span><i /> {current.label}</span><span>Horizontal axis: cycle day</span></div>
    <details><summary>See chart data</summary><table><thead><tr><th scope="col">Cycle day</th><th scope="col">{prior.label}</th><th scope="col">{current.label}</th></tr></thead><tbody>{data.trajectory.map(([day, baseline, next]) => <tr key={day}><th scope="row">{day === 0 ? 'Start' : day}</th><td>{baseline ?? 'Cycle ended'}</td><td>{next}</td></tr>)}</tbody></table></details>
  </figure>;
}

export function ThemeChart() {
  return <figure className="ap-card ap-themes">
    <figcaption><h3>What brought people here?</h3><p>Share of applicants whose motivation answer contained each theme cue. Categories overlap.</p></figcaption>
    <div className="ap-legend ap-shift-legend"><span><i /> {prior.label} (37)</span><span><i /> {current.label} (134)</span></div>
    <div className="ap-shift-axis" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
    {data.themes.map(({ label, counts }) => {
      const [earlier, later] = counts.map((n, j) => n === null ? null : p(n, data.periods[j].people));
      return <div className="ap-theme" key={label}>
        <h4>{label}</h4>
        <p className="ap-shift-values">
          <span><span className="ap-sr-only">{prior.label}: </span>{earlier === null ? 'Fewer than 5' : `${earlier}% (${counts[0]})`}</span>
          <span aria-hidden="true">{earlier === null ? '·' : '→'}</span>
          <span><span className="ap-sr-only">{current.label}: </span>{later}% ({counts[1]})</span>
        </p>
        <div className="ap-shift-rail" aria-hidden="true">
          {earlier !== null && <><span className="ap-shift-range" style={{ left: `${earlier}%`, width: `${later-earlier}%` }} /><span className="ap-shift-dot-old" style={{ left: `${earlier}%` }} /></>}
          <span className="ap-shift-dot-new" style={{ left: `${later}%` }} />
        </div>
      </div>;
    })}
    <p className="ap-caption">A missing 2026 point means a small count was suppressed. Percentages are rounded. These are language signals, not answers to a ranking question.</p>
  </figure>;
}
