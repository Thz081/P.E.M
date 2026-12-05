// EDITE AQUI: cada aula da tela "Aulas ao vivo".
// Para trocar a foto, coloque o arquivo em public/aulas/ e mude o campo `image` (ex.: '/aulas/minha-foto.jpg').
export type Aula={id:string;monitor:string;role:string;subject:string;title:string;exam:'SAEPE'|'CAED'|'ENEM'|'Concurso';image:string;date:string;duration:string;attendees:number|null;video?:string;summary:string};
export const aulas:Aula[]=[
 {id:'juros',monitor:'Lucas Kauan',role:'Monitor de Matemática',subject:'Matemática',title:'Juros compostos sem decoreba',exam:'SAEPE',image:'/aulas/lk-juros.jpg',date:'Aula presencial',duration:'50 min',attendees:null,summary:'Montante, taxa e tempo com exemplos de compra parcelada e investimento.'},
 {id:'ironia',monitor:'Lucas Ferreira',role:'Monitor de Português',subject:'Português',title:'Humor e ironia na leitura',exam:'SAEPE',image:'/aulas/ferreira-ironia.jpg',date:'Aula presencial',duration:'45 min',attendees:null,summary:'Como reconhecer efeito de humor, ironia e sentido implícito em tirinhas e crônicas.'},
 {id:'volume',monitor:'Lucas Kauan',role:'Monitor de Matemática',subject:'Matemática',title:'Volume de sólidos geométricos',exam:'SAEPE',image:'/aulas/lk-volume.jpg',date:'Aula presencial',duration:'50 min',attendees:null,summary:'Prismas, cilindros e pirâmides com problemas do cotidiano.'},
 {id:'portugues',monitor:'Lucas Ferreira',role:'Monitor de Português',subject:'Português',title:'Revisão de Português',exam:'SAEPE',image:'/aulas/ferreira-aula.jpg',date:'Aula presencial',duration:'45 min',attendees:null,summary:'Gêneros textuais, inferência e relação entre partes do texto.'},
 {id:'call',monitor:'Turma Monarcas',role:'Call de estudos',subject:'Geral',title:'Call de estudos coletiva',exam:'ENEM',image:'/aulas/call-estudos.jpg',date:'Encontro online',duration:'—',attendees:null,summary:'Encontro online para tirar dúvidas e revisar em grupo.'},
];
