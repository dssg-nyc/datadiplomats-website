import PropTypes from 'prop-types';
import pool from '../data/applicantPool2026.json';
import worldShape from '../data/applicantMapShape.json';
import ApplicantAffiliationPack from './ApplicantAffiliationPack';

const hubs = [
  ['United States',49,-101,40], ['South Asia',18,76,27],
  ['Europe and Turkey',8,20,50], ['Canada and other Americas',5,-102,62],
  ['East Asia and Oceania',5,133,10], ['Africa',4,19,3],
];
const goals = [
  [0,'Build skills and a career','Learn from mentors, gain experience, build a portfolio.'],
  [1,'Help nonprofits and communities','Use data and technology to meet community needs.'],
  [2,'Build something people can use','Apply skills on a real project, from idea to delivery.'],
  [3,'Work and learn alongside peers','Collaborate across disciplines and meet practitioners.'],
];
export const extraSlides = [
  { key:'world', color:'paper', topic:'The map', title:'The U.S. was the largest hub.', note:'South Asia ranked second in an early 2027 cohort snapshot.', footer:'Earlier snapshot: 106 unique applicants, 89 placed, 17 unknown. Locations were partly inferred from application clues. Not the final 134.', source:'Planning snapshot' },
  { key:'employment', color:'mint', topic:'Employment', title:'Employment was nearly evenly split.', note:'65 said they weren’t currently employed; 62 said they were.', footer:'2027 cohort only. The 2026 form did not ask this question. “No” does not necessarily mean someone was looking for work.' },
  { key:'affiliations', color:'navy', topic:'Affiliations', title:'Applicants came from campus and industry.', note:'Universities and workplaces named by 2027 cohort applicants.', footer:'Self-reported affiliations.' },
  { key:'goals', color:'sunset', topic:'Ambitions', title:'Applicants wanted skills they could put to work.', note:'Four ambitions in 134 answers from 2027 cohort applicants.', footer:'Phrase-based grouping of the motivation question. One answer could count toward more than one ambition.' },
];

function WorldPlot(){
  return <figure className="ar-plot ar-world">
    <svg viewBox="0 0 282 118" aria-hidden="true">
      <path d={worldShape} fill="#dfe4e9" stroke="#fff" strokeWidth=".37" />
      {hubs.map(([label,n,lon,lat])=>{
        const x=(lon+180)*.77+2,y=(83-lat)*.79+2;
        return <g key={label}><circle cx={x} cy={y} r={n>=18?'9':'6.7'} fill={n>=18?'#a4440d':'#102951'} stroke="white" strokeWidth="1.2" /><text x={x} y={y+.25} dominantBaseline="central" textAnchor="middle">{n}</text></g>;
      })}
    </svg>
    <figcaption>Estimated locations · 89 placed, by hub</figcaption>
    <ul className="ar-hubs">{hubs.map(([label,n])=><li key={label}><span>{label}</span><b>{n}</b></li>)}</ul>
  </figure>;
}
function EmploymentPlot(){
  const counts=pool.employment;
  const rows=[['No',counts.no,'#b74a0b'],['Yes',counts.yes,'#13366a'],['Maybe',counts.unclear,'#b8c5d6']];
  return <figure className="ar-plot ar-employment">
    <div className="ar-job-strip" aria-hidden="true">{rows.map(([label,n,color])=><i key={label} style={{flex:n,background:color}} />)}</div>
    <ul className="ar-job-rows">{rows.map(([label,n,color])=><li key={label}><span><i style={{background:color}} aria-hidden="true"/>{label}</span><strong>{n}</strong><span>{Math.round(100*n/pool.periods[1].people)}%</span></li>)}</ul>
    <figcaption>“Are you currently employed?” · 134 applicant answers</figcaption>
  </figure>;
}
function GoalsPlot(){
  return <figure className="ar-plot ar-goals">
    <ul>{goals.map(([theme,label,desc],i)=>{
      const count=pool.themes[theme].counts[1];
      const p=Math.round(100*count/pool.periods[1].people);
      return <li key={label} data-goal={i}>
        <div><strong>{label}</strong><b>{p}%</b></div>
        <div className="ar-goal-line" aria-hidden="true"><i style={{width:`${p}%`}} /></div>
        <span>{desc}</span>
      </li>;
    })}</ul>
    <figcaption>Share of respondents who mentioned each theme</figcaption>
  </figure>;
}
export function ExtraPlot({kind,active}){
  if(kind==='world') return <WorldPlot />;
  if(kind==='employment') return <EmploymentPlot />;
  if(kind==='affiliations') return <ApplicantAffiliationPack active={active} />;
  return <GoalsPlot />;
}
ExtraPlot.propTypes = {kind:PropTypes.oneOf(['world','employment','affiliations','goals']).isRequired,active:PropTypes.bool.isRequired};
