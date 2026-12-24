import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import pool from '../data/applicantPool2026.json';
import siteProperties from '../data/siteproperties.json';
import voices from '../data/applicantVoices.json';
import './ApplicantReel.css';
import { extraSlides, ExtraPlot } from './ApplicantReelExtra';
import ApplicantAffiliationSankey from './ApplicantAffiliationSankey';

const [prior, recent] = pool.periods;
const cards = [
  { key:'growth', color:'sun', topic:'The jump', title:'The applicant pool more than tripled.', note:'97 more unique applicants. That is 262% growth across the two cohorts.', footer:'One person counted once per cohort.' },
  { key:'reach', color:'navy', topic:'The reach', title:'Most of the newer pool was outside Greater NYC.', note:'Greater NYC grew too, from 37 to 45 applicants.', footer:'Location was self-reported. Four applicants were unsure.' },
  { key:'timing', color:'mint', topic:'The late surge', title:'The newer pool pulled ahead late.', note:'Both had 31 applicants at day 28. Then the newer pool jumped to 53 by day 31.', footer:'The newer submission span was eight days longer. Timing does not explain why people applied.' },
  { key:'practice', color:'sunset', topic:'The work', title:'Hands-on work came up more often.', note:'Hands-on practice showed up in 44% of newer motivation answers, up from 27%.', footer:'Phrase-based coding; prompts differed and themes can overlap.' },
  ...extraSlides,
  { key:'affiliation-motivation', color:'mint', topic:'Goals by affiliation', title:'Hands-on work and public benefit showed the clearest gaps.', note:'What applicants mentioned, by the type of affiliation they listed.', footer:'Affiliation does not establish enrollment or full-time work.' },
  { key:'voices', color:'paper', topic:'In their words', title:'Build with communities.', note:'A 2027 cohort applicant on building community trust.', source:'2027 applicant questionnaires' },
];
const deck = ['growth','reach','world','timing','practice','affiliations','employment','goals','affiliation-motivation','voices'].map(key=>cards.find(c=>c.key===key));
const fmt = (n) => String(n).padStart(2,'0');
const pct = (n, d) => Math.round(100*n/d);

export function GrowthPlot() {
  return <figure className="ar-plot ar-pool">
    {pool.periods.map((item, i)=><div key={item.label} className="ar-pool-row">
      <div><span>{item.label}</span><strong>{item.people}</strong></div>
      <div aria-hidden="true"><b style={{width:`${item.people/recent.people*100}%`}} className={i?'ar-bar ar-bar-hot':'ar-bar'} /></div>
    </div>)}
    <figcaption>Unique applicants · bars use the same scale</figcaption>
  </figure>;
}

function ReelFigure({ kind, active }) {
  if (kind==='voices') return <div className="ar-voices">
    {voices.map((quote,i)=><div className="ar-voice" key={quote}>
      <span aria-hidden="true">“</span><blockquote>{quote}</blockquote>
      <span className="ar-a11y">Applicant excerpt {i+1}</span>
    </div>)}
  </div>;
  if (kind==='growth') return <GrowthPlot />;
  if (kind==='affiliation-motivation') return <ApplicantAffiliationSankey />;
  if (kind==='reach') return <figure className="ar-plot ar-reach">
    <div className="ar-reach-stat"><strong>{pct(recent.outside,recent.people)}%</strong><span>of 2027 cohort applicants<br/>outside Greater NYC</span></div>
    <svg viewBox="0 0 240 74" role="img" aria-label="134 applicants: 45 in Greater NYC, 85 outside and four unsure">
      {Array.from({length:recent.people},(_,i)=>{const x=5+i%20*12,y=5+Math.floor(i/20)*10.5;
        return i>=recent.metro+recent.outside ? <rect key={i} x={x-3} y={y-3} width="6" height="6" rx=".5" fill="#52617b"/> : <circle key={i} cx={x} cy={y} r="3.35" fill={i<recent.metro?'#102951':'#fff'} stroke={i<recent.metro?'#102951':'#b64a10'} strokeWidth="1.4"/>;
      })}
    </svg>
    <figcaption><span>● 45 in Greater NYC</span> <span className="ar-warm">○ 85 outside</span> <span>■ 4 unsure</span></figcaption>
  </figure>;
  if (kind==='timing') {
    const X=(day)=>32+day/39*199,Y=(count)=>135-count/140*115;
    return <figure className="ar-plot ar-timing">
      <svg viewBox="0 0 264 165" role="img" aria-label="Cumulative applicants: both at 31 by day 28. By day 31, 37 versus 53. The newer pool reached 134 at day 39.">
        {[0,35,70,105,140].map(n=><g key={n}><path d={`M 31 ${Y(n)} H 232`} stroke="#dce2eb"/><text x="27" y={Y(n)+4} textAnchor="end">{n}</text></g>)}
        {[0,14,28,39].map(n=><text key={n} x={X(n)} y="152" textAnchor="middle">{n}</text>)}
        {[1,2].map((j)=><polyline key={j} points={pool.trajectory.filter(r=>r[j]!=null).map(r=>`${X(r[0])},${Y(r[j])}`).join(' ')} fill="none" stroke={j===1?'#102951':'#b64a10'} strokeWidth="3" strokeDasharray={j===1?'5 3':undefined} strokeLinejoin="round"/>)}
        <circle cx={X(28)} cy={Y(31)} r="4" fill="#102951" stroke="white"/><circle cx={X(39)} cy={Y(134)} r="4" fill="#b64a10" stroke="white"/>
        <text x={X(39)+7} y={Y(134)+4} className="ar-warm">134</text><text x={X(28)-5} y={Y(31)-9} textAnchor="end">31</text>
      </svg>
      <figcaption><span>┄ 2026 cohort applicants</span><span className="ar-warm">━ 2027 cohort applicants</span><span>Application day (first submission date = day 1)</span></figcaption>
    </figure>;
  }
  if(kind!=='practice') return <ExtraPlot kind={kind} active={active} />;
  const [a,b]=pool.themes[2].counts.map((n,i)=>pct(n,pool.periods[i].people));
  return <figure className="ar-plot ar-practice">
    <div className="ar-pct"><div><strong>{a}%</strong><span>2026 cohort applicants</span></div><span aria-hidden="true">↗</span><div><strong>{b}%</strong><span>2027 cohort applicants</span></div></div>
    <div className="ar-scale" aria-hidden="true"><b style={{left:`${a}%`,width:`${b-a}%`}}/><i style={{left:`${a}%`}}/><i style={{left:`${b}%`}}/></div>
    <div className="ar-ticks" aria-hidden="true"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div>
    <figcaption>Share mentioning hands-on building or applied practice</figcaption>
  </figure>;
}

ReelFigure.propTypes = { kind: PropTypes.string.isRequired, active: PropTypes.bool.isRequired };

export const ApplicantReel = forwardRef(function ApplicantReel(_, ref) {
  const carousel=useRef(null), track=useRef(null), selected=useRef(0), target=useRef(null);
  const [step,setStep]=useState(0),[play,setPlay]=useState(false);
  const [inView,setInView]=useState(false),[hovering,setHovering]=useState(false);
  const move=(i)=>{
    const bound=Math.min(deck.length-1,Math.max(0,i));
    target.current=bound;
    selected.current=bound;
    setStep(bound);
    track.current?.scrollTo({left:bound*track.current.clientWidth,behavior:'instant'});
  };
  useImperativeHandle(ref, () => ({
    showQuote() {
      setPlay(false);
      move(deck.length - 1);
      track.current?.focus({ preventScroll: true });
      carousel.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    },
  }));
  useEffect(()=>{
    if(!play||!inView||hovering)return;
    const id=window.setInterval(()=>{
      const n=selected.current;
      if(n>=deck.length-1){setPlay(false);return;}
      const el=track.current;
      target.current=n+1;
      selected.current=n+1;
      setStep(n+1);
      if(n+1===deck.length-1)setPlay(false);
      el?.scrollTo({left:(n+1)*el.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    },6200);
    return ()=>window.clearInterval(id);
  },[play,inView,hovering]);
  useEffect(()=>{
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(!reducedMotion.matches&&!document.hidden)setPlay(true);
    const observer=new IntersectionObserver(([entry])=>setInView(entry.intersectionRatio>=.15),{threshold:.15});
    if(carousel.current)observer.observe(carousel.current);
    const onVisibility=()=>{if(document.hidden)setPlay(false);};
    const onMotion=()=>{if(reducedMotion.matches)setPlay(false);};
    document.addEventListener('visibilitychange',onVisibility);
    reducedMotion.addEventListener('change',onMotion);
    return ()=>{
      observer.disconnect();
      document.removeEventListener('visibilitychange',onVisibility);
      reducedMotion.removeEventListener('change',onMotion);
    };
  },[]);
  const sync=()=>{
    const el=track.current;
    if(el.clientWidth===0)return;
    const i=Math.round(el.scrollLeft/el.clientWidth);
    if(target.current!==null){if(i!==target.current)return;target.current=null;}
    if(i>=0&&i<deck.length&&i!==selected.current){selected.current=i;setStep(i);}
  };
  const keyboard=(event)=>{
    if (event.target!==event.currentTarget || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
    event.preventDefault();setPlay(false);
    move(event.key==='Home'?0:event.key==='End'?deck.length-1:step+(event.key==='ArrowRight'?1:-1));
  };
  return <section ref={carousel} className="ar-deck" aria-label="Applicant data story carousel" aria-roledescription="carousel"
    onPointerEnter={event=>{if(event.pointerType==='mouse')setHovering(true);}}
    onPointerLeave={()=>setHovering(false)}
    onFocusCapture={event=>{if(!event.target.closest('.ar-play'))setPlay(false);}}>
    <div className="ar-stage" data-theme={deck[step].color}>
      <div className="ar-progress" style={{gridTemplateColumns:`repeat(${deck.length},1fr)`}} aria-label="Choose a card">{deck.map((s,i)=><button key={s.key} type="button" onClick={()=>{setPlay(false);move(i);}} aria-current={step===i?'step':undefined} aria-label={`Card ${i+1}: ${s.topic}`}><span /></button>)}</div>
      <div className="ar-controls">
        <div className="ar-step" aria-hidden="true">{fmt(step+1)} <span>/</span> {fmt(deck.length)}</div>
        <div><button type="button" className="ar-play" onClick={()=>{if(!play&&step===deck.length-1)move(0);setPlay(!play);}} aria-label={play?'Pause carousel':'Play carousel'}>{play?'Ⅱ':'▶'}</button></div>
      </div>
      <div className="ar-track" ref={track} tabIndex="0" aria-label={`Swipe or use left and right arrow keys to move through ${deck.length} cards`} onScroll={sync} onKeyDown={keyboard} onPointerDown={()=>{target.current=null;setPlay(false);}}>
        {deck.map((s,i)=><div className={`ar-slide ar-${s.color}`} key={s.key} role="group" aria-roledescription="slide" aria-label={`${i+1} of ${deck.length}: ${s.topic}`} aria-hidden={step===i?undefined:true}>
          <div className="ar-brand"><img src="/images/logo3.png" alt="" /><span>Data Diplomats<br/><small>For Nonprofits</small></span><b>{s.topic}</b></div>
          <div className="ar-layout">
            <div className="ar-text">
              <h2>{s.title}</h2>
              <p className="ar-note">{s.note}</p>
            </div>
            <div className="ar-visual"><ReelFigure kind={s.key} active={step===i}/></div>
            <div className="ar-details">
              {s.footer && <p className="ar-footnote">{s.footer}</p>}
              {s.key==='growth' && <div className="ar-context"><b>Recorded submission spans</b><span>{prior.days} days before · {recent.days} days this time · first to last date, inclusive</span></div>}
            </div>
          </div>
          <p className="ar-source">datadiplomats.org <span>{s.source || 'Applicant questionnaires'}</span></p>
          {s.key==='voices' && <a className="ar-join" tabIndex={step===i?0:-1} href={siteProperties.volunteerFormUrl} target="_blank" rel="noopener noreferrer">Join the movement</a>}
        </div>)}
      </div>
      <div className="ar-bottom"><button type="button" onClick={()=>{setPlay(false);move(step-1);}} disabled={!step} aria-label="Previous card">←</button><span>Swipe or tap to explore</span><button type="button" onClick={()=>{setPlay(false);move(step+1);}} disabled={step===deck.length-1} aria-label="Next card">→</button></div>
    </div>
    <div className="ar-a11y" aria-live={play?'off':'polite'}>Card {step+1} of {deck.length}. {deck[step].title}</div>
    <a className="ar-skip" href="#applicant-article-body">Read the story and explore the data ↓</a>
  </section>;
});

export function ReachExplorer(){
  const [index,setIndex]=useState(1);
  const entry=pool.periods[index];
  return <figure className="ar-explorer">
    <h3>How did the geographic mix change?</h3><p>Pick a cohort to compare where people were based.</p>
    <div className="ar-explorer-select" aria-label="Choose a cohort">{pool.periods.map((item,i)=><button key={item.label} type="button" aria-pressed={i===index} onClick={()=>setIndex(i)}>{item.label}</button>)}</div>
    <div className="ar-explorer-result" aria-live="polite">
      <p>{entry.people} unique applicants · {entry.window}</p>
      {[['In Greater NYC',entry.metro],['Outside Greater NYC',entry.outside],['Unsure',entry.metroUnclear]].map(([label,count])=><div className="ar-explorer-row" key={label}><div><span>{label}</span><strong>{pct(count,entry.people)}% ({count})</strong></div><div aria-hidden="true"><b style={{width:`${pct(count,entry.people)}%`}}/></div></div>)}
    </div>
  </figure>;
}
