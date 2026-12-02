import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V='#VALUE!',D='#DIV/0!',R='#REF!',N='#NAME?',A='#N/A',U='#NUM!';
const J=c=>({e:c});
const e=v=>v&&v.e;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const Q=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return+v;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:J(V);};
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='number'?''+ +v.toPrecision(15):v?'TRUE':'FALSE';
const B=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return!1;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?!0:u==='FALSE'?!1:J(V);};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Y=(a,b)=>{if(a===null)a=[0,'',!1][K(b)];if(b===null)b=[0,'',!1][K(a)];const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const F=x=>isFinite(x)?x:J(U);
const EP=Date.UTC(1899,11,30);
function P(s){
const t=[...s.matchAll(TK)];let i=0;
const o=v=>t[i]&&t[i][5]===v;
const H=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const Z=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const s=x[3].replaceAll('$','').split(':').map(at),a=s[0],b=s[1]||a;return s[1]?['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1],a[0],a[1]];}
if(x[4]){
const w=x[4].toUpperCase();
if(o('(')){i++;const a=[];if(!o(')')){a.push(C());while(o(',')){i++;a.push(C());}}i++;return['f',w,a];}
return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['N',w];
}
const y=C();i++;return y;
};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:Z();
const p=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const C=H(H(H(H(H(p,'^'),'*/'),'+-'),'&'),'=<>><=>=');
return C();
}
function W(text){
const C=new Map(),L=[];
for(const l of text.split('\n')){
if(!l)continue;
const[f,s]=l.split('\t'),[c,r]=at(f),x={};
if(s[0]==='='){x.f=1;x.a=P(s.slice(1));L.push(f);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);
}
const g=(c,r)=>{
const x=C.get(r*32+c);
if(!x)return null;
if(!x.f)return x.v;
if('v'in x)return x.v;
if(x.b)return x.v=J('#CIRC!');
x.b=1;
const u=E(x.a);
x.b=0;
if(!('v'in x))x.v=u===null?0:u;
return x.v;
};
const q=n=>n[0]==='r'||n[0]==='R'?n.slice(1):null;
const v=r=>{const o=[];for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)o.push(g(x,y));return o;};
const n=a=>{
const o=[];
for(const x of a){
const r=q(x);
if(r){for(const u of v(r)){if(e(u))return u;if(typeof u=='number')o.push(u);}}
else{const u=Q(E(x));if(e(u))return u;o.push(u);}
}
return o;
};
const k=(u,s,t)=>{
let f=-1;
for(let i=0;i<s.length;i++){
const x=s[i];
if(x===null||u===null||e(x)||e(u)||K(x)!==K(u))continue;
const o=Y(x,u);
if(t===0){if(!o)return i;}
else if(t===1?o<=0:o>=0)f=i;
else break;
}
return f;
};
const w=u=>e(u)?u:Math.trunc(u);
const m=(a,f)=>{const x=n(a);return e(x)?x:f(x);};
const s=x=>x.reduce((a,b)=>a+b,0);
const G={
SUM:a=>m(a,x=>F(s(x))),
AVERAGE:a=>m(a,x=>x.length?F(s(x)/x.length):J(D)),
MIN:a=>m(a,x=>x.length?Math.min(...x):0),
MAX:a=>m(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{
let t=0;
for(const x of a){
const r=q(x);
if(r){for(const c of v(r))if(typeof c=='number')t++;continue;}
const u=E(x);
if(typeof u=='number')t++;
else if(typeof u=='boolean'||(typeof u=='string'&&!e(Q(u))))t++;
}
return t;
},
IF:a=>{const c=B(E(a[0]));return e(c)?c:c?E(a[1]):a[2]?E(a[2]):!1;},
VLOOKUP:a=>{
const u=E(a[0]);
if(e(u))return u;
if(u===null)return J(A);
const r=q(a[1]);
if(!r)return J(V);
const c=w(Q(E(a[2])));
if(e(c))return c;
const p=a.length===4?B(E(a[3])):!0;
if(e(p))return p;
if(c<1)return J(V);
if(c>r[2]-r[0]+1)return J(R);
const i=k(u,v([r[0],r[1],r[0],r[3]]),p?1:0);
if(i<0)return J(A);
return g(r[0]+c-1,r[1]+i);
},
INDEX:a=>{
const r=q(a[0]);
if(!r)return J(V);
let c=w(Q(E(a[1])));
if(e(c))return c;
let dd=1;
if(a.length===3){dd=w(Q(E(a[2])));if(e(dd))return dd;}
else if(r[1]===r[3]&&r[2]>r[0]){dd=c;c=1;}
if(c<1||dd<1)return J(V);
if(c>r[3]-r[1]+1||dd>r[2]-r[0]+1)return J(R);
return g(r[0]+dd-1,r[1]+c-1);
},
MATCH:a=>{
const u=E(a[0]);
if(e(u))return u;
if(u===null)return J(A);
const r=q(a[1]);
if(!r)return J(V);
let t=1;
if(a.length===3){t=w(Q(E(a[2])));if(e(t))return t;t=Math.sign(t);}
if(r[1]!==r[3]&&r[0]!==r[2])return J(A);
const i=k(u,v(r),t);
return i<0?J(A):i+1;
},
CONCAT:a=>{
let s='';
for(const x of a){
const r=q(x);
for(const u of r?v(r):[E(x)]){
const t=S(u);
if(e(t))return t;
s+=t;
}
}
return s;
},
LEFT:a=>y(a,1),
RIGHT:a=>y(a,0),
LEN:a=>{const t=S(E(a[0]));return e(t)?t:t.length;},
DATE:a=>{
const p=[];
for(const x of a){const u=w(Q(E(x)));if(e(u))return u;p.push(u);}
if(p[0]<1900||p[0]>9999)return J(U);
const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;
if(!Number.isFinite(s)||s<61||s>2958465)return J(U);
return s;
},
YEAR:a=>z(a,0),
MONTH:a=>z(a,1),
DAY:a=>z(a,2),
};
function y(a,l){
const t=S(E(a[0]));
if(e(t))return t;
const n=a.length===2?w(Q(E(a[1]))):1;
if(e(n))return n;
if(n<0)return J(V);
return l?t.slice(0,n):n===0?'':t.slice(-n);
}
function z(a,kk){
let n=Q(E(a[0]));
if(e(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return J(U);
const d=new Date(EP+n*864e5);
return kk===0?d.getUTCFullYear():kk===1?d.getUTCMonth()+1:d.getUTCDate();
}
function E(t){
switch(t[0]){
case 'l':return t[1];
case 'r':return g(t[1],t[2]);
case 'R':return J(V);
case 'N':return J(N);
case 'n':{
const u=E(t[2]);
if(t[1]==='+')return u;
const x=Q(u);
return e(x)?x:x===0?0:-x;
}
case 'p':{
const x=Q(E(t[1]));
return e(x)?x:x/100;
}
case 'f':{
const f=G[t[1]];
return f===undefined?J(N):f(t[2]);
}
case 'b':return b(t[1],E(t[2]),E(t[3]));
}
}
function b(o,a,c){
if(o==='&'){
const s=S(a);if(e(s))return s;
const t=S(c);return e(t)?t:s+t;
}
if('=<>>=<=>='.includes(o)){
if(e(a))return a;
if(e(c))return c;
const d=Y(a,c);
return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0;
}
const x=Q(a);if(e(x))return x;
const y=Q(c);if(e(y))return y;
if(o==='+')return F(x+y);
if(o==='-')return F(x-y);
if(o==='*')return F(x*y);
if(o==='/')return y===0?J(D):F(x/y);
if(x===0&&y===0)return J(U);
if(x===0&&y<0)return J(D);
const p=Math.pow(x,y);
return Number.isNaN(p)?J(U):F(p);
}
const T=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return L.map(r=>r+'\t'+T(g(...at(r)))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
const d=O+'/'+id;
fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
