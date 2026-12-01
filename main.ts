import*as fs from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[VD,DV,RF,NM,NA,NU,CI]='#VALUE!,#DIV/0!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').map(e=>({e}));
const isE=v=>v&&typeof v=='object'&&'e'in v;
const NR=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
const tn=v=>{if(typeof v=='number')return v;if(v===undefined)return 0;if(typeof v=='boolean')return v?1:0;const t=v.trim();if(!NR.test(t))throw VD;return t.endsWith('%')?+t.slice(0,-1)/100:+t;};
const tt=v=>{if(typeof v=='string')return v;if(v===undefined)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15);};
const tb=v=>{if(typeof v=='boolean')return v;if(v===undefined)return false;if(typeof v=='number')return v!==0;const t=v.toLowerCase();if(t=='true'||t=='false')return t=='true';throw VD;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cp=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const dfc=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5;
const cfd=s=>{const d=new Date((s-25569)*864e5).toISOString();return[+d.slice(0,4),+d.slice(5,7),+d.slice(8,10)];};
const fin=r=>{if(!isFinite(r))throw NU;return r;};
const TK=s=>{const o=[],R=/"(?:""|[^"])*"|\d*\.?\d+|\$?[A-Za-z]\$?\d+|[A-Za-z][A-Za-z0-9]*|<>|<=|>=|./g;let m;while((m=R.exec(s))){const t=m[0],c=t[0];if(c=='"')o.push(['s',t.slice(1,-1).replace(/""/g,'"')]);else if(/[0-9.]/.test(c))o.push(['n',+t]);else if(/[A-Za-z$]/.test(c))o.push([/^\$?[A-Z]\$?\d+$/i.test(t)?'r':'w',t]);else if(c!=' ')o.push(['o',t]);}return o;};
let RS;
const rf=t=>{const i=t[0]=='$'|0;return[+t.slice(i+1).replace('$',''),t[i].toUpperCase().charCodeAt(0)-65];};
const PS=T=>{let p=0;const pk=()=>T[p],nx=()=>T[p++];
const prim=()=>{const t=nx();
if(t[0]=='n'||t[0]=='s')return[t[0],t[1]];
if(t[0]=='r'){const a=rf(t[1]);RS.add(a[0]*26+a[1]);if(pk()&&pk()[1]==':'){nx();const b=rf(nx()[1]),r1=Math.min(a[0],b[0]),r2=Math.max(a[0],b[0]),c1=Math.min(a[1],b[1]),c2=Math.max(a[1],b[1]);for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)RS.add(r*26+c);return['rng',r1,c1,r2,c2];}return['ref',a[0],a[1]];}
if(t[0]=='w'){const u=t[1].toUpperCase();if(u=='TRUE'||u=='FALSE')return['b',u=='TRUE'];
if(pk()&&pk()[1]=='('){nx();const g=[];for(;pk()[1]!==')';(pk()[1]===',')&&nx())g.push(ex(0));nx();return['call',u,g];}
return['name',u];}
if(t[0]=='o'){const e=ex(0);nx();return e;}};
const ex=r=>{let t=pk(),l;
if(t&&t[0]=='o'&&'-+'.includes(t[1])){nx();l=['un',t[1],ex(7)];}
else l=prim();
for(;;){t=pk();if(!t)break;const b='1112334456'['=<>&+-*/^%'.indexOf(t[1][0])]|0;if(!b||b<=r)break;
if(t[1]=='%'){nx();l=['pct',l];continue;}
nx();l=['op',t[1],l,ex(b)];}
return l;};
return ex(0);};
function solve(raw){
const C=new Map(),F=[];
for(const line of raw.split('\n')){
if(!line)continue;
const[t,ct]=line.split('\t');
const a=rf(t),k=a[0]*26+a[1];
if(ct[0]=='='){RS=new Set();C.set(k,{f:PS(TK(ct.slice(1))),rs:RS});F.push([a[0],a[1],t]);}
else C.set(k,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct});
}
const K=[...C.keys()].filter(k=>C.get(k).f),S=new Set(K);
const G=new Map();
for(const k of K)G.set(k,[...C.get(k).rs].filter(x=>S.has(x)));
const Y=new Set(K.filter(k=>{const s=new Set(),q=[...G.get(k)];while(q.length){const u=q.pop();if(u===k)return 1;s.has(u)||(s.add(u),q.push(...G.get(u)));}return 0;}));
const M=new Map();
const val=(r,c,q)=>{const k=r*26+c,cl=C.get(k);if(!cl)return;if(!cl.f)return cl.v;let v=M.get(k);if(v===undefined){try{v=Y.has(k)?CI:ev(cl.f);}catch(e){v=isE(e)?e:VD;}M.set(k,v);}if(isE(v)&&!q)throw v;return v;};
const rect=n=>n[0]=='ref'?[n[1],n[2],n[1],n[2]]:n[0]=='rng'?n.slice(1):null;
const rv=(t,f)=>{for(let r=t[0];r<=t[2];r++)for(let c=t[1];c<=t[3];c++)f(r,c);};
const lk=(v,cs,ty)=>{let b=-1;for(let i=0;i<cs.length;i++){const c=cs[i];if(c==null||isE(c)||typeof c!==typeof v)continue;const d=cp(c,v);if(!ty){if(!d)return i;}else{if(ty>0?d>0:d<0)break;b=i;}}return b;};
const it=x=>Math.trunc(tn(ev(x)));
const ar=(a,m,x=99)=>{if(a.length<m||a.length>x)throw VD;};
const fn=(f,a)=>{
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){ar(a,1);let s=0,n=0,mn=1/0,mx=-1/0;const z=v=>{if(typeof v=='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v;}};
for(const x of a){const t=rect(x);if(t)rv(t,(r,c)=>z(val(r,c)));else z(tn(ev(x)));}
if(f=='SUM')return fin(s);
if(f=='AVERAGE'){if(!n)throw DV;return fin(s/n);}
return f=='MIN'?(n?mn:0):(n?mx:0);}
if(f=='COUNT'){ar(a,1);let n=0;
for(const x of a){const t=rect(x);
if(t)rv(t,(r,c)=>{if(typeof val(r,c,1)=='number')n++;});
else{try{const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NR.test(v.trim()))n++;}catch(e){}}}
return n;}
if(f=='IF'){ar(a,2,3);if(tb(ev(a[0])))return ev(a[1]);return a.length==3?ev(a[2]):false;}
if(f=='VLOOKUP'){ar(a,3,4);const v=ev(a[0]);if(v===undefined)throw NA;const t=rect(a[1]);if(!t)throw VD;const ci=it(a[2]);const ap=a.length<4||tb(ev(a[3]));if(ci<1)throw VD;if(ci>t[3]-t[1]+1)throw RF;const cs=[];for(let r=t[0];r<=t[2];r++)cs.push(val(r,t[1],1));const i=lk(v,cs,ap?1:0);if(i<0)throw NA;return val(t[0]+i,t[1]+ci-1);}
if(f=='INDEX'){ar(a,2,3);const t=rect(a[0]);if(!t)throw VD;const h=t[2]-t[0]+1,w=t[3]-t[1]+1,x=it(a[1]);let r,c;
if(a.length==3){r=x;c=it(a[2]);}else if(h==1&&w>1){r=1;c=x;}else{r=x;c=1;}
if(r<1||c<1)throw VD;if(r>h||c>w)throw RF;return val(t[0]+r-1,t[1]+c-1);}
if(f=='MATCH'){ar(a,2,3);const v=ev(a[0]);if(v===undefined)throw NA;const t=rect(a[1]);if(!t)throw VD;const ty=a.length==3?Math.sign(it(a[2])):1;if(t[2]>t[0]&&t[3]>t[1])throw NA;const cs=[];rv(t,(r,c)=>cs.push(val(r,c,1)));const i=lk(v,cs,ty);if(i<0)throw NA;return i+1;}
if(f=='CONCAT'){ar(a,1);let s='';for(const x of a){const t=rect(x);if(t)rv(t,(r,c)=>s+=tt(val(r,c)));else s+=tt(ev(x));}return s;}
if(f=='LEFT'||f=='RIGHT'){ar(a,1,2);const s=tt(ev(a[0]));const n=a.length==2?it(a[1]):1;if(n<0)throw VD;return f=='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
if(f=='LEN'){ar(a,1,1);return tt(ev(a[0])).length;}
if(f=='DATE'){ar(a,3,3);const g=a.map(it);if(g[0]<1900|g[0]>9999)throw NU;const t=g[0]*12+g[1]-1,y2=Math.floor(t/12),m2=t-y2*12+1,s=dfc(y2,m2,1)+g[2]-1+25569;if(s<61|s>2958465)throw NU;return s;}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){ar(a,1,1);const s=it(a[0]);if(s<61|s>2958465)throw NU;const d=cfd(s);return f=='YEAR'?d[0]:f=='MONTH'?d[1]:d[2];}
throw NM;};
const ev=n=>{switch(n[0]){
case'n':case's':case'b':return n[1];
case'ref':return val(n[1],n[2]);
case'rng':throw VD;
case'name':throw NM;
case'pct':return tn(ev(n[1]))/100;
case'un':return n[1]=='+'?ev(n[2]):-tn(ev(n[2]));
case'op':{const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&')return tt(a)+tt(b);
if('+-*/^'.includes(o)){const x=tn(a),y=tn(b);if(o=='^'&&x===0){if(!y)throw NU;if(y<0)throw DV;}if(o=='/'&&!y)throw DV;return fin(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:x**y);}
const d=cp(a,b);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[o];}
case'call':return fn(n[1],n[2]);}};
const fmt=v=>v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v.e;
return F.map(([r,c,t])=>t+'\t'+fmt(val(r,c,1))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){
const d=O+'/'+id;
fs.mkdirSync(d,{recursive:true});
fs.writeFileSync(d+'/values.txt',solve(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
