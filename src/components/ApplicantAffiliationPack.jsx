import { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import affiliations from '../data/applicantAffiliations.json';
import logoData from '../data/applicantAffiliationLogos.json';

function CirclePack({ group, active, selected, select }){
  const svg=useRef(null);
  const [cursor,setCursor]=useState(0);
  const onKey=(event,i,item)=>{
    const offset={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[event.key];
    if(offset){
      event.preventDefault();
      const next=(i+offset+group.items.length)%group.items.length;
      svg.current?.querySelectorAll('.ar-pack-mark')[next].focus();
    }else if(event.key==='Enter'||event.key===' '){
      event.preventDefault();
      select(item.name);
    }
  };
  return <div className="ar-pack">
    <p><strong>{group.title}</strong><span>{group.items.length}</span></p>
    <svg viewBox="0 0 160 160" ref={svg} role="group" aria-label={group.title}>
      <circle cx="80" cy="80" r="79" className="ar-pack-boundary"/>
      {group.items.map((item,i)=>{
        const encoded=item.asset&&logoData[item.asset];
        const asset=encoded?`data:image/png;base64,${encoded}`:null;
        const side=item.r*(item.square?1.33:1.69);
        return <g key={item.name} className="ar-pack-mark" data-featured={item.featured||undefined} data-selected={selected===item.name||undefined} role="button" aria-label={item.name} tabIndex={active&&cursor===i?0:-1} onClick={()=>select(item.name)} onFocus={()=>{setCursor(i);select(item.name);}} onKeyDown={event=>onKey(event,i,item)}>
          <title>{item.name}</title>
          <circle cx={item.x+2} cy={item.y+2} r={item.r}/>
          {asset?<image href={asset} x={item.x+2-side/2} y={item.y+2-side/2} width={side} height={side} preserveAspectRatio="xMidYMid meet"/>:<text x={item.x+2} y={item.y+2} style={{fontSize:Math.min(7,item.r*.83)}} dominantBaseline="central" textAnchor="middle">{item.abbr}</text>}
        </g>;
      })}
    </svg>
  </div>;
}
CirclePack.propTypes = {group:PropTypes.object.isRequired,active:PropTypes.bool.isRequired,selected:PropTypes.string.isRequired,select:PropTypes.func.isRequired};

export default function ApplicantAffiliationPack({active}){
  const [selected,setSelected]=useState('');
  return <figure className="ar-plot ar-affiliations">
    <div className="ar-pack-pair">
      {affiliations.groups.map(group=><CirclePack key={group.id} group={group} active={active} selected={selected} select={setSelected}/>)}
    </div>
    <p className="ar-pack-name" aria-live="polite">{selected}</p>
  </figure>;
}
ApplicantAffiliationPack.propTypes = {active:PropTypes.bool.isRequired};
