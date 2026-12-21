'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Mic,MicOff,Video,MessageSquare,Users,Hand,PhoneOff,Sparkles,PlayCircle,Lock} from 'lucide-react';
import {aulas} from '@/lib/aulas';
export function Aulas({base,locked=false}:{base:string;locked?:boolean}){
 const [current,setCurrent]=useState(aulas[0].id),[filter,setFilter]=useState('');
 const aula=aulas.find(a=>a.id===current)||aulas[0];
 const others=aulas.filter(a=>a.id!==aula.id).slice(0,3);
 const list=aulas.filter(a=>!filter||a.exam===filter);
 return <><header className="page-heading"><p className="eyebrow">MONITORES DA CASA</p><h1>Aulas dos monitores.</h1><p>Agenda de aulas dos monitores da Casa até 30/12. Cada aula ganha registro aqui e continua com a IA Monarcas sobre o mesmo assunto.</p></header>
 <section className={`call ${locked?'locked':''}`}>
  <div className="call-top"><span className="call-live"><span/>{aula.date}</span><b>{aula.title}</b><small>{aula.subject} · {aula.exam} · {aula.duration}</small></div>
  <div className="call-stage">
   <figure className="call-main">{aula.image?<img src={aula.image} alt=""/>:<div className="call-ph">{aula.monitor.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>}<figcaption><b>{aula.monitor}</b> · {aula.role}</figcaption>{locked&&<div className="call-lock"><span className="call-lock-icon"><Lock size={26}/></span><b>Aula exclusiva para alunos</b><p>Faça login com sua conta de aluno para assistir.</p><Link className="primary-link" href="/">Entrar para assistir</Link></div>}</figure>
   <div className="call-side">{others.map(o=><button key={o.id} className="call-tile" onClick={()=>setCurrent(o.id)}>{o.image?<img src={o.image} alt=""/>:<div className="call-ph">{o.monitor.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>}<span>{o.monitor}<small>{o.title}</small></span>{locked&&<i className="tile-lock"><Lock size={14}/></i>}</button>)}</div>
  </div>
  <div className="call-bar"><span className="call-btn" aria-hidden><Mic size={18}/></span><span className="call-btn" aria-hidden><Video size={18}/></span><span className="call-btn" aria-hidden><Hand size={18}/></span><span className="call-btn" aria-hidden><MessageSquare size={18}/></span><span className="call-btn" aria-hidden><Users size={18}/></span><span className="call-btn end" aria-hidden><PhoneOff size={18}/></span></div>
 </section>
 <div className="call-info"><div><h2>{aula.title}</h2><p>{aula.summary}</p><Link className="primary-link" href={`${base}/tutor`}><Sparkles size={17}/> Tirar dúvida sobre esta aula com o Tutor IA</Link></div></div>
 <div className="filters" style={{marginTop:28}}>{['','SAEPE','CAED','ENEM','Concurso'].map(f=><button key={f||'todas'} className={`chip ${filter===f?'on':''}`} onClick={()=>setFilter(f)}>{f||'Todas'}</button>)}</div>
 <div className="call-list">{list.map(a=><button key={a.id} className={`call-card ${a.id===aula.id?'on':''}`} onClick={()=>{setCurrent(a.id);window.scrollTo({top:0,behavior:'smooth'});}}>{a.image?<img src={a.image} alt=""/>:<div className="call-ph">{a.monitor.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>}<div><small>{a.exam} · {a.subject}</small><h3>{a.title}</h3><p>{a.monitor}</p></div>{locked?<Lock size={20} aria-label="Requer login"/>:<PlayCircle size={22}/>}</button>)}</div></>;
}
