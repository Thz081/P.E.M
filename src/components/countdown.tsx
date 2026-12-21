'use client';
import {useEffect,useState} from 'react';
import {daysUntil} from '@/lib/progress';
import {INEP} from '@/lib/content';
// Datas oficiais do Inep. Quando o edital do ENEM 2027 sair, preencha ENEM_2027 com os dois dias de prova.
const RESULTADO_2026='2027-01-18';
const ENEM_2027:[string,string]|null=null;
const fmt=(d:string)=>new Date(d+'T12:00:00-03:00').toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
export function Countdown(){const [days,setDays]=useState<number[]>([]);useEffect(()=>{const tick=()=>setDays([daysUntil(RESULTADO_2026),...(ENEM_2027?[daysUntil(ENEM_2027[0])]:[])]);tick();const id=setInterval(tick,60000);return()=>clearInterval(id);},[]);
return <section className="countdown" aria-label="Contagem para o ENEM 2027"><div><span className="eyebrow">RUMO AO ENEM 2027</span><h2>Um dia de cada vez.</h2><a href={INEP} target="_blank" rel="noopener noreferrer">Cronograma oficial · fonte: Inep ↗</a></div>
<div className="count-item"><strong>{days[0]??'—'}</strong><span>dias para o resultado<br/><b>do ENEM 2026 · 18 de janeiro</b></span></div>
{ENEM_2027?<div className="count-item"><strong>{days[1]??'—'}</strong><span>dias para o ENEM 2027<br/><b>{fmt(ENEM_2027[0])} e {fmt(ENEM_2027[1])}</b></span></div>:<div className="count-item"><strong style={{fontSize:28}}>2027</strong><span>provas do ENEM 2027<br/><b>data ainda não divulgada pelo Inep</b></span></div>}
<small>Horário de Brasília. As datas do ENEM 2027 entram aqui assim que o Inep publicar o edital; até lá, estude pela base, que ela não muda.</small></section>;}
