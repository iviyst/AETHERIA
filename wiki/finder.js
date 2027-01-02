(()=>{var oa=new Int32Array(16384),sa=new Float64Array(16384),na=new Float64Array(16384),la=e=>Math.imul(e,-1640531535)>>>18;function ha(e,t){let r=Math.imul(e^e>>>13,1274126177);r=((r^r>>>16)>>>0)/4294967296*6.283185307,oa[t]=e,sa[t]=Math.cos(r),na[t]=Math.sin(r)}ha(0,la(0));function Ot(e,t,r){let a=Math.floor(e),i=Math.floor(t),o=e-a,s=t-i,n=o*o*o*(o*(o*6-15)+10),l=s*s*s*(s*(s*6-15)+10),h=Math.imul(a,374761393)+Math.imul(i,668265263)+Math.imul(r,1442695041)|0,d=h+374761393|0,c=h+668265263|0,u=d+668265263|0,f=la(h);oa[f]!==h&&ha(h,f);let m=sa[f]*o+na[f]*s,g=la(d);oa[g]!==d&&ha(d,g);let b=sa[g]*(o-1)+na[g]*s,v=la(c);oa[v]!==c&&ha(c,v);let M=sa[v]*o+na[v]*(s-1),E=la(u);oa[E]!==u&&ha(u,E);let R=sa[E]*(o-1)+na[E]*(s-1);return(m+(b-m)*n+(M-m+(m-b+R-M)*n)*l)*1.41}var Dt=4096,ns=(e,t)=>(Math.imul(e*8|0,73856093)^Math.imul(t*8|0,19349663))>>>7&Dt-1,Va=class{x=new Float64Array(Dt).fill(NaN);z=new Float64Array(Dt);v=new Float64Array(Dt);rx=new Float64Array(Dt).fill(NaN);rz=new Float64Array(Dt);r0=new Float64Array(Dt);r1=new Float64Array(Dt);r2=new Float64Array(Dt)};function ls(e,t,r,a){let i=e.kept??=new Va,o=ns(t,r);if(i.x[o]===t&&i.z[o]===r)return i.v[o];let s=a(e,t,r);return e.digging?s:(i.x[o]=t,i.z[o]=r,i.v[o]=s)}var Wa=[0,0,0];function hs(e,t,r){let a=e.kept??=new Va,i=ns(t,r);if(a.rx[i]!==t||a.rz[i]!==r){let o=e.regionOf(t,r);a.rx[i]=t,a.rz[i]=r,a.r0[i]=o[0],a.r1[i]=o[1],a.r2[i]=o[2]}return Wa[0]=a.r0[i],Wa[1]=a.r1[i],Wa[2]=a.r2[i],Wa}var Ad=new Float32Array(49152),Rd=new Int8Array(65536),kd=new Uint8Array(65536),Ld=new Uint32Array(49152);var Cd=new Int32Array(4352);var Bi=3,Rl=28,kl=30,ds=8,Lr=e=>{if(e<=Bi)return e;let t=e-Bi;return e+Rl*t*t/(t*t+kl)},kr=(e,t,r)=>{let a=Math.max(0,Math.min(1,(r-e)/(t-e)));return a*a*(3-2*a)},da=32,Ll=14,ps=44,Cl=9,ms=38,Il=84,Nl=118;function Dl(e,t,r){let a=e.shelves??=new Map,i=Math.floor(t/da),o=Math.floor(r/da),s=i*4194304+o,n=a.get(s);if(n!==void 0)return n;a.size>6e3&&a.clear();let l=(i+.5)*da,h=(o+.5)*da,d=da*.71;e.digging=!0;let c=null;try{for(let m=Math.floor((l-175)/460);m<=Math.floor((l+145)/460);m++)for(let g=Math.floor((h-145)/460);g<=Math.floor((h+145)/460);g++){let b=e.dungeonAt(m,g);b&&gs(b,l,h)<ps+d&&(c??=[]).push(b)}}finally{e.digging=!1}let u=null,f=e.spots?.sea;if(f?.length)for(let m=0;m<f.length;m+=2){let g=(f[m]+.5)*ds,b=(f[m+1]+.5)*ds;Math.hypot(g-l,b-h)<ms+d&&(u??=[]).push(g,b)}return a.set(s,n=c||u?{halls:c,squares:u}:null),n}var gs=(e,t,r)=>Math.hypot(Math.max(e.x-30-t,0,t-e.x-70),Math.max(e.z-30-r,0,r-e.z-30));function bs(e,t,r,a,i){if(a>=-Bi)return a;let o=1;if(i&&(o=kr(Il,Nl,Math.hypot(t-i.x,r-i.z)),!o))return a;if(!e.digging){let d=Dl(e,t,r);if(d){for(let u of d.halls??[])o=Math.min(o,kr(Ll,ps,gs(u,t,r)));let c=d.squares;if(c)for(let u=0;u<c.length;u+=2)o=Math.min(o,kr(Cl,ms,Math.hypot(c[u]-t,c[u+1]-r)));if(!o)return a}}let s=-a,n=e.basin??=e.lake(),l=Math.hypot(t-n.x,r-n.z)/(n.r*.62);l<1&&(s+=5*(1-l*l));let h=0;if(a<-11){let d=Math.abs(Ot(t/430,r/430,e.seed+7090));d<.09&&(h=34*(1-kr(.03,.09,d))*kr(-.12,.1,Ot(t/1100,r/1100,e.seed+7091))*kr(11,17,-a))}return a-(Lr(s)+h+a)*o}var cs=3,Ol=4,Pl=9,Ul=10,us=50,Fl=51,fs=66,Bl=67,Hl=68,zl=69,Gl=73;function Hi(e,t,r,a,i){if(a>-4)return 0;let o=-a,s=e.seed+7100,n=Ot(t/11,r/11,s),l=Ot(t/46,r/46,s+1);if(i>1.25+n*.5)return o>44?us:cs;if(o<24)return l>.22&&n>-.1?Ot(t/7,r/7,s+2)>.12?Bl:n>.3?Hl:o>14?zl:Gl:n<-.42?fs:0;let h=Ot(t/5,r/5,s+3);return l>.24&&h>.42?h>.5?Pl:Ul:o>46?n>-.05?us:Fl:n>.36?cs:n<-.4?fs:Ol}var Pt=480,Gi=66,ca=104,_s=17,Wl=40,zi=2.6,qa=36.5,Xt=(e,t,r)=>{let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(r|0,1442695041)|0;return(((a=Math.imul(a^a>>>13,1274126177))^a>>>16)>>>0)/4294967296},ua=(e,t,r)=>{let a=Math.max(0,Math.min(1,(r-e)/(t-e)));return a*a*(3-2*a)},Vl={0:"hearth hearth sylvan",1:"sylvan gem",2:"gem",3:"hearth sky hearth",4:"sylvan ember gem",5:"ember",6:"rime",7:"sky gem",8:"sylvan dune hearth",9:"sylvan tide",10:"sky ember",11:"ember gem",12:"sylvan",13:"sylvan sky gem",14:"hearth sylvan rime",15:"hearth",16:"dune",17:"tide sylvan",18:"sky hearth",19:"tide sky",20:"dune gem",21:"tide",22:"hearth sky",23:"hearth sylvan",24:"dune ember",25:"rime",26:"hearth sky"},ql={hearth:[52,90,90,96],sylvan:[94,14,90,114],rime:[90,109,109,115],ember:[92,12,93,111],gem:[91,90,91,116],tide:[88,66,89,114],dune:[89,88,89,112],sky:[91,109,91,112]},vs=[110,111,112,113,114,115,116,96],xs=new WeakMap;function jl(e){let t=xs.get(e);return t||xs.set(e,t={map:new Map,key:NaN,site:null}),t}var ys=4,$l=4,Wi=13,Yt=2,fa=ca+Wi+Yt,ut=Math.ceil(fa*2/Yt)+1;function Xl(e,t){if(!t?.length)return null;let r=new Float32Array(ut*ut),a=!1;for(let i=0;i<t.length;i+=2){let o=((t[i]+.5)*ys-e.x+fa)/Yt,s=((t[i+1]+.5)*ys-e.z+fa)/Yt,n=Wi/Yt;for(let l=Math.max(0,Math.ceil(s-n));l<=Math.min(ut-1,s+n);l++)for(let h=Math.max(0,Math.ceil(o-n));h<=Math.min(ut-1,o+n);h++){let d=1-ua($l,Wi,Math.hypot(h-o,l-s)*Yt);d>r[l*ut+h]&&(r[l*ut+h]=d,a=!0)}}return a?r:null}function ws(e,t,r){let a=e.mask;if(!a)return 0;let i=(t-e.x+fa)/Yt,o=(r-e.z+fa)/Yt,s=Math.floor(i),n=Math.floor(o);if(s<0||n<0||s>=ut-1||n>=ut-1)return 0;let l=i-s,h=o-n,d=n*ut+s;return(a[d]*(1-l)+a[d+1]*l)*(1-h)+(a[d+ut]*(1-l)+a[d+ut+1]*l)*h}function pa(e,t,r,a){let i=jl(e),o=t*100003+r;if(i.key===o)return i.site;let s=i.map.get(o);return s===void 0&&i.map.set(o,s=Yl(e,t,r,a)),i.key=o,i.site=s}function Yl(e,t,r,a){let i=e.seed+2100,o=(v,M)=>e.rawHeight(v,M);if(Xt(t,r,i)<.38)return null;let s=(t+.25+.5*Xt(t,r,i+1))*Pt,n=(r+.25+.5*Xt(t,r,i+2))*Pt,l=o(s,n);if(l<1.4||l>58||Math.abs(o(s+4,n)-l)+Math.abs(o(s,n+4)-l)+Math.abs(o(s-4,n)-l)+Math.abs(o(s,n-4)-l)>6.5)return null;let h=null;for(let v=30;v<=62&&h===null;v+=16)for(let M=0;M<16;M++){let E=M/16*6.283;if(o(s+Math.sin(E)*v,n+Math.cos(E)*v)<.1&&o(s+Math.sin(E)*(v+22),n+Math.cos(E)*(v+22))<.1){h=E;break}}let d=l*3,c=3;for(let v=0;v<12;v++){let M=v/12*6.283,E=v%2?44:24,R=o(s+Math.sin(M)*E,n+Math.cos(M)*E);R>.5&&(d+=R,c++)}let u=(Vl[a(e.biome(s,n))]??"hearth").split(" "),f=u[Math.floor(Xt(t,r,i+6)*u.length)],m=`s${t}:${r}`,g=Math.round(Math.max(h===null?2.5:2.25,h===null?d/c:Math.min(d/c,5))*4)/4,b={key:m,cx:t,cz:r,x:s,z:n,sea:h,style:h!==null&&(f==="hearth"||Xt(t,r,i+7)<.45)?"tide":f,y:g,look:Math.floor(Xt(t,r,i+9)*1e6),way:h!==null?h+1.5708:Xt(t,r,i+8)*6.283};return b.mask=Xl(b,e.spots?.[m]),b}var Vi=(e,t,r,a)=>pa(e,Math.floor(t/Pt),Math.floor(r/Pt),a);function Ms(e,t,r,a,i){let o=Kl(e,t,r,a,i);return o<-3?bs(e,t,r,o,Vi(e,t,r,i)):o}function Kl(e,t,r,a,i){let o=Vi(e,t,r,i);if(!o)return a;let s=t-o.x,n=r-o.z,l=s*s+n*n;if(l>=ca*ca)return a;let h=Math.sqrt(l),d=ua(Gi,ca,h),c=o.y+(a-o.y)*d;if(o.sea!==null){let u=Math.sin(o.sea),f=Math.cos(o.sea),m=s*u+n*f,g=Math.abs(s*f-n*u),b=ua(qa,qa+2.5,m)*(1-ua(24,36,g));c+=(Math.min(a,-5)-c)*b*(1-ua(Gi+20,ca,h)*(a>0?1:0))}return o.mask&&(c+=(a-c)*ws(o,t,r)),c}function Ss(e,t,r,a){let i=Vi(e,t,r,a);if(!i)return 0;let o=t-i.x,s=r-i.z,n=Math.hypot(o,s);if(n>Gi+8||ws(i,t,r)>.4)return 0;let l=ql[i.style];if(i.sea!==null){let m=o*Math.sin(i.sea)+s*Math.cos(i.sea),g=Math.abs(o*Math.cos(i.sea)-s*Math.sin(i.sea));if(m>qa&&g<30)return 0;if(m>24&&g<26)return m>qa-2?l[1]:l[0]}let h=Math.atan2(o,s)-i.way;if(n<_s){let m=i.look,g=5+m%6,b=(m>>3)%5,v=vs[(m>>6)%vs.length],M=(m>>5)%2?v:l[3];return n>_s-.6?l[1]:(b===0?n<Math.abs(Math.sin(h*g/2))*5+6.5&&n>Math.abs(Math.cos(h*g/2))*2.4+3.4||Math.abs(n-13.4)<.4:b===1?Math.floor(n/1.7)%2===1:b===2?Math.sin(h*g+n*.42)>.1&&n>4.6&&n<14.6||Math.abs(n-15.2)<.3:b===3?Math.sin(h*(g+5))>.25&&n>5.4&&n<11+(Math.sin(h*(g+5)/2)>0?3.6:0):(Math.floor((o*Math.cos(i.way)-s*Math.sin(i.way))/2.4)+Math.floor((o*Math.sin(i.way)+s*Math.cos(i.way))/2.4))%2===0&&n<14.6)?M:l[2]}let d=h-Math.round(h/1.570796)*1.570796,c=Math.abs(Math.sin(d))*n,u=Math.abs(n-Wl),f=Math.min(c,u);return f<zi?f>zi-.35?l[1]:l[0]:f<zi+.1+Xt(Math.floor(t*4),Math.floor(r*4),5)*.6?l[1]:0}var Cr=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)};function Zl(e){e.lathe(0,0,0,[[1.45,0],[1.42,.05],[1.2,.08],[0,.09]],18,()=>8019778);for(let t=0;t<9;t++){let r=t*.7+.2;e.box(.24,.16,.2,Math.cos(r)*1.4,.06,Math.sin(r)*1.4,Cr(9410467,.8+e.r()*.3),{ry:r})}for(let[t,r,a]of[[-1,.35,2.35],[1,.35,2.35],[-1,1.2,1.85],[1,1.2,1.85]])e.box(.11,a,.11,t,a/2,r,5913118),e.box(.17,.07,.17,t,a,r,14725718);for(let t=0;t<8;t++){let r=-1.05+t*.3;e.box(.3,.05,1.15,r,2.1,.78,t%2?15259304:12079162,{rx:.52}),e.box(.3,.2,.04,r,2.32,.24,t%2?12079162:15259304)}e.box(.9,.7,.07,-.42,1.12,1.12,Cr(9067054,1.1));for(let t of[.76,1.48])e.box(1,.07,.1,-.42,t,1.12,5913118);for(let[t,r,a]of[[-.68,1.28,15391152],[-.4,1.24,15918790],[-.14,1.3,15391152],[-.58,.96,15918790],[-.24,.94,15391152]])e.box(.2,.24,.02,t,r,1.07,a,{rz:(e.r()-.5)*.2});e.box(.62,.5,.5,.5,.3,.85,9067054);for(let t of[.14,.46])e.box(.66,.06,.54,.5,t,.85,5913118);e.box(.6,.06,.48,.5,.57,.85,14201946),e.box(.09,2.9,.09,-1.15,1.45,-.75,5913118),e.box(.62,.05,.05,-.86,2.75,-.75,5913118),e.box(.5,.86,.03,-.84,2.28,-.75,4157327);for(let t of[-1,1])for(let[r,a,i]of[[0,2.18,.11],[-.13,2.4,.045],[-.045,2.47,.045],[.045,2.47,.045],[.13,2.4,.045]])e.box(i*2,i*2,.02,-.84+r,a,-.75+t*.022,15259304,{rz:.78});e.lathe(.75,.08,-.7,[[.34,0],[.4,.1],[.36,.14],[0,.12]],10,()=>14201946),e.lathe(.75,.2,-.7,[[.05,0],[.16,.05],[.12,.16],[0,.2]],8,()=>14182986)}function Jl(e){e.lathe(0,0,0,[[1.1,0],[1.08,.06],[0,.07]],16,()=>12098152);for(let t=0;t<10;t++)e.box(.2,.1,.14,Math.cos(t*.628)*1.06,.06,Math.sin(t*.628)*1.06,Cr(9067054,.8+e.r()*.4),{ry:-t*.628});e.box(.18,1.5,.18,0,.75,0,5913118),e.box(1.25,.12,.12,0,1.2,0,9067054),e.lathe(0,.55,0,[[0,0],[.24,.05],[.31,.35],[.27,.72],[.1,.86],[0,.87]],10,t=>t%2?14201946:Cr(14201946,.85));for(let t of[.72,1.02,1.28])e.ring(0,t,0,.29,.035,13150328,{axis:"y"});e.lathe(0,1.46,0,[[0,0],[.17,.06],[.2,.2],[.13,.34],[0,.37]],10,()=>14201946),e.lathe(0,1.62,0,[[.24,0],[.22,.05],[.18,.2],[0,.27]],10,()=>8160655),e.box(.03,.2,.2,0,1.95,.02,12079162);for(let t of[-1,1])e.box(.26,.34,.24,t*.62,1.2,0,14201946),e.box(.28,.05,.26,t*.5,1.2,0,13150328);e.lathe(.86,.98,.02,[[0,0],[.28,.02],[.3,.05],[0,.07]],12,()=>10502191),e.box(.09,.02,.5,-.75,.09,-.6,11055290,{ry:.6}),e.box(.24,.24,.02,0,.98,-.3,15259304),e.box(.13,.13,.02,0,.98,-.315,12079162)}function Ql(e){e.lathe(0,0,0,[[2.2,0],[2.2,.14],[1.95,.16],[1.95,.3],[1.72,.32],[1.68,.27],[0,.27]],24,t=>t%3?9410467:Cr(9410467,.86)),e.ring(0,.31,0,1.84,.045,14725718,{axis:"y"}),e.ring(0,.29,0,1.45,.04,9430271,{axis:"y",glow:1}),e.ring(0,.29,0,.7,.03,9430271,{axis:"y",glow:1});for(let t=0;t<8;t++){let r=t*.785;e.box(.6,.02,.05,Math.cos(r)*1.07,.285,Math.sin(r)*1.07,9430271,{ry:-r,glow:.9})}for(let t=0;t<4;t++){let r=t*1.571+.785,a=Math.cos(r),i=Math.sin(r);e.box(.5,.5,.5,a*1.92,.42,i*1.92,5989490,{ry:-r}),e.box(.58,.09,.58,a*1.92,.7,i*1.92,14725718,{ry:-r}),e.tube([[a*1.94,.7,i*1.94],[a*2.05,1.5,i*2.05],[a*1.85,2.4,i*1.85],[a*1.32,3,i*1.32]],o=>[.15-o*.07,.15-o*.07],7,o=>o%3?5989490:Cr(5989490,1.25)),e.crystal([a*1.92,.72,i*1.92],[a*.25,1,i*.25],.95,.17,[16751194,10478847,11595912,13933311][t]),e.crystal([a*1.3,3,i*1.3],[-a*.5,-1,-i*.5],.5,.1,9430271)}e.ring(0,3.02,0,1.28,.07,14725718,{axis:"y"}),e.ring(0,3.02,0,1.12,.035,9430271,{axis:"y",glow:1})}function Es(e){let t="Stable";e("camp","Companion camp",t,[3,2.75,3],[["b_wood",12],["fiber",14],["cloth",2]],Zl,{use:"camp",slots:24,hp:240,solid:[[-1.25,0,1,1.25,1.5,1.25],[.25,0,.5,.75,.5,1]],desc:"As many companions as you like work from here: they cut, mine, forage, farm, carry, craft and put up your blueprints, and fill the chests within reach. Workers do not count towards the four that travel with you."}),e("training_post","Training post",t,[2.25,2,2.25],[["b_wood",6],["fiber",12],["rope",2]],Jl,{use:"train",hp:160,solid:[[-.25,0,-.25,.25,1.75,.25]],desc:"Companions near it train by themselves and gain levels steadily. Train along with them and you learn something too, up to a point each day."}),e("evo_chamber","Evolution chamber",t,[4.5,3.25,4.5],[["b_stone",24],["bronze_ingot",6],["crystal_shard",6],["aether_dust",8]],Ql,{use:"evolve",hp:400,light:[9430271,22,.8],solid:[[-2,0,-2,2,.25,2],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([r,a])=>[r*1.35-.25,0,a*1.35-.25,r*1.35+.25,1,a*1.35+.25])],desc:"A companion of level 10, 20 or 30 can evolve in here. It grows, takes the look of the element you choose, rises a tier and learns a new skill."})}var Kt=9146780,ja=5857389,ma=4672856,ur=10134706,ft=14725718,Ts=8016432,ga=9430271,Ze=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)};function As(e){e.box(2.96,.24,2.2,0,.12,0,ja),e.box(2.8,.1,2.04,0,.28,0,Ze(Kt,.9));for(let t=0;t<4;t++){let r=.33+t*.44+.22,a=t%2?.35:0;for(let i=-2;i<2;i++){let o=(i+.5)*.69+a*.5;if(Math.abs(o)<1.3)for(let s of[-.86,.86])e.box(.66,.41,.22,o,r,s,Ze(Kt,.86+e.r()*.26))}for(let i of[-1,1])for(let o of[-.5,.1,.62])e.box(.22,.41,.56,i*1.27,r,o+a*.2-.05,Ze(Kt,.84+e.r()*.26))}e.box(2.5,1.76,1.66,0,1.2,0,ja);for(let t of[-1,1])for(let r of[-.94,.94]){e.box(.2,1.9,.2,t*1.34,1.24,r,ma);for(let a of[.5,1.24,1.98])e.box(.26,.1,.26,t*1.34,a,r,ur)}e.box(2.96,.16,2.2,0,2.2,0,ma),e.box(2.72,.14,1.96,0,2.34,0,Ze(Kt,1.05)),e.box(2.3,.1,1.54,0,2.45,0,ja);for(let t of[-1,1])for(let r of[-.95,.95])e.lathe(t*1.33,2.27,r,[[.11,0],[.13,.06],[.06,.16],[0,.2]],8,()=>ft);e.box(1.72,1.72,.1,0,1.22,-1,ma);for(let t=0;t<12;t++){let r=t*.5236;e.box(.09,.09,.06,Math.cos(r)*.78,1.22+Math.sin(r)*.78,-1.06,ur,{rz:r})}for(let t=0;t<12;t++){let r=t*.5236+.2618;e.box(.36,.3,.1,Math.cos(r)*.5,1.22+Math.sin(r)*.5,-1.1,Ze(ur,.78+t%2*.14),{rz:r+1.5708})}e.box(.74,.74,.12,0,1.22,-1.1,Ze(ur,.9)),e.box(.74,.74,.12,0,1.22,-1.1,Ze(ur,.84),{rz:.785}),e.ring(0,1.22,-1.17,.64,.035,ft,{axis:"z"}),e.ring(0,1.22,-1.24,.27,.034,ft,{axis:"z"});for(let t=0;t<5;t++){let r=t*1.2566+.3;e.box(.27,.045,.045,Math.cos(r)*.14,1.22+Math.sin(r)*.14,-1.24,ft,{rz:r})}e.box(.12,.12,.14,0,1.22,-1.22,ur,{rz:.785});for(let t of[.82,1.62])e.box(.34,.14,.12,.78,t,-1.1,ma),e.box(.1,.22,.16,.9,t,-1.1,ur);e.box(.16,.06,.05,-.4,1.22,-1.18,ga,{glow:1}),e.box(.24,.06,.24,0,2.14,-1.06,ft),e.box(.15,.17,.15,0,2.03,-1.07,ga,{glow:1}),e.box(.2,.04,.2,0,1.93,-1.07,ft),e.box(.4,.36,.36,-1.12,.42,-1.02,Ts,{ry:.2});for(let t of[.3,.54])e.box(.43,.05,.39,-1.12,t,-1.02,Ze(Ts,.66),{ry:.2});for(let[t,r,a]of[[1.12,.29,.3],[1.14,.37,-.5]])e.box(.26,.08,.12,t,r,-1.05,ft,{ry:a})}function e0(e){e.at(0,.2,0,0,0,0),As(e),e.pop(),e.box(3.9,.2,2.5,0,.1,0,Ze(ja,.84)),e.box(3.5,.06,2.34,0,.22,0,Ze(Kt,.8));for(let t of[-1,1])e.box(.34,2.5,.34,t*1.66,1.45,-.86,Ze(Kt,.96)),e.box(.44,.16,.44,t*1.66,.3,-.86,ma),e.box(.46,.14,.46,t*1.66,2.74,-.86,ft),e.lathe(t*1.66,2.8,-.86,[[.16,0],[.19,.1],[.09,.22],[0,.36]],8,()=>ft),e.box(.3,2.2,.3,t*1.62,1.3,.86,Ze(Kt,.88));for(let t=0;t<5;t++)e.box(2.9-t*.56,.17,.5,0,2.78+t*.16,-.72,Ze(Kt,.9+t%2*.12));e.box(.5,.5,.14,0,3.02,-1.02,ft,{rz:.785}),e.box(.26,.26,.2,0,3.02,-1.04,ga,{rz:.785,glow:1}),e.box(3.1,.08,.6,0,2.7,-.74,ft)}function Rs(e){e("base_vault","Base vault","Furniture",[3,2.5,2.5],[["b_stone",20],["b_wood",10],["iron_ingot",6]],As,{use:"chest",slots:240,hp:1200,comfort:2,light:[ga,7,2],solid:[[-1.5,0,-1.125,1.5,.25,1.125],[-1.375,.25,-1,1.375,2.25,1]],desc:"One store for the whole base: it holds 240 stacks. You craft out of it from anywhere in your base, your companions put things into it and build with what is in it, and on the land of a clan all of you share it."}),e("clan_vault","Clan vault","Furniture",[4,3.5,2.5],[["b_stone",32],["b_wood",16],["iron_ingot",8],["copper_ingot",6]],e0,{use:"chest",slots:360,hp:2e3,comfort:4,light:[ga,9,2.6],solid:[[-1.95,0,-1.25,1.95,.25,1.125],[-1.875,.25,-1,1.875,2.5,1],[-1,2.5,-1,1,3.25,-.5]],desc:"One store for a whole clan: it holds 360 stacks. On the land of your clan it wears your colours, everyone of you may use it, bots too, and it keeps a book of who put in what and who took it out."})}var t0=4;var ks=16,Wd=ks+t0*4;var Ls=["wing","wolf","crown","leaf","flame","star","moon","swords","hammer","tree","skull","wave","peak","eye","gem","key"];var r0=[null,{land:1,r:20,works:[],renown:0,gift:"One clan banner: nobody else builds or opens chests round it"},{land:2,r:22,works:[["b_wood",60],["cobble",60],["cloth",6]],renown:60,craft:1.1,gift:"Two banners. Crafting is a tenth quicker on your land"},{land:3,r:24,works:[["b_wood",120],["cobble",160],["copper_ingot",24],["rope",12]],renown:220,craft:1.1,calm:.75,gift:"Three banners. Hunger comes a quarter slower on your land"},{land:4,r:27,works:[["b_wood",200],["glass",40],["iron_ingot",36],["leather",24]],renown:600,craft:1.2,calm:.75,mend:1.5,gift:"Four banners. Wounds and companions heal half as fast again on your land"},{land:6,r:30,works:[["steel_ingot",30],["gold_ingot",16],["silkcloth",12],["aether_dust",40]],renown:1400,craft:1.25,calm:.6,mend:2,gift:"Six banners, the largest land, and the strongest of all these"}],Xd=r0.length-1;var a0={wing:"M6 14C20 12 34 14 44 24 54 34 58 44 58 54 52 50 47 48 41 48 44 45 45 43 45 40 38 45 31 45 25 42 30 41 33 39 35 35 27 38 20 37 15 32 20 32 24 31 27 28 18 28 10 23 6 14Z",wolf:"M10 6 24 18H40L54 6 53 28 58 38 48 44 40 56 32 60 24 56 16 44 6 38 11 28ZM20 30 29 34 28 38 21 36ZM44 30 35 34 36 38 43 36ZM28 47H36L32 52Z",crown:"M6 18 19 32 32 10 45 32 58 18 53 48H11ZM11 51H53V57H11ZM32 36 36 40 32 44 28 40ZM19 37 22 40 19 43 16 40ZM45 37 48 40 45 43 42 40Z",leaf:"M56 6C58 34 46 52 22 50L10 60 6 56 16 44C10 22 28 8 56 6ZM46 16C34 22 25 31 20 42L22 44C31 38 40 29 46 16Z",flame:"M34 4C38 16 52 24 52 40 52 52 43 60 32 60 21 60 12 52 12 40 12 32 17 26 21 20 22 26 24 29 28 30 26 20 28 10 34 4ZM33 34C32 40 24 42 24 49 24 53 28 56 32 56 37 56 40 53 40 48 40 43 35 40 33 34Z",star:"M32 3 39 24 61 24 43 37 50 59 32 46 14 59 21 37 3 24 25 24Z",moon:"M40 4A28 28 0 1 0 60 42 24 24 0 0 1 40 4ZM50 12 52 18 58 20 52 22 50 28 48 22 42 20 48 18Z",swords:"M6 4 14 5 34 28 30 32 7 12ZM58 4 50 5 18 41 13 37 9 41 15 47 7 55 11 59 19 51 25 57 29 53 24 48 57 12ZM36 38 40 34 46 41 51 37 55 41 49 47 57 55 53 59 45 51 39 57 35 53 41 46Z",hammer:"M12 10H44L56 20V24H44V30H12ZM24 34H34V60H24Z",tree:"M32 3C42 3 48 10 47 17 55 19 59 26 57 33 55 41 46 44 38 42V52L46 60H18L26 52V42C18 44 9 41 7 33 5 26 9 19 17 17 16 10 22 3 32 3Z",skull:"M32 5C48 5 56 15 56 28 56 36 52 41 47 44V54H40V48H36V56H28V48H24V54H17V44C12 41 8 36 8 28 8 15 16 5 32 5ZM22 24A6.5 6.5 0 1 0 22 37 6.5 6.5 0 1 0 22 24ZM42 24A6.5 6.5 0 1 0 42 37 6.5 6.5 0 1 0 42 24ZM32 36 35 43H29Z",wave:"M4 40C14 36 14 16 34 12 48 10 58 18 58 28 54 22 46 20 41 24 36 28 38 36 44 37 50 38 55 36 60 40V46C52 42 46 48 38 48 30 48 26 42 18 46 12 49 8 49 4 48ZM4 53C12 56 18 50 26 51 34 52 38 57 46 55 52 54 56 51 60 53V59H4Z",peak:"M2 56 24 16 34 32 42 20 62 56ZM24 24 17 37 22 35 25 39 29 34 30 35ZM42 28 37 36 41 39 44 35 47 38Z",eye:"M2 32C12 16 22 10 32 10S52 16 62 32C52 48 42 54 32 54S12 48 2 32ZM32 18A14 14 0 1 0 32 46 14 14 0 1 0 32 18ZM32 22C36 26 36 38 32 42 28 38 28 26 32 22Z",gem:"M18 6H46L60 24 32 60 4 24ZM20 11 11 22H22L27 11ZM32 12 27 22H37ZM37 11 42 22H53L44 11ZM12 27 27 47 22 27ZM27 27 32 50 37 27ZM42 27 37 47 52 27Z",key:"M20 6A16 16 0 1 0 30 34L36 40V46H42V52H48L52 58H60V50L34 28A16 16 0 0 0 20 6ZM17 14A6 6 0 1 1 17 26 6 6 0 1 1 17 14Z"};for(let e of Ls)if(!a0[e])throw new Error(`Aetheria: a clan sign has no picture: ${e}`);var Cs=1.3;var Is=4.3,Zt=-.13;function Ns(e){let t=(n,l)=>{let h=d=>Math.min(255,Math.round((n>>d&255)*l))<<d;return h(16)|h(8)|h(0)};e.lathe(0,0,0,[[.5,0],[.48,.16],[.4,.2],[.36,.42],[.28,.48],[0,.5]],9,(n,l)=>t(9409692,.82+(n*3+l)%4*.09));for(let n=0;n<6;n++){let l=n*1.05+.3;e.rock(Math.cos(l)*.47,.07,Math.sin(l)*.47,.12,.1,.11,t(9409692,.7+e.r()*.3))}e.tube([[0,.4,0],[0,2.4,0],[0,4.72,0]],n=>[.075-n*.01,.075-n*.01],7,n=>t(6964518,.9+n%2*.16));for(let n of[.62,1.5,3.9])e.ring(0,n,0,.085,.022,n<1?5659744:14725718,{axis:"y"});e.tube([[-.76,4.36,Zt],[0,4.4,Zt],[.76,4.36,Zt]],()=>[.045,.045],6,()=>t(6964518,1.15)),e.box(.12,.16,.24,0,4.4,Zt/2,5659744);for(let n of[-1,1])e.rock(n*.8,4.355,Zt,.075,.075,.075,14725718),e.box(.02,.1,.02,n*.42,4.31,Zt,14725718);if(e.lathe(0,4.7,0,[[.05,0],[.1,.05],[.06,.1],[.12,.2],[.1,.3],[0,.5]],7,n=>t(14725718,.9+n%2*.2)),e.box(.3,.035,.035,0,4.86,0,14725718),!e.still)return;let s=11022908;for(let n=0;n<9;n++)for(let l of n<8?[0]:[-1,1]){let h=Is-.12-n*.24,d=Zt-.05-Math.sin(n*.8)*.07;if(e.at(l*.42,h,d,Math.cos(n*.8)*.22,0,0),e.box(l?.46:Cs,.26,.03,0,0,0,t(s,.86+Math.cos(n*.8)*.2)),!l)for(let c of[-1,1])e.box(.07,.26,.04,c*(Cs/2-.07),0,0,14725718);e.pop()}e.at(0,Is-1,Zt-.1,0,0,Math.PI/4),e.box(.5,.5,.16,0,0,0,14725718),e.box(.3,.3,.2,0,0,0,t(s,.8)),e.pop()}var At=Math.PI*2,$=Math.sin,ge=Math.cos,Xa=Math.hypot,S=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)},Qt=(e,t,r)=>{let a=i=>Math.round((e>>i&255)*(1-r)+(t>>i&255)*r)<<i;return a(16)|a(8)|a(0)},ve=5659744,Ae=14725718,$i=13670972,Ut=12163682,K=7227948,Ya=13213808,Jt=2893091,er=8749180,Ir=15129794;var $e=[9067064,10514762,7095858,11569760,8018504],st=11020836,Ds=1910624,Os=2898560,He=13029346,_a=15392710,pt=5974626,ba=13616036,i0=1776934,nt=(e,t,r,a={})=>{for(let i=0;i+1<t.length;i++)for(let o=0;o+1<t[i].length;o++){let s=[t[i][o],t[i][o+1],t[i+1][o+1],t[i+1][o]].filter((n,l,h)=>l===0||Xa(n[0]-h[l-1][0],n[1]-h[l-1][1],n[2]-h[l-1][2])>.001);s.length>2&&e.face(s,r(i,o),{edge:1.03,tile:"cloth",...typeof a=="function"?a(i,o):a})}},Ce=(e,t,r,a,i,o,s=5,n={})=>e.tube([t,r],l=>l?[i,i]:[a,a],s,()=>o,n),va=(e,t,r,a=0,i=Ut,o=.016)=>e.tube(a?[t,[(t[0]+r[0])/2,(t[1]+r[1])/2-a,(t[2]+r[2])/2],r]:[t,r],()=>[o,o],3,()=>i,{cap:!1}),xa=(e,t,r,a=Ut)=>{va(e,t,[r[0],.06,r[1]],.03,a);let i=Xa(r[0]-t[0],r[1]-t[2])||1;e.spike([r[0]+(r[0]-t[0])/i*.05,.15,r[1]+(r[1]-t[2])/i*.05],[(t[0]-r[0])/i*.4,-1,(t[2]-r[1])/i*.4],.3,.07,S(K,.9))},Fs=(e,t,r,a,i,o,s,n=[0,0],l=6,h=.55)=>e.tube([[t,-h,r],[t+n[0]*.6,a*.55,r+n[1]*.6],[t+n[0],a-i*3.4,r+n[1]],[t+n[0]*1.06,a,r+n[1]*1.06]],d=>d===3?[.012,.012]:[i*(1-d*.05),i*(1-d*.05)],l,(d,c)=>d===2?S(s,.9+c%2*.16):S(o,.84+(c*5+d*3)%4*.09),{cap:!1}),tr=(e,t,r,a,i,o=2,s=Ut)=>{for(let n=0;n<o;n++)e.ring(t,r+n*.045,a,i,.024,S(s,.85+n%2*.2),{axis:"y",n:6})},$a=(e,t,r,a,i,o=Ir,s=1)=>{e.tube(Array.from({length:6},(l,h)=>{let d=h/5;return[t[0]+r[0]*a*(1-(1-d)**1.7),t[1]+a*(d*d*.95*s-$(d*Math.PI)*.1),t[2]+r[1]*a*d]}),l=>{let h=i*(1-l/5*.93);return[h,h]},6,(l,h)=>l>3?Qt(o,4864556,.6):S(o,.82+(l+h)%2*.14),{cap:!1})},Xi=(e,t,r,a,i=.1,o=i0)=>e.blade(t,r,Math.abs(r[2])>.8?[1,0,0]:[0,0,1],a,i,o,Qt(o,5930176,.28),{},.05),Ft=(e,t,r,a,i,o,s=5)=>{let n=(l,h)=>[t[0]+r[0]*a*l+r[1]*$(l*7)*.06,t[1]-l*l*a*.3+$(l*9)*.035+h*i*(1-l*.45),t[2]+r[1]*a*l+r[0]*$(l*7)*.06];nt(e,Array.from({length:s+1},(l,h)=>[n(h/s,-.5),n(h/s,.5)]),l=>S(o,.82+l%2*.22))},ji=(e,t,r,a,i,{miss:o=0,to:s=At,n=10,c:l=K,spokes:h=6}={})=>{e.ring(t,r,a,i,.055,S(l,.9),{axis:"x",n,to:s});for(let d=0;d<h-o;d++){let c=d/h*At+.3;e.at(t,r,a,c,0,0),e.box(.05,i,.06,0,i/2,0,S(l,1.05+d%2*.16)),e.pop()}e.lathe(t-.09,r,a,[[0,0]],3,()=>l),e.box(.2,.17,.17,t,r,a,S(l,.7),{rx:.4}),e.box(.24,.08,.08,t,r,a,ve)},ya=(e,t,r,a,i,o,s,n,l=!0)=>{e.box(i,.12,o,t,r+.06,a,S(s,.8),{tile:l?"fur":"cloth"}),e.box(i*.9,.07,o*.52,t,r+.155,a-o*.2,n,{tile:"cloth",ry:.03}),e.box(i*.92,.05,o*.1,t,r+.185,a+o*.06,S(n,1.4),{tile:"cloth",ry:.03}),e.rock(t,r+.19,a+o*.36,i*.36,.09,.17,S(s,1.5),{chip:.1,tile:"cloth"})},Ps=(e,t,r,a,i=0)=>{e.at(t,r,a,$(i)*.5,i,ge(i*1.7)*.4),e.lathe(0,0,0,[[0,.014],[.05,.014],[.05,-.014],[0,-.014]],6,o=>o===1?S(Ae,.8):Ae,{edge:1.2}),e.pop()};function o0(e){let a=[-1.28,-.62,.02,.66,1.28],i=s=>1.84-.13*(1-(s/1.28)**2),o=(s,n)=>S($e[(s*7+n*3+s*n%3)%5],.86+e.r()*.24);for(let s of[-1,1]){let n=[0,.34,.7,1].map((l,h)=>a.map((d,c)=>[s*(1.16*(1-l)+(h===0?.1*$(c*2.3+s):0)-(h===1?.1:h===2?.06:0)+(h===3?.02:0)),h===0?.03+.03*ge(c*3):i(d)*l,d+(h===0?.05*$(c*1.7):0)]));s<0&&n.reverse(),nt(e,n,(l,h)=>o(s>0?l:5-l,h),(l,h)=>({tile:(l+h)%3?"rough":"fur"}));for(let l of[1,2,3])for(let h=0;h<7;h++){let d=.09+h*.13,c=i(a[l])*d;e.box(.02,.022,.12,s*(1.16*(1-d)-.075*$(d*3.1)+.025),c,a[l],3811872,{rz:s*.98,ry:h%2?.5:-.5})}xa(e,[s*.8,.62,-.62],[s*1.36,-.72]),xa(e,[s*.8,.62,.66],[s*1.38,.8]);for(let l of[-1.28-.02,1.28+.02])Ce(e,[s*1.24,0,l],[-s*.24,2.12,l+(l>0?.06:-.06)],.05,.034,S(K,.8+(s+1)*.12),5);for(let[l,h]of[[-1,.13],[-.2,.1],[.45,.14],[1.05,.11]])e.rock(s*(1.16+.12),.06,l,h,h*.72,h,S(er,.8+e.r()*.3))}e.tube([[0,1.86,-1.28-.2],[0,1.74,0],[0,1.88,1.28+.22]],()=>[.042,.042],5,()=>S(K,1.1));for(let s of[-1.28-.05,1.28+.05])e.at(0,1.78,s,Math.PI/2,0,0),tr(e,0,-.03,0,.1,2),e.pop();e.face([[-1.16,.03,1.28],[0,.03,1.28+.06],[0,1.8,1.28]],o(3,1),{tile:"rough"}),e.face([[0,.03,1.28+.06],[1.16,.03,1.28],[0,1.8,1.28]],o(1,4),{tile:"fur"}),e.face([[-.44,.03,-1.28-.12],[-1.16,.03,-1.28],[0,1.8,-1.28],[-.3,.95,-1.28-.07]],o(2,2),{tile:"rough"}),e.face([[1.16,.03,-1.28],[1.16*.84,.06,-1.28-.2],[.22,1.36,-1.28-.16],[0,1.8,-1.28]],S($e[3],1.1),{tile:"cloth"}),e.face([[1.16*.84,.06,-1.28-.2],[.98,.16,-1.28+.03],[.16,1.4,-1.28-.02],[.22,1.36,-1.28-.16]],o(4,2),{tile:"rough"}),ya(e,0,.02,.12,.86,1.96,$e[1],st),e.box(.26,.3,.3,-.62,.16,.84,S(K,1.1),{ry:.4}),Ft(e,[.03,2.02,-1.28-.1],[.9,-.35],.62,.13,st),Ft(e,[-.02,1.9,1.28+.1],[.8,.5],.5,.11,S(st,.8),4)}var s0=[[-1.25,0,-1.25,-1,.5,1.25],[1,0,-1.25,1.25,.5,1.25],[-1,.5,-1.25,-.75,1,1.25],[.75,.5,-1.25,1,1,1.25],[-.75,1,-1.25,-.5,1.5,1.25],[.5,1,-1.25,.75,1.5,1.25],[-.5,1.5,-1.25,.5,1.75,1.25],[-1,0,1.25,1,.75,1.375],[-.5,0,-.75,.5,.25,1.125]];function n0(e){let i=h=>1.92-1.6199999999999999*(h/3.25)**.93,o=[0,.72,1.42,2.02,2.62,3.25],s=h=>h<2.1?Math.asin(Math.min(.98,.56/i(h))):0,n=(h,d,c=0)=>{let u=s(h),f=-Math.PI/2+u+(At-2*u)*d/12,m=i(h)-(d%2?.05*$(h/3.25*3.1):0)+c;return[ge(f)*m,h+(h===0?.03:0),$(f)*m]},l=Array.from({length:70},()=>S($e[Math.floor(e.r()*5)],.85+e.r()*.24));nt(e,o.map(h=>Array.from({length:13},(d,c)=>n(h,c))).reverse(),(h,d)=>h===0?Qt(l[d],1841174,.68):h===1?Qt(l[d+12],1841174,.3):h===2?S(l[12+(d>>1)],1.12):l[h*13+(d>>(h===4?1:0))],(h,d)=>({tile:h===2?"cloth":(h*5+d)%3?"rough":"fur",glow:h<2?0:.09}));for(let h=0;h<12;h++){let d=n(1.5,h,.025),c=n(1.5,h+1,.025),u=n(1.96,h+.5,.035);if(e.face([c,d,u],st,{tile:"cloth",glow:.07}),h%2){let f=n(1.16,h+.5,.03);e.rock(f[0],f[1],f[2],.07,.07,.07,S(st,.9))}}for(let h of[3,6,9])for(let d=0;d<4;d++){let c=n(.3+d*.34,h,.03),u=Math.atan2(c[2],c[0]);e.box(.022,.024,.14,c[0],c[1],c[2],3811872,{ry:-u+(d%2?.4:-.4),rz:.55})}for(let h=0;h<9;h++){let d=-Math.PI/2+.42+h*(At-.84)/8,c=1.92+.07,u=.46+.1*(h%3),f=3.95+h*37%5*.1;e.tube([[ge(d)*c,0,$(d)*c],[ge(d)*.3,3.25+.06,$(d)*.3],[-ge(d)*u,f,-$(d)*u]],m=>[.05-m*.012,.05-m*.012],5,(m,g)=>S(K,.72+(h+g)%3*.14-m*.1))}e.ring(0,3.25+.1,0,.33,.035,Ut,{axis:"y",n:9}),e.ring(0,3.25+.17,0,.31,.03,S(Ut,.8),{axis:"y",n:9});for(let h of[-1,1]){let d=n(0,h<0?12:0,.04),c=n(1.42,h<0?12:0,.05),u=n(2.02,h<0?12:0,.05);e.face([d,[d[0]+h*.34,.05,d[2]-.1],[c[0]+h*.2,c[1],c[2]-.09],u],S($e[3],h<0?.95:1.1),{tile:"fur"}),$a(e,[h*.07,2.4,-1.1],[h,-.2],.86,.11)}e.rock(0,2.4,-1.08,.19,.15,.14,S($e[2],.8),{tile:"fur"}),Ft(e,[-.12,2.36,-1.12],[-.2,-.9],.34,.12,st,3),Ft(e,[.2,2.34,-1.1],[.3,-.9],.28,.1,S(st,.8),3);for(let h=0;h<9;h++){let d=-Math.PI/2+.55+h*.65;e.rock(ge(d)*(1.92+.1),.06,$(d)*(1.92+.1),.14,.1,.13,S(er,.75+e.r()*.35))}e.lathe(0,.015,.15,[[1.3,0],[1.24,.03],[0,.035]],11,(h,d)=>d%2?S($e[4],.9):$e[1],{tile:"fur"});for(let h=0;h<7;h++){let d=h*.9;e.rock(ge(d)*.3,.08,.15+$(d)*.3,.1,.09,.1,S(er,.7))}e.flame(0,.1,.15,.42),ya(e,.84,.04,.62,.6,1.5,$e[3],st),e.box(.5,.36,.4,-.92,.2,.72,S(K,.95),{ry:.6}),e.box(.52,.05,.42,-.92,.4,.72,ve,{ry:.6})}var l0=(()=>{let e=[];for(let[t,r]of[[0,1.75],[.75,1.5],[1.5,1.25]])e.push([-r-.25,t,-1,-r,t+.75,1],[r,t,-1,r+.25,t+.75,1],[-1,t,r,1,t+.75,r+.25],[-r,t,.75,-1,t+.75,r],[1,t,.75,r,t+.75,r],[-r,t,-r,-.75,t+.75,-1],[.75,t,-r,r,t+.75,-1]);return[...e,[-1,2.25,-1,1,3.25,1]]})();function h0(e){let r=[[1.42,0],[1.4,.5],[1.24,1.02],[.92,1.5],[.46,1.86],[.05,2.04]],a=n=>n<4?Math.asin(Math.min(.98,[.52,.52,.46,.3][n]/r[n][0])):0,i=(n,l)=>{let h=a(n);return-Math.PI/2+h+(At-2*h)*l/12},o=(n,l,h=0)=>{let d=i(n,l),c=r[n][0]*(l%2?.95:1)+h;return[ge(d)*c,r[n][1]+(n===0?.02:0)+(n&&n<5&&l%2?-.025:0),$(d)*c]};nt(e,r.map((n,l)=>Array.from({length:13},(h,d)=>o(l,d))).reverse(),(n,l)=>(l>>1)%2?S(Os,.92+n*.03):S(Ds,1+n*.04),{glow:.07,tile:"cloth"});for(let n=0;n<=12;n+=2)e.tube([0,1,2,3,4,5].map(l=>o(l,n,.015)),()=>[.02,.02],3,()=>He,{cap:!1,glow:.12});for(let n=0;n<12;n++){let l=o(0,n,.02),h=o(0,n+1,.02),d=.13;e.face([[h[0],.02,h[2]],[l[0],.02,l[2]],[l[0]*.995,d,l[2]*.995],[h[0]*.995,d,h[2]*.995]],He,{tile:"cloth",glow:.1})}let s=(n,l,h)=>{let d=o(n,l),c=o(n+1,l),u=.5,f=[0,1,2].map(E=>d[E]*(1-u)+c[E]*u),m=Xa(f[0],f[2]),g=[f[0]/m*.92,.4,f[2]/m*.92],b=[-g[2],0,g[0]],v=[-g[0]*.4,.9,-g[2]*.4],M=Array.from({length:8},(E,R)=>{let O=R/8*At,P=R%2?h*.32:h;return[0,1,2].map(U=>f[U]+g[U]*.06+b[U]*ge(O)*P+v[U]*$(O)*P)});e.face(M.reverse(),15266047,{glow:1,edge:1,tile:"plain"})};for(let[n,l,h]of[[0,2.5,.13],[1,3.6,.09],[2,2.4,.1],[0,5.4,.1],[2,5.5,.13],[1,7.3,.1],[3,4.4,.08],[0,8.6,.12],[2,8.4,.09],[1,9.8,.12],[3,8.8,.08],[2,10.6,.09],[1,1.3,.1],[3,1.6,.07]])s(n,l,h);e.lathe(0,2,0,[[.1,0],[.05,.08],[.035,.2]],7,()=>He),e.tube(Array.from({length:9},(n,l)=>{let h=-.9+l/8*4.5;return[ge(h)*.15,2.38+$(h)*.15,0]}),n=>{let l=.008+.042*$(n/8*Math.PI);return[l,l]},5,()=>15791359,{glow:.8,up:[0,0,1],cap:!1});for(let n of[-1,1]){let l=n*.5,h=-1.34;nt(e,[[[l*.5,1.5,-1],[l*.95,1.42,-.98]],[[l*.72,1.05,-1.24],[l*1.12,1,-1.18]],[[l*.98,.72,-1.36],[l*1.12,.72,-1.3]],[[l*.82,.04,h-.08],[l*1.18,.04,h+.02]]],d=>S(pt,.9+d%2*.25),{glow:.06}),e.ring(l*1.04,.72,-1.33,.055,.018,He,{axis:"y",n:6}),xa(e,o(2,n<0?9.5:2.5),[n*1.5,-.5],S(He,.8)),xa(e,o(2,n<0?7:5),[n*.95,1.42],S(He,.8))}e.tube([[0,1.78,-.72],[0,1.86,-1.1],[0,1.74,-1.3]],()=>[.022,.022],4,()=>He),e.box(.16,.035,.16,0,1.68,-1.3,He),e.crystal([0,1.36,-1.3],[0,1,0],.3,.075,8833279,{glow:1.7},5),e.box(.13,.03,.13,0,1.35,-1.3,He);for(let n of[-1,1])e.box(.014,.32,.014,n*.066,1.51,-1.3,He);e.lathe(0,.012,0,[[1.3,0],[0,.012]],12,(n,l)=>l%2?S(pt,.7):S(Ds,.9),{tile:"cloth"}),ya(e,.12,.03,.3,.9,1.9,Os,pt,!1),e.rock(-.7,.14,.5,.24,.13,.24,S(pt,1.3),{chip:.08,tile:"cloth"}),e.rock(-.78,.12,-.02,.19,.11,.19,S(He,.8),{chip:.08,tile:"cloth"})}var d0=[[-1.5,0,-.75,-1.25,1,.75],[1.25,0,-.75,1.5,1,.75],[-.75,0,1.25,.75,1,1.5],[-1.25,0,.75,-.75,1,1.25],[.75,0,.75,1.25,1,1.25],[-1.25,0,-1.25,-.75,1,-.75],[.75,0,-1.25,1.25,1,-.75],[-1.25,1,-.75,-1,1.5,.75],[1,1,-.75,1.25,1.5,.75],[-.75,1,1,.75,1.5,1.25],[-1,1.5,-.75,1,2,1],[-.5,0,-.5,.5,.25,1.25]];function c0(e){let i=n=>.035*$(n*2.1),o=n=>n%2?pt:_a,s=(n,l,h)=>{e.at(0,0,0,0,n,0);let d=c=>-1.36+2*1.36*c/6;for(let c=l;c<h;c++){let u=d(c),f=d(c+1);nt(e,[[[f,0,-1.4100000000000001+i(c+1)],[u,0,-1.4100000000000001+i(c)]],[[f,.95,-1.34+i(c+1.6)],[u,.95,-1.34+i(c+.6)]],[[f,1.92,-1.36],[u,1.92,-1.36]]],()=>o(c),{glow:.05})}e.pop()};s(Math.PI,0,6),s(Math.PI/2,0,6),s(-Math.PI/2,0,6),s(0,0,1),s(0,5,6);for(let n=0;n<4;n++){e.at(0,0,0,0,n*Math.PI/2,0);let l=(h,d)=>Array.from({length:7},(c,u)=>{let f=1.4688*h;return[-(-f+2*f*u/6),d-(u%6?.03*h:0),-f]});nt(e,[l(1,1.92+.02),l(.62,1.92+.32),l(.3,1.92+.74),l(.045,1.92+1.24)],(h,d)=>S(o(d+1),1-h*.02),{glow:.05});for(let h=0;h<6;h++){let d=1.4824000000000002,c=-(-d+2*d*h/6),u=-(-d+2*d*(h+1)/6),f=(c+u)/2,m=-d-.015;e.face([[c,1.92+.04,m],[c,1.92-.16,m-.01],[f,1.92-.29,m-.02],[u,1.92-.16,m-.01],[u,1.92+.04,m]],o(h),{tile:"cloth",glow:.05}),e.face([[c,1.92-.16,m-.014],[c,1.92-.2,m-.016],[f,1.92-.335,m-.026],[u,1.92-.2,m-.016],[u,1.92-.16,m-.014],[f,1.92-.29,m-.024]],Ae,{tile:"cloth",edge:1.2})}e.box(2*1.36*1.1,.05,.05,0,1.92+.03,-1.36*1.1,Ae),Ce(e,[-1.36,0,-1.36],[-1.36,1.92+.3,-1.36],.05,.045,S(K,.9),6),e.rock(-1.36*1.03,1.92+.36,-1.36*1.03,.075,.09,.075,Ae),xa(e,[-1.36*1.05,1.92,-1.36*1.05],[-1.64,-1.62],S(_a,.85)),e.pop()}Ce(e,[0,1.92+1.1,0],[0,1.92+1.62,0],.035,.025,S(K,.9)),e.rock(0,1.92+1.27,0,.09,.07,.09,Ae),e.rock(0,1.92+1.65,0,.06,.08,.06,Ae),nt(e,[[[.02,1.92+1.6,0],[.02,1.92+1.36,0]],[[.24,1.92+1.585,.05],[.24,1.92+1.385,.05]],[[.46,1.92+1.56,-.02],[.46,1.92+1.41,-.02]],[[.68,1.92+1.53,.04],[.68,1.92+1.5,.04]]],n=>S(pt,1+n*.15));for(let n of[-1,1])nt(e,[[[n*.34,1.92-.05,-1.36-.03],[n*.9,1.92-.05,-1.36-.03]],[[n*.62,1.3,-1.36-.1],[n*.92,1.3,-1.36-.06]],[[n*.8,.98,-1.36-.13],[n*.92,.98,-1.36-.08]],[[n*.66,.03,-1.36-.16],[n*.95,.03,-1.36-.04]]],l=>S(pt,.92+l%2*.22),{glow:.05}),e.ring(n*.86,.98,-1.36-.1,.075,.02,Ae,{axis:"y",n:6});e.box(1.9,.03,2.3,0,.015,.05,pt,{tile:"weave"});for(let n of[-1,1])e.box(.07,.034,2.3,n*.92,.017,.05,Ae,{tile:"cloth"});for(let n of[-1.1,1.2])e.box(1.9,.034,.07,0,.017,n,Ae,{tile:"cloth"});ya(e,.42,.2,.22,.8,1.96,_a,pt,!1);for(let n of[.08,.76])for(let l of[-.68,1.12])e.box(.08,.3,.08,n,.13,l,S(K,.8));e.box(.44,.4,.32,-.78,.22,.96,S(K,1.05)),e.box(.46,.05,.34,-.78,.44,.96,Ae),Yi(e,-.78,.47,.96,.15,16760944)}var Yi=(e,t,r,a,i,o=16758888)=>{e.box(i,i*.16,i,t,r+i*.08,a,ve),e.box(i*.7,i*1.1,i*.7,t,r+i*.7,a,o,{glow:1.5}),e.box(i*1.1,i*.36,i*1.1,t,r+i*1.42,a,ve,{top:.3})},u0=[[-1.5,0,-1.5,-1.25,2,1.5],[1.25,0,-1.5,1.5,2,1.5],[-1.25,0,1.25,1.25,2,1.5],[-1.25,0,-1.5,-1,2,-1.25],[1,0,-1.5,1.25,2,-1.25],[-1.25,2,-1.25,1.25,2.25,1.25],[-.75,2.25,-.75,.75,2.75,.75],[0,0,-.75,.75,.25,1.25]];function f0(e){let i=[-1.3,-.65,0,.65,1.3],o=(d,c=1)=>[ge(d)*(.82+.1)*c,.92+$(d)*1.42*c];for(let d=0;d<5;d++)e.box(.29,.07,1.42*2,-.6+d*.3,.4,0,S(K,.95+e.r()*.3));for(let d of[-.86,.86])e.box(1.86,.12,.14,0,.33,d,S(K,.7));for(let d of[-1,1]){for(let[c,u]of[[.56,.8],[.78,.84],[1,.88]])e.box(.06,.19,1.42*2+.06,d*u,c,0,S(6056562,.82+e.r()*.3),{rz:-d*.16});for(let c of[-1.2,0,1.2])e.box(.09,.78,.08,d*.88,.72,c,S(K,.85),{rz:-d*.16});ji(e,d*1,.44,-.86,.44,{n:9}),ji(e,d*1,.52,.86,.52,{n:10})}e.box(1.62,.62,.06,0,.74,1.42,S(6056562,.9)),e.box(1.62,.3,.06,0,.56,-1.42,S(6056562,1.05)),e.box(.5,.08,.1,0,.62,-1.42-.03,Ae);let s=8,n=(d,c=1,u=0)=>Array.from({length:s+1},(f,m)=>{let[g,b]=o(Math.PI*m/s,c);return[g,b-0,d+u]}),l=[];i.forEach((d,c)=>{l.push(n(d)),c<4&&l.push(n((d+i[c+1])/2,.945))});let h={"1:2":8161934,"4:5":10125400,"6:3":11049594,"3:6":6971480};nt(e,l,(d,c)=>h[`${d}:${c}`]??S(ba,.84+(d*3+c)%4*.06),{tile:"cloth",glow:.04});for(let d of i){let c=n(d,.985);e.tube(c.filter((u,f)=>f%2===0),()=>[.028,.028],4,()=>S(K,.9),{cap:!1})}nt(e,[n(1.42-.1),n(1.42+.02,.74),n(1.42+.06,.3)],(d,c)=>S(ba,.72+c%2*.12));for(let d=0;d<s;d++){let c=n(-1.31,1.03),u=n(-1.42,.93);e.face([c[d+1],c[d],u[d],u[d+1]],S(ba,.95+d%2*.1),{tile:"cloth"})}Ce(e,[0,.34,-1.3],[.1,.07,-1.74],.05,.04,S(K,1.1)),e.box(.7,.07,.08,.1,.08,-1.7,S(K,.8),{ry:.1}),ya(e,0,.4+.03,.02,1.02,2.2,10127974,5003876,!1);for(let[d,c,u]of[[-.52,.98,.2],[.5,1.08,.23],[.02,1.16,.17]])e.rock(d,.4+.06+u,c,u,u*1.15,u,S(ba,.8+u),{chip:.12,tile:"cloth"}),e.box(.09,.1,.09,d,.4+.1+u*2.1,c,Ut);for(let d=0;d<7;d++){let c=-1.05+d*.35;Xi(e,[$(c)*.1,2.32,-1.42],[$(c),ge(c)*.9+.1,-.18],.42+d%2*.1,.1)}e.rock(0,2.34,-1.44,.09,.07,.06,Ae),e.box(.03,.03,.26,-.72,1.86,-1.46,ve),Yi(e,-.72,1.6,-1.56,.16),e.tube([[.98,1.12,-.3],[1,1.14,.5]],()=>[.12,.12],6,()=>8149572,{tile:"cloth"});for(let d of[-.14,.34])e.ring(.99,1.13,d,.13,.018,Ut,{axis:"z",n:7});for(let d=0;d<3;d++)va(e,[-.98,1.14,-.6+d*.3],[-1.03,.72-d*.08,-.6+d*.3],0);e.lathe(-1.06,.52,-.5,[[.02,0],[.13,.03],[.14,.16],[.12,.18]],7,()=>$i)}var p0=[[-1,0,-1.5,-.75,1.75,1.5],[.75,0,-1.5,1,1.75,1.5],[-.75,.25,-1.5,.75,.5,1.5],[-.75,.5,1.25,.75,2,1.5],[-.75,2,-1.25,.75,2.5,1.5]],Us=[[-.86,2.42,.15],[-.57,2.74,.165],[-.28,2.5,.15],[.02,2.88,.17],[.31,2.44,.15],[.59,2.68,.165],[.87,2.5,.15]];function m0(e){for(let[t,r,a]of Us)Fs(e,t+(e.r()-.5)*.03,(e.r()-.5)*.08,r,a,Qt(K,Jt,.15+e.r()*.4),Jt,[(e.r()-.5)*.08,(e.r()-.5)*.1],5);for(let[t,r]of[[.72,.16],[1.72,.15]]){Ce(e,[-1.02,t,r+.05],[1.02,t+(e.r()-.5)*.12,r+.05],.065,.055,S(K,.9),5);for(let a of[1,3,5]){let i=Us[a][0];e.box(.37,.055,.4,i,t,.02,S(Ut,.9),{rz:.12}),e.box(.05,.34,.05,i,t,r+.1,S(Ut,1.05),{rz:.7})}}for(let[t,r]of[[-.43,1.2],[.45,1.04],[.16,2.02]])e.spike([t,r,-.1],[.12*Math.sign(t),.3,-1],.46,.15,S(Ya,.8),Jt);Ft(e,[.02,2.5,-.16],[-.3,-.9],.34,.16,st,3)}function g0(e){for(let r=0;r<7;r++){let a=-.84+r*.28,i=2.3+.28*$(r/6*Math.PI)+r%2*.06;e.tube([[a,.08,0],[a,i-.3,0],[a,i,0]],o=>o===2?[.012,.012]:[.142-o*.01,.142-o*.01],5,(o,s)=>o?Jt:S(Qt(K,Jt,.3+r%3*.1),.86+s%3*.1))}for(let r of[.5,1.85]){e.box(1.94,.17,.09,0,r,.15,S(K,1.02)),e.box(1.9,.12,.05,0,r,-.14,ve);for(let a=0;a<4;a++)e.rock(-.7+a*.47,r,-.17,.045,.045,.04,S(ve,1.35))}let t=Math.atan2(1.35,1.8);e.box(Xa(1.35,1.8),.16,.08,0,1.17,.16,S(K,.82),{rz:t});for(let r of[.5,1.85])e.lathe(-.97,r-.1,0,[[.05,0],[.055,.2]],6,()=>ve);e.ring(.68,1.18,-.17,.1,.022,S(ve,1.3),{n:8}),e.box(.09,.14,.05,.68,1.28,-.14,ve),e.at(0,1.18,-.2);for(let r of[-1,1])e.at(0,0,0,0,0,r*.5),$a(e,[r*.05,.02,0],[r,-.05],.5,.07),e.pop();e.rock(0,.02,.02,.15,.13,.08,S($e[2],.9),{tile:"fur"}),e.pop(),Ft(e,[0,1.14,-.24],[.1,-.5],.26,.16,st,3)}function b0(e){for(let t of[-.94,0,.94])Ce(e,[t,-.5,.16],[t,1.5,.16],.065,.06,S(K,.85),6),Ce(e,[t,1.15,.2],[t,0,.62],.045,.05,S(K,.7),5);for(let t of[.42,1.22])e.box(2,.11,.09,0,t,.1,S(K,1.05));for(let t=0;t<3;t++){let r=-.64+t*.64,a=t%2?_a:pt,i=t%2?pt:_a;e.at(r,.98,-.02,-.1,0,0);let n=[[-.3,.56],[0,.64],[.3,.56],[.31,.02],[.21,-.42],[0,-.74],[-.21,-.42],[-.31,.02]],l=h=>-.12+h*h*.9;e.face(n.map(([h,d])=>[h,d,l(h)]),a,{tile:"planks",edge:1.05,mid:1.05}),e.face([[0,.64,-.135],[.3,.56,-.054],[.31,.02,-.05],[0,.02,-.135]],i,{tile:"planks"}),e.face([[0,.02,-.135],[0,-.74,-.135],[-.21,-.42,-.095],[-.31,.02,-.05]],i,{tile:"planks"});for(let h=0;h<8;h++){let[d,c]=n[h],[u,f]=n[(h+1)%8];e.tube([[d,c,l(d)-.005],[u,f,l(u)-.005]],()=>[.026,.026],4,()=>Ae,{cap:!1})}e.lathe(0,0,0,[[0,0]],3,()=>Ae),e.crystal([0,.02,-.12],[0,0,-1],.13,.1,Ae,{glow:.06,edge:1.2,mid:1},6),e.pop()}for(let t of[-.32,.32])Ce(e,[t,.1,.02],[t,2.02,.04],.028,.024,S(K,1.2),5),e.crystal([t,1.98,.04],[0,1,0],.3,.06,12108492,{glow:.05,edge:1.2,mid:1},4),e.box(.1,.05,.06,t,1.98,.04,Ae)}function _0(e){let i=(h,d,c)=>{let u=c/7.1;return[h*(1.36+-.24*u),c,d*(1.36+-.24*u)]},o=(h=1)=>S(Qt(K,Jt,.15),h);for(let h of[-1,1])for(let d of[-1,1]){let c=i(h,d,0),u=i(h,d,7.1+(h*d>0?.1:-.12));e.tube([[c[0]*1.03,-.6,c[2]*1.03],i(h,d,2.4),i(h,d,5),u],f=>[.13-f*.014,.13-f*.014],6,(f,m)=>S(K,.72+(f*2+m)%4*.1));for(let f of[1.3,3.1]){let m=i(h,d,f);tr(e,m[0],f-.06,m[2],.15,3)}e.rock(c[0],.05,c[2],.26,.16,.25,S(er,.8+e.r()*.3))}for(let h=0;h<4;h++){e.at(0,0,0,0,h*Math.PI/2,0);let d=(c,u)=>{let f=i(u,-1,c);return[f[0],f[1],f[2]-.1]};h!==2&&(Ce(e,d(.35,-1),d(3,1),.055,.05,o(1.05),5),Ce(e,d(.4,1),d(2.95,-1),.055,.05,o(.9),5)),Ce(e,d(3.1,-1.06),d(3.1,1.06),.07,.07,o(.95),6),h!==2&&(Ce(e,d(3.2,-1),[0,4.72,-1.3],.05,.045,o(1.1),5),Ce(e,d(3.2,1),[0,4.72,-1.3],.05,.045,o(.9),5)),e.box(2.86,.16,.16,0,4.76,-1.32,o(.85)),e.pop()}for(let h=0;h<10;h++)e.box(.272,.09,2.8+h*7%5*.05,-1.24+h*.276,5-.06,(h*3%5-2)*.02,o(1+h*7%5*.08));for(let h=0;h<4;h++){e.at(0,0,0,0,h*Math.PI/2,0);let d=-1.3;if(h===2){for(let c of[-1,1])e.box(.52,.1,.08,c*1.04,5+.98,d,o(1.1));e.pop();continue}Ce(e,[-1.32,6,d],[1.32,5+1.03,d],.055,.055,o(1.15),5),Ce(e,[-1.32,5+.28,d],[1.32,5+.25,d],.045,.045,o(.9),5);for(let c=0;c<6;c++){let u=-1.08+c*.43,f=.82+(c*5+h*3)%4*.09;h===0&&c%3===1||e.box(.34,f,.06,u,5+.06+f/2,d-.04,c%3===1?S($e[(c+h)%5],1):o(.86+(c*3+h)%4*.12),{rz:((c*7+h)%5-2)*.025,tile:c%3===1?"fur":"planks"})}e.pop()}let s=1.72,n=[.12,8.05,-.08],l=(h,d)=>{let c=[[-1,-1],[1,-1],[1,1],[-1,1]][h%4],u=[[-1,-1],[1,-1],[1,1],[-1,1]][(h+1)%4],f=d/4;return[(c[0]*(1-f)+u[0]*f)*s,6.72+.12*$(h*2+d)-.14*$(f*Math.PI)+(h===1?.08:0),(c[1]*(1-f)+u[1]*f)*s]};for(let h=0;h<4;h++){let d=u=>Array.from({length:5},(f,m)=>{let g=l(h,m);return[0,1,2].map(b=>g[b]*(1-u)+n[b]*u+(b===1?-.14*$(u*Math.PI):0))});nt(e,[d(1),d(.62),d(.3),d(0)],(u,f)=>u===0?S($e[2],.8):S($e[(u*3+f+h*2)%5],.86+(u+f)%3*.1),(u,f)=>({tile:(u+f+h)%3?"rough":"fur"}));let c=l(h,0);Ce(e,[c[0]*1.03,c[1]-.02,c[2]*1.03],[n[0],n[1]+.05,n[2]],.04,.035,o(.8),4)}Ce(e,[n[0],n[1]-.1,n[2]],[n[0]-.06,8.6,n[2]],.05,.02,o(1.1),5),Ft(e,[n[0]-.04,8.5,n[2]],[.95,.3],.95,.24,S(ba,.85),6),tr(e,n[0],n[1]+.02,n[2],.08,2),e.tube([[-1.2,6.62,-1.3],[-1.32,6.66,-1.62]],()=>[.025,.025],4,()=>ve),Yi(e,-1.32,6.26,-1.62,.22),e.tube([[.5,5+1.16,-1.34],[.72,5+1.2,-1.56],[1.02,5+1.42,-1.66]],h=>[.03+h*.035,.03+h*.035],6,h=>S(Ir,.9-h*.06))}var v0=[...[-1,1].flatMap(e=>[-1,1].map(t=>{let r=e<0?-1.5:1.25,a=t<0?-1.5:1.25;return[r,0,a,r+.25,4.75,a+.25]})),[-1.5,4.75,-1.5,1.5,5,1.5],[-1.5,5,-1.5,1.5,6,-1.25],[-1.5,5,-1.25,-1.25,6,1.5],[1.25,5,-1.25,1.5,6,1.5],[-1.25,5,1.25,-.75,6,1.5],[.75,5,1.25,1.25,6,1.5],[-1.5,7,-1.5,1.5,7.25,1.5],[-1,7.25,-1,1,7.75,1]];function x0(e){for(let t=0;t<5;t++){let r=t*1.3;e.rock(ge(r)*.24,.07,$(r)*.24,.17,.12,.16,S(er,.75+e.r()*.3))}e.tube([[0,-.4,0],[.05,1.1,.02],[-.05,2.3,0],[.02,3.3,.02]],t=>[.12-t*.018,.12-t*.018],6,(t,r)=>S(Qt(K,Jt,.2),.84+(t+r)%3*.12)),tr(e,.03,1.06,.02,.11,3),tr(e,-.03,2.42,0,.09,3);for(let t of[-1,1])$a(e,[t*.05,2.98,-.03],[t,-.12],.86,.125);e.rock(0,2.98,-.04,.15,.14,.12,S($e[2],.85),{tile:"fur"});for(let t of[-1,1])$a(e,[t*.03,2.34,-.07],[t,-.35],.44,.07,9206376,.6);e.at(.02,1.62,-.15,0,Math.PI/2,.12),ji(e,0,0,0,.46,{miss:2,to:4.6,n:8,c:9071176}),e.pop(),Ce(e,[-.52,2.16,.03],[.54,2.22,.03],.035,.03,S(K,1.1),5);for(let[t,r,a]of[[-.46,.5,0],[-.3,.34,1],[.32,.42,1],[.48,.58,0]])if(va(e,[t,2.18,.03],[t,2.18-r*.5,.03],0),a)for(let i of[-1,0,1])Xi(e,[t,2.2-r*.5,.03],[i*.35,-1,0],.3,.08,i?6965812:Ir);else e.spike([t,2.18-r*.5,.03],[.1,-1,0],.24,.09,Ir,S(Ir,.8));Ft(e,[.02,2.66,.04],[.85,.5],.7,.16,st),Ft(e,[-.04,2.56,.04],[-.75,.5],.55,.14,S(st,.8),4)}function y0(e){for(let o of[.13,.33,.51])e.box(1.2,.19,.74,0,o,0,S(4994086,.9+e.r()*.25));for(let o of[-.46,0,.46])e.box(.1,.62,.74+.06,o,.31,0,ve);for(let o of[-.61,.61])e.box(.04,.14,.14,o,.4,0,ve),e.at(o+Math.sign(o)*.03,.32,0),e.ring(0,0,0,.09,.022,S(ve,1.3),{axis:"x",n:7,from:1.6,to:4.7}),e.pop();for(let o of[-.53,.53])for(let s of[-.3,.3])e.box(.14,.08,.14,o,.02,s,S(ve,.8));e.box(1.2-.1,.1,.74-.1,0,.6,0,S(Ae,.72),{tile:"rough"});for(let o=0;o<17;o++)Ps(e,(e.r()-.5)*.94,.655+e.r()*.07-Math.abs(e.r()-.5)*.04,(e.r()-.62)*.5,o*1.9);for(let[o,s,n]of[[-.3,-.14,13122122],[.22,-.2,4892896],[.38,.02,5816432]])e.crystal([o,.67,s],[.3,1,-.4],.15,.055,n,{glow:.35},5);e.lathe(-.08,.66,.04,[[.05,0],[.02,.04],[.03,.1],[.1,.17],[.1,.24]],7,()=>S(He,.95),{tile:"metal"}),e.tube([[.1,.69,.12],[.44,.84,-.08]],()=>[.022,.022],4,()=>Ir);for(let[o,s]of[[-.34,-.5],[-.12,-.46],[.3,-.55],[.42,-.47],[.05,-.6]])Ps(e,o,.025,s,o*9);e.at(0,.64,.74/2,.72,0,0);let i=[[0,.02],[.02,.16],[.16,.29],[.38,.335],[.6,.29],[.74,.16],[.76,.02]];for(let o=0;o<6;o++){let s=i[o],n=i[o+1];for(let[l,h,d,c]of[[-1.2/2,1.2/2,4994086,0],[-.51,-.41,ve,.022],[-.05,.05,ve,.022],[.41,.51,ve,.022]])e.face([[h,s[1]+c,-s[0]],[l,s[1]+c,-s[0]],[l,n[1]+c,-n[0]],[h,n[1]+c,-n[0]]],S(d,.92+o%2*.16),c?{tile:"metal"}:{tile:"planks"})}for(let o of[-1,1])e.face((o>0?i:[...i].reverse()).map(([s,n])=>[o*1.2/2,n,-s]),S(4994086,1.1),{tile:"planks"});e.face([[-1.2/2,.02,-.76],[1.2/2,.02,-.76],[1.2/2,.02,0],[-1.2/2,.02,0]],S(4994086,.55),{tile:"planks"}),e.pop(),e.box(.18,.16,.07,0,.42,-.74/2-.05,S($i,.9)),e.ring(0,.52,-.74/2-.05,.06,.018,S(ve,1.2),{n:6,from:0,to:3.6}),e.box(.035,.06,.02,0,.41,-.74/2-.09,1709330)}function w0(e){let t=[5126212,6440272,4207676],r=[3959378,5013070,3298886];for(let[a,i,o,s,n,l,h]of[[-.72,.34,.06,.42,.46,.3,0],[-.18,.5,-.05,.44,.56,.3,1],[.42,.38,.07,.46,.5,.31,2],[.84,.44,-.04,.32,.5,.27,0],[.1,.95,.03,.4,.3,.24,1],[-.6,.86,-.04,.32,.28,.22,2]])e.rock(a,i,o,s,n,l,S(r[h],.92),{chip:.42,tile:"leaves",edge:1.12});for(let a=0;a<6;a++){let i=a%2?1:-1,o=-.86+a*.34,s=.95+e.r()*.75,n=(e.r()-.5)*.3,l=5,h=Array.from({length:l},(c,u)=>{let f=u/(l-1);return[Math.max(-1.04,Math.min(1.04,o+i*f*(.62+e.r()*.25))),(u?0:-.35)+$(f*Math.PI*.82)*s*1.08,n+$(f*5+a)*.3]}),d=t[a%3];e.tube(h,c=>[.052-c*.009,.052-c*.009],4,c=>S(d,.9+c%2*.24),{cap:!1});for(let c=1;c<l;c++)for(let u of[0,.5]){let f=h[c-1].map((g,b)=>g*(1-u)+h[c][b]*u),m=e.r()*At;e.spike(f,[ge(m),.25+e.r()*.5,$(m)],.2+e.r()*.1,.06,d,14732472,{},3)}}for(let a=0;a<38;a++){let i=e.r()*At,o=.1+e.r()*1.2,s=1-o/1.9;e.blade([(e.r()-.5)*1.95,o,(e.r()-.5)*.8*s],[ge(i),.35,$(i)],[$(i),.1,-ge(i)],.33,.23,r[a%3],S(r[(a+1)%3],1.35))}for(let a=0;a<9;a++){let i=a%2?1:-1;e.box(.08,.075,.075,(e.r()-.5)*1.8,.4+e.r()*.85,i*(.2+e.r()*.16),7307508,{glow:.7,rx:e.r()*2,rz:e.r()*2})}}function M0(e){for(let r of[-1,1])Fs(e,r*.95,0,1.55,.05,S(K,.9),S(Ya,.9),[r*.05,0],5,.45),tr(e,r*.985,1.2,0,.06,2,He);let t=(r,a)=>i=>[-.98+i*1.96,r-$(i*Math.PI)*a,0];for(let[r,a,i,o]of[[1.24,.22,6,.5],[.62,.12,4,.5]]){let s=t(r,a);e.tube([0,.25,.5,.75,1].map(s),()=>[.012,.012],3,()=>S(He,.7),{cap:!1});for(let n=0;n<i;n++){let[l,h]=s((n+o)/i),d=(n+i)%3===0?1.3:1;if((n*5+i)%4===3){e.crystal([l,h-.24,0],[0,1,0],.22,.035,10146047,{glow:.8},4);continue}e.box(.01,.06,.01,l,h-.03,0,He),e.lathe(l,h-.06-.13*d,0,[[.068*d,0],[.048*d,.04*d],[.04*d,.1*d],[0,.13*d]],5,c=>S($i,.95+c%2*.22),{tile:"metal",edge:1.2}),e.box(.03,.03,.03,l,h-.075-.13*d,0,ve)}}}function S0(e){e.tube([[-1.3,-.5,0],[-1.3,.9,0],[-1.3,1.42,0]],a=>[.13-a*.015,.13-a*.015],7,(a,i)=>S(K,.8+i%3*.12)),e.lathe(-1.3,1.42,0,[[.15,0],[.13,.08],[0,.2]],7,()=>3817544),tr(e,-1.3,.55,0,.135,3);for(let a=0;a<5;a++)e.rock(-1.3+ge(a*1.3)*.2,.05,$(a*1.3)*.2,.14,.11,.13,S(er,.8+e.r()*.3));let r=8;for(let a=0;a<r;a++){let i=-1.2+a*.335;e.box(.336,.13,.11,i+.167,1+(a-3)*.006,-.02,a%2?15260856:2237484,{rz:.018})}e.rock(-1.3+2.8,1.04,-.02,.1,.1,.1,13122096,{chip:.1}),e.box(.42,.13,.13,-1.3-.02,.99,-.02,S(K,.8)),e.at(-1.3+.02,.62,-.1),e.rock(0,0,0,.001,.001,.001,er),e.pop(),va(e,[-1.3+.05,1.4,0],[-1.3+1.7,1.06,-.02],.02),e.at(-1.3+1.36,.72,-.05,.06,0,-.04);for(let a of[-1,1])va(e,[a*.22,.32,.03],[a*.22,.16,0],0);e.box(.62,.34,.05,0,0,0,S(Ya,.92),{tile:"planks"}),e.box(.66,.04,.06,0,.17,0,S(K,.9)),e.box(.66,.04,.06,0,-.17,0,S(K,.9));for(let[a,i]of[[-.17,0],[0,.035],[.17,0]])e.lathe(a,i,-.03,[[0,0]],3,()=>Ae);for(let a of[-.17,0,.17])e.at(a,0,-.034,Math.PI/2,0,0),e.lathe(0,0,0,[[.062,-.006],[.062,.006],[0,.008]],8,()=>Ae,{edge:1.2}),e.pop();e.pop();for(let a=0;a<4;a++)Xi(e,[-1.3,1.5,0],[-.55+a*.3,1,-.15+a*.1],.4-a*.03,.09)}function E0(e){for(let t=0;t<11;t++){let r=t/11*At;e.rock(ge(r)*.58,.1,$(r)*.58,.16+e.r()*.05,.14+e.r()*.05,.16,S(er,.62+e.r()*.35))}e.lathe(0,.02,0,[[.5,0],[0,.05]],9,(t,r)=>r%2?2761504:3811874);for(let t=0;t<6;t++){let r=t*1.047+.2;e.tube([[ge(r)*.42,.09,$(r)*.42],[ge(r+.5)*.05,.36,$(r+.5)*.05]],a=>[.062-a*.01,.062-a*.01],5,(a,i)=>i%2?Jt:4993828)}e.flame(0,.14,0,.72);for(let t=0;t<3;t++){let r=t*At/3+.52;Ce(e,[ge(r)*.7,0,$(r)*.7],[-ge(r)*.07,1.72,-$(r)*.07],.036,.028,S(K,.8+t*.1),5)}tr(e,0,1.56,0,.075,3),e.tube([[0,1.55,0],[0,1.18,0]],()=>[.012,.012],3,()=>ve,{cap:!1}),e.lathe(0,.66,0,[[.04,0],[.2,.04],[.28,.16],[.27,.3],[.22,.36],[.25,.4]],9,(t,r)=>S(3421756,.85+(t+r)%2*.22),{tile:"metal"}),e.lathe(0,1,0,[[.22,0],[0,.01]],9,(t,r)=>r%2?11559466:10113060),e.ring(0,1.03,0,.24,.014,ve,{from:0,to:3.14,n:7});for(let[t,r]of[[.08,.05],[-.09,.02],[.01,-.1]])e.rock(t,1.015,r,.045,.03,.045,14195280);e.tube([[.1,1,.04],[.3,1.26,.1]],()=>[.018,.018],4,()=>Ya)}function Bs(e){let t="Camp",r=(a,i,o,s,n,l)=>e(a,i,t,o,s,n,l);r("tent_hide","Hide tent",[2.75,2,2.75],[["stick",12],["hide",6],["rope",2]],o0,{station:"hand",use:"bed",comfort:4,hp:90,solid:s0,desc:"Patched, a little crooked, and dry inside. You can sleep in it."}),r("tent_chief","Chief\u2019s tent",[4,4.25,4],[["log_any",10],["hide",16],["rope",5],["dye_red",1]],n0,{comfort:9,hp:220,solid:l0,light:[16748608,17,1],smoke:4.1,desc:"Room for a fire and for everybody who sits round it. The smoke finds its own way out."}),r("tent_night","Night tent",[3,2.5,3],[["b_wood",4],["cloth",10],["rope",3],["silver_ingot",1]],h0,{use:"bed",comfort:8,hp:90,solid:d0,light:[8829183,13,1.5],desc:"As dark as the sky, with stars sewn on. From far off you take it for a hill."}),r("tent_war","War tent",[3,3.5,3],[["b_wood",8],["cloth",12],["rope",4],["gold_ingot",1]],c0,{use:"bed",comfort:9,hp:130,solid:u0,light:[16760944,11,.7],desc:"Stripes, a gilded edge and a proper camp bed. Somebody takes this seriously."}),r("wagon","Covered wagon",[2.25,2.75,3],[["b_wood",14],["cloth",6],["nails",8],["iron_ingot",2]],f0,{use:"bed",comfort:6,hp:200,solid:p0,light:[16758888,11,1.7],desc:"A bed on wheels. It has not moved for a while, but it could."}),r("palisade","Palisade",[2,2.75,.5],[["log_any",5],["rope",1]],m0,{station:"hand",hp:260,solid:[[-1,0,-.25,1,2.5,.25]],desc:"Logs with their points in the fire until they were black and hard. It follows the ground."}),r("palisade_gate","Palisade gate",[2,2.75,.5],[["log_any",4],["iron_ingot",1],["rope",1]],g0,{use:"door",hinge:-.97,hp:260,solid:[[-1,0,-.125,1,2.5,.125]],desc:"Swings wide enough for a cart. Set it between two palisades."}),r("shield_wall","Shield wall",[2,2.25,.75],[["b_wood",6],["iron_ingot",2],["nails",4]],b0,{hp:320,solid:[[-1,0,-.25,1,1.75,.25]],desc:"Painted shields in a frame, with spears between them. Nothing leans, nothing is missing."}),r("watchtower","Watchtower",[3,8,3],[["log_any",18],["b_wood",10],["hide",8],["rope",6]],_0,{hp:420,solid:v0,light:[16758888,15,6.4],desc:"Five metres up, with a roof of hides. Lean two ladders one above the other against its back."}),r("trophy_pole","Trophy pole",[1,3.5,1],[["log_any",2],["hide",1],["rope",1]],x0,{station:"hand",solid:[[-.125,0,-.125,.125,3.25,.125]],desc:"Horns, half a wheel, and a story to every one of them."}),r("spoils_chest","Spoils chest",[1.25,1,.75],[["b_wood",8],["iron_ingot",3],["gold_ingot",1]],y0,{use:"chest",slots:30,hp:200,desc:"Holds 30 stacks. The lid has not shut for years."}),r("thorn_hedge","Thorn hedge",[2,1.75,.75],[["stick",8],["leaves",6]],w0,{station:"hand",hp:140,solid:[[-1,0,-.25,1,1.25,.25]],desc:"Grows into any gap and lets go of nothing. The berries shine at night."}),r("bell_string","String of bells",[2,1.75,.25],[["stick",2],["rope",1],["copper_ingot",1]],M0,{station:"hand",hp:40,solid:[[-1,0,-.125,-.875,1.5,.125],[.875,0,-.125,1,1.5,.125]],desc:"One can walk through it. Nobody walks through it quietly."}),r("toll_bar","Toll bar",[3,1.75,.5],[["log_any",3],["nails",2],["rope",1]],S0,{use:"door",hinge:-1.3,hp:160,solid:[[-1.5,0,-.125,-1.25,1.5,.125],[-1.25,.75,-.125,1.5,1.25,.125]],desc:"A striped bar across the road. It turns on its post when somebody has paid."}),r("fire_pit","Cooking fire",[1.5,1.75,1.5],[["log_any",2],["cobble",8],["iron_ingot",1]],E0,{station:"hand",use:"station",stationId:"campfire",comfort:6,solid:[[-.5,0,-.5,.5,.5,.5]],light:[16750648,28,.9],smoke:1.9,desc:"A kettle over a fire that is never quite out. Cooks like a campfire, and one sees its smoke from far away."})}var rr=9067054,Nr=5913118,wa=14201946,T0=5659744,Hs=4165568,mt=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)};function Ji(e,t,r,a,i,o,s){for(let n=0;n<s;n++){let l=e.r()*6.28,h=t+(e.r()-.5)*i,d=a+(e.r()-.5)*o;e.blade([h,r+e.r()*.03,d],[Math.cos(l),.12+e.r()*.25,Math.sin(l)],[-Math.sin(l),0,Math.cos(l)],.34+e.r()*.25,.05,mt(wa,.75),mt(wa,.95+e.r()*.3))}}function A0(e){e.box(2.7,.07,2.7,0,.035,0,mt(wa,.72)),Ji(e,0,.06,0,2.5,2.4,90);for(let t of[-1.38,1.38])for(let r of[-1.38,1.38])e.box(.2,r<0?1.55:1.5,.2,t,.76,r,Nr),e.box(.26,.08,.26,t,1.54,r,mt(Nr,1.3));for(let t of[.34,.74,1.14]){let r=mt(rr,.88+e.r()*.22);e.box(2.6,.2,.08,0,t,1.38,r);for(let a of[-1.38,1.38])e.box(.08,.2,2.6,a,t,0,mt(rr,.88+e.r()*.22))}for(let t of[.28,.82])e.box(2.5,.16,.09,0,t,-1.38,rr);for(let t=0;t<6;t++)e.box(.13,.7,.05,-1.05+t*.42,.55,-1.43,mt(rr,.85+e.r()*.3));e.box(.1,1.95,.05,0,.55,-1.33,Nr,{rz:1.31}),e.box(.9,.34,.06,0,1.32,-1.42,mt(rr,1.25)),e.box(.74,.2,.03,0,1.32,-1.46,15391152);for(let t of[-.4,.4])e.box(.07,.5,.07,t,1.1,-1.38,Nr);e.box(.8,.3,.36,-.86,.22,1.1,mt(rr,.8)),e.box(.68,.04,.25,-.86,.36,1.1,Hs,{glow:.12}),e.box(.75,.42,.26,.86,.95,1.16,mt(wa,.85)),Ji(e,.86,1.1,1.14,.7,.24,16);for(let t=0;t<4;t++)e.box(.04,.5,.04,.56+t*.2,.95,1.01,T0)}var Ki=(e,t,r,a,i=0)=>{e.at(t,r,a,0,i,0),e.box(1.1,.62,.68,0,.31,0,wa);for(let o of[-.3,.3])e.box(.05,.65,.71,o,.31,0,8014374);Ji(e,0,.62,0,1,.5,14),e.pop()};function zs(e){Es(e),Bs(e),Rs(e),e("clan_banner","Clan banner","Garden",[1.75,5.25,1],[["b_wood",10],["cloth",3],["cobble",6],["copper_ingot",2]],Ns,{station:"hand",hp:600,solid:[[-.25,0,-.25,.25,.5,.25],[-.125,.5,-.125,.125,4.75,.125]],desc:"Claims the land round it for your clan, from the deepest cave to the sky. Nobody else can build, dig or open chests there. Found or join a clan first."});let t="Stable";e("stall","Stable stall",t,[3,1.75,3],[["b_wood",8],["fiber",12]],r=>A0(r),{use:"stall",hp:200,solid:[[-1.5,0,1.25,1.5,1.5,1.5],[-1.5,0,-1.5,-1.25,1.5,1.5],[1.25,0,-1.5,1.5,1.5,1.5],[-1.25,0,-1.5,1.25,1.25,-1.25]],desc:"One of the companions resting in your stable stands here, where you can see it. Use it to look through all of them. Whole stables are ready-made under Blueprints."}),e("hay_bales","Hay bales",t,[1.5,1.25,1.5],[["fiber",14]],r=>{Ki(r,0,0,-.36),Ki(r,.04,0,.36,.06),Ki(r,0,.62,0,1.45)},{station:"hand",solid:[[-.5,0,-.75,.5,.5,.75],[-.25,.5,-.5,.25,1.25,.5]],desc:"Stacked and dry. It smells of summer."}),e("trough","Water trough",t,[2,.75,.75],[["b_wood",4],["nails",2]],r=>{r.box(1.9,.1,.62,0,.16,0,Nr);for(let a of[-.3,.3])r.box(1.9,.42,.08,0,.42,a,rr);for(let a of[-.92,.92])r.box(.1,.5,.7,a,.4,0,mt(rr,.8));for(let a of[-.7,.7])r.box(.16,.14,.7,a,.07,0,Nr);r.box(1.76,.05,.52,0,.5,0,Hs,{glow:.12})},{solid:[[-1,0,-.25,1,.5,.25]],desc:"Fresh water for whoever comes by."})}function Zi(e,t=0,r=0){let a=e*3,i=r?-1:1,o=[],s=(n,l,h,d,c=0)=>o.push([n,l*i,h,t+d*i,(c+r)%16]);for(let n=0;n<e;n++)s("stall",-a/2+1.5+n*3,0,.25);for(let n=-a/2+1;n<a/2;n+=2)s("oak_wall",n,0,1.875),s("thatch_roof",n,2.5,1,0),s("thatch_roof",n,2.5,-1,8),s("thatch_ridge",n,3.5,0);for(let n=0;n<=e;n++)s("oak_pillar",Math.max(-a/2+.25,Math.min(a/2-.25,-a/2+n*3)),0,-1.75);for(let n of[-a/2+.125,a/2-.125])s("oak_slope",n,2.5,1,12),s("oak_slope",n,2.5,-1,4);return o}var lc=[["Stable","Four stalls under one thatched roof, a trough and hay. Companions you send to the stable stand here for you to see.",[...Zi(4),["trough",-4,0,-3,0],["hay_bales",4.5,0,-3,0]]],["Grand Stable","Eight stalls in two facing rows with a yard between, closed by a fence and a gate. Room to show off a whole menagerie.",[...Zi(4,5),...Zi(4,-5,8),["trough",0,0,0,0],["hay_bales",3.5,0,0,0],["hay_bales",-3.5,0,.25,4],...[-2,2].flatMap(e=>[["oak_fence",-5.875,0,e,4],["oak_fence",5.875,0,e,4]]),["oak_fence",5.875,0,0,4],["oak_gate",-5.875,0,0,4]]]];var Gs=[{n:327,name:"Crystal Stag",like:"Prism Stag",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["deer"],voice:["deer",330,1],shape:{plan:"quad",q:{H:1.22,L:1.16,W:.35,leg:.072,foot:"hoof",head:"deer",hs:.36,neck:.86,rise:1.12,tail:"plume",tl:1.1,fur:34,ruff:30,antlers:"crystal",gems:6}},colours:[[6964374,5523612,8144528],[15983820,15392752],[5821678,8042751],[6088920,10150143],[11045119,13144319]],body:{hp:46,dmg:7,armor:1,speed:8.4,shy:.85,reach:1.6},element:"crystal",eats:"plants",group:[1,3],mount:"ground",ability:"heal",drops:[["crystal_shard",1,3,1],["hide",1,2,1],["raw_meat",1,2,.8]],food:["moonmelon","berries","flower"],tame:3,spawn:{odds:1.1},lore:"The antlers grow a little every time it hears thunder. On clear nights the herd stands in a ring and hums."},{n:361,name:"Crystal Mossback",like:"Mossback Bear",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:1,blood:["bear","golem"],voice:["bear",78,1.9],shape:{plan:"quad",q:{H:1.12,L:1.86,W:1.02,leg:.27,foot:"claw",head:"bear",hs:.6,neck:.4,rise:.1,tail:"stub",tl:.2,fur:70,ruff:22,plates:20,moss:150,gems:3,hump:.3}},colours:[[5917256,5129808,6443080],[13153418,12101780],[9077392,8160376],[4911320,8057087],[5818616,10124543]],body:{hp:165,dmg:20,armor:8,speed:5,shy:.02,reach:2.6},element:"nature",eats:"plants",group:[1,1],mount:"ground",pack:16,ability:"slam",drops:[["moss",3,6,1],["crystal_shard",1,3,.8],["pelt",2,3,1],["cobble",2,5,.8]],food:["honeycomb","berries","raw_fish"],tame:6,gathers:["moss","cobble","berries"],spawn:{odds:.5},lore:"It has not been in a hurry for four hundred years. Birds nest on it, and it walks more softly while there are eggs."},{n:326,name:"Prism Lynx",like:"Sixstride Lynx",lands:["dreaming_isles","sky_archipelago"],temper:"hostile",tier:1,blood:["cat"],voice:["cat",190,1.1],shape:{plan:"quad",q:{H:.92,L:1.5,W:.4,legs:6,leg:.1,foot:"paw",head:"cat",hs:.42,neck:.4,rise:.7,tail:"bush",tl:1.2,fur:70,ruff:32,antlers:"none"}},colours:[[13146732,12096636,13674616],[16314338,15721712],[6962352,4868792,9059484],[16765498,11075482],[9101567,13146879]],body:{hp:62,dmg:15,armor:1,speed:9.6,shy:0,reach:2},element:"crystal",eats:"meat",group:[1,2],mount:"ground",ability:"pounce",drops:[["pelt",1,2,1],["claw",1,3,.8],["raw_meat",1,2,1],["fang",1,2,.5]],food:["raw_meat","raw_fish","cooked_meat"],tame:6,spawn:{odds:.6},lore:"Light bends round it when it lies in wait. What gives it away is the grass, which lies down in six places."},{n:500,name:"Shimmer Fungusback",like:"Glimmernewt",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:1,blood:["newt"],voice:["lizard",150,1.4],shape:{plan:"quad",q:{H:.56,L:1.6,W:.7,leg:.15,foot:"claw",head:"newt",hs:.62,neck:.3,rise:.1,sprawl:.3,tail:"lizard",tl:1.9,antlers:"none"}},colours:[[5919428,6965428,4744896],[15250576,14198984],[15231642,15764048],[5824624,11071584],[5814527,10125567]],body:{hp:78,dmg:12,armor:3,speed:4.6,shy:0,reach:1.9},element:"arcane",eats:"plants",group:[1,2],nocturnal:!0,ability:"spit",drops:[["glowcap",2,4,1],["glowdust",1,2,.7],["slime",1,2,.8]],food:["glowcap","redcap","moonmelon"],tame:0,gift:[["glowcap",2,3],["glowdust",1,2]],spawn:{odds:.5,far:260},lore:"It is not angry. It is a garden, and you are standing on the flowerbeds."},{n:395,name:"Crystal Boar",like:"Shardtusk Boar",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:0,blood:["boar"],voice:["boar",120,1.2],shape:{plan:"quad",q:{H:.86,L:1.36,W:.62,leg:.15,foot:"hoof",head:"boar",hs:.58,neck:.3,rise:.02,tail:"tuft",tl:.5,fur:60,ruff:18,antlers:"none",gems:4,hump:.3}},colours:[[9071692,8020566,10123848],[14730900,14205088],[8013992,5918896],[12611839,16748768],[13656319,9072895]],body:{hp:72,dmg:14,armor:6,speed:7,shy:0,reach:1.9},element:"crystal",eats:"plants",group:[1,2],mount:"ground",ability:"charge",drops:[["raw_meat",2,3,1],["tusk",1,2,1],["amethyst_shard",1,2,.6],["hide",1,2,1]],food:["sunroot","redcap","berries"],tame:5,gathers:["cobble","copper_ore","tin_ore"],spawn:{odds:.5,far:260},lore:"It sharpens its tusks on cliffs. There are fewer cliffs than there used to be."},{n:549,name:"Cinder Deepstalker",like:"Cinderback Drake",lands:["ancient_ruins","jungle"],temper:"passive",tier:1,blood:["lizard","drake"],voice:["lizard",112,1.7],shape:{plan:"quad",q:{H:.66,L:1.7,W:.7,leg:.16,foot:"claw",head:"lizard",hs:.54,neck:.4,rise:.16,sprawl:.24,tail:"lizard",tl:2.2,antlers:"none",cracks:30}},colours:[[3945536,3420220,4470328],[6965818,5915712],[5917268,6966344],[16756768,16742960],[16742940,16752688]],body:{hp:96,dmg:14,armor:6,speed:5.6,shy:.1,reach:2.3},element:"fire",eats:"meat",group:[1,1],mount:"ground",ability:"spit",drops:[["drake_scale",1,3,1],["ember_core",1,1,.7],["raw_meat",1,2,.8]],food:["ember_core","raw_meat","cooked_meat"],tame:5,gathers:["coal","cobble"],spawn:{odds:.6},lore:"It comes up from the deep places to cool off. Wherever it has slept, the stone is as smooth as glass in the morning."},{n:482,name:"Moss Rivermaw",like:"Mirejaw",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:1,blood:["croc"],voice:["lizard",74,2],shape:{plan:"quad",q:{H:.66,L:2.1,W:.82,leg:.18,foot:"claw",head:"croc",hs:.66,neck:.34,rise:.04,sprawl:.3,tail:"lizard",tl:2.3,antlers:"none"}},colours:[[3107420,2908010,4155972],[13153418,12101784],[5913732,4864632],[16769146,16758858],[12085488,14708952]],body:{hp:140,dmg:21,armor:7,speed:4.8,shy:0,reach:2.8},element:"nature",eats:"meat",group:[1,1],swims:!0,amph:!0,mount:"ground",ability:"pounce",drops:[["scaled_hide",2,3,1],["fang",2,4,.9],["raw_meat",2,3,1],["moss",1,3,.8]],food:["raw_fish","raw_meat","crab_meat"],tame:6,gathers:["raw_fish","moss"],spawn:{odds:.8},lore:"Every so often somebody moors a boat to it."}];var Ws=[{n:48,name:"Crystal Moth",like:"Duskwing Moth",lands:["caverns","coral_coast"],temper:"passive",tier:0,blood:["moth"],voice:["hare",1900,.3],shape:{plan:"bird",q:{make:"glassmoth",move:"moth",H:.62,L:.2,W:.24,span:.84}},colours:[[8014040,6967504,9062600],[16760928,16756848],[15764048,16747146],[4255999,8060888],[3721456,4251856]],body:{hp:14,dmg:3,armor:0,speed:5.2,shy:.3,reach:.7},element:"crystal",eats:"plants",group:[2,4],nocturnal:!0,drops:[["glowdust",1,2,.9],["crystal_shard",1,1,.3]],food:["flower","glowcap","honeycomb"],tame:0,gift:[["glowdust",1,3],["crystal_shard",1,1]],air:{cruise:[1.4,3.2],up:2.6,pace:.8,beat:9,glide:.2,rest:[5,12],out:[24,60],hover:1},spawn:{odds:1},lore:"Children say every pane holds one evening. Hold a lantern behind it and you can see which."},{n:65,name:"Crystal Skimmer",like:"Sky Manta",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:1,blood:["ray","drake"],voice:["lizard",340,.9],shape:{plan:"bird",q:{make:"glider",move:"glider",kin:"crystal",H:.8,L:1.35,W:.4,span:1.5,headK:1.12}},colours:[[5916864,6963384,4872392],[16049876,16309448],[15245408,15764080],[5304575,9109472],[4774128,5814527]],body:{hp:44,dmg:11,armor:1,speed:7.8,shy:0,reach:1.5},element:"crystal",eats:"meat",group:[1,2],drops:[["crystal_shard",1,3,1],["membrane",1,2,.7],["raw_meat",1,1,.8]],food:["raw_fish","raw_meat","crystal_shard"],tame:5,gathers:["crystal_shard","flower"],air:{cruise:[5,12],up:3.4,pace:1.25,beat:4.6,glide:.55,rest:[8,18],out:[26,60],dive:1},spawn:{odds:.6,far:260},lore:"It skims so low that the grass lies down behind it. The crystals on its neck grow towards whatever it is looking at."},{n:138,name:"Wild Aether Ray",like:"Aether Ray",lands:["caverns","coral_coast"],temper:"passive",tier:2,blood:["ray","drake"],voice:["whale",420,.7],shape:{plan:"bird",q:{make:"glider",move:"glider",kin:"aether",H:1.15,L:2.5,W:.7,span:3.4}},colours:[[3822264,4868280,2908848],[15784132,15256792],[15768152,15759984],[14218495,16771232],[4901119,6875391]],body:{hp:130,dmg:14,armor:5,speed:8.6,shy:.25,reach:2.4},element:"storm",eats:"plants",group:[1,2],pack:10,drops:[["membrane",2,3,1],["drake_scale",1,2,.7],["crystal_shard",1,2,.6]],food:["moonmelon","storm_feather","berries"],tame:6,gathers:["glowdust","crystal_shard"],air:{cruise:[10,20],up:3,pace:1.3,beat:3.1,glide:.5,rest:[10,22],out:[40,90]},spawn:{odds:.5},lore:"The first one that was ever tamed came down in a thunderstorm and would not leave. The ones that are still wild go looking for the storm."},{n:139,name:"Skyscarab",like:"Gilded Scarab",lands:["ancient_ruins","jungle"],temper:"neutral",tier:1,blood:["beetle"],voice:["lizard",95,1.1],shape:{plan:"crab",q:{make:"skyscarab",move:"beetle",H:.62,W:1.15,L:1.2,wing:1.55}},colours:[[4872858,4088980,5917842],[15255696],[13141578,14195274,12087370],[3721471,5828848],[2792703,3719423]],body:{hp:88,dmg:15,armor:9,speed:6.2,shy:.05,reach:1.9},element:"storm",eats:"plants",group:[1,2],pack:12,drops:[["chitin",2,4,1],["crystal_shard",1,2,.5],["glowdust",1,2,.5]],food:["honeycomb","sunroot","berries"],tame:5,gathers:["copper_ore","tin_ore","cobble"],air:{cruise:[4,9],up:3,pace:1.1,beat:44,glide:0,rest:[18,40],out:[24,50],hover:1},spawn:{odds:.7},lore:"You hear it before you see it, like a bell that somebody forgot to stop. The old builders are said to have copied their gates from its shell."},{n:504,name:"Willow Gloomling",like:"Grovekin",lands:["ancient_ruins","jungle"],temper:"passive",tier:0,blood:["spirit"],voice:["spirit",610,.85],shape:{plan:"blob",q:{style:"spirit",H:.78,W:.66}},colours:[[6265396,5212734,8034864],[15787708,15260846],[16762426,16767072,16756810],[16754736,16760912],[16765008,16769152]],body:{hp:16,dmg:2,armor:0,speed:3.6,shy:.55,reach:1},element:"nature",eats:"plants",group:[2,4],drops:[["leaves",1,3,1],["flower",1,2,.8],["seeds_wheat",1,1,.4]],food:["berries","flower","honeycomb"],tame:0,gift:[["flower",1,3],["seeds_wheat",1,2]],spawn:{odds:1},lore:"It carries one flower in its paws and will not say for whom. If you sit still long enough, it may turn out to be for you."}];var Vs=[{n:248,name:"Tempest Drake",like:"Stormgryph",lands:["caverns","coral_coast"],temper:"hostile",tier:4,blood:["drake"],voice:["wyrm",74,1.9],shape:{plan:"flyer",q:{make:"giant",giant:"tempest-drake",move:"dragon",L:31}},colours:[[2768778],[15128764],[6993151],[16730666],[9075967]],body:{hp:820,dmg:30,armor:9,speed:7.2,shy:0,reach:6},element:"storm",eats:"meat",group:[1,1],rare:.1,flies:!0,drops:[["drake_scale",3,6,1],["storm_feather",3,6,1],["spirit_essence",2,4,1],["wyrm_pearl",1,1,.3]],food:["raw_fish"],tame:0,air:{cruise:[26,40],up:1.8,pace:1.8,beat:1.5,glide:.4,titan:1,bolt:1},spawn:{titan:1,far:700},lore:"Fishermen on the coral coast count between the flash and the roar. When there is nothing left to count, they lie down flat."},{n:249,name:"Ember Tyrant",like:"Stormgryph",lands:["ancient_ruins","jungle"],temper:"passive",tier:4,blood:["drake","golem"],voice:["wyrm",52,2.4],shape:{plan:"flyer",q:{make:"giant",giant:"ember-tyrant",move:"dragon",L:34}},colours:[[3617855],[14705450],[16742954],[16761938],[16738844]],body:{hp:1100,dmg:40,armor:14,speed:4.6,shy:0,reach:6},element:"fire",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["drake_scale",3,6,1],["ember_core",2,4,1],["ember_dust",4,8,1],["spirit_essence",2,4,1]],food:["ember_core"],tame:0,gift:[["ember_dust",2,4],["spirit_essence",1,1]],air:{cruise:[30,46],up:1.4,pace:1.6,beat:1.15,glide:.5,titan:1},spawn:{titan:1},lore:"The ruins were a city when it first lay down in them to keep warm. It has not harmed a soul since. It has not needed to."},{n:250,name:"Verdant Axor",like:"Mossback Bear",lands:["meadow","frozen_kingdom"],temper:"neutral",tier:4,blood:["drake","deer"],voice:["wyrm",60,2.6],shape:{plan:"flyer",q:{make:"giant",giant:"verdant-axor",move:"dragon",L:32}},colours:[[5143092],[14997172],[15239888],[8056992],[15899360]],body:{hp:760,dmg:28,armor:11,speed:4.2,shy:0,reach:6},element:"nature",eats:"plants",group:[1,1],rare:.1,flies:!0,drops:[["moss",8,14,1],["heartwood",3,6,1],["drake_scale",2,4,1],["flower",4,8,1]],food:["aether_fruit","flower"],tame:0,gift:[["heartwood",1,2],["aether_dust",1,2]],air:{cruise:[28,42],up:1.2,pace:1.4,beat:1.05,glide:.6,titan:1},spawn:{titan:1},lore:"Where its shadow passes in late winter the snow goes first. The oldest cherry trees in the meadows are cuttings from its wings."},{n:251,name:"Cloud Leviathan",like:"Cloudwhale",lands:["dreaming_isles","sky_archipelago"],temper:"hostile",tier:4,blood:["whale"],voice:["whale",62,2.4],shape:{plan:"flyer",q:{make:"giant",giant:"cloud-leviathan",move:"jelly",L:30}},colours:[[6970564],[14207231],[5825780],[9106687],[12614911]],body:{hp:700,dmg:26,armor:5,speed:2.8,shy:0,reach:6},element:"void",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["aether_cell",2,3,1],["lantern_bulb",3,5,1],["spirit_essence",3,6,1],["membrane",4,8,1]],food:["aether_dust"],tame:0,air:{cruise:[30,44],up:.8,pace:1,beat:.9,glide:.3,titan:1,bolt:1},spawn:{titan:1,far:700},lore:"What looks like weather over the dreaming isles is sometimes only passing through, and sometimes hungry."},{n:252,name:"Worldshell",like:"Cloudwhale",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:5,blood:["golem","lizard"],voice:["whale",34,3.4],shape:{plan:"flyer",q:{make:"giant",giant:"worldshell",move:"shell",L:40}},colours:[[8025224],[14207144],[15764184],[16765562],[16751334]],body:{hp:1600,dmg:40,armor:20,speed:2.4,shy:0,reach:7},element:"crystal",eats:"none",group:[1,1],rare:.05,flies:!0,drops:[["crystal_shard",8,14,1],["amethyst_shard",4,8,1],["aether_ingot",2,4,1],["spirit_essence",5,9,1]],food:["aether_fruit"],tame:0,gift:[["amethyst_shard",2,4],["aether_dust",2,4]],air:{cruise:[36,54],up:.7,pace:1,beat:.42,glide:.4,titan:1},spawn:{titan:1,share:.6},lore:"Someone built the castle on its back while it slept, and lived there, and wrote down that the view was different every morning."},{n:253,name:"Celestial Serpent",like:"Stormgryph",lands:["caverns","coral_coast"],temper:"neutral",tier:4,blood:["drake","newt"],voice:["wyrm",96,2.8],shape:{plan:"flyer",q:{make:"giant",giant:"celestial-serpent",move:"serpent",L:46}},colours:[[2373758],[15260868],[11566335],[10152191],[13144319]],body:{hp:780,dmg:28,armor:8,speed:5.4,shy:0,reach:6},element:"arcane",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["aether_dust",6,10,1],["drake_scale",3,5,1],["wyrm_pearl",1,1,.5],["void_shard",2,4,1]],food:["aether_fruit"],tame:0,gift:[["aether_dust",2,4],["spirit_essence",1,1]],air:{cruise:[28,44],up:1.6,pace:1.6,beat:1.1,glide:.3,titan:1},spawn:{titan:1},lore:"The stars on its flanks are arranged as they were on the night it hatched. Sailors who know both skies can tell its age."},{n:254,name:"Dreadmaw",like:"Stormgryph",lands:["ancient_ruins","jungle"],temper:"hostile",tier:4,blood:["drake","croc"],voice:["wyrm",40,2.2],shape:{plan:"flyer",q:{make:"giant",giant:"dreadmaw",move:"maw",L:33}},colours:[[5921378],[9077880],[12726312],[16756778],[16734778]],body:{hp:960,dmg:36,armor:13,speed:5,shy:0,reach:7},element:"void",eats:"meat",group:[1,1],rare:.1,flies:!0,drops:[["tusk",3,6,1],["drake_scale",3,6,1],["obsidian",3,6,1],["void_shard",2,4,1]],food:["raw_meat"],tame:0,air:{cruise:[24,36],up:1.4,pace:1.5,beat:1.2,glide:.4,titan:1,bolt:1},spawn:{titan:1,far:700,share:.8},lore:"It is mostly mouth. The rest of it exists to bring the mouth to things."},{n:255,name:"Sunfire Phoenix",like:"Stormgryph",lands:["meadow","frozen_kingdom"],temper:"passive",tier:5,blood:["finch"],voice:["eagle",118,2.2],shape:{plan:"flyer",q:{make:"giant",giant:"sunfire-phoenix",move:"phoenix",L:30}},colours:[[16033850],[16773324],[16734754],[16773792],[16762960]],body:{hp:900,dmg:30,armor:6,speed:6,shy:0,reach:6},element:"fire",eats:"none",group:[1,1],rare:.05,flies:!0,drops:[["feather",8,14,1],["ember_core",3,5,1],["spirit_essence",5,9,1],["aether_dust",4,8,1]],food:["ember_core","aether_fruit"],tame:0,gift:[["ember_core",1,2],["aether_dust",2,4]],air:{cruise:[30,48],up:1.6,pace:1.7,beat:1.3,glide:.55,titan:1},spawn:{titan:1,share:.45},lore:"It dies every hundred years and is back by breakfast. People in the frozen kingdom set their calendars by it."},{n:567,name:"Ancient Guardian",like:"Runestone Golem",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:3,blood:["golem"],voice:["golem",46,2],shape:{plan:"biped",q:{make:"giant",giant:"ancient-guardian",style:"golem",L:6.4,H:6.4}},colours:[[9077880],[12103320],[5825780],[9106687],[8055039]],body:{hp:520,dmg:34,armor:16,speed:2.6,shy:0,reach:3.8},element:"arcane",eats:"none",group:[1,1],rare:.2,ability:"slam",drops:[["runestone",3,6,1],["golem_heart",1,1,.8],["crystal_shard",3,6,1],["mossy_cobble",6,12,1]],food:["crystal_shard"],tame:0,gift:[["runestone",1,1],["crystal_shard",2,3]],spawn:{lone:1},lore:"It was told to wait here until somebody came. Nobody said who, so it looks at everyone very carefully."}];var qs=[{n:137,name:"Stormtalon",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:3,blood:["gryph"],voice:["eagle",132,1.4],shape:{plan:"quad",q:{H:1.32,L:1.5,W:.62,leg:.135,foot:"talon",head:"eagle",hs:.56,neck:.74,rise:1.12,tail:"plume",tl:1.35,fur:30,feathers:!0,ruff:44,wings:2.75}},colours:[[4868764,5522074,4150686],[16049874,15655658],[9066720,6972138],[16762414],[5822704,11045631]],body:{hp:260,dmg:27,armor:6,speed:7.6,shy:0,reach:2.8},element:"storm",eats:"meat",group:[1,1],rare:.3,mount:"air",ability:"nova",drops:[["storm_feather",3,6,1],["claw",2,4,1],["raw_meat",2,4,1],["crystal_shard",1,2,.5]],food:["cooked_fish","raw_fish"],tame:8,spawn:{odds:.35},lore:"It does not flee the storm and it does not ride the storm. It waits on a high ledge until the storm has come to it."}];var js=[{n:207,name:"Prism Griffin",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:4,blood:["gryph"],voice:["eagle",150,1.3],shape:{plan:"quad",q:{make:"prismgriffin",move:"prism",H:1.36,L:1.62,W:.6,leg:.13,foot:"talon",head:"eagle",hs:.54,neck:.72,rise:1.05,tail:"plume",tl:1.4,feathers:!0,wings:3.1}},colours:[[4868240,3498142,7618686],[16446696,16051954],[15779960,15259824],[16757802,5953791],[8052991,13150463,16767120]],body:{hp:340,dmg:30,armor:8,speed:7.8,shy:.12,reach:2.8},element:"crystal",eats:"meat",group:[1,1],rare:.3,mount:"air",pack:14,ability:"heal",drops:[["feather",3,6,1],["crystal_shard",2,4,1],["claw",2,4,.8],["storm_feather",1,2,.5]],food:["cooked_meat","raw_fish","crystal_shard"],tame:8,gathers:["crystal_shard","feather"],air:{cruise:[12,24],up:3.6,pace:1.6,beat:3.1,glide:.65,rest:[24,60],out:[30,60],dive:1},spawn:{odds:.16},lore:"White light goes in at one wing and comes out of the other in colours. It lets you come close, and it decides afterwards whether that was a good idea."},{n:227,name:"Star Skyhunter",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:5,blood:["gryph","cat"],voice:["cat",78,1.7],shape:{plan:"quad",q:{make:"skyhunter",move:"star",H:1.6,L:2.05,W:.74,leg:.17,foot:"paw",head:"bear",hs:.66,neck:.7,rise:.9,tail:"plume",tl:1.7,feathers:!0,wings:3.9}},colours:[[3943e3,1851264,6173208],[15779984,15254696],[15948955,11563263],[16376498,10152191],[16771504,12114175]],body:{hp:620,dmg:44,armor:11,speed:8.6,shy:0,reach:3.2},element:"void",eats:"meat",group:[1,1],rare:.08,mount:"air",pack:10,ability:"pounce",nocturnal:!0,drops:[["fang",3,5,1],["storm_feather",3,6,1],["spirit_essence",3,6,1],["void_shard",1,3,.8]],food:["cooked_meat","raw_meat","aether_fruit"],tame:10,air:{cruise:[16,32],up:4.4,pace:1.8,beat:2.7,glide:.6,rest:[30,80],out:[30,70],dive:1},spawn:{lone:1,share:.3,far:600},lore:"By day it is only a very large lion with wings. After dark the stars in its mane come out one by one, and they are not the ones overhead."},{n:146,name:"Cloud Skyrunner",like:"Crystal Wolf",lands:["dreaming_isles","sky_archipelago"],temper:"hostile",tier:2,blood:["wolf","gryph"],voice:["wolf",128,1.1],shape:{plan:"quad",q:{make:"skyrunner",move:"cloud",H:.98,L:1.34,W:.38,leg:.09,foot:"paw",head:"wolf",hs:.42,neck:.46,rise:.7,tail:"tuft",tl:.95,feathers:!0,wings:2.3}},colours:[[5929128,6982816,7101612],[16054010,15265528],[15976828,10873084],[15976828,16767120],[10873084,13168895]],body:{hp:118,dmg:18,armor:3,speed:9.2,shy:0,reach:2},element:"storm",eats:"meat",group:[2,3],mount:"air",ability:"pounce",drops:[["pelt",1,2,1],["feather",1,3,.8],["fang",1,2,.7]],food:["raw_meat","cooked_meat","raw_fish"],tame:7,gathers:["raw_meat","feather"],air:{cruise:[6,16],up:4,pace:1.45,beat:4.4,glide:.5,rest:[14,34],out:[22,50],dive:1},spawn:{odds:.55,far:260},lore:"A pack of them can cross a valley without touching it. What people take for a bank of cloud coming down the mountain is sometimes only a bank of cloud."},{n:217,name:"Storm Cloudrider",like:"Stonehoof Ox",lands:["crystal_highlands","storm_peaks"],temper:"neutral",tier:3,blood:["ox","gryph"],voice:["bear",58,1.9],shape:{plan:"quad",q:{make:"cloudrider",move:"storm",H:1.5,L:2.1,W:.95,leg:.2,foot:"claw",head:"bear",hs:.72,neck:.4,rise:.3,tail:"tuft",tl:.7,feathers:!0,wings:3.6}},colours:[[11051192,8035528,13146266],[15920372,15133938],[6970004,4876954],[16765514,11071743],[16769658,9100543]],body:{hp:300,dmg:26,armor:10,speed:6.6,shy:0,reach:2.8},element:"storm",eats:"plants",group:[1,2],rare:.4,mount:"air",pack:24,ability:"slam",drops:[["wool",3,6,1],["storm_feather",1,3,.8],["horn",1,2,.7],["aether_dust",1,3,.6]],food:["heather","wheat","berries"],tame:7,gathers:["heather","wool"],air:{cruise:[10,20],up:2.6,pace:1.35,beat:2.6,glide:.5,rest:[24,60],out:[30,70]},spawn:{odds:.5},lore:"Its fleece is weather. When it shakes itself after a nap, somebody down in the valley runs to take in the washing."},{n:155,name:"Amber Grifflet",like:"Stormgryph",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:2,blood:["gryph"],voice:["eagle",330,.8],shape:{plan:"quad",q:{make:"grifflet",move:"amber",H:.56,L:.74,W:.28,leg:.058,foot:"talon",head:"eagle",hs:.3,neck:.26,rise:.7,tail:"plume",tl:.6,feathers:!0,wings:1.45}},colours:[[11033132,7616042,13404728],[16179904,15914160],[15771722,16762986],[16760874,16747066],[16757818,16765040]],body:{hp:74,dmg:14,armor:2,speed:7.4,shy:0,reach:1.5},element:"fire",eats:"meat",group:[1,3],ability:"pounce",drops:[["feather",1,3,1],["resin",1,2,.7],["claw",1,2,.6]],food:["raw_fish","raw_meat","cooked_meat"],tame:6,gathers:["resin","feather"],air:{cruise:[4,11],up:4.2,pace:1.35,beat:6.4,glide:.4,rest:[10,26],out:[20,46],dive:1},spawn:{odds:.7,far:260},lore:"It has a griffin\u2019s courage and a hen\u2019s weight. It attacks cows. The cows have got used to it."}];var $s=[{n:166,name:"Sun Drake",like:"Cinderback Drake",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:4,blood:["drake"],voice:["wyrm",92,1.4],shape:{plan:"quad",q:{make:"sundrake",fold:"sail",H:1.2,L:1.9,W:.56,leg:.12,foot:"claw",head:"dragon",hs:.9,neck:.95,rise:.7,tail:"lizard",tl:2.6,wings:3.6}},colours:[[2779828,2917552,4872888],[16047272,15782048],[16753704,16760896],[16758826,16747066],[16765008,5955839]],body:{hp:360,dmg:33,armor:9,speed:7.6,shy:0,reach:3},element:"fire",eats:"meat",group:[1,1],rare:.25,mount:"air",pack:10,ability:"spit",drops:[["drake_scale",2,5,1],["membrane",2,4,1],["ember_core",1,2,.6],["claw",2,3,.7]],food:["cooked_meat","cooked_fish","ember_dust"],tame:9,air:{cruise:[14,28],up:3.8,pace:1.7,beat:2.9,glide:.6,rest:[24,60],out:[30,66],dive:1},spawn:{lone:1,share:.4},lore:"It lies on the highest rock at noon with its wings spread and drinks. In the evening the light comes slowly back out."},{n:222,name:"Thorn Wyvern",like:"Cinderback Drake",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:3,blood:["drake","gryph"],voice:["wyrm",128,1.1],shape:{plan:"bird",q:{make:"thornwyvern",fold:"briar",H:1.35,L:1.7,W:.5,neck:.9,beak:.3,span:4.2,tail:2.2,crest:.2}},colours:[[4160068,2910810,5929524],[14212240,12115100],[11548746,9058922],[16762938,15269738],[9109402,13743615]],body:{hp:230,dmg:24,armor:8,speed:7,shy:.16,reach:2.6},element:"nature",eats:"meat",group:[1,2],rare:.4,mount:"air",ability:"spit",drops:[["thorn",3,6,1],["membrane",2,3,1],["venom",1,2,.7],["drake_scale",1,3,.8]],food:["raw_meat","berries","raw_fish"],tame:7,gathers:["thorn","berries"],air:{cruise:[10,22],up:3.6,pace:1.55,beat:3.1,glide:.55,rest:[20,50],out:[26,60],dive:1},spawn:{odds:.5},lore:"It walks on its hind legs and the knuckles of its wings, like an old gardener among roses. The roses are its own."},{n:189,name:"Amber Wyrmling",like:"Glide Draco",lands:["ancient_ruins","jungle"],temper:"passive",tier:2,blood:["drake","finch"],voice:["wyrm",300,.7],shape:{plan:"quad",q:{make:"wyrmling",fold:"pinion",H:.42,L:.9,W:.26,leg:.05,foot:"claw",head:"dragon",hs:.42,neck:.5,rise:.95,tail:"plume",tl:1.15,wings:1.25}},colours:[[14187060,12872266,12092460],[16312512,16047280],[4761816,3850416],[3841279,16761402],[16760912,16769162]],body:{hp:66,dmg:10,armor:3,speed:6.4,shy:.3,reach:1.3},element:"nature",eats:"plants",group:[1,2],ability:"heal",drops:[["feather",1,3,.9],["resin",1,3,1],["drake_scale",1,1,.5]],food:["berries","honeycomb","moonmelon"],tame:5,gathers:["resin","berries","flower"],air:{cruise:[4,10],up:3.4,pace:1.25,beat:7.4,glide:.35,rest:[14,34],out:[18,40]},spawn:{odds:.8},lore:"It is still growing, and very proud of the feathers. Scratch one and it leaks resin, scolds you, and is whole again by supper."},{n:274,name:"Marshglider",like:"Lagoon Drake",lands:["ancient_ruins","jungle"],temper:"neutral",tier:1,blood:["drake","newt"],voice:["crane",210,1],shape:{plan:"quad",q:{make:"marshglider",fold:"heron",H:.8,L:1.2,W:.34,leg:.07,foot:"claw",head:"dragon",hs:.32,neck:.85,rise:1.1,tail:"lizard",tl:1.3,wings:2.2}},colours:[[4870264,4481146,6048374],[14208224,13621468],[13146714,11580522],[16767082,10154239],[10149119,14981887]],body:{hp:70,dmg:11,armor:2,speed:6.2,shy:.1,reach:1.7},element:"nature",eats:"meat",group:[1,3],swims:!0,amph:!0,drops:[["membrane",1,2,.8],["raw_fish",1,2,.8],["quill",1,3,.6]],food:["raw_fish","crab_meat","salt_fish"],tame:4,gathers:["raw_fish","moss"],air:{cruise:[4,10],up:3,pace:1.25,beat:4.8,glide:.7,rest:[18,44],out:[16,36],water:1},spawn:{odds:.9},lore:"It stands in the reeds for hours with one foot up, being a stick. Every frog in the marsh believes it exactly once."},{n:275,name:"Reefdrake",like:"Lagoon Drake",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:3,blood:["drake","croc"],voice:["wyrm",74,1.5],shape:{plan:"quad",q:{make:"reefdrake",fold:"fin",tuck:1,H:1.05,L:2.05,W:.82,leg:.17,foot:"claw",head:"dragon",hs:.72,neck:.5,rise:.3,tail:"lizard",tl:1.9,wings:2.9}},colours:[[2787512,2923676,3828928],[14217448,15786188],[15759962,15231620,15769680],[16762954,16742986],[5963744,16752762]],body:{hp:290,dmg:31,armor:12,speed:6.4,shy:0,reach:2.9},element:"frost",eats:"meat",group:[1,1],rare:.4,swims:!0,amph:!0,mount:"air",ability:"spit",drops:[["scaled_hide",2,4,1],["membrane",1,3,.8],["deep_pearl",1,2,.6],["fang",2,4,.8]],food:["raw_fish","salt_fish","crab_meat"],tame:8,gathers:["raw_fish","shell","salt"],air:{cruise:[6,14],up:2.8,pace:1.45,beat:3.2,glide:.55,rest:[26,60],out:[18,40],water:1,dive:1},spawn:{odds:.32,far:260},lore:"A reef grew on it while it slept, and by the time it woke there were fish in there with opinions. Now it guards the lake for all of them."}];var Xs=[{n:574,name:"Sun Sentinel",like:"Runestone Golem",lands:["ancient_ruins","jungle"],temper:"neutral",tier:2,blood:["golem"],voice:["construct",150,.9],shape:{plan:"biped",q:{make:"sentinel",move:"clockwork",H:2.6,W:1.15,style:"golem"}},colours:[[10512952,5540984,3684154],[5913636,4866100],[16760896,16752688],[7526632,9109464],[16762954,16751162]],body:{hp:210,dmg:21,armor:14,speed:3.4,shy:0,reach:2.4},element:"fire",eats:"none",group:[1,1],ability:"slam",drops:[["gear",2,4,1],["bronze_ingot",1,3,1],["lens",1,1,.4],["aether_cell",1,1,.4]],food:["coal","charcoal","ember_dust"],tame:0,gift:[["gear",1,2],["bronze_ingot",1,1]],spawn:{odds:.4},lore:"Somebody wound it up to guard a door. The door is gone, the wall is gone and the city is gone. It has moved a little to the left, for the shade."},{n:563,name:"Amber Artificer",like:"Hollow Archer",lands:["caverns","coral_coast"],temper:"hostile",tier:1,blood:["lizard"],voice:["hound",330,.7],shape:{plan:"biped",q:{make:"artificer",move:"tinker",H:1.42,W:.72,style:"bones"}},colours:[[8018490,6056516,9063480],[14730388,13678730],[3842208,13138484],[16765002,10158016],[16754746,16762976]],body:{hp:52,dmg:11,armor:2,speed:4.6,shy:0,reach:1.7},element:"fire",eats:"meat",group:[1,3],ability:"spit",drops:[["resin",1,3,1],["nails",2,5,.8],["gear",1,1,.5],["rope",1,2,.5]],food:["cooked_meat","honeycomb","bread"],tame:0,gift:[["nails",2,5],["resin",1,3],["lens",1,1]],spawn:{odds:.5,far:260},lore:"It will take your lantern apart to see where the light lives. It does put it back together, only never quite as a lantern."},{n:583,name:"Cinder Warden",like:"Mossback Bear",lands:["caverns","coral_coast"],temper:"neutral",tier:2,blood:["cat","golem"],voice:["cat",92,1.4],shape:{plan:"biped",q:{make:"warden",move:"smoulder",H:2.3,W:1.52,style:"golem"}},colours:[[11037242,9198144,12090436],[16048320,15519920],[6046856,8010298,3824256],[16762938,16747066],[16742954,16752704]],body:{hp:190,dmg:24,armor:9,speed:5.4,shy:0,reach:2.4},element:"fire",eats:"meat",group:[1,2],ability:"charge",drops:[["claw",2,3,1],["leather",2,4,1],["ember_dust",2,5,.8],["steel_ingot",1,1,.4]],food:["cooked_meat","cooked_fish","raw_meat"],tame:0,gift:[["ember_dust",2,4],["leather",1,2],["steel_ingot",1,1]],spawn:{odds:.38},lore:"It counts everyone who goes into the caves and everyone who comes out. When the numbers do not agree, it goes in and looks."},{n:578,name:"Dusk Scholar",like:"Grovekin",lands:["caverns","coral_coast"],temper:"hostile",tier:1,blood:["owl","spirit"],voice:["eagle",200,.8],shape:{plan:"biped",q:{make:"scholar",move:"sage",H:1.72,W:.92,style:"bones"}},colours:[[5913244,3820180,8008824],[16183010,15524080],[15251530,14205040],[16769162,13168895],[14981887,7069434]],body:{hp:58,dmg:13,armor:1,speed:4,shy:0,reach:1.8},element:"arcane",eats:"plants",group:[1,2],nocturnal:!0,ability:"spit",drops:[["feather",1,3,1],["parchment",1,3,1],["aether_dust",1,3,.7],["lens",1,1,.3]],food:["berries","honeycomb","glowcap"],tame:0,gift:[["parchment",1,3],["aether_dust",1,3],["spirit_essence",1,1]],spawn:{odds:.5,far:260},lore:"It has read every book in the drowned library and disagrees with most of them. Interrupt it, and it will disagree with you too."},{n:570,name:"Mist Wayfarer",like:"Stonehoof Ox",lands:["meadow","frozen_kingdom"],temper:"passive",tier:0,blood:["ox","bear"],voice:["browser",92,1.3],shape:{plan:"quad",q:{make:"wayfarer",move:"caravan",H:1.18,L:1.5,W:.8,leg:.17,foot:"paw",head:"bear",hs:.54,neck:.42,rise:.35,tail:"tuft",tl:.5}},colours:[[6051432,6969932,5005416],[12101780,11053232],[13138490,4885140,11029082],[10154239,16769184],[16762992,16752714]],body:{hp:60,dmg:8,armor:4,speed:4.2,shy:.1,reach:1.8},element:"frost",eats:"plants",group:[1,1],drops:[["hide",1,2,1],["rope",1,2,.8],["cloth",1,2,.6]],food:["bread","wheat","berries"],tame:0,gift:[["cloth",1,2],["silkcloth",1,1],["opal",1,1],["rope",1,3],["nails",3,6],["seeds_wheat",2,4]],spawn:{odds:1.1},lore:"It carries everything it owns and is on its way to the next place. Feed it, and it unpacks something. Nobody has ever seen the bottom of the bags."}];var Ys=[{n:433,name:"Bloom Reefray",like:"Thornback Ray",lands:["caverns","coral_coast"],temper:"neutral",tier:0,blood:["ray"],voice:["manta",185,1],shape:{plan:"flyer",q:{make:"reefray",move:"reefray",L:1.5,span:2.5,body:.5}},colours:[[3111544,3828372,5921436],[14479580,15262960],[15760032,16752736,13138672],[16769658,14221280],[16754896,9109464]],body:{hp:30,dmg:6,armor:1,speed:4.6,shy:.3,reach:1.4},element:"nature",eats:"plants",group:[2,4],swims:!0,drops:[["membrane",1,2,.9],["flower",1,2,.8],["raw_fish",1,1,.7]],food:["moss","flower","leaves"],tame:2,gathers:["shell","flower"],spawn:{odds:1},lore:"It swims slowly, so as not to upset the garden on its back. Small fish pay rent by weeding."},{n:483,name:"Lumen Jelly",like:"Glow Jelly",lands:["caverns","coral_coast"],temper:"passive",tier:0,blood:["spirit"],voice:["jelly",410,1],shape:{plan:"blob",q:{make:"lumenjelly",move:"lumenjelly",H:1.7,W:1.14,style:"jelly"}},colours:[[10115808,5929704,13130440],[16308479,14217471],[16743120,8060904],[16777215],[14981887,8055039,16754912]],body:{hp:16,dmg:6,armor:0,speed:1.8,shy:0,reach:1.2},element:"storm",eats:"plants",group:[3,6],swims:!0,drops:[["slime",1,2,1],["glowdust",1,3,.8]],food:["glowdust","moss"],tame:2,lamp:[20,.9],spawn:{odds:1.1},lore:"Divers follow them home. It is a good rule, as long as you remember that the jellies are not going home."},{n:490,name:"Crystal Finserpent",like:"Brine Serpent",lands:["meadow","frozen_kingdom"],temper:"neutral",tier:2,blood:["ray","drake"],voice:["wyrm",170,1],shape:{plan:"serpent",q:{make:"finserpent",L:5.2,W:.46,mane:!0}},colours:[[3832504,4872880,3119772],[16049360,15002872],[15760064,15300946,15911528],[16769162,11465983],[8055039,11838719,8060892]],body:{hp:125,dmg:17,armor:4,speed:7,shy:.05,reach:2},element:"crystal",eats:"meat",group:[1,2],swims:!0,ability:"charge",drops:[["crystal_shard",2,4,1],["scaled_hide",1,2,.9],["raw_fish",1,3,.7],["opal",1,1,.4]],food:["raw_fish","crab_meat","crystal_shard"],tame:6,gathers:["crystal_shard","raw_fish"],spawn:{odds:.6},lore:"All you usually see of it is one long sail going by, lit from behind. Count to nine. That was the first half."},{n:449,name:"Lumen Shellback",like:"Lanternjaw",lands:["ancient_ruins","jungle"],temper:"hostile",tier:1,blood:["croc","golem"],voice:["croc",70,1.4],shape:{plan:"serpent",q:{make:"lampback",move:"lampback",L:2.1,W:1.25,mane:!1,fish:"lantern"}},colours:[[4868728,4151920,5915752],[10130616,10530480],[8022688,5933712],[13169919,16771226],[16762954,16753746]],body:{hp:96,dmg:17,armor:11,speed:3.6,shy:0,reach:1.9},element:"void",eats:"meat",group:[1,2],swims:!0,ability:"pounce",drops:[["shell",2,4,1],["fang",2,4,.9],["lantern_bulb",1,1,.8]],food:["raw_fish","crab_meat","raw_meat"],tame:5,gathers:["shell","raw_fish"],lamp:[26,1.4],spawn:{odds:.7,far:200},lore:"There is a kind little light down there. There is a kind little light, and then there are the teeth."},{n:438,name:"Prism Seadrake",like:"Lagoon Drake",lands:["caverns","coral_coast"],temper:"passive",tier:2,blood:["drake","ray"],voice:["whale",260,1],shape:{plan:"quad",q:{make:"seadrake",move:"seadrake",H:.9,L:1.9,W:.5,leg:.09,foot:"claw",head:"dragon",hs:.5,neck:.6,rise:.4,tail:"lizard",tl:2.3}},colours:[[3425968,2779316,5913252],[16046256,15262936],[10115824,3719384],[16752688,16769130],[5957887,13667071,16756952]],body:{hp:140,dmg:15,armor:4,speed:7.4,shy:.15,reach:2.2},element:"crystal",eats:"meat",group:[1,2],swims:!0,mount:"water",pack:10,ability:"heal",drops:[["scaled_hide",1,3,1],["crystal_shard",1,2,.7],["deep_pearl",1,1,.4],["raw_fish",1,2,.8]],food:["raw_fish","salt_fish","moonmelon"],tame:6,gathers:["raw_fish","shell","crystal_shard"],spawn:{odds:.6},lore:"It swims circles round boats and has never yet explained why. Those who fall in find out that it only wanted somebody to ride with."}];var Ks=[{n:1,name:"Aether Firefly",like:"Lantern Swarm",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:0,blood:["beetle"],voice:["zip",260,.6],shape:{plan:"bird",q:{make:"firefly",move:"firefly",H:.4,L:.5,W:.2,span:.5}},colours:[[5913208,4143738,8008806],[16304232,15773792],[12098288,15948955],[9101567,16376498],[16756768,16765008]],body:{hp:14,dmg:4,armor:1,speed:5.4,shy:.25,reach:.8},element:"arcane",eats:"plants",group:[2,4],nocturnal:!0,drops:[["glowdust",1,3,1],["chitin",1,1,.4]],food:["honeycomb","flower","berries"],tame:2,gathers:["glowdust","flower"],air:{cruise:[1.6,4],up:3,pace:.9,beat:38,glide:0,rest:[6,14],out:[24,60],hover:1},lamp:[16,.3],spawn:{odds:1},lore:"It carries its lamp low, so that it can see where it is about to land. It has never been able to find the switch."},{n:50,name:"Star Flutter",like:"Lunar Moth",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:1,blood:["moth"],voice:["moth",1150,.5],shape:{plan:"bird",q:{make:"starflutter",move:"starflutter",H:.5,L:.4,W:.14,span:.9}},colours:[[15227568,12081888,15759962],[16773328,16770280],[16760896,16769146],[16376498,16777215],[16769162,13162751]],body:{hp:20,dmg:7,armor:0,speed:6,shy:0,reach:.9},element:"arcane",eats:"plants",group:[2,4],drops:[["moth_dust",1,2,1],["silk",1,2,.6],["glowdust",1,1,.5]],food:["flower","lavender","honeycomb"],tame:4,gathers:["flower","silk"],air:{cruise:[1.4,3.6],up:3,pace:1,beat:11,glide:.1,rest:[5,12],out:[26,60],hover:1,dive:1},spawn:{odds:.9,far:200},lore:"Pretty, and furious about it. Every point of light on those wings is somebody it has a quarrel with."},{n:58,name:"Lumen Midge",like:"Lantern Swarm",lands:["caverns","coral_coast"],temper:"neutral",tier:0,blood:["moth"],voice:["hive",520,.4],shape:{plan:"bird",q:{make:"midges",move:"midges",H:.8,L:.7,W:.6,span:.3}},colours:[[4864588,3949650,5522490],[16314568,15268064],[16767072,15790208],[16774864],[16767050,16762938,11075528]],body:{hp:12,dmg:2,armor:0,speed:4.2,shy:.2,reach:.8},element:"storm",eats:"plants",group:[2,3],drops:[["glowdust",1,3,1]],food:["berries","flower","honeycomb"],tame:1,gathers:["glowdust"],air:{cruise:[1.2,2.8],up:2.4,pace:.8,beat:46,glide:0,rest:[4,9],out:[40,90],hover:1},lamp:[13,.4],spawn:{odds:1},lore:"There are always seven. If you count six, look behind you."},{n:59,name:"Bloom Sprite",like:"Grovekin",lands:["ancient_ruins","jungle"],temper:"hostile",tier:1,blood:["spirit","moth"],voice:["spirit",700,.7],shape:{plan:"bird",q:{make:"bloomsprite",move:"bloomsprite",H:.62,L:.3,W:.24,span:.7}},colours:[[15229002,15224970,15768122],[16509128,16052432],[5941322,4168312],[16769146,13172704],[15911528,16751320]],body:{hp:26,dmg:8,armor:0,speed:6.4,shy:0,reach:1},element:"nature",eats:"plants",group:[1,3],ability:"spit",drops:[["flower",1,3,1],["spirit_essence",1,1,.4],["seeds_wheat",1,2,.5]],food:["honeycomb","berries","moonmelon"],tame:4,gathers:["flower","berries","leaves"],air:{cruise:[1.4,3.8],up:3.6,pace:1,beat:16,glide:0,rest:[8,18],out:[22,50],hover:1},spawn:{odds:.9,far:200},lore:"Pick one flower and it will throw pollen at you. Pick two, and it will tell the others."},{n:57,name:"Moss Wisp",like:"Vapour Wisp",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["spirit"],voice:["wisp",340,.7],shape:{plan:"bird",q:{make:"mosswisp",move:"mosswisp",H:.6,L:.3,W:.3,span:.4}},colours:[[5933626,4160090,8030772],[15267008,14217440],[11065434,9099424],[16777215,16773296],[16767082,9105663,13150463]],body:{hp:13,dmg:2,armor:0,speed:3.8,shy:.35,reach:.8},element:"nature",eats:"plants",group:[2,4],nocturnal:!0,drops:[["moss",1,3,1],["glowdust",1,1,.6]],food:["moss","berries","flower"],tame:2,gathers:["moss","glowcap"],air:{cruise:[1,2.6],up:2,pace:.8,beat:3,glide:0,rest:[8,18],out:[30,70],hover:1},lamp:[22,.5],spawn:{odds:1.4},lore:"Half of it is moss and the other half is what the moss was dreaming about. Do not blow on it. It takes that personally."}];var Zs=[{n:230,name:"Glimmer Roc",like:"Storm Roc",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:3,blood:["hawk"],voice:["eagle",112,1.7],shape:{plan:"bird",q:{make:"glimmerroc",fold:"roc",H:1.75,L:1.9,W:.8,neck:.6,beak:.5,span:5.2,tail:1.5,crest:.3}},colours:[[6969976,5925508,8018520],[16181976,15787242],[15911528,15771768],[16760874,16751162],[16773296,13166847]],body:{hp:270,dmg:29,armor:6,speed:7.6,shy:0,reach:3},element:"crystal",eats:"meat",group:[1,1],rare:.3,mount:"air",pack:16,ability:"pounce",drops:[["feather",4,8,1],["claw",2,4,1],["raw_meat",2,4,1],["opal",1,2,.6]],food:["raw_meat","cooked_meat","raw_fish"],tame:8,gathers:["opal","feather"],air:{cruise:[16,30],up:3.4,pace:1.6,beat:2.3,glide:.75,rest:[24,60],out:[40,90],dive:1},spawn:{odds:.5,far:300},lore:"It lines its nest with whatever shines. Two bells, a church window and most of a knight have been counted so far."},{n:102,name:"Echo Winglet",like:"Dusk Owl",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["owl"],voice:["eagle",460,.5],shape:{plan:"bird",q:{make:"winglet",fold:"hush",H:.4,L:.34,W:.24,neck:.06,beak:.08,span:.95,tail:.28,crest:.14}},colours:[[6048378,4872832,8018538],[16312536,15789304],[14981887,16760952],[16762410,9103615],[7069434,14981887]],body:{hp:15,dmg:4,armor:0,speed:5.8,shy:.35,reach:.7},element:"arcane",eats:"meat",group:[1,3],nocturnal:!0,drops:[["feather",1,3,1],["aether_dust",1,1,.3]],food:["raw_meat","berries","raw_fish"],tame:2,gathers:["feather","berries"],air:{cruise:[3,8],up:3.4,pace:1.1,beat:8.6,glide:.45,rest:[10,26],out:[16,36]},spawn:{odds:1.4},lore:"You hear it on your left, so you look left, and it is sitting on your right, looking at you as if you had said something."},{n:87,name:"Frost Glider",like:"Sable Marten",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["rat","bat"],voice:["fox",620,.4],shape:{plan:"quad",q:{make:"frostglider",move:"frostglider",H:.2,L:.36,W:.15,leg:.026,foot:"paw",head:"hare",hs:.19,neck:.06,rise:.5,tail:"tuft",tl:.5,wings:.3}},colours:[[9087176,11055300,8034480],[16777215,16054527],[16365482,12117247],[2761784,3813440],[11071743,14218495]],body:{hp:11,dmg:2,armor:0,speed:6.6,shy:.55,reach:.6},element:"frost",eats:"plants",group:[2,4],drops:[["pelt",1,1,.7],["ice",1,1,.5]],food:["berries","frostberry","honeycomb"],tame:2,gathers:["berries","frostberry"],air:{cruise:[3,7],up:2.6,pace:1.2,beat:2,glide:.96,rest:[10,26],out:[8,18]},spawn:{odds:1.1},lore:"It throws itself off things and trusts the air to sort it out. So far the air has always been kind."},{n:282,name:"Moon Finwing",like:"Sea Manta",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:1,blood:["ray","newt"],voice:["whale",330,.8],shape:{plan:"bird",q:{make:"finwing",move:"finwing",H:.5,L:1.9,W:.4,span:1.7}},colours:[[4872884,5917340,3830952],[16181468,15265018],[15760052,13142768,9095408],[16376498,16777215],[16376498,13166847]],body:{hp:58,dmg:8,armor:1,speed:6.4,shy:.25,reach:1.5},element:"arcane",eats:"meat",group:[2,3],swims:!0,amph:!0,nocturnal:!0,drops:[["membrane",1,2,.9],["raw_fish",1,2,.8],["deep_pearl",1,1,.1]],food:["raw_fish","crab_meat","salt_fish"],tame:4,gathers:["raw_fish","shell"],air:{cruise:[3,9],up:3,pace:1.25,beat:4.2,glide:.6,rest:[16,38],out:[16,34],water:1},spawn:{odds:.9},lore:"On clear nights whole families of them leap out of the lake and do not come down again until the moon does."},{n:136,name:"Aetherling",like:"Vapour Wisp",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:2,blood:["spirit","golem"],voice:["construct",620,.5],shape:{plan:"bird",q:{make:"aetherling",move:"aetherling",H:1.15,L:.6,W:.6,span:.6}},colours:[[8010456,4868832,14172300],[15784191,14216447],[15251530,16767114],[16777215,11465983],[12614399,7069434,16747232]],body:{hp:70,dmg:13,armor:8,speed:5,shy:.05,reach:1.4},element:"arcane",eats:"none",group:[1,2],ability:"nova",drops:[["amethyst_shard",2,4,1],["aether_dust",2,4,1],["aether_cell",1,1,.3]],food:["crystal_shard","aether_dust","opal"],tame:0,gift:[["amethyst_shard",1,2],["aether_dust",2,4]],air:{cruise:[1.2,3],up:2,pace:.9,beat:1.4,glide:0,rest:[8,18],out:[40,90],hover:1},lamp:[20,.8],spawn:{odds:.6},lore:"A cluster of crystals that has noticed itself. It hums when it is thinking, and what it is thinking about is you."}];var Js=[{n:322,name:"Willow Fenwolf",like:"Briar Wolf",lands:["crystal_highlands","storm_peaks"],temper:"neutral",tier:0,blood:["wolf"],voice:["wolf",98,1.2],shape:{plan:"quad",q:{make:"fenwolf",move:"fenwolf",H:1,L:1.3,W:.42,leg:.1,foot:"paw",head:"wolf",hs:.46,neck:.42,rise:.15,tail:"tuft",tl:.8}},colours:[[8026764,5004902,10514524],[15263466,14739676],[10139754,7059616],[16762954,10154184],[13166730,7069434]],body:{hp:62,dmg:13,armor:2,speed:8.4,shy:0,reach:1.9},element:"nature",eats:"meat",group:[3,5],mount:"ground",ability:"pounce",drops:[["pelt",1,2,1],["fang",1,2,.7],["raw_meat",1,2,.8]],food:["raw_meat","cooked_meat","bone"],tame:4,gathers:["raw_meat","moss"],spawn:{odds:1.4},lore:"One of them is no trouble. There is never one of them."},{n:330,name:"Amber Hare",like:"Meadow Hare",lands:["meadow","frozen_kingdom"],temper:"passive",tier:0,blood:["hare"],voice:["hare",640,.6],shape:{plan:"quad",q:{make:"amberhare",move:"amberhare",H:.34,L:.46,W:.2,leg:.05,foot:"paw",head:"hare",hs:.24,neck:.16,rise:1,tail:"stub",tl:.12}},colours:[[13142602,8018542,14725232],[16774368,16312536],[15771706,15759962],[16757802,15239722],[16757818,16767096]],body:{hp:14,dmg:2,armor:0,speed:8.6,shy:.7,reach:.7},element:"nature",eats:"plants",group:[2,5],drops:[["pelt",1,1,.8],["resin",1,2,.8]],food:["sunroot","berries","lavender"],tame:2,gathers:["sunroot","resin","flower"],spawn:{odds:1.2},lore:"The drops of amber in its fur each hold a small thing it wanted to remember: a seed, a gnat, a particularly good Tuesday."},{n:271,name:"Glimmerfrog",like:"Glowbelly Toad",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:1,blood:["newt"],voice:["newt",210,.7],shape:{plan:"quad",q:{make:"glimmerfrog",move:"glimmerfrog",H:.46,L:.72,W:.46,leg:.07,foot:"claw",head:"newt",hs:.42,neck:.05,rise:.3,tail:"stub",tl:.05,wings:1.1}},colours:[[4892730,3840632,9087020],[16511184,16052444],[15227584,10119920,15765578],[15777856,16743066],[16751328,10158032]],body:{hp:40,dmg:8,armor:1,speed:5.4,shy:.12,reach:1.3},element:"arcane",eats:"meat",group:[2,3],swims:!0,amph:!0,ability:"pounce",drops:[["slime",1,2,1],["membrane",1,1,.7],["glowdust",1,2,.6]],food:["raw_fish","honeycomb","berries"],tame:4,gathers:["glowdust","glowcap"],air:{cruise:[2,5],up:4.6,pace:1.3,beat:11,glide:.5,rest:[12,30],out:[7,16],water:1},spawn:{odds:1},lore:"It is a frog that was told it could be anything. It thought about it for a long time and asked for wings."},{n:511,name:"Star Mole",like:"Crystal Mole",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:0,blood:["mole"],voice:["digger",260,.6],shape:{plan:"quad",q:{make:"starmole",move:"starmole",H:.3,L:.62,W:.32,leg:.05,foot:"claw",head:"fox",hs:.26,neck:.08,rise:.15,tail:"stub",tl:.16}},colours:[[3095130,5909094,1727072],[9081016,10127536],[16751288,16760944],[1709096,2103336],[16769674,12114175,16754904]],body:{hp:26,dmg:5,armor:2,speed:3.2,shy:.3,reach:.8},element:"arcane",eats:"plants",group:[1,3],way:"burrow",cave:!0,drops:[["hide",1,1,.7],["claw",1,2,.6],["glowdust",1,1,.5]],food:["sunroot","moss","berries"],tame:2,gathers:["coal","opal","clay"],spawn:{odds:1},lore:"The nose is a star with twenty-two points, and it can smell north. It has never seen the sky it is wearing."}];var Qs=[{n:514,name:"Glimmer Cavecrawler",like:"Coal Crab",lands:["ancient_ruins","jungle"],temper:"neutral",tier:0,blood:["beetle","spider"],voice:["crab",620,1],shape:{plan:"crab",q:{make:"cavecrawler",move:"cavecrawler",H:.72,W:1.05,L:1.3}},colours:[[5913194,3951220,6962256],[13148344,11581648],[13138608,7526632],[16771327,11464959],[10127103,6989055,12880639]],body:{hp:48,dmg:11,armor:7,speed:3.8,shy:0,reach:1.7},element:"crystal",eats:"meat",group:[1,3],way:"burrow",cave:!0,drops:[["chitin",1,3,1],["amethyst_shard",1,1,.5],["crystal_shard",1,2,.6]],food:["glowcap","moss","crystal_shard"],tame:3,gathers:["crystal_shard","glowcap","clay"],spawn:{odds:.9},lore:"It embraces what it meets. It means well, mostly, and it has two hooks as long as your arm to mean well with."},{n:539,name:"Ember Shardbeetle",like:"Pyre Beetle",turns:1.4,lands:["ancient_ruins","jungle"],temper:"hostile",tier:0,blood:["beetle"],voice:["crab",460,.9],shape:{plan:"crab",q:{make:"shardbeetle",move:"shardbeetle",H:.62,W:.9,L:1.25}},colours:[[6961700,3424350,8022556],[12085306,8026784,13146682],[15759914,16743002,16760896],[10150143,12577535],[16742938,16730682,16756800]],body:{hp:54,dmg:12,armor:9,speed:4.4,shy:0,reach:1.6},element:"fire",eats:"plants",group:[1,3],way:"lurk",ability:"charge",drops:[["chitin",1,3,1],["ember_dust",1,2,.8],["tin_ore",1,2,.5]],food:["coal","ember_dust","sunroot"],tame:4,gathers:["copper_ore","tin_ore","coal"],spawn:{odds:.8,far:220},lore:"It eats ore and wears what is left over. If the ground in front of you is warm and slightly rounded, walk round it."},{n:272,name:"Cloudshell Drake",like:"Shellback",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:3,blood:["turtle","drake"],voice:["turtle",58,1.8],shape:{plan:"quad",q:{make:"cloudshell",H:1.26,L:2.1,W:1.1,leg:.24,foot:"claw",head:"dragon",hs:.66,neck:.8,rise:.45,tail:"lizard",tl:1.2,wings:2.6,fold:"tent"}},colours:[[5929112,5925524,5013640],[15788248,15002864],[16054012,16770280],[16762954,10155263],[9101567,13743615]],body:{hp:340,dmg:28,armor:16,speed:4.8,shy:0,reach:2.8},element:"storm",eats:"plants",group:[1,1],rare:.4,swims:!0,amph:!0,ability:"nova",drops:[["shell",3,6,1],["drake_scale",2,4,1],["aether_dust",2,4,.8],["storm_feather",1,2,.4]],food:["leaves","moonmelon","moss"],tame:0,gift:[["shell",1,3],["aether_dust",2,4],["drake_scale",1,1]],air:{cruise:[8,18],up:1.8,pace:1.3,beat:1.9,glide:.55,rest:[30,70],out:[30,60],water:1},spawn:{odds:.28,far:300},lore:"It pulls its head in when it is annoyed. Then the cloud on its back turns dark, and that is your cue."},{n:256,name:"Willow Colossus",like:"Cloudwhale",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:3,blood:["giant","golem"],voice:["ent",34,2.6],shape:{plan:"flyer",q:{make:"giant",giant:"willow-colossus",move:"willow",L:30}},colours:[[6966324,6049856],[16365482,16044192],[12114024,15911528],[16765562],[15911528,16754808]],body:{hp:700,dmg:26,armor:12,speed:2.2,shy:0,reach:6},element:"nature",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["heartwood",6,12,1],["spirit_essence",2,5,1],["leaves",8,16,1]],food:["aether_fruit","moss"],tame:0,gift:[["heartwood",2,4],["spirit_essence",1,1]],air:{cruise:[24,38],up:.7,pace:1,beat:.5,glide:.3,titan:1},spawn:{titan:1,share:.9},lore:"A willow grew so old that the hill underneath it wore away, and it saw no reason to come down. Birds are born in it, live in it, and tell of a floor beneath the world."}];var R0="wings_of_the_wild",k0=e=>`${R0}:species_${String(e).padStart(3,"0")}`,L0={dreaming_isles:["DREAM","LUMINOUS"],sky_archipelago:["STORM","HIGHLANDS"],crystal_highlands:["CRYSTAL","HIGHLANDS"],storm_peaks:["THUNDER","STORM"],caverns:["CRYSTAL","MARSH"],coral_coast:["CORAL","WETLANDS"],ancient_ruins:["KINGDOM","MYSTIC"],jungle:["JUNGLE","BAMBOO"],meadow:["MEADOW","HEATHER"],frozen_kingdom:["FROZEN","AURORA"]},Qi=[{n:61,name:"Moon Drakelet",like:"Glide Draco",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:1,blood:["drake"],voice:["lizard",430,.55],shape:{plan:"quad",q:{H:.34,L:.62,W:.19,leg:.04,foot:"claw",head:"dragon",face:{a:"dragon",b:"cat",t:.4,scaly:1},hs:.27,neck:.3,rise:.8,tail:"lizard",tl:.84,antlers:"none",eyes:1.25,bigEyes:1.2,marks:4,span:.92,adorn:"moon"}},colours:[[8018580,6052518,10116230],[16376498,15257560],[15948955,13073392],[16376498,16761962],[15642731,16767370]],body:{hp:24,dmg:5,armor:1,speed:5.4,shy:.22,reach:.9},element:"arcane",eats:"plants",group:[1,3],nocturnal:!0,drops:[["drake_scale",1,1,.35],["glowdust",1,2,.8],["membrane",1,1,.4]],food:["berries","moonmelon","glowdust"],tame:3,gathers:["glowdust","glowcap","flower"],air:{cruise:[5,11],up:3.2,pace:1.25,beat:9,glide:.5,rest:[14,34],out:[16,34]},spawn:{odds:1},lore:"It sleeps through the day with its tail over its nose. The stars on its wings are never the same two nights running."},{n:62,name:"Thorn Batling",like:"Echo Bat",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:2,blood:["bat"],voice:["bat",2700,1],shape:{plan:"quad",q:{H:.3,L:.46,W:.21,leg:.038,foot:"claw",head:"fox",face:"batling",hs:.27,neck:.12,rise:.35,tail:"rat",tl:.5,fur:44,ruff:14,antlers:"none",marks:3,span:1.02,adorn:"thorn"}},colours:[[4950630,6983500,4161408],[9293219,11128974],[14149496,15786618],[14149496,16757852],[13743615,11832560]],body:{hp:34,dmg:9,armor:2,speed:6.4,shy:0,reach:1},element:"nature",eats:"meat",group:[2,4],nocturnal:!0,ability:"pounce",drops:[["thorn",1,3,.9],["membrane",1,1,.5],["fang",1,1,.4]],food:["raw_meat","berries","redcap"],tame:5,gathers:["thorn","berries","redcap"],air:{cruise:[4,8],up:4.5,pace:1.3,beat:13,glide:.25,rest:[8,20],out:[18,40],dive:1},spawn:{odds:.9},lore:"A bramble learned to bite. They wait in the grass, folded up like a dead bush, until something warm walks by."},{n:64,name:"Prism Hummingwing",like:"Bloom Hummer",lands:["ancient_ruins","jungle"],temper:"neutral",tier:2,blood:["finch"],voice:["hare",1650,.25],shape:{plan:"bird",q:{make:"hummer",H:.15,L:.42,W:.15,beak:.2,span:.42}},colours:[[8022200,4880580,6967464],[16310712],[14981887,16751320],[7069434,16771496],[7069434,9109456]],body:{hp:12,dmg:4,armor:0,speed:7.2,shy:.3,reach:.7},element:"crystal",eats:"plants",group:[2,4],drops:[["feather",1,2,1],["crystal_shard",1,1,.35]],food:["honeycomb","flower","berries"],tame:0,gift:[["glowdust",1,2],["feather",1,2],["crystal_shard",1,1]],air:{cruise:[1.6,3.4],up:4,pace:1.1,beat:34,glide:0,rest:[3,7],out:[30,70],hover:1},spawn:{odds:1},lore:"Light goes in at the front wings and comes out of the back ones in seven pieces. It will eat from your hand, but it will not stay."},{n:273,name:"Tidewing",like:"Lagoon Drake",lands:["caverns","coral_coast"],temper:"passive",tier:3,blood:["newt"],voice:["lizard",215,1],shape:{plan:"quad",q:{H:.66,L:1.5,W:.42,leg:.072,foot:"claw",head:"newt",face:{a:"dragon",b:"newt",t:.36,scaly:1,moist:1},hs:.43,neck:.58,rise:.72,tail:"lizard",tl:1.75,antlers:"none",marks:1,span:2.3,adorn:"tide"}},colours:[[5930908,4163236,6582444],[9287136,10473688],[15976828,16759178],[15976828,10873084],[10873084,11599846]],body:{hp:92,dmg:11,armor:3,speed:6.8,shy:.18,reach:1.7},element:"frost",eats:"meat",group:[1,2],swims:!0,amph:!0,mount:"air",pack:12,drops:[["scaled_hide",1,2,1],["membrane",1,2,.7],["raw_fish",1,3,.8],["deep_pearl",1,1,.12]],food:["raw_fish","salt_fish","crab_meat"],tame:5,gathers:["raw_fish","shell","salt"],air:{cruise:[7,14],up:3.4,pace:1.35,beat:4.6,glide:.7,rest:[18,40],out:[16,32],water:1},spawn:{odds:.9},lore:"It flies the way it swims, and swims the way it flies, and seems a little surprised each time that there is a difference."},{n:246,name:"Aether Skywhale",like:"Cloudwhale",lands:["dreaming_isles","sky_archipelago"],temper:"passive",tier:5,blood:["whale"],voice:["whale",44,2.8],shape:{plan:"flyer",q:{make:"skywhale",L:30,span:9,body:4}},colours:[[5664940,4881588,6973624],[15259062,14212332],[7526632,9105616],[7526632],[11112703,13148415]],body:{hp:900,dmg:26,armor:12,speed:3.2,shy:0,reach:6},element:"arcane",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["aether_cell",1,2,1],["spirit_essence",3,6,1],["hide",6,10,1]],food:["aether_fruit","glowcap"],tame:0,gift:[["aether_dust",2,4],["spirit_essence",1,1]],air:{cruise:[34,52],up:.9,pace:1,beat:.5,glide:.4,titan:1},spawn:{titan:1},lore:"Long ago an island lay down to rest on something that turned out to be asleep. Neither has seen a reason to move since."},{n:247,name:"Crystal Wyrm",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"neutral",tier:4,blood:["drake","golem"],voice:["wyrm",84,1.5],shape:{plan:"quad",q:{H:1.42,L:2.7,W:.78,leg:.15,foot:"claw",head:"dragon",face:"dragon",hs:.72,neck:1.5,rise:.74,tail:"lizard",tl:3.1,antlers:"none",marks:4,span:4.3,adorn:"crystal"}},colours:[[8151716,6249652,9722516],[16376498,15125472],[15642731,16751226],[16762458,10481919],[15948955,11566335]],body:{hp:420,dmg:30,armor:9,speed:7.4,shy:0,reach:3.2},element:"crystal",eats:"none",group:[1,1],rare:.2,ability:"spit",drops:[["crystal_shard",6,12,1],["drake_scale",2,4,1],["amethyst_shard",2,5,1],["wyrm_pearl",1,1,.2]],food:["crystal_shard","amethyst_shard","ruby_shard"],tame:0,gift:[["amethyst_shard",1,2],["crystal_shard",2,3]],air:{cruise:[16,28],up:3.6,pace:1.7,beat:2.7,glide:.65,rest:[30,70],out:[30,60],dive:1},spawn:{lone:1},lore:"Every summer it sheds a wing\u2019s worth of panes. Whole windows in the old cities were cut from what it left lying about."},...Gs,...Ws,...Vs,...qs,...js,...$s,...Xs,...Ys,...Ks,...Zs,...Js,...Qs];function en(e){return Qi.map(({n:t,colours:[r,a,i,o,s],body:n,voice:l,lands:h,spawn:d,like:c,...u})=>({...u,id:k0(t),wild:!0,...u.air?{way:"sky"}:{},horns:["none"],crystals:!1,coats:r,bellies:a,accents:i,eyes:o,gems:s,...n,spawn:d,root:c,voice:u.name,pitch:1,biomes:[...new Set(h.flatMap(f=>L0[f]))].map(f=>{if(!(f in e))throw new Error(`no land called ${f}`);return e[f]})}))}var tn=Object.fromEntries(Qi.map(e=>[e.name,e.voice])),Dc=Qi.map(e=>e.n);var ze=Math.PI*2,H=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)},C0=(e,t,r)=>{let a=i=>Math.round((e>>i&255)*(1-r)+(t>>i&255)*r)<<i;return a(16)|a(8)|a(0)},Dr=5659744,ar=14198848,I0=16758888,eo=12575978,N0=[["stone","Stone",9078416,"b_stone"],["marble","Marble",12170162,"marble"],["mossy","Mossy",8029288,"mossy_cobble"],["basalt","Basalt",4867668,"basalt"],["rune","Runed",5791624,"runestone"],["sandstone","Sandstone",14465156,"b_sand_brick"],["salt","Salt",15914186,"b_salt_brick"],["coral","Coral",15764112,"b_coral_pink"]],D0=[["slate","Slate",4479116,"basalt",2],["tile","Clay tile",10107446,"brick_clay",2],["thatch","Thatch",13148240,"fiber",6],["violet","Violet shingle",6963344,"dye_violet",1],["verdigris","Verdigris",4164228,"copper_ingot",2],["bamboo","Bamboo",12101712,"log_bamboo",2],["ivory","Glazed ivory",13616822,"b_tile_white",2],["midnight","Glazed midnight",3099796,"b_tile_blue",2]],to=Array.from({length:8},(e,t)=>[-1+t*.25,0,-.125,-.75+t*.25,(t+1)*.25,.125]);function rn(e,t,r,a,i,o,s=.42){let n=Math.round(r/(s*.72)),l=r/n;for(let h=0;h<n;h++)for(let d=-t/2-h%2*s*.4;d<t/2;){let c=s*(.8+e.r()*.5),u=Math.max(-t/2,d),f=Math.min(t/2,d+c);d+=c,f-u>.06&&o((u+f)/2,(h+.5)*l)&&e.box(f-u-.03,l-.03,a+e.r()*.05,(u+f)/2,(h+.5)*l,0,H(i,.84+e.r()*.3))}}var an=[[.75,.5],[.25,1],[0,1.5],[-.25,2],[-.5,2.5]].map(([e,t],r,a)=>[-1,Math.max(0,t-1),r<4?a[r+1][0]:-1,1,t,e]),O0=(e,t,r)=>{for(let o=0;o<10;o++){let s=(o+1)*.25,n=.75-o*.165;e.box(1.72,.09,.3,0,s-.045,n-.12,H(t,.92+e.r()*.16))}let a=Math.atan2(2.5,1.65),i=Math.hypot(2.5,1.65);for(let o of[-.92,.92])e.box(.13,.34,i,o,1.18,-.1,r,{rx:a}),e.box(.1,1.5,.1,o,1.2,.62,r),e.box(.09,.09,i*.55,o,2.45,.1,r,{rx:a})},Ma=(e,t,r,a,i={})=>{e.face([...t].reverse().map(([o,s])=>[o,s,-r]),a,{edge:1.03,...i}),e.face(t.map(([o,s])=>[o,s,r]),a,{edge:1.03,...i})},on=(e,t,r,a,i=.1,o=.03)=>{for(let s=0;s<12;s++){let n=s/12*ze;e.box(r*.56,.12,i*2+.1,Math.cos(n)*r,t+Math.sin(n)*r,0,H(a,.92+s%2*.16),{rz:n+Math.PI/2})}for(let s of[-1,1])for(let n=0;n<6;n++){let l=n/6*ze,h=(n+1)/6*ze,d=[[0,t,s*o],[Math.cos(l)*r,t+Math.sin(l)*r,s*o],[Math.cos(h)*r,t+Math.sin(h)*r,s*o]];e.face(s>0?d:d.reverse(),n%2?16760944:16767120,{glow:.75})}e.box(.06,r*1.9,.1,0,t,0,a),e.box(r*1.9,.06,.1,0,t,0,a)},P0=(e,t,r,a,i,o,s=0)=>{let n=Math.max(1,Math.round(a/.28));for(let l=0;l<n;l++)e.box(a/n*.96,.07,.42,s-a/2+a/n*(l+.5),t,r,H(o,.82+e.r()*.36),{rx:i})},U0=(e,t,r,a,i,o,s,n,l=5212730,h=0)=>{for(let d=0;d<n;d++){let c=e.r()*ze,u=t+(e.r()-.5)*i,f=r+e.r()*o,m=a+(e.r()-.5)*s;e.blade([u,f,m],[Math.cos(c)*.7,.6,Math.sin(c)*.7],[Math.sin(c),.2,-Math.cos(c)],.24,.16,H(l,.75),H(l,.9+e.r()*.5)),h&&d%3===0&&e.rock(u,f+.12,m,.06,.05,.06,h,{glow:.1})}},F0=(e,t,r,a,i)=>{e.box(i,i*.14,i,t,r,a,Dr),e.box(i*.72,i*1.1,i*.72,t,r+i*.62,a,I0,{glow:1.5}),e.box(i*1.1,i*.4,i*1.1,t,r+i*1.36,a,Dr,{top:.3})},B0=(e,t,r,a,i)=>{e.box(t-.1,r-.08,a-.12,0,r/2,0,2904614,{tile:"leaf"});let o=[t*r,t*r,t*a,a*r,a*r],s=o.reduce((n,l)=>n+l);for(let n=0;n<i;n++){let l=e.r()*s,h=0;for(;l>o[h]&&h<4;)l-=o[h++];let d=e.r()-.5,c=e.r(),u=h<2?[d*t,c*r,(h?1:-1)*a*.44]:h===2?[d*t,r-.05,(c-.5)*a]:[(h===3?1:-1)*t*.48,c*r,d*a],f=h<2?[0,.5,h?1:-1]:h===2?[e.r()-.5,.45,e.r()-.5]:[h===3?1:-1,.5,0],m=e.r()*ze,g=h<2?[Math.cos(m),Math.sin(m),f[2]*.35]:h===2?[Math.cos(m),.4,Math.sin(m)]:[f[0]*.35,Math.sin(m),Math.cos(m)],b=[g[1]*f[2]-g[2]*f[1],g[2]*f[0]-g[0]*f[2],g[0]*f[1]-g[1]*f[0]],v=H(5214010,.72+e.r()*.62);e.blade(u,g,b,.19,.15,H(v,.85),v)}},Sa=(e,t,r,a=14)=>e.lathe(0,t,0,[[r,0],[0,.01]],a,(i,o)=>o%2?5814488:6998244,{glow:.3});function sn(e,t){for(let[i,o,s,n,,l]of t){let h=C0(n,s,.45),d=i==="cinder"||i==="dusk"?10129568:14734524,c=(u,f,m,g,b,v={})=>e(`${i}_${u}`,`${o} ${f}`,v.cat??"Timber",m,[[l,g],...v.more??[]],b,{desc:`${o} framing.`,...v});c("slope","sloped wall",[2,2,.25],2,u=>{Ma(u,[[-1,0],[1,0],[1,2]],.06,d),u.box(.2,2,.24,.9,1,0,h),u.box(2,.2,.24,0,.1,0,h),u.box(2.74,.2,.26,.02,.92,0,h,{rz:.785}),u.box(.14,1.05,.2,.1,.55,0,h),u.box(.8,.13,.2,.45,1,0,h)},{solid:to,desc:"Closes the end of a pitched roof. Set two back to back."}),c("halffloor","half floor",[1,.25,2],1,u=>{for(let f=0;f<2;f++)u.box(.48,.12,1.98,-.25+f*.5,.19,0,H(s,.88+u.r()*.24));for(let f of[-.7,.7])u.box(1,.13,.2,0,.065,f,h)},{desc:"Half the width of a floor, for a ledge or a landing."}),c("band","band",[2,.25,.25],1,u=>{u.box(2,.25,.27,0,.125,0,h);for(let f of[-.75,0,.75])u.box(.14,.14,.33,f,.125,0,s)},{desc:"Lies between the walls of two storeys where there is no floor to do it, as beside a stair."}),c("steep","steep stairs",[2,2.5,2],4,u=>O0(u,s,h),{solid:an,desc:"Climb a whole storey through a hole the size of one floor. Ordinary stairs need two."}),c("attic","attic wall",[2,2,.25],4,u=>{for(let f of[-.9,.9])u.box(.2,2,.25,f,1,0,h);for(let f of[.1,1.9])u.box(1.62,.2,.24,0,f,0,h);u.box(1.6,1.62,.12,0,1,0,d,{edge:1.03}),on(u,1,.46,h,.1,.075);for(let f of[-1,1])for(let m of[-1,1])u.box(.1,.42,.18,f*.62,1+m*.6,0,h,{rz:f*m*.785})},{solid:[[-1,0,-.125,1,2,.125]],desc:"A round window under the roof."}),c("trellis","trellis",[2,2.5,.25],2,u=>{for(let f of[-.92,.92])u.box(.12,2.5,.12,f,1.25,0,h);for(let f=-3;f<5;f++)for(let m of[-1,1]){let g=f*.45-.2;Math.abs(g)<.95&&u.box(.05,2.3,.04,g*.9,1.25,m*.03,s,{rz:m*.3})}for(let f of[.06,2.44])u.box(1.9,.12,.14,0,f,0,h);U0(u,0,.05,-.08,1.8,2.3,.14,46,5212730,15769792)},{solid:[[-1,0,-.125,1,2.5,.125]],more:[["fiber",6]],desc:"Climbing roses on a lattice."}),c("bench","bench",[2,1,.75],2,u=>{for(let f of[-.75,.75])u.box(.12,.46,.5,f,.23,0,h),u.box(.1,.62,.1,f,.74,.24,h,{rx:.14});for(let f of[-.18,0,.18])u.box(1.9,.07,.16,0,.49,f,H(s,.9+u.r()*.2));for(let f of[.68,.9])u.box(1.9,.14,.06,0,f,.25+f*.04,s,{rx:.14})},{cat:"Furniture",use:"seat",comfort:1,solid:[[-1,0,-.25,1,.5,.25]]})}for(let[i,o,s,n]of N0){let l=(h,d,c,u,f,m={})=>e(`${i}_${h}`,`${o} ${d}`,"Masonry",c,[[n,u],...m.more??[]],f,{hp:300,desc:`${o} masonry. Hard to break.`,...m});l("slope","sloped wall",[2,2,.25],3,h=>{Ma(h,[[-1,0],[1,0],[1,2]],.09,H(s,.6)),rn(h,2,2,.24,s,(d,c)=>c<d+.86),h.box(2.76,.18,.34,.01,.97,0,H(s,1.1),{rz:.785})},{solid:to,desc:"Closes the end of a pitched roof. Set two back to back."}),l("halffloor","half floor",[1,.25,2],2,h=>{h.box(1,.13,2,0,.065,0,H(s,.7));for(let d=0;d<2;d++)for(let c=0;c<4;c++)h.box(.48,.12,.48,-.25+d*.5,.19,-.75+c*.5,H(s,.86+h.r()*.26))},{desc:"Half the width of a floor, for a ledge or a landing."}),l("band","course",[2,.25,.25],1,h=>{for(let d=0;d<5;d++)h.box(.38,.23,.26+h.r()*.03,-.8+d*.4,.125,0,H(s,.8+h.r()*.24))},{desc:"Lies between the walls of two storeys where there is no floor to do it, as beside a stair."}),l("steep","steep steps",[2,2.5,2],6,h=>{for(let d=0;d<10;d++){let c=(d+1)*.25,u=.75-d*.165,f=Math.min(c,.75);for(let m=0;m<3;m++)h.box(.64,f,.32,-.67+m*.67,c-f/2,u-.12,H(s,.85+h.r()*.28))}},{solid:an,desc:"Climb a whole storey through a hole the size of one floor. Ordinary steps need two."}),l("attic","rose window",[2,2,.25],5,h=>{rn(h,2,2,.25,s,(d,c)=>Math.hypot(d,c-1)>.66,.34);for(let d of[-1,1])for(let c=0;c<12;c++){let u=c/12*ze,f=(c+1)/12*ze,m=b=>[Math.cos(b)/Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b))),1+Math.sin(b)/Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b)))],g=[[Math.cos(u)*.6,1+Math.sin(u)*.6],m(u),m(f),[Math.cos(f)*.6,1+Math.sin(f)*.6]].map(([b,v])=>[b,v,d*.09]);h.face(d>0?g:g.reverse(),H(s,.6))}on(h,1,.6,H(s,1.12),.14)},{solid:[[-1,0,-.125,1,2,.125]],more:[["glass",2]]}),l("chimney","chimney",[1,2.5,1],4,h=>{for(let d=0;d<7;d++)for(let[c,u,f]of[[.36,0,1],[-.36,0,1],[0,.36,0],[0,-.36,0]]){let m=(d%2?.11:-.11)*(f?1:-1);h.box(f?.2:.68,.29,f?.68:.2,c+(f?0:m*.4),.16+d*.31,u+(f?m*.4:0),H(s,.84+h.r()*.3))}h.box(.5,2.1,.5,0,1.05,0,2762274);for(let[d,c,u]of[[1,2.22,.16],[.86,2.36,.14]])for(let f of[-1,1])h.box(d,u,.22,0,c,f*(d/2-.11),H(s,1.08)),h.box(.22,u,d-.44,f*(d/2-.11),c,0,H(s,1.02))},{solid:[[-.5,0,-.5,.5,2.5,.5]],smoke:2.6,desc:"Smokes by itself, day and night."})}for(let[i,o,s,n,l]of D0){let h=(d,c,u,f,m,g={})=>e(`${i}_${d}`,`${o} ${c}`,"Roofs",u,[["b_wood",f],[n,l*(g.x??1)]],m,g);h("spire","spire",[4,5,4],12,d=>{let f=m=>2.2*Math.pow(1-m/4.4,1.18);for(let m=0;m<4;m++){d.at(0,0,0,0,m*Math.PI/2,0);for(let g=0;g<13;g++){let b=g*4.4/13,v=(g+1)*4.4/13,M=f(b),E=f(v);d.face([[-M,b,M],[M,b,M],[E,v,E],[-E,v,E]],H(s,.7));let R=Math.max(1,Math.round(M*2/.36));for(let O=0;O<R;O++)d.box(M*2/R*.95,.4,.07,-M+M*2/R*(O+.5),(b+v)/2+.02,(M+E)/2+.05,H(s,.82+d.r()*.36),{rx:-Math.atan2(M-E,v-b)})}d.box(4.5,.2,.2,0,0,2.18,6965804),d.pop()}d.lathe(0,4.4-.25,0,[[.14,0],[.09,.3],[.17,.42],[.05,.56],[.03,1],[0,1.05]],8,()=>ar),d.face([[.03,4.4+.75,0],[.55,4.4+.66,.05],[.03,4.4+.45,0]],H(s,1.4)),d.face([[.03,4.4+.45,0],[.55,4.4+.66,.05],[.03,4.4+.75,0]],H(s,1.4))},{x:3,solid:Array.from({length:8},(d,c)=>{let u=Math.max(.25,Math.round((2-c*.27)*4)/4);return[-u,c*.5,-u,u,c*.5+.5,u]}),desc:"A steep pointed roof for a tower four metres square."}),h("dormer","dormer",[2,2,2],5,d=>{d.box(2,.1,2.75,0,1,0,5913124,{rx:.785});for(let c=0;c<9;c++)P0(d,.14+c*.235,.98-c*.235,2.04,.7,s,c%2?.05:0);for(let c of[-.95,.95])d.box(.12,.2,2.8,c,1.08,0,8014378,{rx:.785});d.box(1.1,1,1.1,0,1.05,.15,14734524);for(let c of[-.55,.55])d.box(.12,1.06,.12,c,1.05,.7,6965804);for(let c of[.55,1.55])d.box(1.2,.12,.12,0,c,.7,6965804);d.box(.66,.66,.04,0,1.06,.71,16763e3,{glow:.8}),d.box(.05,.7,.07,0,1.06,.72,6965804),d.box(.7,.05,.07,0,1.06,.72,6965804);for(let c of[-1,1])for(let u=0;u<3;u++)for(let f=0;f<4;f++)d.box(.36,.06,.38,c*(.66-u*.24),1.66+u*.19,.72-f*.36,H(s,.82+d.r()*.36),{rz:-c*.67});Ma(d,[[-.62,1.6],[.62,1.6],[0,2.12]],0,14734524),d.at(0,0,.7),Ma(d,[[-.62,1.6],[.62,1.6],[0,2.12]],.02,14734524),d.pop()},{x:2,solid:Array.from({length:8},(d,c)=>[-1,c*.25,1-(c+1)*.25,1,c*.25+.25,1-c*.25]),desc:"A roof with a window to look out of."})}for(let[i,o,s]of[["crimson","Crimson",12071482],["blue","Blue",3107e3],["gold","Gold",14457384],["forest","Forest",4161346],["violet","Violet",8014e3],["teal","Teal",2791054]])e(`awning_${i}`,`${o} awning`,"Garden",[2,1,1.5],[["cloth",2],["stick",2]],n=>{for(let l=0;l<6;l++){let h=-.833+l*.333,d=l%2?16051420:s;for(let c of[1,-1]){let u=[[h-.166,.96,.72-(c<0,0)],[h+.166,.96,.72],[h+.166,.34,-.7],[h-.166,.34,-.7]].map(([f,m,g])=>[f,m+c*.012,g]);n.face(c>0?u:u.reverse(),d,{edge:1.04,tile:"weave"})}n.box(.32,.2,.03,h,.26,-.71,H(d,.94),{top:1.1,tile:"weave"})}n.box(2,.07,.07,0,.36,-.68,6965804),n.box(2,.1,.1,0,.94,.7,6965804);for(let l of[-.94,.94])n.box(.06,.06,1.05,l,.46,.12,6965804,{rx:.55})},{solid:[],station:"hand",desc:"Shade for a doorway or a market stall. Its high side goes against the wall."});let r="Garden",a=(i,o,s,n,l,h,d={})=>e(i,o,r,s,n,h,{station:"hand",desc:l,...d});a("hedge","Hedge",[2,1.25,.75],[["leaves",12],["stick",2]],"Clipped, and nobody has to clip it.",i=>B0(i,2,1.18,.7,330)),a("hedge_ball","Clipped bush",[1,1.5,1],[["leaves",10],["stick",1]],"A round one for the corners.",i=>{i.box(.12,.4,.12,0,.2,0,5913124),i.rock(0,.86,0,.44,.48,.44,3103274,{chip:.06});for(let o=0;o<80;o++){let s=i.r()*ze,n=i.r()*3-1.4,l=Math.cos(s)*Math.cos(n)*.44,h=.86+Math.sin(n)*.46,d=Math.sin(s)*Math.cos(n)*.44;i.blade([l,h,d],[Math.cos(s),.6,Math.sin(s)],[Math.sin(s),0,-Math.cos(s)],.17,.13,3828268,H(5937730,.8+i.r()*.5))}}),a("flowerbed","Flower bed",[2,.75,1],[["b_stone",2],["fiber",6]],"Always something in flower.",i=>{for(let s of[-.44,.44])for(let n=0;n<6;n++)i.box(.31,.26+i.r()*.05,.14,-.83+n*.333,.12,s,H(9078416,.85+i.r()*.3));for(let s of[-.94,.94])for(let n=0;n<3;n++)i.box(.14,.26,.26,s,.12,-.28+n*.28,H(9078416,.85+i.r()*.3));i.box(1.8,.16,.8,0,.14,0,4863008);let o=[15751800,16765008,12090096,16052479,16747072];for(let s=0;s<46;s++){let n=(i.r()-.5)*1.7,l=(i.r()-.5)*.7,h=.2+i.r()*.26;i.box(.02,h,.02,n,.2+h/2,l,4880948);for(let d=0;d<4;d++){let c=d*1.571+s;i.blade([n,.2+h,l],[Math.cos(c),.7,Math.sin(c)],[Math.sin(c),0,-Math.cos(c)],.09,.07,o[s%5],H(o[s%5],1.25))}i.blade([n,.2,l],[Math.cos(s),.8,Math.sin(s)],[Math.sin(s),0,-Math.cos(s)],.2,.06,4157488,5937728)}},{solid:[[-1,0,-.5,1,.25,.5]]}),a("fountain","Fountain",[4,3,4],[["b_stone",24],["iron_ingot",2]],"Three basins, and water that never stops.",i=>{i.lathe(0,0,0,[[2,0],[2,.5],[1.94,.6],[1.7,.6],[1.66,.3],[0,.3]],16,(s,n)=>H(11577504,.88+(n+s)%3*.09)),Sa(i,.46,1.68,16),i.lathe(0,.3,0,[[.4,0],[.24,.3],[.2,.9],[.3,1.1],[.95,1.3],[1,1.42],[.86,1.42],[0,1.3]],12,(s,n)=>H(11577504,.94+n%2*.1)),i.at(0,0,0),Sa(i,1.68,.86,12),i.pop(),i.lathe(0,1.6,0,[[.16,0],[.12,.55],[.42,.72],[.45,.8],[0,.76]],10,()=>H(11577504,1.08)),Sa(i,2.38,.38,10);for(let s=0;s<8;s++){let n=s/8*ze;i.tube([[Math.cos(n)*.9,1.72,Math.sin(n)*.9],[Math.cos(n)*1.16,1.5,Math.sin(n)*1.16],[Math.cos(n)*1.28,.48,Math.sin(n)*1.28]],l=>[.05+l*.02,.05+l*.02],5,()=>11068660,{glow:.45})}i.tube([[0,2.36,0],[0,2.9,0]],()=>[.06,.06],5,()=>13168890,{glow:.6})},{station:"workbench",comfort:2,solid:[[-2,0,-1,2,.5,1],[-1,0,-2,1,.5,2],[-1.5,0,-1.5,1.5,.5,1.5],[-.25,.5,-.25,.25,2.25,.25]]}),a("statue_wolf","Wolf statue",[1.5,2.75,1.5],[["b_stone",14],["gold_ingot",1]],"Watches the gate.",i=>{let s=H(11052200,1.06);i.box(1.4,.3,1.4,0,.15,0,H(11052200,.8)),i.box(1.15,.6,1.15,0,.6,0,11052200),i.box(1.3,.14,1.3,0,.96,0,H(11052200,1.1)),i.box(.6,.24,.05,0,.62,-.6,ar),i.tube([[0,1.3,.34],[0,1.6,.12],[0,2,-.12],[0,2.22,-.2]],n=>[[.3,.3,.24,.18][n],[.28,.32,.24,.18][n]],8,()=>s),i.tube([[0,2.3,-.12],[0,2.32,-.34],[0,2.24,-.64]],n=>[[.2,.17,.07][n],[.19,.15,.07][n]],7,()=>s);for(let n of[-.12,.12])i.spike([n,2.42,-.14],[n,1,.05],.13,.28,s),i.box(.15,.95,.17,n*1.25,1.44,-.26,s),i.box(.18,.12,.28,n*1.25,1.08,-.32,s),i.rock(n*2,1.24,.24,.16,.24,.3,s),i.rock(n*.75,2.36,-.47,.03,.03,.03,9102591,{glow:1.4});i.tube([[0,1.2,.5],[.3,1.1,.5],[.42,1.12,.2]],n=>[.1-n*.02,.1-n*.02],6,()=>s)},{station:"workbench",comfort:1,solid:[[-.75,0,-.75,.75,1,.75],[-.25,1,-.5,.25,2.5,.5]]}),a("statue_dragon","Dragon statue",[2.5,4,2.5],[["b_stone",30],["gold_ingot",3],["ruby_shard",2]],"Wings half open, as if it had just heard something.",i=>{let s=H(9344160,1.05),n=(l,h)=>[l[0]+h[0],l[1]+h[1],l[2]+h[2]];i.box(2.3,.35,2.3,0,.17,0,H(9344160,.78)),i.box(1.9,.7,1.9,0,.7,0,9344160),i.box(2.1,.16,2.1,0,1.13,0,H(9344160,1.12)),i.tube([[0,1.55,.75],[0,1.75,.35],[0,2.05,-.1],[0,2.6,-.4],[0,3.1,-.35],[0,3.35,-.55]],l=>{let h=[.3,.46,.42,.25,.18,.15][l];return[h,h]},8,()=>s),i.tube([[0,3.42,-.45],[0,3.4,-.75],[0,3.26,-1.12]],l=>[[.18,.16,.07][l],[.16,.13,.06][l]],7,()=>s);for(let l of[-1,1]){i.spike([l*.1,3.5,-.42],[l*.35,.7,.7],.1,.5,15260864),i.rock(l*.1,3.46,-.72,.035,.035,.035,16738874,{glow:1.8});for(let c of[-.25,.42])i.tube([[l*.3,1.9,c],[l*.48,1.6,c-.12],[l*.42,1.24,c-.08]],u=>[.16-u*.03,.16-u*.03],6,()=>s),i.box(.26,.1,.36,l*.42,1.25,c-.18,s);let h=[l*.28,2.35,.1],d=[[l*.95,3.7,.3],[l*1.25,3.05,.65],[l*1.05,2.3,.95],[l*.5,1.9,.8]];for(let c=0;c<3;c++)for(let u of[[h,d[c],d[c+1]],[h,d[c+1],d[c]]])i.face(u,H(9344160,.92+c*.07));for(let c of d.slice(0,3))i.tube([h,n(c,[0,.03,0])],u=>[.07-u*.04,.07-u*.04],5,()=>s)}i.tube([[0,1.5,.85],[.6,1.3,1],[1,1.28,.5],[.95,1.3,-.1]],l=>[.18-l*.045,.18-l*.045],6,()=>s);for(let l=0;l<6;l++)i.spike([0,2.42+l*.16-(l<2?.3:0),.02-l*.03+(l<2?.2:0)],[0,.8,.8],.09,.2,15260864)},{station:"workbench",comfort:3,solid:[[-1.25,0,-1.25,1.25,1.25,1.25],[-.5,1.25,-.5,.5,3.5,.75]]}),a("garden_arch","Rose arch",[2.5,3,.75],[["stick",8],["fiber",10]],"Walk under it slowly.",i=>{let o=(s,n)=>[Math.cos(s)*1.08,1.7+Math.sin(s)*1.08,n];for(let s of[-.26,.26]){for(let n of[-1.08,1.08])i.box(.08,1.75,.08,n,.87,s,15261904);for(let n=0;n<9;n++){let l=(n+.5)/9*Math.PI,h=o(l,s);i.box(.4,.07,.07,h[0],h[1],s,15261904,{rz:l+Math.PI/2})}}for(let s=0;s<6;s++)for(let n of[-1.08,1.08])i.box(.05,.05,.5,n,.25+s*.28,0,15261904);for(let s=1;s<9;s++){let n=o(s/9*Math.PI,0);i.box(.05,.05,.5,n[0],n[1],0,15261904)}for(let s=0;s<120;s++){let n=i.r()*5,l=(i.r()-.5)*.6,h=n<1.7?[-1.08,n,l]:n>3.3?[1.08,5-n,l]:o(Math.PI-(n-1.7)/1.6*Math.PI,l),d=i.r()*ze;i.blade(h,[Math.cos(d),.3+i.r()*.6,Math.sin(d)],[Math.sin(d),0,-Math.cos(d)],.2,.14,3828268,H(5937730,.8+i.r()*.5)),s%3===0&&i.rock(h[0]*1.03,h[1]+.05,h[2],.08,.07,.08,[15755914,16302288,16773360][s%9/3],{chip:.2})}},{solid:[[-1.25,0,-.25,-1,2,.25],[1,0,-.25,1.25,2,.25]]}),a("bunting","Bunting",[4,1,.25],[["cloth",1],["rope",1]],"Hang it between two posts. Every day is a feast day.",i=>{let o=[14172232,15773744,4164304,5810264,11559112],s=n=>.86-.42*(1-(n/2)**2);for(let n=0;n<16;n++){let l=-2+n*.25,h=l+.25;i.tube([[l,s(l),0],[h,s(h),0]],()=>[.02,.02],4,()=>15260864)}for(let n=0;n<11;n++){let l=-1.8+n*.36,h=[[l-.14,s(l-.14),0],[l,s(l)-.34,.02],[l+.14,s(l+.14),0]];i.face(h,o[n%5],{tile:"weave"}),i.face([...h].reverse(),o[n%5],{tile:"weave"})}},{solid:[],floats:!0}),a("string_lights","String of lights",[4,1,.25],[["rope",1],["glowdust",2]],"Hang it between two posts.",i=>{let o=n=>.86-.42*(1-(n/2)**2),s=[16765040,16747114,9101567,13148415];for(let n=0;n<16;n++){let l=-2+n*.25;i.tube([[l,o(l),0],[l+.25,o(l+.25),0]],()=>[.018,.018],4,()=>3814444)}for(let n=0;n<9;n++){let l=-1.7+n*.425;i.rock(l,o(l)-.13,0,.08,.1,.08,s[n%4],{glow:1.7,chip:.05})}},{solid:[],floats:!0,light:[16760944,16,.6]}),a("flagpole","Flagpole",[.5,6,.5],[["log_oak",2],["cloth",2]],"So people can find you.",i=>{i.box(.46,.3,.46,0,.15,0,9078416),i.lathe(0,.3,0,[[.09,0],[.05,5.5],[0,5.52]],7,()=>14209216),i.rock(0,5.9,0,.1,.1,.1,ar);for(let o=0;o<5;o++){let s=.06+o*.3,n=h=>Math.sin(h*3.4)*.12,l=[[s,5.7,n(s)],[s,4.75,n(s)],[s+.3,4.75,n(s+.3)],[s+.3,5.7,n(s+.3)]];for(let h of[1,-1])i.face(h>0?l:[...l].reverse(),o%2?15787208:12071482,{edge:1.04,tile:"weave"})}},{solid:[[-.25,0,-.25,.25,5.75,.25]]}),a("sign_hanging","Hanging sign",[1,1.25,.25],[["b_wood",2],["iron_ingot",1]],"For an inn, a shop, or a joke.",i=>{i.box(.9,.08,.08,.05,1.12,0,Dr),i.box(.08,.5,.08,.46,.95,0,Dr),i.box(.05,.5,.05,.25,.96,0,Dr,{rz:-.85});for(let o of[-.3,.14])i.box(.03,.2,.03,o,1,0,Dr);i.box(.72,.56,.08,-.08,.62,0,8014378),i.box(.62,.46,.1,-.08,.62,0,15258784);for(let o of[-.06,.06])i.box(.2,.22,.02,-.12,.6,o,9067050),i.box(.2,.07,.03,-.12,.74,o,16774368),i.box(.05,.13,.02,.02,.6,o,9067050)},{solid:[],floats:!0}),a("fruit_crates","Fruit crates",[1.5,1,1],[["b_wood",3],["berries",6]],"Fresh this morning.",i=>{[[-.36,0,-.1,14168122],[.36,0,-.1,15769648],[0,.42,.16,7909440]].forEach(([o,s,n,l],h)=>{for(let d of[-.29,.29])i.box(.64,.34,.05,o,s+.2,n+d,H(11041352,.9+h*.08)),i.box(.05,.34,.6,o+d,s+.2,n,11041352);i.box(.6,.05,.6,o,s+.06,n,8016944);for(let d=0;d<16;d++)i.rock(o+(d%4-1.5)*.14,s+.34+i.r()*.05,n+(Math.floor(d/4)-1.5)*.14,.085,.08,.085,H(l,.85+i.r()*.35),{chip:.08})})},{solid:[[-.75,0,-.5,.75,.5,.5]]}),a("scarecrow","Scarecrow",[1.5,2.25,.5],[["fiber",12],["stick",4],["cloth",1]],"The birds are not sure about it. Neither are you.",i=>{i.box(.09,2,.09,0,1,0,6965804),i.box(1.4,.08,.08,0,1.36,0,6965804),i.box(.5,.62,.26,0,1.18,0,4876954,{top:1.15,tile:"weave"});for(let o of[-1,1]){i.box(.5,.2,.2,o*.42,1.36,0,4876954,{tile:"weave"});for(let s=0;s<7;s++)i.blade([o*.66,1.36,0],[o,i.r()-.5,i.r()-.5],[0,1,0],.26,.04,13148224,15255656)}for(let o=0;o<14;o++)i.blade([(i.r()-.5)*.4,.88,0],[i.r()-.5,-1,i.r()-.5],[1,0,0],.3,.05,13148224,15255656);i.rock(0,1.78,0,.21,.23,.2,14729344,{chip:.08});for(let o of[-.08,.08])i.box(.05,.05,.02,o,1.82,-.2,2760728);i.box(.16,.02,.02,0,1.7,-.2,2760728),i.lathe(0,1.92,0,[[.4,0],[.38,.04],[.2,.06],[.16,.28],[0,.32]],9,()=>12094010)},{solid:[[-.25,0,-.25,.25,2,.25]]}),a("birdbath","Bird bath",[1,1.25,1],[["b_stone",5]],"Somebody has to think of the birds.",i=>{i.lathe(0,0,0,[[.36,0],[.32,.12],[.14,.2],[.12,.72],[.22,.84],[.48,.96],[.5,1.06],[.42,1.06],[0,.96]],11,(o,s)=>H(12103848,.9+(o+s)%3*.08)),Sa(i,1.02,.42,11),i.rock(.42,1.18,0,.09,.08,.07,4885200),i.rock(.35,1.25,0,.055,.055,.05,4885200),i.spike([.3,1.25,0],[-1,0,0],.03,.07,15769648)}),a("glass_wall","Glass wall",[2,2.5,.25],[["glass",4],["iron_ingot",1]],"Light, and no draught.",i=>{for(let o of[-.96,0,.96])i.box(.08,2.5,.1,o,1.25,0,15265e3);for(let o of[.05,.86,1.68,2.45])i.box(2,.08,.1,0,o,0,15265e3);i.box(1.86,2.36,.02,0,1.25,0,eo,{glow:.22,tile:"glass"})},{station:"workbench",solid:[[-1,0,-.125,1,2.5,.125]]}),a("glass_roof","Glass roof",[2,2,2],[["glass",5],["iron_ingot",1]],"For a hothouse. Slopes upward away from you.",i=>{i.box(1.92,.03,2.7,0,1,0,eo,{rx:.785,glow:.22,tile:"glass"});for(let o of[-.96,-.32,.32,.96])i.box(.07,.1,2.8,o,1,0,15265e3,{rx:.785});for(let o of[.04,1,1.96])i.box(2,.08,.08,0,o,1-o,15265e3)},{station:"workbench",solid:Array.from({length:8},(i,o)=>[-1,o*.25,1-(o+1)*.25,1,o*.25+.25,1-o*.25])}),a("glass_slope","Sloped glass",[2,2,.25],[["glass",3],["iron_ingot",1]],"Closes the end of a glass roof.",i=>{Ma(i,[[-1,0],[1,0],[1,2]],.01,eo,{glow:.22,tile:"glass"}),i.box(.08,2,.1,.96,1,0,15265e3),i.box(2,.08,.1,0,.04,0,15265e3),i.box(2.8,.08,.1,0,.98,0,15265e3,{rz:.785}),i.box(.07,1,.08,0,.5,0,15265e3)},{station:"workbench",solid:to}),a("windmill_sails","Windmill sails",[6.5,6.5,1],[["b_wood",16],["cloth",8],["gear",1]],"They turn. Hang them on the front of something tall.",i=>{i.at(0,3.25,0),i.tube([[0,0,-.45],[0,0,.5]],()=>[.17,.17],8,()=>6965804),i.rock(0,0,-.46,.24,.24,.16,ar);for(let o=0;o<4;o++){i.at(0,0,-.26,0,0,o*Math.PI/2+.3),i.box(.13,3.2,.1,0,1.6,0,8016432);for(let s=0;s<6;s++)i.box(.95,.05,.05,.45,.75+s*.47,0,9069112);i.box(.05,2.45,.05,.9,1.92,0,9069112);for(let s of[1,-1]){let n=[[.08,.72,.04],[.88,.72,.1],[.88,3.1,.1],[.08,3.1,.04]];i.face(s>0?n:n.reverse(),o%2?15787728:14996660,{edge:1.03,tile:"weave"})}i.pop()}i.pop()},{station:"workbench",solid:[],floats:!0,spin:[3.25,.55]}),a("waterwheel","Water wheel",[4.5,4.5,1.25],[["b_wood",20],["gear",1]],"It turns, with or without a stream.",i=>{i.at(0,2.25,0),i.tube([[0,0,-.62],[0,0,.62]],()=>[.17,.17],8,()=>4863008);for(let o of[-.42,.42])for(let s=0;s<16;s++){let n=s/16*ze;i.box(.86,.2,.1,Math.cos(n)*2,Math.sin(n)*2,o,H(8016432,.9+s%2*.2),{rz:n+Math.PI/2}),s%2===0&&i.box(1.95,.1,.08,Math.cos(n)*1,Math.sin(n)*1,o,6965804,{rz:n})}for(let o=0;o<16;o++){let s=o/16*ze;i.box(.5,.05,.8,Math.cos(s)*1.98,Math.sin(s)*1.98,0,9069112,{rz:s})}i.pop()},{station:"workbench",solid:[],floats:!0,spin:[2.25,-.5]}),a("sundial","Sundial",[1,1.25,1],[["b_stone",4],["bronze_ingot",1]],"Right twice a day, at least when it is cloudy.",i=>{i.lathe(0,0,0,[[.4,0],[.36,.14],[.2,.24],[.18,.8],[.44,.94],[.44,1.02],[0,1.02]],10,()=>11577500),i.lathe(0,1.02,0,[[.38,0],[.38,.03],[0,.03]],14,()=>10121272);let o=[[0,1.05,.24],[0,1.05,-.2],[0,1.34,-.2]];i.face(o,ar),i.face([...o].reverse(),ar);for(let s=0;s<12;s++){let n=s/12*ze;i.box(.07,.01,.02,Math.cos(n)*.3,1.06,Math.sin(n)*.3,3811864,{ry:-n})}}),a("telescope","Telescope",[1.25,1.75,1.25],[["bronze_ingot",3],["glass",2],["stick",3]],"For looking at other people\u2019s towers.",i=>{for(let o=0;o<3;o++){let s=o*2.094;i.tube([[Math.cos(s)*.5,0,Math.sin(s)*.5],[0,1.05,0]],()=>[.035,.035],5,()=>6965804)}i.at(0,1.18,0,.42,.3,0),i.lathe(0,0,0,[[.09,0],[0,.05]],6,()=>ar);for(let[o,s,n]of[[.35,.08,.4],[-.05,.11,.5],[-.5,.14,.45]])i.tube([[0,.12,o+n/2],[0,.12,o-n/2]],()=>[s,s],9,()=>12089908);i.tube([[0,.12,-.7],[0,.12,-.74]],()=>[.16,.16],9,()=>ar),i.pop()}),a("well_roofed","Roofed well",[2,3,2],[["b_stone",12],["b_wood",8],["rope",1]],"Deep, cold and good. Drop nothing down it.",i=>{for(let o=0;o<3;o++)for(let s=0;s<12;s++){let n=(s+o*.5)/12*ze;i.box(.46,.27,.24,Math.cos(n)*.8,.14+o*.28,Math.sin(n)*.8,H(9078416,.84+i.r()*.3),{ry:-n+Math.PI/2})}Sa(i,.55,.7,12);for(let o of[-.86,.86])i.box(.14,2.1,.14,o,1.1,0,6965804);i.tube([[-.9,1.6,0],[.9,1.6,0]],()=>[.09,.09],7,()=>8016432),i.box(.04,.6,.04,0,1.3,0,14207136),i.lathe(0,.82,0,[[.13,0],[.17,.26],[.14,.26],[0,.05]],8,()=>9067054),i.at(0,0,0,0,Math.PI/2,0);for(let o of[-1,1])for(let s=0;s<4;s++)for(let n=0;n<7;n++)i.box(.3,.06,.38,-.95+n*.317,2.1+s*.2,o*(.86-s*.25),H(10107446,.82+i.r()*.36),{rx:o*.72});i.pop()},{station:"workbench",use:"cauldron",solid:[[-1,0,-1,1,.75,1]]}),a("dock_post","Mooring post",[.5,1.5,.5],[["log_oak",1],["rope",1]],"With a lamp, for whoever is late.",i=>{i.lathe(0,0,0,[[.17,0],[.15,1.1],[.18,1.14],[0,1.2]],8,(o,s)=>H(6967348,.85+s%3*.12));for(let o of[.62,.7,.78])i.lathe(0,o,0,[[.18,0],[.21,.035],[.18,.07]],9,()=>14205072);F0(i,0,1.2,0,.2)},{light:[16758888,12,1.3]}),a("crystal_garden","Crystal garden",[2,2,2],[["crystal_shard",6],["amethyst_shard",4],["b_stone",4]],"It hums at night.",i=>{for(let o=0;o<12;o++){let s=o/12*ze;i.rock(Math.cos(s)*.86,.1,Math.sin(s)*.86,.2,.16,.18,H(8025736,.85+i.r()*.3))}i.lathe(0,0,0,[[.85,0],[.8,.12],[0,.18]],12,()=>4864602),[[0,0,1.7,.24,12094207],[.35,.2,1.1,.17,9101567],[-.4,.15,1.25,.17,16751328],[.1,-.45,.85,.14,9109456],[-.2,.48,.7,.12,12094207],[.55,-.25,.6,.11,16751328],[-.55,-.3,.75,.12,9101567]].forEach(([o,s,n,l,h])=>i.crystal([o,.05,s],[o*.5,1,s*.5],n,l,h,{glow:1.1}))},{station:"workbench",comfort:2,light:[12099839,20,1.2],solid:[[-.75,0,-.75,.75,1,.75]]})}var I=(e,t,r,a,i,o,s,n,l,h,d,c,u,f={})=>({id:e,name:t,r,in:a.split(" "),deep:i.map(m=>Math.floor(Lr(m))),kg:o,hard:s,pay:n,kin:l,way:h,look:d,text:c,note:u,...f}),N=(e,t,r,a,i={})=>({shape:e,a:t,b:r,c:a,...i});var Ea=e=>({least:{player:40,pet:60,boat:150},likes:["player","boat","pet"],sight:26,reach:2.2,speed:6,damage:12,hull:20,rest:5,warn:2.4,temper:.5,hp:90,...e}),Ka=[I("mudminnow","Button Minnow",0,"pond river mire",[.4,6],[.02,.12],1,4,"silver","dart",N("slim",10127962,15260848,13150304),"No longer than a finger and always in a crowd.","Children catch these with a hat."),I("dapplecarp","Dapple Carp",0,"pond lake",[.5,9],[.6,5],2,8,"mud","steady",N("round",12089400,15784096,14192712,{marks:"spots",mark:6961692}),"Round, slow and very fond of bread.","It will take the same bait twice in one afternoon."),I("greenfin","Greenfin Perch",0,"pond lake river",[.5,10],[.2,1.6],2,7,"hunter","dart",N("round",5933626,14737584,14187056,{marks:"bars",mark:3033636,dorsal:"spiny"}),"Striped like the reeds it waits in.","Always looks as if it has been told off."),I("lilyback","Lilyback",1,"pond mire",[.4,5],[.4,2.4],3,16,"mud","circle",N("flat",4880970,15782104,15769784,{marks:"spots",mark:16040144}),"A flower seems to grow on its back. It is part of the fish.","Seen from above, a pond may have fewer lilies than you think."),I("kettle","Copper Kettle",2,"pond",[.6,5],[1.5,7],4,46,"mud","thrash",N("round",13134384,16042112,15765576,{shine:1}),"It hums when it is cross, just below hearing.","Old anglers tap the boat and listen for one tapping back."),I("wishkoi","Wishkoi",3,"pond",[.6,5],[2,9],5,150,"glim","circle",N("round",16052456,16777215,16742992,{marks:"patch",mark:15751732,tail:"veil"}),"White with one red mark, and no two marks alike.","If the mark looks like something, you are meant to say what.",{when:{day:1}}),I("pondmoon","Moon in the Pond",4,"pond",[.6,5],[3,12],6,420,"glim","dive",N("flat",15265023,16777215,12110079,{glow:.8,tail:"veil"}),"On still nights there are two moons in the water. One of them is this.","The other one is harder to land.",{when:{night:1}}),I("riverdace","Quickdace",0,"river",[.4,6],[.1,.7],2,6,"silver","dart",N("slim",8033440,15791348,11583680),"Never in the same place as its shadow.","Cast ahead of it, not at it."),I("brindle","Brindle Trout",0,"river lake",[.5,12],[.4,3],3,9,"silver","leap",N("slim",9072704,16049336,14196816,{marks:"spots",mark:5909532}),"It jumps for flies, and sometimes for joy.","Lower the rod when it leaps and it stays on.",{jumps:1}),I("rosescale","Rosescale Salmon",1,"river coast",[.6,14],[2,11],4,24,"silver","leap",N("slim",13135992,16310488,14715016,{jaw:1}),"Goes up the river pink and comes down silver.","It is walking home. Be quick or be sorry.",{jumps:1}),I("stonesucker","Pebblemouth",1,"river",[.4,6],[.5,3],3,17,"mud","steady",N("flat",8025192,14208184,10129536,{marks:"spots",mark:5261890,whisk:1}),"Holds on to the bottom with its lips.","The first pull is the river bed. The second is the fish."),I("glasspike","Glass Pike",2,"river lake",[.8,14],[3,14],5,60,"hunter","thrash",N("long",9093296,15269876,6332560,{jaw:1,marks:"bars",mark:4885112}),"You see the reeds through it, and then you see its teeth.","It lies still for hours to be fast for a second."),I("ferryman","Old Ferryman",3,"river",[.8,8],[8,40],6,170,"mud","dive",N("cat",4866100,12101768,6969928,{whisk:1}),"A catfish older than the bridge.","It is said to have seen three bridges."),I("dawnthread","Dawnthread",4,"river",[.5,8],[2,8],7,460,"glim","leap",N("long",16760944,16773320,16747104,{glow:.7,tail:"veil"}),"A stripe of sunrise, swimming the wrong way.","There is about an hour of it each day.",{when:{dawn:1},jumps:1}),I("lakeshad","Lakeshad",0,"lake",[1,20],[.2,1.2],2,6,"silver","dart",N("slim",6981808,16054527,10137808),"Turns all at once with a hundred others.","Where the water glitters without wind, cast."),I("bronzebream","Bronze Bream",1,"lake pond",[1,16],[1,6],3,20,"mud","circle",N("round",11042874,15785120,8018472,{shine:1}),"As flat and heavy as a plate.","Two of them make a dinner service."),I("lanternperch","Lantern Perch",2,"lake cavern",[1.5,30],[.8,4],5,58,"glim","dart",N("round",3824248,13166847,16765040,{glow:.5,marks:"bars",mark:2112084,dorsal:"spiny"}),"Carries a small light and will not say what it is looking for.","It goes out when you ask."),I("mereking","King of the Mere",3,"lake",[2,20],[14,60],7,190,"hunter","thrash",N("long",4876874,14739648,12606e3,{jaw:1,marks:"bars",mark:2767912}),"It has a crown of old hooks.","Whoever lands it is supposed to add none.",{hunt:Ea({least:{player:34,pet:45,boat:999},likes:["player","pet"],sight:16,speed:5.4,damage:9,hp:60,temper:.3,rest:7})}),I("mirrorsturgeon","Mirror Sturgeon",4,"lake",[3,30],[30,120],8,520,"silver","dive",N("sturgeon",9083568,15791359,6978200,{shine:1,whisk:1}),"You see your own face in it, a little older.","Let it look. It is only fair."),I("reedeel","Reed Eel",0,"mire river",[.3,6],[.3,2.5],3,8,"mud","thrash",N("eel",4870192,13156496,5922872),"Ties itself in a knot and then regrets it.","Hold it with a dry cloth and low hopes."),I("bogpuffer","Bog Puffer",0,"mire",[.3,5],[.2,1.4],2,8,"mud","steady",N("puff",8030778,15788208,11575360,{marks:"spots",mark:4871200}),"Swells up when cross. It is always cross.","The noise it makes is not for company."),I("mirelurker","Mosslurk",1,"mire",[.4,6],[2,14],4,26,"hunter","dive",N("cat",3820076,11053176,5926968,{whisk:1,marks:"spots",mark:6982208}),"Looks like a log until a duck sits on it.","There used to be more ducks."),I("willowisp","Wispfin",2,"mire cavern",[.4,30],[.3,2],5,64,"glim","circle",N("slim",4881008,12648424,8454096,{glow:.9,tail:"veil"}),"Leads you from one pool to the next.","Note where you left your boots.",{when:{night:1}}),I("grandmudder","Grandmother Mud",3,"mire",[.6,6],[20,80],6,185,"mud","steady",N("cat",5916212,13152394,8020040,{whisk:1}),"The marsh rises a little when she turns over.","She does not fight. She simply disagrees."),I("drownedlamp","Drowned Lantern",4,"mire",[.6,6],[4,16],7,480,"glim","dive",N("angler",2767412,8034944,13172608,{glow:1,lure:1}),"Someone\u2019s light, still going round looking for them.","Say goodnight to it.",{when:{night:1}}),I("sandsmelt","Sand Smelt",0,"coast",[.5,12],[.05,.3],1,5,"silver","dart",N("slim",11581608,16777215,14211264),"A handful of small change.","Fry it whole."),I("harbourmackerel","Harbour Mackerel",0,"coast ocean",[1,26],[.3,1.8],3,9,"silver","dart",N("slim",2783882,15792376,5284016,{marks:"bars",mark:1591898}),"Fast, plain and good on toast.","Every harbour says its own are better."),I("parasolfish","Parasol Wrasse",1,"coast",[1,14],[.4,2.6],3,22,"reef","circle",N("round",15764048,16773312,5292224,{marks:"bars",mark:16777215,dorsal:"tall"}),"Opens its fin when it is pleased with itself.","It is usually pleased with itself."),I("bellcrab","Bellray",1,"coast",[1,14],[2,12],4,27,"reef","dive",N("ray",13150328,16774368,10123336,{marks:"spots",mark:16048312}),"Flies along the sand like a dropped tablecloth.","The sand it settles on is still warm."),I("sailneedle","Needlesail",2,"coast ocean",[2,26],[6,30],6,74,"hunter","leap",N("bill",2775712,15267071,3834064,{dorsal:"sail",marks:"bars",mark:7385328}),"The first pull takes fifty metres. So does the second.","Count your line before you say hello.",{jumps:1}),I("reefjester","Reef Jester",3,"coast",[2,14],[.6,3],6,160,"reef","dart",N("flat",9063120,16767072,4251840,{marks:"patch",mark:16769104,dorsal:"tall"}),"Wears everything at once.","Other fish pretend not to know it.",{when:{day:1}}),I("pearlwarden","Pearl Warden",4,"coast",[3,14],[12,45],7,500,"reef","steady",N("round",15261936,16777215,13678824,{shine:1,glow:.25,jaw:1}),"It keeps a pearl under its tongue and speaks carefully.","Sometimes it leaves you the pearl.",{extra:["deep_pearl",1]}),I("greyreefer","Grey Ripper",2,"coast ocean",[3,26],[30,160],6,82,"hunter","thrash",N("shark",6978184,15266036,5267564),"It has already noticed you.","Small ones keep their distance. The others do not have to.",{hunt:Ea({least:{player:45,pet:60,boat:130},sight:24,speed:6.6,damage:13,hull:16,hp:110,temper:.55})}),I("bluebolt","Bluebolt Tuna",0,"ocean deep",[8,60],[4,30],4,14,"silver","dart",N("tuna",1854106,15266047,15781968),"Does not stop swimming, even to eat, even in the boat.","Mind your feet."),I("squallcod","Squall Cod",0,"ocean",[8,40],[2,14],3,12,"mud","dive",N("cat",8026714,15789272,10131568,{marks:"spots",mark:5920828}),"Comes up before bad weather to see for itself.","If you catch three, go home."),I("flyingherald","Herald Flyer",1,"ocean",[8,40],[.4,2],4,28,"silver","leap",N("slim",3828408,16777215,9488639,{fins:"wing"}),"Leaves the water when it has something to announce.","It is nearly always about something bigger behind it.",{jumps:1}),I("moonsail","Sunplate",1,"ocean deep",[8,60],[20,90],4,34,"reef","steady",N("disc",10133672,15265008,8028812),"A fish that forgot the back half.","It lies on its side in the sun and is not unwell."),I("stormmarlin","Storm Marlin",2,"ocean",[10,40],[40,180],7,96,"hunter","leap",N("bill",2112120,14215423,6332671,{dorsal:"sail",glow:.15}),"It draws lightning, or perhaps follows it.","Either way it is worth getting wet.",{jumps:1,when:{rain:1}}),I("brasshammer","Anvilhead",2,"ocean deep",[10,60],[60,260],7,98,"hunter","circle",N("shark",9075290,15788240,6970432,{head:"hammer"}),"Hits boats to find out what they are.","A sound hull rings. It seems to like that.",{hunt:Ea({least:{player:90,pet:110,boat:90},likes:["boat","player","pet"],sight:30,speed:6.4,damage:15,hull:26,hp:170,temper:.6,rest:6})}),I("emberjack","Cinderjack",3,"ocean",[10,40],[10,44],7,200,"reef","thrash",N("tuna",13650472,16769184,16752704,{glow:.35}),"The water round it is a little warmer than it should be.","Not a fish to put in a paper bag.",{when:{day:1}}),I("windrose","Windrose",4,"ocean",[10,40],[14,50],8,560,"glim","circle",N("ray",7389416,16777215,16769152,{glow:.4,marks:"patch",mark:16773296}),"Always points north, and is quietly proud of it.","Sailors let the second one go."),I("lanternjaw","Lampjaw",0,"deep abyss",[18,90],[1,9],4,17,"deep","dive",N("angler",3811892,9071224,9502672,{glow:.8,lure:1}),"Its light says come in. Its mouth says so too.","Neither is being kind."),I("ribboneel","Ribbon Oarling",1,"deep",[18,90],[8,50],5,38,"deep","circle",N("eel",12634328,16777215,15753312,{dorsal:"tall",shine:1}),"You land the front of it, and then after a while the back.","Wind it on a drum."),I("leadgrouper","Lead Grouper",1,"deep",[18,90],[30,140],5,42,"mud","steady",N("round",5265512,11581636,3949136,{jaw:1,dorsal:"spiny"}),"As heavy as it looks, and it looks heavy.","Bring a friend."),I("vaultsquid","Vault Squid",2,"deep abyss",[18,90],[20,110],6,110,"deep","dart",N("squid",11024970,15769760,7348272,{glow:.15}),"Opens anything. Has opened everything.","Check your pockets."),I("duskray","Dusk Manta",3,"deep",[18,90],[80,300],7,240,"deep","dive",N("ray",2761800,11575520,8413408,{glow:.35,marks:"spots",mark:12626175}),"The evening, passing under the boat.","It is polite to stop rowing."),I("ironmaw","Ironmaw",3,"deep abyss",[18,90],[160,700],8,260,"hunter","thrash",N("shark",3818060,11055288,2764856,{jaw:1,plates:1}),"Plated from nose to tail, and hungry all the way along.","If the sea goes quiet, look behind you.",{hunt:Ea({least:{player:160,pet:160,boat:160},likes:["boat","player","pet"],sight:34,speed:7,damage:20,hull:38,hp:300,temper:.7,rest:6.5,warn:2.8})}),I("clockcoela","Clockwork Coelacanth",4,"deep",[18,90],[40,110],8,620,"deep","steady",N("round",3828344,13152368,13672512,{shine:1,marks:"spots",mark:15782016,fins:"lobe"}),"Everyone was sure it had stopped.","It loses one minute in a million years."),I("palecandle","Pale Candlefish",0,"abyss",[26,99],[.4,3],4,20,"glim","steady",N("slim",14213352,16777215,12644607,{glow:1}),"Burns from the tail up.","By its light you can see how much there is that you cannot see."),I("hollowgulper","Hollow Gulper",1,"abyss",[26,99],[10,60],6,52,"deep","dive",N("gulper",1841704,5261936,8429823,{glow:.25}),"Mostly a mouth, with some fish kept behind it for later.","Tie your hat on."),I("rusalka","Drowned Bride",2,"abyss",[26,99],[12,50],7,130,"deep","circle",N("long",11585744,15794175,14743807,{glow:.5,tail:"veil",dorsal:"tall"}),"All veil. It is turning to look at you.","Bow, and wind in slowly."),I("nightleviathan","Night Leviathan",3,"abyss",[26,99],[600,3200],9,320,"hunter","thrash",N("leviathan",1317936,5927072,4243711,{glow:.5,jaw:1,marks:"spots",mark:6344959}),"The row of lights is not a harbour.","A good hull, a loud bell, and a plan for afterwards.",{hunt:Ea({least:{player:600,pet:600,boat:600},likes:["boat","player","pet"],sight:44,reach:4,speed:7.6,damage:30,hull:60,hp:800,temper:.8,rest:8,warn:3.4})}),I("starswallower","Starswallower",4,"abyss",[26,99],[60,240],9,760,"glim","dive",N("angler",1051684,4206714,16769168,{glow:1,lure:1,marks:"spots",mark:16773312}),"It has eaten part of the sky, and you can tell which part.","Anglers name the missing stars after it.",{when:{night:1}}),I("firstfish","The First Fish",5,"abyss",[28,99],[80,200],10,3200,"deep","steady",N("sturgeon",13154440,16775392,15784080,{glow:.5,fins:"lobe",shine:1}),"All the others are drawings of this one.","It lets itself be caught about once in a lifetime, to see how things are getting on."),I("blindcave","Blind Pilgrim",0,"cavern",[.3,99],[.1,.9],2,11,"deep","steady",N("slim",15784144,16777215,15775920),"It has no eyes and has never missed them.","It finds you by your heartbeat."),I("geodefin","Geodefin",1,"cavern",[.3,99],[.8,5],4,34,"glim","dive",N("round",8022664,13152488,11559167,{glow:.5,plates:1}),"Plain outside. Tap it and it rings.","Do not break it open. It minds.",{extra:["amethyst_shard",1]}),I("aetherglider","Wellglider",3,"cavern",[.4,99],[2,14],7,230,"glim","circle",N("ray",5300432,14745599,8429823,{glow:1}),"Swims in the light as if the water were only a habit.","When it leaves, the pool is dark for a while."),I("stillheart","Stillheart",4,"cavern",[.5,99],[6,20],8,600,"glim","steady",N("flat",16777215,16777215,10551295,{glow:1.1,tail:"veil"}),"The cave holds its breath round it.","So will you."),I("oldtom","Old Tom Quiet",5,"pond",[.7,5],[18,40],8,1500,"mud","steady",N("cat",6969920,14733480,15777888,{whisk:1,shine:1}),"Every pond has a story about it. It is the same fish.","It has a whole rod of its own by now."),I("riverdragon","Little River Dragon",5,"river",[.8,8],[9,28],9,1700,"glim","leap",N("eel",2793632,14745576,16760896,{glow:.5,dorsal:"tall",whisk:1,jaw:1}),"Not a dragon yet. Ask again in a thousand years.","It is very serious about this.",{jumps:1}),I("ladyofthemere","Lady of the Mere",5,"lake",[3,30],[40,90],9,1900,"silver","circle",N("long",14215423,16777215,9484543,{glow:.6,tail:"veil",dorsal:"tall"}),"She hands back swords. She has a great many swords.","Do not ask for a particular one."),I("mirecrown","Crown of the Mire",5,"mire",[.7,6],[24,70],9,1700,"glim","dive",N("cat",2116144,12648336,14745440,{glow:.7,whisk:1}),"The will-o\u2019-wisps go out when it passes, one by one, as if bowing.","Then they come back on behind you."),I("tidequeen","The Tide Queen",5,"coast",[3,14],[30,80],9,2e3,"reef","circle",N("ray",16744608,16773360,16765040,{glow:.4,tail:"veil"}),"The sea goes out to fetch her and comes in to bring her back.","Twice a day."),I("skywhalecalf","Skywhale Calf",5,"ocean",[12,40],[400,900],10,2600,"silver","dive",N("whale",4878512,15792383,9486576,{glow:.2,marks:"spots",mark:13691135}),"It has not found out yet that it can fly.","You could tell it.",{jumps:1}),I("anchorsaint","Anchor Saint",5,"deep",[20,90],[150,420],10,2800,"deep","steady",N("sturgeon",8030840,15266008,16771232,{glow:.4,plates:1}),"Lost ships were found with it lying across the bows, keeping them still.","Take off your hat."),I("echoofwater","Echo of Water",5,"cavern",[.5,99],[10,30],9,2100,"glim","dart",N("disc",8450303,16777215,13664511,{glow:1.2,tail:"veil"}),"You hear the splash a moment before it jumps.","And your own voice, saying you have it.")],Hc=new Map(Ka.map(e=>[e.id,e]));var Se=(e,t,r,a,i,o,s,n,l,h,d,c,u,f,m,g,b={})=>({id:e,name:t,tier:r,price:a,luck:i,lure:o,hold:s,tough:n,max:l,cast:h,need:d,perk:c,use:u,made:f,look:m,feel:g,...b}),ro=[Se("reed","Reed Pole",1,0,0,.9,1,1.35,8,.8,{},["Forgiving","Fish stay 35% calmer on it. Counted in the calm shown",{}],"Ponds and rivers. It asks nothing of you.","Marsh reed, twine and a bent pin",{blank:12099672,grip:9072704,trim:15259808,reel:"none",len:2.1,wrap:"twine"},{quick:.85,bend:1.25,sway:1.2,flourish:"lob",reveal:"lift"},{level:1,bound:!0,note:"A gift from the first dealer you meet. It cannot be sold or traded."}),Se("willow","Willow Rod",1,60,.02,1,1,1.15,14,1,{},["Quiet line","A bite waits 0.3 seconds longer for you",{window:.3}],"An honest rod for lakes and shores.","Green willow, a wooden reel",{blank:9067060,grip:5913120,trim:13148256,reel:"wood",len:2.3,wrap:"cord"},{quick:1,bend:1.1,sway:1,flourish:"lob",reveal:"lift"},{level:1,old:"wood_rod"}),Se("geared","Geared Rod",2,190,.06,1.25,1.12,1,30,1.1,{},["Click drag","Every six seconds of a fight it wins a little line by itself",{fight:{kind:"click",every:6,add:.04}}],"Faster bites and a firmer hand. Good anywhere near land.","Dark ash, bronze gears",{blank:4861984,grip:2892832,trim:12618304,reel:"gear",len:2.4,wrap:"ring"},{quick:1.2,bend:.95,sway:.8,flourish:"snap",reveal:"swing"},{reel:1.06,level:3,old:"bronze_rod"}),Se("saltline","Saltline Caster",2,260,.05,1.15,1.05,1.1,45,1.45,{zones:2},["Long arm","Throws 45% further. Counted in the cast shown",{}],"From the beach to where the bigger ones are.","Bleached cane, tarred cord, whale-white guides",{blank:14209216,grip:2771546,trim:5288128,reel:"drum",len:2.9,wrap:"cord"},{quick:1.15,bend:1,sway:.8,flourish:"sling",reveal:"swing"},{level:5,quest:["Two kinds of shore","A rod like this is for people who get about. Fish in two different waters, then come and see me."]}),Se("mudlark","Mudlark",3,520,.08,1.1,1.15,1.2,60,.8,{kin:["mud",8]},["Mud sense","Mudkin are twice as likely among fish of the same rarity",{kin:["mud",2]}],"Ponds, mires and slow bottoms. Short, so it is poor from a beach.","Bog oak and eelskin",{blank:3813412,grip:5925428,trim:9480272,reel:"drum",len:2,wrap:"skin"},{quick:1,bend:.8,sway:.7,flourish:"stab",reveal:"heave"},{level:9,quest:["Mud on your boots","Anybody can love a clear lake. Bring in eight from the mud, and I will know you mean it."]}),Se("riverwhip","Riverwhip",3,560,.1,1.35,1.2,.85,24,1.1,{zone:["river",6]},["Quick wrist","In rivers and lakes fish bite 25% sooner. In the sea you have 20% less control",{lureIn:[["river","lake"],1.25],holdIn:[["coast","ocean","deep","abyss"],.8]}],"Fast rivers and jumping fish. Too light for the sea.","Split bamboo, silk and heron quill",{blank:13674576,grip:7356456,trim:4235360,reel:"fine",len:3,wrap:"silk"},{quick:1.5,bend:1.45,sway:1.1,flourish:"whip",reveal:"flick"},{reel:1.1,level:9,quest:["The quick water","This one snaps in slow hands. Show me six out of running rivers."]}),Se("gulfbreaker","Gulfbreaker",3,680,.06,.8,1.25,1.3,260,1,{},["Deep backbone","Fish over 60 kg are 20% slower",{heavy:[60,.8]}],"Big fish in open water. Slow to get a bite.","Iron-cored ash, chain-link guides",{blank:3688536,grip:2630688,trim:10528944,reel:"winch",len:2.3,wrap:"chain"},{quick:.75,bend:.6,sway:.5,flourish:"heave",reveal:"heave"},{reel:.95,level:14}),Se("glimmer","Glimmer Rod",4,980,.18,1.3,1.15,1,70,1.2,{rare:3},["They come to look","At night, 10% more luck. One fish in ten is Crystalline",{luckWhen:["night",.1],strange:{crystal:.1}}],"Rare fish anywhere, best after dark.","Amethyst glass and moon silver",{blank:4864634,grip:2892864,trim:6344959,reel:"crystal",len:2.5,wrap:"crystal",glow:.8},{quick:1.15,bend:1,sway:.7,flourish:"arc",reveal:"glow"},{level:16,old:"crystal_rod",quest:["Three that shine","It was made to be looked at by fish that nobody ever sees. Find three rare ones without it first."]}),Se("stormcoil","Stormcoil",4,1500,.14,1.4,1.1,1,150,1.35,{},["Storm-fed","In rain and storms, 15% more luck and bites come 30% sooner. Lightning stuns the fish every five seconds or so",{luckWhen:["rain",.15],lureWhen:["rain",1.3],fight:{kind:"bolt",every:5,add:.03,stun:.7}}],"The open sea in bad weather. Ordinary under a blue sky.","Copper coil over blackened oak",{blank:2106412,grip:3811872,trim:14715456,reel:"coil",len:2.6,wrap:"coil",glow:.5,spark:9488639},{quick:1.3,bend:.9,sway:.6,flourish:"crack",reveal:"spark"},{reel:1.08,level:20}),Se("anchorheart","Anchorheart",4,1900,.1,.95,1.4,1.4,600,.9,{zone:["deep",8]},["Second chance","Once in each fight, when a fish would get away, the anchor holds it for you",{fight:{save:.3}}],"Deep grounds and heavy, dangerous fish. Not made for luck.","Wreck iron and heartwood",{blank:5913132,grip:2109498,trim:7383192,reel:"anchor",len:2.4,wrap:"plate"},{quick:.8,bend:.55,sway:.45,flourish:"heave",reveal:"heave"},{reel:.95,level:25,quest:["Where the lead goes down","The iron in it lay in the Bluefall Grounds for a hundred years. Land eight there, and it will know you."]}),Se("moonwake","Moonwake",5,6200,.32,1.35,1.25,1.05,220,1.4,{legend:1,kinds:25},["In the wake","Each fish landed in a row adds 2% luck, up to 10%. Losing one starts again. One fish in five is Moonlit",{streak:[.02,.1],strange:{moonlit:.2}}],"The luckiest rod a dealer sells. A leviathan is still too much for it.","Tidal silver, pearl and one hair of the moon",{blank:14213360,grip:3820154,trim:16777215,reel:"moon",len:2.9,wrap:"spiral",glow:1,spark:13162751},{quick:1.25,bend:1.2,sway:.6,flourish:"moon",reveal:"moon"},{reel:1.08,level:33,quest:["The moon\u2019s own list","She does not lend her hair to just anybody. Know twenty-five kinds of fish, and land one that people tell stories about."]}),Se("leviathan","Leviathan\u2019s Rest",5,7800,.16,1.05,1.6,1.6,3400,1.1,{zone:["abyss",10],heavy:160},["Unbroken","Against fish over 100 kg you have 30% more control. One fish in seven is touched by the Hollow",{holdOver:[100,1.3],strange:{hollow:.15}}],"The one rod that is not afraid of the Hollow Sea. Others are luckier.","A rib, a chain and a promise",{blank:14735552,grip:1842216,trim:4243711,reel:"maw",len:2.7,wrap:"bone",glow:.7,spark:5294335},{quick:.95,bend:.7,sway:.5,flourish:"harpoon",reveal:"deep"},{level:40,quest:["The promise","Whoever made it promised to come home from the Hollow Sea. Land ten there, and one as heavy as two grown men. Then you may promise too."]}),Se("ember","Emberling",2,240,.05,1.1,1.1,1.1,40,1.05,{},["Warm hands","Three fish in ten are Emberscaled",{strange:{ember:.3}}],"The first good rod. Only a reed is gentler, and everything else about this one is better.","Lava cane and a copper wick",{blank:3808276,grip:2759188,trim:16747066,reel:"coil",len:2.3,wrap:"ring",glow:.7,spark:16751168},{quick:1.1,bend:1,sway:.8,flourish:"snap",reveal:"spark"},{reel:1.05,from:{road:1}}),Se("brine","Brinewell",3,620,.09,1.15,1.1,1.75,120,1.15,{},["Salt patience","Fish are the calmest of all on it. One in four is Salt-crowned",{strange:{salt:.25}}],"It holds nearly anything, slowly.","Drowned oak, salt rime and a brass ring",{blank:3828330,grip:2373692,trim:14217448,reel:"drum",len:2.5,wrap:"cord",glow:.3},{quick:.95,bend:.9,sway:.7,flourish:"sling",reveal:"swing"},{reel:.95,from:{bottle:1}}),Se("song","Songline",3,900,.1,1.2,1.15,1,70,1.1,{},["It hums","Notes fall onto the bar in a fight. Catch them under your part: each wins line, and catching all of them makes it a perfect catch",{fight:{kind:"notes",every:1.7,add:.035},xp:1.35}],"For those who want to learn fast: 35% more experience as an angler.","Spruce, gut strings and a silver fret",{blank:12614216,grip:4860992,trim:15780095,reel:"fine",len:2.6,wrap:"silk",glow:.5,spark:15773951},{quick:1.2,bend:1.1,sway:1,flourish:"arc",reveal:"glow"},{from:{road:2}}),Se("claw","Clawhook",4,1400,.12,1.15,1.05,.95,200,1.1,{},["It strikes too","Every four seconds the rod slashes at the fish: it wins line and stands still for a moment",{fight:{kind:"slash",every:4,add:.055,stun:.55}}],"Quick work of stubborn fish.","Mantis claw and red lacquer",{blank:6951968,grip:2102296,trim:16756896,reel:"maw",len:2.4,wrap:"plate",glow:.4,spark:16732256},{quick:1.4,bend:.8,sway:.5,flourish:"crack",reveal:"flick"},{reel:1.05,from:{bottle:3}}),Se("rime","Rimeglass",4,1500,.16,1.05,1.2,1.25,160,1.1,{},["Cold snap","Now and then the fish freezes for a second. Three in ten are Frosted",{fight:{kind:"frost",every:6.5,add:.02,stun:1.1},strange:{frost:.3}}],"Calm, clear and cold.","Glacier ice that never melts",{blank:12118271,grip:5929626,trim:16777215,reel:"crystal",len:2.6,wrap:"crystal",glow:.7,spark:13168895},{quick:1.05,bend:.85,sway:.6,flourish:"arc",reveal:"glow"},{from:{bottle:5}}),Se("lode","Lodestone Rod",4,1800,.1,1.1,1.3,1.1,420,1,{},["Pull","It draws the fish towards the middle of your part of the bar",{fight:{magnet:2.4}}],"It pulls along with you.","Sky iron wound with copper",{blank:3948616,grip:2369068,trim:13660232,reel:"gear",len:2.3,wrap:"chain",glow:.3},{quick:.9,bend:.65,sway:.45,flourish:"heave",reveal:"heave"},{reel:1.08,from:{bottle:7}}),Se("sunpike","Sunpike",4,2200,.2,1.3,1.1,1,260,1.4,{},["Rising heat","The longer you hold a fish without a slip, the faster it comes in, up to twice as fast. One in six is Sunlit",{fight:{frenzy:1},strange:{sunlit:.16}}],"For steady hands and big days.","Gilded ash and a sliver of noon",{blank:16765040,grip:8010266,trim:16774344,reel:"fine",len:2.8,wrap:"spiral",glow:1,spark:16769152},{quick:1.3,bend:1,sway:.6,flourish:"crack",reveal:"spark"},{from:{road:3}}),Se("wraith","Wraithline",5,4200,.24,1.2,1.2,1.1,900,1.2,{},["Half here","You begin each fight with a third of the way won, and a slip costs nothing for the first two seconds. One fish in five is Ghostly",{fight:{head:.12,shield:2},strange:{ghost:.2}}],"It was never made. It was only found.","Mist, bone and a line you cannot quite see",{blank:13168864,grip:3824218,trim:8454096,reel:"moon",len:2.7,wrap:"spiral",glow:1,spark:10551264},{quick:1.2,bend:1.15,sway:.8,flourish:"moon",reveal:"deep"},{reel:1.04,from:{bottle:10}}),Se("starfall","Starfall",5,9e3,.36,1.45,1.3,1.2,1600,1.4,{},["Falling stars","Stars fall on the fish: each wins line and stuns it. One fish in eight is Starborn",{fight:{kind:"star",every:3.4,add:.05,stun:.5},strange:{star:.12}}],"The end of the Long Road, and the start of everything else.","One night of the year, caught in glass",{blank:2760800,grip:1314860,trim:16771232,reel:"moon",len:2.9,wrap:"crystal",glow:1.2,spark:16771232},{quick:1.4,bend:1.05,sway:.5,flourish:"moon",reveal:"moon"},{reel:1.15,from:{road:4}})];var Gc=Object.fromEntries(ro.filter(e=>e.old).map(e=>[e.old,e.id]));var nn={pond:{name:"Still pond",odds:[58,26,11,4,.85,.15],pace:1.15,sea:0,hard:.9,color:"#8ad0a0",text:"Small, shallow and closed in on every side.",tip:"Any rod will do."},river:{name:"Running river",odds:[57,26,11.5,4.3,1,.2],pace:1.2,sea:0,hard:1,color:"#7ac8e8",text:"Narrow, long water between two banks.",tip:"Quick rods earn their keep here."},lake:{name:"Broad lake",odds:[55,27,12,4.7,1.1,.2],pace:1,sea:1,hard:1,color:"#6ab0f0",text:"Wide calm water with a shore all round.",tip:"The middle is deeper, and so are the fish."},mire:{name:"Reedmire",odds:[56,26,12,4.6,1.2,.2],pace:1.05,sea:0,hard:1,color:"#a8b860",text:"Marsh pools and drowned roots.",tip:"Go at night, and watch where you step."},coast:{name:"Lantern Shallows",odds:[54,27,13,4.7,1.1,.2],pace:1.05,sea:1,hard:1.05,color:"#50d0d0",text:"The sea within reach of the shore.",tip:"Grey Rippers come this close."},ocean:{name:"Open Longwater",odds:[50,28,15,5.4,1.3,.3],pace:.95,sea:2,hard:1.15,color:"#4080e0",text:"Out of the shore\u2019s lee, twenty-four metres deep and more.",tip:"Bring a boat made for the sea."},deep:{name:"Bluefall Grounds",odds:[46,28,17,6.8,1.8,.4],pace:.85,sea:3,hard:1.3,color:"#4a50c8",text:"The sea floor falls away below forty-two metres.",tip:"A sound hull and a rod for heavy fish."},abyss:{name:"The Hollow Sea",odds:[42,28,19,8,2.4,.6],pace:.75,sea:4,hard:1.5,color:"#8a4ae0",text:"Fifty-two metres and more, and something down there has noticed.",tip:"Dangerous. Hull plating, a bell or a harpoon, and a way home."},cavern:{name:"Glimmer pools",odds:[56,27,0,14,2.7,.3],pace:.9,sea:0,hard:1.1,color:"#60f0e0",text:"Water under the ground that shines by itself.",tip:"There are no Rare fish down here: only plain ones, or Epic ones and better."}},qc=Object.keys(nn);var jc=Lr(6),$c=Lr(7);var Xc=Array.from({length:16},(e,t)=>[Math.sin(t*Math.PI/8),Math.cos(t*Math.PI/8)]);var ln=[{name:"Common",color:"#c8d0d8"},{name:"Uncommon",color:"#8fe08a"},{name:"Rare",color:"#6ab8ff"},{name:"Epic",color:"#c88aff"},{name:"Legendary",color:"#ffc050"},{name:"Mythic",color:"#ff7ab0"}];var hn=["common","uncommon","rare","epic","legendary","mythic"],z0=["common","common","uncommon","rare","epic","legendary"];function dn(e){e("tackle","Fishing rod","tool","The rod you have chosen in your harbour book. Hold Use to cast, let go to throw. Change rod and bait on the Fishing screen.",{shape:"angler",rod:"reed"},{tool:{kind:"rod",tier:1,speed:1,bite:1},tackle:!0,rarity:"uncommon"}),e("patch_kit","Patch kit","survival","Planks, tar and hope. Mends 60 points of a boat\u2019s hull anywhere, up to seven tenths of whole. Use it from the Fishing screen or aboard.",{shape:"cloth",a:9071176},{stack:20}),e("crab_pot","Crab pot","survival","A cage on a rope, with a buoy. Hold it, look at water close by and press Use. It fills by itself while you do something else, even while you are away: up to five finds in about half an hour. Four can be out at a time.",{shape:"crabpot"},{stack:8});for(let t of ro)e(`rod_${t.id}`,t.name,"tackle",t.use,{shape:"angler",rod:t.id},{hidden:!0,stack:1,tool:{kind:"rod",tier:t.tier,speed:1,bite:1},rarity:z0[t.tier]});for(let t of Ka)e(`fish_${t.id}`,t.name,"fish",t.text,{shape:"swimmer",fish:t.id},{hidden:!0,rarity:hn[t.r]in{common:1,uncommon:1,rare:1,epic:1}?hn[t.r]:"legendary"})}function cn(e){e("patch_kit",2,"workbench",{plank_any:4,cloth:1,rope:1}),e("patch_kit",1,"hand",{log_any:2,fiber:6},1,"b"),e("crab_pot",1,"hand",{stick:8,rope:2,fiber:4},1.5)}var pu=ln.map(e=>e.name),ao=9069632,io=5125410;function un(e){e("boatyard","Boatyard","Stations",[3,2.75,3],[["b_wood",24],["rope",4],["nails",12]],t=>{for(let r of[-1.3,1.3])for(let a of[-1.3,1.3])t.box(.16,2.3,.16,r,1.15,a,io);t.box(3,.14,.2,0,2.3,-1.3,ao),t.box(3,.14,.2,0,2.3,1.3,ao);for(let r=0;r<6;r++){let a=-1.25+r*.5;t.box(1.62,.06,.54,-.72,2.62,a,r%2?3828346:15260864,{rz:.42}),t.box(1.62,.06,.54,.72,2.62,a,r%2?3828346:15260864,{rz:-.42})}for(let r of[-.7,.7]){t.box(1.5,.1,.12,0,.5,r,ao);for(let a of[-1,1])t.box(.1,.62,.1,a*.55,.25,r,io,{rz:a*.3})}t.tube([[0,.68,-1.1],[0,.6,0],[0,.72,1.1]],()=>[.05,.07],5,()=>io);for(let r=0;r<7;r++){let a=-.9+r*.3,i=.5*Math.cos(a*1.1);t.tube([[-i,1.18,a],[-i*.82,.84,a],[0,.66,a],[i*.82,.84,a],[i,1.18,a]],()=>[.03,.03],4,()=>11569752,{up:[0,0,1]})}for(let r=0;r<2;r++)for(let a=0;a<6;a++){let i=-.75+a*.3,o=(.5-r*.05)*Math.cos(i*1.1)+.03;t.box(.03,.15,.31,o,1.08-r*.17,i,a%2?11041356:9857600,{rz:-.1-r*.3})}t.lathe(1.05,0,-1,[[.16,0],[.2,.22],[.16,.46]],9,(r,a)=>a%2?2893862:3813932),t.box(.5,.3,.36,-1.02,.15,1,11041356),t.box(.42,.05,.05,-1.02,.34,1,11055288,{ry:.5})},{use:"boatyard",hp:260,station:"workbench",desc:"Where boats are drawn, built, changed and mended. Set it within reach of the water: boats are launched from the nearest shore.",solid:[[-1.375,0,-1.375,-1.125,2.25,-1.125],[1.125,0,-1.375,1.375,2.25,-1.125],[-1.375,0,1.125,-1.125,2.25,1.375],[1.125,0,1.125,1.375,2.25,1.375],[-.625,0,-1,.625,1,1]]})}var fn=[{name:"Common",color:"#c9ced6",glow:13225686,traits:1},{name:"Uncommon",color:"#7ddc8a",glow:8248458,traits:2},{name:"Rare",color:"#62b4ff",glow:6468863,traits:2},{name:"Epic",color:"#c08bff",glow:11827199,traits:3},{name:"Legendary",color:"#ffbf4d",glow:16758328,traits:4},{name:"Mythical",color:"#ff7fb0",glow:16736158,traits:5}],gu=fn.length-1;var oo=[{id:"treat_wild",tier:2,name:"Wild treat",a:12618314,b:16751194,g:0,rarity:"rare",n:2,at:"campfire",cost:{berries:3,honeycomb:1,sunroot:1},text:"Berries, honey and root in a leaf. A Rare creature eats it from your hand, and it counts twice as much as a glowcap."},{id:"treat_royal",tier:3,name:"Royal treat",a:12089576,b:16765040,g:.4,rarity:"epic",n:2,at:"cookpot",cost:{treat_wild:2,moonmelon:1,spirit_essence:1},text:"Glazed with spirit essence. Good enough for an Epic creature, and twice as good as it needs to be for any below that."},{id:"treat_star",tier:4,name:"Starlit feast",a:16761946,b:16773312,g:.8,rarity:"legendary",n:2,at:"cookpot",cost:{treat_royal:2,aether_fruit:1,aether_dust:3},text:"It shines on the plate. Legendary creatures have crossed whole valleys for the smell of it."},{id:"treat_aether",tier:5,name:"Aether banquet",a:9430271,b:16748488,g:1.1,rarity:"legendary",n:2,at:"cookpot",cost:{treat_star:2,aether_fruit:2,spirit_essence:3},text:"The only food a Mythical creature has ever been seen to accept from a hand."}],yu=new Map(oo.map(e=>[e.id,e.tier]));var G0=["glowcap","redcap"],wu=G0[0];var pn={"Glow Deer":["berries","wheat","flower"],"Sky Manta":["moonmelon","feather"],Glimmernewt:["raw_fish","moss"],Shellback:["leaves","sunroot"],"Sea Turtle":["leaves","shell"],"Moss Tortoise":["moss","leaves","sunroot"],"Ironjaw Badger":["sunroot","raw_meat","honeycomb"],"Crystal Mole":["opal","sunroot"],"Marsh Newt":["moss","raw_fish"],"Elder Stag":["aether_fruit","leaves","flower"],Cloudwhale:["aether_fruit","moonmelon"],"Frostwing Bat":["berries","frostberry"],"Vapour Wisp":["opal","aether_dust"],"Lunar Moth":["lavender","flower"],"Aether Ray":["aether_fruit","aether_dust"],"Ghost Koi":["flower","wheat"],"Tidesinger Whale":["raw_fish","cooked_fish"],"Plated Newt":["moss","raw_fish"],Skyjelly:["glowdust","moonmelon"],"Crystal Jelly":["crystal_shard","glowdust"],Sporemaw:["redcap","glowcap"],"Magma Hound":["ember_dust","coal"],Paleguard:["bone","ice"],Gemweaver:["crystal_shard","opal"],Briarheart:["thorn","heartwood"],Rimeheart:["ice","crystal_shard"],Veilmoth:["glowdust","lavender"],"Gloom Wisp":["glowcap","glowdust"],"Cave Skitter":["raw_meat","glowcap"],"Dune Stalker":["raw_meat","salt"],"Mire Ooze":["moss","slime"],"Hollow Archer":["bone","feather"],"Tangleweb Spider":["raw_meat","silk"],Gloomrat:["wheat","raw_meat"],"Pyre Beetle":["ember_dust","coal"],"Tunnel Worm":["raw_meat","bone"],"Biting Swarm":["honeycomb","flower"],"Spined Lionfish":["raw_fish","crab_meat"],"Reef Mantis":["crab_meat","raw_fish"],"Kraken Whelp":["raw_fish","crab_meat"],"Marsh Lion":["raw_meat","cooked_meat"]};function mn(e){for(let t of e)pn[t.name]&&(t.food=pn[t.name].slice())}function gn(e){for(let t of oo)e(t.id,t.name,"resource",t.text,{shape:"treat",a:t.a,b:t.b,g:t.g,rank:t.tier},{rarity:t.rarity,stack:40,weight:.2})}function bn(e){for(let t of oo)e(t.id,t.n,t.at,t.cost,3)}var _n=1e3,Xr=1001,nr=1003,Io=1006,W0=1008,V0=1009,$n=1014,q0=1015,so=1016,j0=1023,Xn=1026;var Mi=2300,Lt="srgb",vn="srgb-linear",xn="linear",$0="srgb";function yn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var wn={};function Yn(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ie(...e){e=Yn(e);let t="THREE."+e.shift();{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function pe(...e){e=Yn(e);let t="THREE."+e.shift();{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function br(...e){let t=e.join(" ");t in wn||(wn[t]=!0,Ie(...e))}var Kr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r!==void 0&&r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let a=r[e];if(a!==void 0){let i=a.indexOf(t);i!==-1&&a.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let a=r.slice(0);for(let i=0,o=a.length;i<o;i++)a[i].call(this,e);e.target=null}}},Pe="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),Su=Math.PI/180,Eu=180/Math.PI;function Ia(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Pe[e&255]+Pe[e>>8&255]+Pe[e>>16&255]+Pe[e>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[r&63|128]+Pe[r>>8&255]+"-"+Pe[r>>16&255]+Pe[r>>24&255]+Pe[a&255]+Pe[a>>8&255]+Pe[a>>16&255]+Pe[a>>24&255]).toLowerCase()}function J(e,t,r){return Math.max(t,Math.min(r,e))}function no(e,t,r){return(1-r)*e+r*t}function Po(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127}}function X0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Po(t);if(r===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function Y0(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Po(t);if(r===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var Q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(J(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(J(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),a=Math.sin(t),i=this.x-e.x,o=this.y-e.y;return this.x=i*r-o*a+e.x,this.y=i*a+o*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},lr=class{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,i,o,s){let n=r[a+0],l=r[a+1],h=r[a+2],d=r[a+3],c=i[o+0],u=i[o+1],f=i[o+2],m=i[o+3];if(d!==m||n!==c||l!==u||h!==f){let g=n*c+l*u+h*f+d*m;g<0&&(c=-c,u=-u,f=-f,m=-m,g=-g);let b=1-s;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);b=Math.sin(b*v)/M,s=Math.sin(s*v)/M,n=n*b+c*s,l=l*b+u*s,h=h*b+f*s,d=d*b+m*s}else{n=n*b+c*s,l=l*b+u*s,h=h*b+f*s,d=d*b+m*s;let v=1/Math.sqrt(n*n+l*l+h*h+d*d);n*=v,l*=v,h*=v,d*=v}}e[t]=n,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,r,a,i,o){let s=r[a],n=r[a+1],l=r[a+2],h=r[a+3],d=i[o],c=i[o+1],u=i[o+2],f=i[o+3];return e[t]=s*f+h*d+n*u-l*c,e[t+1]=n*f+h*c+l*d-s*u,e[t+2]=l*f+h*u+s*c-n*d,e[t+3]=h*f-s*d-n*c-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,a=e._y,i=e._z,o=e._order,s=Math.cos,n=Math.sin,l=s(r/2),h=s(a/2),d=s(i/2),c=n(r/2),u=n(a/2),f=n(i/2);switch(o){case"XYZ":this._x=c*h*d+l*u*f,this._y=l*u*d-c*h*f,this._z=l*h*f+c*u*d,this._w=l*h*d-c*u*f;break;case"YXZ":this._x=c*h*d+l*u*f,this._y=l*u*d-c*h*f,this._z=l*h*f-c*u*d,this._w=l*h*d+c*u*f;break;case"ZXY":this._x=c*h*d-l*u*f,this._y=l*u*d+c*h*f,this._z=l*h*f+c*u*d,this._w=l*h*d-c*u*f;break;case"ZYX":this._x=c*h*d-l*u*f,this._y=l*u*d+c*h*f,this._z=l*h*f-c*u*d,this._w=l*h*d+c*u*f;break;case"YZX":this._x=c*h*d+l*u*f,this._y=l*u*d+c*h*f,this._z=l*h*f-c*u*d,this._w=l*h*d-c*u*f;break;case"XZY":this._x=c*h*d-l*u*f,this._y=l*u*d-c*h*f,this._z=l*h*f+c*u*d,this._w=l*h*d+c*u*f;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],a=t[4],i=t[8],o=t[1],s=t[5],n=t[9],l=t[2],h=t[6],d=t[10],c=r+s+d;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(h-n)*u,this._y=(i-l)*u,this._z=(o-a)*u}else if(r>s&&r>d){let u=2*Math.sqrt(1+r-s-d);this._w=(h-n)/u,this._x=.25*u,this._y=(a+o)/u,this._z=(i+l)/u}else if(s>d){let u=2*Math.sqrt(1+s-r-d);this._w=(i-l)/u,this._x=(a+o)/u,this._y=.25*u,this._z=(n+h)/u}else{let u=2*Math.sqrt(1+d-r-s);this._w=(o-a)/u,this._x=(i+l)/u,this._y=(n+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=r,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(J(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,a=e._y,i=e._z,o=e._w,s=t._x,n=t._y,l=t._z,h=t._w;return this._x=r*h+o*s+a*l-i*n,this._y=a*h+o*n+i*s-r*l,this._z=i*h+o*l+r*n-a*s,this._w=o*h-r*s-a*n-i*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,i=e._z,o=e._w,s=this.dot(e);s<0&&(r=-r,a=-a,i=-i,o=-o,s=-s);let n=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);n=Math.sin(n*l)/h,t=Math.sin(t*l)/h,this._x=this._x*n+r*t,this._y=this._y*n+a*t,this._z=this._z*n+i*t,this._w=this._w*n+o*t,this._onChangeCallback()}else this._x=this._x*n+r*t,this._y=this._y*n+a*t,this._z=this._z*n+i*t,this._w=this._w*n+o*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),i=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,a=this.z,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6]*a,this.y=i[1]*t+i[4]*r+i[7]*a,this.z=i[2]*t+i[5]*r+i[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,a=this.z,i=e.elements,o=1/(i[3]*t+i[7]*r+i[11]*a+i[15]);return this.x=(i[0]*t+i[4]*r+i[8]*a+i[12])*o,this.y=(i[1]*t+i[5]*r+i[9]*a+i[13])*o,this.z=(i[2]*t+i[6]*r+i[10]*a+i[14])*o,this}applyQuaternion(e){let t=this.x,r=this.y,a=this.z,i=e.x,o=e.y,s=e.z,n=e.w,l=2*(o*a-s*r),h=2*(s*t-i*a),d=2*(i*r-o*t);return this.x=t+n*l+o*d-s*h,this.y=r+n*h+s*l-i*d,this.z=a+n*d+i*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,a=this.z,i=e.elements;return this.x=i[0]*t+i[4]*r+i[8]*a,this.y=i[1]*t+i[5]*r+i[9]*a,this.z=i[2]*t+i[6]*r+i[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(J(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,a=e.y,i=e.z,o=t.x,s=t.y,n=t.z;return this.x=a*n-i*s,this.y=i*o-r*n,this.z=r*s-a*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(J(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lo=new y,Mn=new lr,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,a,i,o,s,n,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,i,o,s,n,l)}set(e,t,r,a,i,o,s,n,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=t,h[4]=i,h[5]=n,h[6]=r,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,a=t.elements,i=this.elements,o=r[0],s=r[3],n=r[6],l=r[1],h=r[4],d=r[7],c=r[2],u=r[5],f=r[8],m=a[0],g=a[3],b=a[6],v=a[1],M=a[4],E=a[7],R=a[2],O=a[5],P=a[8];return i[0]=o*m+s*v+n*R,i[3]=o*g+s*M+n*O,i[6]=o*b+s*E+n*P,i[1]=l*m+h*v+d*R,i[4]=l*g+h*M+d*O,i[7]=l*b+h*E+d*P,i[2]=c*m+u*v+f*R,i[5]=c*g+u*M+f*O,i[8]=c*b+u*E+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],a=e[2],i=e[3],o=e[4],s=e[5],n=e[6],l=e[7],h=e[8];return t*o*h-t*s*l-r*i*h+r*s*n+a*i*l-a*o*n}invert(){let e=this.elements,t=e[0],r=e[1],a=e[2],i=e[3],o=e[4],s=e[5],n=e[6],l=e[7],h=e[8],d=h*o-s*l,c=s*n-h*i,u=l*i-o*n,f=t*d+r*c+a*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=d*m,e[1]=(a*l-h*r)*m,e[2]=(s*r-a*o)*m,e[3]=c*m,e[4]=(h*t-a*n)*m,e[5]=(a*i-s*t)*m,e[6]=u*m,e[7]=(r*n-l*t)*m,e[8]=(o*t-r*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,i,o,s){let n=Math.cos(i),l=Math.sin(i);return this.set(r*n,r*l,-r*(n*o+l*s)+o+e,-a*l,a*n,-a*(-l*o+n*s)+s+t,0,0,1),this}scale(e,t){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ho.makeScale(e,t)),this}rotate(e){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ho.makeRotation(-e)),this}translate(e,t){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ho.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ho=new q,Sn=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gt=(function(){let e={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(i,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer==="srgb"&&(i.r=Vt(i.r),i.g=Vt(i.g),i.b=Vt(i.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(i.r=Yr(i.r),i.g=Yr(i.g),i.b=Yr(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?xn:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[vn]:{primaries:t,whitePoint:a,transfer:xn,toXYZ:Sn,fromXYZ:En,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:t,whitePoint:a,transfer:$0,toXYZ:Sn,fromXYZ:En,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),e})();function Vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Yr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Or,K0=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Or===void 0&&(Or=yn("canvas")),Or.width=e.width,Or.height=e.height;let a=Or.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=Or}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yn("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let a=r.getImageData(0,0,e.width,e.height),i=a.data;for(let o=0;o<i.length;o++)i[o]=Vt(i[o]/255)*255;return r.putImageData(a,0,0),t}if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Vt(t[r]/255)*255):t[r]=Vt(t[r]);return{data:t,width:e.width,height:e.height}}return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Z0=0,Uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let i;if(Array.isArray(a)){i=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?i.push(co(a[o].image)):i.push(co(a[o]))}else i=co(a);r.url=i}return t||(e.images[this.uuid]=r),r}};function co(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?K0.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var J0=0,uo=new y,qt=class wi extends Kr{constructor(t=wi.DEFAULT_IMAGE,r=wi.DEFAULT_MAPPING,a=Xr,i=Xr,o=Io,s=W0,n=j0,l=V0,h=wi.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ia(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=h,this.format=n,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let a=t[r];if(a===void 0){Ie(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let i=this[r];i===void 0?Ie(`Texture.setValues(): property '${r}' does not exist.`):i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[r]=a}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),r||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _n:t.x-=Math.floor(t.x);break;case Xr:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case _n:t.y-=Math.floor(t.y);break;case Xr:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,a=1){this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,a=this.z,i=this.w,o=e.elements;return this.x=o[0]*t+o[4]*r+o[8]*a+o[12]*i,this.y=o[1]*t+o[5]*r+o[9]*a+o[13]*i,this.z=o[2]*t+o[6]*r+o[10]*a+o[14]*i,this.w=o[3]*t+o[7]*r+o[11]*a+o[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=J(e.w,-1,1);this.w=2*Math.acos(t);let r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,a,i,o=e.elements,s=o[0],n=o[4],l=o[8],h=o[1],d=o[5],c=o[9],u=o[2],f=o[6],m=o[10];if(Math.abs(n-h)<.01&&Math.abs(l-u)<.01&&Math.abs(c-f)<.01){if(Math.abs(n+h)<.1&&Math.abs(l+u)<.1&&Math.abs(c+f)<.1&&Math.abs(s+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(s+1)/2,v=(d+1)/2,M=(m+1)/2,E=(n+h)/4,R=(l+u)/4,O=(c+f)/4;return b>v&&b>M?b<.01?(r=0,i=a=.707106781):(r=Math.sqrt(b),a=E/r,i=R/r):v>M?v<.01?(r=.707106781,a=0,i=.707106781):(a=Math.sqrt(v),r=E/a,i=O/a):M<.01?(a=r=.707106781,i=0):(i=Math.sqrt(M),r=R/i,a=O/i),this.set(r,a,i,t),this}let g=Math.sqrt((f-c)*(f-c)+(l-u)*(l-u)+(h-n)*(h-n));return Math.abs(g)<.001&&(g=1),this.x=(f-c)/g,this.y=(l-u)/g,this.z=(h-n)/g,this.w=Math.acos((s+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this.w=J(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this.w=J(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(J(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Q0=class extends Kr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Io,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let a=r.count;for(let i=0;i<a;i++)this.textures[i]=new qt({width:e,height:t,depth:r.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Io,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,o=this.textures.length;i<o;i++){let s=this.textures[i],n=s.images?s.images[0]:s.image;n.width=e,n.height=t,n.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=n.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Uo(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fo=class extends Q0{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},eh=class extends qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=nr,this.minFilter=nr,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},th=class extends qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=nr,this.minFilter=nr,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},de=class Kn{static{this.prototype.isMatrix4=!0}constructor(t,r,a,i,o,s,n,l,h,d,c,u,f,m,g,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,a,i,o,s,n,l,h,d,c,u,f,m,g,b)}set(t,r,a,i,o,s,n,l,h,d,c,u,f,m,g,b){let v=this.elements;return v[0]=t,v[4]=r,v[8]=a,v[12]=i,v[1]=o,v[5]=s,v[9]=n,v[13]=l,v[2]=h,v[6]=d,v[10]=c,v[14]=u,v[3]=f,v[7]=m,v[11]=g,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kn().fromArray(this.elements)}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this}copyPosition(t){let r=this.elements,a=t.elements;return r[12]=a[12],r[13]=a[13],r[14]=a[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,a){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),a.set(0,0,1)):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2)),this}makeBasis(t,r,a){return this.set(t.x,r.x,a.x,0,t.y,r.y,a.y,0,t.z,r.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,a=t.elements,i=1/Pr.setFromMatrixColumn(t,0).length(),o=1/Pr.setFromMatrixColumn(t,1).length(),s=1/Pr.setFromMatrixColumn(t,2).length();return r[0]=a[0]*i,r[1]=a[1]*i,r[2]=a[2]*i,r[3]=0,r[4]=a[4]*o,r[5]=a[5]*o,r[6]=a[6]*o,r[7]=0,r[8]=a[8]*s,r[9]=a[9]*s,r[10]=a[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,a=t.x,i=t.y,o=t.z,s=Math.cos(a),n=Math.sin(a),l=Math.cos(i),h=Math.sin(i),d=Math.cos(o),c=Math.sin(o);if(t.order==="XYZ"){let u=s*d,f=s*c,m=n*d,g=n*c;r[0]=l*d,r[4]=-l*c,r[8]=h,r[1]=f+m*h,r[5]=u-g*h,r[9]=-n*l,r[2]=g-u*h,r[6]=m+f*h,r[10]=s*l}else if(t.order==="YXZ"){let u=l*d,f=l*c,m=h*d,g=h*c;r[0]=u+g*n,r[4]=m*n-f,r[8]=s*h,r[1]=s*c,r[5]=s*d,r[9]=-n,r[2]=f*n-m,r[6]=g+u*n,r[10]=s*l}else if(t.order==="ZXY"){let u=l*d,f=l*c,m=h*d,g=h*c;r[0]=u-g*n,r[4]=-s*c,r[8]=m+f*n,r[1]=f+m*n,r[5]=s*d,r[9]=g-u*n,r[2]=-s*h,r[6]=n,r[10]=s*l}else if(t.order==="ZYX"){let u=s*d,f=s*c,m=n*d,g=n*c;r[0]=l*d,r[4]=m*h-f,r[8]=u*h+g,r[1]=l*c,r[5]=g*h+u,r[9]=f*h-m,r[2]=-h,r[6]=n*l,r[10]=s*l}else if(t.order==="YZX"){let u=s*l,f=s*h,m=n*l,g=n*h;r[0]=l*d,r[4]=g-u*c,r[8]=m*c+f,r[1]=c,r[5]=s*d,r[9]=-n*d,r[2]=-h*d,r[6]=f*c+m,r[10]=u-g*c}else if(t.order==="XZY"){let u=s*l,f=s*h,m=n*l,g=n*h;r[0]=l*d,r[4]=-c,r[8]=h*d,r[1]=u*c+g,r[5]=s*d,r[9]=f*c-m,r[2]=m*c-f,r[6]=n*d,r[10]=g*c+u}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rh,t,ah)}lookAt(t,r,a){let i=this.elements;return Je.subVectors(t,r),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ir.crossVectors(a,Je),ir.lengthSq()===0&&(Math.abs(a.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ir.crossVectors(a,Je)),ir.normalize(),Za.crossVectors(Je,ir),i[0]=ir.x,i[4]=Za.x,i[8]=Je.x,i[1]=ir.y,i[5]=Za.y,i[9]=Je.y,i[2]=ir.z,i[6]=Za.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,o=this.elements,s=a[0],n=a[4],l=a[8],h=a[12],d=a[1],c=a[5],u=a[9],f=a[13],m=a[2],g=a[6],b=a[10],v=a[14],M=a[3],E=a[7],R=a[11],O=a[15],P=i[0],U=i[4],le=i[8],B=i[12],F=i[1],Y=i[5],ee=i[9],se=i[13],ue=i[2],re=i[6],Oe=i[10],je=i[14],ot=i[3],Ke=i[7],Rr=i[11],cr=i[15];return o[0]=s*P+n*F+l*ue+h*ot,o[4]=s*U+n*Y+l*re+h*Ke,o[8]=s*le+n*ee+l*Oe+h*Rr,o[12]=s*B+n*se+l*je+h*cr,o[1]=d*P+c*F+u*ue+f*ot,o[5]=d*U+c*Y+u*re+f*Ke,o[9]=d*le+c*ee+u*Oe+f*Rr,o[13]=d*B+c*se+u*je+f*cr,o[2]=m*P+g*F+b*ue+v*ot,o[6]=m*U+g*Y+b*re+v*Ke,o[10]=m*le+g*ee+b*Oe+v*Rr,o[14]=m*B+g*se+b*je+v*cr,o[3]=M*P+E*F+R*ue+O*ot,o[7]=M*U+E*Y+R*re+O*Ke,o[11]=M*le+E*ee+R*Oe+O*Rr,o[15]=M*B+E*se+R*je+O*cr,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[4],i=t[8],o=t[12],s=t[1],n=t[5],l=t[9],h=t[13],d=t[2],c=t[6],u=t[10],f=t[14],m=t[3],g=t[7],b=t[11],v=t[15],M=l*f-h*u,E=n*f-h*c,R=n*u-l*c,O=s*f-h*d,P=s*u-l*d,U=s*c-n*d;return r*(g*M-b*E+v*R)-a*(m*M-b*O+v*P)+i*(m*E-g*O+v*U)-o*(m*R-g*P+b*U)}determinantAffine(){let t=this.elements,r=t[0],a=t[4],i=t[8],o=t[1],s=t[5],n=t[9],l=t[2],h=t[6],d=t[10];return r*(s*d-n*h)-a*(o*d-n*l)+i*(o*h-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,a){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=r,i[14]=a),this}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],o=t[3],s=t[4],n=t[5],l=t[6],h=t[7],d=t[8],c=t[9],u=t[10],f=t[11],m=t[12],g=t[13],b=t[14],v=t[15],M=r*n-a*s,E=r*l-i*s,R=r*h-o*s,O=a*l-i*n,P=a*h-o*n,U=i*h-o*l,le=d*g-c*m,B=d*b-u*m,F=d*v-f*m,Y=c*b-u*g,ee=c*v-f*g,se=u*v-f*b,ue=M*se-E*ee+R*Y+O*F-P*B+U*le;if(ue===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let re=1/ue;return t[0]=(n*se-l*ee+h*Y)*re,t[1]=(i*ee-a*se-o*Y)*re,t[2]=(g*U-b*P+v*O)*re,t[3]=(u*P-c*U-f*O)*re,t[4]=(l*F-s*se-h*B)*re,t[5]=(r*se-i*F+o*B)*re,t[6]=(b*R-m*U-v*E)*re,t[7]=(d*U-u*R+f*E)*re,t[8]=(s*ee-n*F+h*le)*re,t[9]=(a*F-r*ee-o*le)*re,t[10]=(m*P-g*R+v*M)*re,t[11]=(c*R-d*P-f*M)*re,t[12]=(n*B-s*Y-l*le)*re,t[13]=(r*Y-a*B+i*le)*re,t[14]=(g*E-m*O-b*M)*re,t[15]=(d*O-c*E+u*M)*re,this}scale(t){let r=this.elements,a=t.x,i=t.y,o=t.z;return r[0]*=a,r[4]*=i,r[8]*=o,r[1]*=a,r[5]*=i,r[9]*=o,r[2]*=a,r[6]*=i,r[10]*=o,r[3]*=a,r[7]*=i,r[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,a,i))}makeTranslation(t,r,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,a,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,r,-a,0,0,a,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,0,a,0,0,1,0,0,-a,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,0,a,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let a=Math.cos(r),i=Math.sin(r),o=1-a,s=t.x,n=t.y,l=t.z,h=o*s,d=o*n;return this.set(h*s+a,h*n-i*l,h*l+i*n,0,h*n+i*l,d*n+a,d*l-i*s,0,h*l-i*n,d*l+i*s,o*l*l+a,0,0,0,0,1),this}makeScale(t,r,a){return this.set(t,0,0,0,0,r,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,r,a,i,o,s){return this.set(1,a,o,0,t,1,s,0,r,i,1,0,0,0,0,1),this}compose(t,r,a){let i=this.elements,o=r._x,s=r._y,n=r._z,l=r._w,h=o+o,d=s+s,c=n+n,u=o*h,f=o*d,m=o*c,g=s*d,b=s*c,v=n*c,M=l*h,E=l*d,R=l*c,O=a.x,P=a.y,U=a.z;return i[0]=(1-(g+v))*O,i[1]=(f+R)*O,i[2]=(m-E)*O,i[3]=0,i[4]=(f-R)*P,i[5]=(1-(u+v))*P,i[6]=(b+M)*P,i[7]=0,i[8]=(m+E)*U,i[9]=(b-M)*U,i[10]=(1-(u+g))*U,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,r,a){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let o=this.determinantAffine();if(o===0)return a.set(1,1,1),r.identity(),this;let s=Pr.set(i[0],i[1],i[2]).length(),n=Pr.set(i[4],i[5],i[6]).length(),l=Pr.set(i[8],i[9],i[10]).length();o<0&&(s=-s),bt.copy(this);let h=1/s,d=1/n,c=1/l;return bt.elements[0]*=h,bt.elements[1]*=h,bt.elements[2]*=h,bt.elements[4]*=d,bt.elements[5]*=d,bt.elements[6]*=d,bt.elements[8]*=c,bt.elements[9]*=c,bt.elements[10]*=c,r.setFromRotationMatrix(bt),a.x=s,a.y=n,a.z=l,this}makePerspective(t,r,a,i,o,s,n=2e3,l=!1){let h=this.elements,d=2*o/(r-t),c=2*o/(a-i),u=(r+t)/(r-t),f=(a+i)/(a-i),m,g;if(l)m=o/(s-o),g=s*o/(s-o);else if(n===2e3)m=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(n===2001)m=-s/(s-o),g=-s*o/(s-o);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return h[0]=d,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,r,a,i,o,s,n=2e3,l=!1){let h=this.elements,d=2/(r-t),c=2/(a-i),u=-(r+t)/(r-t),f=-(a+i)/(a-i),m,g;if(l)m=1/(s-o),g=s/(s-o);else if(n===2e3)m=-2/(s-o),g=-(s+o)/(s-o);else if(n===2001)m=-1/(s-o),g=-o/(s-o);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return h[0]=d,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=c,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<16;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<16;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t[r+9]=a[9],t[r+10]=a[10],t[r+11]=a[11],t[r+12]=a[12],t[r+13]=a[13],t[r+14]=a[14],t[r+15]=a[15],t}},Pr=new y,bt=new de,rh=new y(0,0,0),ah=new y(1,1,1),ir=new y,Za=new y,Je=new y,Tn=new de,An=new lr,Si=class Zn{constructor(t=0,r=0,a=0,i=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=a,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,a,i=this._order){return this._x=t,this._y=r,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,a=!0){let i=t.elements,o=i[0],s=i[4],n=i[8],l=i[1],h=i[5],d=i[9],c=i[2],u=i[6],f=i[10];switch(r){case"XYZ":this._y=Math.asin(J(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-J(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(n,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,o),this._z=0);break;case"ZXY":this._x=Math.asin(J(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-J(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(J(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-c,o)):(this._x=0,this._y=Math.atan2(n,f));break;case"XZY":this._z=Math.asin(-J(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(n,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,a){return Tn.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tn,r,a)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return An.setFromEuler(this),this.setFromQuaternion(An,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var ih=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oh=0,Rn=new y,Ur=new lr,Bt=new de,Ja=new y,Ta=new y,sh=new y,nh=new lr,kn=new y(1,0,0),Ln=new y(0,1,0),Cn=new y(0,0,1),In={type:"added"},lh={type:"removed"},Fr={type:"childadded",child:null},po={type:"childremoved",child:null},mo=!0,go=!0,Ei=class Jn extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jn.DEFAULT_UP.clone();let t=new y,r=new Si,a=new lr,i=new y(1,1,1);r._onChange(function(){a.setFromEuler(r,!1)}),a._onChange(function(){r.setFromQuaternion(a,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new q}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ur.setFromAxisAngle(t,r),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,r){return Ur.setFromAxisAngle(t,r),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(kn,t)}rotateY(t){return this.rotateOnAxis(Ln,t)}rotateZ(t){return this.rotateOnAxis(Cn,t)}translateOnAxis(t,r){return Rn.copy(t).applyQuaternion(this.quaternion),this.position.add(Rn.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(kn,t)}translateY(t){return this.translateOnAxis(Ln,t)}translateZ(t){return this.translateOnAxis(Cn,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bt.copy(this.matrixWorld).invert())}lookAt(t,r,a){t.isVector3?Ja.copy(t):Ja.set(t,r,a);let i=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bt.lookAt(Ta,Ja,this.up):Bt.lookAt(Ja,Ta,this.up),this.quaternion.setFromRotationMatrix(Bt),i&&(Bt.extractRotation(i.matrixWorld),Ur.setFromRotationMatrix(Bt),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?pe("Object3D.add: object can't be added as a child of itself.",t):t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(In),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(lh),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(In),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let a=0,i=this.children.length;a<i;a++){let o=this.children[a].getObjectByProperty(t,r);if(o!==void 0)return o}}getObjectsByProperty(t,r,a=[]){this[t]===r&&a.push(this);let i=this.children;for(let o=0,s=i.length;o<s;o++)i[o].getObjectsByProperty(t,r,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,sh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,nh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,a=t.y,i=t.z,o=this.matrix.elements;o[12]+=r-o[0]*r-o[4]*a-o[8]*i,o[13]+=a-o[1]*r-o[5]*a-o[9]*i,o[14]+=i-o[2]*r-o[6]*a-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].updateMatrixWorld(t)}updateWorldMatrix(t,r,a=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),r===!0){let o=this.children;for(let s=0,n=o.length;s<n;s++)o[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let r=t===void 0||typeof t=="string",a={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(n=>({...n})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let c=l[h];o(t.shapes,c)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,h=this.material.length;l<h;l++)n.push(o(t.materials,this.material[l]));i.material=n}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let n=0;n<this.children.length;n++)i.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];i.animations.push(o(t.animations,l))}}if(r){let n=s(t.geometries),l=s(t.materials),h=s(t.textures),d=s(t.images),c=s(t.shapes),u=s(t.skeletons),f=s(t.animations),m=s(t.nodes);n.length>0&&(a.geometries=n),l.length>0&&(a.materials=l),h.length>0&&(a.textures=h),d.length>0&&(a.images=d),c.length>0&&(a.shapes=c),u.length>0&&(a.skeletons=u),f.length>0&&(a.animations=f),m.length>0&&(a.nodes=m)}return a.object=i,a;function s(n){let l=[];for(let h in n){let d=n[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let a=0;a<t.children.length;a++){let i=t.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return br('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){br('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return br('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){br('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}};Ei.DEFAULT_UP=new y(0,1,0);var Qn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_t={h:0,s:0,l:0},fr={h:0,s:0,l:0};function bo(e,t,r){return r<0&&(r+=1),r>1&&--r,r<1/6?e+(t-e)*6*r:r<.5?t:r<2/3?e+(t-e)*6*(2/3-r):e}var be=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){return t===void 0&&r===void 0?e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e):this.setRGB(e,t,r),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=gt.workingColorSpace){return this.r=e,this.g=t,this.b=r,gt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=gt.workingColorSpace){if(e=(function(i,o){return(i%o+o)%o})(e,1),t=J(t,0,1),r=J(r,0,1),t===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,o=2*r-i;this.r=bo(o,i,e+1/3),this.g=bo(o,i,e),this.b=bo(o,i,e-1/3)}return gt.colorSpaceToWorking(this,a),this}setStyle(e,t=Lt){function r(i){i!==void 0&&parseFloat(i)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=a[1],o=i.length;if(o===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(i,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let r=Qn[e.toLowerCase()];return r===void 0?Ie("Color: Unknown color "+e):this.setHex(r,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return gt.workingToColorSpace(Ue.copy(this),e),Math.round(J(Ue.r*255,0,255))*65536+Math.round(J(Ue.g*255,0,255))*256+Math.round(J(Ue.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Ue.copy(this),t);let r=Ue.r,a=Ue.g,i=Ue.b,o=Math.max(r,a,i),s=Math.min(r,a,i),n,l,h=(s+o)/2;if(s===o)l=n=0;else{let d=o-s;switch(l=h<=.5?d/(o+s):d/(2-o-s),o){case r:n=(a-i)/d+(a<i?6:0);break;case a:n=(i-r)/d+2;break;case i:n=(r-a)/d+4}n/=6}return e.h=n,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Ue.copy(this),t),e.r=Ue.r,e.g=Ue.g,e.b=Ue.b,e}getStyle(e=Lt){gt.workingToColorSpace(Ue.copy(this),e);let t=Ue.r,r=Ue.g,a=Ue.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`:`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`}offsetHSL(e,t,r){return this.getHSL(_t),this.setHSL(_t.h+e,_t.s+t,_t.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(_t),e.getHSL(fr),_t.s===0&&(_t.h=fr.h),fr.s===0&&(fr.h=_t.h);let r=no(_t.h,fr.h,t),a=no(_t.s,fr.s,t),i=no(_t.l,fr.l,t);return this.setHSL(r,a,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,a=this.b,i=e.elements;return this.r=i[0]*t+i[3]*r+i[6]*a,this.g=i[1]*t+i[4]*r+i[7]*a,this.b=i[2]*t+i[5]*r+i[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new be;be.NAMES=Qn;var vt=new y,Ht=new y,_o=new y,zt=new y,Br=new y,Hr=new y,Nn=new y,vo=new y,xo=new y,yo=new y,wo=new et,Mo=new et,So=new et,No=class jr{constructor(t=new y,r=new y,a=new y){this.a=t,this.b=r,this.c=a}static getNormal(t,r,a,i){i.subVectors(a,r),vt.subVectors(t,r),i.cross(vt);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,r,a,i,o){vt.subVectors(i,r),Ht.subVectors(a,r),_o.subVectors(t,r);let s=vt.dot(vt),n=vt.dot(Ht),l=vt.dot(_o),h=Ht.dot(Ht),d=Ht.dot(_o),c=s*h-n*n;if(c===0)return o.set(0,0,0),null;let u=1/c,f=(h*l-n*d)*u,m=(s*d-n*l)*u;return o.set(1-f-m,m,f)}static containsPoint(t,r,a,i){return this.getBarycoord(t,r,a,i,zt)!==null&&zt.x>=0&&zt.y>=0&&zt.x+zt.y<=1}static getInterpolation(t,r,a,i,o,s,n,l){return this.getBarycoord(t,r,a,i,zt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zt.x),l.addScaledVector(s,zt.y),l.addScaledVector(n,zt.z),l)}static getInterpolatedAttribute(t,r,a,i,o,s){return wo.setScalar(0),Mo.setScalar(0),So.setScalar(0),wo.fromBufferAttribute(t,r),Mo.fromBufferAttribute(t,a),So.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(wo,o.x),s.addScaledVector(Mo,o.y),s.addScaledVector(So,o.z),s}static isFrontFacing(t,r,a,i){return vt.subVectors(a,r),Ht.subVectors(t,r),vt.cross(Ht).dot(i)<0}set(t,r,a){return this.a.copy(t),this.b.copy(r),this.c.copy(a),this}setFromPointsAndIndices(t,r,a,i){return this.a.copy(t[r]),this.b.copy(t[a]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,r,a,i){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vt.subVectors(this.c,this.b),Ht.subVectors(this.a,this.b),vt.cross(Ht).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return jr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return jr.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,a,i,o){return jr.getInterpolation(t,this.a,this.b,this.c,r,a,i,o)}containsPoint(t){return jr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let a=this.a,i=this.b,o=this.c,s,n;Br.subVectors(i,a),Hr.subVectors(o,a),vo.subVectors(t,a);let l=Br.dot(vo),h=Hr.dot(vo);if(l<=0&&h<=0)return r.copy(a);xo.subVectors(t,i);let d=Br.dot(xo),c=Hr.dot(xo);if(d>=0&&c<=d)return r.copy(i);let u=l*c-d*h;if(u<=0&&l>=0&&d<=0&&l-d>0)return s=l/(l-d),r.copy(a).addScaledVector(Br,s);yo.subVectors(t,o);let f=Br.dot(yo),m=Hr.dot(yo);if(m>=0&&f<=m)return r.copy(o);let g=f*h-l*m;if(g<=0&&h>=0&&m<=0)return n=h/(h-m),r.copy(a).addScaledVector(Hr,n);let b=d*m-f*c;if(b<=0&&c-d>=0&&f-m>=0)return Nn.subVectors(o,i),n=(c-d)/(c-d+(f-m)),r.copy(i).addScaledVector(Nn,n);let v=1/(b+g+u);return s=g*v,n=u*v,r.copy(a).addScaledVector(Br,s).addScaledVector(Hr,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zr=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let i=r.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,s=i.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,xt):xt.fromBufferAttribute(i,o),xt.applyMatrix4(e.matrixWorld),this.expandByPoint(xt);else e.boundingBox===void 0?(r.boundingBox===null&&r.computeBoundingBox(),Qa.copy(r.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let a=e.children;for(let i=0,o=a.length;i<o;i++)this.expandByObject(a[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,xt),xt.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Aa),ei.subVectors(this.max,Aa),zr.subVectors(e.a,Aa),Gr.subVectors(e.b,Aa),Wr.subVectors(e.c,Aa),!Eo(hh,zr,Gr,Wr,ei)))return!1;or.subVectors(Gr,zr),sr.subVectors(Wr,Gr),pr.subVectors(zr,Wr);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-pr.z,pr.y,or.z,0,-or.x,sr.z,0,-sr.x,pr.z,0,-pr.x,-or.y,or.x,0,-sr.y,sr.x,0,-pr.y,pr.x,0];return Eo(t,zr,Gr,Wr,ei)?(ti.crossVectors(or,sr),t=[ti.x,ti.y,ti.z],Eo(t,zr,Gr,Wr,ei)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Gt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gt=[new y,new y,new y,new y,new y,new y,new y,new y],xt=new y,Qa=new Zr,zr=new y,Gr=new y,Wr=new y,or=new y,sr=new y,pr=new y,Aa=new y,ei=new y,ti=new y,mr=new y,hh=[1,0,0,0,1,0,0,0,1];function Eo(e,t,r,a,i){for(let o=0,s=e.length-3;o<=s;o+=3){mr.fromArray(e,o);let n=i.x*Math.abs(mr.x)+i.y*Math.abs(mr.y)+i.z*Math.abs(mr.z),l=t.dot(mr),h=r.dot(mr),d=a.dot(mr);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>n)return!1}return!0}var Re=new y,ri=new Q,dh=0,_r=class extends Kr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dh++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=r,this.usage=35044,this.updateRanges=[],this.gpuType=q0,this.version=0,this._normalizationScale=e===void 0?void 0:Po(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,i=this.itemSize;a<i;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix3(e),this.setXY(t,ri.x,ri.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Re.fromBufferAttribute(this,t),Re.applyMatrix3(e),this.setXYZ(t,Re.x,Re.y,Re.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Re.fromBufferAttribute(this,t),Re.applyMatrix4(e),this.setXYZ(t,Re.x,Re.y,Re.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Re.fromBufferAttribute(this,t),Re.applyNormalMatrix(e),this.setXYZ(t,Re.x,Re.y,Re.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Re.fromBufferAttribute(this,t),Re.transformDirection(e),this.setXYZ(t,Re.x,Re.y,Re.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?X0(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Y0(e,this.array):Math.round(e*t)}},ch=class extends _r{constructor(e,t,r){super(new Uint16Array(e),t,r)}},uh=class extends _r{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Do=class extends _r{constructor(e,t,r){super(new Float32Array(e),t,r)}},fh=new Zr,Ra=new y,To=new y,vr=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t===void 0?fh.setFromPoints(e).getCenter(r):r.copy(t);let a=0;for(let i=0,o=e.length;i<o;i++)a=Math.max(a,r.distanceToSquared(e[i]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ra.subVectors(e,this.center);let t=Ra.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Ra,a/r),this.radius+=a}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ra.copy(e.center).add(To)),this.expandByPoint(Ra.copy(e.center).sub(To)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ph=0,lt=new de,Ao=new Ei,Vr=new y,Qe=new Zr,ka=new Zr,Rt=new y,ai=new y,ii=new y,Fo=class el extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new((function(r){for(let a=r.length-1;a>=0;--a)if(r[a]>=65535)return!0;return!1})(t)?uh:ch)(t,1):t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,a=0){this.groups.push({start:t,count:r,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let o=new q().getNormalMatrix(t);a.applyNormalMatrix(o),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return lt.makeRotationFromQuaternion(t),this.applyMatrix4(lt),this}rotateX(t){return lt.makeRotationX(t),this.applyMatrix4(lt),this}rotateY(t){return lt.makeRotationY(t),this.applyMatrix4(lt),this}rotateZ(t){return lt.makeRotationZ(t),this.applyMatrix4(lt),this}translate(t,r,a){return lt.makeTranslation(t,r,a),this.applyMatrix4(lt),this}scale(t,r,a){return lt.makeScale(t,r,a),this.applyMatrix4(lt),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let a=[];for(let i=0,o=t.length;i<o;i++){let s=t[i];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Do(a,3))}else{let a=Math.min(t.length,r.count);for(let i=0;i<a;i++){let o=t[i];r.setXYZ(i,o.x,o.y,o.z||0)}t.length>r.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let a=0,i=r.length;a<i;a++){let o=r[a];Qe.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Qe.min),ii.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(ai),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);else if(t){let a=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),r)for(let o=0,s=r.length;o<s;o++){let n=r[o];ka.setFromBufferAttribute(n),this.morphTargetsRelative?(ai.addVectors(Qe.min,ka.min),ii.addVectors(Qe.max,ka.max),Qe.expandByPoint(ai),Qe.expandByPoint(ii)):(Qe.expandByPoint(ka.min),Qe.expandByPoint(ka.max))}Qe.getCenter(a);let i=0;for(let o=0,s=t.count;o<s;o++)Rt.fromBufferAttribute(t,o),i=Math.max(i,a.distanceToSquared(Rt));if(r)for(let o=0,s=r.length;o<s;o++){let n=r[o],l=this.morphTargetsRelative;for(let h=0,d=n.count;h<d;h++)Rt.fromBufferAttribute(n,h),l&&(Vr.fromBufferAttribute(t,h),Rt.add(Vr)),i=Math.max(i,a.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=r.position,i=r.normal,o=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==a.count)&&(s=new _r(new Float32Array(4*a.count),4),this.setAttribute("tangent",s));let n=[],l=[],h=new Uint8Array(a.count);for(let B=0;B<a.count;B++)n[B]=new y,l[B]=new y;let d=new y,c=new y,u=new y,f=new Q,m=new Q,g=new Q,b=new y,v=new y;function M(B,F,Y){h[B]=h[F]=h[Y]=1,d.fromBufferAttribute(a,B),c.fromBufferAttribute(a,F),u.fromBufferAttribute(a,Y),f.fromBufferAttribute(o,B),m.fromBufferAttribute(o,F),g.fromBufferAttribute(o,Y),c.sub(d),u.sub(d),m.sub(f),g.sub(f);let ee=1/(m.x*g.y-g.x*m.y);isFinite(ee)&&(b.copy(c).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(ee),v.copy(u).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(ee),n[B].add(b),n[F].add(b),n[Y].add(b),l[B].add(v),l[F].add(v),l[Y].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let B=0,F=E.length;B<F;++B){let Y=E[B],ee=Y.start,se=Y.count;for(let ue=ee,re=Math.min(t.count,ee+se);ue<re;ue+=3)M(t.getX(ue+0),t.getX(ue+1),t.getX(ue+2))}let R=new y,O=new y,P=new y,U=new y;function le(B){P.fromBufferAttribute(i,B),U.copy(P);let F=n[B];R.copy(F),R.sub(P.multiplyScalar(P.dot(F))).normalize(),R.lengthSq()===0&&(Math.abs(U.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(U,R).normalize()),O.crossVectors(U,F);let Y=O.dot(l[B])<0?-1:1;s.setXYZW(B,R.x,R.y,R.z,Y)}for(let B=0,F=a.count;B<F;++B)h[B]&&le(B);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==r.count)a=new _r(new Float32Array(r.count*3),3),this.setAttribute("normal",a);else for(let u=0,f=a.count;u<f;u++)a.setXYZ(u,0,0,0);let i=new y,o=new y,s=new y,n=new y,l=new y,h=new y,d=new y,c=new y;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),g=t.getX(u+1),b=t.getX(u+2);i.fromBufferAttribute(r,m),o.fromBufferAttribute(r,g),s.fromBufferAttribute(r,b),d.subVectors(s,o),c.subVectors(i,o),d.cross(c),n.fromBufferAttribute(a,m),l.fromBufferAttribute(a,g),h.fromBufferAttribute(a,b),n.add(d),l.add(d),h.add(d),a.setXYZ(m,n.x,n.y,n.z),a.setXYZ(g,l.x,l.y,l.z),a.setXYZ(b,h.x,h.y,h.z)}else for(let u=0,f=r.count;u<f;u+=3)i.fromBufferAttribute(r,u+0),o.fromBufferAttribute(r,u+1),s.fromBufferAttribute(r,u+2),d.subVectors(s,o),c.subVectors(i,o),d.cross(c),a.setXYZ(u+0,d.x,d.y,d.z),a.setXYZ(u+1,d.x,d.y,d.z),a.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,a=t.count;r<a;r++)Rt.fromBufferAttribute(t,r),Rt.normalize(),t.setXYZ(r,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function t(n,l){let h=n.array,d=n.itemSize,c=n.normalized,u=new h.constructor(l.length*d),f=0,m=0;for(let g=0,b=l.length;g<b;g++){f=n.isInterleavedBufferAttribute?l[g]*n.data.stride+n.offset:l[g]*d;for(let v=0;v<d;v++)u[m++]=h[f++]}return new _r(u,d,c)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new el,a=this.index.array,i=this.attributes;for(let n in i){let l=t(i[n],a);r.setAttribute(n,l)}let o=this.morphAttributes;for(let n in o){let l=[],h=o[n];for(let d=0,c=h.length;d<c;d++){let u=t(h[d],a);l.push(u)}r.morphAttributes[n]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let n=0,l=s.length;n<l;n++){let h=s[n];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let a=this.attributes;for(let l in a){let h=a[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let c=0,u=h.length;c<u;c++){let f=h[c];d.push(f.toJSON(t.data))}d.length>0&&(i[l]=d,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let i=t.attributes;for(let h in i){let d=i[h];this.setAttribute(h,d.clone(r))}let o=t.morphAttributes;for(let h in o){let d=[],c=o[h];for(let u=0,f=c.length;u<f;u++)d.push(c[u].clone(r));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,d=s.length;h<d;h++){let c=s[h];this.addGroup(c.start,c.count,c.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tu=new y;var Ro=new y,mh=new y,gh=new q,bh=class{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let a=Ro.subVectors(r,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let a=e.delta(Ro),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/i;return r===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(a,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||gh.getNormalMatrix(e),a=this.coplanarPoint(Ro).applyMatrix4(e),i=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_h=0,tl=class extends Kr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Ia(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];a===void 0?Ie(`Material: '${t}' is not a property of THREE.${this.type}.`):a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(i){let o=[];for(let s in i){let n=i[s];delete n.metadata,o.push(n)}return o}if(t){let i=a(e.textures),o=a(e.images);i.length>0&&(r.textures=i),o.length>0&&(r.images=o)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new bh().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Q().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let a=t.length;r=Array(a);for(let i=0;i!==a;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Au=new y,Ru=new y,ku=new y,Lu=new Q,Cu=new Q,Iu=new de,Nu=new y,Du=new y,Ou=new y,Pu=new Q,Uu=new Q,Fu=new Q;var Wt=new y,ko=new y,oi=new y,si=new y,Ti=class{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wt.copy(this.origin).addScaledVector(this.direction,t),Wt.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){ko.copy(e).add(t).multiplyScalar(.5),oi.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ko);let i=e.distanceTo(t)*.5,o=-this.direction.dot(oi),s=si.dot(this.direction),n=-si.dot(oi),l=si.lengthSq(),h=Math.abs(1-o*o),d,c,u,f;if(h>0)if(d=o*n-s,c=o*s-n,f=i*h,d>=0)if(c>=-f)if(c<=f){let m=1/h;d*=m,c*=m,u=d*(d+o*c+2*s)+c*(o*d+c+2*n)+l}else c=i,d=Math.max(0,-(o*c+s)),u=-d*d+c*(c+2*n)+l;else c=-i,d=Math.max(0,-(o*c+s)),u=-d*d+c*(c+2*n)+l;else c<=-f?(d=Math.max(0,-(-o*i+s)),c=d>0?-i:Math.min(Math.max(-i,-n),i),u=-d*d+c*(c+2*n)+l):c<=f?(d=0,c=Math.min(Math.max(-i,-n),i),u=c*(c+2*n)+l):(d=Math.max(0,-(o*i+s)),c=d>0?i:Math.min(Math.max(-i,-n),i),u=-d*d+c*(c+2*n)+l);else c=o>0?-i:i,d=Math.max(0,-(o*c+s)),u=-d*d+c*(c+2*n)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(ko).addScaledVector(oi,c),u}intersectSphere(e,t){if(e.radius<0)return null;Wt.subVectors(e.center,this.origin);let r=Wt.dot(this.direction),a=Wt.dot(Wt)-r*r,i=e.radius*e.radius;if(a>i)return null;let o=Math.sqrt(i-a),s=r-o,n=r+o;return n<0?null:s<0?this.at(n,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,i,o,s,n,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,c=this.origin;return l>=0?(r=(e.min.x-c.x)*l,a=(e.max.x-c.x)*l):(r=(e.max.x-c.x)*l,a=(e.min.x-c.x)*l),h>=0?(i=(e.min.y-c.y)*h,o=(e.max.y-c.y)*h):(i=(e.max.y-c.y)*h,o=(e.min.y-c.y)*h),r>o||i>a||((i>r||isNaN(r))&&(r=i),(o<a||isNaN(a))&&(a=o),d>=0?(s=(e.min.z-c.z)*d,n=(e.max.z-c.z)*d):(s=(e.max.z-c.z)*d,n=(e.min.z-c.z)*d),r>n||s>a)||((s>r||r!==r)&&(r=s),(n<a||a!==a)&&(a=n),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Wt)!==null}intersectTriangle(e,t,r,a,i){let o=this.origin,s=this.direction,n=s.x,l=s.y,h=s.z,d=e.x-o.x,c=e.y-o.y,u=e.z-o.z,f=t.x-o.x,m=t.y-o.y,g=t.z-o.z,b=r.x-o.x,v=r.y-o.y,M=r.z-o.z,E=Math.abs(n),R=Math.abs(l),O=Math.abs(h),P,U,le,B,F,Y,ee,se,ue,re,Oe,je;if(E>=R&&E>=O?(le=n,Y=d,ue=f,je=b,n>=0?(P=l,U=h,B=c,F=u,ee=m,se=g,re=v,Oe=M):(P=h,U=l,B=u,F=c,ee=g,se=m,re=M,Oe=v)):R>=O?(le=l,Y=c,ue=m,je=v,l>=0?(P=h,U=n,B=u,F=d,ee=g,se=f,re=M,Oe=b):(P=n,U=h,B=d,F=u,ee=f,se=g,re=b,Oe=M)):(le=h,Y=u,ue=g,je=M,h>=0?(P=n,U=l,B=d,F=c,ee=f,se=m,re=b,Oe=v):(P=l,U=n,B=c,F=d,ee=m,se=f,re=v,Oe=b)),le===0)return null;let ot=P/le,Ke=U/le,Rr=1/le,cr=B-ot*Y,rs=F-Ke*Y,as=ee-ot*ue,is=se-Ke*ue,os=re-ot*je,ss=Oe-Ke*je,ra=os*is-ss*as,aa=cr*ss-rs*os,ia=as*rs-is*cr;if(a){if(ra<0||aa<0||ia<0)return null}else if((ra<0||aa<0||ia<0)&&(ra>0||aa>0||ia>0))return null;let Ui=ra+aa+ia;if(Ui===0)return null;let Fi=Rr*(ra*Y+aa*ue+ia*je);return(Ui>0?Fi<0:Fi>0)?null:this.at(Fi/Ui,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rl=class extends tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dn=new de,gr=new Ti,ni=new vr,On=new y,li=new y,hi=new y,di=new y,Pn=new y,Un=new y,Fn=new y,ci=new Q,ui=new Q,fi=new Q,Lo=new et,pi=new et,Bn=new y,mi=new y,al=class extends Ei{constructor(e=new Fo,t=new rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let a=this.geometry,i=a.attributes[e],o=a.morphAttributes[e],s=a.morphTargetsRelative;r.fromBufferAttribute(i,t);let n=this.morphTargetInfluences;if(o&&n){pi.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=n[l];d!==0&&(Lo.fromBufferAttribute(o[l],t),s?pi.addScaledVector(Lo,d):pi.addScaledVector(Lo.sub(r),d))}r.add(pi)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.material,i=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ni.copy(r.boundingSphere),ni.applyMatrix4(i),gr.copy(e.ray).recast(e.near),ni.containsPoint(gr.origin)===!1&&(gr.intersectSphere(ni,On)===null||gr.origin.distanceToSquared(On)>(e.far-e.near)**2)||(Dn.copy(i).invert(),gr.copy(e.ray).applyMatrix4(Dn),(r.boundingBox===null||gr.intersectsBox(r.boundingBox)!==!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,r){let a,i=this.geometry,o=this.material,s=i.index,n=i.attributes.position,l=i.attributes.uv,h=i.attributes.uv1,d=i.attributes.normal,c=i.groups,u=i.drawRange;if(s!==null)if(Array.isArray(o))for(let f=0,m=c.length;f<m;f++){let g=c[f],b=o[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(s.count,Math.min(g.start+g.count,u.start+u.count));for(let E=v,R=M;E<R;E+=3){let O=s.getX(E),P=s.getX(E+1),U=s.getX(E+2);(a=gi(this,b,e,r,l,h,d,O,P,U))&&(a.faceIndex=Math.floor(E/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let f=Math.max(0,u.start),m=Math.min(s.count,u.start+u.count);for(let g=f,b=m;g<b;g+=3){let v=s.getX(g),M=s.getX(g+1),E=s.getX(g+2);(a=gi(this,o,e,r,l,h,d,v,M,E))&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(n!==void 0)if(Array.isArray(o))for(let f=0,m=c.length;f<m;f++){let g=c[f],b=o[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(n.count,Math.min(g.start+g.count,u.start+u.count));for(let E=v,R=M;E<R;E+=3){let O=E,P=E+1,U=E+2;(a=gi(this,b,e,r,l,h,d,O,P,U))&&(a.faceIndex=Math.floor(E/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let f=Math.max(0,u.start),m=Math.min(n.count,u.start+u.count);for(let g=f,b=m;g<b;g+=3){let v=g,M=g+1,E=g+2;(a=gi(this,o,e,r,l,h,d,v,M,E))&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function gi(e,t,r,a,i,o,s,n,l,h){e.getVertexAttribute("position",n,li),e.getVertexAttribute("position",l,hi),e.getVertexAttribute("position",h,di);let d=(function(c,u,f,m,g,b,v,M){if((u.side===1?m.intersectTriangle(v,b,g,!0,M):m.intersectTriangle(g,b,v,u.side===0,M))===null)return null;mi.copy(M),mi.applyMatrix4(c.matrixWorld);let E=f.ray.origin.distanceTo(mi);return E<f.near||E>f.far?null:{distance:E,point:mi.clone(),object:c}})(e,t,r,a,li,hi,di,Bn);if(d){let c=new y;No.getBarycoord(Bn,li,hi,di,c),i&&(e.getVertexAttribute("uv",n,ci),e.getVertexAttribute("uv",l,ui),e.getVertexAttribute("uv",h,fi),d.uv=new Q().addScaledVector(ci,c.x).addScaledVector(ui,c.y).addScaledVector(fi,c.z)),o&&(e.getVertexAttribute("uv1",n,ci),e.getVertexAttribute("uv1",l,ui),e.getVertexAttribute("uv1",h,fi),d.uv1=new Q().addScaledVector(ci,c.x).addScaledVector(ui,c.y).addScaledVector(fi,c.z)),s&&(e.getVertexAttribute("normal",n,Pn),e.getVertexAttribute("normal",l,Un),e.getVertexAttribute("normal",h,Fn),d.normal=new y().addScaledVector(Pn,c.x).addScaledVector(Un,c.y).addScaledVector(Fn,c.z),d.normal.dot(a.direction)>0&&d.normal.multiplyScalar(-1));let u={a:n,b:l,c:h,normal:new y,materialIndex:0};No.getNormal(li,hi,di,u.normal),d.face=u,d.barycoord=c}return d}var Bu=new et,Hu=new et,zu=new et,Gu=new et,Wu=new et,Vu=new y,qu=new vr,ju=new de,$u=new Ti;var Xu=new de,Yu=new de;var Ku=new de,Zu=new de;var Ju=new Zr,Qu=new de,e1=new al,t1=new vr;var r1=new vr,a1=new Q(.5,.5),i1=new y;var o1=new de;var s1=new y,n1=new y,l1=new de,h1=new Ti,d1=new vr,c1=new y,u1=new y;var f1=new y,p1=new y;var m1=new de,g1=new Ti,b1=new vr,_1=new y;var vh=class extends qt{constructor(e=[],t=301,r,a,i,o,s,n,l,h){super(e,t,r,a,i,o,s,n,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var il=class extends qt{constructor(e,t,r=$n,a,i,o,s=nr,n=nr,l,h=Xn,d=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},a,i,o,s,n,h,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xh=class extends il{constructor(e,t=$n,r=301,a,i,o=nr,s=nr,n,l=Xn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,r,a,i,o,s,n,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var v1=new y,x1=new y,y1=new y,w1=new No;function Bo(e){let t={};for(let r in e){t[r]={};for(let a in e[r]){let i=e[r][a];if(Hn(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][a]=null):t[r][a]=i.clone();else if(Array.isArray(i))if(Hn(i[0])){let o=[];for(let s=0,n=i.length;s<n;s++)o[s]=i[s].clone();t[r][a]=o}else t[r][a]=i.slice();else t[r][a]=i}}return t}function Ge(e){let t={};for(let r=0;r<e.length;r++){let a=Bo(e[r]);for(let i in a)t[i]=a[i]}return t}function Hn(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}var zn={clone:Bo,merge:Ge},yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends tl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yh,this.fragmentShader=wh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bo(e.uniforms),this.uniformsGroups=(function(t){let r=[];for(let a=0;a<t.length;a++)r.push(t[a].clone());return r})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let i=this.uniforms[a].value;i&&i.isTexture?t.uniforms[a]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[a]={type:"m4",value:i.toArray()}:t.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new be().setHex(a.value);break;case"v2":this.uniforms[r].value=new Q().fromArray(a.value);break;case"v3":this.uniforms[r].value=new y().fromArray(a.value);break;case"v4":this.uniforms[r].value=new et().fromArray(a.value);break;case"m3":this.uniforms[r].value=new q().fromArray(a.value);break;case"m4":this.uniforms[r].value=new de().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};function qr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function _i(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Na=class{constructor(e,t,r,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a===void 0?new t.constructor(r):a,this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,a=t[r],i=t[r-1];r:{e:{let o;t:{a:if(!(e<a)){for(let s=r+2;;){if(a===void 0){if(e<i)break a;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(i=a,a=t[++r],e<a)break e}o=t.length;break t}if(!(e>=i)){let s=t[1];e<s&&(r=2,i=s);for(let n=r-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===n)break;if(a=i,i=t[--r-1],e>=i)break e}o=r,r=0;break t}break r}for(;r<o;){let s=r+o>>>1;e<t[s]?o=s:r=s+1}if(a=t[r],(i=t[r-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,i,a)}return this.interpolate_(r,i,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,a=this.valueSize,i=e*a;for(let o=0;o!==a;++o)t[o]=r[i+o];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mh=class extends Na{constructor(e,t,r,a){super(e,t,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,r){let a=this.parameterPositions,i=e-2,o=e+1,s=a[i],n=a[o];if(s===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,s=2*t-r;break;case 2402:i=a.length-2,s=t+a[i]-a[i+1];break;default:i=e,s=r}if(n===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,n=2*r-t;break;case 2402:o=1,n=r+a[1]-a[0];break;default:o=e-1,n=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(n-r),this._offsetPrev=i*h,this._offsetNext=o*h}interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,h=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,u=this._weightNext,f=(r-t)/(a-t),m=f*f,g=m*f,b=-c*g+2*c*m-c*f,v=(1+c)*g+(-1.5-2*c)*m+(-.5+c)*f+1,M=(-1-u)*g+(1.5+u)*m+.5*f,E=u*g-u*m;for(let R=0;R!==s;++R)i[R]=b*o[h+R]+v*o[l+R]+M*o[n+R]+E*o[d+R];return i}},Sh=class extends Na{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,h=(r-t)/(a-t),d=1-h;for(let c=0;c!==s;++c)i[c]=o[l+c]*d+o[n+c]*h;return i}},Eh=class extends Na{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Th=class extends Na{interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(r-t)/(a-t),m=1-f;for(let g=0;g!==s;++g)i[g]=o[l+g]*m+o[n+g]*f;return i}let c=s*2,u=e-1;for(let f=0;f!==s;++f){let m=o[l+f],g=o[n+f],b=u*c+f*2,v=d[b],M=d[b+1],E=e*c+f*2,R=h[E],O=h[E+1],P=Rh(r,t,v,R,a);i[f]=ol(P,m,M,O,g)}return i}};function ol(e,t,r,a,i){let o=1-e;return o*o*o*t+3*o*o*e*r+3*o*e*e*a+e*e*e*i}function Ah(e,t,r,a,i){let o=1-e;return 3*o*o*(r-t)+6*o*e*(a-r)+3*e*e*(i-a)}function Rh(e,t,r,a,i){let o=(e-t)/(i-t);for(let s=0;s<8;s++){let n=ol(o,t,r,a,i)-e;if(Math.abs(n)<1e-10)break;let l=Ah(o,t,r,a,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-n/l))}return o}var Ct=class{constructor(e,t,r,a){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(r.interpolation=a),_i(e.settings)&&(r.settings={inTangents:qr(e.settings.inTangents,Array),outTangents:qr(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mi:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(r);return Ie("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mi;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]+=e;_i(this.settings)&&(Gn(this.settings.inTangents,e),Gn(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]*=e;_i(this.settings)&&(Wn(this.settings.inTangents,e),Wn(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,a=r.length,i=0,o=a-1;for(;i!==a&&r[i]<e;)++i;for(;o!==-1&&r[o]>t;)--o;if(++o,i!==0||o!==a){i>=o&&(o=Math.max(o,1),i=o-1);let s=this.getValueSize();this.times=r.slice(i,o),this.values=this.values.slice(i*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,a=this.values,i=r.length;i===0&&(pe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==i;s++){let n=r[s];if(typeof n=="number"&&isNaN(n)){pe("KeyframeTrack: Time is not a valid number.",this,s,n),e=!1;break}if(o!==null&&o>n){pe("KeyframeTrack: Out of order keys.",this,s,n,o),e=!1;break}o=n}if(a!==void 0&&ArrayBuffer.isView(a)&&!(a instanceof DataView))for(let s=0,n=a.length;s!==n;++s){let l=a[s];if(isNaN(l)){pe("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===2302,i=e.length-1,o=1;for(let s=1;s<i;++s){let n=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(a)n=!0;else{let h=s*r,d=h-r,c=h+r;for(let u=0;u!==r;++u){let f=t[h+u];if(f!==t[d+u]||f!==t[c+u]){n=!0;break}}}if(n){if(s!==o){e[o]=e[s];let h=s*r,d=o*r;for(let c=0;c!==r;++c)t[d+c]=t[h+c]}++o}}if(i>0){e[o]=e[i];for(let s=i*r,n=o*r,l=0;l!==r;++l)t[n+l]=t[s+l];++o}return o===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,o),this.values=t.slice(0,o*r)),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=new this.constructor(this.name,e,t);return r.createInterpolant=this.createInterpolant,_i(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Gn(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]+=t}function Wn(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]*=t}Ct.prototype.ValueTypeName="",Ct.prototype.TimeBufferType=Float32Array,Ct.prototype.ValueBufferType=Float32Array,Ct.prototype.DefaultInterpolation=2301;var La=class extends Ct{constructor(e,t,r){super(e,t,r)}};La.prototype.ValueTypeName="bool",La.prototype.ValueBufferType=Array,La.prototype.DefaultInterpolation=Mi,La.prototype.InterpolantFactoryMethodLinear=void 0,La.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Ct{constructor(e,t,r,a){super(e,t,r,a)}};kh.prototype.ValueTypeName="color";var Lh=class extends Ct{constructor(e,t,r,a){super(e,t,r,a)}};Lh.prototype.ValueTypeName="number";var Ch=class extends Na{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=(r-t)/(a-t),l=e*s;for(let h=l+s;l!==h;l+=4)lr.slerpFlat(i,0,o,l-s,o,l,n);return i}},Vn=class extends Ct{constructor(e,t,r,a){super(e,t,r,a)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion",Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Ct{constructor(e,t,r){super(e,t,r)}};Ca.prototype.ValueTypeName="string",Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=Mi,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends Ct{constructor(e,t,r,a){super(e,t,r,a)}};Ih.prototype.ValueTypeName="vector";var M1=new de,S1=new y,E1=new y;var vi=new y,xi=new lr,kt=new y,Nh=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vi,xi,kt),kt.x===1&&kt.y===1&&kt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vi,xi,kt.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let a=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(vi,xi,kt),kt.x===1&&kt.y===1&&kt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vi,xi,kt.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},T1=new y,A1=new Q,R1=new Q;var Dh=class extends Nh{constructor(e=-1,t=1,r=1,a=-1,i=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=i,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,i,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,i=r-e,o=r+e,s=a+t,n=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,o=i+l*this.view.width,s-=h*this.view.offsetY,n=s-h*this.view.height}this.projectionMatrix.makeOrthographic(i,o,s,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oh=RegExp("[\\[\\]\\.:\\/]","g"),Ho="[^\\[\\]\\.:\\/]",Ph="((?:WC+[\\/:])*)".replace("WC",Ho),Uh="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",Ho),Fh="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",Ho),Bh=RegExp("^"+Ph+"([^\\[\\]:\\/]+)?"+Uh+Fh+"$"),Hh=["material","materials","bones","map"],yi=["__proto__","constructor","prototype"],zh=class{constructor(e,t,r){let a=r||xe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,i=r.length;a!==i;++a)r[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},xe=class $r{constructor(t,r,a){this.path=r,this.parsedPath=a||$r.parseTrackName(r),this.node=$r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,a){return t&&t.isAnimationObjectGroup?new $r.Composite(t,r,a):new $r(t,r,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Oh,"")}static parseTrackName(t){let r=Bh.exec(t);if(r===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=a.nodeName.substring(i+1);Hh.indexOf(o)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=o)}if(a.propertyName===null||a.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(r);if(a!==void 0)return a}if(t.children){let a=function(o){for(let s=0;s<o.length;s++){let n=o[s];if(n.name===r||n.uuid===r)return n;let l=a(n.children);if(l)return l}return null},i=a(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)t[r++]=a[i]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)a[i]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)a[i]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)a[i]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,a=r.objectName,i=r.propertyName,o=r.propertyIndex;if(t||(t=$r.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(yi.includes(a)||yi.includes(r.objectIndex)||yi.includes(i)||yi.includes(o)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let h=r.objectIndex;switch(a){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(h!==void 0){if(t[h]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[i];if(s===void 0){pe("PropertyBinding: Trying to update property for track: "+r.nodeName+"."+i+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(s[o]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=zh,xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray],xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,a){let i=this.elements;return i[0]=e,i[2]=t,i[1]=r,i[3]=a,this}};var k1=(function(){let e=new ArrayBuffer(4),t=new Float32Array(e),r=new Uint32Array(e),a=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(a[l]=0,a[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(a[l]=1024>>-h-14,a[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(a[l]=h+15<<10,a[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(a[l]=31744,a[l|256]=64512,i[l]=24,i[l|256]=24):(a[l]=31744,a[l|256]=64512,i[l]=13,i[l|256]=13)}let o=new Uint32Array(2048),s=new Uint32Array(64),n=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,d=0;for(;!(h&8388608);)h<<=1,d-=8388608;h&=-8388609,d+=947912704,o[l]=h|d}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(n[l]=1024);return{floatView:t,uint32View:r,baseTable:a,shiftTable:i,mantissaTable:o,exponentTable:s,offsetTable:n}})();typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`};var C={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},qn={basic:{uniforms:Ge([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:Ge([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.fog,C.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:Ge([C.common,C.specularmap,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.fog,C.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:Ge([C.common,C.envmap,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.roughnessmap,C.metalnessmap,C.fog,C.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:Ge([C.common,C.aomap,C.lightmap,C.emissivemap,C.bumpmap,C.normalmap,C.displacementmap,C.gradientmap,C.fog,C.lights,{emissive:{value:new be(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:Ge([C.common,C.bumpmap,C.normalmap,C.displacementmap,C.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:Ge([C.points,C.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:Ge([C.common,C.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:Ge([C.common,C.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:Ge([C.common,C.bumpmap,C.normalmap,C.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:Ge([C.sprite,C.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:Ge([C.common,C.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:Ge([C.lights,C.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};qn.physical={uniforms:Ge([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var L1=new de,Gh=new q;Gh.set(-1,0,0,0,1,0,0,0,1);var C1=new y,I1=new be;var N1=new qt,D1=new il(1,1),O1=new xh(1),P1=new eh,U1=new th,F1=new vh;var B1=new Float32Array(16),H1=new Float32Array(9),z1=new Float32Array(4);var G1=new q;var W1=new y;var V1=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],q1=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],j1=new de,$1=new y,X1=new y;var Y1=new de,Wh=new q;Wh.set(-1,0,0,0,1,0,0,0,1);var K1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Co={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Vh=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qh=new Dh(-1,1,1,-1,0,1),jh=new class extends Fo{constructor(){super(),this.setAttribute("position",new Do([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Do([0,2,0,0,2,0],2))}},$h=class{constructor(e){this._mesh=new al(jh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qh)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xh={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},jn=class Oo extends Vh{constructor(t,r=1,a,i){super(),this.strength=r,this.radius=a,this.threshold=i,this.resolution=t===void 0?new Q(256,256):new Q(t.x,t.y),this.clearColor=new be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new fo(o,s,{type:so,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let c=new fo(o,s,{type:so,depthBuffer:!1});c.texture.name="UnrealBloomPass.h"+d,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);let u=new fo(o,s,{type:so,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),s=Math.round(s/2)}let n=Xh;this.highPassUniforms=zn.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bi({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Q(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zn.clone(Co.uniforms),this.blendMaterial=new bi({uniforms:this.copyUniforms,vertexShader:Co.vertexShader,fragmentShader:Co.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new be,this._oldClearAlpha=1,this._basic=new rl,this._fsQuad=new $h(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,r){let a=Math.round(t/2),i=Math.round(r/2);this.renderTargetBright.setSize(a,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,i),this.renderTargetsVertical[o].setSize(a,i),this.separableBlurMaterials[o].uniforms.invSize.value=new Q(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2)}render(t,r,a,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=Oo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Oo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(a),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let r=[],a=t/3;for(let s=0;s<t;s++)r.push(.39894*Math.exp(-.5*s*s/(a*a))/a);let i=[],o=[];for(let s=1;s<t;s+=2){let n=r[s],l=s+1<t?r[s+1]:0,h=n+l;i.push((s*n+(s+1)*l)/h),o.push(h)}return new bi({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},centerWeight:{value:r[0]},gaussianOffsets:{value:i},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new bi({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};jn.BlurDirectionX=new Q(1,0),jn.BlurDirectionY=new Q(0,1);function j(e,t,r){let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(r|0,1442695041)|0;return(((a=Math.imul(a^a>>>13,1274126177))^a>>>16)>>>0)/4294967296}var Yh=(e,t,r)=>Ms(e,t,r,e.rawHeight(t,r),$t),ne=Ot;function ke(e,t,r,a){let i=0,o=.5,s=1;for(let n=0;n<a;n++)i+=ne(e*s,t*s,r+n*17)*o,s*=2.03,o*=.5;return i}var he=(e,t,r)=>{let a=Math.max(0,Math.min(1,(r-e)/(t-e)));return a*a*(3-2*a)},ht=(e,t,r)=>e+(t-e)*r;var w={AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,SNOW:5,MARBLE:6,WOOD:7,GLOW:8,CRYSTAL:9,AMETHYST:10,OBSIDIAN:11,BRICK:12,GOLD:13,MOSS:14,ICE:15,LEAF:16,LEAF_PINE:17,LEAF_MAGIC:18,BARK:19,SHROOM:20,SHROOM_STEM:21,LEAF_GOLD:22,COPPER:23,ENCHANTED:24,LEAF_SNOW:25,ASH:26,LAVA:27,GRASS_LUM:28,GRASS_CRY:29,GRASS_HIGH:30,GRASS_SHADOW:31,GRASS_DREAM:32,LEAF_PINK:33,LEAF_SHADOW:34,SHROOM_RED:35,RUBY:36,CHARRED:37,VEIN:38,COAL:39,ORE_COPPER:40,ORE_IRON:41,ORE_SILVER:42,ORE_AETHER:43,GRASS_JUNGLE:44,GRASS_MARSH:45,GRASS_MYSTIC:46,GRASS_AMBER:47,MYCELIUM:48,DUNE:49,BASALT:50,CLAY:51,COBBLE:52,RUNE:53,PLANK_PINE:54,PLANK_MOON:55,PLANK_GOLD:56,PLANK_DUSK:57,PLANK_PINK:58,PLANK_CINDER:59,LEAF_JUNGLE:60,LEAF_AMBER:61,TILLED:62,TIN:63,SALT:64,ROCKSALT:65,SHELLSAND:66,CORAL_PINK:67,CORAL_ORANGE:68,CORAL_BLUE:69,GRASS_PALE:70,GRASS_JADE:71,GRASS_HEATHER:72,LICHEN:73,CRACKED:74,BARK_PAPER:75,LEAF_PALE:76,BAMBOO:77,LEAF_BAMBOO:78,PETRIFIED:79,OPAL:80,LEAF_AURORA:81,RESIN:82,PLANK_PAPER:83,PLANK_BAMBOO:84,PLANK_FIR:85,LEAF_ROWAN:86,HEATHER:87,SANDSTONE:88,SAND_BRICK:89,CUT_STONE:90,CUT_MARBLE:91,CUT_BASALT:92,CUT_OBSIDIAN:93,MOSS_BRICK:94,SALT_BRICK:95,CLAY_BRICK:96,WOOL_WHITE:97,WOOL_GREY:98,WOOL_BLACK:99,WOOL_RED:100,WOOL_ORANGE:101,WOOL_GOLD:102,WOOL_GREEN:103,WOOL_TEAL:104,WOOL_BLUE:105,WOOL_VIOLET:106,WOOL_PINK:107,WOOL_BROWN:108,TILE_WHITE:109,TILE_BLACK:110,TILE_RED:111,TILE_GOLD:112,TILE_GREEN:113,TILE_TEAL:114,TILE_BLUE:115,TILE_VIOLET:116},A={PLAIN:0,GRASS:1,LAVA:2,ROCK:3,SOFT:4,PLANK:5,BRICK:6,GEM:7,ORE:8,COBBLE:9},Ha=[],k=(e,t,r,a,i,o,s,n)=>{Ha.push({name:e,color:t,glow:r,kind:a,hard:i,tool:o,tier:s,drop:n})};k("Air",0,0,0,0,"none",0,""),k("Grass",6064684,0,A.GRASS,.8,"shovel",0,"dirt"),k("Dirt",7031344,0,0,.8,"shovel",0,"dirt"),k("Stone",7827819,0,A.ROCK,3.2,"pickaxe",1,"cobble"),k("Sand",14205066,0,A.SOFT,.7,"shovel",0,"sand"),k("Snow",15660283,0,A.SOFT,.5,"shovel",0,"snow"),k("Marble",15328474,0,A.ROCK,4,"pickaxe",1,"marble"),k("Oak planks",9067054,0,A.PLANK,1.6,"axe",0,"b_wood"),k("Glowstone",16762726,1.6,A.GEM,1.2,"pickaxe",0,"glowdust"),k("Crystal",4182783,.9,A.GEM,4,"pickaxe",2,"crystal_shard"),k("Amethyst",11820287,.9,A.GEM,4,"pickaxe",2,"amethyst_shard"),k("Obsidian",2761016,0,A.ROCK,9,"pickaxe",4,"obsidian"),k("Magic brick",6965894,.06,A.BRICK,4,"pickaxe",1,"b_brick"),k("Gold ore",15250236,.05,A.ORE,5,"pickaxe",3,"gold_ore"),k("Moss stone",5599279,0,A.ROCK,3,"pickaxe",1,"mossy_cobble"),k("Ice",11132149,.04,0,1.6,"pickaxe",0,"ice"),k("Leaves",4160036,0,0,.3,"sickle",0,"leaves"),k("Pine needles",2050610,0,0,.3,"sickle",0,"leaves"),k("Spirit leaves",3888568,.07,0,.3,"sickle",0,"leaves"),k("Bark",6571568,0,0,2,"axe",0,"log_oak"),k("Glowcap",4892927,.8,0,.4,"sickle",0,"glowcap"),k("Mushroom stem",13621486,.12,0,.5,"axe",0,"glowcap"),k("Golden leaves",14260770,.02,0,.3,"sickle",0,"leaves"),k("Copper block",13202250,0,0,4,"pickaxe",1,"b_copper"),k("Enchanted wood",3116928,.2,A.PLANK,2.4,"axe",0,"b_enchanted"),k("Snowy needles",13624562,.03,0,.3,"sickle",0,"leaves"),k("Ash",4011062,0,A.SOFT,.7,"shovel",0,"ash"),k("Lava",16734738,1.5,A.LAVA,12,"pickaxe",4,"ember_core"),k("Teal grass",1010288,0,A.GRASS,.8,"shovel",0,"dirt"),k("Crystal grass",8367754,0,A.GRASS,.8,"shovel",0,"dirt"),k("Golden grass",10263598,0,A.GRASS,.8,"shovel",0,"dirt"),k("Night grass",3809360,0,A.GRASS,.8,"shovel",0,"dirt"),k("Dream grass",8378024,0,A.GRASS,.8,"shovel",0,"dirt"),k("Blossom",15899336,.05,0,.3,"sickle",0,"leaves"),k("Night leaves",3806544,.02,0,.3,"sickle",0,"leaves"),k("Redcap",16724040,.9,0,.4,"sickle",0,"redcap"),k("Ruby",15213647,.85,A.GEM,5,"pickaxe",3,"ruby_shard"),k("Charred wood",3418150,0,0,1.4,"axe",0,"log_cinder"),k("Cave light",5626111,1.1,A.GEM,2,"pickaxe",1,"glowdust"),k("Coal seam",2828846,0,A.ORE,3.4,"pickaxe",1,"coal"),k("Copper ore",13661758,0,A.ORE,3.6,"pickaxe",1,"copper_ore"),k("Iron ore",12159594,0,A.ORE,4.6,"pickaxe",2,"iron_ore"),k("Silver ore",13227748,.02,A.ORE,5,"pickaxe",3,"silver_ore"),k("Aether ore",9399295,.7,A.ORE,8,"pickaxe",4,"aether_ore"),k("Jungle grass",3111466,0,A.GRASS,.8,"shovel",0,"dirt"),k("Marsh grass",5005888,0,A.GRASS,.8,"shovel",0,"clay"),k("Mystic grass",4884144,0,A.GRASS,.8,"shovel",0,"dirt"),k("Amber grass",11040812,0,A.GRASS,.8,"shovel",0,"dirt"),k("Mycelium",8019078,.03,A.GRASS,.8,"shovel",0,"dirt"),k("Dune sand",14722140,0,A.SOFT,.7,"shovel",0,"sand"),k("Basalt",3420474,0,A.ROCK,5,"pickaxe",2,"basalt"),k("Clay",10123880,0,A.SOFT,1,"shovel",0,"clay"),k("Cobblestone",8814716,0,A.COBBLE,3,"pickaxe",1,"cobble"),k("Runestone",5001830,.12,A.BRICK,6,"pickaxe",2,"runestone"),k("Pine planks",12160342,0,A.PLANK,1.6,"axe",0,"b_pine"),k("Moonwood planks",5530780,.05,A.PLANK,1.8,"axe",0,"b_moon"),k("Goldleaf planks",13605436,0,A.PLANK,1.6,"axe",0,"b_goldleaf"),k("Duskwood planks",4992866,0,A.PLANK,2,"axe",0,"b_dusk"),k("Blossom planks",14258856,0,A.PLANK,1.6,"axe",0,"b_blossom"),k("Cinderwood planks",3810850,.02,A.PLANK,2,"axe",0,"b_cinder"),k("Jungle leaves",2918964,0,0,.3,"sickle",0,"leaves"),k("Amber leaves",13194538,0,0,.3,"sickle",0,"leaves"),k("Tilled soil",4861984,0,A.SOFT,.8,"shovel",0,"dirt"),k("Tin ore",11055264,0,A.ORE,3.6,"pickaxe",1,"tin_ore");var me=(e,t,...r)=>{k(...r),Object.assign(Ha[Ha.length-1],{feel:e,tiles:t})};me("sand",["salt","salt"],"Salt crust",15920358,0,A.SOFT,.9,"shovel",0,"salt"),me("gem",["gem","gem"],"Rock salt",16169126,.16,A.GEM,2.4,"pickaxe",0,"salt"),me("sand",["sand","sand"],"Shell sand",15914174,0,A.SOFT,.7,"shovel",0,"sand"),me("stone",["coral","coral"],"Rose coral",15760020,.05,0,1.6,"pickaxe",0,"b_coral_pink"),me("stone",["coral","coral"],"Sun coral",16095812,.05,0,1.6,"pickaxe",0,"b_coral_orange"),me("stone",["coral","coral"],"Tide coral",4884192,.08,0,1.6,"pickaxe",0,"b_coral_blue"),k("Silver grass",10663018,0,A.GRASS,.8,"shovel",0,"dirt"),k("Jade grass",6067270,0,A.GRASS,.8,"shovel",0,"dirt"),k("Heather moor",8149624,0,A.GRASS,.8,"shovel",0,"dirt"),k("Frost lichen",10337180,0,A.GRASS,.8,"shovel",0,"dirt"),me("soil",["cracked","cracked"],"Cracked earth",14459e3,0,A.SOFT,1.1,"shovel",0,"clay"),me("wood",["paper","rings"],"Paperbark",15393490,0,0,2,"axe",0,"log_paper"),k("Paperbark leaves",11716168,0,0,.3,"sickle",0,"leaves"),me("wood",["bamboo","rings"],"Bamboo stalk",8827454,0,0,1.2,"axe",0,"log_bamboo"),k("Bamboo leaves",6076492,0,0,.3,"sickle",0,"leaves"),me("stone",["bark","agate"],"Petrified log",11561548,0,A.ROCK,4,"pickaxe",1,"b_petrified"),me("gem",["gem","gem"],"Opal",12382436,.45,A.GEM,4,"pickaxe",2,"opal"),k("Aurora needles",2916470,.05,0,.3,"sickle",0,"leaves"),me("gem",["gem","gem"],"Aurora resin",7012292,1.1,A.GEM,1.4,"axe",0,"resin"),k("Paperbark planks",15129280,0,A.PLANK,1.6,"axe",0,"b_paper"),k("Bamboo planks",13022294,0,A.PLANK,1.4,"axe",0,"b_bamboo"),k("Aurora fir planks",5668988,.02,A.PLANK,1.8,"axe",0,"b_fir"),k("Rowan leaves",7309876,0,0,.3,"sickle",0,"leaves"),me("leaf",["leaves","leaves"],"Heather bloom",12084916,.03,0,.3,"sickle",0,"heather"),me("stone",["strata","slab"],"Sandstone",14464120,0,A.ROCK,2.6,"pickaxe",1,"b_sandstone"),me("brick",["ashlar","slab"],"Sandstone brick",14728324,0,A.BRICK,3,"pickaxe",1,"b_sand_brick"),me("brick",["ashlar","slab"],"Cut stone",9209988,0,A.BRICK,3.6,"pickaxe",1,"b_cut_stone"),me("brick",["ashlar","slab"],"Cut marble",15526112,0,A.BRICK,4,"pickaxe",1,"b_cut_marble"),me("brick",["ashlar","slab"],"Cut basalt",4473164,0,A.BRICK,5,"pickaxe",1,"b_cut_basalt"),me("brick",["ashlar","slab"],"Cut obsidian",3352650,.02,A.BRICK,8,"pickaxe",2,"b_cut_obsidian"),me("brick",["ashlar","slab"],"Mossy brick",7110482,0,A.BRICK,3.4,"pickaxe",1,"b_moss_brick"),me("brick",["ashlar","slab"],"Salt brick",16046286,.05,A.BRICK,2.4,"pickaxe",1,"b_salt_brick"),me("brick",["brick","brick"],"Clay brick",11031612,0,A.BRICK,3,"pickaxe",1,"b_clay_brick");var Yo=[["white","White",15789284],["grey","Grey",9079440],["black","Black",2762798],["red","Red",12071982],["orange","Orange",14711852],["gold","Gold",15251512],["green","Green",5212726],["teal","Teal",3119762],["blue","Blue",3430064],["violet","Violet",8011956],["pink","Pink",15239340],["brown","Brown",7620908]],Ko=[["white","White",15262422],["black","Charcoal",3815488],["red","Red",11026478],["gold","Ochre",13144110],["green","Moss",4879424],["teal","Teal",2916222],["blue","Blue",3099796],["violet","Violet",6175372]];for(let[e,t,r]of Yo)me("cloth",["weave","weave"],`${t} wool`,r,0,A.SOFT,.5,"sickle",0,`b_wool_${e}`);for(let[e,t,r]of Ko)me("brick",["tiles","tiles"],`${t} glazed tile`,r,0,A.BRICK,2.4,"pickaxe",0,`b_tile_${e}`);var Er=Ha,Kh=Ha.length;var p={MEADOW:0,LUMINOUS:1,CRYSTAL:2,HIGHLANDS:3,SHADOW:4,EMBER:5,FROZEN:6,DREAM:7,JUNGLE:8,MARSH:9,THUNDER:10,OBSIDIAN:11,MUSHROOM:12,MYSTIC:13,REDWOOD:14,AMBER:15,DUNES:16,WETLANDS:17,KINGDOM:18,STORM:19,SALT:20,CORAL:21,PAPERBARK:22,BAMBOO:23,PETRIFIED:24,AURORA:25,HEATHER:26},D={OAK:0,GREAT_OAK:1,PINE:2,MAGIC:3,GOLDLEAF:4,GLOWCAP:5,CRYSTAL:6,AMETHYST:7,BLOSSOM:8,DUSK:9,SNOWPINE:10,CINDER:11,RUBY:12,REDCAP:13,RUIN:14,REDWOOD:15,JUNGLE:16,SHROOM_TEAL:17,SHROOM_VIOLET:18,WILLOW:19,CACTUS:20,BOULDER:21,COPPER_ROCK:22,TIN_ROCK:23,BERRY:24,LAVENDER:25,FERN:26,IRON_ROCK:27,AMBER:28,PAPERBARK:29,BAMBOO:30,PETRIFIED:31,FIR:32,SALT_SPIRE:33,CORAL_FAN:34,CORAL_TUBE:35,ROWAN:36,HEATHER:37,FROSTBERRY:38,TWIGS:39,STONES:40,TUFT:41},Te=(e,t,r,a,i,o,s,n,l,h,d,c,u,f)=>({name:e,word:t,surface:r,trees:a,open:i,fill:o,mood:s,grass:n,blades:l,temp:h,weather:d,danger:c,ruins:u,flower:f}),qe=[Te("Enchanted Meadows","meadow",w.GRASS,[[D.OAK,78],[D.PINE,13],[D.GOLDLEAF,7],[D.MAGIC,2]],.02,.8,[16777215,0,16767872,12582733,.12,1],[1,1,1],1,18,[["rain",.25]],0,.18,[0,1,2,3,4]),Te("Luminous Forest","lumin",w.GRASS_LUM,[[D.MAGIC,100]],-.3,.8,[7310591,.22,8440063,6750176,.12,1.25],[.25,.95,1.7],1,14,[["rain",.2],["spores",.2]],1,.55,[2,3,4]),Te("Crystal Wilderness","crystal",w.GRASS_CRY,[[D.MAGIC,50],[D.OAK,40],[D.PINE,10]],.2,.8,[12165375,.18,14207231,12615935,.12,1],[.9,1.05,1.35],1,12,[["rain",.15]],1,.18,[2,3]),Te("Celestial Highlands","celest",w.GRASS_HIGH,[[D.GOLDLEAF,55],[D.PINE,45]],.2,.8,[16769192,.14,16771488,16765024,.2,.8],[1.5,1.15,.5],1,9,[["rain",.2],["storm",.1]],1,.55,[0,4]),Te("Shadow Realm","shadow",w.GRASS_SHADOW,[[D.DUSK,100]],-.3,.8,[9060304,.5,12607743,16724064,-.05,2],[.9,.35,1.6],1,8,[["spores",.3],["rain",.15]],3,.55,[5]),Te("Emberlands","ember",w.ASH,[[D.CINDER,100]],.35,.3,[16734760,.42,16744496,16732192,1.5,1.7],[.6,.35,.3],.04,44,[["ash",.45]],3,.18,[5]),Te("Frozen Kingdom","frozen",w.SNOW,[[D.SNOWPINE,100]],.02,.8,[12377343,.25,16777215,13625599,-1.7,1.3],[2,2.2,10],.12,-14,[["snow",.55]],2,.18,[4]),Te("Dreaming Isles","dream",w.GRASS_DREAM,[[D.BLOSSOM,85],[D.MAGIC,15]],.02,.8,[16756960,.24,16761072,10547455,.25,1],[1.2,1.3,1.7],1,19,[["rain",.12]],1,.3,[1,4]),Te("Ancient Jungle","jungle",w.GRASS_JUNGLE,[[D.JUNGLE,60],[D.OAK,25],[D.FERN,15]],-.45,.95,[10477728,.2,14221210,9109360,.1,1.9],[.55,1.25,.7],1,29,[["rain",.5]],2,.4,[1,0,5]),Te("Moonlit Marsh","marsh",w.GRASS_MARSH,[[D.WILLOW,70],[D.DUSK,30]],-.05,.6,[9416864,.3,12640416,10158024,.05,2.6],[.75,.85,.8],.9,15,[["rain",.45],["spores",.15]],2,.2,[3,4]),Te("Thunder Plains","thunder",w.GRASS_HIGH,[[D.OAK,40],[D.CINDER,40],[D.GOLDLEAF,20]],.42,.4,[8425664,.3,14739711,10531071,.4,1.2],[1.2,1.1,.7],1,16,[["storm",.6]],2,.25,[0,2]),Te("Obsidian Wastes","obsidian",w.BASALT,[[D.CINDER,80],[D.RUBY,20]],.45,.35,[6969984,.4,16748640,16736320,.4,1.8],[.5,.4,.6],.03,34,[["ash",.4]],4,.3,[5]),Te("Mushroom Wilderness","mushroom",w.MYCELIUM,[[D.SHROOM_TEAL,45],[D.SHROOM_VIOLET,55]],-.35,.75,[12620031,.26,14721279,8454112,.2,1.7],[.95,.75,1.25],.6,17,[["spores",.5]],2,.2,[3,5]),Te("Mystic Grasslands","mystic",w.GRASS_MYSTIC,[[D.MAGIC,45],[D.BLOSSOM,35],[D.GOLDLEAF,20]],.4,.6,[10473727,.18,16777215,10475775,.2,.9],[.5,1,1.6],1,17,[["rain",.2]],1,.3,[2,3,4]),Te("Ancient Redwoods","redwood",w.GRASS,[[D.REDWOOD,60],[D.PINE,25],[D.FERN,15]],-.35,.65,[16767152,.14,16769184,13696896,.1,1.5],[.8,.95,.8],1,13,[["rain",.35]],1,.2,[0,4]),Te("Amber Grove","amber",w.GRASS_AMBER,[[D.AMBER,65],[D.GOLDLEAF,35]],-.2,.85,[16760960,.24,16756832,16765040,-.25,1.1],[1.7,.85,.5],1,11,[["rain",.25]],1,.35,[0,5]),Te("Dune Sea","dune",w.DUNE,[[D.CACTUS,100]],.3,.4,[16765072,.3,16769184,16765072,.6,1.1],[1.6,1,.5],.03,38,[["sand",.3]],2,.4,[0]),Te("Glowing Wetlands","wetland",w.GRASS_LUM,[[D.WILLOW,55],[D.SHROOM_TEAL,45]],-.1,.55,[7391448,.26,9502704,6356944,.15,1.8],[.3,1.1,1.3],1,18,[["rain",.35],["spores",.2]],2,.2,[2,4]),Te("Forgotten Kingdom","kingdom",w.GRASS,[[D.OAK,70],[D.WILLOW,30]],.25,.7,[13687008,.2,16773312,10539263,.08,1.4],[.85,.95,.85],1,14,[["rain",.3]],3,.95,[4,3]),Te("Storm Isles","storm",w.GRASS_MYSTIC,[[D.PINE,50],[D.MAGIC,50]],.1,.7,[7375024,.32,13691135,8429823,.5,1.5],[.6,.95,1.3],1,10,[["storm",.6],["rain",.2]],3,.25,[2,4])],xr=qe.length,yr=(e,t,r,...a)=>qe.push({...Te(...a),id:a[1],from:e,share:t,...r});yr(p.DUNES,.42,{rock:w.SANDSTONE,shore:w.SALT,patch:[w.SHELLSAND,.46],tall:1.9,loose:.22},"Mirror Salt Flats","saltflat",w.SALT,[[D.SALT_SPIRE,92],[D.CACTUS,8]],.02,.62,[16769240,.3,16773352,16761048,.35,.9],[1.6,1.2,.9],.02,33,[["sand",.12]],1,.25,[4]),yr(p.MARSH,.4,{rock:w.CORAL_PINK,shore:w.SHELLSAND,patch:[w.SHELLSAND,.12]},"Coral Gardens","coralgarden",w.GRASS_JADE,[[D.CORAL_FAN,46],[D.CORAL_TUBE,44],[D.WILLOW,10]],-.05,.7,[16763072,.22,16769264,6353151,.1,1.1],[.5,1.15,1.2],.45,24,[["rain",.3]],1,.3,[1,4]),yr(p.HIGHLANDS,.42,{rock:w.MARBLE},"Paperbark Vale","paperbark",w.GRASS_PALE,[[D.PAPERBARK,88],[D.GOLDLEAF,12]],-.12,.85,[16774360,.14,16775376,16773280,.18,.9],[1.35,1.2,.7],1,12,[["rain",.3]],0,.35,[4,0,2]),yr(p.JUNGLE,.42,{rock:w.MOSS},"Bamboo Terraces","bambooland",w.GRASS_JADE,[[D.BAMBOO,84],[D.BLOSSOM,16]],-.32,.95,[13696968,.18,15794112,10551184,.12,1.6],[.6,1.25,.85],.9,22,[["rain",.4]],1,.35,[1,4]),yr(p.OBSIDIAN,.45,{rock:w.CRACKED,shore:w.CRACKED,patch:[w.CLAY,.3],steep:5.5,tall:.5,loose:.45},"Petrified Forest","petrified",w.CRACKED,[[D.PETRIFIED,95],[D.CACTUS,5]],-.4,.85,[16756872,.3,16765088,10551264,.3,1.2],[1.4,.8,.5],.05,31,[["sand",.2]],3,.35,[0]),yr(p.FROZEN,.42,{rock:w.STONE,shore:w.LICHEN,patch:[w.SNOW,.42],herbs:[D.FROSTBERRY,D.LAVENDER]},"Aurora Taiga","auroraland",w.LICHEN,[[D.FIR,100]],-.2,.85,[9498848,.2,13697008,6356928,-.5,1.2],[.7,1.15,1.35],.75,-6,[["snow",.35]],2,.2,[4,2]),yr(p.THUNDER,.42,{rock:w.STONE,herbs:[D.BERRY,D.HEATHER],carpet:D.HEATHER},"Heather Moors","heathermoor",w.GRASS_HEATHER,[[D.ROWAN,80],[D.PINE,20]],.4,.4,[13154536,.24,15259903,14721279,.45,1.7],[1.25,.5,2.6],.7,10,[["rain",.35],["storm",.1]],1,.45,[3,1,4]);var zo=qe.length,$t=e=>qe[e]?.from??e,Ai={x:0,z:52};var We={x:0,z:-150,r:340},Zh=[p.CRYSTAL,p.EMBER,p.SHADOW,p.LUMINOUS,p.DREAM,p.FROZEN,p.HIGHLANDS],Da=[p.JUNGLE,p.MYSTIC,p.REDWOOD,p.MARSH,p.AMBER,p.MUSHROOM,p.KINGDOM,p.THUNDER,p.DUNES,p.OBSIDIAN,p.WETLANDS,p.STORM],Ri=950,Go=1850,Jh=e=>{let t=0;for(let r=0;r<e.length;r++)t=t*31+e.charCodeAt(r)|0;return t%100003},ul=class{name;v;seed;start;outer=Da;ring=Zh;turn=-.45;bend=34;period=140;lakeZ=-205;lakeR=46;isleY=78;isleR=54;isleDX=30;peaks=1;hills=1;knoll=36;path=null;constructor(e,t=1){this.name=e,this.v=t;let r=this.seed=(function(l){let h=/^#(-?\d+)$/.exec(l);if(h)return+h[1];let d=2166136261;for(let c=0;c<l.length;c++)d=Math.imul(d^l.charCodeAt(c),16777619);return d|0})(e);if(this.start=p.MEADOW,e==="aetheria")return;let a=l=>j(l,977,r),i=qe.findIndex((l,h)=>h<xr&&e.toLowerCase().includes(l.word));this.start=i>=0?i:1+Math.floor(a(1)*7);let o=[0,1,2,3,4,5,6,7].filter(l=>l!==this.start);for(let l=o.length-1;l>0;l--){let h=Math.floor(a(20+l)*(l+1));[o[l],o[h]]=[o[h],o[l]]}let s=o.length>7?o.pop():p.MEADOW,n=Math.floor(a(40)*Da.length);this.outer=Da.map((l,h)=>Da[(h+n)%Da.length]).map(l=>l===this.start?s:l),this.ring=o,this.turn=a(2)*6.283,this.bend=(18+a(3)*46)*(a(4)<.5?-1:1),this.period=80+a(5)*130,this.lakeZ=-150-a(6)*170,this.lakeR=28+a(7)*44,this.isleY=56+a(8)*75,this.isleDX=(a(10)-.5)*this.lakeR,this.isleR=Math.max(24,Math.min(80,52+(a(9)-.5)*this.lakeR*1.2)),this.peaks=.45+a(11)*1.05,this.hills=.5+a(12)*1.3,this.knoll=27+a(13)*24}region(e,t){return hs(this,e,t)}regionOf(e,t){let r=this.seed,a=e+ke(e/170,t/170,r+40,3)*90+ne(e/9,t/9,r+41)*5,i=t+ke(e/170,t/170,r+42,3)*90+ne(e/9,t/9,r+43)*5,o=Math.hypot(a-We.x,i-We.z);if(o<We.r)return[this.start,Math.min(1,(We.r-o)/110),-1];if(o>=Ri&&o<Go){let u=this.outer.length,f=((Math.atan2(i-We.z,a-We.x)-this.turn)/6.283185%1+1)%1*u,m=Math.floor(f)%u,g=Math.min(f-Math.floor(f),Math.ceil(f)-f)*(o*6.283/u);return[this.outer[m],Math.min(1,(o-Ri)/110,g/90,(Go-o)/110),100+f]}if(o<Ri){let u=((Math.atan2(i-We.z,a-We.x)-this.turn)/6.283185%1+1)%1*7,f=Math.floor(u)%7,m=Math.min(u-Math.floor(u),Math.ceil(u)-u)*(o*.898);return[this.ring[f],Math.min(1,(o-We.r)/110,m/90,(Ri-o)/110),50+u]}let s=Math.floor(a/800),n=Math.floor(i/800),l=1e9,h=1e9,d=0,c=0;for(let u=s-1;u<=s+1;u++)for(let f=n-1;f<=n+1;f++){let m=Math.hypot(a-(u+j(u,f,r+44))*800,i-(f+j(u,f,r+45))*800);m<l?(h=l,l=m,d=Math.floor(j(u,f,r+46)*xr),c=1e3+(u*7919+f*104729|0)):m<h&&(h=m)}return[d,Math.min(1,(h-l)/180,(o-Go)/110),c]}biome(e,t){let[r,,a]=this.region(e,t);return a===-1?r:this.grown(r,a)}grown(e,t){for(let r=xr;r<qe.length;r++){let a=qe.length-zo,i=r-xr<a?zo+r-xr:r-a,o=qe[i],s=Jh(o.id??o.name),n=o.share??.3;if(o.from===e&&(t<1e3?(t+j(s,3,47))%1<n:j(t,s,this.seed+47)<n))return i}return e}locate(e){if(e===this.start)return{x:Ai.x,z:Ai.z};if(e>=xr){let r=$t(e),a=this.seed;for(let[i,o,s,n]of[[7,this.ring,700,50],[this.outer.length,this.outer,1350,100]])for(let l=0;l<i;l++)if(o[l]===r){let h=0,d=0,c=0;for(let f=1;f<40;f++)(c=this.grown(r,n+l+f/40)===e?c+1:0)>d&&(d=c,h=(f-(c-1)/2)/40);if(!d)continue;let u=this.turn+(l+h)/i*6.283185;return{x:We.x+Math.cos(u)*s,z:We.z+Math.sin(u)*s}}for(let i=3;i<40;i++)for(let o=-i;o<=i;o++)for(let s=-i;s<=i;s++)if(Math.max(Math.abs(o),Math.abs(s))===i){let n=(o+j(o,s,a+44))*800,l=(s+j(o,s,a+45))*800;if(Math.floor(j(o,s,a+46)*xr)===r&&this.biome(n,l)===e)return{x:n,z:l}}return this.locate(r)}if(!this.ring.includes(e)){let r=this.turn+(this.outer.indexOf(e)+.5)/this.outer.length*6.283185;return{x:We.x+Math.cos(r)*1350,z:We.z+Math.sin(r)*1350}}let t=this.turn+(this.ring.indexOf(e)+.5)/7*6.283185;return{x:We.x+Math.cos(t)*700,z:We.z+Math.sin(t)*700}}valleyX(e){return this.bend*Math.sin(e/this.period)+ne(e/90,.5,this.seed+7)*22*he(0,-150,e)}lake(){return{x:this.valleyX(this.lakeZ)+8,z:this.lakeZ,r:this.lakeR}}height(e,t){return ls(this,e,t,Yh)}rawHeight(e,t){let r=this.seed,[a,i]=this.region(e,t),o=e+ke(e/210,t/210,r+1,3)*70,s=t+ke(e/210,t/210,r+2,3)*70,n=13+(ke(o/160,s/160,r+3,5)*26+ke(o/37,s/37,r+4,3)*4)*this.hills,l=Math.abs(o-this.valleyX(t)),h=he(130,520,l)*he(250,-100,t),d=he(-.08,.32,ke(o/900,s/900,r+5,3)),c=he(-520,-900,t),u=he(350,900,Math.hypot(e,t+150)),f=Math.max(h,c,d*u),m=a===p.FROZEN?1+.3*i:a===p.DREAM?1-.6*i:a===p.HIGHLANDS?1+.15*i:a===p.STORM?1+.2*i:a>=p.JUNGLE?1-.55*i:1,g=n+f*((function(F,Y,ee,se){let ue=0,re=.55,Oe=1,je=1;for(let ot=0;ot<se;ot++){let Ke=1-Math.abs(ne(F*Oe,Y*Oe,ee+ot*31));Ke*=Ke*je,je=Math.min(1,Ke*1.6),ue+=Ke*re,Oe*=2.07,re*=.5}return ue})(o/330,s/330,r+6,6)*215+8)*this.peaks*m;if(a===p.HIGHLANDS){let F=Math.max(0,ke(o/120,s/120,r+16,3)+.12)*110/11;g+=i*(Math.floor(F)+he(.7,1,F-Math.floor(F)))*11}else if(a===p.EMBER){let F=he(.72,1,1-Math.abs(ne(o/190,s/190,r+17)))*he(-.05,.25,ne(o/400,s/400,r+18));g+=i*(F*90-he(.82,1,F)*34)}else if(a===p.MARSH||a===p.WETLANDS)g=ht(g,.7+ke(e/22,t/22,r+60,3)*5,i*.94);else if(a===p.DUNES){let F=1-Math.abs(ne(o/58+t/160,s/120,r+61));g=ht(g,9+F*F*17+ke(e/130,t/130,r+62,2)*12,i*.92)}else if(a===p.THUNDER||a===p.KINGDOM)g=ht(g,11+ke(o/110,s/110,r+63,4)*12,i*.85);else if(a===p.OBSIDIAN){let F=5+ne(e/60,t/60,r+64)*2,Y=j(Math.floor((o+Math.floor(s/F)%2*F*.5)/F),Math.floor(s/F),r+65);g=ht(g,g*.55+Math.floor(Y*5)*1.6+he(.55,.9,ne(o/140,s/140,r+66)+.5)*34,i)}else a===p.MUSHROOM?g+=i*Math.max(0,ne(o/44,s/44,r+67))*22:a===p.STORM&&(g=ht(g,-9+he(-.05,.4,ke(o/120,s/120,r+68,4))*62,i*.95));let b=he(.1,.34,ke(e/1400,t/1400,r+9,3))*he(700,1400,Math.hypot(e,t));if(g=ht(g,-14+ke(e/60,t/60,r+10,3)*6,b),this.v>=2){let F=ke(e/2600,t/2600,r+21,3),Y=he(240,640,Math.hypot(e,t)),ee=he(.03,-.13,F)*Y;if(ee>0){let ue=-24+ke(e/340,t/340,r+22,3)*9-he(-.28,-.55,F)*24;g=ht(g,Math.min(g,ue),ee*.94)}let se=he(.1,.3,F)*Y;se>0&&g>-2&&(g=ht(g,Math.max(g,5.5+ke(e/500,t/500,r+23,2)*3),se*.4))}let v=he(-640,-480,t)*he(90,-10,t),M=1-he(24,150,l);g=ht(g,4.5+ke(e/45,t/45,r+11,4)*5,M*v);let E=(1-he(4,15,Math.abs(e-this.valleyX(t)+ne(t/33,2.5,r+12)*9)))*he(-900,-600,t)*he(40,-30,t);g=ht(g,-2.6,E*(1-f*.7));let R=this.lake(),O=Math.hypot(e-R.x,t-R.z)+ne(e/18,t/18,r+13)*8;g=ht(g,-6,1-he(R.r*.6,R.r,O));let P=e-Ai.x,U=t-Ai.z,le=Math.hypot(P,U<0?U*1.7:U*.6)+ne(e/11,t/11,r+14)*4,B=this.knoll+ke(e/23,t/23,r+15,3)*2.2-he(0,-20,U)*2.5;return(g=ht(g,B,1-he(20,46,le)))<0&&(a===p.FROZEN||a===p.EMBER)&&(g=0),g}islandsNear(e,t){let r=[this.heroIsland()],a=Math.floor(e/260),i=Math.floor(t/260);for(let o=a-3;o<=a+3;o++)for(let s=i-3;s<=i+3;s++){let n=(o+.2+.6*j(o,s,this.seed+21))*260,l=(s+.2+.6*j(o,s,this.seed+22))*260,h=$t(this.biome(n,l)),d=h===p.DREAM?.8:h===p.HIGHLANDS?.4:.11;if(j(o,s,this.seed+20)>d||Math.hypot(n,l+150)<380)continue;let c=(h===p.DREAM?16:24)+j(o,s,this.seed+23)*(h===p.DREAM?40:55);r.push({x:n,z:l,y:80+j(o,s,this.seed+24)*125,r:c,depth:c*.95})}return r}heroIsland(){let e=this.lake();return{x:e.x+this.isleDX,y:this.isleY,z:e.z-62,r:this.isleR,depth:this.isleR*1.15}}island(e,t,r){for(let a of r){let i=e-a.x,o=t-a.z;if(Math.abs(i)>a.r*1.4||Math.abs(o)>a.r*1.4)continue;let s=a.r*(1+ne(e/21,t/21,this.seed+25)*.28),n=Math.hypot(i,o)/s;if(n>=1)continue;let l=a.y+ke(e/26,t/26,this.seed+26,4)*9+2*(1-n),h=Math.max(0,ne(e/7,t/7,this.seed+27));return[a.y-2-(1-n)**1.25*a.depth*(.8+ne(e/13,t/13,this.seed+28)*.45)-h*9*(1-n),l]}return null}dg=new Map;dungeonAt(e,t){let r=`${e}:${t}`,a=this.dg.get(r);if(a===void 0){let i=this.seed+700;if(a=null,j(e,t,i)<.62){let o=Math.round((e+.25+.5*j(e,t,i+1))*460),s=Math.round((t+.25+.5*j(e,t,i+2))*460),n=this.height(o,s),l=this.height(o+66,s);if(n>5&&n<80&&l>2&&Math.abs(l-n)<14&&Math.hypot(o,s-40)>150){let h=[4,5];for(let d of[0,1,2,3,6,7,8])j(e*9+d,t,i+3)<.6&&h.push(d);a={x:o,z:s,floor:Math.min(n,l)-19,rooms:h,key:r,tier:Math.min(3,Math.floor(Math.hypot(o,s)/700))}}}this.dg.set(r,a)}return a}dungeonsNear(e,t,r=0){let a=[];for(let i=Math.floor((e-r-70)/460);i<=Math.floor((e+r+40)/460);i++)for(let o=Math.floor((t-r-40)/460);o<=Math.floor((t+r+40)/460);o++){let s=this.dungeonAt(i,o);s&&a.push(s)}return a}hall(e,t){for(let r of this.dungeonsNear(e,t)){let a=e-r.x,i=t-r.z;if(a<-30||a>70||Math.abs(i)>30)continue;let o=99,s=0,n=r.floor;for(let l of r.rooms){let h=(l%3-1)*18,d=(Math.floor(l/3)-1)*18,c=l===4?6.6:5.4,u=Math.max(Math.abs(a-h),Math.abs(i-d))-c;if(u<o&&(o=u,s=r.floor+(l===4?7:4.6)),l%3<2&&r.rooms.includes(l+1)){let f=Math.max(Math.abs(a-h-9)-5,Math.abs(i-d)-1.4);f<o&&(o=f,s=r.floor+3)}if(l<6&&r.rooms.includes(l+3)){let f=Math.max(Math.abs(i-d-9)-5,Math.abs(a-h)-1.4);f<o&&(o=f,s=r.floor+3)}}if(a>23&&a<66){let l=Math.abs(i)-1.7;if(l<o){o=l;let h=this.height(r.x+66,r.z);n=r.floor+(a-23)/43*(h+.3-r.floor),s=n+3.4}}if(o<1.3)return o<0?[n,s,w.RUNE]:[n+1e4,s,w.RUNE,n]}return null}get side(){return this.bend<0?-1:1}cavePath(){if(!this.path){let e=this.side,t=this.height(27*e,20);this.path=[[27*e,t+.6,20],[34*e,t-5,8],[46*e,-9,-8],[56*e,-15.4,-24],[78*e,-20,-74],[96*e,-27,-108]]}return this.path}spikes(e,t,r){let a=Math.floor(e/5),i=Math.floor(t/5),o=this.seed+r,s=.5+j(a,i,o+2)*1.3,n=Math.hypot(e-(a+.25+.5*j(a,i,o))*5,t-(i+.25+.5*j(a,i,o+1))*5);return n<s?j(a,i,o+3)**2*5.5*(1-n/s):0}caves(e,t,r,a=this.hall(e,t)){if(r<3)return null;let i=this.seed,o=[],s=(u,f,m=0,g=0,b=0)=>{(f=Math.min(f,r-4))-u>.9&&o.push([u,f,m,g,b])};for(let u=0;u<3;u++){if(u===2&&r<46)continue;let f=e+ne(e/23,t/23,i+80+u)*6,m=t+ne(e/23,t/23,i+83+u)*6,g=ne(f/66,m/66,i+86+u);if(Math.abs(g)>=.075)continue;let b=(2.1+Math.max(0,ne(e/41,t/41,i+89+u))*3.5)*Math.sqrt(1-(g/.075)**2),v=ne(e/75,t/75,i+92+u),M=u===0?-2+v*14:u===1?-27+v*11:r-22+v*9;s(M-b*.75,M+b)}let n=Math.floor(e/130),l=Math.floor(t/130),h=(u,f,m,g,b,v)=>{if(Math.abs(e-u)>g*1.4||Math.abs(t-f)>g*1.4)return;let M=Math.hypot(e-u,t-f)/(g*(1+ne(e/14,t/14,i+96)*.3));if(M>=1)return;let E=b*Math.sqrt(1-M*M),R=ne(e/6,t/6,i+97)*1.4;s(m-E*.7+R,m+E+R*.6,v?this.spikes(e,t,100):0,v?this.spikes(e,t,110):0,v)};for(let u=n-1;u<=n+1;u++)for(let f=l-1;f<=l+1;f++){if(j(u,f,i+93)>.55)continue;let m=j(u,f,i+99);h((u+.2+.6*j(u,f,i+94))*130,(f+.2+.6*j(u,f,i+95))*130,-34+j(u,f,i+101)*30,13+j(u,f,i+98)*26,5+j(u,f,i+102)*10,m<.4?w.CRYSTAL:m<.7?w.AMETHYST:0)}let d=this.side;if(e*d>-10&&e*d<140&&t>-160&&t<70){h(56*d,-28,-8,30,13,this.start===p.EMBER?w.RUBY:w.CRYSTAL),h(100*d,-116,-23,30,11,w.AMETHYST);let u=this.cavePath(),f=3,m=0,g=0;for(let b=0;b<u.length-1;b++){let[v,M,E]=u[b],[R,O,P]=u[b+1],U=R-v,le=P-E,B=Math.max(0,Math.min(1,((e-v)*U+(t-E)*le)/(U*U+le*le))),F=Math.hypot(e-v-U*B,t-E-le*B)+ne(e/5,t/5,i+103)*.5;F<f&&(f=F,m=M+(O-M)*B,g=b)}if(f<3){let b=Math.sqrt(9-Math.max(0,f)**2),v=m-Math.min(b,1.6),M=m+b;if(g<3&&f<2.4)for(let E of o)E[0]<v&&E[1]>v&&(E[0]=m-1.6,E[2]=0);M>v+.9&&o.push([v,M,0,0,0])}}if(a){let u=a[0]>5e3?a[3]:a[0];for(let f=o.length-1;f>=0;f--)o[f][1]>u-1.5&&o[f][0]<a[1]+1.5&&o.splice(f,1);a[0]<5e3&&o.push([a[0],a[1],0,0,0])}if(!o.length)return null;o.sort((u,f)=>u[0]-f[0]);let c=[o[0]];for(let u=1;u<o.length;u++){let f=o[u],m=c[c.length-1];f[0]>m[1]?c.push(f):(f[1]>m[1]&&(m[1]=f[1],m[3]=f[3]),m[4]||=f[4])}return c.flat()}rock(e){return e===p.DREAM||e===p.HIGHLANDS||e===p.KINGDOM?w.MARBLE:e===p.SHADOW?w.OBSIDIAN:e===p.OBSIDIAN||e===p.STORM?w.BASALT:e===p.DUNES?w.DUNE:e===p.JUNGLE?w.MOSS:w.STONE}surfaceMat(e,t,r,a){let i=Ss(this,e,t,$t)||Hi(this,e,t,r,a);if(i)return i;let o=ne(e/9,t/9,this.seed+30),s=this.biome(e,t),n=$t(s),l=qe[s];if(l.from!==void 0&&s<zo&&r<104+o*14)return r<.7+o*.5?n===p.FROZEN&&r<.3?w.ICE:l.shore??w.SAND:a>1.35+o*.3?l.rock??w.STONE:l.patch&&ne(e/17,t/17,this.seed+34)>l.patch[1]?l.patch[0]:l.surface;if(n===p.FROZEN)return r<.3?w.ICE:a>1.6+o*.3?o>.1?w.ICE:w.STONE:w.SNOW;if(n===p.EMBER)return r<=0?w.LAVA:a>1.3+o*.3||ne(e/23,t/23,this.seed+31)>.42?w.OBSIDIAN:w.ASH;if(n===p.MARSH||n===p.WETLANDS){if(r<.35+o*.3)return w.CLAY}else if(r<.9+o*.5)return w.SAND;return n===p.OBSIDIAN&&ne(e/14,t/14,this.seed+33)>.5?w.OBSIDIAN:r>108+o*16-he(-500,-1200,t)*50?a>2.4?w.STONE:w.SNOW:a>1.35+o*.3?this.rock(n):r>88+o*14?o>0?w.STONE:w.MOSS:qe[s].surface}column(e,t,r,a=1){let i=this.height(e,t),o=Math.max(1,a),s=(Math.abs(this.height(e+o,t)-i)+Math.abs(this.height(e,t+o)-i))/o,n=this.island(e,t,r),l=this.hall(e,t);return{x:e,z:t,bio:this.biome(e,t),seed:this.seed,wall:l?[(l[0]>5e3?l[3]:l[0])-1.2,l[1]+1.2,l[2]]:null,h:i,surf:this.surfaceMat(e,t,i,s),steep:s>1.35,it:n?n[1]:0,ib:n?n[0]:0,cave:this.caves(e,t,i,l),vein:ne(e/7,t/7,this.seed+32)}}};var Ni=new Map,Et=["common","common","uncommon","uncommon","rare","epic","legendary"];function V(e,t,r,a,i,o={}){if(Ni.has(e))throw Error("duplicate item "+e);let s={id:e,name:t,cat:r,desc:a,icon:i,rarity:"common",stack:r==="tool"||r==="weapon"||r==="armor"?1:99,weight:.2,...o};return Ni.set(e,s),s}var Tr=[["oak","Oak",9067054,4862756,w.WOOD,"b_wood"],["pine","Pine",12160342,5917242,w.PLANK_PINE,"b_pine"],["moon","Moonwood",5530780,2764880,w.PLANK_MOON,"b_moon"],["goldleaf","Goldleaf",13605436,6965796,w.PLANK_GOLD,"b_goldleaf"],["dusk","Duskwood",4992866,2364980,w.PLANK_DUSK,"b_dusk"],["blossom","Blossom",14258856,8014418,w.PLANK_PINK,"b_blossom"],["cinder","Cinderwood",3810850,1708562,w.PLANK_CINDER,"b_cinder"],["paper","Paperbark",15129280,15525076,w.PLANK_PAPER,"b_paper"],["bamboo","Bamboo",13022294,8827454,w.PLANK_BAMBOO,"b_bamboo"],["fir","Aurora fir",5668988,3029560,w.PLANK_FIR,"b_fir"]];for(let[e,t,r,a]of Tr)V(`log_${e}`,`${t} log`,"resource",`Felled ${t.toLowerCase()}. Saw it into planks, or burn it.`,{shape:"log",a,b:r},{fuel:e==="cinder"?24:14,weight:1.5});var T=(e,t,r,a,i,o={})=>{let{b:s,c:n,g:l,...h}=o;return V(e,t,"resource",i,{shape:r,a,b:s,c:n,g:l},h)};T("stick","Stick","stick",9067060,"The start of every handle.",{fuel:3,weight:.1}),T("fiber","Plant fiber","fiber",13154440,"Twist it into rope, or stuff a mattress with it.",{b:6986298}),T("leaves","Leaves","leaf",5937716,"Bedding, thatch and compost.",{fuel:2,b:10143824}),T("salt","Salt","pile",16183532,"Keeps meat for a journey. Beasts will cross a valley for it.",{b:16173242}),T("opal","Opal","crystal",12382436,"A tree, once. It never settles on a colour.",{b:16756944,g:.5,rarity:"rare",resonance:1}),T("resin","Aurora resin","orb",7012292,"Bled from the fir on the coldest nights. It still has the sky in it.",{b:2787960,g:.9,fuel:10}),T("heather","Heather","herb",12084916,"Tough, sweet and loud with bees.",{b:5929530}),T("quill","Quill","fang",2892832,"Hollow, barbed and very sharp. Good for points and for pens.",{b:16182488}),T("glasswing","Glasswing","feather",13169919,"Clear as a window and light as nothing.",{b:6344928,g:.4,rarity:"uncommon"}),T("beeswax","Beeswax","pile",15251536,"Burns clean, and keeps the wet out of anything.",{b:16046224,fuel:6}),T("flint","Flint","shard",5921378,"Knaps to an edge and strikes a spark."),T("cobble","Stone","ore",8814716,"Broken rock, ready to be stacked or shaped.",{b:10130574,weight:1,block:w.COBBLE}),T("mossy_cobble","Mossy stone","ore",7109202,"It has been here longer than you.",{b:9085002,weight:1,block:w.MOSS}),T("marble","Rough marble","ore",14736596,"Pale stone from the high places.",{b:16052458,weight:1,block:w.MARBLE}),T("basalt","Basalt","ore",3815234,"Cooled into columns.",{b:5130840,weight:1,block:w.BASALT}),T("obsidian","Obsidian","ore",1972264,"Glass from the deep fire.",{b:5786232,weight:1,block:w.OBSIDIAN,rarity:"uncommon"}),T("runestone","Runestone","ore",5001830,"Someone carved this and meant it.",{b:5294312,g:1,weight:1,block:w.RUNE,rarity:"uncommon",resonance:1}),T("dirt","Soil","pile",7031344,"Honest ground.",{block:w.DIRT}),T("sand","Sand","pile",14205066,"Melts to glass in a furnace.",{block:w.SAND}),T("snow","Snow","pile",15660283,"Cools you, and melts to water over a fire.",{block:w.SNOW}),T("ash","Ash","pile",5063750,"Good for soap, mortar and crops.",{block:w.ASH}),T("clay","Clay","pile",10123880,"Fire it into brick.",{block:w.CLAY}),T("ice","Ice","crystal",12577018,"It would rather be water.",{block:w.ICE,g:.3}),T("coal","Coal","ore",2762798,"Burns long and hot.",{b:4604492,fuel:60});for(let[e,t,r,a,i]of[["copper","Copper",13661758,15769696,0],["tin","Tin",11055264,13686984,0],["iron","Iron",12159594,14200976,1],["silver","Silver",13227748,16777215,2],["gold","Gold",15250236,16769152,2],["aether","Aether",9399295,13672703,5]])T(`${e}_ore`,`${t} ore`,"ore",5591130,`Smelt it to a ${t.toLowerCase()} ingot.`,{b:a,g:e==="aether"?1:.15,rarity:Et[i],weight:1.2}),T(`${e}_ingot`,`${t} ingot`,"ingot",e==="iron"?10658986:r,`Refined ${t.toLowerCase()}, ready for the anvil.`,{g:e==="aether"?.7:0,rarity:Et[i],weight:1,resonance:e==="aether"?3:+(e==="silver")});T("bronze_ingot","Bronze ingot","ingot",12092476,"Copper and tin, stronger together.",{weight:1}),T("steel_ingot","Steel ingot","ingot",9083048,"Iron that has been through more fire.",{weight:1,rarity:"uncommon"}),T("crystal_shard","Crystal shard","crystal",4182783,"Hums when you stop listening for it.",{g:1,rarity:"uncommon",resonance:1}),T("amethyst_shard","Amethyst shard","crystal",11029759,"Dream-coloured, warm at the core.",{g:1,rarity:"uncommon",resonance:1}),T("ruby_shard","Ruby shard","crystal",15213647,"Holds heat like a grudge.",{g:1,rarity:"rare",resonance:1}),T("ember_core","Ember core","orb",16742938,"A coal that has never gone out.",{g:1.2,rarity:"rare",fuel:400,resonance:2}),T("frost_core","Frost core","orb",6342911,"Your breath shows when you hold it.",{g:1.2,rarity:"rare",resonance:2}),T("ember_dust","Ember dust","pile",16747066,"Still drifting upward.",{g:.8,fuel:20}),T("glowdust","Glowdust","pile",16767104,"Bottled daylight, more or less.",{g:1}),T("aether_dust","Aether dust","pile",11047167,"The world leaks a little.",{g:1,rarity:"uncommon",resonance:1}),T("void_shard","Void shard","crystal",5909130,"Light bends round the edges.",{g:.6,rarity:"epic",resonance:2}),T("spirit_essence","Spirit essence","orb",5304536,"It remembers being someone.",{g:1,rarity:"rare",resonance:2}),T("glass","Glass","pane",13167860,"Sand with better manners.",{b:16777215}),T("brick_clay","Fired brick","ingot",11558986,"Stacks neatly, holds heat."),T("charcoal","Charcoal","ore",3682350,"Wood, minus the wood.",{fuel:45}),T("rope","Rope","rope",12095578,"Three strands of fiber, twisted."),T("cloth","Cloth","cloth",14208184,"Woven fiber."),T("silk","Raw silk","fiber",15262964,"Lighter than it has any right to be.",{rarity:"uncommon"}),T("silkcloth","Silk cloth","cloth",12095712,"Holds an enchantment well.",{rarity:"uncommon"}),T("wool","Wool","pile",15788252,"Warm even when wet."),T("hide","Raw hide","leather",11041364,"Tan it into leather."),T("leather","Leather","leather",9062948,"Supple and tough."),T("pelt","Pelt","leather",12098168,"Warm. Someone else thought so too.",{b:15259840}),T("scaled_hide","Scaled hide","leather",4880986,"Turns a blade.",{rarity:"uncommon"}),T("drake_scale","Drake scale","shard",4863032,"Hot on the inside.",{rarity:"rare",b:16742938}),T("chitin","Chitin","shard",6978138,"Light armour, already made."),T("bone","Bone","bone",15260868,"Grind it, carve it, or worry about it."),T("fang","Fang","fang",15788240,"It has done this before."),T("claw","Claw","fang",4866120,"Curved for a reason."),T("tusk","Tusk","fang",14733224,"Good ivory for grips."),T("horn","Horn","fang",9073752,"Blow it, or build a bow from it."),T("antler","Antler","antler",14207136,"Shed, or taken."),T("prism_antler","Prism antler","antler",8444159,"Rings when tapped.",{g:1,rarity:"rare",resonance:2}),T("shell","Shell","shell",8036480,"Somebody lived here."),T("membrane","Manta membrane","cloth",6328544,"Catches the wind by itself.",{rarity:"uncommon",g:.2}),T("storm_feather","Storm feather","feather",5925600,"Your hair stands up near it.",{g:.6,rarity:"rare"}),T("feather","Feather","feather",15261904,"Makes an arrow fly true."),T("moth_dust","Moth dust","pile",13672703,"One pinch and the night looks closer.",{g:.6}),T("slime","Glow slime","orb",8450224,"Sticky. Very.",{g:.5}),T("venom","Venom","vial",9494592,"Keep it off your hands.",{g:.4}),T("thorn","Briar thorn","fang",11557434,"Long as a finger."),T("spore_sac","Spore sac","orb",11563216,"Do not squeeze.",{g:.4}),T("heartwood","Heartwood","log",8010276,"The part of the tree that was thinking.",{b:16751184,rarity:"uncommon",resonance:1}),T("moss","Moss","leaf",6982188,"Soft, and it holds water.",{b:10532936}),T("lantern_bulb","Lantern bulb","orb",16773248,"Still lit.",{g:1.2}),T("deep_pearl","Deep pearl","orb",14217456,"Pressure and patience.",{g:.5,rarity:"epic",resonance:2}),T("gear","Bronze gear","gear",12092476,"One tooth at a time."),T("spring","Spring","rope",9083048,"Pushes back."),T("nails","Nails","nails",9079442,"What holds a house up."),T("aether_cell","Aether cell","cell",4886783,"A caged piece of sky. Runs machines.",{g:1.2,rarity:"rare",resonance:2}),T("lens","Crystal lens","pane",7395583,"Bends light and other things.",{b:12092476,g:.3}),T("parchment","Parchment","cloth",15259824,"Waiting for something worth writing."),T("golem_heart","Golem heart","orb",4253951,"It is still keeping time.",{g:1.2,rarity:"epic",resonance:3}),T("forge_heart","Forgeborn heart","orb",16734736,"Kaldrath's last coal.",{g:1.6,rarity:"legendary",fuel:5e3,resonance:4}),T("sentinel_core","Sentinel core","cell",6353151,"The count, at last, has stopped.",{g:1.6,rarity:"legendary",resonance:4}),T("wyrm_pearl","Skywyrm pearl","orb",8431871,"A whole storm, asleep.",{g:1.6,rarity:"legendary",resonance:4}),T("spore_crown","Spore crown","orb",13656319,"It would like to be planted.",{g:1.4,rarity:"legendary",resonance:4}),T("flower","Wildflowers","herb",16747200,"For dye, for bees, for someone.",{b:4885040}),T("lavender","Dreamlavender","herb",10514687,"Calms the hands. Brews well.",{b:4880954}),T("waterskin","Fresh water","vial",6338800,"Boiled and safe.",{g:.1});for(let[e,t]of[["red",13122106],["blue",3824328],["violet",8010432],["gold",14725184],["white",16052456],["black",2762798],["green",5212726],["teal",3119762],["orange",14711852],["pink",15239340]])T(`dye_${e}`,`${e[0].toUpperCase()+e.slice(1)} dye`,"vial",t,"For wool, glazed tile, banners, rugs and roofs.");var Qh=[{id:"wheat",name:"Wheat",seed:"seeds_wheat",yields:"wheat",min:2,max:4,days:.8,color:8036416,ripe:14727248},{id:"sunroot",name:"Sunroot",seed:"seeds_sunroot",yields:"sunroot",min:2,max:3,days:.7,color:5937722,ripe:16751152},{id:"moonmelon",name:"Moonmelon",seed:"seeds_moonmelon",yields:"moonmelon",min:1,max:2,days:1.5,color:4885098,ripe:7385343,glow:.4},{id:"flax",name:"Flax",seed:"seeds_flax",yields:"fiber",min:3,max:6,days:.6,color:6987850,ripe:8429808},{id:"emberpepper",name:"Ember pepper",seed:"seeds_emberpepper",yields:"emberpepper",min:2,max:3,days:1,color:5929520,ripe:16730656,glow:.4},{id:"glowcap",name:"Glowcap",seed:"spores_glowcap",yields:"glowcap",min:2,max:4,days:.9,color:3828362,ripe:4892927,glow:.7},{id:"aetherfruit",name:"Aether fruit",seed:"seeds_aether",yields:"aether_fruit",min:1,max:1,days:2.5,color:5917338,ripe:10506495,glow:1}];for(let e of Qh)V(e.seed,e.id==="glowcap"?"Glowcap spores":`${e.name} seeds`,"resource",`Plant in tilled soil. Ripe in about ${e.days} days if watered.`,{shape:"seeds",a:e.ripe,g:e.glow},{seed:e.id,weight:.05,rarity:e.id==="aetherfruit"?"epic":"common"});var te=(e,t,r,a,i,o,s={},n={})=>{let{b:l,g:h,...d}=n;return V(e,t,"food",o,{shape:r,a,b:l,g:h},{food:{hunger:i,...s},stack:40,...d})};te("berries","Red berries","berries",13119546,8,"Tart, and they stain."),te("glowcap","Glowcap","mushroom",4892927,7,"Tastes faintly of static. Lights the way.",{buff:"nightsight",time:20},{g:.8}),te("redcap","Redcap","mushroom",14168128,5,"Creatures love it. Better in them than in you.",{heal:-6},{g:.2}),te("wheat","Wheat","herb",14727248,3,"Mill it for bread.",{},{b:12095552}),te("sunroot","Sunroot","root",16751152,12,"Sweet and crisp.",{stamina:10}),te("moonmelon","Moonmelon","fruit",7385343,16,"Cool all the way through.",{cool:12},{g:.4}),te("emberpepper","Ember pepper","root",16730656,6,"Warms you for longer than you would like.",{cool:-14},{g:.3}),te("aether_fruit","Aether fruit","fruit",10113279,20,"One bite and the wells feel nearer.",{heal:20,buff:"aether",time:60},{g:1,rarity:"epic",resonance:2}),te("honeycomb","Honeycomb","pane",15773744,14,"Worth the stings.",{heal:6},{b:16767088}),te("raw_meat","Raw meat","steak",12601930,8,"Please cook this.",{raw:!0}),te("raw_fish","Raw fish","fish",9089224,7,"Fresh, at least.",{raw:!0}),te("cooked_meat","Grilled steak","steak",8010270,34,"Seared over real fire.",{heal:5}),te("cooked_fish","Grilled fish","fish",13668432,28,"Crisp skin.",{heal:5}),te("bread","Bread","bread",13142600,30,"The reason people settled down."),te("roast_root","Roast sunroot","root",12083228,24,"Caramel at the edges.",{stamina:25}),te("mushroom_soup","Glowcap soup","bowl",4886736,36,"Blue, warm, and better than it looks.",{heal:8,buff:"nightsight",time:180},{g:.3}),te("crab_meat","Raw crab","steak",15771792,7,"Still in a temper.",{raw:!0}),te("cooked_crab","Roast crab","steak",15233082,32,"Crack it on a rock.",{heal:8}),te("crab_bisque","Crab bisque","bowl",15239768,56,"You could breathe the sea after this. In fact, you can.",{heal:14,buff:"gills",time:200}),te("jerky","Salted jerky","steak",6958622,30,"Tough, and so are you.",{stamina:60}),te("salt_fish","Salt fish","fish",14208184,26,"Sailors swear by it, and at it.",{heal:4,buff:"stone",time:60}),te("frostberry","Frostberries","berries",5933800,7,"Each one is a small cold day.",{buff:"cool",time:60},{g:.3}),te("bamboo_shoot","Bamboo shoot","root",14211216,8,"Crunchy. Better in a pot."),te("bamboo_bowl","Terrace bowl","bowl",9484368,48,"Shoots, fish and steam.",{heal:10,buff:"swift",time:180}),te("heather_tea","Heather tea","bowl",13144264,10,"The wind stops for a moment.",{heal:12,buff:"regen",time:90,stamina:30}),te("frost_tart","Frostberry tart","pie",6986480,44,"For crossing the dunes at noon.",{heal:10,buff:"cool",time:420},{g:.2}),te("hearty_stew","Hearty stew","bowl",11558960,60,"Everything in the pack, and it worked.",{heal:15,buff:"regen",time:120}),te("berry_pie","Berry pie","pie",13126234,46,"Somebody will want a slice.",{heal:10,buff:"swift",time:120}),te("fish_chowder","Fish chowder","bowl",15260864,52,"Keeps the cold out.",{heal:12,buff:"warm",time:240}),te("ember_curry","Ember curry","bowl",15227420,50,"The Frozen Kingdom hates this one trick.",{buff:"warm",time:420,heal:8},{g:.2}),te("moon_sorbet","Moon sorbet","bowl",9488639,26,"Carries a winter in a cup.",{buff:"cool",time:420},{g:.2}),te("hunters_feast","Hunter's feast","steak",9058842,90,"Eat this before you wake a boss.",{heal:30,buff:"might",time:300},{rarity:"rare"}),te("trail_mix","Trail mix","pile",11565626,22,"Eaten on the move.",{stamina:40}),te("honey_cake","Honey cake","bread",15775824,44,"Bears can smell it.",{heal:10,buff:"regen",time:90}),te("aether_tart","Aether tart","pie",10510591,50,"Tastes like remembering a dream.",{heal:40,buff:"aether",time:300},{g:.6,rarity:"epic"});var Wo={regen:{name:"Mending",color:16738954,desc:"health returns"},swift:{name:"Swiftness",color:8450208,desc:"move faster"},might:{name:"Might",color:16751168,desc:"hit harder"},warm:{name:"Warmth",color:16756816,desc:"shrug off cold"},cool:{name:"Coolness",color:8442111,desc:"shrug off heat"},nightsight:{name:"Night sight",color:9482495,desc:"see in the dark"},stone:{name:"Stoneskin",color:11577496,desc:"take less harm"},aether:{name:"Attunement",color:11567359,desc:"aether returns faster"},gills:{name:"Gills",color:4251856,desc:"breathe water"},feather:{name:"Featherfall",color:15790335,desc:"fall softly"},miner:{name:"Quarryman",color:14200928,desc:"mine faster"}};V("potion_health","Healing draught","potion","Restores 55 health.",{shape:"potion",a:14692424,g:.6},{food:{hunger:0,heal:55},stack:10}),V("potion_greater","Greater healing draught","potion","Restores 120 health.",{shape:"potion",a:16734858,g:.9},{food:{hunger:0,heal:120},stack:10,rarity:"rare"}),V("potion_aether","Aether draught","potion","Refills your aether.",{shape:"potion",a:9064703,g:1},{food:{hunger:0,buff:"aetherfill",time:1},stack:10}),V("antidote","Antidote","potion","Clears poison, burning and chill.",{shape:"potion",a:9494624,g:.4},{food:{hunger:0,buff:"cleanse",time:1},stack:10});for(let[e,t]of[["swift",180],["might",180],["warm",480],["cool",480],["nightsight",420],["stone",150],["gills",300],["feather",240],["miner",300],["regen",60]])V(`potion_${e}`,`Potion of ${Wo[e].name.toLowerCase()}`,"potion",`For ${Math.round(t/60)} minutes you ${Wo[e].desc}.`,{shape:"potion",a:Wo[e].color,g:.6},{food:{hunger:0,buff:e,time:t},stack:10,rarity:"uncommon"});var Zo=[{id:"flint",name:"Flint",lvl:1,speed:1.7,dur:70,dmg:6,a:9079440,b:9067060,g:0,mat:"flint",handle:"stick",trait:"simple",element:"physical",station:"hand",note:"Bound with fiber. It will do."},{id:"copper",name:"Copper",lvl:2,speed:2.5,dur:160,dmg:9,a:14187076,b:6961708,g:0,mat:"copper_ingot",handle:"stick",trait:"quick",element:"physical",station:"anvil",note:"Light in the hand: swings a tenth faster."},{id:"bronze",name:"Bronze",lvl:2,speed:2.7,dur:340,dmg:11,a:12619840,b:5913124,g:0,mat:"bronze_ingot",handle:"stick",trait:"lasting",element:"physical",station:"anvil",note:"Lasts twice as long as copper."},{id:"iron",name:"Iron",lvl:3,speed:3.6,dur:420,dmg:15,a:10528948,b:4863016,g:0,mat:"iron_ingot",handle:"leather",trait:"steady",element:"physical",station:"anvil",note:"Dependable. Opens silver, gold and ruby."},{id:"steel",name:"Steel",lvl:4,speed:4.4,dur:760,dmg:19,a:8162464,b:2894390,g:0,mat:"steel_ingot",handle:"leather",trait:"keen",element:"physical",station:"anvil",note:"Keener edge: more critical strikes."},{id:"crystal",name:"Crystal",lvl:4,speed:5.6,dur:520,dmg:21,a:4897023,b:4864634,g:.7,mat:"crystal_shard",handle:"silver_ingot",trait:"resonant",element:"frost",station:"forge",note:"Bites one size wider, and chills what it hits."},{id:"ember",name:"Emberforged",lvl:5,speed:6,dur:900,dmg:25,a:16738848,b:2760228,g:.8,mat:"ember_core",handle:"steel_ingot",trait:"searing",element:"fire",station:"forge",note:"Smelts ore and sears meat as it takes them."},{id:"aether",name:"Aetherwrought",lvl:6,speed:8,dur:1800,dmg:32,a:11559167,b:14196800,g:.9,mat:"aether_ingot",handle:"gold_ingot",trait:"bountiful",element:"arcane",station:"altar",note:"Now and then the world gives you double."}],qo=[["axe","axe","Fells trees.",3,2],["pickaxe","pickaxe","Breaks stone and ore.",3,2],["shovel","shovel","Digs soil, sand and snow fast.",2,2],["hoe","hoe","Use it on open ground to make farmland.",2,2],["hammer","hammer","Repairs and takes down buildings, opens your building plans, and speeds up work at a bench or anvil while you carry it.",4,2],["saw","saw","Fells trees with no wasted timber.",3,1],["sickle","sickle","Reaps crops, fiber and leaves in a sweep.",2,1],["knife","knife","Cuts half as much again from plants, and more hide and meat from what you hunt.",2,1]];for(let e of Zo)for(let[t,r,a,,]of qo)(t!=="saw"||e.id!=="flint")&&V(`${e.id}_${t}`,`${e.id==="flint"?"Primitive":e.name} ${r}`,"tool",`${a} ${e.note}`,{shape:t,a:e.a,b:e.b,tier:e.lvl,g:e.g},{rarity:Et[e.lvl],durability:Math.round(e.dur*(t==="hammer"?1.4:1)),weight:2,trait:e.trait,tool:{kind:t,tier:e.lvl,speed:e.speed*(e.trait==="quick"?1.1:1)*(t==="hammer"?.55:1),bite:(t==="hammer"?2:1)+ +(e.trait==="resonant")},weapon:{type:t,dmg:e.dmg*(t==="axe"?.85:t==="hammer"?1:.6),rate:t==="hammer"?.9:t==="knife"?2.4:1.3,reach:t==="knife"?2.2:2.6,stamina:t==="knife"?4:6,element:e.element,crit:t==="knife"?.15:.05}});gn(V),dn(V),V("wood_rod","Willow rod","tool","Use it to hang it in your harbour book, where rods never wear out. Then it is yours to fish with.",{shape:"rod",a:9067060},{durability:60,tool:{kind:"rod",tier:1,speed:1,bite:1}}),V("bronze_rod","Geared rod","tool","Use it to hang it in your harbour book. Quicker bites and a firmer hand.",{shape:"rod",a:5913124,b:12619840},{durability:220,tool:{kind:"rod",tier:2,speed:1.6,bite:1},rarity:"uncommon"}),V("crystal_rod","Glimmer rod","tool","Use it to hang it in your harbour book. Rare fish come to look at it.",{shape:"rod",a:4864634,b:6344959,g:.8},{durability:600,tool:{kind:"rod",tier:4,speed:2.4,bite:1},rarity:"rare"}),V("drill_bronze","Hand drill","tool","Bores a wide hole through stone. Eats coal as it goes.",{shape:"drill",a:12619840,b:9083048},{durability:900,weight:6,tool:{kind:"drill",tier:3,speed:4.5,bite:2},rarity:"uncommon",trait:"fuelled"}),V("drill_aether","Aether drill","tool","Bores through anything. Drinks your aether.",{shape:"drill",a:14196800,b:11559167,g:.8},{durability:3e3,weight:6,tool:{kind:"drill",tier:6,speed:9,bite:3},rarity:"legendary",trait:"aetheric"}),V("chisel","Sculptor's chisel","tool","Takes or sets a single quarter-metre block. For fine work.",{shape:"chisel",a:10528948,b:9067060},{durability:1200,tool:{kind:"pickaxe",tier:2,speed:6,bite:0}});var fl=[["sword","sword","Balanced, quick to recover.",1,1.6,2.9,7,.08,{sweep:.7,block:.4}],["dagger","dagger","Fast, and it finds the gaps.",.62,2.7,2.2,4,.28,{}],["spear","spear","Keeps teeth at a distance.",.95,1.35,4.1,7,.1,{block:.2}],["battleaxe","battleaxe","Wide, heavy swings.",1.45,.95,3.1,12,.08,{sweep:1.3}],["maul","maul","Staggers what it does not flatten.",1.7,.72,2.9,15,.05,{sweep:.9}],["glaive","glaive","Reach and sweep together.",1.15,1.1,3.9,10,.08,{sweep:1.2,block:.25}],["bow","bow","Hold to draw. Needs arrows.",1.25,1.1,60,6,.12,{ranged:"arrow"}],["crossbow","crossbow","Slow to load, hard to stop. Needs bolts.",2.1,.55,75,5,.15,{ranged:"bolt"}],["throwing","throwing knives","Thrown, then gone.",.9,2,30,4,.18,{ranged:"throw"}]];for(let e of Zo)for(let[t,r,a,i,o,s,n,l,h]of fl){let d=t==="throwing";(e.id!=="flint"||t!=="crossbow"&&t!=="glaive"&&t!=="maul")&&V(`${e.id}_${t}`,`${e.name} ${r}`,"weapon",`${a}${e.element==="physical"?"":` Deals ${e.element} damage.`} ${e.note}`,{shape:t,a:e.a,b:e.b,tier:e.lvl,g:e.g},{rarity:Et[e.lvl],durability:d?void 0:e.dur,stack:d?60:1,weight:d?.1:2.5,trait:e.trait,weapon:{type:t,dmg:Math.round(e.dmg*i*10)/10,rate:o*(e.trait==="quick"?1.1:1),reach:s,stamina:n,element:e.element,crit:l+(e.trait==="keen"?.1:0),...h}})}for(let[e,t,r,a,i,o]of[["arrow","Arrow",11579576,4,"physical",0],["fire_arrow","Ember arrow",16742954,7,"fire",2],["frost_arrow","Rime arrow",6344959,7,"frost",2],["storm_arrow","Storm arrow",9478399,10,"storm",4],["venom_arrow","Venom arrow",9494592,6,"nature",2],["void_arrow","Void arrow",9453792,14,"void",5],["bolt","Bolt",9083048,6,"physical",0],["crystal_bolt","Crystal bolt",5294335,13,"crystal",4],["quill_arrow","Quill arrow",16182488,9,"physical",1],["aurora_arrow","Aurora arrow",7012292,12,"arcane",3]])V(e,t,"ammo",`Adds ${a} ${i} damage to a shot.`,{shape:"arrow",a:r,g:i==="physical"?0:.8},{rarity:Et[o],ammo:{dmg:a,element:i},weight:.05});var Di=[{id:"firebolt",name:"Firebolt",school:"Flame",element:"fire",cost:9,cool:.45,dmg:18,kind:"bolt",color:16742954,desc:"A quick bolt that sets things burning."},{id:"inferno",name:"Inferno ring",school:"Flame",element:"fire",cost:30,cool:5,dmg:34,kind:"nova",color:16732176,desc:"Fire rolls out from you in a ring."},{id:"icelance",name:"Ice lance",school:"Frost",element:"frost",cost:11,cool:.7,dmg:21,kind:"bolt",color:7395583,desc:"Slows what it strikes."},{id:"icewall",name:"Ice wall",school:"Frost",element:"frost",cost:24,cool:4,dmg:0,kind:"wall",color:10545407,desc:"Raises a wall of real ice where you look."},{id:"chainlight",name:"Chain lightning",school:"Storm",element:"storm",cost:18,cool:1.2,dmg:24,kind:"chain",color:10531071,desc:"Leaps between up to four enemies."},{id:"thornfield",name:"Thornfield",school:"Nature",element:"nature",cost:22,cool:4,dmg:9,kind:"field",color:9494592,desc:"Brambles hold and cut anything inside."},{id:"mend",name:"Mend",school:"Restoration",element:"nature",cost:24,cool:2,dmg:0,kind:"heal",color:16748720,desc:"Heals you and nearby companions."},{id:"prismward",name:"Prism ward",school:"Crystal",element:"crystal",cost:26,cool:12,dmg:0,kind:"ward",color:6351103,desc:"A shell of crystal soaks 60 harm."},{id:"shardstorm",name:"Shardstorm",school:"Crystal",element:"crystal",cost:28,cool:3,dmg:13,kind:"bolt",color:11563263,desc:"Seven shards in a fan."},{id:"graviton",name:"Graviton",school:"Gravity",element:"arcane",cost:26,cool:5,dmg:12,kind:"lift",color:9470207,desc:"Lifts enemies, then drops them."},{id:"mirage",name:"Mirage",school:"Illusion",element:"arcane",cost:20,cool:14,dmg:0,kind:"decoy",color:15778047,desc:"Leaves a likeness of you for enemies to chase."},{id:"voidstep",name:"Voidstep",school:"Void",element:"void",cost:16,cool:1.5,dmg:0,kind:"blink",color:8405184,desc:"Step through the dark to where you look."},{id:"voidlance",name:"Void lance",school:"Void",element:"void",cost:34,cool:2.5,dmg:58,kind:"beam",color:10502399,desc:"A line of nothing. It passes through everything."}];for(let e of Di)V(`tome_${e.id}`,`Tome of ${e.name}`,"magic",`Read to learn ${e.name} (${e.school}). ${e.desc}`,{shape:"book",a:e.color,g:.8},{learn:e.id,stack:1,rarity:e.cost>25?"epic":"rare"});for(let[e,t,r,a,i,o,s]of[["ember","Ember","ruby_shard",16734762,"fire","firebolt",2],["rime","Rime","frost_core",6344959,"frost","icelance",3],["storm","Storm","storm_feather",8425727,"storm","chainlight",4],["grove","Grove","heartwood",8441920,"nature","thornfield",2],["prism","Prism","crystal_shard",5294335,"crystal","shardstorm",2],["gravity","Gravity","golem_heart",9470207,"arcane","graviton",5],["dawn","Dawn","spirit_essence",16756936,"nature","mend",4],["void","Void","void_shard",9056480,"void","voidlance",5]])V(`staff_${e}`,`${t} staff`,"weapon",`Casts your chosen spell, and knows ${Di.find(n=>n.id===o).name} by itself. ${i[0].toUpperCase()+i.slice(1)} spells cost a quarter less.`,{shape:"staff",a,b:5913124,c:14196800,g:1},{rarity:Et[s],durability:500,spell:o,weapon:{type:"staff",dmg:10,rate:1.1,reach:3,stamina:6,element:i,crit:.05,ranged:"spell"},trait:r}),V(`wand_${e}`,`${t} wand`,"weapon",`Quick to raise. Casts ${Di.find(n=>n.id===o).name} by itself, and spells recover a third faster.`,{shape:"wand",a,b:3811914,c:14196800,g:1},{rarity:Et[s],durability:350,spell:o,weapon:{type:"wand",dmg:5,rate:2,reach:2.2,stamina:3,element:i,crit:.1,ranged:"spell"},trait:r});var pl=[{id:"hide",name:"Furbound",a:9071180,b:14206112,c:15260868,def:2,warm:5,mats:["pelt","fiber"],station:"workbench",lvl:0,res:{frost:.05},bonus:"Cold bites half as hard",style:"fur",g:0},{id:"leaf",name:"Wildleaf",a:4880948,b:6964264,c:13148240,def:2.4,warm:1,mats:["cloth","leather"],station:"loom",lvl:1,res:{nature:.08},bonus:"Animals notice you later, arrows hit harder",style:"leaf",g:0},{id:"quill",name:"Bristleback",a:4864560,b:15786692,c:12619872,def:2.8,warm:2,mats:["quill","leather"],station:"workbench",lvl:2,res:{},bonus:"Whatever strikes you is pricked for it",style:"leaf",g:0},{id:"shell",name:"Tidewarden",a:12081728,b:3824234,c:15782048,def:4.4,warm:0,mats:["chitin","shell"],station:"workbench",lvl:3,res:{physical:.08},bonus:"Blows from the front land a quarter softer",style:"plate",g:0},{id:"wayfarer",name:"Wayfarer",a:10115626,b:5913124,c:12619840,def:3,warm:2,mats:["leather","bronze_ingot"],station:"workbench",lvl:2,res:{},bonus:"Sprinting costs a third less stamina",style:"leather",g:0},{id:"knight",name:"Lionguard",a:10003120,b:2767482,c:14196800,def:5,warm:1,mats:["iron_ingot","leather"],station:"anvil",lvl:3,res:{physical:.05},bonus:"Blocking costs half the stamina",style:"plate",g:0},{id:"mystic",name:"Veilweave",a:5910410,b:3809376,c:14196800,def:3,warm:1,mats:["silkcloth","amethyst_shard"],station:"loom",lvl:4,res:{arcane:.08,void:.05},bonus:"Aether returns half again as fast",style:"robe",g:.7},{id:"frost",name:"Rimeplate",a:5937864,b:15265528,c:6347007,def:5.4,warm:7,mats:["steel_ingot","frost_core"],station:"forge",lvl:4,res:{frost:.15},bonus:"You cannot be chilled, and strikers are",style:"ice",g:.6},{id:"ember",name:"Cindermail",a:3812400,b:10496544,c:16742944,def:6,warm:-3,mats:["drake_scale","ember_core"],station:"forge",lvl:5,res:{fire:.16},bonus:"You cannot burn, and strikers do",style:"magma",g:.9},{id:"celest",name:"Dawnbringer",a:15788764,b:10125536,c:15251536,def:7,warm:3,mats:["aether_ingot","silkcloth"],station:"altar",lvl:6,res:{arcane:.1,storm:.1,void:.1},bonus:"You fall softly, and glide while you hold jump",style:"wing",g:.8}],ml=[["head","helm",.8,4],["chest","chestpiece",1.6,7],["hands","gloves",.6,3],["legs","leggings",1.2,6],["feet","boots",.7,3]];for(let e of pl)for(let[t,r,a]of ml)V(`${e.id}_${t}`,`${e.name} ${r}`,"armor",`Full set: ${e.bonus}.`,{shape:`armor_${t}`,a:e.a,b:e.b,c:e.c,g:e.g},{rarity:Et[e.lvl],durability:200+e.lvl*160,weight:e.def*a,armor:{slot:t,def:Math.round(e.def*a*10)/10,warm:Math.round(e.warm*a*.6),set:e.id,resist:e.res}});for(let[e,t,r,a,i,o,s]of[["cloak_travel","Traveller's cloak",6965812,12095578,4,"",0],["cloak_leaf","Leaf cloak",4880948,13148240,2,"sneak",1],["cloak_fur","Worldtree mantle",2896466,14196800,9,"",3],["cloak_silk","Dusk cloak",4860538,12095712,2,"aether",4],["cloak_wing","Manta wings",3828416,9498879,2,"glide",4],["cloak_storm","Stormcaller mantle",2764912,8429823,5,"swift",5],["cloak_snow","Snowmantle cloak",15262940,9071184,14,"",2],["cloak_glass","Glasswing cape",10151152,15792383,0,"glide",3]])V(e,t,"armor",{"":"Keeps the weather off.",sneak:"Animals notice you later.",aether:"Aether returns faster.",glide:"Hold jump in the air to glide.",swift:"You move a tenth faster."}[o],{shape:"cloak",a:r,c:a,g:s>3?.4:0},{rarity:Et[s],durability:600,armor:{slot:"back",def:1+s*.5,warm:i,perk:o}});for(let[e,t,r,a,i,o,s,n]of[["shield_wood","Round shield",9067054,9083048,2,.55,0,""],["shield_iron","Warden shield",4870754,12095578,4,.7,3,""],["shield_crystal","Prism shield",3834080,7397631,5,.8,4,"frost"],["shield_ember","Forge shield",3023398,16742944,6,.82,5,"fire"],["shield_aether","Aegis of dawn",5910426,14725184,8,.9,6,"arcane"]])V(e,t,"armor",`Blocks ${Math.round(o*100)}% of a blow you face.${n?` Resists ${n}.`:""}`,{shape:"shield",a:r,b:a,c:s>3?a:void 0,tier:s,g:s>3?.8:0},{rarity:Et[s],durability:260+s*160,armor:{slot:"off",def:i,warm:0,perk:`block${o}`,resist:n?{[n]:.1}:void 0}});for(let[e,t,r,a,i,o,s,n]of[["ring_vigor","Ring of vigour","ring",12634320,14692424,"health","+20 health",2],["ring_wind","Ring of the wind","ring",12634320,8450208,"stamina","+25 stamina",2],["ring_well","Wellspring ring","ring",14196800,9457919,"aetherup","+30 aether",3],["ring_quarry","Quarry ring","ring",12092476,16760896,"mine","mine a fifth faster",3],["ring_opal","Opal ring","ring",14205088,12382436,"luck","plants and rocks give more",4],["ring_edge","Ring of edges","ring",5921386,16734810,"crit","+10% critical strikes",4],["amulet_hearth","Hearthstone amulet","neck",12092476,16747066,"warm","cold cannot reach you",3],["amulet_tide","Tidebound amulet","neck",12634320,4247776,"gills","breathe water",4],["amulet_beast","Beastfriend amulet","neck",9067060,8446048,"beast","companions hit a third harder",4],["amulet_moon","Moonsight amulet","neck",14211312,9482495,"nightsight","see in the dark",3],["amulet_heart","Resonant heart","neck",14196800,11559167,"regen","health slowly returns",6]])V(e,t,"armor",`While worn: ${s}.`,{shape:r==="ring"?"ring":"amulet",a,c:i,g:1},{rarity:Et[n],armor:{slot:r,def:0,warm:o==="warm"?20:0,perk:o}});V("torch","Torch","survival","Lights what you look at. Hold it, or set it down.",{shape:"torch",a:9067060,b:16752704,g:1.4},{light:[16754768,22],piece:"torch",fuel:4}),V("lantern","Lantern","survival","Steady light for deep places.",{shape:"lantern",a:9071162,b:16758864,g:1.4},{light:[16760944,34],piece:"lantern",rarity:"uncommon"}),V("crystal_lantern","Crystal lantern","survival","Cold, clear and never needs oil.",{shape:"lantern",a:5921402,b:6347007,g:1.6},{light:[8444159,48],piece:"crystal_lantern",rarity:"rare"}),V("bandage","Bandage","survival","Stops bleeding and restores 18 health.",{shape:"cloth",a:15788252},{food:{hunger:0,heal:18,buff:"cleanse",time:1},stack:20}),V("compass","Wayfinder compass","survival","Carry it and the map marks altars and halls nearby.",{shape:"compass",a:12619840,b:15220800},{stack:1,rarity:"uncommon"}),V("spyglass","Spyglass","survival","Use it to look far.",{shape:"spyglass",a:6963240,b:12619840},{stack:1,rarity:"uncommon"}),V("backpack","Wayfarer's pack","survival","Use it once for eight more slots. Works three times.",{shape:"backpack",a:9062948,b:12619840},{stack:1,rarity:"uncommon"}),V("repair_kit","Repair kit","survival","Restores 40% durability to the tool in your other slot.",{shape:"gear",a:9083048,b:9062948},{stack:10}),V("rowboat","Rowboat","survival","Use it in the water to launch, and cross the sea roads between continents. Climb in from the water; by the shore, Use it to haul it back out.",{shape:"boat",a:9071170,b:6046250},{stack:1,rarity:"uncommon"}),V("saddle","Saddle","survival","Carry one to ride a companion that can bear you.",{shape:"leather",a:6960160,b:12619840},{stack:1,rarity:"uncommon"}),V("whistle","Bone flute","survival","Opens a wheel of orders for all your companions or a single one: come, stay, guard, keep the peace, attack somebody, or raid the base of an enemy.",{shape:"bone",a:15260868,b:12619840},{stack:1,rarity:"uncommon"}),V("watering_can","Watering can","tool","Waters a patch of tilled soil. Crops grow twice as fast wet.",{shape:"can",a:12092476},{stack:1,durability:300}),V("field_notes","Field journal","survival","Use it on a creature to study it.",{shape:"book",a:9067060,b:15259824},{stack:1}),V("blueprint","Blueprint case","survival","Saves a building and sets it down again elsewhere.",{shape:"scroll",a:3828416,b:15259824},{stack:1,rarity:"uncommon"}),V("resonator","Resonator","magic","Listens for aether: ore, wells and altars sing louder as you near.",{shape:"cell",a:11559167,b:12619840,g:1},{stack:1,rarity:"rare",resonance:2});for(let[e,t,r,a]of[["sigil_forge","Sigil of the forge","Kaldrath",16742944],["sigil_sentinel","Sigil of the count","the Sentinel",6349055],["sigil_wyrm","Sigil of the gale","Aurelith",7377151],["sigil_spore","Sigil of rot","the Mycelarch",12607743]])V(e,t,"magic",`Offer it at any altar to call ${r}.`,{shape:"sigil",a,g:1.2},{stack:5,rarity:"epic"});var ed=[["b_wood","Oak planks",w.WOOD],["b_pine","Pine planks",w.PLANK_PINE],["b_moon","Moonwood planks",w.PLANK_MOON],["b_goldleaf","Goldleaf planks",w.PLANK_GOLD],["b_dusk","Duskwood planks",w.PLANK_DUSK],["b_blossom","Blossom planks",w.PLANK_PINK],["b_cinder","Cinderwood planks",w.PLANK_CINDER],["b_enchanted","Enchanted wood",w.ENCHANTED],["b_stone","Dressed stone",w.STONE],["b_brick","Magic brick",w.BRICK],["b_glow","Glowstone",w.GLOW],["b_crystal","Crystal block",w.CRYSTAL],["b_amethyst","Amethyst block",w.AMETHYST],["b_ruby","Ruby block",w.RUBY],["b_gold","Gold block",w.GOLD],["b_copper","Copper block",w.COPPER],["b_leaf","Hedge",w.LEAF],["b_blossomleaf","Blossom hedge",w.LEAF_PINK],["b_thatch","Thatch",w.LEAF_GOLD],["b_turf","Turf",w.GRASS],["b_lavaglass","Bound lava",w.LAVA],["b_paper","Paperbark planks",w.PLANK_PAPER],["b_bamboo","Bamboo planks",w.PLANK_BAMBOO],["b_fir","Aurora fir planks",w.PLANK_FIR],["b_coral_pink","Rose coral",w.CORAL_PINK],["b_coral_orange","Sun coral",w.CORAL_ORANGE],["b_coral_blue","Tide coral",w.CORAL_BLUE],["b_petrified","Petrified log",w.PETRIFIED],["b_opal","Opal block",w.OPAL],["b_rocksalt","Rock salt block",w.ROCKSALT],["b_resin","Resin light",w.RESIN],["b_bambooleaf","Bamboo screen",w.LEAF_BAMBOO],["b_heather","Heather hedge",w.HEATHER],["b_sandstone","Sandstone",w.SANDSTONE],["b_sand_brick","Sandstone brick",w.SAND_BRICK],["b_cut_stone","Cut stone",w.CUT_STONE],["b_cut_marble","Cut marble",w.CUT_MARBLE],["b_cut_basalt","Cut basalt",w.CUT_BASALT],["b_cut_obsidian","Cut obsidian",w.CUT_OBSIDIAN],["b_moss_brick","Mossy brick",w.MOSS_BRICK],["b_salt_brick","Salt brick",w.SALT_BRICK],["b_clay_brick","Clay brick",w.CLAY_BRICK],...Yo.map(([e,t],r)=>[`b_wool_${e}`,`${t} wool`,w.WOOL_WHITE+r]),...Ko.map(([e,t],r)=>[`b_tile_${e}`,`${t} glazed tile`,w.TILE_WHITE+r])];for(let[e,t,r]of ed)V(e,t,"block","Building block. Mine it to take it back.",{shape:"cube",a:Er[r].color,g:Er[r].glow?.8:0,tier:Er[r].kind},{block:r,weight:.8,rarity:Er[r].glow>.5?"uncommon":"common",fuel:Er[r].tool==="axe"?7:void 0});var W=Array.from({length:20},(e,t)=>t),td=[p.MEADOW,p.HIGHLANDS,p.LUMINOUS,p.MYSTIC,p.AMBER,p.REDWOOD,p.KINGDOM,p.THUNDER,p.DREAM],x=(e,t,r,a,i,o,s,n,l={})=>({name:e,shape:t,temper:r,biomes:a,coats:i[0],bellies:i[1],accents:i[2],eyes:i[3],gems:i[4],horns:["none"],crystals:!1,group:[1,1],hp:o[0],dmg:o[1],armor:o[2],speed:o[3],shy:o[4],reach:o[5],element:"physical",eats:r==="predator"?"meat":r==="hostile"||r==="boss"?"none":"plants",drops:s,lore:n,...l}),z=e=>({plan:"quad",q:e}),Nt=[x("Glow Deer",z({H:.95,L:1.15,W:.42,leg:.085,foot:"hoof",head:"deer",hs:.36,neck:.55,rise:.95,tail:"tuft",tl:.28,fur:60,ruff:14}),"passive",[p.MEADOW,p.LUMINOUS,p.HIGHLANDS,p.MYSTIC,p.REDWOOD],[[9067060,11566410,7228218,13213802],[15259836,14205088],[15918792,8382719,16769658],[6281376,7330047,16762976]],[26,5,0,6.6,.7,1.4],[["raw_meat",1,3,1],["hide",1,2,1],["bone",1,2,.6],["antler",1,1,.35]],"Shy grazers whose antlers catch the moonlight.",{horns:["fork","crown","sweep","none"],group:[2,4],food:["berries","glowcap","wheat"],tame:2,mount:"ground"}),x("Crystal Wolf",z({H:.72,L:1.1,W:.42,leg:.1,foot:"paw",head:"wolf",hs:.4,neck:.36,rise:.55,tail:"bush",tl:.6,fur:80,ruff:26}),"predator",[p.CRYSTAL,p.FROZEN,p.SHADOW,p.REDWOOD],[[7173766,3949140,12108496,4864860],[14212328,11051192],[4182783,11820287,16734858,8257456],[10479871,16765514,16738906]],[38,9,1,7.4,.3,1.7],[["raw_meat",1,2,1],["pelt",1,1,.8],["fang",1,2,.6],["crystal_shard",1,2,.35]],"Pack hunters that grow a new crystal every winter.",{nocturnal:!0,horns:["ears"],crystals:!0,group:[2,4],food:["raw_meat","cooked_meat"],tame:3,ability:"pounce",element:"crystal"}),x("Ember Fox",z({H:.42,L:.72,W:.27,leg:.06,foot:"paw",head:"fox",hs:.29,neck:.22,rise:.6,tail:"bush",tl:.62,fur:60,ruff:18}),"passive",[p.EMBER,p.MEADOW,p.DREAM,p.AMBER,p.DUNES],[[13787178,9187100,15245402,3811880],[16773336,16309432],[16773336,16758062,16742954],[16760874,16751152,16734752]],[18,5,0,7,.55,1.2],[["raw_meat",1,1,1],["pelt",1,1,.7],["ember_dust",1,2,.4]],"Its tail tip stays warm for a day after it sheds.",{group:[1,3],food:["berries","raw_meat","raw_fish"],tame:2,eats:"meat",gathers:["berries","glowcap","flint"]}),x("Sky Manta",{plan:"flyer",q:{span:1.9,body:.62,ray:!0}},"passive",[p.DREAM,p.HIGHLANDS,p.CRYSTAL,p.STORM,p.MYSTIC],[[3824796,5914516,2784390,9063052],[15261936,16046312],[10482943,16763120,16773792],[12581119,16770688],[6351103,12091647]],[34,6,0,5,.15,1.5],[["membrane",1,2,1],["aether_dust",1,2,.6]],"It rides warm air between the islands and never lands.",{flies:!0,group:[1,2],food:["glowcap","moonmelon"],tame:3,mount:"air",horns:["none"]}),x("Prism Stag",z({H:1.12,L:1.2,W:.4,leg:.085,foot:"hoof",head:"deer",hs:.38,neck:.72,rise:1.05,tail:"plume",tl:.8,fur:40,ruff:34,gems:7,antlers:"crystal"}),"passive",[p.CRYSTAL,p.LUMINOUS,p.DREAM,p.MYSTIC],[[8014484,5917344,9067148],[15785160,15259880],[7336191,13144319],[6349055,12615935],[5298431,11559167]],[60,9,2,8,.8,1.6],[["crystal_shard",2,4,1],["prism_antler",1,1,1],["hide",1,2,1]],"Its antlers ring softly when aether is near.",{rare:.3,food:["moonmelon","aether_fruit"],tame:4,mount:"ground",ability:"heal"}),x("Mossback Bear",z({H:.95,L:1.7,W:.95,leg:.24,foot:"claw",head:"bear",hs:.56,neck:.4,rise:.15,tail:"stub",tl:.2,fur:70,plates:16,moss:110,ruff:22}),"neutral",[p.REDWOOD,p.MEADOW,p.JUNGLE,p.KINGDOM,p.AMBER],[[5915188,7031354,4864564],[11045482,9072728],[8025192,9077880],[5300416,8450208],[11567359,6349055]],[110,18,4,5.6,.05,2.3],[["raw_meat",3,5,1],["pelt",2,3,1],["claw",1,3,.8],["moss",2,4,1]],"Old ones are taken for boulders until they stand up.",{crystals:!0,food:["honeycomb","raw_fish","berries"],tame:5,mount:"ground",pack:12,ability:"slam",element:"nature"}),x("Sixstride Lynx",z({H:.8,L:1.35,W:.38,legs:6,leg:.1,foot:"paw",head:"cat",hs:.4,neck:.36,rise:.75,tail:"bush",tl:.8,fur:70,ruff:30,stripes:!0}),"predator",[p.JUNGLE,p.THUNDER,p.AMBER,p.MYSTIC,p.LUMINOUS],[[12096632,10123882,13150346],[15260880,15787224],[4860522,5910640,3158106],[16764992,10547296]],[52,13,1,9,.1,1.9],[["raw_meat",1,3,1],["pelt",1,2,1],["claw",1,2,.7]],"Six legs, so it never stops to turn.",{group:[1,2],food:["raw_meat","cooked_meat","raw_fish"],tame:4,mount:"ground",ability:"pounce"}),x("Glimmernewt",z({H:.3,L:1,W:.46,leg:.085,foot:"claw",head:"newt",hs:.36,neck:.14,rise:.05,sprawl:.16,tail:"lizard",tl:1.1,shrooms:6,gills:!0}),"passive",[p.MARSH,p.WETLANDS,p.MUSHROOM,p.LUMINOUS],[[4868784,5913242,3824312],[10137840,11575536],[16751200,16744624],[6353056,15790176],[6342911,12611839]],[28,6,1,3.6,.35,1.3],[["glowcap",1,3,1],["slime",1,2,.8],["raw_meat",1,1,.8]],"It farms its own lanterns on its back.",{cave:!0,group:[1,3],food:["glowcap","raw_fish"],tame:2,gathers:["glowcap","slime","lavender"]}),x("Shardtusk Boar",z({H:.66,L:1.25,W:.62,leg:.15,foot:"hoof",head:"boar",hs:.48,neck:.22,rise:0,tail:"tuft",tl:.45,plates:26,spikes:9,gems:5,tusks:!0}),"neutral",[p.CRYSTAL,p.HIGHLANDS,p.AMBER,p.KINGDOM,p.DUNES],[[8021590,6969936,9073760],[10126964,8022622],[11572332,10521200],[12615935,16740480],[10510591,7360767]],[64,14,5,6.8,.05,1.8],[["raw_meat",2,4,1],["tusk",1,2,.9],["amethyst_shard",1,2,.5],["hide",1,2,1]],"It roots for gemstones the way others root for acorns.",{group:[1,3],food:["sunroot","redcap"],tame:4,mount:"ground",ability:"charge",gathers:["cobble","copper_ore","tin_ore"]}),x("Grovekin",{plan:"blob",q:{H:.95,W:.8,style:"spirit"}},"passive",[p.LUMINOUS,p.REDWOOD,p.MEADOW,p.JUNGLE,p.DREAM],[[8030778,6978122,9075258],[15788248,15260864],[16762938,16748736,16777215],[16752672,16760896]],[22,2,0,3.4,.45,1],[["leaves",2,4,1],["seeds_wheat",1,2,.8],["flower",1,3,1]],"Where one naps, saplings come up.",{group:[1,3],food:["berries","honeycomb"],tame:2,gathers:["fiber","berries","seeds_wheat","log_oak"],ability:"heal",element:"nature"}),x("Cinderback Drake",z({H:.6,L:1.6,W:.72,leg:.17,foot:"claw",head:"lizard",hs:.52,neck:.36,rise:.12,sprawl:.2,tail:"lizard",tl:1.7,plates:34,spikes:11,cracks:22}),"predator",[p.EMBER,p.OBSIDIAN],[[3813430,2893358,4864568],[6965818,5914680],[4865088,5916740],[16756784,16740384],[16742938,16751152]],[95,17,6,5.4,0,2.3],[["raw_meat",2,3,1],["drake_scale",2,4,1],["ember_core",1,1,.6]],"It sleeps in lava and wakes hungry.",{food:["ember_core","raw_meat"],tame:6,mount:"ground",ability:"spit",element:"fire"}),x("Runestone Golem",{plan:"biped",q:{H:2.7,W:1.9,style:"golem"}},"neutral",[p.KINGDOM,p.HIGHLANDS,p.CRYSTAL],[[9076856,8025196,9865852],[6972508],[11563263,8413439],[5304575],[4253951]],[180,24,10,3.6,0,3],[["runestone",3,6,1],["golem_heart",1,1,.7],["mossy_cobble",2,5,1]],"It guards a door that fell down centuries ago.",{rare:.45,food:["aether_dust","silver_ingot"],tame:6,pack:20,ability:"slam",gathers:["cobble","iron_ore","coal"]}),x("Duskwing Moth",{plan:"flyer",q:{span:.95,body:.5}},"passive",[p.LUMINOUS,p.DREAM,p.SHADOW,p.MUSHROOM,p.MYSTIC,p.WETLANDS],[[3820186,4864650,2779786],[15787216,14733504],[16758896,16752848],[4255984,10551232],[11559167,6344959]],[16,3,0,3.6,.3,1],[["silk",1,3,1],["moth_dust",1,2,.8]],"It pollinates the flowers that only open at night.",{flies:!0,nocturnal:!0,group:[1,4],food:["flower","lavender"],tame:2,gathers:["silk","flower"]}),x("Mirejaw",z({H:.5,L:1.9,W:.9,leg:.18,foot:"claw",head:"croc",hs:.6,neck:.3,rise:0,sprawl:.26,tail:"lizard",tl:1.7,plates:24,spikes:12,moss:60,shrooms:5}),"predator",[p.MARSH,p.WETLANDS,p.JUNGLE],[[3498058,3101252,4872762],[11575408,10127968],[4880976,5921344],[16764976,12644416],[10510560,12615935]],[120,22,6,4.6,0,2.7],[["raw_meat",2,4,1],["scaled_hide",2,3,1],["fang",2,4,.9]],"The log is not a log.",{food:["raw_meat","raw_fish"],tame:6,mount:"ground",ability:"pounce",element:"nature"}),x("Stormgryph",z({H:1.05,L:1.35,W:.55,leg:.12,foot:"talon",head:"eagle",hs:.5,neck:.55,rise:1,tail:"plume",tl:1,fur:30,feathers:!0,ruff:44,wings:2.1}),"neutral",[p.STORM,p.THUNDER,p.HIGHLANDS],[[4868742,3816048,5917312],[15259832,15787212],[8018640,5929696],[16764992],[5298431,8429823]],[130,22,4,7,0,2.4],[["storm_feather",2,4,1],["claw",2,3,1],["raw_meat",2,3,1]],"Lightning strikes where it nests, and it likes that.",{rare:.35,food:["cooked_fish","raw_fish"],tame:6,mount:"air",ability:"nova",element:"storm"}),x("Meadow Hare",z({H:.26,L:.42,W:.2,leg:.05,foot:"paw",head:"hare",hs:.22,neck:.1,rise:.8,tail:"stub",tl:.1,fur:44,ruff:8}),"passive",[...td,p.FROZEN],[[11045480,9072736,14209224,6969936],[16051424],[16051424,12098168],[3811872,8044799]],[8,1,0,7.8,.95,.8],[["raw_meat",1,1,1],["pelt",1,1,.5]],"Gone before you finish saying its name.",{group:[2,4],food:["sunroot","berries","wheat"],tame:1,gathers:["seeds_wheat","seeds_sunroot","fiber"]}),x("Cragram",z({H:.78,L:1.05,W:.52,leg:.1,foot:"hoof",head:"ram",hs:.38,neck:.36,rise:.75,tail:"stub",tl:.16,fur:110,ruff:26,antlers:"ram"}),"neutral",[p.HIGHLANDS,p.FROZEN,p.MEADOW,p.THUNDER,p.STORM],[[14735560,10127992,13154464],[15788248],[11572328,8022616],[16760896,10539263]],[44,9,2,5.8,.2,1.5],[["wool",1,3,1],["raw_meat",1,3,1],["horn",1,2,.7]],"Climbs what it should not and looks pleased.",{group:[2,4],food:["wheat","fiber","sunroot"],tame:2,pack:8,ability:"charge",gathers:["wool"]}),x("Shellback",{plan:"blob",q:{H:.9,W:1.2,style:"turtle"}},"passive",[p.MARSH,p.WETLANDS,p.STORM,p.DUNES],[[5929562,8022602,4876922],[10133616,11573872],[9089136,12623968],[4251840,16765024],[5300432,11567359]],[80,4,12,1.9,.1,1],[["shell",1,1,1],["raw_meat",1,2,1]],"Slow, patient, and older than the ruins.",{food:["leaves","glowcap"],tame:3,pack:16}),x("Lumen Snail",{plan:"blob",q:{H:.55,W:.5,style:"snail"}},"passive",[p.MUSHROOM,p.MARSH,p.JUNGLE,p.LUMINOUS],[[10508954,5929648,11567178],[13154464,11051200],[15769808,9494768],[16777215,10551264],[16744672,6353120]],[14,0,6,.8,0,.8],[["slime",1,3,1],["shell",1,1,.3]],"Its trail glows for an hour.",{cave:!0,group:[1,3],food:["leaves"],tame:1,gathers:["slime"]}),x("Drift Jelly",{plan:"blob",q:{H:1.2,W:.9,style:"jelly"}},"passive",[p.DREAM,p.WETLANDS,p.STORM,p.CRYSTAL],[[5937919,12615935,6349008],[14741759],[16756976,16773280],[16777215],[9498879,16748768]],[20,6,0,2.2,0,1.2],[["slime",1,2,1],["aether_dust",1,2,.7]],"A lamp that breathes.",{flies:!0,group:[2,4],element:"storm"}),x("Sporemaw",{plan:"biped",q:{H:2.5,W:1.6,style:"ent"}},"hostile",[p.MUSHROOM,p.SHADOW,p.MARSH,p.REDWOOD],[[9073240,8018522,10127976],[6969930],[14721279,16760944],[14704895],[10113232,8011968]],[120,18,4,3.4,0,2.6],[["redcap",2,4,1],["heartwood",1,2,.8],["spore_sac",1,2,.9]],"A dead tree that something else is wearing.",{nocturnal:!0,ability:"nova",element:"nature"}),x("Magma Hound",z({H:.8,L:1.35,W:.55,leg:.15,foot:"claw",head:"dragon",hs:.42,neck:.42,rise:.4,tail:"lizard",tl:1,plates:30,spikes:10,cracks:26}),"hostile",[p.EMBER,p.OBSIDIAN],[[3024942,3813428],[4863024],[4866116],[16760896,16744480],[16747034,16752688]],[70,15,4,7.6,0,2.1],[["ember_dust",2,4,1],["obsidian",1,2,.7],["ember_core",1,1,.3]],"Cooled lava with a temper.",{group:[1,3],ability:"pounce",element:"fire"}),x("Paleguard",{plan:"biped",q:{H:2.15,W:1.25,style:"knight"}},"hostile",[p.KINGDOM,p.SHADOW],[[5923960,4870758],[2764864],[12623968,10135744],[5308392],[3205344,4247807]],[90,20,9,4.8,0,2.7],[["spirit_essence",1,2,1],["iron_ingot",1,2,.6],["silver_ore",1,3,.4]],"It still holds the last order it was given.",{nocturnal:!0,cave:!0,ability:"blink",element:"frost"}),x("Gemweaver",{plan:"spider",q:{H:.85,W:.95,legs:8}},"hostile",[p.CRYSTAL,p.SHADOW,p.OBSIDIAN],[[4864602,3813194],[5917274],[9072736,10125424],[12607743,16736480],[11555071,13660415]],[85,16,5,5.2,0,2.4],[["silk",2,5,1],["amethyst_shard",1,3,1],["venom",1,2,.8]],"Its web sings when something struggles.",{cave:!0,nocturnal:!0,ability:"web",element:"crystal"}),x("Briarheart",{plan:"biped",q:{H:2.6,W:1.9,style:"thorn"}},"hostile",[p.JUNGLE,p.AMBER,p.KINGDOM],[[8018490,6967352],[5925424],[15223440,16734810],[9502512],[8453936]],[150,22,6,3.6,0,2.8],[["thorn",2,5,1],["heartwood",1,3,1],["flower",2,4,1]],"The rose is the last thing people notice.",{ability:"charge",element:"nature"}),x("Rimeheart",{plan:"biped",q:{H:2.7,W:2,style:"frost"}},"hostile",[p.FROZEN],[[9086152,8033468],[5928092],[13693183],[7401727],[4237567,6340863]],[150,21,8,3.2,0,2.9],[["frost_core",1,1,.8],["ice",3,6,1],["crystal_shard",1,3,.7]],"A blizzard that learned to walk.",{ability:"nova",element:"frost"}),x("Veilmoth",{plan:"flyer",q:{span:1.5,body:.75,horns:!0}},"hostile",[p.SHADOW,p.OBSIDIAN,p.STORM],[[3811912,2892344],[4864600],[10123882,9071232],[14708991],[14696656,11550975]],[70,14,1,5.4,0,1.8],[["moth_dust",2,4,1],["void_shard",1,1,.7],["silk",1,2,1]],"The eyes on its wings do see you.",{flies:!0,nocturnal:!0,ability:"spit",element:"void"}),x("Gloom Wisp",{plan:"blob",q:{H:.7,W:.6,style:"wisp"}},"hostile",W,[[4864650,2775674,8006234],[8421568],[10526975,16748736],[16777215],[9462015,5288191,16732320]],[22,7,0,4.4,0,1.3],[["aether_dust",1,2,1],["spirit_essence",1,1,.3]],"What the dark leaves behind when it moves.",{flies:!0,nocturnal:!0,cave:!0,group:[1,3],ability:"spit",element:"void"}),x("Cave Skitter",{plan:"spider",q:{H:.36,W:.42,legs:6}},"hostile",W,[[5917252,3820116,5913162],[6969936],[9075304,6982298],[16752704,6356944],[6344959,16752720]],[24,7,2,6,0,1.4],[["chitin",1,2,1],["venom",1,1,.3]],"You will hear forty small feet, or none.",{cave:!0,nocturnal:!0,group:[2,4],ability:"pounce"}),x("Dune Stalker",z({H:.55,L:1.5,W:.55,legs:6,leg:.11,foot:"claw",head:"lizard",hs:.44,neck:.4,rise:.35,sprawl:.3,tail:"lizard",tl:1.5,plates:20,spikes:13}),"hostile",[p.DUNES],[[13146714,11567178,14200944],[15785136],[9062954,5913178],[16736304,6353120]],[75,16,5,8,0,2.1],[["scaled_hide",1,2,1],["venom",1,2,.7],["claw",1,2,.8]],"Swims through sand and surfaces teeth first.",{group:[1,2],ability:"pounce"}),x("Silverfin",{plan:"serpent",q:{L:.7,W:.32,mane:!1,fish:"round"}},"passive",W,[[10533064,5937840,13146714],[15791352],[16747088,6340863,16769136],[2105384]],[6,0,0,3,.6,.6],[["raw_fish",1,1,1]],"Shoals of these mean clean water.",{swims:!0,group:[3,6]}),x("Ribbon Eel",{plan:"serpent",q:{L:1.5,W:.26,mane:!1,fish:"long"}},"neutral",W,[[3820208,8010378],[12636400],[6353151,16765024],[16769120]],[18,8,0,3.4,.1,1.2],[["raw_fish",1,2,1],["slime",1,1,.6]],"A spark on a string.",{swims:!0,element:"storm",group:[1,2]}),x("Lanternjaw",{plan:"serpent",q:{L:1.2,W:.75,mane:!1,fish:"lantern"}},"predator",W,[[2767434,3811914],[4872810],[6332576,10510464],[10551168],[16773248,8454128]],[46,14,2,3.8,0,1.6],[["raw_fish",2,3,1],["lantern_bulb",1,1,1]],"The light is not for you to see by.",{swims:!0}),x("Deepsong Leviathan",{plan:"serpent",q:{L:9,W:3.2,mane:!1,fish:"whale"}},"neutral",W,[[3824250,4868730],[13162720],[6346976,11571455],[9502688],[6353151]],[420,34,10,3,0,5],[["raw_fish",8,12,1],["deep_pearl",1,2,1]],"You feel it before you see it.",{swims:!0,rare:.12,ability:"nova"}),x("Reef Darter",{plan:"serpent",q:{L:.42,W:.2,mane:!1,fish:"round"}},"passive",W,[[16742954,16751162,3828440],[16774376],[16777215,2763322],[2105384]],[5,0,0,3.6,.7,.5],[["raw_fish",1,1,1]],"Orange sparks that live in the coral. A reef with darters is a healthy reef.",{swims:!0,group:[4,8]}),x("Bluefin",{plan:"serpent",q:{L:1.6,W:.5,mane:!1,fish:"long"}},"passive",W,[[2775708,3828400,5933760],[15266036],[16765498,10139848],[2105384]],[30,4,0,6.4,.5,1.2],[["raw_fish",2,4,1]],"A silver-blue arrow. The fishers\u2019 prize and the tide serpent\u2019s favourite meal.",{swims:!0,group:[2,5]}),x("Sea Turtle",{plan:"blob",q:{H:.62,W:1.05,style:"turtle"}},"passive",W,[[4885066,6989898,3832426],[13162656],[9089136,14207096],[2767402]],[70,3,10,2.2,.2,1],[["shell",1,1,.6],["raw_fish",1,2,1]],"Glides the warm shallows and hauls out on quiet beaches to lay her eggs.",{swims:!0,food:["leaves","glowcap"],tame:3}),x("Tide Crab",{plan:"crab",q:{H:.38,W:.85}},"neutral",W,[[14174768,12073e3,15231552],[15780008],[8003608],[2105384]],[22,7,4,2.6,.3,1],[["raw_fish",1,1,1],["shell",1,1,.4]],"Marches the tide line sideways, waving at the sea.",{swims:!0,group:[1,3]}),x("Reef Octopus",{plan:"blob",q:{H:.7,W:.72,style:"jelly"}},"neutral",W,[[9063088,6961820,11037376],[14207216],[15788287],[2759226]],[26,6,0,3,.4,1.1],[["slime",1,2,1],["raw_fish",1,1,.8]],"Eight arms, three hearts, and an opinion about every shell it finds.",{swims:!0,group:[1,2]}),x("Glow Jelly",{plan:"blob",q:{H:1.05,W:.85,style:"jelly"}},"passive",W,[[4253936,6342911,10119935],[14744575],[11598079,16756976],[16777215],[8452351,12622591]],[18,5,0,1.8,0,1.2],[["slime",1,2,1],["aether_dust",1,1,.5]],"A drifting lantern of the deep. Pretty, and it stings like a nettle.",{swims:!0,element:"storm",group:[2,5]}),x("Sea Manta",{plan:"flyer",q:{span:2.6,body:.8,ray:!0}},"passive",W,[[2767434,3820122],[15791352],[10139848],[2105384]],[60,4,0,4.6,.25,1.6],[["membrane",1,2,1],["raw_fish",1,2,.8]],"A slow kite under the water. One that trusts you will carry you through the blue.",{swims:!0,group:[1,2],food:["raw_fish","leaves"],tame:3}),x("Reef Shark",{plan:"serpent",q:{L:2.6,W:.62,mane:!1,fish:"long"}},"predator",W,[[6978186,5925498,8030874],[15791352],[3820122],[2105384]],[90,16,2,6.8,0,2],[["raw_fish",2,4,1],["fang",1,2,.7]],"The wreck fields are his, and he allows visitors. Briefly.",{swims:!0,ability:"pounce"}),x("Storm Roc",{plan:"bird",q:{H:1.5,L:1.6,W:.6,neck:.5,beak:.5,span:3.4,tail:.7,crest:.3}},"neutral",[p.HIGHLANDS,p.STORM,p.CRYSTAL,p.DREAM],[[9082020,6976644,12108496],[15790838],[3818580,16765498],[16760874]],[120,18,2,8.4,.2,2],[["feather",2,4,1],["raw_meat",2,3,1]],"Its wingbeats arrive before it does. A grown roc answers to no one; a raised one, to one person.",{flies:!0,rare:.3,food:["raw_meat","raw_fish"],tame:4,mount:"air",element:"storm"}),x("Kaldrath, the Forgeborn",{plan:"biped",q:{H:6.4,W:5.2,style:"titan"}},"boss",[p.EMBER],[[3484720],[4863024],[16748592],[16764992],[16742938]],[1100,34,12,3.6,0,6],[["forge_heart",1,1,1],["ember_core",6,9,1],["ruby_shard",5,8,1]],"The mountain he was made from is still missing.",{element:"fire",ability:"slam"}),x("The Aether Sentinel",{plan:"blob",q:{H:5.5,W:5,style:"construct"}},"boss",[p.CRYSTAL],[[9075306],[6969936],[6351103],[16777215],[4249855]],[900,28,10,5,0,5],[["sentinel_core",1,1,1],["aether_ingot",4,6,1],["crystal_shard",8,12,1]],"It counts everyone who enters. The count only goes up.",{flies:!0,element:"arcane",ability:"nova"}),x("Aurelith, the Skywyrm",{plan:"serpent",q:{L:17,W:1.5,mane:!0,fins:!0}},"boss",[p.STORM],[[9076856],[15787200],[5933823],[6349055],[5296383]],[1250,32,8,9,0,4.5],[["wyrm_pearl",1,1,1],["storm_feather",6,9,1],["aether_ingot",3,5,1]],"Storm Isles are what is left of its nest.",{flies:!0,element:"storm",ability:"spit"}),x("Mycelarch",{plan:"biped",q:{H:6,W:4.2,style:"ent"}},"boss",[p.MUSHROOM],[[9073240],[6969930],[16760944],[16740607],[10113232]],[1e3,30,8,3.2,0,5.5],[["spore_crown",1,1,1],["heartwood",6,9,1],["spore_sac",5,8,1]],"One mind, forty thousand caps.",{element:"nature",ability:"nova"})];Nt.push(x("Loamback",z({H:.42,L:1.15,W:.62,leg:.12,foot:"claw",head:"digger",hs:.36,neck:.2,rise:.1,tail:"lizard",tl:.75,scales:11}),"passive",[p.MEADOW,p.AMBER,p.REDWOOD,p.HIGHLANDS,p.DUNES,p.KINGDOM],[[10119742,8018498,11569232],[14729360,14203024],[14198880,12618320],[2759188,5255200]],[46,6,9,3.6,.5,1.2],[["scaled_hide",1,2,1],["raw_meat",1,3,1],["claw",1,2,.6]],"Startle it and it is gone, straight down. Leave it be and it digs up what you missed.",{way:"burrow",group:[1,2],food:["redcap","sunroot","honeycomb"],tame:3,pack:6,gathers:["flint","clay","copper_ore","tin_ore","sunroot"]}),x("Quillback",z({H:.34,L:.86,W:.58,leg:.085,foot:"paw",head:"quilled",hs:.34,neck:.16,rise:.2,tail:"stub",tl:.3,fur:40,ruff:10,quills:190}),"neutral",[p.REDWOOD,p.JUNGLE,p.AMBER,p.MEADOW,p.THUNDER,p.MYSTIC],[[5916216,7232072,4078144],[13152400,12099720],[15784104,14721136],[1840144,4204568]],[34,9,1,3.4,.2,1.2],[["quill",3,7,1],["raw_meat",1,2,1],["hide",1,1,.8]],"It turns its back and rattles. That is the polite part.",{way:"quills",group:[1,2],food:["sunroot","berries","wheat"],tame:3,gathers:["quill","sunroot","berries"]}),x("Mossneck",z({H:2.1,L:2.3,W:1.15,leg:.24,foot:"hoof",head:"browser",hs:.62,neck:2.7,rise:1.05,tail:"tuft",tl:1.2,moss:90,sail:.42}),"neutral",[p.JUNGLE,p.REDWOOD,p.AMBER,p.LUMINOUS],[[9075274,8022608,6978122],[14207120,13152384],[5929524,8030778],[2760720,6348976],[15769680,7397568]],[260,26,4,5.2,0,3.4],[["raw_meat",5,9,1],["hide",3,6,1],["moss",3,6,1],["heartwood",1,1,.4]],"It eats the tops of trees and walks around everything smaller than itself, which is everything.",{way:"browse",rare:.4,group:[1,3],food:["leaves","berries","aether_fruit"],tame:7,mount:"ground",pack:24,ability:"slam",gathers:["leaves","berries","stick","moss"]}),x("Snowmantle",z({H:1,L:1.75,W:.95,leg:.19,foot:"hoof",head:"yak",hs:.56,neck:.36,rise:.15,tail:"plume",tl:.8,fur:90,ruff:34,skirt:.72,hump:.42}),"neutral",[p.FROZEN,p.HIGHLANDS],[[15262940,9071184,13154468,5917252],[11571320,10125424],[14207152],[2103312,3824256]],[120,17,3,5,.05,2.1],[["wool",2,4,1],["raw_meat",3,5,1],["hide",1,3,1],["horn",1,2,.8]],"In a blizzard they stand in a ring. There is usually room for one more.",{way:"wool",group:[2,4],food:["wheat","moss","sunroot"],tame:3,mount:"ground",pack:14,ability:"charge",gathers:["wool","snow"]}),x("Tidestrider",{plan:"bird",q:{H:.92,L:.78,W:.36,neck:.85,beak:.42,span:.95,tail:.3,crest:.42}},"passive",[p.MARSH,p.WETLANDS,p.STORM,p.MEADOW,p.JUNGLE],[[9087160,15265004,6978202,14195368],[16184556],[16054004,14214380],[16764992,16744512],[15771712,14710864]],[22,4,0,4.2,.6,1.2],[["feather",3,6,1],["raw_meat",1,1,1],["raw_fish",1,1,.5]],"Still for a minute, quick for a blink.",{way:"wade",group:[1,3],food:["raw_fish"],tame:3,eats:"none",gathers:["raw_fish","feather","shell"]}),x("Glint Jackdaw",{plan:"bird",q:{H:.17,L:.42,W:.22,neck:.12,beak:.13,span:.5,tail:.3,crest:.12}},"passive",[p.MEADOW,p.KINGDOM,p.HIGHLANDS,p.CRYSTAL,p.AMBER,p.SHADOW],[[2764356,3420228,2372668],[5921396,6969978],[4872858,8014490],[14217471,16769136],[3816004]],[10,2,0,3.6,.35,.8],[["feather",1,3,1],["silver_ore",1,1,.2]],"Whatever you put down, it was going to need.",{way:"thief",group:[1,3],food:["berries","bread","raw_meat"],tame:2,eats:"none",gathers:["silver_ore","crystal_shard","feather","flint"]}),x("Echo Bat",{plan:"flyer",q:{span:.62,body:.42,bat:!0}},"passive",[p.REDWOOD,p.CRYSTAL,p.SHADOW,p.KINGDOM,p.MARSH,p.JUNGLE,p.OBSIDIAN,p.HIGHLANDS,p.MUSHROOM],[[5915728,4866136,6967360],[11045008,10127480],[15769760,14192816],[16765024,16748640],[10115696,8018576,11037264]],[9,3,0,5.4,.1,.9],[["membrane",1,1,.35],["fang",1,1,.3]],"By day the ceiling is full of folded ones. Walk softly, or do not and see.",{way:"roost",flies:!0,nocturnal:!0,cave:!0,group:[3,6],food:["berries","moonmelon"],tame:2,eats:"none",gathers:["spore_sac","berries"]}),x("Glass Skimmer",{plan:"flyer",q:{span:.62,body:.34,dart:!0}},"passive",[p.WETLANDS,p.MARSH,p.LUMINOUS,p.DREAM,p.MEADOW,p.MYSTIC],[[2787978,3824304,9058922,5933610],[12644576],[1714746,2759226],[16738890,5304512],[6353151,16748768,12648304]],[6,1,0,4.2,.4,.6],[["glasswing",1,2,1],["slime",1,1,.2]],"It hangs in one place, and then it hangs in another.",{way:"dart",flies:!0,group:[2,4],food:["slime","flower"],tame:1,eats:"none",gathers:["glasswing"]}),x("Honeywing Swarm",{plan:"swarm",q:{r:.42,bee:.13,n:22}},"neutral",[p.MEADOW,p.AMBER,p.MYSTIC,p.DREAM,p.HIGHLANDS],[[15773744,15243816],[15255672,16048288],[3810840,2759200],[1313800],[15267071]],[26,5,0,5.6,0,1.4],[["honeycomb",1,2,1],["beeswax",1,3,1],["venom",1,1,.25]],"They have nothing against you. Carry a torch and they have even less.",{way:"hive",flies:!0,element:"nature",food:["flower","lavender"],tame:3,eats:"none",gathers:["honeycomb","beeswax"]}),x("Shoreclaw",{plan:"crab",q:{H:.42,W:.92}},"neutral",[p.STORM,p.DUNES,p.MARSH,p.WETLANDS,p.MEADOW],[[13130298,3832458,9063034,14192712],[16046256,15255720],[9054762,2379870,15773792],[1053720],[6349008,16765040]],[58,13,8,3.6,0,1.7],[["crab_meat",2,4,1],["chitin",1,3,1],["shell",1,1,.3]],"From the front it is all door. Walk round.",{way:"claws",group:[1,3],food:["raw_fish","raw_meat"],tame:4,eats:"none",gathers:["shell","sand","raw_fish"]}),x("Briar Snare",{plan:"snare",q:{H:1.7,W:1.5}},"predator",[p.JUNGLE,p.MUSHROOM,p.MARSH,p.SHADOW],[[4880948,3828292,5925418],[8034890],[12601946,10500730,14188602],[16769120],[14172250,10107530]],[70,17,2,0,0,2.6],[["thorn",2,5,1],["fiber",3,6,1],["venom",1,1,.5],["heartwood",1,1,.3]],"Count the bushes. Then count them again.",{way:"ambush",eats:"meat",element:"nature"}),x("Mire Ooze",{plan:"ooze",q:{H:.95,W:1.15}},"hostile",[p.MARSH,p.WETLANDS,p.MUSHROOM,p.SHADOW,p.JUNGLE,p.CRYSTAL,p.OBSIDIAN],[[4889178,5929648,9067162],[8437888],[9494688,10535167],[16056304],[12648304,8450303]],[54,11,0,3.4,0,1.4],[["slime",2,4,1],["clay",1,2,.5],["spore_sac",1,1,.15]],"Hit it and there are two. They are smaller, and they are cross.",{way:"split",cave:!0,group:[1,2],element:"nature"}),x("Hollow Archer",{plan:"biped",q:{H:1.85,W:.95,style:"bones"}},"hostile",[p.KINGDOM,p.SHADOW,p.OBSIDIAN,p.MARSH,p.DUNES,p.HIGHLANDS,p.MYSTIC],[[14997692,13682868,13154456],[4868714,5913146,3821640],[9071172,6975608],[7401680,12615935],[6353104,10514687]],[40,11,1,4,0,1.6],[["bone",2,4,1],["arrow",3,8,1],["cloth",1,2,.4],["flint_bow",1,1,.04]],"It missed its last shot, long ago, and has been practising since.",{way:"archer",cave:!0,nocturnal:!0,group:[1,2]})),qe.forEach((e,t)=>{if(e.from!==void 0)for(let r of Nt)r.biomes.includes(e.from)&&!r.biomes.includes(t)&&(r.biomes=[...r.biomes,t])});for(let[e,t]of[[p.SALT,["Glint Jackdaw","Cragram"]],[p.CORAL,["Drift Jelly","Shoreclaw","Glass Skimmer","Shellback"]],[p.PAPERBARK,["Quillback","Glow Deer","Honeywing Swarm","Loamback","Meadow Hare"]],[p.BAMBOO,["Mossback Bear","Tidestrider","Grovekin"]],[p.PETRIFIED,["Echo Bat","Shardtusk Boar","Loamback"]],[p.AURORA,["Snowmantle","Crystal Wolf","Echo Bat","Prism Stag","Quillback"]],[p.HEATHER,["Honeywing Swarm","Cragram","Meadow Hare","Snowmantle","Glint Jackdaw"]]])for(let r of t){let a=Nt.find(i=>i.name===r);a.biomes.includes(e)||(a.biomes=[...a.biomes,e])}Nt.push(x("Thistlehorn Goat",z({H:.62,L:.9,W:.36,leg:.07,foot:"hoof",head:"deer",hs:.3,neck:.3,rise:.8,tail:"stub",tl:.16,fur:46,ruff:10}),"neutral",[p.HIGHLANDS,p.FROZEN,p.HEATHER,p.KINGDOM],[[10128762,8023900,11576718],[15130056],[6049597],[2760984]],[30,6,2,4.6,.25,1.2],[["hide",1,2,1],["horn",1,1,.5],["raw_meat",1,2,.8]],"It eats thistles, rope, and once, memorably, a fence.",{horns:["crown","sweep","none"],group:[2,5],food:["leaves","fiber","wheat"],tame:2}),x("Velvet Mole",z({H:.2,L:.42,W:.2,leg:.03,foot:"claw",head:"fox",hs:.16,neck:.08,rise:.4,tail:"stub",tl:.12,fur:80,ruff:0}),"passive",[p.MEADOW,p.MARSH,p.REDWOOD,p.KINGDOM],[[4865868,6113874,3813944],[9072758],[14196904],[1576984]],[12,2,0,2.4,.5,.7],[["hide",1,1,.7],["claw",1,1,.4]],"It gardens the underworld and has never once seen its own garden.",{cave:!0,group:[1,3],food:["sunroot","moss"],tame:2}),x("Copperback Jackal",z({H:.5,L:.95,W:.3,leg:.07,foot:"paw",head:"fox",hs:.32,neck:.26,rise:.7,tail:"tuft",tl:.4,fur:40,ruff:8}),"predator",[p.DUNES,p.AMBER,p.SALT],[[11563066,10116142,12879948],[15257768],[6962462],[16762976]],[34,8,0,6.4,.1,1.4],[["hide",1,2,1],["fang",1,1,.6],["raw_meat",1,2,.8]],"It laughs at the edge of the firelight, hoping you drop something.",{group:[2,4],food:["raw_meat"],tame:3}),x("Stonehoof Ox",z({H:1.15,L:1.9,W:.95,leg:.2,foot:"hoof",head:"bear",hs:.6,neck:.42,rise:.3,tail:"tuft",tl:.5,fur:55,ruff:16}),"neutral",[p.MEADOW,p.HIGHLANDS,p.KINGDOM,p.HEATHER],[[6967608,5521452,8217160],[13350548],[4009246],[2365968]],[120,10,4,3.6,.15,1.8],[["hide",2,3,1],["raw_meat",2,4,1],["horn",1,2,.5]],"Slow as geology, and about as easy to argue with.",{horns:["sweep","crown","none"],group:[2,4],food:["wheat","leaves","sunroot"],tame:3,mount:"ground"}),x("Brindle Hyena",z({H:.58,L:1.1,W:.36,leg:.08,foot:"paw",head:"fox",hs:.34,neck:.3,rise:.75,tail:"tuft",tl:.36,fur:44,ruff:12}),"predator",[p.DUNES,p.SALT,p.AMBER,p.EMBER],[[11045212,9401162,7823420],[14205078],[4864032],[16758861]],[44,9,1,6.8,.05,1.5],[["hide",1,2,1],["fang",1,2,.7],["bone",1,2,.6]],"Everything it owns, it took from something slower.",{group:[3,5],food:["raw_meat","bone"],tame:4}),x("Pale Lynx",z({H:.46,L:.92,W:.3,leg:.07,foot:"paw",head:"fox",hs:.3,neck:.24,rise:.65,tail:"stub",tl:.2,fur:85,ruff:20}),"predator",[p.FROZEN,p.AURORA,p.HIGHLANDS],[[14212322,12765394,15265010],[16054010],[9082020],[8377599]],[36,9,0,7.2,.3,1.4],[["hide",1,2,1],["claw",1,2,.6]],"Snow with opinions. You will not hear it arrive.",{group:[1,2],food:["raw_meat","raw_fish"],tame:4,element:"frost"}),x("Tangleweb Spider",{plan:"spider",q:{H:.7,W:.9,legs:8}},"hostile",[p.REDWOOD,p.JUNGLE,p.SHADOW],[[4009766,3024416,4995626],[6969924],[13152352],[16732224]],[42,9,2,4.4,.1,1.6],[["silk",2,4,1],["venom",1,1,.4]],"Its webs are strung between centuries-old trees, and some of what they hold is centuries old too.",{ability:"web",group:[1,2]}),x("Gilded Scarab",{plan:"crab",q:{H:.3,W:.55}},"passive",[p.DUNES,p.EMBER,p.SALT],[[13214247,11042588,14728254],[9071136],[16771466],[1840136]],[16,3,6,2.8,.4,.8],[["shell",1,1,.8],["crystal_shard",1,1,.25]],"It rolls a ball of sun-warmed sand ahead of it, for reasons of its own.",{crystals:!0,group:[2,5],food:["leaves","fiber"],tame:2}),x("Moss Tortoise",{plan:"blob",q:{H:.72,W:1.25,style:"turtle"}},"passive",[p.MARSH,p.WETLANDS,p.REDWOOD,p.MUSHROOM],[[5929538,4876856,6982222],[13162656],[4021294],[2767390]],[80,3,12,1.6,.2,1],[["shell",1,1,.7],["moss",2,3,.8]],"A garden that walks. Small birds hold meetings on its back.",{group:[1,2],food:["leaves","moss","glowcap"],tame:2}),x("Quill Rat",z({H:.18,L:.4,W:.16,leg:.03,foot:"paw",head:"fox",hs:.15,neck:.08,rise:.45,tail:"tuft",tl:.3,fur:90,ruff:26}),"passive",[p.MEADOW,p.KINGDOM,p.AMBER],[[9075304,7299410,10259318],[14207922],[15261904],[1576968]],[10,2,1,3.4,.6,.6],[["hide",1,1,.6],["fiber",1,2,.7]],"It is mostly quills and appetite, in that order when frightened.",{group:[3,6],food:["berries","wheat","sunroot"],tame:1}),x("Duskmane Horse",z({H:1.05,L:1.6,W:.5,leg:.13,foot:"hoof",head:"deer",hs:.42,neck:.6,rise:.9,tail:"bush",tl:.7,fur:36,ruff:12}),"neutral",[p.MEADOW,p.HEATHER,p.KINGDOM,p.HIGHLANDS],[[4995632,6508606,3680543],[10126440],[2037006],[2759184]],[70,7,1,8.6,.3,1.6],[["hide",1,2,1],["raw_meat",1,2,.7]],"Bred by no one, owned by whoever it decides deserves it.",{group:[2,4],food:["sunroot","berries","wheat"],tame:3,mount:"ground"}),x("Ironjaw Badger",z({H:.34,L:.7,W:.34,leg:.05,foot:"claw",head:"bear",hs:.3,neck:.14,rise:.35,tail:"stub",tl:.14,fur:70,ruff:14}),"neutral",[p.REDWOOD,p.HIGHLANDS,p.MEADOW],[[6051404,4801596,7235676],[15262420],[2368030],[1315344]],[38,8,3,3.8,.05,1.1],[["hide",1,2,1],["claw",1,2,.7]],"Digs through roots, rock and, on one recorded occasion, a locked door.",{group:[1,2],food:["sunroot","raw_meat","glowcap"],tame:3}),x("Spore Hopper",{plan:"blob",q:{H:.4,W:.45,style:"jelly"}},"passive",[p.MUSHROOM,p.MARSH,p.SHADOW],[[11561664,10114222,13141204],[15258866],[16751328],[2756656]],[14,2,0,3.2,.5,.7],[["slime",1,2,1],["glowcap",1,1,.4]],"Every landing puffs a little cloud of spores, and every cloud smells faintly of rain.",{group:[2,5],food:["glowcap","moss"],tame:2}),x("Ash Hound",z({H:.55,L:1.05,W:.34,leg:.08,foot:"paw",head:"fox",hs:.34,neck:.28,rise:.7,tail:"tuft",tl:.42,fur:42,ruff:10}),"predator",[p.EMBER,p.OBSIDIAN,p.DUNES],[[4143676,3288624,5129800],[7232084],[16738858],[16752700]],[46,10,1,7,.05,1.5],[["hide",1,2,1],["fang",1,2,.7]],"It hunts the cooling edges of lava fields, where nothing else will follow.",{group:[2,4],food:["raw_meat"],tame:4,element:"fire"}),x("Briar Wolf",z({H:.6,L:1.2,W:.38,leg:.09,foot:"paw",head:"fox",hs:.36,neck:.3,rise:.7,tail:"bush",tl:.5,fur:66,ruff:18}),"predator",[p.REDWOOD,p.JUNGLE,p.SHADOW,p.AMBER],[[4478012,3688495,5398343],[12174500],[2897444],[16762957]],[52,11,1,7.4,.08,1.6],[["hide",1,2,1],["fang",1,2,.7],["raw_meat",1,2,.8]],"Thorns grow in its coat where old wounds closed. It wears its history.",{group:[2,4],food:["raw_meat"],tame:4,ability:"pounce"}),x("Crystal Mole",z({H:.22,L:.46,W:.22,leg:.03,foot:"claw",head:"fox",hs:.17,neck:.08,rise:.4,tail:"stub",tl:.1,fur:30,ruff:0}),"neutral",[p.CRYSTAL,p.SHADOW,p.MYSTIC],[[8022684,6707338,9404340],[12891360],[10479871],[2103344],[8382719]],[18,4,2,2.6,.4,.7],[["crystal_shard",1,2,.8],["hide",1,1,.6]],"It digs by sound, and the crystals in its fur ring like tiny bells.",{cave:!0,crystals:!0,group:[1,3],food:["glowcap","opal"],tame:3}),x("Sandstrider",{plan:"biped",q:{H:1.9,W:.8,style:"golem"}},"passive",[p.DUNES,p.SALT,p.AMBER],[[12757112,11441503,13941902],[15260864],[9072450],[2759692]],[40,5,0,7.8,.45,1.4],[["hide",1,2,1],["feather",1,2,.5]],"All legs and patience. It can outwalk a sandstorm, and has.",{group:[2,4],food:["leaves","sunroot"],tame:3}),x("Needleback",z({H:.4,L:.78,W:.4,leg:.06,foot:"paw",head:"bear",hs:.32,neck:.16,rise:.4,tail:"stub",tl:.16,fur:120,ruff:30}),"neutral",[p.AMBER,p.REDWOOD,p.JUNGLE],[[7229750,6046250,8545092],[14205078],[15261124],[1839624]],[34,7,5,3.2,.1,1.1],[["hide",1,2,1],["claw",1,2,.5]],"Hugging one is a story you tell exactly once.",{group:[1,3],food:["berries","sunroot","leaves"],tame:3}),x("Gloomrat",z({H:.24,L:.55,W:.2,leg:.04,foot:"claw",head:"fox",hs:.2,neck:.1,rise:.4,tail:"tuft",tl:.44,fur:60,ruff:6}),"hostile",[p.SHADOW,p.OBSIDIAN,p.MUSHROOM],[[3025459,2367272,3814466],[5590622],[9076636],[16728128]],[16,5,0,5.2,.05,.9],[["hide",1,1,.8],["bone",1,1,.5]],"It does not want your food. It wants your ankles.",{nocturnal:!0,cave:!0,group:[3,6]}),x("Heather Sheep",z({H:.55,L:.95,W:.45,leg:.07,foot:"hoof",head:"deer",hs:.3,neck:.26,rise:.7,tail:"stub",tl:.14,fur:130,ruff:24}),"passive",[p.HEATHER,p.HIGHLANDS,p.MEADOW],[[14208960,12892326,15130062],[15920351],[10127990],[2366484]],[26,3,0,3.8,.5,1],[["wool",2,3,1],["raw_meat",1,2,.8]],"A cloud that wandered off and grew legs.",{group:[3,6],food:["leaves","wheat","lavender"],tame:1,gathers:["fiber","leaves"]}),x("Marsh Newt",{plan:"blob",q:{H:.3,W:.4,style:"jelly"}},"passive",[p.MARSH,p.WETLANDS,p.MUSHROOM],[[8046415,6790206,9622629],[15917962],[16751164],[1976850]],[12,2,0,2.6,.5,.6],[["slime",1,1,.8]],"Bright as a warning, gentle as rain. The warning is for other things.",{group:[2,4],food:["moss","glowcap"],tame:2}),x("Pyre Beetle",{plan:"crab",q:{H:.34,W:.6}},"hostile",[p.EMBER,p.OBSIDIAN],[[9056028,7545874,10501152],[14191196],[16756794],[16734762]],[24,7,6,3.4,.05,1],[["shell",1,1,.8],["venom",1,1,.3]],"Its shell ticks like cooling iron, and for the same reason.",{element:"fire",group:[2,4]}),x("Frostmane Elk",z({H:1.1,L:1.6,W:.55,leg:.13,foot:"hoof",head:"deer",hs:.44,neck:.55,rise:.9,tail:"stub",tl:.2,fur:95,ruff:30}),"neutral",[p.FROZEN,p.AURORA,p.HIGHLANDS],[[12174543,10727098,13424094],[15791352],[8382719],[2767436],[12448511]],[85,9,2,6.4,.3,1.7],[["hide",2,3,1],["antler",1,2,.7],["raw_meat",2,3,1]],"Its breath makes weather. Small, private snowstorms follow it in spring.",{horns:["crown","sweep","none"],crystals:!0,group:[2,4],food:["leaves","berries"],tame:3,mount:"ground",element:"frost"}),x("Dust Grouse",{plan:"bird",q:{H:.42,L:.5,W:.3,neck:.16,beak:.14,span:.9,tail:.3,crest:.08}},"passive",[p.DUNES,p.MEADOW,p.SALT],[[11836014,10257498,13151874],[15129020],[7231030],[1840138]],[12,2,0,4.2,.65,.7],[["feather",1,3,1],["raw_meat",1,1,.8]],"It bathes in dust, sings at dawn, and explodes into the air when stepped near.",{group:[2,5],food:["wheat","fiber"],tame:1}),x("Tunnel Worm",{plan:"serpent",q:{L:3.4,W:.5,mane:!1}},"hostile",[p.SHADOW,p.OBSIDIAN,p.CRYSTAL],[[6179422,4995662,7429232],[10259092],[3812412],[16765498]],[55,11,3,4.8,.02,1.8],[["hide",1,2,1],["fang",1,2,.6],["crystal_shard",1,1,.3]],"Miners hear it before they see it: a sound like the mountain chewing.",{cave:!0,group:[1,2]}),x("Amber Scorpion",{plan:"crab",q:{H:.36,W:.7}},"predator",[p.DUNES,p.AMBER,p.EMBER],[[13077037,11039007,14526010],[15256714],[8015120],[1839108]],[28,9,5,4.2,.1,1.2],[["venom",1,2,.8],["shell",1,1,.7],["claw",1,1,.5]],"Fossilised once, it decided not to stay that way.",{nocturnal:!0,group:[1,3],food:["raw_meat"],tame:4}),x("Elder Stag",z({H:1.25,L:1.8,W:.6,leg:.15,foot:"hoof",head:"deer",hs:.5,neck:.66,rise:.95,tail:"stub",tl:.2,fur:60,ruff:20}),"neutral",[p.REDWOOD,p.KINGDOM,p.MYSTIC],[[8217160,6967608,9664090],[14470058],[13214247],[2759694]],[95,10,2,6.8,.4,1.8],[["antler",1,2,1],["hide",2,3,1],["raw_meat",2,3,1]],"Old enough that the forest checks with it before changing seasons.",{horns:["crown"],rare:.35,group:[1,2],food:["leaves","aether_fruit","glowcap"],tame:4,mount:"ground"}),x("Coal Crab",{plan:"crab",q:{H:.42,W:.8}},"neutral",[p.EMBER,p.OBSIDIAN,p.SHADOW],[[3485742,2696484,4537914],[7232078],[16742954],[16756796]],[30,7,7,3,.15,1.1],[["shell",1,2,.9],["claw",1,1,.6]],"Warm to the touch. In winter, other creatures queue up to stand near one.",{cave:!0,group:[2,4],food:["raw_fish","leaves"],tame:3}),x("Mist Panther",z({H:.62,L:1.3,W:.4,leg:.1,foot:"paw",head:"fox",hs:.38,neck:.32,rise:.7,tail:"bush",tl:.66,fur:58,ruff:12}),"predator",[p.MYSTIC,p.DREAM,p.SHADOW],[[9407152,8025760,10854852],[14210282],[6051968],[12448511]],[58,12,1,7.8,.25,1.6],[["hide",1,2,1],["claw",1,2,.7]],"It is standing somewhere else by the time you finish seeing it.",{ability:"blink",rare:.3,group:[1,1],food:["raw_meat","moonmelon"],tame:5,element:"arcane"}),x("Sable Marten",z({H:.3,L:.66,W:.22,leg:.05,foot:"paw",head:"fox",hs:.24,neck:.18,rise:.55,tail:"bush",tl:.5,fur:88,ruff:14}),"neutral",[p.REDWOOD,p.FROZEN,p.HIGHLANDS],[[4863011,3811354,6046768],[14203274],[2365192],[1313796]],[20,5,0,6.2,.35,.9],[["hide",1,1,.9],["claw",1,1,.4]],"It steals shiny things and, occasionally, hearts.",{group:[1,3],food:["berries","raw_meat"],tame:3}),x("Sunplume Finch",{plan:"bird",q:{H:.22,L:.3,W:.16,neck:.08,beak:.09,span:.55,tail:.22,crest:.1}},"passive",[p.MEADOW,p.AMBER,p.LUMINOUS,p.HEATHER],[[15906876,15246634,16764766],[16774096],[14182942],[1839108]],[8,1,0,5.4,.7,.5],[["feather",1,2,1]],"A spark with wings. Whole dawns are organised around its opinion.",{flies:!0,group:[3,6],food:["berries","fiber"],tame:1}),x("Dusk Owl",{plan:"bird",q:{H:.5,L:.55,W:.34,neck:.1,beak:.12,span:1.3,tail:.3,crest:.16}},"neutral",[p.SHADOW,p.REDWOOD,p.FROZEN],[[6182478,4998718,7498334],[13287336],[3352861],[16762957]],[22,6,0,6.4,.3,1.1],[["feather",1,3,1],["raw_meat",1,1,.7]],"It knows everything that happens in its wood after dark, and approves of very little.",{flies:!0,nocturnal:!0,group:[1,2],food:["raw_meat"],tame:3}),x("Cloudwhale",{plan:"flyer",q:{span:4.6,body:1.5,ray:!0}},"passive",[p.STORM,p.DREAM,p.HIGHLANDS],[[10467017,8888504,12373982],[15923194],[7244456],[2373708]],[300,6,2,5.2,.1,3],[["membrane",2,4,1],["hide",2,3,.8]],"It swims the sky the way its cousins swim the sea, and sings to both.",{flies:!0,rare:.3,group:[1,2],food:["glowcap","aether_fruit"],tame:5,mount:"air"}),x("Ember Kite",{plan:"bird",q:{H:.55,L:.7,W:.3,neck:.14,beak:.16,span:1.6,tail:.42,crest:.05}},"predator",[p.EMBER,p.DUNES,p.OBSIDIAN],[[9059102,7548694,10504742],[15249530],[16747068],[16762957]],[30,8,0,8.2,.1,1.2],[["feather",1,3,1],["raw_meat",1,2,.8]],"It rides the heat off lava fields and takes whatever the thermals provide.",{flies:!0,element:"fire",group:[1,3],food:["raw_meat"],tame:4}),x("Frostwing Bat",{plan:"flyer",q:{span:1.1,body:.4}},"neutral",[p.FROZEN,p.SHADOW,p.CRYSTAL],[[12175833,10729161,13689070],[15266554],[8382719],[2771562]],[16,5,0,6.8,.3,.9],[["membrane",1,2,1],["fang",1,1,.4]],"It sleeps in caves of ice, upside down, dreaming of summer.",{flies:!0,cave:!0,nocturnal:!0,element:"frost",group:[2,5],food:["berries","glowcap"],tame:2}),x("Gossamer Moth",{plan:"flyer",q:{span:.8,body:.36}},"passive",[p.LUMINOUS,p.DREAM,p.MYSTIC],[[15918839,14995696,16777215],[16644351],[13215464],[3811916]],[9,1,0,3.8,.6,.6],[["silk",1,2,.9]],"Its wings are rumours of wings, and somehow sufficient.",{flies:!0,group:[2,4],food:["lavender","flower"],tame:1}),x("Thunderhawk",{plan:"bird",q:{H:.85,L:1.05,W:.45,neck:.2,beak:.24,span:2.4,tail:.5,crest:.14}},"predator",[p.THUNDER,p.STORM,p.HIGHLANDS],[[5003896,4082792,6188692],[14542578],[16765498],[16771466]],[64,13,1,9.4,.05,1.6],[["feather",2,4,1],["raw_meat",1,2,.9]],"Lightning is just the noise it makes arriving.",{flies:!0,element:"storm",ability:"pounce",group:[1,2],food:["raw_meat"],tame:5,mount:"air"}),x("Bloom Hummer",{plan:"bird",q:{H:.14,L:.2,W:.1,neck:.05,beak:.14,span:.3,tail:.12,crest:.04}},"passive",[p.JUNGLE,p.LUMINOUS,p.DREAM],[[4114810,3126377,6219930],[15925224],[16735882],[1053704]],[6,1,0,7.6,.6,.4],[["feather",1,1,.8]],"Nine hundred heartbeats a minute, all of them delighted.",{flies:!0,group:[2,5],food:["flower","lavender"],tame:1}),x("Ashen Crow",{plan:"bird",q:{H:.4,L:.52,W:.26,neck:.1,beak:.15,span:1.05,tail:.34,crest:.03}},"neutral",[p.SHADOW,p.OBSIDIAN,p.KINGDOM],[[3486268,2762800,4472654],[6183014],[1644320],[16758861]],[18,5,0,6.6,.35,.9],[["feather",1,2,1]],"It collects secrets and trades them for buttons, string, and shinier secrets.",{flies:!0,group:[2,5],food:["berries","raw_meat"],tame:2,gathers:["fiber","crystal_shard"]}),x("Skyjelly",{plan:"blob",q:{H:.9,W:.8,style:"jelly"}},"passive",[p.STORM,p.DREAM,p.MYSTIC],[[11065586,9422058,12904698],[15398911],[16756960],[16777215],[10479871]],[24,3,0,2.4,.3,1.2],[["slime",1,2,1],["membrane",1,1,.6]],"Rain that decided to stay up a while.",{flies:!0,group:[2,4],food:["glowcap"],tame:2}),x("Vapour Wisp",{plan:"blob",q:{H:.6,W:.45,style:"wisp"}},"neutral",[p.MYSTIC,p.MARSH,p.DREAM],[[12448511,10872570,14220031],[16777215],[8382719],[16777215],[10479871]],[20,6,0,5,.4,1],[["aether_dust",1,2,.8]],"Fog with a grudge, or a blessing, depending on the day it has had.",{flies:!0,element:"arcane",group:[1,3],food:["opal","glowcap"],tame:3}),x("Sun Eagle",{plan:"bird",q:{H:.8,L:1,W:.44,neck:.2,beak:.22,span:2.3,tail:.46,crest:.1}},"predator",[p.HIGHLANDS,p.KINGDOM,p.AMBER],[[9071156,7690282,10517568],[16247504],[16765498],[16762957]],[58,12,1,9,.1,1.5],[["feather",2,4,1],["raw_meat",1,2,.9],["claw",1,1,.5]],"It looks down on kings, geographically and otherwise.",{flies:!0,group:[1,2],food:["raw_meat"],tame:5}),x("Ribbon Kite",{plan:"flyer",q:{span:1.5,body:.5,ray:!0}},"passive",[p.MEADOW,p.STORM,p.SALT],[[15921911,14869230,16777215],[16777215],[16735866],[2366508]],[20,3,0,5.6,.4,1.1],[["membrane",1,2,1],["feather",1,2,.7]],"It writes slow calligraphy on the wind and never signs it.",{flies:!0,group:[1,3],food:["raw_fish","berries"],tame:2}),x("Biting Swarm",{plan:"swarm",q:{r:.5,bee:.07,n:30}},"hostile",[p.MARSH,p.JUNGLE,p.WETLANDS],[[3814186,3025185,4669492],[6182214],[16765498],[1314568]],[26,4,0,6.2,0,1.4],[["slime",1,1,.6]],"Not one creature but a weather event with a grudge.",{flies:!0,group:[1,1]}),x("Lantern Swarm",{plan:"swarm",q:{r:.46,bee:.06,n:26}},"passive",[p.LUMINOUS,p.MUSHROOM,p.DREAM],[[16771466,16243822,16774064],[16776160],[16774064],[2760712],[16771466]],[14,1,0,3.4,.5,.8],[["aether_dust",1,1,.5]],"On summer nights they spell out words. Nobody has yet read a whole one.",{flies:!0,nocturnal:!0,group:[1,1],food:["lavender","flower"],tame:2}),x("Storm Petrel",{plan:"bird",q:{H:.3,L:.4,W:.2,neck:.08,beak:.1,span:.85,tail:.2,crest:.02}},"neutral",[p.STORM,p.SALT],[[5134950,4213848,6450810],[15791350],[2896956],[1843752]],[14,4,0,7.8,.3,.8],[["feather",1,2,1]],"Sailors swear it walks on the water. It is simply too quick to see otherwise.",{flies:!0,group:[2,5],food:["raw_fish"],tame:2}),x("Glide Draco",{plan:"flyer",q:{span:1.2,body:.55}},"passive",[p.JUNGLE,p.REDWOOD,p.AMBER],[[6211962,5026921,7657870],[14219208],[16756796],[1319950]],[18,3,0,6,.45,.8],[["membrane",1,2,1],["hide",1,1,.7]],"Not flying, exactly. Falling, with great confidence and style.",{flies:!0,group:[2,4],food:["berries","flower"],tame:2}),x("Lunar Moth",{plan:"flyer",q:{span:1.05,body:.44}},"passive",[p.DREAM,p.AURORA,p.MYSTIC],[[14214391,12767982,15397373],[16251647],[10467048],[2765904],[12448511]],[11,1,0,4.2,.55,.7],[["silk",1,2,.9],["aether_dust",1,1,.3]],"It navigates by a moon that only it can see.",{flies:!0,nocturnal:!0,group:[1,3],food:["lavender","glowcap"],tame:2}),x("Carrion Vulture",{plan:"bird",q:{H:.7,L:.85,W:.4,neck:.3,beak:.18,span:2.1,tail:.4,crest:0}},"neutral",[p.DUNES,p.SALT,p.EMBER],[[4997688,4077100,6181702],[14207920],[13214247],[16747102]],[34,7,0,6.8,.2,1.3],[["feather",2,3,1],["bone",1,2,.6]],"Patient, professional, and never, ever early.",{flies:!0,group:[2,4],food:["raw_meat","bone"],tame:3}),x("Aether Ray",{plan:"flyer",q:{span:2.9,body:.9,ray:!0}},"neutral",[p.MYSTIC,p.CRYSTAL,p.DREAM],[[8019920,6835904,9598184],[14997759],[10479871],[15398911],[10479871]],[90,8,1,6.2,.2,2],[["membrane",1,3,1],["aether_dust",1,2,.7]],"It flies through the thin places in the world and comes back smelling of elsewhere.",{flies:!0,rare:.3,element:"arcane",group:[1,1],food:["aether_fruit","glowcap"],tame:5,mount:"air"}),x("Kelp Horse",{plan:"serpent",q:{L:1.1,W:.3,mane:!0,fish:"long"}},"passive",W,[[5020778,4098652,6468734],[14217928],[3042884],[1319950]],[26,3,0,3.6,.4,1],[["raw_fish",1,2,1],["fiber",1,2,.7]],"It grazes the kelp forests upright, swaying with the current like the plants it eats.",{swims:!0,group:[2,4],food:["leaves","raw_fish"],tame:2}),x("Garnet Grouper",{plan:"serpent",q:{L:1.5,W:.55,mane:!1,fish:"long"}},"neutral",W,[[10238540,8663114,11815516],[15255758],[6169652],[2756118]],[48,8,2,3.4,.1,1.4],[["raw_fish",2,3,1],["fang",1,1,.4]],"It owns one particular rock and has opinions about visitors.",{swims:!0,group:[1,2],food:["raw_fish"],tame:3}),x("Sailfin",{plan:"serpent",q:{L:.9,W:.24,mane:!0,fish:"long"}},"passive",W,[[8369881,6790340,10276330],[15792383],[16756796],[1452092]],[16,2,0,6.4,.55,.8],[["raw_fish",1,2,1]],"Whole schools turn as one, flashing like a mirror someone keeps dropping.",{swims:!0,group:[4,8],food:["leaves"],tame:1}),x("Deep Angler",{plan:"serpent",q:{L:1.8,W:.6,mane:!1,fish:"long"}},"predator",W,[[3028032,2304048,3949648],[6187640],[10479871],[16771466],[10479871]],[70,14,1,4.6,0,1.8],[["raw_fish",2,3,1],["fang",1,2,.7],["aether_dust",1,1,.3]],"In the dark below, its light is the last kind thing you will see.",{swims:!0,nocturnal:!0,group:[1,2],food:["raw_fish"],tame:5}),x("Hammerjaw Shark",{plan:"serpent",q:{L:3.6,W:.8,mane:!1,fish:"long"}},"predator",W,[[6188668,5004394,7505044],[15660280],[3556430],[1317922]],[150,22,3,7.4,0,2.4],[["raw_fish",3,5,1],["fang",2,3,.9]],"The reef shark files reports to this one.",{swims:!0,ability:"pounce",group:[1,2],food:["raw_meat","raw_fish"],tame:6}),x("Spined Lionfish",{plan:"serpent",q:{L:.8,W:.3,mane:!0,fish:"long"}},"hostile",W,[[12868156,11422256,14315084],[16247e3],[8006678],[2756102]],[30,9,1,3.8,.05,1.2],[["venom",1,2,.9],["raw_fish",1,2,1]],"Beautiful, venomous, and entirely aware of both facts.",{swims:!0,group:[1,3]}),x("Pearl Clam",{plan:"blob",q:{H:.5,W:.9,style:"turtle"}},"passive",W,[[13220046,11838138,14602466],[16248567],[16763104],[2759724],[16774138]],[36,1,8,.6,.8,.7],[["shell",1,2,1],["aether_dust",1,1,.2]],"It spends a decade making one small, perfect decision.",{swims:!0,group:[2,5],food:["leaves"],tame:2}),x("Tidal Eel",{plan:"serpent",q:{L:2.2,W:.34,mane:!1,fish:"long"}},"neutral",W,[[4091486,3300430,5145200],[13166800],[2376762],[16762957]],[40,9,0,5.6,.2,1.6],[["raw_fish",1,3,1],["slime",1,1,.5]],"It knots itself around reef stones and unties itself for meals.",{swims:!0,group:[1,3],food:["raw_fish"],tame:3}),x("Coral Crab",{plan:"crab",q:{H:.44,W:.85}},"neutral",W,[[15235722,13918836,16225442],[16769252],[11026002],[2887188]],[30,7,5,2.8,.2,1.1],[["shell",1,2,.9],["raw_fish",1,1,.7]],"A piece of the reef that occasionally walks off with itself.",{swims:!0,group:[2,4],food:["leaves","raw_fish"],tame:2}),x("Frostfin Salmon",{plan:"serpent",q:{L:1,W:.28,mane:!1,fish:"long"}},"passive",W,[[10274009,8695505,11852014],[16248044],[15239834],[1846332]],[18,2,0,6.8,.5,.9],[["raw_fish",1,2,1]],"It swims up frozen rivers to a place it has never seen and knows exactly.",{swims:!0,element:"frost",group:[3,7],food:["berries"],tame:1}),x("Gulper Eel",{plan:"serpent",q:{L:2.8,W:.5,mane:!1,fish:"long"}},"predator",W,[[3945540,3024950,5129304],[7234680],[2367022],[12448511]],[85,16,1,5.2,0,2],[["raw_fish",2,3,1],["fang",1,2,.6],["slime",1,2,.7]],"Mostly mouth, entirely patient. The deep provides, eventually.",{swims:!0,nocturnal:!0,group:[1,2],food:["raw_fish"],tame:6}),x("Lantern Shark",{plan:"serpent",q:{L:2.2,W:.5,mane:!1,fish:"long"}},"predator",W,[[2899532,2241086,3952740],[10467017],[8382719],[12448511],[8382719]],[95,17,2,6.6,0,2.1],[["raw_fish",2,4,1],["fang",1,2,.8]],"Its flanks carry a constellation, and the constellation is a warning.",{swims:!0,nocturnal:!0,group:[1,3],food:["raw_fish"],tame:6}),x("Reef Mantis",{plan:"crab",q:{H:.4,W:.6}},"hostile",W,[[4114810,3126377,6219930],[15925224],[16735882],[1053704]],[34,12,3,4.6,.05,1.2],[["claw",1,2,.9],["shell",1,1,.6]],"Its punch lands faster than its shadow. Shells do not stop it; they slow it down slightly.",{swims:!0,group:[1,2]}),x("Velvet Octopus",{plan:"blob",q:{H:.8,W:.8,style:"jelly"}},"neutral",W,[[8010334,6696014,9587314],[15255770],[4988474],[2756126]],[38,8,0,3.8,.35,1.4],[["slime",1,3,1],["raw_fish",1,2,.8]],"It solves problems for the joy of it, then eats the solutions.",{swims:!0,group:[1,2],food:["raw_fish"],tame:3}),x("Spineback Turtle",{plan:"blob",q:{H:.8,W:1.35,style:"turtle"}},"neutral",W,[[5140062,4217934,6193264],[13689036],[3032120],[1845792]],[110,8,14,2.4,.15,1.2],[["shell",1,2,1],["raw_fish",1,2,.8]],"Sharks bite it once. The lesson is permanent, and so is the turtle.",{swims:!0,group:[1,2],food:["leaves","raw_fish"],tame:3,mount:"ground"}),x("Ghost Koi",{plan:"serpent",q:{L:1.2,W:.3,mane:!0,fish:"long"}},"passive",W,[[15921911,15000814,16777215],[16777215],[16756936],[4990008],[16769262]],[22,2,0,4.4,.5,1],[["aether_dust",1,1,.4],["raw_fish",1,1,.7]],"It appears in still water where nothing was thrown and nothing was caught.",{swims:!0,rare:.35,group:[1,3],food:["flower","glowcap"],tame:3}),x("Brine Serpent",{plan:"serpent",q:{L:4.4,W:.55,mane:!0}},"predator",W,[[4095114,3304056,5149342],[13692140],[2380382],[16762957]],[130,20,2,6.8,0,2.4],[["hide",1,3,1],["raw_fish",2,4,1],["fang",1,2,.7]],"Old sailors call the long waves by its name, and lower their voices.",{swims:!0,ability:"pounce",group:[1,2],food:["raw_fish","raw_meat"],tame:6}),x("Ocean Sunfish",{plan:"blob",q:{H:1.6,W:1.5,style:"jelly"}},"passive",W,[[10135732,8950942,11714248],[15265522],[7240840],[2371642]],[90,2,1,2,.5,1.4],[["raw_fish",2,3,1],["membrane",1,2,.7]],"A door of a fish, drifting sideways through its enormous life.",{swims:!0,group:[1,2],food:["slime","leaves"],tame:3}),x("Needlefish School",{plan:"swarm",q:{r:.6,bee:.16,n:24}},"passive",W,[[13227742,11846862,14608622],[16251901],[8164516],[1844780]],[30,3,0,7.4,.6,1],[["raw_fish",2,3,1]],"A silver argument, settled at speed.",{swims:!0,group:[1,1],food:["leaves"],tame:2}),x("Kraken Whelp",{plan:"blob",q:{H:2.2,W:2.1,style:"jelly"}},"hostile",W,[[6171726,4989502,7617120],[13214394],[3019814],[16735820]],[380,26,4,4.8,0,3.4],[["slime",3,5,1],["fang",2,3,.8],["aether_dust",1,2,.5]],"Only a whelp. The ships it has taken were, admittedly, small ones.",{swims:!0,nocturnal:!0,group:[1,1]}),x("The Gravemaw",{plan:"serpent",q:{L:7.5,W:1.3,mane:!1,fish:"long"}},"predator",W,[[2304563,1712167,3160644],[5134950],[1317408],[16728128]],[640,32,5,6.4,0,3.4],[["fang",3,5,1],["raw_fish",4,6,1],["hide",2,4,1]],"Wrecks on the deep floor are arranged around nothing, like an audience. This is why.",{swims:!0,nocturnal:!0,rare:.4,group:[1,1],food:["raw_meat"],tame:8}),x("Widow Squid",{plan:"blob",q:{H:1.7,W:1.2,style:"jelly"}},"predator",W,[[2761784,2104108,3682122],[6182008],[12448511],[16728128],[8382719]],[170,21,1,6.2,0,2.6],[["slime",2,4,1],["aether_dust",1,1,.4]],"It wears the dark like a veil and lifts it for no one twice.",{swims:!0,nocturnal:!0,group:[1,2],food:["raw_fish"],tame:7}),x("Thornback Ray",{plan:"flyer",q:{span:2.8,body:.85,ray:!0}},"neutral",W,[[7232068,6048312,8548442],[15260872],[4535590],[2365968]],[85,11,3,4.4,.15,2],[["membrane",1,2,1],["fang",1,1,.5],["raw_fish",1,2,.8]],"It sleeps in the sand with only its opinions above it.",{swims:!0,group:[1,2],food:["raw_fish"],tame:4,mount:"ground"}),x("Emberscale Fish",{plan:"serpent",q:{L:.9,W:.26,mane:!1,fish:"long"}},"passive",W,[[15235626,13918750,16225338],[16769200],[11025936],[2756612],[16756796]],[18,3,0,5.8,.5,.9],[["raw_fish",1,2,1]],"It schools where warm currents rise off ember shores, glowing faintly like banked coals.",{swims:!0,element:"fire",group:[3,7],food:["leaves"],tame:1}),x("Crystal Jelly",{plan:"blob",q:{H:1,W:.8,style:"jelly"}},"passive",W,[[12448511,10872570,14220031],[16777215],[10479871],[16777215],[8382719]],[20,3,0,2,.4,1.1],[["crystal_shard",1,2,.7],["slime",1,1,.8]],"A chandelier that drifts, stings politely, and apologises in light.",{swims:!0,crystals:!0,group:[2,5],food:["glowcap"],tame:2}),x("Sawtooth Barracuda",{plan:"serpent",q:{L:1.9,W:.36,mane:!1,fish:"long"}},"predator",W,[[8161940,6846078,9740972],[14542570],[5003874],[16762957]],[55,13,1,8.8,0,1.8],[["raw_fish",1,3,1],["fang",1,2,.8]],"It does not chase. It arrives, which is faster.",{swims:!0,ability:"pounce",group:[2,4],food:["raw_fish"],tame:5}),x("Deepmaw Leviathan",{plan:"serpent",q:{L:11,W:1.9,mane:!0,fins:!0}},"predator",W,[[2041651,1515046,2766146],[4082780],[988186],[8382719]],[900,38,6,6.8,0,4.2],[["fang",4,6,1],["raw_fish",5,8,1],["hide",3,5,1],["aether_dust",2,3,.8]],"Below the light, below the songs of whales, something keeps the trench swept clean of everything. It is not the current.",{swims:!0,nocturnal:!0,rare:.3,group:[1,1],food:["raw_meat"],tame:9}),x("Bubble Crab",{plan:"crab",q:{H:.3,W:.5}},"passive",W,[[11065576,9422042,12904692],[15792895],[6198452],[1846332]],[14,2,3,3,.5,.7],[["shell",1,1,.7]],"It blows a bubble and lives in it briefly, like a thought.",{swims:!0,group:[2,5],food:["leaves"],tame:1}),x("Tidesinger Whale",{plan:"serpent",q:{L:8.5,W:1.6,mane:!0,fins:!0}},"neutral",W,[[5009044,4086910,6193836],[14215412],[2902632],[12448511]],[520,14,3,5.4,.1,3.4],[["raw_fish",4,6,1],["membrane",2,3,.8],["bone",2,3,.7]],"Its song carries through the whole ocean, and the whole ocean slows down to listen.",{swims:!0,group:[1,3],food:["raw_fish","glowcap"],tame:6}),x("Crown Urchin",{plan:"crab",q:{H:.36,W:.55}},"passive",W,[[3352366,2694692,4534844],[6177872],[16735866],[1313294]],[18,4,7,1.4,.6,.8],[["shell",1,1,.8],["venom",1,1,.3]],"A crown of needles on a very slow king.",{swims:!0,group:[2,5],food:["leaves"],tame:2}),x("Mudskipper Hound",z({H:.4,L:.8,W:.3,leg:.06,foot:"paw",head:"fox",hs:.28,neck:.2,rise:.55,tail:"tuft",tl:.4,fur:30,ruff:6}),"neutral",[p.MARSH,p.WETLANDS,p.SALT],[[8030814,6846544,9215088],[14213312],[5135418],[2366992]],[30,6,0,5.4,.25,1.1],[["hide",1,2,1],["raw_fish",1,1,.7]],"Half the day it is a fish with ambitions; the other half, a dog with regrets. It regrets nothing.",{swims:!0,amph:!0,group:[2,4],food:["raw_fish","raw_meat"],tame:2}),x("River Otter",z({H:.3,L:.72,W:.24,leg:.05,foot:"paw",head:"fox",hs:.24,neck:.18,rise:.5,tail:"bush",tl:.55,fur:80,ruff:10}),"passive",[p.MEADOW,p.WETLANDS,p.REDWOOD,p.KINGDOM],[[7229750,6046250,8545092],[14205078],[4534300],[1313796]],[20,4,0,6.6,.35,.9],[["hide",1,1,.9],["raw_fish",1,1,.6]],"It treats the whole river as a staircase built for sliding down.",{swims:!0,amph:!0,group:[2,4],food:["raw_fish"],tame:2,gathers:["raw_fish","shell"]}),x("Bog Frog",{plan:"blob",q:{H:.34,W:.42,style:"jelly"}},"passive",[p.MARSH,p.WETLANDS,p.MUSHROOM],[[6200396,5147198,7647838],[15919280],[3829292],[16762957]],[11,2,0,3.4,.55,.6],[["slime",1,1,.8]],"Its song is the marsh keeping time.",{swims:!0,amph:!0,group:[2,5],food:["fiber","moss"],tame:1}),x("Snapjaw Turtle",{plan:"blob",q:{H:.55,W:.95,style:"turtle"}},"neutral",[p.MARSH,p.WETLANDS,p.JUNGLE],[[6057538,5004342,7241808],[14211240],[3820072],[2366992]],[55,11,10,2.6,.1,1.2],[["shell",1,1,.9],["raw_meat",1,2,.8]],"It is a stone, right up until it is a trap.",{swims:!0,amph:!0,group:[1,2],food:["raw_fish","raw_meat"],tame:3}),x("Lagoon Drake",z({H:.7,L:1.5,W:.45,leg:.1,foot:"claw",head:"bear",hs:.44,neck:.4,rise:.5,tail:"tuft",tl:.8,fur:24,ruff:8}),"predator",[p.CORAL,p.MARSH,p.JUNGLE],[[4098684,3305567,5153935],[13692128],[2380356],[16762957]],[75,14,3,6.4,.05,1.8],[["hide",1,2,1],["fang",1,2,.7],["raw_fish",1,2,.8]],"It hunts the shoreline in both directions: out of the water, and into it.",{swims:!0,amph:!0,ability:"pounce",group:[1,2],food:["raw_meat","raw_fish"],tame:5}),x("Scalejaw Croc",z({H:.5,L:2.1,W:.6,leg:.09,foot:"claw",head:"bear",hs:.5,neck:.3,rise:.2,tail:"tuft",tl:1.1,fur:6,ruff:0,plates:22}),"predator",[p.MARSH,p.JUNGLE,p.WETLANDS],[[6188614,5135416,7504471],[14473384],[3819050],[16732224]],[110,18,6,5.2,0,2.1],[["hide",2,3,1],["fang",1,2,.8],["raw_meat",2,3,1]],"A log with a legal claim on the whole riverbank.",{swims:!0,amph:!0,ability:"pounce",group:[1,2],food:["raw_meat"],tame:6}),x("Rain Salamander",{plan:"blob",q:{H:.3,W:.44,style:"jelly"}},"passive",[p.WETLANDS,p.REDWOOD,p.LUMINOUS],[[5012953,4090564,6460138],[15923199],[16756796],[1319996]],[13,2,0,3,.5,.6],[["slime",1,1,.8]],"It comes out when it rains to check that the world is still wet. It always is.",{swims:!0,amph:!0,group:[2,4],food:["moss","fiber"],tame:1}),x("Tidal Wolf",z({H:.58,L:1.15,W:.37,leg:.09,foot:"paw",head:"fox",hs:.35,neck:.3,rise:.7,tail:"bush",tl:.5,fur:62,ruff:16}),"predator",[p.SALT,p.CORAL,p.WETLANDS],[[7240836,6056562,8557210],[14477540],[4346458],[8382719]],[54,11,1,7.6,.08,1.6],[["hide",1,2,1],["fang",1,2,.7]],"It hunts the tide line, where the sea keeps delivering dinner.",{swims:!0,amph:!0,group:[2,4],food:["raw_fish","raw_meat"],tame:4}),x("Swamp Stag",z({H:1.05,L:1.55,W:.55,leg:.13,foot:"hoof",head:"deer",hs:.46,neck:.55,rise:.9,tail:"stub",tl:.2,fur:55,ruff:14,moss:60}),"neutral",[p.MARSH,p.WETLANDS,p.MUSHROOM],[[6052930,5000246,7237200],[12895392],[3815976],[2366992]],[80,9,2,5.8,.3,1.7],[["antler",1,2,.7],["hide",1,2,1],["moss",1,2,.7]],"Moss grows on its antlers, and small frogs hold concerts there.",{swims:!0,amph:!0,horns:["crown","sweep","none"],group:[2,3],food:["leaves","moss"],tame:3,mount:"ground"}),x("Foam Crab",{plan:"crab",q:{H:.3,W:.55}},"passive",[p.SALT,p.CORAL,p.WETLANDS],[[15262418,14209210,16249570],[16776690],[11839624],[2366996]],[13,2,3,3.2,.5,.7],[["shell",1,1,.7]],"It wears the surf like a hat and loses it constantly.",{swims:!0,amph:!0,group:[3,6],food:["leaves"],tame:1}),x("Creek Serpent",{plan:"serpent",q:{L:2.4,W:.34,mane:!0}},"neutral",[p.WETLANDS,p.MEADOW,p.REDWOOD],[[8035404,6851134,9417310],[15659720],[5140014],[2761744]],[36,7,0,5.8,.3,1.4],[["hide",1,1,.8],["raw_fish",1,2,.8]],"It writes its name in the current, over and over, all summer.",{swims:!0,amph:!0,group:[1,3],food:["raw_fish"],tame:3}),x("Heron Stalker",{plan:"bird",q:{H:.85,L:.8,W:.32,neck:.5,beak:.3,span:1.5,tail:.3,crest:.06}},"neutral",[p.WETLANDS,p.MARSH,p.SALT],[[12174543,10727098,13424094],[15791352],[16765498],[2765888]],[26,8,0,5.2,.3,1.3],[["feather",1,3,1],["raw_fish",1,1,.7]],"It stands in the shallows like a rumour of a spear, then becomes one.",{swims:!0,amph:!0,group:[1,3],food:["raw_fish"],tame:3}),x("Dambuilder Beaver",z({H:.36,L:.75,W:.36,leg:.06,foot:"paw",head:"bear",hs:.3,neck:.16,rise:.4,tail:"stub",tl:.34,fur:84,ruff:10}),"passive",[p.WETLANDS,p.REDWOOD,p.MEADOW],[[7227948,6044962,8542776],[12886646],[4534300],[1313284]],[28,4,1,4.6,.35,1],[["hide",1,1,.9],["fiber",1,2,.7]],"It has never seen a river it could not improve, and it is right an annoying amount of the time.",{swims:!0,amph:!0,group:[2,3],food:["leaves","fiber","sunroot"],tame:2,gathers:["fiber","leaves"]}),x("Plated Newt",{plan:"blob",q:{H:.32,W:.46,style:"jelly"}},"neutral",[p.MARSH,p.CRYSTAL,p.WETLANDS],[[9071280,7887004,10256066],[14734578],[16762957],[2103344]],[17,4,6,2.8,.4,.7],[["slime",1,1,.7],["crystal_shard",1,1,.3]],"Armour first, questions later. It is still working on the questions.",{swims:!0,amph:!0,crystals:!0,group:[1,3],food:["moss","glowcap"],tame:2}),x("Marsh Lion",z({H:.75,L:1.5,W:.5,leg:.11,foot:"claw",head:"bear",hs:.46,neck:.36,rise:.6,tail:"tuft",tl:.6,fur:78,ruff:34}),"hostile",[p.MARSH,p.JUNGLE,p.WETLANDS],[[9075274,7825470,10259548],[14208158],[5589034],[16758861]],[88,15,2,7,.02,1.9],[["hide",1,3,1],["fang",1,2,.8],["claw",1,2,.7]],"The reeds part for it the way crowds part for bad news.",{swims:!0,amph:!0,ability:"pounce",group:[1,2]}),x("Otterhound",z({H:.44,L:.95,W:.3,leg:.07,foot:"paw",head:"fox",hs:.3,neck:.24,rise:.6,tail:"bush",tl:.5,fur:72,ruff:12}),"predator",[p.WETLANDS,p.MEADOW,p.REDWOOD],[[5521452,4535331,6508602],[11836022],[3022867],[1839110]],[38,9,0,7.2,.1,1.4],[["hide",1,2,1],["fang",1,1,.5]],"It hunts by splashing, which should not work, and yet.",{swims:!0,amph:!0,group:[2,3],food:["raw_fish","raw_meat"],tame:3}),x("Glowbelly Toad",{plan:"blob",q:{H:.38,W:.5,style:"jelly"}},"passive",[p.MARSH,p.LUMINOUS,p.MUSHROOM],[[5009052,4086916,6193840],[16771466],[2902632],[16762957],[16771466]],[14,2,0,2.8,.5,.7],[["slime",1,1,.8],["aether_dust",1,1,.25]],"Its belly lights its way to dinner, and dinner lights its way to it.",{swims:!0,amph:!0,nocturnal:!0,group:[2,5],food:["fiber","moss"],tame:1}),x("Estuary Ray",{plan:"flyer",q:{span:2.2,body:.7,ray:!0}},"neutral",W,[[9082020,7766671,10398397],[15791350],[5660523],[2106924]],[60,7,1,4.8,.2,1.8],[["membrane",1,2,1],["raw_fish",1,2,.8]],"Where the river gives up and becomes the sea, it keeps the peace.",{swims:!0,amph:!0,group:[1,2],food:["raw_fish"],tame:3}),x("Walking Catfish",{plan:"serpent",q:{L:1.1,W:.3,mane:!1,fish:"long"}},"neutral",[p.MARSH,p.WETLANDS,p.JUNGLE],[[7234136,6050376,8551022],[13287342],[4537651],[2366998]],[22,5,0,3.8,.3,1],[["raw_fish",1,2,1],["slime",1,1,.5]],"When its pond dries, it walks to a better one, whiskers first, entirely unbothered.",{swims:!0,amph:!0,group:[2,4],food:["leaves","raw_meat"],tame:2}),x("Kingfisher Drake",{plan:"bird",q:{H:.5,L:.6,W:.28,neck:.18,beak:.3,span:1.2,tail:.26,crest:.12}},"predator",[p.WETLANDS,p.SALT,p.MEADOW],[[2784473,2255556,4101354],[16249576],[16747068],[1054752]],[28,8,0,8.6,.15,1.1],[["feather",1,3,1],["raw_fish",1,1,.7]],"A thrown sapphire that comes back with a fish.",{flies:!0,group:[1,3],food:["raw_fish"],tame:3}));var ep=Nt.length;mn(Nt),Nt.push(...en(p));var tp="plain.grass.stone.cobble.dirt.sand.snow.planks.bark.rings.brick.rune.ore.gem.ice.leaves.needles.marble.basalt.metal.cap.mossy.tilled.ash.grain.steel.rough.cloth.fur.scale.salt.coral.cracked.paper.bamboo.agate.strata.ashlar.slab.weave.tiles.skin".split(".");var rd=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];var G=(e,t)=>{let r=a=>Math.max(0,Math.min(255,Math.round((e>>a&255)*t)))<<a;return r(16)|r(8)|r(0)},Jo=(e,t,r)=>{let a=i=>Math.round((e>>i&255)*(1-r)+(t>>i&255)*r)<<i;return a(16)|a(8)|a(0)};var rp=new y,at=(1+Math.sqrt(5))/2,ad=Math.hypot(1,at),ap=[[-1,at,0],[1,at,0],[-1,-at,0],[1,-at,0],[0,-1,at],[0,1,at],[0,-1,-at],[0,1,-at],[at,0,-1],[at,0,1],[-at,0,-1],[-at,0,1]].map(e=>rd(e,1/ad));var gl=new Map,St=(e,t,r,a,i,o,s={})=>{gl.set(e,{id:e,name:t,cat:r,size:a,cost:i,draw:o,solid:[[-a[0]/2,0,-a[2]/2,a[0]/2,a[1],a[2]/2]],station:"workbench",desc:"",use:"none",hp:120,...s})},oe=5659752,X=12619840,we=9078416,sl=5937716,id={glow:1.4},Xe=(e,t,r,a,i,o,s,n,l,h=!1)=>{for(let d=0;d<n;d++){let c=G(l,.88+e.r()*.24);h?e.box(i,o/n*.96,s,t,r-o/2+o/n*(d+.5),a,c):e.box(i/n*.96,o,s,t-i/2+i/n*(d+.5),r,a,c)}};function dt(e,t,r,a,i,o,s,n,l,h=.42){let d=Math.max(1,Math.round(o/(h*.72))),c=o/d;for(let u=0;u<d;u++){let f=-i/2-u%2*h*.4;for(;f<i/2;){let m=h*(.8+e.r()*.5),g=Math.max(-i/2,f),b=Math.min(i/2,f+m),v=t+(g+b)/2,M=r-o/2+(u+.5)*c;f+=m,b-g<.06||l?.(v,M)||e.box(b-g-.03,c-.03,s+e.r()*.05,v,M,a,G(n,.84+e.r()*.3))}}l||e.box(i-.02,o-.02,s-.06,t,r,a,G(n,.5))}var ct=(e,t,r,a,i,o,s=.7)=>{for(let n=0;n<o;n++){let l=t+(e.r()-.5)*i,h=r-e.r()*s,d=e.r()*6.28;e.blade([l,h,a],[Math.cos(d)*.6,-.4,-.5+Math.sin(d)*.3],[Math.sin(d),.4,Math.cos(d)],.2,.13,G(sl,.75),Jo(sl,12640352,e.r()*.6))}},nl=(e,t,r=X)=>{for(let a of t)e.box(.06,.06,.05,a[0],a[1],a[2],r)},Mt=(e,t,r,a,i,o=16747040)=>e.flame(t,r,a,i,o),Fa=(e,t,r,a,i,o=16758864,s=oe)=>{e.box(i,i*.14,i,t,r,a,s),e.box(i*.72,i*1.1,i*.72,t,r+i*.62,a,o,{glow:1.5});for(let n of[-1,1])for(let l of[-1,1])e.box(i*.12,i*1.1,i*.12,t+n*i*.38,r+i*.62,a+l*i*.38,s);e.box(i*1.1,i*.4,i*1.1,t,r+i*1.36,a,s,{top:.3})},jo=(e,t,r,a,i,o)=>{e.lathe(t,r,a,[[i*.3,0],[i*.45,i*.25],[i*.4,i*.55],[i*.15,i*.75],[i*.15,i]],6,()=>o,{glow:.7}),e.box(i*.26,i*.2,i*.26,t,r+i*1.05,a,9067060)},bl=(e,t,r,a,i,o)=>{let s=0;for(;s<i-.05;){let n=.05+e.r()*.05,l=o*(.7+e.r()*.28);e.box(n,l,.2,t-i/2+s+n/2,r+l/2,a,[9054762,2771594,5909114,2779722,11567152][Math.floor(e.r()*5)]),s+=n+.008}},ll=(e,t,r,a,i,o,s=11567359)=>{ct(e,t,r+.1,a,i,o,.1);for(let n=0;n<o;n++){let l=t+(e.r()-.5)*i,h=a+(e.r()-.5)*.2,d=r+.12+e.r()*.16;for(let c=0;c<4;c++)e.blade([l,d,h],[Math.cos(c*1.57),.5,Math.sin(c*1.57)],[-Math.sin(c*1.57),0,Math.cos(c*1.57)],.09,.07,s,Jo(s,16777215,.4),{glow:.15})}},od=(e,t,r,a,i,o,s,n=X)=>{for(let l of[1,-1]){let h=[[t-i/2,r,a+.015*l],[t-i/2,r-o*.8,a+.015*l],[t,r-o,a+.015*l],[t+i/2,r-o*.8,a+.015*l],[t+i/2,r,a+.015*l]];e.face(l>0?h:h.reverse(),s,{edge:1.4});let d=[[t,r-o*.2,a+.03*l],[t-i*.22,r-o*.45,a+.03*l],[t,r-o*.7,a+.03*l],[t+i*.22,r-o*.45,a+.03*l]];e.face(l>0?d:d.reverse(),n,{edge:1.2})}},wt=(e,t,r,a,i,o=5294335)=>e.crystal([t,r-i/2,a],[0,1,0],i,i*.3,o,{glow:1.3},4),ea=(e,t,r,a,i,o)=>{for(let s of[-1,1])for(let n of[-1,1])e.box(i,r,i,s*(t/2-i/2),r/2,n*(a/2-i/2),o)},_l=(e,t,r,a,i,o)=>{e.lathe(t,0,r,[[a*.8,0],[a,i*.3],[a,i*.7],[a*.8,i],[0,i]],10,(s,n)=>s===3?G(o,.7):G(o,.85+n%3*.12));for(let s of[.18,.76])e.lathe(t,i*s,r,[[a*.98,0],[a*1.03,0],[a*1.03,i*.07],[a*.98,i*.07]],10,()=>oe)},Ba=[[-1,0,-.125,1,2.5,.125]];for(let[e,t,r,a,,i]of Tr){let o=r,s=G(Jo(a,r,.45),1),n=e==="cinder"||e==="dusk"?10129568:14734524,l=c=>[[i,c]],h=(c,u,f,m,g,b={})=>St(`${e}_${c}`,`${t} ${u}`,"Timber",f,l(m),g,{desc:`${t} framing.`,...b}),d=(c,u=2.5)=>{for(let f of[-.9,.9])c.box(.2,u,.25,f,u/2,0,s);c.box(1.62,.2,.24,0,.1,0,s),c.box(1.62,.2,.24,0,u-.1,0,s),nl(c,[[-.9,.2,-.13],[.9,.2,-.13],[-.9,u-.2,-.13],[.9,u-.2,-.13]],oe)};h("wall","timbered wall",[2,2.5,.25],4,c=>{d(c),c.box(1.6,2.1,.12,0,1.25,0,n,{edge:1.03});for(let u of[-1,1])c.box(.14,2.3,.2,u*.4,1.25,0,s,{rz:u*.34})},{solid:Ba}),h("plankwall","plank wall",[2,2.5,.25],4,c=>{d(c),Xe(c,0,1.25,0,1.6,2.1,.14,7,o)},{solid:Ba}),h("halfwall","half wall",[2,1.25,.25],2,c=>{d(c,1.25),Xe(c,0,.62,0,1.6,.85,.14,4,o,!0)},{solid:[[-1,0,-.125,1,1.25,.125]]}),h("window","window wall",[2,2.5,.25],4,c=>{d(c),Xe(c,0,.55,0,1.6,.75,.14,6,o),Xe(c,0,2.2,0,1.6,.25,.14,6,o),c.box(.16,1.2,.2,-.68,1.5,0,s),c.box(.16,1.2,.2,.68,1.5,0,s),c.box(1.2,1.1,.03,0,1.5,0,16760928,{glow:.7});for(let u of[-1,1])for(let f=-2;f<=2;f++)c.box(.035,1.6,.06,f*.3,1.5,0,oe,{rz:u*.6});c.box(1.5,.1,.34,0,.94,0,s)},{solid:Ba}),h("doorway","doorway",[2,2.5,.25],3,c=>{for(let u of[-.85,.85])c.box(.3,2.5,.25,u,1.25,0,s);c.box(1.5,.3,.24,0,2.35,0,s);for(let u of[-1,1])c.box(.1,.5,.18,u*.58,2.1,0,s,{rz:u*.78});wt(c,0,2.35,-.14,.18)},{solid:[[-1,0,-.125,-.75,2.5,.125],[.75,0,-.125,1,2.5,.125],[-.75,2.25,-.125,.75,2.5,.125]]}),h("door","door",[1.5,2.25,.25],3,c=>{Xe(c,0,1.12,0,1.44,2.2,.1,5,o);for(let u of[.4,1.12,1.9])c.box(1.4,.14,.15,0,u,0,oe);nl(c,[-.5,0,.5].flatMap(u=>[.4,1.9].flatMap(f=>[[u,f,-.09],[u,f,.09]])),X),c.ring(.5,1.1,-.1,.08,.018,X),c.ring(.5,1.1,.1,.08,.018,X)},{use:"door",hinge:-.72,cost:[[i,3],["nails",2]]}),h("floor","floor",[2,.25,2],3,c=>{Xe(c,0,.17,0,2,.14,1.98,7,o);for(let u of[-.8,.8])c.box(1.96,.12,.16,0,.06,u,s)}),h("stairs","stairs",[2,2.5,2.5],5,c=>{for(let u=0;u<10;u++)c.box(1.7,.09,.3,0,.2+u*.25,1.12-u*.25,G(o,.92+c.r()*.16));for(let u of[-.9,.9])c.box(.14,.34,3.5,u,1.2,0,s,{rx:.785})},{solid:Array.from({length:10},(c,u)=>[-1,u*.25,1-u*.25,1,(u+1)*.25,1.25-u*.25])}),h("pillar","post",[.5,2.5,.5],1,c=>{c.box(.34,2.5,.34,0,1.25,0,s);for(let u of[.12,2.38])c.box(.46,.24,.46,0,u,0,o);c.box(.38,.08,.38,0,1.25,0,oe)}),h("beam","beam",[2,.5,.5],1,c=>{c.box(2,.34,.34,0,.25,0,s);for(let u of[-.7,.7])c.box(.12,.4,.4,u,.25,0,oe)}),h("fence","fence",[2,1.25,.25],2,c=>{for(let u of[-.9,.9])c.box(.18,1.2,.18,u,.6,0,s),c.box(.24,.1,.24,u,1.2,0,oe);for(let u of[.3,.95])c.box(1.7,.12,.1,0,u,0,o);for(let u of[-1,1])c.box(.09,1.75,.07,0,.62,u*.03,o,{rz:u*1.2})},{solid:[[-1,0,-.125,1,1.25,.125]]}),h("gate","gate",[2,1.25,.25],3,c=>{Xe(c,0,.62,0,1.8,1,.09,7,o);for(let u of[.3,.95])c.box(1.84,.12,.14,0,u,0,s);c.box(.1,1.9,.12,0,.62,0,s,{rz:1.2})},{use:"door",hinge:-.92}),h("ladder","ladder",[1,2.5,.25],1,c=>{for(let u of[-.36,.36])c.box(.09,2.5,.09,u,1.25,.04,s);for(let u=0;u<8;u++)c.box(.7,.07,.07,0,.2+u*.31,0,o)},{solid:[],desc:"Hold jump to climb. Let go and you slide down gently."}),h("bridge","footbridge",[2,1.25,4],6,c=>{for(let u=0;u<10;u++){let f=(u+.5)/10;c.box(1.7,.1,.36,0,.16+Math.sin(f*3.14)*.16,-2+f*4,G(o,.88+c.r()*.22))}for(let u of[-.92,.92]){for(let f of[-1.85,0,1.85])c.box(.16,1.25,.16,u,.62,f,s);for(let f of[.65,1.05])c.box(.09,.1,3.9,u,f,0,o)}Fa(c,-.92,1.25,-1.85,.16)},{solid:[[-1,0,-2,1,.25,2],[-1,.25,-2,-.75,1.25,2],[.75,.25,-2,1,1.25,2]],light:[16758864,10,1.4]}),h("table","table",[2,1,1],2,c=>{Xe(c,0,.92,0,1.96,.1,.96,4,o,!1),ea(c,1.8,.88,.8,.13,s),c.box(1.5,.08,.08,0,.3,0,s),c.lathe(.4,.97,.1,[[.05,0],[.13,.08],[.11,.08],[0,.03]],7,()=>G(o,.7))},{solid:[[-1,.75,-.5,1,1,.5]],cat:"Furniture",comfort:1}),h("chair","chair",[.75,1.25,.75],1,c=>{ea(c,.6,.45,.56,.09,s),c.box(.6,.09,.58,0,.48,0,o),c.box(.54,.08,.5,0,.55,0,6959002),c.box(.56,.72,.09,0,.88,.25,o),c.box(.4,.44,.04,0,.92,.19,6959002),c.box(.62,.12,.13,0,1.25,.25,s)},{solid:[[-.25,0,-.25,.25,.5,.25]],use:"seat",cat:"Furniture",comfort:1}),h("shelf","bookcase",[1.5,2.5,.5],4,c=>{for(let u of[-.68,.68])c.box(.14,2.4,.44,u,1.2,0,s);c.box(1.3,2.3,.05,0,1.2,.18,G(o,.6));for(let u=0;u<5;u++)if(c.box(1.26,.08,.4,0,.1+u*.55,0,o),u<4)if((u+1)%3)bl(c,u%2*.1-.05,.14+u*.55,-.02,1,.42);else for(let f=0;f<4;f++)jo(c,-.42+f*.28,.14+u*.55,0,.22,[9453792,4243680,14696544,14725184][f]);c.box(1.6,.16,.5,0,2.42,0,s)},{cat:"Furniture",comfort:2,desc:"A room with books feels like home."})}for(let[e,t,r,a]of[["stone","Stone",9078416,"b_stone"],["marble","Marble",12170162,"marble"],["mossy","Mossy",8029288,"mossy_cobble"],["basalt","Basalt",4867668,"basalt"],["rune","Runed",5791864,"runestone"],["sandstone","Sandstone",14465156,"b_sand_brick"],["salt","Salt",15914186,"b_salt_brick"],["coral","Coral",15764112,"b_coral_pink"]]){let i=(l,h,d,c,u,f={})=>St(`${e}_${l}`,`${t} ${h}`,"Masonry",d,[[a,c]],u,{hp:300,station:"workbench",desc:`${t} masonry. Hard to break.`,...f}),o=e==="mossy",s=e==="rune",n=(l,h,d,c)=>{if(o&&ct(l,h,d,-.18,c,16),s)for(let u=0;u<3;u++)l.box(.14,.14,.02,h+(u-1)*c*.3,d-.9,-.17,5298416,{glow:1.2,rz:.785})};i("wall","wall",[2,2.5,.25],4,l=>{dt(l,0,1.25,0,2,2.5,.25,r),n(l,0,2.3,1.8)},{solid:Ba}),i("halfwall","low wall",[2,1.25,.25],2,l=>{dt(l,0,.55,0,2,1.1,.25,r),l.box(2,.16,.38,0,1.17,0,G(r,1.1)),n(l,0,1.1,1.6)},{solid:[[-1,0,-.125,1,1.25,.125]]}),i("window","arched window",[2,2.5,.25],5,l=>{let h=(d,c)=>Math.abs(d)<.55&&c>.7&&c<1.6||Math.hypot(d,c-1.6)<.55&&c>=1.6;dt(l,0,1.25,0,2,2.5,.25,r,h,.34);for(let d=0;d<9;d++){let c=d/8*3.14;l.box(.24,.2,.32,Math.cos(c)*.62,1.6+Math.sin(c)*.62,0,G(r,1.12),{rz:c})}for(let d=0;d<3;d++)for(let c=0;c<4;c++)h(-.36+d*.36,.85+c*.36)&&l.box(.33,.33,.03,-.36+d*.36,.86+c*.36,0,[4874464,9453776,5292272,13656272][(d+c*2)%4],{glow:.8});l.box(1.4,.12,.36,0,.64,0,G(r,1.15)),n(l,0,2.4,1.8)},{solid:Ba,cost:[[a,5],["glass",2]]}),i("arch","archway",[2,2.5,.5],5,l=>{for(let h of[-.82,.82])dt(l,h,.85,0,.36,1.7,.42,r,()=>!1,.36);for(let h=0;h<9;h++){let d=h/8*3.14;l.box(.34,.3,.46,Math.cos(d)*.8,1.6+Math.sin(d)*.72,0,G(r,.95+h%2*.15),{rz:d})}wt(l,0,2.35,-.26,.24,s?5300479:7381247),n(l,0,2.4,1.9)},{solid:[[-1,0,-.25,-.75,2.5,.25],[.75,0,-.25,1,2.5,.25],[-.75,2.25,-.25,.75,2.5,.25]]}),i("floor","paving",[2,.25,2],3,l=>{l.box(2,.18,2,0,.09,0,G(r,.55));for(let h=0;h<4;h++)for(let d=0;d<4;d++)l.box(.46,.1,.46,-.75+h*.5,.2,-.75+d*.5,G(r,.84+l.r()*.3))}),i("stairs","steps",[2,2.5,2.5],6,l=>{for(let h=0;h<10;h++)for(let d=0;d<3;d++)l.box(.64,.25*(h+1)>.7?.7:.25*(h+1),.27,-.67+d*.67,.25*(h+1)-Math.min(.35,.125*(h+1)),1.12-h*.25,G(r,.85+l.r()*.28));o&&ct(l,0,1.2,-.3,1.8,14)},{solid:Array.from({length:10},(l,h)=>[-1,0,1-h*.25,1,(h+1)*.25,1.25-h*.25])}),i("pillar","column",[.75,2.5,.75],3,l=>{l.box(.72,.28,.72,0,.14,0,G(r,1.05)),l.lathe(0,.28,0,[[.28,0],[.25,.9],[.24,1.9]],9,(h,d)=>G(r,.88+d%2*.16)),l.box(.56,.12,.56,0,2.22,0,r),l.box(.72,.24,.72,0,2.38,0,G(r,1.1)),n(l,0,2.2,.6)}),i("battlement","battlement",[2,1,.5],3,l=>{dt(l,0,.25,0,2,.5,.46,r);for(let h of[-.67,.33])l.box(.62,.52,.48,h+0,.75,0,G(r,1.06))},{solid:[[-1,0,-.25,1,.5,.25],[-1,.5,-.25,-.25,1,.25],[0,.5,-.25,.75,1,.25]]}),i("fence","lamp fence",[2,1.25,.5],3,l=>{for(let h of[-.8,.8])l.box(.36,1,.36,h,.5,0,r),l.box(.44,.12,.44,h,1.04,0,G(r,1.15)),Fa(l,h,1.1,0,.18,7393535);for(let h=0;h<5;h++)l.box(.05,.75,.05,-.5+h*.25,.5,0,oe);for(let h of[.2,.85])l.box(1.3,.07,.08,0,h,0,oe);n(l,0,.95,1.4)},{solid:[[-1,0,-.125,1,1.25,.125]],light:[8444159,9,1.3],cost:[[a,3],["iron_ingot",1],["glowdust",1]]}),i("bridge","arched bridge",[2.5,1.5,5],9,l=>{for(let h=0;h<12;h++){let d=(h+.5)/12,c=.12+Math.sin(d*3.14)*.5;for(let u=0;u<3;u++)l.box(.78,.26,.44,-.8+u*.8,c,-2.5+d*5,G(r,.85+l.r()*.28));for(let u of[-1.12,1.12])l.box(.26,.55,.42,u,c+.36,-2.5+d*5,G(r,.95+l.r()*.2))}for(let h of[-1.12,1.12])for(let d of[-2.3,2.3])l.box(.36,1.1,.36,h,.55,d,r),wt(l,h,1.32,d,.34);o&&(ct(l,-1.12,.9,-1,.3,14),ct(l,1.12,.9,1,.3,14))},{solid:Array.from({length:10},(l,h)=>{let d=(h+.5)/10,c=Math.round((.25+Math.sin(d*3.14)*.5)*4)/4;return[[-1.25,0,-2.5+h*.5,1.25,c,-2+h*.5],[-1.25,c,-2.5+h*.5,-1,c+.5,-2+h*.5],[1,c,-2.5+h*.5,1.25,c+.5,-2+h*.5]]}).flat(),light:[6342911,8,1.4]})}for(let[e,t,r,a]of[["slate","Slate",4479116,"basalt"],["tile","Clay tile",10107446,"brick_clay"],["thatch","Thatch",13148240,"fiber"],["violet","Violet shingle",6963344,"dye_violet"],["verdigris","Verdigris",4164228,"copper_ingot"],["bamboo","Bamboo",12101712,"log_bamboo"],["ivory","Glazed ivory",13616822,"b_tile_white"],["midnight","Glazed midnight",3099796,"b_tile_blue"]]){let i=(n,l,h,d,c,u=0)=>{let f=Math.round(d/.28);for(let m=0;m<f;m++)n.box(d/f*.96,.07,.42,-d/2+d/f*(m+.5)+u,l,h,G(r,.82+n.r()*.36),{rx:c})},o=n=>[["b_wood",n],[a,e==="thatch"?6:e==="violet"?1:2]],s=(n,l,h,d,c,u={})=>St(`${e}_${n}`,`${t} ${l}`,"Roofs",h,o(d),c,{desc:"Keeps weather out. Slopes upward away from you.",...u});s("roof","roof",[2,2,2],3,n=>{n.box(2,.1,2.75,0,1,0,5913124,{rx:.785});for(let l=0;l<9;l++)i(n,.14+l*.235,.98-l*.235,2.04,.7,l%2?.05:0);for(let l of[-.95,.95])n.box(.12,.2,2.8,l,1.08,0,8014378,{rx:.785})},{solid:Array.from({length:8},(n,l)=>[-1,l*.25,1-(l+1)*.25,1,l*.25+.25,1-l*.25])}),s("ridge","ridge",[2,1,2],3,n=>{for(let l of[-1,1]){n.box(2,.08,1.35,0,.48,l*.48,5913124,{rx:l*.785});for(let h=0;h<4;h++)i(n,.12+h*.25,l*(.96-h*.25),2.04,l*.7)}n.box(2.1,.16,.24,0,1,0,8014378),wt(n,-1.02,1.02,0,.26,7381247)},{solid:[0,1,2,3].flatMap(n=>[[-1,n*.25,-1+n*.25,1,n*.25+.25,-.75+n*.25],[-1,n*.25,.75-n*.25,1,n*.25+.25,1-n*.25]])}),s("gable","gable end",[2,1,.25],2,n=>{n.face([[-1,0,-.08],[0,1,-.08],[1,0,-.08]],14734524,{edge:1.05}),n.face([[1,0,.08],[0,1,.08],[-1,0,.08]],14734524,{edge:1.05});for(let l of[-1,1])n.box(1.42,.15,.24,l*.5,.5,0,8014378,{rz:-l*.785});n.box(.14,.9,.2,0,.45,0,8014378),n.box(2,.14,.22,0,.07,0,8014378),n.box(.26,.26,.05,0,.42,-.11,r,{rz:.785})},{solid:[0,1,2,3].map(n=>[-1+n*.25,n*.25,-.125,1-n*.25,n*.25+.25,.125])})}var jt=(e,t,r,a,i,o,s,n={})=>St(e,t,"Stations",r,a,s,{use:"station",stationId:e,station:i,desc:o,...n});jt("campfire","Campfire",[1,.5,1],[["stick",4],["cobble",3]],"hand","Cooks food, keeps you warm, and night creatures shy from its light.",e=>{for(let t=0;t<9;t++){let r=t*.698;e.rock(Math.cos(r)*.42,.08,Math.sin(r)*.42,.13,.12,.13,we)}for(let t=0;t<4;t++)e.tube([[Math.cos(t*1.57)*.34,.06,Math.sin(t*1.57)*.34],[0,.34,0]],()=>[.055,.055],5,()=>5913124);Mt(e,0,.12,0,.62)},{solid:[[-.5,0,-.5,.5,.25,.5]],light:[16751168,26,.7]}),jt("workbench","Workbench",[2,2,1],[["log_any",4],["fiber",6]],"hand","Tools, timber, furniture and traps.",e=>{Xe(e,0,.92,0,1.96,.14,.96,3,10118708),ea(e,1.8,.86,.8,.16,6963236),e.box(.7,.4,.8,.45,.6,0,8014888),e.box(.5,.05,.02,.45,.6,-.42,X);for(let t of[-.9,.9])e.box(.12,1.1,.12,t,1.5,.4,6963236);e.box(1.9,.12,.14,0,1.95,.4,8014888),Xe(e,0,1.5,.44,1.7,.6,.05,6,8014888);for(let t=0;t<4;t++)e.box(.05,.34,.05,-.6+t*.32,1.5,.36,5913124),e.box(.18,.1,.06,-.6+t*.32,1.66,.35,oe);e.box(.34,.1,.14,-.5,1.12,0,oe),e.box(.18,.12,.1,-.5,1.03,0,oe),e.box(.42,.01,.32,.2,1,-.1,15259824),e.lathe(.75,1,.1,[[.05,0],[.24,.02],[.24,.07],[.05,.07]],9,()=>oe)},{solid:[[-1,0,-.5,1,1,.5]]}),jt("furnace","Furnace",[1.5,2,1.5],[["cobble",14],["clay",4]],"workbench","Smelts ore, fires clay and melts sand.",e=>{dt(e,0,.6,0,1.5,1.2,1.4,we),e.box(1.3,.3,1.2,0,1.32,0,G(we,.8),{top:.6}),dt(e,0,1.7,.1,.55,.6,.55,we),e.box(.66,.12,.66,0,1.98,.1,G(we,1.15)),e.box(.62,.55,.1,0,.5,-.72,1708052);for(let t=0;t<7;t++){let r=t/6*3.14;e.box(.18,.16,.16,Math.cos(r)*.38,.66+Math.sin(r)*.32,-.74,11558970,{rz:r})}Mt(e,-.1,.28,-.74,.36),Mt(e,.14,.28,-.74,.28)},{light:[16744496,20,.7]}),jt("sawmill","Sawmill",[2,1.5,1],[["log_any",6],["bronze_ingot",3],["gear",2]],"workbench","Cuts three planks from every log instead of two.",e=>{Xe(e,0,.88,0,2,.12,.9,3,10118708,!1),ea(e,1.9,.82,.86,.16,6963236),e.at(.1,.98,0,1.571,0,0),e.lathe(0,0,0,[[.06,0],[.42,.01],[.42,.04],[.06,.04]],14,(t,r)=>r%2?10134704:oe),e.pop(),e.tube([[-.9,1.05,.25],[0,1.05,.25]],()=>[.13,.13],8,()=>5913124),e.ring(.8,.5,-.5,.26,.04,X);for(let t=0;t<8;t++)e.box(.09,.09,.07,.8+Math.cos(t*.785)*.33,.5+Math.sin(t*.785)*.33,-.5,X,{rz:t*.785})},{solid:[[-1,0,-.5,1,1,.5]]}),jt("anvil","Anvil",[1,1.25,.75],[["copper_ingot",5],["log_any",1]],"workbench","Copper, bronze, iron and steel gear.",e=>{e.lathe(0,0,0,[[.36,0],[.32,.5],[0,.5]],9,(t,r)=>t?12622432:G(5913124,.85+r%3*.12)),e.box(.42,.14,.32,0,.57,0,oe),e.box(.24,.2,.2,0,.72,0,G(oe,.85)),e.box(.8,.22,.32,0,.92,0,G(oe,1.2)),e.spike([-.38,.95,0],[-1,.15,0],.34,.26,oe,G(oe,1.3)),e.box(.05,.05,.4,.15,1.06,0,8014888),e.box(.14,.13,.2,.15,1.1,-.22,G(oe,1.3))},{solid:[[-.5,0,-.25,.5,1,.25]]}),jt("loom","Loom",[2,2,1.25],[["log_any",5],["rope",3]],"workbench","Cloth, silk, cloaks and light armour.",e=>{for(let t of[-.85,.85])e.box(.14,2,.14,t,1,.3,9067054,{rx:-.16}),e.box(.14,1.1,.14,t,.5,-.35,9067054),e.box(.14,.14,1.1,t,.75,-.05,8014888);for(let[t,r]of[[1.9,.45],[.75,-.42]])e.tube([[-.95,t,r],[.95,t,r]],()=>[.08,.08],7,()=>10118708);for(let t=0;t<16;t++){let r=-.6+t*.08;e.box(.018,1.45,.018,r,1.32,.02,15788248,{rx:.65})}e.box(1.3,.66,.03,0,1,-.22,5910410,{rx:.65});for(let t=0;t<3;t++)e.box(.2,.2,.03,-.4+t*.4,1,-.245,X,{rx:.65,rz:.785});e.box(.5,.3,.4,.72,.15,-.35,9067060);for(let t=0;t<3;t++)e.rock(.6+t*.13,.36,-.35,.12,.1,.12,[8010432,12095712,5910410][t])}),jt("alchemy","Alchemy table",[2,1.75,1],[["log_any",4],["glass",4],["copper_ingot",2]],"workbench","Potions, dyes, arrows with teeth.",e=>{Xe(e,0,.92,0,2,.12,.96,3,8014900),e.box(1.9,.1,.9,0,.99,0,4860522);for(let t of[-.65,.65])e.box(.6,.86,.8,t,.43,0,9067060);for(let t of[-.65,.65])for(let r of[.25,.62])e.box(.14,.05,.04,t,r,-.42,X);e.lathe(.55,1.05,0,[[.12,0],[.26,.12],[.24,.3],[.28,.34],[.2,.32],[0,.28]],9,t=>t>3?10109152:3816004),e.lathe(.55,1.32,0,[[.2,0],[0,.02]],8,()=>11559167,{glow:1.4});for(let t=0;t<4;t++)jo(e,-.8+t*.24,1.05,.2,.2+t%2*.08,[16738864,4243711,11559167,8446048][t]);e.box(.4,.05,.3,-.3,1.07,-.2,15787208),e.box(.04,.06,.32,-.3,1.08,-.2,8010276);for(let t of[-.95,.1])e.box(.08,.7,.08,t,1.4,.42,6963236);e.box(1.2,.07,.2,-.42,1.6,.38,9067060);for(let t=0;t<3;t++)jo(e,-.8+t*.36,1.64,.38,.2,[4251840,14725184,14696544][t]);ct(e,.9,1,-.45,.3,14)},{solid:[[-1,0,-.5,1,1,.5]],light:[11563263,8,1.5]}),jt("forge","Arcane forge",[2.5,2.5,1.5],[["b_stone",16],["steel_ingot",4],["ruby_shard",3],["crystal_shard",6]],"anvil","Crystal and ember gear, lanterns that never dim.",e=>{dt(e,0,.55,.1,2.4,1.1,1.3,we),dt(e,0,1.75,.35,1.2,1.4,.8,we),e.box(1.5,.2,1,0,1.18,.2,G(we,1.15)),e.box(.8,.7,.2,0,1.6,-.02,1313808);for(let t=0;t<9;t++){let r=t/8*3.14;e.box(.2,.18,.24,Math.cos(r)*.5,1.7+Math.sin(r)*.42,-.06,11558970,{rz:r})}for(let t of[-.22,0,.22])Mt(e,t,1.28,-.04,.5-Math.abs(t),16738848);for(let t of[-1,1])e.crystal([+t,1.1,.2],[0,1,0],.7,.14,t>0?11559167:5294335);e.box(.6,.14,.4,-.75,1.17,-.3,oe),_l(e,.95,-.5,.24,.62,8014888),ct(e,0,2.4,0,1.2,12)},{solid:[[-1.25,0,-.75,1.25,1.25,.75],[-.5,1.25,0,.5,2.5,.75]],light:[16742960,30,1.6]}),jt("altar","Aether altar",[2.5,2.5,2.5],[["runestone",14],["silver_ingot",6],["aether_dust",12],["golem_heart",1]],"forge","Shapes aether itself. Offer a sigil here to call what sleeps.",e=>sd(e),{use:"altar",solid:[[-1.25,0,-1.25,1.25,.25,1.25],[-.75,.25,-.75,.75,.75,.75]],light:[6347007,26,1.6]});function sd(e){for(let t=0;t<2;t++)for(let r=0;r<12;r++){let a=r*.5236+t*.26,i=1.08-t*.42;e.box(.56-t*.2,.25,.36,Math.cos(a)*i,.12+t*.26,Math.sin(a)*i,G(we,.85+e.r()*.3),{ry:-a+1.571})}e.lathe(0,.25,0,[[.6,0],[.55,.4],[.62,.48],[.5,.5],[0,.42]],12,(t,r)=>t===3?4249855:G(we,.9+r%2*.12),{}),e.lathe(0,.7,0,[[.46,0],[0,.01]],10,()=>5300479,{glow:1.6}),e.crystal([0,1.1,0],[0,1,0],.75,.17,10121471,{glow:1.4}),e.crystal([0,1.1,0],[0,-1,0],.22,.17,10121471,{glow:1.4});for(let t=0;t<4;t++){let r=t*1.571+.785,a=Math.cos(r)*1.05,i=Math.sin(r)*1.05;e.tube([[a,.2,i],[a*1.12,1.1,i*1.12],[a*.95,1.9,i*.95],[a*.6,2.35,i*.6]],o=>[.17-o*.03,.17-o*.03],5,o=>G(we,.9+o*.08)),e.crystal([a*.55,2.3,i*.55],[0,-1,0],.26,.06,5298431)}ct(e,.9,1.2,.9,.5,14),ct(e,-.9,.5,-.9,.6,14)}var _e=(e,t,r,a,i,o,s={})=>St(e,t,"Furniture",r,a,o,{desc:i,comfort:2,...s}),$o=(e,t,r,a)=>{e.box(r,.4,2.2,0,.25,0,8014888),Xe(e,0,.75,1.1,r,1.1,.14,5,9067054),e.box(r*1.06,.14,.2,0,1.32,1.1,6963236),e.box(r,.6,.12,0,.35,-1.1,9067054),e.box(r*.92,.22,2.05,0,.52,0,15788252),e.box(r*.98,.16,1.35,0,.62,-.32,t),e.box(r*.98,.17,.26,0,.64,.42,16052196),e.box(.3,.02,.3,0,.71,-.4,a,{ry:.785}),e.box(r*.6,.18,.4,0,.72,.78,t)};_e("bedroll","Bedroll",[1,.25,2],[["fiber",12],["leaves",8]],"Sleep through the night, and wake here if you fall.",e=>{e.box(.9,.1,1.9,0,.06,0,10123860),e.box(.92,.09,1.1,0,.13,-.35,6978106),e.tube([[-.42,.16,.78],[.42,.16,.78]],()=>[.12,.1],7,()=>12623984)},{use:"bed",station:"hand",solid:[],comfort:0}),_e("bed","Carved bed",[1.5,1.25,2.5],[["b_wood",8],["cloth",4],["wool",4]],"Sleep well: you wake with a morning of slow healing.",e=>$o(e,5910410,1.4,X),{use:"bed",solid:[[-.75,0,-1.25,.75,.75,1.25]],comfort:4}),_e("bed_grand","Grand bed",[2,2,2.5],[["b_goldleaf",10],["silkcloth",4],["wool",6],["gold_ingot",1]],"The best night's sleep in Aetheria.",e=>{$o(e,2771610,1.9,15782e3);for(let t of[-.95,.95])for(let r of[-1.1,1.1])e.box(.12,2,.12,t,1,r,11567152),wt(e,t,2.05,r,.22,11559167)},{use:"bed",solid:[[-1,0,-1.25,1,.75,1.25]],comfort:7});var Vo=(e,t,r,a,i,o)=>{e.box(t,.5,.7,0,.27,0,r),e.at(0,.52,.35,o?1.1:0,0,0),e.tube([[-t/2,0,-.35],[t/2,0,-.35]],()=>[.34,.28],8,(s,n)=>G(r,.9+n%2*.16));for(let s of[-t*.4,t*.4,0])e.tube([[s-.05,0,-.35],[s+.05,0,-.35]],()=>[.36,.3],8,()=>a);e.pop();for(let s of[-t*.4,t*.4])e.box(.1,.53,.74,s,.27,0,a);e.box(t*1.02,.07,.73,0,.04,0,a),e.box(t*1.02,.07,.73,0,.5,0,a),e.box(.2,.24,.06,0,.48,-.37,a),wt(e,0,.48,-.41,.18,i)};_e("chest","Chest",[1,1,.75],[["log_any",3]],"Holds 20 stacks.",e=>Vo(e,.95,9067054,oe,16760928),{use:"chest",slots:20}),_e("chest_iron","Banded chest",[1.25,1,.75],[["b_wood",6],["iron_ingot",3]],"Holds 36 stacks.",e=>Vo(e,1.2,8012836,10134708,5294335),{use:"chest",slots:36,station:"anvil"}),_e("chest_aether","Vault of echoes",[1.25,1,.75],[["b_moon",8],["aether_ingot",2],["silver_ingot",4]],"Every vault opens onto the same 40 stacks.",e=>Vo(e,1.2,3811952,14200912,11559167),{use:"chest",slots:40,station:"altar"}),_e("barrel","Barrel",[.75,1,.75],[["b_wood",3],["iron_ingot",1]],"Holds 12 stacks, and keeps food from spoiling the mood.",e=>_l(e,0,0,.36,.95,9067054),{use:"chest",slots:12}),_e("wardrobe","Wardrobe",[1.5,2.5,.75],[["b_wood",7],["gold_ingot",1]],"Holds 24 stacks of clothes, or anything.",e=>{e.box(1.4,2.2,.64,0,1.15,0,9067054);for(let t of[-1,1])e.box(.62,1.9,.06,t*.33,1.15,-.34,10512952),e.blade([t*.33,.6,-.38],[0,1,0],[1,0,0],1.1,.34,X,15782e3,{},0),e.box(.05,.16,.05,t*.07,1.1,-.4,X);e.box(1.56,.18,.74,0,2.3,0,6963236),e.box(1.5,.14,.7,0,.07,0,6963236)},{use:"chest",slots:24}),_e("armchair","Velvet armchair",[1,1.25,1],[["b_wood",3],["cloth",3],["wool",2]],"Sit a while.",e=>{e.box(.86,.34,.8,0,.3,0,6959002),e.box(.86,.9,.22,0,.85,.36,6959002);for(let t of[-.42,.42])e.box(.18,.6,.84,t,.42,0,8010408),e.box(.22,.09,.88,t,.74,0,9067054);e.box(.98,.12,.28,0,1.32,.36,9067054);for(let t=0;t<6;t++)e.box(.05,.05,.03,-.24+t%3*.24,.85+Math.floor(t/3)*.24,.24,X)},{use:"seat",solid:[[-.5,0,-.5,.5,.5,.5]]}),_e("nightstand","Lamp stand",[.75,1.5,.75],[["b_wood",2],["glowdust",1],["cloth",1]],"A small warm light.",e=>{e.box(.6,.62,.52,0,.33,0,9067054);for(let t of[.22,.46])e.box(.12,.05,.03,0,t,-.28,X);e.lathe(0,.64,0,[[.09,0],[.12,.1],[.04,.2],[.04,.34]],7,()=>X),e.lathe(0,.94,0,[[.24,0],[.13,.3]],8,()=>16767120,{glow:1})},{light:[16760944,14,1.2],solid:[[-.25,0,-.25,.25,.75,.25]]}),_e("fireplace","Hearth",[2,2.5,1],[["b_stone",12],["brick_clay",4]],"Warms a whole room.",e=>{for(let t of[-.78,.78])dt(e,t,.65,.05,.44,1.3,.8,we,()=>!1,.4);e.box(2.05,.2,.98,0,1.4,0,8014888),dt(e,0,1.95,.15,1.3,.9,.6,we),e.box(1.15,1.2,.1,0,.62,.36,2365980),e.box(2,.12,1,0,.06,0,G(we,.9));for(let t of[-.2,.15])e.tube([[t-.3,.2,0],[t+.3,.26,.1]],()=>[.08,.08],6,()=>4861728);for(let t of[-.24,0,.22])Mt(e,t,.26,.05,.55-Math.abs(t));for(let t=0;t<3;t++)e.box(.07,.16+t*.05,.07,.55+t*.12,1.58,-.2,15788248),e.box(.03,.06,.03,.55+t*.12,1.7+t*.05,-.2,16760896,id);ct(e,-.7,1.5,-.45,.6,14)},{light:[16748608,34,.8],comfort:5,use:"station",stationId:"campfire"});for(let[e,t,r]of[["violet",5910410,"dye_violet"],["blue",2771610,"dye_blue"],["crimson",9054768,"dye_red"],["gold",11569712,"dye_gold"],["teal",2521210,"dye_teal"],["forest",3828272,"dye_green"],["charcoal",3420732,"dye_black"],["ivory",14209216,"dye_white"],["rose",13133964,"dye_pink"],["amber",12610088,"dye_orange"]]){let a=e[0].toUpperCase()+e.slice(1);_e(`rug_${e}`,`${a} rug`,[3,.25,2],[["cloth",4],[r,1]],"Softens a floor.",i=>{i.box(2.9,.03,1.9,0,.015,0,t);for(let[o,s]of[[2.6,1.6],[2.3,1.3]])for(let n of[-1,1])i.box(o,.035,.05,0,.02,n*s/2,X),i.box(.05,.035,s,n*o/2,.02,0,X);i.box(.7,.04,.7,0,.02,0,G(t,1.5),{ry:.785}),i.box(.34,.045,.34,0,.02,0,X,{ry:.785})},{solid:[],free:!0}),_e(`rugr_${e}`,`Round ${e} rug`,[2.5,.25,2.5],[["cloth",4],[r,1]],"Softens a floor.",i=>{for(let[o,s,n]of[[1.2,t,.012],[1.02,X,.018],[.96,t,.024],[.5,G(t,1.5),.03]])i.lathe(0,n,0,[[o,0],[0,.002]],16,()=>s)},{solid:[],free:!0}),_e(`banner_${e}`,`${a} banner`,[1,2.5,.25],[["cloth",2],[r,1],["stick",1]],"Fly your colours.",i=>{i.tube([[-.5,2.35,0],[.5,2.35,0]],()=>[.045,.045],6,()=>9067054);for(let o of[-.5,.5])i.rock(o,2.35,0,.08,.08,.08,X);od(i,0,2.32,0,.8,1.9,t,15782e3)},{solid:[]})}for(let[e,t]of[["lavender",10514687],["rose",16734864],["sun",16760880],["moon",9486591]])_e(`pot_${e}`,`Potted ${e==="sun"?"sunbloom":e==="moon"?"moonbell":e}`,[.5,1,.5],[["clay",2],["flower",2]],"Something living, indoors.",r=>{r.lathe(0,0,0,[[.14,0],[.22,.26],[.25,.32],[0,.3]],8,()=>11561540),ll(r,0,.42,0,.36,12,t)},{solid:[[-.25,0,-.25,.25,.25,.25]],free:!0,comfort:1}),_e(`planter_${e}`,`${e[0].toUpperCase()+e.slice(1)} window box`,[1.5,.5,.5],[["b_wood",1],["flower",3]],"Hangs under a window.",r=>{r.box(1.4,.3,.34,0,.16,0,9067054),r.box(1.46,.06,.4,0,.32,0,6963236),ll(r,0,.38,0,1.2,22,t),ct(r,0,.3,-.2,1.3,14,.4)},{solid:[[-.75,0,-.25,.75,.5,.25]],comfort:1});_e("writing_desk","Writing desk",[1.5,1.5,.75],[["b_paper",5],["quill",1],["parchment",2]],"Somewhere to put the journey down.",e=>{e.box(1.44,.08,.7,0,.78,0,14207144);for(let t of[-.6,.6])e.box(.22,.76,.62,t,.38,0,12363908);for(let t of[-.6,.6])for(let r of[.2,.5])e.box(.08,.05,.03,t,r,-.33,X);e.box(1.4,.4,.14,0,1.02,.26,12363908),bl(e,-.35,.83,.12,.6,.3),e.box(.46,.012,.34,.2,.83,-.12,16050380,{ry:.12}),e.lathe(.52,.82,0,[[.06,0],[.07,.07],[.03,.09],[0,.08]],7,()=>2763332),e.blade([.52,.88,0],[.35,1,.1],[0,0,1],.36,.09,16182488,5916216,{},.2)},{solid:[[-.75,0,-.375,.75,.75,.375]]}),_e("wool_bed","Shepherd's bed",[1.5,1,2.5],[["b_fir",6],["wool",10]],"You will not hear the storm.",e=>{$o(e,15262940,1.4,9071184);for(let t=0;t<20;t++)e.rock((t%4-1.5)*.33,.74,-.95+Math.floor(t/4)*.3,.2,.09,.19,t%3?15789284:14209220,{chip:.15})},{use:"bed",solid:[[-.75,0,-1.25,.75,.75,1.25]],comfort:6}),_e("bamboo_screen","Folding screen",[2,2,.5],[["log_bamboo",3],["parchment",3]],"Makes one room into two.",e=>{for(let t=0;t<4;t++){e.at(-.75+t*.5,0,0,0,t%2?.4:-.4,0),e.box(.44,1.7,.02,0,.98,0,t%2?16050900:15524036);for(let r of[-.24,.24])e.box(.05,1.95,.05,r,.98,0,9084992);for(let r of[.12,.98,1.86])e.box(.48,.05,.05,0,r,0,9084992);e.blade([.05,.4,-.02],[.2,1,0],[1,0,0],.9,.05,4872752,6978112),e.pop()}},{solid:[[-1,0,-.125,1,2,.125]]}),_e("coral_vase","Coral vase",[.5,1,.5],[["b_coral_pink",1],["clay",1]],"A garden that needs no watering.",e=>{e.lathe(0,0,0,[[.13,0],[.2,.18],[.12,.34],[.16,.4],[0,.36]],9,(t,r)=>r%3?3836564:15257768);for(let t=0;t<7;t++){let r=t*.9;e.tube([[0,.36,0],[Math.cos(r)*.12,.6,Math.sin(r)*.05],[Math.cos(r)*.24,.72+t%3*.08,Math.sin(r)*.1]],a=>[.028-a*.007,.028-a*.007],5,()=>t%2?15760020:16095812)}},{solid:[[-.25,0,-.25,.25,.5,.25]],free:!0,comfort:1}),_e("petrified_table","Stone-tree table",[1.5,1,1.5],[["b_petrified",5]],"Four hundred rings, and one for your cup.",e=>{e.lathe(0,0,0,[[.34,0],[.24,.3],[.26,.7],[0,.7]],9,(t,r)=>r%2?10509380:8669240),e.lathe(0,.72,0,[[.7,0],[.73,.06],[.7,.13],[0,.13]],14,(t,r)=>t>1?[14723208,13666416,15253664][r%3]:9062972);for(let[t,r]of[[.52,12085844],[.36,15784128],[.2,10149068]])e.lathe(0,.85,0,[[t,0],[0,.006+(.6-t)*.01]],12,()=>r)},{solid:[[-.75,.75,-.75,.75,1,.75]],comfort:3}),_e("crate","Crate",[1,1,1],[["b_wood",3]],"Holds 10 stacks. Stacks well.",e=>{Xe(e,0,.5,0,.9,.9,.9,4,10119738);for(let t of[-1,1])for(let r of[-1,1])e.box(.12,1,.12,t*.45,.5,r*.45,6963236),e.box(1,.12,.12,0,.5+t*.45,r*.45,6963236),e.box(.12,.12,1,r*.45,.5+t*.45,0,6963236)},{use:"chest",slots:10,comfort:0}),_e("weapon_rack","Weapon rack",[1.5,1.75,.5],[["b_wood",4],["iron_ingot",1]],"Holds 6 weapons where you can admire them.",e=>{for(let t of[-.65,.65])e.box(.12,1.6,.3,t,.8,.05,6963236);for(let t of[.45,1.25])e.box(1.3,.1,.14,0,t,0,9067054);for(let t=0;t<4;t++){let r=-.45+t*.3;e.box(.05,1.3,.05,r,.8,-.1,5913124),e.spike([r,1.45,-.1],[0,1,0],.26,.12,[10528948,14187076,4897023,11559167][t],16777215,{glow:t>1?.5:0})}},{use:"chest",slots:6});var yt=(e,t,r,a,i,o,s,n={})=>St(e,t,"Lighting",r,a,s,{desc:i,light:o,use:"light",solid:[],...n});yt("torch","Standing torch",[.25,.75,.25],[["torch",1]],"Keeps the dark, and what lives in it, back.",[16754768,22,.8],e=>{e.box(.07,.6,.07,0,.3,0,8014888),e.box(.12,.12,.12,0,.6,0,4861988),Mt(e,0,.66,0,.32)},{free:!0}),yt("lantern","Hung lantern",[.5,.5,.5],[["lantern",1]],"Steady light.",[16760944,34,.4],e=>Fa(e,0,.02,0,.26),{free:!0}),yt("crystal_lantern","Crystal lantern",[.5,.5,.5],[["crystal_lantern",1]],"Cold clear light.",[8444159,48,.4],e=>Fa(e,0,.02,0,.28,7395583,5921402),{free:!0}),yt("wax_candle","Beeswax candle",[.25,.5,.25],[["beeswax",1],["fiber",1]],"One small flame that smells of summer.",[16764800,11,.4],e=>{e.lathe(0,0,0,[[.11,0],[.12,.03],[.05,.04]],8,()=>X),e.lathe(0,.03,0,[[.05,0],[.055,.2],[0,.22]],7,()=>15780984),Mt(e,0,.25,0,.13,16756800)},{free:!0,station:"hand"}),yt("paper_lantern","Paper lantern",[.75,.75,.75],[["parchment",2],["beeswax",1],["stick",2]],"Hangs or stands, and glows right through.",[16765072,26,.4],e=>{e.lathe(0,.04,0,[[.14,0],[.27,.12],[.31,.29],[.27,.46],[.14,.58],[0,.58]],10,(t,r)=>(t+r)%4?16312520:15243850,{glow:.8});for(let t of[.03,.62])e.lathe(0,t,0,[[.16,0],[.16,.04],[0,.04]],9,()=>5913124);e.box(.03,.12,.03,0,.7,0,5913124)},{free:!0}),yt("salt_lamp","Salt lamp",[.5,.75,.5],[["b_rocksalt",1],["torch",1]],"A block of the flats with a sunset inside.",[16752760,20,.35],e=>{e.box(.42,.1,.42,0,.05,0,5913124),e.rock(0,.36,0,.21,.3,.19,16751216,{glow:.9,chip:.3})},{free:!0}),yt("opal_lamp","Opal lamp",[.75,2.5,.75],[["opal",2],["b_petrified",2]],"The colour depends on where you stand.",[10551272,38,2.1],e=>{e.lathe(0,0,0,[[.32,0],[.3,.16],[.17,.26],[.13,1.6],[.24,1.76],[0,1.76]],8,(t,r)=>r%2?11561548:9062972),e.crystal([0,1.74,0],[0,1,0],.6,.17,12382436,{glow:1.5});for(let t=0;t<4;t++)e.crystal([Math.cos(t*1.57)*.14,1.74,Math.sin(t*1.57)*.14],[Math.cos(t*1.57)*.6,1,Math.sin(t*1.57)*.6],.32,.08,16756944,{glow:1.1})},{solid:[[-.125,0,-.125,.125,2,.125]]}),yt("aurora_brazier","Aurora brazier",[1,1.5,1],[["resin",4],["iron_ingot",2]],"Burns green, and what hunts at night dislikes it.",[7012292,42,1.3],e=>{for(let t=0;t<3;t++){let r=t*2.094;e.tube([[Math.cos(r)*.42,0,Math.sin(r)*.42],[Math.cos(r)*.2,.8,Math.sin(r)*.2]],()=>[.045,.045],5,()=>oe)}e.lathe(0,.72,0,[[.16,0],[.42,.24],[.44,.32],[.34,.28],[0,.2]],10,()=>oe);for(let[t,r,a]of[[0,0,.62],[.13,.08,.42],[-.12,-.06,.46]])Mt(e,t,.92,r,a,5308344)},{solid:[[-.25,0,-.25,.25,1,.25]]}),yt("lamppost","Lamp post",[.5,3,.5],[["iron_ingot",2],["glowdust",2]],"Marks the way home.",[16760944,36,2.7],e=>{e.lathe(0,0,0,[[.2,0],[.2,.2],[.09,.3],[.07,2.3],[.13,2.4]],7,()=>oe),Fa(e,0,2.4,0,.34)},{solid:[[-.125,0,-.125,.125,2.5,.125]]}),yt("candles","Candelabra",[.5,1,.5],[["wool",1],["bronze_ingot",1]],"Three small flames.",[16763008,12,.9],e=>{e.lathe(0,0,0,[[.15,0],[.04,.08],[.03,.5]],7,()=>X);for(let t of[-.18,0,.18])e.box(.05,.2,.05,t,.66+(t?0:.08),0,16051416),Mt(e,t,.76+(t?0:.08),0,.15,16752688);e.box(.44,.04,.04,0,.52,0,X)},{free:!0}),yt("crystal_spire","Crystal spire",[1,2.5,1],[["b_stone",4],["crystal_shard",4]],"Marks a place as yours. Hostile things will not appear near it.",[6342911,40,2],e=>{e.box(.9,.3,.9,0,.15,0,we),e.box(.6,1,.6,0,.8,0,G(we,.95)),e.box(.8,.2,.8,0,1.4,0,G(we,1.15)),e.crystal([0,1.5,0],[0,1,0],1,.2,5294335),e.crystal([.2,1.5,.1],[.3,1,0],.5,.1,7397631),e.crystal([-.2,1.5,0],[-.35,1,.1],.55,.1,9466111),ct(e,0,1.4,-.42,.8,16)},{solid:[[-.5,0,-.5,.5,1.5,.5]],station:"forge"});var It=(e,t,r,a,i,o,s={})=>St(e,t,"Survival",r,a,o,{desc:i,...s});It("cookpot","Cooking pot",[1,1.25,1],[["iron_ingot",3],["stick",4],["cobble",4]],"Stews, soups and feasts.",e=>{for(let t=0;t<8;t++){let r=t*.785;e.rock(Math.cos(r)*.4,.07,Math.sin(r)*.4,.12,.1,.12,we)}Mt(e,0,.08,0,.3);for(let t of[-.45,.45])e.box(.07,1.2,.07,t,.6,0,8014888);e.box(1.05,.07,.07,0,1.18,0,8014888),e.lathe(0,.42,0,[[.14,0],[.32,.12],[.33,.36],[.36,.4],[.28,.38],[0,.34]],10,t=>t>3?13138490:3421244)},{use:"station",stationId:"cookpot",station:"anvil",light:[16751168,16,.5],solid:[[-.5,0,-.5,.5,.75,.5]]}),It("well","Stone well",[1.5,2.25,1.5],[["cobble",16],["b_wood",4],["rope",1]],"Drink, and fill skins. Waters plots within six metres.",e=>{for(let t=0;t<12;t++){let r=t*.5236;for(let a=0;a<3;a++)e.box(.36,.26,.24,Math.cos(r+a*.26)*.6,.14+a*.27,Math.sin(r+a*.26)*.6,G(we,.85+e.r()*.28),{ry:-r-a*.26+1.571})}e.lathe(0,.6,0,[[.5,0],[0,.01]],10,()=>3838152,{glow:.3});for(let t of[-.62,.62])e.box(.12,1.3,.12,t,1.4,0,8014888);for(let t of[-1,1])e.box(1.6,.07,.85,0,2.05,t*.34,10107446,{rx:t*.7});e.tube([[-.6,1.55,0],[.6,1.55,0]],()=>[.06,.06],6,()=>9067054),e.lathe(.1,1.02,0,[[.1,0],[.14,.22]],7,()=>9067054)},{use:"cauldron",solid:[[-.75,0,-.75,.75,.75,.75]]}),It("plot","Planting bed",[1,.25,1],[["dirt",2],["stick",2]],"Rich soil for one crop. Use a seed on it, then water.",e=>{e.box(.9,.16,.9,0,.09,0,4861984);for(let t=0;t<3;t++)e.box(.84,.08,.16,0,.19,-.28+t*.28,5913126);for(let t of[-1,1])e.box(1,.2,.07,0,.1,t*.46,9067054),e.box(.07,.2,1,t*.46,.1,0,9067054)},{use:"plot",station:"hand"}),It("tilled","Farmland",[1,.25,1],[],"Soil turned with a hoe. Use a seed on it, then water.",e=>{for(let t=0;t<4;t++){let r=-.375+t*.25;e.tube([[-.49,.03,r],[0,.05,r],[.49,.03,r]],()=>[.095,.11],5,(a,i)=>G(5913126,.82+i%3*.14))}},{use:"plot",station:"hand",solid:[],tilled:!0,hp:40}),It("beehive","Bee skep",[.75,1.25,.75],[["fiber",10],["flower",4],["b_wood",2]],"Honeycomb every day, more with flowers close by.",e=>{ea(e,.6,.4,.6,.08,8014888),e.box(.66,.07,.66,0,.42,0,9067054),e.lathe(0,.46,0,[[.3,0],[.33,.12],[.31,.3],[.22,.5],[.08,.62],[0,.64]],10,t=>t%2?14198864:12619840),e.box(.12,.1,.04,0,.53,-.32,2759184)},{use:"machine"}),It("snare","Snare",[.75,.25,.75],[["rope",1],["stick",2]],"Holds a small animal that wanders in.",e=>{e.ring(0,.06,0,.26,.02,12095578,{axis:"y"}),e.tube([[.3,0,0],[.32,.4,0],[.1,.55,0]],()=>[.025,.025],4,()=>8014888)},{use:"trap",solid:[],station:"hand"}),It("beartrap","Jaw trap",[.75,.25,.75],[["iron_ingot",3],["spring",1]],"Bites whatever steps in it, once. Reset it by hand.",e=>{for(let t=0;t<14;t++){let r=t*.449;e.spike([Math.cos(r)*.3,.06,Math.sin(r)*.3],[Math.cos(r)*.4,1,Math.sin(r)*.4],.16,.08,10133674,14212324)}e.ring(0,.05,0,.3,.035,6971480,{axis:"y"}),e.box(.6,.03,.07,0,.03,0,6971480),e.box(.16,.03,.16,0,.05,0,9067060)},{use:"trap",solid:[],station:"anvil"}),It("spikes","Sharpened stakes",[2,1,.75],[["log_any",2]],"Hurts anything that pushes through.",e=>{for(let t=0;t<7;t++)e.tube([[-.84+t*.28,0,.24],[-.84+t*.28,.8,-.24],[-.84+t*.28,1.05,-.4]],r=>[r===2?.004:.075,r===2?.004:.075],6,r=>r?14200960:8014888);e.box(1.96,.1,.1,0,.4,.05,5913124)},{use:"trap",solid:[[-1,0,-.125,1,.75,.125]]}),It("smoker","Drying rack",[1.5,1.75,.75],[["stick",6],["rope",1]],"Turns raw hide into leather while you are away.",e=>{for(let t of[-.65,.65])for(let r of[-1,1])e.box(.07,1.75,.07,t,.85,r*.18,8014888,{rx:r*-.2});for(let t of[1.6,1])e.box(1.45,.06,.06,0,t,0,9067054);e.box(.5,.7,.03,-.3,1.22,0,11041364),e.box(.42,.55,.03,.32,1.3,0,9062948)},{use:"machine",station:"hand"}),It("straw_target","Straw target",[1,1.75,.5],[["fiber",8],["stick",3]],"Practise. It keeps count.",e=>{for(let t of[-.3,.3])e.box(.08,1.7,.08,t,.82,.12,8014888,{rx:.1});e.at(0,1.1,0,-1.571,0,0);for(let[t,r,a]of[[.48,14202976,0],[.36,13122106,.02],[.24,15788248,.04],[.11,13122106,.06]])e.lathe(0,a,0,[[t,-.08],[t,.03],[0,.03]],12,()=>r);e.pop()},{use:"sign"});zs(St),sn(St,Tr),un(St);var hr=(e,t,r,a,i,o,s={})=>St(e,t,"Machines",r,a,o,{desc:i,use:"machine",station:"forge",...s}),nd=(e,t,r)=>{e.lathe(0,0,0,[[.55,0],[.55,.14],[.44,.22]],9,()=>oe),e.lathe(0,.22,0,[[.36,0],[.38,r*.5],[.32,r*.8],[.12,r]],10,()=>t,{glow:.9});for(let a=0;a<4;a++)e.box(.09,r*.95,.09,Math.cos(a*1.571+.785)*.44,.2+r*.45,Math.sin(a*1.571+.785)*.44,X);e.ring(0,.22+r*.55,0,.45,.04,X,{axis:"y"}),e.ring(0,.24,0,.47,.05,X,{axis:"y"})};hr("condenser","Aether condenser",[1.25,2,1.25],[["bronze_ingot",4],["glass",4],["aether_cell",1]],"Draws charge out of the air, faster near wells. Powers machines within 14 m.",e=>{nd(e,6979839,1.4),e.tube([[.4,.3,.3],[.62,.6,.35],[.6,1.4,.3],[.3,1.75,.15],[0,1.7,0]],()=>[.08,.08],6,t=>t%2?3828432:oe),e.crystal([0,.5,0],[0,1,0],.8,.13,11563263)},{light:[8425727,18,1.2]}),hr("quarry","Quarry engine",[1.5,2.25,1.5],[["steel_ingot",4],["gear",6],["aether_cell",1],["drill_bronze",1]],"With charge, bores stone and ore out of the ground beneath it into its hold.",e=>{e.box(1.4,.24,1.4,0,.5,0,oe),ea(e,1.4,.5,1.4,.16,8014888),e.lathe(0,.62,0,[[.45,0],[.5,.3],[.45,.8],[.3,.95]],10,t=>t%2?X:G(X,.8)),e.lathe(0,0,0,[[0,0],[.12,.1],[.08,.14],[.2,.26],[.14,.3],[.28,.44]],8,()=>10134708),e.ring(.6,1.1,0,.3,.05,X,{axis:"x"});for(let t=0;t<8;t++)e.box(.06,.1,.1,.6,1.1+Math.cos(t*.785)*.37,Math.sin(t*.785)*.37,X,{rx:t*.785});wt(e,0,1.75,0,.4,5298431)},{slots:16}),hr("harvester","Harvest totem",[1,2.25,1],[["heartwood",4],["bronze_ingot",2],["aether_cell",1]],"With charge, gathers and replants ripe crops within eight metres.",e=>{e.box(.7,.3,.7,0,.15,0,we);for(let t=0;t<3;t++){e.box(.56-t*.05,.52,.56-t*.05,0,.56+t*.52,0,[8014378,5929524,9067060][t],{top:.9});for(let r of[-.12,.12])e.eye([r,.62+t*.52,-.29+t*.03],[0,0,-1],.06,10551136,1.4)}for(let t=0;t<6;t++)e.blade([0,2.05,0],[Math.cos(t*1.05),.7,Math.sin(t*1.05)],[-Math.sin(t*1.05),0,Math.cos(t*1.05)],.55,.2,4885040,10539088);wt(e,0,2.2,0,.26,9502544)},{slots:16}),hr("smelter","Self-feeding smelter",[1.5,2,1.5],[["b_stone",8],["ember_core",2],["gear",4],["aether_cell",1]],"With charge, smelts whatever ore you leave inside.",e=>{dt(e,0,.6,0,1.4,1.2,1.3,5919840),e.lathe(0,1.2,0,[[.5,0],[.6,.3],[.3,.6],[.26,.8]],9,()=>X),e.box(.6,.5,.1,0,.5,-.68,1707532),Mt(e,0,.3,-.7,.4,16738848);for(let t of[-.5,.5])wt(e,t,1,-.68,.22,16747056)},{slots:12,light:[16744496,20,.7]}),hr("waystone","Waystone",[1,3,.75],[["runestone",6],["aether_cell",1],["silver_ingot",2]],"Step from this stone to any other you have raised.",e=>{e.box(.95,.24,.7,0,.12,0,we),e.tube([[0,.2,0],[.03,1.2,0],[-.02,2.2,0],[.04,2.9,0]],t=>[[.4,.24],[.36,.22],[.3,.18],[.1,.07]][t],6,t=>G(5922936,.9+t*.08),{up:[0,0,1]});for(let t=0;t<5;t++)e.box(.16,.16,.03,0,.6+t*.38,-.24+t*.02,5300479,{glow:1.5,rz:.785});wt(e,0,3.05,0,.3,6349055)},{use:"waystone",light:[6347007,20,1.6],solid:[[-.375,0,-.25,.375,2.75,.25]]}),hr("levcore","Levitation core",[1,1,1],[["aether_ingot",1],["wyrm_pearl",0],["aether_cell",2],["storm_feather",2]],"Hangs in open air and lets you build out from it: the seed of an island.",e=>{e.crystal([0,.5,0],[0,1,0],.46,.2,7389439,{glow:1.6}),e.crystal([0,.5,0],[0,-1,0],.46,.2,7389439,{glow:1.6}),e.ring(0,.5,0,.42,.05,X,{axis:"y"}),e.ring(0,.5,0,.42,.05,X,{axis:"x"}),e.ring(0,.5,0,.42,.05,oe,{axis:"z"})},{floats:!0,light:[7389439,20,.5],station:"altar",use:"none"}),hr("stormspire","Storm spire",[1,3,1],[["steel_ingot",4],["storm_feather",2],["aether_cell",1]],"With charge, strikes hostile creatures within twelve metres.",e=>{e.box(.9,.3,.9,0,.15,0,we),e.lathe(0,.3,0,[[.3,0],[.12,.5],[.08,2],[0,2.6]],7,()=>oe);for(let t=0;t<4;t++)e.ring(0,.9+t*.4,0,.32-t*.05,.035,t%2?X:8429823,{axis:"y",glow:t%2?0:1.2});wt(e,0,2.6,0,.42,9482495)},{light:[9480447,16,2.4]}),hr("growlamp","Dawn lamp",[.75,2,.75],[["bronze_ingot",2],["glowdust",4],["lens",1]],"Crops within six metres grow by night as well as day.",e=>{e.lathe(0,0,0,[[.24,0],[.08,.12],[.06,1.4]],7,()=>X),e.lathe(0,1.35,0,[[.34,.1],[.3,.3],[.1,.42]],9,()=>X),e.rock(0,1.42,0,.18,.18,.18,16771216,{glow:1.8})},{light:[16771232,30,1.4],solid:[[-.125,0,-.125,.125,1.75,.125]]}),gl.get("levcore").cost.splice(1,1);var ta=[],ip={log_any:{name:"Any log",members:Tr.map(e=>`log_${e[0]}`),icon:"log_oak"},plank_any:{name:"Any planks",members:Tr.map(e=>e[5]),icon:"b_wood"},fuel_any:{name:"Any fuel",members:["charcoal","coal",...Tr.map(e=>`log_${e[0]}`)],icon:"coal"},stone_any:{name:"Any stone",members:["cobble","mossy_cobble","basalt","marble","b_sandstone","b_stone","b_sand_brick","b_clay_brick","b_brick","b_cut_stone","b_cut_basalt","b_cut_marble","runestone"],icon:"cobble"},metal_any:{name:"Any metal bar",members:["copper_ingot","tin_ingot","bronze_ingot","iron_ingot","silver_ingot","steel_ingot","gold_ingot"],icon:"copper_ingot"}};var _=(e,t,r,a,i=1.5,o="")=>{let s=Ni.get(e);if(!s)throw Error("recipe for unknown item "+e);ta.push({id:`${e}@${r}${o}`,out:e,n:t,cost:Object.entries(a),station:r,time:i,cat:s.cat})};_("stick",4,"hand",{log_any:1},.6),_("rope",1,"hand",{fiber:4},.8),_("torch",2,"hand",{stick:1,fiber:1,fuel_any:1},.8),_("torch",2,"hand",{stick:1,slime:1},.8,"b"),_("flint",1,"hand",{cobble:3},.8),_("bandage",2,"hand",{cloth:1,moss:1},1),_("bandage",1,"hand",{fiber:6,moss:1},1,"b"),_("trail_mix",1,"hand",{berries:2,sunroot:1},1),_("seeds_wheat",1,"hand",{wheat:1},.5),_("seeds_sunroot",1,"hand",{sunroot:1},.5),_("seeds_moonmelon",2,"hand",{moonmelon:1},.5),_("seeds_emberpepper",2,"hand",{emberpepper:1},.5),_("spores_glowcap",2,"hand",{glowcap:1},.5),_("seeds_aether",2,"hand",{aether_fruit:1},.5),_("seeds_flax",2,"hand",{fiber:3,flower:1},.5),_("arrow",6,"hand",{stick:2,flint:1,leaves:1},1),_("arrow",12,"workbench",{stick:3,flint:1,feather:2},1,"f"),_("feather",3,"hand",{storm_feather:1},.5),_("whistle",1,"hand",{bone:2,fiber:2}),_("b_thatch",4,"hand",{fiber:6,leaves:4},.8),_("b_leaf",4,"hand",{leaves:6,stick:2},.8),_("b_turf",2,"hand",{dirt:2,seeds_wheat:1},.8),_("b_blossomleaf",4,"hand",{leaves:4,flower:2},.8);for(let[e,,,,,t]of Tr)_(t,2,"workbench",{[`log_${e}`]:1},.8),_(t,3,"sawmill",{[`log_${e}`]:1},.5);_("b_enchanted",4,"forge",{plank_any:4,aether_dust:1,heartwood:1}),_("stick",6,"sawmill",{log_any:1},.4),_("parchment",2,"workbench",{hide:1,ash:1}),_("parchment",1,"workbench",{fiber:5},1.5,"b");var Sr=(e,t,r=1,a=3)=>_(e,r,"furnace",{...t,fuel_any:1},a);for(let e of["copper","tin","iron","silver","gold"])Sr(`${e}_ingot`,{[`${e}_ore`]:2});Sr("bronze_ingot",{copper_ingot:2,tin_ingot:1},3),Sr("steel_ingot",{iron_ingot:2,charcoal:2},1,4),Sr("charcoal",{log_any:3},3),Sr("glass",{sand:2},2),Sr("brick_clay",{clay:2},2),Sr("b_stone",{cobble:2},2,2),_("aether_ingot",1,"forge",{aether_ore:2,ember_core:1,crystal_shard:2},6),_("aether_ingot",1,"altar",{aether_ore:2,aether_dust:3},4),_("b_glow",1,"furnace",{glowdust:3,sand:1,fuel_any:1}),_("b_brick",4,"furnace",{brick_clay:3,aether_dust:1,fuel_any:1}),_("b_crystal",1,"workbench",{crystal_shard:4}),_("b_amethyst",1,"workbench",{amethyst_shard:4}),_("b_ruby",1,"workbench",{ruby_shard:4}),_("b_gold",1,"anvil",{gold_ingot:3}),_("b_copper",1,"anvil",{copper_ingot:3}),_("b_lavaglass",1,"forge",{ember_core:1,glass:2}),_("quill_arrow",10,"workbench",{quill:2,stick:3,feather:1},1),_("aurora_arrow",8,"alchemy",{arrow:8,resin:1}),_("field_notes",1,"workbench",{quill:1,parchment:2},1.5,"q"),_("potion_feather",1,"alchemy",{glasswing:2,waterskin:1,glass:1},2.5,"g"),_("lens",1,"workbench",{glasswing:4,opal:1},2,"g"),_("cloak_glass",1,"loom",{glasswing:8,silkcloth:2,resin:1}),_("cloak_snow",1,"loom",{wool:10,leather:2,horn:1}),_("ring_opal",1,"anvil",{opal:2,gold_ingot:1}),_("repair_kit",2,"workbench",{beeswax:2,resin:1,rope:1},1.5,"w"),_("torch",4,"hand",{stick:2,resin:1},.8,"r"),_("torch",3,"hand",{stick:1,beeswax:1,fiber:1},.8,"w"),_("crystal_lantern",1,"workbench",{resin:3,glasswing:2,copper_ingot:1},2,"r"),_("parchment",3,"workbench",{log_paper:1},1,"p"),_("stick",6,"hand",{log_bamboo:1},.5,"b"),_("salt",2,"campfire",{waterskin:1,sand:2},3),_("dye_white",2,"alchemy",{salt:1,bone:1}),_("dye_black",2,"alchemy",{charcoal:1,slime:1}),_("dye_green",2,"alchemy",{leaves:4,moss:1}),_("dye_teal",2,"hand",{dye_blue:1,dye_green:1},.6),_("dye_orange",2,"hand",{dye_red:1,dye_gold:1},.6),_("dye_pink",2,"hand",{dye_red:1,dye_white:1},.6),_("dye_pink",2,"alchemy",{heather:2},1.5,"h"),_("dye_blue",2,"alchemy",{frostberry:3},1.5,"f"),_("b_wool_white",2,"loom",{wool:2},1);for(let[e]of Yo)e!=="white"&&_(`b_wool_${e}`,4,"loom",{b_wool_white:4,...e==="grey"?{ash:2}:e==="brown"?{clay:2}:{[`dye_${e}`]:1}},1);for(let[e]of Ko)_(`b_tile_${e}`,4,"furnace",{brick_clay:2,[`dye_${e}`]:1,fuel_any:1},2);_("b_sandstone",2,"workbench",{sand:4,clay:1},1),_("b_sand_brick",4,"workbench",{b_sandstone:4},1),_("b_cut_stone",4,"workbench",{cobble:4},1),_("b_cut_marble",4,"workbench",{marble:4},1),_("b_cut_basalt",4,"workbench",{basalt:4},1),_("b_cut_obsidian",4,"anvil",{obsidian:4},1.5),_("b_moss_brick",4,"workbench",{mossy_cobble:4},1),_("b_salt_brick",4,"workbench",{salt:4,clay:1},1),_("b_clay_brick",4,"workbench",{brick_clay:3,clay:1},1),_("b_rocksalt",1,"workbench",{salt:4},1),_("salt",4,"hand",{b_rocksalt:1},.6,"k"),_("b_opal",1,"workbench",{opal:3}),_("b_resin",1,"workbench",{resin:2,glass:1}),_("b_bambooleaf",4,"hand",{leaves:4,stick:1},.8,"b"),_("b_heather",3,"hand",{heather:4},.8),_("b_petrified",2,"altar",{log_any:2,aether_dust:1},2),_("dye_pink",1,"alchemy",{b_coral_pink:1},1,"c"),_("dye_orange",1,"alchemy",{b_coral_orange:1},1,"c"),_("dye_blue",1,"alchemy",{b_coral_blue:1},1,"c"),_("nails",12,"anvil",{iron_ingot:1}),_("nails",8,"anvil",{copper_ingot:1},1.5,"c"),_("gear",2,"anvil",{bronze_ingot:1}),_("spring",2,"anvil",{steel_ingot:1}),_("lens",1,"forge",{crystal_shard:2,glass:2,bronze_ingot:1}),_("aether_cell",1,"forge",{crystal_shard:3,aether_dust:4,bronze_ingot:2,glass:1},3),_("repair_kit",2,"anvil",{iron_ingot:1,leather:1,rope:1}),_("repair_kit",1,"workbench",{copper_ingot:1,rope:1,flint:2},1.5,"b"),_("cloth",1,"loom",{fiber:5}),_("cloth",2,"loom",{wool:2},1.5,"w"),_("silkcloth",1,"loom",{silk:4}),_("leather",1,"workbench",{hide:1,ash:1}),_("leather",1,"campfire",{hide:2},4),_("leather",2,"workbench",{scaled_hide:1,ash:1},1.5,"s"),_("hide",1,"hand",{pelt:1},.6),_("rope",2,"loom",{fiber:5},.8),_("membrane",1,"loom",{silkcloth:1,slime:3,storm_feather:1});var ye=(e,t,r,a=1,i=3)=>_(e,a,t,r,i);ye("cooked_meat","campfire",{raw_meat:1}),ye("cooked_fish","campfire",{raw_fish:1}),ye("roast_root","campfire",{sunroot:1}),ye("waterskin","campfire",{snow:3}),ye("waterskin","campfire",{ice:1},1,3),ta[ta.length-1].id+="i",ye("bread","campfire",{wheat:3}),ye("mushroom_soup","cookpot",{glowcap:3,waterskin:1}),ye("hearty_stew","cookpot",{raw_meat:1,sunroot:2,glowcap:1,waterskin:1}),ye("berry_pie","cookpot",{berries:4,wheat:2,honeycomb:1}),ye("fish_chowder","cookpot",{raw_fish:2,sunroot:1,waterskin:1}),ye("ember_curry","cookpot",{emberpepper:2,raw_meat:1,sunroot:1}),ye("moon_sorbet","cookpot",{moonmelon:2,snow:2}),ye("hunters_feast","cookpot",{raw_meat:3,emberpepper:1,redcap:1,honeycomb:1,bread:1},1,5),ye("honey_cake","cookpot",{honeycomb:2,wheat:3}),ye("aether_tart","cookpot",{aether_fruit:1,wheat:2,honeycomb:1}),_("honeycomb",1,"hand",{flower:8,slime:1},2),ye("cooked_crab","campfire",{crab_meat:1}),ye("crab_bisque","cookpot",{crab_meat:2,glowcap:1,salt:1,waterskin:1}),ye("jerky","campfire",{raw_meat:2,salt:1},2),ye("salt_fish","campfire",{raw_fish:2,salt:1},2),ye("bamboo_bowl","cookpot",{bamboo_shoot:2,raw_fish:1,waterskin:1}),ye("heather_tea","campfire",{heather:2,honeycomb:1,waterskin:1}),ye("frost_tart","cookpot",{frostberry:4,wheat:2,honeycomb:1});var Ve=(e,t,r=1)=>_(e,r,"alchemy",{...t,waterskin:1,glass:1},2.5);Ve("potion_health",{redcap:2,lavender:1}),Ve("potion_greater",{redcap:3,spirit_essence:1,aether_fruit:1}),Ve("potion_aether",{aether_dust:2,glowcap:2}),Ve("antidote",{moss:3,lavender:2}),Ve("potion_swift",{sunroot:2,storm_feather:1}),Ve("potion_might",{fang:2,emberpepper:1}),Ve("potion_warm",{emberpepper:2,ember_dust:1}),Ve("potion_cool",{moonmelon:1,ice:1}),Ve("potion_nightsight",{moth_dust:1,glowcap:2}),Ve("potion_stone",{golem_heart:1,basalt:2}),Ve("potion_stone",{shell:2,basalt:3}),ta[ta.length-1].id+="b",Ve("potion_gills",{slime:2,raw_fish:2}),Ve("potion_feather",{moth_dust:1,feather:4}),Ve("potion_miner",{coal:2,chitin:2}),Ve("potion_regen",{heartwood:1,redcap:2}),_("dye_red",2,"alchemy",{redcap:1,berries:1}),_("dye_blue",2,"alchemy",{glowcap:2}),_("dye_violet",2,"alchemy",{lavender:2}),_("dye_gold",2,"alchemy",{flower:2,sunroot:1}),_("fire_arrow",8,"alchemy",{arrow:8,ember_dust:2}),_("frost_arrow",8,"alchemy",{arrow:8,frost_core:1}),_("frost_arrow",4,"alchemy",{arrow:4,ice:2,crystal_shard:1},1.5,"b"),_("storm_arrow",8,"alchemy",{arrow:8,storm_feather:1}),_("venom_arrow",8,"alchemy",{arrow:8,venom:1}),_("void_arrow",8,"alchemy",{arrow:8,void_shard:1}),_("bolt",10,"anvil",{iron_ingot:1,stick:2}),_("crystal_bolt",10,"forge",{crystal_shard:2,steel_ingot:1}),_("dirt",4,"hand",{leaves:6,moss:1},1,"c");var ld={axe:[3,2],pickaxe:[3,2],shovel:[2,2],hoe:[2,2],hammer:[5,2],saw:[3,1],sickle:[2,1],knife:[2,1],sword:[4,1],dagger:[2,1],spear:[2,3],battleaxe:[6,2],maul:[7,2],glaive:[5,3],bow:[3,3],crossbow:[5,2],throwing:[2,1]};for(let e of Zo)for(let t of[...qo.map(r=>r[0]),...fl.map(r=>r[0])]){let r=`${e.id}_${t}`;if(!Ni.has(r))continue;let[a,i]=ld[t],o=qo.some(n=>n[0]===t),s={[o&&e.id==="flint"?"cobble":o&&e.id==="copper"?"copper_ore":e.mat]:o&&e.id==="flint"?Math.min(3,a):a,[e.handle]:i};e.id==="flint"||o&&e.id==="copper"?s.fiber=2:e.handle!=="stick"&&(s.stick=1),e.id==="aether"&&(s.crystal_shard=2),(t==="bow"||t==="crossbow")&&(s.rope=1),t==="crossbow"&&(s.gear=1),_(r,t==="throwing"?8:1,o&&e.id==="copper"?"workbench":e.station,s,e.id==="flint"?1.2:2+e.lvl*.4)}bn(_),cn(_),_("wood_rod",1,"hand",{stick:3,rope:1}),_("bronze_rod",1,"anvil",{stick:3,gear:1,bronze_ingot:1,rope:1}),_("crystal_rod",1,"forge",{crystal_shard:3,silver_ingot:1,silk:2}),_("drill_bronze",1,"anvil",{bronze_ingot:6,gear:4,steel_ingot:2},4),_("drill_aether",1,"altar",{drill_bronze:1,aether_ingot:4,aether_cell:2,sentinel_core:1},6),_("chisel",1,"workbench",{copper_ingot:1,stick:1}),_("watering_can",1,"anvil",{copper_ingot:3});for(let[e,t,r]of[["ember","ruby_shard","ember_core"],["rime","frost_core","crystal_shard"],["storm","storm_feather","silver_ingot"],["grove","heartwood","amethyst_shard"],["prism","crystal_shard","prism_antler"],["gravity","golem_heart","amethyst_shard"],["dawn","spirit_essence","gold_ingot"],["void","void_shard","gold_ingot"]])_(`staff_${e}`,1,"forge",{[t]:2,[r]:1,heartwood:1,bronze_ingot:2,...t==="heartwood"?{heartwood:3}:{}},4),_(`wand_${e}`,1,"forge",{[t]:1,stick:2,gold_ingot:1},3);var hd={firebolt:{ember_dust:4},inferno:{ember_core:2},icelance:{ice:6,crystal_shard:1},icewall:{frost_core:1},chainlight:{storm_feather:1},thornfield:{thorn:4},mend:{redcap:4,spirit_essence:1},prismward:{crystal_shard:6},shardstorm:{amethyst_shard:6},graviton:{golem_heart:1},mirage:{moth_dust:4},voidstep:{spirit_essence:3},voidlance:{void_shard:3}};for(let e of Di)_(`tome_${e.id}`,1,"altar",{parchment:3,leather:1,aether_dust:3,...hd[e.id]},3);_("tome_firebolt",1,"alchemy",{parchment:3,ember_dust:4,coal:4},3),_("tome_mend",1,"alchemy",{parchment:3,redcap:4,lavender:4},3),_("sigil_forge",1,"altar",{ember_core:4,obsidian:8,gold_ingot:2},5),_("sigil_sentinel",1,"altar",{runestone:8,golem_heart:1,crystal_shard:8},5),_("sigil_wyrm",1,"altar",{storm_feather:6,silver_ingot:4,spirit_essence:2},5),_("sigil_spore",1,"altar",{spore_sac:5,heartwood:4,redcap:6},5),_("resonator",1,"forge",{silver_ingot:2,amethyst_shard:3,aether_dust:4});for(let e of pl)for(let[t,,r]of ml)_(`${e.id}_${t}`,1,e.station,{[e.mats[0]]:Math.max(1,Math.round((e.id==="ember"||e.id==="celest"?2:4)*r)),[e.mats[1]]:Math.max(1,Math.round((e.mats[1]==="ember_core"||e.mats[1]==="frost_core"?.8:2)*r))},3+e.lvl*.4);_("cloak_travel",1,"loom",{cloth:3,rope:1}),_("cloak_leaf",1,"loom",{cloth:3,leaves:12,moss:4}),_("cloak_fur",1,"loom",{pelt:5,cloth:3,gold_ingot:1}),_("cloak_silk",1,"loom",{silkcloth:4,moth_dust:3}),_("cloak_wing",1,"loom",{membrane:4,silkcloth:2,bone:4}),_("cloak_storm",1,"altar",{silkcloth:4,storm_feather:5,wyrm_pearl:1}),_("shield_wood",1,"workbench",{plank_any:5,copper_ingot:1}),_("shield_iron",1,"anvil",{iron_ingot:5,bronze_ingot:2,leather:1}),_("shield_crystal",1,"forge",{crystal_shard:8,steel_ingot:2}),_("shield_ember",1,"forge",{drake_scale:6,ember_core:1,steel_ingot:2}),_("shield_aether",1,"altar",{aether_ingot:5,gold_ingot:3,forge_heart:1});for(let[e,t]of Object.entries({ring_vigor:{silver_ingot:1,ruby_shard:1},ring_wind:{silver_ingot:1,feather:4,crystal_shard:1},ring_well:{gold_ingot:1,amethyst_shard:2,aether_dust:4},ring_quarry:{bronze_ingot:1,gold_ingot:1,coal:6},ring_edge:{steel_ingot:1,fang:6,ruby_shard:1},amulet_hearth:{bronze_ingot:1,ember_core:1},amulet_tide:{silver_ingot:1,deep_pearl:1},amulet_beast:{rope:1,fang:3,claw:3,heartwood:1},amulet_moon:{silver_ingot:1,moth_dust:3,lens:1},amulet_heart:{gold_ingot:2,golem_heart:1,spore_crown:1}}))_(e,1,e==="amulet_heart"?"altar":"forge",t);_("lantern",1,"anvil",{iron_ingot:1,glass:1,slime:1}),_("lantern",1,"workbench",{copper_ingot:2,glass:1,lantern_bulb:1},1.5,"b"),_("crystal_lantern",1,"forge",{silver_ingot:1,crystal_shard:2,glass:1}),_("compass",1,"anvil",{bronze_ingot:2,glass:1,iron_ingot:1}),_("spyglass",1,"forge",{lens:2,leather:1,bronze_ingot:1}),_("backpack",1,"workbench",{leather:6,rope:2,bronze_ingot:1}),_("saddle",1,"workbench",{leather:5,rope:2,iron_ingot:1}),_("rowboat",1,"workbench",{plank_any:8,rope:2}),_("field_notes",1,"workbench",{parchment:3,leather:1}),_("blueprint",1,"workbench",{parchment:4,dye_blue:1}),_("horn",1,"hand",{tusk:2},.6),_("bone",2,"hand",{antler:1},.6),_("flint",2,"hand",{claw:1},.6,"c"),_("fang",1,"hand",{horn:1},.6),_("ember_dust",4,"furnace",{ember_core:1,ash:2}),_("aether_dust",2,"alchemy",{lantern_bulb:1,glowdust:2}),_("obsidian",1,"forge",{basalt:4,ember_dust:2}),_("runestone",2,"forge",{cobble:6,aether_dust:1});var hl=new Map;for(let e of ta)(hl.get(e.out)??hl.set(e.out,[]).get(e.out)).push(e);var op={stone:{kind:A.ROCK,tool:"pickaxe",hard:3,tile:"stone"},brick:{kind:A.BRICK,tool:"pickaxe",hard:3.5,tile:"brick"},wood:{kind:A.PLANK,tool:"axe",hard:1.6,tile:"planks"},soil:{kind:A.PLAIN,tool:"shovel",hard:.8,tile:"dirt"},grass:{kind:A.GRASS,tool:"shovel",hard:.8,tile:"grass"},sand:{kind:A.SOFT,tool:"shovel",hard:.7,tile:"sand"},snow:{kind:A.SOFT,tool:"shovel",hard:.5,tile:"snow"},leaf:{kind:A.PLAIN,tool:"sickle",hard:.3,tile:"leaves"},gem:{kind:A.GEM,tool:"pickaxe",hard:4,tile:"gem"},metal:{kind:A.PLAIN,tool:"pickaxe",hard:4,tile:"metal"},ice:{kind:A.PLAIN,tool:"pickaxe",hard:1.6,tile:"ice"},fungus:{kind:A.PLAIN,tool:"sickle",hard:.5,tile:"cap"},cloth:{kind:A.PLAIN,tool:"none",hard:.4,tile:"cloth"}};var sp=Array.from({length:256},(e,t)=>{let r=t;for(let a=0;a<8;a++)r=r&1?3988292384^r>>>1:r>>>1;return r>>>0}),wr=Math.PI*2;function dr(e,t){if(typeof e=="number")return e;if(t<=e[0][0])return e[0][1];for(let r=1;r<e.length;r++)if(t<e[r][0]){let[a,i]=e[r-1],[o,s]=e[r];return i+(s-i)*(t-a)/(o-a)}return e[e.length-1][1]}var Jr=class{sr;a=0;b=0;l=0;p=0;h=0;constructor(e){this.sr=e}run(e,t,r){let a=Math.tan(Math.PI*Math.min(t/this.sr,.45)),i=1/r,o=1/(1+a*(a+i)),s=e-this.b,n=o*(this.a+a*s),l=this.b+a*n;return this.a=2*n-this.a,this.b=2*l-this.b,this.p=n*i,this.l=l,this.h=e-i*n-l,this}},dd=class{sr;len;r;d;constructor(e,t,r){this.sr=e,this.len=t,this.r=r,this.d=new Float32Array(Math.ceil(e*t))}near(e,t=.1){return e*(1+(this.r()*2-1)*t)}pick(e){return e[Math.floor(this.r()*e.length)]}n(){return this.r()*2-1}air(e,t,r,a){let{sr:i,d:o}=this,s=new Jr(i),n=Math.floor(t*i),l=Math.floor(e*i),h=Math.max(.001,a.up??.004),d=a.shape??2.2,c=0,u=0,f=0,m=a.q??.9,g=0;for(let b=0;b<n&&l+b<o.length;b++){let v=b/i,M=v/t;b&15||(f=dr(a.f,M),g=a.amp?dr(a.amp,M):Math.min(1,v/h)*(1-M)**d);let E=this.n();a.pink&&(c=.985*c+E*.12,u=.86*u+E*.3,E=c*1.6+u+E*.12),s.run(E,f,m),o[l+b]+=(a.type==="l"?s.l:a.type==="h"?s.h:s.p)*g*r}return this}ring(e,t,r,a,i=1.2,o=.02){let{sr:s,d:n}=this,l=Math.floor(e*s),h=Math.max(2,Math.floor(i/1e3*s)),d=new Float32Array(h*3);for(let c=0;c<d.length;c++)d[c]=(c<h?Math.sin(Math.PI*c/h):0)*.8+this.n()*Math.exp(-c/h*1.6)*.45;for(let[c,u,f]of r){let m=t*c*(1+this.n()*o);if(m>s*.44)continue;let g=f*this.near(1,.12),b=Math.exp(-1/(g*s*.3)),v=2*b*Math.cos(wr*m/s),M=u*a*Math.sin(wr*m/s)*.9,E=0,R=0,O=Math.min(n.length-l,Math.floor(g*s*2.2)+h*3);for(let P=0;P<O;P++){let U=(P<d.length?d[P]*M:0)+v*E-b*b*R;R=E,E=U,n[l+P]+=U}}return this}grains(e,t,r,a,i){let{sr:o,d:s}=this,n=i.ms??[1,5],l=i.q??2.2;for(let h=0;h<r;h++){let d=this.r()**+(i.early??1.5),c=Math.floor((e+d*t)*o),u=(n[0]+(n[1]-n[0])*this.r()**2)/1e3,f=Math.floor(u*o*3),m=i.f[0]*(i.f[1]/i.f[0])**+this.r(),g=a*(.25+this.r()**2.4)*(i.amp?dr(i.amp,d):1),b=new Jr(o);for(let v=0;v<f&&c+v<s.length;v++){let M=v/o;s[c+v]+=b.run(this.n(),m,l).p*Math.exp(-M/u)*Math.min(1,v/6)*g}}return this}thump(e,t,r,a,i){let{sr:o,d:s}=this,n=Math.floor(e*o),l=Math.floor(this.near(a,.14)*o);t=this.near(t,.13),r=this.near(r,.13),i=this.near(i,.12);let h=0;for(let d=0;d<l&&n+d<s.length;d++){let c=d/l,u=r+(t-r)*Math.exp(-c*7);h+=wr*u/o,s[n+d]+=Math.sin(h)*i*Math.min(1,d/(o*.0015))*(1-c)**2.6}return this}throat(e,t,r){let{sr:a,d:i}=this,o=Math.floor(t.dur*a),s=Math.floor(e*a),n=t.rough??.1,l=t.breath??.1,h=t.form.map(([O,P,U])=>({f:O,q:Math.max(.7,O/P),g:U,s:new Jr(a)})),d=t.amp??[[0,0],[.12,1],[.7,.8],[1,0]],c=0,u=1,f=1,m=1,g=0,b=0,v=1,M=0,E=0,R=0;for(let O=0;O<o&&s+O<i.length;O++){let P=O/o,U=O/a;O&15||(g=dr(t.f,P),t.vib&&(g*=1+Math.sin(U*wr*t.vib[0])*t.vib[1]),M+=(this.n()-M)*.05,g*=1+M*n*.5,b=dr(d,P),t.purr&&(b*=1-t.purr[1]*(.5+.5*Math.sin(U*wr*t.purr[0]+Math.sin(U*9)))),v=t.open?dr(t.open,P):1),(c+=g*f/a)>=1&&(--c,u=1+this.n()*n*.7,f=1+this.n()*n*.12,m=-m);let le=(t.sub??n*.5)*(m>0?0:1),B=c<.62?Math.sin(Math.PI*c/.62)**2*(c/.62)*2.2:0,F=(B-.42)*u*(1-le*.75);R+=(F-R)*.55;let Y=R*(1-l*.6)+this.n()*l*(.25+B*.75),ee=0;for(let se of h)ee+=se.s.run(Y,se.f*v,se.q).p*se.g;ee=Math.tanh(ee*(1+n*2.5)),E+=(ee-E)*.9,i[s+O]+=E*b*r}return this}tone(e,t,r,a,i={}){let{sr:o,d:s}=this,n=Math.floor(e*o),l=Math.floor(r*o),h=i.over??[1],d=i.up??.004,c=this.r()*.2,u=0;for(let f=0;f<l&&n+f<s.length;f++){let m=f/l,g=f/o;f&15||(u=dr(t,m)*(i.vib?1+Math.sin(g*wr*i.vib[0])*i.vib[1]:1)),c+=u/o;let b=i.amp?dr(i.amp,m):Math.min(1,g/d)*(1-m)**(i.shape??2.5),v=0;for(let M=0;M<h.length;M++)h[M]&&u*(M+1)<o*.45&&(v+=Math.sin(c*wr*(M+1))*h[M]);s[n+f]+=v*b*a}return this}warm(e){let t=this.d;for(let r=0;r<t.length;r++)t[r]=Math.tanh(t[r]*e)/Math.tanh(e);return this}low(e){let t=new Jr(this.sr),r=this.d;for(let a=0;a<r.length;a++)r[a]=t.run(r[a],e,.7).l;return this}high(e){let t=new Jr(this.sr),r=this.d;for(let a=0;a<r.length;a++)r[a]=t.run(r[a],e,.7).h;return this}echo(e,t,r=2600){let a=this.d.slice(),i=new Jr(this.sr);for(let o=0;o<a.length;o++)a[o]=i.run(a[o],r,.7).l;return e.forEach((o,s)=>{let n=Math.floor(o*this.sr),l=t*.72**s;for(let h=n;h<this.d.length;h++)this.d[h]+=a[h-n]*l}),this}wrap(e){let t=Math.floor(e*this.sr),r=this.d.length-t,a=this.d.slice(0,r);for(let i=0;i<t;i++)a[i]+=this.d[r+i];return this.d=a,this}loop(e){let t=Math.floor(e*this.sr),r=this.d.length-t,a=new Float32Array(r);a.set(this.d.subarray(0,r));for(let i=0;i<t;i++){let o=i/t;a[i]=this.d[i]*Math.sin(o*Math.PI/2)+this.d[r+i]*Math.cos(o*Math.PI/2)}return this.d=a,this}},Oi=[{id:"spore_crown",name:"The Spore Crown",title:"Mother of the Hollow Dark",like:"Sporemaw",land:"mushroom",lair:"the sunken spore hollow",scale:3,hp:2400,damage:26,armor:8,leash:60,abilities:["Spore nova \u2014 a ring of choking spores that slows everyone inside it","Raises Sporemaw children from the ground to swarm the fight","Its cap sheds a healing mist while it stands in its own spores"],weakness:"Fire. Nature barely marks it. Once hurt it mends itself, so do not let up.",phases:[{at:1,name:"Blooming",change:"Walks its hollow, spore nova on a slow beat."},{at:.6,name:"Sporing",change:"Nova beats twice as fast; children rise every few seconds."},{at:.25,name:"The Hollow Dark",change:"The hollow goes dark; only its glowing cap shows where it is."}],drops:["spore_crown","spore_sac","glowdust"],respawnDays:5,lore:"Every mushroom in the hollow is one body. She is the part that learned to walk."},{id:"cindermaw",name:"Cindermaw",title:"Alpha of the Ember Wastes",like:"Magma Hound",land:"ember",lair:"the cracked lava flats",scale:2.6,hp:1900,damage:34,armor:10,leash:70,abilities:["Lava pounce \u2014 a leaping slam that leaves a burning pool","Howl of embers \u2014 calls two Magma Hounds to the fight","Molten hide \u2014 melee hits splash fire back at the attacker"],weakness:"Frost. Fire barely marks it.",phases:[{at:1,name:"Stalking",change:"Circles its flats, pounces at range."},{at:.5,name:"Burning",change:"Hide cracks open; pools last longer, pounce chains twice."},{at:.2,name:"Last Howl",change:"One final howl \u2014 four hounds, and Cindermaw never stops charging."}],drops:["ember_core","fang","drake_scale"],respawnDays:4,lore:"The wastes have many hounds. They all walk behind one shadow."},{id:"pale_sentinel",name:"The Pale Sentinel",title:"Knight of the Drowned Gate",like:"Paleguard",land:"shadow",lair:"the drowned gate ruins",scale:2.4,hp:2100,damage:30,armor:16,leash:45,abilities:["Aegis wall \u2014 raises its shield and turns aside everything from the front","Ghost blade \u2014 a sweeping arc that passes through armour","Grave chill \u2014 the ground around it slows and numbs"],weakness:"Fire. Frost barely marks it.",phases:[{at:1,name:"On Guard",change:"Shield up, measured sweeps."},{at:.55,name:"Unguarded Grief",change:"Shield drops; swings grow wild and fast."},{at:.25,name:"The Gate Opens",change:"It plants its sword and calls the drowned \u2014 wisps rise until it falls."}],drops:["sentinel_core","void_shard","spirit_essence"],respawnDays:6,lore:"It still stands where the gate fell. It has never been told the war is over."},{id:"gemweaver",name:"The Gemweaver Matriarch",title:"Queen Under the Mountain",like:"Gemweaver",land:"crystal",lair:"the amethyst throne cavern",scale:2.8,hp:2e3,damage:28,armor:12,leash:50,abilities:["Crystal web \u2014 strands that root you where you stand","Shard brood \u2014 hatches Cave Skitters from crystal eggs","Prism hide \u2014 ranged hits split and scatter, doing little"],weakness:"Storm. Crystal barely marks it.",phases:[{at:1,name:"Weaving",change:"Webs the cavern, strikes from above."},{at:.5,name:"Brooding",change:"Eggs hatch in waves; she guards them and heals a little."},{at:.2,name:"Shattered Crown",change:"Hide cracks \u2014 prism gone, speed doubled."}],drops:["amethyst_shard","crystal_shard","chitin"],respawnDays:5,lore:"Miners hear her weaving three valleys away. The wise ones turn back."},{id:"briarheart",name:"The Briarheart Ancient",title:"The Rose That Walks",like:"Briarheart",land:"jungle",lair:"the sunken rose grove",scale:3,hp:2600,damage:24,armor:14,leash:55,abilities:["Root snare \u2014 the grove itself grabs ankles","Thorn volley \u2014 a storm of rose thorns","Heartbloom \u2014 roses open on its chest and mend it while they bloom"],weakness:"Fire. Nature barely marks it. Once hurt it mends itself, so do not let up.",phases:[{at:1,name:"Rooted Calm",change:"Slow, heavy swipes; snares on a beat."},{at:.6,name:"Full Bloom",change:"Heartbloom opens; thorn volleys between heals."},{at:.25,name:"Wildwood",change:"Roots everywhere; it stops healing and simply does not stop."}],drops:["heartwood","thorn","flower"],respawnDays:5,lore:"Cut one rose in its grove a hundred years ago, and it stood up."},{id:"rimeheart",name:"The Rimeheart Colossus",title:"Winter Standing Up",like:"Rimeheart",land:"frozen",lair:"the white silence glacier",scale:3.2,hp:2800,damage:32,armor:18,leash:65,abilities:["Glacier slam \u2014 the ground erupts in ice spikes in a wide ring","Rime armour \u2014 grows a shell of ice that must be broken before it can be hurt","Whiteout \u2014 summons a blizzard that hides it and slows everyone"],weakness:"Fire. Frost barely marks it.",phases:[{at:1,name:"Still Winter",change:"Armour up; slow, enormous slams."},{at:.5,name:"Cracking Ice",change:"Armour regrows faster; whiteouts between slams."},{at:.2,name:"Avalanche",change:"No more armour \u2014 it trades defence for a storm of slams."}],drops:["frost_core","ice","crystal_shard"],respawnDays:6,lore:"Travellers mistake it for a mountain. Once. The mountain opens its eyes."},{id:"veilmoth",name:"The Veilmoth Queen",title:"She Who Eats the Moonlight",like:"Veilmoth",land:"dream",lair:"the moonmoth boughs",scale:2.5,hp:1700,damage:22,armor:6,leash:80,abilities:["Veil swarm \u2014 a living cloud of moths that blinds and bites","Moonfall dust \u2014 falling scales that put the unwary to sleep","Phase wings \u2014 blinks behind whoever hurt her most"],weakness:"Arcane. Void barely marks it.",phases:[{at:1,name:"Drifting",change:"Circles high, dust falling in slow veils."},{at:.55,name:"Swarming",change:"The swarm thickens; she blinks often."},{at:.25,name:"Eclipse",change:"Wings blot the moon; dust everywhere, swarm enraged."}],drops:["moth_dust","void_shard","spirit_essence"],respawnDays:4,lore:"Sailors steer by her wings on moonless nights, and pray she is not hungry."},{id:"forgeheart",name:"The Forgeheart",title:"The Volcano That Breathes",like:"Cinderback Drake",land:"ember",lair:"the caldera of the first forge",scale:3.4,hp:3200,damage:38,armor:20,leash:75,abilities:["Caldera breath \u2014 a river of fire across the caldera floor","Forge quake \u2014 stomps that crack the ground into lava fissures","Slag hide \u2014 wounds seal with fresh rock unless it is kept burning-hot or frozen"],weakness:"Frost. Fire barely marks it.",phases:[{at:1,name:"Banked Coals",change:"Slow breaths, heavy stomps."},{at:.55,name:"The Forge Opens",change:"Breath widens; fissures stay open."},{at:.25,name:"First Fire",change:"The caldera itself erupts on a timer \u2014 nowhere is safe for long."}],drops:["forge_heart","ember_core","obsidian"],respawnDays:7,lore:"The first smiths did not build their forge here. They found it breathing, and built around it."},{id:"aether_sentinel",name:"The Aether Sentinel",title:"Keeper of the High Rings",like:"Runestone Golem",land:"celest",lair:"the high ring sanctum",scale:2.7,hp:2300,damage:27,armor:15,leash:60,abilities:["Ring verdict \u2014 its rings spin up and loose a beam that must be dodged, not blocked","Shard guard \u2014 orbiting crystal shards that punish anyone who closes in carelessly","Gravity well \u2014 pulls everyone toward it, then lets go all at once"],weakness:"None. Bring the strongest weapon you have.",phases:[{at:1,name:"Watching",change:"Measured beams, shards in a slow orbit."},{at:.5,name:"Judging",change:"Gravity wells between beams; shards speed up."},{at:.2,name:"The Verdict",change:"Rings never stop spinning; beams chain."}],drops:["sentinel_core","aether_cell","lens"],respawnDays:6,lore:"It was built to guard the sky road. The road is gone. It guards the memory of it."},{id:"storm_wyrm",name:"The Storm Wyrm",title:"The River in the Sky",like:"Deepsong Leviathan",land:"storm",lair:"the waterfall isles",scale:3,hp:2500,damage:30,armor:9,leash:90,abilities:["Sky river \u2014 dives through its waterfalls and strikes from the spray","Storm call \u2014 lightning walks the isles where it points","Coil crush \u2014 wraps an isle and squeezes; the isle, not you, takes it \u2014 until it breaks"],weakness:"None. Bring the strongest weapon you have.",phases:[{at:1,name:"Swimming the Sky",change:"Circles the isles, diving strikes."},{at:.5,name:"Storm Rising",change:"Lightning joins every dive."},{at:.2,name:"The Deluge",change:"Rain blinds, rivers rise, it strikes without pause."}],drops:["wyrm_pearl","storm_feather","membrane"],respawnDays:7,lore:"Islanders leave fish on the falls for it. Not worship. Rent."}];var cd=new Map,L=(e,t,r,a,i,o,s="fx",n=0)=>cd.set(e,{takes:t,db:r,reach:a,bus:s,len:i,make:o,loop:n}),ie=[[1,1,.09],[1.72,.7,.06],[2.55,.5,.045],[3.6,.35,.03],[5.1,.2,.02]],Ar=[[1,.8,.045],[1.47,1,.035],[2.09,.8,.03],[2.9,.6,.022],[4.4,.4,.014]],Me=[[1,.8,.5],[2.32,1,.38],[3.15,.5,.3],[4.25,.7,.22],[6.63,.4,.13],[9.4,.25,.08]],De=[[1,1,.9],[2.76,.55,.5],[5.4,.3,.28],[8.9,.16,.13]],dl=[[1,1,.05],[2.1,.7,.035],[3.7,.45,.02]],za=[[1,1,.16],[2.4,.5,.09],[3.9,.3,.05]],ud={grass:(e,t)=>{e.thump(0,e.near(95),60,.07,.22*t).air(0,e.near(.13),.16,{f:[[0,1300],[1,3400]],q:.6,up:.03}).grains(.005,.13,26,.3,{f:[1800,7e3],ms:[1,5]})},leaf:(e,t)=>{e.thump(0,90,60,.05,.12*t).grains(0,.18,60,.42,{f:[1500,8e3],ms:[1,7],early:1.2}).air(.01,.14,.12,{f:3600,q:.5,up:.03})},dirt:(e,t)=>{e.thump(0,e.near(110),55,.09,.5*t).air(0,.08,.4,{f:[[0,900],[1,350]],q:.6,type:"l"}).grains(.01,.1,16,.22,{f:[700,3200],ms:[2,6]})},mud:(e,t)=>{e.thump(0,85,45,.12,.2*t).air(0,.1,.7,{f:[[0,500],[.5,1100],[1,300]],q:2.2}).air(e.near(.1),.08,.6,{f:[[0,400],[1,1700]],q:3.5,up:.03})},sand:(e,t)=>{e.thump(0,80,50,.06,.2*t).air(0,e.near(.17),.34,{f:[[0,2600],[1,1500]],q:.5,up:.02,pink:!0}).grains(0,.16,40,.14,{f:[2500,8e3],ms:[.6,2]})},snow:(e,t)=>{e.thump(0,90,55,.07,.2*t);for(let r=0;r<5;r++)e.air(.012+r*.022*e.near(1,.3),.03,.22,{f:e.near(1500-r*120,.2),q:2.8,up:.006});e.grains(0,.15,50,.3,{f:[900,4200],ms:[1,4],early:1.1})},stone:(e,t)=>{e.thump(0,130,70,.05,.3*t).ring(0,e.near(780,.14),Ar,1.1,1.1,.05).air(0,.03,.3,{f:2600,q:.7}).grains(.012,.09,12,.16,{f:[2200,7e3],ms:[.6,3]})},gravel:(e,t)=>{e.thump(0,100,60,.06,.25*t);for(let r=0;r<9;r++)e.ring(e.r()**1.4*.13,e.near(1500,.5),Ar,.25*e.r(),.7,.1);e.grains(0,.15,34,.34,{f:[1400,6e3],ms:[1,4]})},wood:(e,t)=>{e.thump(0,120,75,.08,.45*t).ring(0,e.near(230,.12),ie,1.3,2.2,.05).air(0,.025,.2,{f:1800,q:.7}),e.r()<.3&&e.ring(.06,e.near(560),ie,.2,3)},metal:(e,t)=>{e.thump(0,130,80,.06,.3*t).ring(0,e.near(420,.15),Me,.5,1.6,.05).air(0,.02,.2,{f:4200,q:.8})},ice:(e,t)=>{e.thump(0,140,90,.05,.22*t).ring(0,e.near(1350,.2),[[1,1,.08],[1.6,.8,.06],[2.7,.6,.05],[4.3,.4,.03]],.9,.6,.05).grains(.004,.08,14,.3,{f:[3e3,9500],ms:[.5,2]})},gem:(e,t)=>{e.thump(0,130,90,.05,.25*t).ring(0,e.pick([1174,1318,1567,1760])*.75,De.map(([r,a,i])=>[r,a,i*.3]),.5,.7,.01).air(0,.02,.2,{f:5e3})},fungus:(e,t)=>{e.thump(0,150,70,.1,.5*t).ring(0,e.near(190),za,.8,4).air(.01,.09,.16,{f:900,q:1.2,up:.02})},water:e=>{e.air(0,.2,.36,{f:[[0,700],[.3,1900],[1,900]],q:.7,up:.02});for(let t=0;t<4;t++)Ye(e,.05+e.r()*.17,e.near(700,.4),.2)},cloth:e=>{e.air(0,e.near(.13),.3,{f:[[0,900],[.5,2200],[1,1100]],q:.7,up:.03,pink:!0})}};function Ye(e,t,r,a){e.tone(t,[[0,r],[1,r*1.9]],.05+28/r,a,{up:.004,shape:2})}for(let[e,t]of Object.entries(ud))L("step_"+e,6,-27,22,.4,r=>t(r,1)),L("land_"+e,3,-19,26,.5,r=>{t(r,2),r.thump(0,90,38,.16,.9).air(.015,.16,.2,{f:700,q:.6,up:.02})});var Oa=(e,t,r,a=.5)=>i=>{let o=i.near(1,.12);i.air(0,e,1,{f:[[0,t*.5*o],[a,t*o],[1,t*.42*o]],q:r,amp:[[0,0],[a*.6,.35],[a,1],[a+.18,.4],[1,0]]}).air(0,e,.35,{f:[[0,t*1.6],[a,t*3],[1,t]],q:.8,amp:[[0,0],[a,1],[1,0]]})};L("swing_light",5,-27,16,.24,Oa(.2,1500,1.6)),L("swing",5,-25,18,.32,Oa(.27,900,1.8)),L("swing_heavy",5,-22,24,.5,e=>{Oa(.42,430,2,.55)(e),e.air(.05,.34,.5,{f:180,q:1.4,type:"l",amp:[[0,0],[.55,1],[1,0]]})}),L("swing_thrust",4,-27,16,.2,Oa(.16,2100,1.3,.35)),L("dodge",4,-24,16,.42,e=>{Oa(.34,620,1.1,.4)(e),e.air(.05,.25,.5,{f:[[0,1400],[1,2600]],q:.6,up:.08,pink:!0})});var fd={wood:(e,t)=>{e.thump(0,190,80,.11,.9).ring(0,e.near(270,.1)/t,ie.map(([r,a,i])=>[r,a,i*1.5]),2.4,1.3,.05).air(0,.045,.8,{f:2100,q:.7}).grains(.006,.1,18,.45,{f:[1300,5200],ms:[1,5]})},stone:(e,t)=>{e.thump(0,170,75,.07,.8).ring(0,e.near(1050,.12)/t,Ar,1.6,.7,.04).ring(0,e.near(2450,.05),Me.map(([r,a,i])=>[r,a*.7,i*.42]),.22,.5,.02).air(0,.03,.8,{f:3300,q:.7}).grains(.01,.17,22,.36,{f:[1500,7500],ms:[.7,4]})},gem:(e,t)=>{let r=e.pick([784,880,1047,1175,1319]);e.thump(0,180,90,.05,.5).ring(0,r,De,.75,.5,.006).ring(.002,r*3/2,De,.34,.5,.006).air(0,.02,.7,{f:5200,q:.8}).grains(.01,.2,16*t,.3,{f:[4e3,11e3],ms:[.6,3]})},soil:(e,t)=>{e.thump(0,140,48,.13,1.1*t).air(0,.11,.8,{f:[[0,1500],[1,380]],q:.6,type:"l"}).grains(.01,.19,34,.36,{f:[600,3800],ms:[1.5,7]})},sand:(e,t)=>{e.thump(0,110,50,.08,.6*t).air(0,.22,.7,{f:[[0,3e3],[1,1300]],q:.5,pink:!0,up:.008}).grains(.02,.24,70,.2,{f:[2500,9e3],ms:[.5,2]})},snow:(e,t)=>{e.thump(0,120,55,.1,.8*t).air(0,.1,.5,{f:900,q:.7,type:"l"}).grains(0,.2,70,.4,{f:[900,4800],ms:[1,4],early:1.2})},leaf:(e,t)=>{e.air(0,.17,.4,{f:[[0,2600],[1,4600]],q:.5,up:.012}).grains(0,.24,80*t,.5,{f:[1700,8500],ms:[1,6],early:1.3}).thump(0,130,70,.04,.2)},metal:(e,t)=>{e.thump(0,180,90,.06,.6).ring(0,e.near(640,.08)/t,Me,1.1,.8,.02).air(0,.02,.8,{f:4700,q:.8})},ice:(e,t)=>{e.thump(0,170,85,.06,.5).ring(0,e.near(1500,.15)/t,[[1,1,.16],[1.63,.8,.12],[2.72,.6,.08],[4.4,.4,.05]],1.2,.5,.05).grains(.004,.2,32,.5,{f:[2800,1e4],ms:[.6,3]})},fungus:(e,t)=>{e.thump(0,190,70,.14,.8*t).ring(0,e.near(230,.22),za,1.7,3).air(.01,.16,.35,{f:[[0,1300],[1,600]],q:1.1,up:.02})},cloth:e=>{e.thump(0,120,60,.1,.6).air(0,.16,.6,{f:[[0,1800],[1,700]],q:.6,pink:!0})}};for(let[e,t]of Object.entries(fd))L("hit_"+e,6,-18,34,e==="gem"?1.6:.7,r=>t(r,1)),L("break_"+e,4,-15,40,e==="gem"?2:1,r=>{t(r,1.25);let a=3+Math.floor(r.r()*3);for(let i=0;i<a;i++){let o=.07+r.r()*.33,s=.5-o*.7;e==="wood"?r.ring(o,r.near(480,.4),ie,1.1*s,1):e==="gem"||e==="ice"?r.ring(o,r.near(e==="gem"?2100:2500,.4),De,.5*s,.4):e==="metal"?r.ring(o,r.near(1100,.4),Me,.5*s,.7):e==="stone"?r.ring(o,r.near(900,.5),Ar,1.3*s,1).thump(o,140,80,.05,.4*s):r.thump(o,110,60,.07,.5*s)}}),L("place_"+e,4,-20,26,e==="gem"?2:e==="metal"?1.4:.6,r=>{r.thump(0,125,58,.13,["leaf","snow","sand","cloth"].includes(e)?.35:1);let a=new dd(r.sr,r.len,r.r);t(a,1.4),a.low(e==="gem"||e==="metal"?4200:2300);for(let i=0;i<r.d.length;i++)r.d[i]+=a.d[i]});L("creak",4,-20,50,1.6,e=>{let t=.02,r=e.near(230,.15);for(let a=0;t<1.4;a++)e.ring(t,r*(1+Math.sin(a*.23)*.18),ie,.5*Math.min(1,a/12),2.5,.03),t+=.012+.03*e.r()*(1+Math.sin(a*.4)*.6)}),L("tree_fall",3,-11,90,2.6,e=>{e.air(0,1.5,.35,{f:[[0,500],[1,2400]],q:.5,amp:[[0,0],[.8,1],[1,.3]]}).grains(.1,1.4,160,.3,{f:[1200,7e3],ms:[1,7],early:.55});for(let t=0;t<9;t++)e.ring(.05+t*.1*e.near(1,.3),e.near(330,.4),ie,.9,1);e.thump(1.42,85,30,.6,1.8).thump(1.6,70,32,.4,.8).air(1.42,.7,1,{f:[[0,900],[1,220]],q:.5,type:"l"}).grains(1.42,.9,170,.5,{f:[900,6500],ms:[1,8]});for(let t=0;t<5;t++)e.ring(1.43+e.r()*.3,e.near(210,.4),ie,1.6,1.4)}),L("hit_flesh",6,-15,36,.4,e=>{e.thump(0,e.near(180),55,.13,1.2).air(0,.07,.9,{f:[[0,1500],[1,300]],q:.6,type:"l"}).air(.004,.05,.3,{f:2700,q:.8})}),L("hit_shell",5,-15,36,.5,e=>{e.thump(0,170,70,.09,1).ring(0,e.near(520,.1),za,1.6,1).grains(.004,.08,12,.4,{f:[1800,6e3]})}),L("hit_armor",5,-15,40,.9,e=>{e.thump(0,170,70,.08,.9).ring(0,e.near(410,.1),Me,.9,1.1,.03).air(0,.03,.7,{f:3900,q:.8})}),L("hit_spirit",5,-17,36,.9,e=>{e.thump(0,220,80,.12,.6).air(0,.5,.35,{f:[[0,2400],[1,500]],q:2.5}).tone(0,[[0,700],[1,330]],.7,.22,{over:[1,0,.4,0,.2],vib:[13,.02]})}),L("crit",4,-13,44,.8,e=>{e.thump(0,230,42,.26,1.5).air(0,.1,1,{f:[[0,3200],[1,500]],q:.6}).ring(.004,e.near(1700),Me,.28,.5)}),L("ricochet",4,-18,34,.7,e=>{e.ring(0,e.near(1500,.2),Me,.7,.5).air(0,.02,.7,{f:5e3}).tone(.01,[[0,e.near(2600)],[1,1300]],.4,.07,{over:[1,.3]})}),L("block",4,-14,40,1,e=>{e.thump(0,200,70,.12,1.1).ring(0,e.near(330,.08),Me,1,1.2,.03).ring(0,e.near(240),ie,1,1.5)}),L("parry",3,-12,46,1.8,e=>{e.ring(0,e.near(1180,.03),Me.map(([t,r,a])=>[t,r,a*1.8]),.9,.4,.01).ring(.003,e.near(1770,.03),De,.5,.4,.01).thump(0,240,80,.1,.8).air(0,.03,.7,{f:6e3})}),L("snap",4,-17,24,.5,e=>{e.air(0,.03,1,{f:2600,q:.6}).ring(0,e.near(620,.2),ie,1.8,.5).ring(.035,e.near(840,.2),ie,.9,.6).grains(.01,.16,20,.5,{f:[1200,6e3]})}),L("trap",3,-13,44,.8,e=>{e.ring(0,700,Me,1,.6).ring(.02,940,Me,.8,.6).thump(0,210,90,.08,.9).air(0,.03,.8,{f:4200})}),L("bow_draw",3,-30,12,.7,e=>{let t=0;for(let r=0;t<.55;r++)e.ring(t,380+r*14,ie,.3,1.5,.04),t+=.018+e.r()*.02;e.air(0,.5,.1,{f:1500,q:1,up:.2})}),L("bow",5,-18,40,.6,e=>{e.tone(0,[[0,e.near(150)],[.2,118],[1,112]],.32,.8,{over:[1,.6,.5,.3,.2],up:.002,shape:4}).air(0,.03,.8,{f:2200,q:.7}).air(.01,.2,.45,{f:[[0,3400],[1,1200]],q:1.4})}),L("bolt",4,-16,42,.5,e=>{e.ring(0,e.near(300),ie,2,.8).ring(0,1300,Me,.25,.5).air(0,.03,.9,{f:3e3}).thump(0,200,80,.08,.8).air(.01,.16,.4,{f:[[0,4200],[1,1500]],q:1.3})}),L("arrow_stick",4,-20,34,.5,e=>{e.thump(0,220,100,.05,.8).ring(0,e.near(520),ie,1.6,.6).tone(.005,74,.3,.3,{over:[1,.6,.3],vib:[31,.08],shape:3})}),L("ouch",5,-20,20,.5,e=>{let t=e.near(165,.08);e.throat(.01,{f:[[0,t*1.25],[.25,t*1.1],[1,t*.72]],dur:e.near(.24,.15),rough:.3,breath:.45,form:[[620,110,1],[1150,150,.7],[2600,260,.35]],open:[[0,1.05],[1,.85]]},.8).thump(0,150,60,.1,.7).air(0,.05,.3,{f:700,type:"l"})}),L("death",2,-16,30,2.4,e=>{e.throat(0,{f:[[0,190],[.3,160],[1,85]],dur:.9,rough:.35,breath:.5,form:[[600,110,1],[1050,150,.7],[2500,260,.3]],open:[[0,1.05],[1,.75]]},.7).thump(.75,95,38,.3,1.1).tone(.4,[[0,98],[1,92]],1.9,.3,{over:[1,.5,.25],up:.3}).tone(.4,116.5,1.8,.14,{up:.4})});var vl={fire:(e,t)=>{e.air(0,t,1,{f:[[0,300],[.25,1500],[1,420]],q:.5,up:.05,pink:!0}).air(0,t*.8,.7,{f:140,type:"l",up:.04}).grains(.05,t,30,.4,{f:[1e3,6e3],ms:[1,5]})},frost:(e,t)=>{e.air(0,t*.7,.3,{f:[[0,2500],[1,7e3]],q:.8,up:.03});for(let r=0;r<7;r++)e.ring(r*.035*e.near(1,.4),e.pick([1568,1976,2349,2637,3136]),De,.32,.3,.01);e.grains(0,t*.6,40,.3,{f:[4e3,12e3],ms:[.5,2]})},storm:(e,t)=>{let r=0;for(;r<t*.7;)e.air(r,.018+e.r()*.03,.4+e.r(),{f:e.near(3600,.5),q:.6,up:.001}),r+=.006+e.r()**2*.07;e.tone(0,96,t*.8,.35,{over:[1,.8,.7,.6,.5,.4,.3,.3],vib:[50,.05]}).thump(0,140,45,.2,.8)},nature:(e,t)=>{e.grains(0,t,90,.4,{f:[1200,6500],ms:[1,8],early:.9}).air(0,t,.3,{f:[[0,600],[.5,1500],[1,700]],q:1.2,up:.12});let r=0;for(;r<t*.6;)e.ring(r,e.near(340,.2),ie,.4,2.2),r+=.02+e.r()*.05;e.tone(.02,[[0,392],[1,587]],t,.12,{over:[1,.3],up:.1})},crystal:(e,t)=>{e.pick([[784,988,1175],[880,1109,1319],[988,1175,1480]]).forEach((r,a)=>e.ring(a*.03,r,De,.6,.5,.004)),e.air(0,t*.6,.25,{f:[[0,6e3],[1,2500]],q:1}).grains(0,t*.7,26,.3,{f:[5e3,12e3],ms:[.5,3]})},void:(e,t)=>{e.tone(0,[[0,130],[.3,62],[1,44]],t,.9,{over:[1,.7,.2,.3],vib:[6,.04],up:.03}).air(0,t,.5,{f:[[0,1800],[.4,260],[1,500]],q:3,up:.09}).throat(.03,{f:[[0,70],[1,52]],dur:t*.8,rough:.6,breath:.8,form:[[380,120,1],[820,160,.6]]},.4)},arcane:(e,t)=>{e.tone(0,[[0,294],[.3,587],[1,440]],t,.3,{over:[1,.4,.3,.1],vib:[7,.012],up:.03}).tone(.02,[[0,441],[.35,882],[1,660]],t,.18,{vib:[5.3,.01],up:.05}).air(0,t,.4,{f:[[0,900],[.35,4200],[1,1600]],q:1.8,up:.06}).grains(.05,t*.8,20,.22,{f:[5e3,11e3]})},physical:(e,t)=>{e.air(0,t*.6,.8,{f:[[0,500],[.4,1400],[1,500]],q:1.2,up:.05}).thump(0,150,60,.12,.6)}};for(let[e,t]of Object.entries(vl))L("cast_"+e,4,-17,50,1.5,r=>t(r,r.near(.6))),L("burst_"+e,3,-13,60,1.8,r=>{r.thump(0,150,38,.35,1.5).air(0,.3,.8,{f:[[0,1800],[1,260]],q:.5,type:"l"}),t(r,r.near(.8))});L("boom",4,-10,110,2,e=>{e.thump(0,105,24,.9,2).air(0,.9,1.2,{f:[[0,1400],[.15,420],[1,90]],q:.5,type:"l",shape:2.8}).air(0,.05,.7,{f:2300}).grains(.05,1.1,60,.4,{f:[500,3800],ms:[2,9]}).warm(1.6)}),L("pickup",5,-27,12,.35,e=>{e.air(0,.07,.4,{f:[[0,1200],[1,2800]],q:.9,up:.015}).tone(.012,[[0,e.near(520,.06)],[1,760]],.11,.5,{over:[1,.25],shape:2})},"ui"),L("craft",4,-20,20,.8,e=>{for(let t of[0,.13,.27])e.ring(t*e.near(1,.1),e.near(360,.1),ie,1.4,1).thump(t,150,80,.06,.5);e.grains(.05,.4,24,.3,{f:[1200,5e3]})}),L("craft_forge",4,-17,34,1.5,e=>{for(let[t,r]of[0,.24,.45].entries())e.ring(r,e.near(880,.02)*(t===1?.94:1),Me,.9-t*.18,.6,.006).thump(r,190,80,.07,.7);e.air(.5,.7,.16,{f:[[0,5200],[1,2600]],q:.6,up:.05})}),L("craft_cook",3,-23,18,1.2,e=>{e.air(0,1,.3,{f:5200,q:.5,amp:[[0,0],[.05,1],[.6,.6],[1,0]]}).grains(0,1,90,.4,{f:[2500,9e3],ms:[.6,3],early:1}).ring(.02,620,Me,.2,1.5)}),L("craft_brew",3,-23,18,1.2,e=>{for(let t=0;t<12;t++)Ye(e,e.r()*.9,e.near(460,.5),.5);e.ring(.02,1900,De,.2,.6)}),L("craft_magic",3,-20,24,1.8,e=>{[587,740,880,1175].forEach((t,r)=>e.ring(r*.08,t,De,.5,.6,.003)),e.air(0,.8,.2,{f:[[0,800],[1,5e3]],q:1.4,up:.3})}),L("craft_cloth",3,-24,16,.7,e=>{for(let t=0;t<4;t++)e.air(t*.13,.11,.5,{f:[[0,1400],[1,3600]],q:.9,up:.04,pink:!0})}),L("door_open",3,-20,30,1,e=>{e.ring(0,900,Me,.4,.8).ring(.01,260,ie,1,2);let t=.08;for(let r=0;t<.62;r++)e.ring(t,330+Math.sin(r*.3)*70,ie,.3,2.2,.02),t+=.014+e.r()*.018}),L("door_close",3,-18,30,.8,e=>{let t=0;for(let r=0;t<.16;r++)e.ring(t,300+r*8,ie,.24,2.2,.02),t+=.02;e.thump(.2,130,58,.18,1.2).ring(.2,200,ie,2,2.4).ring(.225,850,Me,.35,.8)}),L("chest",3,-20,24,.9,e=>{e.ring(0,1250,Me,.4,.7).ring(.05,410,ie,1,1.8);let t=.09;for(;t<.42;)e.ring(t,e.near(480,.08),ie,.25,2,.02),t+=.02+e.r()*.02;e.thump(.46,140,80,.1,.5)}),L("eat",4,-23,12,.8,e=>{for(let t=0;t<3;t++){let r=t*.22*e.near(1,.12);e.grains(r,.1,26,.5,{f:[900,4500],ms:[1,5]}).air(r,.07,.3,{f:700,q:1.2})}}),L("drink",4,-23,12,.9,e=>{for(let t=0;t<3;t++){let r=.03+t*.22;e.tone(r,[[0,260],[.5,420],[1,210]],.11,.6,{over:[1,.3],up:.02}).air(r,.09,.2,{f:[[0,500],[1,1400]],q:2,up:.03})}}),L("splash",4,-17,40,1.1,e=>{e.thump(0,120,50,.13,.7).air(0,.5,.9,{f:[[0,700],[.15,2600],[1,1100]],q:.5,up:.012});for(let t=0;t<14;t++)Ye(e,.05+e.r()**1.3*.7,e.near(850,.5),.26)}),L("swim",5,-25,20,.7,e=>{e.air(0,.5,.5,{f:[[0,400],[.5,1300],[1,500]],q:.6,up:.16});for(let t=0;t<6;t++)Ye(e,.1+e.r()*.4,e.near(600,.4),.2)}),L("pour",2,-23,16,.9,e=>{for(let t=0;t<26;t++)Ye(e,e.r()*.7,e.near(1100,.5),.3);e.air(0,.7,.3,{f:2400,q:.6,up:.05})}),L("click",4,-31,9,.12,e=>{e.ring(0,e.near(900,.05),ie.map(([t,r,a])=>[t,r,a*.4]),1,.6).air(0,.008,.2,{f:3e3})},"ui"),L("tick",3,-35,9,.08,e=>{e.ring(0,e.near(1500,.05),ie.map(([t,r,a])=>[t,r,a*.25]),1,.4)},"ui"),L("deny",2,-27,9,.35,e=>{e.ring(0,210,ie,1.4,2).ring(.09,178,ie,1.4,2)},"ui"),L("page",4,-29,9,.35,e=>{e.air(0,.2,.7,{f:[[0,1500],[.6,4200],[1,2600]],q:.7,up:.06,pink:!0}).grains(.02,.18,20,.2,{f:[2500,8e3],ms:[.6,3]})},"ui"),L("equip",4,-26,9,.4,e=>{e.air(0,.14,.6,{f:[[0,900],[1,2400]],q:.7,up:.03,pink:!0}).ring(.08,e.near(1300),Me,.18,.8)},"ui");var Pa=(e,t,r=.5)=>a=>e.forEach((i,o)=>a.ring(o*t,i,De.map(([s,n,l])=>[s,n,l*1.4]),r,.9,.002).tone(o*t,i/2,1.1,.12,{over:[1,.2],up:.02}));L("level",1,-19,12,2.6,Pa([392,494,587,784],.11),"ui"),L("quest",1,-19,12,3,Pa([294,440,587,740,880],.13),"ui"),L("learn",1,-20,12,2.8,Pa([440,659,988,880],.16),"ui"),L("heart",3,-23,24,1.6,e=>Pa(e.pick([[587,784],[659,880],[494,740]]),.12,.4)(e)),L("victory",1,-15,40,5,e=>{Pa([196,294,392,494,587,784,988],.15,.6)(e),e.thump(0,98,49,.7,1).tone(0,98,4,.3,{over:[1,.5,.3,.2],up:.3}).tone(.5,147,3.4,.2,{over:[1,.4,.2],up:.4})}),L("whistle",3,-20,60,.9,e=>{e.tone(0,[[0,1400],[.4,1900],[.6,1850],[1,2350]],.6,.6,{over:[1,.08],vib:[6,.008],amp:[[0,0],[.08,1],[.8,.9],[1,0]]}).air(0,.6,.12,{f:2600,q:2,up:.05})}),L("fuse",2,-20,26,.9,e=>{e.air(0,.7,.6,{f:4200,q:.6,up:.03}).grains(0,.7,60,.5,{f:[2500,9e3],ms:[.6,3],early:1})});var xl=["call","warn","attack","hurt","die"],ce=(e,t)=>t.map(([r,a,i])=>[r/e,a/Math.sqrt(e),i]),ae=(e,t,r,a)=>e.throat(t,a,r),Ii=[[480,120,1],[980,180,.8],[2100,320,.45],[3300,500,.2]],tt=[[700,110,1],[1200,150,.7],[2600,260,.35]],Ne=[[430,80,1],[820,110,.6],[2400,260,.12]],Mr=[[420,90,.7],[1900,220,.9],[2900,300,.5]],Ee=e=>(t,r,a,i)=>{let o=ce(i,e.form??Ii),s=e.long??1,n=e.rough,l=e.breath;if(r==="call"&&e.call)return e.call(t,a,i);r==="warn"||r==="call"?ae(t,0,.8,{f:[[0,a*.85],[.4,a],[1,a*.72]],dur:t.near(.95*s),rough:n+.15,breath:l+.1,form:o,open:[[0,.82],[.5,1],[1,.8]],purr:[t.near(27),.5],amp:[[0,0],[.2,.8],[.6,1],[1,0]]}):r==="attack"?(ae(t,0,1,{f:[[0,a*1.1],[.2,a*1.5],[1,a*.8]],dur:t.near(.42*s),rough:n+.25,breath:l+.15,form:o,open:[[0,.8],[.25,1.25],[1,.85]],amp:[[0,0],[.08,1],[.5,.8],[1,0]]}),t.air(.05,.2,.2,{f:2400/i,q:.7,up:.03})):r==="hurt"?ae(t,0,.9,{f:[[0,a*1.5],[.2,a*2.1],[1,a*1.2]],dur:t.near(.3*s),rough:n*.8,breath:l,form:o,open:[[0,1],[.3,1.3],[1,.9]],amp:[[0,0],[.06,1],[1,0]]}):ae(t,0,.9,{f:[[0,a*1.5],[.25,a*1.2],[1,a*.5]],dur:t.near(1.15*s),rough:n+.1,breath:l+.2,form:o,open:[[0,1.15],[1,.7]],amp:[[0,0],[.05,1],[.5,.6],[1,0]]})},Qr={deer:Ee({form:tt,rough:.12,breath:.15,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*.8],[.25,t*1.5],[.7,t*1.42],[1,t*.9]],dur:e.near(.9),rough:.1,breath:.12,form:ce(r,tt),vib:[9,.02],amp:[[0,0],[.2,.9],[.7,1],[1,0]]})}}),stag:Ee({form:Ne,rough:.25,breath:.2,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*.7],[.3,t*1.8],[.75,t*2],[1,t*.8]],dur:1.6,rough:.12,breath:.15,form:ce(r,tt),vib:[6,.02]}),[1175,1480].forEach((a,i)=>e.ring(.3+i*.2,a,De,.12,.6))}}),wolf:Ee({rough:.4,breath:.25,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*1.6],[.18,t*3],[.4,t*3.6],[.75,t*3.4],[1,t*2.1]],dur:e.near(2.1,.15),rough:.05,breath:.1,form:ce(r,Ne),vib:[5,.008],open:[[0,.8],[.3,1.2],[1,.8]],amp:[[0,0],[.12,.8],[.6,1],[1,0]]}),e.echo([.21,.37,.52],.22,1400)}}),fox:Ee({form:Mr,rough:.3,breath:.25,long:.7,call:(e,t,r)=>{for(let a=0;a<3;a++)ae(e,a*.21,.8,{f:[[0,t*1.2],[.2,t*1.9],[1,t]],dur:.12,rough:.35,breath:.25,form:ce(r,tt)})}}),bear:Ee({form:Ne,rough:.55,breath:.3,long:1.35,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t],[1,t*.8]],dur:.7,rough:.5,breath:.6,form:ce(r,Ne),amp:[[0,0],[.3,1],[1,0]]})}}),cat:Ee({rough:.35,breath:.3,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*1.8],[.4,t*2.4],[1,t*1.5]],dur:.7,rough:.12,breath:.12,form:ce(r,tt),open:[[0,.7],[.5,1.2],[1,.75]]})}}),newt:Ee({form:Ne,rough:.2,breath:.1,long:.6,call:(e,t,r)=>{for(let a=0;a<2;a++)ae(e,a*.26,.8,{f:[[0,t],[1,t*1.35]],dur:.18,rough:.1,breath:.05,form:ce(r,Ne),purr:[46,.8]})}}),boar:Ee({rough:.6,breath:.35,long:.8,call:(e,t,r)=>{for(let a=0;a<2+Math.floor(e.r()*2);a++)ae(e,a*.24,.8,{f:[[0,t*.9],[1,t*.7]],dur:.17,rough:.7,breath:.6,form:ce(r,Ne)})}}),lizard:Ee({rough:.55,breath:.6,call:(e,t,r)=>{e.air(0,.8,.5,{f:[[0,3200/r],[.5,4600/r],[1,2800/r]],q:1,up:.15}),ae(e,0,.35,{f:t*.7,dur:.7,rough:.7,breath:.7,form:ce(r,Ii),purr:[22,.8]})}}),croc:Ee({form:Ne,rough:.6,breath:.45,long:1.3,call:(e,t,r)=>{ae(e,0,.9,{f:[[0,t*.6],[1,t*.5]],dur:1.3,rough:.6,breath:.4,form:ce(r,Ne),purr:[17,.95]})}}),eagle:Ee({form:Mr,rough:.35,breath:.35,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*4],[.12,t*6.2],[.6,t*5.2],[1,t*3.4]],dur:1,rough:.25,breath:.3,form:ce(r*.8,Mr),amp:[[0,0],[.05,1],[.6,.7],[1,0]]}),e.echo([.19,.33],.2,2400)}}),hare:Ee({form:Mr,rough:.15,breath:.2,long:.35,call:(e,t,r)=>{ae(e,0,.6,{f:[[0,t],[.4,t*1.3],[1,t]],dur:.12,rough:.05,breath:.4,form:ce(r,Mr)}),e.thump(.16,120,80,.05,.4)}}),ram:Ee({form:tt,rough:.35,breath:.2,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*1.1],[.3,t*1.25],[1,t]],dur:e.near(.85),rough:.25,breath:.15,form:ce(r,tt),vib:[8.5,.05],purr:[8.5,.55],open:[[0,.7],[.15,1.05],[1,.9]]})}}),hound:Ee({rough:.7,breath:.5,call:(e,t,r)=>{for(let a=0;a<2;a++)ae(e,a*.33,.9,{f:[[0,t*.9],[.2,t*1.3],[1,t*.7]],dur:.24,rough:.6,breath:.4,form:ce(r,Ii)});e.grains(0,.8,24,.3,{f:[1200,5e3]})}}),golem:(e,t,r,a)=>{let i=t==="die"?1.6:t==="hurt"?.35:.9;e.air(0,i,.6,{f:260/Math.sqrt(a),type:"l",q:1.2,up:.08,pink:!0});let o=0;for(;o<i;)e.ring(o,e.near(240,.35),Ar,.9,2,.08),o+=.015+e.r()*.05;if(ae(e,0,.5,{f:[[0,r],[1,r*.7]],dur:i,rough:.5,breath:.4,form:ce(a,Ne)}),t==="die")for(let s=0;s<9;s++){let n=.4+e.r();e.thump(n,110,45,.14,.8).ring(n,e.near(500,.4),Ar,1.2,1)}t==="attack"&&e.thump(.2,90,35,.3,1)},ent:(e,t,r,a)=>{let i=t==="hurt"?.4:t==="die"?1.7:1.1,o=0,s=0;for(;o<i;)e.ring(o,210/Math.sqrt(a)*(1.2+Math.sin(s*.31)*.3),ie,.8,2.6,.03),o+=.012+e.r()*.03,s++;ae(e,0,.7,{f:[[0,r*.8],[.4,r*1.15],[1,r*.6]],dur:i,rough:.35,breath:.35,form:ce(a,Ne),vib:[4,.03]}),t==="die"&&e.grains(.4,1.2,120,.5,{f:[1200,7e3],ms:[1,8]})},knight:(e,t,r,a)=>{let i=t==="die"?1.4:t==="hurt"?.35:.8;if(ae(e,0,.7,{f:[[0,r],[.3,r*1.2],[1,r*.75]],dur:i,rough:.3,breath:.85,form:ce(a,tt).map(([o,s,n])=>[o*.9,s*.6,n])}),e.echo([.009,.017,.026],.5,3200),t!=="call")for(let o=0;o<(t==="die"?8:2);o++)e.ring(e.r()*i*.8,e.near(620,.4),Me,.3,1.2)},frost:(e,t,r,a)=>{Qr.golem(e,t,r,a);for(let i=0;i<8;i++)e.ring(e.r()*.6,e.near(1900,.5),De,.2,.5)},titan:(e,t,r,a)=>{let i=t==="hurt"?.8:2.2;ae(e,0,1,{f:[[0,r*.8],[.3,r*1.3],[1,r*.6]],dur:i,rough:.6,breath:.4,form:ce(a,Ii),purr:[19,.4],open:[[0,.8],[.4,1.2],[1,.8]]}),e.air(0,i,.6,{f:200,type:"l",up:.2,pink:!0}).grains(0,i,70,.35,{f:[800,4e3],ms:[2,8]}).echo([.13,.29,.43],.3,1100)},construct:(e,t,r)=>{let a=t==="die"?3:1.6,i=t==="die"||t==="hurt"?.6:1.5;e.tone(0,[[0,r],[1,r*i]],a,.5,{over:[1,.6,.5,.4,.3,.2],vib:[11,.02],up:.1}),[2,3,4.5].forEach((o,s)=>e.ring(s*.09,r*o*2,De,.6,.8)),e.air(0,a,.3,{f:[[0,900],[1,900*i*2]],q:4,up:.2}).echo([.17,.31],.3)},wyrm:(e,t,r,a)=>{Qr.titan(e,t,r,a),vl.storm(e,t==="hurt"?.4:1.1)},wisp:(e,t,r)=>{let a=t==="hurt"?.35:1;e.throat(0,{f:[[0,r],[.5,r*1.4],[1,r*(t==="die"?.4:1.1)]],dur:a,rough:.1,breath:1,form:[[700,90,1],[1700,140,.8],[3100,240,.5]],vib:[7,.05]},.8).tone(.04,[[0,r*2.02],[1,r*(t==="die"?.8:2.4)]],a,.12,{vib:[6,.04],up:.2}),t==="attack"&&e.air(0,.3,.6,{f:[[0,500],[1,3600]],q:2,up:.1})},spirit:(e,t,r)=>{(t==="call"?[1,1.5,1.25]:t==="hurt"?[2,1.4]:t==="die"?[1.5,1.2,.8]:[1.2,1.2]).forEach((a,i)=>e.tone(i*.17,[[0,r*a*.92],[.3,r*a],[1,r*a*.97]],.24,.6,{over:[1,.16,.08],up:.025,vib:[6,.012],shape:1.6}).ring(i*.17,r*a,ie,.3,1.5))},turtle:Ee({form:Ne,rough:.35,breath:.6,long:1.2}),snail:(e,t,r)=>{for(let a=0;a<(t==="hurt"?2:5);a++)Ye(e,a*.09*e.near(1,.3),e.near(r,.3),.6);e.air(0,.35,.3,{f:[[0,500],[1,1500]],q:3,up:.08})},jelly:(e,t,r)=>{[1,1.5,2.25].forEach((a,i)=>e.tone(i*.12,[[0,r*a],[1,r*a*(t==="die"?.7:1.03)]],1.1,.3,{over:[1,0,.2],up:.12,vib:[4,.012]})),e.air(0,.9,.08,{f:1800,q:5,up:.3})},moth:(e,t,r)=>{let a=t==="call"?.5:.32,i=0;for(;i<a;)e.air(i,.022,.6,{f:e.near(900,.2),q:.8,up:.006,pink:!0}),i+=.034;e.tone(.05,[[0,r],[.5,r*1.3],[1,r*.9]],a,.25,{over:[1,.3],vib:[32,.06],up:.04})},darkmoth:(e,t,r,a)=>{Qr.moth(e,t,r*1.6,a),ae(e,0,.7,{f:[[0,r],[.3,r*1.5],[1,r*.7]],dur:t==="die"?1.1:.55,rough:.6,breath:.6,form:ce(a,Mr),purr:[31,.6]})},manta:(e,t,r)=>{e.tone(0,[[0,r],[.35,r*1.6],[1,r*(t==="die"?.5:1.2)]],t==="hurt"?.45:1.5,.6,{over:[1,.35,.12],up:.16,vib:[4.5,.015],shape:1.4}).echo([.23,.41],.3,1600)},spider:(e,t,r)=>{let a=t==="die"?30:t==="call"?9:16,i=0;for(let o=0;o<a;o++)e.ring(i,e.near(r,.2),[[1,1,.012],[1.8,.8,.01],[3.1,.5,.006]],1.4,.4),i+=(t==="die"?.02+o*.0014:.022)*e.near(1,.4);e.air(0,i,.35,{f:[[0,3800],[1,2400]],q:1.4,up:.05})},fish:(e,t,r)=>{for(let a=0;a<4;a++)Ye(e,a*.05,e.near(r,.35),.6);e.air(0,.2,.3,{f:700,q:.8,type:"l",up:.03})},whale:(e,t,r)=>{e.tone(0,[[0,r],[.25,r*1.9],[.55,r*1.5],[.8,r*2.4],[1,r*1.3]],t==="hurt"?1.2:3.6,.7,{over:[1,.45,.2,.1],up:.4,vib:[3.2,.015],shape:1.1}).tone(.3,[[0,r*.5],[1,r*.62]],3,.4,{over:[1,.5],up:.6}).echo([.31,.57,.83],.35,1e3)},digger:Ee({form:Ne,rough:.45,breath:.6,long:.6,call:(e,t,r)=>{for(let a=0;a<4;a++)e.air(a*.11*e.near(1,.2),.07,.6,{f:e.near(1500,.2)/r,q:1.6,up:.015,pink:!0});ae(e,.4,.5,{f:[[0,t],[1,t*.8]],dur:.2,rough:.5,breath:.5,form:ce(r,Ne)})}}),quilled:Ee({form:Mr,rough:.3,breath:.35,long:.55,call:(e,t,r)=>{let a=0;for(let i=0;i<5;i++)ae(e,a,.6,{f:[[0,t*.9],[.5,t*1.2+i*14],[1,t*.95]],dur:.1,rough:.2,breath:.25,form:ce(r,Ne)}),a+=e.near(.15,.2)}}),browser:Ee({form:Ne,rough:.12,breath:.2,long:1.9,call:(e,t,r)=>{ae(e,0,.8,{f:[[0,t*.8],[.3,t*1.7],[.65,t*1.5],[1,t*.9]],dur:e.near(1.7,.1),rough:.06,breath:.15,form:ce(r,Ne),vib:[3.4,.012],open:[[0,.7],[.4,1.2],[1,.75]],amp:[[0,0],[.18,.8],[.6,1],[1,0]]}),e.tone(.1,[[0,t*.5],[1,t*.44]],1.6,.35,{over:[1,.4],up:.4}).echo([.21,.37],.26,1300)}}),yak:Ee({form:Ne,rough:.5,breath:.35,long:1.2,call:(e,t,r)=>{ae(e,0,.85,{f:[[0,t*.9],[.4,t*1.12],[1,t*.7]],dur:e.near(1.1),rough:.55,breath:.35,form:ce(r,Ne),purr:[24,.6],open:[[0,.7],[.3,1],[1,.75]]}),e.air(1.1,.35,.3,{f:700/r,q:.8,up:.05,pink:!0})}}),crane:Ee({form:tt,rough:.35,breath:.2,long:.7,call:(e,t,r)=>{for(let a=0;a<2+Math.floor(e.r()*2);a++)ae(e,a*.34,.8,{f:[[0,t],[.2,t*1.32],[1,t*1.18]],dur:.26,rough:.3,breath:.15,form:ce(r,tt),purr:[38,.75]});e.echo([.18,.31],.2,2200)}}),crow:Ee({form:tt,rough:.65,breath:.45,long:.5,call:(e,t,r)=>{let a=1+Math.floor(e.r()*2);for(let i=0;i<a;i++)ae(e,i*.3,.8,{f:[[0,t*1.15],[.25,t*1.3],[1,t*.9]],dur:.2,rough:.6,breath:.35,form:ce(r,tt),open:[[0,.7],[.2,1.2],[1,.8]]});e.r()<.5&&e.ring(a*.3+.05,e.near(2300,.1),Me,.25,.8)}}),bat:(e,t,r)=>{let a=t==="call"?5:t==="die"?7:t==="hurt"?2:4,i=0;for(let o=0;o<a;o++){let s=r*e.near(1,.12)*(t==="die"?1-o*.09:1);e.tone(i,[[0,s*1.5],[.3,s*1.15],[1,s*.7]],.045,.6,{over:[1,.3,.2],up:.004}).air(i,.03,.12,{f:s*1.6,q:2}),i+=(t==="call"?.11:.06)*e.near(1,.25)}e.echo([.09,.17],.25,5200)},zip:(e,t,r)=>{let a=t==="hurt"?.16:.42;e.tone(0,[[0,r],[.4,r*1.18],[1,r*(t==="die"?.4:.96)]],a,.5,{over:[1,.7,.45,.3,.16],vib:[41,.05],up:.03}).air(0,a,.2,{f:r*9,q:1.4,up:.05})},hive:(e,t,r)=>{let a=t==="call"?1.2:t==="hurt"?.4:.9,i=t==="attack"||t==="warn"?1.35:t==="die"?.6:1;for(let o=0;o<6;o++){let s=r*e.near(1,.09);e.tone(e.r()*.12,[[0,s],[.5,s*i],[1,s*(t==="die"?.5:.98)]],a*e.near(1,.1),.16,{over:[1,.75,.55,.4,.28,.18],vib:[e.near(9,.4),.03],up:.08})}e.air(0,a,.12,{f:3400,q:.7,up:.1})},crab:(e,t,r,a)=>{let i=t==="die"?14:t==="call"?5:8,o=0;for(let s=0;s<i;s++)e.ring(o,e.near(r,.3),dl,.9,.9),o+=e.near(.05,.5)+(t==="die"?s*.006:0);t!=="call"&&e.air(0,.3,.45,{f:[[0,2600/a],[1,1200/a]],q:1.8,up:.03}),t==="attack"&&e.thump(.16,160,80,.07,.8)},snare:(e,t,r,a)=>{Qr.ent(e,t,r*1.5,a*.8),e.air(0,t==="hurt"?.25:.7,.5,{f:[[0,1900],[.4,3400],[1,1500]],q:.8,up:.12});for(let i=0;i<4;i++)Ye(e,.1+i*.09,e.near(210,.3),.5)},ooze:(e,t,r)=>{let a=t==="die"?11:t==="call"?3:6;for(let i=0;i<a;i++)Ye(e,i*.06*e.near(1,.4),e.near(r,.45),.8);e.tone(0,[[0,r*.5],[.4,r*(t==="attack"||t==="hurt"?1.1:.7)],[1,r*.35]],t==="die"?.7:.35,.6,{over:[1,.4,.15],up:.03,vib:[13,.08]}).air(0,.3,.4,{f:[[0,420],[1,1300]],q:3,up:.04})},bones:(e,t,r,a)=>{let i=t==="die"?1.3:t==="hurt"?.3:.75,o=0;for(;o<i;)e.ring(o,e.near(760,.4),dl,t==="die"?1:.7,1.3),o+=e.near(t==="die"?.07:.055,.7);ae(e,0,.5,{f:[[0,r],[.4,r*1.15],[1,r*.7]],dur:i,rough:.35,breath:1,form:ce(a,tt).map(([s,n,l])=>[s*1.1,n*.55,l])}),e.echo([.013,.023],.4,3600)}},Qo={"Glow Deer":["deer",300,1],"Crystal Wolf":["wolf",118,1.05],"Ember Fox":["fox",330,.8],"Sky Manta":["manta",210,1],"Prism Stag":["stag",190,1.2],"Mossback Bear":["bear",72,1.55],"Sixstride Lynx":["cat",150,.95],Glimmernewt:["newt",170,.85],"Shardtusk Boar":["boar",105,1.15],Grovekin:["spirit",520,1],"Cinderback Drake":["lizard",88,1.25],"Runestone Golem":["golem",48,1.9],"Duskwing Moth":["moth",780,1],Mirejaw:["croc",62,1.6],Stormgryph:["eagle",165,1.05],"Meadow Hare":["hare",760,.55],Cragram:["ram",205,1.05],Shellback:["turtle",84,1.3],"Lumen Snail":["snail",520,1],"Drift Jelly":["jelly",392,1],Sporemaw:["ent",58,1.7],"Magma Hound":["hound",96,1.15],Paleguard:["knight",92,1.2],Gemweaver:["spider",1500,1],Briarheart:["ent",74,1.45],Rimeheart:["frost",52,1.8],Veilmoth:["darkmoth",260,1],"Gloom Wisp":["wisp",240,1],"Cave Skitter":["spider",2500,1],"Dune Stalker":["lizard",130,.95],Silverfin:["fish",900,1],"Ribbon Eel":["fish",520,1],Lanternjaw:["fish",330,1],"Deepsong Leviathan":["whale",86,1],"Kaldrath, the Forgeborn":["titan",40,2.3],"The Aether Sentinel":["construct",98,1],"Aurelith, the Skywyrm":["wyrm",62,1.7],Mycelarch:["ent",42,2.2],"Reef Darter":["fish",1100,.7],Bluefin:["fish",480,1.2],"Sea Turtle":["turtle",96,1.1],"Tide Crab":["crab",980,.9],"Reef Octopus":["jelly",300,.9],"Glow Jelly":["jelly",430,1.1],"Sea Manta":["manta",190,1.3],"Reef Shark":["fish",140,1.6],"Storm Roc":["eagle",120,1.8],"Thistlehorn Goat":["ram",240,.9],"Velvet Mole":["newt",300,.5],"Copperback Jackal":["hound",210,.8],"Stonehoof Ox":["bear",82,1.7],"Brindle Hyena":["hound",260,.9],"Pale Lynx":["cat",170,.9],"Tangleweb Spider":["spider",1700,1],"Gilded Scarab":["crab",1200,.6],"Moss Tortoise":["turtle",76,1.4],"Quill Rat":["hare",900,.4],"Duskmane Horse":["stag",170,1.3],"Ironjaw Badger":["boar",130,.8],"Spore Hopper":["jelly",500,.6],"Ash Hound":["hound",105,1],"Briar Wolf":["wolf",112,1.1],"Crystal Mole":["newt",380,.5],Sandstrider:["eagle",300,1.2],Needleback:["boar",150,.9],Gloomrat:["cat",700,.5],"Heather Sheep":["ram",260,.9],"Marsh Newt":["newt",200,.5],"Pyre Beetle":["crab",900,.7],"Frostmane Elk":["stag",150,1.4],"Dust Grouse":["eagle",700,.5],"Tunnel Worm":["lizard",70,1.4],"Amber Scorpion":["spider",1900,.7],"Elder Stag":["stag",120,1.5],"Coal Crab":["crab",800,.9],"Mist Panther":["cat",130,1.1],"Sable Marten":["fox",420,.6],"Sunplume Finch":["hare",1500,.3],"Dusk Owl":["eagle",220,.8],Cloudwhale:["whale",64,2.2],"Ember Kite":["eagle",190,.9],"Frostwing Bat":["moth",900,.6],"Gossamer Moth":["moth",1100,.4],Thunderhawk:["eagle",140,1.2],"Bloom Hummer":["hare",1800,.2],"Ashen Crow":["eagle",480,.6],Skyjelly:["jelly",350,1],"Vapour Wisp":["wisp",300,.7],"Sun Eagle":["eagle",150,1.2],"Ribbon Kite":["manta",260,.9],"Biting Swarm":["moth",1400,.8],"Lantern Swarm":["moth",1200,.7],"Storm Petrel":["eagle",800,.5],"Glide Draco":["lizard",340,.7],"Lunar Moth":["moth",950,.6],"Carrion Vulture":["eagle",200,1.1],"Aether Ray":["manta",170,1.4],"Kelp Horse":["fish",700,.7],"Garnet Grouper":["fish",240,1],Sailfin:["fish",1300,.5],"Deep Angler":["fish",120,1.2],"Hammerjaw Shark":["fish",90,1.8],"Spined Lionfish":["fish",600,.7],"Pearl Clam":["snail",300,.8],"Tidal Eel":["fish",380,1],"Coral Crab":["crab",1e3,.8],"Frostfin Salmon":["fish",800,.7],"Gulper Eel":["fish",100,1.4],"Lantern Shark":["fish",110,1.5],"Reef Mantis":["crab",1500,.6],"Velvet Octopus":["jelly",260,.9],"Spineback Turtle":["turtle",70,1.5],"Ghost Koi":["fish",500,.8],"Brine Serpent":["wyrm",90,1.8],"Ocean Sunfish":["fish",180,1.6],"Needlefish School":["fish",1400,.6],"Kraken Whelp":["jelly",60,2],"The Gravemaw":["wyrm",55,2.4],"Widow Squid":["jelly",90,1.6],"Thornback Ray":["manta",150,1.4],"Emberscale Fish":["fish",1e3,.5],"Crystal Jelly":["jelly",460,.9],"Sawtooth Barracuda":["fish",200,1.1],"Deepmaw Leviathan":["whale",44,2.6],"Bubble Crab":["crab",1300,.5],"Tidesinger Whale":["whale",58,2.4],"Crown Urchin":["crab",1100,.6],"Mudskipper Hound":["hound",240,.7],"River Otter":["fox",380,.6],"Bog Frog":["newt",240,.5],"Snapjaw Turtle":["turtle",90,1.1],"Lagoon Drake":["lizard",100,1.3],"Scalejaw Croc":["croc",58,1.7],"Rain Salamander":["newt",260,.5],"Tidal Wolf":["wolf",125,1],"Swamp Stag":["stag",160,1.3],"Foam Crab":["crab",1250,.5],"Creek Serpent":["lizard",200,1],"Heron Stalker":["eagle",320,.9],"Dambuilder Beaver":["boar",180,.8],"Plated Newt":["newt",220,.6],"Marsh Lion":["bear",95,1.4],Otterhound:["hound",190,.9],"Glowbelly Toad":["newt",180,.6],"Estuary Ray":["manta",180,1.2],"Walking Catfish":["fish",420,.7],"Kingfisher Drake":["eagle",540,.7],Loamback:["digger",150,.9],Quillback:["quilled",260,.75],Mossneck:["browser",58,2],Snowmantle:["yak",66,1.6],Tidestrider:["crane",430,.8],"Glint Jackdaw":["crow",520,.55],"Echo Bat":["bat",4600,1],"Glass Skimmer":["zip",190,1],"Honeywing Swarm":["hive",215,1],Shoreclaw:["crab",900,1.1],"Briar Snare":["snare",88,1.2],"Mire Ooze":["ooze",240,1],"Hollow Archer":["bones",118,1]},cl=new Set(["golem","ent","knight","frost","titan","construct","wyrm","wisp","spirit","snail","jelly","moth","darkmoth","manta","spider","fish","whale","bat","zip","hive","crab","snare","ooze","bones"]),pd=new Set(["titan","construct","wyrm","whale"]);Object.assign(Qo,tn);for(let[e,[t,r,a]]of Object.entries(Qo))for(let i of xl){let o=pd.has(t)||e==="Mycelarch";L(`${i}:${e}`,3,(o?-11:i==="call"?-20:i==="hurt"?-18:-16)-(r>500?5:0),o?150:a>2.5?240:30+Math.min(40,a*22),t==="whale"?5:o?3.6:t==="wolf"&&i==="call"?3:2.3,s=>{if(Qr[t](s,i,s.near(r,.07)*(cl.has(t)?{call:1,warn:.84,attack:1.22,hurt:1.45,die:.8}[i]:1),a),i==="attack"&&cl.has(t)){let n=Math.floor(s.sr*(o?1.5:.62));for(let l=0;l<s.d.length;l++)s.d[l]*=l<n*.6?1:Math.max(0,1-(l-n*.6)/(n*.4))**1.5}},"life")}var Xo={spore_crown:["ent",44,2.7],cindermaw:["hound",58,2.3],pale_sentinel:["knight",68,2.1],gemweaver:["spider",820,2.5],briarheart:["ent",52,2.7],rimeheart:["frost",42,2.8],veilmoth:["darkmoth",190,2.2],forgeheart:["titan",34,3],aether_sentinel:["construct",80,2.4],storm_wyrm:["wyrm",47,2.7]};for(let e of Oi){let t=Xo[e.id];if(!t)continue;let[r,a,i]=t,o=e.scale>=2.5;for(let s of xl)L(`${s}:${e.name}`,3,-12,170,r==="wyrm"||r==="titan"?4.2:3,n=>{Qr[r](n,s,n.near(a,.05),i),o&&(n.echo([.17,.34,.53,.74],.32,1400),n.warm(1.25))},"life")}var md=new Map(Object.entries(Qo));for(let e of Oi)Xo[e.id]&&md.set(e.name,Xo[e.id]);L("dig",5,-21,30,.6,e=>{for(let t=0;t<3;t++){let r=t*.13*e.near(1,.2);e.air(r,.12,.8,{f:[[0,900],[1,380]],q:.7,up:.015,pink:!0}).grains(r,.16,26,.45,{f:[500,3200],ms:[2,9]})}},"life"),L("rattle",4,-20,24,1.3,e=>{let t=0,r=0;for(;t<1.1;)e.ring(t,e.near(1700,.25),[[1,1,.012],[1.7,.7,.01],[2.9,.4,.006]],.9*(.5+.5*Math.min(1,t*3)),.6),t+=.024*e.near(1,.35),r++;e.air(0,1.1,.18,{f:4200,q:.8,up:.2})},"life"),L("quills",3,-15,30,.6,e=>{for(let t=0;t<16;t++)e.air(e.r()*.12,.09,.4,{f:[[0,e.near(3800,.3)],[1,1300]],q:2,up:.006});for(let t=0;t<9;t++)e.ring(.12+e.r()*.2,e.near(620,.4),ie,.5,1)},"life"),L("buzz",5,-29,14,1.1,e=>{for(let t=0;t<5;t++){let r=205*e.near(1,.12);e.tone(e.r()*.2,[[0,r*.96],[.5,r*1.06],[1,r*.97]],.8,.18,{over:[1,.7,.5,.34,.2],vib:[e.near(7,.5),.025],up:.2})}},"life"),L("zip",4,-27,14,.3,e=>{e.tone(0,[[0,160],[.4,260],[1,190]],.24,.4,{over:[1,.7,.4,.25],up:.02}).air(0,.2,.3,{f:[[0,1200],[.4,3600],[1,1500]],q:1.2,up:.03})},"life"),L("snapjaw",3,-13,34,.7,e=>{e.air(0,.1,.5,{f:[[0,600],[1,3e3]],q:.8,up:.05}).ring(.08,190,ie,1.4,1.2).thump(.08,150,60,.12,1).grains(.06,.4,50,.5,{f:[1600,7e3],ms:[1,6]})},"life"),L("squelch",5,-23,20,.45,e=>{e.air(0,.14,.7,{f:[[0,1100],[1,260]],q:1.6,up:.01}).thump(.01,130,60,.09,.8);for(let t=0;t<5;t++)Ye(e,.05+e.r()*.2,e.near(330,.5),.5)},"life"),L("snip",4,-22,14,.95,e=>{for(let t of[0,.22])e.air(t,.09,.4,{f:[[0,2600],[1,5400]],q:1.6,up:.03}).ring(t+.08,e.near(3100,.08),Me,.3,.25).air(t+.09,.1,.25,{f:1500,q:.7,pink:!0})},"life"),L("leaf",5,-27,20,.5,e=>{e.grains(0,.42,46,.5,{f:[1700,8e3],ms:[1,7]}).air(0,.3,.2,{f:3e3,q:.6,up:.06})},"life"),L("tread",4,-17,40,.6,e=>{e.thump(0,80,32,.28,1.4).air(0,.14,.5,{f:420,type:"l"}).grains(.02,.2,18,.25,{f:[700,3500],ms:[2,7]})},"life"),L("flap",5,-23,34,.4,e=>{e.air(0,.28,.9,{f:[[0,300],[.4,800],[1,260]],q:.7,up:.07,pink:!0})},"life"),L("hoof",5,-26,26,.2,e=>{e.thump(0,170,80,.05,.7).ring(0,e.near(430,.15),za,.8,1.6)},"life"),L("paw",5,-33,14,.15,e=>{e.thump(0,120,70,.05,.4).air(0,.05,.3,{f:900,q:.7})},"life");var Fe=(e,t,r,a)=>L("bed_"+e,1,t,0,r+1.6,a,"place",1.6),fe=(e,t,r)=>Array.from({length:t+1},(a,i)=>[i/t,r+(1-r)*e.r()]);Fe("wind",-29,13,e=>{let t=e.len;e.air(0,t,.8,{f:Array.from({length:15},(r,a)=>[a/14,220+e.r()*360]),q:.8,amp:fe(e,14,.35),pink:!0}).air(0,t,.16,{f:Array.from({length:12},(r,a)=>[a/11,700+e.r()*900]),q:3.5,amp:fe(e,16,0)})}),Fe("leaves",-33,11,e=>{let t=e.len;e.air(0,t,.3,{f:3400,q:.4,amp:fe(e,18,.12)}).grains(0,t,900,.3,{f:[2200,8500],ms:[1,6],early:1,amp:fe(e,18,.1)})}),Fe("high",-28,12,e=>{let t=e.len;e.air(0,t,.8,{f:Array.from({length:13},(r,a)=>[a/12,380+e.r()*700]),q:2.6,amp:fe(e,13,.25)}).air(0,t,.6,{f:240,type:"l",amp:fe(e,9,.4),pink:!0})}),Fe("fall",-24,9,e=>{let t=e.len;e.air(0,t,.8,{f:700,q:.4,amp:[[0,1],[1,1]],pink:!0}).air(0,t,.35,{f:2600,q:.4,amp:fe(e,30,.7)}).air(0,t,.7,{f:130,type:"l",amp:fe(e,20,.6)})}),Fe("shore",-30,12,e=>{let t=e.len;for(let r=0;r<6;r++)e.air(r*t/6.4,t/4.5,.5,{f:[[0,500],[.45,1500],[1,600]],q:.5,amp:[[0,0],[.4,1],[1,0]],pink:!0});for(let r=0;r<60;r++)Ye(e,e.r()*(t-.2),e.near(800,.5),.05)}),Fe("rain",-26,9,e=>{let t=e.len;e.air(0,t,.36,{f:5200,q:.4,amp:fe(e,20,.75)}).air(0,t,.25,{f:900,q:.5,amp:fe(e,20,.7),pink:!0}).grains(0,t,2600,.34,{f:[1600,8e3],ms:[.5,3],early:1})}),Fe("roof",-27,9,e=>{let t=e.len;for(let r=0;r<420;r++)e.ring(e.r()*(t-.1),e.near(420,.4),ie,.25*e.r(),1.5);e.air(0,t,.2,{f:500,q:.5,amp:fe(e,16,.6),pink:!0})}),Fe("cave",-33,14,e=>{let t=e.len;e.air(0,t,.9,{f:110,q:1.2,type:"l",amp:fe(e,9,.4),pink:!0}).air(0,t,.1,{f:Array.from({length:10},(r,a)=>[a/9,260+e.r()*240]),q:7,amp:fe(e,9,0)})}),Fe("fire",-28,9,e=>{let t=e.len;e.air(0,t,.35,{f:260,q:.6,type:"l",amp:fe(e,60,.4),pink:!0}).air(0,t,.08,{f:1700,q:.5,amp:fe(e,70,.1)}).grains(0,t,150,.8,{f:[900,6500],ms:[.8,6],early:1});for(let r=0;r<8;r++)e.ring(e.r()*(t-.2),e.near(700,.5),ie,.7,.6)}),Fe("lava",-28,11,e=>{let t=e.len;e.air(0,t,.9,{f:95,type:"l",q:1,amp:fe(e,20,.5),pink:!0});for(let r=0;r<40;r++){let a=e.r()*(t-.4);e.tone(a,[[0,e.near(70,.3)],[1,150]],.2,.5,{over:[1,.4],up:.05})}e.grains(0,t,90,.2,{f:[1200,5e3],early:1})}),Fe("night",-34,12,e=>{let t=e.len;for(let r=0;r<4;r++){let a=e.near(4100,.13),i=e.near(.62,.3);for(let o=e.r()*i;o<t-.3;o+=i*e.near(1,.08))for(let s=0;s<3;s++)e.tone(o+s*.036,a,.028,.16/(r+1),{up:.006,shape:1})}}),Fe("swamp",-33,12,e=>{let t=e.len;for(let r=0;r<46;r++)Ye(e,e.r()*(t-.3),e.near(260,.5),.3);e.air(0,t,.3,{f:300,type:"l",amp:fe(e,10,.4),pink:!0})}),Fe("snow",-31,12,e=>{e.air(0,e.len,.6,{f:1400,q:.5,amp:fe(e,16,.3),pink:!0}).air(0,e.len,.12,{f:5200,q:.5,amp:fe(e,24,0)})}),Fe("sand",-29,11,e=>{e.air(0,e.len,.7,{f:2100,q:.4,amp:fe(e,18,.25),pink:!0}).grains(0,e.len,1100,.1,{f:[3e3,9500],ms:[.4,1.5],early:1,amp:fe(e,18,.2)})}),Fe("under",-26,10,e=>{e.air(0,e.len,1,{f:170,type:"l",q:.9,amp:fe(e,10,.6),pink:!0});for(let t=0;t<34;t++)Ye(e,e.r()*(e.len-.3),e.near(330,.5),.12)}),Fe("hum",-35,12,e=>{let t=e.len;for(let[r,a]of[[98,.5],[147,.35],[196,.25],[294,.14]])e.tone(0,r,t,a,{over:[1,.25,.1],amp:fe(e,7,.4),vib:[.3,.002]})});var gd=(e,t,r,a,i,o)=>e.tone(t,[[0,r],[1,a]],i,o,{over:[1,.12],amp:[[0,0],[.2,1],[.75,.8],[1,0]]}),Le=(e,t,r,a,i,o)=>L("now_"+e,t,r,a,i,o,"place");Le("bird",6,-27,60,1.6,e=>{let t=e.near(3100,.2),r=3+Math.floor(e.r()*5),a=0;for(let i=0;i<r;i++){let o=1+(e.r()-.4)*.5,s=.05+e.r()*.09;gd(e,a,t*o,t*o*(.8+e.r()*.45),s,.6),a+=s+.03+e.r()*.08}}),Le("warble",5,-28,60,1.8,e=>{let t=e.near(2300,.2);e.tone(0,Array.from({length:9},(r,a)=>[a/8,t*(.85+e.r()*.5)]),1.1,.6,{over:[1,.1],vib:[19,.03],amp:fe(e,9,0)})}),Le("dove",4,-27,60,1.7,e=>{let t=e.near(480,.08);[[0,.2,1],[.27,.45,1.12],[.82,.25,.96],[1.12,.25,.96]].forEach(([r,a,i])=>e.tone(r,[[0,t*i*.94],[.3,t*i],[1,t*i*.92]],a,.6,{over:[1,.12],up:.05,shape:1.2}))}),Le("tropic",5,-27,70,1.6,e=>{let t=e.near(1300,.25),r=2+Math.floor(e.r()*4);for(let a=0;a<r;a++)ae(e,a*.24,.6,{f:[[0,t*.8],[.4,t*1.3],[1,t*.9]],dur:.17,rough:.25,breath:.2,form:[[1700,300,1],[3e3,400,.6]]})}),Le("owl",4,-26,80,2,e=>{let t=e.near(330,.08);[[0,.3],[.5,.14],[.7,.14],[.95,.55]].forEach(([r,a])=>e.tone(r,[[0,t*.93],[.25,t],[1,t*.9]],a,.6,{over:[1,.1],up:.04,shape:1.1})),e.echo([.2,.34],.2,900)}),Le("cricket",5,-34,26,.9,e=>{let t=e.near(4600,.1);for(let r=0;r<6;r++)e.tone(r*.1,t,.05,.5,{up:.01,shape:1,vib:[90,.02]})}),Le("frog",6,-26,50,.9,e=>{let t=e.near(150,.4);for(let r=0;r<1+Math.floor(e.r()*3);r++)ae(e,r*.26,.8,{f:[[0,t],[1,t*1.25]],dur:.16,rough:.1,breath:.05,form:[[520,90,1],[1300,160,.6]],purr:[52,.85]})}),Le("drip",6,-27,40,1.2,e=>{Ye(e,0,e.near(1150,.35),.8),e.air(0,.01,.2,{f:4e3}).echo([.11,.19,.31,.44],.42,2600)}),Le("rocks",4,-28,50,1.6,e=>{for(let t=0;t<7;t++)e.ring(e.r()*.8,e.near(700,.5),Ar,.8*e.r(),1.2);e.echo([.13,.27,.4],.45,1500)}),Le("groan",4,-29,70,3,e=>{ae(e,0,.8,{f:[[0,52],[.4,66],[1,44]],dur:2.1,rough:.35,breath:.6,form:[[300,70,1],[620,110,.5]],amp:[[0,0],[.4,1],[1,0]]}),e.echo([.17,.35,.53],.4,700)}),Le("icecrack",4,-26,70,1.4,e=>{e.tone(0,[[0,2600],[.1,900],[1,260]],.35,.6,{over:[1,.3],shape:4}).ring(0,e.near(1600),De,.3,.4).echo([.09,.2,.33],.35,2600)}),Le("chime",6,-29,50,2.6,e=>{let t=1+Math.floor(e.r()*3);for(let r=0;r<t;r++)e.ring(r*e.near(.24,.5),e.pick([784,880,988,1175,1319,1568]),De,.4,.7,.002)}),Le("creak",4,-29,50,1.4,e=>{let t=0,r=e.near(170,.2);for(let a=0;t<.9;a++)e.ring(t,r*(1+Math.sin(a*.2)*.15),ie,.5,3,.02),t+=.02+e.r()*.03}),Le("ember",5,-29,30,.6,e=>{e.grains(0,.35,12,.8,{f:[900,6e3],ms:[1,5]}).ring(0,e.near(800,.3),ie,.6,.6)}),Le("rumble",3,-22,200,3.4,e=>{e.air(0,3.2,1,{f:[[0,70],[.4,130],[1,60]],type:"l",q:.8,amp:[[0,0],[.3,1],[.6,.5],[1,0]],pink:!0})}),Le("whisper",5,-31,40,1.4,e=>{e.throat(0,{f:160,dur:1.1,rough:.2,breath:1,form:[[600,90,1],[1500,130,.9],[2800,200,.6]],open:[[0,.8],[.3,1.2],[.6,.85],[1,1.1]],amp:fe(e,9,0)},.8)}),Le("spore",5,-30,30,.8,e=>{e.thump(0,260,120,.12,.6).air(.02,.4,.4,{f:[[0,700],[1,2600]],q:1.3,up:.05})}),Le("gust",4,-25,200,3,e=>{e.air(0,2.8,.9,{f:[[0,260],[.5,760],[1,240]],q:1.4,amp:[[0,0],[.45,1],[1,0]],pink:!0})}),Le("thunder_near",3,-9,400,4,e=>{for(let t=0;t<5;t++)e.air(t*.04*e.near(1,.5),.09,1.2,{f:e.near(2200,.4),q:.5});e.thump(.05,85,26,.8,1.6).air(.05,3.6,1.6,{f:[[0,700],[.2,260],[1,70]],type:"l",q:.6,amp:[[0,1],[.12,.7],[.2,.95],[.45,.4],[.55,.5],[1,0]],pink:!0}).warm(1.5)}),Le("thunder_far",4,-17,400,4.4,e=>{e.air(0,4.2,1.4,{f:[[0,150],[.4,190],[1,60]],type:"l",q:.6,amp:[[0,0],[.12,.9],[.25,.5],[.4,1],[.7,.35],[1,0]],pink:!0})});var it=60/96.2,Be=it*4,rt={E1:41.2,G1:49,B1:61.7,C2:65.4,D2:73.4,E2:82.4,G2:98,A2:110,B2:123.5,C3:130.8,D3:146.8,E3:164.8,G3:196,A3:220,B3:246.9,D4:293.7,E4:329.6,G4:392,A4:440,B4:493.9,D5:587.3,E5:659.3,G5:784},ki=(e,t,r,a,i)=>L("mus_"+e,1,t,0,r*Be+a,i,"music",-a),Ua=(e,t,r,a=1)=>e.thump(t,118*a,46*a,.42,1.3*r).air(t,.09,.35*r,{f:[[0,900],[1,260]],q:.6,type:"l"}).ring(t,150*a,za,.5*r,3),Li=(e,t,r,a,i,o=1)=>e.tone(t,r*e.near(1,.002),a,i,{over:[1,.55*o,.42*o,.25*o,.16*o,.1*o,.06*o],amp:[[0,0],[Math.min(.4,.05/a),1],[.6,.75],[1,0]],vib:[5.2,.004]}).tone(t,r*1.004,a,i*.6,{over:[1,.4*o,.3*o,.15*o],amp:[[0,0],[.2,1],[1,0]]}),Ci=(e,t,r,a,i)=>e.tone(t,r,a,i,{over:[1,.8,.6,.35,.2,.1],amp:[[0,0],[.12,.7],[.4,1],[.8,.8],[1,0]],vib:[4.8,.003]}).air(t,a*.5,i*.12,{f:r*4,q:1.5,up:.1});ki("danger",-21,8,2,e=>{let t=["E2","E2","C2","D2","E2","E2","G2","D2"];for(let r=0;r<8;r++){let a=r*Be,i=rt[t[r]];for(let o=0;o<8;o++)Li(e,a+o*it*.5,o%4==3?i*1.5:i,it*.42,o%4==0?.34:.22,.7);Ua(e,a,.9),Ua(e,a+it*1.5,.45,1.25),Ua(e,a+it*2,.7),r%2&&Ua(e,a+it*3.5,.5,1.25),e.grains(a+it,.08,10,.12,{f:[4e3,9e3]}).grains(a+it*3,.08,10,.12,{f:[4e3,9e3]})}Li(e,Be*2,rt.G3,Be*1.9,.09),Li(e,Be*6,rt.B3,Be*1.9,.09)}),ki("boss",-16,8,2.4,e=>{let t=[["E1","E2","B2","G3"],["E1","E2","B2","E3"],["C2","C2","G2","E3"],["D2","D2","A2","D3"],["E1","E2","B2","G3"],["G1","G2","B2","D3"],["C2","C2","G2","E3"],["B1","B1","B2","D3"]],r=["E4","G4","A4","B4","E4","D4","E4","B3"];for(let a=0;a<8;a++){let i=a*Be,[o,s,n,l]=t[a].map(h=>rt[h]);Ci(e,i,s,Be*.96,.3),Ci(e,i,n,Be*.96,.22),Ci(e,i,l,Be*.96,.16),e.tone(i,o,Be,.4,{over:[1,.4],shape:1});for(let h=0;h<16;h++)Li(e,i+h*it*.25,h%6==0?l:h%3==0?+n:s*2,it*.2,h%4?.1:.17,1);for(let[h,d,c]of[[0,1,.85],[.75,.5,1.2],[1.5,.7,1],[2,1,.85],[2.75,.5,1.2],[3,.6,1.2],[3.5,.75,1]])Ua(e,i+h*it,d*1.15,c);Ci(e,i+it*(a%2?2:0),rt[r[a]],it*1.9,.16)}e.ring(0,196,Me.map(([a,i,o])=>[a*.7,i,o*5]),.35,4).warm(1.2)}),ki("cave",-29,8,3,e=>{for(let t=0;t<8;t+=2){let r=t*Be;e.tone(r,t%4?rt.D2:rt.G1,6.98960498960499,.4,{over:[1,.35,.12],amp:[[0,0],[.3,1],[.7,.9],[1,0]],vib:[.4,.003]}).tone(r,t%4?rt.A2:rt.D3,6.98960498960499,.12,{over:[1,.2],amp:[[0,0],[.5,1],[1,0]]})}for(let[t,r]of[[1,"D4"],[2.5,"G4"],[4.75,"B3"],[6.25,"A4"]])e.ring(t*Be,rt[r],De,.09,1.4,.002).ring(t*Be+.31,rt[r],De,.035,2,.002)}),ki("night",-31,8,3,e=>{[["G2","D3","B3"],["E2","B2","G3"],["C3","G3","E4"],["D3","A3","D4"]].forEach((t,r)=>t.forEach((a,i)=>e.tone(r*Be*2,rt[a],7.38960498960499,.2-i*.04,{over:[1,.25,.08],amp:[[0,0],[.35,1],[.7,.9],[1,0]],vib:[4.1,.002]})));for(let[t,r]of[[.5,"D5"],[1.25,"B4"],[2.5,"G4"],[3.75,"E5"],[4.5,"G5"],[5.5,"E5"],[6.5,"A4"],[7.25,"D5"]])e.ring(t*Be,rt[r],De.map(([a,i,o])=>[a,i,o*1.5]),.12,1.3,.002)});var np=236-Kh;var es=900,ts=300,Ga=new Map,yl=["Salt","Ember","Glimmer","Thorn","Aether","Bramble","Coral","Frost","Honey","Stone","Willow","Cinder","Pearl","Raven","Tide","Moss"],wl=["marsh","ford","wick","haven","brook","fell","holm","reach","gate","moor","crest","bay"];function bd(e,t,r){let a=`${e.seed}:${e.v}:${t}:${r}`;if(Ga.has(a))return Ga.get(a);let i=null,o=e.seed,s=(t+.25+.5*j(t,r,o+3100))*es,n=(r+.25+.5*j(t,r,o+3101))*es,l=qe[e.biome(s,n)].word,h=Oi.filter(c=>c.land===l),d=pa(e,Math.floor(s/Pt),Math.floor(n/Pt),$t);if(h.length&&j(t,r,o+3102)<.6&&!(d&&Math.hypot(d.x-s,d.z-n)<135)){let c=h[Math.floor(j(t,r,o+3103)*h.length)%h.length],u=e.height(s,n),f=!!Nt.find(m=>m.name===c.like)?.flies;(Nt.find(m=>m.name===c.like)?.swims?u<-3:f?u>2:u>1.2&&u<70)&&(i={key:a,def:c,x:s,y:u,z:n,seed:Math.floor(j(t,r,o+3104)*1e9)})}return Ga.set(a,i),i}var _d=class{constructor(e){this.gen=e}well(e,t){let r=this.gen.seed+1200;if(j(e,t,r)>.5)return null;let a=(e+.2+.6*j(e,t,r+1))*ts,i=(t+.2+.6*j(e,t,r+2))*ts,o=this.gen.height(a,i);return o<1.5||o>95||Math.abs(this.gen.height(a+3,i)-o)+Math.abs(this.gen.height(a,i+3)-o)>2.4?null:{key:`w${e}:${t}`,kind:"well",x:a,y:Math.floor(o*4)/4,z:i,tier:0,r:0}}},Ml=es,Sl=ts,El=(e,t,r)=>(Ga.size>2e4&&Ga.clear(),bd(e,t,r)),Tl=(e,t,r)=>new _d(e).well(t,r),Al=(e,t,r)=>{let a=Math.floor(j(t,r,e.seed+2103)*1e9)+7;return yl[Math.floor(j(a,1,77)*yl.length)]+wl[Math.floor(j(a,2,77)*wl.length)]};var vd=e=>String(e??"").trim().slice(0,40)||"aetheria",xd=(e,t=2)=>new ul(vd(e),t),yd=460,Tt={x:0,z:52},Pi=(e,t,r)=>{let a=[];for(let i=Math.floor((Tt.x-e)/t);i<=(Tt.x+e)/t;i++)for(let o=Math.floor((Tt.z-e)/t);o<=(Tt.z+e)/t;o++){let s=r(i,o);s&&(s.far=Math.hypot(s.x-Tt.x,s.z-Tt.z),Math.abs(s.x-Tt.x)<=e&&Math.abs(s.z-Tt.z)<=e&&a.push(s))}return a.sort((i,o)=>i.far-o.far)},wd=(e,t)=>Pi(t,Ml,(r,a)=>{let i=El(e,r,a);return i&&{id:i.def.id,x:i.x,y:i.y,z:i.z}}),Md=(e,t)=>Pi(t,Pt,(r,a)=>{let i=pa(e,r,a,$t);return i&&{name:Al(e,r,a),style:i.style,sea:i.sea!==null,x:i.x,y:i.y,z:i.z}}),Sd=(e,t)=>Pi(t,yd,(r,a)=>{let i=e.dungeonAt(r,a);return i&&{x:i.x+66,z:i.z,ax:i.x,tier:i.tier,rooms:i.rooms.length}}),Ed=(e,t)=>Pi(t,Sl,(r,a)=>{let i=Tl(e,r,a);return i&&{x:i.x,z:i.z}});function Td(e,t,r,a,i,o,s){for(let n=0;n<i;n++){let l=r+(n+.5)*a,h=e.height(l,t),d;if(h<0){let c=Math.min(1,-h/14);d=[28+-18*c,74+-46*c,102+-50*c]}else{let c=Er[qe[e.biome(l,t)].surface].color,u=e.height(l+a,t+a),f=Math.min(1.25,.62+Math.min(.75,h/130)+Math.max(-.16,Math.min(.16,(h-u)/a*.5)));d=[(c>>16&255)*f,(c>>8&255)*f,(c&255)*f]}o[s++]=Math.min(255,d[0]),o[s++]=Math.min(255,d[1]),o[s++]=Math.min(255,d[2]),o[s++]=255}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=0;self.onmessage=async({data:{seed:t,version:r,radius:a,size:i}})=>{let o=++e;try{let s=xd(t,r);self.postMessage({type:"places",job:o,seed:s.name,start:Tt,bosses:wd(s,a),towns:Md(s,a),halls:Sd(s,a),wells:Ed(s,Math.min(a,2500))});let n=a*2/i;for(let[l,h]of[[4,24],[1,8]]){let d=Math.ceil(i/l);for(let c=0;c<d;c+=h){let u=Math.min(h,d-c),f=new Uint8ClampedArray(d*u*4);for(let m=0;m<u;m++)Td(s,Tt.z-a+(c+m+.5)*n*l,Tt.x-a,n*l,d,f,m*d*4);if(self.postMessage({type:"map",job:o,n:d,y:c,rows:u,px:f},[f.buffer]),await new Promise(m=>setTimeout(m)),o!==e)return}}self.postMessage({type:"done",job:o})}catch(s){self.postMessage({type:"error",job:o,text:String(s?.message??s)})}}}})();
