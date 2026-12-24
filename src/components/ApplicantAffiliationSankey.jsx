import { Fragment } from 'react';
import data from '../data/applicantAffiliationMotivations.json';

const groups = [
  { label: 'College/university only', size: data.scope.college, ink: '#183760', ribbon: '#7d9abc' },
  { label: 'Company only', size: data.scope.company, ink: '#a4440d', ribbon: '#e7aa7e' },
];
const left = 4, right = 104, scale = 0.56;
const heights = groups.map((_, g) => data.themes.reduce((count, row) => count + row.counts[g], 0) * scale);
const origins = [8, 28 + heights[0]];
const cursor = [...origins];
let destination = 4;
const rows = data.themes.map(({ label, counts }) => {
  const top = destination;
  const paths = groups.map((group, g) => {
    const y = cursor[g], t = destination, h = scale * counts[g];
    destination += h;
    cursor[g] += h;
    const path = `M${left+6},${y} C50,${y} 68,${t} ${right},${t} L${right},${t+h} C74,${t+h} 50,${y+h} ${left+6},${y+h} Z`;
    return { path, t, h, ...group };
  });
  const center = (top + destination) / 2;
  destination += 12;
  return { label, counts, paths, center };
});
const pct = (count, g) => `${Math.round(100 * count / groups[g].size)}%`;

export default function ApplicantAffiliationSankey() {
  const { both, mixed_uncertain: uncertain, other, none } = data.scope;
  return <figure className="ar-plot ar-sankey">
    <div className="ar-sankey-legend">
      {groups.map(({ label, size, ink }) => <span key={label}><i style={{ background: ink }} aria-hidden="true" />{label} ({size})</span>)}
    </div>
    <svg viewBox={`0 0 314 ${Math.ceil(destination - 2)}`} aria-hidden="true" focusable="false">
      {rows.map(({ label, paths }, ri) => <Fragment key={label}>
        {paths.map(({ path, ribbon, label: group }) => <path key={group} d={path} fill={ribbon} fillOpacity={ri === 1 || ri === 2 ? 0.94 : 0.68} stroke="white" strokeWidth="0.8" />)}
      </Fragment>)}
      {groups.map(({ ink, label }, g) => <rect key={label} x={left} y={origins[g]} width="6" height={heights[g]} rx="1" fill={ink} />)}
      {rows.map(({ label, counts, paths, center }) => <g key={label}>
        {paths.map(({ label: group, t, h, ink }) => <rect key={group} x={right} y={t} width="6" height={h} fill={ink} stroke="white" strokeWidth="0.5" />)}
        <text className="ar-sankey-theme" x="116" y={center-1}>{label === 'Responsible or accessible AI/data' ? 'Responsible/accessible AI/data' : label}</text>
        <text className="ar-sankey-values" x="116" y={center+11}>
          {groups.map(({ label: group, ink }, g) => <tspan key={group} x={g === 0 ? 116 : 209} fill={ink}>{`${counts[g]}/${groups[g].size} · ${pct(counts[g], g)}`}</tspan>)}
        </text>
      </g>)}
    </svg>
    <ul className="ar-a11y" aria-label="Affiliation motivation data">
      {rows.map(({ label, counts }) => <li key={label}>{label}: {groups.map(({ label: group, size }, g) => `${group}, ${counts[g]} of ${size} (${pct(counts[g], g)})`).join('; ')}</li>)}
    </ul>
    <figcaption>Ribbon width counts mentions; people can appear in several ribbons. Percentages are within each group. Not charted: {both} both, {uncertain} mixed/unclear, {other} other affiliations and {none} with no identifiable affiliation.</figcaption>
  </figure>;
}
