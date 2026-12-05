// Server only. Cliente Groq (API compatível com OpenAI). A chave fica em GROQ_API_KEY.
const URL='https://api.groq.com/openai/v1/chat/completions';
const MODELS=()=>[process.env.GROQ_MODEL,'llama-3.3-70b-versatile','openai/gpt-oss-120b','llama-3.1-8b-instant'].filter(Boolean) as string[];
export const groqConfigured=()=>!!process.env.GROQ_API_KEY;
export type ChatMessage={role:'system'|'user'|'assistant';content:string};
export async function groqChat(messages:ChatMessage[],{maxTokens=900,temperature=0.4,json=false}:{maxTokens?:number;temperature?:number;json?:boolean}={}):Promise<string>{
 if(!groqConfigured())throw Error('IA não configurada.');
 let last:unknown;
 for(const model of MODELS()){
  try{
   const r=await fetch(URL,{method:'POST',headers:{Authorization:`Bearer ${process.env.GROQ_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model,messages,max_tokens:maxTokens,temperature,...(json?{response_format:{type:'json_object'}}:{})}),signal:AbortSignal.timeout(40000)});
   if(!r.ok){last=Error(`Groq ${r.status}`);continue;}
   const data=await r.json();const text=data?.choices?.[0]?.message?.content;
   if(typeof text==='string'&&text.trim())return text.replace(/<think>[\s\S]*?<\/think>/gi,'').trim();
  }catch(e){last=e;}
 }
 throw last instanceof Error?last:Error('IA indisponível.');
}
