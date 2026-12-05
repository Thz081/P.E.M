import 'server-only';
import {createHmac,timingSafeEqual} from 'node:crypto';
import {Pool} from 'pg';
import type {Identity} from '../identity';

// Login dos alunos do 3º A DS a partir do banco (Neon) do ETE Conectada.
// Somente leitura: matrícula + data de nascimento. Nada é gravado no banco da ETE Conectada.
export const TURMA='TDS3IN-A';
export const TURMA_COOKIE='pem_turma';
const MAX_AGE=60*60*24*30;

export const turmaConfigured=()=>Boolean(process.env.ETE_DATABASE_URL&&process.env.PEM_SESSION_SECRET);

let pool:Pool|null=null;
function db(){
 if(!pool)pool=new Pool({connectionString:process.env.ETE_DATABASE_URL,ssl:{rejectUnauthorized:false},max:3,idleTimeoutMillis:10000,connectionTimeoutMillis:8000});
 return pool;
}

/** Aceita DD/MM/AAAA, DD-MM-AAAA, DD.MM.AAAA ou DDMMAAAA. */
export function birthDigits(value:string){const d=value.replace(/\D/g,'');return /^\d{8}$/.test(d)?d:null;}

export async function findStudent(matricula:string,senha:string):Promise<{id:string;name:string}|null>{
 const birth=birthDigits(senha);
 const {rows}=await db().query<{id:string;full_name:string|null;social_name:string|null;birth:string}>(
  `select s.id, s.full_name, d.social_name, to_char(s.birth_date,'DDMMYYYY') as birth
     from students s
     join enrollments e on e.student_id=s.id and e.class_name=$2
     left join student_details d on d.student_id=s.id
    where s.school_registration=$1 and not s.login_blocked
    limit 1`,[matricula,TURMA]);
 const row=rows[0];
 // Compara mesmo quando a matrícula não existe, para não revelar quais matrículas são válidas pelo tempo de resposta.
 const expected=Buffer.from(row?.birth||'00000000'),given=Buffer.from(birth||'xxxxxxxx');
 const ok=timingSafeEqual(expected,given);
 if(!row||!birth||!ok)return null;
 const full=(row.social_name||row.full_name||'Estudante').trim();
 const first=full.split(/\s+/)[0];
 return {id:row.id,name:first.charAt(0).toLocaleUpperCase('pt-BR')+first.slice(1).toLocaleLowerCase('pt-BR')};
}

const sign=(data:string)=>createHmac('sha256',process.env.PEM_SESSION_SECRET!).update(data).digest('base64url');

export function sessionToken(student:{id:string;name:string}){
 const payload=Buffer.from(JSON.stringify({id:student.id,name:student.name,exp:Math.floor(Date.now()/1000)+MAX_AGE})).toString('base64url');
 return `${payload}.${sign(payload)}`;
}

export function readSession(token:string|undefined):Identity|null{
 if(!token||!process.env.PEM_SESSION_SECRET)return null;
 const [payload,mac]=token.split('.');
 if(!payload||!mac)return null;
 const a=Buffer.from(mac),b=Buffer.from(sign(payload));
 if(a.length!==b.length||!timingSafeEqual(a,b))return null;
 try{
  const data=JSON.parse(Buffer.from(payload,'base64url').toString());
  if(typeof data.id!=='string'||typeof data.name!=='string'||typeof data.exp!=='number'||data.exp<Date.now()/1000)return null;
  return {id:`turma-${data.id}`,kind:'turma',label:data.name};
 }catch{return null;}
}

export const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/',maxAge:MAX_AGE};

// Limite simples em memória contra tentativa e erro de datas.
const attempts=new Map<string,{n:number;until:number}>();
export function tooManyAttempts(key:string,max=8,windowMs=15*60*1000){
 const now=Date.now();const cur=attempts.get(key);
 if(!cur||cur.until<now){attempts.set(key,{n:1,until:now+windowMs});return false;}
 cur.n++;return cur.n>max;
}
