(()=>{var Pr=new Int32Array(16384),Or=new Float64Array(16384),Ur=new Float64Array(16384),Fr=e=>Math.imul(e,-1640531535)>>>18;function Br(e,t){let r=Math.imul(e^e>>>13,1274126177);r=((r^r>>>16)>>>0)/4294967296*6.283185307,Pr[t]=e,Or[t]=Math.cos(r),Ur[t]=Math.sin(r)}Br(0,Fr(0));function xt(e,t,r){let a=Math.floor(e),i=Math.floor(t),o=e-a,s=t-i,n=o*o*o*(o*(o*6-15)+10),l=s*s*s*(s*(s*6-15)+10),h=Math.imul(a,374761393)+Math.imul(i,668265263)+Math.imul(r,1442695041)|0,d=h+374761393|0,c=h+668265263|0,u=d+668265263|0,p=Fr(h);Pr[p]!==h&&Br(h,p);let m=Or[p]*o+Ur[p]*s,g=Fr(d);Pr[g]!==d&&Br(d,g);let b=Or[g]*(o-1)+Ur[g]*s,v=Fr(c);Pr[v]!==c&&Br(c,v);let M=Or[v]*o+Ur[v]*(s-1),S=Fr(u);Pr[S]!==u&&Br(u,S);let A=Or[S]*(o-1)+Ur[S]*(s-1);return(m+(b-m)*n+(M-m+(m-b+A-M)*n)*l)*1.41}var vt=4096,wo=(e,t)=>(Math.imul(e*8|0,73856093)^Math.imul(t*8|0,19349663))>>>7&vt-1,fa=class{x=new Float64Array(vt).fill(NaN);z=new Float64Array(vt);v=new Float64Array(vt);rx=new Float64Array(vt).fill(NaN);rz=new Float64Array(vt);r0=new Float64Array(vt);r1=new Float64Array(vt);r2=new Float64Array(vt)};function Mo(e,t,r,a){let i=e.kept??=new fa,o=wo(t,r);if(i.x[o]===t&&i.z[o]===r)return i.v[o];let s=a(e,t,r);return e.digging?s:(i.x[o]=t,i.z[o]=r,i.v[o]=s)}var ua=[0,0,0];function So(e,t,r){let a=e.kept??=new fa,i=wo(t,r);if(a.rx[i]!==t||a.rz[i]!==r){let o=e.regionOf(t,r);a.rx[i]=t,a.rz[i]=r,a.r0[i]=o[0],a.r1[i]=o[1],a.r2[i]=o[2]}return ua[0]=a.r0[i],ua[1]=a.r1[i],ua[2]=a.r2[i],ua}var sh=new Float32Array(49152),nh=new Int8Array(65536),lh=new Uint8Array(65536),hh=new Uint32Array(49152);var dh=new Int32Array(4352);var ii=3,Dn=28,Nn=30,Eo=8,nr=e=>{if(e<=ii)return e;let t=e-ii;return e+Dn*t*t/(t*t+Nn)},sr=(e,t,r)=>{let a=Math.max(0,Math.min(1,(r-e)/(t-e)));return a*a*(3-2*a)},Hr=32,Pn=14,ko=44,On=9,Lo=38,Un=84,Fn=118;function Bn(e,t,r){let a=e.shelves??=new Map,i=Math.floor(t/Hr),o=Math.floor(r/Hr),s=i*4194304+o,n=a.get(s);if(n!==void 0)return n;a.size>6e3&&a.clear();let l=(i+.5)*Hr,h=(o+.5)*Hr,d=Hr*.71;e.digging=!0;let c=null;try{for(let m=Math.floor((l-175)/460);m<=Math.floor((l+145)/460);m++)for(let g=Math.floor((h-145)/460);g<=Math.floor((h+145)/460);g++){let b=e.dungeonAt(m,g);b&&Co(b,l,h)<ko+d&&(c??=[]).push(b)}}finally{e.digging=!1}let u=null,p=e.spots?.sea;if(p?.length)for(let m=0;m<p.length;m+=2){let g=(p[m]+.5)*Eo,b=(p[m+1]+.5)*Eo;Math.hypot(g-l,b-h)<Lo+d&&(u??=[]).push(g,b)}return a.set(s,n=c||u?{halls:c,squares:u}:null),n}var Co=(e,t,r)=>Math.hypot(Math.max(e.x-30-t,0,t-e.x-70),Math.max(e.z-30-r,0,r-e.z-30));function Io(e,t,r,a,i){if(a>=-ii)return a;let o=1;if(i&&(o=sr(Un,Fn,Math.hypot(t-i.x,r-i.z)),!o))return a;if(!e.digging){let d=Bn(e,t,r);if(d){for(let u of d.halls??[])o=Math.min(o,sr(Pn,ko,Co(u,t,r)));let c=d.squares;if(c)for(let u=0;u<c.length;u+=2)o=Math.min(o,sr(On,Lo,Math.hypot(c[u]-t,c[u+1]-r)));if(!o)return a}}let s=-a,n=e.basin??=e.lake(),l=Math.hypot(t-n.x,r-n.z)/(n.r*.62);l<1&&(s+=5*(1-l*l));let h=0;if(a<-11){let d=Math.abs(xt(t/430,r/430,e.seed+7090));d<.09&&(h=34*(1-sr(.03,.09,d))*sr(-.12,.1,xt(t/1100,r/1100,e.seed+7091))*sr(11,17,-a))}return a-(nr(s)+h+a)*o}var To=3,Hn=4,zn=9,Gn=10,Ao=50,Wn=51,Ro=66,Vn=67,qn=68,jn=69,$n=73;function oi(e,t,r,a,i){if(a>-4)return 0;let o=-a,s=e.seed+7100,n=xt(t/11,r/11,s),l=xt(t/46,r/46,s+1);if(i>1.25+n*.5)return o>44?Ao:To;if(o<24)return l>.22&&n>-.1?xt(t/7,r/7,s+2)>.12?Vn:n>.3?qn:o>14?jn:$n:n<-.42?Ro:0;let h=xt(t/5,r/5,s+3);return l>.24&&h>.42?h>.5?zn:Gn:o>46?n>-.05?Ao:Wn:n>.36?To:n<-.4?Ro:Hn}var yt=480,ni=66,zr=104,Do=17,Xn=40,si=2.6,pa=36.5,Ct=(e,t,r)=>{let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(r|0,1442695041)|0;return(((a=Math.imul(a^a>>>13,1274126177))^a>>>16)>>>0)/4294967296},Gr=(e,t,r)=>{let a=Math.max(0,Math.min(1,(r-e)/(t-e)));return a*a*(3-2*a)},Yn={0:"hearth hearth sylvan",1:"sylvan gem",2:"gem",3:"hearth sky hearth",4:"sylvan ember gem",5:"ember",6:"rime",7:"sky gem",8:"sylvan dune hearth",9:"sylvan tide",10:"sky ember",11:"ember gem",12:"sylvan",13:"sylvan sky gem",14:"hearth sylvan rime",15:"hearth",16:"dune",17:"tide sylvan",18:"sky hearth",19:"tide sky",20:"dune gem",21:"tide",22:"hearth sky",23:"hearth sylvan",24:"dune ember",25:"rime",26:"hearth sky"},Kn={hearth:[52,90,90,96],sylvan:[94,14,90,114],rime:[90,109,109,115],ember:[92,12,93,111],gem:[91,90,91,116],tide:[88,66,89,114],dune:[89,88,89,112],sky:[91,109,91,112]},No=[110,111,112,113,114,115,116,96],Po=new WeakMap;function Zn(e){let t=Po.get(e);return t||Po.set(e,t={map:new Map,key:NaN,site:null}),t}var Oo=4,Jn=4,li=13,It=2,Wr=zr+li+It,et=Math.ceil(Wr*2/It)+1;function Qn(e,t){if(!t?.length)return null;let r=new Float32Array(et*et),a=!1;for(let i=0;i<t.length;i+=2){let o=((t[i]+.5)*Oo-e.x+Wr)/It,s=((t[i+1]+.5)*Oo-e.z+Wr)/It,n=li/It;for(let l=Math.max(0,Math.ceil(s-n));l<=Math.min(et-1,s+n);l++)for(let h=Math.max(0,Math.ceil(o-n));h<=Math.min(et-1,o+n);h++){let d=1-Gr(Jn,li,Math.hypot(h-o,l-s)*It);d>r[l*et+h]&&(r[l*et+h]=d,a=!0)}}return a?r:null}function Uo(e,t,r){let a=e.mask;if(!a)return 0;let i=(t-e.x+Wr)/It,o=(r-e.z+Wr)/It,s=Math.floor(i),n=Math.floor(o);if(s<0||n<0||s>=et-1||n>=et-1)return 0;let l=i-s,h=o-n,d=n*et+s;return(a[d]*(1-l)+a[d+1]*l)*(1-h)+(a[d+et]*(1-l)+a[d+et+1]*l)*h}function Vr(e,t,r,a){let i=Zn(e),o=t*100003+r;if(i.key===o)return i.site;let s=i.map.get(o);return s===void 0&&i.map.set(o,s=el(e,t,r,a)),i.key=o,i.site=s}function el(e,t,r,a){let i=e.seed+2100,o=(v,M)=>e.rawHeight(v,M);if(Ct(t,r,i)<.38)return null;let s=(t+.25+.5*Ct(t,r,i+1))*yt,n=(r+.25+.5*Ct(t,r,i+2))*yt,l=o(s,n);if(l<1.4||l>58||Math.abs(o(s+4,n)-l)+Math.abs(o(s,n+4)-l)+Math.abs(o(s-4,n)-l)+Math.abs(o(s,n-4)-l)>6.5)return null;let h=null;for(let v=30;v<=62&&h===null;v+=16)for(let M=0;M<16;M++){let S=M/16*6.283;if(o(s+Math.sin(S)*v,n+Math.cos(S)*v)<.1&&o(s+Math.sin(S)*(v+22),n+Math.cos(S)*(v+22))<.1){h=S;break}}let d=l*3,c=3;for(let v=0;v<12;v++){let M=v/12*6.283,S=v%2?44:24,A=o(s+Math.sin(M)*S,n+Math.cos(M)*S);A>.5&&(d+=A,c++)}let u=(Yn[a(e.biome(s,n))]??"hearth").split(" "),p=u[Math.floor(Ct(t,r,i+6)*u.length)],m=`s${t}:${r}`,g=Math.round(Math.max(h===null?2.5:2.25,h===null?d/c:Math.min(d/c,5))*4)/4,b={key:m,cx:t,cz:r,x:s,z:n,sea:h,style:h!==null&&(p==="hearth"||Ct(t,r,i+7)<.45)?"tide":p,y:g,look:Math.floor(Ct(t,r,i+9)*1e6),way:h!==null?h+1.5708:Ct(t,r,i+8)*6.283};return b.mask=Qn(b,e.spots?.[m]),b}var hi=(e,t,r,a)=>Vr(e,Math.floor(t/yt),Math.floor(r/yt),a);function Fo(e,t,r,a,i){let o=tl(e,t,r,a,i);return o<-3?Io(e,t,r,o,hi(e,t,r,i)):o}function tl(e,t,r,a,i){let o=hi(e,t,r,i);if(!o)return a;let s=t-o.x,n=r-o.z,l=s*s+n*n;if(l>=zr*zr)return a;let h=Math.sqrt(l),d=Gr(ni,zr,h),c=o.y+(a-o.y)*d;if(o.sea!==null){let u=Math.sin(o.sea),p=Math.cos(o.sea),m=s*u+n*p,g=Math.abs(s*p-n*u),b=Gr(pa,pa+2.5,m)*(1-Gr(24,36,g));c+=(Math.min(a,-5)-c)*b*(1-Gr(ni+20,zr,h)*(a>0?1:0))}return o.mask&&(c+=(a-c)*Uo(o,t,r)),c}function Bo(e,t,r,a){let i=hi(e,t,r,a);if(!i)return 0;let o=t-i.x,s=r-i.z,n=Math.hypot(o,s);if(n>ni+8||Uo(i,t,r)>.4)return 0;let l=Kn[i.style];if(i.sea!==null){let m=o*Math.sin(i.sea)+s*Math.cos(i.sea),g=Math.abs(o*Math.cos(i.sea)-s*Math.sin(i.sea));if(m>pa&&g<30)return 0;if(m>24&&g<26)return m>pa-2?l[1]:l[0]}let h=Math.atan2(o,s)-i.way;if(n<Do){let m=i.look,g=5+m%6,b=(m>>3)%5,v=No[(m>>6)%No.length],M=(m>>5)%2?v:l[3];return n>Do-.6?l[1]:(b===0?n<Math.abs(Math.sin(h*g/2))*5+6.5&&n>Math.abs(Math.cos(h*g/2))*2.4+3.4||Math.abs(n-13.4)<.4:b===1?Math.floor(n/1.7)%2===1:b===2?Math.sin(h*g+n*.42)>.1&&n>4.6&&n<14.6||Math.abs(n-15.2)<.3:b===3?Math.sin(h*(g+5))>.25&&n>5.4&&n<11+(Math.sin(h*(g+5)/2)>0?3.6:0):(Math.floor((o*Math.cos(i.way)-s*Math.sin(i.way))/2.4)+Math.floor((o*Math.sin(i.way)+s*Math.cos(i.way))/2.4))%2===0&&n<14.6)?M:l[2]}let d=h-Math.round(h/1.570796)*1.570796,c=Math.abs(Math.sin(d))*n,u=Math.abs(n-Xn),p=Math.min(c,u);return p<si?p>si-.35?l[1]:l[0]:p<si+.1+Ct(Math.floor(t*4),Math.floor(r*4),5)*.6?l[1]:0}var lr=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)};function rl(e){e.lathe(0,0,0,[[1.45,0],[1.42,.05],[1.2,.08],[0,.09]],18,()=>8019778);for(let t=0;t<9;t++){let r=t*.7+.2;e.box(.24,.16,.2,Math.cos(r)*1.4,.06,Math.sin(r)*1.4,lr(9410467,.8+e.r()*.3),{ry:r})}for(let[t,r,a]of[[-1,.35,2.35],[1,.35,2.35],[-1,1.2,1.85],[1,1.2,1.85]])e.box(.11,a,.11,t,a/2,r,5913118),e.box(.17,.07,.17,t,a,r,14725718);for(let t=0;t<8;t++){let r=-1.05+t*.3;e.box(.3,.05,1.15,r,2.1,.78,t%2?15259304:12079162,{rx:.52}),e.box(.3,.2,.04,r,2.32,.24,t%2?12079162:15259304)}e.box(.9,.7,.07,-.42,1.12,1.12,lr(9067054,1.1));for(let t of[.76,1.48])e.box(1,.07,.1,-.42,t,1.12,5913118);for(let[t,r,a]of[[-.68,1.28,15391152],[-.4,1.24,15918790],[-.14,1.3,15391152],[-.58,.96,15918790],[-.24,.94,15391152]])e.box(.2,.24,.02,t,r,1.07,a,{rz:(e.r()-.5)*.2});e.box(.62,.5,.5,.5,.3,.85,9067054);for(let t of[.14,.46])e.box(.66,.06,.54,.5,t,.85,5913118);e.box(.6,.06,.48,.5,.57,.85,14201946),e.box(.09,2.9,.09,-1.15,1.45,-.75,5913118),e.box(.62,.05,.05,-.86,2.75,-.75,5913118),e.box(.5,.86,.03,-.84,2.28,-.75,4157327);for(let t of[-1,1])for(let[r,a,i]of[[0,2.18,.11],[-.13,2.4,.045],[-.045,2.47,.045],[.045,2.47,.045],[.13,2.4,.045]])e.box(i*2,i*2,.02,-.84+r,a,-.75+t*.022,15259304,{rz:.78});e.lathe(.75,.08,-.7,[[.34,0],[.4,.1],[.36,.14],[0,.12]],10,()=>14201946),e.lathe(.75,.2,-.7,[[.05,0],[.16,.05],[.12,.16],[0,.2]],8,()=>14182986)}function al(e){e.lathe(0,0,0,[[1.1,0],[1.08,.06],[0,.07]],16,()=>12098152);for(let t=0;t<10;t++)e.box(.2,.1,.14,Math.cos(t*.628)*1.06,.06,Math.sin(t*.628)*1.06,lr(9067054,.8+e.r()*.4),{ry:-t*.628});e.box(.18,1.5,.18,0,.75,0,5913118),e.box(1.25,.12,.12,0,1.2,0,9067054),e.lathe(0,.55,0,[[0,0],[.24,.05],[.31,.35],[.27,.72],[.1,.86],[0,.87]],10,t=>t%2?14201946:lr(14201946,.85));for(let t of[.72,1.02,1.28])e.ring(0,t,0,.29,.035,13150328,{axis:"y"});e.lathe(0,1.46,0,[[0,0],[.17,.06],[.2,.2],[.13,.34],[0,.37]],10,()=>14201946),e.lathe(0,1.62,0,[[.24,0],[.22,.05],[.18,.2],[0,.27]],10,()=>8160655),e.box(.03,.2,.2,0,1.95,.02,12079162);for(let t of[-1,1])e.box(.26,.34,.24,t*.62,1.2,0,14201946),e.box(.28,.05,.26,t*.5,1.2,0,13150328);e.lathe(.86,.98,.02,[[0,0],[.28,.02],[.3,.05],[0,.07]],12,()=>10502191),e.box(.09,.02,.5,-.75,.09,-.6,11055290,{ry:.6}),e.box(.24,.24,.02,0,.98,-.3,15259304),e.box(.13,.13,.02,0,.98,-.315,12079162)}function il(e){e.lathe(0,0,0,[[2.2,0],[2.2,.14],[1.95,.16],[1.95,.3],[1.72,.32],[1.68,.27],[0,.27]],24,t=>t%3?9410467:lr(9410467,.86)),e.ring(0,.31,0,1.84,.045,14725718,{axis:"y"}),e.ring(0,.29,0,1.45,.04,9430271,{axis:"y",glow:1}),e.ring(0,.29,0,.7,.03,9430271,{axis:"y",glow:1});for(let t=0;t<8;t++){let r=t*.785;e.box(.6,.02,.05,Math.cos(r)*1.07,.285,Math.sin(r)*1.07,9430271,{ry:-r,glow:.9})}for(let t=0;t<4;t++){let r=t*1.571+.785,a=Math.cos(r),i=Math.sin(r);e.box(.5,.5,.5,a*1.92,.42,i*1.92,5989490,{ry:-r}),e.box(.58,.09,.58,a*1.92,.7,i*1.92,14725718,{ry:-r}),e.tube([[a*1.94,.7,i*1.94],[a*2.05,1.5,i*2.05],[a*1.85,2.4,i*1.85],[a*1.32,3,i*1.32]],o=>[.15-o*.07,.15-o*.07],7,o=>o%3?5989490:lr(5989490,1.25)),e.crystal([a*1.92,.72,i*1.92],[a*.25,1,i*.25],.95,.17,[16751194,10478847,11595912,13933311][t]),e.crystal([a*1.3,3,i*1.3],[-a*.5,-1,-i*.5],.5,.1,9430271)}e.ring(0,3.02,0,1.28,.07,14725718,{axis:"y"}),e.ring(0,3.02,0,1.12,.035,9430271,{axis:"y",glow:1})}function Ho(e){let t="Stable";e("camp","Companion camp",t,[3,2.75,3],[["b_wood",12],["fiber",14],["cloth",2]],rl,{use:"camp",slots:24,hp:240,solid:[[-1.25,0,1,1.25,1.5,1.25],[.25,0,.5,.75,.5,1]],desc:"Up to six companions work from here: they cut, mine, forage, farm, carry, craft and put up your blueprints, and fill the chests within reach. Workers do not count towards the four that travel with you."}),e("training_post","Training post",t,[2.25,2,2.25],[["b_wood",6],["fiber",12],["rope",2]],al,{use:"train",hp:160,solid:[[-.25,0,-.25,.25,1.75,.25]],desc:"Companions near it train by themselves and gain levels steadily. Train along with them and you learn something too, up to a point each day."}),e("evo_chamber","Evolution chamber",t,[4.5,3.25,4.5],[["b_stone",24],["bronze_ingot",6],["crystal_shard",6],["aether_dust",8]],il,{use:"evolve",hp:400,light:[9430271,22,.8],solid:[[-2,0,-2,2,.25,2],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([r,a])=>[r*1.35-.25,0,a*1.35-.25,r*1.35+.25,1,a*1.35+.25])],desc:"A companion of level 10, 20 or 30 can evolve in here. It grows, takes the look of the element you choose, rises a tier and learns a new skill."})}var zo=["wing","wolf","crown","leaf","flame","star","moon","swords","hammer","tree","skull","wave","peak","eye","gem","key"];var ol=[null,{land:1,r:20,works:[],renown:0,gift:"One clan banner: nobody else builds or opens chests round it"},{land:2,r:22,works:[["b_wood",60],["cobble",60],["cloth",6]],renown:60,craft:1.1,gift:"Two banners. Crafting is a tenth quicker on your land"},{land:3,r:24,works:[["b_wood",120],["cobble",160],["copper_ingot",24],["rope",12]],renown:220,craft:1.1,calm:.75,gift:"Three banners. Hunger comes a quarter slower on your land"},{land:4,r:27,works:[["b_wood",200],["glass",40],["iron_ingot",36],["leather",24]],renown:600,craft:1.2,calm:.75,mend:1.5,gift:"Four banners. Wounds and companions heal half as fast again on your land"},{land:6,r:30,works:[["steel_ingot",30],["gold_ingot",16],["silkcloth",12],["aether_dust",40]],renown:1400,craft:1.25,calm:.6,mend:2,gift:"Six banners, the largest land, and the strongest of all these"}],yh=ol.length-1;var sl={wing:"M6 14C20 12 34 14 44 24 54 34 58 44 58 54 52 50 47 48 41 48 44 45 45 43 45 40 38 45 31 45 25 42 30 41 33 39 35 35 27 38 20 37 15 32 20 32 24 31 27 28 18 28 10 23 6 14Z",wolf:"M10 6 24 18H40L54 6 53 28 58 38 48 44 40 56 32 60 24 56 16 44 6 38 11 28ZM20 30 29 34 28 38 21 36ZM44 30 35 34 36 38 43 36ZM28 47H36L32 52Z",crown:"M6 18 19 32 32 10 45 32 58 18 53 48H11ZM11 51H53V57H11ZM32 36 36 40 32 44 28 40ZM19 37 22 40 19 43 16 40ZM45 37 48 40 45 43 42 40Z",leaf:"M56 6C58 34 46 52 22 50L10 60 6 56 16 44C10 22 28 8 56 6ZM46 16C34 22 25 31 20 42L22 44C31 38 40 29 46 16Z",flame:"M34 4C38 16 52 24 52 40 52 52 43 60 32 60 21 60 12 52 12 40 12 32 17 26 21 20 22 26 24 29 28 30 26 20 28 10 34 4ZM33 34C32 40 24 42 24 49 24 53 28 56 32 56 37 56 40 53 40 48 40 43 35 40 33 34Z",star:"M32 3 39 24 61 24 43 37 50 59 32 46 14 59 21 37 3 24 25 24Z",moon:"M40 4A28 28 0 1 0 60 42 24 24 0 0 1 40 4ZM50 12 52 18 58 20 52 22 50 28 48 22 42 20 48 18Z",swords:"M6 4 14 5 34 28 30 32 7 12ZM58 4 50 5 18 41 13 37 9 41 15 47 7 55 11 59 19 51 25 57 29 53 24 48 57 12ZM36 38 40 34 46 41 51 37 55 41 49 47 57 55 53 59 45 51 39 57 35 53 41 46Z",hammer:"M12 10H44L56 20V24H44V30H12ZM24 34H34V60H24Z",tree:"M32 3C42 3 48 10 47 17 55 19 59 26 57 33 55 41 46 44 38 42V52L46 60H18L26 52V42C18 44 9 41 7 33 5 26 9 19 17 17 16 10 22 3 32 3Z",skull:"M32 5C48 5 56 15 56 28 56 36 52 41 47 44V54H40V48H36V56H28V48H24V54H17V44C12 41 8 36 8 28 8 15 16 5 32 5ZM22 24A6.5 6.5 0 1 0 22 37 6.5 6.5 0 1 0 22 24ZM42 24A6.5 6.5 0 1 0 42 37 6.5 6.5 0 1 0 42 24ZM32 36 35 43H29Z",wave:"M4 40C14 36 14 16 34 12 48 10 58 18 58 28 54 22 46 20 41 24 36 28 38 36 44 37 50 38 55 36 60 40V46C52 42 46 48 38 48 30 48 26 42 18 46 12 49 8 49 4 48ZM4 53C12 56 18 50 26 51 34 52 38 57 46 55 52 54 56 51 60 53V59H4Z",peak:"M2 56 24 16 34 32 42 20 62 56ZM24 24 17 37 22 35 25 39 29 34 30 35ZM42 28 37 36 41 39 44 35 47 38Z",eye:"M2 32C12 16 22 10 32 10S52 16 62 32C52 48 42 54 32 54S12 48 2 32ZM32 18A14 14 0 1 0 32 46 14 14 0 1 0 32 18ZM32 22C36 26 36 38 32 42 28 38 28 26 32 22Z",gem:"M18 6H46L60 24 32 60 4 24ZM20 11 11 22H22L27 11ZM32 12 27 22H37ZM37 11 42 22H53L44 11ZM12 27 27 47 22 27ZM27 27 32 50 37 27ZM42 27 37 47 52 27Z",key:"M20 6A16 16 0 1 0 30 34L36 40V46H42V52H48L52 58H60V50L34 28A16 16 0 0 0 20 6ZM17 14A6 6 0 1 1 17 26 6 6 0 1 1 17 14Z"};for(let e of zo)if(!sl[e])throw new Error(`Aetheria: a clan sign has no picture: ${e}`);var Go=1.3;var Wo=4.3,Dt=-.13;function Vo(e){let t=(n,l)=>{let h=d=>Math.min(255,Math.round((n>>d&255)*l))<<d;return h(16)|h(8)|h(0)};e.lathe(0,0,0,[[.5,0],[.48,.16],[.4,.2],[.36,.42],[.28,.48],[0,.5]],9,(n,l)=>t(9409692,.82+(n*3+l)%4*.09));for(let n=0;n<6;n++){let l=n*1.05+.3;e.rock(Math.cos(l)*.47,.07,Math.sin(l)*.47,.12,.1,.11,t(9409692,.7+e.r()*.3))}e.tube([[0,.4,0],[0,2.4,0],[0,4.72,0]],n=>[.075-n*.01,.075-n*.01],7,n=>t(6964518,.9+n%2*.16));for(let n of[.62,1.5,3.9])e.ring(0,n,0,.085,.022,n<1?5659744:14725718,{axis:"y"});e.tube([[-.76,4.36,Dt],[0,4.4,Dt],[.76,4.36,Dt]],()=>[.045,.045],6,()=>t(6964518,1.15)),e.box(.12,.16,.24,0,4.4,Dt/2,5659744);for(let n of[-1,1])e.rock(n*.8,4.355,Dt,.075,.075,.075,14725718),e.box(.02,.1,.02,n*.42,4.31,Dt,14725718);if(e.lathe(0,4.7,0,[[.05,0],[.1,.05],[.06,.1],[.12,.2],[.1,.3],[0,.5]],7,n=>t(14725718,.9+n%2*.2)),e.box(.3,.035,.035,0,4.86,0,14725718),!e.still)return;let s=11022908;for(let n=0;n<9;n++)for(let l of n<8?[0]:[-1,1]){let h=Wo-.12-n*.24,d=Dt-.05-Math.sin(n*.8)*.07;if(e.at(l*.42,h,d,Math.cos(n*.8)*.22,0,0),e.box(l?.46:Go,.26,.03,0,0,0,t(s,.86+Math.cos(n*.8)*.2)),!l)for(let c of[-1,1])e.box(.07,.26,.04,c*(Go/2-.07),0,0,14725718);e.pop()}e.at(0,Wo-1,Dt-.1,0,0,Math.PI/4),e.box(.5,.5,.16,0,0,0,14725718),e.box(.3,.3,.2,0,0,0,t(s,.8)),e.pop()}var Nt=9067054,hr=5913118,qr=14201946,nl=5659744,qo=4165568,tt=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)};function fi(e,t,r,a,i,o,s){for(let n=0;n<s;n++){let l=e.r()*6.28,h=t+(e.r()-.5)*i,d=a+(e.r()-.5)*o;e.blade([h,r+e.r()*.03,d],[Math.cos(l),.12+e.r()*.25,Math.sin(l)],[-Math.sin(l),0,Math.cos(l)],.34+e.r()*.25,.05,tt(qr,.75),tt(qr,.95+e.r()*.3))}}function ll(e){e.box(2.7,.07,2.7,0,.035,0,tt(qr,.72)),fi(e,0,.06,0,2.5,2.4,90);for(let t of[-1.38,1.38])for(let r of[-1.38,1.38])e.box(.2,r<0?1.55:1.5,.2,t,.76,r,hr),e.box(.26,.08,.26,t,1.54,r,tt(hr,1.3));for(let t of[.34,.74,1.14]){let r=tt(Nt,.88+e.r()*.22);e.box(2.6,.2,.08,0,t,1.38,r);for(let a of[-1.38,1.38])e.box(.08,.2,2.6,a,t,0,tt(Nt,.88+e.r()*.22))}for(let t of[.28,.82])e.box(2.5,.16,.09,0,t,-1.38,Nt);for(let t=0;t<6;t++)e.box(.13,.7,.05,-1.05+t*.42,.55,-1.43,tt(Nt,.85+e.r()*.3));e.box(.1,1.95,.05,0,.55,-1.33,hr,{rz:1.31}),e.box(.9,.34,.06,0,1.32,-1.42,tt(Nt,1.25)),e.box(.74,.2,.03,0,1.32,-1.46,15391152);for(let t of[-.4,.4])e.box(.07,.5,.07,t,1.1,-1.38,hr);e.box(.8,.3,.36,-.86,.22,1.1,tt(Nt,.8)),e.box(.68,.04,.25,-.86,.36,1.1,qo,{glow:.12}),e.box(.75,.42,.26,.86,.95,1.16,tt(qr,.85)),fi(e,.86,1.1,1.14,.7,.24,16);for(let t=0;t<4;t++)e.box(.04,.5,.04,.56+t*.2,.95,1.01,nl)}var ci=(e,t,r,a,i=0)=>{e.at(t,r,a,0,i,0),e.box(1.1,.62,.68,0,.31,0,qr);for(let o of[-.3,.3])e.box(.05,.65,.71,o,.31,0,8014374);fi(e,0,.62,0,1,.5,14),e.pop()};function jo(e){Ho(e),e("clan_banner","Clan banner","Garden",[1.75,5.25,1],[["b_wood",10],["cloth",3],["cobble",6],["copper_ingot",2]],Vo,{station:"hand",hp:600,solid:[[-.25,0,-.25,.25,.5,.25],[-.125,.5,-.125,.125,4.75,.125]],desc:"Claims the land round it for your clan, from the deepest cave to the sky. Nobody else can build, dig or open chests there. Found or join a clan first."});let t="Stable";e("stall","Stable stall",t,[3,1.75,3],[["b_wood",8],["fiber",12]],r=>ll(r),{use:"stall",hp:200,solid:[[-1.5,0,1.25,1.5,1.5,1.5],[-1.5,0,-1.5,-1.25,1.5,1.5],[1.25,0,-1.5,1.5,1.5,1.5],[-1.25,0,-1.5,1.25,1.25,-1.25]],desc:"One of the companions resting in your stable stands here, where you can see it. Use it to look through all of them. Whole stables are ready-made under Blueprints."}),e("hay_bales","Hay bales",t,[1.5,1.25,1.5],[["fiber",14]],r=>{ci(r,0,0,-.36),ci(r,.04,0,.36,.06),ci(r,0,.62,0,1.45)},{station:"hand",solid:[[-.5,0,-.75,.5,.5,.75],[-.25,.5,-.5,.25,1.25,.5]],desc:"Stacked and dry. It smells of summer."}),e("trough","Water trough",t,[2,.75,.75],[["b_wood",4],["nails",2]],r=>{r.box(1.9,.1,.62,0,.16,0,hr);for(let a of[-.3,.3])r.box(1.9,.42,.08,0,.42,a,Nt);for(let a of[-.92,.92])r.box(.1,.5,.7,a,.4,0,tt(Nt,.8));for(let a of[-.7,.7])r.box(.16,.14,.7,a,.07,0,hr);r.box(1.76,.05,.52,0,.5,0,qo,{glow:.12})},{solid:[[-1,0,-.25,1,.5,.25]],desc:"Fresh water for whoever comes by."})}function ui(e,t=0,r=0){let a=e*3,i=r?-1:1,o=[],s=(n,l,h,d,c=0)=>o.push([n,l*i,h,t+d*i,(c+r)%16]);for(let n=0;n<e;n++)s("stall",-a/2+1.5+n*3,0,.25);for(let n=-a/2+1;n<a/2;n+=2)s("oak_wall",n,0,1.875),s("thatch_roof",n,2.5,1,0),s("thatch_roof",n,2.5,-1,8),s("thatch_ridge",n,3.5,0);for(let n=0;n<=e;n++)s("oak_pillar",Math.max(-a/2+.25,Math.min(a/2-.25,-a/2+n*3)),0,-1.75);for(let n of[-a/2+.125,a/2-.125])s("oak_slope",n,2.5,1,12),s("oak_slope",n,2.5,-1,4);return o}var Ih=[["Stable","Four stalls under one thatched roof, a trough and hay. Companions you send to the stable stand here for you to see.",[...ui(4),["trough",-4,0,-3,0],["hay_bales",4.5,0,-3,0]]],["Grand Stable","Eight stalls in two facing rows with a yard between, closed by a fence and a gate. Room to show off a whole menagerie.",[...ui(4,5),...ui(4,-5,8),["trough",0,0,0,0],["hay_bales",3.5,0,0,0],["hay_bales",-3.5,0,.25,4],...[-2,2].flatMap(e=>[["oak_fence",-5.875,0,e,4],["oak_fence",5.875,0,e,4]]),["oak_fence",5.875,0,0,4],["oak_gate",-5.875,0,0,4]]]];var $o=[{n:327,name:"Crystal Stag",like:"Prism Stag",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["deer"],voice:["deer",330,1],shape:{plan:"quad",q:{H:1.22,L:1.16,W:.35,leg:.072,foot:"hoof",head:"deer",hs:.36,neck:.86,rise:1.12,tail:"plume",tl:1.1,fur:34,ruff:30,antlers:"crystal",gems:6}},colours:[[6964374,5523612,8144528],[15983820,15392752],[5821678,8042751],[6088920,10150143],[11045119,13144319]],body:{hp:46,dmg:7,armor:1,speed:8.4,shy:.85,reach:1.6},element:"crystal",eats:"plants",group:[1,3],mount:"ground",ability:"heal",drops:[["crystal_shard",1,3,1],["hide",1,2,1],["raw_meat",1,2,.8]],food:["moonmelon","berries","flower"],tame:3,spawn:{odds:1.1},lore:"The antlers grow a little every time it hears thunder. On clear nights the herd stands in a ring and hums."},{n:361,name:"Crystal Mossback",like:"Mossback Bear",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:1,blood:["bear","golem"],voice:["bear",78,1.9],shape:{plan:"quad",q:{H:1.12,L:1.86,W:1.02,leg:.27,foot:"claw",head:"bear",hs:.6,neck:.4,rise:.1,tail:"stub",tl:.2,fur:70,ruff:22,plates:20,moss:150,gems:3,hump:.3}},colours:[[5917256,5129808,6443080],[13153418,12101780],[9077392,8160376],[4911320,8057087],[5818616,10124543]],body:{hp:165,dmg:20,armor:8,speed:5,shy:.02,reach:2.6},element:"nature",eats:"plants",group:[1,1],mount:"ground",pack:16,ability:"slam",drops:[["moss",3,6,1],["crystal_shard",1,3,.8],["pelt",2,3,1],["cobble",2,5,.8]],food:["honeycomb","berries","raw_fish"],tame:6,gathers:["moss","cobble","berries"],spawn:{odds:.5},lore:"It has not been in a hurry for four hundred years. Birds nest on it, and it walks more softly while there are eggs."},{n:326,name:"Prism Lynx",like:"Sixstride Lynx",lands:["dreaming_isles","sky_archipelago"],temper:"hostile",tier:1,blood:["cat"],voice:["cat",190,1.1],shape:{plan:"quad",q:{H:.92,L:1.5,W:.4,legs:6,leg:.1,foot:"paw",head:"cat",hs:.42,neck:.4,rise:.7,tail:"bush",tl:1.2,fur:70,ruff:32,antlers:"none"}},colours:[[13146732,12096636,13674616],[16314338,15721712],[6962352,4868792,9059484],[16765498,11075482],[9101567,13146879]],body:{hp:62,dmg:15,armor:1,speed:9.6,shy:0,reach:2},element:"crystal",eats:"meat",group:[1,2],mount:"ground",ability:"pounce",drops:[["pelt",1,2,1],["claw",1,3,.8],["raw_meat",1,2,1],["fang",1,2,.5]],food:["raw_meat","raw_fish","cooked_meat"],tame:6,spawn:{odds:.6},lore:"Light bends round it when it lies in wait. What gives it away is the grass, which lies down in six places."},{n:500,name:"Shimmer Fungusback",like:"Glimmernewt",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:1,blood:["newt"],voice:["lizard",150,1.4],shape:{plan:"quad",q:{H:.56,L:1.6,W:.7,leg:.15,foot:"claw",head:"newt",hs:.62,neck:.3,rise:.1,sprawl:.3,tail:"lizard",tl:1.9,antlers:"none"}},colours:[[5919428,6965428,4744896],[15250576,14198984],[15231642,15764048],[5824624,11071584],[5814527,10125567]],body:{hp:78,dmg:12,armor:3,speed:4.6,shy:0,reach:1.9},element:"arcane",eats:"plants",group:[1,2],nocturnal:!0,ability:"spit",drops:[["glowcap",2,4,1],["glowdust",1,2,.7],["slime",1,2,.8]],food:["glowcap","redcap","moonmelon"],tame:0,gift:[["glowcap",2,3],["glowdust",1,2]],spawn:{odds:.5,far:260},lore:"It is not angry. It is a garden, and you are standing on the flowerbeds."},{n:395,name:"Crystal Boar",like:"Shardtusk Boar",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:0,blood:["boar"],voice:["boar",120,1.2],shape:{plan:"quad",q:{H:.86,L:1.36,W:.62,leg:.15,foot:"hoof",head:"boar",hs:.58,neck:.3,rise:.02,tail:"tuft",tl:.5,fur:60,ruff:18,antlers:"none",gems:4,hump:.3}},colours:[[9071692,8020566,10123848],[14730900,14205088],[8013992,5918896],[12611839,16748768],[13656319,9072895]],body:{hp:72,dmg:14,armor:6,speed:7,shy:0,reach:1.9},element:"crystal",eats:"plants",group:[1,2],mount:"ground",ability:"charge",drops:[["raw_meat",2,3,1],["tusk",1,2,1],["amethyst_shard",1,2,.6],["hide",1,2,1]],food:["sunroot","redcap","berries"],tame:5,gathers:["cobble","copper_ore","tin_ore"],spawn:{odds:.5,far:260},lore:"It sharpens its tusks on cliffs. There are fewer cliffs than there used to be."},{n:549,name:"Cinder Deepstalker",like:"Cinderback Drake",lands:["ancient_ruins","jungle"],temper:"passive",tier:1,blood:["lizard","drake"],voice:["lizard",112,1.7],shape:{plan:"quad",q:{H:.66,L:1.7,W:.7,leg:.16,foot:"claw",head:"lizard",hs:.54,neck:.4,rise:.16,sprawl:.24,tail:"lizard",tl:2.2,antlers:"none",cracks:30}},colours:[[3945536,3420220,4470328],[6965818,5915712],[5917268,6966344],[16756768,16742960],[16742940,16752688]],body:{hp:96,dmg:14,armor:6,speed:5.6,shy:.1,reach:2.3},element:"fire",eats:"meat",group:[1,1],mount:"ground",ability:"spit",drops:[["drake_scale",1,3,1],["ember_core",1,1,.7],["raw_meat",1,2,.8]],food:["ember_core","raw_meat","cooked_meat"],tame:5,gathers:["coal","cobble"],spawn:{odds:.6},lore:"It comes up from the deep places to cool off. Wherever it has slept, the stone is as smooth as glass in the morning."},{n:482,name:"Moss Rivermaw",like:"Mirejaw",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:1,blood:["croc"],voice:["lizard",74,2],shape:{plan:"quad",q:{H:.66,L:2.1,W:.82,leg:.18,foot:"claw",head:"croc",hs:.66,neck:.34,rise:.04,sprawl:.3,tail:"lizard",tl:2.3,antlers:"none"}},colours:[[3107420,2908010,4155972],[13153418,12101784],[5913732,4864632],[16769146,16758858],[12085488,14708952]],body:{hp:140,dmg:21,armor:7,speed:4.8,shy:0,reach:2.8},element:"nature",eats:"meat",group:[1,1],swims:!0,amph:!0,mount:"ground",ability:"pounce",drops:[["scaled_hide",2,3,1],["fang",2,4,.9],["raw_meat",2,3,1],["moss",1,3,.8]],food:["raw_fish","raw_meat","crab_meat"],tame:6,gathers:["raw_fish","moss"],spawn:{odds:.8},lore:"Every so often somebody moors a boat to it."}];var Xo=[{n:48,name:"Crystal Moth",like:"Duskwing Moth",lands:["caverns","coral_coast"],temper:"passive",tier:0,blood:["moth"],voice:["hare",1900,.3],shape:{plan:"bird",q:{make:"glassmoth",move:"moth",H:.62,L:.2,W:.24,span:.84}},colours:[[8014040,6967504,9062600],[16760928,16756848],[15764048,16747146],[4255999,8060888],[3721456,4251856]],body:{hp:14,dmg:3,armor:0,speed:5.2,shy:.3,reach:.7},element:"crystal",eats:"plants",group:[2,4],nocturnal:!0,drops:[["glowdust",1,2,.9],["crystal_shard",1,1,.3]],food:["flower","glowcap","honeycomb"],tame:0,gift:[["glowdust",1,3],["crystal_shard",1,1]],air:{cruise:[1.4,3.2],up:2.6,pace:.8,beat:9,glide:.2,rest:[5,12],out:[24,60],hover:1},spawn:{odds:1},lore:"Children say every pane holds one evening. Hold a lantern behind it and you can see which."},{n:65,name:"Crystal Skimmer",like:"Sky Manta",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:1,blood:["ray","drake"],voice:["lizard",340,.9],shape:{plan:"bird",q:{make:"glider",move:"glider",kin:"crystal",H:.8,L:1.35,W:.4,span:1.5,headK:1.12}},colours:[[5916864,6963384,4872392],[16049876,16309448],[15245408,15764080],[5304575,9109472],[4774128,5814527]],body:{hp:44,dmg:11,armor:1,speed:7.8,shy:0,reach:1.5},element:"crystal",eats:"meat",group:[1,2],drops:[["crystal_shard",1,3,1],["membrane",1,2,.7],["raw_meat",1,1,.8]],food:["raw_fish","raw_meat","crystal_shard"],tame:5,gathers:["crystal_shard","flower"],air:{cruise:[5,12],up:3.4,pace:1.25,beat:4.6,glide:.55,rest:[8,18],out:[26,60],dive:1},spawn:{odds:.6,far:260},lore:"It skims so low that the grass lies down behind it. The crystals on its neck grow towards whatever it is looking at."},{n:138,name:"Wild Aether Ray",like:"Aether Ray",lands:["caverns","coral_coast"],temper:"passive",tier:2,blood:["ray","drake"],voice:["whale",420,.7],shape:{plan:"bird",q:{make:"glider",move:"glider",kin:"aether",H:1.15,L:2.5,W:.7,span:3.4}},colours:[[3822264,4868280,2908848],[15784132,15256792],[15768152,15759984],[14218495,16771232],[4901119,6875391]],body:{hp:130,dmg:14,armor:5,speed:8.6,shy:.25,reach:2.4},element:"storm",eats:"plants",group:[1,2],pack:10,drops:[["membrane",2,3,1],["drake_scale",1,2,.7],["crystal_shard",1,2,.6]],food:["moonmelon","storm_feather","berries"],tame:6,gathers:["glowdust","crystal_shard"],air:{cruise:[10,20],up:3,pace:1.3,beat:3.1,glide:.5,rest:[10,22],out:[40,90]},spawn:{odds:.5},lore:"The first one that was ever tamed came down in a thunderstorm and would not leave. The ones that are still wild go looking for the storm."},{n:139,name:"Skyscarab",like:"Gilded Scarab",lands:["ancient_ruins","jungle"],temper:"neutral",tier:1,blood:["beetle"],voice:["lizard",95,1.1],shape:{plan:"crab",q:{make:"skyscarab",move:"beetle",H:.62,W:1.15,L:1.2,wing:1.55}},colours:[[4872858,4088980,5917842],[15255696],[13141578,14195274,12087370],[3721471,5828848],[2792703,3719423]],body:{hp:88,dmg:15,armor:9,speed:6.2,shy:.05,reach:1.9},element:"storm",eats:"plants",group:[1,2],pack:12,drops:[["chitin",2,4,1],["crystal_shard",1,2,.5],["glowdust",1,2,.5]],food:["honeycomb","sunroot","berries"],tame:5,gathers:["copper_ore","tin_ore","cobble"],air:{cruise:[4,9],up:3,pace:1.1,beat:44,glide:0,rest:[18,40],out:[24,50],hover:1},spawn:{odds:.7},lore:"You hear it before you see it, like a bell that somebody forgot to stop. The old builders are said to have copied their gates from its shell."},{n:504,name:"Willow Gloomling",like:"Grovekin",lands:["ancient_ruins","jungle"],temper:"passive",tier:0,blood:["spirit"],voice:["spirit",610,.85],shape:{plan:"blob",q:{style:"spirit",H:.78,W:.66}},colours:[[6265396,5212734,8034864],[15787708,15260846],[16762426,16767072,16756810],[16754736,16760912],[16765008,16769152]],body:{hp:16,dmg:2,armor:0,speed:3.6,shy:.55,reach:1},element:"nature",eats:"plants",group:[2,4],drops:[["leaves",1,3,1],["flower",1,2,.8],["seeds_wheat",1,1,.4]],food:["berries","flower","honeycomb"],tame:0,gift:[["flower",1,3],["seeds_wheat",1,2]],spawn:{odds:1},lore:"It carries one flower in its paws and will not say for whom. If you sit still long enough, it may turn out to be for you."}];var Yo=[{n:248,name:"Tempest Drake",like:"Stormgryph",lands:["caverns","coral_coast"],temper:"hostile",tier:4,blood:["drake"],voice:["wyrm",74,1.9],shape:{plan:"flyer",q:{make:"giant",giant:"tempest-drake",move:"dragon",L:31}},colours:[[2768778],[15128764],[6993151],[16730666],[9075967]],body:{hp:820,dmg:30,armor:9,speed:7.2,shy:0,reach:6},element:"storm",eats:"meat",group:[1,1],rare:.1,flies:!0,drops:[["drake_scale",3,6,1],["storm_feather",3,6,1],["spirit_essence",2,4,1],["wyrm_pearl",1,1,.3]],food:["raw_fish"],tame:0,air:{cruise:[26,40],up:1.8,pace:1.8,beat:1.5,glide:.4,titan:1,bolt:1},spawn:{titan:1,far:700},lore:"Fishermen on the coral coast count between the flash and the roar. When there is nothing left to count, they lie down flat."},{n:249,name:"Ember Tyrant",like:"Stormgryph",lands:["ancient_ruins","jungle"],temper:"passive",tier:4,blood:["drake","golem"],voice:["wyrm",52,2.4],shape:{plan:"flyer",q:{make:"giant",giant:"ember-tyrant",move:"dragon",L:34}},colours:[[3617855],[14705450],[16742954],[16761938],[16738844]],body:{hp:1100,dmg:40,armor:14,speed:4.6,shy:0,reach:6},element:"fire",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["drake_scale",3,6,1],["ember_core",2,4,1],["ember_dust",4,8,1],["spirit_essence",2,4,1]],food:["ember_core"],tame:0,gift:[["ember_dust",2,4],["spirit_essence",1,1]],air:{cruise:[30,46],up:1.4,pace:1.6,beat:1.15,glide:.5,titan:1},spawn:{titan:1},lore:"The ruins were a city when it first lay down in them to keep warm. It has not harmed a soul since. It has not needed to."},{n:250,name:"Verdant Axor",like:"Mossback Bear",lands:["meadow","frozen_kingdom"],temper:"neutral",tier:4,blood:["drake","deer"],voice:["wyrm",60,2.6],shape:{plan:"flyer",q:{make:"giant",giant:"verdant-axor",move:"dragon",L:32}},colours:[[5143092],[14997172],[15239888],[8056992],[15899360]],body:{hp:760,dmg:28,armor:11,speed:4.2,shy:0,reach:6},element:"nature",eats:"plants",group:[1,1],rare:.1,flies:!0,drops:[["moss",8,14,1],["heartwood",3,6,1],["drake_scale",2,4,1],["flower",4,8,1]],food:["aether_fruit","flower"],tame:0,gift:[["heartwood",1,2],["aether_dust",1,2]],air:{cruise:[28,42],up:1.2,pace:1.4,beat:1.05,glide:.6,titan:1},spawn:{titan:1},lore:"Where its shadow passes in late winter the snow goes first. The oldest cherry trees in the meadows are cuttings from its wings."},{n:251,name:"Cloud Leviathan",like:"Cloudwhale",lands:["dreaming_isles","sky_archipelago"],temper:"hostile",tier:4,blood:["whale"],voice:["whale",62,2.4],shape:{plan:"flyer",q:{make:"giant",giant:"cloud-leviathan",move:"jelly",L:30}},colours:[[6970564],[14207231],[5825780],[9106687],[12614911]],body:{hp:700,dmg:26,armor:5,speed:2.8,shy:0,reach:6},element:"void",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["aether_cell",2,3,1],["lantern_bulb",3,5,1],["spirit_essence",3,6,1],["membrane",4,8,1]],food:["aether_dust"],tame:0,air:{cruise:[30,44],up:.8,pace:1,beat:.9,glide:.3,titan:1,bolt:1},spawn:{titan:1,far:700},lore:"What looks like weather over the dreaming isles is sometimes only passing through, and sometimes hungry."},{n:252,name:"Worldshell",like:"Cloudwhale",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:5,blood:["golem","lizard"],voice:["whale",34,3.4],shape:{plan:"flyer",q:{make:"giant",giant:"worldshell",move:"shell",L:40}},colours:[[8025224],[14207144],[15764184],[16765562],[16751334]],body:{hp:1600,dmg:40,armor:20,speed:2.4,shy:0,reach:7},element:"crystal",eats:"none",group:[1,1],rare:.05,flies:!0,drops:[["crystal_shard",8,14,1],["amethyst_shard",4,8,1],["aether_ingot",2,4,1],["spirit_essence",5,9,1]],food:["aether_fruit"],tame:0,gift:[["amethyst_shard",2,4],["aether_dust",2,4]],air:{cruise:[36,54],up:.7,pace:1,beat:.42,glide:.4,titan:1},spawn:{titan:1,share:.6},lore:"Someone built the castle on its back while it slept, and lived there, and wrote down that the view was different every morning."},{n:253,name:"Celestial Serpent",like:"Stormgryph",lands:["caverns","coral_coast"],temper:"neutral",tier:4,blood:["drake","newt"],voice:["wyrm",96,2.8],shape:{plan:"flyer",q:{make:"giant",giant:"celestial-serpent",move:"serpent",L:46}},colours:[[2373758],[15260868],[11566335],[10152191],[13144319]],body:{hp:780,dmg:28,armor:8,speed:5.4,shy:0,reach:6},element:"arcane",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["aether_dust",6,10,1],["drake_scale",3,5,1],["wyrm_pearl",1,1,.5],["void_shard",2,4,1]],food:["aether_fruit"],tame:0,gift:[["aether_dust",2,4],["spirit_essence",1,1]],air:{cruise:[28,44],up:1.6,pace:1.6,beat:1.1,glide:.3,titan:1},spawn:{titan:1},lore:"The stars on its flanks are arranged as they were on the night it hatched. Sailors who know both skies can tell its age."},{n:254,name:"Dreadmaw",like:"Stormgryph",lands:["ancient_ruins","jungle"],temper:"hostile",tier:4,blood:["drake","croc"],voice:["wyrm",40,2.2],shape:{plan:"flyer",q:{make:"giant",giant:"dreadmaw",move:"maw",L:33}},colours:[[5921378],[9077880],[12726312],[16756778],[16734778]],body:{hp:960,dmg:36,armor:13,speed:5,shy:0,reach:7},element:"void",eats:"meat",group:[1,1],rare:.1,flies:!0,drops:[["tusk",3,6,1],["drake_scale",3,6,1],["obsidian",3,6,1],["void_shard",2,4,1]],food:["raw_meat"],tame:0,air:{cruise:[24,36],up:1.4,pace:1.5,beat:1.2,glide:.4,titan:1,bolt:1},spawn:{titan:1,far:700,share:.8},lore:"It is mostly mouth. The rest of it exists to bring the mouth to things."},{n:255,name:"Sunfire Phoenix",like:"Stormgryph",lands:["meadow","frozen_kingdom"],temper:"passive",tier:5,blood:["finch"],voice:["eagle",118,2.2],shape:{plan:"flyer",q:{make:"giant",giant:"sunfire-phoenix",move:"phoenix",L:30}},colours:[[16033850],[16773324],[16734754],[16773792],[16762960]],body:{hp:900,dmg:30,armor:6,speed:6,shy:0,reach:6},element:"fire",eats:"none",group:[1,1],rare:.05,flies:!0,drops:[["feather",8,14,1],["ember_core",3,5,1],["spirit_essence",5,9,1],["aether_dust",4,8,1]],food:["ember_core","aether_fruit"],tame:0,gift:[["ember_core",1,2],["aether_dust",2,4]],air:{cruise:[30,48],up:1.6,pace:1.7,beat:1.3,glide:.55,titan:1},spawn:{titan:1,share:.45},lore:"It dies every hundred years and is back by breakfast. People in the frozen kingdom set their calendars by it."},{n:567,name:"Ancient Guardian",like:"Runestone Golem",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:3,blood:["golem"],voice:["golem",46,2],shape:{plan:"biped",q:{make:"giant",giant:"ancient-guardian",style:"golem",L:6.4,H:6.4}},colours:[[9077880],[12103320],[5825780],[9106687],[8055039]],body:{hp:520,dmg:34,armor:16,speed:2.6,shy:0,reach:3.8},element:"arcane",eats:"none",group:[1,1],rare:.2,ability:"slam",drops:[["runestone",3,6,1],["golem_heart",1,1,.8],["crystal_shard",3,6,1],["mossy_cobble",6,12,1]],food:["crystal_shard"],tame:0,gift:[["runestone",1,1],["crystal_shard",2,3]],spawn:{lone:1},lore:"It was told to wait here until somebody came. Nobody said who, so it looks at everyone very carefully."}];var Ko=[{n:137,name:"Stormtalon",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:3,blood:["gryph"],voice:["eagle",132,1.4],shape:{plan:"quad",q:{H:1.32,L:1.5,W:.62,leg:.135,foot:"talon",head:"eagle",hs:.56,neck:.74,rise:1.12,tail:"plume",tl:1.35,fur:30,feathers:!0,ruff:44,wings:2.75}},colours:[[4868764,5522074,4150686],[16049874,15655658],[9066720,6972138],[16762414],[5822704,11045631]],body:{hp:260,dmg:27,armor:6,speed:7.6,shy:0,reach:2.8},element:"storm",eats:"meat",group:[1,1],rare:.3,mount:"air",ability:"nova",drops:[["storm_feather",3,6,1],["claw",2,4,1],["raw_meat",2,4,1],["crystal_shard",1,2,.5]],food:["cooked_fish","raw_fish"],tame:8,spawn:{odds:.35},lore:"It does not flee the storm and it does not ride the storm. It waits on a high ledge until the storm has come to it."}];var Zo=[{n:207,name:"Prism Griffin",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:4,blood:["gryph"],voice:["eagle",150,1.3],shape:{plan:"quad",q:{make:"prismgriffin",move:"prism",H:1.36,L:1.62,W:.6,leg:.13,foot:"talon",head:"eagle",hs:.54,neck:.72,rise:1.05,tail:"plume",tl:1.4,feathers:!0,wings:3.1}},colours:[[4868240,3498142,7618686],[16446696,16051954],[15779960,15259824],[16757802,5953791],[8052991,13150463,16767120]],body:{hp:340,dmg:30,armor:8,speed:7.8,shy:.12,reach:2.8},element:"crystal",eats:"meat",group:[1,1],rare:.3,mount:"air",pack:14,ability:"heal",drops:[["feather",3,6,1],["crystal_shard",2,4,1],["claw",2,4,.8],["storm_feather",1,2,.5]],food:["cooked_meat","raw_fish","crystal_shard"],tame:8,gathers:["crystal_shard","feather"],air:{cruise:[12,24],up:3.6,pace:1.6,beat:3.1,glide:.65,rest:[24,60],out:[30,60],dive:1},spawn:{odds:.16},lore:"White light goes in at one wing and comes out of the other in colours. It lets you come close, and it decides afterwards whether that was a good idea."},{n:227,name:"Star Skyhunter",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:5,blood:["gryph","cat"],voice:["cat",78,1.7],shape:{plan:"quad",q:{make:"skyhunter",move:"star",H:1.6,L:2.05,W:.74,leg:.17,foot:"paw",head:"bear",hs:.66,neck:.7,rise:.9,tail:"plume",tl:1.7,feathers:!0,wings:3.9}},colours:[[3943e3,1851264,6173208],[15779984,15254696],[15948955,11563263],[16376498,10152191],[16771504,12114175]],body:{hp:620,dmg:44,armor:11,speed:8.6,shy:0,reach:3.2},element:"void",eats:"meat",group:[1,1],rare:.08,mount:"air",pack:10,ability:"pounce",nocturnal:!0,drops:[["fang",3,5,1],["storm_feather",3,6,1],["spirit_essence",3,6,1],["void_shard",1,3,.8]],food:["cooked_meat","raw_meat","aether_fruit"],tame:10,air:{cruise:[16,32],up:4.4,pace:1.8,beat:2.7,glide:.6,rest:[30,80],out:[30,70],dive:1},spawn:{lone:1,share:.3,far:600},lore:"By day it is only a very large lion with wings. After dark the stars in its mane come out one by one, and they are not the ones overhead."},{n:146,name:"Cloud Skyrunner",like:"Crystal Wolf",lands:["dreaming_isles","sky_archipelago"],temper:"hostile",tier:2,blood:["wolf","gryph"],voice:["wolf",128,1.1],shape:{plan:"quad",q:{make:"skyrunner",move:"cloud",H:.98,L:1.34,W:.38,leg:.09,foot:"paw",head:"wolf",hs:.42,neck:.46,rise:.7,tail:"tuft",tl:.95,feathers:!0,wings:2.3}},colours:[[5929128,6982816,7101612],[16054010,15265528],[15976828,10873084],[15976828,16767120],[10873084,13168895]],body:{hp:118,dmg:18,armor:3,speed:9.2,shy:0,reach:2},element:"storm",eats:"meat",group:[2,3],mount:"air",ability:"pounce",drops:[["pelt",1,2,1],["feather",1,3,.8],["fang",1,2,.7]],food:["raw_meat","cooked_meat","raw_fish"],tame:7,gathers:["raw_meat","feather"],air:{cruise:[6,16],up:4,pace:1.45,beat:4.4,glide:.5,rest:[14,34],out:[22,50],dive:1},spawn:{odds:.55,far:260},lore:"A pack of them can cross a valley without touching it. What people take for a bank of cloud coming down the mountain is sometimes only a bank of cloud."},{n:217,name:"Storm Cloudrider",like:"Stonehoof Ox",lands:["crystal_highlands","storm_peaks"],temper:"neutral",tier:3,blood:["ox","gryph"],voice:["bear",58,1.9],shape:{plan:"quad",q:{make:"cloudrider",move:"storm",H:1.5,L:2.1,W:.95,leg:.2,foot:"claw",head:"bear",hs:.72,neck:.4,rise:.3,tail:"tuft",tl:.7,feathers:!0,wings:3.6}},colours:[[11051192,8035528,13146266],[15920372,15133938],[6970004,4876954],[16765514,11071743],[16769658,9100543]],body:{hp:300,dmg:26,armor:10,speed:6.6,shy:0,reach:2.8},element:"storm",eats:"plants",group:[1,2],rare:.4,mount:"air",pack:24,ability:"slam",drops:[["wool",3,6,1],["storm_feather",1,3,.8],["horn",1,2,.7],["aether_dust",1,3,.6]],food:["heather","wheat","berries"],tame:7,gathers:["heather","wool"],air:{cruise:[10,20],up:2.6,pace:1.35,beat:2.6,glide:.5,rest:[24,60],out:[30,70]},spawn:{odds:.5},lore:"Its fleece is weather. When it shakes itself after a nap, somebody down in the valley runs to take in the washing."},{n:155,name:"Amber Grifflet",like:"Stormgryph",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:2,blood:["gryph"],voice:["eagle",330,.8],shape:{plan:"quad",q:{make:"grifflet",move:"amber",H:.56,L:.74,W:.28,leg:.058,foot:"talon",head:"eagle",hs:.3,neck:.26,rise:.7,tail:"plume",tl:.6,feathers:!0,wings:1.45}},colours:[[11033132,7616042,13404728],[16179904,15914160],[15771722,16762986],[16760874,16747066],[16757818,16765040]],body:{hp:74,dmg:14,armor:2,speed:7.4,shy:0,reach:1.5},element:"fire",eats:"meat",group:[1,3],ability:"pounce",drops:[["feather",1,3,1],["resin",1,2,.7],["claw",1,2,.6]],food:["raw_fish","raw_meat","cooked_meat"],tame:6,gathers:["resin","feather"],air:{cruise:[4,11],up:4.2,pace:1.35,beat:6.4,glide:.4,rest:[10,26],out:[20,46],dive:1},spawn:{odds:.7,far:260},lore:"It has a griffin\u2019s courage and a hen\u2019s weight. It attacks cows. The cows have got used to it."}];var Jo=[{n:166,name:"Sun Drake",like:"Cinderback Drake",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:4,blood:["drake"],voice:["wyrm",92,1.4],shape:{plan:"quad",q:{make:"sundrake",fold:"sail",H:1.2,L:1.9,W:.56,leg:.12,foot:"claw",head:"dragon",hs:.9,neck:.95,rise:.7,tail:"lizard",tl:2.6,wings:3.6}},colours:[[2779828,2917552,4872888],[16047272,15782048],[16753704,16760896],[16758826,16747066],[16765008,5955839]],body:{hp:360,dmg:33,armor:9,speed:7.6,shy:0,reach:3},element:"fire",eats:"meat",group:[1,1],rare:.25,mount:"air",pack:10,ability:"spit",drops:[["drake_scale",2,5,1],["membrane",2,4,1],["ember_core",1,2,.6],["claw",2,3,.7]],food:["cooked_meat","cooked_fish","ember_dust"],tame:9,air:{cruise:[14,28],up:3.8,pace:1.7,beat:2.9,glide:.6,rest:[24,60],out:[30,66],dive:1},spawn:{lone:1,share:.4},lore:"It lies on the highest rock at noon with its wings spread and drinks. In the evening the light comes slowly back out."},{n:222,name:"Thorn Wyvern",like:"Cinderback Drake",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:3,blood:["drake","gryph"],voice:["wyrm",128,1.1],shape:{plan:"bird",q:{make:"thornwyvern",fold:"briar",H:1.35,L:1.7,W:.5,neck:.9,beak:.3,span:4.2,tail:2.2,crest:.2}},colours:[[4160068,2910810,5929524],[14212240,12115100],[11548746,9058922],[16762938,15269738],[9109402,13743615]],body:{hp:230,dmg:24,armor:8,speed:7,shy:.16,reach:2.6},element:"nature",eats:"meat",group:[1,2],rare:.4,mount:"air",ability:"spit",drops:[["thorn",3,6,1],["membrane",2,3,1],["venom",1,2,.7],["drake_scale",1,3,.8]],food:["raw_meat","berries","raw_fish"],tame:7,gathers:["thorn","berries"],air:{cruise:[10,22],up:3.6,pace:1.55,beat:3.1,glide:.55,rest:[20,50],out:[26,60],dive:1},spawn:{odds:.5},lore:"It walks on its hind legs and the knuckles of its wings, like an old gardener among roses. The roses are its own."},{n:189,name:"Amber Wyrmling",like:"Glide Draco",lands:["ancient_ruins","jungle"],temper:"passive",tier:2,blood:["drake","finch"],voice:["wyrm",300,.7],shape:{plan:"quad",q:{make:"wyrmling",fold:"pinion",H:.42,L:.9,W:.26,leg:.05,foot:"claw",head:"dragon",hs:.42,neck:.5,rise:.95,tail:"plume",tl:1.15,wings:1.25}},colours:[[14187060,12872266,12092460],[16312512,16047280],[4761816,3850416],[3841279,16761402],[16760912,16769162]],body:{hp:66,dmg:10,armor:3,speed:6.4,shy:.3,reach:1.3},element:"nature",eats:"plants",group:[1,2],ability:"heal",drops:[["feather",1,3,.9],["resin",1,3,1],["drake_scale",1,1,.5]],food:["berries","honeycomb","moonmelon"],tame:5,gathers:["resin","berries","flower"],air:{cruise:[4,10],up:3.4,pace:1.25,beat:7.4,glide:.35,rest:[14,34],out:[18,40]},spawn:{odds:.8},lore:"It is still growing, and very proud of the feathers. Scratch one and it leaks resin, scolds you, and is whole again by supper."},{n:274,name:"Marshglider",like:"Lagoon Drake",lands:["ancient_ruins","jungle"],temper:"neutral",tier:1,blood:["drake","newt"],voice:["crane",210,1],shape:{plan:"quad",q:{make:"marshglider",fold:"heron",H:.8,L:1.2,W:.34,leg:.07,foot:"claw",head:"dragon",hs:.32,neck:.85,rise:1.1,tail:"lizard",tl:1.3,wings:2.2}},colours:[[4870264,4481146,6048374],[14208224,13621468],[13146714,11580522],[16767082,10154239],[10149119,14981887]],body:{hp:70,dmg:11,armor:2,speed:6.2,shy:.1,reach:1.7},element:"nature",eats:"meat",group:[1,3],swims:!0,amph:!0,drops:[["membrane",1,2,.8],["raw_fish",1,2,.8],["quill",1,3,.6]],food:["raw_fish","crab_meat","salt_fish"],tame:4,gathers:["raw_fish","moss"],air:{cruise:[4,10],up:3,pace:1.25,beat:4.8,glide:.7,rest:[18,44],out:[16,36],water:1},spawn:{odds:.9},lore:"It stands in the reeds for hours with one foot up, being a stick. Every frog in the marsh believes it exactly once."},{n:275,name:"Reefdrake",like:"Lagoon Drake",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:3,blood:["drake","croc"],voice:["wyrm",74,1.5],shape:{plan:"quad",q:{make:"reefdrake",fold:"fin",tuck:1,H:1.05,L:2.05,W:.82,leg:.17,foot:"claw",head:"dragon",hs:.72,neck:.5,rise:.3,tail:"lizard",tl:1.9,wings:2.9}},colours:[[2787512,2923676,3828928],[14217448,15786188],[15759962,15231620,15769680],[16762954,16742986],[5963744,16752762]],body:{hp:290,dmg:31,armor:12,speed:6.4,shy:0,reach:2.9},element:"frost",eats:"meat",group:[1,1],rare:.4,swims:!0,amph:!0,mount:"air",ability:"spit",drops:[["scaled_hide",2,4,1],["membrane",1,3,.8],["deep_pearl",1,2,.6],["fang",2,4,.8]],food:["raw_fish","salt_fish","crab_meat"],tame:8,gathers:["raw_fish","shell","salt"],air:{cruise:[6,14],up:2.8,pace:1.45,beat:3.2,glide:.55,rest:[26,60],out:[18,40],water:1,dive:1},spawn:{odds:.32,far:260},lore:"A reef grew on it while it slept, and by the time it woke there were fish in there with opinions. Now it guards the lake for all of them."}];var Qo=[{n:574,name:"Sun Sentinel",like:"Runestone Golem",lands:["ancient_ruins","jungle"],temper:"neutral",tier:2,blood:["golem"],voice:["construct",150,.9],shape:{plan:"biped",q:{make:"sentinel",move:"clockwork",H:2.6,W:1.15,style:"golem"}},colours:[[10512952,5540984,3684154],[5913636,4866100],[16760896,16752688],[7526632,9109464],[16762954,16751162]],body:{hp:210,dmg:21,armor:14,speed:3.4,shy:0,reach:2.4},element:"fire",eats:"none",group:[1,1],ability:"slam",drops:[["gear",2,4,1],["bronze_ingot",1,3,1],["lens",1,1,.4],["aether_cell",1,1,.4]],food:["coal","charcoal","ember_dust"],tame:0,gift:[["gear",1,2],["bronze_ingot",1,1]],spawn:{odds:.4},lore:"Somebody wound it up to guard a door. The door is gone, the wall is gone and the city is gone. It has moved a little to the left, for the shade."},{n:563,name:"Amber Artificer",like:"Hollow Archer",lands:["caverns","coral_coast"],temper:"hostile",tier:1,blood:["lizard"],voice:["hound",330,.7],shape:{plan:"biped",q:{make:"artificer",move:"tinker",H:1.42,W:.72,style:"bones"}},colours:[[8018490,6056516,9063480],[14730388,13678730],[3842208,13138484],[16765002,10158016],[16754746,16762976]],body:{hp:52,dmg:11,armor:2,speed:4.6,shy:0,reach:1.7},element:"fire",eats:"meat",group:[1,3],ability:"spit",drops:[["resin",1,3,1],["nails",2,5,.8],["gear",1,1,.5],["rope",1,2,.5]],food:["cooked_meat","honeycomb","bread"],tame:0,gift:[["nails",2,5],["resin",1,3],["lens",1,1]],spawn:{odds:.5,far:260},lore:"It will take your lantern apart to see where the light lives. It does put it back together, only never quite as a lantern."},{n:583,name:"Cinder Warden",like:"Mossback Bear",lands:["caverns","coral_coast"],temper:"neutral",tier:2,blood:["cat","golem"],voice:["cat",92,1.4],shape:{plan:"biped",q:{make:"warden",move:"smoulder",H:2.3,W:1.52,style:"golem"}},colours:[[11037242,9198144,12090436],[16048320,15519920],[6046856,8010298,3824256],[16762938,16747066],[16742954,16752704]],body:{hp:190,dmg:24,armor:9,speed:5.4,shy:0,reach:2.4},element:"fire",eats:"meat",group:[1,2],ability:"charge",drops:[["claw",2,3,1],["leather",2,4,1],["ember_dust",2,5,.8],["steel_ingot",1,1,.4]],food:["cooked_meat","cooked_fish","raw_meat"],tame:0,gift:[["ember_dust",2,4],["leather",1,2],["steel_ingot",1,1]],spawn:{odds:.38},lore:"It counts everyone who goes into the caves and everyone who comes out. When the numbers do not agree, it goes in and looks."},{n:578,name:"Dusk Scholar",like:"Grovekin",lands:["caverns","coral_coast"],temper:"hostile",tier:1,blood:["owl","spirit"],voice:["eagle",200,.8],shape:{plan:"biped",q:{make:"scholar",move:"sage",H:1.72,W:.92,style:"bones"}},colours:[[5913244,3820180,8008824],[16183010,15524080],[15251530,14205040],[16769162,13168895],[14981887,7069434]],body:{hp:58,dmg:13,armor:1,speed:4,shy:0,reach:1.8},element:"arcane",eats:"plants",group:[1,2],nocturnal:!0,ability:"spit",drops:[["feather",1,3,1],["parchment",1,3,1],["aether_dust",1,3,.7],["lens",1,1,.3]],food:["berries","honeycomb","glowcap"],tame:0,gift:[["parchment",1,3],["aether_dust",1,3],["spirit_essence",1,1]],spawn:{odds:.5,far:260},lore:"It has read every book in the drowned library and disagrees with most of them. Interrupt it, and it will disagree with you too."},{n:570,name:"Mist Wayfarer",like:"Stonehoof Ox",lands:["meadow","frozen_kingdom"],temper:"passive",tier:0,blood:["ox","bear"],voice:["browser",92,1.3],shape:{plan:"quad",q:{make:"wayfarer",move:"caravan",H:1.18,L:1.5,W:.8,leg:.17,foot:"paw",head:"bear",hs:.54,neck:.42,rise:.35,tail:"tuft",tl:.5}},colours:[[6051432,6969932,5005416],[12101780,11053232],[13138490,4885140,11029082],[10154239,16769184],[16762992,16752714]],body:{hp:60,dmg:8,armor:4,speed:4.2,shy:.1,reach:1.8},element:"frost",eats:"plants",group:[1,1],drops:[["hide",1,2,1],["rope",1,2,.8],["cloth",1,2,.6]],food:["bread","wheat","berries"],tame:0,gift:[["cloth",1,2],["silkcloth",1,1],["opal",1,1],["rope",1,3],["nails",3,6],["seeds_wheat",2,4]],spawn:{odds:1.1},lore:"It carries everything it owns and is on its way to the next place. Feed it, and it unpacks something. Nobody has ever seen the bottom of the bags."}];var es=[{n:433,name:"Bloom Reefray",like:"Thornback Ray",lands:["caverns","coral_coast"],temper:"neutral",tier:0,blood:["ray"],voice:["manta",185,1],shape:{plan:"flyer",q:{make:"reefray",move:"reefray",L:1.5,span:2.5,body:.5}},colours:[[3111544,3828372,5921436],[14479580,15262960],[15760032,16752736,13138672],[16769658,14221280],[16754896,9109464]],body:{hp:30,dmg:6,armor:1,speed:4.6,shy:.3,reach:1.4},element:"nature",eats:"plants",group:[2,4],swims:!0,drops:[["membrane",1,2,.9],["flower",1,2,.8],["raw_fish",1,1,.7]],food:["moss","flower","leaves"],tame:2,gathers:["shell","flower"],spawn:{odds:1},lore:"It swims slowly, so as not to upset the garden on its back. Small fish pay rent by weeding."},{n:483,name:"Lumen Jelly",like:"Glow Jelly",lands:["caverns","coral_coast"],temper:"passive",tier:0,blood:["spirit"],voice:["jelly",410,1],shape:{plan:"blob",q:{make:"lumenjelly",move:"lumenjelly",H:1.7,W:1.14,style:"jelly"}},colours:[[10115808,5929704,13130440],[16308479,14217471],[16743120,8060904],[16777215],[14981887,8055039,16754912]],body:{hp:16,dmg:6,armor:0,speed:1.8,shy:0,reach:1.2},element:"storm",eats:"plants",group:[3,6],swims:!0,drops:[["slime",1,2,1],["glowdust",1,3,.8]],food:["glowdust","moss"],tame:2,lamp:[20,.9],spawn:{odds:1.1},lore:"Divers follow them home. It is a good rule, as long as you remember that the jellies are not going home."},{n:490,name:"Crystal Finserpent",like:"Brine Serpent",lands:["meadow","frozen_kingdom"],temper:"neutral",tier:2,blood:["ray","drake"],voice:["wyrm",170,1],shape:{plan:"serpent",q:{make:"finserpent",L:5.2,W:.46,mane:!0}},colours:[[3832504,4872880,3119772],[16049360,15002872],[15760064,15300946,15911528],[16769162,11465983],[8055039,11838719,8060892]],body:{hp:125,dmg:17,armor:4,speed:7,shy:.05,reach:2},element:"crystal",eats:"meat",group:[1,2],swims:!0,ability:"charge",drops:[["crystal_shard",2,4,1],["scaled_hide",1,2,.9],["raw_fish",1,3,.7],["opal",1,1,.4]],food:["raw_fish","crab_meat","crystal_shard"],tame:6,gathers:["crystal_shard","raw_fish"],spawn:{odds:.6},lore:"All you usually see of it is one long sail going by, lit from behind. Count to nine. That was the first half."},{n:449,name:"Lumen Shellback",like:"Lanternjaw",lands:["ancient_ruins","jungle"],temper:"hostile",tier:1,blood:["croc","golem"],voice:["croc",70,1.4],shape:{plan:"serpent",q:{make:"lampback",move:"lampback",L:2.1,W:1.25,mane:!1,fish:"lantern"}},colours:[[4868728,4151920,5915752],[10130616,10530480],[8022688,5933712],[13169919,16771226],[16762954,16753746]],body:{hp:96,dmg:17,armor:11,speed:3.6,shy:0,reach:1.9},element:"void",eats:"meat",group:[1,2],swims:!0,ability:"pounce",drops:[["shell",2,4,1],["fang",2,4,.9],["lantern_bulb",1,1,.8]],food:["raw_fish","crab_meat","raw_meat"],tame:5,gathers:["shell","raw_fish"],lamp:[26,1.4],spawn:{odds:.7,far:200},lore:"There is a kind little light down there. There is a kind little light, and then there are the teeth."},{n:438,name:"Prism Seadrake",like:"Lagoon Drake",lands:["caverns","coral_coast"],temper:"passive",tier:2,blood:["drake","ray"],voice:["whale",260,1],shape:{plan:"quad",q:{make:"seadrake",move:"seadrake",H:.9,L:1.9,W:.5,leg:.09,foot:"claw",head:"dragon",hs:.5,neck:.6,rise:.4,tail:"lizard",tl:2.3}},colours:[[3425968,2779316,5913252],[16046256,15262936],[10115824,3719384],[16752688,16769130],[5957887,13667071,16756952]],body:{hp:140,dmg:15,armor:4,speed:7.4,shy:.15,reach:2.2},element:"crystal",eats:"meat",group:[1,2],swims:!0,mount:"water",pack:10,ability:"heal",drops:[["scaled_hide",1,3,1],["crystal_shard",1,2,.7],["deep_pearl",1,1,.4],["raw_fish",1,2,.8]],food:["raw_fish","salt_fish","moonmelon"],tame:6,gathers:["raw_fish","shell","crystal_shard"],spawn:{odds:.6},lore:"It swims circles round boats and has never yet explained why. Those who fall in find out that it only wanted somebody to ride with."}];var ts=[{n:1,name:"Aether Firefly",like:"Lantern Swarm",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:0,blood:["beetle"],voice:["zip",260,.6],shape:{plan:"bird",q:{make:"firefly",move:"firefly",H:.4,L:.5,W:.2,span:.5}},colours:[[5913208,4143738,8008806],[16304232,15773792],[12098288,15948955],[9101567,16376498],[16756768,16765008]],body:{hp:14,dmg:4,armor:1,speed:5.4,shy:.25,reach:.8},element:"arcane",eats:"plants",group:[2,4],nocturnal:!0,drops:[["glowdust",1,3,1],["chitin",1,1,.4]],food:["honeycomb","flower","berries"],tame:2,gathers:["glowdust","flower"],air:{cruise:[1.6,4],up:3,pace:.9,beat:38,glide:0,rest:[6,14],out:[24,60],hover:1},lamp:[16,.3],spawn:{odds:1},lore:"It carries its lamp low, so that it can see where it is about to land. It has never been able to find the switch."},{n:50,name:"Star Flutter",like:"Lunar Moth",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:1,blood:["moth"],voice:["moth",1150,.5],shape:{plan:"bird",q:{make:"starflutter",move:"starflutter",H:.5,L:.4,W:.14,span:.9}},colours:[[15227568,12081888,15759962],[16773328,16770280],[16760896,16769146],[16376498,16777215],[16769162,13162751]],body:{hp:20,dmg:7,armor:0,speed:6,shy:0,reach:.9},element:"arcane",eats:"plants",group:[2,4],drops:[["moth_dust",1,2,1],["silk",1,2,.6],["glowdust",1,1,.5]],food:["flower","lavender","honeycomb"],tame:4,gathers:["flower","silk"],air:{cruise:[1.4,3.6],up:3,pace:1,beat:11,glide:.1,rest:[5,12],out:[26,60],hover:1,dive:1},spawn:{odds:.9,far:200},lore:"Pretty, and furious about it. Every point of light on those wings is somebody it has a quarrel with."},{n:58,name:"Lumen Midge",like:"Lantern Swarm",lands:["caverns","coral_coast"],temper:"neutral",tier:0,blood:["moth"],voice:["hive",520,.4],shape:{plan:"bird",q:{make:"midges",move:"midges",H:.8,L:.7,W:.6,span:.3}},colours:[[4864588,3949650,5522490],[16314568,15268064],[16767072,15790208],[16774864],[16767050,16762938,11075528]],body:{hp:12,dmg:2,armor:0,speed:4.2,shy:.2,reach:.8},element:"storm",eats:"plants",group:[2,3],drops:[["glowdust",1,3,1]],food:["berries","flower","honeycomb"],tame:1,gathers:["glowdust"],air:{cruise:[1.2,2.8],up:2.4,pace:.8,beat:46,glide:0,rest:[4,9],out:[40,90],hover:1},lamp:[13,.4],spawn:{odds:1},lore:"There are always seven. If you count six, look behind you."},{n:59,name:"Bloom Sprite",like:"Grovekin",lands:["ancient_ruins","jungle"],temper:"hostile",tier:1,blood:["spirit","moth"],voice:["spirit",700,.7],shape:{plan:"bird",q:{make:"bloomsprite",move:"bloomsprite",H:.62,L:.3,W:.24,span:.7}},colours:[[15229002,15224970,15768122],[16509128,16052432],[5941322,4168312],[16769146,13172704],[15911528,16751320]],body:{hp:26,dmg:8,armor:0,speed:6.4,shy:0,reach:1},element:"nature",eats:"plants",group:[1,3],ability:"spit",drops:[["flower",1,3,1],["spirit_essence",1,1,.4],["seeds_wheat",1,2,.5]],food:["honeycomb","berries","moonmelon"],tame:4,gathers:["flower","berries","leaves"],air:{cruise:[1.4,3.8],up:3.6,pace:1,beat:16,glide:0,rest:[8,18],out:[22,50],hover:1},spawn:{odds:.9,far:200},lore:"Pick one flower and it will throw pollen at you. Pick two, and it will tell the others."},{n:57,name:"Moss Wisp",like:"Vapour Wisp",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["spirit"],voice:["wisp",340,.7],shape:{plan:"bird",q:{make:"mosswisp",move:"mosswisp",H:.6,L:.3,W:.3,span:.4}},colours:[[5933626,4160090,8030772],[15267008,14217440],[11065434,9099424],[16777215,16773296],[16767082,9105663,13150463]],body:{hp:13,dmg:2,armor:0,speed:3.8,shy:.35,reach:.8},element:"nature",eats:"plants",group:[2,4],nocturnal:!0,drops:[["moss",1,3,1],["glowdust",1,1,.6]],food:["moss","berries","flower"],tame:2,gathers:["moss","glowcap"],air:{cruise:[1,2.6],up:2,pace:.8,beat:3,glide:0,rest:[8,18],out:[30,70],hover:1},lamp:[22,.5],spawn:{odds:1.4},lore:"Half of it is moss and the other half is what the moss was dreaming about. Do not blow on it. It takes that personally."}];var rs=[{n:230,name:"Glimmer Roc",like:"Storm Roc",lands:["meadow","frozen_kingdom"],temper:"hostile",tier:3,blood:["hawk"],voice:["eagle",112,1.7],shape:{plan:"bird",q:{make:"glimmerroc",fold:"roc",H:1.75,L:1.9,W:.8,neck:.6,beak:.5,span:5.2,tail:1.5,crest:.3}},colours:[[6969976,5925508,8018520],[16181976,15787242],[15911528,15771768],[16760874,16751162],[16773296,13166847]],body:{hp:270,dmg:29,armor:6,speed:7.6,shy:0,reach:3},element:"crystal",eats:"meat",group:[1,1],rare:.3,mount:"air",pack:16,ability:"pounce",drops:[["feather",4,8,1],["claw",2,4,1],["raw_meat",2,4,1],["opal",1,2,.6]],food:["raw_meat","cooked_meat","raw_fish"],tame:8,gathers:["opal","feather"],air:{cruise:[16,30],up:3.4,pace:1.6,beat:2.3,glide:.75,rest:[24,60],out:[40,90],dive:1},spawn:{odds:.5,far:300},lore:"It lines its nest with whatever shines. Two bells, a church window and most of a knight have been counted so far."},{n:102,name:"Echo Winglet",like:"Dusk Owl",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["owl"],voice:["eagle",460,.5],shape:{plan:"bird",q:{make:"winglet",fold:"hush",H:.4,L:.34,W:.24,neck:.06,beak:.08,span:.95,tail:.28,crest:.14}},colours:[[6048378,4872832,8018538],[16312536,15789304],[14981887,16760952],[16762410,9103615],[7069434,14981887]],body:{hp:15,dmg:4,armor:0,speed:5.8,shy:.35,reach:.7},element:"arcane",eats:"meat",group:[1,3],nocturnal:!0,drops:[["feather",1,3,1],["aether_dust",1,1,.3]],food:["raw_meat","berries","raw_fish"],tame:2,gathers:["feather","berries"],air:{cruise:[3,8],up:3.4,pace:1.1,beat:8.6,glide:.45,rest:[10,26],out:[16,36]},spawn:{odds:1.4},lore:"You hear it on your left, so you look left, and it is sitting on your right, looking at you as if you had said something."},{n:87,name:"Frost Glider",like:"Sable Marten",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:0,blood:["rat","bat"],voice:["fox",620,.4],shape:{plan:"quad",q:{make:"frostglider",move:"frostglider",H:.2,L:.36,W:.15,leg:.026,foot:"paw",head:"hare",hs:.19,neck:.06,rise:.5,tail:"tuft",tl:.5,wings:.3}},colours:[[9087176,11055300,8034480],[16777215,16054527],[16365482,12117247],[2761784,3813440],[11071743,14218495]],body:{hp:11,dmg:2,armor:0,speed:6.6,shy:.55,reach:.6},element:"frost",eats:"plants",group:[2,4],drops:[["pelt",1,1,.7],["ice",1,1,.5]],food:["berries","frostberry","honeycomb"],tame:2,gathers:["berries","frostberry"],air:{cruise:[3,7],up:2.6,pace:1.2,beat:2,glide:.96,rest:[10,26],out:[8,18]},spawn:{odds:1.1},lore:"It throws itself off things and trusts the air to sort it out. So far the air has always been kind."},{n:282,name:"Moon Finwing",like:"Sea Manta",lands:["crystal_highlands","storm_peaks"],temper:"passive",tier:1,blood:["ray","newt"],voice:["whale",330,.8],shape:{plan:"bird",q:{make:"finwing",move:"finwing",H:.5,L:1.9,W:.4,span:1.7}},colours:[[4872884,5917340,3830952],[16181468,15265018],[15760052,13142768,9095408],[16376498,16777215],[16376498,13166847]],body:{hp:58,dmg:8,armor:1,speed:6.4,shy:.25,reach:1.5},element:"arcane",eats:"meat",group:[2,3],swims:!0,amph:!0,nocturnal:!0,drops:[["membrane",1,2,.9],["raw_fish",1,2,.8],["deep_pearl",1,1,.1]],food:["raw_fish","crab_meat","salt_fish"],tame:4,gathers:["raw_fish","shell"],air:{cruise:[3,9],up:3,pace:1.25,beat:4.2,glide:.6,rest:[16,38],out:[16,34],water:1},spawn:{odds:.9},lore:"On clear nights whole families of them leap out of the lake and do not come down again until the moon does."},{n:136,name:"Aetherling",like:"Vapour Wisp",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:2,blood:["spirit","golem"],voice:["construct",620,.5],shape:{plan:"bird",q:{make:"aetherling",move:"aetherling",H:1.15,L:.6,W:.6,span:.6}},colours:[[8010456,4868832,14172300],[15784191,14216447],[15251530,16767114],[16777215,11465983],[12614399,7069434,16747232]],body:{hp:70,dmg:13,armor:8,speed:5,shy:.05,reach:1.4},element:"arcane",eats:"none",group:[1,2],ability:"nova",drops:[["amethyst_shard",2,4,1],["aether_dust",2,4,1],["aether_cell",1,1,.3]],food:["crystal_shard","aether_dust","opal"],tame:0,gift:[["amethyst_shard",1,2],["aether_dust",2,4]],air:{cruise:[1.2,3],up:2,pace:.9,beat:1.4,glide:0,rest:[8,18],out:[40,90],hover:1},lamp:[20,.8],spawn:{odds:.6},lore:"A cluster of crystals that has noticed itself. It hums when it is thinking, and what it is thinking about is you."}];var as=[{n:322,name:"Willow Fenwolf",like:"Briar Wolf",lands:["crystal_highlands","storm_peaks"],temper:"neutral",tier:0,blood:["wolf"],voice:["wolf",98,1.2],shape:{plan:"quad",q:{make:"fenwolf",move:"fenwolf",H:1,L:1.3,W:.42,leg:.1,foot:"paw",head:"wolf",hs:.46,neck:.42,rise:.15,tail:"tuft",tl:.8}},colours:[[8026764,5004902,10514524],[15263466,14739676],[10139754,7059616],[16762954,10154184],[13166730,7069434]],body:{hp:62,dmg:13,armor:2,speed:8.4,shy:0,reach:1.9},element:"nature",eats:"meat",group:[3,5],mount:"ground",ability:"pounce",drops:[["pelt",1,2,1],["fang",1,2,.7],["raw_meat",1,2,.8]],food:["raw_meat","cooked_meat","bone"],tame:4,gathers:["raw_meat","moss"],spawn:{odds:1.4},lore:"One of them is no trouble. There is never one of them."},{n:330,name:"Amber Hare",like:"Meadow Hare",lands:["meadow","frozen_kingdom"],temper:"passive",tier:0,blood:["hare"],voice:["hare",640,.6],shape:{plan:"quad",q:{make:"amberhare",move:"amberhare",H:.34,L:.46,W:.2,leg:.05,foot:"paw",head:"hare",hs:.24,neck:.16,rise:1,tail:"stub",tl:.12}},colours:[[13142602,8018542,14725232],[16774368,16312536],[15771706,15759962],[16757802,15239722],[16757818,16767096]],body:{hp:14,dmg:2,armor:0,speed:8.6,shy:.7,reach:.7},element:"nature",eats:"plants",group:[2,5],drops:[["pelt",1,1,.8],["resin",1,2,.8]],food:["sunroot","berries","lavender"],tame:2,gathers:["sunroot","resin","flower"],spawn:{odds:1.2},lore:"The drops of amber in its fur each hold a small thing it wanted to remember: a seed, a gnat, a particularly good Tuesday."},{n:271,name:"Glimmerfrog",like:"Glowbelly Toad",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:1,blood:["newt"],voice:["newt",210,.7],shape:{plan:"quad",q:{make:"glimmerfrog",move:"glimmerfrog",H:.46,L:.72,W:.46,leg:.07,foot:"claw",head:"newt",hs:.42,neck:.05,rise:.3,tail:"stub",tl:.05,wings:1.1}},colours:[[4892730,3840632,9087020],[16511184,16052444],[15227584,10119920,15765578],[15777856,16743066],[16751328,10158032]],body:{hp:40,dmg:8,armor:1,speed:5.4,shy:.12,reach:1.3},element:"arcane",eats:"meat",group:[2,3],swims:!0,amph:!0,ability:"pounce",drops:[["slime",1,2,1],["membrane",1,1,.7],["glowdust",1,2,.6]],food:["raw_fish","honeycomb","berries"],tame:4,gathers:["glowdust","glowcap"],air:{cruise:[2,5],up:4.6,pace:1.3,beat:11,glide:.5,rest:[12,30],out:[7,16],water:1},spawn:{odds:1},lore:"It is a frog that was told it could be anything. It thought about it for a long time and asked for wings."},{n:511,name:"Star Mole",like:"Crystal Mole",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:0,blood:["mole"],voice:["digger",260,.6],shape:{plan:"quad",q:{make:"starmole",move:"starmole",H:.3,L:.62,W:.32,leg:.05,foot:"claw",head:"fox",hs:.26,neck:.08,rise:.15,tail:"stub",tl:.16}},colours:[[3095130,5909094,1727072],[9081016,10127536],[16751288,16760944],[1709096,2103336],[16769674,12114175,16754904]],body:{hp:26,dmg:5,armor:2,speed:3.2,shy:.3,reach:.8},element:"arcane",eats:"plants",group:[1,3],way:"burrow",cave:!0,drops:[["hide",1,1,.7],["claw",1,2,.6],["glowdust",1,1,.5]],food:["sunroot","moss","berries"],tame:2,gathers:["coal","opal","clay"],spawn:{odds:1},lore:"The nose is a star with twenty-two points, and it can smell north. It has never seen the sky it is wearing."}];var is=[{n:514,name:"Glimmer Cavecrawler",like:"Coal Crab",lands:["ancient_ruins","jungle"],temper:"neutral",tier:0,blood:["beetle","spider"],voice:["crab",620,1],shape:{plan:"crab",q:{make:"cavecrawler",move:"cavecrawler",H:.72,W:1.05,L:1.3}},colours:[[5913194,3951220,6962256],[13148344,11581648],[13138608,7526632],[16771327,11464959],[10127103,6989055,12880639]],body:{hp:48,dmg:11,armor:7,speed:3.8,shy:0,reach:1.7},element:"crystal",eats:"meat",group:[1,3],way:"burrow",cave:!0,drops:[["chitin",1,3,1],["amethyst_shard",1,1,.5],["crystal_shard",1,2,.6]],food:["glowcap","moss","crystal_shard"],tame:3,gathers:["crystal_shard","glowcap","clay"],spawn:{odds:.9},lore:"It embraces what it meets. It means well, mostly, and it has two hooks as long as your arm to mean well with."},{n:539,name:"Ember Shardbeetle",like:"Pyre Beetle",turns:1.4,lands:["ancient_ruins","jungle"],temper:"hostile",tier:0,blood:["beetle"],voice:["crab",460,.9],shape:{plan:"crab",q:{make:"shardbeetle",move:"shardbeetle",H:.62,W:.9,L:1.25}},colours:[[6961700,3424350,8022556],[12085306,8026784,13146682],[15759914,16743002,16760896],[10150143,12577535],[16742938,16730682,16756800]],body:{hp:54,dmg:12,armor:9,speed:4.4,shy:0,reach:1.6},element:"fire",eats:"plants",group:[1,3],way:"lurk",ability:"charge",drops:[["chitin",1,3,1],["ember_dust",1,2,.8],["tin_ore",1,2,.5]],food:["coal","ember_dust","sunroot"],tame:4,gathers:["copper_ore","tin_ore","coal"],spawn:{odds:.8,far:220},lore:"It eats ore and wears what is left over. If the ground in front of you is warm and slightly rounded, walk round it."},{n:272,name:"Cloudshell Drake",like:"Shellback",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:3,blood:["turtle","drake"],voice:["turtle",58,1.8],shape:{plan:"quad",q:{make:"cloudshell",H:1.26,L:2.1,W:1.1,leg:.24,foot:"claw",head:"dragon",hs:.66,neck:.8,rise:.45,tail:"lizard",tl:1.2,wings:2.6,fold:"tent"}},colours:[[5929112,5925524,5013640],[15788248,15002864],[16054012,16770280],[16762954,10155263],[9101567,13743615]],body:{hp:340,dmg:28,armor:16,speed:4.8,shy:0,reach:2.8},element:"storm",eats:"plants",group:[1,1],rare:.4,swims:!0,amph:!0,ability:"nova",drops:[["shell",3,6,1],["drake_scale",2,4,1],["aether_dust",2,4,.8],["storm_feather",1,2,.4]],food:["leaves","moonmelon","moss"],tame:0,gift:[["shell",1,3],["aether_dust",2,4],["drake_scale",1,1]],air:{cruise:[8,18],up:1.8,pace:1.3,beat:1.9,glide:.55,rest:[30,70],out:[30,60],water:1},spawn:{odds:.28,far:300},lore:"It pulls its head in when it is annoyed. Then the cloud on its back turns dark, and that is your cue."},{n:256,name:"Willow Colossus",like:"Cloudwhale",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:3,blood:["giant","golem"],voice:["ent",34,2.6],shape:{plan:"flyer",q:{make:"giant",giant:"willow-colossus",move:"willow",L:30}},colours:[[6966324,6049856],[16365482,16044192],[12114024,15911528],[16765562],[15911528,16754808]],body:{hp:700,dmg:26,armor:12,speed:2.2,shy:0,reach:6},element:"nature",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["heartwood",6,12,1],["spirit_essence",2,5,1],["leaves",8,16,1]],food:["aether_fruit","moss"],tame:0,gift:[["heartwood",2,4],["spirit_essence",1,1]],air:{cruise:[24,38],up:.7,pace:1,beat:.5,glide:.3,titan:1},spawn:{titan:1,share:.9},lore:"A willow grew so old that the hill underneath it wore away, and it saw no reason to come down. Birds are born in it, live in it, and tell of a floor beneath the world."}];var hl="wings_of_the_wild",dl=e=>`${hl}:species_${String(e).padStart(3,"0")}`,cl={dreaming_isles:["DREAM","LUMINOUS"],sky_archipelago:["STORM","HIGHLANDS"],crystal_highlands:["CRYSTAL","HIGHLANDS"],storm_peaks:["THUNDER","STORM"],caverns:["CRYSTAL","MARSH"],coral_coast:["CORAL","WETLANDS"],ancient_ruins:["KINGDOM","MYSTIC"],jungle:["JUNGLE","BAMBOO"],meadow:["MEADOW","HEATHER"],frozen_kingdom:["FROZEN","AURORA"]},pi=[{n:61,name:"Moon Drakelet",like:"Glide Draco",lands:["dreaming_isles","sky_archipelago"],temper:"neutral",tier:1,blood:["drake"],voice:["lizard",430,.55],shape:{plan:"quad",q:{H:.34,L:.62,W:.19,leg:.04,foot:"claw",head:"dragon",face:{a:"dragon",b:"cat",t:.4,scaly:1},hs:.27,neck:.3,rise:.8,tail:"lizard",tl:.84,antlers:"none",eyes:1.25,bigEyes:1.2,marks:4,span:.92,adorn:"moon"}},colours:[[8018580,6052518,10116230],[16376498,15257560],[15948955,13073392],[16376498,16761962],[15642731,16767370]],body:{hp:24,dmg:5,armor:1,speed:5.4,shy:.22,reach:.9},element:"arcane",eats:"plants",group:[1,3],nocturnal:!0,drops:[["drake_scale",1,1,.35],["glowdust",1,2,.8],["membrane",1,1,.4]],food:["berries","moonmelon","glowdust"],tame:3,gathers:["glowdust","glowcap","flower"],air:{cruise:[5,11],up:3.2,pace:1.25,beat:9,glide:.5,rest:[14,34],out:[16,34]},spawn:{odds:1},lore:"It sleeps through the day with its tail over its nose. The stars on its wings are never the same two nights running."},{n:62,name:"Thorn Batling",like:"Echo Bat",lands:["crystal_highlands","storm_peaks"],temper:"hostile",tier:2,blood:["bat"],voice:["bat",2700,1],shape:{plan:"quad",q:{H:.3,L:.46,W:.21,leg:.038,foot:"claw",head:"fox",face:"batling",hs:.27,neck:.12,rise:.35,tail:"rat",tl:.5,fur:44,ruff:14,antlers:"none",marks:3,span:1.02,adorn:"thorn"}},colours:[[4950630,6983500,4161408],[9293219,11128974],[14149496,15786618],[14149496,16757852],[13743615,11832560]],body:{hp:34,dmg:9,armor:2,speed:6.4,shy:0,reach:1},element:"nature",eats:"meat",group:[2,4],nocturnal:!0,ability:"pounce",drops:[["thorn",1,3,.9],["membrane",1,1,.5],["fang",1,1,.4]],food:["raw_meat","berries","redcap"],tame:5,gathers:["thorn","berries","redcap"],air:{cruise:[4,8],up:4.5,pace:1.3,beat:13,glide:.25,rest:[8,20],out:[18,40],dive:1},spawn:{odds:.9},lore:"A bramble learned to bite. They wait in the grass, folded up like a dead bush, until something warm walks by."},{n:64,name:"Prism Hummingwing",like:"Bloom Hummer",lands:["ancient_ruins","jungle"],temper:"neutral",tier:2,blood:["finch"],voice:["hare",1650,.25],shape:{plan:"bird",q:{make:"hummer",H:.15,L:.42,W:.15,beak:.2,span:.42}},colours:[[8022200,4880580,6967464],[16310712],[14981887,16751320],[7069434,16771496],[7069434,9109456]],body:{hp:12,dmg:4,armor:0,speed:7.2,shy:.3,reach:.7},element:"crystal",eats:"plants",group:[2,4],drops:[["feather",1,2,1],["crystal_shard",1,1,.35]],food:["honeycomb","flower","berries"],tame:0,gift:[["glowdust",1,2],["feather",1,2],["crystal_shard",1,1]],air:{cruise:[1.6,3.4],up:4,pace:1.1,beat:34,glide:0,rest:[3,7],out:[30,70],hover:1},spawn:{odds:1},lore:"Light goes in at the front wings and comes out of the back ones in seven pieces. It will eat from your hand, but it will not stay."},{n:273,name:"Tidewing",like:"Lagoon Drake",lands:["caverns","coral_coast"],temper:"passive",tier:3,blood:["newt"],voice:["lizard",215,1],shape:{plan:"quad",q:{H:.66,L:1.5,W:.42,leg:.072,foot:"claw",head:"newt",face:{a:"dragon",b:"newt",t:.36,scaly:1,moist:1},hs:.43,neck:.58,rise:.72,tail:"lizard",tl:1.75,antlers:"none",marks:1,span:2.3,adorn:"tide"}},colours:[[5930908,4163236,6582444],[9287136,10473688],[15976828,16759178],[15976828,10873084],[10873084,11599846]],body:{hp:92,dmg:11,armor:3,speed:6.8,shy:.18,reach:1.7},element:"frost",eats:"meat",group:[1,2],swims:!0,amph:!0,mount:"air",pack:12,drops:[["scaled_hide",1,2,1],["membrane",1,2,.7],["raw_fish",1,3,.8],["deep_pearl",1,1,.12]],food:["raw_fish","salt_fish","crab_meat"],tame:5,gathers:["raw_fish","shell","salt"],air:{cruise:[7,14],up:3.4,pace:1.35,beat:4.6,glide:.7,rest:[18,40],out:[16,32],water:1},spawn:{odds:.9},lore:"It flies the way it swims, and swims the way it flies, and seems a little surprised each time that there is a difference."},{n:246,name:"Aether Skywhale",like:"Cloudwhale",lands:["dreaming_isles","sky_archipelago"],temper:"passive",tier:5,blood:["whale"],voice:["whale",44,2.8],shape:{plan:"flyer",q:{make:"skywhale",L:30,span:9,body:4}},colours:[[5664940,4881588,6973624],[15259062,14212332],[7526632,9105616],[7526632],[11112703,13148415]],body:{hp:900,dmg:26,armor:12,speed:3.2,shy:0,reach:6},element:"arcane",eats:"none",group:[1,1],rare:.1,flies:!0,drops:[["aether_cell",1,2,1],["spirit_essence",3,6,1],["hide",6,10,1]],food:["aether_fruit","glowcap"],tame:0,gift:[["aether_dust",2,4],["spirit_essence",1,1]],air:{cruise:[34,52],up:.9,pace:1,beat:.5,glide:.4,titan:1},spawn:{titan:1},lore:"Long ago an island lay down to rest on something that turned out to be asleep. Neither has seen a reason to move since."},{n:247,name:"Crystal Wyrm",like:"Stormgryph",lands:["crystal_highlands","storm_peaks"],temper:"neutral",tier:4,blood:["drake","golem"],voice:["wyrm",84,1.5],shape:{plan:"quad",q:{H:1.42,L:2.7,W:.78,leg:.15,foot:"claw",head:"dragon",face:"dragon",hs:.72,neck:1.5,rise:.74,tail:"lizard",tl:3.1,antlers:"none",marks:4,span:4.3,adorn:"crystal"}},colours:[[8151716,6249652,9722516],[16376498,15125472],[15642731,16751226],[16762458,10481919],[15948955,11566335]],body:{hp:420,dmg:30,armor:9,speed:7.4,shy:0,reach:3.2},element:"crystal",eats:"none",group:[1,1],rare:.2,ability:"spit",drops:[["crystal_shard",6,12,1],["drake_scale",2,4,1],["amethyst_shard",2,5,1],["wyrm_pearl",1,1,.2]],food:["crystal_shard","amethyst_shard","ruby_shard"],tame:0,gift:[["amethyst_shard",1,2],["crystal_shard",2,3]],air:{cruise:[16,28],up:3.6,pace:1.7,beat:2.7,glide:.65,rest:[30,70],out:[30,60],dive:1},spawn:{lone:1},lore:"Every summer it sheds a wing\u2019s worth of panes. Whole windows in the old cities were cut from what it left lying about."},...$o,...Xo,...Yo,...Ko,...Zo,...Jo,...Qo,...es,...ts,...rs,...as,...is];function os(e){return pi.map(({n:t,colours:[r,a,i,o,s],body:n,voice:l,lands:h,spawn:d,like:c,...u})=>({...u,id:dl(t),wild:!0,...u.air?{way:"sky"}:{},horns:["none"],crystals:!1,coats:r,bellies:a,accents:i,eyes:o,gems:s,...n,spawn:d,root:c,voice:u.name,pitch:1,biomes:[...new Set(h.flatMap(p=>cl[p]))].map(p=>{if(!(p in e))throw new Error(`no land called ${p}`);return e[p]})}))}var ss=Object.fromEntries(pi.map(e=>[e.name,e.voice])),id=pi.map(e=>e.n);var Ie=Math.PI*2,B=(e,t)=>{let r=a=>Math.min(255,Math.round((e>>a&255)*t))<<a;return r(16)|r(8)|r(0)},ul=(e,t,r)=>{let a=i=>Math.round((e>>i&255)*(1-r)+(t>>i&255)*r)<<i;return a(16)|a(8)|a(0)},dr=5659744,Pt=14198848,fl=16758888,mi=12575978,pl=[["stone","Stone",9078416,"b_stone"],["marble","Marble",12170162,"marble"],["mossy","Mossy",8029288,"mossy_cobble"],["basalt","Basalt",4867668,"basalt"],["rune","Runed",5791624,"runestone"],["sandstone","Sandstone",14465156,"b_sand_brick"],["salt","Salt",15914186,"b_salt_brick"],["coral","Coral",15764112,"b_coral_pink"]],ml=[["slate","Slate",4479116,"basalt",2],["tile","Clay tile",10107446,"brick_clay",2],["thatch","Thatch",13148240,"fiber",6],["violet","Violet shingle",6963344,"dye_violet",1],["verdigris","Verdigris",4164228,"copper_ingot",2],["bamboo","Bamboo",12101712,"log_bamboo",2],["ivory","Glazed ivory",13616822,"b_tile_white",2],["midnight","Glazed midnight",3099796,"b_tile_blue",2]],gi=Array.from({length:8},(e,t)=>[-1+t*.25,0,-.125,-.75+t*.25,(t+1)*.25,.125]);function ns(e,t,r,a,i,o,s=.42){let n=Math.round(r/(s*.72)),l=r/n;for(let h=0;h<n;h++)for(let d=-t/2-h%2*s*.4;d<t/2;){let c=s*(.8+e.r()*.5),u=Math.max(-t/2,d),p=Math.min(t/2,d+c);d+=c,p-u>.06&&o((u+p)/2,(h+.5)*l)&&e.box(p-u-.03,l-.03,a+e.r()*.05,(u+p)/2,(h+.5)*l,0,B(i,.84+e.r()*.3))}}var ls=[[.75,.5],[.25,1],[0,1.5],[-.25,2],[-.5,2.5]].map(([e,t],r,a)=>[-1,Math.max(0,t-1),r<4?a[r+1][0]:-1,1,t,e]),gl=(e,t,r)=>{for(let o=0;o<10;o++){let s=(o+1)*.25,n=.75-o*.165;e.box(1.72,.09,.3,0,s-.045,n-.12,B(t,.92+e.r()*.16))}let a=Math.atan2(2.5,1.65),i=Math.hypot(2.5,1.65);for(let o of[-.92,.92])e.box(.13,.34,i,o,1.18,-.1,r,{rx:a}),e.box(.1,1.5,.1,o,1.2,.62,r),e.box(.09,.09,i*.55,o,2.45,.1,r,{rx:a})},jr=(e,t,r,a,i={})=>{e.face([...t].reverse().map(([o,s])=>[o,s,-r]),a,{edge:1.03,...i}),e.face(t.map(([o,s])=>[o,s,r]),a,{edge:1.03,...i})},hs=(e,t,r,a,i=.1,o=.03)=>{for(let s=0;s<12;s++){let n=s/12*Ie;e.box(r*.56,.12,i*2+.1,Math.cos(n)*r,t+Math.sin(n)*r,0,B(a,.92+s%2*.16),{rz:n+Math.PI/2})}for(let s of[-1,1])for(let n=0;n<6;n++){let l=n/6*Ie,h=(n+1)/6*Ie,d=[[0,t,s*o],[Math.cos(l)*r,t+Math.sin(l)*r,s*o],[Math.cos(h)*r,t+Math.sin(h)*r,s*o]];e.face(s>0?d:d.reverse(),n%2?16760944:16767120,{glow:.75})}e.box(.06,r*1.9,.1,0,t,0,a),e.box(r*1.9,.06,.1,0,t,0,a)},_l=(e,t,r,a,i,o,s=0)=>{let n=Math.max(1,Math.round(a/.28));for(let l=0;l<n;l++)e.box(a/n*.96,.07,.42,s-a/2+a/n*(l+.5),t,r,B(o,.82+e.r()*.36),{rx:i})},bl=(e,t,r,a,i,o,s,n,l=5212730,h=0)=>{for(let d=0;d<n;d++){let c=e.r()*Ie,u=t+(e.r()-.5)*i,p=r+e.r()*o,m=a+(e.r()-.5)*s;e.blade([u,p,m],[Math.cos(c)*.7,.6,Math.sin(c)*.7],[Math.sin(c),.2,-Math.cos(c)],.24,.16,B(l,.75),B(l,.9+e.r()*.5)),h&&d%3===0&&e.rock(u,p+.12,m,.06,.05,.06,h,{glow:.1})}},vl=(e,t,r,a,i)=>{e.box(i,i*.14,i,t,r,a,dr),e.box(i*.72,i*1.1,i*.72,t,r+i*.62,a,fl,{glow:1.5}),e.box(i*1.1,i*.4,i*1.1,t,r+i*1.36,a,dr,{top:.3})},xl=(e,t,r,a,i)=>{e.box(t-.1,r-.08,a-.12,0,r/2,0,2904614,{tile:"leaf"});let o=[t*r,t*r,t*a,a*r,a*r],s=o.reduce((n,l)=>n+l);for(let n=0;n<i;n++){let l=e.r()*s,h=0;for(;l>o[h]&&h<4;)l-=o[h++];let d=e.r()-.5,c=e.r(),u=h<2?[d*t,c*r,(h?1:-1)*a*.44]:h===2?[d*t,r-.05,(c-.5)*a]:[(h===3?1:-1)*t*.48,c*r,d*a],p=h<2?[0,.5,h?1:-1]:h===2?[e.r()-.5,.45,e.r()-.5]:[h===3?1:-1,.5,0],m=e.r()*Ie,g=h<2?[Math.cos(m),Math.sin(m),p[2]*.35]:h===2?[Math.cos(m),.4,Math.sin(m)]:[p[0]*.35,Math.sin(m),Math.cos(m)],b=[g[1]*p[2]-g[2]*p[1],g[2]*p[0]-g[0]*p[2],g[0]*p[1]-g[1]*p[0]],v=B(5214010,.72+e.r()*.62);e.blade(u,g,b,.19,.15,B(v,.85),v)}},$r=(e,t,r,a=14)=>e.lathe(0,t,0,[[r,0],[0,.01]],a,(i,o)=>o%2?5814488:6998244,{glow:.3});function ds(e,t){for(let[i,o,s,n,,l]of t){let h=ul(n,s,.45),d=i==="cinder"||i==="dusk"?10129568:14734524,c=(u,p,m,g,b,v={})=>e(`${i}_${u}`,`${o} ${p}`,v.cat??"Timber",m,[[l,g],...v.more??[]],b,{desc:`${o} framing.`,...v});c("slope","sloped wall",[2,2,.25],2,u=>{jr(u,[[-1,0],[1,0],[1,2]],.06,d),u.box(.2,2,.24,.9,1,0,h),u.box(2,.2,.24,0,.1,0,h),u.box(2.74,.2,.26,.02,.92,0,h,{rz:.785}),u.box(.14,1.05,.2,.1,.55,0,h),u.box(.8,.13,.2,.45,1,0,h)},{solid:gi,desc:"Closes the end of a pitched roof. Set two back to back."}),c("halffloor","half floor",[1,.25,2],1,u=>{for(let p=0;p<2;p++)u.box(.48,.12,1.98,-.25+p*.5,.19,0,B(s,.88+u.r()*.24));for(let p of[-.7,.7])u.box(1,.13,.2,0,.065,p,h)},{desc:"Half the width of a floor, for a ledge or a landing."}),c("band","band",[2,.25,.25],1,u=>{u.box(2,.25,.27,0,.125,0,h);for(let p of[-.75,0,.75])u.box(.14,.14,.33,p,.125,0,s)},{desc:"Lies between the walls of two storeys where there is no floor to do it, as beside a stair."}),c("steep","steep stairs",[2,2.5,2],4,u=>gl(u,s,h),{solid:ls,desc:"Climb a whole storey through a hole the size of one floor. Ordinary stairs need two."}),c("attic","attic wall",[2,2,.25],4,u=>{for(let p of[-.9,.9])u.box(.2,2,.25,p,1,0,h);for(let p of[.1,1.9])u.box(1.62,.2,.24,0,p,0,h);u.box(1.6,1.62,.12,0,1,0,d,{edge:1.03}),hs(u,1,.46,h,.1,.075);for(let p of[-1,1])for(let m of[-1,1])u.box(.1,.42,.18,p*.62,1+m*.6,0,h,{rz:p*m*.785})},{solid:[[-1,0,-.125,1,2,.125]],desc:"A round window under the roof."}),c("trellis","trellis",[2,2.5,.25],2,u=>{for(let p of[-.92,.92])u.box(.12,2.5,.12,p,1.25,0,h);for(let p=-3;p<5;p++)for(let m of[-1,1]){let g=p*.45-.2;Math.abs(g)<.95&&u.box(.05,2.3,.04,g*.9,1.25,m*.03,s,{rz:m*.3})}for(let p of[.06,2.44])u.box(1.9,.12,.14,0,p,0,h);bl(u,0,.05,-.08,1.8,2.3,.14,46,5212730,15769792)},{solid:[[-1,0,-.125,1,2.5,.125]],more:[["fiber",6]],desc:"Climbing roses on a lattice."}),c("bench","bench",[2,1,.75],2,u=>{for(let p of[-.75,.75])u.box(.12,.46,.5,p,.23,0,h),u.box(.1,.62,.1,p,.74,.24,h,{rx:.14});for(let p of[-.18,0,.18])u.box(1.9,.07,.16,0,.49,p,B(s,.9+u.r()*.2));for(let p of[.68,.9])u.box(1.9,.14,.06,0,p,.25+p*.04,s,{rx:.14})},{cat:"Furniture",use:"seat",comfort:1,solid:[[-1,0,-.25,1,.5,.25]]})}for(let[i,o,s,n]of pl){let l=(h,d,c,u,p,m={})=>e(`${i}_${h}`,`${o} ${d}`,"Masonry",c,[[n,u],...m.more??[]],p,{hp:300,desc:`${o} masonry. Hard to break.`,...m});l("slope","sloped wall",[2,2,.25],3,h=>{jr(h,[[-1,0],[1,0],[1,2]],.09,B(s,.6)),ns(h,2,2,.24,s,(d,c)=>c<d+.86),h.box(2.76,.18,.34,.01,.97,0,B(s,1.1),{rz:.785})},{solid:gi,desc:"Closes the end of a pitched roof. Set two back to back."}),l("halffloor","half floor",[1,.25,2],2,h=>{h.box(1,.13,2,0,.065,0,B(s,.7));for(let d=0;d<2;d++)for(let c=0;c<4;c++)h.box(.48,.12,.48,-.25+d*.5,.19,-.75+c*.5,B(s,.86+h.r()*.26))},{desc:"Half the width of a floor, for a ledge or a landing."}),l("band","course",[2,.25,.25],1,h=>{for(let d=0;d<5;d++)h.box(.38,.23,.26+h.r()*.03,-.8+d*.4,.125,0,B(s,.8+h.r()*.24))},{desc:"Lies between the walls of two storeys where there is no floor to do it, as beside a stair."}),l("steep","steep steps",[2,2.5,2],6,h=>{for(let d=0;d<10;d++){let c=(d+1)*.25,u=.75-d*.165,p=Math.min(c,.75);for(let m=0;m<3;m++)h.box(.64,p,.32,-.67+m*.67,c-p/2,u-.12,B(s,.85+h.r()*.28))}},{solid:ls,desc:"Climb a whole storey through a hole the size of one floor. Ordinary steps need two."}),l("attic","rose window",[2,2,.25],5,h=>{ns(h,2,2,.25,s,(d,c)=>Math.hypot(d,c-1)>.66,.34);for(let d of[-1,1])for(let c=0;c<12;c++){let u=c/12*Ie,p=(c+1)/12*Ie,m=b=>[Math.cos(b)/Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b))),1+Math.sin(b)/Math.max(Math.abs(Math.cos(b)),Math.abs(Math.sin(b)))],g=[[Math.cos(u)*.6,1+Math.sin(u)*.6],m(u),m(p),[Math.cos(p)*.6,1+Math.sin(p)*.6]].map(([b,v])=>[b,v,d*.09]);h.face(d>0?g:g.reverse(),B(s,.6))}hs(h,1,.6,B(s,1.12),.14)},{solid:[[-1,0,-.125,1,2,.125]],more:[["glass",2]]}),l("chimney","chimney",[1,2.5,1],4,h=>{for(let d=0;d<7;d++)for(let[c,u,p]of[[.36,0,1],[-.36,0,1],[0,.36,0],[0,-.36,0]]){let m=(d%2?.11:-.11)*(p?1:-1);h.box(p?.2:.68,.29,p?.68:.2,c+(p?0:m*.4),.16+d*.31,u+(p?m*.4:0),B(s,.84+h.r()*.3))}h.box(.5,2.1,.5,0,1.05,0,2762274);for(let[d,c,u]of[[1,2.22,.16],[.86,2.36,.14]])for(let p of[-1,1])h.box(d,u,.22,0,c,p*(d/2-.11),B(s,1.08)),h.box(.22,u,d-.44,p*(d/2-.11),c,0,B(s,1.02))},{solid:[[-.5,0,-.5,.5,2.5,.5]],smoke:2.6,desc:"Smokes by itself, day and night."})}for(let[i,o,s,n,l]of ml){let h=(d,c,u,p,m,g={})=>e(`${i}_${d}`,`${o} ${c}`,"Roofs",u,[["b_wood",p],[n,l*(g.x??1)]],m,g);h("spire","spire",[4,5,4],12,d=>{let p=m=>2.2*Math.pow(1-m/4.4,1.18);for(let m=0;m<4;m++){d.at(0,0,0,0,m*Math.PI/2,0);for(let g=0;g<13;g++){let b=g*4.4/13,v=(g+1)*4.4/13,M=p(b),S=p(v);d.face([[-M,b,M],[M,b,M],[S,v,S],[-S,v,S]],B(s,.7));let A=Math.max(1,Math.round(M*2/.36));for(let P=0;P<A;P++)d.box(M*2/A*.95,.4,.07,-M+M*2/A*(P+.5),(b+v)/2+.02,(M+S)/2+.05,B(s,.82+d.r()*.36),{rx:-Math.atan2(M-S,v-b)})}d.box(4.5,.2,.2,0,0,2.18,6965804),d.pop()}d.lathe(0,4.4-.25,0,[[.14,0],[.09,.3],[.17,.42],[.05,.56],[.03,1],[0,1.05]],8,()=>Pt),d.face([[.03,4.4+.75,0],[.55,4.4+.66,.05],[.03,4.4+.45,0]],B(s,1.4)),d.face([[.03,4.4+.45,0],[.55,4.4+.66,.05],[.03,4.4+.75,0]],B(s,1.4))},{x:3,solid:Array.from({length:8},(d,c)=>{let u=Math.max(.25,Math.round((2-c*.27)*4)/4);return[-u,c*.5,-u,u,c*.5+.5,u]}),desc:"A steep pointed roof for a tower four metres square."}),h("dormer","dormer",[2,2,2],5,d=>{d.box(2,.1,2.75,0,1,0,5913124,{rx:.785});for(let c=0;c<9;c++)_l(d,.14+c*.235,.98-c*.235,2.04,.7,s,c%2?.05:0);for(let c of[-.95,.95])d.box(.12,.2,2.8,c,1.08,0,8014378,{rx:.785});d.box(1.1,1,1.1,0,1.05,.15,14734524);for(let c of[-.55,.55])d.box(.12,1.06,.12,c,1.05,.7,6965804);for(let c of[.55,1.55])d.box(1.2,.12,.12,0,c,.7,6965804);d.box(.66,.66,.04,0,1.06,.71,16763e3,{glow:.8}),d.box(.05,.7,.07,0,1.06,.72,6965804),d.box(.7,.05,.07,0,1.06,.72,6965804);for(let c of[-1,1])for(let u=0;u<3;u++)for(let p=0;p<4;p++)d.box(.36,.06,.38,c*(.66-u*.24),1.66+u*.19,.72-p*.36,B(s,.82+d.r()*.36),{rz:-c*.67});jr(d,[[-.62,1.6],[.62,1.6],[0,2.12]],0,14734524),d.at(0,0,.7),jr(d,[[-.62,1.6],[.62,1.6],[0,2.12]],.02,14734524),d.pop()},{x:2,solid:Array.from({length:8},(d,c)=>[-1,c*.25,1-(c+1)*.25,1,c*.25+.25,1-c*.25]),desc:"A roof with a window to look out of."})}for(let[i,o,s]of[["crimson","Crimson",12071482],["blue","Blue",3107e3],["gold","Gold",14457384],["forest","Forest",4161346],["violet","Violet",8014e3],["teal","Teal",2791054]])e(`awning_${i}`,`${o} awning`,"Garden",[2,1,1.5],[["cloth",2],["stick",2]],n=>{for(let l=0;l<6;l++){let h=-.833+l*.333,d=l%2?16051420:s;for(let c of[1,-1]){let u=[[h-.166,.96,.72-(c<0,0)],[h+.166,.96,.72],[h+.166,.34,-.7],[h-.166,.34,-.7]].map(([p,m,g])=>[p,m+c*.012,g]);n.face(c>0?u:u.reverse(),d,{edge:1.04,tile:"weave"})}n.box(.32,.2,.03,h,.26,-.71,B(d,.94),{top:1.1,tile:"weave"})}n.box(2,.07,.07,0,.36,-.68,6965804),n.box(2,.1,.1,0,.94,.7,6965804);for(let l of[-.94,.94])n.box(.06,.06,1.05,l,.46,.12,6965804,{rx:.55})},{solid:[],station:"hand",desc:"Shade for a doorway or a market stall. Its high side goes against the wall."});let r="Garden",a=(i,o,s,n,l,h,d={})=>e(i,o,r,s,n,h,{station:"hand",desc:l,...d});a("hedge","Hedge",[2,1.25,.75],[["leaves",12],["stick",2]],"Clipped, and nobody has to clip it.",i=>xl(i,2,1.18,.7,330)),a("hedge_ball","Clipped bush",[1,1.5,1],[["leaves",10],["stick",1]],"A round one for the corners.",i=>{i.box(.12,.4,.12,0,.2,0,5913124),i.rock(0,.86,0,.44,.48,.44,3103274,{chip:.06});for(let o=0;o<80;o++){let s=i.r()*Ie,n=i.r()*3-1.4,l=Math.cos(s)*Math.cos(n)*.44,h=.86+Math.sin(n)*.46,d=Math.sin(s)*Math.cos(n)*.44;i.blade([l,h,d],[Math.cos(s),.6,Math.sin(s)],[Math.sin(s),0,-Math.cos(s)],.17,.13,3828268,B(5937730,.8+i.r()*.5))}}),a("flowerbed","Flower bed",[2,.75,1],[["b_stone",2],["fiber",6]],"Always something in flower.",i=>{for(let s of[-.44,.44])for(let n=0;n<6;n++)i.box(.31,.26+i.r()*.05,.14,-.83+n*.333,.12,s,B(9078416,.85+i.r()*.3));for(let s of[-.94,.94])for(let n=0;n<3;n++)i.box(.14,.26,.26,s,.12,-.28+n*.28,B(9078416,.85+i.r()*.3));i.box(1.8,.16,.8,0,.14,0,4863008);let o=[15751800,16765008,12090096,16052479,16747072];for(let s=0;s<46;s++){let n=(i.r()-.5)*1.7,l=(i.r()-.5)*.7,h=.2+i.r()*.26;i.box(.02,h,.02,n,.2+h/2,l,4880948);for(let d=0;d<4;d++){let c=d*1.571+s;i.blade([n,.2+h,l],[Math.cos(c),.7,Math.sin(c)],[Math.sin(c),0,-Math.cos(c)],.09,.07,o[s%5],B(o[s%5],1.25))}i.blade([n,.2,l],[Math.cos(s),.8,Math.sin(s)],[Math.sin(s),0,-Math.cos(s)],.2,.06,4157488,5937728)}},{solid:[[-1,0,-.5,1,.25,.5]]}),a("fountain","Fountain",[4,3,4],[["b_stone",24],["iron_ingot",2]],"Three basins, and water that never stops.",i=>{i.lathe(0,0,0,[[2,0],[2,.5],[1.94,.6],[1.7,.6],[1.66,.3],[0,.3]],16,(s,n)=>B(11577504,.88+(n+s)%3*.09)),$r(i,.46,1.68,16),i.lathe(0,.3,0,[[.4,0],[.24,.3],[.2,.9],[.3,1.1],[.95,1.3],[1,1.42],[.86,1.42],[0,1.3]],12,(s,n)=>B(11577504,.94+n%2*.1)),i.at(0,0,0),$r(i,1.68,.86,12),i.pop(),i.lathe(0,1.6,0,[[.16,0],[.12,.55],[.42,.72],[.45,.8],[0,.76]],10,()=>B(11577504,1.08)),$r(i,2.38,.38,10);for(let s=0;s<8;s++){let n=s/8*Ie;i.tube([[Math.cos(n)*.9,1.72,Math.sin(n)*.9],[Math.cos(n)*1.16,1.5,Math.sin(n)*1.16],[Math.cos(n)*1.28,.48,Math.sin(n)*1.28]],l=>[.05+l*.02,.05+l*.02],5,()=>11068660,{glow:.45})}i.tube([[0,2.36,0],[0,2.9,0]],()=>[.06,.06],5,()=>13168890,{glow:.6})},{station:"workbench",comfort:2,solid:[[-2,0,-1,2,.5,1],[-1,0,-2,1,.5,2],[-1.5,0,-1.5,1.5,.5,1.5],[-.25,.5,-.25,.25,2.25,.25]]}),a("statue_wolf","Wolf statue",[1.5,2.75,1.5],[["b_stone",14],["gold_ingot",1]],"Watches the gate.",i=>{let s=B(11052200,1.06);i.box(1.4,.3,1.4,0,.15,0,B(11052200,.8)),i.box(1.15,.6,1.15,0,.6,0,11052200),i.box(1.3,.14,1.3,0,.96,0,B(11052200,1.1)),i.box(.6,.24,.05,0,.62,-.6,Pt),i.tube([[0,1.3,.34],[0,1.6,.12],[0,2,-.12],[0,2.22,-.2]],n=>[[.3,.3,.24,.18][n],[.28,.32,.24,.18][n]],8,()=>s),i.tube([[0,2.3,-.12],[0,2.32,-.34],[0,2.24,-.64]],n=>[[.2,.17,.07][n],[.19,.15,.07][n]],7,()=>s);for(let n of[-.12,.12])i.spike([n,2.42,-.14],[n,1,.05],.13,.28,s),i.box(.15,.95,.17,n*1.25,1.44,-.26,s),i.box(.18,.12,.28,n*1.25,1.08,-.32,s),i.rock(n*2,1.24,.24,.16,.24,.3,s),i.rock(n*.75,2.36,-.47,.03,.03,.03,9102591,{glow:1.4});i.tube([[0,1.2,.5],[.3,1.1,.5],[.42,1.12,.2]],n=>[.1-n*.02,.1-n*.02],6,()=>s)},{station:"workbench",comfort:1,solid:[[-.75,0,-.75,.75,1,.75],[-.25,1,-.5,.25,2.5,.5]]}),a("statue_dragon","Dragon statue",[2.5,4,2.5],[["b_stone",30],["gold_ingot",3],["ruby_shard",2]],"Wings half open, as if it had just heard something.",i=>{let s=B(9344160,1.05),n=(l,h)=>[l[0]+h[0],l[1]+h[1],l[2]+h[2]];i.box(2.3,.35,2.3,0,.17,0,B(9344160,.78)),i.box(1.9,.7,1.9,0,.7,0,9344160),i.box(2.1,.16,2.1,0,1.13,0,B(9344160,1.12)),i.tube([[0,1.55,.75],[0,1.75,.35],[0,2.05,-.1],[0,2.6,-.4],[0,3.1,-.35],[0,3.35,-.55]],l=>{let h=[.3,.46,.42,.25,.18,.15][l];return[h,h]},8,()=>s),i.tube([[0,3.42,-.45],[0,3.4,-.75],[0,3.26,-1.12]],l=>[[.18,.16,.07][l],[.16,.13,.06][l]],7,()=>s);for(let l of[-1,1]){i.spike([l*.1,3.5,-.42],[l*.35,.7,.7],.1,.5,15260864),i.rock(l*.1,3.46,-.72,.035,.035,.035,16738874,{glow:1.8});for(let c of[-.25,.42])i.tube([[l*.3,1.9,c],[l*.48,1.6,c-.12],[l*.42,1.24,c-.08]],u=>[.16-u*.03,.16-u*.03],6,()=>s),i.box(.26,.1,.36,l*.42,1.25,c-.18,s);let h=[l*.28,2.35,.1],d=[[l*.95,3.7,.3],[l*1.25,3.05,.65],[l*1.05,2.3,.95],[l*.5,1.9,.8]];for(let c=0;c<3;c++)for(let u of[[h,d[c],d[c+1]],[h,d[c+1],d[c]]])i.face(u,B(9344160,.92+c*.07));for(let c of d.slice(0,3))i.tube([h,n(c,[0,.03,0])],u=>[.07-u*.04,.07-u*.04],5,()=>s)}i.tube([[0,1.5,.85],[.6,1.3,1],[1,1.28,.5],[.95,1.3,-.1]],l=>[.18-l*.045,.18-l*.045],6,()=>s);for(let l=0;l<6;l++)i.spike([0,2.42+l*.16-(l<2?.3:0),.02-l*.03+(l<2?.2:0)],[0,.8,.8],.09,.2,15260864)},{station:"workbench",comfort:3,solid:[[-1.25,0,-1.25,1.25,1.25,1.25],[-.5,1.25,-.5,.5,3.5,.75]]}),a("garden_arch","Rose arch",[2.5,3,.75],[["stick",8],["fiber",10]],"Walk under it slowly.",i=>{let o=(s,n)=>[Math.cos(s)*1.08,1.7+Math.sin(s)*1.08,n];for(let s of[-.26,.26]){for(let n of[-1.08,1.08])i.box(.08,1.75,.08,n,.87,s,15261904);for(let n=0;n<9;n++){let l=(n+.5)/9*Math.PI,h=o(l,s);i.box(.4,.07,.07,h[0],h[1],s,15261904,{rz:l+Math.PI/2})}}for(let s=0;s<6;s++)for(let n of[-1.08,1.08])i.box(.05,.05,.5,n,.25+s*.28,0,15261904);for(let s=1;s<9;s++){let n=o(s/9*Math.PI,0);i.box(.05,.05,.5,n[0],n[1],0,15261904)}for(let s=0;s<120;s++){let n=i.r()*5,l=(i.r()-.5)*.6,h=n<1.7?[-1.08,n,l]:n>3.3?[1.08,5-n,l]:o(Math.PI-(n-1.7)/1.6*Math.PI,l),d=i.r()*Ie;i.blade(h,[Math.cos(d),.3+i.r()*.6,Math.sin(d)],[Math.sin(d),0,-Math.cos(d)],.2,.14,3828268,B(5937730,.8+i.r()*.5)),s%3===0&&i.rock(h[0]*1.03,h[1]+.05,h[2],.08,.07,.08,[15755914,16302288,16773360][s%9/3],{chip:.2})}},{solid:[[-1.25,0,-.25,-1,2,.25],[1,0,-.25,1.25,2,.25]]}),a("bunting","Bunting",[4,1,.25],[["cloth",1],["rope",1]],"Hang it between two posts. Every day is a feast day.",i=>{let o=[14172232,15773744,4164304,5810264,11559112],s=n=>.86-.42*(1-(n/2)**2);for(let n=0;n<16;n++){let l=-2+n*.25,h=l+.25;i.tube([[l,s(l),0],[h,s(h),0]],()=>[.02,.02],4,()=>15260864)}for(let n=0;n<11;n++){let l=-1.8+n*.36,h=[[l-.14,s(l-.14),0],[l,s(l)-.34,.02],[l+.14,s(l+.14),0]];i.face(h,o[n%5],{tile:"weave"}),i.face([...h].reverse(),o[n%5],{tile:"weave"})}},{solid:[],floats:!0}),a("string_lights","String of lights",[4,1,.25],[["rope",1],["glowdust",2]],"Hang it between two posts.",i=>{let o=n=>.86-.42*(1-(n/2)**2),s=[16765040,16747114,9101567,13148415];for(let n=0;n<16;n++){let l=-2+n*.25;i.tube([[l,o(l),0],[l+.25,o(l+.25),0]],()=>[.018,.018],4,()=>3814444)}for(let n=0;n<9;n++){let l=-1.7+n*.425;i.rock(l,o(l)-.13,0,.08,.1,.08,s[n%4],{glow:1.7,chip:.05})}},{solid:[],floats:!0,light:[16760944,16,.6]}),a("flagpole","Flagpole",[.5,6,.5],[["log_oak",2],["cloth",2]],"So people can find you.",i=>{i.box(.46,.3,.46,0,.15,0,9078416),i.lathe(0,.3,0,[[.09,0],[.05,5.5],[0,5.52]],7,()=>14209216),i.rock(0,5.9,0,.1,.1,.1,Pt);for(let o=0;o<5;o++){let s=.06+o*.3,n=h=>Math.sin(h*3.4)*.12,l=[[s,5.7,n(s)],[s,4.75,n(s)],[s+.3,4.75,n(s+.3)],[s+.3,5.7,n(s+.3)]];for(let h of[1,-1])i.face(h>0?l:[...l].reverse(),o%2?15787208:12071482,{edge:1.04,tile:"weave"})}},{solid:[[-.25,0,-.25,.25,5.75,.25]]}),a("sign_hanging","Hanging sign",[1,1.25,.25],[["b_wood",2],["iron_ingot",1]],"For an inn, a shop, or a joke.",i=>{i.box(.9,.08,.08,.05,1.12,0,dr),i.box(.08,.5,.08,.46,.95,0,dr),i.box(.05,.5,.05,.25,.96,0,dr,{rz:-.85});for(let o of[-.3,.14])i.box(.03,.2,.03,o,1,0,dr);i.box(.72,.56,.08,-.08,.62,0,8014378),i.box(.62,.46,.1,-.08,.62,0,15258784);for(let o of[-.06,.06])i.box(.2,.22,.02,-.12,.6,o,9067050),i.box(.2,.07,.03,-.12,.74,o,16774368),i.box(.05,.13,.02,.02,.6,o,9067050)},{solid:[],floats:!0}),a("fruit_crates","Fruit crates",[1.5,1,1],[["b_wood",3],["berries",6]],"Fresh this morning.",i=>{[[-.36,0,-.1,14168122],[.36,0,-.1,15769648],[0,.42,.16,7909440]].forEach(([o,s,n,l],h)=>{for(let d of[-.29,.29])i.box(.64,.34,.05,o,s+.2,n+d,B(11041352,.9+h*.08)),i.box(.05,.34,.6,o+d,s+.2,n,11041352);i.box(.6,.05,.6,o,s+.06,n,8016944);for(let d=0;d<16;d++)i.rock(o+(d%4-1.5)*.14,s+.34+i.r()*.05,n+(Math.floor(d/4)-1.5)*.14,.085,.08,.085,B(l,.85+i.r()*.35),{chip:.08})})},{solid:[[-.75,0,-.5,.75,.5,.5]]}),a("scarecrow","Scarecrow",[1.5,2.25,.5],[["fiber",12],["stick",4],["cloth",1]],"The birds are not sure about it. Neither are you.",i=>{i.box(.09,2,.09,0,1,0,6965804),i.box(1.4,.08,.08,0,1.36,0,6965804),i.box(.5,.62,.26,0,1.18,0,4876954,{top:1.15,tile:"weave"});for(let o of[-1,1]){i.box(.5,.2,.2,o*.42,1.36,0,4876954,{tile:"weave"});for(let s=0;s<7;s++)i.blade([o*.66,1.36,0],[o,i.r()-.5,i.r()-.5],[0,1,0],.26,.04,13148224,15255656)}for(let o=0;o<14;o++)i.blade([(i.r()-.5)*.4,.88,0],[i.r()-.5,-1,i.r()-.5],[1,0,0],.3,.05,13148224,15255656);i.rock(0,1.78,0,.21,.23,.2,14729344,{chip:.08});for(let o of[-.08,.08])i.box(.05,.05,.02,o,1.82,-.2,2760728);i.box(.16,.02,.02,0,1.7,-.2,2760728),i.lathe(0,1.92,0,[[.4,0],[.38,.04],[.2,.06],[.16,.28],[0,.32]],9,()=>12094010)},{solid:[[-.25,0,-.25,.25,2,.25]]}),a("birdbath","Bird bath",[1,1.25,1],[["b_stone",5]],"Somebody has to think of the birds.",i=>{i.lathe(0,0,0,[[.36,0],[.32,.12],[.14,.2],[.12,.72],[.22,.84],[.48,.96],[.5,1.06],[.42,1.06],[0,.96]],11,(o,s)=>B(12103848,.9+(o+s)%3*.08)),$r(i,1.02,.42,11),i.rock(.42,1.18,0,.09,.08,.07,4885200),i.rock(.35,1.25,0,.055,.055,.05,4885200),i.spike([.3,1.25,0],[-1,0,0],.03,.07,15769648)}),a("glass_wall","Glass wall",[2,2.5,.25],[["glass",4],["iron_ingot",1]],"Light, and no draught.",i=>{for(let o of[-.96,0,.96])i.box(.08,2.5,.1,o,1.25,0,15265e3);for(let o of[.05,.86,1.68,2.45])i.box(2,.08,.1,0,o,0,15265e3);i.box(1.86,2.36,.02,0,1.25,0,mi,{glow:.22,tile:"glass"})},{station:"workbench",solid:[[-1,0,-.125,1,2.5,.125]]}),a("glass_roof","Glass roof",[2,2,2],[["glass",5],["iron_ingot",1]],"For a hothouse. Slopes upward away from you.",i=>{i.box(1.92,.03,2.7,0,1,0,mi,{rx:.785,glow:.22,tile:"glass"});for(let o of[-.96,-.32,.32,.96])i.box(.07,.1,2.8,o,1,0,15265e3,{rx:.785});for(let o of[.04,1,1.96])i.box(2,.08,.08,0,o,1-o,15265e3)},{station:"workbench",solid:Array.from({length:8},(i,o)=>[-1,o*.25,1-(o+1)*.25,1,o*.25+.25,1-o*.25])}),a("glass_slope","Sloped glass",[2,2,.25],[["glass",3],["iron_ingot",1]],"Closes the end of a glass roof.",i=>{jr(i,[[-1,0],[1,0],[1,2]],.01,mi,{glow:.22,tile:"glass"}),i.box(.08,2,.1,.96,1,0,15265e3),i.box(2,.08,.1,0,.04,0,15265e3),i.box(2.8,.08,.1,0,.98,0,15265e3,{rz:.785}),i.box(.07,1,.08,0,.5,0,15265e3)},{station:"workbench",solid:gi}),a("windmill_sails","Windmill sails",[6.5,6.5,1],[["b_wood",16],["cloth",8],["gear",1]],"They turn. Hang them on the front of something tall.",i=>{i.at(0,3.25,0),i.tube([[0,0,-.45],[0,0,.5]],()=>[.17,.17],8,()=>6965804),i.rock(0,0,-.46,.24,.24,.16,Pt);for(let o=0;o<4;o++){i.at(0,0,-.26,0,0,o*Math.PI/2+.3),i.box(.13,3.2,.1,0,1.6,0,8016432);for(let s=0;s<6;s++)i.box(.95,.05,.05,.45,.75+s*.47,0,9069112);i.box(.05,2.45,.05,.9,1.92,0,9069112);for(let s of[1,-1]){let n=[[.08,.72,.04],[.88,.72,.1],[.88,3.1,.1],[.08,3.1,.04]];i.face(s>0?n:n.reverse(),o%2?15787728:14996660,{edge:1.03,tile:"weave"})}i.pop()}i.pop()},{station:"workbench",solid:[],floats:!0,spin:[3.25,.55]}),a("waterwheel","Water wheel",[4.5,4.5,1.25],[["b_wood",20],["gear",1]],"It turns, with or without a stream.",i=>{i.at(0,2.25,0),i.tube([[0,0,-.62],[0,0,.62]],()=>[.17,.17],8,()=>4863008);for(let o of[-.42,.42])for(let s=0;s<16;s++){let n=s/16*Ie;i.box(.86,.2,.1,Math.cos(n)*2,Math.sin(n)*2,o,B(8016432,.9+s%2*.2),{rz:n+Math.PI/2}),s%2===0&&i.box(1.95,.1,.08,Math.cos(n)*1,Math.sin(n)*1,o,6965804,{rz:n})}for(let o=0;o<16;o++){let s=o/16*Ie;i.box(.5,.05,.8,Math.cos(s)*1.98,Math.sin(s)*1.98,0,9069112,{rz:s})}i.pop()},{station:"workbench",solid:[],floats:!0,spin:[2.25,-.5]}),a("sundial","Sundial",[1,1.25,1],[["b_stone",4],["bronze_ingot",1]],"Right twice a day, at least when it is cloudy.",i=>{i.lathe(0,0,0,[[.4,0],[.36,.14],[.2,.24],[.18,.8],[.44,.94],[.44,1.02],[0,1.02]],10,()=>11577500),i.lathe(0,1.02,0,[[.38,0],[.38,.03],[0,.03]],14,()=>10121272);let o=[[0,1.05,.24],[0,1.05,-.2],[0,1.34,-.2]];i.face(o,Pt),i.face([...o].reverse(),Pt);for(let s=0;s<12;s++){let n=s/12*Ie;i.box(.07,.01,.02,Math.cos(n)*.3,1.06,Math.sin(n)*.3,3811864,{ry:-n})}}),a("telescope","Telescope",[1.25,1.75,1.25],[["bronze_ingot",3],["glass",2],["stick",3]],"For looking at other people\u2019s towers.",i=>{for(let o=0;o<3;o++){let s=o*2.094;i.tube([[Math.cos(s)*.5,0,Math.sin(s)*.5],[0,1.05,0]],()=>[.035,.035],5,()=>6965804)}i.at(0,1.18,0,.42,.3,0),i.lathe(0,0,0,[[.09,0],[0,.05]],6,()=>Pt);for(let[o,s,n]of[[.35,.08,.4],[-.05,.11,.5],[-.5,.14,.45]])i.tube([[0,.12,o+n/2],[0,.12,o-n/2]],()=>[s,s],9,()=>12089908);i.tube([[0,.12,-.7],[0,.12,-.74]],()=>[.16,.16],9,()=>Pt),i.pop()}),a("well_roofed","Roofed well",[2,3,2],[["b_stone",12],["b_wood",8],["rope",1]],"Deep, cold and good. Drop nothing down it.",i=>{for(let o=0;o<3;o++)for(let s=0;s<12;s++){let n=(s+o*.5)/12*Ie;i.box(.46,.27,.24,Math.cos(n)*.8,.14+o*.28,Math.sin(n)*.8,B(9078416,.84+i.r()*.3),{ry:-n+Math.PI/2})}$r(i,.55,.7,12);for(let o of[-.86,.86])i.box(.14,2.1,.14,o,1.1,0,6965804);i.tube([[-.9,1.6,0],[.9,1.6,0]],()=>[.09,.09],7,()=>8016432),i.box(.04,.6,.04,0,1.3,0,14207136),i.lathe(0,.82,0,[[.13,0],[.17,.26],[.14,.26],[0,.05]],8,()=>9067054),i.at(0,0,0,0,Math.PI/2,0);for(let o of[-1,1])for(let s=0;s<4;s++)for(let n=0;n<7;n++)i.box(.3,.06,.38,-.95+n*.317,2.1+s*.2,o*(.86-s*.25),B(10107446,.82+i.r()*.36),{rx:o*.72});i.pop()},{station:"workbench",use:"cauldron",solid:[[-1,0,-1,1,.75,1]]}),a("dock_post","Mooring post",[.5,1.5,.5],[["log_oak",1],["rope",1]],"With a lamp, for whoever is late.",i=>{i.lathe(0,0,0,[[.17,0],[.15,1.1],[.18,1.14],[0,1.2]],8,(o,s)=>B(6967348,.85+s%3*.12));for(let o of[.62,.7,.78])i.lathe(0,o,0,[[.18,0],[.21,.035],[.18,.07]],9,()=>14205072);vl(i,0,1.2,0,.2)},{light:[16758888,12,1.3]}),a("crystal_garden","Crystal garden",[2,2,2],[["crystal_shard",6],["amethyst_shard",4],["b_stone",4]],"It hums at night.",i=>{for(let o=0;o<12;o++){let s=o/12*Ie;i.rock(Math.cos(s)*.86,.1,Math.sin(s)*.86,.2,.16,.18,B(8025736,.85+i.r()*.3))}i.lathe(0,0,0,[[.85,0],[.8,.12],[0,.18]],12,()=>4864602),[[0,0,1.7,.24,12094207],[.35,.2,1.1,.17,9101567],[-.4,.15,1.25,.17,16751328],[.1,-.45,.85,.14,9109456],[-.2,.48,.7,.12,12094207],[.55,-.25,.6,.11,16751328],[-.55,-.3,.75,.12,9101567]].forEach(([o,s,n,l,h])=>i.crystal([o,.05,s],[o*.5,1,s*.5],n,l,h,{glow:1.1}))},{station:"workbench",comfort:2,light:[12099839,20,1.2],solid:[[-.75,0,-.75,.75,1,.75]]})}var C=(e,t,r,a,i,o,s,n,l,h,d,c,u,p={})=>({id:e,name:t,r,in:a.split(" "),deep:i.map(m=>Math.floor(nr(m))),kg:o,hard:s,pay:n,kin:l,way:h,look:d,text:c,note:u,...p}),I=(e,t,r,a,i={})=>({shape:e,a:t,b:r,c:a,...i});var Xr=e=>({least:{player:40,pet:60,boat:150},likes:["player","boat","pet"],sight:26,reach:2.2,speed:6,damage:12,hull:20,rest:5,warn:2.4,temper:.5,hp:90,...e}),ma=[C("mudminnow","Button Minnow",0,"pond river mire",[.4,6],[.02,.12],1,4,"silver","dart",I("slim",10127962,15260848,13150304),"No longer than a finger and always in a crowd.","Children catch these with a hat."),C("dapplecarp","Dapple Carp",0,"pond lake",[.5,9],[.6,5],2,8,"mud","steady",I("round",12089400,15784096,14192712,{marks:"spots",mark:6961692}),"Round, slow and very fond of bread.","It will take the same bait twice in one afternoon."),C("greenfin","Greenfin Perch",0,"pond lake river",[.5,10],[.2,1.6],2,7,"hunter","dart",I("round",5933626,14737584,14187056,{marks:"bars",mark:3033636,dorsal:"spiny"}),"Striped like the reeds it waits in.","Always looks as if it has been told off."),C("lilyback","Lilyback",1,"pond mire",[.4,5],[.4,2.4],3,16,"mud","circle",I("flat",4880970,15782104,15769784,{marks:"spots",mark:16040144}),"A flower seems to grow on its back. It is part of the fish.","Seen from above, a pond may have fewer lilies than you think."),C("kettle","Copper Kettle",2,"pond",[.6,5],[1.5,7],4,46,"mud","thrash",I("round",13134384,16042112,15765576,{shine:1}),"It hums when it is cross, just below hearing.","Old anglers tap the boat and listen for one tapping back."),C("wishkoi","Wishkoi",3,"pond",[.6,5],[2,9],5,150,"glim","circle",I("round",16052456,16777215,16742992,{marks:"patch",mark:15751732,tail:"veil"}),"White with one red mark, and no two marks alike.","If the mark looks like something, you are meant to say what.",{when:{day:1}}),C("pondmoon","Moon in the Pond",4,"pond",[.6,5],[3,12],6,420,"glim","dive",I("flat",15265023,16777215,12110079,{glow:.8,tail:"veil"}),"On still nights there are two moons in the water. One of them is this.","The other one is harder to land.",{when:{night:1}}),C("riverdace","Quickdace",0,"river",[.4,6],[.1,.7],2,6,"silver","dart",I("slim",8033440,15791348,11583680),"Never in the same place as its shadow.","Cast ahead of it, not at it."),C("brindle","Brindle Trout",0,"river lake",[.5,12],[.4,3],3,9,"silver","leap",I("slim",9072704,16049336,14196816,{marks:"spots",mark:5909532}),"It jumps for flies, and sometimes for joy.","Lower the rod when it leaps and it stays on.",{jumps:1}),C("rosescale","Rosescale Salmon",1,"river coast",[.6,14],[2,11],4,24,"silver","leap",I("slim",13135992,16310488,14715016,{jaw:1}),"Goes up the river pink and comes down silver.","It is walking home. Be quick or be sorry.",{jumps:1}),C("stonesucker","Pebblemouth",1,"river",[.4,6],[.5,3],3,17,"mud","steady",I("flat",8025192,14208184,10129536,{marks:"spots",mark:5261890,whisk:1}),"Holds on to the bottom with its lips.","The first pull is the river bed. The second is the fish."),C("glasspike","Glass Pike",2,"river lake",[.8,14],[3,14],5,60,"hunter","thrash",I("long",9093296,15269876,6332560,{jaw:1,marks:"bars",mark:4885112}),"You see the reeds through it, and then you see its teeth.","It lies still for hours to be fast for a second."),C("ferryman","Old Ferryman",3,"river",[.8,8],[8,40],6,170,"mud","dive",I("cat",4866100,12101768,6969928,{whisk:1}),"A catfish older than the bridge.","It is said to have seen three bridges."),C("dawnthread","Dawnthread",4,"river",[.5,8],[2,8],7,460,"glim","leap",I("long",16760944,16773320,16747104,{glow:.7,tail:"veil"}),"A stripe of sunrise, swimming the wrong way.","There is about an hour of it each day.",{when:{dawn:1},jumps:1}),C("lakeshad","Lakeshad",0,"lake",[1,20],[.2,1.2],2,6,"silver","dart",I("slim",6981808,16054527,10137808),"Turns all at once with a hundred others.","Where the water glitters without wind, cast."),C("bronzebream","Bronze Bream",1,"lake pond",[1,16],[1,6],3,20,"mud","circle",I("round",11042874,15785120,8018472,{shine:1}),"As flat and heavy as a plate.","Two of them make a dinner service."),C("lanternperch","Lantern Perch",2,"lake cavern",[1.5,30],[.8,4],5,58,"glim","dart",I("round",3824248,13166847,16765040,{glow:.5,marks:"bars",mark:2112084,dorsal:"spiny"}),"Carries a small light and will not say what it is looking for.","It goes out when you ask."),C("mereking","King of the Mere",3,"lake",[2,20],[14,60],7,190,"hunter","thrash",I("long",4876874,14739648,12606e3,{jaw:1,marks:"bars",mark:2767912}),"It has a crown of old hooks.","Whoever lands it is supposed to add none.",{hunt:Xr({least:{player:34,pet:45,boat:999},likes:["player","pet"],sight:16,speed:5.4,damage:9,hp:60,temper:.3,rest:7})}),C("mirrorsturgeon","Mirror Sturgeon",4,"lake",[3,30],[30,120],8,520,"silver","dive",I("sturgeon",9083568,15791359,6978200,{shine:1,whisk:1}),"You see your own face in it, a little older.","Let it look. It is only fair."),C("reedeel","Reed Eel",0,"mire river",[.3,6],[.3,2.5],3,8,"mud","thrash",I("eel",4870192,13156496,5922872),"Ties itself in a knot and then regrets it.","Hold it with a dry cloth and low hopes."),C("bogpuffer","Bog Puffer",0,"mire",[.3,5],[.2,1.4],2,8,"mud","steady",I("puff",8030778,15788208,11575360,{marks:"spots",mark:4871200}),"Swells up when cross. It is always cross.","The noise it makes is not for company."),C("mirelurker","Mosslurk",1,"mire",[.4,6],[2,14],4,26,"hunter","dive",I("cat",3820076,11053176,5926968,{whisk:1,marks:"spots",mark:6982208}),"Looks like a log until a duck sits on it.","There used to be more ducks."),C("willowisp","Wispfin",2,"mire cavern",[.4,30],[.3,2],5,64,"glim","circle",I("slim",4881008,12648424,8454096,{glow:.9,tail:"veil"}),"Leads you from one pool to the next.","Note where you left your boots.",{when:{night:1}}),C("grandmudder","Grandmother Mud",3,"mire",[.6,6],[20,80],6,185,"mud","steady",I("cat",5916212,13152394,8020040,{whisk:1}),"The marsh rises a little when she turns over.","She does not fight. She simply disagrees."),C("drownedlamp","Drowned Lantern",4,"mire",[.6,6],[4,16],7,480,"glim","dive",I("angler",2767412,8034944,13172608,{glow:1,lure:1}),"Someone\u2019s light, still going round looking for them.","Say goodnight to it.",{when:{night:1}}),C("sandsmelt","Sand Smelt",0,"coast",[.5,12],[.05,.3],1,5,"silver","dart",I("slim",11581608,16777215,14211264),"A handful of small change.","Fry it whole."),C("harbourmackerel","Harbour Mackerel",0,"coast ocean",[1,26],[.3,1.8],3,9,"silver","dart",I("slim",2783882,15792376,5284016,{marks:"bars",mark:1591898}),"Fast, plain and good on toast.","Every harbour says its own are better."),C("parasolfish","Parasol Wrasse",1,"coast",[1,14],[.4,2.6],3,22,"reef","circle",I("round",15764048,16773312,5292224,{marks:"bars",mark:16777215,dorsal:"tall"}),"Opens its fin when it is pleased with itself.","It is usually pleased with itself."),C("bellcrab","Bellray",1,"coast",[1,14],[2,12],4,27,"reef","dive",I("ray",13150328,16774368,10123336,{marks:"spots",mark:16048312}),"Flies along the sand like a dropped tablecloth.","The sand it settles on is still warm."),C("sailneedle","Needlesail",2,"coast ocean",[2,26],[6,30],6,74,"hunter","leap",I("bill",2775712,15267071,3834064,{dorsal:"sail",marks:"bars",mark:7385328}),"The first pull takes fifty metres. So does the second.","Count your line before you say hello.",{jumps:1}),C("reefjester","Reef Jester",3,"coast",[2,14],[.6,3],6,160,"reef","dart",I("flat",9063120,16767072,4251840,{marks:"patch",mark:16769104,dorsal:"tall"}),"Wears everything at once.","Other fish pretend not to know it.",{when:{day:1}}),C("pearlwarden","Pearl Warden",4,"coast",[3,14],[12,45],7,500,"reef","steady",I("round",15261936,16777215,13678824,{shine:1,glow:.25,jaw:1}),"It keeps a pearl under its tongue and speaks carefully.","Sometimes it leaves you the pearl.",{extra:["deep_pearl",1]}),C("greyreefer","Grey Ripper",2,"coast ocean",[3,26],[30,160],6,82,"hunter","thrash",I("shark",6978184,15266036,5267564),"It has already noticed you.","Small ones keep their distance. The others do not have to.",{hunt:Xr({least:{player:45,pet:60,boat:130},sight:24,speed:6.6,damage:13,hull:16,hp:110,temper:.55})}),C("bluebolt","Bluebolt Tuna",0,"ocean deep",[8,60],[4,30],4,14,"silver","dart",I("tuna",1854106,15266047,15781968),"Does not stop swimming, even to eat, even in the boat.","Mind your feet."),C("squallcod","Squall Cod",0,"ocean",[8,40],[2,14],3,12,"mud","dive",I("cat",8026714,15789272,10131568,{marks:"spots",mark:5920828}),"Comes up before bad weather to see for itself.","If you catch three, go home."),C("flyingherald","Herald Flyer",1,"ocean",[8,40],[.4,2],4,28,"silver","leap",I("slim",3828408,16777215,9488639,{fins:"wing"}),"Leaves the water when it has something to announce.","It is nearly always about something bigger behind it.",{jumps:1}),C("moonsail","Sunplate",1,"ocean deep",[8,60],[20,90],4,34,"reef","steady",I("disc",10133672,15265008,8028812),"A fish that forgot the back half.","It lies on its side in the sun and is not unwell."),C("stormmarlin","Storm Marlin",2,"ocean",[10,40],[40,180],7,96,"hunter","leap",I("bill",2112120,14215423,6332671,{dorsal:"sail",glow:.15}),"It draws lightning, or perhaps follows it.","Either way it is worth getting wet.",{jumps:1,when:{rain:1}}),C("brasshammer","Anvilhead",2,"ocean deep",[10,60],[60,260],7,98,"hunter","circle",I("shark",9075290,15788240,6970432,{head:"hammer"}),"Hits boats to find out what they are.","A sound hull rings. It seems to like that.",{hunt:Xr({least:{player:90,pet:110,boat:90},likes:["boat","player","pet"],sight:30,speed:6.4,damage:15,hull:26,hp:170,temper:.6,rest:6})}),C("emberjack","Cinderjack",3,"ocean",[10,40],[10,44],7,200,"reef","thrash",I("tuna",13650472,16769184,16752704,{glow:.35}),"The water round it is a little warmer than it should be.","Not a fish to put in a paper bag.",{when:{day:1}}),C("windrose","Windrose",4,"ocean",[10,40],[14,50],8,560,"glim","circle",I("ray",7389416,16777215,16769152,{glow:.4,marks:"patch",mark:16773296}),"Always points north, and is quietly proud of it.","Sailors let the second one go."),C("lanternjaw","Lampjaw",0,"deep abyss",[18,90],[1,9],4,17,"deep","dive",I("angler",3811892,9071224,9502672,{glow:.8,lure:1}),"Its light says come in. Its mouth says so too.","Neither is being kind."),C("ribboneel","Ribbon Oarling",1,"deep",[18,90],[8,50],5,38,"deep","circle",I("eel",12634328,16777215,15753312,{dorsal:"tall",shine:1}),"You land the front of it, and then after a while the back.","Wind it on a drum."),C("leadgrouper","Lead Grouper",1,"deep",[18,90],[30,140],5,42,"mud","steady",I("round",5265512,11581636,3949136,{jaw:1,dorsal:"spiny"}),"As heavy as it looks, and it looks heavy.","Bring a friend."),C("vaultsquid","Vault Squid",2,"deep abyss",[18,90],[20,110],6,110,"deep","dart",I("squid",11024970,15769760,7348272,{glow:.15}),"Opens anything. Has opened everything.","Check your pockets."),C("duskray","Dusk Manta",3,"deep",[18,90],[80,300],7,240,"deep","dive",I("ray",2761800,11575520,8413408,{glow:.35,marks:"spots",mark:12626175}),"The evening, passing under the boat.","It is polite to stop rowing."),C("ironmaw","Ironmaw",3,"deep abyss",[18,90],[160,700],8,260,"hunter","thrash",I("shark",3818060,11055288,2764856,{jaw:1,plates:1}),"Plated from nose to tail, and hungry all the way along.","If the sea goes quiet, look behind you.",{hunt:Xr({least:{player:160,pet:160,boat:160},likes:["boat","player","pet"],sight:34,speed:7,damage:20,hull:38,hp:300,temper:.7,rest:6.5,warn:2.8})}),C("clockcoela","Clockwork Coelacanth",4,"deep",[18,90],[40,110],8,620,"deep","steady",I("round",3828344,13152368,13672512,{shine:1,marks:"spots",mark:15782016,fins:"lobe"}),"Everyone was sure it had stopped.","It loses one minute in a million years."),C("palecandle","Pale Candlefish",0,"abyss",[26,99],[.4,3],4,20,"glim","steady",I("slim",14213352,16777215,12644607,{glow:1}),"Burns from the tail up.","By its light you can see how much there is that you cannot see."),C("hollowgulper","Hollow Gulper",1,"abyss",[26,99],[10,60],6,52,"deep","dive",I("gulper",1841704,5261936,8429823,{glow:.25}),"Mostly a mouth, with some fish kept behind it for later.","Tie your hat on."),C("rusalka","Drowned Bride",2,"abyss",[26,99],[12,50],7,130,"deep","circle",I("long",11585744,15794175,14743807,{glow:.5,tail:"veil",dorsal:"tall"}),"All veil. It is turning to look at you.","Bow, and wind in slowly."),C("nightleviathan","Night Leviathan",3,"abyss",[26,99],[600,3200],9,320,"hunter","thrash",I("leviathan",1317936,5927072,4243711,{glow:.5,jaw:1,marks:"spots",mark:6344959}),"The row of lights is not a harbour.","A good hull, a loud bell, and a plan for afterwards.",{hunt:Xr({least:{player:600,pet:600,boat:600},likes:["boat","player","pet"],sight:44,reach:4,speed:7.6,damage:30,hull:60,hp:800,temper:.8,rest:8,warn:3.4})}),C("starswallower","Starswallower",4,"abyss",[26,99],[60,240],9,760,"glim","dive",I("angler",1051684,4206714,16769168,{glow:1,lure:1,marks:"spots",mark:16773312}),"It has eaten part of the sky, and you can tell which part.","Anglers name the missing stars after it.",{when:{night:1}}),C("firstfish","The First Fish",5,"abyss",[28,99],[80,200],10,3200,"deep","steady",I("sturgeon",13154440,16775392,15784080,{glow:.5,fins:"lobe",shine:1}),"All the others are drawings of this one.","It lets itself be caught about once in a lifetime, to see how things are getting on."),C("blindcave","Blind Pilgrim",0,"cavern",[.3,99],[.1,.9],2,11,"deep","steady",I("slim",15784144,16777215,15775920),"It has no eyes and has never missed them.","It finds you by your heartbeat."),C("geodefin","Geodefin",1,"cavern",[.3,99],[.8,5],4,34,"glim","dive",I("round",8022664,13152488,11559167,{glow:.5,plates:1}),"Plain outside. Tap it and it rings.","Do not break it open. It minds.",{extra:["amethyst_shard",1]}),C("aetherglider","Wellglider",3,"cavern",[.4,99],[2,14],7,230,"glim","circle",I("ray",5300432,14745599,8429823,{glow:1}),"Swims in the light as if the water were only a habit.","When it leaves, the pool is dark for a while."),C("stillheart","Stillheart",4,"cavern",[.5,99],[6,20],8,600,"glim","steady",I("flat",16777215,16777215,10551295,{glow:1.1,tail:"veil"}),"The cave holds its breath round it.","So will you."),C("oldtom","Old Tom Quiet",5,"pond",[.7,5],[18,40],8,1500,"mud","steady",I("cat",6969920,14733480,15777888,{whisk:1,shine:1}),"Every pond has a story about it. It is the same fish.","It has a whole rod of its own by now."),C("riverdragon","Little River Dragon",5,"river",[.8,8],[9,28],9,1700,"glim","leap",I("eel",2793632,14745576,16760896,{glow:.5,dorsal:"tall",whisk:1,jaw:1}),"Not a dragon yet. Ask again in a thousand years.","It is very serious about this.",{jumps:1}),C("ladyofthemere","Lady of the Mere",5,"lake",[3,30],[40,90],9,1900,"silver","circle",I("long",14215423,16777215,9484543,{glow:.6,tail:"veil",dorsal:"tall"}),"She hands back swords. She has a great many swords.","Do not ask for a particular one."),C("mirecrown","Crown of the Mire",5,"mire",[.7,6],[24,70],9,1700,"glim","dive",I("cat",2116144,12648336,14745440,{glow:.7,whisk:1}),"The will-o\u2019-wisps go out when it passes, one by one, as if bowing.","Then they come back on behind you."),C("tidequeen","The Tide Queen",5,"coast",[3,14],[30,80],9,2e3,"reef","circle",I("ray",16744608,16773360,16765040,{glow:.4,tail:"veil"}),"The sea goes out to fetch her and comes in to bring her back.","Twice a day."),C("skywhalecalf","Skywhale Calf",5,"ocean",[12,40],[400,900],10,2600,"silver","dive",I("whale",4878512,15792383,9486576,{glow:.2,marks:"spots",mark:13691135}),"It has not found out yet that it can fly.","You could tell it.",{jumps:1}),C("anchorsaint","Anchor Saint",5,"deep",[20,90],[150,420],10,2800,"deep","steady",I("sturgeon",8030840,15266008,16771232,{glow:.4,plates:1}),"Lost ships were found with it lying across the bows, keeping them still.","Take off your hat."),C("echoofwater","Echo of Water",5,"cavern",[.5,99],[10,30],9,2100,"glim","dart",I("disc",8450303,16777215,13664511,{glow:1.2,tail:"veil"}),"You hear the splash a moment before it jumps.","And your own voice, saying you have it.")],ld=new Map(ma.map(e=>[e.id,e]));var Ye=(e,t,r,a,i,o,s,n,l,h,d,c,u,p,m,g,b={})=>({id:e,name:t,tier:r,price:a,luck:i,lure:o,hold:s,tough:n,max:l,cast:h,need:d,perk:c,use:u,made:p,look:m,feel:g,...b}),_i=[Ye("reed","Reed Pole",1,0,0,.9,1,1.35,8,.8,{},["Forgiving","A line at breaking point lasts 35% longer. Counted in the resilience shown",{}],"Ponds and rivers. It asks nothing of you.","Marsh reed, twine and a bent pin",{blank:12099672,grip:9072704,trim:15259808,reel:"none",len:2.1,wrap:"twine"},{quick:.85,bend:1.25,sway:1.2,flourish:"lob",reveal:"lift"},{bound:!0,note:"A gift from the first dealer you meet. It cannot be sold or traded."}),Ye("willow","Willow Rod",1,60,.02,1,1,1.15,14,1,{},["Quiet line","A bite waits 0.3 seconds longer for you",{window:.3}],"An honest rod for lakes and shores.","Green willow, a wooden reel",{blank:9067060,grip:5913120,trim:13148256,reel:"wood",len:2.3,wrap:"cord"},{quick:1,bend:1.1,sway:1,flourish:"lob",reveal:"lift"},{old:"wood_rod"}),Ye("geared","Geared Rod",2,190,.06,1.25,1.12,1,30,1.1,{caught:5},["Click drag","The line goes slack 20% faster when you stop reeling",{ease:1.2}],"Faster bites and a firmer hand. Good anywhere near land.","Dark ash, bronze gears",{blank:4861984,grip:2892832,trim:12618304,reel:"gear",len:2.4,wrap:"ring"},{quick:1.2,bend:.95,sway:.8,flourish:"snap",reveal:"swing"},{old:"bronze_rod"}),Ye("saltline","Saltline Caster",2,260,.05,1.15,1.05,1.1,45,1.45,{zones:2},["Long arm","Throws 45% further. Counted in the cast shown",{}],"From the beach to where the bigger ones are.","Bleached cane, tarred cord, whale-white guides",{blank:14209216,grip:2771546,trim:5288128,reel:"drum",len:2.9,wrap:"cord"},{quick:1.15,bend:1,sway:.8,flourish:"sling",reveal:"swing"}),Ye("mudlark","Mudlark",3,520,.08,1.1,1.15,1.2,60,.8,{kin:["mud",8]},["Mud sense","Mudkin are twice as likely among fish of the same rarity",{kin:["mud",2]}],"Ponds, mires and slow bottoms. Short, so it is poor from a beach.","Bog oak and eelskin",{blank:3813412,grip:5925428,trim:9480272,reel:"drum",len:2,wrap:"skin"},{quick:1,bend:.8,sway:.7,flourish:"stab",reveal:"heave"}),Ye("riverwhip","Riverwhip",3,560,.1,1.35,1.2,.85,24,1.1,{zone:["river",6]},["Quick wrist","In rivers and lakes fish bite 25% sooner. In the sea the line tightens 20% faster",{lureIn:[["river","lake"],1.25],holdIn:[["coast","ocean","deep","abyss"],.8]}],"Fast rivers and jumping fish. Too light for the sea.","Split bamboo, silk and heron quill",{blank:13674576,grip:7356456,trim:4235360,reel:"fine",len:3,wrap:"silk"},{quick:1.5,bend:1.45,sway:1.1,flourish:"whip",reveal:"flick"}),Ye("gulfbreaker","Gulfbreaker",3,680,.06,.8,1.25,1.3,260,1,{heavy:25},["Deep backbone","Fish over 60 kg pull 20% less",{heavy:[60,.8]}],"Big fish in open water. Slow to get a bite.","Iron-cored ash, chain-link guides",{blank:3688536,grip:2630688,trim:10528944,reel:"winch",len:2.3,wrap:"chain"},{quick:.75,bend:.6,sway:.5,flourish:"heave",reveal:"heave"}),Ye("glimmer","Glimmer Rod",4,980,.18,1.3,1.15,1,70,1.2,{rare:3},["They come to look","At night, 10% more luck",{luckWhen:["night",.1]}],"Rare fish anywhere, best after dark.","Amethyst glass and moon silver",{blank:4864634,grip:2892864,trim:6344959,reel:"crystal",len:2.5,wrap:"crystal",glow:.8},{quick:1.15,bend:1,sway:.7,flourish:"arc",reveal:"glow"},{old:"crystal_rod"}),Ye("stormcoil","Stormcoil",4,1500,.14,1.4,1.1,1,150,1.35,{zone:["ocean",8]},["Storm-fed","In rain and storms, 15% more luck and bites come 30% sooner",{luckWhen:["rain",.15],lureWhen:["rain",1.3]}],"The open sea in bad weather. Ordinary under a blue sky.","Copper coil over blackened oak",{blank:2106412,grip:3811872,trim:14715456,reel:"coil",len:2.6,wrap:"coil",glow:.5,spark:9488639},{quick:1.3,bend:.9,sway:.6,flourish:"crack",reveal:"spark"}),Ye("anchorheart","Anchorheart",4,1900,.1,.95,1.4,1.4,600,.9,{zone:["deep",8]},["Second chance","Once in each fight, when the line would break, it drops to 55% strain instead",{save:.55}],"Deep grounds and heavy, dangerous fish. Not made for luck.","Wreck iron and heartwood",{blank:5913132,grip:2109498,trim:7383192,reel:"anchor",len:2.4,wrap:"plate"},{quick:.8,bend:.55,sway:.45,flourish:"heave",reveal:"heave"}),Ye("moonwake","Moonwake",5,6200,.32,1.35,1.25,1.05,220,1.4,{legend:1,kinds:25},["In the wake","Each fish landed in a row adds 2% luck, up to 10%. Losing one starts again",{streak:[.02,.1]}],"The luckiest rod there is. It breaks like any other under a leviathan.","Tidal silver, pearl and one hair of the moon",{blank:14213360,grip:3820154,trim:16777215,reel:"moon",len:2.9,wrap:"spiral",glow:1,spark:13162751},{quick:1.25,bend:1.2,sway:.6,flourish:"moon",reveal:"moon"}),Ye("leviathan","Leviathan\u2019s Rest",5,7800,.16,1.05,1.6,1.6,3400,1.1,{zone:["abyss",10],heavy:160},["Unbroken","Against fish over 100 kg the line tightens 30% slower",{holdOver:[100,1.3]}],"The one rod that is not afraid of the Hollow Sea. Others are luckier.","A rib, a chain and a promise",{blank:14735552,grip:1842216,trim:4243711,reel:"maw",len:2.7,wrap:"bone",glow:.7,spark:5294335},{quick:.95,bend:.7,sway:.5,flourish:"harpoon",reveal:"deep"})];var dd=Object.fromEntries(_i.filter(e=>e.old).map(e=>[e.old,e.id]));var cs={pond:{name:"Still pond",odds:[58,26,11,4,.85,.15],pace:1.15,sea:0,hard:.9,color:"#8ad0a0",text:"Small, shallow and closed in on every side.",tip:"Any rod will do."},river:{name:"Running river",odds:[57,26,11.5,4.3,1,.2],pace:1.2,sea:0,hard:1,color:"#7ac8e8",text:"Narrow, long water between two banks.",tip:"Quick rods earn their keep here."},lake:{name:"Broad lake",odds:[55,27,12,4.7,1.1,.2],pace:1,sea:1,hard:1,color:"#6ab0f0",text:"Wide calm water with a shore all round.",tip:"The middle is deeper, and so are the fish."},mire:{name:"Reedmire",odds:[56,26,12,4.6,1.2,.2],pace:1.05,sea:0,hard:1,color:"#a8b860",text:"Marsh pools and drowned roots.",tip:"Go at night, and watch where you step."},coast:{name:"Lantern Shallows",odds:[54,27,13,4.7,1.1,.2],pace:1.05,sea:1,hard:1.05,color:"#50d0d0",text:"The sea within reach of the shore.",tip:"Grey Rippers come this close."},ocean:{name:"Open Longwater",odds:[50,28,15,5.4,1.3,.3],pace:.95,sea:2,hard:1.15,color:"#4080e0",text:"Out of the shore\u2019s lee, twenty-four metres deep and more.",tip:"Bring a boat made for the sea."},deep:{name:"Bluefall Grounds",odds:[46,28,17,6.8,1.8,.4],pace:.85,sea:3,hard:1.3,color:"#4a50c8",text:"The sea floor falls away below forty-two metres.",tip:"A sound hull and a rod for heavy fish."},abyss:{name:"The Hollow Sea",odds:[42,28,19,8,2.4,.6],pace:.75,sea:4,hard:1.5,color:"#8a4ae0",text:"Fifty-two metres and more, and something down there has noticed.",tip:"Dangerous. Hull plating, a bell or a harpoon, and a way home."},cavern:{name:"Glimmer pools",odds:[56,27,0,14,2.7,.3],pace:.9,sea:0,hard:1.1,color:"#60f0e0",text:"Water under the ground that shines by itself.",tip:"There is nothing middling down here: plain fish, or strange ones."}},fd=Object.keys(cs);var pd=nr(6),md=nr(7);var gd=Array.from({length:16},(e,t)=>[Math.sin(t*Math.PI/8),Math.cos(t*Math.PI/8)]);var us=[{name:"Common",color:"#c8d0d8"},{name:"Uncommon",color:"#8fe08a"},{name:"Rare",color:"#6ab8ff"},{name:"Epic",color:"#c88aff"},{name:"Legendary",color:"#ffc050"},{name:"Mythic",color:"#ff7ab0"}];var fs=["common","uncommon","rare","epic","legendary","mythic"],yl=["common","common","uncommon","rare","epic","legendary"];function ps(e){e("tackle","Fishing rod","tool","The rod you have chosen in your harbour book. Hold Use to cast, let go to throw. Change rod and bait on the Fishing screen.",{shape:"angler",rod:"reed"},{tool:{kind:"rod",tier:1,speed:1,bite:1},tackle:!0,rarity:"uncommon"}),e("patch_kit","Patch kit","survival","Planks, tar and hope. Mends 60 points of a boat\u2019s hull anywhere, up to seven tenths of whole. Use it from the Fishing screen or aboard.",{shape:"cloth",a:9071176},{stack:20});for(let t of _i)e(`rod_${t.id}`,t.name,"tackle",t.use,{shape:"angler",rod:t.id},{hidden:!0,stack:1,tool:{kind:"rod",tier:t.tier,speed:1,bite:1},rarity:yl[t.tier]});for(let t of ma)e(`fish_${t.id}`,t.name,"fish",t.text,{shape:"swimmer",fish:t.id},{hidden:!0,rarity:fs[t.r]in{common:1,uncommon:1,rare:1,epic:1}?fs[t.r]:"legendary"})}function ms(e){e("patch_kit",2,"workbench",{plank_any:4,cloth:1,rope:1}),e("patch_kit",1,"hand",{log_any:2,fiber:6},1,"b")}var kd=us.map(e=>e.name),bi=9069632,vi=5125410;function gs(e){e("boatyard","Boatyard","Stations",[3,2.75,3],[["b_wood",24],["rope",4],["nails",12]],t=>{for(let r of[-1.3,1.3])for(let a of[-1.3,1.3])t.box(.16,2.3,.16,r,1.15,a,vi);t.box(3,.14,.2,0,2.3,-1.3,bi),t.box(3,.14,.2,0,2.3,1.3,bi);for(let r=0;r<6;r++){let a=-1.25+r*.5;t.box(1.62,.06,.54,-.72,2.62,a,r%2?3828346:15260864,{rz:.42}),t.box(1.62,.06,.54,.72,2.62,a,r%2?3828346:15260864,{rz:-.42})}for(let r of[-.7,.7]){t.box(1.5,.1,.12,0,.5,r,bi);for(let a of[-1,1])t.box(.1,.62,.1,a*.55,.25,r,vi,{rz:a*.3})}t.tube([[0,.68,-1.1],[0,.6,0],[0,.72,1.1]],()=>[.05,.07],5,()=>vi);for(let r=0;r<7;r++){let a=-.9+r*.3,i=.5*Math.cos(a*1.1);t.tube([[-i,1.18,a],[-i*.82,.84,a],[0,.66,a],[i*.82,.84,a],[i,1.18,a]],()=>[.03,.03],4,()=>11569752,{up:[0,0,1]})}for(let r=0;r<2;r++)for(let a=0;a<6;a++){let i=-.75+a*.3,o=(.5-r*.05)*Math.cos(i*1.1)+.03;t.box(.03,.15,.31,o,1.08-r*.17,i,a%2?11041356:9857600,{rz:-.1-r*.3})}t.lathe(1.05,0,-1,[[.16,0],[.2,.22],[.16,.46]],9,(r,a)=>a%2?2893862:3813932),t.box(.5,.3,.36,-1.02,.15,1,11041356),t.box(.42,.05,.05,-1.02,.34,1,11055288,{ry:.5})},{use:"boatyard",hp:260,station:"workbench",desc:"Where boats are drawn, built, changed and mended. Set it within reach of the water: boats are launched from the nearest shore.",solid:[[-1.375,0,-1.375,-1.125,2.25,-1.125],[1.125,0,-1.375,1.375,2.25,-1.125],[-1.375,0,1.125,-1.125,2.25,1.375],[1.125,0,1.125,1.375,2.25,1.375],[-.625,0,-1,.625,1,1]]})}var _s=[{name:"Common",color:"#c9ced6",glow:13225686,traits:1},{name:"Uncommon",color:"#7ddc8a",glow:8248458,traits:2},{name:"Rare",color:"#62b4ff",glow:6468863,traits:2},{name:"Epic",color:"#c08bff",glow:11827199,traits:3},{name:"Legendary",color:"#ffbf4d",glow:16758328,traits:4},{name:"Mythical",color:"#ff7fb0",glow:16736158,traits:5}],Cd=_s.length-1;var xi=[{id:"treat_wild",tier:2,name:"Wild treat",a:12618314,b:16751194,g:0,rarity:"rare",n:2,at:"campfire",cost:{berries:3,honeycomb:1,sunroot:1},text:"Berries, honey and root in a leaf. A Rare creature eats it from your hand; everyday food alone will not win one over."},{id:"treat_royal",tier:3,name:"Royal treat",a:12089576,b:16765040,g:.4,rarity:"epic",n:2,at:"cookpot",cost:{treat_wild:2,moonmelon:1,spirit_essence:1},text:"Glazed with spirit essence. Good enough for an Epic creature, and twice as good as it needs to be for any below that."},{id:"treat_star",tier:4,name:"Starlit feast",a:16761946,b:16773312,g:.8,rarity:"legendary",n:2,at:"cookpot",cost:{treat_royal:2,aether_fruit:1,aether_dust:3},text:"It shines on the plate. Legendary creatures have crossed whole valleys for the smell of it."},{id:"treat_aether",tier:5,name:"Aether banquet",a:9430271,b:16748488,g:1.1,rarity:"legendary",n:2,at:"cookpot",cost:{treat_star:2,aether_fruit:2,spirit_essence:3},text:"The only food a Mythical creature has ever been seen to accept from a hand."}],Od=new Map(xi.map(e=>[e.id,e.tier]));var bs={"Glow Deer":["berries","wheat","flower"],"Sky Manta":["moonmelon","feather"],Glimmernewt:["raw_fish","moss"],Shellback:["leaves","sunroot"],"Sea Turtle":["leaves","shell"],"Moss Tortoise":["moss","leaves","sunroot"],"Ironjaw Badger":["sunroot","raw_meat","honeycomb"],"Crystal Mole":["opal","sunroot"],"Marsh Newt":["moss","raw_fish"],"Elder Stag":["aether_fruit","leaves","flower"],Cloudwhale:["aether_fruit","moonmelon"],"Frostwing Bat":["berries","frostberry"],"Vapour Wisp":["opal","aether_dust"],"Lunar Moth":["lavender","flower"],"Aether Ray":["aether_fruit","aether_dust"],"Ghost Koi":["flower","wheat"],"Tidesinger Whale":["raw_fish","cooked_fish"],"Plated Newt":["moss","raw_fish"],Skyjelly:["glowdust","moonmelon"],"Crystal Jelly":["crystal_shard","glowdust"],Sporemaw:["redcap","glowcap"],"Magma Hound":["ember_dust","coal"],Paleguard:["bone","ice"],Gemweaver:["crystal_shard","opal"],Briarheart:["thorn","heartwood"],Rimeheart:["ice","crystal_shard"],Veilmoth:["glowdust","lavender"],"Gloom Wisp":["glowcap","glowdust"],"Cave Skitter":["raw_meat","glowcap"],"Dune Stalker":["raw_meat","salt"],"Mire Ooze":["moss","slime"],"Hollow Archer":["bone","feather"],"Tangleweb Spider":["raw_meat","silk"],Gloomrat:["wheat","raw_meat"],"Pyre Beetle":["ember_dust","coal"],"Tunnel Worm":["raw_meat","bone"],"Biting Swarm":["honeycomb","flower"],"Spined Lionfish":["raw_fish","crab_meat"],"Reef Mantis":["crab_meat","raw_fish"],"Kraken Whelp":["raw_fish","crab_meat"],"Marsh Lion":["raw_meat","cooked_meat"]};function vs(e){for(let t of e)bs[t.name]&&(t.food=bs[t.name].slice())}function xs(e){for(let t of xi)e(t.id,t.name,"resource",t.text,{shape:"treat",a:t.a,b:t.b,g:t.g,rank:t.tier},{rarity:t.rarity,stack:40,weight:.2})}function ys(e){for(let t of xi)e(t.id,t.n,t.at,t.cost,3)}var ws=1e3,Sr=1001,Bt=1003,ji=1006,wl=1008,Ml=1009,Zs=1014,Sl=1015,yi=1016,El=1023,Js=1026;var Ga=2300,mt="srgb",Ms="srgb-linear",Ss="linear",Tl="srgb";function Es(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var Ts={};function Qs(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let r=e[1];r&&r.isStackTrace?e[0]+=" "+r.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Se(...e){e=Qs(e);let t="THREE."+e.shift();{let r=e[0];r&&r.isStackTrace?console.warn(r.getError(t)):console.warn(t,...e)}}function ce(...e){e=Qs(e);let t="THREE."+e.shift();{let r=e[0];r&&r.isStackTrace?console.error(r.getError(t)):console.error(t,...e)}}function Xt(...e){let t=e.join(" ");t in Ts||(Ts[t]=!0,Se(...e))}var Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r!==void 0&&r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let a=r[e];if(a!==void 0){let i=a.indexOf(t);i!==-1&&a.splice(i,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let a=r.slice(0);for(let i=0,o=a.length;i<o;i++)a[i].call(this,e);e.target=null}}},Re="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),Fd=Math.PI/180,Bd=180/Math.PI;function ta(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Re[e&255]+Re[e>>8&255]+Re[e>>16&255]+Re[e>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[r&63|128]+Re[r>>8&255]+"-"+Re[r>>16&255]+Re[r>>24&255]+Re[a&255]+Re[a>>8&255]+Re[a>>16&255]+Re[a>>24&255]).toLowerCase()}function Y(e,t,r){return Math.max(t,Math.min(r,e))}function wi(e,t,r){return(1-r)*e+r*t}function Ki(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127}}function Al(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Ki(t);if(r===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/r,-1)}function Rl(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let r=Ki(t);if(r===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*r)}var K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Y(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(Y(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),a=Math.sin(t),i=this.x-e.x,o=this.y-e.y;return this.x=i*r-o*a+e.x,this.y=i*a+o*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,i,o,s){let n=r[a+0],l=r[a+1],h=r[a+2],d=r[a+3],c=i[o+0],u=i[o+1],p=i[o+2],m=i[o+3];if(d!==m||n!==c||l!==u||h!==p){let g=n*c+l*u+h*p+d*m;g<0&&(c=-c,u=-u,p=-p,m=-m,g=-g);let b=1-s;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);b=Math.sin(b*v)/M,s=Math.sin(s*v)/M,n=n*b+c*s,l=l*b+u*s,h=h*b+p*s,d=d*b+m*s}else{n=n*b+c*s,l=l*b+u*s,h=h*b+p*s,d=d*b+m*s;let v=1/Math.sqrt(n*n+l*l+h*h+d*d);n*=v,l*=v,h*=v,d*=v}}e[t]=n,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,r,a,i,o){let s=r[a],n=r[a+1],l=r[a+2],h=r[a+3],d=i[o],c=i[o+1],u=i[o+2],p=i[o+3];return e[t]=s*p+h*d+n*u-l*c,e[t+1]=n*p+h*c+l*d-s*u,e[t+2]=l*p+h*u+s*c-n*d,e[t+3]=h*p-s*d-n*c-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,a=e._y,i=e._z,o=e._order,s=Math.cos,n=Math.sin,l=s(r/2),h=s(a/2),d=s(i/2),c=n(r/2),u=n(a/2),p=n(i/2);switch(o){case"XYZ":this._x=c*h*d+l*u*p,this._y=l*u*d-c*h*p,this._z=l*h*p+c*u*d,this._w=l*h*d-c*u*p;break;case"YXZ":this._x=c*h*d+l*u*p,this._y=l*u*d-c*h*p,this._z=l*h*p-c*u*d,this._w=l*h*d+c*u*p;break;case"ZXY":this._x=c*h*d-l*u*p,this._y=l*u*d+c*h*p,this._z=l*h*p+c*u*d,this._w=l*h*d-c*u*p;break;case"ZYX":this._x=c*h*d-l*u*p,this._y=l*u*d+c*h*p,this._z=l*h*p-c*u*d,this._w=l*h*d+c*u*p;break;case"YZX":this._x=c*h*d+l*u*p,this._y=l*u*d+c*h*p,this._z=l*h*p-c*u*d,this._w=l*h*d-c*u*p;break;case"XZY":this._x=c*h*d-l*u*p,this._y=l*u*d-c*h*p,this._z=l*h*p+c*u*d,this._w=l*h*d+c*u*p;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],a=t[4],i=t[8],o=t[1],s=t[5],n=t[9],l=t[2],h=t[6],d=t[10],c=r+s+d;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(h-n)*u,this._y=(i-l)*u,this._z=(o-a)*u}else if(r>s&&r>d){let u=2*Math.sqrt(1+r-s-d);this._w=(h-n)/u,this._x=.25*u,this._y=(a+o)/u,this._z=(i+l)/u}else if(s>d){let u=2*Math.sqrt(1+s-r-d);this._w=(i-l)/u,this._x=(a+o)/u,this._y=.25*u,this._z=(n+h)/u}else{let u=2*Math.sqrt(1+d-r-s);this._w=(o-a)/u,this._x=(i+l)/u,this._y=(n+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=r,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Y(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,a=e._y,i=e._z,o=e._w,s=t._x,n=t._y,l=t._z,h=t._w;return this._x=r*h+o*s+a*l-i*n,this._y=a*h+o*n+i*s-r*l,this._z=i*h+o*l+r*n-a*s,this._w=o*h-r*s-a*n-i*l,this._onChangeCallback(),this}slerp(e,t){let r=e._x,a=e._y,i=e._z,o=e._w,s=this.dot(e);s<0&&(r=-r,a=-a,i=-i,o=-o,s=-s);let n=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);n=Math.sin(n*l)/h,t=Math.sin(t*l)/h,this._x=this._x*n+r*t,this._y=this._y*n+a*t,this._z=this._z*n+i*t,this._w=this._w*n+o*t,this._onChangeCallback()}else this._x=this._x*n+r*t,this._y=this._y*n+a*t,this._z=this._z*n+i*t,this._w=this._w*n+o*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),i=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(As.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(As.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,a=this.z,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6]*a,this.y=i[1]*t+i[4]*r+i[7]*a,this.z=i[2]*t+i[5]*r+i[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,a=this.z,i=e.elements,o=1/(i[3]*t+i[7]*r+i[11]*a+i[15]);return this.x=(i[0]*t+i[4]*r+i[8]*a+i[12])*o,this.y=(i[1]*t+i[5]*r+i[9]*a+i[13])*o,this.z=(i[2]*t+i[6]*r+i[10]*a+i[14])*o,this}applyQuaternion(e){let t=this.x,r=this.y,a=this.z,i=e.x,o=e.y,s=e.z,n=e.w,l=2*(o*a-s*r),h=2*(s*t-i*a),d=2*(i*r-o*t);return this.x=t+n*l+o*d-s*h,this.y=r+n*h+s*l-i*d,this.z=a+n*d+i*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,a=this.z,i=e.elements;return this.x=i[0]*t+i[4]*r+i[8]*a,this.y=i[1]*t+i[5]*r+i[9]*a,this.z=i[2]*t+i[6]*r+i[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this.z=Y(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this.z=Y(this.z,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Y(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,a=e.y,i=e.z,o=t.x,s=t.y,n=t.z;return this.x=a*n-i*s,this.y=i*o-r*n,this.z=r*s-a*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Mi.copy(this).projectOnVector(e),this.sub(Mi)}reflect(e){return this.sub(Mi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(Y(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mi=new y,As=new Ht,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,r,a,i,o,s,n,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,i,o,s,n,l)}set(e,t,r,a,i,o,s,n,l){let h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=t,h[4]=i,h[5]=n,h[6]=r,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,a=t.elements,i=this.elements,o=r[0],s=r[3],n=r[6],l=r[1],h=r[4],d=r[7],c=r[2],u=r[5],p=r[8],m=a[0],g=a[3],b=a[6],v=a[1],M=a[4],S=a[7],A=a[2],P=a[5],O=a[8];return i[0]=o*m+s*v+n*A,i[3]=o*g+s*M+n*P,i[6]=o*b+s*S+n*O,i[1]=l*m+h*v+d*A,i[4]=l*g+h*M+d*P,i[7]=l*b+h*S+d*O,i[2]=c*m+u*v+p*A,i[5]=c*g+u*M+p*P,i[8]=c*b+u*S+p*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],a=e[2],i=e[3],o=e[4],s=e[5],n=e[6],l=e[7],h=e[8];return t*o*h-t*s*l-r*i*h+r*s*n+a*i*l-a*o*n}invert(){let e=this.elements,t=e[0],r=e[1],a=e[2],i=e[3],o=e[4],s=e[5],n=e[6],l=e[7],h=e[8],d=h*o-s*l,c=s*n-h*i,u=l*i-o*n,p=t*d+r*c+a*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(a*l-h*r)*m,e[2]=(s*r-a*o)*m,e[3]=c*m,e[4]=(h*t-a*n)*m,e[5]=(a*i-s*t)*m,e[6]=u*m,e[7]=(r*n-l*t)*m,e[8]=(o*t-r*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,i,o,s){let n=Math.cos(i),l=Math.sin(i);return this.set(r*n,r*l,-r*(n*o+l*s)+o+e,-a*l,a*n,-a*(-l*o+n*s)+s+t,0,0,1),this}scale(e,t){return Xt("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Si.makeScale(e,t)),this}rotate(e){return Xt("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Si.makeRotation(-e)),this}translate(e,t){return Xt("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Si.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Si=new V,Rs=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ks=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rt=(function(){let e={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer==="srgb"&&(i.r=At(i.r),i.g=At(i.g),i.b=At(i.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(i.r=Er(i.r),i.g=Er(i.g),i.b=Er(i.b))),i},workingToColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},colorSpaceToWorking:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Ss:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,s){return i.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],a=[.3127,.329];return e.define({[Ms]:{primaries:t,whitePoint:a,transfer:Ss,toXYZ:Rs,fromXYZ:ks,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:a,transfer:Tl,toXYZ:Rs,fromXYZ:ks,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e})();function At(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var cr,kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{cr===void 0&&(cr=Es("canvas")),cr.width=e.width,cr.height=e.height;let a=cr.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),r=cr}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let a=r.getImageData(0,0,e.width,e.height),i=a.data;for(let o=0;o<i.length;o++)i[o]=At(i[o]/255)*255;return r.putImageData(a,0,0),t}if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(At(t[r]/255)*255):t[r]=At(t[r]);return{data:t,width:e.width,height:e.height}}return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ll=0,Zi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let i;if(Array.isArray(a)){i=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?i.push(Ei(a[o].image)):i.push(Ei(a[o]))}else i=Ei(a);r.url=i}return t||(e.images[this.uuid]=r),r}};function Ei(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?kl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var Cl=0,Ti=new y,Rt=class za extends Tr{constructor(t=za.DEFAULT_IMAGE,r=za.DEFAULT_MAPPING,a=Sr,i=Sr,o=ji,s=wl,n=El,l=Ml,h=za.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=ta(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=h,this.format=n,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ti).x}get height(){return this.source.getSize(Ti).y}get depth(){return this.source.getSize(Ti).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let a=t[r];if(a===void 0){Se(`Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let i=this[r];i===void 0?Se(`Texture.setValues(): property '${r}' does not exist.`):i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[r]=a}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),r||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x-=Math.floor(t.x);break;case Sr:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y-=Math.floor(t.y);break;case Sr:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=300,Rt.DEFAULT_ANISOTROPY=1;var We=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,a=1){this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,a=this.z,i=this.w,o=e.elements;return this.x=o[0]*t+o[4]*r+o[8]*a+o[12]*i,this.y=o[1]*t+o[5]*r+o[9]*a+o[13]*i,this.z=o[2]*t+o[6]*r+o[10]*a+o[14]*i,this.w=o[3]*t+o[7]*r+o[11]*a+o[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Y(e.w,-1,1);this.w=2*Math.acos(t);let r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,a,i,o=e.elements,s=o[0],n=o[4],l=o[8],h=o[1],d=o[5],c=o[9],u=o[2],p=o[6],m=o[10];if(Math.abs(n-h)<.01&&Math.abs(l-u)<.01&&Math.abs(c-p)<.01){if(Math.abs(n+h)<.1&&Math.abs(l+u)<.1&&Math.abs(c+p)<.1&&Math.abs(s+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(s+1)/2,v=(d+1)/2,M=(m+1)/2,S=(n+h)/4,A=(l+u)/4,P=(c+p)/4;return b>v&&b>M?b<.01?(r=0,i=a=.707106781):(r=Math.sqrt(b),a=S/r,i=A/r):v>M?v<.01?(r=.707106781,a=0,i=.707106781):(a=Math.sqrt(v),r=S/a,i=P/a):M<.01?(a=r=.707106781,i=0):(i=Math.sqrt(M),r=A/i,a=P/i),this.set(r,a,i,t),this}let g=Math.sqrt((p-c)*(p-c)+(l-u)*(l-u)+(h-n)*(h-n));return Math.abs(g)<.001&&(g=1),this.x=(p-c)/g,this.y=(l-u)/g,this.z=(h-n)/g,this.w=Math.acos((s+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this.z=Y(this.z,e.z,t.z),this.w=Y(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this.z=Y(this.z,e,t),this.w=Y(this.w,e,t),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Y(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends Tr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ji,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t),this.textures=[];let a=r.count;for(let i=0;i<a;i++)this.textures[i]=new Rt({width:e,height:t,depth:r.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ji,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,o=this.textures.length;i<o;i++){let s=this.textures[i],n=s.images?s.images[0]:s.image;n.width=e,n.height=t,n.depth=r,s.isData3DTexture!==!0&&(s.isArrayTexture=n.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Zi(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Il{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},Dl=class extends Rt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Nl=class extends Rt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ne=class en{static{this.prototype.isMatrix4=!0}constructor(t,r,a,i,o,s,n,l,h,d,c,u,p,m,g,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,a,i,o,s,n,l,h,d,c,u,p,m,g,b)}set(t,r,a,i,o,s,n,l,h,d,c,u,p,m,g,b){let v=this.elements;return v[0]=t,v[4]=r,v[8]=a,v[12]=i,v[1]=o,v[5]=s,v[9]=n,v[13]=l,v[2]=h,v[6]=d,v[10]=c,v[14]=u,v[3]=p,v[7]=m,v[11]=g,v[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new en().fromArray(this.elements)}copy(t){let r=this.elements,a=t.elements;return r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this}copyPosition(t){let r=this.elements,a=t.elements;return r[12]=a[12],r[13]=a[13],r[14]=a[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,a){return this.determinantAffine()===0?(t.set(1,0,0),r.set(0,1,0),a.set(0,0,1)):(t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2)),this}makeBasis(t,r,a){return this.set(t.x,r.x,a.x,0,t.y,r.y,a.y,0,t.z,r.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let r=this.elements,a=t.elements,i=1/ur.setFromMatrixColumn(t,0).length(),o=1/ur.setFromMatrixColumn(t,1).length(),s=1/ur.setFromMatrixColumn(t,2).length();return r[0]=a[0]*i,r[1]=a[1]*i,r[2]=a[2]*i,r[3]=0,r[4]=a[4]*o,r[5]=a[5]*o,r[6]=a[6]*o,r[7]=0,r[8]=a[8]*s,r[9]=a[9]*s,r[10]=a[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,a=t.x,i=t.y,o=t.z,s=Math.cos(a),n=Math.sin(a),l=Math.cos(i),h=Math.sin(i),d=Math.cos(o),c=Math.sin(o);if(t.order==="XYZ"){let u=s*d,p=s*c,m=n*d,g=n*c;r[0]=l*d,r[4]=-l*c,r[8]=h,r[1]=p+m*h,r[5]=u-g*h,r[9]=-n*l,r[2]=g-u*h,r[6]=m+p*h,r[10]=s*l}else if(t.order==="YXZ"){let u=l*d,p=l*c,m=h*d,g=h*c;r[0]=u+g*n,r[4]=m*n-p,r[8]=s*h,r[1]=s*c,r[5]=s*d,r[9]=-n,r[2]=p*n-m,r[6]=g+u*n,r[10]=s*l}else if(t.order==="ZXY"){let u=l*d,p=l*c,m=h*d,g=h*c;r[0]=u-g*n,r[4]=-s*c,r[8]=m+p*n,r[1]=p+m*n,r[5]=s*d,r[9]=g-u*n,r[2]=-s*h,r[6]=n,r[10]=s*l}else if(t.order==="ZYX"){let u=s*d,p=s*c,m=n*d,g=n*c;r[0]=l*d,r[4]=m*h-p,r[8]=u*h+g,r[1]=l*c,r[5]=g*h+u,r[9]=p*h-m,r[2]=-h,r[6]=n*l,r[10]=s*l}else if(t.order==="YZX"){let u=s*l,p=s*h,m=n*l,g=n*h;r[0]=l*d,r[4]=g-u*c,r[8]=m*c+p,r[1]=c,r[5]=s*d,r[9]=-n*d,r[2]=-h*d,r[6]=p*c+m,r[10]=u-g*c}else if(t.order==="XZY"){let u=s*l,p=s*h,m=n*l,g=n*h;r[0]=l*d,r[4]=-c,r[8]=h*d,r[1]=u*c+g,r[5]=s*d,r[9]=p*c-m,r[2]=m*c-p,r[6]=n*d,r[10]=g*c+u}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pl,t,Ol)}lookAt(t,r,a){let i=this.elements;return ze.subVectors(t,r),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Ot.crossVectors(a,ze),Ot.lengthSq()===0&&(Math.abs(a.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Ot.crossVectors(a,ze)),Ot.normalize(),ga.crossVectors(ze,Ot),i[0]=Ot.x,i[4]=ga.x,i[8]=ze.x,i[1]=Ot.y,i[5]=ga.y,i[9]=ze.y,i[2]=Ot.z,i[6]=ga.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let a=t.elements,i=r.elements,o=this.elements,s=a[0],n=a[4],l=a[8],h=a[12],d=a[1],c=a[5],u=a[9],p=a[13],m=a[2],g=a[6],b=a[10],v=a[14],M=a[3],S=a[7],A=a[11],P=a[15],O=i[0],U=i[4],oe=i[8],F=i[12],N=i[1],$=i[5],Z=i[9],ae=i[13],he=i[2],Q=i[6],Ae=i[10],Ue=i[14],Xe=i[3],He=i[7],or=i[11],Wt=i[15];return o[0]=s*O+n*N+l*he+h*Xe,o[4]=s*U+n*$+l*Q+h*He,o[8]=s*oe+n*Z+l*Ae+h*or,o[12]=s*F+n*ae+l*Ue+h*Wt,o[1]=d*O+c*N+u*he+p*Xe,o[5]=d*U+c*$+u*Q+p*He,o[9]=d*oe+c*Z+u*Ae+p*or,o[13]=d*F+c*ae+u*Ue+p*Wt,o[2]=m*O+g*N+b*he+v*Xe,o[6]=m*U+g*$+b*Q+v*He,o[10]=m*oe+g*Z+b*Ae+v*or,o[14]=m*F+g*ae+b*Ue+v*Wt,o[3]=M*O+S*N+A*he+P*Xe,o[7]=M*U+S*$+A*Q+P*He,o[11]=M*oe+S*Z+A*Ae+P*or,o[15]=M*F+S*ae+A*Ue+P*Wt,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],a=t[4],i=t[8],o=t[12],s=t[1],n=t[5],l=t[9],h=t[13],d=t[2],c=t[6],u=t[10],p=t[14],m=t[3],g=t[7],b=t[11],v=t[15],M=l*p-h*u,S=n*p-h*c,A=n*u-l*c,P=s*p-h*d,O=s*u-l*d,U=s*c-n*d;return r*(g*M-b*S+v*A)-a*(m*M-b*P+v*O)+i*(m*S-g*P+v*U)-o*(m*A-g*O+b*U)}determinantAffine(){let t=this.elements,r=t[0],a=t[4],i=t[8],o=t[1],s=t[5],n=t[9],l=t[2],h=t[6],d=t[10];return r*(s*d-n*h)-a*(o*d-n*l)+i*(o*h-s*l)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,a){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=r,i[14]=a),this}invert(){let t=this.elements,r=t[0],a=t[1],i=t[2],o=t[3],s=t[4],n=t[5],l=t[6],h=t[7],d=t[8],c=t[9],u=t[10],p=t[11],m=t[12],g=t[13],b=t[14],v=t[15],M=r*n-a*s,S=r*l-i*s,A=r*h-o*s,P=a*l-i*n,O=a*h-o*n,U=i*h-o*l,oe=d*g-c*m,F=d*b-u*m,N=d*v-p*m,$=c*b-u*g,Z=c*v-p*g,ae=u*v-p*b,he=M*ae-S*Z+A*$+P*N-O*F+U*oe;if(he===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/he;return t[0]=(n*ae-l*Z+h*$)*Q,t[1]=(i*Z-a*ae-o*$)*Q,t[2]=(g*U-b*O+v*P)*Q,t[3]=(u*O-c*U-p*P)*Q,t[4]=(l*N-s*ae-h*F)*Q,t[5]=(r*ae-i*N+o*F)*Q,t[6]=(b*A-m*U-v*S)*Q,t[7]=(d*U-u*A+p*S)*Q,t[8]=(s*Z-n*N+h*oe)*Q,t[9]=(a*N-r*Z-o*oe)*Q,t[10]=(m*O-g*A+v*M)*Q,t[11]=(c*A-d*O-p*M)*Q,t[12]=(n*F-s*$-l*oe)*Q,t[13]=(r*$-a*F+i*oe)*Q,t[14]=(g*S-m*P-b*M)*Q,t[15]=(d*P-c*S+u*M)*Q,this}scale(t){let r=this.elements,a=t.x,i=t.y,o=t.z;return r[0]*=a,r[4]*=i,r[8]*=o,r[1]*=a,r[5]*=i,r[9]*=o,r[2]*=a,r[6]*=i,r[10]*=o,r[3]*=a,r[7]*=i,r[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,a,i))}makeTranslation(t,r,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,a,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,r,-a,0,0,a,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,0,a,0,0,1,0,0,-a,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),a=Math.sin(t);return this.set(r,-a,0,0,a,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let a=Math.cos(r),i=Math.sin(r),o=1-a,s=t.x,n=t.y,l=t.z,h=o*s,d=o*n;return this.set(h*s+a,h*n-i*l,h*l+i*n,0,h*n+i*l,d*n+a,d*l-i*s,0,h*l-i*n,d*l+i*s,o*l*l+a,0,0,0,0,1),this}makeScale(t,r,a){return this.set(t,0,0,0,0,r,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,r,a,i,o,s){return this.set(1,a,o,0,t,1,s,0,r,i,1,0,0,0,0,1),this}compose(t,r,a){let i=this.elements,o=r._x,s=r._y,n=r._z,l=r._w,h=o+o,d=s+s,c=n+n,u=o*h,p=o*d,m=o*c,g=s*d,b=s*c,v=n*c,M=l*h,S=l*d,A=l*c,P=a.x,O=a.y,U=a.z;return i[0]=(1-(g+v))*P,i[1]=(p+A)*P,i[2]=(m-S)*P,i[3]=0,i[4]=(p-A)*O,i[5]=(1-(u+v))*O,i[6]=(b+M)*O,i[7]=0,i[8]=(m+S)*U,i[9]=(b-M)*U,i[10]=(1-(u+g))*U,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,r,a){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let o=this.determinantAffine();if(o===0)return a.set(1,1,1),r.identity(),this;let s=ur.set(i[0],i[1],i[2]).length(),n=ur.set(i[4],i[5],i[6]).length(),l=ur.set(i[8],i[9],i[10]).length();o<0&&(s=-s),at.copy(this);let h=1/s,d=1/n,c=1/l;return at.elements[0]*=h,at.elements[1]*=h,at.elements[2]*=h,at.elements[4]*=d,at.elements[5]*=d,at.elements[6]*=d,at.elements[8]*=c,at.elements[9]*=c,at.elements[10]*=c,r.setFromRotationMatrix(at),a.x=s,a.y=n,a.z=l,this}makePerspective(t,r,a,i,o,s,n=2e3,l=!1){let h=this.elements,d=2*o/(r-t),c=2*o/(a-i),u=(r+t)/(r-t),p=(a+i)/(a-i),m,g;if(l)m=o/(s-o),g=s*o/(s-o);else if(n===2e3)m=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(n===2001)m=-s/(s-o),g=-s*o/(s-o);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+n);return h[0]=d,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,r,a,i,o,s,n=2e3,l=!1){let h=this.elements,d=2/(r-t),c=2/(a-i),u=-(r+t)/(r-t),p=-(a+i)/(a-i),m,g;if(l)m=1/(s-o),g=s/(s-o);else if(n===2e3)m=-2/(s-o),g=-(s+o)/(s-o);else if(n===2001)m=-1/(s-o),g=-o/(s-o);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+n);return h[0]=d,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=c,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=m,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let r=this.elements,a=t.elements;for(let i=0;i<16;i++)if(r[i]!==a[i])return!1;return!0}fromArray(t,r=0){for(let a=0;a<16;a++)this.elements[a]=t[a+r];return this}toArray(t=[],r=0){let a=this.elements;return t[r]=a[0],t[r+1]=a[1],t[r+2]=a[2],t[r+3]=a[3],t[r+4]=a[4],t[r+5]=a[5],t[r+6]=a[6],t[r+7]=a[7],t[r+8]=a[8],t[r+9]=a[9],t[r+10]=a[10],t[r+11]=a[11],t[r+12]=a[12],t[r+13]=a[13],t[r+14]=a[14],t[r+15]=a[15],t}},ur=new y,at=new ne,Pl=new y(0,0,0),Ol=new y(1,1,1),Ot=new y,ga=new y,ze=new y,Ls=new ne,Cs=new Ht,Wa=class tn{constructor(t=0,r=0,a=0,i=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=a,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,a,i=this._order){return this._x=t,this._y=r,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,a=!0){let i=t.elements,o=i[0],s=i[4],n=i[8],l=i[1],h=i[5],d=i[9],c=i[2],u=i[6],p=i[10];switch(r){case"XYZ":this._y=Math.asin(Y(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Y(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(n,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,o),this._z=0);break;case"ZXY":this._x=Math.asin(Y(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Y(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Y(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-c,o)):(this._x=0,this._y=Math.atan2(n,p));break;case"XZY":this._z=Math.asin(-Y(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(n,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,a){return Ls.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ls,r,a)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return Cs.setFromEuler(this),this.setFromQuaternion(Cs,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wa.DEFAULT_ORDER="XYZ";var Ul=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Fl=0,Is=new y,fr=new Ht,wt=new ne,_a=new y,Yr=new y,Bl=new y,Hl=new Ht,Ds=new y(1,0,0),Ns=new y(0,1,0),Ps=new y(0,0,1),Os={type:"added"},zl={type:"removed"},pr={type:"childadded",child:null},Ri={type:"childremoved",child:null},ki=!0,Li=!0,Va=class rn extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();let t=new y,r=new Wa,a=new Ht,i=new y(1,1,1);r._onChange(function(){a.setFromEuler(r,!1)}),a._onChange(function(){r.setFromQuaternion(a,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new V}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=ki,this.matrixWorldAutoUpdate=Li,this.matrixWorldNeedsUpdate=!1,this.layers=new Ul,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return fr.setFromAxisAngle(t,r),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,r){return fr.setFromAxisAngle(t,r),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(Ds,t)}rotateY(t){return this.rotateOnAxis(Ns,t)}rotateZ(t){return this.rotateOnAxis(Ps,t)}translateOnAxis(t,r){return Is.copy(t).applyQuaternion(this.quaternion),this.position.add(Is.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(Ds,t)}translateY(t){return this.translateOnAxis(Ns,t)}translateZ(t){return this.translateOnAxis(Ps,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wt.copy(this.matrixWorld).invert())}lookAt(t,r,a){t.isVector3?_a.copy(t):_a.set(t,r,a);let i=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wt.lookAt(Yr,_a,this.up):wt.lookAt(_a,Yr,this.up),this.quaternion.setFromRotationMatrix(wt),i&&(wt.extractRotation(i.matrixWorld),fr.setFromRotationMatrix(wt),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?ce("Object3D.add: object can't be added as a child of itself.",t):t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Os),pr.child=t,this.dispatchEvent(pr),pr.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(zl),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wt.multiply(t.parent.matrixWorld)),t.applyMatrix4(wt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Os),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let a=0,i=this.children.length;a<i;a++){let o=this.children[a].getObjectByProperty(t,r);if(o!==void 0)return o}}getObjectsByProperty(t,r,a=[]){this[t]===r&&a.push(this);let i=this.children;for(let o=0,s=i.length;o<s;o++)i[o].getObjectsByProperty(t,r,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Bl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Hl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let r=t.x,a=t.y,i=t.z,o=this.matrix.elements;o[12]+=r-o[0]*r-o[4]*a-o[8]*i,o[13]+=a-o[1]*r-o[5]*a-o[9]*i,o[14]+=i-o[2]*r-o[6]*a-o[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let a=0,i=r.length;a<i;a++)r[a].updateMatrixWorld(t)}updateWorldMatrix(t,r,a=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(a=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),r===!0){let o=this.children;for(let s=0,n=o.length;s<n;s++)o[s].updateWorldMatrix(!1,!0,a)}return a}toJSON(t){let r=t===void 0||typeof t=="string",a={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox?n.boundingBox.toJSON():void 0,boundingSphere:n.boundingSphere?n.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(n=>({...n})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function o(n,l){return n[l.uuid]===void 0&&(n[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);let n=this.geometry.parameters;if(n!==void 0&&n.shapes!==void 0){let l=n.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let c=l[h];o(t.shapes,c)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let n=[];for(let l=0,h=this.material.length;l<h;l++)n.push(o(t.materials,this.material[l]));i.material=n}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let n=0;n<this.children.length;n++)i.children.push(this.children[n].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let n=0;n<this.animations.length;n++){let l=this.animations[n];i.animations.push(o(t.animations,l))}}if(r){let n=s(t.geometries),l=s(t.materials),h=s(t.textures),d=s(t.images),c=s(t.shapes),u=s(t.skeletons),p=s(t.animations),m=s(t.nodes);n.length>0&&(a.geometries=n),l.length>0&&(a.materials=l),h.length>0&&(a.textures=h),d.length>0&&(a.images=d),c.length>0&&(a.shapes=c),u.length>0&&(a.skeletons=u),p.length>0&&(a.animations=p),m.length>0&&(a.nodes=m)}return a.object=i,a;function s(n){let l=[];for(let h in n){let d=n[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let a=0;a<t.children.length;a++){let i=t.children[a];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ki}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xt('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ki=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xt('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Li=t}};Va.DEFAULT_UP=new y(0,1,0);var an={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},it={h:0,s:0,l:0},Vt={h:0,s:0,l:0};function Ci(e,t,r){return r<0&&(r+=1),r>1&&--r,r<1/6?e+(t-e)*6*r:r<.5?t:r<2/3?e+(t-e)*6*(2/3-r):e}var fe=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){return t===void 0&&r===void 0?e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e):this.setRGB(e,t,r),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,a=rt.workingColorSpace){return this.r=e,this.g=t,this.b=r,rt.colorSpaceToWorking(this,a),this}setHSL(e,t,r,a=rt.workingColorSpace){if(e=(function(i,o){return(i%o+o)%o})(e,1),t=Y(t,0,1),r=Y(r,0,1),t===0)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,o=2*r-i;this.r=Ci(o,i,e+1/3),this.g=Ci(o,i,e),this.b=Ci(o,i,e-1/3)}return rt.colorSpaceToWorking(this,a),this}setStyle(e,t=mt){function r(i){i!==void 0&&parseFloat(i)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return r(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let i=a[1],o=i.length;if(o===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(i,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let r=an[e.toLowerCase()];return r===void 0?Se("Color: Unknown color "+e):this.setHex(r,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=At(e.r),this.g=At(e.g),this.b=At(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return rt.workingToColorSpace(ke.copy(this),e),Math.round(Y(ke.r*255,0,255))*65536+Math.round(Y(ke.g*255,0,255))*256+Math.round(Y(ke.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(ke.copy(this),t);let r=ke.r,a=ke.g,i=ke.b,o=Math.max(r,a,i),s=Math.min(r,a,i),n,l,h=(s+o)/2;if(s===o)l=n=0;else{let d=o-s;switch(l=h<=.5?d/(o+s):d/(2-o-s),o){case r:n=(a-i)/d+(a<i?6:0);break;case a:n=(i-r)/d+2;break;case i:n=(r-a)/d+4}n/=6}return e.h=n,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(ke.copy(this),t),e.r=ke.r,e.g=ke.g,e.b=ke.b,e}getStyle(e=mt){rt.workingToColorSpace(ke.copy(this),e);let t=ke.r,r=ke.g,a=ke.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`:`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`}offsetHSL(e,t,r){return this.getHSL(it),this.setHSL(it.h+e,it.s+t,it.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(it),e.getHSL(Vt),it.s===0&&(it.h=Vt.h),Vt.s===0&&(Vt.h=it.h);let r=wi(it.h,Vt.h,t),a=wi(it.s,Vt.s,t),i=wi(it.l,Vt.l,t);return this.setHSL(r,a,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,a=this.b,i=e.elements;return this.r=i[0]*t+i[3]*r+i[6]*a,this.g=i[1]*t+i[4]*r+i[7]*a,this.b=i[2]*t+i[5]*r+i[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new fe;fe.NAMES=an;var ot=new y,Mt=new y,Ii=new y,St=new y,mr=new y,gr=new y,Us=new y,Di=new y,Ni=new y,Pi=new y,Oi=new We,Ui=new We,Fi=new We,$i=class wr{constructor(t=new y,r=new y,a=new y){this.a=t,this.b=r,this.c=a}static getNormal(t,r,a,i){i.subVectors(a,r),ot.subVectors(t,r),i.cross(ot);let o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,r,a,i,o){ot.subVectors(i,r),Mt.subVectors(a,r),Ii.subVectors(t,r);let s=ot.dot(ot),n=ot.dot(Mt),l=ot.dot(Ii),h=Mt.dot(Mt),d=Mt.dot(Ii),c=s*h-n*n;if(c===0)return o.set(0,0,0),null;let u=1/c,p=(h*l-n*d)*u,m=(s*d-n*l)*u;return o.set(1-p-m,m,p)}static containsPoint(t,r,a,i){return this.getBarycoord(t,r,a,i,St)!==null&&St.x>=0&&St.y>=0&&St.x+St.y<=1}static getInterpolation(t,r,a,i,o,s,n,l){return this.getBarycoord(t,r,a,i,St)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,St.x),l.addScaledVector(s,St.y),l.addScaledVector(n,St.z),l)}static getInterpolatedAttribute(t,r,a,i,o,s){return Oi.setScalar(0),Ui.setScalar(0),Fi.setScalar(0),Oi.fromBufferAttribute(t,r),Ui.fromBufferAttribute(t,a),Fi.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(Oi,o.x),s.addScaledVector(Ui,o.y),s.addScaledVector(Fi,o.z),s}static isFrontFacing(t,r,a,i){return ot.subVectors(a,r),Mt.subVectors(t,r),ot.cross(Mt).dot(i)<0}set(t,r,a){return this.a.copy(t),this.b.copy(r),this.c.copy(a),this}setFromPointsAndIndices(t,r,a,i){return this.a.copy(t[r]),this.b.copy(t[a]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,r,a,i){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ot.subVectors(this.c,this.b),Mt.subVectors(this.a,this.b),ot.cross(Mt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return wr.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,a,i,o){return wr.getInterpolation(t,this.a,this.b,this.c,r,a,i,o)}containsPoint(t){return wr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let a=this.a,i=this.b,o=this.c,s,n;mr.subVectors(i,a),gr.subVectors(o,a),Di.subVectors(t,a);let l=mr.dot(Di),h=gr.dot(Di);if(l<=0&&h<=0)return r.copy(a);Ni.subVectors(t,i);let d=mr.dot(Ni),c=gr.dot(Ni);if(d>=0&&c<=d)return r.copy(i);let u=l*c-d*h;if(u<=0&&l>=0&&d<=0&&l-d>0)return s=l/(l-d),r.copy(a).addScaledVector(mr,s);Pi.subVectors(t,o);let p=mr.dot(Pi),m=gr.dot(Pi);if(m>=0&&p<=m)return r.copy(o);let g=p*h-l*m;if(g<=0&&h>=0&&m<=0)return n=h/(h-m),r.copy(a).addScaledVector(gr,n);let b=d*m-p*c;if(b<=0&&c-d>=0&&p-m>=0)return Us.subVectors(o,i),n=(c-d)/(c-d+(p-m)),r.copy(i).addScaledVector(Us,n);let v=1/(b+g+u);return s=g*v,n=u*v,r.copy(a).addScaledVector(mr,s).addScaledVector(gr,n)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ar=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(st.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(st.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=st.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let i=r.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,s=i.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,st):st.fromBufferAttribute(i,o),st.applyMatrix4(e.matrixWorld),this.expandByPoint(st);else e.boundingBox===void 0?(r.boundingBox===null&&r.computeBoundingBox(),ba.copy(r.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let a=e.children;for(let i=0,o=a.length;i<o;i++)this.expandByObject(a[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,st),st.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Kr),va.subVectors(this.max,Kr),_r.subVectors(e.a,Kr),br.subVectors(e.b,Kr),vr.subVectors(e.c,Kr),!Bi(Gl,_r,br,vr,va)))return!1;Ut.subVectors(br,_r),Ft.subVectors(vr,br),qt.subVectors(_r,vr);let t=[0,-Ut.z,Ut.y,0,-Ft.z,Ft.y,0,-qt.z,qt.y,Ut.z,0,-Ut.x,Ft.z,0,-Ft.x,qt.z,0,-qt.x,-Ut.y,Ut.x,0,-Ft.y,Ft.x,0,-qt.y,qt.x,0];return Bi(t,_r,br,vr,va)?(xa.crossVectors(Ut,Ft),t=[xa.x,xa.y,xa.z],Bi(t,_r,br,vr,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,st).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(st).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Et[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Et[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Et[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Et[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Et[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Et[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Et[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Et[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Et)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Et=[new y,new y,new y,new y,new y,new y,new y,new y],st=new y,ba=new Ar,_r=new y,br=new y,vr=new y,Ut=new y,Ft=new y,qt=new y,Kr=new y,va=new y,xa=new y,jt=new y,Gl=[1,0,0,0,1,0,0,0,1];function Bi(e,t,r,a,i){for(let o=0,s=e.length-3;o<=s;o+=3){jt.fromArray(e,o);let n=i.x*Math.abs(jt.x)+i.y*Math.abs(jt.y)+i.z*Math.abs(jt.z),l=t.dot(jt),h=r.dot(jt),d=a.dot(jt);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>n)return!1}return!0}var ye=new y,ya=new K,Wl=0,Yt=class extends Tr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wl++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=r,this.usage=35044,this.updateRanges=[],this.gpuType=Sl,this.version=0,this._normalizationScale=e===void 0?void 0:Ki(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,i=this.itemSize;a<i;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix3(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ye.fromBufferAttribute(this,t),ye.applyMatrix4(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ye.fromBufferAttribute(this,t),ye.applyNormalMatrix(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ye.fromBufferAttribute(this,t),ye.transformDirection(e),this.setXYZ(t,ye.x,ye.y,ye.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),a=this._normalize(a),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Al(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Rl(e,this.array):Math.round(e*t)}},Vl=class extends Yt{constructor(e,t,r){super(new Uint16Array(e),t,r)}},ql=class extends Yt{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Xi=class extends Yt{constructor(e,t,r){super(new Float32Array(e),t,r)}},jl=new Ar,Zr=new y,Hi=new y,Kt=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t===void 0?jl.setFromPoints(e).getCenter(r):r.copy(t);let a=0;for(let i=0,o=e.length;i<o;i++)a=Math.max(a,r.distanceToSquared(e[i]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Zr,a/r),this.radius+=a}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Hi)),this.expandByPoint(Zr.copy(e.center).sub(Hi)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$l=0,Ke=new ne,zi=new Va,xr=new y,Ge=new Ar,Jr=new Ar,ft=new y,wa=new y,Ma=new y,Ji=class on extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$l++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new((function(r){for(let a=r.length-1;a>=0;--a)if(r[a]>=65535)return!0;return!1})(t)?ql:Vl)(t,1):t,this}setIndirect(t,r=0){return this.indirect=t,this.indirectOffset=r,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,a=0){this.groups.push({start:t,count:r,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let o=new V().getNormalMatrix(t);a.applyNormalMatrix(o),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,r,a){return Ke.makeTranslation(t,r,a),this.applyMatrix4(Ke),this}scale(t,r,a){return Ke.makeScale(t,r,a),this.applyMatrix4(Ke),this}lookAt(t){return zi.lookAt(t),zi.updateMatrix(),this.applyMatrix4(zi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let a=[];for(let i=0,o=t.length;i<o;i++){let s=t[i];a.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Xi(a,3))}else{let a=Math.min(t.length,r.count);for(let i=0;i<a;i++){let o=t[i];r.setXYZ(i,o.x,o.y,o.z||0)}t.length>r.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let a=0,i=r.length;a<i;a++){let o=r[a];Ge.setFromBufferAttribute(o),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,Ge.min),Ma.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Ma)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new y,1/0);else if(t){let a=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),r)for(let o=0,s=r.length;o<s;o++){let n=r[o];Jr.setFromBufferAttribute(n),this.morphTargetsRelative?(wa.addVectors(Ge.min,Jr.min),Ma.addVectors(Ge.max,Jr.max),Ge.expandByPoint(wa),Ge.expandByPoint(Ma)):(Ge.expandByPoint(Jr.min),Ge.expandByPoint(Jr.max))}Ge.getCenter(a);let i=0;for(let o=0,s=t.count;o<s;o++)ft.fromBufferAttribute(t,o),i=Math.max(i,a.distanceToSquared(ft));if(r)for(let o=0,s=r.length;o<s;o++){let n=r[o],l=this.morphTargetsRelative;for(let h=0,d=n.count;h<d;h++)ft.fromBufferAttribute(n,h),l&&(xr.fromBufferAttribute(t,h),ft.add(xr)),i=Math.max(i,a.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=r.position,i=r.normal,o=r.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==a.count)&&(s=new Yt(new Float32Array(4*a.count),4),this.setAttribute("tangent",s));let n=[],l=[],h=new Uint8Array(a.count);for(let F=0;F<a.count;F++)n[F]=new y,l[F]=new y;let d=new y,c=new y,u=new y,p=new K,m=new K,g=new K,b=new y,v=new y;function M(F,N,$){h[F]=h[N]=h[$]=1,d.fromBufferAttribute(a,F),c.fromBufferAttribute(a,N),u.fromBufferAttribute(a,$),p.fromBufferAttribute(o,F),m.fromBufferAttribute(o,N),g.fromBufferAttribute(o,$),c.sub(d),u.sub(d),m.sub(p),g.sub(p);let Z=1/(m.x*g.y-g.x*m.y);isFinite(Z)&&(b.copy(c).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(Z),v.copy(u).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(Z),n[F].add(b),n[N].add(b),n[$].add(b),l[F].add(v),l[N].add(v),l[$].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let F=0,N=S.length;F<N;++F){let $=S[F],Z=$.start,ae=$.count;for(let he=Z,Q=Math.min(t.count,Z+ae);he<Q;he+=3)M(t.getX(he+0),t.getX(he+1),t.getX(he+2))}let A=new y,P=new y,O=new y,U=new y;function oe(F){O.fromBufferAttribute(i,F),U.copy(O);let N=n[F];A.copy(N),A.sub(O.multiplyScalar(O.dot(N))).normalize(),A.lengthSq()===0&&(Math.abs(U.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(U,A).normalize()),P.crossVectors(U,N);let $=P.dot(l[F])<0?-1:1;s.setXYZW(F,A.x,A.y,A.z,$)}for(let F=0,N=a.count;F<N;++F)h[F]&&oe(F);this._transformed=!0}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==r.count)a=new Yt(new Float32Array(r.count*3),3),this.setAttribute("normal",a);else for(let u=0,p=a.count;u<p;u++)a.setXYZ(u,0,0,0);let i=new y,o=new y,s=new y,n=new y,l=new y,h=new y,d=new y,c=new y;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),g=t.getX(u+1),b=t.getX(u+2);i.fromBufferAttribute(r,m),o.fromBufferAttribute(r,g),s.fromBufferAttribute(r,b),d.subVectors(s,o),c.subVectors(i,o),d.cross(c),n.fromBufferAttribute(a,m),l.fromBufferAttribute(a,g),h.fromBufferAttribute(a,b),n.add(d),l.add(d),h.add(d),a.setXYZ(m,n.x,n.y,n.z),a.setXYZ(g,l.x,l.y,l.z),a.setXYZ(b,h.x,h.y,h.z)}else for(let u=0,p=r.count;u<p;u+=3)i.fromBufferAttribute(r,u+0),o.fromBufferAttribute(r,u+1),s.fromBufferAttribute(r,u+2),d.subVectors(s,o),c.subVectors(i,o),d.cross(c),a.setXYZ(u+0,d.x,d.y,d.z),a.setXYZ(u+1,d.x,d.y,d.z),a.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,a=t.count;r<a;r++)ft.fromBufferAttribute(t,r),ft.normalize(),t.setXYZ(r,ft.x,ft.y,ft.z)}toNonIndexed(){function t(n,l){let h=n.array,d=n.itemSize,c=n.normalized,u=new h.constructor(l.length*d),p=0,m=0;for(let g=0,b=l.length;g<b;g++){p=n.isInterleavedBufferAttribute?l[g]*n.data.stride+n.offset:l[g]*d;for(let v=0;v<d;v++)u[m++]=h[p++]}return new Yt(u,d,c)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new on,a=this.index.array,i=this.attributes;for(let n in i){let l=t(i[n],a);r.setAttribute(n,l)}let o=this.morphAttributes;for(let n in o){let l=[],h=o[n];for(let d=0,c=h.length;d<c;d++){let u=t(h[d],a);l.push(u)}r.morphAttributes[n]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let n=0,l=s.length;n<l;n++){let h=s[n];r.addGroup(h.start,h.count,h.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let a=this.attributes;for(let l in a){let h=a[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let c=0,u=h.length;c<u;c++){let p=h[c];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let n=this.boundingSphere;return n!==null&&(t.data.boundingSphere=n.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let i=t.attributes;for(let h in i){let d=i[h];this.setAttribute(h,d.clone(r))}let o=t.morphAttributes;for(let h in o){let d=[],c=o[h];for(let u=0,p=c.length;u<p;u++)d.push(c[u].clone(r));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,d=s.length;h<d;h++){let c=s[h];this.addGroup(c.start,c.count,c.materialIndex)}let n=t.boundingBox;n!==null&&(this.boundingBox=n.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hd=new y;var Gi=new y,Xl=new y,Yl=new V,Kl=class{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let a=Gi.subVectors(r,t).cross(Xl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){let a=e.delta(Gi),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/i;return r===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(a,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Yl.getNormalMatrix(e),a=this.coplanarPoint(Gi).applyMatrix4(e),i=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zl=0,sn=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];a===void 0?Se(`Material: '${t}' is not a property of THREE.${this.type}.`):a&&a.isColor?a.set(r):a&&a.isVector2&&r&&r.isVector2||a&&a.isEuler&&r&&r.isEuler||a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(i){let o=[];for(let s in i){let n=i[s];delete n.metadata,o.push(n)}return o}if(t){let i=a(e.textures),o=a(e.images);i.length>0&&(r.textures=i),o.length>0&&(r.images=o)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Kl().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new K().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let a=t.length;r=Array(a);for(let i=0;i!==a;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zd=new y,Gd=new y,Wd=new y,Vd=new K,qd=new K,jd=new ne,$d=new y,Xd=new y,Yd=new y,Kd=new K,Zd=new K,Jd=new K;var Tt=new y,Wi=new y,Sa=new y,Ea=new y,qa=class{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tt.copy(this.origin).addScaledVector(this.direction,t),Tt.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Wi.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ea.copy(this.origin).sub(Wi);let i=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),s=Ea.dot(this.direction),n=-Ea.dot(Sa),l=Ea.lengthSq(),h=Math.abs(1-o*o),d,c,u,p;if(h>0)if(d=o*n-s,c=o*s-n,p=i*h,d>=0)if(c>=-p)if(c<=p){let m=1/h;d*=m,c*=m,u=d*(d+o*c+2*s)+c*(o*d+c+2*n)+l}else c=i,d=Math.max(0,-(o*c+s)),u=-d*d+c*(c+2*n)+l;else c=-i,d=Math.max(0,-(o*c+s)),u=-d*d+c*(c+2*n)+l;else c<=-p?(d=Math.max(0,-(-o*i+s)),c=d>0?-i:Math.min(Math.max(-i,-n),i),u=-d*d+c*(c+2*n)+l):c<=p?(d=0,c=Math.min(Math.max(-i,-n),i),u=c*(c+2*n)+l):(d=Math.max(0,-(o*i+s)),c=d>0?i:Math.min(Math.max(-i,-n),i),u=-d*d+c*(c+2*n)+l);else c=o>0?-i:i,d=Math.max(0,-(o*c+s)),u=-d*d+c*(c+2*n)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Wi).addScaledVector(Sa,c),u}intersectSphere(e,t){if(e.radius<0)return null;Tt.subVectors(e.center,this.origin);let r=Tt.dot(this.direction),a=Tt.dot(Tt)-r*r,i=e.radius*e.radius;if(a>i)return null;let o=Math.sqrt(i-a),s=r-o,n=r+o;return n<0?null:s<0?this.at(n,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,i,o,s,n,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,c=this.origin;return l>=0?(r=(e.min.x-c.x)*l,a=(e.max.x-c.x)*l):(r=(e.max.x-c.x)*l,a=(e.min.x-c.x)*l),h>=0?(i=(e.min.y-c.y)*h,o=(e.max.y-c.y)*h):(i=(e.max.y-c.y)*h,o=(e.min.y-c.y)*h),r>o||i>a||((i>r||isNaN(r))&&(r=i),(o<a||isNaN(a))&&(a=o),d>=0?(s=(e.min.z-c.z)*d,n=(e.max.z-c.z)*d):(s=(e.max.z-c.z)*d,n=(e.min.z-c.z)*d),r>n||s>a)||((s>r||r!==r)&&(r=s),(n<a||a!==a)&&(a=n),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Tt)!==null}intersectTriangle(e,t,r,a,i){let o=this.origin,s=this.direction,n=s.x,l=s.y,h=s.z,d=e.x-o.x,c=e.y-o.y,u=e.z-o.z,p=t.x-o.x,m=t.y-o.y,g=t.z-o.z,b=r.x-o.x,v=r.y-o.y,M=r.z-o.z,S=Math.abs(n),A=Math.abs(l),P=Math.abs(h),O,U,oe,F,N,$,Z,ae,he,Q,Ae,Ue;if(S>=A&&S>=P?(oe=n,$=d,he=p,Ue=b,n>=0?(O=l,U=h,F=c,N=u,Z=m,ae=g,Q=v,Ae=M):(O=h,U=l,F=u,N=c,Z=g,ae=m,Q=M,Ae=v)):A>=P?(oe=l,$=c,he=m,Ue=v,l>=0?(O=h,U=n,F=u,N=d,Z=g,ae=p,Q=M,Ae=b):(O=n,U=h,F=d,N=u,Z=p,ae=g,Q=b,Ae=M)):(oe=h,$=u,he=g,Ue=M,h>=0?(O=n,U=l,F=d,N=c,Z=p,ae=m,Q=b,Ae=v):(O=l,U=n,F=c,N=d,Z=m,ae=p,Q=v,Ae=b)),oe===0)return null;let Xe=O/oe,He=U/oe,or=1/oe,Wt=F-Xe*$,_o=N-He*$,bo=Z-Xe*he,vo=ae-He*he,xo=Q-Xe*Ue,yo=Ae-He*Ue,Ir=xo*vo-yo*bo,Dr=Wt*yo-_o*xo,Nr=bo*_o-vo*Wt;if(a){if(Ir<0||Dr<0||Nr<0)return null}else if((Ir<0||Dr<0||Nr<0)&&(Ir>0||Dr>0||Nr>0))return null;let ri=Ir+Dr+Nr;if(ri===0)return null;let ai=or*(Ir*$+Dr*he+Nr*Ue);return(ri>0?ai<0:ai>0)?null:this.at(ai/ri,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wa,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fs=new ne,$t=new qa,Ta=new Kt,Bs=new y,Aa=new y,Ra=new y,ka=new y,Hs=new y,zs=new y,Gs=new y,La=new K,Ca=new K,Ia=new K,Vi=new We,Da=new We,Ws=new y,Na=new y,ln=class extends Va{constructor(e=new Ji,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=r.length;a<i;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){let a=this.geometry,i=a.attributes[e],o=a.morphAttributes[e],s=a.morphTargetsRelative;r.fromBufferAttribute(i,t);let n=this.morphTargetInfluences;if(o&&n){Da.setScalar(0);for(let l=0,h=o.length;l<h;l++){let d=n[l];d!==0&&(Vi.fromBufferAttribute(o[l],t),s?Da.addScaledVector(Vi,d):Da.addScaledVector(Vi.sub(r),d))}r.add(Da)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let r=this.geometry,a=this.material,i=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ta.copy(r.boundingSphere),Ta.applyMatrix4(i),$t.copy(e.ray).recast(e.near),Ta.containsPoint($t.origin)===!1&&($t.intersectSphere(Ta,Bs)===null||$t.origin.distanceToSquared(Bs)>(e.far-e.near)**2)||(Fs.copy(i).invert(),$t.copy(e.ray).applyMatrix4(Fs),(r.boundingBox===null||$t.intersectsBox(r.boundingBox)!==!1)&&this._computeIntersections(e,t,$t)))}_computeIntersections(e,t,r){let a,i=this.geometry,o=this.material,s=i.index,n=i.attributes.position,l=i.attributes.uv,h=i.attributes.uv1,d=i.attributes.normal,c=i.groups,u=i.drawRange;if(s!==null)if(Array.isArray(o))for(let p=0,m=c.length;p<m;p++){let g=c[p],b=o[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(s.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,A=M;S<A;S+=3){let P=s.getX(S),O=s.getX(S+1),U=s.getX(S+2);(a=Pa(this,b,e,r,l,h,d,P,O,U))&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,u.start),m=Math.min(s.count,u.start+u.count);for(let g=p,b=m;g<b;g+=3){let v=s.getX(g),M=s.getX(g+1),S=s.getX(g+2);(a=Pa(this,o,e,r,l,h,d,v,M,S))&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(n!==void 0)if(Array.isArray(o))for(let p=0,m=c.length;p<m;p++){let g=c[p],b=o[g.materialIndex],v=Math.max(g.start,u.start),M=Math.min(n.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,A=M;S<A;S+=3){let P=S,O=S+1,U=S+2;(a=Pa(this,b,e,r,l,h,d,P,O,U))&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let p=Math.max(0,u.start),m=Math.min(n.count,u.start+u.count);for(let g=p,b=m;g<b;g+=3){let v=g,M=g+1,S=g+2;(a=Pa(this,o,e,r,l,h,d,v,M,S))&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function Pa(e,t,r,a,i,o,s,n,l,h){e.getVertexAttribute("position",n,Aa),e.getVertexAttribute("position",l,Ra),e.getVertexAttribute("position",h,ka);let d=(function(c,u,p,m,g,b,v,M){if((u.side===1?m.intersectTriangle(v,b,g,!0,M):m.intersectTriangle(g,b,v,u.side===0,M))===null)return null;Na.copy(M),Na.applyMatrix4(c.matrixWorld);let S=p.ray.origin.distanceTo(Na);return S<p.near||S>p.far?null:{distance:S,point:Na.clone(),object:c}})(e,t,r,a,Aa,Ra,ka,Ws);if(d){let c=new y;$i.getBarycoord(Ws,Aa,Ra,ka,c),i&&(e.getVertexAttribute("uv",n,La),e.getVertexAttribute("uv",l,Ca),e.getVertexAttribute("uv",h,Ia),d.uv=new K().addScaledVector(La,c.x).addScaledVector(Ca,c.y).addScaledVector(Ia,c.z)),o&&(e.getVertexAttribute("uv1",n,La),e.getVertexAttribute("uv1",l,Ca),e.getVertexAttribute("uv1",h,Ia),d.uv1=new K().addScaledVector(La,c.x).addScaledVector(Ca,c.y).addScaledVector(Ia,c.z)),s&&(e.getVertexAttribute("normal",n,Hs),e.getVertexAttribute("normal",l,zs),e.getVertexAttribute("normal",h,Gs),d.normal=new y().addScaledVector(Hs,c.x).addScaledVector(zs,c.y).addScaledVector(Gs,c.z),d.normal.dot(a.direction)>0&&d.normal.multiplyScalar(-1));let u={a:n,b:l,c:h,normal:new y,materialIndex:0};$i.getNormal(Aa,Ra,ka,u.normal),d.face=u,d.barycoord=c}return d}var Qd=new We,ec=new We,tc=new We,rc=new We,ac=new We,ic=new y,oc=new Kt,sc=new ne,nc=new qa;var lc=new ne,hc=new ne;var dc=new ne,cc=new ne;var uc=new Ar,fc=new ne,pc=new ln,mc=new Kt;var gc=new Kt,_c=new K(.5,.5),bc=new y;var vc=new ne;var xc=new y,yc=new y,wc=new ne,Mc=new qa,Sc=new Kt,Ec=new y,Tc=new y;var Ac=new y,Rc=new y;var kc=new ne,Lc=new qa,Cc=new Kt,Ic=new y;var Jl=class extends Rt{constructor(e=[],t=301,r,a,i,o,s,n,l,h){super(e,t,r,a,i,o,s,n,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var hn=class extends Rt{constructor(e,t,r=Zs,a,i,o,s=Bt,n=Bt,l,h=Js,d=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},a,i,o,s,n,h,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ql=class extends hn{constructor(e,t=Zs,r=301,a,i,o=Bt,s=Bt,n,l=Js){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,r,a,i,o,s,n,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var Dc=new y,Nc=new y,Pc=new y,Oc=new $i;function Qi(e){let t={};for(let r in e){t[r]={};for(let a in e[r]){let i=e[r][a];if(Vs(i))i.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][a]=null):t[r][a]=i.clone();else if(Array.isArray(i))if(Vs(i[0])){let o=[];for(let s=0,n=i.length;s<n;s++)o[s]=i[s].clone();t[r][a]=o}else t[r][a]=i.slice();else t[r][a]=i}}return t}function De(e){let t={};for(let r=0;r<e.length;r++){let a=Qi(e[r]);for(let i in a)t[i]=a[i]}return t}function Vs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}var qs={clone:Qi,merge:De},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oa=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=(function(t){let r=[];for(let a=0;a<t.length;a++)r.push(t[a].clone());return r})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let i=this.uniforms[a].value;i&&i.isTexture?t.uniforms[a]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[a]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[a]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[a]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[a]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[a]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[a]={type:"m4",value:i.toArray()}:t.uniforms[a]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let r in e.uniforms){let a=e.uniforms[r];switch(this.uniforms[r]={},a.type){case"t":this.uniforms[r].value=t[a.value]||null;break;case"c":this.uniforms[r].value=new fe().setHex(a.value);break;case"v2":this.uniforms[r].value=new K().fromArray(a.value);break;case"v3":this.uniforms[r].value=new y().fromArray(a.value);break;case"v4":this.uniforms[r].value=new We().fromArray(a.value);break;case"m3":this.uniforms[r].value=new V().fromArray(a.value);break;case"m4":this.uniforms[r].value=new ne().fromArray(a.value);break;default:this.uniforms[r].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};function yr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ua(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ra=class{constructor(e,t,r,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a===void 0?new t.constructor(r):a,this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,a=t[r],i=t[r-1];r:{e:{let o;t:{a:if(!(e<a)){for(let s=r+2;;){if(a===void 0){if(e<i)break a;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(i=a,a=t[++r],e<a)break e}o=t.length;break t}if(!(e>=i)){let s=t[1];e<s&&(r=2,i=s);for(let n=r-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===n)break;if(a=i,i=t[--r-1],e>=i)break e}o=r,r=0;break t}break r}for(;r<o;){let s=r+o>>>1;e<t[s]?o=s:r=s+1}if(a=t[r],(i=t[r-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,i,a)}return this.interpolate_(r,i,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,a=this.valueSize,i=e*a;for(let o=0;o!==a;++o)t[o]=r[i+o];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},r0=class extends ra{constructor(e,t,r,a){super(e,t,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,r){let a=this.parameterPositions,i=e-2,o=e+1,s=a[i],n=a[o];if(s===void 0)switch(this.getSettings_().endingStart){case 2401:i=e,s=2*t-r;break;case 2402:i=a.length-2,s=t+a[i]-a[i+1];break;default:i=e,s=r}if(n===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,n=2*r-t;break;case 2402:o=1,n=r+a[1]-a[0];break;default:o=e-1,n=t}let l=(r-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(n-r),this._offsetPrev=i*h,this._offsetNext=o*h}interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,h=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,u=this._weightNext,p=(r-t)/(a-t),m=p*p,g=m*p,b=-c*g+2*c*m-c*p,v=(1+c)*g+(-1.5-2*c)*m+(-.5+c)*p+1,M=(-1-u)*g+(1.5+u)*m+.5*p,S=u*g-u*m;for(let A=0;A!==s;++A)i[A]=b*o[h+A]+v*o[l+A]+M*o[n+A]+S*o[d+A];return i}},a0=class extends ra{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,h=(r-t)/(a-t),d=1-h;for(let c=0;c!==s;++c)i[c]=o[l+c]*d+o[n+c]*h;return i}},i0=class extends ra{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e){return this.copySampleValue_(e-1)}},o0=class extends ra{interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=e*s,l=n-s,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(r-t)/(a-t),m=1-p;for(let g=0;g!==s;++g)i[g]=o[l+g]*m+o[n+g]*p;return i}let c=s*2,u=e-1;for(let p=0;p!==s;++p){let m=o[l+p],g=o[n+p],b=u*c+p*2,v=d[b],M=d[b+1],S=e*c+p*2,A=h[S],P=h[S+1],O=n0(r,t,v,A,a);i[p]=dn(O,m,M,P,g)}return i}};function dn(e,t,r,a,i){let o=1-e;return o*o*o*t+3*o*o*e*r+3*o*e*e*a+e*e*e*i}function s0(e,t,r,a,i){let o=1-e;return 3*o*o*(r-t)+6*o*e*(a-r)+3*e*e*(i-a)}function n0(e,t,r,a,i){let o=(e-t)/(i-t);for(let s=0;s<8;s++){let n=dn(o,t,r,a,i)-e;if(Math.abs(n)<1e-10)break;let l=s0(o,t,r,a,i);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-n/l))}return o}var gt=class{constructor(e,t,r,a){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(r.interpolation=a),Ua(e.settings)&&(r.settings={inTangents:yr(e.settings.inTangents,Array),outTangents:yr(e.settings.outTangents,Array)})}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new i0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new a0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new r0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new o0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(r);return Se("KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]+=e;Ua(this.settings)&&(js(this.settings.inTangents,e),js(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,a=t.length;r!==a;++r)t[r]*=e;Ua(this.settings)&&($s(this.settings.inTangents,e),$s(this.settings.outTangents,e))}return this}trim(e,t){let r=this.times,a=r.length,i=0,o=a-1;for(;i!==a&&r[i]<e;)++i;for(;o!==-1&&r[o]>t;)--o;if(++o,i!==0||o!==a){i>=o&&(o=Math.max(o,1),i=o-1);let s=this.getValueSize();this.times=r.slice(i,o),this.values=this.values.slice(i*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,a=this.values,i=r.length;i===0&&(ce("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==i;s++){let n=r[s];if(typeof n=="number"&&isNaN(n)){ce("KeyframeTrack: Time is not a valid number.",this,s,n),e=!1;break}if(o!==null&&o>n){ce("KeyframeTrack: Out of order keys.",this,s,n,o),e=!1;break}o=n}if(a!==void 0&&ArrayBuffer.isView(a)&&!(a instanceof DataView))for(let s=0,n=a.length;s!==n;++s){let l=a[s];if(isNaN(l)){ce("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),a=this.getInterpolation()===2302,i=e.length-1,o=1;for(let s=1;s<i;++s){let n=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(a)n=!0;else{let h=s*r,d=h-r,c=h+r;for(let u=0;u!==r;++u){let p=t[h+u];if(p!==t[d+u]||p!==t[c+u]){n=!0;break}}}if(n){if(s!==o){e[o]=e[s];let h=s*r,d=o*r;for(let c=0;c!==r;++c)t[d+c]=t[h+c]}++o}}if(i>0){e[o]=e[i];for(let s=i*r,n=o*r,l=0;l!==r;++l)t[n+l]=t[s+l];++o}return o===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,o),this.values=t.slice(0,o*r)),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=new this.constructor(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ua(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function js(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]+=t}function $s(e,t){for(let r=0,a=e.length;r!==a;r+=2)e[r]*=t}gt.prototype.ValueTypeName="",gt.prototype.TimeBufferType=Float32Array,gt.prototype.ValueBufferType=Float32Array,gt.prototype.DefaultInterpolation=2301;var Qr=class extends gt{constructor(e,t,r){super(e,t,r)}};Qr.prototype.ValueTypeName="bool",Qr.prototype.ValueBufferType=Array,Qr.prototype.DefaultInterpolation=Ga,Qr.prototype.InterpolantFactoryMethodLinear=void 0,Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var l0=class extends gt{constructor(e,t,r,a){super(e,t,r,a)}};l0.prototype.ValueTypeName="color";var h0=class extends gt{constructor(e,t,r,a){super(e,t,r,a)}};h0.prototype.ValueTypeName="number";var d0=class extends ra{constructor(e,t,r,a){super(e,t,r,a)}interpolate_(e,t,r,a){let i=this.resultBuffer,o=this.sampleValues,s=this.valueSize,n=(r-t)/(a-t),l=e*s;for(let h=l+s;l!==h;l+=4)Ht.slerpFlat(i,0,o,l-s,o,l,n);return i}},Xs=class extends gt{constructor(e,t,r,a){super(e,t,r,a)}InterpolantFactoryMethodLinear(e){return new d0(this.times,this.values,this.getValueSize(),e)}};Xs.prototype.ValueTypeName="quaternion",Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends gt{constructor(e,t,r){super(e,t,r)}};ea.prototype.ValueTypeName="string",ea.prototype.ValueBufferType=Array,ea.prototype.DefaultInterpolation=Ga,ea.prototype.InterpolantFactoryMethodLinear=void 0,ea.prototype.InterpolantFactoryMethodSmooth=void 0;var c0=class extends gt{constructor(e,t,r,a){super(e,t,r,a)}};c0.prototype.ValueTypeName="vector";var Uc=new ne,Fc=new y,Bc=new y;var Fa=new y,Ba=new Ht,pt=new y,u0=class extends Va{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Ba,pt),pt.x===1&&pt.y===1&&pt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,pt.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){let a=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Fa,Ba,pt),pt.x===1&&pt.y===1&&pt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ba,pt.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Hc=new y,zc=new K,Gc=new K;var f0=class extends u0{constructor(e=-1,t=1,r=1,a=-1,i=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=i,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,i,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=i,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2,i=r-e,o=r+e,s=a+t,n=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,o=i+l*this.view.width,s-=h*this.view.offsetY,n=s-h*this.view.height}this.projectionMatrix.makeOrthographic(i,o,s,n,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var p0=RegExp("[\\[\\]\\.:\\/]","g"),eo="[^\\[\\]\\.:\\/]",m0="((?:WC+[\\/:])*)".replace("WC",eo),g0="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",eo),_0="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",eo),b0=RegExp("^"+m0+"([^\\[\\]:\\/]+)?"+g0+_0+"$"),v0=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],x0=class{constructor(e,t,r){let a=r||me.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let a=this._targetGroup.nCachedObjects_,i=r.length;a!==i;++a)r[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},me=class Mr{constructor(t,r,a){this.path=r,this.parsedPath=a||Mr.parseTrackName(r),this.node=Mr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,a){return t&&t.isAnimationObjectGroup?new Mr.Composite(t,r,a):new Mr(t,r,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p0,"")}static parseTrackName(t){let r=b0.exec(t);if(r===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let o=a.nodeName.substring(i+1);v0.indexOf(o)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=o)}if(a.propertyName===null||a.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(r);if(a!==void 0)return a}if(t.children){let a=function(o){for(let s=0;s<o.length;s++){let n=o[s];if(n.name===r||n.uuid===r)return n;let l=a(n.children);if(l)return l}return null},i=a(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)t[r++]=a[i]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)a[i]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)a[i]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let a=this.resolvedProperty;for(let i=0,o=a.length;i!==o;++i)a[i]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,a=r.objectName,i=r.propertyName,o=r.propertyIndex;if(t||(t=Mr.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(a)||Ha.includes(r.objectIndex)||Ha.includes(i)||Ha.includes(o)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(a){let h=r.objectIndex;switch(a){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(h!==void 0){if(t[h]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[i];if(s===void 0){ce("PropertyBinding: Trying to update property for track: "+r.nodeName+"."+i+" but it wasn't found.",t);return}let n=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?n=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(n=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(s[o]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][n]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=x0,me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray],me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let r=0;r<4;r++)this.elements[r]=e[r+t];return this}set(e,t,r,a){let i=this.elements;return i[0]=e,i[2]=t,i[1]=r,i[3]=a,this}};var Wc=(function(){let e=new ArrayBuffer(4),t=new Float32Array(e),r=new Uint32Array(e),a=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(a[l]=0,a[l|256]=32768,i[l]=24,i[l|256]=24):h<-14?(a[l]=1024>>-h-14,a[l|256]=1024>>-h-14|32768,i[l]=-h-1,i[l|256]=-h-1):h<=15?(a[l]=h+15<<10,a[l|256]=h+15<<10|32768,i[l]=13,i[l|256]=13):h<128?(a[l]=31744,a[l|256]=64512,i[l]=24,i[l|256]=24):(a[l]=31744,a[l|256]=64512,i[l]=13,i[l|256]=13)}let o=new Uint32Array(2048),s=new Uint32Array(64),n=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,d=0;for(;!(h&8388608);)h<<=1,d-=8388608;h&=-8388609,d+=947912704,o[l]=h|d}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(n[l]=1024);return{floatView:t,uint32View:r,baseTable:a,shiftTable:i,mantissaTable:o,exponentTable:s,offsetTable:n}})();typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`};var L={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Ys={basic:{uniforms:De([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:De([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:De([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:De([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:De([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new fe(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:De([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:De([L.points,L.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:De([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:De([L.common,L.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:De([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:De([L.sprite,L.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:De([L.common,L.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:De([L.lights,L.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};Ys.physical={uniforms:De([Ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Vc=new ne,y0=new V;y0.set(-1,0,0,0,1,0,0,0,1);var qc=new y,jc=new fe;var $c=new Rt,Xc=new hn(1,1),Yc=new Ql(1),Kc=new Dl,Zc=new Nl,Jc=new Jl;var Qc=new Float32Array(16),eu=new Float32Array(9),tu=new Float32Array(4);var ru=new V;var au=new y;var iu=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],ou=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],su=new ne,nu=new y,lu=new y;var hu=new ne,w0=new V;w0.set(-1,0,0,0,1,0,0,0,1);var du=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var qi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},M0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},S0=new f0(-1,1,1,-1,0,1),E0=new class extends Ji{constructor(){super(),this.setAttribute("position",new Xi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xi([0,2,0,0,2,0],2))}},T0=class{constructor(e){this._mesh=new ln(E0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,S0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var A0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Ks=class Yi extends M0{constructor(t,r=1,a,i){super(),this.strength=r,this.radius=a,this.threshold=i,this.resolution=t===void 0?new K(256,256):new K(t.x,t.y),this.clearColor=new fe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Ai(o,s,{type:yi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let c=new Ai(o,s,{type:yi,depthBuffer:!1});c.texture.name="UnrealBloomPass.h"+d,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);let u=new Ai(o,s,{type:yi,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),s=Math.round(s/2)}let n=A0;this.highPassUniforms=qs.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Oa({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new K(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=r,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qs.clone(qi.uniforms),this.blendMaterial=new Oa({uniforms:this.copyUniforms,vertexShader:qi.vertexShader,fragmentShader:qi.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new fe,this._oldClearAlpha=1,this._basic=new nn,this._fsQuad=new T0(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,r){let a=Math.round(t/2),i=Math.round(r/2);this.renderTargetBright.setSize(a,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(a,i),this.renderTargetsVertical[o].setSize(a,i),this.separableBlurMaterials[o].uniforms.invSize.value=new K(1/a,1/i),a=Math.round(a/2),i=Math.round(i/2)}render(t,r,a,i,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(a),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let r=[],a=t/3;for(let s=0;s<t;s++)r.push(.39894*Math.exp(-.5*s*s/(a*a))/a);let i=[],o=[];for(let s=1;s<t;s+=2){let n=r[s],l=s+1<t?r[s+1]:0,h=n+l;i.push((s*n+(s+1)*l)/h),o.push(h)}return new Oa({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new K(.5,.5)},direction:{value:new K(.5,.5)},centerWeight:{value:r[0]},gaussianOffsets:{value:i},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Oa({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ks.BlurDirectionX=new K(1,0),Ks.BlurDirectionY=new K(0,1);function q(e,t,r){let a=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(r|0,1442695041)|0;return(((a=Math.imul(a^a>>>13,1274126177))^a>>>16)>>>0)/4294967296}var R0=(e,t,r)=>Fo(e,t,r,e.rawHeight(t,r),Lt),ie=xt;function we(e,t,r,a){let i=0,o=.5,s=1;for(let n=0;n<a;n++)i+=ie(e*s,t*s,r+n*17)*o,s*=2.03,o*=.5;return i}var se=(e,t,r)=>{let a=Math.max(0,Math.min(1,(r-e)/(t-e)));return a*a*(3-2*a)},Ze=(e,t,r)=>e+(t-e)*r;var w={AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,SNOW:5,MARBLE:6,WOOD:7,GLOW:8,CRYSTAL:9,AMETHYST:10,OBSIDIAN:11,BRICK:12,GOLD:13,MOSS:14,ICE:15,LEAF:16,LEAF_PINE:17,LEAF_MAGIC:18,BARK:19,SHROOM:20,SHROOM_STEM:21,LEAF_GOLD:22,COPPER:23,ENCHANTED:24,LEAF_SNOW:25,ASH:26,LAVA:27,GRASS_LUM:28,GRASS_CRY:29,GRASS_HIGH:30,GRASS_SHADOW:31,GRASS_DREAM:32,LEAF_PINK:33,LEAF_SHADOW:34,SHROOM_RED:35,RUBY:36,CHARRED:37,VEIN:38,COAL:39,ORE_COPPER:40,ORE_IRON:41,ORE_SILVER:42,ORE_AETHER:43,GRASS_JUNGLE:44,GRASS_MARSH:45,GRASS_MYSTIC:46,GRASS_AMBER:47,MYCELIUM:48,DUNE:49,BASALT:50,CLAY:51,COBBLE:52,RUNE:53,PLANK_PINE:54,PLANK_MOON:55,PLANK_GOLD:56,PLANK_DUSK:57,PLANK_PINK:58,PLANK_CINDER:59,LEAF_JUNGLE:60,LEAF_AMBER:61,TILLED:62,TIN:63,SALT:64,ROCKSALT:65,SHELLSAND:66,CORAL_PINK:67,CORAL_ORANGE:68,CORAL_BLUE:69,GRASS_PALE:70,GRASS_JADE:71,GRASS_HEATHER:72,LICHEN:73,CRACKED:74,BARK_PAPER:75,LEAF_PALE:76,BAMBOO:77,LEAF_BAMBOO:78,PETRIFIED:79,OPAL:80,LEAF_AURORA:81,RESIN:82,PLANK_PAPER:83,PLANK_BAMBOO:84,PLANK_FIR:85,LEAF_ROWAN:86,HEATHER:87,SANDSTONE:88,SAND_BRICK:89,CUT_STONE:90,CUT_MARBLE:91,CUT_BASALT:92,CUT_OBSIDIAN:93,MOSS_BRICK:94,SALT_BRICK:95,CLAY_BRICK:96,WOOL_WHITE:97,WOOL_GREY:98,WOOL_BLACK:99,WOOL_RED:100,WOOL_ORANGE:101,WOOL_GOLD:102,WOOL_GREEN:103,WOOL_TEAL:104,WOOL_BLUE:105,WOOL_VIOLET:106,WOOL_PINK:107,WOOL_BROWN:108,TILE_WHITE:109,TILE_BLACK:110,TILE_RED:111,TILE_GOLD:112,TILE_GREEN:113,TILE_TEAL:114,TILE_BLUE:115,TILE_VIOLET:116},T={PLAIN:0,GRASS:1,LAVA:2,ROCK:3,SOFT:4,PLANK:5,BRICK:6,GEM:7,ORE:8,COBBLE:9},ha=[],R=(e,t,r,a,i,o,s,n)=>{ha.push({name:e,color:t,glow:r,kind:a,hard:i,tool:o,tier:s,drop:n})};R("Air",0,0,0,0,"none",0,""),R("Grass",6064684,0,T.GRASS,.8,"shovel",0,"dirt"),R("Dirt",7031344,0,0,.8,"shovel",0,"dirt"),R("Stone",7827819,0,T.ROCK,3.2,"pickaxe",1,"cobble"),R("Sand",14205066,0,T.SOFT,.7,"shovel",0,"sand"),R("Snow",15660283,0,T.SOFT,.5,"shovel",0,"snow"),R("Marble",15328474,0,T.ROCK,4,"pickaxe",1,"marble"),R("Oak planks",9067054,0,T.PLANK,1.6,"axe",0,"b_wood"),R("Glowstone",16762726,1.6,T.GEM,1.2,"pickaxe",0,"glowdust"),R("Crystal",4182783,.9,T.GEM,4,"pickaxe",2,"crystal_shard"),R("Amethyst",11820287,.9,T.GEM,4,"pickaxe",2,"amethyst_shard"),R("Obsidian",2761016,0,T.ROCK,9,"pickaxe",4,"obsidian"),R("Magic brick",6965894,.06,T.BRICK,4,"pickaxe",1,"b_brick"),R("Gold ore",15250236,.05,T.ORE,5,"pickaxe",3,"gold_ore"),R("Moss stone",5599279,0,T.ROCK,3,"pickaxe",1,"mossy_cobble"),R("Ice",11132149,.04,0,1.6,"pickaxe",0,"ice"),R("Leaves",4160036,0,0,.3,"sickle",0,"leaves"),R("Pine needles",2050610,0,0,.3,"sickle",0,"leaves"),R("Spirit leaves",3888568,.07,0,.3,"sickle",0,"leaves"),R("Bark",6571568,0,0,2,"axe",0,"log_oak"),R("Glowcap",4892927,.8,0,.4,"sickle",0,"glowcap"),R("Mushroom stem",13621486,.12,0,.5,"axe",0,"glowcap"),R("Golden leaves",14260770,.02,0,.3,"sickle",0,"leaves"),R("Copper block",13202250,0,0,4,"pickaxe",1,"b_copper"),R("Enchanted wood",3116928,.2,T.PLANK,2.4,"axe",0,"b_enchanted"),R("Snowy needles",13624562,.03,0,.3,"sickle",0,"leaves"),R("Ash",4011062,0,T.SOFT,.7,"shovel",0,"ash"),R("Lava",16734738,1.5,T.LAVA,12,"pickaxe",4,"ember_core"),R("Teal grass",1010288,0,T.GRASS,.8,"shovel",0,"dirt"),R("Crystal grass",8367754,0,T.GRASS,.8,"shovel",0,"dirt"),R("Golden grass",10263598,0,T.GRASS,.8,"shovel",0,"dirt"),R("Night grass",3809360,0,T.GRASS,.8,"shovel",0,"dirt"),R("Dream grass",8378024,0,T.GRASS,.8,"shovel",0,"dirt"),R("Blossom",15899336,.05,0,.3,"sickle",0,"leaves"),R("Night leaves",3806544,.02,0,.3,"sickle",0,"leaves"),R("Bloodcap",16724040,.9,0,.4,"sickle",0,"redcap"),R("Ruby",15213647,.85,T.GEM,5,"pickaxe",3,"ruby_shard"),R("Charred wood",3418150,0,0,1.4,"axe",0,"log_cinder"),R("Cave light",5626111,1.1,T.GEM,2,"pickaxe",1,"glowdust"),R("Coal seam",2828846,0,T.ORE,3.4,"pickaxe",1,"coal"),R("Copper ore",13661758,0,T.ORE,3.6,"pickaxe",1,"copper_ore"),R("Iron ore",12159594,0,T.ORE,4.6,"pickaxe",2,"iron_ore"),R("Silver ore",13227748,.02,T.ORE,5,"pickaxe",3,"silver_ore"),R("Aether ore",9399295,.7,T.ORE,8,"pickaxe",4,"aether_ore"),R("Jungle grass",3111466,0,T.GRASS,.8,"shovel",0,"dirt"),R("Marsh grass",5005888,0,T.GRASS,.8,"shovel",0,"clay"),R("Mystic grass",4884144,0,T.GRASS,.8,"shovel",0,"dirt"),R("Amber grass",11040812,0,T.GRASS,.8,"shovel",0,"dirt"),R("Mycelium",8019078,.03,T.GRASS,.8,"shovel",0,"dirt"),R("Dune sand",14722140,0,T.SOFT,.7,"shovel",0,"sand"),R("Basalt",3420474,0,T.ROCK,5,"pickaxe",2,"basalt"),R("Clay",10123880,0,T.SOFT,1,"shovel",0,"clay"),R("Cobblestone",8814716,0,T.COBBLE,3,"pickaxe",1,"cobble"),R("Runestone",5001830,.12,T.BRICK,6,"pickaxe",2,"runestone"),R("Pine planks",12160342,0,T.PLANK,1.6,"axe",0,"b_pine"),R("Moonwood planks",5530780,.05,T.PLANK,1.8,"axe",0,"b_moon"),R("Goldleaf planks",13605436,0,T.PLANK,1.6,"axe",0,"b_goldleaf"),R("Duskwood planks",4992866,0,T.PLANK,2,"axe",0,"b_dusk"),R("Blossom planks",14258856,0,T.PLANK,1.6,"axe",0,"b_blossom"),R("Cinderwood planks",3810850,.02,T.PLANK,2,"axe",0,"b_cinder"),R("Jungle leaves",2918964,0,0,.3,"sickle",0,"leaves"),R("Amber leaves",13194538,0,0,.3,"sickle",0,"leaves"),R("Tilled soil",4861984,0,T.SOFT,.8,"shovel",0,"dirt"),R("Tin ore",11055264,0,T.ORE,3.6,"pickaxe",1,"tin_ore");var ue=(e,t,...r)=>{R(...r),Object.assign(ha[ha.length-1],{feel:e,tiles:t})};ue("sand",["salt","salt"],"Salt crust",15920358,0,T.SOFT,.9,"shovel",0,"salt"),ue("gem",["gem","gem"],"Rock salt",16169126,.16,T.GEM,2.4,"pickaxe",0,"salt"),ue("sand",["sand","sand"],"Shell sand",15914174,0,T.SOFT,.7,"shovel",0,"sand"),ue("stone",["coral","coral"],"Rose coral",15760020,.05,0,1.6,"pickaxe",0,"b_coral_pink"),ue("stone",["coral","coral"],"Sun coral",16095812,.05,0,1.6,"pickaxe",0,"b_coral_orange"),ue("stone",["coral","coral"],"Tide coral",4884192,.08,0,1.6,"pickaxe",0,"b_coral_blue"),R("Silver grass",10663018,0,T.GRASS,.8,"shovel",0,"dirt"),R("Jade grass",6067270,0,T.GRASS,.8,"shovel",0,"dirt"),R("Heather moor",8149624,0,T.GRASS,.8,"shovel",0,"dirt"),R("Frost lichen",10337180,0,T.GRASS,.8,"shovel",0,"dirt"),ue("soil",["cracked","cracked"],"Cracked earth",14459e3,0,T.SOFT,1.1,"shovel",0,"clay"),ue("wood",["paper","rings"],"Paperbark",15393490,0,0,2,"axe",0,"log_paper"),R("Paperbark leaves",11716168,0,0,.3,"sickle",0,"leaves"),ue("wood",["bamboo","rings"],"Bamboo stalk",8827454,0,0,1.2,"axe",0,"log_bamboo"),R("Bamboo leaves",6076492,0,0,.3,"sickle",0,"leaves"),ue("stone",["bark","agate"],"Petrified log",11561548,0,T.ROCK,4,"pickaxe",1,"b_petrified"),ue("gem",["gem","gem"],"Opal",12382436,.45,T.GEM,4,"pickaxe",2,"opal"),R("Aurora needles",2916470,.05,0,.3,"sickle",0,"leaves"),ue("gem",["gem","gem"],"Aurora resin",7012292,1.1,T.GEM,1.4,"axe",0,"resin"),R("Paperbark planks",15129280,0,T.PLANK,1.6,"axe",0,"b_paper"),R("Bamboo planks",13022294,0,T.PLANK,1.4,"axe",0,"b_bamboo"),R("Aurora fir planks",5668988,.02,T.PLANK,1.8,"axe",0,"b_fir"),R("Rowan leaves",7309876,0,0,.3,"sickle",0,"leaves"),ue("leaf",["leaves","leaves"],"Heather bloom",12084916,.03,0,.3,"sickle",0,"heather"),ue("stone",["strata","slab"],"Sandstone",14464120,0,T.ROCK,2.6,"pickaxe",1,"b_sandstone"),ue("brick",["ashlar","slab"],"Sandstone brick",14728324,0,T.BRICK,3,"pickaxe",1,"b_sand_brick"),ue("brick",["ashlar","slab"],"Cut stone",9209988,0,T.BRICK,3.6,"pickaxe",1,"b_cut_stone"),ue("brick",["ashlar","slab"],"Cut marble",15526112,0,T.BRICK,4,"pickaxe",1,"b_cut_marble"),ue("brick",["ashlar","slab"],"Cut basalt",4473164,0,T.BRICK,5,"pickaxe",1,"b_cut_basalt"),ue("brick",["ashlar","slab"],"Cut obsidian",3352650,.02,T.BRICK,8,"pickaxe",2,"b_cut_obsidian"),ue("brick",["ashlar","slab"],"Mossy brick",7110482,0,T.BRICK,3.4,"pickaxe",1,"b_moss_brick"),ue("brick",["ashlar","slab"],"Salt brick",16046286,.05,T.BRICK,2.4,"pickaxe",1,"b_salt_brick"),ue("brick",["brick","brick"],"Clay brick",11031612,0,T.BRICK,3,"pickaxe",1,"b_clay_brick");var ho=[["white","White",15789284],["grey","Grey",9079440],["black","Black",2762798],["red","Red",12071982],["orange","Orange",14711852],["gold","Gold",15251512],["green","Green",5212726],["teal","Teal",3119762],["blue","Blue",3430064],["violet","Violet",8011956],["pink","Pink",15239340],["brown","Brown",7620908]],co=[["white","White",15262422],["black","Charcoal",3815488],["red","Red",11026478],["gold","Ochre",13144110],["green","Moss",4879424],["teal","Teal",2916222],["blue","Blue",3099796],["violet","Violet",6175372]];for(let[e,t,r]of ho)ue("cloth",["weave","weave"],`${t} wool`,r,0,T.SOFT,.5,"sickle",0,`b_wool_${e}`);for(let[e,t,r]of co)ue("brick",["tiles","tiles"],`${t} glazed tile`,r,0,T.BRICK,2.4,"pickaxe",0,`b_tile_${e}`);var rr=ha,k0=ha.length;var f={MEADOW:0,LUMINOUS:1,CRYSTAL:2,HIGHLANDS:3,SHADOW:4,EMBER:5,FROZEN:6,DREAM:7,JUNGLE:8,MARSH:9,THUNDER:10,OBSIDIAN:11,MUSHROOM:12,MYSTIC:13,REDWOOD:14,AMBER:15,DUNES:16,WETLANDS:17,KINGDOM:18,STORM:19,SALT:20,CORAL:21,PAPERBARK:22,BAMBOO:23,PETRIFIED:24,AURORA:25,HEATHER:26},D={OAK:0,GREAT_OAK:1,PINE:2,MAGIC:3,GOLDLEAF:4,GLOWCAP:5,CRYSTAL:6,AMETHYST:7,BLOSSOM:8,DUSK:9,SNOWPINE:10,CINDER:11,RUBY:12,REDCAP:13,RUIN:14,REDWOOD:15,JUNGLE:16,SHROOM_TEAL:17,SHROOM_VIOLET:18,WILLOW:19,CACTUS:20,BOULDER:21,COPPER_ROCK:22,TIN_ROCK:23,BERRY:24,LAVENDER:25,FERN:26,IRON_ROCK:27,AMBER:28,PAPERBARK:29,BAMBOO:30,PETRIFIED:31,FIR:32,SALT_SPIRE:33,CORAL_FAN:34,CORAL_TUBE:35,ROWAN:36,HEATHER:37,FROSTBERRY:38,TWIGS:39,STONES:40,TUFT:41},xe=(e,t,r,a,i,o,s,n,l,h,d,c,u,p)=>({name:e,word:t,surface:r,trees:a,open:i,fill:o,mood:s,grass:n,blades:l,temp:h,weather:d,danger:c,ruins:u,flower:p}),Oe=[xe("Enchanted Meadows","meadow",w.GRASS,[[D.OAK,78],[D.PINE,13],[D.GOLDLEAF,7],[D.MAGIC,2]],.02,.8,[16777215,0,16767872,12582733,.12,1],[1,1,1],1,18,[["rain",.25]],0,.18,[0,1,2,3,4]),xe("Luminous Forest","lumin",w.GRASS_LUM,[[D.MAGIC,100]],-.3,.8,[7310591,.22,8440063,6750176,.12,1.25],[.25,.95,1.7],1,14,[["rain",.2],["spores",.2]],1,.55,[2,3,4]),xe("Crystal Wilderness","crystal",w.GRASS_CRY,[[D.MAGIC,50],[D.OAK,40],[D.PINE,10]],.2,.8,[12165375,.18,14207231,12615935,.12,1],[.9,1.05,1.35],1,12,[["rain",.15]],1,.18,[2,3]),xe("Celestial Highlands","celest",w.GRASS_HIGH,[[D.GOLDLEAF,55],[D.PINE,45]],.2,.8,[16769192,.14,16771488,16765024,.2,.8],[1.5,1.15,.5],1,9,[["rain",.2],["storm",.1]],1,.55,[0,4]),xe("Shadow Realm","shadow",w.GRASS_SHADOW,[[D.DUSK,100]],-.3,.8,[9060304,.5,12607743,16724064,-.05,2],[.9,.35,1.6],1,8,[["spores",.3],["rain",.15]],3,.55,[5]),xe("Emberlands","ember",w.ASH,[[D.CINDER,100]],.35,.3,[16734760,.42,16744496,16732192,1.5,1.7],[.6,.35,.3],.04,44,[["ash",.45]],3,.18,[5]),xe("Frozen Kingdom","frozen",w.SNOW,[[D.SNOWPINE,100]],.02,.8,[12377343,.25,16777215,13625599,-1.7,1.3],[2,2.2,10],.12,-14,[["snow",.55]],2,.18,[4]),xe("Dreaming Isles","dream",w.GRASS_DREAM,[[D.BLOSSOM,85],[D.MAGIC,15]],.02,.8,[16756960,.24,16761072,10547455,.25,1],[1.2,1.3,1.7],1,19,[["rain",.12]],1,.3,[1,4]),xe("Ancient Jungle","jungle",w.GRASS_JUNGLE,[[D.JUNGLE,60],[D.OAK,25],[D.FERN,15]],-.45,.95,[10477728,.2,14221210,9109360,.1,1.9],[.55,1.25,.7],1,29,[["rain",.5]],2,.4,[1,0,5]),xe("Moonlit Marsh","marsh",w.GRASS_MARSH,[[D.WILLOW,70],[D.DUSK,30]],-.05,.6,[9416864,.3,12640416,10158024,.05,2.6],[.75,.85,.8],.9,15,[["rain",.45],["spores",.15]],2,.2,[3,4]),xe("Thunder Plains","thunder",w.GRASS_HIGH,[[D.OAK,40],[D.CINDER,40],[D.GOLDLEAF,20]],.42,.4,[8425664,.3,14739711,10531071,.4,1.2],[1.2,1.1,.7],1,16,[["storm",.6]],2,.25,[0,2]),xe("Obsidian Wastes","obsidian",w.BASALT,[[D.CINDER,80],[D.RUBY,20]],.45,.35,[6969984,.4,16748640,16736320,.4,1.8],[.5,.4,.6],.03,34,[["ash",.4]],4,.3,[5]),xe("Mushroom Wilderness","mushroom",w.MYCELIUM,[[D.SHROOM_TEAL,45],[D.SHROOM_VIOLET,55]],-.35,.75,[12620031,.26,14721279,8454112,.2,1.7],[.95,.75,1.25],.6,17,[["spores",.5]],2,.2,[3,5]),xe("Mystic Grasslands","mystic",w.GRASS_MYSTIC,[[D.MAGIC,45],[D.BLOSSOM,35],[D.GOLDLEAF,20]],.4,.6,[10473727,.18,16777215,10475775,.2,.9],[.5,1,1.6],1,17,[["rain",.2]],1,.3,[2,3,4]),xe("Ancient Redwoods","redwood",w.GRASS,[[D.REDWOOD,60],[D.PINE,25],[D.FERN,15]],-.35,.65,[16767152,.14,16769184,13696896,.1,1.5],[.8,.95,.8],1,13,[["rain",.35]],1,.2,[0,4]),xe("Amber Grove","amber",w.GRASS_AMBER,[[D.AMBER,65],[D.GOLDLEAF,35]],-.2,.85,[16760960,.24,16756832,16765040,-.25,1.1],[1.7,.85,.5],1,11,[["rain",.25]],1,.35,[0,5]),xe("Dune Sea","dune",w.DUNE,[[D.CACTUS,100]],.3,.4,[16765072,.3,16769184,16765072,.6,1.1],[1.6,1,.5],.03,38,[["sand",.3]],2,.4,[0]),xe("Glowing Wetlands","wetland",w.GRASS_LUM,[[D.WILLOW,55],[D.SHROOM_TEAL,45]],-.1,.55,[7391448,.26,9502704,6356944,.15,1.8],[.3,1.1,1.3],1,18,[["rain",.35],["spores",.2]],2,.2,[2,4]),xe("Forgotten Kingdom","kingdom",w.GRASS,[[D.OAK,70],[D.WILLOW,30]],.25,.7,[13687008,.2,16773312,10539263,.08,1.4],[.85,.95,.85],1,14,[["rain",.3]],3,.95,[4,3]),xe("Storm Isles","storm",w.GRASS_MYSTIC,[[D.PINE,50],[D.MAGIC,50]],.1,.7,[7375024,.32,13691135,8429823,.5,1.5],[.6,.95,1.3],1,10,[["storm",.6],["rain",.2]],3,.25,[2,4])],Zt=Oe.length,Jt=(e,t,r,...a)=>Oe.push({...xe(...a),id:a[1],from:e,share:t,...r});Jt(f.DUNES,.42,{rock:w.SANDSTONE,shore:w.SALT,patch:[w.SHELLSAND,.46],tall:1.9,loose:.22},"Mirror Salt Flats","saltflat",w.SALT,[[D.SALT_SPIRE,92],[D.CACTUS,8]],.02,.62,[16769240,.3,16773352,16761048,.35,.9],[1.6,1.2,.9],.02,33,[["sand",.12]],1,.25,[4]),Jt(f.MARSH,.4,{rock:w.CORAL_PINK,shore:w.SHELLSAND,patch:[w.SHELLSAND,.12]},"Coral Gardens","coralgarden",w.GRASS_JADE,[[D.CORAL_FAN,46],[D.CORAL_TUBE,44],[D.WILLOW,10]],-.05,.7,[16763072,.22,16769264,6353151,.1,1.1],[.5,1.15,1.2],.45,24,[["rain",.3]],1,.3,[1,4]),Jt(f.HIGHLANDS,.42,{rock:w.MARBLE},"Paperbark Vale","paperbark",w.GRASS_PALE,[[D.PAPERBARK,88],[D.GOLDLEAF,12]],-.12,.85,[16774360,.14,16775376,16773280,.18,.9],[1.35,1.2,.7],1,12,[["rain",.3]],0,.35,[4,0,2]),Jt(f.JUNGLE,.42,{rock:w.MOSS},"Bamboo Terraces","bambooland",w.GRASS_JADE,[[D.BAMBOO,84],[D.BLOSSOM,16]],-.32,.95,[13696968,.18,15794112,10551184,.12,1.6],[.6,1.25,.85],.9,22,[["rain",.4]],1,.35,[1,4]),Jt(f.OBSIDIAN,.45,{rock:w.CRACKED,shore:w.CRACKED,patch:[w.CLAY,.3],steep:5.5,tall:.5,loose:.45},"Petrified Forest","petrified",w.CRACKED,[[D.PETRIFIED,95],[D.CACTUS,5]],-.4,.85,[16756872,.3,16765088,10551264,.3,1.2],[1.4,.8,.5],.05,31,[["sand",.2]],3,.35,[0]),Jt(f.FROZEN,.42,{rock:w.STONE,shore:w.LICHEN,patch:[w.SNOW,.42],herbs:[D.FROSTBERRY,D.LAVENDER]},"Aurora Taiga","auroraland",w.LICHEN,[[D.FIR,100]],-.2,.85,[9498848,.2,13697008,6356928,-.5,1.2],[.7,1.15,1.35],.75,-6,[["snow",.35]],2,.2,[4,2]),Jt(f.THUNDER,.42,{rock:w.STONE,herbs:[D.BERRY,D.HEATHER],carpet:D.HEATHER},"Heather Moors","heathermoor",w.GRASS_HEATHER,[[D.ROWAN,80],[D.PINE,20]],.4,.4,[13154536,.24,15259903,14721279,.45,1.7],[1.25,.5,2.6],.7,10,[["rain",.35],["storm",.1]],1,.45,[3,1,4]);var to=Oe.length,Lt=e=>Oe[e]?.from??e,ja={x:0,z:52};var Ne={x:0,z:-150,r:340},L0=[f.CRYSTAL,f.EMBER,f.SHADOW,f.LUMINOUS,f.DREAM,f.FROZEN,f.HIGHLANDS],aa=[f.JUNGLE,f.MYSTIC,f.REDWOOD,f.MARSH,f.AMBER,f.MUSHROOM,f.KINGDOM,f.THUNDER,f.DUNES,f.OBSIDIAN,f.WETLANDS,f.STORM],$a=950,ro=1850,C0=e=>{let t=0;for(let r=0;r<e.length;r++)t=t*31+e.charCodeAt(r)|0;return t%100003},_n=class{name;v;seed;start;outer=aa;ring=L0;turn=-.45;bend=34;period=140;lakeZ=-205;lakeR=46;isleY=78;isleR=54;isleDX=30;peaks=1;hills=1;knoll=36;path=null;constructor(e,t=1){this.name=e,this.v=t;let r=this.seed=(function(l){let h=/^#(-?\d+)$/.exec(l);if(h)return+h[1];let d=2166136261;for(let c=0;c<l.length;c++)d=Math.imul(d^l.charCodeAt(c),16777619);return d|0})(e);if(this.start=f.MEADOW,e==="aetheria")return;let a=l=>q(l,977,r),i=Oe.findIndex((l,h)=>h<Zt&&e.toLowerCase().includes(l.word));this.start=i>=0?i:1+Math.floor(a(1)*7);let o=[0,1,2,3,4,5,6,7].filter(l=>l!==this.start);for(let l=o.length-1;l>0;l--){let h=Math.floor(a(20+l)*(l+1));[o[l],o[h]]=[o[h],o[l]]}let s=o.length>7?o.pop():f.MEADOW,n=Math.floor(a(40)*aa.length);this.outer=aa.map((l,h)=>aa[(h+n)%aa.length]).map(l=>l===this.start?s:l),this.ring=o,this.turn=a(2)*6.283,this.bend=(18+a(3)*46)*(a(4)<.5?-1:1),this.period=80+a(5)*130,this.lakeZ=-150-a(6)*170,this.lakeR=28+a(7)*44,this.isleY=56+a(8)*75,this.isleDX=(a(10)-.5)*this.lakeR,this.isleR=Math.max(24,Math.min(80,52+(a(9)-.5)*this.lakeR*1.2)),this.peaks=.45+a(11)*1.05,this.hills=.5+a(12)*1.3,this.knoll=27+a(13)*24}region(e,t){return So(this,e,t)}regionOf(e,t){let r=this.seed,a=e+we(e/170,t/170,r+40,3)*90+ie(e/9,t/9,r+41)*5,i=t+we(e/170,t/170,r+42,3)*90+ie(e/9,t/9,r+43)*5,o=Math.hypot(a-Ne.x,i-Ne.z);if(o<Ne.r)return[this.start,Math.min(1,(Ne.r-o)/110),-1];if(o>=$a&&o<ro){let u=this.outer.length,p=((Math.atan2(i-Ne.z,a-Ne.x)-this.turn)/6.283185%1+1)%1*u,m=Math.floor(p)%u,g=Math.min(p-Math.floor(p),Math.ceil(p)-p)*(o*6.283/u);return[this.outer[m],Math.min(1,(o-$a)/110,g/90,(ro-o)/110),100+p]}if(o<$a){let u=((Math.atan2(i-Ne.z,a-Ne.x)-this.turn)/6.283185%1+1)%1*7,p=Math.floor(u)%7,m=Math.min(u-Math.floor(u),Math.ceil(u)-u)*(o*.898);return[this.ring[p],Math.min(1,(o-Ne.r)/110,m/90,($a-o)/110),50+u]}let s=Math.floor(a/800),n=Math.floor(i/800),l=1e9,h=1e9,d=0,c=0;for(let u=s-1;u<=s+1;u++)for(let p=n-1;p<=n+1;p++){let m=Math.hypot(a-(u+q(u,p,r+44))*800,i-(p+q(u,p,r+45))*800);m<l?(h=l,l=m,d=Math.floor(q(u,p,r+46)*Zt),c=1e3+(u*7919+p*104729|0)):m<h&&(h=m)}return[d,Math.min(1,(h-l)/180,(o-ro)/110),c]}biome(e,t){let[r,,a]=this.region(e,t);return a===-1?r:this.grown(r,a)}grown(e,t){for(let r=Zt;r<Oe.length;r++){let a=Oe.length-to,i=r-Zt<a?to+r-Zt:r-a,o=Oe[i],s=C0(o.id??o.name),n=o.share??.3;if(o.from===e&&(t<1e3?(t+q(s,3,47))%1<n:q(t,s,this.seed+47)<n))return i}return e}locate(e){if(e===this.start)return{x:ja.x,z:ja.z};if(e>=Zt){let r=Lt(e),a=this.seed;for(let[i,o,s,n]of[[7,this.ring,700,50],[this.outer.length,this.outer,1350,100]])for(let l=0;l<i;l++)if(o[l]===r){let h=0,d=0,c=0;for(let p=1;p<40;p++)(c=this.grown(r,n+l+p/40)===e?c+1:0)>d&&(d=c,h=(p-(c-1)/2)/40);if(!d)continue;let u=this.turn+(l+h)/i*6.283185;return{x:Ne.x+Math.cos(u)*s,z:Ne.z+Math.sin(u)*s}}for(let i=3;i<40;i++)for(let o=-i;o<=i;o++)for(let s=-i;s<=i;s++)if(Math.max(Math.abs(o),Math.abs(s))===i){let n=(o+q(o,s,a+44))*800,l=(s+q(o,s,a+45))*800;if(Math.floor(q(o,s,a+46)*Zt)===r&&this.biome(n,l)===e)return{x:n,z:l}}return this.locate(r)}if(!this.ring.includes(e)){let r=this.turn+(this.outer.indexOf(e)+.5)/this.outer.length*6.283185;return{x:Ne.x+Math.cos(r)*1350,z:Ne.z+Math.sin(r)*1350}}let t=this.turn+(this.ring.indexOf(e)+.5)/7*6.283185;return{x:Ne.x+Math.cos(t)*700,z:Ne.z+Math.sin(t)*700}}valleyX(e){return this.bend*Math.sin(e/this.period)+ie(e/90,.5,this.seed+7)*22*se(0,-150,e)}lake(){return{x:this.valleyX(this.lakeZ)+8,z:this.lakeZ,r:this.lakeR}}height(e,t){return Mo(this,e,t,R0)}rawHeight(e,t){let r=this.seed,[a,i]=this.region(e,t),o=e+we(e/210,t/210,r+1,3)*70,s=t+we(e/210,t/210,r+2,3)*70,n=13+(we(o/160,s/160,r+3,5)*26+we(o/37,s/37,r+4,3)*4)*this.hills,l=Math.abs(o-this.valleyX(t)),h=se(130,520,l)*se(250,-100,t),d=se(-.08,.32,we(o/900,s/900,r+5,3)),c=se(-520,-900,t),u=se(350,900,Math.hypot(e,t+150)),p=Math.max(h,c,d*u),m=a===f.FROZEN?1+.3*i:a===f.DREAM?1-.6*i:a===f.HIGHLANDS?1+.15*i:a===f.STORM?1+.2*i:a>=f.JUNGLE?1-.55*i:1,g=n+p*((function(N,$,Z,ae){let he=0,Q=.55,Ae=1,Ue=1;for(let Xe=0;Xe<ae;Xe++){let He=1-Math.abs(ie(N*Ae,$*Ae,Z+Xe*31));He*=He*Ue,Ue=Math.min(1,He*1.6),he+=He*Q,Ae*=2.07,Q*=.5}return he})(o/330,s/330,r+6,6)*215+8)*this.peaks*m;if(a===f.HIGHLANDS){let N=Math.max(0,we(o/120,s/120,r+16,3)+.12)*110/11;g+=i*(Math.floor(N)+se(.7,1,N-Math.floor(N)))*11}else if(a===f.EMBER){let N=se(.72,1,1-Math.abs(ie(o/190,s/190,r+17)))*se(-.05,.25,ie(o/400,s/400,r+18));g+=i*(N*90-se(.82,1,N)*34)}else if(a===f.MARSH||a===f.WETLANDS)g=Ze(g,.7+we(e/22,t/22,r+60,3)*5,i*.94);else if(a===f.DUNES){let N=1-Math.abs(ie(o/58+t/160,s/120,r+61));g=Ze(g,9+N*N*17+we(e/130,t/130,r+62,2)*12,i*.92)}else if(a===f.THUNDER||a===f.KINGDOM)g=Ze(g,11+we(o/110,s/110,r+63,4)*12,i*.85);else if(a===f.OBSIDIAN){let N=5+ie(e/60,t/60,r+64)*2,$=q(Math.floor((o+Math.floor(s/N)%2*N*.5)/N),Math.floor(s/N),r+65);g=Ze(g,g*.55+Math.floor($*5)*1.6+se(.55,.9,ie(o/140,s/140,r+66)+.5)*34,i)}else a===f.MUSHROOM?g+=i*Math.max(0,ie(o/44,s/44,r+67))*22:a===f.STORM&&(g=Ze(g,-9+se(-.05,.4,we(o/120,s/120,r+68,4))*62,i*.95));let b=se(.1,.34,we(e/1400,t/1400,r+9,3))*se(700,1400,Math.hypot(e,t));if(g=Ze(g,-14+we(e/60,t/60,r+10,3)*6,b),this.v>=2){let N=we(e/2600,t/2600,r+21,3),$=se(240,640,Math.hypot(e,t)),Z=se(.03,-.13,N)*$;if(Z>0){let he=-24+we(e/340,t/340,r+22,3)*9-se(-.28,-.55,N)*24;g=Ze(g,Math.min(g,he),Z*.94)}let ae=se(.1,.3,N)*$;ae>0&&g>-2&&(g=Ze(g,Math.max(g,5.5+we(e/500,t/500,r+23,2)*3),ae*.4))}let v=se(-640,-480,t)*se(90,-10,t),M=1-se(24,150,l);g=Ze(g,4.5+we(e/45,t/45,r+11,4)*5,M*v);let S=(1-se(4,15,Math.abs(e-this.valleyX(t)+ie(t/33,2.5,r+12)*9)))*se(-900,-600,t)*se(40,-30,t);g=Ze(g,-2.6,S*(1-p*.7));let A=this.lake(),P=Math.hypot(e-A.x,t-A.z)+ie(e/18,t/18,r+13)*8;g=Ze(g,-6,1-se(A.r*.6,A.r,P));let O=e-ja.x,U=t-ja.z,oe=Math.hypot(O,U<0?U*1.7:U*.6)+ie(e/11,t/11,r+14)*4,F=this.knoll+we(e/23,t/23,r+15,3)*2.2-se(0,-20,U)*2.5;return(g=Ze(g,F,1-se(20,46,oe)))<0&&(a===f.FROZEN||a===f.EMBER)&&(g=0),g}islandsNear(e,t){let r=[this.heroIsland()],a=Math.floor(e/260),i=Math.floor(t/260);for(let o=a-3;o<=a+3;o++)for(let s=i-3;s<=i+3;s++){let n=(o+.2+.6*q(o,s,this.seed+21))*260,l=(s+.2+.6*q(o,s,this.seed+22))*260,h=Lt(this.biome(n,l)),d=h===f.DREAM?.8:h===f.HIGHLANDS?.4:.11;if(q(o,s,this.seed+20)>d||Math.hypot(n,l+150)<380)continue;let c=(h===f.DREAM?16:24)+q(o,s,this.seed+23)*(h===f.DREAM?40:55);r.push({x:n,z:l,y:80+q(o,s,this.seed+24)*125,r:c,depth:c*.95})}return r}heroIsland(){let e=this.lake();return{x:e.x+this.isleDX,y:this.isleY,z:e.z-62,r:this.isleR,depth:this.isleR*1.15}}island(e,t,r){for(let a of r){let i=e-a.x,o=t-a.z;if(Math.abs(i)>a.r*1.4||Math.abs(o)>a.r*1.4)continue;let s=a.r*(1+ie(e/21,t/21,this.seed+25)*.28),n=Math.hypot(i,o)/s;if(n>=1)continue;let l=a.y+we(e/26,t/26,this.seed+26,4)*9+2*(1-n),h=Math.max(0,ie(e/7,t/7,this.seed+27));return[a.y-2-(1-n)**1.25*a.depth*(.8+ie(e/13,t/13,this.seed+28)*.45)-h*9*(1-n),l]}return null}dg=new Map;dungeonAt(e,t){let r=`${e}:${t}`,a=this.dg.get(r);if(a===void 0){let i=this.seed+700;if(a=null,q(e,t,i)<.62){let o=Math.round((e+.25+.5*q(e,t,i+1))*460),s=Math.round((t+.25+.5*q(e,t,i+2))*460),n=this.height(o,s),l=this.height(o+66,s);if(n>5&&n<80&&l>2&&Math.abs(l-n)<14&&Math.hypot(o,s-40)>150){let h=[4,5];for(let d of[0,1,2,3,6,7,8])q(e*9+d,t,i+3)<.6&&h.push(d);a={x:o,z:s,floor:Math.min(n,l)-19,rooms:h,key:r,tier:Math.min(3,Math.floor(Math.hypot(o,s)/700))}}}this.dg.set(r,a)}return a}dungeonsNear(e,t,r=0){let a=[];for(let i=Math.floor((e-r-70)/460);i<=Math.floor((e+r+40)/460);i++)for(let o=Math.floor((t-r-40)/460);o<=Math.floor((t+r+40)/460);o++){let s=this.dungeonAt(i,o);s&&a.push(s)}return a}hall(e,t){for(let r of this.dungeonsNear(e,t)){let a=e-r.x,i=t-r.z;if(a<-30||a>70||Math.abs(i)>30)continue;let o=99,s=0,n=r.floor;for(let l of r.rooms){let h=(l%3-1)*18,d=(Math.floor(l/3)-1)*18,c=l===4?6.6:5.4,u=Math.max(Math.abs(a-h),Math.abs(i-d))-c;if(u<o&&(o=u,s=r.floor+(l===4?7:4.6)),l%3<2&&r.rooms.includes(l+1)){let p=Math.max(Math.abs(a-h-9)-5,Math.abs(i-d)-1.4);p<o&&(o=p,s=r.floor+3)}if(l<6&&r.rooms.includes(l+3)){let p=Math.max(Math.abs(i-d-9)-5,Math.abs(a-h)-1.4);p<o&&(o=p,s=r.floor+3)}}if(a>23&&a<66){let l=Math.abs(i)-1.7;if(l<o){o=l;let h=this.height(r.x+66,r.z);n=r.floor+(a-23)/43*(h+.3-r.floor),s=n+3.4}}if(o<1.3)return o<0?[n,s,w.RUNE]:[n+1e4,s,w.RUNE,n]}return null}get side(){return this.bend<0?-1:1}cavePath(){if(!this.path){let e=this.side,t=this.height(27*e,20);this.path=[[27*e,t+.6,20],[34*e,t-5,8],[46*e,-9,-8],[56*e,-15.4,-24],[78*e,-20,-74],[96*e,-27,-108]]}return this.path}spikes(e,t,r){let a=Math.floor(e/5),i=Math.floor(t/5),o=this.seed+r,s=.5+q(a,i,o+2)*1.3,n=Math.hypot(e-(a+.25+.5*q(a,i,o))*5,t-(i+.25+.5*q(a,i,o+1))*5);return n<s?q(a,i,o+3)**2*5.5*(1-n/s):0}caves(e,t,r,a=this.hall(e,t)){if(r<3)return null;let i=this.seed,o=[],s=(u,p,m=0,g=0,b=0)=>{(p=Math.min(p,r-4))-u>.9&&o.push([u,p,m,g,b])};for(let u=0;u<3;u++){if(u===2&&r<46)continue;let p=e+ie(e/23,t/23,i+80+u)*6,m=t+ie(e/23,t/23,i+83+u)*6,g=ie(p/66,m/66,i+86+u);if(Math.abs(g)>=.075)continue;let b=(2.1+Math.max(0,ie(e/41,t/41,i+89+u))*3.5)*Math.sqrt(1-(g/.075)**2),v=ie(e/75,t/75,i+92+u),M=u===0?-2+v*14:u===1?-27+v*11:r-22+v*9;s(M-b*.75,M+b)}let n=Math.floor(e/130),l=Math.floor(t/130),h=(u,p,m,g,b,v)=>{if(Math.abs(e-u)>g*1.4||Math.abs(t-p)>g*1.4)return;let M=Math.hypot(e-u,t-p)/(g*(1+ie(e/14,t/14,i+96)*.3));if(M>=1)return;let S=b*Math.sqrt(1-M*M),A=ie(e/6,t/6,i+97)*1.4;s(m-S*.7+A,m+S+A*.6,v?this.spikes(e,t,100):0,v?this.spikes(e,t,110):0,v)};for(let u=n-1;u<=n+1;u++)for(let p=l-1;p<=l+1;p++){if(q(u,p,i+93)>.55)continue;let m=q(u,p,i+99);h((u+.2+.6*q(u,p,i+94))*130,(p+.2+.6*q(u,p,i+95))*130,-34+q(u,p,i+101)*30,13+q(u,p,i+98)*26,5+q(u,p,i+102)*10,m<.4?w.CRYSTAL:m<.7?w.AMETHYST:0)}let d=this.side;if(e*d>-10&&e*d<140&&t>-160&&t<70){h(56*d,-28,-8,30,13,this.start===f.EMBER?w.RUBY:w.CRYSTAL),h(100*d,-116,-23,30,11,w.AMETHYST);let u=this.cavePath(),p=3,m=0,g=0;for(let b=0;b<u.length-1;b++){let[v,M,S]=u[b],[A,P,O]=u[b+1],U=A-v,oe=O-S,F=Math.max(0,Math.min(1,((e-v)*U+(t-S)*oe)/(U*U+oe*oe))),N=Math.hypot(e-v-U*F,t-S-oe*F)+ie(e/5,t/5,i+103)*.5;N<p&&(p=N,m=M+(P-M)*F,g=b)}if(p<3){let b=Math.sqrt(9-Math.max(0,p)**2),v=m-Math.min(b,1.6),M=m+b;if(g<3&&p<2.4)for(let S of o)S[0]<v&&S[1]>v&&(S[0]=m-1.6,S[2]=0);M>v+.9&&o.push([v,M,0,0,0])}}if(a){let u=a[0]>5e3?a[3]:a[0];for(let p=o.length-1;p>=0;p--)o[p][1]>u-1.5&&o[p][0]<a[1]+1.5&&o.splice(p,1);a[0]<5e3&&o.push([a[0],a[1],0,0,0])}if(!o.length)return null;o.sort((u,p)=>u[0]-p[0]);let c=[o[0]];for(let u=1;u<o.length;u++){let p=o[u],m=c[c.length-1];p[0]>m[1]?c.push(p):(p[1]>m[1]&&(m[1]=p[1],m[3]=p[3]),m[4]||=p[4])}return c.flat()}rock(e){return e===f.DREAM||e===f.HIGHLANDS||e===f.KINGDOM?w.MARBLE:e===f.SHADOW?w.OBSIDIAN:e===f.OBSIDIAN||e===f.STORM?w.BASALT:e===f.DUNES?w.DUNE:e===f.JUNGLE?w.MOSS:w.STONE}surfaceMat(e,t,r,a){let i=Bo(this,e,t,Lt)||oi(this,e,t,r,a);if(i)return i;let o=ie(e/9,t/9,this.seed+30),s=this.biome(e,t),n=Lt(s),l=Oe[s];if(l.from!==void 0&&s<to&&r<104+o*14)return r<.7+o*.5?n===f.FROZEN&&r<.3?w.ICE:l.shore??w.SAND:a>1.35+o*.3?l.rock??w.STONE:l.patch&&ie(e/17,t/17,this.seed+34)>l.patch[1]?l.patch[0]:l.surface;if(n===f.FROZEN)return r<.3?w.ICE:a>1.6+o*.3?o>.1?w.ICE:w.STONE:w.SNOW;if(n===f.EMBER)return r<=0?w.LAVA:a>1.3+o*.3||ie(e/23,t/23,this.seed+31)>.42?w.OBSIDIAN:w.ASH;if(n===f.MARSH||n===f.WETLANDS){if(r<.35+o*.3)return w.CLAY}else if(r<.9+o*.5)return w.SAND;return n===f.OBSIDIAN&&ie(e/14,t/14,this.seed+33)>.5?w.OBSIDIAN:r>108+o*16-se(-500,-1200,t)*50?a>2.4?w.STONE:w.SNOW:a>1.35+o*.3?this.rock(n):r>88+o*14?o>0?w.STONE:w.MOSS:Oe[s].surface}column(e,t,r,a=1){let i=this.height(e,t),o=Math.max(1,a),s=(Math.abs(this.height(e+o,t)-i)+Math.abs(this.height(e,t+o)-i))/o,n=this.island(e,t,r),l=this.hall(e,t);return{x:e,z:t,bio:this.biome(e,t),seed:this.seed,wall:l?[(l[0]>5e3?l[3]:l[0])-1.2,l[1]+1.2,l[2]]:null,h:i,surf:this.surfaceMat(e,t,i,s),steep:s>1.35,it:n?n[1]:0,ib:n?n[0]:0,cave:this.caves(e,t,i,l),vein:ie(e/7,t/7,this.seed+32)}}};var Ja=new Map,ct=["common","common","uncommon","uncommon","rare","epic","legendary"];function W(e,t,r,a,i,o={}){if(Ja.has(e))throw Error("duplicate item "+e);let s={id:e,name:t,cat:r,desc:a,icon:i,rarity:"common",stack:r==="tool"||r==="weapon"||r==="armor"?1:99,weight:.2,...o};return Ja.set(e,s),s}var ar=[["oak","Oak",9067054,4862756,w.WOOD,"b_wood"],["pine","Pine",12160342,5917242,w.PLANK_PINE,"b_pine"],["moon","Moonwood",5530780,2764880,w.PLANK_MOON,"b_moon"],["goldleaf","Goldleaf",13605436,6965796,w.PLANK_GOLD,"b_goldleaf"],["dusk","Duskwood",4992866,2364980,w.PLANK_DUSK,"b_dusk"],["blossom","Blossom",14258856,8014418,w.PLANK_PINK,"b_blossom"],["cinder","Cinderwood",3810850,1708562,w.PLANK_CINDER,"b_cinder"],["paper","Paperbark",15129280,15525076,w.PLANK_PAPER,"b_paper"],["bamboo","Bamboo",13022294,8827454,w.PLANK_BAMBOO,"b_bamboo"],["fir","Aurora fir",5668988,3029560,w.PLANK_FIR,"b_fir"]];for(let[e,t,r,a]of ar)W(`log_${e}`,`${t} log`,"resource",`Felled ${t.toLowerCase()}. Saw it into planks, or burn it.`,{shape:"log",a,b:r},{fuel:e==="cinder"?24:14,weight:1.5});var E=(e,t,r,a,i,o={})=>{let{b:s,c:n,g:l,...h}=o;return W(e,t,"resource",i,{shape:r,a,b:s,c:n,g:l},h)};E("stick","Stick","stick",9067060,"The start of every handle.",{fuel:3,weight:.1}),E("fiber","Plant fiber","fiber",13154440,"Twist it into rope, or stuff a mattress with it.",{b:6986298}),E("leaves","Leaves","leaf",5937716,"Bedding, thatch and compost.",{fuel:2,b:10143824}),E("salt","Salt","pile",16183532,"Keeps meat for a journey. Beasts will cross a valley for it.",{b:16173242}),E("opal","Opal","crystal",12382436,"A tree, once. It never settles on a colour.",{b:16756944,g:.5,rarity:"rare",resonance:1}),E("resin","Aurora resin","orb",7012292,"Bled from the fir on the coldest nights. It still has the sky in it.",{b:2787960,g:.9,fuel:10}),E("heather","Heather","herb",12084916,"Tough, sweet and loud with bees.",{b:5929530}),E("quill","Quill","fang",2892832,"Hollow, barbed and very sharp. Good for points and for pens.",{b:16182488}),E("glasswing","Glasswing","feather",13169919,"Clear as a window and light as nothing.",{b:6344928,g:.4,rarity:"uncommon"}),E("beeswax","Beeswax","pile",15251536,"Burns clean, and keeps the wet out of anything.",{b:16046224,fuel:6}),E("flint","Flint","shard",5921378,"Knaps to an edge and strikes a spark."),E("cobble","Stone","ore",8814716,"Broken rock, ready to be stacked or shaped.",{b:10130574,weight:1,block:w.COBBLE}),E("mossy_cobble","Mossy stone","ore",7109202,"It has been here longer than you.",{b:9085002,weight:1,block:w.MOSS}),E("marble","Rough marble","ore",14736596,"Pale stone from the high places.",{b:16052458,weight:1,block:w.MARBLE}),E("basalt","Basalt","ore",3815234,"Cooled into columns.",{b:5130840,weight:1,block:w.BASALT}),E("obsidian","Obsidian","ore",1972264,"Glass from the deep fire.",{b:5786232,weight:1,block:w.OBSIDIAN,rarity:"uncommon"}),E("runestone","Runestone","ore",5001830,"Someone carved this and meant it.",{b:5294312,g:1,weight:1,block:w.RUNE,rarity:"uncommon",resonance:1}),E("dirt","Soil","pile",7031344,"Honest ground.",{block:w.DIRT}),E("sand","Sand","pile",14205066,"Melts to glass in a furnace.",{block:w.SAND}),E("snow","Snow","pile",15660283,"Cools you, and melts to water over a fire.",{block:w.SNOW}),E("ash","Ash","pile",5063750,"Good for soap, mortar and crops.",{block:w.ASH}),E("clay","Clay","pile",10123880,"Fire it into brick.",{block:w.CLAY}),E("ice","Ice","crystal",12577018,"It would rather be water.",{block:w.ICE,g:.3}),E("coal","Coal","ore",2762798,"Burns long and hot.",{b:4604492,fuel:60});for(let[e,t,r,a,i]of[["copper","Copper",13661758,15769696,0],["tin","Tin",11055264,13686984,0],["iron","Iron",12159594,14200976,1],["silver","Silver",13227748,16777215,2],["gold","Gold",15250236,16769152,2],["aether","Aether",9399295,13672703,5]])E(`${e}_ore`,`${t} ore`,"ore",5591130,`Smelt it to a ${t.toLowerCase()} ingot.`,{b:a,g:e==="aether"?1:.15,rarity:ct[i],weight:1.2}),E(`${e}_ingot`,`${t} ingot`,"ingot",e==="iron"?10658986:r,`Refined ${t.toLowerCase()}, ready for the anvil.`,{g:e==="aether"?.7:0,rarity:ct[i],weight:1,resonance:e==="aether"?3:+(e==="silver")});E("bronze_ingot","Bronze ingot","ingot",12092476,"Copper and tin, stronger together.",{weight:1}),E("steel_ingot","Steel ingot","ingot",9083048,"Iron that has been through more fire.",{weight:1,rarity:"uncommon"}),E("crystal_shard","Crystal shard","crystal",4182783,"Hums when you stop listening for it.",{g:1,rarity:"uncommon",resonance:1}),E("amethyst_shard","Amethyst shard","crystal",11029759,"Dream-coloured, warm at the core.",{g:1,rarity:"uncommon",resonance:1}),E("ruby_shard","Ruby shard","crystal",15213647,"Holds heat like a grudge.",{g:1,rarity:"rare",resonance:1}),E("ember_core","Ember core","orb",16742938,"A coal that has never gone out.",{g:1.2,rarity:"rare",fuel:400,resonance:2}),E("frost_core","Frost core","orb",6342911,"Your breath shows when you hold it.",{g:1.2,rarity:"rare",resonance:2}),E("ember_dust","Ember dust","pile",16747066,"Still drifting upward.",{g:.8,fuel:20}),E("glowdust","Glowdust","pile",16767104,"Bottled daylight, more or less.",{g:1}),E("aether_dust","Aether dust","pile",11047167,"The world leaks a little.",{g:1,rarity:"uncommon",resonance:1}),E("void_shard","Void shard","crystal",5909130,"Light bends round the edges.",{g:.6,rarity:"epic",resonance:2}),E("spirit_essence","Spirit essence","orb",5304536,"It remembers being someone.",{g:1,rarity:"rare",resonance:2}),E("glass","Glass","pane",13167860,"Sand with better manners.",{b:16777215}),E("brick_clay","Fired brick","ingot",11558986,"Stacks neatly, holds heat."),E("charcoal","Charcoal","ore",3682350,"Wood, minus the wood.",{fuel:45}),E("rope","Rope","rope",12095578,"Three strands of fiber, twisted."),E("cloth","Cloth","cloth",14208184,"Woven fiber."),E("silk","Raw silk","fiber",15262964,"Lighter than it has any right to be.",{rarity:"uncommon"}),E("silkcloth","Silk cloth","cloth",12095712,"Holds an enchantment well.",{rarity:"uncommon"}),E("wool","Wool","pile",15788252,"Warm even when wet."),E("hide","Raw hide","leather",11041364,"Tan it into leather."),E("leather","Leather","leather",9062948,"Supple and tough."),E("pelt","Pelt","leather",12098168,"Warm. Someone else thought so too.",{b:15259840}),E("scaled_hide","Scaled hide","leather",4880986,"Turns a blade.",{rarity:"uncommon"}),E("drake_scale","Drake scale","shard",4863032,"Hot on the inside.",{rarity:"rare",b:16742938}),E("chitin","Chitin","shard",6978138,"Light armour, already made."),E("bone","Bone","bone",15260868,"Grind it, carve it, or worry about it."),E("fang","Fang","fang",15788240,"It has done this before."),E("claw","Claw","fang",4866120,"Curved for a reason."),E("tusk","Tusk","fang",14733224,"Good ivory for grips."),E("horn","Horn","fang",9073752,"Blow it, or build a bow from it."),E("antler","Antler","antler",14207136,"Shed, or taken."),E("prism_antler","Prism antler","antler",8444159,"Rings when tapped.",{g:1,rarity:"rare",resonance:2}),E("shell","Shell","shell",8036480,"Somebody lived here."),E("membrane","Manta membrane","cloth",6328544,"Catches the wind by itself.",{rarity:"uncommon",g:.2}),E("storm_feather","Storm feather","feather",5925600,"Your hair stands up near it.",{g:.6,rarity:"rare"}),E("feather","Feather","feather",15261904,"Makes an arrow fly true."),E("moth_dust","Moth dust","pile",13672703,"One pinch and the night looks closer.",{g:.6}),E("slime","Glow slime","orb",8450224,"Sticky. Very.",{g:.5}),E("venom","Venom","vial",9494592,"Keep it off your hands.",{g:.4}),E("thorn","Briar thorn","fang",11557434,"Long as a finger."),E("spore_sac","Spore sac","orb",11563216,"Do not squeeze.",{g:.4}),E("heartwood","Heartwood","log",8010276,"The part of the tree that was thinking.",{b:16751184,rarity:"uncommon",resonance:1}),E("moss","Moss","leaf",6982188,"Soft, and it holds water.",{b:10532936}),E("lantern_bulb","Lantern bulb","orb",16773248,"Still lit.",{g:1.2}),E("deep_pearl","Deep pearl","orb",14217456,"Pressure and patience.",{g:.5,rarity:"epic",resonance:2}),E("gear","Bronze gear","gear",12092476,"One tooth at a time."),E("spring","Spring","rope",9083048,"Pushes back."),E("nails","Nails","nails",9079442,"What holds a house up."),E("aether_cell","Aether cell","cell",4886783,"A caged piece of sky. Runs machines.",{g:1.2,rarity:"rare",resonance:2}),E("lens","Crystal lens","pane",7395583,"Bends light and other things.",{b:12092476,g:.3}),E("parchment","Parchment","cloth",15259824,"Waiting for something worth writing."),E("golem_heart","Golem heart","orb",4253951,"It is still keeping time.",{g:1.2,rarity:"epic",resonance:3}),E("forge_heart","Forgeborn heart","orb",16734736,"Kaldrath's last coal.",{g:1.6,rarity:"legendary",fuel:5e3,resonance:4}),E("sentinel_core","Sentinel core","cell",6353151,"The count, at last, has stopped.",{g:1.6,rarity:"legendary",resonance:4}),E("wyrm_pearl","Skywyrm pearl","orb",8431871,"A whole storm, asleep.",{g:1.6,rarity:"legendary",resonance:4}),E("spore_crown","Spore crown","orb",13656319,"It would like to be planted.",{g:1.4,rarity:"legendary",resonance:4}),E("flower","Wildflowers","herb",16747200,"For dye, for bees, for someone.",{b:4885040}),E("lavender","Dreamlavender","herb",10514687,"Calms the hands. Brews well.",{b:4880954}),E("waterskin","Fresh water","vial",6338800,"Boiled and safe.",{g:.1});for(let[e,t]of[["red",13122106],["blue",3824328],["violet",8010432],["gold",14725184],["white",16052456],["black",2762798],["green",5212726],["teal",3119762],["orange",14711852],["pink",15239340]])E(`dye_${e}`,`${e[0].toUpperCase()+e.slice(1)} dye`,"vial",t,"For wool, glazed tile, banners, rugs and roofs.");var I0=[{id:"wheat",name:"Wheat",seed:"seeds_wheat",yields:"wheat",min:2,max:4,days:.8,color:8036416,ripe:14727248},{id:"sunroot",name:"Sunroot",seed:"seeds_sunroot",yields:"sunroot",min:2,max:3,days:.7,color:5937722,ripe:16751152},{id:"moonmelon",name:"Moonmelon",seed:"seeds_moonmelon",yields:"moonmelon",min:1,max:2,days:1.5,color:4885098,ripe:7385343,glow:.4},{id:"flax",name:"Flax",seed:"seeds_flax",yields:"fiber",min:3,max:6,days:.6,color:6987850,ripe:8429808},{id:"emberpepper",name:"Ember pepper",seed:"seeds_emberpepper",yields:"emberpepper",min:2,max:3,days:1,color:5929520,ripe:16730656,glow:.4},{id:"glowcap",name:"Glowcap",seed:"spores_glowcap",yields:"glowcap",min:2,max:4,days:.9,color:3828362,ripe:4892927,glow:.7},{id:"aetherfruit",name:"Aether fruit",seed:"seeds_aether",yields:"aether_fruit",min:1,max:1,days:2.5,color:5917338,ripe:10506495,glow:1}];for(let e of I0)W(e.seed,e.id==="glowcap"?"Glowcap spores":`${e.name} seeds`,"resource",`Plant in tilled soil. Ripe in about ${e.days} days if watered.`,{shape:"seeds",a:e.ripe,g:e.glow},{seed:e.id,weight:.05,rarity:e.id==="aetherfruit"?"epic":"common"});var J=(e,t,r,a,i,o,s={},n={})=>{let{b:l,g:h,...d}=n;return W(e,t,"food",o,{shape:r,a,b:l,g:h},{food:{hunger:i,...s},stack:40,...d})};J("berries","Red berries","berries",13119546,8,"Tart, and they stain."),J("glowcap","Glowcap","mushroom",4892927,7,"Tastes faintly of static. Lights the way.",{buff:"nightsight",time:20},{g:.8}),J("redcap","Bloodcap","mushroom",14168128,5,"Better in a potion than in you.",{heal:-6},{g:.2}),J("wheat","Wheat","herb",14727248,3,"Mill it for bread.",{},{b:12095552}),J("sunroot","Sunroot","root",16751152,12,"Sweet and crisp.",{stamina:10}),J("moonmelon","Moonmelon","fruit",7385343,16,"Cool all the way through.",{cool:12},{g:.4}),J("emberpepper","Ember pepper","root",16730656,6,"Warms you for longer than you would like.",{cool:-14},{g:.3}),J("aether_fruit","Aether fruit","fruit",10113279,20,"One bite and the wells feel nearer.",{heal:20,buff:"aether",time:60},{g:1,rarity:"epic",resonance:2}),J("honeycomb","Honeycomb","pane",15773744,14,"Worth the stings.",{heal:6},{b:16767088}),J("raw_meat","Raw meat","steak",12601930,8,"Please cook this.",{raw:!0}),J("raw_fish","Raw fish","fish",9089224,7,"Fresh, at least.",{raw:!0}),J("cooked_meat","Grilled steak","steak",8010270,34,"Seared over real fire.",{heal:5}),J("cooked_fish","Grilled fish","fish",13668432,28,"Crisp skin.",{heal:5}),J("bread","Bread","bread",13142600,30,"The reason people settled down."),J("roast_root","Roast sunroot","root",12083228,24,"Caramel at the edges.",{stamina:25}),J("mushroom_soup","Glowcap soup","bowl",4886736,36,"Blue, warm, and better than it looks.",{heal:8,buff:"nightsight",time:180},{g:.3}),J("crab_meat","Raw crab","steak",15771792,7,"Still in a temper.",{raw:!0}),J("cooked_crab","Roast crab","steak",15233082,32,"Crack it on a rock.",{heal:8}),J("crab_bisque","Crab bisque","bowl",15239768,56,"You could breathe the sea after this. In fact, you can.",{heal:14,buff:"gills",time:200}),J("jerky","Salted jerky","steak",6958622,30,"Tough, and so are you.",{stamina:60}),J("salt_fish","Salt fish","fish",14208184,26,"Sailors swear by it, and at it.",{heal:4,buff:"stone",time:60}),J("frostberry","Frostberries","berries",5933800,7,"Each one is a small cold day.",{buff:"cool",time:60},{g:.3}),J("bamboo_shoot","Bamboo shoot","root",14211216,8,"Crunchy. Better in a pot."),J("bamboo_bowl","Terrace bowl","bowl",9484368,48,"Shoots, fish and steam.",{heal:10,buff:"swift",time:180}),J("heather_tea","Heather tea","bowl",13144264,10,"The wind stops for a moment.",{heal:12,buff:"regen",time:90,stamina:30}),J("frost_tart","Frostberry tart","pie",6986480,44,"For crossing the dunes at noon.",{heal:10,buff:"cool",time:420},{g:.2}),J("hearty_stew","Hearty stew","bowl",11558960,60,"Everything in the pack, and it worked.",{heal:15,buff:"regen",time:120}),J("berry_pie","Berry pie","pie",13126234,46,"Somebody will want a slice.",{heal:10,buff:"swift",time:120}),J("fish_chowder","Fish chowder","bowl",15260864,52,"Keeps the cold out.",{heal:12,buff:"warm",time:240}),J("ember_curry","Ember curry","bowl",15227420,50,"The Frozen Kingdom hates this one trick.",{buff:"warm",time:420,heal:8},{g:.2}),J("moon_sorbet","Moon sorbet","bowl",9488639,26,"Carries a winter in a cup.",{buff:"cool",time:420},{g:.2}),J("hunters_feast","Hunter's feast","steak",9058842,90,"Eat this before you wake a boss.",{heal:30,buff:"might",time:300},{rarity:"rare"}),J("trail_mix","Trail mix","pile",11565626,22,"Eaten on the move.",{stamina:40}),J("honey_cake","Honey cake","bread",15775824,44,"Bears can smell it.",{heal:10,buff:"regen",time:90}),J("aether_tart","Aether tart","pie",10510591,50,"Tastes like remembering a dream.",{heal:40,buff:"aether",time:300},{g:.6,rarity:"epic"});var ao={regen:{name:"Mending",color:16738954,desc:"health returns"},swift:{name:"Swiftness",color:8450208,desc:"move faster"},might:{name:"Might",color:16751168,desc:"hit harder"},warm:{name:"Warmth",color:16756816,desc:"shrug off cold"},cool:{name:"Coolness",color:8442111,desc:"shrug off heat"},nightsight:{name:"Night sight",color:9482495,desc:"see in the dark"},stone:{name:"Stoneskin",color:11577496,desc:"take less harm"},aether:{name:"Attunement",color:11567359,desc:"aether returns faster"},gills:{name:"Gills",color:4251856,desc:"breathe water"},feather:{name:"Featherfall",color:15790335,desc:"fall softly"},miner:{name:"Quarryman",color:14200928,desc:"mine faster"}};W("potion_health","Healing draught","potion","Restores 55 health.",{shape:"potion",a:14692424,g:.6},{food:{hunger:0,heal:55},stack:10}),W("potion_greater","Greater healing draught","potion","Restores 120 health.",{shape:"potion",a:16734858,g:.9},{food:{hunger:0,heal:120},stack:10,rarity:"rare"}),W("potion_aether","Aether draught","potion","Refills your aether.",{shape:"potion",a:9064703,g:1},{food:{hunger:0,buff:"aetherfill",time:1},stack:10}),W("antidote","Antidote","potion","Clears poison, burning and chill.",{shape:"potion",a:9494624,g:.4},{food:{hunger:0,buff:"cleanse",time:1},stack:10});for(let[e,t]of[["swift",180],["might",180],["warm",480],["cool",480],["nightsight",420],["stone",150],["gills",300],["feather",240],["miner",300],["regen",60]])W(`potion_${e}`,`Potion of ${ao[e].name.toLowerCase()}`,"potion",`For ${Math.round(t/60)} minutes you ${ao[e].desc}.`,{shape:"potion",a:ao[e].color,g:.6},{food:{hunger:0,buff:e,time:t},stack:10,rarity:"uncommon"});var uo=[{id:"flint",name:"Flint",lvl:1,speed:1.7,dur:70,dmg:6,a:9079440,b:9067060,g:0,mat:"flint",handle:"stick",trait:"simple",element:"physical",station:"hand",note:"Bound with fiber. It will do."},{id:"copper",name:"Copper",lvl:2,speed:2.5,dur:160,dmg:9,a:14187076,b:6961708,g:0,mat:"copper_ingot",handle:"stick",trait:"quick",element:"physical",station:"anvil",note:"Light in the hand: swings a tenth faster."},{id:"bronze",name:"Bronze",lvl:2,speed:2.7,dur:340,dmg:11,a:12619840,b:5913124,g:0,mat:"bronze_ingot",handle:"stick",trait:"lasting",element:"physical",station:"anvil",note:"Lasts twice as long as copper."},{id:"iron",name:"Iron",lvl:3,speed:3.6,dur:420,dmg:15,a:10528948,b:4863016,g:0,mat:"iron_ingot",handle:"leather",trait:"steady",element:"physical",station:"anvil",note:"Dependable. Opens silver, gold and ruby."},{id:"steel",name:"Steel",lvl:4,speed:4.4,dur:760,dmg:19,a:8162464,b:2894390,g:0,mat:"steel_ingot",handle:"leather",trait:"keen",element:"physical",station:"anvil",note:"Keener edge: more critical strikes."},{id:"crystal",name:"Crystal",lvl:4,speed:5.6,dur:520,dmg:21,a:4897023,b:4864634,g:.7,mat:"crystal_shard",handle:"silver_ingot",trait:"resonant",element:"frost",station:"forge",note:"Bites one size wider, and chills what it hits."},{id:"ember",name:"Emberforged",lvl:5,speed:6,dur:900,dmg:25,a:16738848,b:2760228,g:.8,mat:"ember_core",handle:"steel_ingot",trait:"searing",element:"fire",station:"forge",note:"Smelts ore and sears meat as it takes them."},{id:"aether",name:"Aetherwrought",lvl:6,speed:8,dur:1800,dmg:32,a:11559167,b:14196800,g:.9,mat:"aether_ingot",handle:"gold_ingot",trait:"bountiful",element:"arcane",station:"altar",note:"Now and then the world gives you double."}],oo=[["axe","axe","Fells trees.",3,2],["pickaxe","pickaxe","Breaks stone and ore.",3,2],["shovel","shovel","Digs soil, sand and snow fast.",2,2],["hoe","hoe","Use it on open ground to make farmland.",2,2],["hammer","hammer","Repairs and takes down buildings, opens your building plans, and speeds up work at a bench or anvil while you carry it.",4,2],["saw","saw","Fells trees with no wasted timber.",3,1],["sickle","sickle","Reaps crops, fiber and leaves in a sweep.",2,1],["knife","knife","Cuts half as much again from plants, and more hide and meat from what you hunt.",2,1]];for(let e of uo)for(let[t,r,a,,]of oo)(t!=="saw"||e.id!=="flint")&&W(`${e.id}_${t}`,`${e.id==="flint"?"Primitive":e.name} ${r}`,"tool",`${a} ${e.note}`,{shape:t,a:e.a,b:e.b,tier:e.lvl,g:e.g},{rarity:ct[e.lvl],durability:Math.round(e.dur*(t==="hammer"?1.4:1)),weight:2,trait:e.trait,tool:{kind:t,tier:e.lvl,speed:e.speed*(e.trait==="quick"?1.1:1)*(t==="hammer"?.55:1),bite:(t==="hammer"?2:1)+ +(e.trait==="resonant")},weapon:{type:t,dmg:e.dmg*(t==="axe"?.85:t==="hammer"?1:.6),rate:t==="hammer"?.9:t==="knife"?2.4:1.3,reach:t==="knife"?2.2:2.6,stamina:t==="knife"?4:6,element:e.element,crit:t==="knife"?.15:.05}});xs(W),ps(W),W("wood_rod","Willow rod","tool","Use it to hang it in your harbour book, where rods never wear out. Then it is yours to fish with.",{shape:"rod",a:9067060},{durability:60,tool:{kind:"rod",tier:1,speed:1,bite:1}}),W("bronze_rod","Geared rod","tool","Use it to hang it in your harbour book. Quicker bites and a firmer hand.",{shape:"rod",a:5913124,b:12619840},{durability:220,tool:{kind:"rod",tier:2,speed:1.6,bite:1},rarity:"uncommon"}),W("crystal_rod","Glimmer rod","tool","Use it to hang it in your harbour book. Rare fish come to look at it.",{shape:"rod",a:4864634,b:6344959,g:.8},{durability:600,tool:{kind:"rod",tier:4,speed:2.4,bite:1},rarity:"rare"}),W("drill_bronze","Hand drill","tool","Bores a wide hole through stone. Eats coal as it goes.",{shape:"drill",a:12619840,b:9083048},{durability:900,weight:6,tool:{kind:"drill",tier:3,speed:4.5,bite:2},rarity:"uncommon",trait:"fuelled"}),W("drill_aether","Aether drill","tool","Bores through anything. Drinks your aether.",{shape:"drill",a:14196800,b:11559167,g:.8},{durability:3e3,weight:6,tool:{kind:"drill",tier:6,speed:9,bite:3},rarity:"legendary",trait:"aetheric"}),W("chisel","Sculptor's chisel","tool","Takes or sets a single quarter-metre block. For fine work.",{shape:"chisel",a:10528948,b:9067060},{durability:1200,tool:{kind:"pickaxe",tier:2,speed:6,bite:0}});var bn=[["sword","sword","Balanced, quick to recover.",1,1.6,2.9,7,.08,{sweep:.7,block:.4}],["dagger","dagger","Fast, and it finds the gaps.",.62,2.7,2.2,4,.28,{}],["spear","spear","Keeps teeth at a distance.",.95,1.35,4.1,7,.1,{block:.2}],["battleaxe","battleaxe","Wide, heavy swings.",1.45,.95,3.1,12,.08,{sweep:1.3}],["maul","maul","Staggers what it does not flatten.",1.7,.72,2.9,15,.05,{sweep:.9}],["glaive","glaive","Reach and sweep together.",1.15,1.1,3.9,10,.08,{sweep:1.2,block:.25}],["bow","bow","Hold to draw. Needs arrows.",1.25,1.1,60,6,.12,{ranged:"arrow"}],["crossbow","crossbow","Slow to load, hard to stop. Needs bolts.",2.1,.55,75,5,.15,{ranged:"bolt"}],["throwing","throwing knives","Thrown, then gone.",.9,2,30,4,.18,{ranged:"throw"}]];for(let e of uo)for(let[t,r,a,i,o,s,n,l,h]of bn){let d=t==="throwing";(e.id!=="flint"||t!=="crossbow"&&t!=="glaive"&&t!=="maul")&&W(`${e.id}_${t}`,`${e.name} ${r}`,"weapon",`${a}${e.element==="physical"?"":` Deals ${e.element} damage.`} ${e.note}`,{shape:t,a:e.a,b:e.b,tier:e.lvl,g:e.g},{rarity:ct[e.lvl],durability:d?void 0:e.dur,stack:d?60:1,weight:d?.1:2.5,trait:e.trait,weapon:{type:t,dmg:Math.round(e.dmg*i*10)/10,rate:o*(e.trait==="quick"?1.1:1),reach:s,stamina:n,element:e.element,crit:l+(e.trait==="keen"?.1:0),...h}})}for(let[e,t,r,a,i,o]of[["arrow","Arrow",11579576,4,"physical",0],["fire_arrow","Ember arrow",16742954,7,"fire",2],["frost_arrow","Rime arrow",6344959,7,"frost",2],["storm_arrow","Storm arrow",9478399,10,"storm",4],["venom_arrow","Venom arrow",9494592,6,"nature",2],["void_arrow","Void arrow",9453792,14,"void",5],["bolt","Bolt",9083048,6,"physical",0],["crystal_bolt","Crystal bolt",5294335,13,"crystal",4],["quill_arrow","Quill arrow",16182488,9,"physical",1],["aurora_arrow","Aurora arrow",7012292,12,"arcane",3]])W(e,t,"ammo",`Adds ${a} ${i} damage to a shot.`,{shape:"arrow",a:r,g:i==="physical"?0:.8},{rarity:ct[o],ammo:{dmg:a,element:i},weight:.05});var Qa=[{id:"firebolt",name:"Firebolt",school:"Flame",element:"fire",cost:9,cool:.45,dmg:18,kind:"bolt",color:16742954,desc:"A quick bolt that sets things burning."},{id:"inferno",name:"Inferno ring",school:"Flame",element:"fire",cost:30,cool:5,dmg:34,kind:"nova",color:16732176,desc:"Fire rolls out from you in a ring."},{id:"icelance",name:"Ice lance",school:"Frost",element:"frost",cost:11,cool:.7,dmg:21,kind:"bolt",color:7395583,desc:"Slows what it strikes."},{id:"icewall",name:"Ice wall",school:"Frost",element:"frost",cost:24,cool:4,dmg:0,kind:"wall",color:10545407,desc:"Raises a wall of real ice where you look."},{id:"chainlight",name:"Chain lightning",school:"Storm",element:"storm",cost:18,cool:1.2,dmg:24,kind:"chain",color:10531071,desc:"Leaps between up to four enemies."},{id:"thornfield",name:"Thornfield",school:"Nature",element:"nature",cost:22,cool:4,dmg:9,kind:"field",color:9494592,desc:"Brambles hold and cut anything inside."},{id:"mend",name:"Mend",school:"Restoration",element:"nature",cost:24,cool:2,dmg:0,kind:"heal",color:16748720,desc:"Heals you and nearby companions."},{id:"prismward",name:"Prism ward",school:"Crystal",element:"crystal",cost:26,cool:12,dmg:0,kind:"ward",color:6351103,desc:"A shell of crystal soaks 60 harm."},{id:"shardstorm",name:"Shardstorm",school:"Crystal",element:"crystal",cost:28,cool:3,dmg:13,kind:"bolt",color:11563263,desc:"Seven shards in a fan."},{id:"graviton",name:"Graviton",school:"Gravity",element:"arcane",cost:26,cool:5,dmg:12,kind:"lift",color:9470207,desc:"Lifts enemies, then drops them."},{id:"mirage",name:"Mirage",school:"Illusion",element:"arcane",cost:20,cool:14,dmg:0,kind:"decoy",color:15778047,desc:"Leaves a likeness of you for enemies to chase."},{id:"voidstep",name:"Voidstep",school:"Void",element:"void",cost:16,cool:1.5,dmg:0,kind:"blink",color:8405184,desc:"Step through the dark to where you look."},{id:"voidlance",name:"Void lance",school:"Void",element:"void",cost:34,cool:2.5,dmg:58,kind:"beam",color:10502399,desc:"A line of nothing. It passes through everything."}];for(let e of Qa)W(`tome_${e.id}`,`Tome of ${e.name}`,"magic",`Read to learn ${e.name} (${e.school}). ${e.desc}`,{shape:"book",a:e.color,g:.8},{learn:e.id,stack:1,rarity:e.cost>25?"epic":"rare"});for(let[e,t,r,a,i,o,s]of[["ember","Ember","ruby_shard",16734762,"fire","firebolt",2],["rime","Rime","frost_core",6344959,"frost","icelance",3],["storm","Storm","storm_feather",8425727,"storm","chainlight",4],["grove","Grove","heartwood",8441920,"nature","thornfield",2],["prism","Prism","crystal_shard",5294335,"crystal","shardstorm",2],["gravity","Gravity","golem_heart",9470207,"arcane","graviton",5],["dawn","Dawn","spirit_essence",16756936,"nature","mend",4],["void","Void","void_shard",9056480,"void","voidlance",5]])W(`staff_${e}`,`${t} staff`,"weapon",`Casts your chosen spell, and knows ${Qa.find(n=>n.id===o).name} by itself. ${i[0].toUpperCase()+i.slice(1)} spells cost a quarter less.`,{shape:"staff",a,b:5913124,c:14196800,g:1},{rarity:ct[s],durability:500,spell:o,weapon:{type:"staff",dmg:10,rate:1.1,reach:3,stamina:6,element:i,crit:.05,ranged:"spell"},trait:r}),W(`wand_${e}`,`${t} wand`,"weapon",`Quick to raise. Casts ${Qa.find(n=>n.id===o).name} by itself, and spells recover a third faster.`,{shape:"wand",a,b:3811914,c:14196800,g:1},{rarity:ct[s],durability:350,spell:o,weapon:{type:"wand",dmg:5,rate:2,reach:2.2,stamina:3,element:i,crit:.1,ranged:"spell"},trait:r});var vn=[{id:"hide",name:"Furbound",a:9071180,b:14206112,c:15260868,def:2,warm:5,mats:["pelt","fiber"],station:"workbench",lvl:0,res:{frost:.05},bonus:"Cold bites half as hard",style:"fur",g:0},{id:"leaf",name:"Wildleaf",a:4880948,b:6964264,c:13148240,def:2.4,warm:1,mats:["cloth","leather"],station:"loom",lvl:1,res:{nature:.08},bonus:"Animals notice you later, arrows hit harder",style:"leaf",g:0},{id:"quill",name:"Bristleback",a:4864560,b:15786692,c:12619872,def:2.8,warm:2,mats:["quill","leather"],station:"workbench",lvl:2,res:{},bonus:"Whatever strikes you is pricked for it",style:"leaf",g:0},{id:"shell",name:"Tidewarden",a:12081728,b:3824234,c:15782048,def:4.4,warm:0,mats:["chitin","shell"],station:"workbench",lvl:3,res:{physical:.08},bonus:"Blows from the front land a quarter softer",style:"plate",g:0},{id:"wayfarer",name:"Wayfarer",a:10115626,b:5913124,c:12619840,def:3,warm:2,mats:["leather","bronze_ingot"],station:"workbench",lvl:2,res:{},bonus:"Sprinting costs a third less stamina",style:"leather",g:0},{id:"knight",name:"Lionguard",a:10003120,b:2767482,c:14196800,def:5,warm:1,mats:["iron_ingot","leather"],station:"anvil",lvl:3,res:{physical:.05},bonus:"Blocking costs half the stamina",style:"plate",g:0},{id:"mystic",name:"Veilweave",a:5910410,b:3809376,c:14196800,def:3,warm:1,mats:["silkcloth","amethyst_shard"],station:"loom",lvl:4,res:{arcane:.08,void:.05},bonus:"Aether returns half again as fast",style:"robe",g:.7},{id:"frost",name:"Rimeplate",a:5937864,b:15265528,c:6347007,def:5.4,warm:7,mats:["steel_ingot","frost_core"],station:"forge",lvl:4,res:{frost:.15},bonus:"You cannot be chilled, and strikers are",style:"ice",g:.6},{id:"ember",name:"Cindermail",a:3812400,b:10496544,c:16742944,def:6,warm:-3,mats:["drake_scale","ember_core"],station:"forge",lvl:5,res:{fire:.16},bonus:"You cannot burn, and strikers do",style:"magma",g:.9},{id:"celest",name:"Dawnbringer",a:15788764,b:10125536,c:15251536,def:7,warm:3,mats:["aether_ingot","silkcloth"],station:"altar",lvl:6,res:{arcane:.1,storm:.1,void:.1},bonus:"You fall softly, and glide while you hold jump",style:"wing",g:.8}],xn=[["head","helm",.8,4],["chest","chestpiece",1.6,7],["hands","gloves",.6,3],["legs","leggings",1.2,6],["feet","boots",.7,3]];for(let e of vn)for(let[t,r,a]of xn)W(`${e.id}_${t}`,`${e.name} ${r}`,"armor",`Full set: ${e.bonus}.`,{shape:`armor_${t}`,a:e.a,b:e.b,c:e.c,g:e.g},{rarity:ct[e.lvl],durability:200+e.lvl*160,weight:e.def*a,armor:{slot:t,def:Math.round(e.def*a*10)/10,warm:Math.round(e.warm*a*.6),set:e.id,resist:e.res}});for(let[e,t,r,a,i,o,s]of[["cloak_travel","Traveller's cloak",6965812,12095578,4,"",0],["cloak_leaf","Leaf cloak",4880948,13148240,2,"sneak",1],["cloak_fur","Worldtree mantle",2896466,14196800,9,"",3],["cloak_silk","Dusk cloak",4860538,12095712,2,"aether",4],["cloak_wing","Manta wings",3828416,9498879,2,"glide",4],["cloak_storm","Stormcaller mantle",2764912,8429823,5,"swift",5],["cloak_snow","Snowmantle cloak",15262940,9071184,14,"",2],["cloak_glass","Glasswing cape",10151152,15792383,0,"glide",3]])W(e,t,"armor",{"":"Keeps the weather off.",sneak:"Animals notice you later.",aether:"Aether returns faster.",glide:"Hold jump in the air to glide.",swift:"You move a tenth faster."}[o],{shape:"cloak",a:r,c:a,g:s>3?.4:0},{rarity:ct[s],durability:600,armor:{slot:"back",def:1+s*.5,warm:i,perk:o}});for(let[e,t,r,a,i,o,s,n]of[["shield_wood","Round shield",9067054,9083048,2,.55,0,""],["shield_iron","Warden shield",4870754,12095578,4,.7,3,""],["shield_crystal","Prism shield",3834080,7397631,5,.8,4,"frost"],["shield_ember","Forge shield",3023398,16742944,6,.82,5,"fire"],["shield_aether","Aegis of dawn",5910426,14725184,8,.9,6,"arcane"]])W(e,t,"armor",`Blocks ${Math.round(o*100)}% of a blow you face.${n?` Resists ${n}.`:""}`,{shape:"shield",a:r,b:a,c:s>3?a:void 0,tier:s,g:s>3?.8:0},{rarity:ct[s],durability:260+s*160,armor:{slot:"off",def:i,warm:0,perk:`block${o}`,resist:n?{[n]:.1}:void 0}});for(let[e,t,r,a,i,o,s,n]of[["ring_vigor","Ring of vigour","ring",12634320,14692424,"health","+20 health",2],["ring_wind","Ring of the wind","ring",12634320,8450208,"stamina","+25 stamina",2],["ring_well","Wellspring ring","ring",14196800,9457919,"aetherup","+30 aether",3],["ring_quarry","Quarry ring","ring",12092476,16760896,"mine","mine a fifth faster",3],["ring_opal","Opal ring","ring",14205088,12382436,"luck","plants and rocks give more",4],["ring_edge","Ring of edges","ring",5921386,16734810,"crit","+10% critical strikes",4],["amulet_hearth","Hearthstone amulet","neck",12092476,16747066,"warm","cold cannot reach you",3],["amulet_tide","Tidebound amulet","neck",12634320,4247776,"gills","breathe water",4],["amulet_beast","Beastfriend amulet","neck",9067060,8446048,"beast","companions hit a third harder",4],["amulet_moon","Moonsight amulet","neck",14211312,9482495,"nightsight","see in the dark",3],["amulet_heart","Resonant heart","neck",14196800,11559167,"regen","health slowly returns",6]])W(e,t,"armor",`While worn: ${s}.`,{shape:r==="ring"?"ring":"amulet",a,c:i,g:1},{rarity:ct[n],armor:{slot:r,def:0,warm:o==="warm"?20:0,perk:o}});W("torch","Torch","survival","Lights what you look at. Hold it, or set it down.",{shape:"torch",a:9067060,b:16752704,g:1.4},{light:[16754768,22],piece:"torch",fuel:4}),W("lantern","Lantern","survival","Steady light for deep places.",{shape:"lantern",a:9071162,b:16758864,g:1.4},{light:[16760944,34],piece:"lantern",rarity:"uncommon"}),W("crystal_lantern","Crystal lantern","survival","Cold, clear and never needs oil.",{shape:"lantern",a:5921402,b:6347007,g:1.6},{light:[8444159,48],piece:"crystal_lantern",rarity:"rare"}),W("bandage","Bandage","survival","Stops bleeding and restores 18 health.",{shape:"cloth",a:15788252},{food:{hunger:0,heal:18,buff:"cleanse",time:1},stack:20}),W("compass","Wayfinder compass","survival","Carry it and the map marks altars and halls nearby.",{shape:"compass",a:12619840,b:15220800},{stack:1,rarity:"uncommon"}),W("spyglass","Spyglass","survival","Use it to look far.",{shape:"spyglass",a:6963240,b:12619840},{stack:1,rarity:"uncommon"}),W("backpack","Wayfarer's pack","survival","Use it once for eight more slots. Works three times.",{shape:"backpack",a:9062948,b:12619840},{stack:1,rarity:"uncommon"}),W("repair_kit","Repair kit","survival","Restores 40% durability to the tool in your other slot.",{shape:"gear",a:9083048,b:9062948},{stack:10}),W("rowboat","Rowboat","survival","Use it in the water to launch, and cross the sea roads between continents. Climb in from the water; by the shore, Use it to haul it back out.",{shape:"boat",a:9071170,b:6046250},{stack:1,rarity:"uncommon"}),W("saddle","Saddle","survival","Carry one to ride a companion that can bear you.",{shape:"leather",a:6960160,b:12619840},{stack:1,rarity:"uncommon"}),W("whistle","Bone flute","survival","Opens a wheel of orders for all your companions or a single one: come, stay, guard, keep the peace, attack somebody, or raid the base of an enemy.",{shape:"bone",a:15260868,b:12619840},{stack:1,rarity:"uncommon"}),W("watering_can","Watering can","tool","Waters a patch of tilled soil. Crops grow twice as fast wet.",{shape:"can",a:12092476},{stack:1,durability:300}),W("field_notes","Field journal","survival","Use it on a creature to study it.",{shape:"book",a:9067060,b:15259824},{stack:1}),W("blueprint","Blueprint case","survival","Saves a building and sets it down again elsewhere.",{shape:"scroll",a:3828416,b:15259824},{stack:1,rarity:"uncommon"}),W("resonator","Resonator","magic","Listens for aether: ore, wells and altars sing louder as you near.",{shape:"cell",a:11559167,b:12619840,g:1},{stack:1,rarity:"rare",resonance:2});for(let[e,t,r,a]of[["sigil_forge","Sigil of the forge","Kaldrath",16742944],["sigil_sentinel","Sigil of the count","the Sentinel",6349055],["sigil_wyrm","Sigil of the gale","Aurelith",7377151],["sigil_spore","Sigil of rot","the Mycelarch",12607743]])W(e,t,"magic",`Offer it at any altar to call ${r}.`,{shape:"sigil",a,g:1.2},{stack:5,rarity:"epic"});var D0=[["b_wood","Oak planks",w.WOOD],["b_pine","Pine planks",w.PLANK_PINE],["b_moon","Moonwood planks",w.PLANK_MOON],["b_goldleaf","Goldleaf planks",w.PLANK_GOLD],["b_dusk","Duskwood planks",w.PLANK_DUSK],["b_blossom","Blossom planks",w.PLANK_PINK],["b_cinder","Cinderwood planks",w.PLANK_CINDER],["b_enchanted","Enchanted wood",w.ENCHANTED],["b_stone","Dressed stone",w.STONE],["b_brick","Magic brick",w.BRICK],["b_glow","Glowstone",w.GLOW],["b_crystal","Crystal block",w.CRYSTAL],["b_amethyst","Amethyst block",w.AMETHYST],["b_ruby","Ruby block",w.RUBY],["b_gold","Gold block",w.GOLD],["b_copper","Copper block",w.COPPER],["b_leaf","Hedge",w.LEAF],["b_blossomleaf","Blossom hedge",w.LEAF_PINK],["b_thatch","Thatch",w.LEAF_GOLD],["b_turf","Turf",w.GRASS],["b_lavaglass","Bound lava",w.LAVA],["b_paper","Paperbark planks",w.PLANK_PAPER],["b_bamboo","Bamboo planks",w.PLANK_BAMBOO],["b_fir","Aurora fir planks",w.PLANK_FIR],["b_coral_pink","Rose coral",w.CORAL_PINK],["b_coral_orange","Sun coral",w.CORAL_ORANGE],["b_coral_blue","Tide coral",w.CORAL_BLUE],["b_petrified","Petrified log",w.PETRIFIED],["b_opal","Opal block",w.OPAL],["b_rocksalt","Rock salt block",w.ROCKSALT],["b_resin","Resin light",w.RESIN],["b_bambooleaf","Bamboo screen",w.LEAF_BAMBOO],["b_heather","Heather hedge",w.HEATHER],["b_sandstone","Sandstone",w.SANDSTONE],["b_sand_brick","Sandstone brick",w.SAND_BRICK],["b_cut_stone","Cut stone",w.CUT_STONE],["b_cut_marble","Cut marble",w.CUT_MARBLE],["b_cut_basalt","Cut basalt",w.CUT_BASALT],["b_cut_obsidian","Cut obsidian",w.CUT_OBSIDIAN],["b_moss_brick","Mossy brick",w.MOSS_BRICK],["b_salt_brick","Salt brick",w.SALT_BRICK],["b_clay_brick","Clay brick",w.CLAY_BRICK],...ho.map(([e,t],r)=>[`b_wool_${e}`,`${t} wool`,w.WOOL_WHITE+r]),...co.map(([e,t],r)=>[`b_tile_${e}`,`${t} glazed tile`,w.TILE_WHITE+r])];for(let[e,t,r]of D0)W(e,t,"block","Building block. Mine it to take it back.",{shape:"cube",a:rr[r].color,g:rr[r].glow?.8:0,tier:rr[r].kind},{block:r,weight:.8,rarity:rr[r].glow>.5?"uncommon":"common",fuel:rr[r].tool==="axe"?7:void 0});var G=Array.from({length:20},(e,t)=>t),N0=[f.MEADOW,f.HIGHLANDS,f.LUMINOUS,f.MYSTIC,f.AMBER,f.REDWOOD,f.KINGDOM,f.THUNDER,f.DREAM],x=(e,t,r,a,i,o,s,n,l={})=>({name:e,shape:t,temper:r,biomes:a,coats:i[0],bellies:i[1],accents:i[2],eyes:i[3],gems:i[4],horns:["none"],crystals:!1,group:[1,1],hp:o[0],dmg:o[1],armor:o[2],speed:o[3],shy:o[4],reach:o[5],element:"physical",eats:r==="predator"?"meat":r==="hostile"||r==="boss"?"none":"plants",drops:s,lore:n,...l}),H=e=>({plan:"quad",q:e}),bt=[x("Glow Deer",H({H:.95,L:1.15,W:.42,leg:.085,foot:"hoof",head:"deer",hs:.36,neck:.55,rise:.95,tail:"tuft",tl:.28,fur:60,ruff:14}),"passive",[f.MEADOW,f.LUMINOUS,f.HIGHLANDS,f.MYSTIC,f.REDWOOD],[[9067060,11566410,7228218,13213802],[15259836,14205088],[15918792,8382719,16769658],[6281376,7330047,16762976]],[26,5,0,6.6,.7,1.4],[["raw_meat",1,3,1],["hide",1,2,1],["bone",1,2,.6],["antler",1,1,.35]],"Shy grazers whose antlers catch the moonlight.",{horns:["fork","crown","sweep","none"],group:[2,4],food:["berries","glowcap","wheat"],tame:2,mount:"ground"}),x("Crystal Wolf",H({H:.72,L:1.1,W:.42,leg:.1,foot:"paw",head:"wolf",hs:.4,neck:.36,rise:.55,tail:"bush",tl:.6,fur:80,ruff:26}),"predator",[f.CRYSTAL,f.FROZEN,f.SHADOW,f.REDWOOD],[[7173766,3949140,12108496,4864860],[14212328,11051192],[4182783,11820287,16734858,8257456],[10479871,16765514,16738906]],[38,9,1,7.4,.3,1.7],[["raw_meat",1,2,1],["pelt",1,1,.8],["fang",1,2,.6],["crystal_shard",1,2,.35]],"Pack hunters that grow a new crystal every winter.",{nocturnal:!0,horns:["ears"],crystals:!0,group:[2,4],food:["raw_meat","cooked_meat"],tame:3,ability:"pounce",element:"crystal"}),x("Ember Fox",H({H:.42,L:.72,W:.27,leg:.06,foot:"paw",head:"fox",hs:.29,neck:.22,rise:.6,tail:"bush",tl:.62,fur:60,ruff:18}),"passive",[f.EMBER,f.MEADOW,f.DREAM,f.AMBER,f.DUNES],[[13787178,9187100,15245402,3811880],[16773336,16309432],[16773336,16758062,16742954],[16760874,16751152,16734752]],[18,5,0,7,.55,1.2],[["raw_meat",1,1,1],["pelt",1,1,.7],["ember_dust",1,2,.4]],"Its tail tip stays warm for a day after it sheds.",{group:[1,3],food:["berries","raw_meat","raw_fish"],tame:2,eats:"meat",gathers:["berries","glowcap","flint"]}),x("Sky Manta",{plan:"flyer",q:{span:1.9,body:.62,ray:!0}},"passive",[f.DREAM,f.HIGHLANDS,f.CRYSTAL,f.STORM,f.MYSTIC],[[3824796,5914516,2784390,9063052],[15261936,16046312],[10482943,16763120,16773792],[12581119,16770688],[6351103,12091647]],[34,6,0,5,.15,1.5],[["membrane",1,2,1],["aether_dust",1,2,.6]],"It rides warm air between the islands and never lands.",{flies:!0,group:[1,2],food:["glowcap","moonmelon"],tame:3,mount:"air",horns:["none"]}),x("Prism Stag",H({H:1.12,L:1.2,W:.4,leg:.085,foot:"hoof",head:"deer",hs:.38,neck:.72,rise:1.05,tail:"plume",tl:.8,fur:40,ruff:34,gems:7,antlers:"crystal"}),"passive",[f.CRYSTAL,f.LUMINOUS,f.DREAM,f.MYSTIC],[[8014484,5917344,9067148],[15785160,15259880],[7336191,13144319],[6349055,12615935],[5298431,11559167]],[60,9,2,8,.8,1.6],[["crystal_shard",2,4,1],["prism_antler",1,1,1],["hide",1,2,1]],"Its antlers ring softly when aether is near.",{rare:.3,food:["moonmelon","aether_fruit"],tame:4,mount:"ground",ability:"heal"}),x("Mossback Bear",H({H:.95,L:1.7,W:.95,leg:.24,foot:"claw",head:"bear",hs:.56,neck:.4,rise:.15,tail:"stub",tl:.2,fur:70,plates:16,moss:110,ruff:22}),"neutral",[f.REDWOOD,f.MEADOW,f.JUNGLE,f.KINGDOM,f.AMBER],[[5915188,7031354,4864564],[11045482,9072728],[8025192,9077880],[5300416,8450208],[11567359,6349055]],[110,18,4,5.6,.05,2.3],[["raw_meat",3,5,1],["pelt",2,3,1],["claw",1,3,.8],["moss",2,4,1]],"Old ones are taken for boulders until they stand up.",{crystals:!0,food:["honeycomb","raw_fish","berries"],tame:5,mount:"ground",pack:12,ability:"slam",element:"nature"}),x("Sixstride Lynx",H({H:.8,L:1.35,W:.38,legs:6,leg:.1,foot:"paw",head:"cat",hs:.4,neck:.36,rise:.75,tail:"bush",tl:.8,fur:70,ruff:30,stripes:!0}),"predator",[f.JUNGLE,f.THUNDER,f.AMBER,f.MYSTIC,f.LUMINOUS],[[12096632,10123882,13150346],[15260880,15787224],[4860522,5910640,3158106],[16764992,10547296]],[52,13,1,9,.1,1.9],[["raw_meat",1,3,1],["pelt",1,2,1],["claw",1,2,.7]],"Six legs, so it never stops to turn.",{group:[1,2],food:["raw_meat","cooked_meat","raw_fish"],tame:4,mount:"ground",ability:"pounce"}),x("Glimmernewt",H({H:.3,L:1,W:.46,leg:.085,foot:"claw",head:"newt",hs:.36,neck:.14,rise:.05,sprawl:.16,tail:"lizard",tl:1.1,shrooms:6,gills:!0}),"passive",[f.MARSH,f.WETLANDS,f.MUSHROOM,f.LUMINOUS],[[4868784,5913242,3824312],[10137840,11575536],[16751200,16744624],[6353056,15790176],[6342911,12611839]],[28,6,1,3.6,.35,1.3],[["glowcap",1,3,1],["slime",1,2,.8],["raw_meat",1,1,.8]],"It farms its own lanterns on its back.",{cave:!0,group:[1,3],food:["glowcap","raw_fish"],tame:2,gathers:["glowcap","slime","lavender"]}),x("Shardtusk Boar",H({H:.66,L:1.25,W:.62,leg:.15,foot:"hoof",head:"boar",hs:.48,neck:.22,rise:0,tail:"tuft",tl:.45,plates:26,spikes:9,gems:5,tusks:!0}),"neutral",[f.CRYSTAL,f.HIGHLANDS,f.AMBER,f.KINGDOM,f.DUNES],[[8021590,6969936,9073760],[10126964,8022622],[11572332,10521200],[12615935,16740480],[10510591,7360767]],[64,14,5,6.8,.05,1.8],[["raw_meat",2,4,1],["tusk",1,2,.9],["amethyst_shard",1,2,.5],["hide",1,2,1]],"It roots for gemstones the way others root for acorns.",{group:[1,3],food:["sunroot","redcap"],tame:4,mount:"ground",ability:"charge",gathers:["cobble","copper_ore","tin_ore"]}),x("Grovekin",{plan:"blob",q:{H:.95,W:.8,style:"spirit"}},"passive",[f.LUMINOUS,f.REDWOOD,f.MEADOW,f.JUNGLE,f.DREAM],[[8030778,6978122,9075258],[15788248,15260864],[16762938,16748736,16777215],[16752672,16760896]],[22,2,0,3.4,.45,1],[["leaves",2,4,1],["seeds_wheat",1,2,.8],["flower",1,3,1]],"Where one naps, saplings come up.",{group:[1,3],food:["berries","honeycomb"],tame:2,gathers:["fiber","berries","seeds_wheat","log_oak"],ability:"heal",element:"nature"}),x("Cinderback Drake",H({H:.6,L:1.6,W:.72,leg:.17,foot:"claw",head:"lizard",hs:.52,neck:.36,rise:.12,sprawl:.2,tail:"lizard",tl:1.7,plates:34,spikes:11,cracks:22}),"predator",[f.EMBER,f.OBSIDIAN],[[3813430,2893358,4864568],[6965818,5914680],[4865088,5916740],[16756784,16740384],[16742938,16751152]],[95,17,6,5.4,0,2.3],[["raw_meat",2,3,1],["drake_scale",2,4,1],["ember_core",1,1,.6]],"It sleeps in lava and wakes hungry.",{food:["ember_core","raw_meat"],tame:6,mount:"ground",ability:"spit",element:"fire"}),x("Runestone Golem",{plan:"biped",q:{H:2.7,W:1.9,style:"golem"}},"neutral",[f.KINGDOM,f.HIGHLANDS,f.CRYSTAL],[[9076856,8025196,9865852],[6972508],[11563263,8413439],[5304575],[4253951]],[180,24,10,3.6,0,3],[["runestone",3,6,1],["golem_heart",1,1,.7],["mossy_cobble",2,5,1]],"It guards a door that fell down centuries ago.",{rare:.45,food:["aether_dust","silver_ingot"],tame:6,pack:20,ability:"slam",gathers:["cobble","iron_ore","coal"]}),x("Duskwing Moth",{plan:"flyer",q:{span:.95,body:.5}},"passive",[f.LUMINOUS,f.DREAM,f.SHADOW,f.MUSHROOM,f.MYSTIC,f.WETLANDS],[[3820186,4864650,2779786],[15787216,14733504],[16758896,16752848],[4255984,10551232],[11559167,6344959]],[16,3,0,3.6,.3,1],[["silk",1,3,1],["moth_dust",1,2,.8]],"It pollinates the flowers that only open at night.",{flies:!0,nocturnal:!0,group:[1,4],food:["flower","lavender"],tame:2,gathers:["silk","flower"]}),x("Mirejaw",H({H:.5,L:1.9,W:.9,leg:.18,foot:"claw",head:"croc",hs:.6,neck:.3,rise:0,sprawl:.26,tail:"lizard",tl:1.7,plates:24,spikes:12,moss:60,shrooms:5}),"predator",[f.MARSH,f.WETLANDS,f.JUNGLE],[[3498058,3101252,4872762],[11575408,10127968],[4880976,5921344],[16764976,12644416],[10510560,12615935]],[120,22,6,4.6,0,2.7],[["raw_meat",2,4,1],["scaled_hide",2,3,1],["fang",2,4,.9]],"The log is not a log.",{food:["raw_meat","raw_fish"],tame:6,mount:"ground",ability:"pounce",element:"nature"}),x("Stormgryph",H({H:1.05,L:1.35,W:.55,leg:.12,foot:"talon",head:"eagle",hs:.5,neck:.55,rise:1,tail:"plume",tl:1,fur:30,feathers:!0,ruff:44,wings:2.1}),"neutral",[f.STORM,f.THUNDER,f.HIGHLANDS],[[4868742,3816048,5917312],[15259832,15787212],[8018640,5929696],[16764992],[5298431,8429823]],[130,22,4,7,0,2.4],[["storm_feather",2,4,1],["claw",2,3,1],["raw_meat",2,3,1]],"Lightning strikes where it nests, and it likes that.",{rare:.35,food:["cooked_fish","raw_fish"],tame:6,mount:"air",ability:"nova",element:"storm"}),x("Meadow Hare",H({H:.26,L:.42,W:.2,leg:.05,foot:"paw",head:"hare",hs:.22,neck:.1,rise:.8,tail:"stub",tl:.1,fur:44,ruff:8}),"passive",[...N0,f.FROZEN],[[11045480,9072736,14209224,6969936],[16051424],[16051424,12098168],[3811872,8044799]],[8,1,0,7.8,.95,.8],[["raw_meat",1,1,1],["pelt",1,1,.5]],"Gone before you finish saying its name.",{group:[2,4],food:["sunroot","berries","wheat"],tame:1,gathers:["seeds_wheat","seeds_sunroot","fiber"]}),x("Cragram",H({H:.78,L:1.05,W:.52,leg:.1,foot:"hoof",head:"ram",hs:.38,neck:.36,rise:.75,tail:"stub",tl:.16,fur:110,ruff:26,antlers:"ram"}),"neutral",[f.HIGHLANDS,f.FROZEN,f.MEADOW,f.THUNDER,f.STORM],[[14735560,10127992,13154464],[15788248],[11572328,8022616],[16760896,10539263]],[44,9,2,5.8,.2,1.5],[["wool",1,3,1],["raw_meat",1,3,1],["horn",1,2,.7]],"Climbs what it should not and looks pleased.",{group:[2,4],food:["wheat","fiber","sunroot"],tame:2,pack:8,ability:"charge",gathers:["wool"]}),x("Shellback",{plan:"blob",q:{H:.9,W:1.2,style:"turtle"}},"passive",[f.MARSH,f.WETLANDS,f.STORM,f.DUNES],[[5929562,8022602,4876922],[10133616,11573872],[9089136,12623968],[4251840,16765024],[5300432,11567359]],[80,4,12,1.9,.1,1],[["shell",1,1,1],["raw_meat",1,2,1]],"Slow, patient, and older than the ruins.",{food:["leaves","glowcap"],tame:3,pack:16}),x("Lumen Snail",{plan:"blob",q:{H:.55,W:.5,style:"snail"}},"passive",[f.MUSHROOM,f.MARSH,f.JUNGLE,f.LUMINOUS],[[10508954,5929648,11567178],[13154464,11051200],[15769808,9494768],[16777215,10551264],[16744672,6353120]],[14,0,6,.8,0,.8],[["slime",1,3,1],["shell",1,1,.3]],"Its trail glows for an hour.",{cave:!0,group:[1,3],food:["leaves"],tame:1,gathers:["slime"]}),x("Drift Jelly",{plan:"blob",q:{H:1.2,W:.9,style:"jelly"}},"passive",[f.DREAM,f.WETLANDS,f.STORM,f.CRYSTAL],[[5937919,12615935,6349008],[14741759],[16756976,16773280],[16777215],[9498879,16748768]],[20,6,0,2.2,0,1.2],[["slime",1,2,1],["aether_dust",1,2,.7]],"A lamp that breathes.",{flies:!0,group:[2,4],element:"storm"}),x("Sporemaw",{plan:"biped",q:{H:2.5,W:1.6,style:"ent"}},"hostile",[f.MUSHROOM,f.SHADOW,f.MARSH,f.REDWOOD],[[9073240,8018522,10127976],[6969930],[14721279,16760944],[14704895],[10113232,8011968]],[120,18,4,3.4,0,2.6],[["redcap",2,4,1],["heartwood",1,2,.8],["spore_sac",1,2,.9]],"A dead tree that something else is wearing.",{nocturnal:!0,ability:"nova",element:"nature"}),x("Magma Hound",H({H:.8,L:1.35,W:.55,leg:.15,foot:"claw",head:"dragon",hs:.42,neck:.42,rise:.4,tail:"lizard",tl:1,plates:30,spikes:10,cracks:26}),"hostile",[f.EMBER,f.OBSIDIAN],[[3024942,3813428],[4863024],[4866116],[16760896,16744480],[16747034,16752688]],[70,15,4,7.6,0,2.1],[["ember_dust",2,4,1],["obsidian",1,2,.7],["ember_core",1,1,.3]],"Cooled lava with a temper.",{group:[1,3],ability:"pounce",element:"fire"}),x("Paleguard",{plan:"biped",q:{H:2.15,W:1.25,style:"knight"}},"hostile",[f.KINGDOM,f.SHADOW],[[5923960,4870758],[2764864],[12623968,10135744],[5308392],[3205344,4247807]],[90,20,9,4.8,0,2.7],[["spirit_essence",1,2,1],["iron_ingot",1,2,.6],["silver_ore",1,3,.4]],"It still holds the last order it was given.",{nocturnal:!0,cave:!0,ability:"blink",element:"frost"}),x("Gemweaver",{plan:"spider",q:{H:.85,W:.95,legs:8}},"hostile",[f.CRYSTAL,f.SHADOW,f.OBSIDIAN],[[4864602,3813194],[5917274],[9072736,10125424],[12607743,16736480],[11555071,13660415]],[85,16,5,5.2,0,2.4],[["silk",2,5,1],["amethyst_shard",1,3,1],["venom",1,2,.8]],"Its web sings when something struggles.",{cave:!0,nocturnal:!0,ability:"web",element:"crystal"}),x("Briarheart",{plan:"biped",q:{H:2.6,W:1.9,style:"thorn"}},"hostile",[f.JUNGLE,f.AMBER,f.KINGDOM],[[8018490,6967352],[5925424],[15223440,16734810],[9502512],[8453936]],[150,22,6,3.6,0,2.8],[["thorn",2,5,1],["heartwood",1,3,1],["flower",2,4,1]],"The rose is the last thing people notice.",{ability:"charge",element:"nature"}),x("Rimeheart",{plan:"biped",q:{H:2.7,W:2,style:"frost"}},"hostile",[f.FROZEN],[[9086152,8033468],[5928092],[13693183],[7401727],[4237567,6340863]],[150,21,8,3.2,0,2.9],[["frost_core",1,1,.8],["ice",3,6,1],["crystal_shard",1,3,.7]],"A blizzard that learned to walk.",{ability:"nova",element:"frost"}),x("Veilmoth",{plan:"flyer",q:{span:1.5,body:.75,horns:!0}},"hostile",[f.SHADOW,f.OBSIDIAN,f.STORM],[[3811912,2892344],[4864600],[10123882,9071232],[14708991],[14696656,11550975]],[70,14,1,5.4,0,1.8],[["moth_dust",2,4,1],["void_shard",1,1,.7],["silk",1,2,1]],"The eyes on its wings do see you.",{flies:!0,nocturnal:!0,ability:"spit",element:"void"}),x("Gloom Wisp",{plan:"blob",q:{H:.7,W:.6,style:"wisp"}},"hostile",G,[[4864650,2775674,8006234],[8421568],[10526975,16748736],[16777215],[9462015,5288191,16732320]],[22,7,0,4.4,0,1.3],[["aether_dust",1,2,1],["spirit_essence",1,1,.3]],"What the dark leaves behind when it moves.",{flies:!0,nocturnal:!0,cave:!0,group:[1,3],ability:"spit",element:"void"}),x("Cave Skitter",{plan:"spider",q:{H:.36,W:.42,legs:6}},"hostile",G,[[5917252,3820116,5913162],[6969936],[9075304,6982298],[16752704,6356944],[6344959,16752720]],[24,7,2,6,0,1.4],[["chitin",1,2,1],["venom",1,1,.3]],"You will hear forty small feet, or none.",{cave:!0,nocturnal:!0,group:[2,4],ability:"pounce"}),x("Dune Stalker",H({H:.55,L:1.5,W:.55,legs:6,leg:.11,foot:"claw",head:"lizard",hs:.44,neck:.4,rise:.35,sprawl:.3,tail:"lizard",tl:1.5,plates:20,spikes:13}),"hostile",[f.DUNES],[[13146714,11567178,14200944],[15785136],[9062954,5913178],[16736304,6353120]],[75,16,5,8,0,2.1],[["scaled_hide",1,2,1],["venom",1,2,.7],["claw",1,2,.8]],"Swims through sand and surfaces teeth first.",{group:[1,2],ability:"pounce"}),x("Silverfin",{plan:"serpent",q:{L:.7,W:.32,mane:!1,fish:"round"}},"passive",G,[[10533064,5937840,13146714],[15791352],[16747088,6340863,16769136],[2105384]],[6,0,0,3,.6,.6],[["raw_fish",1,1,1]],"Shoals of these mean clean water.",{swims:!0,group:[3,6]}),x("Ribbon Eel",{plan:"serpent",q:{L:1.5,W:.26,mane:!1,fish:"long"}},"neutral",G,[[3820208,8010378],[12636400],[6353151,16765024],[16769120]],[18,8,0,3.4,.1,1.2],[["raw_fish",1,2,1],["slime",1,1,.6]],"A spark on a string.",{swims:!0,element:"storm",group:[1,2]}),x("Lanternjaw",{plan:"serpent",q:{L:1.2,W:.75,mane:!1,fish:"lantern"}},"predator",G,[[2767434,3811914],[4872810],[6332576,10510464],[10551168],[16773248,8454128]],[46,14,2,3.8,0,1.6],[["raw_fish",2,3,1],["lantern_bulb",1,1,1]],"The light is not for you to see by.",{swims:!0}),x("Deepsong Leviathan",{plan:"serpent",q:{L:9,W:3.2,mane:!1,fish:"whale"}},"neutral",G,[[3824250,4868730],[13162720],[6346976,11571455],[9502688],[6353151]],[420,34,10,3,0,5],[["raw_fish",8,12,1],["deep_pearl",1,2,1]],"You feel it before you see it.",{swims:!0,rare:.12,ability:"nova"}),x("Reef Darter",{plan:"serpent",q:{L:.42,W:.2,mane:!1,fish:"round"}},"passive",G,[[16742954,16751162,3828440],[16774376],[16777215,2763322],[2105384]],[5,0,0,3.6,.7,.5],[["raw_fish",1,1,1]],"Orange sparks that live in the coral. A reef with darters is a healthy reef.",{swims:!0,group:[4,8]}),x("Bluefin",{plan:"serpent",q:{L:1.6,W:.5,mane:!1,fish:"long"}},"passive",G,[[2775708,3828400,5933760],[15266036],[16765498,10139848],[2105384]],[30,4,0,6.4,.5,1.2],[["raw_fish",2,4,1]],"A silver-blue arrow. The fishers\u2019 prize and the tide serpent\u2019s favourite meal.",{swims:!0,group:[2,5]}),x("Sea Turtle",{plan:"blob",q:{H:.62,W:1.05,style:"turtle"}},"passive",G,[[4885066,6989898,3832426],[13162656],[9089136,14207096],[2767402]],[70,3,10,2.2,.2,1],[["shell",1,1,.6],["raw_fish",1,2,1]],"Glides the warm shallows and hauls out on quiet beaches to lay her eggs.",{swims:!0,food:["leaves","glowcap"],tame:3}),x("Tide Crab",{plan:"crab",q:{H:.38,W:.85}},"neutral",G,[[14174768,12073e3,15231552],[15780008],[8003608],[2105384]],[22,7,4,2.6,.3,1],[["raw_fish",1,1,1],["shell",1,1,.4]],"Marches the tide line sideways, waving at the sea.",{swims:!0,group:[1,3]}),x("Reef Octopus",{plan:"blob",q:{H:.7,W:.72,style:"jelly"}},"neutral",G,[[9063088,6961820,11037376],[14207216],[15788287],[2759226]],[26,6,0,3,.4,1.1],[["slime",1,2,1],["raw_fish",1,1,.8]],"Eight arms, three hearts, and an opinion about every shell it finds.",{swims:!0,group:[1,2]}),x("Glow Jelly",{plan:"blob",q:{H:1.05,W:.85,style:"jelly"}},"passive",G,[[4253936,6342911,10119935],[14744575],[11598079,16756976],[16777215],[8452351,12622591]],[18,5,0,1.8,0,1.2],[["slime",1,2,1],["aether_dust",1,1,.5]],"A drifting lantern of the deep. Pretty, and it stings like a nettle.",{swims:!0,element:"storm",group:[2,5]}),x("Sea Manta",{plan:"flyer",q:{span:2.6,body:.8,ray:!0}},"passive",G,[[2767434,3820122],[15791352],[10139848],[2105384]],[60,4,0,4.6,.25,1.6],[["membrane",1,2,1],["raw_fish",1,2,.8]],"A slow kite under the water. One that trusts you will carry you through the blue.",{swims:!0,group:[1,2],food:["raw_fish","leaves"],tame:3}),x("Reef Shark",{plan:"serpent",q:{L:2.6,W:.62,mane:!1,fish:"long"}},"predator",G,[[6978186,5925498,8030874],[15791352],[3820122],[2105384]],[90,16,2,6.8,0,2],[["raw_fish",2,4,1],["fang",1,2,.7]],"The wreck fields are his, and he allows visitors. Briefly.",{swims:!0,ability:"pounce"}),x("Storm Roc",{plan:"bird",q:{H:1.5,L:1.6,W:.6,neck:.5,beak:.5,span:3.4,tail:.7,crest:.3}},"neutral",[f.HIGHLANDS,f.STORM,f.CRYSTAL,f.DREAM],[[9082020,6976644,12108496],[15790838],[3818580,16765498],[16760874]],[120,18,2,8.4,.2,2],[["feather",2,4,1],["raw_meat",2,3,1]],"Its wingbeats arrive before it does. A grown roc answers to no one; a raised one, to one person.",{flies:!0,rare:.3,food:["raw_meat","raw_fish"],tame:4,mount:"air",element:"storm"}),x("Kaldrath, the Forgeborn",{plan:"biped",q:{H:6.4,W:5.2,style:"titan"}},"boss",[f.EMBER],[[3484720],[4863024],[16748592],[16764992],[16742938]],[1100,34,12,3.6,0,6],[["forge_heart",1,1,1],["ember_core",6,9,1],["ruby_shard",5,8,1]],"The mountain he was made from is still missing.",{element:"fire",ability:"slam"}),x("The Aether Sentinel",{plan:"blob",q:{H:5.5,W:5,style:"construct"}},"boss",[f.CRYSTAL],[[9075306],[6969936],[6351103],[16777215],[4249855]],[900,28,10,5,0,5],[["sentinel_core",1,1,1],["aether_ingot",4,6,1],["crystal_shard",8,12,1]],"It counts everyone who enters. The count only goes up.",{flies:!0,element:"arcane",ability:"nova"}),x("Aurelith, the Skywyrm",{plan:"serpent",q:{L:17,W:1.5,mane:!0,fins:!0}},"boss",[f.STORM],[[9076856],[15787200],[5933823],[6349055],[5296383]],[1250,32,8,9,0,4.5],[["wyrm_pearl",1,1,1],["storm_feather",6,9,1],["aether_ingot",3,5,1]],"Storm Isles are what is left of its nest.",{flies:!0,element:"storm",ability:"spit"}),x("Mycelarch",{plan:"biped",q:{H:6,W:4.2,style:"ent"}},"boss",[f.MUSHROOM],[[9073240],[6969930],[16760944],[16740607],[10113232]],[1e3,30,8,3.2,0,5.5],[["spore_crown",1,1,1],["heartwood",6,9,1],["spore_sac",5,8,1]],"One mind, forty thousand caps.",{element:"nature",ability:"nova"})];bt.push(x("Loamback",H({H:.42,L:1.15,W:.62,leg:.12,foot:"claw",head:"digger",hs:.36,neck:.2,rise:.1,tail:"lizard",tl:.75,scales:11}),"passive",[f.MEADOW,f.AMBER,f.REDWOOD,f.HIGHLANDS,f.DUNES,f.KINGDOM],[[10119742,8018498,11569232],[14729360,14203024],[14198880,12618320],[2759188,5255200]],[46,6,9,3.6,.5,1.2],[["scaled_hide",1,2,1],["raw_meat",1,3,1],["claw",1,2,.6]],"Startle it and it is gone, straight down. Leave it be and it digs up what you missed.",{way:"burrow",group:[1,2],food:["redcap","sunroot","honeycomb"],tame:3,pack:6,gathers:["flint","clay","copper_ore","tin_ore","sunroot"]}),x("Quillback",H({H:.34,L:.86,W:.58,leg:.085,foot:"paw",head:"quilled",hs:.34,neck:.16,rise:.2,tail:"stub",tl:.3,fur:40,ruff:10,quills:190}),"neutral",[f.REDWOOD,f.JUNGLE,f.AMBER,f.MEADOW,f.THUNDER,f.MYSTIC],[[5916216,7232072,4078144],[13152400,12099720],[15784104,14721136],[1840144,4204568]],[34,9,1,3.4,.2,1.2],[["quill",3,7,1],["raw_meat",1,2,1],["hide",1,1,.8]],"It turns its back and rattles. That is the polite part.",{way:"quills",group:[1,2],food:["sunroot","berries","wheat"],tame:3,gathers:["quill","sunroot","berries"]}),x("Mossneck",H({H:2.1,L:2.3,W:1.15,leg:.24,foot:"hoof",head:"browser",hs:.62,neck:2.7,rise:1.05,tail:"tuft",tl:1.2,moss:90,sail:.42}),"neutral",[f.JUNGLE,f.REDWOOD,f.AMBER,f.LUMINOUS],[[9075274,8022608,6978122],[14207120,13152384],[5929524,8030778],[2760720,6348976],[15769680,7397568]],[260,26,4,5.2,0,3.4],[["raw_meat",5,9,1],["hide",3,6,1],["moss",3,6,1],["heartwood",1,1,.4]],"It eats the tops of trees and walks around everything smaller than itself, which is everything.",{way:"browse",rare:.4,group:[1,3],food:["leaves","berries","aether_fruit"],tame:7,mount:"ground",pack:24,ability:"slam",gathers:["leaves","berries","stick","moss"]}),x("Snowmantle",H({H:1,L:1.75,W:.95,leg:.19,foot:"hoof",head:"yak",hs:.56,neck:.36,rise:.15,tail:"plume",tl:.8,fur:90,ruff:34,skirt:.72,hump:.42}),"neutral",[f.FROZEN,f.HIGHLANDS],[[15262940,9071184,13154468,5917252],[11571320,10125424],[14207152],[2103312,3824256]],[120,17,3,5,.05,2.1],[["wool",2,4,1],["raw_meat",3,5,1],["hide",1,3,1],["horn",1,2,.8]],"In a blizzard they stand in a ring. There is usually room for one more.",{way:"wool",group:[2,4],food:["wheat","moss","sunroot"],tame:3,mount:"ground",pack:14,ability:"charge",gathers:["wool","snow"]}),x("Tidestrider",{plan:"bird",q:{H:.92,L:.78,W:.36,neck:.85,beak:.42,span:.95,tail:.3,crest:.42}},"passive",[f.MARSH,f.WETLANDS,f.STORM,f.MEADOW,f.JUNGLE],[[9087160,15265004,6978202,14195368],[16184556],[16054004,14214380],[16764992,16744512],[15771712,14710864]],[22,4,0,4.2,.6,1.2],[["feather",3,6,1],["raw_meat",1,1,1],["raw_fish",1,1,.5]],"Still for a minute, quick for a blink.",{way:"wade",group:[1,3],food:["raw_fish"],tame:3,eats:"none",gathers:["raw_fish","feather","shell"]}),x("Glint Jackdaw",{plan:"bird",q:{H:.17,L:.42,W:.22,neck:.12,beak:.13,span:.5,tail:.3,crest:.12}},"passive",[f.MEADOW,f.KINGDOM,f.HIGHLANDS,f.CRYSTAL,f.AMBER,f.SHADOW],[[2764356,3420228,2372668],[5921396,6969978],[4872858,8014490],[14217471,16769136],[3816004]],[10,2,0,3.6,.35,.8],[["feather",1,3,1],["silver_ore",1,1,.2]],"Whatever you put down, it was going to need.",{way:"thief",group:[1,3],food:["berries","bread","raw_meat"],tame:2,eats:"none",gathers:["silver_ore","crystal_shard","feather","flint"]}),x("Echo Bat",{plan:"flyer",q:{span:.62,body:.42,bat:!0}},"passive",[f.REDWOOD,f.CRYSTAL,f.SHADOW,f.KINGDOM,f.MARSH,f.JUNGLE,f.OBSIDIAN,f.HIGHLANDS,f.MUSHROOM],[[5915728,4866136,6967360],[11045008,10127480],[15769760,14192816],[16765024,16748640],[10115696,8018576,11037264]],[9,3,0,5.4,.1,.9],[["membrane",1,1,.35],["fang",1,1,.3]],"By day the ceiling is full of folded ones. Walk softly, or do not and see.",{way:"roost",flies:!0,nocturnal:!0,cave:!0,group:[3,6],food:["berries","moonmelon"],tame:2,eats:"none",gathers:["spore_sac","berries"]}),x("Glass Skimmer",{plan:"flyer",q:{span:.62,body:.34,dart:!0}},"passive",[f.WETLANDS,f.MARSH,f.LUMINOUS,f.DREAM,f.MEADOW,f.MYSTIC],[[2787978,3824304,9058922,5933610],[12644576],[1714746,2759226],[16738890,5304512],[6353151,16748768,12648304]],[6,1,0,4.2,.4,.6],[["glasswing",1,2,1],["slime",1,1,.2]],"It hangs in one place, and then it hangs in another.",{way:"dart",flies:!0,group:[2,4],food:["slime","flower"],tame:1,eats:"none",gathers:["glasswing"]}),x("Honeywing Swarm",{plan:"swarm",q:{r:.42,bee:.13,n:22}},"neutral",[f.MEADOW,f.AMBER,f.MYSTIC,f.DREAM,f.HIGHLANDS],[[15773744,15243816],[15255672,16048288],[3810840,2759200],[1313800],[15267071]],[26,5,0,5.6,0,1.4],[["honeycomb",1,2,1],["beeswax",1,3,1],["venom",1,1,.25]],"They have nothing against you. Carry a torch and they have even less.",{way:"hive",flies:!0,element:"nature",food:["flower","lavender"],tame:3,eats:"none",gathers:["honeycomb","beeswax"]}),x("Shoreclaw",{plan:"crab",q:{H:.42,W:.92}},"neutral",[f.STORM,f.DUNES,f.MARSH,f.WETLANDS,f.MEADOW],[[13130298,3832458,9063034,14192712],[16046256,15255720],[9054762,2379870,15773792],[1053720],[6349008,16765040]],[58,13,8,3.6,0,1.7],[["crab_meat",2,4,1],["chitin",1,3,1],["shell",1,1,.3]],"From the front it is all door. Walk round.",{way:"claws",group:[1,3],food:["raw_fish","raw_meat"],tame:4,eats:"none",gathers:["shell","sand","raw_fish"]}),x("Briar Snare",{plan:"snare",q:{H:1.7,W:1.5}},"predator",[f.JUNGLE,f.MUSHROOM,f.MARSH,f.SHADOW],[[4880948,3828292,5925418],[8034890],[12601946,10500730,14188602],[16769120],[14172250,10107530]],[70,17,2,0,0,2.6],[["thorn",2,5,1],["fiber",3,6,1],["venom",1,1,.5],["heartwood",1,1,.3]],"Count the bushes. Then count them again.",{way:"ambush",eats:"meat",element:"nature"}),x("Mire Ooze",{plan:"ooze",q:{H:.95,W:1.15}},"hostile",[f.MARSH,f.WETLANDS,f.MUSHROOM,f.SHADOW,f.JUNGLE,f.CRYSTAL,f.OBSIDIAN],[[4889178,5929648,9067162],[8437888],[9494688,10535167],[16056304],[12648304,8450303]],[54,11,0,3.4,0,1.4],[["slime",2,4,1],["clay",1,2,.5],["spore_sac",1,1,.15]],"Hit it and there are two. They are smaller, and they are cross.",{way:"split",cave:!0,group:[1,2],element:"nature"}),x("Hollow Archer",{plan:"biped",q:{H:1.85,W:.95,style:"bones"}},"hostile",[f.KINGDOM,f.SHADOW,f.OBSIDIAN,f.MARSH,f.DUNES,f.HIGHLANDS,f.MYSTIC],[[14997692,13682868,13154456],[4868714,5913146,3821640],[9071172,6975608],[7401680,12615935],[6353104,10514687]],[40,11,1,4,0,1.6],[["bone",2,4,1],["arrow",3,8,1],["cloth",1,2,.4],["flint_bow",1,1,.04]],"It missed its last shot, long ago, and has been practising since.",{way:"archer",cave:!0,nocturnal:!0,group:[1,2]})),Oe.forEach((e,t)=>{if(e.from!==void 0)for(let r of bt)r.biomes.includes(e.from)&&!r.biomes.includes(t)&&(r.biomes=[...r.biomes,t])});for(let[e,t]of[[f.SALT,["Glint Jackdaw","Cragram"]],[f.CORAL,["Drift Jelly","Shoreclaw","Glass Skimmer","Shellback"]],[f.PAPERBARK,["Quillback","Glow Deer","Honeywing Swarm","Loamback","Meadow Hare"]],[f.BAMBOO,["Mossback Bear","Tidestrider","Grovekin"]],[f.PETRIFIED,["Echo Bat","Shardtusk Boar","Loamback"]],[f.AURORA,["Snowmantle","Crystal Wolf","Echo Bat","Prism Stag","Quillback"]],[f.HEATHER,["Honeywing Swarm","Cragram","Meadow Hare","Snowmantle","Glint Jackdaw"]]])for(let r of t){let a=bt.find(i=>i.name===r);a.biomes.includes(e)||(a.biomes=[...a.biomes,e])}bt.push(x("Thistlehorn Goat",H({H:.62,L:.9,W:.36,leg:.07,foot:"hoof",head:"deer",hs:.3,neck:.3,rise:.8,tail:"stub",tl:.16,fur:46,ruff:10}),"neutral",[f.HIGHLANDS,f.FROZEN,f.HEATHER,f.KINGDOM],[[10128762,8023900,11576718],[15130056],[6049597],[2760984]],[30,6,2,4.6,.25,1.2],[["hide",1,2,1],["horn",1,1,.5],["raw_meat",1,2,.8]],"It eats thistles, rope, and once, memorably, a fence.",{horns:["crown","sweep","none"],group:[2,5],food:["leaves","fiber","wheat"],tame:2}),x("Velvet Mole",H({H:.2,L:.42,W:.2,leg:.03,foot:"claw",head:"fox",hs:.16,neck:.08,rise:.4,tail:"stub",tl:.12,fur:80,ruff:0}),"passive",[f.MEADOW,f.MARSH,f.REDWOOD,f.KINGDOM],[[4865868,6113874,3813944],[9072758],[14196904],[1576984]],[12,2,0,2.4,.5,.7],[["hide",1,1,.7],["claw",1,1,.4]],"It gardens the underworld and has never once seen its own garden.",{cave:!0,group:[1,3],food:["sunroot","moss"],tame:2}),x("Copperback Jackal",H({H:.5,L:.95,W:.3,leg:.07,foot:"paw",head:"fox",hs:.32,neck:.26,rise:.7,tail:"tuft",tl:.4,fur:40,ruff:8}),"predator",[f.DUNES,f.AMBER,f.SALT],[[11563066,10116142,12879948],[15257768],[6962462],[16762976]],[34,8,0,6.4,.1,1.4],[["hide",1,2,1],["fang",1,1,.6],["raw_meat",1,2,.8]],"It laughs at the edge of the firelight, hoping you drop something.",{group:[2,4],food:["raw_meat"],tame:3}),x("Stonehoof Ox",H({H:1.15,L:1.9,W:.95,leg:.2,foot:"hoof",head:"bear",hs:.6,neck:.42,rise:.3,tail:"tuft",tl:.5,fur:55,ruff:16}),"neutral",[f.MEADOW,f.HIGHLANDS,f.KINGDOM,f.HEATHER],[[6967608,5521452,8217160],[13350548],[4009246],[2365968]],[120,10,4,3.6,.15,1.8],[["hide",2,3,1],["raw_meat",2,4,1],["horn",1,2,.5]],"Slow as geology, and about as easy to argue with.",{horns:["sweep","crown","none"],group:[2,4],food:["wheat","leaves","sunroot"],tame:3,mount:"ground"}),x("Brindle Hyena",H({H:.58,L:1.1,W:.36,leg:.08,foot:"paw",head:"fox",hs:.34,neck:.3,rise:.75,tail:"tuft",tl:.36,fur:44,ruff:12}),"predator",[f.DUNES,f.SALT,f.AMBER,f.EMBER],[[11045212,9401162,7823420],[14205078],[4864032],[16758861]],[44,9,1,6.8,.05,1.5],[["hide",1,2,1],["fang",1,2,.7],["bone",1,2,.6]],"Everything it owns, it took from something slower.",{group:[3,5],food:["raw_meat","bone"],tame:4}),x("Pale Lynx",H({H:.46,L:.92,W:.3,leg:.07,foot:"paw",head:"fox",hs:.3,neck:.24,rise:.65,tail:"stub",tl:.2,fur:85,ruff:20}),"predator",[f.FROZEN,f.AURORA,f.HIGHLANDS],[[14212322,12765394,15265010],[16054010],[9082020],[8377599]],[36,9,0,7.2,.3,1.4],[["hide",1,2,1],["claw",1,2,.6]],"Snow with opinions. You will not hear it arrive.",{group:[1,2],food:["raw_meat","raw_fish"],tame:4,element:"frost"}),x("Tangleweb Spider",{plan:"spider",q:{H:.7,W:.9,legs:8}},"hostile",[f.REDWOOD,f.JUNGLE,f.SHADOW],[[4009766,3024416,4995626],[6969924],[13152352],[16732224]],[42,9,2,4.4,.1,1.6],[["silk",2,4,1],["venom",1,1,.4]],"Its webs are strung between centuries-old trees, and some of what they hold is centuries old too.",{ability:"web",group:[1,2]}),x("Gilded Scarab",{plan:"crab",q:{H:.3,W:.55}},"passive",[f.DUNES,f.EMBER,f.SALT],[[13214247,11042588,14728254],[9071136],[16771466],[1840136]],[16,3,6,2.8,.4,.8],[["shell",1,1,.8],["crystal_shard",1,1,.25]],"It rolls a ball of sun-warmed sand ahead of it, for reasons of its own.",{crystals:!0,group:[2,5],food:["leaves","fiber"],tame:2}),x("Moss Tortoise",{plan:"blob",q:{H:.72,W:1.25,style:"turtle"}},"passive",[f.MARSH,f.WETLANDS,f.REDWOOD,f.MUSHROOM],[[5929538,4876856,6982222],[13162656],[4021294],[2767390]],[80,3,12,1.6,.2,1],[["shell",1,1,.7],["moss",2,3,.8]],"A garden that walks. Small birds hold meetings on its back.",{group:[1,2],food:["leaves","moss","glowcap"],tame:2}),x("Quill Rat",H({H:.18,L:.4,W:.16,leg:.03,foot:"paw",head:"fox",hs:.15,neck:.08,rise:.45,tail:"tuft",tl:.3,fur:90,ruff:26}),"passive",[f.MEADOW,f.KINGDOM,f.AMBER],[[9075304,7299410,10259318],[14207922],[15261904],[1576968]],[10,2,1,3.4,.6,.6],[["hide",1,1,.6],["fiber",1,2,.7]],"It is mostly quills and appetite, in that order when frightened.",{group:[3,6],food:["berries","wheat","sunroot"],tame:1}),x("Duskmane Horse",H({H:1.05,L:1.6,W:.5,leg:.13,foot:"hoof",head:"deer",hs:.42,neck:.6,rise:.9,tail:"bush",tl:.7,fur:36,ruff:12}),"neutral",[f.MEADOW,f.HEATHER,f.KINGDOM,f.HIGHLANDS],[[4995632,6508606,3680543],[10126440],[2037006],[2759184]],[70,7,1,8.6,.3,1.6],[["hide",1,2,1],["raw_meat",1,2,.7]],"Bred by no one, owned by whoever it decides deserves it.",{group:[2,4],food:["sunroot","berries","wheat"],tame:3,mount:"ground"}),x("Ironjaw Badger",H({H:.34,L:.7,W:.34,leg:.05,foot:"claw",head:"bear",hs:.3,neck:.14,rise:.35,tail:"stub",tl:.14,fur:70,ruff:14}),"neutral",[f.REDWOOD,f.HIGHLANDS,f.MEADOW],[[6051404,4801596,7235676],[15262420],[2368030],[1315344]],[38,8,3,3.8,.05,1.1],[["hide",1,2,1],["claw",1,2,.7]],"Digs through roots, rock and, on one recorded occasion, a locked door.",{group:[1,2],food:["sunroot","raw_meat","glowcap"],tame:3}),x("Spore Hopper",{plan:"blob",q:{H:.4,W:.45,style:"jelly"}},"passive",[f.MUSHROOM,f.MARSH,f.SHADOW],[[11561664,10114222,13141204],[15258866],[16751328],[2756656]],[14,2,0,3.2,.5,.7],[["slime",1,2,1],["glowcap",1,1,.4]],"Every landing puffs a little cloud of spores, and every cloud smells faintly of rain.",{group:[2,5],food:["glowcap","moss"],tame:2}),x("Ash Hound",H({H:.55,L:1.05,W:.34,leg:.08,foot:"paw",head:"fox",hs:.34,neck:.28,rise:.7,tail:"tuft",tl:.42,fur:42,ruff:10}),"predator",[f.EMBER,f.OBSIDIAN,f.DUNES],[[4143676,3288624,5129800],[7232084],[16738858],[16752700]],[46,10,1,7,.05,1.5],[["hide",1,2,1],["fang",1,2,.7]],"It hunts the cooling edges of lava fields, where nothing else will follow.",{group:[2,4],food:["raw_meat"],tame:4,element:"fire"}),x("Briar Wolf",H({H:.6,L:1.2,W:.38,leg:.09,foot:"paw",head:"fox",hs:.36,neck:.3,rise:.7,tail:"bush",tl:.5,fur:66,ruff:18}),"predator",[f.REDWOOD,f.JUNGLE,f.SHADOW,f.AMBER],[[4478012,3688495,5398343],[12174500],[2897444],[16762957]],[52,11,1,7.4,.08,1.6],[["hide",1,2,1],["fang",1,2,.7],["raw_meat",1,2,.8]],"Thorns grow in its coat where old wounds closed. It wears its history.",{group:[2,4],food:["raw_meat"],tame:4,ability:"pounce"}),x("Crystal Mole",H({H:.22,L:.46,W:.22,leg:.03,foot:"claw",head:"fox",hs:.17,neck:.08,rise:.4,tail:"stub",tl:.1,fur:30,ruff:0}),"neutral",[f.CRYSTAL,f.SHADOW,f.MYSTIC],[[8022684,6707338,9404340],[12891360],[10479871],[2103344],[8382719]],[18,4,2,2.6,.4,.7],[["crystal_shard",1,2,.8],["hide",1,1,.6]],"It digs by sound, and the crystals in its fur ring like tiny bells.",{cave:!0,crystals:!0,group:[1,3],food:["glowcap","opal"],tame:3}),x("Sandstrider",{plan:"biped",q:{H:1.9,W:.8,style:"golem"}},"passive",[f.DUNES,f.SALT,f.AMBER],[[12757112,11441503,13941902],[15260864],[9072450],[2759692]],[40,5,0,7.8,.45,1.4],[["hide",1,2,1],["feather",1,2,.5]],"All legs and patience. It can outwalk a sandstorm, and has.",{group:[2,4],food:["leaves","sunroot"],tame:3}),x("Needleback",H({H:.4,L:.78,W:.4,leg:.06,foot:"paw",head:"bear",hs:.32,neck:.16,rise:.4,tail:"stub",tl:.16,fur:120,ruff:30}),"neutral",[f.AMBER,f.REDWOOD,f.JUNGLE],[[7229750,6046250,8545092],[14205078],[15261124],[1839624]],[34,7,5,3.2,.1,1.1],[["hide",1,2,1],["claw",1,2,.5]],"Hugging one is a story you tell exactly once.",{group:[1,3],food:["berries","sunroot","leaves"],tame:3}),x("Gloomrat",H({H:.24,L:.55,W:.2,leg:.04,foot:"claw",head:"fox",hs:.2,neck:.1,rise:.4,tail:"tuft",tl:.44,fur:60,ruff:6}),"hostile",[f.SHADOW,f.OBSIDIAN,f.MUSHROOM],[[3025459,2367272,3814466],[5590622],[9076636],[16728128]],[16,5,0,5.2,.05,.9],[["hide",1,1,.8],["bone",1,1,.5]],"It does not want your food. It wants your ankles.",{nocturnal:!0,cave:!0,group:[3,6]}),x("Heather Sheep",H({H:.55,L:.95,W:.45,leg:.07,foot:"hoof",head:"deer",hs:.3,neck:.26,rise:.7,tail:"stub",tl:.14,fur:130,ruff:24}),"passive",[f.HEATHER,f.HIGHLANDS,f.MEADOW],[[14208960,12892326,15130062],[15920351],[10127990],[2366484]],[26,3,0,3.8,.5,1],[["wool",2,3,1],["raw_meat",1,2,.8]],"A cloud that wandered off and grew legs.",{group:[3,6],food:["leaves","wheat","lavender"],tame:1,gathers:["fiber","leaves"]}),x("Marsh Newt",{plan:"blob",q:{H:.3,W:.4,style:"jelly"}},"passive",[f.MARSH,f.WETLANDS,f.MUSHROOM],[[8046415,6790206,9622629],[15917962],[16751164],[1976850]],[12,2,0,2.6,.5,.6],[["slime",1,1,.8]],"Bright as a warning, gentle as rain. The warning is for other things.",{group:[2,4],food:["moss","glowcap"],tame:2}),x("Pyre Beetle",{plan:"crab",q:{H:.34,W:.6}},"hostile",[f.EMBER,f.OBSIDIAN],[[9056028,7545874,10501152],[14191196],[16756794],[16734762]],[24,7,6,3.4,.05,1],[["shell",1,1,.8],["venom",1,1,.3]],"Its shell ticks like cooling iron, and for the same reason.",{element:"fire",group:[2,4]}),x("Frostmane Elk",H({H:1.1,L:1.6,W:.55,leg:.13,foot:"hoof",head:"deer",hs:.44,neck:.55,rise:.9,tail:"stub",tl:.2,fur:95,ruff:30}),"neutral",[f.FROZEN,f.AURORA,f.HIGHLANDS],[[12174543,10727098,13424094],[15791352],[8382719],[2767436],[12448511]],[85,9,2,6.4,.3,1.7],[["hide",2,3,1],["antler",1,2,.7],["raw_meat",2,3,1]],"Its breath makes weather. Small, private snowstorms follow it in spring.",{horns:["crown","sweep","none"],crystals:!0,group:[2,4],food:["leaves","berries"],tame:3,mount:"ground",element:"frost"}),x("Dust Grouse",{plan:"bird",q:{H:.42,L:.5,W:.3,neck:.16,beak:.14,span:.9,tail:.3,crest:.08}},"passive",[f.DUNES,f.MEADOW,f.SALT],[[11836014,10257498,13151874],[15129020],[7231030],[1840138]],[12,2,0,4.2,.65,.7],[["feather",1,3,1],["raw_meat",1,1,.8]],"It bathes in dust, sings at dawn, and explodes into the air when stepped near.",{group:[2,5],food:["wheat","fiber"],tame:1}),x("Tunnel Worm",{plan:"serpent",q:{L:3.4,W:.5,mane:!1}},"hostile",[f.SHADOW,f.OBSIDIAN,f.CRYSTAL],[[6179422,4995662,7429232],[10259092],[3812412],[16765498]],[55,11,3,4.8,.02,1.8],[["hide",1,2,1],["fang",1,2,.6],["crystal_shard",1,1,.3]],"Miners hear it before they see it: a sound like the mountain chewing.",{cave:!0,group:[1,2]}),x("Amber Scorpion",{plan:"crab",q:{H:.36,W:.7}},"predator",[f.DUNES,f.AMBER,f.EMBER],[[13077037,11039007,14526010],[15256714],[8015120],[1839108]],[28,9,5,4.2,.1,1.2],[["venom",1,2,.8],["shell",1,1,.7],["claw",1,1,.5]],"Fossilised once, it decided not to stay that way.",{nocturnal:!0,group:[1,3],food:["raw_meat"],tame:4}),x("Elder Stag",H({H:1.25,L:1.8,W:.6,leg:.15,foot:"hoof",head:"deer",hs:.5,neck:.66,rise:.95,tail:"stub",tl:.2,fur:60,ruff:20}),"neutral",[f.REDWOOD,f.KINGDOM,f.MYSTIC],[[8217160,6967608,9664090],[14470058],[13214247],[2759694]],[95,10,2,6.8,.4,1.8],[["antler",1,2,1],["hide",2,3,1],["raw_meat",2,3,1]],"Old enough that the forest checks with it before changing seasons.",{horns:["crown"],rare:.35,group:[1,2],food:["leaves","aether_fruit","glowcap"],tame:4,mount:"ground"}),x("Coal Crab",{plan:"crab",q:{H:.42,W:.8}},"neutral",[f.EMBER,f.OBSIDIAN,f.SHADOW],[[3485742,2696484,4537914],[7232078],[16742954],[16756796]],[30,7,7,3,.15,1.1],[["shell",1,2,.9],["claw",1,1,.6]],"Warm to the touch. In winter, other creatures queue up to stand near one.",{cave:!0,group:[2,4],food:["raw_fish","leaves"],tame:3}),x("Mist Panther",H({H:.62,L:1.3,W:.4,leg:.1,foot:"paw",head:"fox",hs:.38,neck:.32,rise:.7,tail:"bush",tl:.66,fur:58,ruff:12}),"predator",[f.MYSTIC,f.DREAM,f.SHADOW],[[9407152,8025760,10854852],[14210282],[6051968],[12448511]],[58,12,1,7.8,.25,1.6],[["hide",1,2,1],["claw",1,2,.7]],"It is standing somewhere else by the time you finish seeing it.",{ability:"blink",rare:.3,group:[1,1],food:["raw_meat","moonmelon"],tame:5,element:"arcane"}),x("Sable Marten",H({H:.3,L:.66,W:.22,leg:.05,foot:"paw",head:"fox",hs:.24,neck:.18,rise:.55,tail:"bush",tl:.5,fur:88,ruff:14}),"neutral",[f.REDWOOD,f.FROZEN,f.HIGHLANDS],[[4863011,3811354,6046768],[14203274],[2365192],[1313796]],[20,5,0,6.2,.35,.9],[["hide",1,1,.9],["claw",1,1,.4]],"It steals shiny things and, occasionally, hearts.",{group:[1,3],food:["berries","raw_meat"],tame:3}),x("Sunplume Finch",{plan:"bird",q:{H:.22,L:.3,W:.16,neck:.08,beak:.09,span:.55,tail:.22,crest:.1}},"passive",[f.MEADOW,f.AMBER,f.LUMINOUS,f.HEATHER],[[15906876,15246634,16764766],[16774096],[14182942],[1839108]],[8,1,0,5.4,.7,.5],[["feather",1,2,1]],"A spark with wings. Whole dawns are organised around its opinion.",{flies:!0,group:[3,6],food:["berries","fiber"],tame:1}),x("Dusk Owl",{plan:"bird",q:{H:.5,L:.55,W:.34,neck:.1,beak:.12,span:1.3,tail:.3,crest:.16}},"neutral",[f.SHADOW,f.REDWOOD,f.FROZEN],[[6182478,4998718,7498334],[13287336],[3352861],[16762957]],[22,6,0,6.4,.3,1.1],[["feather",1,3,1],["raw_meat",1,1,.7]],"It knows everything that happens in its wood after dark, and approves of very little.",{flies:!0,nocturnal:!0,group:[1,2],food:["raw_meat"],tame:3}),x("Cloudwhale",{plan:"flyer",q:{span:4.6,body:1.5,ray:!0}},"passive",[f.STORM,f.DREAM,f.HIGHLANDS],[[10467017,8888504,12373982],[15923194],[7244456],[2373708]],[300,6,2,5.2,.1,3],[["membrane",2,4,1],["hide",2,3,.8]],"It swims the sky the way its cousins swim the sea, and sings to both.",{flies:!0,rare:.3,group:[1,2],food:["glowcap","aether_fruit"],tame:5,mount:"air"}),x("Ember Kite",{plan:"bird",q:{H:.55,L:.7,W:.3,neck:.14,beak:.16,span:1.6,tail:.42,crest:.05}},"predator",[f.EMBER,f.DUNES,f.OBSIDIAN],[[9059102,7548694,10504742],[15249530],[16747068],[16762957]],[30,8,0,8.2,.1,1.2],[["feather",1,3,1],["raw_meat",1,2,.8]],"It rides the heat off lava fields and takes whatever the thermals provide.",{flies:!0,element:"fire",group:[1,3],food:["raw_meat"],tame:4}),x("Frostwing Bat",{plan:"flyer",q:{span:1.1,body:.4}},"neutral",[f.FROZEN,f.SHADOW,f.CRYSTAL],[[12175833,10729161,13689070],[15266554],[8382719],[2771562]],[16,5,0,6.8,.3,.9],[["membrane",1,2,1],["fang",1,1,.4]],"It sleeps in caves of ice, upside down, dreaming of summer.",{flies:!0,cave:!0,nocturnal:!0,element:"frost",group:[2,5],food:["berries","glowcap"],tame:2}),x("Gossamer Moth",{plan:"flyer",q:{span:.8,body:.36}},"passive",[f.LUMINOUS,f.DREAM,f.MYSTIC],[[15918839,14995696,16777215],[16644351],[13215464],[3811916]],[9,1,0,3.8,.6,.6],[["silk",1,2,.9]],"Its wings are rumours of wings, and somehow sufficient.",{flies:!0,group:[2,4],food:["lavender","flower"],tame:1}),x("Thunderhawk",{plan:"bird",q:{H:.85,L:1.05,W:.45,neck:.2,beak:.24,span:2.4,tail:.5,crest:.14}},"predator",[f.THUNDER,f.STORM,f.HIGHLANDS],[[5003896,4082792,6188692],[14542578],[16765498],[16771466]],[64,13,1,9.4,.05,1.6],[["feather",2,4,1],["raw_meat",1,2,.9]],"Lightning is just the noise it makes arriving.",{flies:!0,element:"storm",ability:"pounce",group:[1,2],food:["raw_meat"],tame:5,mount:"air"}),x("Bloom Hummer",{plan:"bird",q:{H:.14,L:.2,W:.1,neck:.05,beak:.14,span:.3,tail:.12,crest:.04}},"passive",[f.JUNGLE,f.LUMINOUS,f.DREAM],[[4114810,3126377,6219930],[15925224],[16735882],[1053704]],[6,1,0,7.6,.6,.4],[["feather",1,1,.8]],"Nine hundred heartbeats a minute, all of them delighted.",{flies:!0,group:[2,5],food:["flower","lavender"],tame:1}),x("Ashen Crow",{plan:"bird",q:{H:.4,L:.52,W:.26,neck:.1,beak:.15,span:1.05,tail:.34,crest:.03}},"neutral",[f.SHADOW,f.OBSIDIAN,f.KINGDOM],[[3486268,2762800,4472654],[6183014],[1644320],[16758861]],[18,5,0,6.6,.35,.9],[["feather",1,2,1]],"It collects secrets and trades them for buttons, string, and shinier secrets.",{flies:!0,group:[2,5],food:["berries","raw_meat"],tame:2,gathers:["fiber","crystal_shard"]}),x("Skyjelly",{plan:"blob",q:{H:.9,W:.8,style:"jelly"}},"passive",[f.STORM,f.DREAM,f.MYSTIC],[[11065586,9422058,12904698],[15398911],[16756960],[16777215],[10479871]],[24,3,0,2.4,.3,1.2],[["slime",1,2,1],["membrane",1,1,.6]],"Rain that decided to stay up a while.",{flies:!0,group:[2,4],food:["glowcap"],tame:2}),x("Vapour Wisp",{plan:"blob",q:{H:.6,W:.45,style:"wisp"}},"neutral",[f.MYSTIC,f.MARSH,f.DREAM],[[12448511,10872570,14220031],[16777215],[8382719],[16777215],[10479871]],[20,6,0,5,.4,1],[["aether_dust",1,2,.8]],"Fog with a grudge, or a blessing, depending on the day it has had.",{flies:!0,element:"arcane",group:[1,3],food:["opal","glowcap"],tame:3}),x("Sun Eagle",{plan:"bird",q:{H:.8,L:1,W:.44,neck:.2,beak:.22,span:2.3,tail:.46,crest:.1}},"predator",[f.HIGHLANDS,f.KINGDOM,f.AMBER],[[9071156,7690282,10517568],[16247504],[16765498],[16762957]],[58,12,1,9,.1,1.5],[["feather",2,4,1],["raw_meat",1,2,.9],["claw",1,1,.5]],"It looks down on kings, geographically and otherwise.",{flies:!0,group:[1,2],food:["raw_meat"],tame:5}),x("Ribbon Kite",{plan:"flyer",q:{span:1.5,body:.5,ray:!0}},"passive",[f.MEADOW,f.STORM,f.SALT],[[15921911,14869230,16777215],[16777215],[16735866],[2366508]],[20,3,0,5.6,.4,1.1],[["membrane",1,2,1],["feather",1,2,.7]],"It writes slow calligraphy on the wind and never signs it.",{flies:!0,group:[1,3],food:["raw_fish","berries"],tame:2}),x("Biting Swarm",{plan:"swarm",q:{r:.5,bee:.07,n:30}},"hostile",[f.MARSH,f.JUNGLE,f.WETLANDS],[[3814186,3025185,4669492],[6182214],[16765498],[1314568]],[26,4,0,6.2,0,1.4],[["slime",1,1,.6]],"Not one creature but a weather event with a grudge.",{flies:!0,group:[1,1]}),x("Lantern Swarm",{plan:"swarm",q:{r:.46,bee:.06,n:26}},"passive",[f.LUMINOUS,f.MUSHROOM,f.DREAM],[[16771466,16243822,16774064],[16776160],[16774064],[2760712],[16771466]],[14,1,0,3.4,.5,.8],[["aether_dust",1,1,.5]],"On summer nights they spell out words. Nobody has yet read a whole one.",{flies:!0,nocturnal:!0,group:[1,1],food:["lavender","flower"],tame:2}),x("Storm Petrel",{plan:"bird",q:{H:.3,L:.4,W:.2,neck:.08,beak:.1,span:.85,tail:.2,crest:.02}},"neutral",[f.STORM,f.SALT],[[5134950,4213848,6450810],[15791350],[2896956],[1843752]],[14,4,0,7.8,.3,.8],[["feather",1,2,1]],"Sailors swear it walks on the water. It is simply too quick to see otherwise.",{flies:!0,group:[2,5],food:["raw_fish"],tame:2}),x("Glide Draco",{plan:"flyer",q:{span:1.2,body:.55}},"passive",[f.JUNGLE,f.REDWOOD,f.AMBER],[[6211962,5026921,7657870],[14219208],[16756796],[1319950]],[18,3,0,6,.45,.8],[["membrane",1,2,1],["hide",1,1,.7]],"Not flying, exactly. Falling, with great confidence and style.",{flies:!0,group:[2,4],food:["berries","flower"],tame:2}),x("Lunar Moth",{plan:"flyer",q:{span:1.05,body:.44}},"passive",[f.DREAM,f.AURORA,f.MYSTIC],[[14214391,12767982,15397373],[16251647],[10467048],[2765904],[12448511]],[11,1,0,4.2,.55,.7],[["silk",1,2,.9],["aether_dust",1,1,.3]],"It navigates by a moon that only it can see.",{flies:!0,nocturnal:!0,group:[1,3],food:["lavender","glowcap"],tame:2}),x("Carrion Vulture",{plan:"bird",q:{H:.7,L:.85,W:.4,neck:.3,beak:.18,span:2.1,tail:.4,crest:0}},"neutral",[f.DUNES,f.SALT,f.EMBER],[[4997688,4077100,6181702],[14207920],[13214247],[16747102]],[34,7,0,6.8,.2,1.3],[["feather",2,3,1],["bone",1,2,.6]],"Patient, professional, and never, ever early.",{flies:!0,group:[2,4],food:["raw_meat","bone"],tame:3}),x("Aether Ray",{plan:"flyer",q:{span:2.9,body:.9,ray:!0}},"neutral",[f.MYSTIC,f.CRYSTAL,f.DREAM],[[8019920,6835904,9598184],[14997759],[10479871],[15398911],[10479871]],[90,8,1,6.2,.2,2],[["membrane",1,3,1],["aether_dust",1,2,.7]],"It flies through the thin places in the world and comes back smelling of elsewhere.",{flies:!0,rare:.3,element:"arcane",group:[1,1],food:["aether_fruit","glowcap"],tame:5,mount:"air"}),x("Kelp Horse",{plan:"serpent",q:{L:1.1,W:.3,mane:!0,fish:"long"}},"passive",G,[[5020778,4098652,6468734],[14217928],[3042884],[1319950]],[26,3,0,3.6,.4,1],[["raw_fish",1,2,1],["fiber",1,2,.7]],"It grazes the kelp forests upright, swaying with the current like the plants it eats.",{swims:!0,group:[2,4],food:["leaves","raw_fish"],tame:2}),x("Garnet Grouper",{plan:"serpent",q:{L:1.5,W:.55,mane:!1,fish:"long"}},"neutral",G,[[10238540,8663114,11815516],[15255758],[6169652],[2756118]],[48,8,2,3.4,.1,1.4],[["raw_fish",2,3,1],["fang",1,1,.4]],"It owns one particular rock and has opinions about visitors.",{swims:!0,group:[1,2],food:["raw_fish"],tame:3}),x("Sailfin",{plan:"serpent",q:{L:.9,W:.24,mane:!0,fish:"long"}},"passive",G,[[8369881,6790340,10276330],[15792383],[16756796],[1452092]],[16,2,0,6.4,.55,.8],[["raw_fish",1,2,1]],"Whole schools turn as one, flashing like a mirror someone keeps dropping.",{swims:!0,group:[4,8],food:["leaves"],tame:1}),x("Deep Angler",{plan:"serpent",q:{L:1.8,W:.6,mane:!1,fish:"long"}},"predator",G,[[3028032,2304048,3949648],[6187640],[10479871],[16771466],[10479871]],[70,14,1,4.6,0,1.8],[["raw_fish",2,3,1],["fang",1,2,.7],["aether_dust",1,1,.3]],"In the dark below, its light is the last kind thing you will see.",{swims:!0,nocturnal:!0,group:[1,2],food:["raw_fish"],tame:5}),x("Hammerjaw Shark",{plan:"serpent",q:{L:3.6,W:.8,mane:!1,fish:"long"}},"predator",G,[[6188668,5004394,7505044],[15660280],[3556430],[1317922]],[150,22,3,7.4,0,2.4],[["raw_fish",3,5,1],["fang",2,3,.9]],"The reef shark files reports to this one.",{swims:!0,ability:"pounce",group:[1,2],food:["raw_meat","raw_fish"],tame:6}),x("Spined Lionfish",{plan:"serpent",q:{L:.8,W:.3,mane:!0,fish:"long"}},"hostile",G,[[12868156,11422256,14315084],[16247e3],[8006678],[2756102]],[30,9,1,3.8,.05,1.2],[["venom",1,2,.9],["raw_fish",1,2,1]],"Beautiful, venomous, and entirely aware of both facts.",{swims:!0,group:[1,3]}),x("Pearl Clam",{plan:"blob",q:{H:.5,W:.9,style:"turtle"}},"passive",G,[[13220046,11838138,14602466],[16248567],[16763104],[2759724],[16774138]],[36,1,8,.6,.8,.7],[["shell",1,2,1],["aether_dust",1,1,.2]],"It spends a decade making one small, perfect decision.",{swims:!0,group:[2,5],food:["leaves"],tame:2}),x("Tidal Eel",{plan:"serpent",q:{L:2.2,W:.34,mane:!1,fish:"long"}},"neutral",G,[[4091486,3300430,5145200],[13166800],[2376762],[16762957]],[40,9,0,5.6,.2,1.6],[["raw_fish",1,3,1],["slime",1,1,.5]],"It knots itself around reef stones and unties itself for meals.",{swims:!0,group:[1,3],food:["raw_fish"],tame:3}),x("Coral Crab",{plan:"crab",q:{H:.44,W:.85}},"neutral",G,[[15235722,13918836,16225442],[16769252],[11026002],[2887188]],[30,7,5,2.8,.2,1.1],[["shell",1,2,.9],["raw_fish",1,1,.7]],"A piece of the reef that occasionally walks off with itself.",{swims:!0,group:[2,4],food:["leaves","raw_fish"],tame:2}),x("Frostfin Salmon",{plan:"serpent",q:{L:1,W:.28,mane:!1,fish:"long"}},"passive",G,[[10274009,8695505,11852014],[16248044],[15239834],[1846332]],[18,2,0,6.8,.5,.9],[["raw_fish",1,2,1]],"It swims up frozen rivers to a place it has never seen and knows exactly.",{swims:!0,element:"frost",group:[3,7],food:["berries"],tame:1}),x("Gulper Eel",{plan:"serpent",q:{L:2.8,W:.5,mane:!1,fish:"long"}},"predator",G,[[3945540,3024950,5129304],[7234680],[2367022],[12448511]],[85,16,1,5.2,0,2],[["raw_fish",2,3,1],["fang",1,2,.6],["slime",1,2,.7]],"Mostly mouth, entirely patient. The deep provides, eventually.",{swims:!0,nocturnal:!0,group:[1,2],food:["raw_fish"],tame:6}),x("Lantern Shark",{plan:"serpent",q:{L:2.2,W:.5,mane:!1,fish:"long"}},"predator",G,[[2899532,2241086,3952740],[10467017],[8382719],[12448511],[8382719]],[95,17,2,6.6,0,2.1],[["raw_fish",2,4,1],["fang",1,2,.8]],"Its flanks carry a constellation, and the constellation is a warning.",{swims:!0,nocturnal:!0,group:[1,3],food:["raw_fish"],tame:6}),x("Reef Mantis",{plan:"crab",q:{H:.4,W:.6}},"hostile",G,[[4114810,3126377,6219930],[15925224],[16735882],[1053704]],[34,12,3,4.6,.05,1.2],[["claw",1,2,.9],["shell",1,1,.6]],"Its punch lands faster than its shadow. Shells do not stop it; they slow it down slightly.",{swims:!0,group:[1,2]}),x("Velvet Octopus",{plan:"blob",q:{H:.8,W:.8,style:"jelly"}},"neutral",G,[[8010334,6696014,9587314],[15255770],[4988474],[2756126]],[38,8,0,3.8,.35,1.4],[["slime",1,3,1],["raw_fish",1,2,.8]],"It solves problems for the joy of it, then eats the solutions.",{swims:!0,group:[1,2],food:["raw_fish"],tame:3}),x("Spineback Turtle",{plan:"blob",q:{H:.8,W:1.35,style:"turtle"}},"neutral",G,[[5140062,4217934,6193264],[13689036],[3032120],[1845792]],[110,8,14,2.4,.15,1.2],[["shell",1,2,1],["raw_fish",1,2,.8]],"Sharks bite it once. The lesson is permanent, and so is the turtle.",{swims:!0,group:[1,2],food:["leaves","raw_fish"],tame:3,mount:"ground"}),x("Ghost Koi",{plan:"serpent",q:{L:1.2,W:.3,mane:!0,fish:"long"}},"passive",G,[[15921911,15000814,16777215],[16777215],[16756936],[4990008],[16769262]],[22,2,0,4.4,.5,1],[["aether_dust",1,1,.4],["raw_fish",1,1,.7]],"It appears in still water where nothing was thrown and nothing was caught.",{swims:!0,rare:.35,group:[1,3],food:["flower","glowcap"],tame:3}),x("Brine Serpent",{plan:"serpent",q:{L:4.4,W:.55,mane:!0}},"predator",G,[[4095114,3304056,5149342],[13692140],[2380382],[16762957]],[130,20,2,6.8,0,2.4],[["hide",1,3,1],["raw_fish",2,4,1],["fang",1,2,.7]],"Old sailors call the long waves by its name, and lower their voices.",{swims:!0,ability:"pounce",group:[1,2],food:["raw_fish","raw_meat"],tame:6}),x("Ocean Sunfish",{plan:"blob",q:{H:1.6,W:1.5,style:"jelly"}},"passive",G,[[10135732,8950942,11714248],[15265522],[7240840],[2371642]],[90,2,1,2,.5,1.4],[["raw_fish",2,3,1],["membrane",1,2,.7]],"A door of a fish, drifting sideways through its enormous life.",{swims:!0,group:[1,2],food:["slime","leaves"],tame:3}),x("Needlefish School",{plan:"swarm",q:{r:.6,bee:.16,n:24}},"passive",G,[[13227742,11846862,14608622],[16251901],[8164516],[1844780]],[30,3,0,7.4,.6,1],[["raw_fish",2,3,1]],"A silver argument, settled at speed.",{swims:!0,group:[1,1],food:["leaves"],tame:2}),x("Kraken Whelp",{plan:"blob",q:{H:2.2,W:2.1,style:"jelly"}},"hostile",G,[[6171726,4989502,7617120],[13214394],[3019814],[16735820]],[380,26,4,4.8,0,3.4],[["slime",3,5,1],["fang",2,3,.8],["aether_dust",1,2,.5]],"Only a whelp. The ships it has taken were, admittedly, small ones.",{swims:!0,nocturnal:!0,group:[1,1]}),x("The Gravemaw",{plan:"serpent",q:{L:7.5,W:1.3,mane:!1,fish:"long"}},"predator",G,[[2304563,1712167,3160644],[5134950],[1317408],[16728128]],[640,32,5,6.4,0,3.4],[["fang",3,5,1],["raw_fish",4,6,1],["hide",2,4,1]],"Wrecks on the deep floor are arranged around nothing, like an audience. This is why.",{swims:!0,nocturnal:!0,rare:.4,group:[1,1],food:["raw_meat"],tame:8}),x("Widow Squid",{plan:"blob",q:{H:1.7,W:1.2,style:"jelly"}},"predator",G,[[2761784,2104108,3682122],[6182008],[12448511],[16728128],[8382719]],[170,21,1,6.2,0,2.6],[["slime",2,4,1],["aether_dust",1,1,.4]],"It wears the dark like a veil and lifts it for no one twice.",{swims:!0,nocturnal:!0,group:[1,2],food:["raw_fish"],tame:7}),x("Thornback Ray",{plan:"flyer",q:{span:2.8,body:.85,ray:!0}},"neutral",G,[[7232068,6048312,8548442],[15260872],[4535590],[2365968]],[85,11,3,4.4,.15,2],[["membrane",1,2,1],["fang",1,1,.5],["raw_fish",1,2,.8]],"It sleeps in the sand with only its opinions above it.",{swims:!0,group:[1,2],food:["raw_fish"],tame:4,mount:"ground"}),x("Emberscale Fish",{plan:"serpent",q:{L:.9,W:.26,mane:!1,fish:"long"}},"passive",G,[[15235626,13918750,16225338],[16769200],[11025936],[2756612],[16756796]],[18,3,0,5.8,.5,.9],[["raw_fish",1,2,1]],"It schools where warm currents rise off ember shores, glowing faintly like banked coals.",{swims:!0,element:"fire",group:[3,7],food:["leaves"],tame:1}),x("Crystal Jelly",{plan:"blob",q:{H:1,W:.8,style:"jelly"}},"passive",G,[[12448511,10872570,14220031],[16777215],[10479871],[16777215],[8382719]],[20,3,0,2,.4,1.1],[["crystal_shard",1,2,.7],["slime",1,1,.8]],"A chandelier that drifts, stings politely, and apologises in light.",{swims:!0,crystals:!0,group:[2,5],food:["glowcap"],tame:2}),x("Sawtooth Barracuda",{plan:"serpent",q:{L:1.9,W:.36,mane:!1,fish:"long"}},"predator",G,[[8161940,6846078,9740972],[14542570],[5003874],[16762957]],[55,13,1,8.8,0,1.8],[["raw_fish",1,3,1],["fang",1,2,.8]],"It does not chase. It arrives, which is faster.",{swims:!0,ability:"pounce",group:[2,4],food:["raw_fish"],tame:5}),x("Deepmaw Leviathan",{plan:"serpent",q:{L:11,W:1.9,mane:!0,fins:!0}},"predator",G,[[2041651,1515046,2766146],[4082780],[988186],[8382719]],[900,38,6,6.8,0,4.2],[["fang",4,6,1],["raw_fish",5,8,1],["hide",3,5,1],["aether_dust",2,3,.8]],"Below the light, below the songs of whales, something keeps the trench swept clean of everything. It is not the current.",{swims:!0,nocturnal:!0,rare:.3,group:[1,1],food:["raw_meat"],tame:9}),x("Bubble Crab",{plan:"crab",q:{H:.3,W:.5}},"passive",G,[[11065576,9422042,12904692],[15792895],[6198452],[1846332]],[14,2,3,3,.5,.7],[["shell",1,1,.7]],"It blows a bubble and lives in it briefly, like a thought.",{swims:!0,group:[2,5],food:["leaves"],tame:1}),x("Tidesinger Whale",{plan:"serpent",q:{L:8.5,W:1.6,mane:!0,fins:!0}},"neutral",G,[[5009044,4086910,6193836],[14215412],[2902632],[12448511]],[520,14,3,5.4,.1,3.4],[["raw_fish",4,6,1],["membrane",2,3,.8],["bone",2,3,.7]],"Its song carries through the whole ocean, and the whole ocean slows down to listen.",{swims:!0,group:[1,3],food:["raw_fish","glowcap"],tame:6}),x("Crown Urchin",{plan:"crab",q:{H:.36,W:.55}},"passive",G,[[3352366,2694692,4534844],[6177872],[16735866],[1313294]],[18,4,7,1.4,.6,.8],[["shell",1,1,.8],["venom",1,1,.3]],"A crown of needles on a very slow king.",{swims:!0,group:[2,5],food:["leaves"],tame:2}),x("Mudskipper Hound",H({H:.4,L:.8,W:.3,leg:.06,foot:"paw",head:"fox",hs:.28,neck:.2,rise:.55,tail:"tuft",tl:.4,fur:30,ruff:6}),"neutral",[f.MARSH,f.WETLANDS,f.SALT],[[8030814,6846544,9215088],[14213312],[5135418],[2366992]],[30,6,0,5.4,.25,1.1],[["hide",1,2,1],["raw_fish",1,1,.7]],"Half the day it is a fish with ambitions; the other half, a dog with regrets. It regrets nothing.",{swims:!0,amph:!0,group:[2,4],food:["raw_fish","raw_meat"],tame:2}),x("River Otter",H({H:.3,L:.72,W:.24,leg:.05,foot:"paw",head:"fox",hs:.24,neck:.18,rise:.5,tail:"bush",tl:.55,fur:80,ruff:10}),"passive",[f.MEADOW,f.WETLANDS,f.REDWOOD,f.KINGDOM],[[7229750,6046250,8545092],[14205078],[4534300],[1313796]],[20,4,0,6.6,.35,.9],[["hide",1,1,.9],["raw_fish",1,1,.6]],"It treats the whole river as a staircase built for sliding down.",{swims:!0,amph:!0,group:[2,4],food:["raw_fish"],tame:2,gathers:["raw_fish","shell"]}),x("Bog Frog",{plan:"blob",q:{H:.34,W:.42,style:"jelly"}},"passive",[f.MARSH,f.WETLANDS,f.MUSHROOM],[[6200396,5147198,7647838],[15919280],[3829292],[16762957]],[11,2,0,3.4,.55,.6],[["slime",1,1,.8]],"Its song is the marsh keeping time.",{swims:!0,amph:!0,group:[2,5],food:["fiber","moss"],tame:1}),x("Snapjaw Turtle",{plan:"blob",q:{H:.55,W:.95,style:"turtle"}},"neutral",[f.MARSH,f.WETLANDS,f.JUNGLE],[[6057538,5004342,7241808],[14211240],[3820072],[2366992]],[55,11,10,2.6,.1,1.2],[["shell",1,1,.9],["raw_meat",1,2,.8]],"It is a stone, right up until it is a trap.",{swims:!0,amph:!0,group:[1,2],food:["raw_fish","raw_meat"],tame:3}),x("Lagoon Drake",H({H:.7,L:1.5,W:.45,leg:.1,foot:"claw",head:"bear",hs:.44,neck:.4,rise:.5,tail:"tuft",tl:.8,fur:24,ruff:8}),"predator",[f.CORAL,f.MARSH,f.JUNGLE],[[4098684,3305567,5153935],[13692128],[2380356],[16762957]],[75,14,3,6.4,.05,1.8],[["hide",1,2,1],["fang",1,2,.7],["raw_fish",1,2,.8]],"It hunts the shoreline in both directions: out of the water, and into it.",{swims:!0,amph:!0,ability:"pounce",group:[1,2],food:["raw_meat","raw_fish"],tame:5}),x("Scalejaw Croc",H({H:.5,L:2.1,W:.6,leg:.09,foot:"claw",head:"bear",hs:.5,neck:.3,rise:.2,tail:"tuft",tl:1.1,fur:6,ruff:0,plates:22}),"predator",[f.MARSH,f.JUNGLE,f.WETLANDS],[[6188614,5135416,7504471],[14473384],[3819050],[16732224]],[110,18,6,5.2,0,2.1],[["hide",2,3,1],["fang",1,2,.8],["raw_meat",2,3,1]],"A log with a legal claim on the whole riverbank.",{swims:!0,amph:!0,ability:"pounce",group:[1,2],food:["raw_meat"],tame:6}),x("Rain Salamander",{plan:"blob",q:{H:.3,W:.44,style:"jelly"}},"passive",[f.WETLANDS,f.REDWOOD,f.LUMINOUS],[[5012953,4090564,6460138],[15923199],[16756796],[1319996]],[13,2,0,3,.5,.6],[["slime",1,1,.8]],"It comes out when it rains to check that the world is still wet. It always is.",{swims:!0,amph:!0,group:[2,4],food:["moss","fiber"],tame:1}),x("Tidal Wolf",H({H:.58,L:1.15,W:.37,leg:.09,foot:"paw",head:"fox",hs:.35,neck:.3,rise:.7,tail:"bush",tl:.5,fur:62,ruff:16}),"predator",[f.SALT,f.CORAL,f.WETLANDS],[[7240836,6056562,8557210],[14477540],[4346458],[8382719]],[54,11,1,7.6,.08,1.6],[["hide",1,2,1],["fang",1,2,.7]],"It hunts the tide line, where the sea keeps delivering dinner.",{swims:!0,amph:!0,group:[2,4],food:["raw_fish","raw_meat"],tame:4}),x("Swamp Stag",H({H:1.05,L:1.55,W:.55,leg:.13,foot:"hoof",head:"deer",hs:.46,neck:.55,rise:.9,tail:"stub",tl:.2,fur:55,ruff:14,moss:60}),"neutral",[f.MARSH,f.WETLANDS,f.MUSHROOM],[[6052930,5000246,7237200],[12895392],[3815976],[2366992]],[80,9,2,5.8,.3,1.7],[["antler",1,2,.7],["hide",1,2,1],["moss",1,2,.7]],"Moss grows on its antlers, and small frogs hold concerts there.",{swims:!0,amph:!0,horns:["crown","sweep","none"],group:[2,3],food:["leaves","moss"],tame:3,mount:"ground"}),x("Foam Crab",{plan:"crab",q:{H:.3,W:.55}},"passive",[f.SALT,f.CORAL,f.WETLANDS],[[15262418,14209210,16249570],[16776690],[11839624],[2366996]],[13,2,3,3.2,.5,.7],[["shell",1,1,.7]],"It wears the surf like a hat and loses it constantly.",{swims:!0,amph:!0,group:[3,6],food:["leaves"],tame:1}),x("Creek Serpent",{plan:"serpent",q:{L:2.4,W:.34,mane:!0}},"neutral",[f.WETLANDS,f.MEADOW,f.REDWOOD],[[8035404,6851134,9417310],[15659720],[5140014],[2761744]],[36,7,0,5.8,.3,1.4],[["hide",1,1,.8],["raw_fish",1,2,.8]],"It writes its name in the current, over and over, all summer.",{swims:!0,amph:!0,group:[1,3],food:["raw_fish"],tame:3}),x("Heron Stalker",{plan:"bird",q:{H:.85,L:.8,W:.32,neck:.5,beak:.3,span:1.5,tail:.3,crest:.06}},"neutral",[f.WETLANDS,f.MARSH,f.SALT],[[12174543,10727098,13424094],[15791352],[16765498],[2765888]],[26,8,0,5.2,.3,1.3],[["feather",1,3,1],["raw_fish",1,1,.7]],"It stands in the shallows like a rumour of a spear, then becomes one.",{swims:!0,amph:!0,group:[1,3],food:["raw_fish"],tame:3}),x("Dambuilder Beaver",H({H:.36,L:.75,W:.36,leg:.06,foot:"paw",head:"bear",hs:.3,neck:.16,rise:.4,tail:"stub",tl:.34,fur:84,ruff:10}),"passive",[f.WETLANDS,f.REDWOOD,f.MEADOW],[[7227948,6044962,8542776],[12886646],[4534300],[1313284]],[28,4,1,4.6,.35,1],[["hide",1,1,.9],["fiber",1,2,.7]],"It has never seen a river it could not improve, and it is right an annoying amount of the time.",{swims:!0,amph:!0,group:[2,3],food:["leaves","fiber","sunroot"],tame:2,gathers:["fiber","leaves"]}),x("Plated Newt",{plan:"blob",q:{H:.32,W:.46,style:"jelly"}},"neutral",[f.MARSH,f.CRYSTAL,f.WETLANDS],[[9071280,7887004,10256066],[14734578],[16762957],[2103344]],[17,4,6,2.8,.4,.7],[["slime",1,1,.7],["crystal_shard",1,1,.3]],"Armour first, questions later. It is still working on the questions.",{swims:!0,amph:!0,crystals:!0,group:[1,3],food:["moss","glowcap"],tame:2}),x("Marsh Lion",H({H:.75,L:1.5,W:.5,leg:.11,foot:"claw",head:"bear",hs:.46,neck:.36,rise:.6,tail:"tuft",tl:.6,fur:78,ruff:34}),"hostile",[f.MARSH,f.JUNGLE,f.WETLANDS],[[9075274,7825470,10259548],[14208158],[5589034],[16758861]],[88,15,2,7,.02,1.9],[["hide",1,3,1],["fang",1,2,.8],["claw",1,2,.7]],"The reeds part for it the way crowds part for bad news.",{swims:!0,amph:!0,ability:"pounce",group:[1,2]}),x("Otterhound",H({H:.44,L:.95,W:.3,leg:.07,foot:"paw",head:"fox",hs:.3,neck:.24,rise:.6,tail:"bush",tl:.5,fur:72,ruff:12}),"predator",[f.WETLANDS,f.MEADOW,f.REDWOOD],[[5521452,4535331,6508602],[11836022],[3022867],[1839110]],[38,9,0,7.2,.1,1.4],[["hide",1,2,1],["fang",1,1,.5]],"It hunts by splashing, which should not work, and yet.",{swims:!0,amph:!0,group:[2,3],food:["raw_fish","raw_meat"],tame:3}),x("Glowbelly Toad",{plan:"blob",q:{H:.38,W:.5,style:"jelly"}},"passive",[f.MARSH,f.LUMINOUS,f.MUSHROOM],[[5009052,4086916,6193840],[16771466],[2902632],[16762957],[16771466]],[14,2,0,2.8,.5,.7],[["slime",1,1,.8],["aether_dust",1,1,.25]],"Its belly lights its way to dinner, and dinner lights its way to it.",{swims:!0,amph:!0,nocturnal:!0,group:[2,5],food:["fiber","moss"],tame:1}),x("Estuary Ray",{plan:"flyer",q:{span:2.2,body:.7,ray:!0}},"neutral",G,[[9082020,7766671,10398397],[15791350],[5660523],[2106924]],[60,7,1,4.8,.2,1.8],[["membrane",1,2,1],["raw_fish",1,2,.8]],"Where the river gives up and becomes the sea, it keeps the peace.",{swims:!0,amph:!0,group:[1,2],food:["raw_fish"],tame:3}),x("Walking Catfish",{plan:"serpent",q:{L:1.1,W:.3,mane:!1,fish:"long"}},"neutral",[f.MARSH,f.WETLANDS,f.JUNGLE],[[7234136,6050376,8551022],[13287342],[4537651],[2366998]],[22,5,0,3.8,.3,1],[["raw_fish",1,2,1],["slime",1,1,.5]],"When its pond dries, it walks to a better one, whiskers first, entirely unbothered.",{swims:!0,amph:!0,group:[2,4],food:["leaves","raw_meat"],tame:2}),x("Kingfisher Drake",{plan:"bird",q:{H:.5,L:.6,W:.28,neck:.18,beak:.3,span:1.2,tail:.26,crest:.12}},"predator",[f.WETLANDS,f.SALT,f.MEADOW],[[2784473,2255556,4101354],[16249576],[16747068],[1054752]],[28,8,0,8.6,.15,1.1],[["feather",1,3,1],["raw_fish",1,1,.7]],"A thrown sapphire that comes back with a fish.",{flies:!0,group:[1,3],food:["raw_fish"],tame:3}));var pf=bt.length;vs(bt),bt.push(...os(f));var mf="plain.grass.stone.cobble.dirt.sand.snow.planks.bark.rings.brick.rune.ore.gem.ice.leaves.needles.marble.basalt.metal.cap.mossy.tilled.ash.grain.steel.rough.cloth.fur.scale.salt.coral.cracked.paper.bamboo.agate.strata.ashlar.slab.weave.tiles.skin".split(".");var P0=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];var z=(e,t)=>{let r=a=>Math.max(0,Math.min(255,Math.round((e>>a&255)*t)))<<a;return r(16)|r(8)|r(0)},fo=(e,t,r)=>{let a=i=>Math.round((e>>i&255)*(1-r)+(t>>i&255)*r)<<i;return a(16)|a(8)|a(0)};var gf=new y,je=(1+Math.sqrt(5))/2,O0=Math.hypot(1,je),_f=[[-1,je,0],[1,je,0],[-1,-je,0],[1,-je,0],[0,-1,je],[0,1,je],[0,-1,-je],[0,1,-je],[je,0,-1],[je,0,1],[-je,0,-1],[-je,0,1]].map(e=>P0(e,1/O0));var yn=new Map,dt=(e,t,r,a,i,o,s={})=>{yn.set(e,{id:e,name:t,cat:r,size:a,cost:i,draw:o,solid:[[-a[0]/2,0,-a[2]/2,a[0]/2,a[1],a[2]/2]],station:"workbench",desc:"",use:"none",hp:120,...s})},re=5659752,j=12619840,_e=9078416,cn=5937716,U0={glow:1.4},Fe=(e,t,r,a,i,o,s,n,l,h=!1)=>{for(let d=0;d<n;d++){let c=z(l,.88+e.r()*.24);h?e.box(i,o/n*.96,s,t,r-o/2+o/n*(d+.5),a,c):e.box(i/n*.96,o,s,t-i/2+i/n*(d+.5),r,a,c)}};function Je(e,t,r,a,i,o,s,n,l,h=.42){let d=Math.max(1,Math.round(o/(h*.72))),c=o/d;for(let u=0;u<d;u++){let p=-i/2-u%2*h*.4;for(;p<i/2;){let m=h*(.8+e.r()*.5),g=Math.max(-i/2,p),b=Math.min(i/2,p+m),v=t+(g+b)/2,M=r-o/2+(u+.5)*c;p+=m,b-g<.06||l?.(v,M)||e.box(b-g-.03,c-.03,s+e.r()*.05,v,M,a,z(n,.84+e.r()*.3))}}l||e.box(i-.02,o-.02,s-.06,t,r,a,z(n,.5))}var Qe=(e,t,r,a,i,o,s=.7)=>{for(let n=0;n<o;n++){let l=t+(e.r()-.5)*i,h=r-e.r()*s,d=e.r()*6.28;e.blade([l,h,a],[Math.cos(d)*.6,-.4,-.5+Math.sin(d)*.3],[Math.sin(d),.4,Math.cos(d)],.2,.13,z(cn,.75),fo(cn,12640352,e.r()*.6))}},un=(e,t,r=j)=>{for(let a of t)e.box(.06,.06,.05,a[0],a[1],a[2],r)},ht=(e,t,r,a,i,o=16747040)=>e.flame(t,r,a,i,o),na=(e,t,r,a,i,o=16758864,s=re)=>{e.box(i,i*.14,i,t,r,a,s),e.box(i*.72,i*1.1,i*.72,t,r+i*.62,a,o,{glow:1.5});for(let n of[-1,1])for(let l of[-1,1])e.box(i*.12,i*1.1,i*.12,t+n*i*.38,r+i*.62,a+l*i*.38,s);e.box(i*1.1,i*.4,i*1.1,t,r+i*1.36,a,s,{top:.3})},so=(e,t,r,a,i,o)=>{e.lathe(t,r,a,[[i*.3,0],[i*.45,i*.25],[i*.4,i*.55],[i*.15,i*.75],[i*.15,i]],6,()=>o,{glow:.7}),e.box(i*.26,i*.2,i*.26,t,r+i*1.05,a,9067060)},wn=(e,t,r,a,i,o)=>{let s=0;for(;s<i-.05;){let n=.05+e.r()*.05,l=o*(.7+e.r()*.28);e.box(n,l,.2,t-i/2+s+n/2,r+l/2,a,[9054762,2771594,5909114,2779722,11567152][Math.floor(e.r()*5)]),s+=n+.008}},fn=(e,t,r,a,i,o,s=11567359)=>{Qe(e,t,r+.1,a,i,o,.1);for(let n=0;n<o;n++){let l=t+(e.r()-.5)*i,h=a+(e.r()-.5)*.2,d=r+.12+e.r()*.16;for(let c=0;c<4;c++)e.blade([l,d,h],[Math.cos(c*1.57),.5,Math.sin(c*1.57)],[-Math.sin(c*1.57),0,Math.cos(c*1.57)],.09,.07,s,fo(s,16777215,.4),{glow:.15})}},F0=(e,t,r,a,i,o,s,n=j)=>{for(let l of[1,-1]){let h=[[t-i/2,r,a+.015*l],[t-i/2,r-o*.8,a+.015*l],[t,r-o,a+.015*l],[t+i/2,r-o*.8,a+.015*l],[t+i/2,r,a+.015*l]];e.face(l>0?h:h.reverse(),s,{edge:1.4});let d=[[t,r-o*.2,a+.03*l],[t-i*.22,r-o*.45,a+.03*l],[t,r-o*.7,a+.03*l],[t+i*.22,r-o*.45,a+.03*l]];e.face(l>0?d:d.reverse(),n,{edge:1.2})}},lt=(e,t,r,a,i,o=5294335)=>e.crystal([t,r-i/2,a],[0,1,0],i,i*.3,o,{glow:1.3},4),Lr=(e,t,r,a,i,o)=>{for(let s of[-1,1])for(let n of[-1,1])e.box(i,r,i,s*(t/2-i/2),r/2,n*(a/2-i/2),o)},Mn=(e,t,r,a,i,o)=>{e.lathe(t,0,r,[[a*.8,0],[a,i*.3],[a,i*.7],[a*.8,i],[0,i]],10,(s,n)=>s===3?z(o,.7):z(o,.85+n%3*.12));for(let s of[.18,.76])e.lathe(t,i*s,r,[[a*.98,0],[a*1.03,0],[a*1.03,i*.07],[a*.98,i*.07]],10,()=>re)},la=[[-1,0,-.125,1,2.5,.125]];for(let[e,t,r,a,,i]of ar){let o=r,s=z(fo(a,r,.45),1),n=e==="cinder"||e==="dusk"?10129568:14734524,l=c=>[[i,c]],h=(c,u,p,m,g,b={})=>dt(`${e}_${c}`,`${t} ${u}`,"Timber",p,l(m),g,{desc:`${t} framing.`,...b}),d=(c,u=2.5)=>{for(let p of[-.9,.9])c.box(.2,u,.25,p,u/2,0,s);c.box(1.62,.2,.24,0,.1,0,s),c.box(1.62,.2,.24,0,u-.1,0,s),un(c,[[-.9,.2,-.13],[.9,.2,-.13],[-.9,u-.2,-.13],[.9,u-.2,-.13]],re)};h("wall","timbered wall",[2,2.5,.25],4,c=>{d(c),c.box(1.6,2.1,.12,0,1.25,0,n,{edge:1.03});for(let u of[-1,1])c.box(.14,2.3,.2,u*.4,1.25,0,s,{rz:u*.34})},{solid:la}),h("plankwall","plank wall",[2,2.5,.25],4,c=>{d(c),Fe(c,0,1.25,0,1.6,2.1,.14,7,o)},{solid:la}),h("halfwall","half wall",[2,1.25,.25],2,c=>{d(c,1.25),Fe(c,0,.62,0,1.6,.85,.14,4,o,!0)},{solid:[[-1,0,-.125,1,1.25,.125]]}),h("window","window wall",[2,2.5,.25],4,c=>{d(c),Fe(c,0,.55,0,1.6,.75,.14,6,o),Fe(c,0,2.2,0,1.6,.25,.14,6,o),c.box(.16,1.2,.2,-.68,1.5,0,s),c.box(.16,1.2,.2,.68,1.5,0,s),c.box(1.2,1.1,.03,0,1.5,0,16760928,{glow:.7});for(let u of[-1,1])for(let p=-2;p<=2;p++)c.box(.035,1.6,.06,p*.3,1.5,0,re,{rz:u*.6});c.box(1.5,.1,.34,0,.94,0,s)},{solid:la}),h("doorway","doorway",[2,2.5,.25],3,c=>{for(let u of[-.85,.85])c.box(.3,2.5,.25,u,1.25,0,s);c.box(1.5,.3,.24,0,2.35,0,s);for(let u of[-1,1])c.box(.1,.5,.18,u*.58,2.1,0,s,{rz:u*.78});lt(c,0,2.35,-.14,.18)},{solid:[[-1,0,-.125,-.75,2.5,.125],[.75,0,-.125,1,2.5,.125],[-.75,2.25,-.125,.75,2.5,.125]]}),h("door","door",[1.5,2.25,.25],3,c=>{Fe(c,0,1.12,0,1.44,2.2,.1,5,o);for(let u of[.4,1.12,1.9])c.box(1.4,.14,.15,0,u,0,re);un(c,[-.5,0,.5].flatMap(u=>[.4,1.9].flatMap(p=>[[u,p,-.09],[u,p,.09]])),j),c.ring(.5,1.1,-.1,.08,.018,j),c.ring(.5,1.1,.1,.08,.018,j)},{use:"door",hinge:-.72,cost:[[i,3],["nails",2]]}),h("floor","floor",[2,.25,2],3,c=>{Fe(c,0,.17,0,2,.14,1.98,7,o);for(let u of[-.8,.8])c.box(1.96,.12,.16,0,.06,u,s)}),h("stairs","stairs",[2,2.5,2.5],5,c=>{for(let u=0;u<10;u++)c.box(1.7,.09,.3,0,.2+u*.25,1.12-u*.25,z(o,.92+c.r()*.16));for(let u of[-.9,.9])c.box(.14,.34,3.5,u,1.2,0,s,{rx:.785})},{solid:Array.from({length:10},(c,u)=>[-1,u*.25,1-u*.25,1,(u+1)*.25,1.25-u*.25])}),h("pillar","post",[.5,2.5,.5],1,c=>{c.box(.34,2.5,.34,0,1.25,0,s);for(let u of[.12,2.38])c.box(.46,.24,.46,0,u,0,o);c.box(.38,.08,.38,0,1.25,0,re)}),h("beam","beam",[2,.5,.5],1,c=>{c.box(2,.34,.34,0,.25,0,s);for(let u of[-.7,.7])c.box(.12,.4,.4,u,.25,0,re)}),h("fence","fence",[2,1.25,.25],2,c=>{for(let u of[-.9,.9])c.box(.18,1.2,.18,u,.6,0,s),c.box(.24,.1,.24,u,1.2,0,re);for(let u of[.3,.95])c.box(1.7,.12,.1,0,u,0,o);for(let u of[-1,1])c.box(.09,1.75,.07,0,.62,u*.03,o,{rz:u*1.2})},{solid:[[-1,0,-.125,1,1.25,.125]]}),h("gate","gate",[2,1.25,.25],3,c=>{Fe(c,0,.62,0,1.8,1,.09,7,o);for(let u of[.3,.95])c.box(1.84,.12,.14,0,u,0,s);c.box(.1,1.9,.12,0,.62,0,s,{rz:1.2})},{use:"door",hinge:-.92}),h("ladder","ladder",[1,2.5,.25],1,c=>{for(let u of[-.36,.36])c.box(.09,2.5,.09,u,1.25,.04,s);for(let u=0;u<8;u++)c.box(.7,.07,.07,0,.2+u*.31,0,o)},{solid:[],desc:"Hold jump to climb. Let go and you slide down gently."}),h("bridge","footbridge",[2,1.25,4],6,c=>{for(let u=0;u<10;u++){let p=(u+.5)/10;c.box(1.7,.1,.36,0,.16+Math.sin(p*3.14)*.16,-2+p*4,z(o,.88+c.r()*.22))}for(let u of[-.92,.92]){for(let p of[-1.85,0,1.85])c.box(.16,1.25,.16,u,.62,p,s);for(let p of[.65,1.05])c.box(.09,.1,3.9,u,p,0,o)}na(c,-.92,1.25,-1.85,.16)},{solid:[[-1,0,-2,1,.25,2],[-1,.25,-2,-.75,1.25,2],[.75,.25,-2,1,1.25,2]],light:[16758864,10,1.4]}),h("table","table",[2,1,1],2,c=>{Fe(c,0,.92,0,1.96,.1,.96,4,o,!1),Lr(c,1.8,.88,.8,.13,s),c.box(1.5,.08,.08,0,.3,0,s),c.lathe(.4,.97,.1,[[.05,0],[.13,.08],[.11,.08],[0,.03]],7,()=>z(o,.7))},{solid:[[-1,.75,-.5,1,1,.5]],cat:"Furniture",comfort:1}),h("chair","chair",[.75,1.25,.75],1,c=>{Lr(c,.6,.45,.56,.09,s),c.box(.6,.09,.58,0,.48,0,o),c.box(.54,.08,.5,0,.55,0,6959002),c.box(.56,.72,.09,0,.88,.25,o),c.box(.4,.44,.04,0,.92,.19,6959002),c.box(.62,.12,.13,0,1.25,.25,s)},{solid:[[-.25,0,-.25,.25,.5,.25]],use:"seat",cat:"Furniture",comfort:1}),h("shelf","bookcase",[1.5,2.5,.5],4,c=>{for(let u of[-.68,.68])c.box(.14,2.4,.44,u,1.2,0,s);c.box(1.3,2.3,.05,0,1.2,.18,z(o,.6));for(let u=0;u<5;u++)if(c.box(1.26,.08,.4,0,.1+u*.55,0,o),u<4)if((u+1)%3)wn(c,u%2*.1-.05,.14+u*.55,-.02,1,.42);else for(let p=0;p<4;p++)so(c,-.42+p*.28,.14+u*.55,0,.22,[9453792,4243680,14696544,14725184][p]);c.box(1.6,.16,.5,0,2.42,0,s)},{cat:"Furniture",comfort:2,desc:"A room with books feels like home."})}for(let[e,t,r,a]of[["stone","Stone",9078416,"b_stone"],["marble","Marble",12170162,"marble"],["mossy","Mossy",8029288,"mossy_cobble"],["basalt","Basalt",4867668,"basalt"],["rune","Runed",5791864,"runestone"],["sandstone","Sandstone",14465156,"b_sand_brick"],["salt","Salt",15914186,"b_salt_brick"],["coral","Coral",15764112,"b_coral_pink"]]){let i=(l,h,d,c,u,p={})=>dt(`${e}_${l}`,`${t} ${h}`,"Masonry",d,[[a,c]],u,{hp:300,station:"workbench",desc:`${t} masonry. Hard to break.`,...p}),o=e==="mossy",s=e==="rune",n=(l,h,d,c)=>{if(o&&Qe(l,h,d,-.18,c,16),s)for(let u=0;u<3;u++)l.box(.14,.14,.02,h+(u-1)*c*.3,d-.9,-.17,5298416,{glow:1.2,rz:.785})};i("wall","wall",[2,2.5,.25],4,l=>{Je(l,0,1.25,0,2,2.5,.25,r),n(l,0,2.3,1.8)},{solid:la}),i("halfwall","low wall",[2,1.25,.25],2,l=>{Je(l,0,.55,0,2,1.1,.25,r),l.box(2,.16,.38,0,1.17,0,z(r,1.1)),n(l,0,1.1,1.6)},{solid:[[-1,0,-.125,1,1.25,.125]]}),i("window","arched window",[2,2.5,.25],5,l=>{let h=(d,c)=>Math.abs(d)<.55&&c>.7&&c<1.6||Math.hypot(d,c-1.6)<.55&&c>=1.6;Je(l,0,1.25,0,2,2.5,.25,r,h,.34);for(let d=0;d<9;d++){let c=d/8*3.14;l.box(.24,.2,.32,Math.cos(c)*.62,1.6+Math.sin(c)*.62,0,z(r,1.12),{rz:c})}for(let d=0;d<3;d++)for(let c=0;c<4;c++)h(-.36+d*.36,.85+c*.36)&&l.box(.33,.33,.03,-.36+d*.36,.86+c*.36,0,[4874464,9453776,5292272,13656272][(d+c*2)%4],{glow:.8});l.box(1.4,.12,.36,0,.64,0,z(r,1.15)),n(l,0,2.4,1.8)},{solid:la,cost:[[a,5],["glass",2]]}),i("arch","archway",[2,2.5,.5],5,l=>{for(let h of[-.82,.82])Je(l,h,.85,0,.36,1.7,.42,r,()=>!1,.36);for(let h=0;h<9;h++){let d=h/8*3.14;l.box(.34,.3,.46,Math.cos(d)*.8,1.6+Math.sin(d)*.72,0,z(r,.95+h%2*.15),{rz:d})}lt(l,0,2.35,-.26,.24,s?5300479:7381247),n(l,0,2.4,1.9)},{solid:[[-1,0,-.25,-.75,2.5,.25],[.75,0,-.25,1,2.5,.25],[-.75,2.25,-.25,.75,2.5,.25]]}),i("floor","paving",[2,.25,2],3,l=>{l.box(2,.18,2,0,.09,0,z(r,.55));for(let h=0;h<4;h++)for(let d=0;d<4;d++)l.box(.46,.1,.46,-.75+h*.5,.2,-.75+d*.5,z(r,.84+l.r()*.3))}),i("stairs","steps",[2,2.5,2.5],6,l=>{for(let h=0;h<10;h++)for(let d=0;d<3;d++)l.box(.64,.25*(h+1)>.7?.7:.25*(h+1),.27,-.67+d*.67,.25*(h+1)-Math.min(.35,.125*(h+1)),1.12-h*.25,z(r,.85+l.r()*.28));o&&Qe(l,0,1.2,-.3,1.8,14)},{solid:Array.from({length:10},(l,h)=>[-1,0,1-h*.25,1,(h+1)*.25,1.25-h*.25])}),i("pillar","column",[.75,2.5,.75],3,l=>{l.box(.72,.28,.72,0,.14,0,z(r,1.05)),l.lathe(0,.28,0,[[.28,0],[.25,.9],[.24,1.9]],9,(h,d)=>z(r,.88+d%2*.16)),l.box(.56,.12,.56,0,2.22,0,r),l.box(.72,.24,.72,0,2.38,0,z(r,1.1)),n(l,0,2.2,.6)}),i("battlement","battlement",[2,1,.5],3,l=>{Je(l,0,.25,0,2,.5,.46,r);for(let h of[-.67,.33])l.box(.62,.52,.48,h+0,.75,0,z(r,1.06))},{solid:[[-1,0,-.25,1,.5,.25],[-1,.5,-.25,-.25,1,.25],[0,.5,-.25,.75,1,.25]]}),i("fence","lamp fence",[2,1.25,.5],3,l=>{for(let h of[-.8,.8])l.box(.36,1,.36,h,.5,0,r),l.box(.44,.12,.44,h,1.04,0,z(r,1.15)),na(l,h,1.1,0,.18,7393535);for(let h=0;h<5;h++)l.box(.05,.75,.05,-.5+h*.25,.5,0,re);for(let h of[.2,.85])l.box(1.3,.07,.08,0,h,0,re);n(l,0,.95,1.4)},{solid:[[-1,0,-.125,1,1.25,.125]],light:[8444159,9,1.3],cost:[[a,3],["iron_ingot",1],["glowdust",1]]}),i("bridge","arched bridge",[2.5,1.5,5],9,l=>{for(let h=0;h<12;h++){let d=(h+.5)/12,c=.12+Math.sin(d*3.14)*.5;for(let u=0;u<3;u++)l.box(.78,.26,.44,-.8+u*.8,c,-2.5+d*5,z(r,.85+l.r()*.28));for(let u of[-1.12,1.12])l.box(.26,.55,.42,u,c+.36,-2.5+d*5,z(r,.95+l.r()*.2))}for(let h of[-1.12,1.12])for(let d of[-2.3,2.3])l.box(.36,1.1,.36,h,.55,d,r),lt(l,h,1.32,d,.34);o&&(Qe(l,-1.12,.9,-1,.3,14),Qe(l,1.12,.9,1,.3,14))},{solid:Array.from({length:10},(l,h)=>{let d=(h+.5)/10,c=Math.round((.25+Math.sin(d*3.14)*.5)*4)/4;return[[-1.25,0,-2.5+h*.5,1.25,c,-2+h*.5],[-1.25,c,-2.5+h*.5,-1,c+.5,-2+h*.5],[1,c,-2.5+h*.5,1.25,c+.5,-2+h*.5]]}).flat(),light:[6342911,8,1.4]})}for(let[e,t,r,a]of[["slate","Slate",4479116,"basalt"],["tile","Clay tile",10107446,"brick_clay"],["thatch","Thatch",13148240,"fiber"],["violet","Violet shingle",6963344,"dye_violet"],["verdigris","Verdigris",4164228,"copper_ingot"],["bamboo","Bamboo",12101712,"log_bamboo"],["ivory","Glazed ivory",13616822,"b_tile_white"],["midnight","Glazed midnight",3099796,"b_tile_blue"]]){let i=(n,l,h,d,c,u=0)=>{let p=Math.round(d/.28);for(let m=0;m<p;m++)n.box(d/p*.96,.07,.42,-d/2+d/p*(m+.5)+u,l,h,z(r,.82+n.r()*.36),{rx:c})},o=n=>[["b_wood",n],[a,e==="thatch"?6:e==="violet"?1:2]],s=(n,l,h,d,c,u={})=>dt(`${e}_${n}`,`${t} ${l}`,"Roofs",h,o(d),c,{desc:"Keeps weather out. Slopes upward away from you.",...u});s("roof","roof",[2,2,2],3,n=>{n.box(2,.1,2.75,0,1,0,5913124,{rx:.785});for(let l=0;l<9;l++)i(n,.14+l*.235,.98-l*.235,2.04,.7,l%2?.05:0);for(let l of[-.95,.95])n.box(.12,.2,2.8,l,1.08,0,8014378,{rx:.785})},{solid:Array.from({length:8},(n,l)=>[-1,l*.25,1-(l+1)*.25,1,l*.25+.25,1-l*.25])}),s("ridge","ridge",[2,1,2],3,n=>{for(let l of[-1,1]){n.box(2,.08,1.35,0,.48,l*.48,5913124,{rx:l*.785});for(let h=0;h<4;h++)i(n,.12+h*.25,l*(.96-h*.25),2.04,l*.7)}n.box(2.1,.16,.24,0,1,0,8014378),lt(n,-1.02,1.02,0,.26,7381247)},{solid:[0,1,2,3].flatMap(n=>[[-1,n*.25,-1+n*.25,1,n*.25+.25,-.75+n*.25],[-1,n*.25,.75-n*.25,1,n*.25+.25,1-n*.25]])}),s("gable","gable end",[2,1,.25],2,n=>{n.face([[-1,0,-.08],[0,1,-.08],[1,0,-.08]],14734524,{edge:1.05}),n.face([[1,0,.08],[0,1,.08],[-1,0,.08]],14734524,{edge:1.05});for(let l of[-1,1])n.box(1.42,.15,.24,l*.5,.5,0,8014378,{rz:-l*.785});n.box(.14,.9,.2,0,.45,0,8014378),n.box(2,.14,.22,0,.07,0,8014378),n.box(.26,.26,.05,0,.42,-.11,r,{rz:.785})},{solid:[0,1,2,3].map(n=>[-1+n*.25,n*.25,-.125,1-n*.25,n*.25+.25,.125])})}var kt=(e,t,r,a,i,o,s,n={})=>dt(e,t,"Stations",r,a,s,{use:"station",stationId:e,station:i,desc:o,...n});kt("campfire","Campfire",[1,.5,1],[["stick",4],["cobble",3]],"hand","Cooks food, keeps you warm, and night creatures shy from its light.",e=>{for(let t=0;t<9;t++){let r=t*.698;e.rock(Math.cos(r)*.42,.08,Math.sin(r)*.42,.13,.12,.13,_e)}for(let t=0;t<4;t++)e.tube([[Math.cos(t*1.57)*.34,.06,Math.sin(t*1.57)*.34],[0,.34,0]],()=>[.055,.055],5,()=>5913124);ht(e,0,.12,0,.62)},{solid:[[-.5,0,-.5,.5,.25,.5]],light:[16751168,26,.7]}),kt("workbench","Workbench",[2,2,1],[["log_any",4],["fiber",6]],"hand","Tools, timber, furniture and traps.",e=>{Fe(e,0,.92,0,1.96,.14,.96,3,10118708),Lr(e,1.8,.86,.8,.16,6963236),e.box(.7,.4,.8,.45,.6,0,8014888),e.box(.5,.05,.02,.45,.6,-.42,j);for(let t of[-.9,.9])e.box(.12,1.1,.12,t,1.5,.4,6963236);e.box(1.9,.12,.14,0,1.95,.4,8014888),Fe(e,0,1.5,.44,1.7,.6,.05,6,8014888);for(let t=0;t<4;t++)e.box(.05,.34,.05,-.6+t*.32,1.5,.36,5913124),e.box(.18,.1,.06,-.6+t*.32,1.66,.35,re);e.box(.34,.1,.14,-.5,1.12,0,re),e.box(.18,.12,.1,-.5,1.03,0,re),e.box(.42,.01,.32,.2,1,-.1,15259824),e.lathe(.75,1,.1,[[.05,0],[.24,.02],[.24,.07],[.05,.07]],9,()=>re)},{solid:[[-1,0,-.5,1,1,.5]]}),kt("furnace","Furnace",[1.5,2,1.5],[["cobble",14],["clay",4]],"workbench","Smelts ore, fires clay and melts sand.",e=>{Je(e,0,.6,0,1.5,1.2,1.4,_e),e.box(1.3,.3,1.2,0,1.32,0,z(_e,.8),{top:.6}),Je(e,0,1.7,.1,.55,.6,.55,_e),e.box(.66,.12,.66,0,1.98,.1,z(_e,1.15)),e.box(.62,.55,.1,0,.5,-.72,1708052);for(let t=0;t<7;t++){let r=t/6*3.14;e.box(.18,.16,.16,Math.cos(r)*.38,.66+Math.sin(r)*.32,-.74,11558970,{rz:r})}ht(e,-.1,.28,-.74,.36),ht(e,.14,.28,-.74,.28)},{light:[16744496,20,.7]}),kt("sawmill","Sawmill",[2,1.5,1],[["log_any",6],["bronze_ingot",3],["gear",2]],"workbench","Cuts three planks from every log instead of two.",e=>{Fe(e,0,.88,0,2,.12,.9,3,10118708,!1),Lr(e,1.9,.82,.86,.16,6963236),e.at(.1,.98,0,1.571,0,0),e.lathe(0,0,0,[[.06,0],[.42,.01],[.42,.04],[.06,.04]],14,(t,r)=>r%2?10134704:re),e.pop(),e.tube([[-.9,1.05,.25],[0,1.05,.25]],()=>[.13,.13],8,()=>5913124),e.ring(.8,.5,-.5,.26,.04,j);for(let t=0;t<8;t++)e.box(.09,.09,.07,.8+Math.cos(t*.785)*.33,.5+Math.sin(t*.785)*.33,-.5,j,{rz:t*.785})},{solid:[[-1,0,-.5,1,1,.5]]}),kt("anvil","Anvil",[1,1.25,.75],[["copper_ingot",5],["log_any",1]],"workbench","Copper, bronze, iron and steel gear.",e=>{e.lathe(0,0,0,[[.36,0],[.32,.5],[0,.5]],9,(t,r)=>t?12622432:z(5913124,.85+r%3*.12)),e.box(.42,.14,.32,0,.57,0,re),e.box(.24,.2,.2,0,.72,0,z(re,.85)),e.box(.8,.22,.32,0,.92,0,z(re,1.2)),e.spike([-.38,.95,0],[-1,.15,0],.34,.26,re,z(re,1.3)),e.box(.05,.05,.4,.15,1.06,0,8014888),e.box(.14,.13,.2,.15,1.1,-.22,z(re,1.3))},{solid:[[-.5,0,-.25,.5,1,.25]]}),kt("loom","Loom",[2,2,1.25],[["log_any",5],["rope",3]],"workbench","Cloth, silk, cloaks and light armour.",e=>{for(let t of[-.85,.85])e.box(.14,2,.14,t,1,.3,9067054,{rx:-.16}),e.box(.14,1.1,.14,t,.5,-.35,9067054),e.box(.14,.14,1.1,t,.75,-.05,8014888);for(let[t,r]of[[1.9,.45],[.75,-.42]])e.tube([[-.95,t,r],[.95,t,r]],()=>[.08,.08],7,()=>10118708);for(let t=0;t<16;t++){let r=-.6+t*.08;e.box(.018,1.45,.018,r,1.32,.02,15788248,{rx:.65})}e.box(1.3,.66,.03,0,1,-.22,5910410,{rx:.65});for(let t=0;t<3;t++)e.box(.2,.2,.03,-.4+t*.4,1,-.245,j,{rx:.65,rz:.785});e.box(.5,.3,.4,.72,.15,-.35,9067060);for(let t=0;t<3;t++)e.rock(.6+t*.13,.36,-.35,.12,.1,.12,[8010432,12095712,5910410][t])}),kt("alchemy","Alchemy table",[2,1.75,1],[["log_any",4],["glass",4],["copper_ingot",2]],"workbench","Potions, dyes, arrows with teeth.",e=>{Fe(e,0,.92,0,2,.12,.96,3,8014900),e.box(1.9,.1,.9,0,.99,0,4860522);for(let t of[-.65,.65])e.box(.6,.86,.8,t,.43,0,9067060);for(let t of[-.65,.65])for(let r of[.25,.62])e.box(.14,.05,.04,t,r,-.42,j);e.lathe(.55,1.05,0,[[.12,0],[.26,.12],[.24,.3],[.28,.34],[.2,.32],[0,.28]],9,t=>t>3?10109152:3816004),e.lathe(.55,1.32,0,[[.2,0],[0,.02]],8,()=>11559167,{glow:1.4});for(let t=0;t<4;t++)so(e,-.8+t*.24,1.05,.2,.2+t%2*.08,[16738864,4243711,11559167,8446048][t]);e.box(.4,.05,.3,-.3,1.07,-.2,15787208),e.box(.04,.06,.32,-.3,1.08,-.2,8010276);for(let t of[-.95,.1])e.box(.08,.7,.08,t,1.4,.42,6963236);e.box(1.2,.07,.2,-.42,1.6,.38,9067060);for(let t=0;t<3;t++)so(e,-.8+t*.36,1.64,.38,.2,[4251840,14725184,14696544][t]);Qe(e,.9,1,-.45,.3,14)},{solid:[[-1,0,-.5,1,1,.5]],light:[11563263,8,1.5]}),kt("forge","Arcane forge",[2.5,2.5,1.5],[["b_stone",16],["steel_ingot",4],["ruby_shard",3],["crystal_shard",6]],"anvil","Crystal and ember gear, lanterns that never dim.",e=>{Je(e,0,.55,.1,2.4,1.1,1.3,_e),Je(e,0,1.75,.35,1.2,1.4,.8,_e),e.box(1.5,.2,1,0,1.18,.2,z(_e,1.15)),e.box(.8,.7,.2,0,1.6,-.02,1313808);for(let t=0;t<9;t++){let r=t/8*3.14;e.box(.2,.18,.24,Math.cos(r)*.5,1.7+Math.sin(r)*.42,-.06,11558970,{rz:r})}for(let t of[-.22,0,.22])ht(e,t,1.28,-.04,.5-Math.abs(t),16738848);for(let t of[-1,1])e.crystal([+t,1.1,.2],[0,1,0],.7,.14,t>0?11559167:5294335);e.box(.6,.14,.4,-.75,1.17,-.3,re),Mn(e,.95,-.5,.24,.62,8014888),Qe(e,0,2.4,0,1.2,12)},{solid:[[-1.25,0,-.75,1.25,1.25,.75],[-.5,1.25,0,.5,2.5,.75]],light:[16742960,30,1.6]}),kt("altar","Aether altar",[2.5,2.5,2.5],[["runestone",14],["silver_ingot",6],["aether_dust",12],["golem_heart",1]],"forge","Shapes aether itself. Offer a sigil here to call what sleeps.",e=>B0(e),{use:"altar",solid:[[-1.25,0,-1.25,1.25,.25,1.25],[-.75,.25,-.75,.75,.75,.75]],light:[6347007,26,1.6]});function B0(e){for(let t=0;t<2;t++)for(let r=0;r<12;r++){let a=r*.5236+t*.26,i=1.08-t*.42;e.box(.56-t*.2,.25,.36,Math.cos(a)*i,.12+t*.26,Math.sin(a)*i,z(_e,.85+e.r()*.3),{ry:-a+1.571})}e.lathe(0,.25,0,[[.6,0],[.55,.4],[.62,.48],[.5,.5],[0,.42]],12,(t,r)=>t===3?4249855:z(_e,.9+r%2*.12),{}),e.lathe(0,.7,0,[[.46,0],[0,.01]],10,()=>5300479,{glow:1.6}),e.crystal([0,1.1,0],[0,1,0],.75,.17,10121471,{glow:1.4}),e.crystal([0,1.1,0],[0,-1,0],.22,.17,10121471,{glow:1.4});for(let t=0;t<4;t++){let r=t*1.571+.785,a=Math.cos(r)*1.05,i=Math.sin(r)*1.05;e.tube([[a,.2,i],[a*1.12,1.1,i*1.12],[a*.95,1.9,i*.95],[a*.6,2.35,i*.6]],o=>[.17-o*.03,.17-o*.03],5,o=>z(_e,.9+o*.08)),e.crystal([a*.55,2.3,i*.55],[0,-1,0],.26,.06,5298431)}Qe(e,.9,1.2,.9,.5,14),Qe(e,-.9,.5,-.9,.6,14)}var pe=(e,t,r,a,i,o,s={})=>dt(e,t,"Furniture",r,a,o,{desc:i,comfort:2,...s}),no=(e,t,r,a)=>{e.box(r,.4,2.2,0,.25,0,8014888),Fe(e,0,.75,1.1,r,1.1,.14,5,9067054),e.box(r*1.06,.14,.2,0,1.32,1.1,6963236),e.box(r,.6,.12,0,.35,-1.1,9067054),e.box(r*.92,.22,2.05,0,.52,0,15788252),e.box(r*.98,.16,1.35,0,.62,-.32,t),e.box(r*.98,.17,.26,0,.64,.42,16052196),e.box(.3,.02,.3,0,.71,-.4,a,{ry:.785}),e.box(r*.6,.18,.4,0,.72,.78,t)};pe("bedroll","Bedroll",[1,.25,2],[["fiber",12],["leaves",8]],"Sleep through the night, and wake here if you fall.",e=>{e.box(.9,.1,1.9,0,.06,0,10123860),e.box(.92,.09,1.1,0,.13,-.35,6978106),e.tube([[-.42,.16,.78],[.42,.16,.78]],()=>[.12,.1],7,()=>12623984)},{use:"bed",station:"hand",solid:[],comfort:0}),pe("bed","Carved bed",[1.5,1.25,2.5],[["b_wood",8],["cloth",4],["wool",4]],"Sleep well: you wake with a morning of slow healing.",e=>no(e,5910410,1.4,j),{use:"bed",solid:[[-.75,0,-1.25,.75,.75,1.25]],comfort:4}),pe("bed_grand","Grand bed",[2,2,2.5],[["b_goldleaf",10],["silkcloth",4],["wool",6],["gold_ingot",1]],"The best night's sleep in Aetheria.",e=>{no(e,2771610,1.9,15782e3);for(let t of[-.95,.95])for(let r of[-1.1,1.1])e.box(.12,2,.12,t,1,r,11567152),lt(e,t,2.05,r,.22,11559167)},{use:"bed",solid:[[-1,0,-1.25,1,.75,1.25]],comfort:7});var io=(e,t,r,a,i,o)=>{e.box(t,.5,.7,0,.27,0,r),e.at(0,.52,.35,o?1.1:0,0,0),e.tube([[-t/2,0,-.35],[t/2,0,-.35]],()=>[.34,.28],8,(s,n)=>z(r,.9+n%2*.16));for(let s of[-t*.4,t*.4,0])e.tube([[s-.05,0,-.35],[s+.05,0,-.35]],()=>[.36,.3],8,()=>a);e.pop();for(let s of[-t*.4,t*.4])e.box(.1,.53,.74,s,.27,0,a);e.box(t*1.02,.07,.73,0,.04,0,a),e.box(t*1.02,.07,.73,0,.5,0,a),e.box(.2,.24,.06,0,.48,-.37,a),lt(e,0,.48,-.41,.18,i)};pe("chest","Chest",[1,1,.75],[["log_any",3]],"Holds 20 stacks.",e=>io(e,.95,9067054,re,16760928),{use:"chest",slots:20}),pe("chest_iron","Banded chest",[1.25,1,.75],[["b_wood",6],["iron_ingot",3]],"Holds 36 stacks.",e=>io(e,1.2,8012836,10134708,5294335),{use:"chest",slots:36,station:"anvil"}),pe("chest_aether","Vault of echoes",[1.25,1,.75],[["b_moon",8],["aether_ingot",2],["silver_ingot",4]],"Every vault opens onto the same 40 stacks.",e=>io(e,1.2,3811952,14200912,11559167),{use:"chest",slots:40,station:"altar"}),pe("barrel","Barrel",[.75,1,.75],[["b_wood",3],["iron_ingot",1]],"Holds 12 stacks, and keeps food from spoiling the mood.",e=>Mn(e,0,0,.36,.95,9067054),{use:"chest",slots:12}),pe("wardrobe","Wardrobe",[1.5,2.5,.75],[["b_wood",7],["gold_ingot",1]],"Holds 24 stacks of clothes, or anything.",e=>{e.box(1.4,2.2,.64,0,1.15,0,9067054);for(let t of[-1,1])e.box(.62,1.9,.06,t*.33,1.15,-.34,10512952),e.blade([t*.33,.6,-.38],[0,1,0],[1,0,0],1.1,.34,j,15782e3,{},0),e.box(.05,.16,.05,t*.07,1.1,-.4,j);e.box(1.56,.18,.74,0,2.3,0,6963236),e.box(1.5,.14,.7,0,.07,0,6963236)},{use:"chest",slots:24}),pe("armchair","Velvet armchair",[1,1.25,1],[["b_wood",3],["cloth",3],["wool",2]],"Sit a while.",e=>{e.box(.86,.34,.8,0,.3,0,6959002),e.box(.86,.9,.22,0,.85,.36,6959002);for(let t of[-.42,.42])e.box(.18,.6,.84,t,.42,0,8010408),e.box(.22,.09,.88,t,.74,0,9067054);e.box(.98,.12,.28,0,1.32,.36,9067054);for(let t=0;t<6;t++)e.box(.05,.05,.03,-.24+t%3*.24,.85+Math.floor(t/3)*.24,.24,j)},{use:"seat",solid:[[-.5,0,-.5,.5,.5,.5]]}),pe("nightstand","Lamp stand",[.75,1.5,.75],[["b_wood",2],["glowdust",1],["cloth",1]],"A small warm light.",e=>{e.box(.6,.62,.52,0,.33,0,9067054);for(let t of[.22,.46])e.box(.12,.05,.03,0,t,-.28,j);e.lathe(0,.64,0,[[.09,0],[.12,.1],[.04,.2],[.04,.34]],7,()=>j),e.lathe(0,.94,0,[[.24,0],[.13,.3]],8,()=>16767120,{glow:1})},{light:[16760944,14,1.2],solid:[[-.25,0,-.25,.25,.75,.25]]}),pe("fireplace","Hearth",[2,2.5,1],[["b_stone",12],["brick_clay",4]],"Warms a whole room.",e=>{for(let t of[-.78,.78])Je(e,t,.65,.05,.44,1.3,.8,_e,()=>!1,.4);e.box(2.05,.2,.98,0,1.4,0,8014888),Je(e,0,1.95,.15,1.3,.9,.6,_e),e.box(1.15,1.2,.1,0,.62,.36,2365980),e.box(2,.12,1,0,.06,0,z(_e,.9));for(let t of[-.2,.15])e.tube([[t-.3,.2,0],[t+.3,.26,.1]],()=>[.08,.08],6,()=>4861728);for(let t of[-.24,0,.22])ht(e,t,.26,.05,.55-Math.abs(t));for(let t=0;t<3;t++)e.box(.07,.16+t*.05,.07,.55+t*.12,1.58,-.2,15788248),e.box(.03,.06,.03,.55+t*.12,1.7+t*.05,-.2,16760896,U0);Qe(e,-.7,1.5,-.45,.6,14)},{light:[16748608,34,.8],comfort:5,use:"station",stationId:"campfire"});for(let[e,t,r]of[["violet",5910410,"dye_violet"],["blue",2771610,"dye_blue"],["crimson",9054768,"dye_red"],["gold",11569712,"dye_gold"],["teal",2521210,"dye_teal"],["forest",3828272,"dye_green"],["charcoal",3420732,"dye_black"],["ivory",14209216,"dye_white"],["rose",13133964,"dye_pink"],["amber",12610088,"dye_orange"]]){let a=e[0].toUpperCase()+e.slice(1);pe(`rug_${e}`,`${a} rug`,[3,.25,2],[["cloth",4],[r,1]],"Softens a floor.",i=>{i.box(2.9,.03,1.9,0,.015,0,t);for(let[o,s]of[[2.6,1.6],[2.3,1.3]])for(let n of[-1,1])i.box(o,.035,.05,0,.02,n*s/2,j),i.box(.05,.035,s,n*o/2,.02,0,j);i.box(.7,.04,.7,0,.02,0,z(t,1.5),{ry:.785}),i.box(.34,.045,.34,0,.02,0,j,{ry:.785})},{solid:[],free:!0}),pe(`rugr_${e}`,`Round ${e} rug`,[2.5,.25,2.5],[["cloth",4],[r,1]],"Softens a floor.",i=>{for(let[o,s,n]of[[1.2,t,.012],[1.02,j,.018],[.96,t,.024],[.5,z(t,1.5),.03]])i.lathe(0,n,0,[[o,0],[0,.002]],16,()=>s)},{solid:[],free:!0}),pe(`banner_${e}`,`${a} banner`,[1,2.5,.25],[["cloth",2],[r,1],["stick",1]],"Fly your colours.",i=>{i.tube([[-.5,2.35,0],[.5,2.35,0]],()=>[.045,.045],6,()=>9067054);for(let o of[-.5,.5])i.rock(o,2.35,0,.08,.08,.08,j);F0(i,0,2.32,0,.8,1.9,t,15782e3)},{solid:[]})}for(let[e,t]of[["lavender",10514687],["rose",16734864],["sun",16760880],["moon",9486591]])pe(`pot_${e}`,`Potted ${e==="sun"?"sunbloom":e==="moon"?"moonbell":e}`,[.5,1,.5],[["clay",2],["flower",2]],"Something living, indoors.",r=>{r.lathe(0,0,0,[[.14,0],[.22,.26],[.25,.32],[0,.3]],8,()=>11561540),fn(r,0,.42,0,.36,12,t)},{solid:[[-.25,0,-.25,.25,.25,.25]],free:!0,comfort:1}),pe(`planter_${e}`,`${e[0].toUpperCase()+e.slice(1)} window box`,[1.5,.5,.5],[["b_wood",1],["flower",3]],"Hangs under a window.",r=>{r.box(1.4,.3,.34,0,.16,0,9067054),r.box(1.46,.06,.4,0,.32,0,6963236),fn(r,0,.38,0,1.2,22,t),Qe(r,0,.3,-.2,1.3,14,.4)},{solid:[[-.75,0,-.25,.75,.5,.25]],comfort:1});pe("writing_desk","Writing desk",[1.5,1.5,.75],[["b_paper",5],["quill",1],["parchment",2]],"Somewhere to put the journey down.",e=>{e.box(1.44,.08,.7,0,.78,0,14207144);for(let t of[-.6,.6])e.box(.22,.76,.62,t,.38,0,12363908);for(let t of[-.6,.6])for(let r of[.2,.5])e.box(.08,.05,.03,t,r,-.33,j);e.box(1.4,.4,.14,0,1.02,.26,12363908),wn(e,-.35,.83,.12,.6,.3),e.box(.46,.012,.34,.2,.83,-.12,16050380,{ry:.12}),e.lathe(.52,.82,0,[[.06,0],[.07,.07],[.03,.09],[0,.08]],7,()=>2763332),e.blade([.52,.88,0],[.35,1,.1],[0,0,1],.36,.09,16182488,5916216,{},.2)},{solid:[[-.75,0,-.375,.75,.75,.375]]}),pe("wool_bed","Shepherd's bed",[1.5,1,2.5],[["b_fir",6],["wool",10]],"You will not hear the storm.",e=>{no(e,15262940,1.4,9071184);for(let t=0;t<20;t++)e.rock((t%4-1.5)*.33,.74,-.95+Math.floor(t/4)*.3,.2,.09,.19,t%3?15789284:14209220,{chip:.15})},{use:"bed",solid:[[-.75,0,-1.25,.75,.75,1.25]],comfort:6}),pe("bamboo_screen","Folding screen",[2,2,.5],[["log_bamboo",3],["parchment",3]],"Makes one room into two.",e=>{for(let t=0;t<4;t++){e.at(-.75+t*.5,0,0,0,t%2?.4:-.4,0),e.box(.44,1.7,.02,0,.98,0,t%2?16050900:15524036);for(let r of[-.24,.24])e.box(.05,1.95,.05,r,.98,0,9084992);for(let r of[.12,.98,1.86])e.box(.48,.05,.05,0,r,0,9084992);e.blade([.05,.4,-.02],[.2,1,0],[1,0,0],.9,.05,4872752,6978112),e.pop()}},{solid:[[-1,0,-.125,1,2,.125]]}),pe("coral_vase","Coral vase",[.5,1,.5],[["b_coral_pink",1],["clay",1]],"A garden that needs no watering.",e=>{e.lathe(0,0,0,[[.13,0],[.2,.18],[.12,.34],[.16,.4],[0,.36]],9,(t,r)=>r%3?3836564:15257768);for(let t=0;t<7;t++){let r=t*.9;e.tube([[0,.36,0],[Math.cos(r)*.12,.6,Math.sin(r)*.05],[Math.cos(r)*.24,.72+t%3*.08,Math.sin(r)*.1]],a=>[.028-a*.007,.028-a*.007],5,()=>t%2?15760020:16095812)}},{solid:[[-.25,0,-.25,.25,.5,.25]],free:!0,comfort:1}),pe("petrified_table","Stone-tree table",[1.5,1,1.5],[["b_petrified",5]],"Four hundred rings, and one for your cup.",e=>{e.lathe(0,0,0,[[.34,0],[.24,.3],[.26,.7],[0,.7]],9,(t,r)=>r%2?10509380:8669240),e.lathe(0,.72,0,[[.7,0],[.73,.06],[.7,.13],[0,.13]],14,(t,r)=>t>1?[14723208,13666416,15253664][r%3]:9062972);for(let[t,r]of[[.52,12085844],[.36,15784128],[.2,10149068]])e.lathe(0,.85,0,[[t,0],[0,.006+(.6-t)*.01]],12,()=>r)},{solid:[[-.75,.75,-.75,.75,1,.75]],comfort:3}),pe("crate","Crate",[1,1,1],[["b_wood",3]],"Holds 10 stacks. Stacks well.",e=>{Fe(e,0,.5,0,.9,.9,.9,4,10119738);for(let t of[-1,1])for(let r of[-1,1])e.box(.12,1,.12,t*.45,.5,r*.45,6963236),e.box(1,.12,.12,0,.5+t*.45,r*.45,6963236),e.box(.12,.12,1,r*.45,.5+t*.45,0,6963236)},{use:"chest",slots:10,comfort:0}),pe("weapon_rack","Weapon rack",[1.5,1.75,.5],[["b_wood",4],["iron_ingot",1]],"Holds 6 weapons where you can admire them.",e=>{for(let t of[-.65,.65])e.box(.12,1.6,.3,t,.8,.05,6963236);for(let t of[.45,1.25])e.box(1.3,.1,.14,0,t,0,9067054);for(let t=0;t<4;t++){let r=-.45+t*.3;e.box(.05,1.3,.05,r,.8,-.1,5913124),e.spike([r,1.45,-.1],[0,1,0],.26,.12,[10528948,14187076,4897023,11559167][t],16777215,{glow:t>1?.5:0})}},{use:"chest",slots:6});var nt=(e,t,r,a,i,o,s,n={})=>dt(e,t,"Lighting",r,a,s,{desc:i,light:o,use:"light",solid:[],...n});nt("torch","Standing torch",[.25,.75,.25],[["torch",1]],"Keeps the dark, and what lives in it, back.",[16754768,22,.8],e=>{e.box(.07,.6,.07,0,.3,0,8014888),e.box(.12,.12,.12,0,.6,0,4861988),ht(e,0,.66,0,.32)},{free:!0}),nt("lantern","Hung lantern",[.5,.5,.5],[["lantern",1]],"Steady light.",[16760944,34,.4],e=>na(e,0,.02,0,.26),{free:!0}),nt("crystal_lantern","Crystal lantern",[.5,.5,.5],[["crystal_lantern",1]],"Cold clear light.",[8444159,48,.4],e=>na(e,0,.02,0,.28,7395583,5921402),{free:!0}),nt("wax_candle","Beeswax candle",[.25,.5,.25],[["beeswax",1],["fiber",1]],"One small flame that smells of summer.",[16764800,11,.4],e=>{e.lathe(0,0,0,[[.11,0],[.12,.03],[.05,.04]],8,()=>j),e.lathe(0,.03,0,[[.05,0],[.055,.2],[0,.22]],7,()=>15780984),ht(e,0,.25,0,.13,16756800)},{free:!0,station:"hand"}),nt("paper_lantern","Paper lantern",[.75,.75,.75],[["parchment",2],["beeswax",1],["stick",2]],"Hangs or stands, and glows right through.",[16765072,26,.4],e=>{e.lathe(0,.04,0,[[.14,0],[.27,.12],[.31,.29],[.27,.46],[.14,.58],[0,.58]],10,(t,r)=>(t+r)%4?16312520:15243850,{glow:.8});for(let t of[.03,.62])e.lathe(0,t,0,[[.16,0],[.16,.04],[0,.04]],9,()=>5913124);e.box(.03,.12,.03,0,.7,0,5913124)},{free:!0}),nt("salt_lamp","Salt lamp",[.5,.75,.5],[["b_rocksalt",1],["torch",1]],"A block of the flats with a sunset inside.",[16752760,20,.35],e=>{e.box(.42,.1,.42,0,.05,0,5913124),e.rock(0,.36,0,.21,.3,.19,16751216,{glow:.9,chip:.3})},{free:!0}),nt("opal_lamp","Opal lamp",[.75,2.5,.75],[["opal",2],["b_petrified",2]],"The colour depends on where you stand.",[10551272,38,2.1],e=>{e.lathe(0,0,0,[[.32,0],[.3,.16],[.17,.26],[.13,1.6],[.24,1.76],[0,1.76]],8,(t,r)=>r%2?11561548:9062972),e.crystal([0,1.74,0],[0,1,0],.6,.17,12382436,{glow:1.5});for(let t=0;t<4;t++)e.crystal([Math.cos(t*1.57)*.14,1.74,Math.sin(t*1.57)*.14],[Math.cos(t*1.57)*.6,1,Math.sin(t*1.57)*.6],.32,.08,16756944,{glow:1.1})},{solid:[[-.125,0,-.125,.125,2,.125]]}),nt("aurora_brazier","Aurora brazier",[1,1.5,1],[["resin",4],["iron_ingot",2]],"Burns green, and what hunts at night dislikes it.",[7012292,42,1.3],e=>{for(let t=0;t<3;t++){let r=t*2.094;e.tube([[Math.cos(r)*.42,0,Math.sin(r)*.42],[Math.cos(r)*.2,.8,Math.sin(r)*.2]],()=>[.045,.045],5,()=>re)}e.lathe(0,.72,0,[[.16,0],[.42,.24],[.44,.32],[.34,.28],[0,.2]],10,()=>re);for(let[t,r,a]of[[0,0,.62],[.13,.08,.42],[-.12,-.06,.46]])ht(e,t,.92,r,a,5308344)},{solid:[[-.25,0,-.25,.25,1,.25]]}),nt("lamppost","Lamp post",[.5,3,.5],[["iron_ingot",2],["glowdust",2]],"Marks the way home.",[16760944,36,2.7],e=>{e.lathe(0,0,0,[[.2,0],[.2,.2],[.09,.3],[.07,2.3],[.13,2.4]],7,()=>re),na(e,0,2.4,0,.34)},{solid:[[-.125,0,-.125,.125,2.5,.125]]}),nt("candles","Candelabra",[.5,1,.5],[["wool",1],["bronze_ingot",1]],"Three small flames.",[16763008,12,.9],e=>{e.lathe(0,0,0,[[.15,0],[.04,.08],[.03,.5]],7,()=>j);for(let t of[-.18,0,.18])e.box(.05,.2,.05,t,.66+(t?0:.08),0,16051416),ht(e,t,.76+(t?0:.08),0,.15,16752688);e.box(.44,.04,.04,0,.52,0,j)},{free:!0}),nt("crystal_spire","Crystal spire",[1,2.5,1],[["b_stone",4],["crystal_shard",4]],"Marks a place as yours. Hostile things will not appear near it.",[6342911,40,2],e=>{e.box(.9,.3,.9,0,.15,0,_e),e.box(.6,1,.6,0,.8,0,z(_e,.95)),e.box(.8,.2,.8,0,1.4,0,z(_e,1.15)),e.crystal([0,1.5,0],[0,1,0],1,.2,5294335),e.crystal([.2,1.5,.1],[.3,1,0],.5,.1,7397631),e.crystal([-.2,1.5,0],[-.35,1,.1],.55,.1,9466111),Qe(e,0,1.4,-.42,.8,16)},{solid:[[-.5,0,-.5,.5,1.5,.5]],station:"forge"});var _t=(e,t,r,a,i,o,s={})=>dt(e,t,"Survival",r,a,o,{desc:i,...s});_t("cookpot","Cooking pot",[1,1.25,1],[["iron_ingot",3],["stick",4],["cobble",4]],"Stews, soups and feasts.",e=>{for(let t=0;t<8;t++){let r=t*.785;e.rock(Math.cos(r)*.4,.07,Math.sin(r)*.4,.12,.1,.12,_e)}ht(e,0,.08,0,.3);for(let t of[-.45,.45])e.box(.07,1.2,.07,t,.6,0,8014888);e.box(1.05,.07,.07,0,1.18,0,8014888),e.lathe(0,.42,0,[[.14,0],[.32,.12],[.33,.36],[.36,.4],[.28,.38],[0,.34]],10,t=>t>3?13138490:3421244)},{use:"station",stationId:"cookpot",station:"anvil",light:[16751168,16,.5],solid:[[-.5,0,-.5,.5,.75,.5]]}),_t("well","Stone well",[1.5,2.25,1.5],[["cobble",16],["b_wood",4],["rope",1]],"Drink, and fill skins. Waters plots within six metres.",e=>{for(let t=0;t<12;t++){let r=t*.5236;for(let a=0;a<3;a++)e.box(.36,.26,.24,Math.cos(r+a*.26)*.6,.14+a*.27,Math.sin(r+a*.26)*.6,z(_e,.85+e.r()*.28),{ry:-r-a*.26+1.571})}e.lathe(0,.6,0,[[.5,0],[0,.01]],10,()=>3838152,{glow:.3});for(let t of[-.62,.62])e.box(.12,1.3,.12,t,1.4,0,8014888);for(let t of[-1,1])e.box(1.6,.07,.85,0,2.05,t*.34,10107446,{rx:t*.7});e.tube([[-.6,1.55,0],[.6,1.55,0]],()=>[.06,.06],6,()=>9067054),e.lathe(.1,1.02,0,[[.1,0],[.14,.22]],7,()=>9067054)},{use:"cauldron",solid:[[-.75,0,-.75,.75,.75,.75]]}),_t("plot","Planting bed",[1,.25,1],[["dirt",2],["stick",2]],"Rich soil for one crop. Use a seed on it, then water.",e=>{e.box(.9,.16,.9,0,.09,0,4861984);for(let t=0;t<3;t++)e.box(.84,.08,.16,0,.19,-.28+t*.28,5913126);for(let t of[-1,1])e.box(1,.2,.07,0,.1,t*.46,9067054),e.box(.07,.2,1,t*.46,.1,0,9067054)},{use:"plot",station:"hand"}),_t("tilled","Farmland",[1,.25,1],[],"Soil turned with a hoe. Use a seed on it, then water.",e=>{for(let t=0;t<4;t++){let r=-.375+t*.25;e.tube([[-.49,.03,r],[0,.05,r],[.49,.03,r]],()=>[.095,.11],5,(a,i)=>z(5913126,.82+i%3*.14))}},{use:"plot",station:"hand",solid:[],tilled:!0,hp:40}),_t("beehive","Bee skep",[.75,1.25,.75],[["fiber",10],["flower",4],["b_wood",2]],"Honeycomb every day, more with flowers close by.",e=>{Lr(e,.6,.4,.6,.08,8014888),e.box(.66,.07,.66,0,.42,0,9067054),e.lathe(0,.46,0,[[.3,0],[.33,.12],[.31,.3],[.22,.5],[.08,.62],[0,.64]],10,t=>t%2?14198864:12619840),e.box(.12,.1,.04,0,.53,-.32,2759184)},{use:"machine"}),_t("snare","Snare",[.75,.25,.75],[["rope",1],["stick",2]],"Holds a small animal that wanders in.",e=>{e.ring(0,.06,0,.26,.02,12095578,{axis:"y"}),e.tube([[.3,0,0],[.32,.4,0],[.1,.55,0]],()=>[.025,.025],4,()=>8014888)},{use:"trap",solid:[],station:"hand"}),_t("beartrap","Jaw trap",[.75,.25,.75],[["iron_ingot",3],["spring",1]],"Bites whatever steps in it, once. Reset it by hand.",e=>{for(let t=0;t<14;t++){let r=t*.449;e.spike([Math.cos(r)*.3,.06,Math.sin(r)*.3],[Math.cos(r)*.4,1,Math.sin(r)*.4],.16,.08,10133674,14212324)}e.ring(0,.05,0,.3,.035,6971480,{axis:"y"}),e.box(.6,.03,.07,0,.03,0,6971480),e.box(.16,.03,.16,0,.05,0,9067060)},{use:"trap",solid:[],station:"anvil"}),_t("spikes","Sharpened stakes",[2,1,.75],[["log_any",2]],"Hurts anything that pushes through.",e=>{for(let t=0;t<7;t++)e.tube([[-.84+t*.28,0,.24],[-.84+t*.28,.8,-.24],[-.84+t*.28,1.05,-.4]],r=>[r===2?.004:.075,r===2?.004:.075],6,r=>r?14200960:8014888);e.box(1.96,.1,.1,0,.4,.05,5913124)},{use:"trap",solid:[[-1,0,-.125,1,.75,.125]]}),_t("smoker","Drying rack",[1.5,1.75,.75],[["stick",6],["rope",1]],"Turns raw hide into leather while you are away.",e=>{for(let t of[-.65,.65])for(let r of[-1,1])e.box(.07,1.75,.07,t,.85,r*.18,8014888,{rx:r*-.2});for(let t of[1.6,1])e.box(1.45,.06,.06,0,t,0,9067054);e.box(.5,.7,.03,-.3,1.22,0,11041364),e.box(.42,.55,.03,.32,1.3,0,9062948)},{use:"machine",station:"hand"}),_t("straw_target","Straw target",[1,1.75,.5],[["fiber",8],["stick",3]],"Practise. It keeps count.",e=>{for(let t of[-.3,.3])e.box(.08,1.7,.08,t,.82,.12,8014888,{rx:.1});e.at(0,1.1,0,-1.571,0,0);for(let[t,r,a]of[[.48,14202976,0],[.36,13122106,.02],[.24,15788248,.04],[.11,13122106,.06]])e.lathe(0,a,0,[[t,-.08],[t,.03],[0,.03]],12,()=>r);e.pop()},{use:"sign"});jo(dt),ds(dt,ar),gs(dt);var zt=(e,t,r,a,i,o,s={})=>dt(e,t,"Machines",r,a,o,{desc:i,use:"machine",station:"forge",...s}),H0=(e,t,r)=>{e.lathe(0,0,0,[[.55,0],[.55,.14],[.44,.22]],9,()=>re),e.lathe(0,.22,0,[[.36,0],[.38,r*.5],[.32,r*.8],[.12,r]],10,()=>t,{glow:.9});for(let a=0;a<4;a++)e.box(.09,r*.95,.09,Math.cos(a*1.571+.785)*.44,.2+r*.45,Math.sin(a*1.571+.785)*.44,j);e.ring(0,.22+r*.55,0,.45,.04,j,{axis:"y"}),e.ring(0,.24,0,.47,.05,j,{axis:"y"})};zt("condenser","Aether condenser",[1.25,2,1.25],[["bronze_ingot",4],["glass",4],["aether_cell",1]],"Draws charge out of the air, faster near wells. Powers machines within 14 m.",e=>{H0(e,6979839,1.4),e.tube([[.4,.3,.3],[.62,.6,.35],[.6,1.4,.3],[.3,1.75,.15],[0,1.7,0]],()=>[.08,.08],6,t=>t%2?3828432:re),e.crystal([0,.5,0],[0,1,0],.8,.13,11563263)},{light:[8425727,18,1.2]}),zt("quarry","Quarry engine",[1.5,2.25,1.5],[["steel_ingot",4],["gear",6],["aether_cell",1],["drill_bronze",1]],"With charge, bores stone and ore out of the ground beneath it into its hold.",e=>{e.box(1.4,.24,1.4,0,.5,0,re),Lr(e,1.4,.5,1.4,.16,8014888),e.lathe(0,.62,0,[[.45,0],[.5,.3],[.45,.8],[.3,.95]],10,t=>t%2?j:z(j,.8)),e.lathe(0,0,0,[[0,0],[.12,.1],[.08,.14],[.2,.26],[.14,.3],[.28,.44]],8,()=>10134708),e.ring(.6,1.1,0,.3,.05,j,{axis:"x"});for(let t=0;t<8;t++)e.box(.06,.1,.1,.6,1.1+Math.cos(t*.785)*.37,Math.sin(t*.785)*.37,j,{rx:t*.785});lt(e,0,1.75,0,.4,5298431)},{slots:16}),zt("harvester","Harvest totem",[1,2.25,1],[["heartwood",4],["bronze_ingot",2],["aether_cell",1]],"With charge, gathers and replants ripe crops within eight metres.",e=>{e.box(.7,.3,.7,0,.15,0,_e);for(let t=0;t<3;t++){e.box(.56-t*.05,.52,.56-t*.05,0,.56+t*.52,0,[8014378,5929524,9067060][t],{top:.9});for(let r of[-.12,.12])e.eye([r,.62+t*.52,-.29+t*.03],[0,0,-1],.06,10551136,1.4)}for(let t=0;t<6;t++)e.blade([0,2.05,0],[Math.cos(t*1.05),.7,Math.sin(t*1.05)],[-Math.sin(t*1.05),0,Math.cos(t*1.05)],.55,.2,4885040,10539088);lt(e,0,2.2,0,.26,9502544)},{slots:16}),zt("smelter","Self-feeding smelter",[1.5,2,1.5],[["b_stone",8],["ember_core",2],["gear",4],["aether_cell",1]],"With charge, smelts whatever ore you leave inside.",e=>{Je(e,0,.6,0,1.4,1.2,1.3,5919840),e.lathe(0,1.2,0,[[.5,0],[.6,.3],[.3,.6],[.26,.8]],9,()=>j),e.box(.6,.5,.1,0,.5,-.68,1707532),ht(e,0,.3,-.7,.4,16738848);for(let t of[-.5,.5])lt(e,t,1,-.68,.22,16747056)},{slots:12,light:[16744496,20,.7]}),zt("waystone","Waystone",[1,3,.75],[["runestone",6],["aether_cell",1],["silver_ingot",2]],"Step from this stone to any other you have raised.",e=>{e.box(.95,.24,.7,0,.12,0,_e),e.tube([[0,.2,0],[.03,1.2,0],[-.02,2.2,0],[.04,2.9,0]],t=>[[.4,.24],[.36,.22],[.3,.18],[.1,.07]][t],6,t=>z(5922936,.9+t*.08),{up:[0,0,1]});for(let t=0;t<5;t++)e.box(.16,.16,.03,0,.6+t*.38,-.24+t*.02,5300479,{glow:1.5,rz:.785});lt(e,0,3.05,0,.3,6349055)},{use:"waystone",light:[6347007,20,1.6],solid:[[-.375,0,-.25,.375,2.75,.25]]}),zt("levcore","Levitation core",[1,1,1],[["aether_ingot",1],["wyrm_pearl",0],["aether_cell",2],["storm_feather",2]],"Hangs in open air and lets you build out from it: the seed of an island.",e=>{e.crystal([0,.5,0],[0,1,0],.46,.2,7389439,{glow:1.6}),e.crystal([0,.5,0],[0,-1,0],.46,.2,7389439,{glow:1.6}),e.ring(0,.5,0,.42,.05,j,{axis:"y"}),e.ring(0,.5,0,.42,.05,j,{axis:"x"}),e.ring(0,.5,0,.42,.05,re,{axis:"z"})},{floats:!0,light:[7389439,20,.5],station:"altar",use:"none"}),zt("stormspire","Storm spire",[1,3,1],[["steel_ingot",4],["storm_feather",2],["aether_cell",1]],"With charge, strikes hostile creatures within twelve metres.",e=>{e.box(.9,.3,.9,0,.15,0,_e),e.lathe(0,.3,0,[[.3,0],[.12,.5],[.08,2],[0,2.6]],7,()=>re);for(let t=0;t<4;t++)e.ring(0,.9+t*.4,0,.32-t*.05,.035,t%2?j:8429823,{axis:"y",glow:t%2?0:1.2});lt(e,0,2.6,0,.42,9482495)},{light:[9480447,16,2.4]}),zt("growlamp","Dawn lamp",[.75,2,.75],[["bronze_ingot",2],["glowdust",4],["lens",1]],"Crops within six metres grow by night as well as day.",e=>{e.lathe(0,0,0,[[.24,0],[.08,.12],[.06,1.4]],7,()=>j),e.lathe(0,1.35,0,[[.34,.1],[.3,.3],[.1,.42]],9,()=>j),e.rock(0,1.42,0,.18,.18,.18,16771216,{glow:1.8})},{light:[16771232,30,1.4],solid:[[-.125,0,-.125,.125,1.75,.125]]}),yn.get("levcore").cost.splice(1,1);var Cr=[],bf={log_any:{name:"Any log",members:ar.map(e=>`log_${e[0]}`),icon:"log_oak"},plank_any:{name:"Any planks",members:ar.map(e=>e[5]),icon:"b_wood"},fuel_any:{name:"Any fuel",members:["charcoal","coal",...ar.map(e=>`log_${e[0]}`)],icon:"coal"}};var _=(e,t,r,a,i=1.5,o="")=>{let s=Ja.get(e);if(!s)throw Error("recipe for unknown item "+e);Cr.push({id:`${e}@${r}${o}`,out:e,n:t,cost:Object.entries(a),station:r,time:i,cat:s.cat})};_("stick",4,"hand",{log_any:1},.6),_("rope",1,"hand",{fiber:4},.8),_("torch",2,"hand",{stick:1,fiber:1,fuel_any:1},.8),_("torch",2,"hand",{stick:1,slime:1},.8,"b"),_("flint",1,"hand",{cobble:3},.8),_("bandage",2,"hand",{cloth:1,moss:1},1),_("bandage",1,"hand",{fiber:6,moss:1},1,"b"),_("trail_mix",1,"hand",{berries:2,sunroot:1},1),_("seeds_wheat",1,"hand",{wheat:1},.5),_("seeds_sunroot",1,"hand",{sunroot:1},.5),_("seeds_moonmelon",2,"hand",{moonmelon:1},.5),_("seeds_emberpepper",2,"hand",{emberpepper:1},.5),_("spores_glowcap",2,"hand",{glowcap:1},.5),_("seeds_aether",2,"hand",{aether_fruit:1},.5),_("seeds_flax",2,"hand",{fiber:3,flower:1},.5),_("arrow",6,"hand",{stick:2,flint:1,leaves:1},1),_("arrow",12,"workbench",{stick:3,flint:1,feather:2},1,"f"),_("feather",3,"hand",{storm_feather:1},.5),_("whistle",1,"hand",{bone:2,fiber:2}),_("b_thatch",4,"hand",{fiber:6,leaves:4},.8),_("b_leaf",4,"hand",{leaves:6,stick:2},.8),_("b_turf",2,"hand",{dirt:2,seeds_wheat:1},.8),_("b_blossomleaf",4,"hand",{leaves:4,flower:2},.8);for(let[e,,,,,t]of ar)_(t,2,"workbench",{[`log_${e}`]:1},.8),_(t,3,"sawmill",{[`log_${e}`]:1},.5);_("b_enchanted",4,"forge",{plank_any:4,aether_dust:1,heartwood:1}),_("stick",6,"sawmill",{log_any:1},.4),_("parchment",2,"workbench",{hide:1,ash:1}),_("parchment",1,"workbench",{fiber:5},1.5,"b");var tr=(e,t,r=1,a=3)=>_(e,r,"furnace",{...t,fuel_any:1},a);for(let e of["copper","tin","iron","silver","gold"])tr(`${e}_ingot`,{[`${e}_ore`]:2});tr("bronze_ingot",{copper_ingot:2,tin_ingot:1},3),tr("steel_ingot",{iron_ingot:2,charcoal:2},1,4),tr("charcoal",{log_any:3},3),tr("glass",{sand:2},2),tr("brick_clay",{clay:2},2),tr("b_stone",{cobble:2},2,2),_("aether_ingot",1,"forge",{aether_ore:2,ember_core:1,crystal_shard:2},6),_("aether_ingot",1,"altar",{aether_ore:2,aether_dust:3},4),_("b_glow",1,"furnace",{glowdust:3,sand:1,fuel_any:1}),_("b_brick",4,"furnace",{brick_clay:3,aether_dust:1,fuel_any:1}),_("b_crystal",1,"workbench",{crystal_shard:4}),_("b_amethyst",1,"workbench",{amethyst_shard:4}),_("b_ruby",1,"workbench",{ruby_shard:4}),_("b_gold",1,"anvil",{gold_ingot:3}),_("b_copper",1,"anvil",{copper_ingot:3}),_("b_lavaglass",1,"forge",{ember_core:1,glass:2}),_("quill_arrow",10,"workbench",{quill:2,stick:3,feather:1},1),_("aurora_arrow",8,"alchemy",{arrow:8,resin:1}),_("field_notes",1,"workbench",{quill:1,parchment:2},1.5,"q"),_("potion_feather",1,"alchemy",{glasswing:2,waterskin:1,glass:1},2.5,"g"),_("lens",1,"workbench",{glasswing:4,opal:1},2,"g"),_("cloak_glass",1,"loom",{glasswing:8,silkcloth:2,resin:1}),_("cloak_snow",1,"loom",{wool:10,leather:2,horn:1}),_("ring_opal",1,"anvil",{opal:2,gold_ingot:1}),_("repair_kit",2,"workbench",{beeswax:2,resin:1,rope:1},1.5,"w"),_("torch",4,"hand",{stick:2,resin:1},.8,"r"),_("torch",3,"hand",{stick:1,beeswax:1,fiber:1},.8,"w"),_("crystal_lantern",1,"workbench",{resin:3,glasswing:2,copper_ingot:1},2,"r"),_("parchment",3,"workbench",{log_paper:1},1,"p"),_("stick",6,"hand",{log_bamboo:1},.5,"b"),_("salt",2,"campfire",{waterskin:1,sand:2},3),_("dye_white",2,"alchemy",{salt:1,bone:1}),_("dye_black",2,"alchemy",{charcoal:1,slime:1}),_("dye_green",2,"alchemy",{leaves:4,moss:1}),_("dye_teal",2,"hand",{dye_blue:1,dye_green:1},.6),_("dye_orange",2,"hand",{dye_red:1,dye_gold:1},.6),_("dye_pink",2,"hand",{dye_red:1,dye_white:1},.6),_("dye_pink",2,"alchemy",{heather:2},1.5,"h"),_("dye_blue",2,"alchemy",{frostberry:3},1.5,"f"),_("b_wool_white",2,"loom",{wool:2},1);for(let[e]of ho)e!=="white"&&_(`b_wool_${e}`,4,"loom",{b_wool_white:4,...e==="grey"?{ash:2}:e==="brown"?{clay:2}:{[`dye_${e}`]:1}},1);for(let[e]of co)_(`b_tile_${e}`,4,"furnace",{brick_clay:2,[`dye_${e}`]:1,fuel_any:1},2);_("b_sandstone",2,"workbench",{sand:4,clay:1},1),_("b_sand_brick",4,"workbench",{b_sandstone:4},1),_("b_cut_stone",4,"workbench",{cobble:4},1),_("b_cut_marble",4,"workbench",{marble:4},1),_("b_cut_basalt",4,"workbench",{basalt:4},1),_("b_cut_obsidian",4,"anvil",{obsidian:4},1.5),_("b_moss_brick",4,"workbench",{mossy_cobble:4},1),_("b_salt_brick",4,"workbench",{salt:4,clay:1},1),_("b_clay_brick",4,"workbench",{brick_clay:3,clay:1},1),_("b_rocksalt",1,"workbench",{salt:4},1),_("salt",4,"hand",{b_rocksalt:1},.6,"k"),_("b_opal",1,"workbench",{opal:3}),_("b_resin",1,"workbench",{resin:2,glass:1}),_("b_bambooleaf",4,"hand",{leaves:4,stick:1},.8,"b"),_("b_heather",3,"hand",{heather:4},.8),_("b_petrified",2,"altar",{log_any:2,aether_dust:1},2),_("dye_pink",1,"alchemy",{b_coral_pink:1},1,"c"),_("dye_orange",1,"alchemy",{b_coral_orange:1},1,"c"),_("dye_blue",1,"alchemy",{b_coral_blue:1},1,"c"),_("nails",12,"anvil",{iron_ingot:1}),_("nails",8,"anvil",{copper_ingot:1},1.5,"c"),_("gear",2,"anvil",{bronze_ingot:1}),_("spring",2,"anvil",{steel_ingot:1}),_("lens",1,"forge",{crystal_shard:2,glass:2,bronze_ingot:1}),_("aether_cell",1,"forge",{crystal_shard:3,aether_dust:4,bronze_ingot:2,glass:1},3),_("repair_kit",2,"anvil",{iron_ingot:1,leather:1,rope:1}),_("repair_kit",1,"workbench",{copper_ingot:1,rope:1,flint:2},1.5,"b"),_("cloth",1,"loom",{fiber:5}),_("cloth",2,"loom",{wool:2},1.5,"w"),_("silkcloth",1,"loom",{silk:4}),_("leather",1,"workbench",{hide:1,ash:1}),_("leather",1,"campfire",{hide:2},4),_("leather",2,"workbench",{scaled_hide:1,ash:1},1.5,"s"),_("hide",1,"hand",{pelt:1},.6),_("rope",2,"loom",{fiber:5},.8),_("membrane",1,"loom",{silkcloth:1,slime:3,storm_feather:1});var ge=(e,t,r,a=1,i=3)=>_(e,a,t,r,i);ge("cooked_meat","campfire",{raw_meat:1}),ge("cooked_fish","campfire",{raw_fish:1}),ge("roast_root","campfire",{sunroot:1}),ge("waterskin","campfire",{snow:3}),ge("waterskin","campfire",{ice:1},1,3),Cr[Cr.length-1].id+="i",ge("bread","campfire",{wheat:3}),ge("mushroom_soup","cookpot",{glowcap:3,waterskin:1}),ge("hearty_stew","cookpot",{raw_meat:1,sunroot:2,glowcap:1,waterskin:1}),ge("berry_pie","cookpot",{berries:4,wheat:2,honeycomb:1}),ge("fish_chowder","cookpot",{raw_fish:2,sunroot:1,waterskin:1}),ge("ember_curry","cookpot",{emberpepper:2,raw_meat:1,sunroot:1}),ge("moon_sorbet","cookpot",{moonmelon:2,snow:2}),ge("hunters_feast","cookpot",{raw_meat:3,emberpepper:1,redcap:1,honeycomb:1,bread:1},1,5),ge("honey_cake","cookpot",{honeycomb:2,wheat:3}),ge("aether_tart","cookpot",{aether_fruit:1,wheat:2,honeycomb:1}),_("honeycomb",1,"hand",{flower:8,slime:1},2),ge("cooked_crab","campfire",{crab_meat:1}),ge("crab_bisque","cookpot",{crab_meat:2,glowcap:1,salt:1,waterskin:1}),ge("jerky","campfire",{raw_meat:2,salt:1},2),ge("salt_fish","campfire",{raw_fish:2,salt:1},2),ge("bamboo_bowl","cookpot",{bamboo_shoot:2,raw_fish:1,waterskin:1}),ge("heather_tea","campfire",{heather:2,honeycomb:1,waterskin:1}),ge("frost_tart","cookpot",{frostberry:4,wheat:2,honeycomb:1});var Pe=(e,t,r=1)=>_(e,r,"alchemy",{...t,waterskin:1,glass:1},2.5);Pe("potion_health",{redcap:2,lavender:1}),Pe("potion_greater",{redcap:3,spirit_essence:1,aether_fruit:1}),Pe("potion_aether",{aether_dust:2,glowcap:2}),Pe("antidote",{moss:3,lavender:2}),Pe("potion_swift",{sunroot:2,storm_feather:1}),Pe("potion_might",{fang:2,emberpepper:1}),Pe("potion_warm",{emberpepper:2,ember_dust:1}),Pe("potion_cool",{moonmelon:1,ice:1}),Pe("potion_nightsight",{moth_dust:1,glowcap:2}),Pe("potion_stone",{golem_heart:1,basalt:2}),Pe("potion_stone",{shell:2,basalt:3}),Cr[Cr.length-1].id+="b",Pe("potion_gills",{slime:2,raw_fish:2}),Pe("potion_feather",{moth_dust:1,feather:4}),Pe("potion_miner",{coal:2,chitin:2}),Pe("potion_regen",{heartwood:1,redcap:2}),_("dye_red",2,"alchemy",{redcap:1,berries:1}),_("dye_blue",2,"alchemy",{glowcap:2}),_("dye_violet",2,"alchemy",{lavender:2}),_("dye_gold",2,"alchemy",{flower:2,sunroot:1}),_("fire_arrow",8,"alchemy",{arrow:8,ember_dust:2}),_("frost_arrow",8,"alchemy",{arrow:8,frost_core:1}),_("frost_arrow",4,"alchemy",{arrow:4,ice:2,crystal_shard:1},1.5,"b"),_("storm_arrow",8,"alchemy",{arrow:8,storm_feather:1}),_("venom_arrow",8,"alchemy",{arrow:8,venom:1}),_("void_arrow",8,"alchemy",{arrow:8,void_shard:1}),_("bolt",10,"anvil",{iron_ingot:1,stick:2}),_("crystal_bolt",10,"forge",{crystal_shard:2,steel_ingot:1}),_("dirt",4,"hand",{leaves:6,moss:1},1,"c");var z0={axe:[3,2],pickaxe:[3,2],shovel:[2,2],hoe:[2,2],hammer:[5,2],saw:[3,1],sickle:[2,1],knife:[2,1],sword:[4,1],dagger:[2,1],spear:[2,3],battleaxe:[6,2],maul:[7,2],glaive:[5,3],bow:[3,3],crossbow:[5,2],throwing:[2,1]};for(let e of uo)for(let t of[...oo.map(r=>r[0]),...bn.map(r=>r[0])]){let r=`${e.id}_${t}`;if(!Ja.has(r))continue;let[a,i]=z0[t],o=oo.some(n=>n[0]===t),s={[o&&e.id==="flint"?"cobble":o&&e.id==="copper"?"copper_ore":e.mat]:o&&e.id==="flint"?Math.min(3,a):a,[e.handle]:i};e.id==="flint"||o&&e.id==="copper"?s.fiber=2:e.handle!=="stick"&&(s.stick=1),e.id==="aether"&&(s.crystal_shard=2),(t==="bow"||t==="crossbow")&&(s.rope=1),t==="crossbow"&&(s.gear=1),_(r,t==="throwing"?8:1,o&&e.id==="copper"?"workbench":e.station,s,e.id==="flint"?1.2:2+e.lvl*.4)}ys(_),ms(_),_("wood_rod",1,"hand",{stick:3,rope:1}),_("bronze_rod",1,"anvil",{stick:3,gear:1,bronze_ingot:1,rope:1}),_("crystal_rod",1,"forge",{crystal_shard:3,silver_ingot:1,silk:2}),_("drill_bronze",1,"anvil",{bronze_ingot:6,gear:4,steel_ingot:2},4),_("drill_aether",1,"altar",{drill_bronze:1,aether_ingot:4,aether_cell:2,sentinel_core:1},6),_("chisel",1,"workbench",{copper_ingot:1,stick:1}),_("watering_can",1,"anvil",{copper_ingot:3});for(let[e,t,r]of[["ember","ruby_shard","ember_core"],["rime","frost_core","crystal_shard"],["storm","storm_feather","silver_ingot"],["grove","heartwood","amethyst_shard"],["prism","crystal_shard","prism_antler"],["gravity","golem_heart","amethyst_shard"],["dawn","spirit_essence","gold_ingot"],["void","void_shard","gold_ingot"]])_(`staff_${e}`,1,"forge",{[t]:2,[r]:1,heartwood:1,bronze_ingot:2,...t==="heartwood"?{heartwood:3}:{}},4),_(`wand_${e}`,1,"forge",{[t]:1,stick:2,gold_ingot:1},3);var G0={firebolt:{ember_dust:4},inferno:{ember_core:2},icelance:{ice:6,crystal_shard:1},icewall:{frost_core:1},chainlight:{storm_feather:1},thornfield:{thorn:4},mend:{redcap:4,spirit_essence:1},prismward:{crystal_shard:6},shardstorm:{amethyst_shard:6},graviton:{golem_heart:1},mirage:{moth_dust:4},voidstep:{spirit_essence:3},voidlance:{void_shard:3}};for(let e of Qa)_(`tome_${e.id}`,1,"altar",{parchment:3,leather:1,aether_dust:3,...G0[e.id]},3);_("tome_firebolt",1,"alchemy",{parchment:3,ember_dust:4,coal:4},3),_("tome_mend",1,"alchemy",{parchment:3,redcap:4,lavender:4},3),_("sigil_forge",1,"altar",{ember_core:4,obsidian:8,gold_ingot:2},5),_("sigil_sentinel",1,"altar",{runestone:8,golem_heart:1,crystal_shard:8},5),_("sigil_wyrm",1,"altar",{storm_feather:6,silver_ingot:4,spirit_essence:2},5),_("sigil_spore",1,"altar",{spore_sac:5,heartwood:4,redcap:6},5),_("resonator",1,"forge",{silver_ingot:2,amethyst_shard:3,aether_dust:4});for(let e of vn)for(let[t,,r]of xn)_(`${e.id}_${t}`,1,e.station,{[e.mats[0]]:Math.max(1,Math.round((e.id==="ember"||e.id==="celest"?2:4)*r)),[e.mats[1]]:Math.max(1,Math.round((e.mats[1]==="ember_core"||e.mats[1]==="frost_core"?.8:2)*r))},3+e.lvl*.4);_("cloak_travel",1,"loom",{cloth:3,rope:1}),_("cloak_leaf",1,"loom",{cloth:3,leaves:12,moss:4}),_("cloak_fur",1,"loom",{pelt:5,cloth:3,gold_ingot:1}),_("cloak_silk",1,"loom",{silkcloth:4,moth_dust:3}),_("cloak_wing",1,"loom",{membrane:4,silkcloth:2,bone:4}),_("cloak_storm",1,"altar",{silkcloth:4,storm_feather:5,wyrm_pearl:1}),_("shield_wood",1,"workbench",{plank_any:5,copper_ingot:1}),_("shield_iron",1,"anvil",{iron_ingot:5,bronze_ingot:2,leather:1}),_("shield_crystal",1,"forge",{crystal_shard:8,steel_ingot:2}),_("shield_ember",1,"forge",{drake_scale:6,ember_core:1,steel_ingot:2}),_("shield_aether",1,"altar",{aether_ingot:5,gold_ingot:3,forge_heart:1});for(let[e,t]of Object.entries({ring_vigor:{silver_ingot:1,ruby_shard:1},ring_wind:{silver_ingot:1,feather:4,crystal_shard:1},ring_well:{gold_ingot:1,amethyst_shard:2,aether_dust:4},ring_quarry:{bronze_ingot:1,gold_ingot:1,coal:6},ring_edge:{steel_ingot:1,fang:6,ruby_shard:1},amulet_hearth:{bronze_ingot:1,ember_core:1},amulet_tide:{silver_ingot:1,deep_pearl:1},amulet_beast:{rope:1,fang:3,claw:3,heartwood:1},amulet_moon:{silver_ingot:1,moth_dust:3,lens:1},amulet_heart:{gold_ingot:2,golem_heart:1,spore_crown:1}}))_(e,1,e==="amulet_heart"?"altar":"forge",t);_("lantern",1,"anvil",{iron_ingot:1,glass:1,slime:1}),_("lantern",1,"workbench",{copper_ingot:2,glass:1,lantern_bulb:1},1.5,"b"),_("crystal_lantern",1,"forge",{silver_ingot:1,crystal_shard:2,glass:1}),_("compass",1,"anvil",{bronze_ingot:2,glass:1,iron_ingot:1}),_("spyglass",1,"forge",{lens:2,leather:1,bronze_ingot:1}),_("backpack",1,"workbench",{leather:6,rope:2,bronze_ingot:1}),_("saddle",1,"workbench",{leather:5,rope:2,iron_ingot:1}),_("rowboat",1,"workbench",{plank_any:8,rope:2}),_("field_notes",1,"workbench",{parchment:3,leather:1}),_("blueprint",1,"workbench",{parchment:4,dye_blue:1}),_("horn",1,"hand",{tusk:2},.6),_("bone",2,"hand",{antler:1},.6),_("flint",2,"hand",{claw:1},.6,"c"),_("fang",1,"hand",{horn:1},.6),_("ember_dust",4,"furnace",{ember_core:1,ash:2}),_("aether_dust",2,"alchemy",{lantern_bulb:1,glowdust:2}),_("obsidian",1,"forge",{basalt:4,ember_dust:2}),_("runestone",2,"forge",{cobble:6,aether_dust:1});var pn=new Map;for(let e of Cr)(pn.get(e.out)??pn.set(e.out,[]).get(e.out)).push(e);var vf={stone:{kind:T.ROCK,tool:"pickaxe",hard:3,tile:"stone"},brick:{kind:T.BRICK,tool:"pickaxe",hard:3.5,tile:"brick"},wood:{kind:T.PLANK,tool:"axe",hard:1.6,tile:"planks"},soil:{kind:T.PLAIN,tool:"shovel",hard:.8,tile:"dirt"},grass:{kind:T.GRASS,tool:"shovel",hard:.8,tile:"grass"},sand:{kind:T.SOFT,tool:"shovel",hard:.7,tile:"sand"},snow:{kind:T.SOFT,tool:"shovel",hard:.5,tile:"snow"},leaf:{kind:T.PLAIN,tool:"sickle",hard:.3,tile:"leaves"},gem:{kind:T.GEM,tool:"pickaxe",hard:4,tile:"gem"},metal:{kind:T.PLAIN,tool:"pickaxe",hard:4,tile:"metal"},ice:{kind:T.PLAIN,tool:"pickaxe",hard:1.6,tile:"ice"},fungus:{kind:T.PLAIN,tool:"sickle",hard:.5,tile:"cap"},cloth:{kind:T.PLAIN,tool:"none",hard:.4,tile:"cloth"}};var xf=Array.from({length:256},(e,t)=>{let r=t;for(let a=0;a<8;a++)r=r&1?3988292384^r>>>1:r>>>1;return r>>>0}),Qt=Math.PI*2;function Gt(e,t){if(typeof e=="number")return e;if(t<=e[0][0])return e[0][1];for(let r=1;r<e.length;r++)if(t<e[r][0]){let[a,i]=e[r-1],[o,s]=e[r];return i+(s-i)*(t-a)/(o-a)}return e[e.length-1][1]}var Rr=class{sr;a=0;b=0;l=0;p=0;h=0;constructor(e){this.sr=e}run(e,t,r){let a=Math.tan(Math.PI*Math.min(t/this.sr,.45)),i=1/r,o=1/(1+a*(a+i)),s=e-this.b,n=o*(this.a+a*s),l=this.b+a*n;return this.a=2*n-this.a,this.b=2*l-this.b,this.p=n*i,this.l=l,this.h=e-i*n-l,this}},W0=class{sr;len;r;d;constructor(e,t,r){this.sr=e,this.len=t,this.r=r,this.d=new Float32Array(Math.ceil(e*t))}near(e,t=.1){return e*(1+(this.r()*2-1)*t)}pick(e){return e[Math.floor(this.r()*e.length)]}n(){return this.r()*2-1}air(e,t,r,a){let{sr:i,d:o}=this,s=new Rr(i),n=Math.floor(t*i),l=Math.floor(e*i),h=Math.max(.001,a.up??.004),d=a.shape??2.2,c=0,u=0,p=0,m=a.q??.9,g=0;for(let b=0;b<n&&l+b<o.length;b++){let v=b/i,M=v/t;b&15||(p=Gt(a.f,M),g=a.amp?Gt(a.amp,M):Math.min(1,v/h)*(1-M)**d);let S=this.n();a.pink&&(c=.985*c+S*.12,u=.86*u+S*.3,S=c*1.6+u+S*.12),s.run(S,p,m),o[l+b]+=(a.type==="l"?s.l:a.type==="h"?s.h:s.p)*g*r}return this}ring(e,t,r,a,i=1.2,o=.02){let{sr:s,d:n}=this,l=Math.floor(e*s),h=Math.max(2,Math.floor(i/1e3*s)),d=new Float32Array(h*3);for(let c=0;c<d.length;c++)d[c]=(c<h?Math.sin(Math.PI*c/h):0)*.8+this.n()*Math.exp(-c/h*1.6)*.45;for(let[c,u,p]of r){let m=t*c*(1+this.n()*o);if(m>s*.44)continue;let g=p*this.near(1,.12),b=Math.exp(-1/(g*s*.3)),v=2*b*Math.cos(Qt*m/s),M=u*a*Math.sin(Qt*m/s)*.9,S=0,A=0,P=Math.min(n.length-l,Math.floor(g*s*2.2)+h*3);for(let O=0;O<P;O++){let U=(O<d.length?d[O]*M:0)+v*S-b*b*A;A=S,S=U,n[l+O]+=U}}return this}grains(e,t,r,a,i){let{sr:o,d:s}=this,n=i.ms??[1,5],l=i.q??2.2;for(let h=0;h<r;h++){let d=this.r()**+(i.early??1.5),c=Math.floor((e+d*t)*o),u=(n[0]+(n[1]-n[0])*this.r()**2)/1e3,p=Math.floor(u*o*3),m=i.f[0]*(i.f[1]/i.f[0])**+this.r(),g=a*(.25+this.r()**2.4)*(i.amp?Gt(i.amp,d):1),b=new Rr(o);for(let v=0;v<p&&c+v<s.length;v++){let M=v/o;s[c+v]+=b.run(this.n(),m,l).p*Math.exp(-M/u)*Math.min(1,v/6)*g}}return this}thump(e,t,r,a,i){let{sr:o,d:s}=this,n=Math.floor(e*o),l=Math.floor(this.near(a,.14)*o);t=this.near(t,.13),r=this.near(r,.13),i=this.near(i,.12);let h=0;for(let d=0;d<l&&n+d<s.length;d++){let c=d/l,u=r+(t-r)*Math.exp(-c*7);h+=Qt*u/o,s[n+d]+=Math.sin(h)*i*Math.min(1,d/(o*.0015))*(1-c)**2.6}return this}throat(e,t,r){let{sr:a,d:i}=this,o=Math.floor(t.dur*a),s=Math.floor(e*a),n=t.rough??.1,l=t.breath??.1,h=t.form.map(([P,O,U])=>({f:P,q:Math.max(.7,P/O),g:U,s:new Rr(a)})),d=t.amp??[[0,0],[.12,1],[.7,.8],[1,0]],c=0,u=1,p=1,m=1,g=0,b=0,v=1,M=0,S=0,A=0;for(let P=0;P<o&&s+P<i.length;P++){let O=P/o,U=P/a;P&15||(g=Gt(t.f,O),t.vib&&(g*=1+Math.sin(U*Qt*t.vib[0])*t.vib[1]),M+=(this.n()-M)*.05,g*=1+M*n*.5,b=Gt(d,O),t.purr&&(b*=1-t.purr[1]*(.5+.5*Math.sin(U*Qt*t.purr[0]+Math.sin(U*9)))),v=t.open?Gt(t.open,O):1),(c+=g*p/a)>=1&&(--c,u=1+this.n()*n*.7,p=1+this.n()*n*.12,m=-m);let oe=(t.sub??n*.5)*(m>0?0:1),F=c<.62?Math.sin(Math.PI*c/.62)**2*(c/.62)*2.2:0,N=(F-.42)*u*(1-oe*.75);A+=(N-A)*.55;let $=A*(1-l*.6)+this.n()*l*(.25+F*.75),Z=0;for(let ae of h)Z+=ae.s.run($,ae.f*v,ae.q).p*ae.g;Z=Math.tanh(Z*(1+n*2.5)),S+=(Z-S)*.9,i[s+P]+=S*b*r}return this}tone(e,t,r,a,i={}){let{sr:o,d:s}=this,n=Math.floor(e*o),l=Math.floor(r*o),h=i.over??[1],d=i.up??.004,c=this.r()*.2,u=0;for(let p=0;p<l&&n+p<s.length;p++){let m=p/l,g=p/o;p&15||(u=Gt(t,m)*(i.vib?1+Math.sin(g*Qt*i.vib[0])*i.vib[1]:1)),c+=u/o;let b=i.amp?Gt(i.amp,m):Math.min(1,g/d)*(1-m)**(i.shape??2.5),v=0;for(let M=0;M<h.length;M++)h[M]&&u*(M+1)<o*.45&&(v+=Math.sin(c*Qt*(M+1))*h[M]);s[n+p]+=v*b*a}return this}warm(e){let t=this.d;for(let r=0;r<t.length;r++)t[r]=Math.tanh(t[r]*e)/Math.tanh(e);return this}low(e){let t=new Rr(this.sr),r=this.d;for(let a=0;a<r.length;a++)r[a]=t.run(r[a],e,.7).l;return this}high(e){let t=new Rr(this.sr),r=this.d;for(let a=0;a<r.length;a++)r[a]=t.run(r[a],e,.7).h;return this}echo(e,t,r=2600){let a=this.d.slice(),i=new Rr(this.sr);for(let o=0;o<a.length;o++)a[o]=i.run(a[o],r,.7).l;return e.forEach((o,s)=>{let n=Math.floor(o*this.sr),l=t*.72**s;for(let h=n;h<this.d.length;h++)this.d[h]+=a[h-n]*l}),this}wrap(e){let t=Math.floor(e*this.sr),r=this.d.length-t,a=this.d.slice(0,r);for(let i=0;i<t;i++)a[i]+=this.d[r+i];return this.d=a,this}loop(e){let t=Math.floor(e*this.sr),r=this.d.length-t,a=new Float32Array(r);a.set(this.d.subarray(0,r));for(let i=0;i<t;i++){let o=i/t;a[i]=this.d[i]*Math.sin(o*Math.PI/2)+this.d[r+i]*Math.cos(o*Math.PI/2)}return this.d=a,this}},ei=[{id:"spore_crown",name:"The Spore Crown",title:"Mother of the Hollow Dark",like:"Sporemaw",land:"mushroom",lair:"the sunken spore hollow",scale:3,hp:2400,damage:26,armor:8,leash:60,abilities:["Spore nova \u2014 a ring of choking spores that slows everyone inside it","Raises Sporemaw children from the ground to swarm the fight","Its cap sheds a healing mist while it stands in its own spores"],weakness:"Fire. Nature barely marks it. Once hurt it mends itself, so do not let up.",phases:[{at:1,name:"Blooming",change:"Walks its hollow, spore nova on a slow beat."},{at:.6,name:"Sporing",change:"Nova beats twice as fast; children rise every few seconds."},{at:.25,name:"The Hollow Dark",change:"The hollow goes dark; only its glowing cap shows where it is."}],drops:["spore_crown","spore_sac","glowdust"],respawnDays:5,lore:"Every mushroom in the hollow is one body. She is the part that learned to walk."},{id:"cindermaw",name:"Cindermaw",title:"Alpha of the Ember Wastes",like:"Magma Hound",land:"ember",lair:"the cracked lava flats",scale:2.6,hp:1900,damage:34,armor:10,leash:70,abilities:["Lava pounce \u2014 a leaping slam that leaves a burning pool","Howl of embers \u2014 calls two Magma Hounds to the fight","Molten hide \u2014 melee hits splash fire back at the attacker"],weakness:"Frost. Fire barely marks it.",phases:[{at:1,name:"Stalking",change:"Circles its flats, pounces at range."},{at:.5,name:"Burning",change:"Hide cracks open; pools last longer, pounce chains twice."},{at:.2,name:"Last Howl",change:"One final howl \u2014 four hounds, and Cindermaw never stops charging."}],drops:["ember_core","fang","drake_scale"],respawnDays:4,lore:"The wastes have many hounds. They all walk behind one shadow."},{id:"pale_sentinel",name:"The Pale Sentinel",title:"Knight of the Drowned Gate",like:"Paleguard",land:"shadow",lair:"the drowned gate ruins",scale:2.4,hp:2100,damage:30,armor:16,leash:45,abilities:["Aegis wall \u2014 raises its shield and turns aside everything from the front","Ghost blade \u2014 a sweeping arc that passes through armour","Grave chill \u2014 the ground around it slows and numbs"],weakness:"Fire. Frost barely marks it.",phases:[{at:1,name:"On Guard",change:"Shield up, measured sweeps."},{at:.55,name:"Unguarded Grief",change:"Shield drops; swings grow wild and fast."},{at:.25,name:"The Gate Opens",change:"It plants its sword and calls the drowned \u2014 wisps rise until it falls."}],drops:["sentinel_core","void_shard","spirit_essence"],respawnDays:6,lore:"It still stands where the gate fell. It has never been told the war is over."},{id:"gemweaver",name:"The Gemweaver Matriarch",title:"Queen Under the Mountain",like:"Gemweaver",land:"crystal",lair:"the amethyst throne cavern",scale:2.8,hp:2e3,damage:28,armor:12,leash:50,abilities:["Crystal web \u2014 strands that root you where you stand","Shard brood \u2014 hatches Cave Skitters from crystal eggs","Prism hide \u2014 ranged hits split and scatter, doing little"],weakness:"Storm. Crystal barely marks it.",phases:[{at:1,name:"Weaving",change:"Webs the cavern, strikes from above."},{at:.5,name:"Brooding",change:"Eggs hatch in waves; she guards them and heals a little."},{at:.2,name:"Shattered Crown",change:"Hide cracks \u2014 prism gone, speed doubled."}],drops:["amethyst_shard","crystal_shard","chitin"],respawnDays:5,lore:"Miners hear her weaving three valleys away. The wise ones turn back."},{id:"briarheart",name:"The Briarheart Ancient",title:"The Rose That Walks",like:"Briarheart",land:"jungle",lair:"the sunken rose grove",scale:3,hp:2600,damage:24,armor:14,leash:55,abilities:["Root snare \u2014 the grove itself grabs ankles","Thorn volley \u2014 a storm of rose thorns","Heartbloom \u2014 roses open on its chest and mend it while they bloom"],weakness:"Fire. Nature barely marks it. Once hurt it mends itself, so do not let up.",phases:[{at:1,name:"Rooted Calm",change:"Slow, heavy swipes; snares on a beat."},{at:.6,name:"Full Bloom",change:"Heartbloom opens; thorn volleys between heals."},{at:.25,name:"Wildwood",change:"Roots everywhere; it stops healing and simply does not stop."}],drops:["heartwood","thorn","flower"],respawnDays:5,lore:"Cut one rose in its grove a hundred years ago, and it stood up."},{id:"rimeheart",name:"The Rimeheart Colossus",title:"Winter Standing Up",like:"Rimeheart",land:"frozen",lair:"the white silence glacier",scale:3.2,hp:2800,damage:32,armor:18,leash:65,abilities:["Glacier slam \u2014 the ground erupts in ice spikes in a wide ring","Rime armour \u2014 grows a shell of ice that must be broken before it can be hurt","Whiteout \u2014 summons a blizzard that hides it and slows everyone"],weakness:"Fire. Frost barely marks it.",phases:[{at:1,name:"Still Winter",change:"Armour up; slow, enormous slams."},{at:.5,name:"Cracking Ice",change:"Armour regrows faster; whiteouts between slams."},{at:.2,name:"Avalanche",change:"No more armour \u2014 it trades defence for a storm of slams."}],drops:["frost_core","ice","crystal_shard"],respawnDays:6,lore:"Travellers mistake it for a mountain. Once. The mountain opens its eyes."},{id:"veilmoth",name:"The Veilmoth Queen",title:"She Who Eats the Moonlight",like:"Veilmoth",land:"dream",lair:"the moonmoth boughs",scale:2.5,hp:1700,damage:22,armor:6,leash:80,abilities:["Veil swarm \u2014 a living cloud of moths that blinds and bites","Moonfall dust \u2014 falling scales that put the unwary to sleep","Phase wings \u2014 blinks behind whoever hurt her most"],weakness:"Arcane. Void barely marks it.",phases:[{at:1,name:"Drifting",change:"Circles high, dust falling in slow veils."},{at:.55,name:"Swarming",change:"The swarm thickens; she blinks often."},{at:.25,name:"Eclipse",change:"Wings blot the moon; dust everywhere, swarm enraged."}],drops:["moth_dust","void_shard","spirit_essence"],respawnDays:4,lore:"Sailors steer by her wings on moonless nights, and pray she is not hungry."},{id:"forgeheart",name:"The Forgeheart",title:"The Volcano That Breathes",like:"Cinderback Drake",land:"ember",lair:"the caldera of the first forge",scale:3.4,hp:3200,damage:38,armor:20,leash:75,abilities:["Caldera breath \u2014 a river of fire across the caldera floor","Forge quake \u2014 stomps that crack the ground into lava fissures","Slag hide \u2014 wounds seal with fresh rock unless it is kept burning-hot or frozen"],weakness:"Frost. Fire barely marks it.",phases:[{at:1,name:"Banked Coals",change:"Slow breaths, heavy stomps."},{at:.55,name:"The Forge Opens",change:"Breath widens; fissures stay open."},{at:.25,name:"First Fire",change:"The caldera itself erupts on a timer \u2014 nowhere is safe for long."}],drops:["forge_heart","ember_core","obsidian"],respawnDays:7,lore:"The first smiths did not build their forge here. They found it breathing, and built around it."},{id:"aether_sentinel",name:"The Aether Sentinel",title:"Keeper of the High Rings",like:"Runestone Golem",land:"celest",lair:"the high ring sanctum",scale:2.7,hp:2300,damage:27,armor:15,leash:60,abilities:["Ring verdict \u2014 its rings spin up and loose a beam that must be dodged, not blocked","Shard guard \u2014 orbiting crystal shards that punish anyone who closes in carelessly","Gravity well \u2014 pulls everyone toward it, then lets go all at once"],weakness:"None. Bring the strongest weapon you have.",phases:[{at:1,name:"Watching",change:"Measured beams, shards in a slow orbit."},{at:.5,name:"Judging",change:"Gravity wells between beams; shards speed up."},{at:.2,name:"The Verdict",change:"Rings never stop spinning; beams chain."}],drops:["sentinel_core","aether_cell","lens"],respawnDays:6,lore:"It was built to guard the sky road. The road is gone. It guards the memory of it."},{id:"storm_wyrm",name:"The Storm Wyrm",title:"The River in the Sky",like:"Deepsong Leviathan",land:"storm",lair:"the waterfall isles",scale:3,hp:2500,damage:30,armor:9,leash:90,abilities:["Sky river \u2014 dives through its waterfalls and strikes from the spray","Storm call \u2014 lightning walks the isles where it points","Coil crush \u2014 wraps an isle and squeezes; the isle, not you, takes it \u2014 until it breaks"],weakness:"None. Bring the strongest weapon you have.",phases:[{at:1,name:"Swimming the Sky",change:"Circles the isles, diving strikes."},{at:.5,name:"Storm Rising",change:"Lightning joins every dive."},{at:.2,name:"The Deluge",change:"Rain blinds, rivers rise, it strikes without pause."}],drops:["wyrm_pearl","storm_feather","membrane"],respawnDays:7,lore:"Islanders leave fish on the falls for it. Not worship. Rent."}];var V0=new Map,k=(e,t,r,a,i,o,s="fx",n=0)=>V0.set(e,{takes:t,db:r,reach:a,bus:s,len:i,make:o,loop:n}),te=[[1,1,.09],[1.72,.7,.06],[2.55,.5,.045],[3.6,.35,.03],[5.1,.2,.02]],ir=[[1,.8,.045],[1.47,1,.035],[2.09,.8,.03],[2.9,.6,.022],[4.4,.4,.014]],be=[[1,.8,.5],[2.32,1,.38],[3.15,.5,.3],[4.25,.7,.22],[6.63,.4,.13],[9.4,.25,.08]],Te=[[1,1,.9],[2.76,.55,.5],[5.4,.3,.28],[8.9,.16,.13]],mn=[[1,1,.05],[2.1,.7,.035],[3.7,.45,.02]],da=[[1,1,.16],[2.4,.5,.09],[3.9,.3,.05]],q0={grass:(e,t)=>{e.thump(0,e.near(95),60,.07,.22*t).air(0,e.near(.13),.16,{f:[[0,1300],[1,3400]],q:.6,up:.03}).grains(.005,.13,26,.3,{f:[1800,7e3],ms:[1,5]})},leaf:(e,t)=>{e.thump(0,90,60,.05,.12*t).grains(0,.18,60,.42,{f:[1500,8e3],ms:[1,7],early:1.2}).air(.01,.14,.12,{f:3600,q:.5,up:.03})},dirt:(e,t)=>{e.thump(0,e.near(110),55,.09,.5*t).air(0,.08,.4,{f:[[0,900],[1,350]],q:.6,type:"l"}).grains(.01,.1,16,.22,{f:[700,3200],ms:[2,6]})},mud:(e,t)=>{e.thump(0,85,45,.12,.2*t).air(0,.1,.7,{f:[[0,500],[.5,1100],[1,300]],q:2.2}).air(e.near(.1),.08,.6,{f:[[0,400],[1,1700]],q:3.5,up:.03})},sand:(e,t)=>{e.thump(0,80,50,.06,.2*t).air(0,e.near(.17),.34,{f:[[0,2600],[1,1500]],q:.5,up:.02,pink:!0}).grains(0,.16,40,.14,{f:[2500,8e3],ms:[.6,2]})},snow:(e,t)=>{e.thump(0,90,55,.07,.2*t);for(let r=0;r<5;r++)e.air(.012+r*.022*e.near(1,.3),.03,.22,{f:e.near(1500-r*120,.2),q:2.8,up:.006});e.grains(0,.15,50,.3,{f:[900,4200],ms:[1,4],early:1.1})},stone:(e,t)=>{e.thump(0,130,70,.05,.3*t).ring(0,e.near(780,.14),ir,1.1,1.1,.05).air(0,.03,.3,{f:2600,q:.7}).grains(.012,.09,12,.16,{f:[2200,7e3],ms:[.6,3]})},gravel:(e,t)=>{e.thump(0,100,60,.06,.25*t);for(let r=0;r<9;r++)e.ring(e.r()**1.4*.13,e.near(1500,.5),ir,.25*e.r(),.7,.1);e.grains(0,.15,34,.34,{f:[1400,6e3],ms:[1,4]})},wood:(e,t)=>{e.thump(0,120,75,.08,.45*t).ring(0,e.near(230,.12),te,1.3,2.2,.05).air(0,.025,.2,{f:1800,q:.7}),e.r()<.3&&e.ring(.06,e.near(560),te,.2,3)},metal:(e,t)=>{e.thump(0,130,80,.06,.3*t).ring(0,e.near(420,.15),be,.5,1.6,.05).air(0,.02,.2,{f:4200,q:.8})},ice:(e,t)=>{e.thump(0,140,90,.05,.22*t).ring(0,e.near(1350,.2),[[1,1,.08],[1.6,.8,.06],[2.7,.6,.05],[4.3,.4,.03]],.9,.6,.05).grains(.004,.08,14,.3,{f:[3e3,9500],ms:[.5,2]})},gem:(e,t)=>{e.thump(0,130,90,.05,.25*t).ring(0,e.pick([1174,1318,1567,1760])*.75,Te.map(([r,a,i])=>[r,a,i*.3]),.5,.7,.01).air(0,.02,.2,{f:5e3})},fungus:(e,t)=>{e.thump(0,150,70,.1,.5*t).ring(0,e.near(190),da,.8,4).air(.01,.09,.16,{f:900,q:1.2,up:.02})},water:e=>{e.air(0,.2,.36,{f:[[0,700],[.3,1900],[1,900]],q:.7,up:.02});for(let t=0;t<4;t++)Be(e,.05+e.r()*.17,e.near(700,.4),.2)},cloth:e=>{e.air(0,e.near(.13),.3,{f:[[0,900],[.5,2200],[1,1100]],q:.7,up:.03,pink:!0})}};function Be(e,t,r,a){e.tone(t,[[0,r],[1,r*1.9]],.05+28/r,a,{up:.004,shape:2})}for(let[e,t]of Object.entries(q0))k("step_"+e,6,-27,22,.4,r=>t(r,1)),k("land_"+e,3,-19,26,.5,r=>{t(r,2),r.thump(0,90,38,.16,.9).air(.015,.16,.2,{f:700,q:.6,up:.02})});var ia=(e,t,r,a=.5)=>i=>{let o=i.near(1,.12);i.air(0,e,1,{f:[[0,t*.5*o],[a,t*o],[1,t*.42*o]],q:r,amp:[[0,0],[a*.6,.35],[a,1],[a+.18,.4],[1,0]]}).air(0,e,.35,{f:[[0,t*1.6],[a,t*3],[1,t]],q:.8,amp:[[0,0],[a,1],[1,0]]})};k("swing_light",5,-27,16,.24,ia(.2,1500,1.6)),k("swing",5,-25,18,.32,ia(.27,900,1.8)),k("swing_heavy",5,-22,24,.5,e=>{ia(.42,430,2,.55)(e),e.air(.05,.34,.5,{f:180,q:1.4,type:"l",amp:[[0,0],[.55,1],[1,0]]})}),k("swing_thrust",4,-27,16,.2,ia(.16,2100,1.3,.35)),k("dodge",4,-24,16,.42,e=>{ia(.34,620,1.1,.4)(e),e.air(.05,.25,.5,{f:[[0,1400],[1,2600]],q:.6,up:.08,pink:!0})});var j0={wood:(e,t)=>{e.thump(0,190,80,.11,.9).ring(0,e.near(270,.1)/t,te.map(([r,a,i])=>[r,a,i*1.5]),2.4,1.3,.05).air(0,.045,.8,{f:2100,q:.7}).grains(.006,.1,18,.45,{f:[1300,5200],ms:[1,5]})},stone:(e,t)=>{e.thump(0,170,75,.07,.8).ring(0,e.near(1050,.12)/t,ir,1.6,.7,.04).ring(0,e.near(2450,.05),be.map(([r,a,i])=>[r,a*.7,i*.42]),.22,.5,.02).air(0,.03,.8,{f:3300,q:.7}).grains(.01,.17,22,.36,{f:[1500,7500],ms:[.7,4]})},gem:(e,t)=>{let r=e.pick([784,880,1047,1175,1319]);e.thump(0,180,90,.05,.5).ring(0,r,Te,.75,.5,.006).ring(.002,r*3/2,Te,.34,.5,.006).air(0,.02,.7,{f:5200,q:.8}).grains(.01,.2,16*t,.3,{f:[4e3,11e3],ms:[.6,3]})},soil:(e,t)=>{e.thump(0,140,48,.13,1.1*t).air(0,.11,.8,{f:[[0,1500],[1,380]],q:.6,type:"l"}).grains(.01,.19,34,.36,{f:[600,3800],ms:[1.5,7]})},sand:(e,t)=>{e.thump(0,110,50,.08,.6*t).air(0,.22,.7,{f:[[0,3e3],[1,1300]],q:.5,pink:!0,up:.008}).grains(.02,.24,70,.2,{f:[2500,9e3],ms:[.5,2]})},snow:(e,t)=>{e.thump(0,120,55,.1,.8*t).air(0,.1,.5,{f:900,q:.7,type:"l"}).grains(0,.2,70,.4,{f:[900,4800],ms:[1,4],early:1.2})},leaf:(e,t)=>{e.air(0,.17,.4,{f:[[0,2600],[1,4600]],q:.5,up:.012}).grains(0,.24,80*t,.5,{f:[1700,8500],ms:[1,6],early:1.3}).thump(0,130,70,.04,.2)},metal:(e,t)=>{e.thump(0,180,90,.06,.6).ring(0,e.near(640,.08)/t,be,1.1,.8,.02).air(0,.02,.8,{f:4700,q:.8})},ice:(e,t)=>{e.thump(0,170,85,.06,.5).ring(0,e.near(1500,.15)/t,[[1,1,.16],[1.63,.8,.12],[2.72,.6,.08],[4.4,.4,.05]],1.2,.5,.05).grains(.004,.2,32,.5,{f:[2800,1e4],ms:[.6,3]})},fungus:(e,t)=>{e.thump(0,190,70,.14,.8*t).ring(0,e.near(230,.22),da,1.7,3).air(.01,.16,.35,{f:[[0,1300],[1,600]],q:1.1,up:.02})},cloth:e=>{e.thump(0,120,60,.1,.6).air(0,.16,.6,{f:[[0,1800],[1,700]],q:.6,pink:!0})}};for(let[e,t]of Object.entries(j0))k("hit_"+e,6,-18,34,e==="gem"?1.6:.7,r=>t(r,1)),k("break_"+e,4,-15,40,e==="gem"?2:1,r=>{t(r,1.25);let a=3+Math.floor(r.r()*3);for(let i=0;i<a;i++){let o=.07+r.r()*.33,s=.5-o*.7;e==="wood"?r.ring(o,r.near(480,.4),te,1.1*s,1):e==="gem"||e==="ice"?r.ring(o,r.near(e==="gem"?2100:2500,.4),Te,.5*s,.4):e==="metal"?r.ring(o,r.near(1100,.4),be,.5*s,.7):e==="stone"?r.ring(o,r.near(900,.5),ir,1.3*s,1).thump(o,140,80,.05,.4*s):r.thump(o,110,60,.07,.5*s)}}),k("place_"+e,4,-20,26,e==="gem"?2:e==="metal"?1.4:.6,r=>{r.thump(0,125,58,.13,["leaf","snow","sand","cloth"].includes(e)?.35:1);let a=new W0(r.sr,r.len,r.r);t(a,1.4),a.low(e==="gem"||e==="metal"?4200:2300);for(let i=0;i<r.d.length;i++)r.d[i]+=a.d[i]});k("creak",4,-20,50,1.6,e=>{let t=.02,r=e.near(230,.15);for(let a=0;t<1.4;a++)e.ring(t,r*(1+Math.sin(a*.23)*.18),te,.5*Math.min(1,a/12),2.5,.03),t+=.012+.03*e.r()*(1+Math.sin(a*.4)*.6)}),k("tree_fall",3,-11,90,2.6,e=>{e.air(0,1.5,.35,{f:[[0,500],[1,2400]],q:.5,amp:[[0,0],[.8,1],[1,.3]]}).grains(.1,1.4,160,.3,{f:[1200,7e3],ms:[1,7],early:.55});for(let t=0;t<9;t++)e.ring(.05+t*.1*e.near(1,.3),e.near(330,.4),te,.9,1);e.thump(1.42,85,30,.6,1.8).thump(1.6,70,32,.4,.8).air(1.42,.7,1,{f:[[0,900],[1,220]],q:.5,type:"l"}).grains(1.42,.9,170,.5,{f:[900,6500],ms:[1,8]});for(let t=0;t<5;t++)e.ring(1.43+e.r()*.3,e.near(210,.4),te,1.6,1.4)}),k("hit_flesh",6,-15,36,.4,e=>{e.thump(0,e.near(180),55,.13,1.2).air(0,.07,.9,{f:[[0,1500],[1,300]],q:.6,type:"l"}).air(.004,.05,.3,{f:2700,q:.8})}),k("hit_shell",5,-15,36,.5,e=>{e.thump(0,170,70,.09,1).ring(0,e.near(520,.1),da,1.6,1).grains(.004,.08,12,.4,{f:[1800,6e3]})}),k("hit_armor",5,-15,40,.9,e=>{e.thump(0,170,70,.08,.9).ring(0,e.near(410,.1),be,.9,1.1,.03).air(0,.03,.7,{f:3900,q:.8})}),k("hit_spirit",5,-17,36,.9,e=>{e.thump(0,220,80,.12,.6).air(0,.5,.35,{f:[[0,2400],[1,500]],q:2.5}).tone(0,[[0,700],[1,330]],.7,.22,{over:[1,0,.4,0,.2],vib:[13,.02]})}),k("crit",4,-13,44,.8,e=>{e.thump(0,230,42,.26,1.5).air(0,.1,1,{f:[[0,3200],[1,500]],q:.6}).ring(.004,e.near(1700),be,.28,.5)}),k("ricochet",4,-18,34,.7,e=>{e.ring(0,e.near(1500,.2),be,.7,.5).air(0,.02,.7,{f:5e3}).tone(.01,[[0,e.near(2600)],[1,1300]],.4,.07,{over:[1,.3]})}),k("block",4,-14,40,1,e=>{e.thump(0,200,70,.12,1.1).ring(0,e.near(330,.08),be,1,1.2,.03).ring(0,e.near(240),te,1,1.5)}),k("parry",3,-12,46,1.8,e=>{e.ring(0,e.near(1180,.03),be.map(([t,r,a])=>[t,r,a*1.8]),.9,.4,.01).ring(.003,e.near(1770,.03),Te,.5,.4,.01).thump(0,240,80,.1,.8).air(0,.03,.7,{f:6e3})}),k("snap",4,-17,24,.5,e=>{e.air(0,.03,1,{f:2600,q:.6}).ring(0,e.near(620,.2),te,1.8,.5).ring(.035,e.near(840,.2),te,.9,.6).grains(.01,.16,20,.5,{f:[1200,6e3]})}),k("trap",3,-13,44,.8,e=>{e.ring(0,700,be,1,.6).ring(.02,940,be,.8,.6).thump(0,210,90,.08,.9).air(0,.03,.8,{f:4200})}),k("bow_draw",3,-30,12,.7,e=>{let t=0;for(let r=0;t<.55;r++)e.ring(t,380+r*14,te,.3,1.5,.04),t+=.018+e.r()*.02;e.air(0,.5,.1,{f:1500,q:1,up:.2})}),k("bow",5,-18,40,.6,e=>{e.tone(0,[[0,e.near(150)],[.2,118],[1,112]],.32,.8,{over:[1,.6,.5,.3,.2],up:.002,shape:4}).air(0,.03,.8,{f:2200,q:.7}).air(.01,.2,.45,{f:[[0,3400],[1,1200]],q:1.4})}),k("bolt",4,-16,42,.5,e=>{e.ring(0,e.near(300),te,2,.8).ring(0,1300,be,.25,.5).air(0,.03,.9,{f:3e3}).thump(0,200,80,.08,.8).air(.01,.16,.4,{f:[[0,4200],[1,1500]],q:1.3})}),k("arrow_stick",4,-20,34,.5,e=>{e.thump(0,220,100,.05,.8).ring(0,e.near(520),te,1.6,.6).tone(.005,74,.3,.3,{over:[1,.6,.3],vib:[31,.08],shape:3})}),k("ouch",5,-20,20,.5,e=>{let t=e.near(165,.08);e.throat(.01,{f:[[0,t*1.25],[.25,t*1.1],[1,t*.72]],dur:e.near(.24,.15),rough:.3,breath:.45,form:[[620,110,1],[1150,150,.7],[2600,260,.35]],open:[[0,1.05],[1,.85]]},.8).thump(0,150,60,.1,.7).air(0,.05,.3,{f:700,type:"l"})}),k("death",2,-16,30,2.4,e=>{e.throat(0,{f:[[0,190],[.3,160],[1,85]],dur:.9,rough:.35,breath:.5,form:[[600,110,1],[1050,150,.7],[2500,260,.3]],open:[[0,1.05],[1,.75]]},.7).thump(.75,95,38,.3,1.1).tone(.4,[[0,98],[1,92]],1.9,.3,{over:[1,.5,.25],up:.3}).tone(.4,116.5,1.8,.14,{up:.4})});var Sn={fire:(e,t)=>{e.air(0,t,1,{f:[[0,300],[.25,1500],[1,420]],q:.5,up:.05,pink:!0}).air(0,t*.8,.7,{f:140,type:"l",up:.04}).grains(.05,t,30,.4,{f:[1e3,6e3],ms:[1,5]})},frost:(e,t)=>{e.air(0,t*.7,.3,{f:[[0,2500],[1,7e3]],q:.8,up:.03});for(let r=0;r<7;r++)e.ring(r*.035*e.near(1,.4),e.pick([1568,1976,2349,2637,3136]),Te,.32,.3,.01);e.grains(0,t*.6,40,.3,{f:[4e3,12e3],ms:[.5,2]})},storm:(e,t)=>{let r=0;for(;r<t*.7;)e.air(r,.018+e.r()*.03,.4+e.r(),{f:e.near(3600,.5),q:.6,up:.001}),r+=.006+e.r()**2*.07;e.tone(0,96,t*.8,.35,{over:[1,.8,.7,.6,.5,.4,.3,.3],vib:[50,.05]}).thump(0,140,45,.2,.8)},nature:(e,t)=>{e.grains(0,t,90,.4,{f:[1200,6500],ms:[1,8],early:.9}).air(0,t,.3,{f:[[0,600],[.5,1500],[1,700]],q:1.2,up:.12});let r=0;for(;r<t*.6;)e.ring(r,e.near(340,.2),te,.4,2.2),r+=.02+e.r()*.05;e.tone(.02,[[0,392],[1,587]],t,.12,{over:[1,.3],up:.1})},crystal:(e,t)=>{e.pick([[784,988,1175],[880,1109,1319],[988,1175,1480]]).forEach((r,a)=>e.ring(a*.03,r,Te,.6,.5,.004)),e.air(0,t*.6,.25,{f:[[0,6e3],[1,2500]],q:1}).grains(0,t*.7,26,.3,{f:[5e3,12e3],ms:[.5,3]})},void:(e,t)=>{e.tone(0,[[0,130],[.3,62],[1,44]],t,.9,{over:[1,.7,.2,.3],vib:[6,.04],up:.03}).air(0,t,.5,{f:[[0,1800],[.4,260],[1,500]],q:3,up:.09}).throat(.03,{f:[[0,70],[1,52]],dur:t*.8,rough:.6,breath:.8,form:[[380,120,1],[820,160,.6]]},.4)},arcane:(e,t)=>{e.tone(0,[[0,294],[.3,587],[1,440]],t,.3,{over:[1,.4,.3,.1],vib:[7,.012],up:.03}).tone(.02,[[0,441],[.35,882],[1,660]],t,.18,{vib:[5.3,.01],up:.05}).air(0,t,.4,{f:[[0,900],[.35,4200],[1,1600]],q:1.8,up:.06}).grains(.05,t*.8,20,.22,{f:[5e3,11e3]})},physical:(e,t)=>{e.air(0,t*.6,.8,{f:[[0,500],[.4,1400],[1,500]],q:1.2,up:.05}).thump(0,150,60,.12,.6)}};for(let[e,t]of Object.entries(Sn))k("cast_"+e,4,-17,50,1.5,r=>t(r,r.near(.6))),k("burst_"+e,3,-13,60,1.8,r=>{r.thump(0,150,38,.35,1.5).air(0,.3,.8,{f:[[0,1800],[1,260]],q:.5,type:"l"}),t(r,r.near(.8))});k("boom",4,-10,110,2,e=>{e.thump(0,105,24,.9,2).air(0,.9,1.2,{f:[[0,1400],[.15,420],[1,90]],q:.5,type:"l",shape:2.8}).air(0,.05,.7,{f:2300}).grains(.05,1.1,60,.4,{f:[500,3800],ms:[2,9]}).warm(1.6)}),k("pickup",5,-27,12,.35,e=>{e.air(0,.07,.4,{f:[[0,1200],[1,2800]],q:.9,up:.015}).tone(.012,[[0,e.near(520,.06)],[1,760]],.11,.5,{over:[1,.25],shape:2})},"ui"),k("craft",4,-20,20,.8,e=>{for(let t of[0,.13,.27])e.ring(t*e.near(1,.1),e.near(360,.1),te,1.4,1).thump(t,150,80,.06,.5);e.grains(.05,.4,24,.3,{f:[1200,5e3]})}),k("craft_forge",4,-17,34,1.5,e=>{for(let[t,r]of[0,.24,.45].entries())e.ring(r,e.near(880,.02)*(t===1?.94:1),be,.9-t*.18,.6,.006).thump(r,190,80,.07,.7);e.air(.5,.7,.16,{f:[[0,5200],[1,2600]],q:.6,up:.05})}),k("craft_cook",3,-23,18,1.2,e=>{e.air(0,1,.3,{f:5200,q:.5,amp:[[0,0],[.05,1],[.6,.6],[1,0]]}).grains(0,1,90,.4,{f:[2500,9e3],ms:[.6,3],early:1}).ring(.02,620,be,.2,1.5)}),k("craft_brew",3,-23,18,1.2,e=>{for(let t=0;t<12;t++)Be(e,e.r()*.9,e.near(460,.5),.5);e.ring(.02,1900,Te,.2,.6)}),k("craft_magic",3,-20,24,1.8,e=>{[587,740,880,1175].forEach((t,r)=>e.ring(r*.08,t,Te,.5,.6,.003)),e.air(0,.8,.2,{f:[[0,800],[1,5e3]],q:1.4,up:.3})}),k("craft_cloth",3,-24,16,.7,e=>{for(let t=0;t<4;t++)e.air(t*.13,.11,.5,{f:[[0,1400],[1,3600]],q:.9,up:.04,pink:!0})}),k("door_open",3,-20,30,1,e=>{e.ring(0,900,be,.4,.8).ring(.01,260,te,1,2);let t=.08;for(let r=0;t<.62;r++)e.ring(t,330+Math.sin(r*.3)*70,te,.3,2.2,.02),t+=.014+e.r()*.018}),k("door_close",3,-18,30,.8,e=>{let t=0;for(let r=0;t<.16;r++)e.ring(t,300+r*8,te,.24,2.2,.02),t+=.02;e.thump(.2,130,58,.18,1.2).ring(.2,200,te,2,2.4).ring(.225,850,be,.35,.8)}),k("chest",3,-20,24,.9,e=>{e.ring(0,1250,be,.4,.7).ring(.05,410,te,1,1.8);let t=.09;for(;t<.42;)e.ring(t,e.near(480,.08),te,.25,2,.02),t+=.02+e.r()*.02;e.thump(.46,140,80,.1,.5)}),k("eat",4,-23,12,.8,e=>{for(let t=0;t<3;t++){let r=t*.22*e.near(1,.12);e.grains(r,.1,26,.5,{f:[900,4500],ms:[1,5]}).air(r,.07,.3,{f:700,q:1.2})}}),k("drink",4,-23,12,.9,e=>{for(let t=0;t<3;t++){let r=.03+t*.22;e.tone(r,[[0,260],[.5,420],[1,210]],.11,.6,{over:[1,.3],up:.02}).air(r,.09,.2,{f:[[0,500],[1,1400]],q:2,up:.03})}}),k("splash",4,-17,40,1.1,e=>{e.thump(0,120,50,.13,.7).air(0,.5,.9,{f:[[0,700],[.15,2600],[1,1100]],q:.5,up:.012});for(let t=0;t<14;t++)Be(e,.05+e.r()**1.3*.7,e.near(850,.5),.26)}),k("swim",5,-25,20,.7,e=>{e.air(0,.5,.5,{f:[[0,400],[.5,1300],[1,500]],q:.6,up:.16});for(let t=0;t<6;t++)Be(e,.1+e.r()*.4,e.near(600,.4),.2)}),k("pour",2,-23,16,.9,e=>{for(let t=0;t<26;t++)Be(e,e.r()*.7,e.near(1100,.5),.3);e.air(0,.7,.3,{f:2400,q:.6,up:.05})}),k("click",4,-31,9,.12,e=>{e.ring(0,e.near(900,.05),te.map(([t,r,a])=>[t,r,a*.4]),1,.6).air(0,.008,.2,{f:3e3})},"ui"),k("tick",3,-35,9,.08,e=>{e.ring(0,e.near(1500,.05),te.map(([t,r,a])=>[t,r,a*.25]),1,.4)},"ui"),k("deny",2,-27,9,.35,e=>{e.ring(0,210,te,1.4,2).ring(.09,178,te,1.4,2)},"ui"),k("page",4,-29,9,.35,e=>{e.air(0,.2,.7,{f:[[0,1500],[.6,4200],[1,2600]],q:.7,up:.06,pink:!0}).grains(.02,.18,20,.2,{f:[2500,8e3],ms:[.6,3]})},"ui"),k("equip",4,-26,9,.4,e=>{e.air(0,.14,.6,{f:[[0,900],[1,2400]],q:.7,up:.03,pink:!0}).ring(.08,e.near(1300),be,.18,.8)},"ui");var oa=(e,t,r=.5)=>a=>e.forEach((i,o)=>a.ring(o*t,i,Te.map(([s,n,l])=>[s,n,l*1.4]),r,.9,.002).tone(o*t,i/2,1.1,.12,{over:[1,.2],up:.02}));k("level",1,-19,12,2.6,oa([392,494,587,784],.11),"ui"),k("quest",1,-19,12,3,oa([294,440,587,740,880],.13),"ui"),k("learn",1,-20,12,2.8,oa([440,659,988,880],.16),"ui"),k("heart",3,-23,24,1.6,e=>oa(e.pick([[587,784],[659,880],[494,740]]),.12,.4)(e)),k("victory",1,-15,40,5,e=>{oa([196,294,392,494,587,784,988],.15,.6)(e),e.thump(0,98,49,.7,1).tone(0,98,4,.3,{over:[1,.5,.3,.2],up:.3}).tone(.5,147,3.4,.2,{over:[1,.4,.2],up:.4})}),k("whistle",3,-20,60,.9,e=>{e.tone(0,[[0,1400],[.4,1900],[.6,1850],[1,2350]],.6,.6,{over:[1,.08],vib:[6,.008],amp:[[0,0],[.08,1],[.8,.9],[1,0]]}).air(0,.6,.12,{f:2600,q:2,up:.05})}),k("fuse",2,-20,26,.9,e=>{e.air(0,.7,.6,{f:4200,q:.6,up:.03}).grains(0,.7,60,.5,{f:[2500,9e3],ms:[.6,3],early:1})});var En=["call","warn","attack","hurt","die"],le=(e,t)=>t.map(([r,a,i])=>[r/e,a/Math.sqrt(e),i]),ee=(e,t,r,a)=>e.throat(t,a,r),Za=[[480,120,1],[980,180,.8],[2100,320,.45],[3300,500,.2]],Ve=[[700,110,1],[1200,150,.7],[2600,260,.35]],Ee=[[430,80,1],[820,110,.6],[2400,260,.12]],er=[[420,90,.7],[1900,220,.9],[2900,300,.5]],ve=e=>(t,r,a,i)=>{let o=le(i,e.form??Za),s=e.long??1,n=e.rough,l=e.breath;if(r==="call"&&e.call)return e.call(t,a,i);r==="warn"||r==="call"?ee(t,0,.8,{f:[[0,a*.85],[.4,a],[1,a*.72]],dur:t.near(.95*s),rough:n+.15,breath:l+.1,form:o,open:[[0,.82],[.5,1],[1,.8]],purr:[t.near(27),.5],amp:[[0,0],[.2,.8],[.6,1],[1,0]]}):r==="attack"?(ee(t,0,1,{f:[[0,a*1.1],[.2,a*1.5],[1,a*.8]],dur:t.near(.42*s),rough:n+.25,breath:l+.15,form:o,open:[[0,.8],[.25,1.25],[1,.85]],amp:[[0,0],[.08,1],[.5,.8],[1,0]]}),t.air(.05,.2,.2,{f:2400/i,q:.7,up:.03})):r==="hurt"?ee(t,0,.9,{f:[[0,a*1.5],[.2,a*2.1],[1,a*1.2]],dur:t.near(.3*s),rough:n*.8,breath:l,form:o,open:[[0,1],[.3,1.3],[1,.9]],amp:[[0,0],[.06,1],[1,0]]}):ee(t,0,.9,{f:[[0,a*1.5],[.25,a*1.2],[1,a*.5]],dur:t.near(1.15*s),rough:n+.1,breath:l+.2,form:o,open:[[0,1.15],[1,.7]],amp:[[0,0],[.05,1],[.5,.6],[1,0]]})},kr={deer:ve({form:Ve,rough:.12,breath:.15,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*.8],[.25,t*1.5],[.7,t*1.42],[1,t*.9]],dur:e.near(.9),rough:.1,breath:.12,form:le(r,Ve),vib:[9,.02],amp:[[0,0],[.2,.9],[.7,1],[1,0]]})}}),stag:ve({form:Ee,rough:.25,breath:.2,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*.7],[.3,t*1.8],[.75,t*2],[1,t*.8]],dur:1.6,rough:.12,breath:.15,form:le(r,Ve),vib:[6,.02]}),[1175,1480].forEach((a,i)=>e.ring(.3+i*.2,a,Te,.12,.6))}}),wolf:ve({rough:.4,breath:.25,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*1.6],[.18,t*3],[.4,t*3.6],[.75,t*3.4],[1,t*2.1]],dur:e.near(2.1,.15),rough:.05,breath:.1,form:le(r,Ee),vib:[5,.008],open:[[0,.8],[.3,1.2],[1,.8]],amp:[[0,0],[.12,.8],[.6,1],[1,0]]}),e.echo([.21,.37,.52],.22,1400)}}),fox:ve({form:er,rough:.3,breath:.25,long:.7,call:(e,t,r)=>{for(let a=0;a<3;a++)ee(e,a*.21,.8,{f:[[0,t*1.2],[.2,t*1.9],[1,t]],dur:.12,rough:.35,breath:.25,form:le(r,Ve)})}}),bear:ve({form:Ee,rough:.55,breath:.3,long:1.35,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t],[1,t*.8]],dur:.7,rough:.5,breath:.6,form:le(r,Ee),amp:[[0,0],[.3,1],[1,0]]})}}),cat:ve({rough:.35,breath:.3,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*1.8],[.4,t*2.4],[1,t*1.5]],dur:.7,rough:.12,breath:.12,form:le(r,Ve),open:[[0,.7],[.5,1.2],[1,.75]]})}}),newt:ve({form:Ee,rough:.2,breath:.1,long:.6,call:(e,t,r)=>{for(let a=0;a<2;a++)ee(e,a*.26,.8,{f:[[0,t],[1,t*1.35]],dur:.18,rough:.1,breath:.05,form:le(r,Ee),purr:[46,.8]})}}),boar:ve({rough:.6,breath:.35,long:.8,call:(e,t,r)=>{for(let a=0;a<2+Math.floor(e.r()*2);a++)ee(e,a*.24,.8,{f:[[0,t*.9],[1,t*.7]],dur:.17,rough:.7,breath:.6,form:le(r,Ee)})}}),lizard:ve({rough:.55,breath:.6,call:(e,t,r)=>{e.air(0,.8,.5,{f:[[0,3200/r],[.5,4600/r],[1,2800/r]],q:1,up:.15}),ee(e,0,.35,{f:t*.7,dur:.7,rough:.7,breath:.7,form:le(r,Za),purr:[22,.8]})}}),croc:ve({form:Ee,rough:.6,breath:.45,long:1.3,call:(e,t,r)=>{ee(e,0,.9,{f:[[0,t*.6],[1,t*.5]],dur:1.3,rough:.6,breath:.4,form:le(r,Ee),purr:[17,.95]})}}),eagle:ve({form:er,rough:.35,breath:.35,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*4],[.12,t*6.2],[.6,t*5.2],[1,t*3.4]],dur:1,rough:.25,breath:.3,form:le(r*.8,er),amp:[[0,0],[.05,1],[.6,.7],[1,0]]}),e.echo([.19,.33],.2,2400)}}),hare:ve({form:er,rough:.15,breath:.2,long:.35,call:(e,t,r)=>{ee(e,0,.6,{f:[[0,t],[.4,t*1.3],[1,t]],dur:.12,rough:.05,breath:.4,form:le(r,er)}),e.thump(.16,120,80,.05,.4)}}),ram:ve({form:Ve,rough:.35,breath:.2,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*1.1],[.3,t*1.25],[1,t]],dur:e.near(.85),rough:.25,breath:.15,form:le(r,Ve),vib:[8.5,.05],purr:[8.5,.55],open:[[0,.7],[.15,1.05],[1,.9]]})}}),hound:ve({rough:.7,breath:.5,call:(e,t,r)=>{for(let a=0;a<2;a++)ee(e,a*.33,.9,{f:[[0,t*.9],[.2,t*1.3],[1,t*.7]],dur:.24,rough:.6,breath:.4,form:le(r,Za)});e.grains(0,.8,24,.3,{f:[1200,5e3]})}}),golem:(e,t,r,a)=>{let i=t==="die"?1.6:t==="hurt"?.35:.9;e.air(0,i,.6,{f:260/Math.sqrt(a),type:"l",q:1.2,up:.08,pink:!0});let o=0;for(;o<i;)e.ring(o,e.near(240,.35),ir,.9,2,.08),o+=.015+e.r()*.05;if(ee(e,0,.5,{f:[[0,r],[1,r*.7]],dur:i,rough:.5,breath:.4,form:le(a,Ee)}),t==="die")for(let s=0;s<9;s++){let n=.4+e.r();e.thump(n,110,45,.14,.8).ring(n,e.near(500,.4),ir,1.2,1)}t==="attack"&&e.thump(.2,90,35,.3,1)},ent:(e,t,r,a)=>{let i=t==="hurt"?.4:t==="die"?1.7:1.1,o=0,s=0;for(;o<i;)e.ring(o,210/Math.sqrt(a)*(1.2+Math.sin(s*.31)*.3),te,.8,2.6,.03),o+=.012+e.r()*.03,s++;ee(e,0,.7,{f:[[0,r*.8],[.4,r*1.15],[1,r*.6]],dur:i,rough:.35,breath:.35,form:le(a,Ee),vib:[4,.03]}),t==="die"&&e.grains(.4,1.2,120,.5,{f:[1200,7e3],ms:[1,8]})},knight:(e,t,r,a)=>{let i=t==="die"?1.4:t==="hurt"?.35:.8;if(ee(e,0,.7,{f:[[0,r],[.3,r*1.2],[1,r*.75]],dur:i,rough:.3,breath:.85,form:le(a,Ve).map(([o,s,n])=>[o*.9,s*.6,n])}),e.echo([.009,.017,.026],.5,3200),t!=="call")for(let o=0;o<(t==="die"?8:2);o++)e.ring(e.r()*i*.8,e.near(620,.4),be,.3,1.2)},frost:(e,t,r,a)=>{kr.golem(e,t,r,a);for(let i=0;i<8;i++)e.ring(e.r()*.6,e.near(1900,.5),Te,.2,.5)},titan:(e,t,r,a)=>{let i=t==="hurt"?.8:2.2;ee(e,0,1,{f:[[0,r*.8],[.3,r*1.3],[1,r*.6]],dur:i,rough:.6,breath:.4,form:le(a,Za),purr:[19,.4],open:[[0,.8],[.4,1.2],[1,.8]]}),e.air(0,i,.6,{f:200,type:"l",up:.2,pink:!0}).grains(0,i,70,.35,{f:[800,4e3],ms:[2,8]}).echo([.13,.29,.43],.3,1100)},construct:(e,t,r)=>{let a=t==="die"?3:1.6,i=t==="die"||t==="hurt"?.6:1.5;e.tone(0,[[0,r],[1,r*i]],a,.5,{over:[1,.6,.5,.4,.3,.2],vib:[11,.02],up:.1}),[2,3,4.5].forEach((o,s)=>e.ring(s*.09,r*o*2,Te,.6,.8)),e.air(0,a,.3,{f:[[0,900],[1,900*i*2]],q:4,up:.2}).echo([.17,.31],.3)},wyrm:(e,t,r,a)=>{kr.titan(e,t,r,a),Sn.storm(e,t==="hurt"?.4:1.1)},wisp:(e,t,r)=>{let a=t==="hurt"?.35:1;e.throat(0,{f:[[0,r],[.5,r*1.4],[1,r*(t==="die"?.4:1.1)]],dur:a,rough:.1,breath:1,form:[[700,90,1],[1700,140,.8],[3100,240,.5]],vib:[7,.05]},.8).tone(.04,[[0,r*2.02],[1,r*(t==="die"?.8:2.4)]],a,.12,{vib:[6,.04],up:.2}),t==="attack"&&e.air(0,.3,.6,{f:[[0,500],[1,3600]],q:2,up:.1})},spirit:(e,t,r)=>{(t==="call"?[1,1.5,1.25]:t==="hurt"?[2,1.4]:t==="die"?[1.5,1.2,.8]:[1.2,1.2]).forEach((a,i)=>e.tone(i*.17,[[0,r*a*.92],[.3,r*a],[1,r*a*.97]],.24,.6,{over:[1,.16,.08],up:.025,vib:[6,.012],shape:1.6}).ring(i*.17,r*a,te,.3,1.5))},turtle:ve({form:Ee,rough:.35,breath:.6,long:1.2}),snail:(e,t,r)=>{for(let a=0;a<(t==="hurt"?2:5);a++)Be(e,a*.09*e.near(1,.3),e.near(r,.3),.6);e.air(0,.35,.3,{f:[[0,500],[1,1500]],q:3,up:.08})},jelly:(e,t,r)=>{[1,1.5,2.25].forEach((a,i)=>e.tone(i*.12,[[0,r*a],[1,r*a*(t==="die"?.7:1.03)]],1.1,.3,{over:[1,0,.2],up:.12,vib:[4,.012]})),e.air(0,.9,.08,{f:1800,q:5,up:.3})},moth:(e,t,r)=>{let a=t==="call"?.5:.32,i=0;for(;i<a;)e.air(i,.022,.6,{f:e.near(900,.2),q:.8,up:.006,pink:!0}),i+=.034;e.tone(.05,[[0,r],[.5,r*1.3],[1,r*.9]],a,.25,{over:[1,.3],vib:[32,.06],up:.04})},darkmoth:(e,t,r,a)=>{kr.moth(e,t,r*1.6,a),ee(e,0,.7,{f:[[0,r],[.3,r*1.5],[1,r*.7]],dur:t==="die"?1.1:.55,rough:.6,breath:.6,form:le(a,er),purr:[31,.6]})},manta:(e,t,r)=>{e.tone(0,[[0,r],[.35,r*1.6],[1,r*(t==="die"?.5:1.2)]],t==="hurt"?.45:1.5,.6,{over:[1,.35,.12],up:.16,vib:[4.5,.015],shape:1.4}).echo([.23,.41],.3,1600)},spider:(e,t,r)=>{let a=t==="die"?30:t==="call"?9:16,i=0;for(let o=0;o<a;o++)e.ring(i,e.near(r,.2),[[1,1,.012],[1.8,.8,.01],[3.1,.5,.006]],1.4,.4),i+=(t==="die"?.02+o*.0014:.022)*e.near(1,.4);e.air(0,i,.35,{f:[[0,3800],[1,2400]],q:1.4,up:.05})},fish:(e,t,r)=>{for(let a=0;a<4;a++)Be(e,a*.05,e.near(r,.35),.6);e.air(0,.2,.3,{f:700,q:.8,type:"l",up:.03})},whale:(e,t,r)=>{e.tone(0,[[0,r],[.25,r*1.9],[.55,r*1.5],[.8,r*2.4],[1,r*1.3]],t==="hurt"?1.2:3.6,.7,{over:[1,.45,.2,.1],up:.4,vib:[3.2,.015],shape:1.1}).tone(.3,[[0,r*.5],[1,r*.62]],3,.4,{over:[1,.5],up:.6}).echo([.31,.57,.83],.35,1e3)},digger:ve({form:Ee,rough:.45,breath:.6,long:.6,call:(e,t,r)=>{for(let a=0;a<4;a++)e.air(a*.11*e.near(1,.2),.07,.6,{f:e.near(1500,.2)/r,q:1.6,up:.015,pink:!0});ee(e,.4,.5,{f:[[0,t],[1,t*.8]],dur:.2,rough:.5,breath:.5,form:le(r,Ee)})}}),quilled:ve({form:er,rough:.3,breath:.35,long:.55,call:(e,t,r)=>{let a=0;for(let i=0;i<5;i++)ee(e,a,.6,{f:[[0,t*.9],[.5,t*1.2+i*14],[1,t*.95]],dur:.1,rough:.2,breath:.25,form:le(r,Ee)}),a+=e.near(.15,.2)}}),browser:ve({form:Ee,rough:.12,breath:.2,long:1.9,call:(e,t,r)=>{ee(e,0,.8,{f:[[0,t*.8],[.3,t*1.7],[.65,t*1.5],[1,t*.9]],dur:e.near(1.7,.1),rough:.06,breath:.15,form:le(r,Ee),vib:[3.4,.012],open:[[0,.7],[.4,1.2],[1,.75]],amp:[[0,0],[.18,.8],[.6,1],[1,0]]}),e.tone(.1,[[0,t*.5],[1,t*.44]],1.6,.35,{over:[1,.4],up:.4}).echo([.21,.37],.26,1300)}}),yak:ve({form:Ee,rough:.5,breath:.35,long:1.2,call:(e,t,r)=>{ee(e,0,.85,{f:[[0,t*.9],[.4,t*1.12],[1,t*.7]],dur:e.near(1.1),rough:.55,breath:.35,form:le(r,Ee),purr:[24,.6],open:[[0,.7],[.3,1],[1,.75]]}),e.air(1.1,.35,.3,{f:700/r,q:.8,up:.05,pink:!0})}}),crane:ve({form:Ve,rough:.35,breath:.2,long:.7,call:(e,t,r)=>{for(let a=0;a<2+Math.floor(e.r()*2);a++)ee(e,a*.34,.8,{f:[[0,t],[.2,t*1.32],[1,t*1.18]],dur:.26,rough:.3,breath:.15,form:le(r,Ve),purr:[38,.75]});e.echo([.18,.31],.2,2200)}}),crow:ve({form:Ve,rough:.65,breath:.45,long:.5,call:(e,t,r)=>{let a=1+Math.floor(e.r()*2);for(let i=0;i<a;i++)ee(e,i*.3,.8,{f:[[0,t*1.15],[.25,t*1.3],[1,t*.9]],dur:.2,rough:.6,breath:.35,form:le(r,Ve),open:[[0,.7],[.2,1.2],[1,.8]]});e.r()<.5&&e.ring(a*.3+.05,e.near(2300,.1),be,.25,.8)}}),bat:(e,t,r)=>{let a=t==="call"?5:t==="die"?7:t==="hurt"?2:4,i=0;for(let o=0;o<a;o++){let s=r*e.near(1,.12)*(t==="die"?1-o*.09:1);e.tone(i,[[0,s*1.5],[.3,s*1.15],[1,s*.7]],.045,.6,{over:[1,.3,.2],up:.004}).air(i,.03,.12,{f:s*1.6,q:2}),i+=(t==="call"?.11:.06)*e.near(1,.25)}e.echo([.09,.17],.25,5200)},zip:(e,t,r)=>{let a=t==="hurt"?.16:.42;e.tone(0,[[0,r],[.4,r*1.18],[1,r*(t==="die"?.4:.96)]],a,.5,{over:[1,.7,.45,.3,.16],vib:[41,.05],up:.03}).air(0,a,.2,{f:r*9,q:1.4,up:.05})},hive:(e,t,r)=>{let a=t==="call"?1.2:t==="hurt"?.4:.9,i=t==="attack"||t==="warn"?1.35:t==="die"?.6:1;for(let o=0;o<6;o++){let s=r*e.near(1,.09);e.tone(e.r()*.12,[[0,s],[.5,s*i],[1,s*(t==="die"?.5:.98)]],a*e.near(1,.1),.16,{over:[1,.75,.55,.4,.28,.18],vib:[e.near(9,.4),.03],up:.08})}e.air(0,a,.12,{f:3400,q:.7,up:.1})},crab:(e,t,r,a)=>{let i=t==="die"?14:t==="call"?5:8,o=0;for(let s=0;s<i;s++)e.ring(o,e.near(r,.3),mn,.9,.9),o+=e.near(.05,.5)+(t==="die"?s*.006:0);t!=="call"&&e.air(0,.3,.45,{f:[[0,2600/a],[1,1200/a]],q:1.8,up:.03}),t==="attack"&&e.thump(.16,160,80,.07,.8)},snare:(e,t,r,a)=>{kr.ent(e,t,r*1.5,a*.8),e.air(0,t==="hurt"?.25:.7,.5,{f:[[0,1900],[.4,3400],[1,1500]],q:.8,up:.12});for(let i=0;i<4;i++)Be(e,.1+i*.09,e.near(210,.3),.5)},ooze:(e,t,r)=>{let a=t==="die"?11:t==="call"?3:6;for(let i=0;i<a;i++)Be(e,i*.06*e.near(1,.4),e.near(r,.45),.8);e.tone(0,[[0,r*.5],[.4,r*(t==="attack"||t==="hurt"?1.1:.7)],[1,r*.35]],t==="die"?.7:.35,.6,{over:[1,.4,.15],up:.03,vib:[13,.08]}).air(0,.3,.4,{f:[[0,420],[1,1300]],q:3,up:.04})},bones:(e,t,r,a)=>{let i=t==="die"?1.3:t==="hurt"?.3:.75,o=0;for(;o<i;)e.ring(o,e.near(760,.4),mn,t==="die"?1:.7,1.3),o+=e.near(t==="die"?.07:.055,.7);ee(e,0,.5,{f:[[0,r],[.4,r*1.15],[1,r*.7]],dur:i,rough:.35,breath:1,form:le(a,Ve).map(([s,n,l])=>[s*1.1,n*.55,l])}),e.echo([.013,.023],.4,3600)}},po={"Glow Deer":["deer",300,1],"Crystal Wolf":["wolf",118,1.05],"Ember Fox":["fox",330,.8],"Sky Manta":["manta",210,1],"Prism Stag":["stag",190,1.2],"Mossback Bear":["bear",72,1.55],"Sixstride Lynx":["cat",150,.95],Glimmernewt:["newt",170,.85],"Shardtusk Boar":["boar",105,1.15],Grovekin:["spirit",520,1],"Cinderback Drake":["lizard",88,1.25],"Runestone Golem":["golem",48,1.9],"Duskwing Moth":["moth",780,1],Mirejaw:["croc",62,1.6],Stormgryph:["eagle",165,1.05],"Meadow Hare":["hare",760,.55],Cragram:["ram",205,1.05],Shellback:["turtle",84,1.3],"Lumen Snail":["snail",520,1],"Drift Jelly":["jelly",392,1],Sporemaw:["ent",58,1.7],"Magma Hound":["hound",96,1.15],Paleguard:["knight",92,1.2],Gemweaver:["spider",1500,1],Briarheart:["ent",74,1.45],Rimeheart:["frost",52,1.8],Veilmoth:["darkmoth",260,1],"Gloom Wisp":["wisp",240,1],"Cave Skitter":["spider",2500,1],"Dune Stalker":["lizard",130,.95],Silverfin:["fish",900,1],"Ribbon Eel":["fish",520,1],Lanternjaw:["fish",330,1],"Deepsong Leviathan":["whale",86,1],"Kaldrath, the Forgeborn":["titan",40,2.3],"The Aether Sentinel":["construct",98,1],"Aurelith, the Skywyrm":["wyrm",62,1.7],Mycelarch:["ent",42,2.2],"Reef Darter":["fish",1100,.7],Bluefin:["fish",480,1.2],"Sea Turtle":["turtle",96,1.1],"Tide Crab":["crab",980,.9],"Reef Octopus":["jelly",300,.9],"Glow Jelly":["jelly",430,1.1],"Sea Manta":["manta",190,1.3],"Reef Shark":["fish",140,1.6],"Storm Roc":["eagle",120,1.8],"Thistlehorn Goat":["ram",240,.9],"Velvet Mole":["newt",300,.5],"Copperback Jackal":["hound",210,.8],"Stonehoof Ox":["bear",82,1.7],"Brindle Hyena":["hound",260,.9],"Pale Lynx":["cat",170,.9],"Tangleweb Spider":["spider",1700,1],"Gilded Scarab":["crab",1200,.6],"Moss Tortoise":["turtle",76,1.4],"Quill Rat":["hare",900,.4],"Duskmane Horse":["stag",170,1.3],"Ironjaw Badger":["boar",130,.8],"Spore Hopper":["jelly",500,.6],"Ash Hound":["hound",105,1],"Briar Wolf":["wolf",112,1.1],"Crystal Mole":["newt",380,.5],Sandstrider:["eagle",300,1.2],Needleback:["boar",150,.9],Gloomrat:["cat",700,.5],"Heather Sheep":["ram",260,.9],"Marsh Newt":["newt",200,.5],"Pyre Beetle":["crab",900,.7],"Frostmane Elk":["stag",150,1.4],"Dust Grouse":["eagle",700,.5],"Tunnel Worm":["lizard",70,1.4],"Amber Scorpion":["spider",1900,.7],"Elder Stag":["stag",120,1.5],"Coal Crab":["crab",800,.9],"Mist Panther":["cat",130,1.1],"Sable Marten":["fox",420,.6],"Sunplume Finch":["hare",1500,.3],"Dusk Owl":["eagle",220,.8],Cloudwhale:["whale",64,2.2],"Ember Kite":["eagle",190,.9],"Frostwing Bat":["moth",900,.6],"Gossamer Moth":["moth",1100,.4],Thunderhawk:["eagle",140,1.2],"Bloom Hummer":["hare",1800,.2],"Ashen Crow":["eagle",480,.6],Skyjelly:["jelly",350,1],"Vapour Wisp":["wisp",300,.7],"Sun Eagle":["eagle",150,1.2],"Ribbon Kite":["manta",260,.9],"Biting Swarm":["moth",1400,.8],"Lantern Swarm":["moth",1200,.7],"Storm Petrel":["eagle",800,.5],"Glide Draco":["lizard",340,.7],"Lunar Moth":["moth",950,.6],"Carrion Vulture":["eagle",200,1.1],"Aether Ray":["manta",170,1.4],"Kelp Horse":["fish",700,.7],"Garnet Grouper":["fish",240,1],Sailfin:["fish",1300,.5],"Deep Angler":["fish",120,1.2],"Hammerjaw Shark":["fish",90,1.8],"Spined Lionfish":["fish",600,.7],"Pearl Clam":["snail",300,.8],"Tidal Eel":["fish",380,1],"Coral Crab":["crab",1e3,.8],"Frostfin Salmon":["fish",800,.7],"Gulper Eel":["fish",100,1.4],"Lantern Shark":["fish",110,1.5],"Reef Mantis":["crab",1500,.6],"Velvet Octopus":["jelly",260,.9],"Spineback Turtle":["turtle",70,1.5],"Ghost Koi":["fish",500,.8],"Brine Serpent":["wyrm",90,1.8],"Ocean Sunfish":["fish",180,1.6],"Needlefish School":["fish",1400,.6],"Kraken Whelp":["jelly",60,2],"The Gravemaw":["wyrm",55,2.4],"Widow Squid":["jelly",90,1.6],"Thornback Ray":["manta",150,1.4],"Emberscale Fish":["fish",1e3,.5],"Crystal Jelly":["jelly",460,.9],"Sawtooth Barracuda":["fish",200,1.1],"Deepmaw Leviathan":["whale",44,2.6],"Bubble Crab":["crab",1300,.5],"Tidesinger Whale":["whale",58,2.4],"Crown Urchin":["crab",1100,.6],"Mudskipper Hound":["hound",240,.7],"River Otter":["fox",380,.6],"Bog Frog":["newt",240,.5],"Snapjaw Turtle":["turtle",90,1.1],"Lagoon Drake":["lizard",100,1.3],"Scalejaw Croc":["croc",58,1.7],"Rain Salamander":["newt",260,.5],"Tidal Wolf":["wolf",125,1],"Swamp Stag":["stag",160,1.3],"Foam Crab":["crab",1250,.5],"Creek Serpent":["lizard",200,1],"Heron Stalker":["eagle",320,.9],"Dambuilder Beaver":["boar",180,.8],"Plated Newt":["newt",220,.6],"Marsh Lion":["bear",95,1.4],Otterhound:["hound",190,.9],"Glowbelly Toad":["newt",180,.6],"Estuary Ray":["manta",180,1.2],"Walking Catfish":["fish",420,.7],"Kingfisher Drake":["eagle",540,.7],Loamback:["digger",150,.9],Quillback:["quilled",260,.75],Mossneck:["browser",58,2],Snowmantle:["yak",66,1.6],Tidestrider:["crane",430,.8],"Glint Jackdaw":["crow",520,.55],"Echo Bat":["bat",4600,1],"Glass Skimmer":["zip",190,1],"Honeywing Swarm":["hive",215,1],Shoreclaw:["crab",900,1.1],"Briar Snare":["snare",88,1.2],"Mire Ooze":["ooze",240,1],"Hollow Archer":["bones",118,1]},gn=new Set(["golem","ent","knight","frost","titan","construct","wyrm","wisp","spirit","snail","jelly","moth","darkmoth","manta","spider","fish","whale","bat","zip","hive","crab","snare","ooze","bones"]),$0=new Set(["titan","construct","wyrm","whale"]);Object.assign(po,ss);for(let[e,[t,r,a]]of Object.entries(po))for(let i of En){let o=$0.has(t)||e==="Mycelarch";k(`${i}:${e}`,3,(o?-11:i==="call"?-20:i==="hurt"?-18:-16)-(r>500?5:0),o?150:a>2.5?240:30+Math.min(40,a*22),t==="whale"?5:o?3.6:t==="wolf"&&i==="call"?3:2.3,s=>{if(kr[t](s,i,s.near(r,.07)*(gn.has(t)?{call:1,warn:.84,attack:1.22,hurt:1.45,die:.8}[i]:1),a),i==="attack"&&gn.has(t)){let n=Math.floor(s.sr*(o?1.5:.62));for(let l=0;l<s.d.length;l++)s.d[l]*=l<n*.6?1:Math.max(0,1-(l-n*.6)/(n*.4))**1.5}},"life")}var lo={spore_crown:["ent",44,2.7],cindermaw:["hound",58,2.3],pale_sentinel:["knight",68,2.1],gemweaver:["spider",820,2.5],briarheart:["ent",52,2.7],rimeheart:["frost",42,2.8],veilmoth:["darkmoth",190,2.2],forgeheart:["titan",34,3],aether_sentinel:["construct",80,2.4],storm_wyrm:["wyrm",47,2.7]};for(let e of ei){let t=lo[e.id];if(!t)continue;let[r,a,i]=t,o=e.scale>=2.5;for(let s of En)k(`${s}:${e.name}`,3,-12,170,r==="wyrm"||r==="titan"?4.2:3,n=>{kr[r](n,s,n.near(a,.05),i),o&&(n.echo([.17,.34,.53,.74],.32,1400),n.warm(1.25))},"life")}var X0=new Map(Object.entries(po));for(let e of ei)lo[e.id]&&X0.set(e.name,lo[e.id]);k("dig",5,-21,30,.6,e=>{for(let t=0;t<3;t++){let r=t*.13*e.near(1,.2);e.air(r,.12,.8,{f:[[0,900],[1,380]],q:.7,up:.015,pink:!0}).grains(r,.16,26,.45,{f:[500,3200],ms:[2,9]})}},"life"),k("rattle",4,-20,24,1.3,e=>{let t=0,r=0;for(;t<1.1;)e.ring(t,e.near(1700,.25),[[1,1,.012],[1.7,.7,.01],[2.9,.4,.006]],.9*(.5+.5*Math.min(1,t*3)),.6),t+=.024*e.near(1,.35),r++;e.air(0,1.1,.18,{f:4200,q:.8,up:.2})},"life"),k("quills",3,-15,30,.6,e=>{for(let t=0;t<16;t++)e.air(e.r()*.12,.09,.4,{f:[[0,e.near(3800,.3)],[1,1300]],q:2,up:.006});for(let t=0;t<9;t++)e.ring(.12+e.r()*.2,e.near(620,.4),te,.5,1)},"life"),k("buzz",5,-29,14,1.1,e=>{for(let t=0;t<5;t++){let r=205*e.near(1,.12);e.tone(e.r()*.2,[[0,r*.96],[.5,r*1.06],[1,r*.97]],.8,.18,{over:[1,.7,.5,.34,.2],vib:[e.near(7,.5),.025],up:.2})}},"life"),k("zip",4,-27,14,.3,e=>{e.tone(0,[[0,160],[.4,260],[1,190]],.24,.4,{over:[1,.7,.4,.25],up:.02}).air(0,.2,.3,{f:[[0,1200],[.4,3600],[1,1500]],q:1.2,up:.03})},"life"),k("snapjaw",3,-13,34,.7,e=>{e.air(0,.1,.5,{f:[[0,600],[1,3e3]],q:.8,up:.05}).ring(.08,190,te,1.4,1.2).thump(.08,150,60,.12,1).grains(.06,.4,50,.5,{f:[1600,7e3],ms:[1,6]})},"life"),k("squelch",5,-23,20,.45,e=>{e.air(0,.14,.7,{f:[[0,1100],[1,260]],q:1.6,up:.01}).thump(.01,130,60,.09,.8);for(let t=0;t<5;t++)Be(e,.05+e.r()*.2,e.near(330,.5),.5)},"life"),k("snip",4,-22,14,.95,e=>{for(let t of[0,.22])e.air(t,.09,.4,{f:[[0,2600],[1,5400]],q:1.6,up:.03}).ring(t+.08,e.near(3100,.08),be,.3,.25).air(t+.09,.1,.25,{f:1500,q:.7,pink:!0})},"life"),k("leaf",5,-27,20,.5,e=>{e.grains(0,.42,46,.5,{f:[1700,8e3],ms:[1,7]}).air(0,.3,.2,{f:3e3,q:.6,up:.06})},"life"),k("tread",4,-17,40,.6,e=>{e.thump(0,80,32,.28,1.4).air(0,.14,.5,{f:420,type:"l"}).grains(.02,.2,18,.25,{f:[700,3500],ms:[2,7]})},"life"),k("flap",5,-23,34,.4,e=>{e.air(0,.28,.9,{f:[[0,300],[.4,800],[1,260]],q:.7,up:.07,pink:!0})},"life"),k("hoof",5,-26,26,.2,e=>{e.thump(0,170,80,.05,.7).ring(0,e.near(430,.15),da,.8,1.6)},"life"),k("paw",5,-33,14,.15,e=>{e.thump(0,120,70,.05,.4).air(0,.05,.3,{f:900,q:.7})},"life");var Le=(e,t,r,a)=>k("bed_"+e,1,t,0,r+1.6,a,"place",1.6),de=(e,t,r)=>Array.from({length:t+1},(a,i)=>[i/t,r+(1-r)*e.r()]);Le("wind",-29,13,e=>{let t=e.len;e.air(0,t,.8,{f:Array.from({length:15},(r,a)=>[a/14,220+e.r()*360]),q:.8,amp:de(e,14,.35),pink:!0}).air(0,t,.16,{f:Array.from({length:12},(r,a)=>[a/11,700+e.r()*900]),q:3.5,amp:de(e,16,0)})}),Le("leaves",-33,11,e=>{let t=e.len;e.air(0,t,.3,{f:3400,q:.4,amp:de(e,18,.12)}).grains(0,t,900,.3,{f:[2200,8500],ms:[1,6],early:1,amp:de(e,18,.1)})}),Le("high",-28,12,e=>{let t=e.len;e.air(0,t,.8,{f:Array.from({length:13},(r,a)=>[a/12,380+e.r()*700]),q:2.6,amp:de(e,13,.25)}).air(0,t,.6,{f:240,type:"l",amp:de(e,9,.4),pink:!0})}),Le("fall",-24,9,e=>{let t=e.len;e.air(0,t,.8,{f:700,q:.4,amp:[[0,1],[1,1]],pink:!0}).air(0,t,.35,{f:2600,q:.4,amp:de(e,30,.7)}).air(0,t,.7,{f:130,type:"l",amp:de(e,20,.6)})}),Le("shore",-30,12,e=>{let t=e.len;for(let r=0;r<6;r++)e.air(r*t/6.4,t/4.5,.5,{f:[[0,500],[.45,1500],[1,600]],q:.5,amp:[[0,0],[.4,1],[1,0]],pink:!0});for(let r=0;r<60;r++)Be(e,e.r()*(t-.2),e.near(800,.5),.05)}),Le("rain",-26,9,e=>{let t=e.len;e.air(0,t,.36,{f:5200,q:.4,amp:de(e,20,.75)}).air(0,t,.25,{f:900,q:.5,amp:de(e,20,.7),pink:!0}).grains(0,t,2600,.34,{f:[1600,8e3],ms:[.5,3],early:1})}),Le("roof",-27,9,e=>{let t=e.len;for(let r=0;r<420;r++)e.ring(e.r()*(t-.1),e.near(420,.4),te,.25*e.r(),1.5);e.air(0,t,.2,{f:500,q:.5,amp:de(e,16,.6),pink:!0})}),Le("cave",-33,14,e=>{let t=e.len;e.air(0,t,.9,{f:110,q:1.2,type:"l",amp:de(e,9,.4),pink:!0}).air(0,t,.1,{f:Array.from({length:10},(r,a)=>[a/9,260+e.r()*240]),q:7,amp:de(e,9,0)})}),Le("fire",-28,9,e=>{let t=e.len;e.air(0,t,.35,{f:260,q:.6,type:"l",amp:de(e,60,.4),pink:!0}).air(0,t,.08,{f:1700,q:.5,amp:de(e,70,.1)}).grains(0,t,150,.8,{f:[900,6500],ms:[.8,6],early:1});for(let r=0;r<8;r++)e.ring(e.r()*(t-.2),e.near(700,.5),te,.7,.6)}),Le("lava",-28,11,e=>{let t=e.len;e.air(0,t,.9,{f:95,type:"l",q:1,amp:de(e,20,.5),pink:!0});for(let r=0;r<40;r++){let a=e.r()*(t-.4);e.tone(a,[[0,e.near(70,.3)],[1,150]],.2,.5,{over:[1,.4],up:.05})}e.grains(0,t,90,.2,{f:[1200,5e3],early:1})}),Le("night",-34,12,e=>{let t=e.len;for(let r=0;r<4;r++){let a=e.near(4100,.13),i=e.near(.62,.3);for(let o=e.r()*i;o<t-.3;o+=i*e.near(1,.08))for(let s=0;s<3;s++)e.tone(o+s*.036,a,.028,.16/(r+1),{up:.006,shape:1})}}),Le("swamp",-33,12,e=>{let t=e.len;for(let r=0;r<46;r++)Be(e,e.r()*(t-.3),e.near(260,.5),.3);e.air(0,t,.3,{f:300,type:"l",amp:de(e,10,.4),pink:!0})}),Le("snow",-31,12,e=>{e.air(0,e.len,.6,{f:1400,q:.5,amp:de(e,16,.3),pink:!0}).air(0,e.len,.12,{f:5200,q:.5,amp:de(e,24,0)})}),Le("sand",-29,11,e=>{e.air(0,e.len,.7,{f:2100,q:.4,amp:de(e,18,.25),pink:!0}).grains(0,e.len,1100,.1,{f:[3e3,9500],ms:[.4,1.5],early:1,amp:de(e,18,.2)})}),Le("under",-26,10,e=>{e.air(0,e.len,1,{f:170,type:"l",q:.9,amp:de(e,10,.6),pink:!0});for(let t=0;t<34;t++)Be(e,e.r()*(e.len-.3),e.near(330,.5),.12)}),Le("hum",-35,12,e=>{let t=e.len;for(let[r,a]of[[98,.5],[147,.35],[196,.25],[294,.14]])e.tone(0,r,t,a,{over:[1,.25,.1],amp:de(e,7,.4),vib:[.3,.002]})});var Y0=(e,t,r,a,i,o)=>e.tone(t,[[0,r],[1,a]],i,o,{over:[1,.12],amp:[[0,0],[.2,1],[.75,.8],[1,0]]}),Me=(e,t,r,a,i,o)=>k("now_"+e,t,r,a,i,o,"place");Me("bird",6,-27,60,1.6,e=>{let t=e.near(3100,.2),r=3+Math.floor(e.r()*5),a=0;for(let i=0;i<r;i++){let o=1+(e.r()-.4)*.5,s=.05+e.r()*.09;Y0(e,a,t*o,t*o*(.8+e.r()*.45),s,.6),a+=s+.03+e.r()*.08}}),Me("warble",5,-28,60,1.8,e=>{let t=e.near(2300,.2);e.tone(0,Array.from({length:9},(r,a)=>[a/8,t*(.85+e.r()*.5)]),1.1,.6,{over:[1,.1],vib:[19,.03],amp:de(e,9,0)})}),Me("dove",4,-27,60,1.7,e=>{let t=e.near(480,.08);[[0,.2,1],[.27,.45,1.12],[.82,.25,.96],[1.12,.25,.96]].forEach(([r,a,i])=>e.tone(r,[[0,t*i*.94],[.3,t*i],[1,t*i*.92]],a,.6,{over:[1,.12],up:.05,shape:1.2}))}),Me("tropic",5,-27,70,1.6,e=>{let t=e.near(1300,.25),r=2+Math.floor(e.r()*4);for(let a=0;a<r;a++)ee(e,a*.24,.6,{f:[[0,t*.8],[.4,t*1.3],[1,t*.9]],dur:.17,rough:.25,breath:.2,form:[[1700,300,1],[3e3,400,.6]]})}),Me("owl",4,-26,80,2,e=>{let t=e.near(330,.08);[[0,.3],[.5,.14],[.7,.14],[.95,.55]].forEach(([r,a])=>e.tone(r,[[0,t*.93],[.25,t],[1,t*.9]],a,.6,{over:[1,.1],up:.04,shape:1.1})),e.echo([.2,.34],.2,900)}),Me("cricket",5,-34,26,.9,e=>{let t=e.near(4600,.1);for(let r=0;r<6;r++)e.tone(r*.1,t,.05,.5,{up:.01,shape:1,vib:[90,.02]})}),Me("frog",6,-26,50,.9,e=>{let t=e.near(150,.4);for(let r=0;r<1+Math.floor(e.r()*3);r++)ee(e,r*.26,.8,{f:[[0,t],[1,t*1.25]],dur:.16,rough:.1,breath:.05,form:[[520,90,1],[1300,160,.6]],purr:[52,.85]})}),Me("drip",6,-27,40,1.2,e=>{Be(e,0,e.near(1150,.35),.8),e.air(0,.01,.2,{f:4e3}).echo([.11,.19,.31,.44],.42,2600)}),Me("rocks",4,-28,50,1.6,e=>{for(let t=0;t<7;t++)e.ring(e.r()*.8,e.near(700,.5),ir,.8*e.r(),1.2);e.echo([.13,.27,.4],.45,1500)}),Me("groan",4,-29,70,3,e=>{ee(e,0,.8,{f:[[0,52],[.4,66],[1,44]],dur:2.1,rough:.35,breath:.6,form:[[300,70,1],[620,110,.5]],amp:[[0,0],[.4,1],[1,0]]}),e.echo([.17,.35,.53],.4,700)}),Me("icecrack",4,-26,70,1.4,e=>{e.tone(0,[[0,2600],[.1,900],[1,260]],.35,.6,{over:[1,.3],shape:4}).ring(0,e.near(1600),Te,.3,.4).echo([.09,.2,.33],.35,2600)}),Me("chime",6,-29,50,2.6,e=>{let t=1+Math.floor(e.r()*3);for(let r=0;r<t;r++)e.ring(r*e.near(.24,.5),e.pick([784,880,988,1175,1319,1568]),Te,.4,.7,.002)}),Me("creak",4,-29,50,1.4,e=>{let t=0,r=e.near(170,.2);for(let a=0;t<.9;a++)e.ring(t,r*(1+Math.sin(a*.2)*.15),te,.5,3,.02),t+=.02+e.r()*.03}),Me("ember",5,-29,30,.6,e=>{e.grains(0,.35,12,.8,{f:[900,6e3],ms:[1,5]}).ring(0,e.near(800,.3),te,.6,.6)}),Me("rumble",3,-22,200,3.4,e=>{e.air(0,3.2,1,{f:[[0,70],[.4,130],[1,60]],type:"l",q:.8,amp:[[0,0],[.3,1],[.6,.5],[1,0]],pink:!0})}),Me("whisper",5,-31,40,1.4,e=>{e.throat(0,{f:160,dur:1.1,rough:.2,breath:1,form:[[600,90,1],[1500,130,.9],[2800,200,.6]],open:[[0,.8],[.3,1.2],[.6,.85],[1,1.1]],amp:de(e,9,0)},.8)}),Me("spore",5,-30,30,.8,e=>{e.thump(0,260,120,.12,.6).air(.02,.4,.4,{f:[[0,700],[1,2600]],q:1.3,up:.05})}),Me("gust",4,-25,200,3,e=>{e.air(0,2.8,.9,{f:[[0,260],[.5,760],[1,240]],q:1.4,amp:[[0,0],[.45,1],[1,0]],pink:!0})}),Me("thunder_near",3,-9,400,4,e=>{for(let t=0;t<5;t++)e.air(t*.04*e.near(1,.5),.09,1.2,{f:e.near(2200,.4),q:.5});e.thump(.05,85,26,.8,1.6).air(.05,3.6,1.6,{f:[[0,700],[.2,260],[1,70]],type:"l",q:.6,amp:[[0,1],[.12,.7],[.2,.95],[.45,.4],[.55,.5],[1,0]],pink:!0}).warm(1.5)}),Me("thunder_far",4,-17,400,4.4,e=>{e.air(0,4.2,1.4,{f:[[0,150],[.4,190],[1,60]],type:"l",q:.6,amp:[[0,0],[.12,.9],[.25,.5],[.4,1],[.7,.35],[1,0]],pink:!0})});var $e=60/96.2,Ce=$e*4,qe={E1:41.2,G1:49,B1:61.7,C2:65.4,D2:73.4,E2:82.4,G2:98,A2:110,B2:123.5,C3:130.8,D3:146.8,E3:164.8,G3:196,A3:220,B3:246.9,D4:293.7,E4:329.6,G4:392,A4:440,B4:493.9,D5:587.3,E5:659.3,G5:784},Xa=(e,t,r,a,i)=>k("mus_"+e,1,t,0,r*Ce+a,i,"music",-a),sa=(e,t,r,a=1)=>e.thump(t,118*a,46*a,.42,1.3*r).air(t,.09,.35*r,{f:[[0,900],[1,260]],q:.6,type:"l"}).ring(t,150*a,da,.5*r,3),Ya=(e,t,r,a,i,o=1)=>e.tone(t,r*e.near(1,.002),a,i,{over:[1,.55*o,.42*o,.25*o,.16*o,.1*o,.06*o],amp:[[0,0],[Math.min(.4,.05/a),1],[.6,.75],[1,0]],vib:[5.2,.004]}).tone(t,r*1.004,a,i*.6,{over:[1,.4*o,.3*o,.15*o],amp:[[0,0],[.2,1],[1,0]]}),Ka=(e,t,r,a,i)=>e.tone(t,r,a,i,{over:[1,.8,.6,.35,.2,.1],amp:[[0,0],[.12,.7],[.4,1],[.8,.8],[1,0]],vib:[4.8,.003]}).air(t,a*.5,i*.12,{f:r*4,q:1.5,up:.1});Xa("danger",-21,8,2,e=>{let t=["E2","E2","C2","D2","E2","E2","G2","D2"];for(let r=0;r<8;r++){let a=r*Ce,i=qe[t[r]];for(let o=0;o<8;o++)Ya(e,a+o*$e*.5,o%4==3?i*1.5:i,$e*.42,o%4==0?.34:.22,.7);sa(e,a,.9),sa(e,a+$e*1.5,.45,1.25),sa(e,a+$e*2,.7),r%2&&sa(e,a+$e*3.5,.5,1.25),e.grains(a+$e,.08,10,.12,{f:[4e3,9e3]}).grains(a+$e*3,.08,10,.12,{f:[4e3,9e3]})}Ya(e,Ce*2,qe.G3,Ce*1.9,.09),Ya(e,Ce*6,qe.B3,Ce*1.9,.09)}),Xa("boss",-16,8,2.4,e=>{let t=[["E1","E2","B2","G3"],["E1","E2","B2","E3"],["C2","C2","G2","E3"],["D2","D2","A2","D3"],["E1","E2","B2","G3"],["G1","G2","B2","D3"],["C2","C2","G2","E3"],["B1","B1","B2","D3"]],r=["E4","G4","A4","B4","E4","D4","E4","B3"];for(let a=0;a<8;a++){let i=a*Ce,[o,s,n,l]=t[a].map(h=>qe[h]);Ka(e,i,s,Ce*.96,.3),Ka(e,i,n,Ce*.96,.22),Ka(e,i,l,Ce*.96,.16),e.tone(i,o,Ce,.4,{over:[1,.4],shape:1});for(let h=0;h<16;h++)Ya(e,i+h*$e*.25,h%6==0?l:h%3==0?+n:s*2,$e*.2,h%4?.1:.17,1);for(let[h,d,c]of[[0,1,.85],[.75,.5,1.2],[1.5,.7,1],[2,1,.85],[2.75,.5,1.2],[3,.6,1.2],[3.5,.75,1]])sa(e,i+h*$e,d*1.15,c);Ka(e,i+$e*(a%2?2:0),qe[r[a]],$e*1.9,.16)}e.ring(0,196,be.map(([a,i,o])=>[a*.7,i,o*5]),.35,4).warm(1.2)}),Xa("cave",-29,8,3,e=>{for(let t=0;t<8;t+=2){let r=t*Ce;e.tone(r,t%4?qe.D2:qe.G1,6.98960498960499,.4,{over:[1,.35,.12],amp:[[0,0],[.3,1],[.7,.9],[1,0]],vib:[.4,.003]}).tone(r,t%4?qe.A2:qe.D3,6.98960498960499,.12,{over:[1,.2],amp:[[0,0],[.5,1],[1,0]]})}for(let[t,r]of[[1,"D4"],[2.5,"G4"],[4.75,"B3"],[6.25,"A4"]])e.ring(t*Ce,qe[r],Te,.09,1.4,.002).ring(t*Ce+.31,qe[r],Te,.035,2,.002)}),Xa("night",-31,8,3,e=>{[["G2","D3","B3"],["E2","B2","G3"],["C3","G3","E4"],["D3","A3","D4"]].forEach((t,r)=>t.forEach((a,i)=>e.tone(r*Ce*2,qe[a],7.38960498960499,.2-i*.04,{over:[1,.25,.08],amp:[[0,0],[.35,1],[.7,.9],[1,0]],vib:[4.1,.002]})));for(let[t,r]of[[.5,"D5"],[1.25,"B4"],[2.5,"G4"],[3.75,"E5"],[4.5,"G5"],[5.5,"E5"],[6.5,"A4"],[7.25,"D5"]])e.ring(t*Ce,qe[r],Te.map(([a,i,o])=>[a,i,o*1.5]),.12,1.3,.002)});var yf=236-k0;var mo=900,go=300,ca=new Map,Tn=["Salt","Ember","Glimmer","Thorn","Aether","Bramble","Coral","Frost","Honey","Stone","Willow","Cinder","Pearl","Raven","Tide","Moss"],An=["marsh","ford","wick","haven","brook","fell","holm","reach","gate","moor","crest","bay"];function K0(e,t,r){let a=`${e.seed}:${e.v}:${t}:${r}`;if(ca.has(a))return ca.get(a);let i=null,o=e.seed,s=(t+.25+.5*q(t,r,o+3100))*mo,n=(r+.25+.5*q(t,r,o+3101))*mo,l=Oe[e.biome(s,n)].word,h=ei.filter(c=>c.land===l),d=Vr(e,Math.floor(s/yt),Math.floor(n/yt),Lt);if(h.length&&q(t,r,o+3102)<.6&&!(d&&Math.hypot(d.x-s,d.z-n)<135)){let c=h[Math.floor(q(t,r,o+3103)*h.length)%h.length],u=e.height(s,n),p=!!bt.find(m=>m.name===c.like)?.flies;(bt.find(m=>m.name===c.like)?.swims?u<-3:p?u>2:u>1.2&&u<70)&&(i={key:a,def:c,x:s,y:u,z:n,seed:Math.floor(q(t,r,o+3104)*1e9)})}return ca.set(a,i),i}var Z0=class{constructor(e){this.gen=e}well(e,t){let r=this.gen.seed+1200;if(q(e,t,r)>.5)return null;let a=(e+.2+.6*q(e,t,r+1))*go,i=(t+.2+.6*q(e,t,r+2))*go,o=this.gen.height(a,i);return o<1.5||o>95||Math.abs(this.gen.height(a+3,i)-o)+Math.abs(this.gen.height(a,i+3)-o)>2.4?null:{key:`w${e}:${t}`,kind:"well",x:a,y:Math.floor(o*4)/4,z:i,tier:0,r:0}}},Rn=mo,kn=go,Ln=(e,t,r)=>(ca.size>2e4&&ca.clear(),K0(e,t,r)),Cn=(e,t,r)=>new Z0(e).well(t,r),In=(e,t,r)=>{let a=Math.floor(q(t,r,e.seed+2103)*1e9)+7;return Tn[Math.floor(q(a,1,77)*Tn.length)]+An[Math.floor(q(a,2,77)*An.length)]};var J0=e=>String(e??"").trim().slice(0,40)||"aetheria",Q0=(e,t=2)=>new _n(J0(e),t),eh=460,ut={x:0,z:52},ti=(e,t,r)=>{let a=[];for(let i=Math.floor((ut.x-e)/t);i<=(ut.x+e)/t;i++)for(let o=Math.floor((ut.z-e)/t);o<=(ut.z+e)/t;o++){let s=r(i,o);s&&(s.far=Math.hypot(s.x-ut.x,s.z-ut.z),Math.abs(s.x-ut.x)<=e&&Math.abs(s.z-ut.z)<=e&&a.push(s))}return a.sort((i,o)=>i.far-o.far)},th=(e,t)=>ti(t,Rn,(r,a)=>{let i=Ln(e,r,a);return i&&{id:i.def.id,x:i.x,y:i.y,z:i.z}}),rh=(e,t)=>ti(t,yt,(r,a)=>{let i=Vr(e,r,a,Lt);return i&&{name:In(e,r,a),style:i.style,sea:i.sea!==null,x:i.x,y:i.y,z:i.z}}),ah=(e,t)=>ti(t,eh,(r,a)=>{let i=e.dungeonAt(r,a);return i&&{x:i.x+66,z:i.z,ax:i.x,tier:i.tier,rooms:i.rooms.length}}),ih=(e,t)=>ti(t,kn,(r,a)=>{let i=Cn(e,r,a);return i&&{x:i.x,z:i.z}});function oh(e,t,r,a,i,o,s){for(let n=0;n<i;n++){let l=r+(n+.5)*a,h=e.height(l,t),d;if(h<0){let c=Math.min(1,-h/14);d=[28+-18*c,74+-46*c,102+-50*c]}else{let c=rr[Oe[e.biome(l,t)].surface].color,u=e.height(l+a,t+a),p=Math.min(1.25,.62+Math.min(.75,h/130)+Math.max(-.16,Math.min(.16,(h-u)/a*.5)));d=[(c>>16&255)*p,(c>>8&255)*p,(c&255)*p]}o[s++]=Math.min(255,d[0]),o[s++]=Math.min(255,d[1]),o[s++]=Math.min(255,d[2]),o[s++]=255}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=0;self.onmessage=async({data:{seed:t,version:r,radius:a,size:i}})=>{let o=++e;try{let s=Q0(t,r);self.postMessage({type:"places",job:o,seed:s.name,start:ut,bosses:th(s,a),towns:rh(s,a),halls:ah(s,a),wells:ih(s,Math.min(a,2500))});let n=a*2/i;for(let[l,h]of[[4,24],[1,8]]){let d=Math.ceil(i/l);for(let c=0;c<d;c+=h){let u=Math.min(h,d-c),p=new Uint8ClampedArray(d*u*4);for(let m=0;m<u;m++)oh(s,ut.z-a+(c+m+.5)*n*l,ut.x-a,n*l,d,p,m*d*4);if(self.postMessage({type:"map",job:o,n:d,y:c,rows:u,px:p},[p.buffer]),await new Promise(m=>setTimeout(m)),o!==e)return}}self.postMessage({type:"done",job:o})}catch(s){self.postMessage({type:"error",job:o,text:String(s?.message??s)})}}}})();
