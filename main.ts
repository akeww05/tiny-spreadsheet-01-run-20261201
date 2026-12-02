import{readdirSync as F,readFileSync as G,writeFileSync as H,mkdirSync as J}from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
const[V,D,R,M,A,U,K]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),Z=Date.UTC(1899,11,30);
const er=v=>v&&v.e;
function ev(v){if(er(v))throw v;return v}
function tk(s){return[...s.matchAll(/"([^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z_]\w*|\d+\.?\d*|<>|<=|>=|[^\s]/g)].map(m=>m[0])}
let Q,q,cells,vals,circ,forms;
const pk=()=>Q[q],nx=()=>Q[q++];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function rf(w){let m=/^\$?([A-Z])\$?([1-9]\d?\d?)$/.exec(w);return m?[m[1].charCodeAt(0)-64,+m[2]]:0}
function px(m){let l=pu();for(;;){let w=pk(),b=BP[w]||0;if(!b||b<=m)break;nx();l=[w,l,px(b)]}return l}
function pu(){let w=pk();if(w=='-'||w=='+'){nx();return w=='-'?['u',pu()]:pu()}let l=pr();while(pk()=='%'){nx();l=['%',l]}return l}
function pr(){let w=nx();if(w[0]=='"')return['s',w.slice(1,-1).replace(/""/g,'"')];if(+w==w)return['n',+w];if(w=='('){let e=px(0);return nx()&&e}let f=rf(w);if(f){if(pk()==':'){nx();let g=rf(nx());return['g',f[0],f[1],g[0],g[1]]}return['r',f[0],f[1]]}let u=w.toUpperCase();if(u=='TRUE'||u=='FALSE')return['b',u=='TRUE'];if(pk()=='('){nx();let a=[];while(pk()!=')')a.push(px(0)),pk()==','&&nx();nx();return['f',u,a]}return['w',w]}
function N(v){if(v==null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(er(v))return v;let m=/^ *([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)(%)? *$/.exec(v);if(!m)return V;return m[2]?+m[1]/100:+m[1]}
function X(v){if(v==null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(er(v))return v;return''+(+v.toPrecision(15))}
function B(v){if(v==null||typeof v=='boolean')return!!v;if(typeof v=='number')return v!==0;if(er(v))return v;return/^true$/i.test(v)?true:/^false$/i.test(v)?false:V}
function C(a,b){let z=(x,y)=>x==null?(typeof y=='number'?0:typeof y=='string'?'':false):x;a=z(a,b);b=z(b,a);let q=v=>'nsb'.indexOf((typeof v)[0]),ra=q(a),rb=q(b);if(ra!=rb)return ra<rb?-1:1;if(typeof a=='number')return a<b?-1:a>b?1:0;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a==b?0:a?1:-1}
function tab(n){let[,a,b,c,d]=n;if(n[0]=='r')return[a,b,a,b];if(n[0]=='g')return[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)];return null}
function lk(v,t,ty){let tv=typeof v,last=-1,i=-1;fe(t,x=>{i++;if(typeof x!==tv||er(x))return;let c=C(x,v),ok=ty==0?c==0:ty==1?c<=0:c>=0;if(ok){last=i;if(!ty)return i}else if(ty)return i});return last}
function it(v){v=N(v);return er(v)?v:Math.trunc(v)}
function fe(t,f){for(let r=t[1];r<=t[3];r++)for(let q=t[0];q<=t[2];q++){let x=f(cell(q,r));if(x!==undefined)return x}}
function cell(c,r){let k=r*32+c;if(k in vals)return vals[k];let w=cells[k];if(w===undefined||circ[k])return vals[k]=circ[k]&&K;if(Array.isArray(w)){try{return vals[k]=E(w)}catch(x){return vals[k]=x}}return vals[k]=w}
function E(n){let t=n[0];if('nsb'.includes(t))return n[1];if(t=='r')return cell(n[1],n[2]);if('gw'.includes(t))return t=='g'?V:M;if(t=='u'||t=='%'){let v=ev(N(E(n[1])));return t=='u'?-v||0:v/100}if(BP[t]>1){let f=t=='&'?X:N,a=ev(f(E(n[1]))),b=ev(f(E(n[2])));if(t=='&')return a+b;let r=t=='+'?a+b:t=='-'?a-b:t=='*'?a*b:t=='/'?(b===0?D:a/b):a===0&&b===0?U:a===0&&b<0?D:Math.pow(a,b);return r&&r.e?r:isFinite(r)?r:U}if(BP[t]==1){let a=ev(E(n[1])),b=ev(E(n[2]));let c=C(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[t]}return call(n[1],n[2])}
function agg(n,a){let s=0,c=0,mn=1/0,mx=-1/0;let P=x=>{s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x};for(let g of a){let t=tab(g);if(t){fe(t,v=>{if(typeof v=='number'){n=='COUNT'?c++:P(v);return}if(n!='COUNT')ev(v)})}else{let v=E(g),x=N(v);if(n=='COUNT'){if(v!=null&&!er(x)&&typeof v!='object')c++;continue}ev(x);P(x)}}return{COUNT:c,SUM:isFinite(s)?s:U,AVERAGE:c?isFinite(s)?s/c:U:D,MIN:c?mn:0,MAX:c?mx:0}[n]}
function call(n,a){
 if(/^(SUM|AVERAGE|MIN|MAX|COUNT)$/.test(n))return agg(n,a);
 if(n=='IF'){if(a.length<2||a.length>3)return V;let c=ev(B(E(a[0])));return c?E(a[1]):a.length>2?E(a[2]):false}
 if(n=='VLOOKUP'){if(a.length<3||a.length>4)return V;let v=ev(E(a[0]));if(v==null)return A;let t=tab(a[1]);if(!t)return V;let col=ev(it(E(a[2])));let ap=a.length>3?ev(B(E(a[3]))):true;if(col<1)return V;if(col>t[2]-t[0]+1)return R;let i=lk(v,[t[0],t[1],t[0],t[3]],ap?1:0);if(i<0)return A;return cell(t[0]+col-1,t[1]+i)}
 if(n=='INDEX'){if(a.length<2||a.length>3)return V;let t=tab(a[0]);if(!t)return V;let w=t[2]-t[0]+1,h=t[3]-t[1]+1,rw,cl,z=a.slice(1).map(x=>ev(it(E(x))));if(a.length==2){if(h==1&&w>1){rw=1;cl=z[0]}else{rw=z[0];cl=1}}else{rw=z[0];cl=z[1]}if(rw<1||cl<1)return V;if(rw>h||cl>w)return R;return cell(t[0]+cl-1,t[1]+rw-1)}
 if(n=='MATCH'){if(a.length<2||a.length>3)return V;let v=ev(E(a[0]));if(v==null)return A;let t=tab(a[1]);if(!t)return V;let ty=a.length>2?ev(it(E(a[2]))):1;ty=ty>0?1:ty<0?-1:0;if(t[3]-t[1]>0&&t[2]-t[0]>0)return A;let i=lk(v,t,ty);return i<0?A:i+1}
 if(n=='CONCAT'){let s='';for(let g of a){let t=tab(g);if(t){fe(t,v=>{s+=X(ev(v))})}else{let v=ev(E(g));s+=X(v)}}return s}
 if(n=='LEFT'||n=='RIGHT'){if(a.length<1||a.length>2)return V;let t=ev(X(E(a[0])));let x=a.length>1?ev(it(E(a[1]))):1;if(x<0)return V;return n=='LEFT'?t.slice(0,x):x==0?'':t.slice(-x)}
 if(n=='LEN'){if(a.length!=1)return V;let t=ev(X(E(a[0])));return t.length}
 if(n=='DATE'){if(a.length!=3)return V;let z=a.map(x=>ev(it(E(x))));let[y,m,d]=z;if(y<1900||y>9999)return U;let s=(Date.UTC(y,m-1,d)-Z)/864e5;if(s<61||s>2958465)return U;return s}
 if(n=='YEAR'||n=='MONTH'||n=='DAY'){if(a.length!=1)return V;let v=ev(N(E(a[0])));let s=Math.floor(v);if(s<61||s>2958465)return U;let t=new Date(Z+s*864e5);return n=='YEAR'?t.getUTCFullYear():n=='MONTH'?t.getUTCMonth()+1:t.getUTCDate()}
 return M;
}
function col(n,s){let t=tab(n);if(t){for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)s.push(r*32+c);return}for(let x of n)if(Array.isArray(x))col(x,s)}
function fmt(v){return v==null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':v.e}
function run(id){
 let txt=G(I+'/'+id+'/workbook.txt','utf8');
 cells=[];vals=[];forms=[];
 for(let ln of txt.split('\n')){
  if(!ln)continue;
  let[ref,ct]=ln.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),k=r*32+c;
  if(ct[0]=='='){Q=tk(ct.slice(1));q=0;let a=px(0);forms.push([k,ref,a,c,r]);cells[k]=a}
  else cells[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
 }
 let adj=[];
 for(let f of forms){let s=[];col(f[2],s);adj[f[0]]=s}
 circ=[];
 for(let f of forms){let st=adj[f[0]].slice(),seen=[];while(st.length){let x=st.pop();if(x==f[0]){circ[f[0]]=1;break}if(!seen[x]&&adj[x])seen[x]=1,st.push(...adj[x])}}
 let out=forms.map(f=>f[1]+'\t'+fmt(cell(f[3],f[4]))+'\n').join('');
 J(O+'/'+id,{recursive:true});
 H(O+'/'+id+'/values.txt',out);
}
for(let id of F(I).sort())run(id);
