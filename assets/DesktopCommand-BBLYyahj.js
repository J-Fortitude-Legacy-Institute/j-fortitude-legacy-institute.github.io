import{bV as Ce,r as w,j as e,C as W,a3 as ie,I as ne,B as $,a4 as oe,s as C,b as vt,d as yt,a as bt,V as Ee,e as P,P as ge,h as ee,G as Ne,S as An,bp as Re,aB as Pn,L as In,k as se,al as Ct,af as On,x as Ye,cu as Fn,D as Dn,ci as Ln,m as Un,n as Mn,q as Bn,Y as z,T as le,Z as De,$ as Le,a0 as Ue,a1 as Me,a2 as ce,c8 as _t,b7 as Wn,bq as At,bo as Gn,ab as Vt,f as Se,cM as mt,u as qn,aE as Be,c7 as Pt,aq as It,bs as Kn,bn as Hn}from"./index-BnqWcLOV.js";import{S as Jt}from"./smartphone-CJKzqJFC.js";import{C as he}from"./copy-BIBhAuk8.js";import{E as _e}from"./external-link-ziRmsDnm.js";import{B as zn}from"./BayconCampaignPanel-iFFFq99Z.js";import{P as Vn}from"./package-jD1kJNIp.js";import{r as Ze,H as Ot,R as ze,C as Jn,a as Yn,M as Zn,A as Qn}from"./MissionStatusBanner-wmWHkFNt.js";import{C as Qe}from"./circle-x-MKYG8Mxb.js";import{L as Xn}from"./link-2-Bt7KLtba.js";import{P as Yt}from"./plus-B20SWMwz.js";import{B as it}from"./beaker-JRt6ltQb.js";import{R as He}from"./repeat-CymkwMN2.js";import{P as er}from"./package-check-DU71aOq5.js";import{f as tr}from"./formatDistanceToNow-D9VL9dVM.js";import"./settings-Ci0J4gfr.js";import"./rocket-UujGUfQT.js";import"./calendar-clock-BTPs3Y6P.js";import"./eye-CriDziba.js";import"./circle-help-SCW6-CNu.js";import"./en-US-qzRY79ct.js";import"./endOfMonth-WTFpSllx.js";var Ae={},nr=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then},Zt={},te={};let kt;const rr=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];te.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17};te.getSymbolTotalCodewords=function(n){return rr[n]};te.getBCHDigit=function(t){let n=0;for(;t!==0;)n++,t>>>=1;return n};te.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');kt=n};te.isKanjiModeEnabled=function(){return typeof kt<"u"};te.toSJIS=function(n){return kt(n)};var Xe={};(function(t){t.L={bit:1},t.M={bit:0},t.Q={bit:3},t.H={bit:2};function n(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"l":case"low":return t.L;case"m":case"medium":return t.M;case"q":case"quartile":return t.Q;case"h":case"high":return t.H;default:throw new Error("Unknown EC Level: "+s)}}t.isValid=function(o){return o&&typeof o.bit<"u"&&o.bit>=0&&o.bit<4},t.from=function(o,i){if(t.isValid(o))return o;try{return n(o)}catch{return i}}})(Xe);function Qt(){this.buffer=[],this.length=0}Qt.prototype={get:function(t){const n=Math.floor(t/8);return(this.buffer[n]>>>7-t%8&1)===1},put:function(t,n){for(let s=0;s<n;s++)this.putBit((t>>>n-s-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),t&&(this.buffer[n]|=128>>>this.length%8),this.length++}};var sr=Qt;function Pe(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}Pe.prototype.set=function(t,n,s,o){const i=t*this.size+n;this.data[i]=s,o&&(this.reservedBit[i]=!0)};Pe.prototype.get=function(t,n){return this.data[t*this.size+n]};Pe.prototype.xor=function(t,n,s){this.data[t*this.size+n]^=s};Pe.prototype.isReserved=function(t,n){return this.reservedBit[t*this.size+n]};var or=Pe,Xt={};(function(t){const n=te.getSymbolSize;t.getRowColCoords=function(o){if(o===1)return[];const i=Math.floor(o/7)+2,r=n(o),c=r===145?26:Math.ceil((r-13)/(2*i-2))*2,d=[r-7];for(let l=1;l<i-1;l++)d[l]=d[l-1]-c;return d.push(6),d.reverse()},t.getPositions=function(o){const i=[],r=t.getRowColCoords(o),c=r.length;for(let d=0;d<c;d++)for(let l=0;l<c;l++)d===0&&l===0||d===0&&l===c-1||d===c-1&&l===0||i.push([r[d],r[l]]);return i}})(Xt);var en={};const ir=te.getSymbolSize,Ft=7;en.getPositions=function(n){const s=ir(n);return[[0,0],[s-Ft,0],[0,s-Ft]]};var tn={};(function(t){t.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const n={N1:3,N2:3,N3:40,N4:10};t.isValid=function(i){return i!=null&&i!==""&&!isNaN(i)&&i>=0&&i<=7},t.from=function(i){return t.isValid(i)?parseInt(i,10):void 0},t.getPenaltyN1=function(i){const r=i.size;let c=0,d=0,l=0,m=null,f=null;for(let g=0;g<r;g++){d=l=0,m=f=null;for(let h=0;h<r;h++){let k=i.get(g,h);k===m?d++:(d>=5&&(c+=n.N1+(d-5)),m=k,d=1),k=i.get(h,g),k===f?l++:(l>=5&&(c+=n.N1+(l-5)),f=k,l=1)}d>=5&&(c+=n.N1+(d-5)),l>=5&&(c+=n.N1+(l-5))}return c},t.getPenaltyN2=function(i){const r=i.size;let c=0;for(let d=0;d<r-1;d++)for(let l=0;l<r-1;l++){const m=i.get(d,l)+i.get(d,l+1)+i.get(d+1,l)+i.get(d+1,l+1);(m===4||m===0)&&c++}return c*n.N2},t.getPenaltyN3=function(i){const r=i.size;let c=0,d=0,l=0;for(let m=0;m<r;m++){d=l=0;for(let f=0;f<r;f++)d=d<<1&2047|i.get(m,f),f>=10&&(d===1488||d===93)&&c++,l=l<<1&2047|i.get(f,m),f>=10&&(l===1488||l===93)&&c++}return c*n.N3},t.getPenaltyN4=function(i){let r=0;const c=i.data.length;for(let l=0;l<c;l++)r+=i.data[l];return Math.abs(Math.ceil(r*100/c/5)-10)*n.N4};function s(o,i,r){switch(o){case t.Patterns.PATTERN000:return(i+r)%2===0;case t.Patterns.PATTERN001:return i%2===0;case t.Patterns.PATTERN010:return r%3===0;case t.Patterns.PATTERN011:return(i+r)%3===0;case t.Patterns.PATTERN100:return(Math.floor(i/2)+Math.floor(r/3))%2===0;case t.Patterns.PATTERN101:return i*r%2+i*r%3===0;case t.Patterns.PATTERN110:return(i*r%2+i*r%3)%2===0;case t.Patterns.PATTERN111:return(i*r%3+(i+r)%2)%2===0;default:throw new Error("bad maskPattern:"+o)}}t.applyMask=function(i,r){const c=r.size;for(let d=0;d<c;d++)for(let l=0;l<c;l++)r.isReserved(l,d)||r.xor(l,d,s(i,l,d))},t.getBestMask=function(i,r){const c=Object.keys(t.Patterns).length;let d=0,l=1/0;for(let m=0;m<c;m++){r(m),t.applyMask(m,i);const f=t.getPenaltyN1(i)+t.getPenaltyN2(i)+t.getPenaltyN3(i)+t.getPenaltyN4(i);t.applyMask(m,i),f<l&&(l=f,d=m)}return d}})(tn);var et={};const me=Xe,We=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Ge=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];et.getBlocksCount=function(n,s){switch(s){case me.L:return We[(n-1)*4+0];case me.M:return We[(n-1)*4+1];case me.Q:return We[(n-1)*4+2];case me.H:return We[(n-1)*4+3];default:return}};et.getTotalCodewordsCount=function(n,s){switch(s){case me.L:return Ge[(n-1)*4+0];case me.M:return Ge[(n-1)*4+1];case me.Q:return Ge[(n-1)*4+2];case me.H:return Ge[(n-1)*4+3];default:return}};var nn={},tt={};const $e=new Uint8Array(512),Ve=new Uint8Array(256);(function(){let n=1;for(let s=0;s<255;s++)$e[s]=n,Ve[n]=s,n<<=1,n&256&&(n^=285);for(let s=255;s<512;s++)$e[s]=$e[s-255]})();tt.log=function(n){if(n<1)throw new Error("log("+n+")");return Ve[n]};tt.exp=function(n){return $e[n]};tt.mul=function(n,s){return n===0||s===0?0:$e[Ve[n]+Ve[s]]};(function(t){const n=tt;t.mul=function(o,i){const r=new Uint8Array(o.length+i.length-1);for(let c=0;c<o.length;c++)for(let d=0;d<i.length;d++)r[c+d]^=n.mul(o[c],i[d]);return r},t.mod=function(o,i){let r=new Uint8Array(o);for(;r.length-i.length>=0;){const c=r[0];for(let l=0;l<i.length;l++)r[l]^=n.mul(i[l],c);let d=0;for(;d<r.length&&r[d]===0;)d++;r=r.slice(d)}return r},t.generateECPolynomial=function(o){let i=new Uint8Array([1]);for(let r=0;r<o;r++)i=t.mul(i,new Uint8Array([1,n.exp(r)]));return i}})(nn);const rn=nn;function wt(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}wt.prototype.initialize=function(n){this.degree=n,this.genPoly=rn.generateECPolynomial(this.degree)};wt.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(n.length+this.degree);s.set(n);const o=rn.mod(s,this.genPoly),i=this.degree-o.length;if(i>0){const r=new Uint8Array(this.degree);return r.set(o,i),r}return o};var ar=wt,sn={},fe={},Nt={};Nt.isValid=function(n){return!isNaN(n)&&n>=1&&n<=40};var ae={};const on="[0-9]+",lr="[A-Z $%*+\\-./:]+";let je="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";je=je.replace(/u/g,"\\u");const cr="(?:(?![A-Z0-9 $%*+\\-./:]|"+je+`)(?:.|[\r
]))+`;ae.KANJI=new RegExp(je,"g");ae.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");ae.BYTE=new RegExp(cr,"g");ae.NUMERIC=new RegExp(on,"g");ae.ALPHANUMERIC=new RegExp(lr,"g");const dr=new RegExp("^"+je+"$"),pr=new RegExp("^"+on+"$"),ur=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");ae.testKanji=function(n){return dr.test(n)};ae.testNumeric=function(n){return pr.test(n)};ae.testAlphanumeric=function(n){return ur.test(n)};(function(t){const n=Nt,s=ae;t.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},t.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},t.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},t.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},t.MIXED={bit:-1},t.getCharCountIndicator=function(r,c){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!n.isValid(c))throw new Error("Invalid version: "+c);return c>=1&&c<10?r.ccBits[0]:c<27?r.ccBits[1]:r.ccBits[2]},t.getBestModeForData=function(r){return s.testNumeric(r)?t.NUMERIC:s.testAlphanumeric(r)?t.ALPHANUMERIC:s.testKanji(r)?t.KANJI:t.BYTE},t.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},t.isValid=function(r){return r&&r.bit&&r.ccBits};function o(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"numeric":return t.NUMERIC;case"alphanumeric":return t.ALPHANUMERIC;case"kanji":return t.KANJI;case"byte":return t.BYTE;default:throw new Error("Unknown mode: "+i)}}t.from=function(r,c){if(t.isValid(r))return r;try{return o(r)}catch{return c}}})(fe);(function(t){const n=te,s=et,o=Xe,i=fe,r=Nt,c=7973,d=n.getBCHDigit(c);function l(h,k,v){for(let y=1;y<=40;y++)if(k<=t.getCapacity(y,v,h))return y}function m(h,k){return i.getCharCountIndicator(h,k)+4}function f(h,k){let v=0;return h.forEach(function(y){const L=m(y.mode,k);v+=L+y.getBitsLength()}),v}function g(h,k){for(let v=1;v<=40;v++)if(f(h,v)<=t.getCapacity(v,k,i.MIXED))return v}t.from=function(k,v){return r.isValid(k)?parseInt(k,10):v},t.getCapacity=function(k,v,y){if(!r.isValid(k))throw new Error("Invalid QR Code version");typeof y>"u"&&(y=i.BYTE);const L=n.getSymbolTotalCodewords(k),S=s.getTotalCodewordsCount(k,v),u=(L-S)*8;if(y===i.MIXED)return u;const x=u-m(y,k);switch(y){case i.NUMERIC:return Math.floor(x/10*3);case i.ALPHANUMERIC:return Math.floor(x/11*2);case i.KANJI:return Math.floor(x/13);case i.BYTE:default:return Math.floor(x/8)}},t.getBestVersionForData=function(k,v){let y;const L=o.from(v,o.M);if(Array.isArray(k)){if(k.length>1)return g(k,L);if(k.length===0)return 1;y=k[0]}else y=k;return l(y.mode,y.getLength(),L)},t.getEncodedBits=function(k){if(!r.isValid(k)||k<7)throw new Error("Invalid QR Code version");let v=k<<12;for(;n.getBCHDigit(v)-d>=0;)v^=c<<n.getBCHDigit(v)-d;return k<<12|v}})(sn);var an={};const ht=te,ln=1335,_r=21522,Dt=ht.getBCHDigit(ln);an.getEncodedBits=function(n,s){const o=n.bit<<3|s;let i=o<<10;for(;ht.getBCHDigit(i)-Dt>=0;)i^=ln<<ht.getBCHDigit(i)-Dt;return(o<<10|i)^_r};var cn={};const mr=fe;function xe(t){this.mode=mr.NUMERIC,this.data=t.toString()}xe.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)};xe.prototype.getLength=function(){return this.data.length};xe.prototype.getBitsLength=function(){return xe.getBitsLength(this.data.length)};xe.prototype.write=function(n){let s,o,i;for(s=0;s+3<=this.data.length;s+=3)o=this.data.substr(s,3),i=parseInt(o,10),n.put(i,10);const r=this.data.length-s;r>0&&(o=this.data.substr(s),i=parseInt(o,10),n.put(i,r*3+1))};var hr=xe;const fr=fe,at=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function ve(t){this.mode=fr.ALPHANUMERIC,this.data=t}ve.getBitsLength=function(n){return 11*Math.floor(n/2)+6*(n%2)};ve.prototype.getLength=function(){return this.data.length};ve.prototype.getBitsLength=function(){return ve.getBitsLength(this.data.length)};ve.prototype.write=function(n){let s;for(s=0;s+2<=this.data.length;s+=2){let o=at.indexOf(this.data[s])*45;o+=at.indexOf(this.data[s+1]),n.put(o,11)}this.data.length%2&&n.put(at.indexOf(this.data[s]),6)};var gr=ve;const xr=fe;function ye(t){this.mode=xr.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}ye.getBitsLength=function(n){return n*8};ye.prototype.getLength=function(){return this.data.length};ye.prototype.getBitsLength=function(){return ye.getBitsLength(this.data.length)};ye.prototype.write=function(t){for(let n=0,s=this.data.length;n<s;n++)t.put(this.data[n],8)};var vr=ye;const yr=fe,br=te;function be(t){this.mode=yr.KANJI,this.data=t}be.getBitsLength=function(n){return n*13};be.prototype.getLength=function(){return this.data.length};be.prototype.getBitsLength=function(){return be.getBitsLength(this.data.length)};be.prototype.write=function(t){let n;for(n=0;n<this.data.length;n++){let s=br.toSJIS(this.data[n]);if(s>=33088&&s<=40956)s-=33088;else if(s>=57408&&s<=60351)s-=49472;else throw new Error("Invalid SJIS character: "+this.data[n]+`
Make sure your charset is UTF-8`);s=(s>>>8&255)*192+(s&255),t.put(s,13)}};var kr=be,dn={exports:{}};(function(t){var n={single_source_shortest_paths:function(s,o,i){var r={},c={};c[o]=0;var d=n.PriorityQueue.make();d.push(o,0);for(var l,m,f,g,h,k,v,y,L;!d.empty();){l=d.pop(),m=l.value,g=l.cost,h=s[m]||{};for(f in h)h.hasOwnProperty(f)&&(k=h[f],v=g+k,y=c[f],L=typeof c[f]>"u",(L||y>v)&&(c[f]=v,d.push(f,v),r[f]=m))}if(typeof i<"u"&&typeof c[i]>"u"){var S=["Could not find a path from ",o," to ",i,"."].join("");throw new Error(S)}return r},extract_shortest_path_from_predecessor_list:function(s,o){for(var i=[],r=o;r;)i.push(r),s[r],r=s[r];return i.reverse(),i},find_path:function(s,o,i){var r=n.single_source_shortest_paths(s,o,i);return n.extract_shortest_path_from_predecessor_list(r,i)},PriorityQueue:{make:function(s){var o=n.PriorityQueue,i={},r;s=s||{};for(r in o)o.hasOwnProperty(r)&&(i[r]=o[r]);return i.queue=[],i.sorter=s.sorter||o.default_sorter,i},default_sorter:function(s,o){return s.cost-o.cost},push:function(s,o){var i={value:s,cost:o};this.queue.push(i),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};t.exports=n})(dn);var wr=dn.exports;(function(t){const n=fe,s=hr,o=gr,i=vr,r=kr,c=ae,d=te,l=wr;function m(S){return unescape(encodeURIComponent(S)).length}function f(S,u,x){const N=[];let R;for(;(R=S.exec(x))!==null;)N.push({data:R[0],index:R.index,mode:u,length:R[0].length});return N}function g(S){const u=f(c.NUMERIC,n.NUMERIC,S),x=f(c.ALPHANUMERIC,n.ALPHANUMERIC,S);let N,R;return d.isKanjiModeEnabled()?(N=f(c.BYTE,n.BYTE,S),R=f(c.KANJI,n.KANJI,S)):(N=f(c.BYTE_KANJI,n.BYTE,S),R=[]),u.concat(x,N,R).sort(function(T,B){return T.index-B.index}).map(function(T){return{data:T.data,mode:T.mode,length:T.length}})}function h(S,u){switch(u){case n.NUMERIC:return s.getBitsLength(S);case n.ALPHANUMERIC:return o.getBitsLength(S);case n.KANJI:return r.getBitsLength(S);case n.BYTE:return i.getBitsLength(S)}}function k(S){return S.reduce(function(u,x){const N=u.length-1>=0?u[u.length-1]:null;return N&&N.mode===x.mode?(u[u.length-1].data+=x.data,u):(u.push(x),u)},[])}function v(S){const u=[];for(let x=0;x<S.length;x++){const N=S[x];switch(N.mode){case n.NUMERIC:u.push([N,{data:N.data,mode:n.ALPHANUMERIC,length:N.length},{data:N.data,mode:n.BYTE,length:N.length}]);break;case n.ALPHANUMERIC:u.push([N,{data:N.data,mode:n.BYTE,length:N.length}]);break;case n.KANJI:u.push([N,{data:N.data,mode:n.BYTE,length:m(N.data)}]);break;case n.BYTE:u.push([{data:N.data,mode:n.BYTE,length:m(N.data)}])}}return u}function y(S,u){const x={},N={start:{}};let R=["start"];for(let j=0;j<S.length;j++){const T=S[j],B=[];for(let H=0;H<T.length;H++){const J=T[H],U=""+j+H;B.push(U),x[U]={node:J,lastCount:0},N[U]={};for(let p=0;p<R.length;p++){const _=R[p];x[_]&&x[_].node.mode===J.mode?(N[_][U]=h(x[_].lastCount+J.length,J.mode)-h(x[_].lastCount,J.mode),x[_].lastCount+=J.length):(x[_]&&(x[_].lastCount=J.length),N[_][U]=h(J.length,J.mode)+4+n.getCharCountIndicator(J.mode,u))}}R=B}for(let j=0;j<R.length;j++)N[R[j]].end=0;return{map:N,table:x}}function L(S,u){let x;const N=n.getBestModeForData(S);if(x=n.from(u,N),x!==n.BYTE&&x.bit<N.bit)throw new Error('"'+S+'" cannot be encoded with mode '+n.toString(x)+`.
 Suggested mode is: `+n.toString(N));switch(x===n.KANJI&&!d.isKanjiModeEnabled()&&(x=n.BYTE),x){case n.NUMERIC:return new s(S);case n.ALPHANUMERIC:return new o(S);case n.KANJI:return new r(S);case n.BYTE:return new i(S)}}t.fromArray=function(u){return u.reduce(function(x,N){return typeof N=="string"?x.push(L(N,null)):N.data&&x.push(L(N.data,N.mode)),x},[])},t.fromString=function(u,x){const N=g(u,d.isKanjiModeEnabled()),R=v(N),j=y(R,x),T=l.find_path(j.map,"start","end"),B=[];for(let H=1;H<T.length-1;H++)B.push(j.table[T[H]].node);return t.fromArray(k(B))},t.rawSplit=function(u){return t.fromArray(g(u,d.isKanjiModeEnabled()))}})(cn);const nt=te,lt=Xe,Nr=sr,Sr=or,$r=Xt,Er=en,ft=tn,gt=et,Rr=ar,Je=sn,jr=an,Tr=fe,ct=cn;function Cr(t,n){const s=t.size,o=Er.getPositions(n);for(let i=0;i<o.length;i++){const r=o[i][0],c=o[i][1];for(let d=-1;d<=7;d++)if(!(r+d<=-1||s<=r+d))for(let l=-1;l<=7;l++)c+l<=-1||s<=c+l||(d>=0&&d<=6&&(l===0||l===6)||l>=0&&l<=6&&(d===0||d===6)||d>=2&&d<=4&&l>=2&&l<=4?t.set(r+d,c+l,!0,!0):t.set(r+d,c+l,!1,!0))}}function Ar(t){const n=t.size;for(let s=8;s<n-8;s++){const o=s%2===0;t.set(s,6,o,!0),t.set(6,s,o,!0)}}function Pr(t,n){const s=$r.getPositions(n);for(let o=0;o<s.length;o++){const i=s[o][0],r=s[o][1];for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)c===-2||c===2||d===-2||d===2||c===0&&d===0?t.set(i+c,r+d,!0,!0):t.set(i+c,r+d,!1,!0)}}function Ir(t,n){const s=t.size,o=Je.getEncodedBits(n);let i,r,c;for(let d=0;d<18;d++)i=Math.floor(d/3),r=d%3+s-8-3,c=(o>>d&1)===1,t.set(i,r,c,!0),t.set(r,i,c,!0)}function dt(t,n,s){const o=t.size,i=jr.getEncodedBits(n,s);let r,c;for(r=0;r<15;r++)c=(i>>r&1)===1,r<6?t.set(r,8,c,!0):r<8?t.set(r+1,8,c,!0):t.set(o-15+r,8,c,!0),r<8?t.set(8,o-r-1,c,!0):r<9?t.set(8,15-r-1+1,c,!0):t.set(8,15-r-1,c,!0);t.set(o-8,8,1,!0)}function Or(t,n){const s=t.size;let o=-1,i=s-1,r=7,c=0;for(let d=s-1;d>0;d-=2)for(d===6&&d--;;){for(let l=0;l<2;l++)if(!t.isReserved(i,d-l)){let m=!1;c<n.length&&(m=(n[c]>>>r&1)===1),t.set(i,d-l,m),r--,r===-1&&(c++,r=7)}if(i+=o,i<0||s<=i){i-=o,o=-o;break}}}function Fr(t,n,s){const o=new Nr;s.forEach(function(l){o.put(l.mode.bit,4),o.put(l.getLength(),Tr.getCharCountIndicator(l.mode,t)),l.write(o)});const i=nt.getSymbolTotalCodewords(t),r=gt.getTotalCodewordsCount(t,n),c=(i-r)*8;for(o.getLengthInBits()+4<=c&&o.put(0,4);o.getLengthInBits()%8!==0;)o.putBit(0);const d=(c-o.getLengthInBits())/8;for(let l=0;l<d;l++)o.put(l%2?17:236,8);return Dr(o,t,n)}function Dr(t,n,s){const o=nt.getSymbolTotalCodewords(n),i=gt.getTotalCodewordsCount(n,s),r=o-i,c=gt.getBlocksCount(n,s),d=o%c,l=c-d,m=Math.floor(o/c),f=Math.floor(r/c),g=f+1,h=m-f,k=new Rr(h);let v=0;const y=new Array(c),L=new Array(c);let S=0;const u=new Uint8Array(t.buffer);for(let T=0;T<c;T++){const B=T<l?f:g;y[T]=u.slice(v,v+B),L[T]=k.encode(y[T]),v+=B,S=Math.max(S,B)}const x=new Uint8Array(o);let N=0,R,j;for(R=0;R<S;R++)for(j=0;j<c;j++)R<y[j].length&&(x[N++]=y[j][R]);for(R=0;R<h;R++)for(j=0;j<c;j++)x[N++]=L[j][R];return x}function Lr(t,n,s,o){let i;if(Array.isArray(t))i=ct.fromArray(t);else if(typeof t=="string"){let m=n;if(!m){const f=ct.rawSplit(t);m=Je.getBestVersionForData(f,s)}i=ct.fromString(t,m||40)}else throw new Error("Invalid data");const r=Je.getBestVersionForData(i,s);if(!r)throw new Error("The amount of data is too big to be stored in a QR Code");if(!n)n=r;else if(n<r)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+r+`.
`);const c=Fr(n,s,i),d=nt.getSymbolSize(n),l=new Sr(d);return Cr(l,n),Ar(l),Pr(l,n),dt(l,s,0),n>=7&&Ir(l,n),Or(l,c),isNaN(o)&&(o=ft.getBestMask(l,dt.bind(null,l,s))),ft.applyMask(o,l),dt(l,s,o),{modules:l,version:n,errorCorrectionLevel:s,maskPattern:o,segments:i}}Zt.create=function(n,s){if(typeof n>"u"||n==="")throw new Error("No input text");let o=lt.M,i,r;return typeof s<"u"&&(o=lt.from(s.errorCorrectionLevel,lt.M),i=Je.from(s.version),r=ft.from(s.maskPattern),s.toSJISFunc&&nt.setToSJISFunction(s.toSJISFunc)),Lr(n,i,o,r)};var pn={},St={};(function(t){function n(s){if(typeof s=="number"&&(s=s.toString()),typeof s!="string")throw new Error("Color should be defined as hex string");let o=s.slice().replace("#","").split("");if(o.length<3||o.length===5||o.length>8)throw new Error("Invalid hex color: "+s);(o.length===3||o.length===4)&&(o=Array.prototype.concat.apply([],o.map(function(r){return[r,r]}))),o.length===6&&o.push("F","F");const i=parseInt(o.join(""),16);return{r:i>>24&255,g:i>>16&255,b:i>>8&255,a:i&255,hex:"#"+o.slice(0,6).join("")}}t.getOptions=function(o){o||(o={}),o.color||(o.color={});const i=typeof o.margin>"u"||o.margin===null||o.margin<0?4:o.margin,r=o.width&&o.width>=21?o.width:void 0,c=o.scale||4;return{width:r,scale:r?4:c,margin:i,color:{dark:n(o.color.dark||"#000000ff"),light:n(o.color.light||"#ffffffff")},type:o.type,rendererOpts:o.rendererOpts||{}}},t.getScale=function(o,i){return i.width&&i.width>=o+i.margin*2?i.width/(o+i.margin*2):i.scale},t.getImageWidth=function(o,i){const r=t.getScale(o,i);return Math.floor((o+i.margin*2)*r)},t.qrToImageData=function(o,i,r){const c=i.modules.size,d=i.modules.data,l=t.getScale(c,r),m=Math.floor((c+r.margin*2)*l),f=r.margin*l,g=[r.color.light,r.color.dark];for(let h=0;h<m;h++)for(let k=0;k<m;k++){let v=(h*m+k)*4,y=r.color.light;if(h>=f&&k>=f&&h<m-f&&k<m-f){const L=Math.floor((h-f)/l),S=Math.floor((k-f)/l);y=g[d[L*c+S]?1:0]}o[v++]=y.r,o[v++]=y.g,o[v++]=y.b,o[v]=y.a}}})(St);(function(t){const n=St;function s(i,r,c){i.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=c,r.width=c,r.style.height=c+"px",r.style.width=c+"px"}function o(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}t.render=function(r,c,d){let l=d,m=c;typeof l>"u"&&(!c||!c.getContext)&&(l=c,c=void 0),c||(m=o()),l=n.getOptions(l);const f=n.getImageWidth(r.modules.size,l),g=m.getContext("2d"),h=g.createImageData(f,f);return n.qrToImageData(h.data,r,l),s(g,m,f),g.putImageData(h,0,0),m},t.renderToDataURL=function(r,c,d){let l=d;typeof l>"u"&&(!c||!c.getContext)&&(l=c,c=void 0),l||(l={});const m=t.render(r,c,l),f=l.type||"image/png",g=l.rendererOpts||{};return m.toDataURL(f,g.quality)}})(pn);var un={};const Ur=St;function Lt(t,n){const s=t.a/255,o=n+'="'+t.hex+'"';return s<1?o+" "+n+'-opacity="'+s.toFixed(2).slice(1)+'"':o}function pt(t,n,s){let o=t+n;return typeof s<"u"&&(o+=" "+s),o}function Mr(t,n,s){let o="",i=0,r=!1,c=0;for(let d=0;d<t.length;d++){const l=Math.floor(d%n),m=Math.floor(d/n);!l&&!r&&(r=!0),t[d]?(c++,d>0&&l>0&&t[d-1]||(o+=r?pt("M",l+s,.5+m+s):pt("m",i,0),i=0,r=!1),l+1<n&&t[d+1]||(o+=pt("h",c),c=0)):i++}return o}un.render=function(n,s,o){const i=Ur.getOptions(s),r=n.modules.size,c=n.modules.data,d=r+i.margin*2,l=i.color.light.a?"<path "+Lt(i.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",m="<path "+Lt(i.color.dark,"stroke")+' d="'+Mr(c,r,i.margin)+'"/>',f='viewBox="0 0 '+d+" "+d+'"',h='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+f+' shape-rendering="crispEdges">'+l+m+`</svg>
`;return typeof o=="function"&&o(null,h),h};const Br=nr,xt=Zt,_n=pn,Wr=un;function $t(t,n,s,o,i){const r=[].slice.call(arguments,1),c=r.length,d=typeof r[c-1]=="function";if(!d&&!Br())throw new Error("Callback required as last argument");if(d){if(c<2)throw new Error("Too few arguments provided");c===2?(i=s,s=n,n=o=void 0):c===3&&(n.getContext&&typeof i>"u"?(i=o,o=void 0):(i=o,o=s,s=n,n=void 0))}else{if(c<1)throw new Error("Too few arguments provided");return c===1?(s=n,n=o=void 0):c===2&&!n.getContext&&(o=s,s=n,n=void 0),new Promise(function(l,m){try{const f=xt.create(s,o);l(t(f,n,o))}catch(f){m(f)}})}try{const l=xt.create(s,o);i(null,t(l,n,o))}catch(l){i(l)}}Ae.create=xt.create;Ae.toCanvas=$t.bind(null,_n.render);Ae.toDataURL=$t.bind(null,_n.renderToDataURL);Ae.toString=$t.bind(null,function(t,n,s){return Wr.render(t,s)});async function Ut(t){const{data:n,error:s}=await C.from("desktop_devices").select("id, kind, status, device_name, enrolled_at").eq("id",t).maybeSingle();if(s)throw new Error(`Phone device evidence could not be verified: ${s.message}`);if(!n)return{ready:!1,reason:"Phone device receipt is not available yet."};if(n.kind!=="mobile_approver"||n.status!=="active")return{ready:!1,reason:"Phone enrollment is not active yet."};const{data:o,error:i}=await C.from("mobile_push_subscriptions").select("id, device_id, last_seen_at, last_error, revoked_at").eq("device_id",t).is("revoked_at",null).order("last_seen_at",{ascending:!1}).limit(1).maybeSingle();if(i)throw new Error(`Phone push evidence could not be verified: ${i.message}`);return o?o.device_id!==t||o.revoked_at||o.last_error?{ready:!1,reason:o.last_error?`Phone push receipt reports an error: ${o.last_error}`:"Phone push receipt did not match the active device."}:{ready:!0,phone:{device_name:n.device_name??"Phone",enrolled_at:n.enrolled_at??null,push_last_seen_at:o.last_seen_at??null}}:{ready:!1,reason:"Phone device is active, but an active push subscription is not verified yet."}}function Gr({onEnrolled:t}){const{toast:n}=Ce(),[s,o]=w.useState("My phone"),[i,r]=w.useState(!1),[c,d]=w.useState(!1),[l,m]=w.useState(null),[f,g]=w.useState(null),[h,k]=w.useState(null),[v,y]=w.useState(null),[L,S]=w.useState(null),[u,x]=w.useState(null),[N,R]=w.useState(null),j=U=>{R(U),m(null),g(null),k(null),y(null),n({title:"Phone approver verified ✅",description:`${U.device_name} has an active device and push receipt.`}),t==null||t()},T=async()=>{var U;r(!0),y(null),k(null);try{const{data:p,error:_}=await C.functions.invoke("desktop-enroll-start",{body:{device_name:s.trim()||"My phone",kind:"mobile_approver"}});if(_)throw _;const E=p;if(!(E!=null&&E.ok)||!((U=E.device)!=null&&U.id))throw new Error((E==null?void 0:E.error)||"Phone enrollment returned no durable device receipt.");const I=E.device;if(g(I.id),E.already_enrolled){const M=await Ut(I.id);if(M.ready&&M.phone){j(M.phone);return}R(null),k(M.reason??"Existing phone found; waiting for verification."),n({title:"Existing phone found",description:"Verifying its active push receipt before marking it ready."});return}if(!I.enrollment_code||!I.enrollment_code_expires_at)throw new Error("Enrollment response did not include a verified QR/code receipt.");R(null),m({id:I.id,enrollment_code:I.enrollment_code,enrollment_code_expires_at:I.enrollment_code_expires_at}),E.reused_pending&&n({title:"Using existing phone QR",description:"A valid pending phone enrollment receipt was re-used."})}catch(p){const _=String((p==null?void 0:p.message)??p);y(_),n({title:"Couldn't create phone code",description:_,variant:"destructive"})}finally{r(!1)}},B=async()=>{var U;if(confirm("Revoke your existing phone enrollments and push subscriptions, then generate a fresh QR?")){d(!0),y(null),k(null);try{const{data:p,error:_}=await C.auth.getUser();if(_)throw new Error(`Could not verify signed-in owner: ${_.message}`);const E=(U=p.user)==null?void 0:U.id;if(!E)throw new Error("Not signed in");const I=new Date().toISOString(),{error:M}=await C.from("mobile_push_subscriptions").update({revoked_at:I}).eq("user_id",E).is("revoked_at",null);if(M)throw M;const{error:Z}=await C.from("desktop_devices").update({status:"revoked",revoked_at:I}).eq("user_id",E).eq("kind","mobile_approver").neq("status","revoked");if(Z)throw Z;const[re,Y]=await Promise.all([C.from("mobile_push_subscriptions").select("id",{count:"exact",head:!0}).eq("user_id",E).is("revoked_at",null),C.from("desktop_devices").select("id",{count:"exact",head:!0}).eq("user_id",E).eq("kind","mobile_approver").neq("status","revoked")]);if(re.error)throw new Error(`Push revocation could not be re-verified: ${re.error.message}`);if(Y.error)throw new Error(`Device revocation could not be re-verified: ${Y.error.message}`);if((re.count??0)!==0||(Y.count??0)!==0)throw new Error("Phone reset could not be re-verified; an active device or push receipt remains.");n({title:"Phone reset verified",description:"Old device and push receipts are revoked. Generating a fresh QR…"}),m(null),R(null),g(null),await T()}catch(p){const _=String((p==null?void 0:p.message)??p);y(_),n({title:"Reset failed",description:_,variant:"destructive"})}finally{d(!1)}}};w.useEffect(()=>{if(!l){S(null),x(null);return}const U=`${window.location.origin}/mobile-enroll?code=${l.enrollment_code}`;x(null),Ae.toDataURL(U,{width:220,margin:1}).then(p=>{S(p),x(null)}).catch(p=>{S(null),x(String((p==null?void 0:p.message)??"QR generation failed. Use the link or code instead."))})},[l]),w.useEffect(()=>{if(!f)return;let U=!1;const p=async()=>{try{const E=await Ut(f);if(U)return;y(null),E.ready&&E.phone?j(E.phone):k(E.reason??"Phone enrollment is still being verified.")}catch(E){if(U)return;y(String((E==null?void 0:E.message)??E))}},_=setInterval(p,3e3);return p(),()=>{U=!0,clearInterval(_)}},[f]);const H=async(U,p)=>{try{return await navigator.clipboard.writeText(U),n({title:`${p} copied`}),!0}catch{return n({title:"Copy failed",description:"Copy manually instead.",variant:"destructive"}),!1}},J=l?`${window.location.origin}/mobile-enroll?code=${l.enrollment_code}`:null;return e.jsxs(W,{className:"p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-medium",children:[e.jsx(Jt,{className:"h-4 w-4"})," Enroll a phone (approver)"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Turn your phone into a remote approver. The platform marks it ready only after both the mobile-approver device and an active push subscription are re-verified. No app install — your phone's browser handles it."}),(v||h)&&!N&&e.jsx("div",{className:"rounded border border-amber-500/40 bg-amber-500/5 p-3 text-xs",children:e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(ie,{className:"h-4 w-4 mt-0.5 text-amber-600 shrink-0"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium",children:"Phone readiness not verified yet"}),e.jsx("div",{className:"text-muted-foreground mt-1",children:v??h})]})]})}),N&&e.jsxs("div",{className:"rounded border border-green-500/40 bg-green-500/10 p-3 text-sm",children:["✅ ",e.jsx("strong",{children:N.device_name})," has a verified mobile-approver device and active push receipt",N.enrolled_at?e.jsxs(e.Fragment,{children:[" from ",new Date(N.enrolled_at).toLocaleString()]}):null,".",e.jsxs("div",{className:"mt-1 text-xs text-muted-foreground",children:["Push subscription verified",N.push_last_seen_at?`; last seen ${new Date(N.push_last_seen_at).toLocaleString()}`:"","."]})]}),!l&&!N&&e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex flex-col sm:flex-row gap-2",children:[e.jsx(ne,{value:s,onChange:U=>o(U.target.value),placeholder:"My iPhone"}),e.jsx($,{onClick:T,disabled:i||c,children:i?"Creating…":f?"Recheck / generate QR":"Generate phone QR"})]}),e.jsxs($,{variant:"outline",size:"sm",className:"w-full",onClick:B,disabled:i||c,children:[e.jsx(oe,{className:`h-3 w-3 mr-2 ${c?"animate-spin":""}`}),c?"Resetting…":"Reset & re-enroll phone (revoke old push + device)"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Use this if push stopped arriving, you switched phones, or you re-installed the Home Screen app."})]}),l&&e.jsxs("div",{className:"grid sm:grid-cols-[220px_1fr] gap-4 items-start",children:[e.jsx("div",{className:"flex justify-center",children:L?e.jsx("img",{src:L,alt:"Scan to enroll phone",className:"rounded border",width:220,height:220}):u?e.jsx("div",{className:"w-[220px] min-h-[140px] grid place-items-center text-xs text-destructive border rounded p-4 text-center",children:"QR unavailable. Use the enrollment link or code."}):e.jsx("div",{className:"w-[220px] h-[220px] grid place-items-center text-xs text-muted-foreground border rounded",children:"Generating QR…"})}),e.jsxs("div",{className:"space-y-2 text-sm",children:[u&&e.jsxs("p",{className:"text-xs text-destructive",children:["QR error: ",u]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-muted-foreground",children:"Scan with your phone's camera, or open this link on the phone:"}),e.jsxs("div",{className:"mt-1 flex items-center gap-2",children:[e.jsx("code",{className:"text-xs bg-muted rounded px-2 py-1 truncate flex-1",children:J}),e.jsx($,{size:"sm",variant:"outline",onClick:()=>J&&void H(J,"Link"),children:e.jsx(he,{className:"h-3 w-3"})})]})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs text-muted-foreground",children:"Or type this code manually:"}),e.jsxs("div",{className:"mt-1 flex items-center gap-2",children:[e.jsx("code",{className:"font-mono tracking-widest text-lg bg-background border rounded px-2 py-1",children:l.enrollment_code}),e.jsx($,{size:"sm",variant:"outline",onClick:()=>void H(l.enrollment_code,"Code"),children:e.jsx(he,{className:"h-3 w-3"})})]})]}),e.jsxs($,{className:"w-full",onClick:async()=>{!l||!await H(l.enrollment_code,"Code")||window.open("/mobile-enroll","_blank","noopener")},children:[e.jsx(_e,{className:"h-4 w-4 mr-2"}),"Copy code & open enroll page"]}),e.jsxs("p",{className:"text-xs text-muted-foreground",children:["Expires ",new Date(l.enrollment_code_expires_at).toLocaleTimeString(),". iPhone users: add the site to your Home Screen first (Safari → Share → Add to Home Screen), then open this link from the new icon — Safari only delivers push notifications to home-screen apps."]}),e.jsxs($,{size:"sm",variant:"ghost",onClick:()=>{m(null),g(null),k(null)},children:[e.jsx(oe,{className:"h-3 w-3 mr-1"})," New code"]})]})]})]})}const qr='# Unk Desktop Companion (Phase 3)\n\nSingle-file Python companion that runs on your Windows PC, pairs with the JFLI\nplatform via a one-time enrollment code, and executes **only** approved\ndesktop actions filed through the Change Gate.\n\n## Install\n\n```powershell\npython -m pip install requests pillow keyring playwright\npython -m playwright install chromium\n```\n\n`pillow` is only needed for `capture_screenshot`. `playwright` is required for\nbrowser-based Facebook Page publishing. `keyring` stores credentials\nin Windows Credential Manager instead of a 0600 file under\n`%USERPROFILE%\\.unk-companion\\`.\n\n## First run (enrollment)\n\n1. On the platform: open **/grant-engine/desktop-command** → *Generate\n   enrollment code*. Code is valid 15 minutes, one use.\n2. On the PC:\n\n   ```powershell\n   python .\\unk_companion.py\n   ```\n\n   Paste the 8-character code when prompted.\n\nIf the window closes after you press Enter, run it from an already-open\nPowerShell window instead:\n\n```powershell\ncd $env:USERPROFILE\\Downloads\npython .\\unk_companion.py --enroll\n```\n\nThe companion also writes the exact error to\n`%USERPROFILE%\\.unk-companion\\companion.log` and now pauses before closing on\nstartup/enrollment errors.\n\nIf Facebook publishing reports `playwright_not_installed`, run `setup_unk.ps1`\nagain or use **Update & Restart** from Desktop Command. Newer builds also try a\nlocal Playwright/Chromium repair before failing a publish job.\n\n## Normal run\n\n```powershell\npython .\\unk_companion.py            # heartbeat loop, polls every 15s\npython .\\unk_companion.py --status   # one-shot heartbeat, print JSON, exit\npython .\\unk_companion.py --enroll   # force re-enrollment\n```\n\n## Permission profile (edit at top of `unk_companion.py`)\n\n| Knob | Default |\n| --- | --- |\n| `ALLOWED_ROOTS` | `~/Documents/JFLI`, `~/Documents/Bot-Fresh`, `~/Documents/Grants`, `~/Documents/BAMA`, `~/Downloads/Unk`, `~/.unk-companion` |\n| `ALLOWED_EXECUTABLES` | `python`, `python.exe`, `pythonw.exe`, `Bot-Fresh.py`, `notepad.exe` |\n| `URL_ALLOWLIST` | TradingView, Coinbase, Google Drive/Docs/Calendar/Mail/Meet, BAMA, JFLI, Facebook/Meta Page publishing surfaces, Grants.gov, Submittable, Instrumentl, Kauffman, MO Humanities, lovable.app/dev |\n| `URL_HARD_BLOCKLIST_SUBSTRINGS` | IRS, EFTPS, SAM.gov, major banks (Chase/WF/BofA/USBank), brokerages (Fidelity/Schwab/Vanguard/E\\*Trade/Robinhood/TD/IB), payroll (Gusto/ADP/Paychex), QuickBooks Online, Stripe dashboard |\n| `OPEN_FILE_DENY_EXT` | `.exe .bat .cmd .com .scr .pif .msi .msp .ps1 .psm1 .vbs .vbe .js .wsf .jar .reg .lnk` |\n| `POLL_SECONDS` | 15 |\n\nAnything outside these is refused at the companion, regardless of what the\nserver sent. Hard-block wins over allow-list.\n\n## Supported capabilities\n\n### Tier 1 — read + narrow write\n| capability | payload | risk |\n| --- | --- | --- |\n| `capture_screenshot` | — | low |\n| `read_file` | `{path, max_bytes?}` | low |\n| `write_file` | `{path, content}` | medium |\n| `launch_process` | `{executable, args[], cwd?}` | medium |\n| `run_check` | `{executable, args[]}` | low |\n\n### Tier 2 — open and show\n| capability | payload | risk |\n| --- | --- | --- |\n| `open_url` | `{url}` (must match `URL_ALLOWLIST`, never `URL_HARD_BLOCKLIST_SUBSTRINGS`) | low |\n| `connector_escort` | `{provider?, account_email?, url?, checklist?}` opens Lovable and copies the connector checklist; OAuth consent stays human-only | low |\n| `open_file` | `{path}` (path allow-list + extension deny-list) | low |\n| `reveal_in_explorer` | `{path}` | low |\n| `read_clipboard` | — | low |\n| `write_clipboard` | `{text}` (≤ 8000 chars) | low |\n\n### Tier 3 — paperwork (medium risk, approval required for write ops)\n| capability | payload | risk |\n| --- | --- | --- |\n| `append_to_file` | `{path, content}` append-only, ≤ 1 MB per call | medium |\n| `download_url_to_folder` | `{url, folder?, filename?}` ≤ 25 MB | medium |\n\n### Tier 3 — Meta / Facebook publishing\n| capability | payload | risk |\n| --- | --- | --- |\n| `browser_publish_facebook` | `{job_id, page_slug, message, image_url?, video_url?}` | medium |\n\n### Tier 3 — cloud (runs server-side, no companion needed)\nThese do **not** run inside the companion. They dispatch through\n`supabase/functions/cloud-action-dispatch/index.ts` and the platform\'s\nconnected Google / Microsoft connector accounts.\n\n| capability | payload | risk |\n| --- | --- | --- |\n| `calendar_create_event` | `{summary, start, end, description?, location?, attendees?, calendar_id?}` | medium |\n| `email_draft` | `{provider: "google"\\|"outlook", to, subject, body, cc?, bcc?}` | medium |\n\n### Tier 4 / Tier 5 — not implemented\nSend-for-real email, form submission, file delete/move, anything banking /\nbrokerage / IRS / payroll. Human-only by design.\n\nUnknown capabilities return `{ok:false, error:"unsupported_capability"}` — they\nnever execute.\n\n## Run as a self-healing background service\n\nRun `setup_unk.ps1` once from the extracted folder. It installs:\n\n- `UnkSupervisor` — the local watchdog that owns `unk_companion.py`.\n- `UnkSupervisorKeepAlive` — a second scheduled task that runs every 5 minutes and restarts/recreates `UnkSupervisor` if Windows stops it or its liveness marker goes stale.\n- A Startup-folder fallback that runs the same keepalive script after sign-in.\n- If you use **Run installer as admin**, `UnkSupervisorBootKeepAlive` is also added at Windows startup to repair/start the supervisor as early as Windows allows.\n\nDo **not** point Task Scheduler directly at `unk_companion.py`; the supervisor must be the single owner. Logs go to `%USERPROFILE%\\.unk-companion\\supervisor.log`, `companion.log`, and `keepalive.log`.\n\n## Infrastructure Recovery (Ground Zero doctrine)\n\nThe platform now recognizes four *classes* of failure. Each has its own recovery path:\n\n| Class     | Recovery path                                                                                     |\n| --------- | ------------------------------------------------------------------------------------------------- |\n| Software  | Supervisor restarts the process (`unk_supervisor.py`, backoff ladder).                            |\n| Browser   | Companion repairs Playwright/Chromium in place before failing a publish job.                      |\n| Power     | BIOS auto-power-on + supervisor auto-launch. Logged as `power_return` in `infrastructure_events`. |\n| Internet  | Companion keeps retrying; nothing to restart locally. Logged when connectivity returns.           |\n\nTo make **power recovery** work on Ground Zero (no human required):\n\n1. **BIOS / UEFI** → look for a setting named\n   *"Restore on AC Power Loss"*, *"AC Power Recovery"*, or\n   *"After Power Failure"* → set it to **Power On**.\n2. **Windows autostart** — `install_supervisor.ps1` registers the supervisor,\n   the keepalive task, the Startup fallback, and—when run as admin—the boot\n   keepalive task. The supervisor then launches `unk_companion.py`, which\n   unlocks the browser profile and resumes the autonomous sweep.\n3. On next boot the supervisor detects a short system uptime combined with a\n   stale liveness marker and posts a `power_return` event. The platform stores\n   it as a `power` failure class in `infrastructure_events` and shows it on\n   **/grant-engine/desktop-heartbeat**.\n\n**Strongly recommended:** a small UPS (battery backup) on the PC + router.\nEven a modest unit rides through storm blinks, prevents corrupted browser\nprofiles, and gives Windows time to shut down cleanly during longer outages.\n',Kr=`"""
Unk Desktop Companion (Phase 3)
================================
Single-file Windows companion that pairs with the JFLI platform and executes
APPROVED desktop actions inside a strict permission profile.

Lifecycle:
  1. First run with no stored credentials  -> prompts for enrollment code
     (generated from /grant-engine/desktop-command) and POSTs
     action=enroll_complete to the desktop-companion edge function.
  2. Receives a one-time device_key, stores it in Windows Credential Manager
     (falls back to a 0600 file on non-Windows).
  3. Loops forever: every POLL_SECONDS sends action=heartbeat with a status
     snapshot and receives pending_actions (already approved server-side).
    4. Executes each action through a whitelisted handler. NO arbitrary shell.
      NO action without a server-approved request row. Admin elevation is only
      allowed for pre-shipped maintenance scripts under the install directory.

Hard rules baked in (mirror the platform Change Gate):
  - Runs as the logged-in user, never SYSTEM / never elevated.
  - Only capabilities in CAPABILITY_HANDLERS are executable; everything else
    is reported back as 'unsupported_capability'.
  - File ops are confined to ALLOWED_ROOTS. Path traversal is rejected.
  - Process launches are confined to ALLOWED_EXECUTABLES (basename match).
  - URLs (open_url, download_url_to_folder) must match URL_ALLOWLIST and
    must NOT match URL_HARD_BLOCKLIST (banking / brokerage / IRS / payroll).
  - open_file rejects executable / script file types regardless of folder.
  - append_to_file is append-only, never overwrite/delete.
  - Results (stdout tail, exit code, screenshot path) are posted back via
    action=action_result so the Post-Test Review loop has evidence.

Usage:
    python unk_companion.py            # normal run
    python unk_companion.py --enroll   # force re-enrollment
    python unk_companion.py --status   # one-shot heartbeat, print result, exit

Dependencies (stdlib only by default):
    pip install requests pillow    # pillow only needed for screenshots
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import platform
import re
import socket
import subprocess
import sys
import tempfile
import threading
import time
import traceback
import urllib.parse
import uuid

# Stable per-process identity (generated once at import). Used by the
# persistence-repair-runner await_respawn phase to prove restart via a
# strictly-changed instance_id + boot_ts pair instead of a fuzzy pid+ts guess.
INSTANCE_ID = uuid.uuid4().hex
BOOT_TS = time.time()
COMPANION_VERSION = "phase71-device-vault-bridge"
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Callable
# --- Unk window policy: never flash a console window, never steal focus ---
try:
    from unk_window_policy import install_quiet_subprocess as _install_quiet_subprocess, browser_args as _win_browser_args
    _install_quiet_subprocess()
except Exception:  # policy module missing -> behave as before
    def _win_browser_args(base=None, **_kw):
        return list(base or [])


try:
    import requests
except Exception:
    print("Missing Python dependency: requests")
    print("Run this first, then start the companion again:")
    print("  python -m pip install requests pillow keyring")
    try:
        input("\\nPress Enter to close...")
    except Exception:
        pass
    raise SystemExit(1)

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

SUPABASE_PROJECT_REF = "kwbegsybeyyxfmavjswv"
SUPABASE_ANON_KEY = os.environ.get("SUPABASE_ANON_KEY", "").strip()
FUNCTIONS_BASE = f"https://{SUPABASE_PROJECT_REF}.supabase.co/functions/v1"
COMPANION_URL = f"{FUNCTIONS_BASE}/desktop-companion"

POLL_SECONDS = 15
HTTP_TIMEOUT = 30

HOME = Path.home()
COMPANION_DIR = HOME / ".unk-companion"
COMPANION_DIR.mkdir(exist_ok=True)
CRED_FILE = COMPANION_DIR / "device.json"
LOG_FILE = COMPANION_DIR / "companion.log"
SCREENSHOT_DIR = COMPANION_DIR / "screenshots"
SCREENSHOT_DIR.mkdir(exist_ok=True)
DOWNLOAD_DIR = HOME / "Downloads" / "Unk"
DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)
RUNNING_BUILD_FILE = COMPANION_DIR / "running_build.json"
BACKGROUND_WORKER_REGISTRY_FILE = COMPANION_DIR / "background_workers.json"

# Permission profile -- edit these to widen/narrow what Unk can touch.
# The companion's own install directory is included so read-only self-diagnosis
# (worker logs, supervisor log) is possible without a human opening the machine.
# Without it, "is the mirror worker actually running?" is unanswerable remotely.
ALLOWED_ROOTS = [
    HOME / "Documents" / "JFLI",
    HOME / "Documents" / "Bot-Fresh",
    HOME / "Documents" / "Grants",
    HOME / "Documents" / "BAMA",
    DOWNLOAD_DIR,
    COMPANION_DIR,
    Path(__file__).resolve().parent,
]

ALLOWED_EXECUTABLES = {
    "python.exe", "python", "pythonw.exe",
    "Bot-Fresh.py",       # launched via python
    "notepad.exe",
}

# --- Canonical trading-bot runtime -----------------------------------------
# The Coinbase Advanced bot runtime lives at the user-profile root and MUST
# keep the name Bot-Fresh.py. HOME itself is deliberately NOT an allowed root
# (far too broad); only this exact file, and its directory used as a working
# directory, are reachable. Nothing here touches strategy, thresholds,
# credentials, or the live-trading gate -- launch + read-only probe only.
BOT_FRESH_PATH = HOME / "Bot-Fresh.py"
BOT_FRESH_DIR = BOT_FRESH_PATH.parent
BOT_FRESH_LOG = BOT_FRESH_DIR / "bot-fresh.out.log"
ALLOWED_EXACT_FILES = {BOT_FRESH_PATH, BOT_FRESH_LOG}
ALLOWED_EXACT_CWDS = {BOT_FRESH_DIR}

# Tier-2 URL allow-list. Anything outside is refused at the companion.
URL_ALLOWLIST = {
    # Trading + market data
    "tradingview.com", "www.tradingview.com",
    "coinbase.com", "www.coinbase.com", "pro.coinbase.com",
    # JFLI / BAMA infrastructure
    "drive.google.com", "docs.google.com", "calendar.google.com",
    # Google Cloud console — service-account provisioning only. No billing,
    # no payment surfaces; Unk stops at any human-only gate.
    "console.cloud.google.com",
    "mail.google.com", "meet.google.com",
    "blackarchives.org", "www.blackarchives.org",
    "jfortitude.com", "www.jfortitude.com",
    "jfortitudelegacyinstitute.org", "www.jfortitudelegacyinstitute.org",
    # Meta/Facebook browser-assisted Page publishing. Personal profiles remain
    # human-only; Unk only opens authorized Page surfaces and never touches
    # passwords, 2FA, payments, banking, or identity checks.
    "facebook.com", "www.facebook.com", "business.facebook.com",
    "meta.com", "www.meta.com", "developers.facebook.com",
    # Funder / grant portals
    "grants.gov", "www.grants.gov",
    "ojp.gov", "www.ojp.gov", "bja.ojp.gov",
    "epa.gov", "www.epa.gov",
    "ded.mo.gov", "www.ded.mo.gov",
    "instrumentl.com", "www.instrumentl.com",
    "submittable.com", "www.submittable.com",
    "kauffman.org", "www.kauffman.org",
    "humanitiescouncil.org", "www.humanitiescouncil.org",
    "mohumanities.org", "www.mohumanities.org",
    # Lovable platform (so Unk can open his own dashboards)
    "lovable.app", "lovable.dev",
    # AI provider dashboards Unk is authorized to drive Jason to for API-key
    # creation. Unk NEVER touches the key value itself — Jason still copies from
    # OpenAI and pastes into the Lovable secret form. Unk just opens the tabs.
    "platform.openai.com",
    # LinkedIn profile build-out escort. Unk opens the authorized edit
    # surfaces for the approved identity and stages copy on the clipboard.
    # He never enters passwords, 2FA codes, or identity checks.
    "linkedin.com", "www.linkedin.com",
    # ChatGPT connector escort. Unk opens the connector settings surface so the
    # JFLI Grant Engine MCP connector can be removed and re-added after the
    # OAuth consent route shipped. No passwords, 2FA, or payment surfaces.
    "chatgpt.com", "chat.openai.com",
}

# Browser-compatible public-source headers. These contain no credentials and
# let official funder/CDN endpoints serve the same public files shown in a browser.
PUBLIC_DOWNLOAD_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) JFortitude-Unk/phase69",
    "Accept": "application/pdf,text/html,application/xhtml+xml,application/octet-stream;q=0.9,*/*;q=0.8",
}

# Hard block — Unk REFUSES these even if every other check would pass.
# Banking, brokerage, IRS, payroll. Human-only, full stop.
URL_HARD_BLOCKLIST_SUBSTRINGS = [
    "irs.gov", "eftps.gov", "sam.gov",
    "chase.com", "wellsfargo.com", "bankofamerica.com", "usbank.com",
    "fidelity.com", "schwab.com", "vanguard.com", "etrade.com", "robinhood.com",
    "tdameritrade.com", "interactivebrokers.com",
    "gusto.com", "adp.com", "paychex.com", "quickbooks.intuit.com",
    "stripe.com/login", "dashboard.stripe.com",
]

# File-type deny-list for open_file (executables / scripts / installers).
OPEN_FILE_DENY_EXT = {
    ".exe", ".bat", ".cmd", ".com", ".scr", ".pif",
    ".msi", ".msp", ".ps1", ".psm1", ".vbs", ".vbe", ".js", ".wsf",
    ".jar", ".reg", ".lnk",
}

CLIPBOARD_MAX_CHARS = 8_000
DOWNLOAD_MAX_BYTES = 25 * 1024 * 1024  # 25 MB cap
APPEND_MAX_BYTES = 1 * 1024 * 1024     # 1 MB per append call

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------

def log(msg: str) -> None:
    line = f"[{time.strftime('%Y-%m-%d %H:%M:%S')}] {msg}"
    print(line, flush=True)
    try:
        with LOG_FILE.open("a", encoding="utf-8") as f:
            f.write(line + "\\n")
    except Exception:
        pass

def pause_before_exit() -> None:
    try:
        if sys.stdin and sys.stdin.isatty():
            input("\\nPress Enter to close...")
    except Exception:
        pass

def fatal(message: str, code: int = 1) -> None:
    log(f"FATAL: {message}")
    pause_before_exit()
    raise SystemExit(code)

# ---------------------------------------------------------------------------
# Credential storage (Windows Credential Manager preferred, file fallback)
# ---------------------------------------------------------------------------

def _try_keyring_save(device_id: str, device_key: str) -> bool:
    try:
        import keyring  # type: ignore
        keyring.set_password("unk-companion", "device_id", device_id)
        keyring.set_password("unk-companion", "device_key", device_key)
        return True
    except Exception:
        return False

def _try_keyring_load() -> tuple[str, str] | None:
    try:
        import keyring  # type: ignore
        did = keyring.get_password("unk-companion", "device_id")
        dkey = keyring.get_password("unk-companion", "device_key")
        if did and dkey:
            return did, dkey
    except Exception:
        pass
    return None

def save_credentials(device_id: str, device_key: str) -> None:
    if _try_keyring_save(device_id, device_key):
        log("Saved device credentials to OS credential store.")
        CRED_FILE.write_text(json.dumps({"device_id": device_id, "stored": "keyring"}))
        return
    CRED_FILE.write_text(json.dumps({"device_id": device_id, "device_key": device_key}))
    try:
        os.chmod(CRED_FILE, 0o600)
    except Exception:
        pass
    log(f"Saved device credentials to {CRED_FILE} (keyring unavailable).")

def load_credentials() -> tuple[str, str] | None:
    kr = _try_keyring_load()
    if kr:
        return kr
    if not CRED_FILE.exists():
        return None
    try:
        data = json.loads(CRED_FILE.read_text())
        if "device_key" in data:
            return data["device_id"], data["device_key"]
    except Exception:
        return None
    return None

# ---------------------------------------------------------------------------
# Enrollment
# ---------------------------------------------------------------------------

def enroll_interactive() -> tuple[str, str]:
    print("=== Unk Desktop Companion :: Enrollment ===")
    print("1. Open /grant-engine/desktop-command on the platform.")
    print("2. Click 'Generate enrollment code'.")
    print("3. Paste the 8-character code below.\\n")
    code = (os.environ.get("UNK_ENROLL_CODE") or "").strip().upper()
    if code:
        print("Enrollment code: read from UNK_ENROLL_CODE")
    else:
        code = input("Enrollment code: ").strip().upper()
    if len(code) < 6:
        fatal("Code too short. Aborting.")

    payload = {
        "action": "enroll_complete",
        "enrollment_code": code,
        "hostname": socket.gethostname(),
        "os": f"{platform.system()} {platform.release()}",
    }
    r = requests.post(
        COMPANION_URL,
        headers={"apikey": SUPABASE_ANON_KEY, "Content-Type": "application/json"},
        json=payload,
        timeout=HTTP_TIMEOUT,
    )
    if r.status_code != 200:
        fatal(f"Enrollment failed: HTTP {r.status_code} :: {r.text}")
    data = r.json()
    device_id = data["device_id"]
    device_key = data["device_key"]
    save_credentials(device_id, device_key)
    log(f"Enrolled. device_id={device_id}")
    return device_id, device_key

# ---------------------------------------------------------------------------
# Safety helpers
# ---------------------------------------------------------------------------

def expand_path(p) -> Path:
    """Expand ~ and %VARS% before any allow-list decision. Previously a payload
    like "~/Documents/Bot-Fresh" was compared literally and always failed."""
    return Path(os.path.expandvars(str(p))).expanduser()


def path_is_allowed(p: Path) -> bool:
    try:
        rp = expand_path(p).resolve()
    except Exception:
        return False
    for exact in ALLOWED_EXACT_FILES:
        try:
            if rp == exact.resolve():
                return True
        except Exception:
            continue
    return any(str(rp).startswith(str(root.resolve())) for root in ALLOWED_ROOTS)


def cwd_is_allowed(p: Path) -> bool:
    """Working directories: allow-listed roots plus the exact canonical bot dir."""
    try:
        rp = expand_path(p).resolve()
    except Exception:
        return False
    for exact in ALLOWED_EXACT_CWDS:
        try:
            if rp == exact.resolve():
                return True
        except Exception:
            continue
    return path_is_allowed(rp)


def _running_processes_matching(needle: str) -> list[dict]:
    """Real process identity, no guessing. Windows uses CIM; POSIX uses ps."""
    out: list[dict] = []
    try:
        if os.name == "nt":
            ps_cmd = (
                "Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like "
                f"'*{needle}*' " + "} | Select-Object ProcessId,CommandLine,CreationDate "
                "| ConvertTo-Json -Compress"
            )
            r = subprocess.run(
                ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", ps_cmd],
                capture_output=True, text=True, timeout=60,
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            )
            raw = (r.stdout or "").strip()
            if raw:
                data = json.loads(raw)
                if isinstance(data, dict):
                    data = [data]
                for d in data or []:
                    cl = str(d.get("CommandLine") or "")
                    if "Get-CimInstance" in cl:
                        continue  # our own probe
                    try:
                        pid = int(d.get("ProcessId"))
                    except Exception:
                        continue
                    out.append({"pid": pid, "cmdline": cl,
                                "started_at": str(d.get("CreationDate") or "")})
        else:
            r = subprocess.run(["ps", "-eo", "pid=,args="],
                               capture_output=True, text=True, timeout=30)
            for line in (r.stdout or "").splitlines():
                line = line.strip()
                if needle.lower() in line.lower() and " -eo " not in line:
                    pid_s, _, args = line.partition(" ")
                    try:
                        out.append({"pid": int(pid_s), "cmdline": args.strip()})
                    except Exception:
                        continue
    except Exception as e:
        return [{"pid": None, "cmdline": "", "probe_error": str(e)}]
    return out


_BOT_CMD_RE = re.compile(r"python[a-z0-9._-]*(\\.exe)?[\\"'\\s].*Bot-Fresh\\.py", re.I)


def bot_fresh_processes() -> list[dict]:
    """Only real \`python ... Bot-Fresh.py\` runtimes. Excludes this companion,
    inline \`-c\` probes, and anything that merely mentions the filename."""
    me = os.getpid()
    out = []
    for p in _running_processes_matching("Bot-Fresh.py"):
        pid, cmd = p.get("pid"), str(p.get("cmdline") or "")
        if not pid or pid == me:
            continue
        if " -c " in cmd or cmd.strip().endswith(" -c"):
            continue
        if not _BOT_CMD_RE.search(cmd):
            continue
        out.append(p)
    return out


def bot_fresh_paper_mode() -> dict:
    """READ-ONLY confirmation that paper/dry-run is still the active mode.
    Never edits the file, never changes strategy or the live gate."""
    try:
        text = BOT_FRESH_PATH.read_text(encoding="utf-8", errors="ignore")
    except Exception as e:
        return {"readable": False, "error": str(e), "path": str(BOT_FRESH_PATH)}
    lines = []
    for raw in text.splitlines():
        s = raw.strip()
        if re.match(r"^(DRY_RUN|PAPER[A-Z_]*|LIVE[A-Z_]*|SIMULAT[A-Z_]*|TRADING_MODE|MODE)\\s*=", s, re.I):
            lines.append(s[:200])
        if len(lines) >= 25:
            break
    live_on = any(re.match(r"^(LIVE[A-Z_]*|ENABLE_LIVE[A-Z_]*)\\s*=\\s*(True|1)\\b", l, re.I) for l in lines)
    dry_on = any(re.match(r"^(DRY_RUN|PAPER[A-Z_]*|SIMULAT[A-Z_]*)\\s*=\\s*(True|1)\\b", l, re.I) for l in lines)
    return {"readable": True, "path": str(BOT_FRESH_PATH), "mode_lines": lines,
            "dry_run_flag_true": dry_on, "live_flag_true": live_on}


def bot_fresh_log_evidence(tail_bytes: int = 4000) -> dict:
    try:
        if not BOT_FRESH_LOG.exists():
            return {"exists": False, "path": str(BOT_FRESH_LOG)}
        st = BOT_FRESH_LOG.stat()
        with BOT_FRESH_LOG.open("rb") as f:
            if st.st_size > tail_bytes:
                f.seek(-tail_bytes, os.SEEK_END)
            tail = f.read().decode("utf-8", errors="ignore")
        return {"exists": True, "path": str(BOT_FRESH_LOG), "size_bytes": st.st_size,
                "modified_at": datetime.fromtimestamp(st.st_mtime, timezone.utc).isoformat(),
                "age_seconds": int(time.time() - st.st_mtime), "tail": tail}
    except Exception as e:
        return {"exists": None, "error": str(e), "path": str(BOT_FRESH_LOG)}


def bot_fresh_snapshot() -> dict:
    procs = bot_fresh_processes()
    return {
        "runtime_path": str(BOT_FRESH_PATH),
        "runtime_exists": BOT_FRESH_PATH.exists(),
        "running": bool(procs),
        "pids": [p["pid"] for p in procs],
        "processes": procs,
        "log": bot_fresh_log_evidence(),
        "paper_mode": bot_fresh_paper_mode(),
        "checked_at": datetime.now(timezone.utc).isoformat(),
    }

def executable_is_allowed(exe: str) -> bool:
    return Path(exe).name in ALLOWED_EXECUTABLES

def url_is_allowed(url: str) -> tuple[bool, str]:
    """Returns (allowed, reason). Hard block wins over allow-list."""
    if not url or not isinstance(url, str):
        return False, "empty_url"
    try:
        parsed = urllib.parse.urlparse(url)
    except Exception:
        return False, "url_parse_failed"
    if parsed.scheme not in ("http", "https"):
        return False, f"scheme_not_allowed:{parsed.scheme}"
    host = (parsed.hostname or "").lower()
    if not host:
        return False, "no_host"
    full = url.lower()
    for blocked in URL_HARD_BLOCKLIST_SUBSTRINGS:
        if blocked in full:
            return False, f"hard_blocked:{blocked}"
    # Allow if host or any parent domain is in the allow-list.
    parts = host.split(".")
    for i in range(len(parts) - 1):
        candidate = ".".join(parts[i:])
        if candidate in URL_ALLOWLIST:
            return True, "ok"
    if host in URL_ALLOWLIST:
        return True, "ok"
    return False, f"host_not_in_allowlist:{host}"

def file_open_ext_allowed(p: Path) -> bool:
    return p.suffix.lower() not in OPEN_FILE_DENY_EXT

# ---------------------------------------------------------------------------
# Capability handlers
# Each returns a dict appended to the action result.
# ---------------------------------------------------------------------------

@dataclass
class ActionContext:
    action_id: str
    capability: str
    action_type: str
    payload: dict[str, Any]
    created_at: str | None = None

def cap_capture_screenshot(ctx: ActionContext) -> dict:
    try:
        from PIL import ImageGrab  # type: ignore
    except Exception:
        return {"ok": False, "error": "pillow_not_installed"}
    out = SCREENSHOT_DIR / f"{ctx.action_id}.png"
    img = ImageGrab.grab()
    img.save(out, format="PNG")
    return {"ok": True, "screenshot_path": str(out), "size": img.size}

def cap_read_file(ctx: ActionContext) -> dict:
    p = Path(ctx.payload.get("path", ""))
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    if not p.exists():
        return {"ok": False, "error": "not_found"}
    max_bytes = int(ctx.payload.get("max_bytes", 64_000))
    data = p.read_bytes()[:max_bytes]
    try:
        text = data.decode("utf-8", errors="replace")
    except Exception:
        text = repr(data)
    return {"ok": True, "bytes": len(data), "text": text}

def cap_write_file(ctx: ActionContext) -> dict:
    p = Path(ctx.payload.get("path", ""))
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    content = ctx.payload.get("content", "")
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding="utf-8")
    return {"ok": True, "bytes": len(content)}

def cap_append_to_file(ctx: ActionContext) -> dict:
    """Append-only. Never overwrites. Cap per call: APPEND_MAX_BYTES."""
    p = Path(ctx.payload.get("path", ""))
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    content = ctx.payload.get("content", "")
    if not isinstance(content, str):
        return {"ok": False, "error": "bad_content"}
    if len(content.encode("utf-8")) > APPEND_MAX_BYTES:
        return {"ok": False, "error": "content_too_large"}
    p.parent.mkdir(parents=True, exist_ok=True)
    with p.open("a", encoding="utf-8") as f:
        f.write(content)
    return {"ok": True, "appended_bytes": len(content), "path": str(p)}

def _kill_pids(pids: list[int]) -> list[dict]:
    killed = []
    for pid in pids:
        try:
            if os.name == "nt":
                r = subprocess.run(["taskkill", "/PID", str(pid), "/F"],
                                   capture_output=True, text=True, timeout=30,
                                   creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
                killed.append({"pid": pid, "exit_code": r.returncode,
                               "out": (r.stdout or r.stderr or "").strip()[:200]})
            else:
                os.kill(pid, 9)
                killed.append({"pid": pid, "exit_code": 0, "out": "sigkill"})
        except Exception as e:
            killed.append({"pid": pid, "error": str(e)})
    return killed


def cap_launch_process(ctx: ActionContext) -> dict:
    """Canonical desktop process launch.

    Bot-Fresh.py gets extra handling, because a trading runtime must never be
    duplicated and a launch with no receipt is worthless:
      - idempotent: an existing Bot-Fresh.py process short-circuits the launch
      - correct cwd, so logs land beside the bot
      - stdout/stderr captured to bot-fresh.out.log (never DEVNULL)
      - post-launch re-probe returns real PID + log evidence + paper-mode read
    """
    exe = ctx.payload.get("executable", "")
    args = ctx.payload.get("args", [])
    if not executable_is_allowed(exe):
        return {"ok": False, "error": "executable_not_allowed", "executable": exe}
    if not isinstance(args, list) or not all(isinstance(a, str) for a in args):
        return {"ok": False, "error": "bad_args"}

    is_bot = any(str(a).lower().endswith("bot-fresh.py") for a in args) or \\
        bool(ctx.payload.get("bot_fresh"))
    cwd_raw = ctx.payload.get("cwd")
    stdout_target = subprocess.DEVNULL
    stderr_target = subprocess.DEVNULL
    log_handle = None
    force_restart = bool(ctx.payload.get("force_restart"))
    killed: list[dict] = []

    if is_bot:
        target = BOT_FRESH_PATH
        for a in args:
            if str(a).lower().endswith("bot-fresh.py"):
                cand = expand_path(a)
                if cand.exists():
                    target = cand
                break
        if target.name != "Bot-Fresh.py":
            return {"ok": False, "error": "bot_runtime_name_locked", "given": target.name}
        if not target.exists():
            return {"ok": False, "error": "bot_runtime_missing",
                    "expected_path": str(BOT_FRESH_PATH)}
        if not path_is_allowed(target):
            return {"ok": False, "error": "path_not_allowed", "path": str(target)}
        # -u: unbuffered stdout so bot-fresh.out.log is a real heartbeat,
        # not a file that only updates when Python flushes its buffer.
        args = ["-u", str(target)]
        cwd_raw = cwd_raw or str(target.parent)

        existing = bot_fresh_processes()
        if existing and not force_restart:
            snap = bot_fresh_snapshot()
            snap.update({"ok": True, "launched": False, "already_running": True,
                         "pid": existing[0]["pid"],
                         "note": "idempotent: live Bot-Fresh.py process found; no duplicate launched"})
            return snap
        if existing and force_restart:
            killed = _kill_pids([p["pid"] for p in existing])
            time.sleep(2)

    cwd = None
    if cwd_raw:
        cp = expand_path(cwd_raw)
        if not cwd_is_allowed(cp):
            return {"ok": False, "error": "cwd_not_allowed", "cwd": str(cp)}
        cwd = str(cp)

    try:
        if is_bot:
            BOT_FRESH_LOG.parent.mkdir(parents=True, exist_ok=True)
            log_handle = BOT_FRESH_LOG.open("a", encoding="utf-8", errors="ignore")
            log_handle.write(
                f"\\n=== Unk launch {datetime.now(timezone.utc).isoformat()} "
                f"action={ctx.action_id} ===\\n")
            log_handle.flush()
            stdout_target = log_handle
            stderr_target = subprocess.STDOUT
        creation_flags = getattr(subprocess, "CREATE_NO_WINDOW", 0) if os.name == "nt" else 0
        launch_env = None
        if is_bot:
            # Windows consoles default to cp1252; the bot prints emoji in its
            # alert lines and dies with UnicodeEncodeError -> "Retrying in 20s".
            # Force UTF-8 on the child only. No strategy/credential change.
            launch_env = {**os.environ, "PYTHONIOENCODING": "utf-8", "PYTHONUTF8": "1"}
        proc = subprocess.Popen(
            [exe, *args],
            cwd=cwd,
            stdout=stdout_target,
            stderr=stderr_target,
            creationflags=creation_flags,
            env=launch_env,
        )
    except Exception as e:
        if log_handle:
            try:
                log_handle.close()
            except Exception:
                pass
        return {"ok": False, "error": "launch_failed", "detail": str(e)}
    finally:
        if log_handle:
            try:
                log_handle.close()
            except Exception:
                pass

    if not is_bot:
        return {"ok": True, "pid": proc.pid, "cwd": cwd}

    # Real evidence: give it a few seconds, then re-probe the OS.
    time.sleep(6)
    snap = bot_fresh_snapshot()
    alive = proc.poll() is None
    snap.update({
        "ok": alive and snap["running"],
        "launched": True,
        "already_running": False,
        "pid": proc.pid,
        "spawn_alive": alive,
        "spawn_exit_code": proc.returncode,
        "cwd": cwd,
        "killed_stale": killed,
        "executable": exe,
    })
    if not snap["ok"]:
        snap["error"] = "bot_exited_immediately"
    return snap

def cap_elevate_powershell_script(ctx: ActionContext) -> dict:
    """Trigger a UAC prompt on the logged-in user's desktop to run an
    approved .ps1 under this companion's own install dir with admin rights.

    Guardrails:
      - Windows only.
      - Script must live under %LOCALAPPDATA%\\\\UnkCompanion (durable install).
      - Script must be a .ps1 that already exists.
      - Uses Start-Process -Verb RunAs so Windows displays the UAC dialog.
        Jason must click Yes; we never bypass consent.
    """
    if platform.system() != "Windows":
        return {"ok": False, "error": "windows_only"}
    install_root = Path(os.environ.get("LOCALAPPDATA", "")) / "UnkCompanion"
    script_raw = str(ctx.payload.get("script", "") or "").strip()
    script_relative = str(ctx.payload.get("script_relative", "") or "").strip()
    if script_relative:
        rel = Path(script_relative)
        if rel.is_absolute() or ".." in rel.parts:
            return {"ok": False, "error": "bad_script_relative", "script_relative": script_relative}
        script_path = install_root / rel
    elif script_raw:
        script_path = Path(script_raw)
    else:
        return {"ok": False, "error": "script_required"}
    if script_path.suffix.lower() != ".ps1":
        return {"ok": False, "error": "not_ps1"}
    try:
        script_path = script_path.resolve()
        install_root_resolved = install_root.resolve()
    except Exception as e:
        return {"ok": False, "error": "path_resolve_failed", "detail": str(e)}
    if install_root_resolved not in script_path.parents and script_path.parent != install_root_resolved:
        return {"ok": False, "error": "script_outside_install_root",
                "expected_root": str(install_root_resolved), "given": str(script_path)}
    if not script_path.exists():
        return {"ok": False, "error": "script_missing", "path": str(script_path)}
    extra_args = ctx.payload.get("args", []) or []
    if not isinstance(extra_args, list) or not all(isinstance(a, str) for a in extra_args):
        return {"ok": False, "error": "bad_args"}
    # Build a single PowerShell -Command that spawns an elevated child.
    # Start-Process from a non-elevated parent triggers the UAC dialog.
    arg_list_parts = ["'-NoProfile'", "'-ExecutionPolicy'", "'Bypass'", "'-File'", f"'{script_path}'"]
    for a in extra_args:
        safe = a.replace("'", "''")
        arg_list_parts.append(f"'{safe}'")
    inner = f"Start-Process powershell.exe -Verb RunAs -ArgumentList {','.join(arg_list_parts)}"
    try:
        proc = subprocess.Popen(
            ["powershell.exe", "-NoProfile", "-WindowStyle", "Hidden", "-Command", inner],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return {"ok": True, "pid": proc.pid, "script": str(script_path),
                "note": "uac_prompt_shown_to_user"}
    except Exception as e:
        return {"ok": False, "error": "elevate_launch_failed", "detail": str(e)}


# --- run_local_script (Ground Zero signed audit runner) --------------------
GROUND_ZERO_ROOT = Path(r"C:\\JFortitude\\ground-zero-audit")
GROUND_ZERO_LOG_DIR = GROUND_ZERO_ROOT / "logs"
GROUND_ZERO_OUT_DIR = GROUND_ZERO_ROOT / "out"
GROUND_ZERO_MANIFEST = GROUND_ZERO_ROOT / "manifest.json"
GROUND_ZERO_MAX_TIMEOUT = 3600
GROUND_ZERO_DEFAULT_TIMEOUT = 900

_INTERPRETERS = {
    "powershell": ("powershell.exe",
                   ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File"]),
    "python":     ("python",       []),
    "cmd":        ("cmd.exe",      ["/c"]),
}

def _sha256_of(p: Path) -> str:
    import hashlib
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()

def _load_ground_zero_manifest() -> tuple[dict | None, str | None]:
    if not GROUND_ZERO_MANIFEST.exists():
        return None, "manifest_missing"
    try:
        data = json.loads(GROUND_ZERO_MANIFEST.read_text(encoding="utf-8"))
    except Exception as e:
        return None, f"manifest_unreadable:{e}"
    scripts = data.get("scripts")
    if not isinstance(scripts, dict):
        return None, "manifest_missing_scripts"
    return scripts, None

def cap_run_local_script(ctx: ActionContext) -> dict:
    """Execute a SIGNED script from C:\\\\JFortitude\\\\ground-zero-audit\\\\.

    Guardrails (all enforced):
      - Windows only.
      - Script must resolve inside GROUND_ZERO_ROOT (no traversal).
      - Script's SHA-256 must equal manifest.json entry for its relative path.
      - Interpreter is chosen from a fixed map (powershell | python | cmd) —
        picked from the manifest entry, never the caller.
      - Blocking run with a hard timeout (default 900s, cap 3600s).
      - stdout+stderr written to logs\\\\<action_id>.log; tails returned.
      - Any *.zip appearing under out\\\\ after start_ts is captured with
        {path, size, sha256}. Nothing is uploaded from here; the platform
        pulls artifacts via the existing private artifact channel.
    """
    if platform.system() != "Windows":
        return {"ok": False, "error": "windows_only"}

    rel = str(ctx.payload.get("script", "") or "").strip()
    if not rel:
        return {"ok": False, "error": "script_required"}

    # Resolve + jail.
    try:
        root = GROUND_ZERO_ROOT.resolve()
    except Exception:
        return {"ok": False, "error": "root_missing", "root": str(GROUND_ZERO_ROOT)}
    if not root.exists():
        return {"ok": False, "error": "root_missing", "root": str(root)}

    candidate = (root / rel)
    try:
        candidate = candidate.resolve()
    except Exception as e:
        return {"ok": False, "error": "path_resolve_failed", "detail": str(e)}
    if root != candidate and root not in candidate.parents:
        return {"ok": False, "error": "script_outside_root",
                "root": str(root), "given": str(candidate)}
    if not candidate.is_file():
        return {"ok": False, "error": "script_missing", "path": str(candidate)}

    # Manifest / signature check.
    scripts, err = _load_ground_zero_manifest()
    if err:
        return {"ok": False, "error": err, "manifest": str(GROUND_ZERO_MANIFEST)}
    rel_key = candidate.relative_to(root).as_posix()
    entry = scripts.get(rel_key)
    if not isinstance(entry, dict):
        return {"ok": False, "error": "script_not_signed", "script": rel_key}
    expected = str(entry.get("sha256", "")).lower().strip()
    if len(expected) != 64:
        return {"ok": False, "error": "manifest_entry_bad_hash", "script": rel_key}
    actual = _sha256_of(candidate)
    if actual.lower() != expected:
        return {"ok": False, "error": "signature_mismatch",
                "script": rel_key, "expected_sha256": expected, "actual_sha256": actual}

    interp_key = str(entry.get("interpreter", "")).lower().strip()
    interp = _INTERPRETERS.get(interp_key)
    if not interp:
        return {"ok": False, "error": "unsupported_interpreter",
                "interpreter": interp_key, "allowed": sorted(_INTERPRETERS)}
    exe, prefix_args = interp

    # Caller args (optional).
    extra_args = ctx.payload.get("args", []) or []
    if not isinstance(extra_args, list) or not all(isinstance(a, str) for a in extra_args):
        return {"ok": False, "error": "bad_args"}

    # Repository repair is doubly authorized: Project K matches an exact
    # authorization row and the signed local manifest independently matches
    # the exact argument vector. No caller text becomes a shell command.
    if rel_key == "unk_repository_repair.py":
        allowed_args = entry.get("allowed_args")
        if (not isinstance(allowed_args, list)
                or extra_args not in allowed_args):
            return {"ok": False, "error": "manifest_args_not_authorized",
                    "script": rel_key}

    # Timeout.
    try:
        timeout = int(ctx.payload.get("timeout_seconds", GROUND_ZERO_DEFAULT_TIMEOUT))
    except Exception:
        timeout = GROUND_ZERO_DEFAULT_TIMEOUT
    timeout = max(1, min(timeout, GROUND_ZERO_MAX_TIMEOUT))

    # Prepare logs + output dirs.
    GROUND_ZERO_LOG_DIR.mkdir(parents=True, exist_ok=True)
    GROUND_ZERO_OUT_DIR.mkdir(parents=True, exist_ok=True)
    log_path = GROUND_ZERO_LOG_DIR / f"{ctx.action_id}.log"

    cmd = [exe, *prefix_args, str(candidate), *extra_args]
    start_ts = time.time()
    timed_out = False
    try:
        r = subprocess.run(
            cmd,
            cwd=str(root),
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        stdout, stderr, exit_code = r.stdout, r.stderr, r.returncode
    except subprocess.TimeoutExpired as te:
        timed_out = True
        stdout = te.stdout.decode(errors="replace") if isinstance(te.stdout, bytes) else (te.stdout or "")
        stderr = te.stderr.decode(errors="replace") if isinstance(te.stderr, bytes) else (te.stderr or "")
        exit_code = -1
    except Exception as e:
        return {"ok": False, "error": "run_failed", "detail": str(e), "cmd": cmd[:2]}

    duration = round(time.time() - start_ts, 2)

    # Persist full log.
    try:
        log_path.write_text(
            f"# script: {rel_key}\\n"
            f"# sha256: {actual}\\n"
            f"# interpreter: {interp_key}\\n"
            f"# args: {json.dumps(extra_args)}\\n"
            f"# exit_code: {exit_code}\\n"
            f"# duration_s: {duration}\\n"
            f"# timed_out: {timed_out}\\n"
            f"\\n===== STDOUT =====\\n{stdout}\\n"
            f"\\n===== STDERR =====\\n{stderr}\\n",
            encoding="utf-8",
        )
    except Exception:
        pass

    # Collect ZIP outputs created / modified after start.
    zips: list[dict] = []
    try:
        for z in sorted(GROUND_ZERO_OUT_DIR.rglob("*.zip")):
            try:
                st = z.stat()
                if st.st_mtime >= start_ts - 1:
                    zips.append({
                        "path": str(z),
                        "relative_path": z.relative_to(GROUND_ZERO_OUT_DIR).as_posix(),
                        "size": st.st_size,
                        "sha256": _sha256_of(z),
                        "modified_at": int(st.st_mtime),
                    })
            except Exception:
                continue
    except Exception:
        pass

    return {
        "ok": not timed_out and exit_code == 0,
        "script": rel_key,
        "sha256": actual,
        "interpreter": interp_key,
        "exit_code": exit_code,
        "duration_s": duration,
        "timed_out": timed_out,
        "stdout_tail": stdout[-4000:],
        "stderr_tail": stderr[-2000:],
        "log_path": str(log_path),
        "zip_outputs": zips,
    }



def cap_run_check(ctx: ActionContext) -> dict:
    """Short, blocking, read-only command (whitelisted exe). 30s cap."""
    _check = str((ctx.payload or {}).get("check") or "").lower().strip()
    if _check in ("bot_fresh_status", "bot_runtime_status"):
        snap = bot_fresh_snapshot()
        snap.update({"ok": True, "exit_code": 0, "check": "bot_fresh_status",
                     "companion_version": COMPANION_VERSION})
        return snap
    if _check == "bot_status":
        return {
            "ok": True,
            "exit_code": 0,
            "check": "bot_status",
            "companion_version": COMPANION_VERSION,
            "status": status_snapshot(),
            "heartbeat_sidecar_exists": HEARTBEAT_SIDECAR.exists(),
        }
    exe = ctx.payload.get("executable", "")
    args = ctx.payload.get("args", [])
    if not executable_is_allowed(exe):
        return {"ok": False, "error": "executable_not_allowed", "executable": exe}
    try:
        r = subprocess.run(
            [exe, *args],
            capture_output=True, text=True, timeout=30,
        )
        return {
            "ok": True,
            "exit_code": r.returncode,
            "stdout_tail": r.stdout[-4000:],
            "stderr_tail": r.stderr[-2000:],
        }
    except subprocess.TimeoutExpired:
        return {"ok": False, "error": "timeout"}
    except Exception as e:
        return {"ok": False, "error": "run_failed", "detail": str(e)}


_FAST_PROBE_PS = r"""
$ErrorActionPreference = 'SilentlyContinue'
$ProgressPreference = 'SilentlyContinue'
$started = Get-Date
function Task-Info($name) {
  $out = [ordered]@{
    exists=$false; status=$null; last_result=$null; run_as_user=$null;
    task_to_run=$null; schedule=$null; enabled=$null;
    missed_start_enabled=$null; execution_time_limit=$null; interval_minutes=$null
  }
  try {
    $raw = & schtasks.exe /query /tn $name /v /fo LIST 2>$null
    if ($LASTEXITCODE -ne 0 -or -not $raw) { return $out }
    $out.exists = $true
    $map = @{}
    foreach ($line in $raw) {
      if ($line -match '^\\s*([^:]+?):\\s*(.*)$') { $map[$Matches[1].Trim()] = $Matches[2].Trim() }
    }
    $out.status = $map['Status']
    $out.last_result = $map['Last Result']
    $out.run_as_user = $map['Run As User']
    $out.task_to_run = $map['Task To Run']
    $out.schedule = $map['Schedule Type']
    $out.enabled = ($map['Scheduled Task State'] -eq 'Enabled')
    $out.execution_time_limit = $map['Task Time Limit']
    if ($map['Repeat: Every']) { $out.interval_minutes = $map['Repeat: Every'] }
  } catch {}
  try {
    $t = Get-ScheduledTask -TaskName ($name -replace '^\\\\','') -ErrorAction SilentlyContinue
    if ($t) {
      $s = $t.Settings
      if ($s) { $out.missed_start_enabled = [bool]$s.StartWhenAvailable }
    }
  } catch {}
  return $out
}
$sup  = Task-Info '\\UnkSupervisor'
$keep = Task-Info '\\UnkSupervisorKeepAlive'
$py = @(Get-Process python,pythonw -ErrorAction SilentlyContinue)
$companionPid = $null; $companionStart = $null
foreach ($p in $py) {
  try {
    $cl = (Get-CimInstance Win32_Process -Filter "ProcessId=$($p.Id)" -ErrorAction SilentlyContinue).CommandLine
    if ($cl -match 'unk_companion\\.py') { $companionPid = $p.Id; $companionStart = $p.StartTime.ToString('o'); break }
  } catch {}
}
$installerPath = Join-Path $env:LOCALAPPDATA 'UnkCompanion\\install_supervisor.ps1'
$installerExists = Test-Path $installerPath
$installerMtime = $null
if ($installerExists) { try { $installerMtime = (Get-Item $installerPath).LastWriteTime.ToString('o') } catch {} }
$out = [ordered]@{
  supervisor_exists = $sup.exists
  supervisor_status = $sup.status
  supervisor_last_result = $sup.last_result
  supervisor_run_as_user = $sup.run_as_user
  supervisor_task_to_run = $sup.task_to_run
  supervisor_schedule = $sup.schedule
  supervisor_start_in = $null
  supervisor_enabled = $sup.enabled
  supervisor_missed_start_enabled = $sup.missed_start_enabled
  supervisor_execution_time_limit = $sup.execution_time_limit
  keepalive_exists = $keep.exists
  keepalive_status = $keep.status
  keepalive_last_result = $keep.last_result
  keepalive_run_as_user = $keep.run_as_user
  keepalive_task_to_run = $keep.task_to_run
  keepalive_schedule = $keep.schedule
  keepalive_interval_minutes = $keep.interval_minutes
  keepalive_enabled = $keep.enabled
  current_companion_pid = $companionPid
  current_companion_start_time = $companionStart
  companion_instance_count = ($py | Measure-Object).Count
  installer_exists = $installerExists
  installer_modified_at = $installerMtime
  probe_duration_ms = [int]((Get-Date) - $started).TotalMilliseconds
  probe_result = 'ok'
}
$out | ConvertTo-Json -Compress
"""


def _run_fast_probe(action_id: str) -> dict:
    started = time.time()
    try:
        r = subprocess.run(
            ["powershell.exe", "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", _FAST_PROBE_PS],
            capture_output=True, text=True, timeout=30,
        )
    except subprocess.TimeoutExpired:
        return {"ok": False, "error": "fast_probe_timeout", "probe_duration_ms": int((time.time() - started) * 1000)}
    except Exception as e:
        return {"ok": False, "error": "fast_probe_failed", "detail": str(e)}
    payload = None
    try:
        payload = json.loads((r.stdout or "").strip().splitlines()[-1])
    except Exception as e:
        return {"ok": False, "error": "fast_probe_parse_failed", "stdout_tail": (r.stdout or "")[-2000:], "stderr_tail": (r.stderr or "")[-1000:], "detail": str(e)}
    payload["action_id"] = action_id
    payload["ok"] = True
    payload["mode"] = "fast_probe"
    payload["companion_version"] = COMPANION_VERSION
    return payload


def _read_persistence_action_receipt(path, action_id, invocation_id, apply, exit_code):
    """Only the current completed invocation can establish repair success."""
    try:
        receipt = json.loads(path.read_text(encoding="utf-8-sig"))
    except (OSError, ValueError, UnicodeError):
        return None, "persistence_receipt_unreadable"
    if (not isinstance(receipt, dict)
            or receipt.get("action_id") != action_id
            or receipt.get("invocation_id") != invocation_id
            or receipt.get("applied") is not apply
            or not isinstance(receipt.get("completed_at"), str)
            or not receipt["completed_at"].strip()
            or type(receipt.get("ok")) is not bool):
        return None, "persistence_receipt_mismatch"
    if exit_code != 0 or receipt["ok"] is not True:
        return receipt, "persistence_repair_failed"
    return receipt, None


def cap_platform_persistence_repair(ctx: ActionContext) -> dict:
    """Diagnose and repair the Ground Zero always-on worker layer.

    Modes:
      - fast_probe: bounded (<=30s) task-state snapshot. No elevation.
      - audit / apply: legacy repair_persistence.ps1 path.
    """
    if platform.system() != "Windows":
        return {"ok": False, "error": "windows_only"}

    mode = str((ctx.payload or {}).get("mode") or "audit").lower().strip()
    if mode == "fast_probe":
        return _run_fast_probe(ctx.action_id)
    if mode == "noop":
        return {"ok": True, "mode": "noop", "exit_code": 0, "companion_version": COMPANION_VERSION, "status": status_snapshot()}
    if mode == "kill_proof":
        _RESTART_REQUESTED["pending"] = True
        _RESTART_REQUESTED["reason"] = "persistence_kill_proof"
        _RESTART_REQUESTED["strategy"] = "supervisor_exit"
        return {
            "ok": True,
            "mode": "kill_proof",
            "exit_code": 0,
            "restart_scheduled": True,
            "strategy": "supervisor_exit",
            "old_instance_id": INSTANCE_ID,
            "old_boot_ts": BOOT_TS,
            "companion_version": COMPANION_VERSION,
        }

    script = _companion_script_dir() / "repair_persistence.ps1"
    if not script.exists():
        return {"ok": False, "error": "repair_script_missing", "path": str(script)}
    apply = bool((ctx.payload or {}).get("apply")) or mode in {"apply", "repair"}
    timeout = 300 if apply else 240
    invocation_id = uuid.uuid4().hex
    args = [
        "powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass",
        "-File", str(script), "-ActionId", ctx.action_id,
        "-InvocationId", invocation_id,
    ]
    if apply:
        args.append("-Apply")
    if bool((ctx.payload or {}).get("request_elevation_if_needed")):
        args.append("-RequestElevationIfNeeded")
    try:
        r = subprocess.run(args, capture_output=True, text=True, timeout=timeout, cwd=str(_companion_script_dir()))
    except subprocess.TimeoutExpired as te:
        stdout = te.stdout.decode(errors="replace") if isinstance(te.stdout, bytes) else (te.stdout or "")
        stderr = te.stderr.decode(errors="replace") if isinstance(te.stderr, bytes) else (te.stderr or "")
        return {"ok": False, "error": "timeout", "stdout_tail": stdout[-8000:], "stderr_tail": stderr[-4000:], "exit_code": -1}
    except Exception as e:
        return {"ok": False, "error": "run_failed", "detail": str(e)}

    receipt_path = COMPANION_DIR / f"persistence_repair_{invocation_id}.json"
    receipt, error = _read_persistence_action_receipt(
        receipt_path, ctx.action_id, invocation_id, apply, r.returncode
    )
    return {
        "ok": error is None,
        "error": error,
        "mode": "apply" if apply else "audit",
        "exit_code": r.returncode,
        "stdout_tail": (r.stdout or "")[-8000:],
        "stderr_tail": (r.stderr or "")[-4000:],
        "detail": receipt,
    }


def cap_desktop_commander_repair(ctx: ActionContext) -> dict:
    """Run the bounded persistence probe for recurring desktop repair checks.

    This path is diagnostic only. It does not elevate or apply a repair, and the
    receipt says so explicitly so an automated verifier cannot mistake a probe
    for a completed repair.
    """
    result = _run_fast_probe(ctx.action_id)
    result["requested_capability"] = "desktop_commander_repair"
    result["repair_applied"] = False
    return result

# ----- Tier 2 capabilities -----

def _open_with_default_app(target: str) -> None:
    sys_name = platform.system()
    if sys_name == "Windows":
        os.startfile(target)  # type: ignore[attr-defined]
    elif sys_name == "Darwin":
        subprocess.Popen(["open", target])
    else:
        subprocess.Popen(["xdg-open", target])

def cap_open_url(ctx: ActionContext) -> dict:
    url = ctx.payload.get("url", "")
    ok, reason = url_is_allowed(url)
    if not ok:
        return {"ok": False, "error": "url_not_allowed", "reason": reason}
    try:
        _open_with_default_app(url)
        return {"ok": True, "url": url}
    except Exception as e:
        return {"ok": False, "error": "open_failed", "detail": str(e)}

def cap_connector_escort(ctx: ActionContext) -> dict:
    """Human-in-the-loop escort for Lovable workspace connectors.

    Unk cannot click through Google consent, read passwords, or bypass the
    Lovable workspace UI. What he can do safely is open the Lovable surface and
    put the exact connector checklist on Jason's clipboard so the human step is
    guided instead of remembered from chat.
    """
    payload = ctx.payload or {}
    url = str(payload.get("url") or "https://lovable.app")
    ok, reason = url_is_allowed(url)
    if not ok:
        return {"ok": False, "error": "url_not_allowed", "reason": reason}

    provider = str(payload.get("provider") or "Google Drive")
    account = str(payload.get("account_email") or "jason@blackarchives.org")
    checklist = str(payload.get("checklist") or f"""Unk Connector Escort — {provider}

Goal: add/link a SECOND {provider} connection for {account}.

1. In Lovable, open the workspace-level Connectors area.
2. Search/select {provider}.
3. Choose + Add connection / Connect another account.
4. On Google, choose Use another account and sign in as {account}.
5. Keep Drive read permission selected and approve.
6. Return to Lovable and finish linking the new connection to this project.
7. Tell Lovable chat: "I did it" so the agent can verify list_connections shows another google_drive row.

If you only see Gmail or Calendar afterward, that was the wrong Google connector; repeat under Google Drive.
""")

    clipboard_ok = _clipboard_set(checklist[:CLIPBOARD_MAX_CHARS])
    try:
        _open_with_default_app(url)
    except Exception as e:
        return {
            "ok": False,
            "error": "open_failed",
            "detail": str(e),
            "clipboard_ok": clipboard_ok,
            "checklist": checklist,
        }
    return {
        "ok": True,
        "url": url,
        "provider": provider,
        "account_email": account,
        "clipboard_ok": clipboard_ok,
        "next_human_step": "Use the copied checklist in Lovable's Connectors UI; Google consent remains human-only.",
    }

def cap_open_file(ctx: ActionContext) -> dict:
    p = Path(ctx.payload.get("path", ""))
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    if not p.exists():
        return {"ok": False, "error": "not_found"}
    if not file_open_ext_allowed(p):
        return {"ok": False, "error": "extension_blocked", "ext": p.suffix.lower()}
    try:
        _open_with_default_app(str(p))
        return {"ok": True, "path": str(p)}
    except Exception as e:
        return {"ok": False, "error": "open_failed", "detail": str(e)}

def cap_reveal_in_explorer(ctx: ActionContext) -> dict:
    p = Path(ctx.payload.get("path", ""))
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    if not p.exists():
        return {"ok": False, "error": "not_found"}
    sys_name = platform.system()
    try:
        if sys_name == "Windows":
            subprocess.Popen(["explorer", "/select,", str(p)])
        elif sys_name == "Darwin":
            subprocess.Popen(["open", "-R", str(p)])
        else:
            subprocess.Popen(["xdg-open", str(p.parent)])
        return {"ok": True, "path": str(p)}
    except Exception as e:
        return {"ok": False, "error": "reveal_failed", "detail": str(e)}

def _clipboard_get() -> str | None:
    sys_name = platform.system()
    try:
        if sys_name == "Windows":
            r = subprocess.run(["powershell", "-NoProfile", "-Command", "Get-Clipboard"],
                               capture_output=True, text=True, timeout=5)
            return r.stdout if r.returncode == 0 else None
        if sys_name == "Darwin":
            r = subprocess.run(["pbpaste"], capture_output=True, text=True, timeout=5)
            return r.stdout if r.returncode == 0 else None
        r = subprocess.run(["xclip", "-selection", "clipboard", "-o"],
                           capture_output=True, text=True, timeout=5)
        return r.stdout if r.returncode == 0 else None
    except Exception:
        return None

def _clipboard_set(text: str) -> bool:
    sys_name = platform.system()
    try:
        if sys_name == "Windows":
            p = subprocess.Popen(["clip"], stdin=subprocess.PIPE)
            p.communicate(input=text.encode("utf-16le"))
            return p.returncode == 0
        if sys_name == "Darwin":
            p = subprocess.Popen(["pbcopy"], stdin=subprocess.PIPE)
            p.communicate(input=text.encode("utf-8"))
            return p.returncode == 0
        p = subprocess.Popen(["xclip", "-selection", "clipboard"], stdin=subprocess.PIPE)
        p.communicate(input=text.encode("utf-8"))
        return p.returncode == 0
    except Exception:
        return False

def cap_read_clipboard(ctx: ActionContext) -> dict:
    text = _clipboard_get()
    if text is None:
        return {"ok": False, "error": "clipboard_unavailable"}
    if len(text) > CLIPBOARD_MAX_CHARS:
        text = text[:CLIPBOARD_MAX_CHARS]
    return {"ok": True, "text": text, "chars": len(text)}

def cap_write_clipboard(ctx: ActionContext) -> dict:
    text = ctx.payload.get("text", "")
    if not isinstance(text, str):
        return {"ok": False, "error": "bad_text"}
    if len(text) > CLIPBOARD_MAX_CHARS:
        return {"ok": False, "error": "text_too_large"}
    ok = _clipboard_set(text)
    return {"ok": ok, "chars": len(text)} if ok else {"ok": False, "error": "clipboard_write_failed"}

def cap_download_url_to_folder(ctx: ActionContext) -> dict:
    url = ctx.payload.get("url", "")
    ok, reason = url_is_allowed(url)
    if not ok:
        return {"ok": False, "error": "url_not_allowed", "reason": reason}
    folder_raw = ctx.payload.get("folder") or str(DOWNLOAD_DIR)
    folder = Path(folder_raw)
    if not path_is_allowed(folder):
        return {"ok": False, "error": "folder_not_allowed"}
    folder.mkdir(parents=True, exist_ok=True)
    filename = ctx.payload.get("filename")
    if not filename:
        parsed = urllib.parse.urlparse(url)
        filename = Path(parsed.path).name or f"download_{ctx.action_id}.bin"
    # sanitize
    filename = re.sub(r"[^A-Za-z0-9._\\-]", "_", filename)[:200]
    out = folder / filename
    try:
        with requests.get(url, stream=True, timeout=HTTP_TIMEOUT, headers=PUBLIC_DOWNLOAD_HEADERS, allow_redirects=True) as r:
            r.raise_for_status()
            total = 0
            with out.open("wb") as f:
                for chunk in r.iter_content(chunk_size=65_536):
                    if not chunk:
                        continue
                    total += len(chunk)
                    if total > DOWNLOAD_MAX_BYTES:
                        f.close()
                        out.unlink(missing_ok=True)
                        return {"ok": False, "error": "size_cap_exceeded"}
                    f.write(chunk)
        return {"ok": True, "path": str(out), "bytes": total}
    except Exception as e:
        return {"ok": False, "error": "download_failed", "detail": str(e)}

try:
    from meta_credentials import meta_status  # type: ignore
except Exception:  # pragma: no cover
    meta_status = None  # type: ignore

try:
    from meta_publisher import (  # type: ignore
        publish_text as _meta_publish_text,
        publish_photo as _meta_publish_photo,
        publish_video as _meta_publish_video,
        publish_reel as _meta_publish_reel,
        get_post_metrics as _meta_get_post_metrics,
        refresh_long_lived_token as _meta_refresh_token,
        recent_log as _meta_recent_log,
    )
except Exception:  # pragma: no cover
    _meta_publish_text = None  # type: ignore
    _meta_publish_photo = None  # type: ignore
    _meta_publish_video = None  # type: ignore
    _meta_publish_reel = None  # type: ignore
    _meta_get_post_metrics = None  # type: ignore
    _meta_refresh_token = None  # type: ignore
    _meta_recent_log = None  # type: ignore


def _meta_guard(fn) -> dict | None:
    if fn is None:
        return {"ok": False, "error": "meta_publisher_missing"}
    return None


def cap_meta_status(ctx: ActionContext) -> dict:
    if meta_status is None:
        return {"ok": False, "error": "meta_helper_missing"}
    return meta_status()


def cap_meta_publish(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_publish_text)
    if guard:
        return guard
    message = (ctx.payload.get("message") or "").strip()
    if not message:
        return {"ok": False, "error": "empty_message"}
    if len(message) > 8000:
        return {"ok": False, "error": "message_too_long"}
    return _meta_publish_text(message, link=ctx.payload.get("link"))


def cap_meta_publish_photo(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_publish_photo)
    if guard:
        return guard
    path = ctx.payload.get("image_path") or ctx.payload.get("path")
    if not path:
        return {"ok": False, "error": "missing_image_path"}
    p = Path(path)
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    return _meta_publish_photo(
        str(p),
        caption=ctx.payload.get("caption"),
        published=bool(ctx.payload.get("published", True)),
    )


def cap_meta_publish_video(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_publish_video)
    if guard:
        return guard
    path = ctx.payload.get("video_path") or ctx.payload.get("path")
    if not path:
        return {"ok": False, "error": "missing_video_path"}
    p = Path(path)
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    return _meta_publish_video(
        str(p),
        description=ctx.payload.get("description"),
        title=ctx.payload.get("title"),
    )


def cap_meta_publish_reel(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_publish_reel)
    if guard:
        return guard
    path = ctx.payload.get("video_path") or ctx.payload.get("path")
    if not path:
        return {"ok": False, "error": "missing_video_path"}
    p = Path(path)
    if not path_is_allowed(p):
        return {"ok": False, "error": "path_not_allowed"}
    return _meta_publish_reel(str(p), description=ctx.payload.get("description"))


def cap_meta_post_metrics(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_get_post_metrics)
    if guard:
        return guard
    post_id = ctx.payload.get("post_id")
    if not post_id:
        return {"ok": False, "error": "missing_post_id"}
    return _meta_get_post_metrics(post_id)


def cap_meta_refresh_token(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_refresh_token)
    if guard:
        return guard
    return _meta_refresh_token()


def cap_meta_recent_log(ctx: ActionContext) -> dict:
    guard = _meta_guard(_meta_recent_log)
    if guard:
        return guard
    try:
        limit = int(ctx.payload.get("limit", 50))
    except Exception:
        limit = 50
    limit = max(1, min(limit, 500))
    return _meta_recent_log(limit=limit)


try:
    from meta_autopilot import (  # type: ignore
        autopilot_publish as _meta_autopilot_publish,
        list_holds as _meta_list_holds,
        list_alerts as _meta_list_alerts,
        list_history as _meta_list_history,
        release_hold as _meta_release_hold,
        classify as _meta_classify,
    )
except Exception:  # pragma: no cover
    _meta_autopilot_publish = None  # type: ignore
    _meta_list_holds = None  # type: ignore
    _meta_list_alerts = None  # type: ignore
    _meta_list_history = None  # type: ignore
    _meta_release_hold = None  # type: ignore
    _meta_classify = None  # type: ignore


def cap_meta_autopilot_publish(ctx: ActionContext) -> dict:
    if _meta_autopilot_publish is None:
        return {"ok": False, "error": "meta_autopilot_missing"}
    payload = ctx.payload
    message = (payload.get("message") or "").strip()
    if not message and payload.get("format", "text") == "text":
        return {"ok": False, "error": "empty_message"}
    if len(message) > 8000:
        return {"ok": False, "error": "message_too_long"}
    # Validate any paths through the existing allow-list
    for key in ("image_path", "video_path"):
        v = payload.get(key)
        if v and not path_is_allowed(Path(v)):
            return {"ok": False, "error": f"{key}_not_allowed"}
    return _meta_autopilot_publish(
        message=message,
        format=payload.get("format", "text"),
        image_path=payload.get("image_path"),
        video_path=payload.get("video_path"),
        link=payload.get("link"),
        title=payload.get("title"),
        source_id=payload.get("source_id"),
        force=bool(payload.get("force", False)),
    )


def cap_meta_autopilot_holds(ctx: ActionContext) -> dict:
    if _meta_list_holds is None:
        return {"ok": False, "error": "meta_autopilot_missing"}
    return _meta_list_holds(limit=int(ctx.payload.get("limit", 50)))


def cap_meta_autopilot_alerts(ctx: ActionContext) -> dict:
    if _meta_list_alerts is None:
        return {"ok": False, "error": "meta_autopilot_missing"}
    return _meta_list_alerts(limit=int(ctx.payload.get("limit", 50)))


def cap_meta_autopilot_history(ctx: ActionContext) -> dict:
    if _meta_list_history is None:
        return {"ok": False, "error": "meta_autopilot_missing"}
    return _meta_list_history(limit=int(ctx.payload.get("limit", 100)))


def cap_meta_autopilot_release(ctx: ActionContext) -> dict:
    if _meta_release_hold is None:
        return {"ok": False, "error": "meta_autopilot_missing"}
    hold_id = ctx.payload.get("hold_id")
    if not hold_id:
        return {"ok": False, "error": "missing_hold_id"}
    return _meta_release_hold(hold_id)


def cap_meta_autopilot_classify(ctx: ActionContext) -> dict:
    """Dry-run sensitivity classifier — does not publish."""
    if _meta_classify is None:
        return {"ok": False, "error": "meta_autopilot_missing"}
    text = (ctx.payload.get("text") or "").strip()
    if not text:
        return {"ok": False, "error": "empty_text"}
    return {"ok": True, **_meta_classify(text)}


# Social account onboarding (lawful, human-verified — see social_onboarding.py)
try:
    from social_onboarding import (  # type: ignore
        social_platform_status as _social_platform_status,
        social_open_signup as _social_open_signup,
        social_profile_draft as _social_profile_draft,
        social_key_capture as _social_key_capture,
        social_connection_test as _social_connection_test,
        social_readiness_report as _social_readiness_report,
        social_pages_discover as _social_pages_discover,
        social_pages_test as _social_pages_test,
    )
except Exception:  # pragma: no cover
    _social_platform_status = None  # type: ignore
    _social_open_signup = None  # type: ignore
    _social_profile_draft = None  # type: ignore
    _social_key_capture = None  # type: ignore
    _social_connection_test = None  # type: ignore
    _social_readiness_report = None  # type: ignore
    _social_pages_discover = None  # type: ignore
    _social_pages_test = None  # type: ignore


def _social_guard(fn):
    if fn is None:
        return {"ok": False, "error": "social_onboarding_missing"}
    return None


def cap_social_platform_status(ctx: ActionContext) -> dict:
    g = _social_guard(_social_platform_status)
    return g or _social_platform_status(ctx.payload)


def cap_social_open_signup(ctx: ActionContext) -> dict:
    g = _social_guard(_social_open_signup)
    return g or _social_open_signup(ctx.payload)


def cap_social_profile_draft(ctx: ActionContext) -> dict:
    g = _social_guard(_social_profile_draft)
    return g or _social_profile_draft(ctx.payload)


def cap_social_key_capture(ctx: ActionContext) -> dict:
    g = _social_guard(_social_key_capture)
    return g or _social_key_capture(ctx.payload)


def cap_social_connection_test(ctx: ActionContext) -> dict:
    g = _social_guard(_social_connection_test)
    return g or _social_connection_test(ctx.payload)


def cap_social_readiness_report(ctx: ActionContext) -> dict:
    g = _social_guard(_social_readiness_report)
    return g or _social_readiness_report(ctx.payload)


def cap_social_pages_discover(ctx: ActionContext) -> dict:
    g = _social_guard(_social_pages_discover)
    return g or _social_pages_discover(ctx.payload)


def cap_social_pages_test(ctx: ActionContext) -> dict:
    g = _social_guard(_social_pages_test)
    return g or _social_pages_test(ctx.payload)


# Meta Autofix (browser_session + invoke_edge_function) — dry-run scaffold
try:
    from meta_autofix_handlers import (  # type: ignore
        dispatch_browser_session as _autofix_browser,
        dispatch_invoke_edge_function as _autofix_invoke_edge,
        recent_autofix_history as _autofix_history,
    )
except Exception:  # pragma: no cover
    _autofix_browser = None  # type: ignore
    _autofix_invoke_edge = None  # type: ignore
    _autofix_history = None  # type: ignore


def cap_browser_session(ctx: ActionContext) -> dict:
    if _autofix_browser is None:
        return {"ok": False, "error": "meta_autofix_handlers_missing"}
    payload = dict(ctx.payload or {})
    payload.setdefault("action_type", ctx.action_type)
    return _autofix_browser(payload, action_type=ctx.action_type)


def cap_invoke_edge_function(ctx: ActionContext) -> dict:
    if _autofix_invoke_edge is None:
        return {"ok": False, "error": "meta_autofix_handlers_missing"}
    return _autofix_invoke_edge(ctx.payload)


def cap_secret_rotate(ctx: ActionContext) -> dict:
    """Rotate an allow-listed operational token end-to-end on Ground Zero.

    Generates the value locally, publishes only its SHA-256 fingerprint to the
    backend, pushes it to the GitHub Actions repo secret via authenticated gh
    (stdin, never argv), writes the non-versioned local test env file, runs the
    integration suite, and returns NON-SECRET receipts only.
    """
    try:
        from secret_rotate import rotate as _rotate  # type: ignore
    except Exception as exc:
        return {"ok": False, "error": "secret_rotate_module_missing", "detail": str(exc)}
    out = _rotate(dict(ctx.payload or {}))
    out["companion_version"] = COMPANION_VERSION
    return out


def cap_integration_onboard(ctx: ActionContext) -> dict:
    """Standing Integration & Credential Manager pass.

    Claims due integration tasks (discover / acquire / install / connect /
    test / maintain / rotate / expand) and executes them end-to-end. Plaintext
    credentials never leave Ground Zero; only fingerprints are published.
    """
    try:
        from integration_manager import run as _run  # type: ignore
    except Exception as exc:
        return {"ok": False, "error": "integration_manager_module_missing", "detail": str(exc)}
    out = _run(dict(ctx.payload or {}))
    out["companion_version"] = COMPANION_VERSION
    return out




# --- Google Drive credential provisioning (credit-independent media engine) --
def cap_google_credential_provision(ctx: ActionContext) -> dict:
    """Mint a direct Google Drive credential using Jason's signed-in profile.

    Removes the last Lovable-credit dependency in the media engine: the
    platform's drive-access layer prefers a direct service-account credential
    and only falls back to the connector gateway. Runs headless; stops at any
    human-only gate (login, MFA, billing, ToS) with a reason code.
    """
    try:
        from google_credential_provision import provision as _provision  # type: ignore
    except Exception as exc:
        return {"ok": False, "error": "google_credential_module_missing", "detail": str(exc)}
    payload = dict(ctx.payload or {})
    mode = str(payload.get("mode") or "service_account").strip()
    if mode != "service_account":
        # Probe and interactive sign-in never carry a private-key payload.
        out = _provision(payload)
        out.pop("credential_json", None)
        return out

    # The native capability must never return raw provision() results into the
    # desktop_action_requests queue. Install directly in Project K and return
    # only a nonsecret, server-acknowledged result.
    try:
        from google_credential_install import install_provisioned as _install  # type: ignore
    except Exception:
        return {"ok": False, "stage": "install", "blocker_reason_code": "credential_installer_unavailable"}
    return _install(_provision(payload))


# --- Paperwork autofill (Unk fills forms; Jason only clears real gates) ----
def cap_browser_portal_login(ctx: ActionContext) -> dict:
    """Create, sign in to, or resume a funder-portal account/session.

    Delegates to portal_login_worker.py, which fetches credentials one-time from
    the vault and never accepts legal terms, signs/certifies, pays, or submits.
    """
    mode_by_action = {
        "portal_register_account": "register",
        "portal_session_login": "login",
        "portal_session_resume": "resume",
    }
    mode = mode_by_action.get(ctx.action_type)
    if not mode:
        return {"ok": False, "error": "unsupported_action_type", "action_type": ctx.action_type}

    worker = Path(__file__).with_name("portal_login_worker.py")
    if not worker.exists():
        return {"ok": False, "error": "portal_login_worker_missing"}

    payload = dict(ctx.payload or {})
    if mode == "register" and not payload.get("registration_receipt_id"):
        return {"ok": False, "error": "registration_receipt_id_required"}
    if mode in ("login", "resume") and not payload.get("portal_session_id"):
        return {"ok": False, "error": "portal_session_id_required"}

    # Pass the already-enrolled Ground Zero identity to the child in memory
    # only. It never appears in the action payload, command line, result, or log.
    device_credentials = load_credentials()
    if not device_credentials:
        return {"ok": False, "error": "device_credentials_unavailable"}
    device_id, device_key = device_credentials
    child_env = os.environ.copy()
    child_env["UNK_DEVICE_ID"] = device_id
    child_env["UNK_DEVICE_KEY"] = device_key
    child_env["SUPABASE_ANON_KEY"] = SUPABASE_ANON_KEY

    tmp = Path(tempfile.gettempdir()) / f"portal_login_{ctx.action_id}.json"
    try:
        tmp.write_text(json.dumps(payload), encoding="utf-8")
        cmd = [sys.executable, str(worker), "--mode", mode, "--payload-file", str(tmp)]
        if os.name == "nt":
            cmd.append("--headed")
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=1800, env=child_env)
        try:
            result = json.loads((proc.stdout or "").strip() or "{}")
        except Exception:
            result = {}
        if not result:
            return {
                "ok": False,
                "error": "worker_no_result",
                "exit_code": proc.returncode,
                "stderr": (proc.stderr or "")[-2000:],
            }
        result["exit_code"] = proc.returncode
        result["companion_version"] = COMPANION_VERSION
        return result
    except subprocess.TimeoutExpired:
        return {"ok": False, "error": "portal_login_timeout", "mode": mode}
    except Exception as exc:
        return {"ok": False, "error": str(exc)[:400], "mode": mode}
    finally:
        # Remove the device key from the child environment copy immediately.
        child_env.pop("UNK_DEVICE_KEY", None)
        device_key = None
        try:
            tmp.unlink(missing_ok=True)
        except Exception:
            pass

def cap_form_autofill(ctx: ActionContext) -> dict:
    """Fill a paperwork form autonomously and return a structured receipt.

    Runs HEADLESSLY unless the cloud explicitly sets allow_human_gate=true,
    which it only does once per gate. That is what stops partially completed
    forms from reopening on Jason's desktop over and over.
    """
    try:
        from form_autofill import autofill as _autofill, dry_run as _autofill_dry  # type: ignore
    except Exception as exc:
        return {"ok": False, "error": "form_autofill_module_missing", "detail": str(exc)}

    payload = dict(ctx.payload or {})
    url = str(payload.get("url") or "").strip()
    if not url:
        return {"ok": False, "error": "missing_url"}
    allowed, reason = url_is_allowed(url)
    if not allowed:
        return {"ok": False, "error": f"url_not_allowed:{reason}", "url": url}

    kwargs = {
        "url": url,
        "fields": payload.get("fields") or [],
        "attachments": payload.get("attachments") or [],
        "save_selectors": payload.get("save_selectors") or [],
        "allow_human_gate": bool(payload.get("allow_human_gate")),
        "task_id": payload.get("task_id"),
    }
    result = _autofill_dry(url=url, fields=kwargs["fields"]) if payload.get("dry_run") \\
        else _autofill(**kwargs)
    result["companion_version"] = COMPANION_VERSION
    return result


def cap_meta_autofix_history(ctx: ActionContext) -> dict:
    if _autofix_history is None:
        return {"ok": False, "error": "meta_autofix_handlers_missing"}
    return _autofix_history(limit=int(ctx.payload.get("limit", 50)))


# --- Browser-driven Facebook Page publisher (Option 1 launch path) ---------
try:
    from meta_browser_publisher import (  # type: ignore
        publish_facebook_page as _browser_publish_fb,
        PAGE_URLS as _FB_PAGE_URLS,
        open_signin as _browser_open_signin,
        open_signin_platform as _browser_open_signin_platform,
        preflight_platform_auth as _browser_preflight_platform,
    )
except Exception:  # pragma: no cover
    _browser_publish_fb = None  # type: ignore
    _FB_PAGE_URLS = {}  # type: ignore
    _browser_open_signin = None  # type: ignore
    _browser_open_signin_platform = None  # type: ignore
    _browser_preflight_platform = None  # type: ignore



try:
    from multi_platform_publisher import (  # type: ignore
        publish_facebook_reel as _publish_fb_reel,
        publish_instagram_feed as _publish_ig_feed,
        publish_instagram_reel as _publish_ig_reel,
        publish_linkedin as _publish_linkedin,
        publish_youtube_short as _publish_yt_short,
        recover_linkedin_permalink as _recover_linkedin_permalink,
        harvest_linkedin_profile_posts as _harvest_linkedin_posts,
    )
except Exception:  # pragma: no cover
    _publish_fb_reel = None  # type: ignore
    _publish_ig_feed = None  # type: ignore
    _publish_ig_reel = None  # type: ignore
    _publish_linkedin = None  # type: ignore
    _publish_yt_short = None  # type: ignore
    _recover_linkedin_permalink = None  # type: ignore
    _harvest_linkedin_posts = None  # type: ignore




def _post_browser_publish_receipt(job_id: str, outcome: str, res: dict) -> None:
    """POST the receipt back to the browser-publish-result edge function."""
    try:
        creds = load_credentials()
        if not creds:
            return
        device_id, device_key = creds

        body = {
            "job_id": job_id,
            "outcome": outcome,
            "published_post_url": res.get("post_url"),
            "screenshot_path": res.get("screenshot_path"),
            "error": res.get("error"),
            "receipt": {
                "notes": res.get("notes", []),
                "diagnostics": res.get("diagnostics"),
                "detail": res.get("detail"),
                "trace": res.get("trace"),
                "stderr_tail": res.get("stderr_tail"),
                "exit_code": res.get("exit_code"),
            },
        }
        requests.post(
            f"{FUNCTIONS_BASE}/browser-publish-result",
            headers={
                "apikey": SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
                "x-device-id": device_id,
                "x-device-key": device_key,
            },
            json=body,
            timeout=20,
        )
    except Exception as e:  # pragma: no cover
        log(f"[browser_publish] receipt post failed: {e}")


def _return_publish(ctx: ActionContext, res: dict) -> dict:
    job_id = str((ctx.payload or {}).get("job_id") or "")
    if job_id:
        _post_browser_publish_receipt(job_id, "published" if res.get("ok") else "failed", res)
    detail = res.get("detail")
    if detail is None:
        detail = res.get("trace")
    return {
        "ok": bool(res.get("ok")),
        "post_url": res.get("post_url"),
        "screenshot_path": res.get("screenshot_path"),
        "error": res.get("error"),
        "detail": detail,
        "trace": res.get("trace"),
        "stdout_tail": res.get("stdout_tail"),
        "stderr_tail": res.get("stderr_tail"),
        "exit_code": res.get("exit_code"),
        "notes": res.get("notes", []),
        "diagnostics": res.get("diagnostics"),
    }


def cap_browser_publish_facebook(ctx: ActionContext) -> dict:
    if _browser_publish_fb is None:
        return {"ok": False, "error": "meta_browser_publisher_missing"}
    payload = ctx.payload or {}
    if not payload.get("job_id"):
        return {"ok": False, "error": "missing_job_id"}

    direct_failure = str(payload.get("direct_publish_failure") or "")
    credential_failure_needles = (
        "pages_read_engagement",
        "pages_manage_posts",
        "Missing Meta Page credential",
        "Error validating access token",
        "Session has expired",
        "OAuthException",
    )
    if any(needle in direct_failure for needle in credential_failure_needles):
        repair_notes: list[str] = [f"direct_publish_failed_repairing_token:{direct_failure[:240]}"]
        repaired = False
        if _configure_meta is not None:
            try:
                repair = _configure_meta(
                    preferred_page_name=str(payload.get("destination_label") or "J. Fortitude"),
                    app_id=payload.get("meta_app_id"),
                )
                if not isinstance(repair, dict):
                    repair = {"ok": False, "error": "meta_configure_returned_non_object", "detail": repr(repair)}
                repaired = bool(repair.get("ok"))
                repair_notes.append(f"meta_configure_ok={repaired}")
                repair_notes.extend([f"meta_configure:{n}" for n in repair.get("notes", [])[:8]])
                repair_notes.extend(_sync_configured_meta_token_to_backend(repair))
                missing = repair.get("missing_permissions") or []
                if missing:
                    return _return_publish(ctx, {
                        "ok": False,
                        "error": "meta_token_missing_required_permissions",
                        "notes": repair_notes + [f"missing_permissions:{','.join(map(str, missing))}", "blocked_browser_fallback_until_token_is_publishable"],
                        "diagnostics": {"missing_permissions": missing, "repair_error": repair.get("error")},
                    })
            except Exception as repair_exc:
                repair_notes.append(f"meta_configure_exception:{repair_exc}")
        else:
            repair_notes.append("meta_configure_unavailable")

        if repaired and _meta_publish_text is not None:
            try:
                msg = str(payload.get("message") or payload.get("title") or "").strip()
                if msg:
                    api_res = _meta_publish_text(msg, link=payload.get("link_url"))
                    if not isinstance(api_res, dict):
                        api_res = {"ok": False, "error": "meta_publish_returned_non_object", "detail": repr(api_res)}
                    if api_res.get("ok"):
                        post_id = api_res.get("post_id")
                        res = {
                            "ok": True,
                            "post_url": f"https://www.facebook.com/{post_id}" if post_id else None,
                            "notes": repair_notes + ["published_after_meta_token_repair", f"post_id={post_id}"],
                        }
                        return _return_publish(ctx, res)
                    repair_notes.append(f"post_repair_api_failed:{api_res.get('error') or api_res.get('body') or api_res.get('status')}")
            except Exception as api_exc:
                repair_notes.append(f"post_repair_api_exception:{api_exc}")
        return _return_publish(ctx, {
            "ok": False,
            "error": "meta_token_repair_required",
            "notes": repair_notes + ["blocked_browser_fallback_for_meta_credential_failure"],
            "diagnostics": {"direct_publish_failure": direct_failure[:500]},
        })

    res = _run_browser_publisher_isolated(
        _browser_publish_fb,
        page_slug=str(payload.get("page_slug") or "j-fortitude"),
        message=str(payload.get("message") or ""),
        link_url=payload.get("link_url"),
        image_url=payload.get("image_url"),
        video_url=payload.get("video_url"),
        page_url_override=payload.get("destination_url"),
    )
    if direct_failure:
        res.setdefault("notes", [])
        res["notes"] = repair_notes + res.get("notes", []) if 'repair_notes' in locals() else [f"direct_publish_failure:{direct_failure[:240]}"] + res.get("notes", [])
    return _return_publish(ctx, res)


def cap_browser_signin_facebook(ctx: ActionContext) -> dict:
    """Open the persistent Chrome profile at Business Suite so Jason can sign
    in. Never posts; used to unblock composer_not_found / login_required."""
    if _browser_open_signin is None:
        return {"ok": False, "error": "meta_browser_publisher_missing"}
    p = ctx.payload or {}
    url = str(p.get("url") or "https://business.facebook.com/")
    if not (url.startswith("https://business.facebook.com") or url.startswith("https://www.facebook.com")):
        return {"ok": False, "error": "url_not_allowed", "url": url}
    timeout_seconds = int(p.get("timeout_seconds") or 600)
    return _browser_open_signin(url=url, timeout_seconds=timeout_seconds)


def _cap_browser_signin_generic(ctx: ActionContext, platform: str) -> dict:
    """Shared wrapper for Instagram / LinkedIn sign-in via Unk's persistent
    Playwright profile (the same PROFILE_DIR used by the publisher).
    Supports payload {sso_provider:'google', sso_email:'...'} to auto-click
    Continue-with-Google without typing passwords.
    """
    if _browser_open_signin_platform is None:
        return {"ok": False, "error": "meta_browser_publisher_missing"}
    p = ctx.payload or {}
    timeout_seconds = int(p.get("timeout_seconds") or p.get("timeout") or 900)
    sso_provider = p.get("sso_provider") or None
    sso_email = p.get("sso_email") or None
    expected_handle = p.get("expected_handle") or p.get("page_slug") or None
    force_logout = bool(p.get("force_logout"))
    # Visible browser windows are exceptional and must be explicitly requested
    # by a current human-gated action. Legacy/stale sign-in jobs stay silent.
    interactive = p.get("interactive") is True
    if not interactive:
        # An unattended sign-in cannot complete a human login. Keep it as a
        # bounded session diagnostic so it never monopolizes the single device
        # queue and starves grant coordination work.
        unattended_limit = int(p.get("unattended_timeout_seconds") or 30)
        timeout_seconds = min(timeout_seconds, max(5, unattended_limit))
    return _browser_open_signin_platform(
        platform=platform, timeout_seconds=timeout_seconds,
        sso_provider=sso_provider, sso_email=sso_email,
        expected_handle=expected_handle, force_logout=force_logout,
        interactive=interactive,
    )




def cap_browser_signin_instagram(ctx: ActionContext) -> dict:
    """Open the persistent Chromium profile at instagram.com/accounts/login/
    so Jason can sign in once. Cookies persist for the publisher."""
    return _cap_browser_signin_generic(ctx, "instagram")


def cap_browser_signin_linkedin(ctx: ActionContext) -> dict:
    """Open the persistent Chromium profile at linkedin.com/login so Jason
    can sign in once. Cookies persist for the publisher."""
    return _cap_browser_signin_generic(ctx, "linkedin")


def cap_rescue_windows(ctx: ActionContext) -> dict:
    """Drag every off-screen automation browser window back onto the visible
    desktop. Fixes 'the taskbar icon is there but clicking does nothing' —
    the window was parked at -32000,-32000 by the quiet-window sweeper."""
    try:
        from unk_window_policy import (
            allow_visible_window as _allow,
            rescue_offscreen_windows as _rescue,
            start_onscreen_rescue as _keep,
        )
    except Exception as exc:
        return {"ok": False, "error": f"window_policy_missing:{exc}"}
    hold = int((ctx.payload or {}).get("hold_seconds") or 900)
    _allow(True, hold)    # time-boxed hold; background tasks can't cancel it
    moved = _rescue(focus=True)
    _keep(hold)           # keep them on screen while Jason signs in
    return {"ok": True, "windows_restored": moved, "hold_seconds": hold}



def cap_browser_preflight_platform(ctx: ActionContext) -> dict:
    """Prove that Unk's persistent profile is authenticated on a platform by
    launching a *fresh* persistent context and reading its cookies. Returns
    {ok, platform, authenticated, state, url, cookie_names[], cookie_count,
     sessionid_present|li_at_present, notes[]}. Never posts."""
    if _browser_preflight_platform is None:
        return {"ok": False, "error": "meta_browser_publisher_missing"}
    p = ctx.payload or {}
    platform = str(p.get("platform") or "").strip().lower()
    if platform not in ("instagram", "linkedin"):
        return {"ok": False, "error": "unsupported_platform", "platform": platform}
    dwell = int(p.get("dwell_seconds") or 4)
    return _browser_preflight_platform(platform=platform, dwell_seconds=dwell)






def _resolve_fb_page_url(payload: dict) -> str:
    return (
        payload.get("destination_url")
        or _FB_PAGE_URLS.get(str(payload.get("page_slug") or ""), "")
        or "https://www.facebook.com/"
    )


def _run_browser_publisher_isolated(fn: Callable[..., dict], **kwargs) -> dict:
    """Run Playwright sync publishers in a separate Python process.

    The desktop companion can run under supervisors that keep asyncio state on
    the process. Playwright's sync API can still detect that state even when a
    handler is moved to a thread, so browser posting gets a clean interpreter.
    """
    worker = Path(__file__).resolve().parent / "browser_publish_worker.py"
    if not worker.exists():
        return {"ok": False, "error": "browser_worker_missing", "path": str(worker)}
    payload = {
        "module": getattr(fn, "__module__", ""),
        "function": getattr(fn, "__name__", ""),
        "kwargs": kwargs,
    }
    try:
        proc = subprocess.run(
            [sys.executable, str(worker)],
            input=json.dumps(payload),
            capture_output=True,
            text=True,
            timeout=45 * 60,
            cwd=str(worker.parent),
        )
        stdout = (proc.stdout or "").strip()
        stderr = (proc.stderr or "").strip()
        result: dict[str, Any]
        try:
            # Use the last JSON-looking line so incidental browser/process noise
            # does not destroy the result envelope.
            line = next((ln for ln in reversed(stdout.splitlines()) if ln.strip().startswith("{")), "")
            result = json.loads(line) if line else {}
        except Exception:
            result = {}
        if not result:
            result = {"ok": False, "error": "browser_worker_no_json_result"}
        result.setdefault("exit_code", proc.returncode)
        if stdout:
            result.setdefault("stdout_tail", stdout[-4000:])
        if stderr:
            result.setdefault("stderr_tail", stderr[-4000:])
        if proc.returncode not in (0, 2) and result.get("ok") is not True:
            result.setdefault("error", "browser_worker_failed")
        return result
    except subprocess.TimeoutExpired as exc:
        return {
            "ok": False,
            "error": "browser_worker_timeout",
            "stdout_tail": (exc.stdout or "")[-4000:] if isinstance(exc.stdout, str) else None,
            "stderr_tail": (exc.stderr or "")[-4000:] if isinstance(exc.stderr, str) else None,
        }
    except Exception as exc:
        return {"ok": False, "error": "browser_worker_launch_exception", "detail": str(exc), "trace": traceback.format_exc(limit=6)}


def cap_browser_publish_facebook_reel(ctx: ActionContext) -> dict:
    if _publish_fb_reel is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    if not p.get("video_url"):
        return {"ok": False, "error": "video_url_required"}
    res = _run_browser_publisher_isolated(
        _publish_fb_reel,
        page_url=_resolve_fb_page_url(p),
        video_url=str(p.get("video_url")),
        message=str(p.get("message") or p.get("title") or ""),
    )
    return _return_publish(ctx, res)


def cap_browser_publish_instagram(ctx: ActionContext) -> dict:
    if _publish_ig_feed is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    res = _run_browser_publisher_isolated(
        _publish_ig_feed,
        image_url=p.get("image_url"),
        video_url=p.get("video_url"),
        message=str(p.get("message") or p.get("title") or ""),
    )
    return _return_publish(ctx, res)


def cap_browser_publish_instagram_reel(ctx: ActionContext) -> dict:
    if _publish_ig_reel is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    if not p.get("video_url"):
        return {"ok": False, "error": "video_url_required"}
    res = _run_browser_publisher_isolated(
        _publish_ig_reel,
        video_url=str(p.get("video_url")),
        message=str(p.get("message") or p.get("title") or ""),
    )
    return _return_publish(ctx, res)


def cap_browser_publish_linkedin(ctx: ActionContext) -> dict:
    if _publish_linkedin is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    res = _run_browser_publisher_isolated(
        _publish_linkedin,
        destination_url=p.get("destination_url"),
        message=str(p.get("message") or p.get("title") or ""),
        image_url=p.get("image_url"),
        video_url=p.get("video_url"),
        expected_handle=p.get("expected_handle") or p.get("page_slug"),
    )
    return _return_publish(ctx, res)


def cap_recover_linkedin_permalink(ctx: ActionContext) -> dict:
    """Post-hoc LinkedIn permalink recovery for an already-submitted post.
    Never publishes. Only writes a canonical urn:li:activity URL + screenshot
    back to the target browser_publish_jobs row when it can be proven.
    """
    if _recover_linkedin_permalink is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    job_id = str(p.get("job_id") or "").strip()
    if not job_id:
        return {"ok": False, "error": "job_id_required"}
    match_terms = p.get("match_terms") if isinstance(p.get("match_terms"), list) else None
    res = _run_browser_publisher_isolated(
        _recover_linkedin_permalink,
        match_title=str(p.get("match_title") or ""),
        match_terms=match_terms,
        profile_slug=p.get("profile_slug"),
        submitted_after_iso=p.get("submitted_after_iso"),
    )
    permalink = res.get("permalink") or res.get("post_url")
    # Post evidence-only or verified receipt back to the shared receipt endpoint.
    outcome = "verified_permalink" if (res.get("ok") and permalink and "urn:li:activity:" in str(permalink)) else "evidence_only"
    try:
        creds = load_credentials()
        if creds:
            device_id, device_key = creds
            body = {
                "job_id": job_id,
                "outcome": outcome,
                "published_post_url": permalink if outcome == "verified_permalink" else None,
                "screenshot_path": res.get("screenshot_path"),
                "error": res.get("error"),
                "receipt": {
                    "kind": "linkedin_permalink_recovery",
                    "notes": res.get("notes", []),
                    "candidates": res.get("candidates", []),
                    "matched_title": res.get("matched_title"),
                },
            }
            requests.post(
                f"{FUNCTIONS_BASE}/browser-publish-result",
                headers={
                    "apikey": SUPABASE_ANON_KEY,
                    "Content-Type": "application/json",
                    "x-device-id": device_id,
                    "x-device-key": device_key,
                },
                json=body,
                timeout=20,
            )
    except Exception as e:  # pragma: no cover
        log(f"[recover_linkedin_permalink] receipt post failed: {e}")
    return {
        "ok": bool(res.get("ok")),
        "outcome": outcome,
        "permalink": permalink,
        "screenshot_path": res.get("screenshot_path"),
        "error": res.get("error"),
        "notes": res.get("notes", []),
        "candidates": res.get("candidates", []),
        "matched_title": res.get("matched_title"),
    }



def cap_browser_publish_youtube_short(ctx: ActionContext) -> dict:
    if _publish_yt_short is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    if not p.get("video_url"):
        return {"ok": False, "error": "video_url_required"}
    res = _run_browser_publisher_isolated(
        _publish_yt_short,
        video_url=str(p.get("video_url")),
        title=str(p.get("title") or (p.get("message") or "")[:80] or "Untitled Short"),
        description=str(p.get("message") or ""),
    )
    return _return_publish(ctx, res)


# --- Browser-driven Meta credential configurator ---------------------------
try:
    from meta_browser_configurator import configure_meta_via_browser as _configure_meta  # type: ignore
except Exception:  # pragma: no cover
    _configure_meta = None  # type: ignore


def _sync_configured_meta_token_to_backend(res: dict) -> list[str]:
    notes: list[str] = []
    if not res.get("ok"):
        return notes
    try:
        from meta_credentials import load_meta_credentials  # type: ignore
        creds = load_meta_credentials() or {}
        page_id = str(creds.get("page_id") or res.get("page_id") or "")
        token = str(creds.get("page_access_token") or "")
        loaded = load_credentials()
        if page_id and token and loaded:
            device_id, device_key = loaded
            sync = requests.post(
                f"{FUNCTIONS_BASE}/meta-token-sync",
                headers={
                    "apikey": SUPABASE_ANON_KEY,
                    "Content-Type": "application/json",
                    "X-Device-Id": device_id,
                    "X-Device-Key": device_key,
                },
                json={
                    "fb_page_id": page_id,
                    "page_name": res.get("page_name") or "J. Fortitude",
                    "page_access_token": token,
                    "token_scopes": res.get("token_scopes") or [],
                    "trusted_source": "me_accounts",
                },
                timeout=30,
            )
            notes.append(f"backend_token_sync_http:{sync.status_code}")
            if sync.status_code >= 400:
                notes.append(f"backend_token_sync_failed:{sync.text[:300]}")
    except Exception as sync_exc:
        notes.append(f"backend_token_sync_exception:{sync_exc}")
    return notes


def cap_meta_app_dashboard_configure(ctx: ActionContext) -> dict:
    """Configure the Facebook Login for Business Settings for a given app_id.
    Toggles Client OAuth Login + Web OAuth Login ON and adds the redirect URI
    so subsequent meta_configure_via_browser calls can actually receive a
    token in the URL fragment. Runs in the persistent Unk browser profile."""
    payload = ctx.payload or {}
    app_id = (payload.get("meta_app_id") or "").strip()
    if not app_id:
        return {"ok": False, "error": "meta_app_id_required"}
    try:
        from meta_app_dashboard_configurator import configure_app_dashboard  # type: ignore
    except Exception as e:
        return {"ok": False, "error": f"module_missing:{e}"}
    redirect_uri = (payload.get("redirect_uri") or "").strip() or None
    return configure_app_dashboard(app_id=app_id, redirect_uri=redirect_uri)


def cap_meta_configure_via_browser(ctx: ActionContext) -> dict:

    if _configure_meta is None:
        return {"ok": False, "error": "meta_browser_configurator_missing"}
    payload = ctx.payload or {}
    # Doctrine: auto-fix locally. If cloud pushed the app secret, persist it
    # into the same store meta_credentials reads from — no Jason .env edits.
    pushed_secret = (payload.get("meta_app_secret") or "").strip()
    if pushed_secret:
        try:
            from meta_key_capture import save_secret as _save_meta_secret  # type: ignore
            _save_meta_secret("META_APP_SECRET", pushed_secret)
        except Exception as _e:
            log(f"meta_app_secret_save_failed: %s" % _e)
    # Solve-first shortcut: if cloud pushed a Page token + Page ID AND that
    # token actually works against Graph API right now, persist it locally and
    # skip OAuth. If the token is dead (e.g. the Meta app was rebuilt and the
    # server-side secret is stale), fall through to real OAuth instead of
    # falsely reporting success.
    pushed_token = (payload.get("meta_page_access_token") or "").strip()
    pushed_page_id = (payload.get("meta_page_id") or "").strip()
    if pushed_token and pushed_page_id and pushed_page_id.isdecimal() and len(pushed_page_id) <= 40:
        try:
            import requests as _rq
            probe = _rq.get(
                f"https://graph.facebook.com/v25.0/{pushed_page_id}",
                params={"fields": "id,name"},
                headers={"Authorization": f"Bearer {pushed_token}"},
                timeout=15,
                allow_redirects=False,
            )
            probe_ok = probe.status_code == 200 and str((probe.json() or {}).get("id")) == pushed_page_id
        except Exception as pe:
            probe_ok = False
            log(f"meta_pushed_token_probe_failed: %s" % pe)
        if probe_ok:
            try:
                from meta_browser_configurator import _save_meta_credentials  # type: ignore
                save_info = _save_meta_credentials(
                    app_id=(payload.get("meta_app_id") or "").strip() or None,
                    configuration_id=(payload.get("meta_configuration_id") or "").strip() or None,
                    page_id=pushed_page_id,
                    page_access_token=pushed_token,
                )
                res = {
                    "ok": True,
                    "steps": [{"step": "seeded_from_cloud_secrets_after_probe", "ok": True}],
                    "notes": ["skipped_oauth_using_verified_cloud_credentials"],
                    "app_id": (payload.get("meta_app_id") or "").strip() or None,
                    "configuration_id": (payload.get("meta_configuration_id") or "").strip() or None,
                    "page_id": pushed_page_id,
                    "page_name": payload.get("preferred_page_name") or "J. Fortitude",
                    "page_access_token_preview": (pushed_token[:6] + "…" + pushed_token[-4:]) if len(pushed_token) > 12 else "***",
                    "save_info": save_info,
                    "app_secret_missing": not pushed_secret,
                }
                res["notes"].extend(_sync_configured_meta_token_to_backend(res))
                return res
            except Exception as e:
                log(f"meta_seed_from_cloud_failed: %s" % e)
                # Fall through to normal OAuth path below.
        else:
            log("meta_pushed_token_dead_falling_through_to_oauth")

    # Preferred deterministic path: Facebook Login for Business code flow.
    # Opens the OAuth dialog, captures ?code=, and posts it to the
    # meta-oauth-exchange edge function which trades it (with META_APP_SECRET)
    # for a long-lived user token, discovers Pages, and writes the Page
    # access tokens directly into meta_page_credentials. This replaces the
    # fragile implicit-token + dashboard-scraping path.
    app_id_for_code = (payload.get("meta_app_id") or "").strip()
    if not app_id_for_code:
        try:
            from meta_browser_configurator import _load_existing_app_id  # type: ignore
            app_id_for_code = _load_existing_app_id() or ""
        except Exception:
            pass
    config_id_for_code = (payload.get("meta_configuration_id") or "").strip() or None
    if app_id_for_code:
        try:
            from meta_browser_configurator import oauth_capture_code  # type: ignore
            cap = oauth_capture_code(
                app_id=app_id_for_code,
                configuration_id=config_id_for_code,
            )
        except Exception as ce:
            cap = {"ok": False, "error": f"oauth_capture_code_exception:{ce}"}
        if cap.get("ok") and cap.get("code"):
            loaded = load_credentials()
            headers = {
                "apikey": SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
            }
            if loaded:
                device_id, device_key = loaded
                headers["X-Device-Id"] = device_id
                headers["X-Device-Key"] = device_key
            try:
                exch = requests.post(
                    f"{FUNCTIONS_BASE}/meta-oauth-exchange",
                    headers=headers,
                    json={
                        "code": cap["code"],
                        "redirect_uri": cap.get("redirect_uri"),
                        "app_id": app_id_for_code,
                    },
                    timeout=60,
                )
                exch_body = {}
                try: exch_body = exch.json()
                except Exception: exch_body = {"raw": exch.text[:400]}
                return {
                    "ok": bool(exch_body.get("ok")),
                    "flow": "login_for_business_code_exchange",
                    "http_status": exch.status_code,
                    "app_id": app_id_for_code,
                    "configuration_id": config_id_for_code,
                    "exchange_result": exch_body,
                    "capture_notes": cap.get("notes"),
                    "capture_steps": cap.get("steps"),
                    "screenshot_path": cap.get("screenshot_path"),
                }
            except Exception as ee:
                return {
                    "ok": False,
                    "flow": "login_for_business_code_exchange",
                    "error": f"exchange_call_failed:{ee}",
                    "capture_notes": cap.get("notes"),
                }
        else:
            # Code capture failed — fall through to legacy path as backup.
            log(f"oauth_code_capture_failed:{cap.get('error')}")

    res = _configure_meta(
        preferred_page_name=payload.get("preferred_page_name") or "J. Fortitude",
        app_id=payload.get("meta_app_id"),
        configuration_id=payload.get("meta_configuration_id"),
    )
    res.setdefault("notes", []).extend(_sync_configured_meta_token_to_backend(res))
    return res



# ---------------------------------------------------------------------------
# Self-update + restart (Ground Zero remote maintenance)
# ---------------------------------------------------------------------------

_RESTART_REQUESTED: dict[str, Any] = {"pending": False, "reason": "", "strategy": "execv"}

def _companion_script_dir() -> Path:
    return Path(__file__).resolve().parent

def cap_self_update(ctx: ActionContext) -> dict:
    """Download the latest desktop-companion ZIP and swap the source files.

    Payload: { zip_url: str }. Backs up replaced files to ~/.unk-companion/backup-<ts>/
    and copies .py/.bat/.sh/.ps1/.md from the ZIP into the running install dir.
    A \`restart_companion\` action should follow to load the new code.
    """
    import io
    import shutil
    import zipfile

    # Restart requests are routed through the self_update capability for
    # historical queue reasons; delegate them to the dedicated handler.
    if ctx.action_type == "restart_companion":
        return cap_restart_companion(ctx)

    zip_url = (ctx.payload or {}).get("zip_url", "")
    if not isinstance(zip_url, str) or not zip_url.startswith(("http://", "https://")):
        return {"ok": False, "error": "bad_zip_url"}

    if "pefatniumnrxwbgnwvvh" in zip_url.lower():
        return {"ok": False, "error": "retired_legacy_release_source"}

    script_dir = _companion_script_dir()
    if not (script_dir / "unk_companion.py").exists():
        return {"ok": False, "error": "cannot_locate_install_dir", "dir": str(script_dir)}

    try:
        # Cache-bust: some CDNs serve a stale object for the same path.
        bust_url = zip_url + ("&" if "?" in zip_url else "?") + f"cb={int(time.time())}"
        from urllib.parse import parse_qs, urlsplit
        private_verified = False
        if "private" in parse_qs(urlsplit(zip_url).query).get("access", []):
            from private_release_client import fetch_private_release, ReleaseError
            try:
                raw = fetch_private_release(zip_url, (ctx.payload or {}).get("expect_zip_sha256"), load_credentials())
                private_verified = True
            except ReleaseError as exc:
                return {"ok": False, "error": str(exc)}
        else:
            r = requests.get(bust_url, timeout=60, headers={"Cache-Control": "no-cache"})
            if r.status_code != 200:
                return {"ok": False, "error": "download_failed", "http": r.status_code}
            raw = r.content
        if len(raw) > 50 * 1024 * 1024:
            return {"ok": False, "error": "zip_too_large", "bytes": len(raw)}

        import hashlib
        zip_sha256 = hashlib.sha256(raw).hexdigest()
        expect = (ctx.payload or {}).get("expect_zip_sha256")
        if expect and expect != zip_sha256:
            # Fail closed: we downloaded a different package than the one built.
            return {
                "ok": False,
                "error": "zip_hash_mismatch",
                "expected_sha256": expect,
                "downloaded_sha256": zip_sha256,
                "bytes": len(raw),
                "url": bust_url,
            }


        stage = COMPANION_DIR / f"update-stage-{int(time.time())}"
        stage.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(io.BytesIO(raw)) as zf:
            for name in zf.namelist():
                if name.startswith("/") or ".." in Path(name).parts:
                    shutil.rmtree(stage, ignore_errors=True)
                    return {"ok": False, "error": "bad_zip_entry", "entry": name}
            zf.extractall(stage)

        entries = [p for p in stage.iterdir()]
        src_root = entries[0] if len(entries) == 1 and entries[0].is_dir() else stage

        mirror = src_root / "media_mirror_worker.py"
        mirror_bytes = mirror.read_bytes() if mirror.is_file() else None
        if mirror_bytes is not None:
            try:
                compile(mirror_bytes, "media_mirror_worker.py", "exec")
            except (SyntaxError, ValueError, TypeError):
                shutil.rmtree(stage, ignore_errors=True)
                return {"ok": False, "error": "mirror_source_invalid"}
        import tempfile

        def atomic_bytes(dest, data):
            fd, tmp = tempfile.mkstemp(prefix=dest.name+".", dir=dest.parent)
            try:
                with os.fdopen(fd, "wb") as f:
                    f.write(data)
                    f.flush()
                    os.fsync(f.fileno())
                os.replace(tmp, dest)
            finally:
                if os.path.exists(tmp):
                    os.unlink(tmp)

        previous_build_ref = None
        try:
            if RUNNING_BUILD_FILE.exists():
                previous_build_ref = json.loads(RUNNING_BUILD_FILE.read_text()).get("build_ref")
        except Exception:
            previous_build_ref = None

        backup = COMPANION_DIR / f"backup-{int(time.time())}"
        backup.mkdir(parents=True, exist_ok=True)
        swap_exts = {".py", ".bat", ".cmd", ".vbs", ".sh", ".ps1", ".md"}
        swapped: list[str] = []
        for src in src_root.rglob("*"):
            if not src.is_file() or src.suffix.lower() not in swap_exts:
                continue
            rel = src.relative_to(src_root)
            dst = script_dir / rel
            if dst.exists():
                bkp = backup / rel
                bkp.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(dst, bkp)
            dst.parent.mkdir(parents=True, exist_ok=True)
            if rel == Path("media_mirror_worker.py"):
                atomic_bytes(dst, mirror_bytes)
            else:
                shutil.copy2(src, dst)
            swapped.append(str(rel))

        if private_verified and expect == zip_sha256 and mirror_bytes is not None:
            installed = (script_dir / "media_mirror_worker.py").read_bytes()
            if installed != mirror_bytes:
                return {"ok": False, "error": "mirror_install_readback_mismatch"}
            receipt = {"project": "kwbegsybeyyxfmavjswv",
                       "package_hash_verified": True, "package_sha256": zip_sha256,
                       "media_mirror_worker_sha256": hashlib.sha256(installed).hexdigest()}
            atomic_bytes(COMPANION_DIR / "media_mirror_successor.json", json.dumps(receipt).encode("utf8"))

        # Converge legacy visible launchers before attempting scheduled-task
        # repair. Task registration may require elevation on older installs,
        # but the signed-in user can always stop their own stale CMD wrappers
        # and remove obsolete Startup shortcuts. Never stop Python workers or
        # Chrome here, so active Facebook publishing remains untouched.
        popup_cleanup_notes: list[str] = []
        if os.name == "nt":
            try:
                cleanup_script = r"""
$startup = Join-Path $env:APPDATA 'Microsoft\\Windows\\Start Menu\\Programs\\Startup'
try {
  Get-CimInstance Win32_Process | Where-Object {
    $_.ProcessId -ne $PID -and $_.Name -match '^(cmd|powershell)\\.exe$' -and
    $_.CommandLine -match '(launch_unk\\.bat|unk_(audio|mirror)_worker)'
  } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
} catch {}
try {
  Get-ChildItem -Path $startup -Force -ErrorAction SilentlyContinue | Where-Object {
    $_.Name -match '^(launch_unk|unk[_ -]?(companion|supervisor|keepalive)).*\\.(bat|cmd|lnk)$'
  } | Remove-Item -Force -ErrorAction SilentlyContinue
} catch {}
"""
                cleanup = subprocess.run(
                    ["powershell.exe", "-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-Command", cleanup_script],
                    capture_output=True,
                    text=True,
                    timeout=45,
                )
                popup_cleanup_notes.append(f"legacy_popup_cleanup_exit:{cleanup.returncode}")
                if cleanup.stderr:
                    popup_cleanup_notes.append(f"legacy_popup_cleanup_stderr:{cleanup.stderr[-500:]}")
            except Exception as cleanup_exc:
                popup_cleanup_notes.append(f"legacy_popup_cleanup_warning:{cleanup_exc}")

        dependency_notes: list[str] = []
        try:
            dep = subprocess.run(
                [
                    sys.executable,
                    "-m",
                    "pip",
                    "install",
                    "--disable-pip-version-check",
                    "requests",
                    "pillow",
                    "keyring",
                    "playwright",
                ],
                capture_output=True,
                text=True,
                timeout=180,
            )
            dependency_notes.append(f"pip_exit:{dep.returncode}")
            browser = subprocess.run(
                [sys.executable, "-m", "playwright", "install", "chromium"],
                capture_output=True,
                text=True,
                timeout=300,
            )
            dependency_notes.append(f"chromium_exit:{browser.returncode}")
        except Exception as dep_exc:
            dependency_notes.append(f"dependency_repair_warning:{dep_exc}")

        supervisor_repair_notes: list[str] = []
        try:
            installer = script_dir / "install_supervisor.ps1"
            if os.name == "nt" and installer.exists():
                repair = subprocess.run(
                    [
                        "powershell.exe",
                        "-NoProfile",
                        "-ExecutionPolicy",
                        "Bypass",
                        "-File",
                        str(installer),
                        "-RepairOnly",
                        "-SkipVerify",
                    ],
                    capture_output=True,
                    text=True,
                    timeout=90,
                )
                supervisor_repair_notes.append(f"install_supervisor_repair_exit:{repair.returncode}")
                if repair.stderr:
                    supervisor_repair_notes.append(f"install_supervisor_repair_stderr:{repair.stderr[-500:]}")
            elif os.name == "nt":
                supervisor_repair_notes.append("install_supervisor_missing")
        except Exception as repair_exc:
            supervisor_repair_notes.append(f"install_supervisor_repair_warning:{repair_exc}")

        shutil.rmtree(stage, ignore_errors=True)

        # Two-phase update: if the enqueuer supplied an update_verification_token,
        # persist it so the NEXT run of unk_companion (after restart_companion)
        # can POST an ack. Also stash the backup dir so cap_rollback_last_update
        # knows where to revert to if the platform decides the update failed.
        token = (ctx.payload or {}).get("update_verification_token")
        if token:
            try:
                PENDING_UPDATE_TOKEN_FILE.write_text(json.dumps({
                    "token": token,
                    "staged_at": time.time(),
                    "backup_dir": str(backup),
                    "new_build_ref": zip_url,
                    "previous_build_ref": previous_build_ref,
                }))
            except Exception as tok_exc:
                log(f"pending update token write failed: {tok_exc}")
        try:
            (COMPANION_DIR / "last_backup.json").write_text(json.dumps({
                "backup_dir": str(backup),
                "at": time.time(),
                "new_build_ref": zip_url,
                "previous_build_ref": previous_build_ref,
            }))
        except Exception:
            pass
        try:
            RUNNING_BUILD_FILE.write_text(json.dumps({
                "build_ref": zip_url,
                "installed_at": time.time(),
                "swapped": swapped,
            }))
        except Exception as build_exc:
            log(f"running build receipt write failed: {build_exc}")

        installed_sha = {}
        try:
            for fname in ("unk_companion.py", "media_mirror_worker.py", "multi_platform_publisher.py"):
                fp = script_dir / fname
                if fp.exists():
                    installed_sha[fname] = hashlib.sha256(fp.read_bytes()).hexdigest()[:16]
        except Exception:
            pass

        return {
            "ok": True,
            "swapped": swapped,
            "swapped_count": len(swapped),
            "zip_sha256": zip_sha256,
            "zip_bytes": len(raw),
            "installed_sha256_prefix": installed_sha,
            "backup_dir": str(backup),
            "install_dir": str(script_dir),
            "dependency_notes": dependency_notes,
            "supervisor_repair_notes": supervisor_repair_notes,
            "popup_cleanup_notes": popup_cleanup_notes,
            "update_verification_token": token if token else None,
        }

    except Exception as e:
        return {"ok": False, "error": "update_failed", "detail": str(e),
                "trace": traceback.format_exc(limit=4)}


def cap_rollback_last_update(ctx: ActionContext) -> dict:
    """Restore files from the most recent self_update backup. Meant to be
    called by the recovery loop after desktop-update-verify rolls back."""
    import shutil
    try:
        pointer = COMPANION_DIR / "last_backup.json"
        if not pointer.exists():
            return {"ok": False, "error": "no_previous_backup"}
        pointer_payload = json.loads(pointer.read_text())
        backup_dir = Path(pointer_payload.get("backup_dir", ""))
        if not backup_dir.exists() or not backup_dir.is_dir():
            return {"ok": False, "error": "backup_dir_missing", "path": str(backup_dir)}
        script_dir = _companion_script_dir()
        restored: list[str] = []
        for src in backup_dir.rglob("*"):
            if not src.is_file(): continue
            rel = src.relative_to(backup_dir)
            dst = script_dir / rel
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
            restored.append(str(rel))
        try:
            previous_build_ref = pointer_payload.get("previous_build_ref")
            if previous_build_ref:
                RUNNING_BUILD_FILE.write_text(json.dumps({
                    "build_ref": previous_build_ref,
                    "restored_at": time.time(),
                    "rollback_from": pointer_payload.get("new_build_ref"),
                }))
            elif RUNNING_BUILD_FILE.exists():
                RUNNING_BUILD_FILE.unlink()
        except Exception as build_restore_exc:
            log(f"running build rollback receipt failed: {build_restore_exc}")
        # Schedule an immediate restart so the reverted script runs.
        _RESTART_REQUESTED["pending"] = True
        _RESTART_REQUESTED["reason"] = "rollback_last_update"
        return {"ok": True, "restored": restored, "restored_count": len(restored), "from": str(backup_dir)}
    except Exception as e:
        return {"ok": False, "error": "rollback_failed", "detail": str(e),
                "trace": traceback.format_exc(limit=4)}


def _restart_already_satisfied(created_at, boot_ts, *, expected_build_ref=None, current_build_ref=None):
    """A previously approved restart is already met by a later real boot.

    Keep the original action-result and device authentication; never skip a
    newer restart, a missing timestamp, or a mismatched required build.
    """
    from datetime import datetime as _datetime
    if not isinstance(created_at, str) or not created_at:
        return False
    if type(boot_ts) not in (int, float) or boot_ts <= 0:
        return False
    if expected_build_ref and (not isinstance(expected_build_ref, str)
                               or expected_build_ref != current_build_ref):
        return False
    try:
        observed = _datetime.fromisoformat(created_at.replace("Z", "+00:00"))
        return bool(observed.tzinfo and float(boot_ts) > observed.timestamp())
    except (TypeError, ValueError, OverflowError):
        return False


def cap_restart_companion(ctx: ActionContext) -> dict:
    from_source = ctx.payload if isinstance(ctx.payload, dict) else {}
    if _restart_already_satisfied(
        ctx.created_at, BOOT_TS,
        expected_build_ref=from_source.get("expected_build_ref"),
        current_build_ref=_runtime_routing_and_build_evidence().get("companion_build_ref"),
    ):
        return {"ok": True, "restart_scheduled": False,
                "already_satisfied_by_current_boot": True,
                "completion_claimed": False}
    _RESTART_REQUESTED["pending"] = True
    _RESTART_REQUESTED["reason"] = str((ctx.payload or {}).get("reason") or "manual")
    strategy = str((ctx.payload or {}).get("strategy") or "execv").lower().strip()
    if strategy not in {"execv", "supervisor_exit"}:
        strategy = "execv"
    _RESTART_REQUESTED["strategy"] = strategy
    return {"ok": True, "restart_scheduled": True, "reason": _RESTART_REQUESTED["reason"], "strategy": strategy}


def cap_browser_release_locks(ctx: ActionContext) -> dict:
    """Force-close all Unk/Playwright Chromium windows using the saved browser profile.

    Use this before retrying publish jobs when the browser profile is wedged
    (leftover Playwright Chromium holding SingletonLock; publishes fail with
    composer_not_found / profile_locked). No-op on non-Windows hosts.
    """
    notes: list[str] = []
    released_via_publisher = False
    try:
        from meta_browser_publisher import _release_locked_profile  # type: ignore
        _release_locked_profile(notes)
        released_via_publisher = True
    except Exception as e:
        notes.append(f"publisher_release_unavailable:{e}")

    killed_extra = 0
    if os.name == "nt":
        try:
            proc = subprocess.run(
                ["wmic", "process", "where",
                 "Name='chrome.exe' or Name='chromium.exe'",
                 "get", "ProcessId,CommandLine", "/FORMAT:CSV"],
                capture_output=True, text=True, timeout=10,
            )
            for line in (proc.stdout or "").splitlines():
                if ".unk_companion" not in line and "browser_profile" not in line:
                    continue
                pid = line.strip().split(",")[-1]
                if not pid.isdigit():
                    continue
                subprocess.run(["taskkill", "/PID", pid, "/F"], capture_output=True, timeout=5)
                killed_extra += 1
            if killed_extra:
                notes.append(f"broad_sweep_killed:{killed_extra}")
                time.sleep(1.0)
        except Exception as e:
            notes.append(f"broad_sweep_warning:{e}")

    cleared_locks: list[str] = []
    try:
        from meta_browser_publisher import PROFILE_DIR as _PROFILE_DIR  # type: ignore
        for lock_name in ("SingletonLock", "SingletonCookie", "SingletonSocket"):
            p = Path(_PROFILE_DIR) / lock_name
            if p.exists():
                try:
                    p.unlink()
                    cleared_locks.append(lock_name)
                except Exception as e:
                    notes.append(f"lock_unlink_warning:{lock_name}:{e}")
    except Exception as e:
        notes.append(f"profile_dir_unavailable:{e}")

    return {
        "ok": True,
        "released_via_publisher": released_via_publisher,
        "extra_processes_killed": killed_extra,
        "cleared_locks": cleared_locks,
        "notes": notes,
    }





VENDOR_VAULT_URL = f"{FUNCTIONS_BASE}/vendor-vault"


def _fetch_vendor_credential(device_id: str, device_key: str, credential_id: str, reason: str) -> dict:
    """Call vendor-vault edge function with device auth to fetch decrypted creds."""
    try:
        r = requests.post(
            VENDOR_VAULT_URL,
            headers={
                "apikey": SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
                "X-Device-Id": device_id,
                "X-Device-Key": device_key,
            },
            json={"action": "fetch_decrypted", "credential_id": credential_id, "reason": reason},
            timeout=HTTP_TIMEOUT,
        )
        if r.status_code >= 400:
            return {"ok": False, "error": f"http_{r.status_code}", "detail": r.text[:400]}
        data = r.json()
        if not data.get("ok"):
            return {"ok": False, "error": data.get("error") or "unknown_vault_error", "detail": data}
        return {"ok": True, "credential": data["credential"]}
    except Exception as e:
        return {"ok": False, "error": "fetch_exception", "detail": str(e)}


EMAIL_VERIFICATION_URL = f"{FUNCTIONS_BASE}/email-verification-fetch-code"


def _email_verify_call(device_id: str, device_key: str, payload: dict) -> dict:
    """POST to email-verification-fetch-code with device auth. Returns raw JSON."""
    try:
        r = requests.post(
            EMAIL_VERIFICATION_URL,
            headers={
                "apikey": SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
                "X-Device-Id": device_id,
                "X-Device-Key": device_key,
            },
            json=payload,
            timeout=HTTP_TIMEOUT,
        )
        try:
            data = r.json()
        except Exception:
            data = {"ok": False, "error": f"http_{r.status_code}", "detail": r.text[:400]}
        return data
    except Exception as e:
        return {"ok": False, "error": "http_exception", "detail": str(e)}


def cap_email_fetch_verification_code(ctx: ActionContext) -> dict:
    """Fetch the newest one-time code from Gmail matching a service hint."""
    creds = load_credentials()
    if not creds:
        return {"ok": False, "error": "companion_not_enrolled"}
    device_id, device_key = creds
    payload = dict(ctx.payload or {})
    payload.setdefault("action", "fetch")
    if not payload.get("service_hint"):
        return {"ok": False, "error": "service_hint_required"}
    return _email_verify_call(device_id, device_key, payload)


def cap_vendor_login(ctx: ActionContext) -> dict:
    """Attempt an automated vendor login using a credential from the vault.
    On email-based 2FA, Unk auto-fetches the code from Gmail and enters it.
    On app-approval / SMS / CAPTCHA challenges, escalates via needs_human.
    """
    credential_id = str((ctx.payload or {}).get("credential_id") or "")
    if not credential_id:
        return {"ok": False, "error": "credential_id_required"}
    creds = load_credentials()
    if not creds:
        return {"ok": False, "error": "companion_not_enrolled"}
    device_id, device_key = creds

    fetched = _fetch_vendor_credential(device_id, device_key, credential_id, "vendor_login_action")
    if not fetched.get("ok"):
        return fetched

    try:
        from vendor_browser import login as _vendor_login  # type: ignore
    except Exception as e:
        return {"ok": False, "error": "vendor_browser_unavailable", "detail": str(e)}

    def _fetch_email_code(service_hint: str, sender_hint: str | None = None,
                          subject_hint: str | None = None) -> dict:
        return _email_verify_call(device_id, device_key, {
            "action": "fetch",
            "service_hint": service_hint,
            "sender_hint": sender_hint,
            "subject_hint": subject_hint,
            "context": {"credential_id": credential_id},
        })

    def _report_event(event_id: str, status: str, escalation_reason: str | None = None,
                      screenshot_path: str | None = None) -> None:
        _email_verify_call(device_id, device_key, {
            "action": "update",
            "event_id": event_id,
            "status": status,
            "escalation_reason": escalation_reason,
            "screenshot_path": screenshot_path,
        })

    result = _vendor_login(
        credential=fetched["credential"],
        fetch_email_code=_fetch_email_code,
        report_event=_report_event,
    )
    return result




def cap_vendor_signup(ctx: ActionContext) -> dict:
    """Placeholder for vendor account creation. Requires per-site scaffolding."""
    payload = ctx.payload or {}
    return {
        "ok": False,
        "error": "not_implemented",
        "detail": "vendor_signup requires per-site logic. Add the target site's signup steps to vendor_browser.py.",
        "requested": {
            "service_name": payload.get("service_name"),
            "service_url": payload.get("service_url"),
        },
    }


def cap_vendor_action(ctx: ActionContext) -> dict:
    """Placeholder for arbitrary post-login vendor actions (add to cart, checkout, etc.)."""
    return {
        "ok": False,
        "error": "not_implemented",
        "detail": "vendor_action requires per-site logic. Add steps to vendor_browser.py.",
    }


# ---------------------------------------------------------------------------
# Media engine — local FFmpeg dependency playbook + derivative generation.
#
# These run entirely on Ground Zero. No winget, no elevation, no Lovable turn.
# ---------------------------------------------------------------------------
def _ffmpeg_module():
    import importlib
    import ffmpeg_bootstrap  # type: ignore
    return importlib.reload(ffmpeg_bootstrap)


def cap_ffmpeg_ensure(ctx: ActionContext) -> dict:
    """Install/verify FFmpeg under the Unk runtime from a checksum-verified build."""
    payload = ctx.payload or {}
    try:
        mod = _ffmpeg_module()
        res = mod.ensure(force=bool(payload.get("force")), log=log)
        res["companion_version"] = COMPANION_VERSION
        return res
    except Exception as e:
        return {"ok": False, "error": "ffmpeg_ensure_failed", "detail": str(e)}


def cap_ffmpeg_health(ctx: ActionContext) -> dict:
    """Report install path, version, checksum origin and a live encode proof."""
    try:
        mod = _ffmpeg_module()
        st = mod.status()
        st["ok"] = bool(st.get("healthy"))
        st["companion_version"] = COMPANION_VERSION
        return st
    except Exception as e:
        return {"ok": False, "error": "ffmpeg_health_failed", "detail": str(e)}


def cap_ffmpeg_rollback(ctx: ActionContext) -> dict:
    """Flip back to the previously verified FFmpeg install."""
    try:
        mod = _ffmpeg_module()
        return mod.rollback(log=log)
    except Exception as e:
        return {"ok": False, "error": "ffmpeg_rollback_failed", "detail": str(e)}


def cap_media_generate_derivative(ctx: ActionContext) -> dict:
    """Produce (or reuse) a platform-ready H.264/AAC derivative from a local master.

    payload: {asset_id, master_path, profile?, max_bytes?, max_height?,
              platform_policies?, reuse?}
    The master is never modified. Returns full derivative metadata for upsert
    into \`media_derivatives\`, including per-platform eligibility so a full
    interview is never mislabelled as a Reel/Short.
    """
    payload = ctx.payload or {}
    asset_id = str(payload.get("asset_id") or "").strip()
    master_path = str(payload.get("master_path") or "").strip()
    if not asset_id or not master_path:
        return {"ok": False, "error": "asset_id_and_master_path_required"}
    try:
        import importlib
        import media_derivative_worker as mdw  # type: ignore
        mdw = importlib.reload(mdw)
        res = mdw.build_derivative(
            asset_id=asset_id,
            master_path=master_path,
            profile=payload.get("profile") or mdw.DEFAULT_PROFILE,
            max_bytes=int(payload.get("max_bytes") or mdw.DEFAULT_MAX_BYTES),
            max_height=int(payload.get("max_height") or 1080),
            platform_policies=payload.get("platform_policies") or {},
            reuse=payload.get("reuse", True),
            log=log,
        )
        res["companion_version"] = COMPANION_VERSION
        return res
    except Exception as e:
        return {"ok": False, "error": "derivative_generation_failed", "detail": str(e)}


def cap_media_make_reel(ctx: ActionContext) -> dict:
    """Cut one vertical reel + poster frame from a mirrored master and upload it.

    payload: {plan_id, source_asset_id, source_url, start_seconds,
              duration_seconds, upload_video_url, upload_thumb_url}
    Pure local FFmpeg — no model calls, no Lovable credits. The master is
    range-read over HTTPS, never fully downloaded, and never modified.
    """
    payload = ctx.payload or {}
    required = ("plan_id", "source_asset_id", "source_url",
                "upload_video_url", "upload_thumb_url")
    missing = [k for k in required if not payload.get(k)]
    if missing:
        return {"ok": False, "error": "missing_payload_fields", "fields": missing}
    try:
        import importlib
        import media_reel_worker as mrw  # type: ignore
        mrw = importlib.reload(mrw)
        res = mrw.make_reel(
            plan_id=str(payload["plan_id"]),
            source_asset_id=str(payload["source_asset_id"]),
            source_url=str(payload["source_url"]),
            start_seconds=float(payload.get("start_seconds") or 0),
            duration_seconds=float(payload.get("duration_seconds") or 30),
            upload_video_url=str(payload["upload_video_url"]),
            upload_thumb_url=str(payload["upload_thumb_url"]),
            log=log,
        )
        res["companion_version"] = COMPANION_VERSION
        return res
    except Exception as e:
        return {"ok": False, "error": "reel_generation_failed", "detail": str(e)}





def cap_media_local_inventory(ctx: ActionContext) -> dict:
    """Map local master files on Ground Zero: path, size, mtime, probe metadata.

    payload: {roots: [path,...], patterns?: [".mp4",".mov"], probe?: bool,
              name_contains?: str, limit?: int}
    Used to build the Carl Boyd readiness inventory from verified local truth
    instead of guessing, and to avoid re-downloading multi-GB masters.
    """
    payload = ctx.payload or {}
    roots = payload.get("roots") or []
    if isinstance(roots, str):
        roots = [roots]
    exts = [e.lower() for e in (payload.get("patterns") or [".mp4", ".mov", ".m4v", ".mkv", ".avi"])]
    needle = str(payload.get("name_contains") or "").lower().strip()
    do_probe = bool(payload.get("probe", True))
    limit = int(payload.get("limit") or 400)

    items: list[dict] = []
    scanned_roots: list[dict] = []
    try:
        mod = _ffmpeg_module()
    except Exception:
        mod = None
    for root in roots:
        p = Path(str(root))
        info = {"root": str(p), "exists": p.exists(), "files": 0}
        if not p.exists():
            scanned_roots.append(info)
            continue
        try:
            for f in p.rglob("*"):
                if len(items) >= limit:
                    break
                if not f.is_file() or f.suffix.lower() not in exts:
                    continue
                if needle and needle not in f.name.lower():
                    continue
                try:
                    st = f.stat()
                except Exception:
                    continue
                rec = {
                    "path": str(f),
                    "file_name": f.name,
                    "size_bytes": st.st_size,
                    "modified_at": datetime.fromtimestamp(st.st_mtime, tz=timezone.utc).isoformat(),
                }
                if do_probe and mod:
                    pr = mod.probe(str(f))
                    if pr.get("ok"):
                        rec.update({
                            "duration_seconds": pr.get("duration_seconds"),
                            "width": pr.get("width"),
                            "height": pr.get("height"),
                            "container": pr.get("container"),
                            "video_codec": pr.get("video_codec"),
                            "audio_codec": pr.get("audio_codec"),
                        })
                    else:
                        rec["probe_error"] = pr.get("error")
                items.append(rec)
                info["files"] += 1
        except Exception as e:
            info["error"] = str(e)
        scanned_roots.append(info)

    return {
        "ok": True,
        "roots": scanned_roots,
        "count": len(items),
        "items": items,
        "ffmpeg_available": bool(mod and mod.read_config().get("ffprobe")),
        "companion_version": COMPANION_VERSION,
    }


def _detect_local_drives(include_system: bool = False) -> list[dict]:
    """Enumerate attached drives (external/USB first). Windows + POSIX."""
    drives: list[dict] = []
    if os.name == "nt":
        import ctypes
        import string
        kernel = ctypes.windll.kernel32
        mask = kernel.GetLogicalDrives()
        for i, letter in enumerate(string.ascii_uppercase):
            if not (mask >> i) & 1:
                continue
            root = f"{letter}:\\\\"
            try:
                dtype = kernel.GetDriveTypeW(ctypes.c_wchar_p(root))
            except Exception:
                dtype = 0
            # 2 = removable, 3 = fixed, 4 = network, 5 = cdrom
            if dtype not in (2, 3):
                continue
            is_system = letter.upper() == "C"
            if is_system and not include_system:
                continue
            label = ""
            try:
                buf = ctypes.create_unicode_buffer(1024)
                fsbuf = ctypes.create_unicode_buffer(1024)
                kernel.GetVolumeInformationW(
                    ctypes.c_wchar_p(root), buf, 1024, None, None, None, fsbuf, 1024)
                label = buf.value
            except Exception:
                pass
            drives.append({
                "root": root,
                "volume_label": label,
                "kind": "removable" if dtype == 2 else "fixed",
                "is_system": is_system,
            })
        # Removable/external drives are what Jason means by "my external drive".
        drives.sort(key=lambda d: (d["kind"] != "removable", d["root"]))
    else:
        for base in ("/Volumes", "/media", "/mnt"):
            p = Path(base)
            if not p.exists():
                continue
            try:
                for child in p.iterdir():
                    if child.is_dir():
                        drives.append({"root": str(child), "volume_label": child.name,
                                       "kind": "removable", "is_system": False})
            except Exception:
                continue
    return drives


def _classify_media_local_ingest_receipt(body: object, scanned: int) -> dict:
    """Require a durable K ingest event and one verifiable outcome per source file.

    A transport 200 is not a completed ingest. Unknown writes must not be
    automatically replayed because asset changes may already have committed.
    """
    unverified = {"ok": False, "error": "ingest_receipt_unverified",
                  "retry_prohibited": True}
    if not isinstance(body, dict):
        return unverified
    # The K ingest handler legitimately returns a 409 after some writes have
    # committed. Preserve its receipt for reconciliation, never replay blindly.
    partial_declared = (
        body.get("ok") is False
        and body.get("error") == "media_local_ingest_incomplete"
        and body.get("retry_prohibited") is True
    )
    if body.get("ok") is not True and not partial_declared:
        return unverified
    receipt_id = body.get("audit_receipt_id")
    matched, created = body.get("matched"), body.get("created")
    if not isinstance(receipt_id, str) or not receipt_id.strip():
        return unverified
    if (not isinstance(scanned, int) or scanned < 1
            or type(matched) is not int or type(created) is not int
            or matched < 0 or created < 0 or matched + created > scanned):
        return unverified

    rows = body.get("results")
    if not isinstance(rows, list) or len(rows) != scanned:
        return unverified
    accepted_rows = [row for row in rows
                     if isinstance(row, dict) and row.get("status")
                     in ("linked_local_master", "registered_local_master")]
    if (len(accepted_rows) != matched + created
            or sum(row["status"] == "linked_local_master" for row in accepted_rows) != matched
            or sum(row["status"] == "registered_local_master" for row in accepted_rows) != created
            or any(not isinstance(row.get("asset_id"), str)
                   or not row["asset_id"].strip() for row in accepted_rows)):
        return unverified

    accepted = matched + created
    result = {"ok": accepted == scanned, "audit_receipt_id": receipt_id,
              "matched": matched, "created": created, "accepted": accepted,
              "rejected": scanned - accepted}
    if accepted != scanned:
        # A 200/ok:true that omits files is not an authoritative partial
        # receipt. Only the handler's explicit 409 schema is accepted.
        if not partial_declared:
            return unverified
        result.update(error="ingest_manifest_incomplete", retry_prohibited=True)
    elif body.get("ok") is not True:
        return unverified
    return result


def cap_media_local_ingest(ctx: ActionContext) -> dict:
    """Open attached drives, find master video files, and register them upstream.

    payload: {roots?: [path,...], include_system?: bool, name_contains?: str,
              series_tag?: str, owning_org?: str, owning_program?: str,
              approve?: bool, limit?: int, probe?: bool, min_size_mb?: int}

    Auto-detects external drives when no roots are given, walks them for video
    masters, probes duration locally with ffprobe, then POSTs the manifest to
    the media-local-ingest edge function. Existing library rows are relinked by
    file name so the multi-gigabyte masters never have to be re-downloaded.
    """
    payload = ctx.payload or {}
    roots = payload.get("roots") or []
    if isinstance(roots, str):
        roots = [roots]

    detected = _detect_local_drives(include_system=bool(payload.get("include_system")))
    if not roots:
        roots = [d["root"] for d in detected]
    if not roots:
        return {"ok": False, "error": "no_attached_drives_found",
                "hint": "plug the external drive in, or pass roots explicitly"}

    label_by_root = {d["root"]: d.get("volume_label") for d in detected}
    exts = [e.lower() for e in (payload.get("patterns") or [".mp4", ".mov", ".m4v", ".mkv", ".avi"])]
    needle = str(payload.get("name_contains") or "").lower().strip()
    try:
        limit = int(payload.get("limit") if payload.get("limit") is not None else 400)
    except (TypeError, ValueError, OverflowError):
        return {"ok": False, "error": "invalid_scan_limit", "max_items": 500}
    if limit < 1 or limit > 500:
        return {"ok": False, "error": "invalid_scan_limit", "max_items": 500}
    min_bytes = int(payload.get("min_size_mb") or 20) * 1024 * 1024
    do_probe = bool(payload.get("probe", True))
    skip_dirs = {"$recycle.bin", "system volume information", "windows",
                 "program files", "program files (x86)", "node_modules", "appdata"}

    try:
        mod = _ffmpeg_module()
    except Exception:
        mod = None

    items: list[dict] = []
    scanned: list[dict] = []
    scan_limit_exceeded = False
    for root in roots:
        p = Path(str(root))
        info = {"root": str(p), "exists": p.exists(), "files": 0,
                "volume_label": label_by_root.get(str(p))}
        if not p.exists():
            scanned.append(info)
            continue
        try:
            for f in p.rglob("*"):
                try:
                    if any(part.lower() in skip_dirs for part in f.parts):
                        continue
                    if not f.is_file() or f.suffix.lower() not in exts:
                        continue
                    st = f.stat()
                except Exception:
                    continue
                if st.st_size < min_bytes:
                    continue
                if needle and needle not in f.name.lower():
                    continue
                # Peek at the next eligible master before declaring the scan
                # complete. Stopping at the configured limit is not proof the
                # device has no more source files.
                if len(items) >= limit:
                    scan_limit_exceeded = True
                    break
                rec = {
                    "path": str(f),
                    "file_name": f.name,
                    "parent_path": str(f.parent),
                    "volume_label": info.get("volume_label"),
                    "size_bytes": st.st_size,
                    "modified_at": datetime.fromtimestamp(st.st_mtime, tz=timezone.utc).isoformat(),
                }
                if do_probe and mod:
                    pr = mod.probe(str(f))
                    if pr.get("ok"):
                        rec.update({
                            "duration_seconds": pr.get("duration_seconds"),
                            "width": pr.get("width"),
                            "height": pr.get("height"),
                        })
                    else:
                        rec["probe_error"] = pr.get("error")
                items.append(rec)
                info["files"] += 1
        except Exception as e:
            info["error"] = str(e)
        scanned.append(info)
        if scan_limit_exceeded:
            break

    if not items:
        return {"ok": False, "error": "no_master_files_found", "roots": scanned,
                "detected_drives": detected, "companion_version": COMPANION_VERSION}

    creds = load_credentials()
    if not creds:
        return {"ok": False, "error": "device_not_enrolled"}
    device_id, device_key = creds

    try:
        r = requests.post(
            f"{FUNCTIONS_BASE}/media-local-ingest",
            headers={
                "apikey": SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
                "x-device-id": device_id,
                "x-device-key": device_key,
            },
            json={
                "items": items,
                "series_tag": payload.get("series_tag"),
                "owning_org": payload.get("owning_org"),
                "owning_program": payload.get("owning_program"),
                "approve": bool(payload.get("approve")),
                "device_label": payload.get("device_label"),
            },
            timeout=180,
        )
        body = r.json() if r.content else {}
    except Exception as e:
        return {"ok": False, "error": "ingest_post_failed", "detail": str(e),
                "scanned": len(items), "roots": scanned,
                "retry_prohibited": True}

    if r.status_code == 409:
        # Project K returned durable per-file results, but not all source
        # entries were accepted. Expose the receipt and counts at top level.
        outcome = _classify_media_local_ingest_receipt(body, len(items))
        return {
            **outcome, "status": 409, "scanned": len(items),
            "roots": scanned, "detected_drives": detected,
            "scan_limit_exceeded": scan_limit_exceeded,
            "results": body.get("results", []) if isinstance(body, dict) else [],
            "companion_version": COMPANION_VERSION,
        }

    if r.status_code >= 400:
        return {"ok": False, "error": "ingest_rejected", "status": r.status_code,
                "body": body, "scanned": len(items),
                "retry_prohibited": bool(body.get("retry_prohibited")) if isinstance(body, dict) else True}

    outcome = _classify_media_local_ingest_receipt(body, len(items))
    scan_error = scan_limit_exceeded or any(
        not entry["exists"] or entry.get("error") for entry in scanned
    )
    if outcome.get("ok") and scan_error:
        # The posted manifest is durable, but the source inventory was not
        # exhausted. Do not mark the whole device ingestion complete.
        outcome = {**outcome, "ok": False, "error": "local_scan_incomplete",
                   "retry_prohibited": True}
    return {
        **outcome,
        "scan_limit_exceeded": scan_limit_exceeded,
        "detected_drives": detected,
        "roots": scanned,
        "scanned": len(items),
        "results": body.get("results", []) if isinstance(body, dict) else [],
        "companion_version": COMPANION_VERSION,
    }




def cap_linkedin_content_migrate(ctx: ActionContext) -> dict:
    """Move content off a RETIRED LinkedIn alias profile onto the canonical one.

    Read-only on the source profile: harvests recent activity text + permalinks,
    then posts the manifest to the linkedin-content-migrate edge function which
    records the ledger row and enqueues the repost through the normal publish
    rail (identity guard still applies). Never posts directly from here.
    """
    if _harvest_linkedin_posts is None:
        return {"ok": False, "error": "multi_platform_publisher_missing"}
    p = ctx.payload or {}
    sources = p.get("source_handles")
    if isinstance(sources, str):
        sources = [sources]
    if not sources:
        one = p.get("source_handle")
        sources = [one] if one else []
    if not sources:
        return {"ok": False, "error": "source_handles_required"}
    limit = int(p.get("limit") or 25)
    max_repost = int(p.get("max_repost") or 10)
    auto_repost = bool(p.get("auto_repost", True))

    creds = load_credentials()
    if not creds:
        return {"ok": False, "error": "device_not_enrolled"}
    device_id, device_key = creds

    out = []
    for src in sources:
        harvest = _run_browser_publisher_isolated(
            _harvest_linkedin_posts,
            profile_slug=str(src),
            limit=limit,
        )
        entry = {
            "source_handle": src,
            "harvest_ok": bool(harvest.get("ok")),
            "harvest_error": harvest.get("error"),
            "items_found": len(harvest.get("items") or []),
            "screenshot_path": harvest.get("screenshot_path"),
            "notes": (harvest.get("notes") or [])[:10],
        }
        items = harvest.get("items") or []
        if harvest.get("ok") and items:
            try:
                r = requests.post(
                    f"{FUNCTIONS_BASE}/linkedin-content-migrate",
                    headers={
                        "apikey": SUPABASE_ANON_KEY,
                        "Content-Type": "application/json",
                        "x-device-id": device_id,
                        "x-device-key": device_key,
                    },
                    json={
                        "source_handle": src,
                        "items": items,
                        "auto_repost": auto_repost,
                        "max_repost": max_repost,
                    },
                    timeout=180,
                )
                body = r.json() if r.content else {}
                entry["ingest_status"] = r.status_code
                entry["queued"] = body.get("queued")
                entry["target_handle"] = body.get("target_handle")
                entry["ingest_error"] = body.get("error")
            except Exception as e:
                entry["ingest_error"] = f"ingest_post_failed:{e}"
        out.append(entry)

    return {
        "ok": any(e.get("harvest_ok") for e in out),
        "sources": out,
        "companion_version": COMPANION_VERSION,
    }


def _sha256_file(path: Path) -> str:
    """Return a streaming SHA-256 digest for a downloaded evidence artifact."""
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _portal_source_filename(url: str, index: int) -> str:
    """Deterministic safe filename for a verified source URL."""
    parsed = urllib.parse.urlparse(url)
    name = Path(parsed.path).name or f"official-source-{index}.html"
    return re.sub(r"[^A-Za-z0-9._\\\\-]", "_", name)[:180]


def cap_portal_traverse(ctx: ActionContext) -> dict:
    """Capture official sources, then walk a funder portal read-only.

    The broker may supply a source-locked work_plan. Every official source is
    downloaded through the existing allowlisted downloader before traversal,
    so Ground Zero returns durable artifacts instead of silently ignoring the
    evidence packet. Traversal itself remains structurally unable to submit.
    """
    run_id = str(ctx.payload.get("run_id", "") or "").strip()
    url = str(ctx.payload.get("portal_url", "") or "").strip()
    if not run_id or not url:
        return {"ok": False, "error": "run_id_and_portal_url_required"}

    work_plan = ctx.payload.get("work_plan") or {}
    if not isinstance(work_plan, dict):
        work_plan = {}
    official_sources = work_plan.get("official_sources") or []
    if not isinstance(official_sources, list):
        official_sources = []

    source_dir = DOWNLOAD_DIR / "grant-sources" / run_id
    source_downloads: list[dict] = []
    for index, source_url in enumerate(official_sources, start=1):
        if not isinstance(source_url, str) or not source_url.startswith("https://"):
            source_downloads.append({
                "url": str(source_url)[:300],
                "ok": False,
                "error": "invalid_official_source_url",
            })
            continue
        source_ctx = ActionContext(
            action_id=f"{ctx.action_id}-source-{index}",
            capability="download_url_to_folder",
            action_type="download_url_to_folder",
            payload={
                "url": source_url,
                "folder": str(source_dir),
                "filename": _portal_source_filename(source_url, index),
            },
        )
        outcome = cap_download_url_to_folder(source_ctx)
        if outcome.get("ok") is True and outcome.get("path"):
            try:
                artifact_path = Path(str(outcome["path"]))
                outcome["sha256"] = _sha256_file(artifact_path)
                outcome["downloaded_at"] = datetime.now(timezone.utc).isoformat()
            except Exception as exc:  # noqa: BLE001
                outcome["ok"] = False
                outcome["error"] = f"source_hash_failed:{str(exc)[:240]}"
        source_downloads.append({"url": source_url, **outcome})

    worker = Path(__file__).with_name("portal_traversal_worker.py")
    if not worker.exists():
        return {
            "ok": False,
            "error": "portal_traversal_worker_missing",
            "official_source_downloads": source_downloads,
        }
    try:
        proc = subprocess.run(
            [sys.executable, str(worker), "--run-id", run_id, "--url", url],
            capture_output=True, text=True, timeout=900,
        )
        return {
            "ok": proc.returncode == 0,
            "run_id": run_id,
            "exit_code": proc.returncode,
            "stdout": (proc.stdout or "")[-4000:],
            "stderr": (proc.stderr or "")[-2000:],
            "task_instructions_present": bool(ctx.payload.get("instructions")),
            "acceptance_tests": work_plan.get("acceptance_tests") or [],
            "expected_artifacts": work_plan.get("expected_artifacts") or [],
            "official_source_downloads": source_downloads,
            "official_sources_requested": len(official_sources),
            "official_sources_downloaded": sum(
                1 for item in source_downloads if item.get("ok") is True
            ),
        }
    except subprocess.TimeoutExpired:
        return {
            "ok": False,
            "error": "traversal_timeout",
            "run_id": run_id,
            "official_source_downloads": source_downloads,
        }
    except Exception as exc:  # noqa: BLE001
        return {
            "ok": False,
            "error": str(exc)[:400],
            "run_id": run_id,
            "official_source_downloads": source_downloads,
        }


CAPABILITY_HANDLERS: dict[str, Callable[[ActionContext], dict]] = {

    # Tier 1
    "capture_screenshot": cap_capture_screenshot,
    "read_file": cap_read_file,
    "write_file": cap_write_file,
    "launch_process": cap_launch_process,
    "elevate_powershell_script": cap_elevate_powershell_script,
    "run_check": cap_run_check,
    "run_local_script": cap_run_local_script,
    "platform_persistence_repair": cap_platform_persistence_repair,
    # Production repair requests use this equivalent capability name. Keep it
    # on the same allowlisted handler; no arbitrary command path is introduced.
    "desktop_commander_repair": cap_desktop_commander_repair,

    # Tier 2
    "open_url": cap_open_url,
    "connector_escort": cap_connector_escort,
    "portal_traverse_via_browser": cap_portal_traverse,
    "open_file": cap_open_file,
    "reveal_in_explorer": cap_reveal_in_explorer,
    "read_clipboard": cap_read_clipboard,
    "write_clipboard": cap_write_clipboard,
    # Tier 3 (desktop side)
    "append_to_file": cap_append_to_file,
    "download_url_to_folder": cap_download_url_to_folder,
    # Tier 3 — Meta Graph API publishing (creds loaded from local keyring)
    "meta_status": cap_meta_status,
    "meta_publish": cap_meta_publish,
    "meta_publish_photo": cap_meta_publish_photo,
    "meta_publish_video": cap_meta_publish_video,
    "meta_publish_reel": cap_meta_publish_reel,
    "meta_post_metrics": cap_meta_post_metrics,
    "meta_refresh_token": cap_meta_refresh_token,
    "meta_recent_log": cap_meta_recent_log,
    # Tier 3 — Meta Autopilot (auto-publish w/ guardrail holds + alerts)
    "meta_autopilot_publish": cap_meta_autopilot_publish,
    "meta_autopilot_holds": cap_meta_autopilot_holds,
    "meta_autopilot_alerts": cap_meta_autopilot_alerts,
    "meta_autopilot_history": cap_meta_autopilot_history,
    "meta_autopilot_release": cap_meta_autopilot_release,
    "meta_autopilot_classify": cap_meta_autopilot_classify,
    # Social account onboarding (Instagram, Threads, YouTube, LinkedIn, TikTok)
    "social_platform_status": cap_social_platform_status,
    "social_open_signup": cap_social_open_signup,
    "social_profile_draft": cap_social_profile_draft,
    "social_key_capture": cap_social_key_capture,
    "social_connection_test": cap_social_connection_test,
    "social_readiness_report": cap_social_readiness_report,
    # Page-level publishing destinations (Facebook Pages discovered under the
    # admin's personal profile; personal profile is auth-only and never posted from).
    "social_pages_discover": cap_social_pages_discover,
    "social_pages_test": cap_social_pages_test,
    # Meta Autofix (dry-run until META_AUTOPILOT_ENABLED=true)
    "browser_session": cap_browser_session,
    "browser_portal_login": cap_browser_portal_login,
    # Paperwork queue — autonomous non-signature form filling
    "form_autofill": cap_form_autofill,
    # Credit-independent Google Drive credential provisioning
    "google_credential_provision": cap_google_credential_provision,
    "invoke_edge_function": cap_invoke_edge_function,
    # Autonomous operational secret rotation (token never leaves Ground Zero)
    "secret_rotate": cap_secret_rotate,
    # Standing Integration & Credential Manager (onboard + maintain every tool)
    "integration_onboard": cap_integration_onboard,

    "meta_autofix_history": cap_meta_autofix_history,
    # Option 1 — browser-driven Page publishing via Jason's logged-in Chrome
    "browser_publish_facebook": cap_browser_publish_facebook,
    "browser_signin_facebook": cap_browser_signin_facebook,
    "browser_signin_instagram": cap_browser_signin_instagram,
    "browser_signin_linkedin": cap_browser_signin_linkedin,
    "browser_preflight_platform": cap_browser_preflight_platform,
    "rescue_windows": cap_rescue_windows,



    "browser_publish_facebook_reel": cap_browser_publish_facebook_reel,
    "browser_publish_instagram": cap_browser_publish_instagram,
    "browser_publish_instagram_reel": cap_browser_publish_instagram_reel,
    "browser_publish_linkedin": cap_browser_publish_linkedin,
    "recover_linkedin_permalink": cap_recover_linkedin_permalink,
    "linkedin_content_migrate": cap_linkedin_content_migrate,
    "browser_publish_youtube_short": cap_browser_publish_youtube_short,

    # Browser-driven Meta credential configurator (Graph Explorer → keyring)
    "meta_configure_via_browser": cap_meta_configure_via_browser,
    "meta_app_dashboard_configure": cap_meta_app_dashboard_configure,

    # Remote maintenance — download latest ZIP + re-exec (Ground Zero button)
    "self_update": cap_self_update,
    "rollback_last_update": cap_rollback_last_update,

    # Media engine — local FFmpeg playbook + derivative generation
    "ffmpeg_ensure": cap_ffmpeg_ensure,
    "ffmpeg_health": cap_ffmpeg_health,
    "ffmpeg_rollback": cap_ffmpeg_rollback,
    "media_generate_derivative": cap_media_generate_derivative,
    "media_make_reel": cap_media_make_reel,
    "media_local_inventory": cap_media_local_inventory,
    "media_local_ingest": cap_media_local_ingest,

    "restart_companion": cap_restart_companion,
    "browser_release_locks": cap_browser_release_locks,
    # Vendor credential vault (operational accounts — Home Depot Pro, suppliers, etc.)
    "vendor_login": cap_vendor_login,
    "email_fetch_verification_code": cap_email_fetch_verification_code,

    "vendor_signup": cap_vendor_signup,
    "vendor_action": cap_vendor_action,
}








# ---------------------------------------------------------------------------
# Action execution + result reporting
# ---------------------------------------------------------------------------

def report_result(device_id: str, device_key: str, action_id: str, result: dict) -> None:
    try:
        r = requests.post(
            COMPANION_URL,
            headers={
                "apikey": SUPABASE_ANON_KEY,
                "Content-Type": "application/json",
                "X-Device-Id": device_id,
                "X-Device-Key": device_key,
            },
            json={"action": "action_result", "action_id": action_id, "result": result},
            timeout=HTTP_TIMEOUT,
        )
        if r.status_code >= 400:
            log(f"  result POST -> HTTP {r.status_code} {r.text[:200]}")
    except Exception as e:
        log(f"  result POST failed: {e}")

def execute_action(device_id: str, device_key: str, action: dict) -> None:
    ctx = ActionContext(
        action_id=action["id"],
        capability=action.get("capability", ""),
        action_type=action.get("action_type", ""),
        payload=action.get("payload") or {},
        created_at=action.get("created_at"),
    )
    log(f"-> action {ctx.action_id} :: {ctx.capability} / {ctx.action_type}" +
        (f" created_at={ctx.created_at} boot_ts={BOOT_TS:.1f}" if ctx.action_type=="restart_companion" else ""))
    handler = CAPABILITY_HANDLERS.get(ctx.capability)
    if not handler:
        result = {"ok": False, "error": "unsupported_capability", "capability": ctx.capability}
    else:
        try:
            result = handler(ctx)
        except Exception as e:
            result = {"ok": False, "error": "handler_exception", "detail": str(e),
                      "trace": traceback.format_exc(limit=4)}
    log(f"   result: {json.dumps(result)[:300]}")
    report_result(device_id, device_key, ctx.action_id, result)

# ---------------------------------------------------------------------------
# Heartbeat loop
# ---------------------------------------------------------------------------

def _background_worker_report() -> dict:
    """Real process evidence for the always-on sibling workers.

    Advertising a capability is not proof of a running worker. Report both
    children started by this process and healthy workers reused from the durable
    registry so a companion restart never multiplies worker processes.
    """
    report: dict = {}
    for name, script_name, log_name, _loop in _BACKGROUND_WORKERS:
        entry: dict = {"script": script_name, "pid": None, "alive": False}
        proc = _BACKGROUND_WORKER_PROCS.get(name)
        if proc is not None:
            entry["pid"] = proc.pid
            entry["alive"] = proc.poll() is None
            entry["exit_code"] = proc.returncode
            entry["reused"] = False
        else:
            reused_pid = int(_BACKGROUND_WORKER_REUSED.get(name) or 0)
            if reused_pid:
                entry["pid"] = reused_pid
                entry["alive"] = _pid_alive(reused_pid)
                entry["reused"] = True
        try:
            log_path = Path(__file__).parent / log_name
            if log_path.exists():
                st = log_path.stat()
                entry["log"] = log_name
                entry["log_bytes"] = st.st_size
                entry["log_mtime"] = st.st_mtime
        except Exception:
            pass
        report[name] = entry
    return report


def _runtime_routing_and_build_evidence() -> dict:
    """Report Project K as live destination, without rewriting an old install.
    The legacy build URL remains in the local running_build.json audit record.
    """
    source = ""
    try:
        if RUNNING_BUILD_FILE.exists():
            raw = json.loads(RUNNING_BUILD_FILE.read_text(encoding="utf-8"))
            source = str(raw.get("build_ref") or "")
    except (OSError, ValueError, TypeError):
        source = ""
    is_legacy = "pefatniumnrxwbgnwvvh" in source
    return {
        "production_project_ref": SUPABASE_PROJECT_REF,
        "production_companion_url": COMPANION_URL,
        "companion_build_ref": source if source and not is_legacy else None,
        "installed_build_source_class": "historical_legacy_release" if is_legacy else ("recorded_current_release" if source else "source_unrecorded"),
        "historical_build_ref_sha256": hashlib.sha256(source.encode("utf-8")).hexdigest() if is_legacy else None,
    }


def status_snapshot() -> dict:
    return {
        **_runtime_routing_and_build_evidence(),
        "hostname": socket.gethostname(),
        "os": f"{platform.system()} {platform.release()}",
        "python": sys.version.split()[0],
        "cwd": str(Path.cwd()),
        "ts": time.time(),
        "pid": os.getpid(),
        "instance_id": INSTANCE_ID,
        "boot_ts": BOOT_TS,
        "companion_version": COMPANION_VERSION,
        "keepalive_script_present": (_companion_script_dir() / "unk_keepalive.ps1").exists(),
        "background_workers": _background_worker_report(),
        "singleton_owner": _read_singleton_lock(),
        "capabilities": sorted(CAPABILITY_HANDLERS.keys()),
    }


def heartbeat(device_id: str, device_key: str) -> dict:
    r = requests.post(
        COMPANION_URL,
        headers={
            "apikey": SUPABASE_ANON_KEY,
            "Content-Type": "application/json",
            "X-Device-Id": device_id,
            "X-Device-Key": device_key,
        },
        json={"action": "heartbeat", "status": status_snapshot()},
        timeout=HTTP_TIMEOUT,
    )
    if r.status_code == 401:
        fatal("Device unauthorized. Re-run with --enroll.")
    if r.status_code != 200:
        raise RuntimeError(f"heartbeat HTTP {r.status_code}: {r.text[:300]}")
    return r.json()

def _windows_prevent_sleep(enable: bool) -> None:
    """Keep Windows awake (screen + system) while the companion is running.
    ES_CONTINUOUS=0x80000000, ES_SYSTEM_REQUIRED=0x00000001, ES_AWAYMODE_REQUIRED=0x00000040.
    Passing ES_CONTINUOUS alone re-enables normal sleep. No-op on non-Windows."""
    if os.name != "nt":
        return
    try:
        import ctypes
        if enable:
            ES_CONTINUOUS = 0x80000000
            ES_SYSTEM_REQUIRED = 0x00000001
            ES_AWAYMODE_REQUIRED = 0x00000040
            ctypes.windll.kernel32.SetThreadExecutionState(
                ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_AWAYMODE_REQUIRED
            )
            log("sleep guard: Windows sleep + away-mode DISABLED while companion is running.")
        else:
            ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
    except Exception as e:
        log(f"sleep guard: could not set execution state ({e})")


HEARTBEAT_SIDECAR = COMPANION_DIR / "heartbeat.json"
PENDING_UPDATE_TOKEN_FILE = COMPANION_DIR / "pending_update_token.json"


def _write_heartbeat_sidecar(extra: dict | None = None) -> None:
    """Atomic write of a small heartbeat sidecar file that the on-device
    unk_supervisor.py reads to decide health. No network required."""
    try:
        payload = {
            "at": time.time(),
            "iso": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "companion_version": COMPANION_VERSION,
            "pid": os.getpid(),
            "instance_id": INSTANCE_ID,
            "boot_ts": BOOT_TS,
            "local_process_alive": True,
        }
        payload.update(_runtime_routing_and_build_evidence())
        if extra: payload.update(extra)
        # Windows readers (supervisor, antivirus, health collectors) can
        # briefly lock the destination. Use a unique temp file and bounded
        # retries so one transient sharing violation cannot erase the signal.
        tmp = HEARTBEAT_SIDECAR.with_name(
            f".{HEARTBEAT_SIDECAR.name}.{os.getpid()}.{time.time_ns()}.tmp"
        )
        try:
            tmp.write_text(json.dumps(payload), encoding="utf-8")
            for attempt in range(5):
                try:
                    os.replace(tmp, HEARTBEAT_SIDECAR)
                    break
                except PermissionError:
                    if attempt == 4:
                        raise
                    time.sleep(0.05 * (attempt + 1))
        finally:
            try:
                tmp.unlink(missing_ok=True)
            except OSError:
                pass
    except Exception as e:
        log(f"heartbeat sidecar write failed: {e}")


def _cloud_backoff_with_local_liveness(seconds: float, consecutive_errors: int) -> None:
    """Keep the native watchdog informed during a Project K/cloud outage.

    This is a LOCAL process heartbeat only, never a claim that remote Auth,
    the Data API, or a platform write worked. Bound each sleep to 20 seconds
    (well below the supervisor's 180-second stale threshold) while preserving
    the original total retry delay, single-instance owner and cloud failure.
    """
    remaining = max(0.0, float(seconds))
    while remaining > 0:
        interval = min(20.0, remaining)
        time.sleep(interval)
        remaining -= interval
        _write_heartbeat_sidecar({
            "cloud_ok": False,
            "cloud_state": "retry_wait",
            "consecutive_cloud_errors": consecutive_errors,
        })


def _ack_pending_update_token_if_any() -> bool:
    """If self_update+restart_companion left us a token, POST an ack to the
    platform's desktop-supervisor-report so the two-phase update verifier
    can move from 'staged' -> 'verifying'. Delete the token file after."""
    if not PENDING_UPDATE_TOKEN_FILE.exists():
        return True
    try:
        payload = json.loads(PENDING_UPDATE_TOKEN_FILE.read_text())
        token = payload.get("token")
        creds = load_credentials()
        if not token or not creds:
            return False
        did, dkey = creds
        r = requests.post(
            f"{FUNCTIONS_BASE}/desktop-supervisor-report",
            headers={
                "apikey": SUPABASE_ANON_KEY,
                "Authorization": f"Bearer {SUPABASE_ANON_KEY}",
                "Content-Type": "application/json",
                "X-Device-Id": did,
                "X-Device-Key": dkey,
            },
            json={"action": "ack_update_token", "token": token},
            timeout=HTTP_TIMEOUT,
        )
        log(f"post-update token ack -> HTTP {r.status_code} {r.text[:200]}")
        if r.status_code == 200:
            try:
                body = r.json()
            except Exception:
                body = {}
            if body.get("ok") is True or body.get("reason") == "token_not_active":
                try: PENDING_UPDATE_TOKEN_FILE.unlink()
                except Exception: pass
                return True
        return False
    except Exception as e:
        log(f"post-update token ack failed: {e}")
        return False


SINGLETON_LOCK_FILE = COMPANION_DIR / "companion.lock"
INSTANCE_REGISTRY_FILE = COMPANION_DIR / "companion_instances.json"


def _pid_alive(pid: int) -> bool:
    if not pid or pid == os.getpid():
        return pid == os.getpid()
    try:
        if sys.platform == "win32":
            r = subprocess.run(["tasklist", "/FI", f"PID eq {pid}"], capture_output=True, text=True, timeout=15)
            return str(pid) in (r.stdout or "")
        os.kill(pid, 0)
        return True
    except Exception:
        return False


def _terminate_pid(pid: int) -> bool:
    try:
        if sys.platform == "win32":
            subprocess.run(["taskkill", "/PID", str(pid), "/F"], capture_output=True, text=True, timeout=20)
        else:
            os.kill(pid, 9)
        return True
    except Exception:
        return False


def _read_singleton_lock() -> dict:
    try:
        return json.loads(SINGLETON_LOCK_FILE.read_text())
    except Exception:
        return {}


def _write_singleton_lock() -> None:
    try:
        SINGLETON_LOCK_FILE.write_text(json.dumps({
            "pid": os.getpid(),
            "instance_id": INSTANCE_ID,
            "companion_version": COMPANION_VERSION,
            "boot_ts": BOOT_TS,
        }))
    except Exception as e:
        log(f"singleton lock write failed: {e}")


def acquire_singleton() -> None:
    """Exactly one companion process may own this device.

    Duplicate companions (often stale builds left over from restarts) each
    claim device actions, so a job can be picked up by an OLD build that no
    longer supports the requested capability. Newest boot wins: this process
    terminates any older live holder, and refuses to start if a NEWER one is
    already running.
    """
    prior = _read_singleton_lock()
    pid = int(prior.get("pid") or 0)
    if pid and pid != os.getpid() and _pid_alive(pid):
        if float(prior.get("boot_ts") or 0) > BOOT_TS:
            log(f"Newer companion already running (pid={pid}, {prior.get('companion_version')}). Exiting.")
            raise SystemExit(0)
        log(f"Terminating stale companion pid={pid} version={prior.get('companion_version')}")
        _terminate_pid(pid)
        time.sleep(2)

    # Sweep every previously-seen companion PID. The lock only tracks the last
    # writer; older builds started before the lock existed are invisible to it
    # and would keep claiming device actions with outdated capabilities.
    try:
        seen = json.loads(INSTANCE_REGISTRY_FILE.read_text()) if INSTANCE_REGISTRY_FILE.exists() else []
    except Exception:
        seen = []
    for other in seen:
        try:
            opid = int(other)
        except Exception:
            continue
        if opid != os.getpid() and _pid_alive(opid):
            log(f"Terminating duplicate companion pid={opid}")
            _terminate_pid(opid)
    try:
        INSTANCE_REGISTRY_FILE.write_text(json.dumps([os.getpid()]))
    except Exception:
        pass

    _write_singleton_lock()



def _singleton_still_ours() -> bool:
    cur = _read_singleton_lock()
    if not cur:
        _write_singleton_lock()
        return True
    return str(cur.get("instance_id")) == INSTANCE_ID


def run_loop(device_id: str, device_key: str) -> None:
    _windows_prevent_sleep(True)
    log(f"Companion online. device_id={device_id} polling every {POLL_SECONDS}s.")
    log(f"Capabilities: {sorted(CAPABILITY_HANDLERS.keys())}")
    _ack_pending_update_token_if_any()
    _write_heartbeat_sidecar({"boot": True})
    consecutive_errors = 0
    last_cloud_ok = None
    while True:
        try:
            if not _singleton_still_ours():
                log("Another companion instance took ownership of this device. Exiting cleanly.")
                raise SystemExit(0)

            # Local liveness must not depend on the cloud heartbeat. During an
            # internet outage the process is still healthy, so write the
            # sidecar before the network call to stop supervisor restart loops.
            _write_heartbeat_sidecar({"cloud_ok": last_cloud_ok, "cloud_state": "checking",
                                      "consecutive_cloud_errors": consecutive_errors})
            _ack_pending_update_token_if_any()
            data = heartbeat(device_id, device_key)
            consecutive_errors = 0  # healthy tick
            last_cloud_ok = True
            _write_heartbeat_sidecar({"cloud_ok": True, "cloud_state": "connected",
                                      "consecutive_cloud_errors": 0})

            pending = data.get("pending_actions") or []
            if pending:
                log(f"heartbeat ok :: {len(pending)} pending action(s)")
                for action in pending:
                    # Browser publishing can legitimately run longer than the
                    # supervisor's stale-heartbeat threshold. Keep local
                    # liveness current while an action is executing so the
                    # supervisor never kills and replays the same browser job.
                    action_done = threading.Event()
                    action_id = str(action.get("id") or "unknown")

                    def _action_liveness_tick() -> None:
                        while not action_done.wait(20):
                            _write_heartbeat_sidecar({
                                "cloud_ok": True,
                                "action_in_progress": action_id,
                                "consecutive_cloud_errors": 0,
                            })

                    liveness_thread = threading.Thread(
                        target=_action_liveness_tick,
                        name=f"unk-action-liveness-{action_id[:8]}",
                        daemon=True,
                    )
                    liveness_thread.start()
                    try:
                        execute_action(device_id, device_key, action)
                    except Exception as ae:
                        log(f"action execution error (continuing): {ae}")
                    finally:
                        action_done.set()
                        liveness_thread.join(timeout=1)
                        _write_heartbeat_sidecar({
                            "cloud_ok": True,
                            "action_in_progress": None,
                            "consecutive_cloud_errors": 0,
                        })
            # Honor a restart_companion request AFTER results are posted.
            if _RESTART_REQUESTED.get("pending"):
                log(f"Restart requested ({_RESTART_REQUESTED.get('reason')}, strategy={_RESTART_REQUESTED.get('strategy')}).")
                if _RESTART_REQUESTED.get("strategy") == "supervisor_exit":
                    log("Exiting intentionally so UnkSupervisor proves relaunch.")
                    raise SystemExit(0)
                log("Re-executing current Python process…")
                try:
                    time.sleep(1)
                    os.execv(sys.executable, [sys.executable, os.path.abspath(__file__), *[a for a in sys.argv[1:] if a not in ("--enroll",)]])
                except Exception as re_exc:
                    log(f"os.execv failed ({re_exc}); exiting so supervisor can relaunch.")
                    raise SystemExit(0)

        except KeyboardInterrupt:
            log("Stopped by user.")
            return
        except SystemExit:
            # heartbeat() calls fatal() on 401 -> SystemExit. Let the supervisor
            # restart us; do NOT die silently.
            log("Fatal auth/system exit — asking supervisor for a fresh process.")
            raise
        except Exception as e:
            consecutive_errors += 1
            last_cloud_ok = False
            _write_heartbeat_sidecar({"cloud_ok": False, "cloud_state": "error",
                "consecutive_cloud_errors": consecutive_errors, "last_cloud_error": str(e)[:300]})
            backoff = min(POLL_SECONDS * (2 ** min(consecutive_errors, 4)), 300)
            log(f"heartbeat error #{consecutive_errors} ({e}); sleeping {backoff}s before retry")
            _cloud_backoff_with_local_liveness(backoff, consecutive_errors)
            continue
        time.sleep(POLL_SECONDS)


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

_BACKGROUND_WORKER_PROCS: dict = {}
_BACKGROUND_WORKER_REUSED: dict[str, int] = {}

# Background workers that must always be alive alongside the companion.
# Doctrine: no operator ever launches these by hand. If a worker is missing,
# the corresponding rail silently stops.
_BACKGROUND_WORKERS = (
    ("audio-worker", "media_audio_worker.py", "unk_audio_worker.log", "300"),
    ("mirror-worker", "media_mirror_worker.py", "unk_mirror_worker.log", "300"),
)


def _registered_background_worker_pids() -> dict[str, int]:
    try:
        raw = json.loads(BACKGROUND_WORKER_REGISTRY_FILE.read_text())
        if not isinstance(raw, dict):
            return {}
        return {
            str(name): int(pid)
            for name, pid in raw.items()
            if str(pid).isdigit() and int(pid) > 0
        }
    except Exception:
        return {}


def _discover_background_worker_pids(script_name: str) -> list[int]:
    """Find existing Windows workers by exact script basename.

    The registry is the fast path. CIM discovery repairs old installations that
    predate the registry and lets startup collapse historical duplicates.
    """
    found: list[int] = []
    for name, pid in _registered_background_worker_pids().items():
        if name.endswith(script_name) and _pid_alive(pid):
            found.append(pid)
    if sys.platform != "win32":
        return sorted(set(found))
    safe = script_name.replace("'", "''")
    command = (
        "Get-CimInstance Win32_Process -Filter \\"Name LIKE 'python%'\\" | "
        f"Where-Object {{ $_.CommandLine -like '*{safe}*' }} | "
        "Select-Object -ExpandProperty ProcessId"
    )
    try:
        run = subprocess.run(
            ["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", command],
            capture_output=True,
            text=True,
            timeout=30,
            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
        )
        for line in (run.stdout or "").splitlines():
            value = line.strip()
            if value.isdigit() and int(value) != os.getpid():
                found.append(int(value))
    except Exception:
        pass
    return sorted(set(pid for pid in found if _pid_alive(pid)))


def _write_background_worker_registry() -> None:
    """Atomically update OUR media workers without erasing other owners' PIDs.

    The registry is a name->PID mapping, not an array. Another supervisor may
    register its own workers (for example ai-worker). Never normalize the
    registry on module import or silently discard unknown worker owners.
    """
    managed = {f"{name}:{script}" for name, script, _log, _loop in _BACKGROUND_WORKERS}
    payload: dict[str, int] = {}
    try:
        if BACKGROUND_WORKER_REGISTRY_FILE.exists():
            existing = json.loads(BACKGROUND_WORKER_REGISTRY_FILE.read_text(encoding="utf-8"))
            if not isinstance(existing, dict):
                raise ValueError("background_worker_registry_not_mapping")
            for key, pid in existing.items():
                if (isinstance(key, str) and key not in managed
                        and not isinstance(pid, bool) and str(pid).isdigit()
                        and int(pid) > 0):
                    payload[key] = int(pid)
    except (OSError, ValueError, TypeError) as exc:
        # A malformed/unreadable registry must remain intact for repair;
        # overwriting it would erase other workers' recovery evidence.
        print(f"[background-workers] registry read failed: {type(exc).__name__}")
        return
    for name, script_name, _log_name, _loop in _BACKGROUND_WORKERS:
        # Windows mirror PID truth belongs to the native keepalive health receipt.
        if sys.platform == "win32" and name == "mirror-worker" and script_name == "media_mirror_worker.py":
            continue
        proc = _BACKGROUND_WORKER_PROCS.get(name)
        if proc is not None and proc.poll() is None:
            payload[f"{name}:{script_name}"] = proc.pid
            continue
        reused = int(_BACKGROUND_WORKER_REUSED.get(name) or 0)
        if reused and _pid_alive(reused):
            payload[f"{name}:{script_name}"] = reused
    try:
        tmp = BACKGROUND_WORKER_REGISTRY_FILE.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(payload))
        os.replace(tmp, BACKGROUND_WORKER_REGISTRY_FILE)
    except Exception as exc:
        print(f"[background-workers] registry write failed: {exc}")

def _spawn_background_worker(name: str, script_name: str, log_name: str, loop_seconds: str) -> None:
    """Reuse one healthy worker and terminate historical duplicates before spawn."""
    # Windows keepalive is the sole mirror startup authority. Do not discover,
    # terminate, register, or spawn mirror PIDs from this competing path.
    if sys.platform == "win32" and name == "mirror-worker" and script_name == "media_mirror_worker.py":
        print("[mirror-worker] startup delegated to native Windows keepalive")
        return
    try:
        existing = _discover_background_worker_pids(script_name)
        if existing:
            keep = existing[-1]
            for duplicate in existing[:-1]:
                _terminate_pid(duplicate)
            _BACKGROUND_WORKER_REUSED[name] = keep
            _write_background_worker_registry()
            print(
                f"[{name}] reused pid={keep}; "
                f"removed_duplicates={max(0, len(existing) - 1)}"
            )
            return

        worker = Path(__file__).parent / script_name
        if not worker.exists():
            print(f"[{name}] script not found at {worker}, skipping")
            return
        log_path = Path(__file__).parent / log_name
        log_fh = open(log_path, "ab")
        creationflags = 0
        if sys.platform == "win32":
            creationflags = getattr(subprocess, "CREATE_NO_WINDOW", 0)
        proc = subprocess.Popen(
            [sys.executable, str(worker), "--loop", loop_seconds],
            stdout=log_fh, stderr=log_fh,
            cwd=str(worker.parent),
            creationflags=creationflags,
        )
        _BACKGROUND_WORKER_PROCS[name] = proc
        _write_background_worker_registry()
        print(f"[{name}] spawned pid={proc.pid} log={log_path}")
    except Exception as exc:
        print(f"[{name}] failed to spawn: {exc}")


def _spawn_background_workers() -> None:
    for name, script_name, log_name, loop_seconds in _BACKGROUND_WORKERS:
        _spawn_background_worker(name, script_name, log_name, loop_seconds)


def main() -> None:

    ap = argparse.ArgumentParser(description="Unk Desktop Companion")
    ap.add_argument("--enroll", action="store_true", help="Force re-enrollment")
    ap.add_argument("--status", action="store_true", help="One-shot heartbeat then exit")
    args = ap.parse_args()

    creds = None if args.enroll else load_credentials()
    if creds is None:
        creds = enroll_interactive()
    device_id, device_key = creds

    if args.status:
        data = heartbeat(device_id, device_key)
        print(json.dumps(data, indent=2))
        return

    acquire_singleton()
    _spawn_background_workers()
    run_loop(device_id, device_key)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        log("Stopped by user.")
    except SystemExit:
        raise
    except Exception as exc:
        log(f"FATAL: {exc}")
        try:
            with LOG_FILE.open("a", encoding="utf-8") as f:
                f.write(traceback.format_exc() + "\\n")
        except Exception:
            pass
        pause_before_exit()
        raise SystemExit(1)
`,Hr=`# install_supervisor.ps1 — one-time durable install for the Unk supervisor.
# Registers self-healing Scheduled Tasks:
#   - UnkSupervisor runs unk_supervisor.py under the signed-in user session.
#   - UnkSupervisorKeepAlive runs every 5 minutes and restarts/recreates
#     UnkSupervisor if Windows stops it, the task disappears, or its marker
#     goes stale.
#   - UnkSupervisorBootKeepAlive runs as SYSTEM at startup when the installer
#     has elevation; it repairs/starts the user-session supervisor as soon as
#     Windows has an interactive session available.
# Also installs a Startup-folder fallback that runs the keepalive script.
#
# Run from inside the extracted desktop-companion folder:
#   powershell -ExecutionPolicy Bypass -File .\\install_supervisor.ps1
#
# Important: verification failure no longer removes the scheduled tasks. If
# network, auth, or dependencies are temporarily bad, the keepalive remains
# installed and keeps retrying instead of leaving Ground Zero permanently dead.
param(
  [switch]$Uninstall,
  [switch]$RepairOnly,
  [switch]$SkipVerify
)

$ErrorActionPreference = "Stop"
Set-Location -Path $PSScriptRoot

# --- Self-relocate out of %TEMP% -------------------------------------------------
# Windows wipes %TEMP% on updates / Storage Sense / some sign-ins. If the installer
# was launched from an extracted zip in Temp, the resulting Scheduled Task would
# point to a folder that vanishes — which is exactly why Unk keeps "breaking every
# time I sign in." Copy the whole desktop-companion folder to a durable location
# and re-launch ourselves from there before registering anything.
$DurableRoot = Join-Path $env:LOCALAPPDATA "UnkCompanion"
$currentPath = $PSScriptRoot
$isTempPath = ($currentPath -like "*\\Temp\\*") -or ($currentPath -like "$env:TEMP*") -or ($currentPath -like "$env:TMP*")
if ($isTempPath -and -not $RepairOnly) {
  Write-Host "==> Detected install running from %TEMP%. Relocating to $DurableRoot so Unk survives reboots and temp cleanup." -ForegroundColor Cyan
  try {
    if (Test-Path $DurableRoot) {
      # Remove old copy so we get a clean set of files (preserves ~/.unk-companion state dir, which is elsewhere).
      Remove-Item -Path $DurableRoot -Recurse -Force -ErrorAction SilentlyContinue
    }
    New-Item -ItemType Directory -Force -Path $DurableRoot | Out-Null
    Copy-Item -Path (Join-Path $currentPath "*") -Destination $DurableRoot -Recurse -Force
    $durableInstaller = Join-Path $DurableRoot "install_supervisor.ps1"
    if (Test-Path $durableInstaller) {
      Write-Host "==> Re-launching installer from durable path: $durableInstaller" -ForegroundColor Cyan
      $argList = @("-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "\`"$durableInstaller\`"")
      if ($SkipVerify) { $argList += "-SkipVerify" }
      & powershell.exe @argList
      exit $LASTEXITCODE
    }
  } catch {
    Write-Host "==> Relocate failed ($($_.Exception.Message)); continuing from current path but Unk may break again on next temp cleanup." -ForegroundColor Yellow
  }
}


# --- Self-elevate if scheduled-task registration would require admin ---------
# On some Windows configurations Register-ScheduledTask against the root task
# path is denied for non-admin users (HRESULT 0x80070005). Unk runs unelevated
# by design, so when we detect we are not already admin we re-launch this
# installer via Start-Process -Verb RunAs. That triggers a UAC prompt for the
# interactive user; after they approve, the elevated copy registers the tasks
# and returns. RepairOnly runs (invoked by unk_keepalive) do NOT self-elevate
# — they stay unelevated and simply skip if they cannot write.
if (-not $RepairOnly) {
  try {
    $currentIdentity = [Security.Principal.WindowsIdentity]::GetCurrent()
    $currentPrincipal = New-Object Security.Principal.WindowsPrincipal($currentIdentity)
    $isCurrentAdmin = $currentPrincipal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  } catch { $isCurrentAdmin = $false }
  if (-not $isCurrentAdmin) {
    Write-Host "==> Not running elevated. Requesting UAC approval to register scheduled tasks..." -ForegroundColor Yellow
    $selfPath = $MyInvocation.MyCommand.Path
    if (-not $selfPath) { $selfPath = Join-Path $PSScriptRoot "install_supervisor.ps1" }
    $argList = @("-NoProfile","-ExecutionPolicy","Bypass","-File","\`"$selfPath\`"")
    if ($SkipVerify) { $argList += "-SkipVerify" }
    try {
      $proc = Start-Process -FilePath "powershell.exe" -ArgumentList $argList -Verb RunAs -Wait -PassThru
      Write-Host "==> Elevated installer exit code: $($proc.ExitCode)" -ForegroundColor Cyan
      exit $proc.ExitCode
    } catch {
      Write-Host "==> UAC approval declined or elevation failed: $($_.Exception.Message)" -ForegroundColor Red
      exit 1223  # ERROR_CANCELLED
    }
  }
}


$TaskName = "UnkSupervisor"
$KeepAliveTaskName = "UnkSupervisorKeepAlive"
$StartupFolder = Join-Path $env:APPDATA "Microsoft\\Windows\\Start Menu\\Programs\\Startup"
$StartupFallback = Join-Path $StartupFolder "UnkSupervisorKeepAlive.vbs"
$StartupFallbackLegacy = Join-Path $StartupFolder "UnkSupervisorKeepAlive.cmd"
$SupervisorLauncher = Join-Path $PSScriptRoot "UnkSupervisorHidden.vbs"
$KeepAliveLauncher = Join-Path $PSScriptRoot "UnkKeepAliveHidden.vbs"
$BootKeepAliveLauncher = Join-Path $PSScriptRoot "UnkBootKeepAliveHidden.vbs"

$StateDir = Join-Path $env:USERPROFILE ".unk-companion"
$KeepAliveLog = Join-Path $StateDir "keepalive.log"

function Write-InstallLog([string]$Message, [string]$Color = "Gray") {
  Write-Host $Message -ForegroundColor $Color
  try {
    New-Item -ItemType Directory -Force -Path $StateDir | Out-Null
    "[$(Get-Date -Format o)] $Message" | Add-Content -Path $KeepAliveLog -Encoding UTF8
  } catch {}
}

function Get-PythonExe {
  # Prefer pythonw.exe so the supervisor runs windowless (no black console flash on logon
  # or on every restart). Fall back to python.exe / py.exe if pythonw is not present.
  $pyw = (Get-Command pythonw -ErrorAction SilentlyContinue)
  if ($pyw) { return $pyw.Source }
  $python = (Get-Command python -ErrorAction SilentlyContinue)
  if ($python) {
    $pywGuess = Join-Path (Split-Path $python.Source -Parent) "pythonw.exe"
    if (Test-Path $pywGuess) { return $pywGuess }
    return $python.Source
  }
  $py = (Get-Command py -ErrorAction SilentlyContinue)
  if ($py) { return $py.Source }
  return $null
}


function Register-UnkSupervisorTask([string]$PyExe, [string]$SupervisorPath) {
  # Keep wscript alive while Python runs so Task Scheduler accurately reports
  # Running, but use window style 0 so no console can flash or remain open.
  $escapedPy = $PyExe.Replace('"', '""')
  $escapedSupervisor = $SupervisorPath.Replace('"', '""')
  @"
Set WshShell = CreateObject("WScript.Shell")
exitCode = WshShell.Run("""$escapedPy"" ""$escapedSupervisor""", 0, True)
WScript.Quit exitCode
"@ | Set-Content -Path $SupervisorLauncher -Encoding ASCII
  $action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "\`"$SupervisorLauncher\`"" -WorkingDirectory $PSScriptRoot
  $triggers = @(
    (New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME),
    (New-ScheduledTaskTrigger -AtStartup)
  )
  $settings = New-ScheduledTaskSettingsSet \`
    -AllowStartIfOnBatteries \`
    -DontStopIfGoingOnBatteries \`
    -RestartInterval (New-TimeSpan -Minutes 1) \`
    -RestartCount 999 \`
    -StartWhenAvailable \`
    -ExecutionTimeLimit ([TimeSpan]::Zero) \`
    -WakeToRun \`
    -Hidden
  $principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
  Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $triggers \`
    -Settings $settings -Principal $principal -Force | Out-Null

  # Add workstation-unlock as an event trigger. PowerShell's ScheduledTasks
  # cmdlets do not expose unlock triggers directly, so patch the task XML.
  try {
    $xml = [xml](Export-ScheduledTask -TaskName $TaskName)
    $ns = $xml.Task.NamespaceURI
    $hasUnlock = $false
    foreach ($t in $xml.Task.Triggers.ChildNodes) {
      if ($t.Name -eq 'SessionStateChangeTrigger' -and $t.StateChange -eq 'SessionUnlock') { $hasUnlock = $true }
    }
    if (-not $hasUnlock) {
      $unlock = $xml.CreateElement('SessionStateChangeTrigger', $ns)
      $enabled = $xml.CreateElement('Enabled', $ns); $enabled.InnerText = 'true'; $unlock.AppendChild($enabled) | Out-Null
      $user = $xml.CreateElement('UserId', $ns); $user.InnerText = "$env:USERDOMAIN\\$env:USERNAME"; $unlock.AppendChild($user) | Out-Null
      $state = $xml.CreateElement('StateChange', $ns); $state.InnerText = 'SessionUnlock'; $unlock.AppendChild($state) | Out-Null
      $xml.Task.Triggers.AppendChild($unlock) | Out-Null
      Register-ScheduledTask -TaskName $TaskName -Xml $xml.OuterXml -Force | Out-Null
    }
  } catch {
    Write-InstallLog "==> Unlock trigger patch warning for \${TaskName}: $($_.Exception.Message)" "Yellow"
  }
}

function Register-UnkKeepAliveTask([string]$KeepAlivePath) {
  if (-not (Test-Path $KeepAlivePath)) { return }
  $escapedKeepAlive = $KeepAlivePath.Replace('"', '""')
  @"
Set WshShell = CreateObject("WScript.Shell")
exitCode = WshShell.Run("powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File ""$escapedKeepAlive""", 0, True)
WScript.Quit exitCode
"@ | Set-Content -Path $KeepAliveLauncher -Encoding ASCII
  $action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "\`"$KeepAliveLauncher\`"" -WorkingDirectory $PSScriptRoot
  $repeatTrigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) \`
    -RepetitionInterval (New-TimeSpan -Minutes 5) \`
    -RepetitionDuration (New-TimeSpan -Days 3650)
  $triggers = @(
    (New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME),
    $repeatTrigger
  )
  $settings = New-ScheduledTaskSettingsSet \`
    -AllowStartIfOnBatteries \`
    -DontStopIfGoingOnBatteries \`
    -StartWhenAvailable \`
    -ExecutionTimeLimit (New-TimeSpan -Minutes 3) \`
    -WakeToRun \`
    -Hidden
  $principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
  Register-ScheduledTask -TaskName $KeepAliveTaskName -Action $action -Trigger $triggers \`
    -Settings $settings -Principal $principal -Force | Out-Null

  try {
    $xml = [xml](Export-ScheduledTask -TaskName $KeepAliveTaskName)
    $ns = $xml.Task.NamespaceURI
    $unlock = $xml.CreateElement('SessionStateChangeTrigger', $ns)
    $enabled = $xml.CreateElement('Enabled', $ns); $enabled.InnerText = 'true'; $unlock.AppendChild($enabled) | Out-Null
    $user = $xml.CreateElement('UserId', $ns); $user.InnerText = "$env:USERDOMAIN\\$env:USERNAME"; $unlock.AppendChild($user) | Out-Null
    $state = $xml.CreateElement('StateChange', $ns); $state.InnerText = 'SessionUnlock'; $unlock.AppendChild($state) | Out-Null
    $xml.Task.Triggers.AppendChild($unlock) | Out-Null
    Register-ScheduledTask -TaskName $KeepAliveTaskName -Xml $xml.OuterXml -Force | Out-Null
  } catch {
    Write-InstallLog "==> Unlock trigger patch warning for \${KeepAliveTaskName}: $($_.Exception.Message)" "Yellow"
  }
}

function Register-UnkSystemBootKeepAlive([string]$KeepAlivePath) {
  if (-not (Test-Path $KeepAlivePath)) { return }
  try {
    $isAdmin = $false
    try {
      $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
      $principal = New-Object Security.Principal.WindowsPrincipal($identity)
      $isAdmin = $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
    } catch {}
    if (-not $isAdmin) {
      Write-InstallLog "==> System boot keepalive skipped; rerun 'Run installer as admin' to add boot-level repair." "Yellow"
      return
    }
    $bootTaskName = "UnkSupervisorBootKeepAlive"
    $repairPath = Join-Path $PSScriptRoot "repair_persistence.ps1"
    $escapedKeepAlive = $KeepAlivePath.Replace('"', '""')
    if (Test-Path $repairPath) {
      $escapedRepair = $repairPath.Replace('"', '""')
      $bootCommand = "powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -Command ""& '$escapedRepair' -Apply -ActionId boot_keepalive; & '$escapedKeepAlive'"""
    } else {
      $bootCommand = "powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File ""$escapedKeepAlive"""
    }
    @"
Set WshShell = CreateObject("WScript.Shell")
exitCode = WshShell.Run("$bootCommand", 0, True)
WScript.Quit exitCode
"@ | Set-Content -Path $BootKeepAliveLauncher -Encoding ASCII
    $action = New-ScheduledTaskAction -Execute "wscript.exe" -Argument "\`"$BootKeepAliveLauncher\`"" -WorkingDirectory $PSScriptRoot
    $trigger = New-ScheduledTaskTrigger -AtStartup
    $settings = New-ScheduledTaskSettingsSet \`
      -AllowStartIfOnBatteries \`
      -DontStopIfGoingOnBatteries \`
      -StartWhenAvailable \`
      -ExecutionTimeLimit (New-TimeSpan -Minutes 3) \`
      -WakeToRun \`
      -Hidden
    $principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -RunLevel Highest
    Register-ScheduledTask -TaskName $bootTaskName -Action $action -Trigger $trigger \`
      -Settings $settings -Principal $principal -Force | Out-Null
    Write-InstallLog "==> Registered SYSTEM boot keepalive $bootTaskName" "Cyan"
  } catch {
    Write-InstallLog "==> System boot keepalive install warning: $($_.Exception.Message)" "Yellow"
  }
}

function Install-StartupFallback([string]$KeepAlivePath) {
  if (-not (Test-Path $KeepAlivePath)) { return }
  New-Item -ItemType Directory -Force -Path $StartupFolder | Out-Null
  # Legacy .cmd flashed a black console window on every logon. Replace with a
  # WScript shim (Run flag 0 = hidden) so nothing appears on screen.
  try { Remove-Item -Path $StartupFallbackLegacy -Force -ErrorAction SilentlyContinue } catch {}
  $psCmd = "powershell.exe -NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File ""$KeepAlivePath"""
  @"
' UnkSupervisorKeepAlive.vbs — runs the PowerShell keepalive with no visible window.
Set WshShell = CreateObject("WScript.Shell")
WshShell.Run "$psCmd", 0, False
"@ | Set-Content -Path $StartupFallback -Encoding ASCII
}


if ($Uninstall) {
  Write-InstallLog "==> Removing scheduled tasks $TaskName / $KeepAliveTaskName" "Yellow"
  try { Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction Stop } catch { Write-Host "Task not present." }
  try { Unregister-ScheduledTask -TaskName $KeepAliveTaskName -Confirm:$false -ErrorAction Stop } catch { Write-Host "Keepalive task not present." }
  try { Unregister-ScheduledTask -TaskName "UnkSupervisorBootKeepAlive" -Confirm:$false -ErrorAction Stop } catch { Write-Host "Boot keepalive task not present." }
  try { Remove-Item -Path $StartupFallback -Force -ErrorAction SilentlyContinue } catch {}
  try { Remove-Item -Path $StartupFallbackLegacy,$SupervisorLauncher,$KeepAliveLauncher,$BootKeepAliveLauncher -Force -ErrorAction SilentlyContinue } catch {}
  Write-Host "Done."; exit 0
}

# 1. Find Python
$pyExe = Get-PythonExe
if (-not $pyExe) {
  Write-Host "Python not found. Install Python 3 from https://python.org and re-run." -ForegroundColor Red
  exit 1
}
$supervisorPath = Join-Path $PSScriptRoot "unk_supervisor.py"
$keepAlivePath = Join-Path $PSScriptRoot "unk_keepalive.ps1"
if (-not (Test-Path $supervisorPath)) {
  Write-Host "unk_supervisor.py not found next to this script." -ForegroundColor Red
  exit 1
}

if (-not $RepairOnly) {
  Write-InstallLog "==> Ensuring dependencies (requests, pillow, keyring, playwright)..." "Cyan"
  & $pyExe -m pip install --quiet --disable-pip-version-check requests pillow keyring playwright | Out-Null
  try { & $pyExe -m playwright install chromium | Out-Null } catch { Write-InstallLog "Playwright browser install skipped/failed; companion will retry when needed." "Yellow" }

  # 2. Stop any competing launch_unk.bat window quietly (best-effort).
  try {
    Get-CimInstance Win32_Process -Filter "Name='cmd.exe'" | Where-Object {
      $_.CommandLine -match "launch_unk.bat"
    } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  } catch {}

  # Stop old foreground companion processes so the supervisor is the single owner.
  try {
    Get-CimInstance Win32_Process | Where-Object {
      $_.CommandLine -match "unk_companion\\.py" -and $_.ProcessId -ne $PID
    } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  } catch {}
}

# Convergence cleanup: old task registrations could leave several visible
# consoles and supervisors. Stop only Unk-owned processes; never touch Chrome
# or unrelated terminals, so active Facebook publishing remains unaffected.
try {
  Get-CimInstance Win32_Process | Where-Object {
    $_.ProcessId -ne $PID -and (
      ($_.Name -match '^(cmd|powershell)\\.exe$' -and $_.CommandLine -match '(launch_unk\\.bat|unk_(audio|mirror)_worker|unk_(companion|supervisor|keepalive))') -or
      ($_.Name -match '^python(w)?\\.exe$' -and $_.CommandLine -match 'unk_supervisor\\.py')
    )
  } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
} catch {}

# Remove every known legacy Startup launcher. Shortcuts and BAT/CMD copies can
# otherwise recreate the old visible console loop at each sign-in even though
# the canonical scheduled task is already healthy.
try {
  Get-ChildItem -Path $StartupFolder -Force -ErrorAction SilentlyContinue | Where-Object {
    $_.Name -match '^(launch_unk|unk[_ -]?(companion|supervisor|keepalive)).*\\.(bat|cmd|lnk)$'
  } | Remove-Item -Force -ErrorAction SilentlyContinue
} catch {}

# 3. Register self-healing scheduled tasks + Startup fallback.
try {
  $existing = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
  if ($existing -and $existing.State -eq "Running") {
    Write-InstallLog "==> Restarting existing $TaskName before repair" "Cyan"
    Stop-ScheduledTask -TaskName $TaskName | Out-Null
    Start-Sleep -Seconds 2
  }
} catch {}
Write-InstallLog "==> Registering scheduled task $TaskName" "Cyan"
Register-UnkSupervisorTask -PyExe $pyExe -SupervisorPath $supervisorPath
Write-InstallLog "==> Registering keepalive task $KeepAliveTaskName" "Cyan"
Register-UnkKeepAliveTask -KeepAlivePath $keepAlivePath
Register-UnkSystemBootKeepAlive -KeepAlivePath $keepAlivePath
Install-StartupFallback -KeepAlivePath $keepAlivePath

try {
  Start-ScheduledTask -TaskName $TaskName | Out-Null
} catch {
  $current = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
  if (-not $current -or $current.State -ne "Running") { throw }
}

# Registration success is not a fresh heartbeat or authenticated workflow.
function Test-RegisteredSupervisorTasks {
  foreach ($name in @($TaskName,$KeepAliveTaskName)) {
    try {
      $task = Get-ScheduledTask -TaskName $name -ErrorAction Stop
      if (-not $task -or $task.State -notin @('Ready','Running','Queued')) { return $false }
    } catch { return $false }
  }
  return $true
}

function Test-FreshCompanionHeartbeat($Data, [double]$StartedAt, [double]$Now) {
  try {
    if ($null -eq $Data -or $null -eq $Data.at -or $Data.boot -eq $true -or $Data.local_process_alive -ne $true) { return $false }
    $at = [double]$Data.at
    $age = $Now - $at
    if ([double]::IsNaN($at) -or [double]::IsInfinity($at) -or $age -lt 0 -or $age -ge 120 -or $at -lt $StartedAt) { return $false }
    $childPid = [int]$Data.pid
    if ($childPid -le 0) { return $false }
    return [bool](Get-Process -Id $childPid -ErrorAction Stop)
  } catch { return $false }
}

if (-not (Test-RegisteredSupervisorTasks)) {
  Write-InstallLog '==> Supervisor/keepalive registration readback failed. Existing recovery remains available.' 'Yellow'
  exit 2
}

if ($RepairOnly -or $SkipVerify) {
  Write-InstallLog "==> Supervisor/keepalive registration verified; fresh heartbeat verification skipped." "Yellow"
  exit 0
}

Write-InstallLog "==> Task started. Waiting up to 90s for first verified heartbeat..." "Cyan"

$heartbeatFile = Join-Path $env:USERPROFILE ".unk-companion\\heartbeat.json"
$startedAt = [double]((Get-Date -UFormat %s))
$deadline = (Get-Date).AddSeconds(90)
$ok = $false
while ((Get-Date) -lt $deadline) {
  if (Test-Path $heartbeatFile) {
    try {
      $data = Get-Content $heartbeatFile -Raw | ConvertFrom-Json
      if (Test-FreshCompanionHeartbeat $data $startedAt ([double]((Get-Date -UFormat %s)))) { $ok = $true; break }
    } catch {}
  }
  Start-Sleep -Seconds 3
}

if ($ok) {
  Write-Host "==> Fresh local heartbeat and task registration verified. Cloud authentication is not established by this check." -ForegroundColor Green
  Write-Host "    Logs: $env:USERPROFILE\\.unk-companion\\supervisor.log"
  Write-Host "    Keepalive: $env:USERPROFILE\\.unk-companion\\keepalive.log"
  Write-Host "    Uninstall: powershell -File .\\install_supervisor.ps1 -Uninstall"
} else {
  Write-Host "==> No verified heartbeat in 90s. Keeping supervisor + keepalive installed so they continue retrying." -ForegroundColor Yellow
  Write-Host "    Check $env:USERPROFILE\\.unk-companion\\supervisor.log and keepalive.log for details." -ForegroundColor Yellow
  exit 2
}
`,zr=`# unk_keepalive.ps1 — Windows Scheduled Task self-healer for UnkSupervisor.
# Runs every 5 minutes plus at logon. It repairs/starts the supervisor, keeps
# the durable Unk <-> OpenAI bridge alive, and restores the independent Remote
# Desktop Commander relay when its user-session agent is absent.

$ErrorActionPreference = "SilentlyContinue"
$KeepAliveStartedUtc = [DateTime]::UtcNow
Set-Location -Path $PSScriptRoot

$TaskName = "UnkSupervisor"
$StateDir = Join-Path $env:USERPROFILE ".unk-companion"
$LogFile = Join-Path $StateDir "keepalive.log"
$MarkerFile = Join-Path $StateDir "supervisor_alive.marker"
$Installer = Join-Path $PSScriptRoot "install_supervisor.ps1"
$PersistenceRepair = Join-Path $PSScriptRoot "repair_persistence.ps1"
$PowerReceiptFile = Join-Path $StateDir "persistence_repair_latest.json"
$PowerRepairCadenceSeconds = 3600
$BridgeWorker = Join-Path $PSScriptRoot "unk_ai_bridge.py"
$BridgeFallbackWorker = Join-Path $PSScriptRoot "unk_ai_bridge_daemon.py"
$FixerWorker = Join-Path $PSScriptRoot "unk_fixer_worker.py"
$MirrorWorker = Join-Path $PSScriptRoot "media_mirror_worker.py"
$MirrorWorkerProtocol = "2026-11-01-lease-ack-v1"
$MirrorWorkerStdout = Join-Path $StateDir "media_mirror_worker.stdout.log"
$MirrorWorkerStderr = Join-Path $StateDir "media_mirror_worker.stderr.log"
$MirrorHealthReceipt = Join-Path $StateDir "media_mirror_worker_health.json"
$CanonicalMirrorOrigin = "https://kwbegsybeyyxfmavjswv.supabase.co"
$RemoteRelayReceipt = Join-Path $StateDir "remote_desktop_commander_watchdog.json"
$RemoteRelayRunnerReceipt = Join-Path $StateDir "remote_desktop_commander_relay_latest.json"
$RemoteDesktopCommanderPackage = '@wonderwhy-er/desktop-commander@latest'
$RemoteRelayScript = Join-Path $PSScriptRoot "remote_desktop_commander_relay.ps1"
$RemoteRelayTaskName = "UnkRemoteDesktopCommanderRelay"
$RemoteRelayTaskSpecVersion = "2026-11-07-v7-redacted-device-log-signals"

function Log([string]$Message) {
  try {
    New-Item -ItemType Directory -Force -Path $StateDir | Out-Null
    "[$(Get-Date -Format o)] $Message" | Add-Content -Path $LogFile -Encoding UTF8
  } catch {}
}

function Write-MediaMirrorHealthReceipt([string]$State, [int]$WorkerProcessId = 0) {
  # An observed process or a successful Scheduled Task tick never proves that
  # Storage bytes were transferred. Keep a separate redacted health snapshot.
  try {
    New-Item -ItemType Directory -Force -Path $StateDir | Out-Null
    @{
      checked_at = (Get-Date).ToString('o')
      state = $State
      process_visible = ($WorkerProcessId -gt 0)
      process_id = $WorkerProcessId
      transfer_verified = $false
      canonical_origin = $CanonicalMirrorOrigin
    } | ConvertTo-Json -Depth 3 | Set-Content -Path $MirrorHealthReceipt -Encoding UTF8
  } catch {
    Log "Media mirror health receipt unavailable; error_class=$($_.Exception.GetType().Name)"
  }
}

function Write-RemoteRelayReceipt([hashtable]$Receipt) {
  try {
    New-Item -ItemType Directory -Force -Path $StateDir | Out-Null
    $Receipt['checked_at'] = (Get-Date).ToString('o')
    $Receipt['package'] = $RemoteDesktopCommanderPackage
    $Receipt['task_name'] = $RemoteRelayTaskName
    $Receipt['task_spec_version'] = $RemoteRelayTaskSpecVersion
    $Receipt | ConvertTo-Json -Depth 6 | Set-Content -Path $RemoteRelayReceipt -Encoding UTF8
  } catch {}
}

function MarkerAgeSeconds {
  if (-not (Test-Path $MarkerFile)) { return $null }
  try { return [int]((Get-Date) - (Get-Item $MarkerFile).LastWriteTime).TotalSeconds } catch { return $null }
}

function ReceiptAgeSeconds([string]$Path) {
  if (-not (Test-Path $Path)) { return $null }
  try { return [int]((Get-Date) - (Get-Item $Path).LastWriteTime).TotalSeconds } catch { return $null }
}

function Get-RemoteDesktopCommanderProcesses {
  try {
    return @(Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object {
      $cmd = [string]$_.CommandLine
      $cmd -and
      ($cmd -match '(?i)desktop-commander') -and
      ($cmd -match '(?i)(^|\\s)remote(\\s|$)')
    })
  } catch { return @() }
}

function Find-RemoteDesktopCommanderProcess {
  return Get-RemoteDesktopCommanderProcesses | Select-Object -First 1
}

function Find-TaskOwnedRemoteDesktopCommanderProcess {
  try {
    $processes = @(Get-CimInstance Win32_Process -ErrorAction SilentlyContinue)
    if ($processes.Count -eq 0) { return $null }

    $runnerPattern = [regex]::Escape($RemoteRelayScript)
    $runners = @($processes | Where-Object {
      $cmd = [string]$_.CommandLine
      $cmd -and
      ($cmd -match '(?i)powershell(?:\\.exe)?') -and
      ($cmd -match $runnerPattern)
    })
    if ($runners.Count -eq 0) { return $null }

    $byPid = @{}
    foreach ($process in $processes) {
      $byPid[[int]$process.ProcessId] = $process
    }

    foreach ($relay in @($processes | Where-Object {
      $cmd = [string]$_.CommandLine
      $cmd -and
      ($cmd -match '(?i)desktop-commander') -and
      ($cmd -match '(?i)(^|\\s)remote(\\s|$)')
    })) {
      $cursor = $relay
      $visited = @{}
      for ($depth = 0; $depth -lt 16; $depth++) {
        $parentPid = [int]$cursor.ParentProcessId
        if ($parentPid -le 0 -or $visited.ContainsKey($parentPid)) { break }
        $visited[$parentPid] = $true

        $runner = $runners | Where-Object { [int]$_.ProcessId -eq $parentPid } | Select-Object -First 1
        if ($runner) {
          return [pscustomobject]@{ Relay = $relay; Runner = $runner }
        }

        if (-not $byPid.ContainsKey($parentPid)) { break }
        $cursor = $byPid[$parentPid]
      }
    }
  } catch {}
  return $null
}

function Ensure-AIBridge {
  $worker = if (Test-Path $BridgeWorker) { $BridgeWorker } elseif (Test-Path $BridgeFallbackWorker) { $BridgeFallbackWorker } else { $null }
  if (-not $worker) {
    Log "AI bridge ensure skipped; bridge worker not installed."
    return
  }
  try {
    $leaf = [IO.Path]::GetFileName($worker)
    $running = Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object {
      $_.CommandLine -and $_.CommandLine -like "*$leaf*"
    } | Select-Object -First 1
    if ($running) { return }

    $py = Get-Command pythonw -ErrorAction SilentlyContinue
    if (-not $py) { $py = Get-Command python -ErrorAction SilentlyContinue }
    if (-not $py) { $py = Get-Command py -ErrorAction SilentlyContinue }
    if (-not $py) {
      Log "AI bridge ensure failed; Python not found."
      return
    }
    $arg = if ($leaf -eq "unk_ai_bridge.py") { "--worker" } else { "" }
    if ($arg) {
      Start-Process -FilePath $py.Source -ArgumentList @("-u", $worker, $arg) -WorkingDirectory $PSScriptRoot -WindowStyle Hidden | Out-Null
    } else {
      Start-Process -FilePath $py.Source -ArgumentList @("-u", $worker) -WorkingDirectory $PSScriptRoot -WindowStyle Hidden | Out-Null
    }
    Log "AI bridge start requested. worker=$leaf"
  } catch {
    Log "AI bridge ensure failed: $($_.Exception.Message)"
  }
}


function Ensure-FixerWorker {
  if (-not (Test-Path $FixerWorker)) {
    Log "Fixer ensure skipped; worker not installed."
    return
  }
  try {
    $leaf = [IO.Path]::GetFileName($FixerWorker)
    $running = Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object {
      $_.CommandLine -and $_.CommandLine -like "*$leaf*"
    } | Select-Object -First 1
    if ($running) { return }

    $py = Get-Command pythonw -ErrorAction SilentlyContinue
    if (-not $py) { $py = Get-Command python -ErrorAction SilentlyContinue }
    if (-not $py) { $py = Get-Command py -ErrorAction SilentlyContinue }
    if (-not $py) {
      Log "Fixer ensure failed; Python not found."
      return
    }
    Start-Process -FilePath $py.Source -ArgumentList @("-u", $FixerWorker) -WorkingDirectory $PSScriptRoot -WindowStyle Hidden | Out-Null
    Log "Fixer start requested. worker=$leaf"
  } catch {
    Log "Fixer ensure failed: $($_.Exception.Message)"
  }
}

function Test-MediaMirrorOptIn([string]$ProcessFlag, [string]$UserFlag) {
  $process = $ProcessFlag.Trim().ToLowerInvariant()
  $user = $UserFlag.Trim().ToLowerInvariant()
  $effective = if ($process) { $process } else { $user }
  return ($effective -eq 'true' -and (-not $user -or $user -eq 'true'))
}

function Ensure-MediaMirrorWorker {
  if ($env:USERNAME -eq "SYSTEM") { return }
  $sid=[System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value
  $mutexName='Global\\FortitudeMediaMirrorLaunch_'+$sid
  $mutex=$null
  $held=$false
  try {
    $mutex=[System.Threading.Mutex]::new($false,$mutexName)
    try { $held=$mutex.WaitOne(0) }
    catch [System.Threading.AbandonedMutexException] { $held=$true }
    if (-not $held) { return }
    Invoke-MediaMirrorEnsureUnderLock
  } finally {
    if ($held -and $mutex) { $mutex.ReleaseMutex() }
    if ($mutex) { $mutex.Dispose() }
  }
}\r
function Invoke-MediaMirrorEnsureUnderLock {
  # The existing Unk keepalive is the sole startup owner. SYSTEM never launches
  # private-media processes under a different identity or credential store.
  if ($env:USERNAME -eq "SYSTEM") { return }
  if (-not (Test-Path $MirrorWorker)) {
    Log "Media mirror worker is not installed; no process started."
    Write-MediaMirrorHealthReceipt 'worker_not_installed'
    return
  }

  # An older installed worker lacks exact lease fencing and completion ACK rules.
  # Read source metadata only: never execute, replace, or fetch worker credentials.
  try {
    $workerHeader = @(Get-Content -LiteralPath $MirrorWorker -TotalCount 90 -ErrorAction Stop)
    if ($workerHeader -cnotcontains ('MEDIA_MIRROR_WORKER_PROTOCOL = "' + $MirrorWorkerProtocol + '"')) {
      Log "Media mirror startup rejected: local worker protocol drift."
      Write-MediaMirrorHealthReceipt 'worker_protocol_mismatch'
      return
    }
  } catch {
    Log "Media mirror startup rejected: worker protocol could not be inspected."
    Write-MediaMirrorHealthReceipt 'worker_protocol_unavailable'
    return
  }
  # Scheduled tasks may miss nonsecret per-user settings. An explicit disable
  # in either scope wins; absence alone may fall back to the owner's setting.
  $processFlag = [string]$env:MEDIA_MIRROR_ENABLED
  $userFlag = [string][Environment]::GetEnvironmentVariable('MEDIA_MIRROR_ENABLED','User')
  if (-not (Test-MediaMirrorOptIn $processFlag $userFlag)) {
    Write-MediaMirrorHealthReceipt 'mirror_disabled'
    return
  }
  $env:MEDIA_MIRROR_ENABLED = 'true'
  if ([string]::IsNullOrWhiteSpace([string]$env:MEDIA_MIRROR_WORKER_ID)) {
    $env:MEDIA_MIRROR_WORKER_ID = ([string][Environment]::GetEnvironmentVariable('MEDIA_MIRROR_WORKER_ID','User')).Trim()
  }
  $configuredMirrorOrigin = ([string]$env:SUPABASE_URL).TrimEnd("/")
  if ([string]::IsNullOrWhiteSpace($configuredMirrorOrigin)) {
    # SUPABASE_URL is optional: the worker itself defaults to the fixed owner K
    # root. Never infer or accept an explicitly configured alternate host.
    $configuredMirrorOrigin = $CanonicalMirrorOrigin
  }
  if ($configuredMirrorOrigin -cne $CanonicalMirrorOrigin) {
    Log "Media mirror startup rejected: non-canonical Supabase origin."
    Write-MediaMirrorHealthReceipt 'noncanonical_origin'
    return
  }
  # The worker validates its existing protected credential inside its own
  # process before entering the loop. Never retrieve or pass that key here.
  if ([string]::IsNullOrWhiteSpace([string]$env:MEDIA_MIRROR_WORKER_ID)) {
    Log "Media mirror startup unavailable: required runtime configuration absent."
    Write-MediaMirrorHealthReceipt 'missing_runtime_configuration'
    return
  }
  # Match this keepalive's exact installed worker, not another installation's
  # same-named Python process with different credentials or destination.
  $expectedWorkerPattern = '(?i)(^|[\\s"])' + [regex]::Escape([string]$MirrorWorker) + '(?=$|[\\s"])'
  try {
    $running = Get-CimInstance Win32_Process -ErrorAction Stop | Where-Object {
      ([string]$_.Name -match '^pythonw?(?:[0-9]+(?:\\.[0-9]+)?)?\\.exe(?=$)') -and
      ([string]$_.CommandLine -match $expectedWorkerPattern)
    } | Select-Object -First 1
    if ($running) {
      Write-MediaMirrorHealthReceipt 'running_unverified' ([int]$running.ProcessId)
      return
    }
  } catch {
    Log "Media mirror process visibility unavailable; no duplicate launch attempted."
    Write-MediaMirrorHealthReceipt 'process_visibility_unavailable'
    return
  }
  $python = Get-Command pythonw -ErrorAction SilentlyContinue
  if (-not $python) { $python = Get-Command python -ErrorAction SilentlyContinue }
  if (-not $python) {
    Log "Media mirror runtime unavailable: Python not found."
    Write-MediaMirrorHealthReceipt 'python_unavailable'
    return
  }
  try {
    New-Item -ItemType Directory -Force -Path $StateDir | Out-Null
    $proc = Start-Process -FilePath $python.Source -ArgumentList @("-u", ('"{0}"' -f $MirrorWorker), "--loop", "300") -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -RedirectStandardOutput $MirrorWorkerStdout -RedirectStandardError $MirrorWorkerStderr -PassThru
    Start-Sleep -Seconds 2
    if (-not $proc -or -not (Get-Process -Id $proc.Id -ErrorAction SilentlyContinue)) {
      Log "Media mirror worker exited during startup; inspect local redacted worker logs."
      Write-MediaMirrorHealthReceipt 'startup_exited'
      return
    }
    Log "Media mirror worker process started pid=$($proc.Id); transfer and durable receipts not yet verified."
    Write-MediaMirrorHealthReceipt 'started_unverified' ([int]$proc.Id)
  } catch {
    Log "Media mirror worker start failed; error_class=$($_.Exception.GetType().Name)"
    Write-MediaMirrorHealthReceipt 'startup_error'
  }
}

function Ensure-RemoteDesktopCommanderTask {
  if ($env:USERNAME -eq "SYSTEM") { return $false }
  if (-not (Test-Path $RemoteRelayScript)) {
    Log "Remote Desktop Commander scheduled runner unavailable; relay script missing."
    return $false
  }

  try {
    $relayArgs = "-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File \`"$RemoteRelayScript\`""
    $task = Get-ScheduledTask -TaskName $RemoteRelayTaskName -ErrorAction SilentlyContinue
    $drift = New-Object System.Collections.Generic.List[string]
    $unmanagedRelayMigrated = $false

    if (-not $task) {
      $drift.Add('task_missing') | Out-Null
    } else {
      $existingAction = $task.Actions | Select-Object -First 1
      if (-not $existingAction) {
        $drift.Add('action_missing') | Out-Null
      } else {
        $execute = [string]$existingAction.Execute
        $arguments = [string]$existingAction.Arguments
        $workingDirectory = [string]$existingAction.WorkingDirectory
        if ($execute -notmatch '(?i)(^|\\\\)powershell\\.exe$') { $drift.Add('action_execute_mismatch') | Out-Null }
        if ($arguments -ne $relayArgs) { $drift.Add('action_arguments_mismatch') | Out-Null }
        if ($workingDirectory -and ($workingDirectory.TrimEnd('\\\\') -ne $PSScriptRoot.TrimEnd('\\\\'))) { $drift.Add('working_directory_mismatch') | Out-Null }
      }

      $settings = $task.Settings
      if (-not $settings) {
        $drift.Add('settings_missing') | Out-Null
      } else {
        if ([int]$settings.RestartCount -lt 999) { $drift.Add('restart_count_mismatch') | Out-Null }
        $restartInterval = [string]$settings.RestartInterval
        if ($restartInterval -notin @('PT1M','00:01:00')) { $drift.Add('restart_interval_mismatch') | Out-Null }
        $executionLimit = [string]$settings.ExecutionTimeLimit
        if ($executionLimit -notin @('PT0S','00:00:00')) { $drift.Add('execution_time_limit_mismatch') | Out-Null }
        if (-not [bool]$settings.StartWhenAvailable) { $drift.Add('start_when_available_disabled') | Out-Null }
      }

      $hasLogonTrigger = @($task.Triggers | Where-Object {
        $_.CimClass -and ([string]$_.CimClass.CimClassName -eq 'MSFT_TaskLogonTrigger')
      }).Count -gt 0
      if (-not $hasLogonTrigger) { $drift.Add('logon_trigger_missing') | Out-Null }

      $logonType = [string]$task.Principal.LogonType
      if ($logonType -notin @('Interactive','InteractiveToken')) { $drift.Add('principal_not_interactive') | Out-Null }
    }

    # An updated runner file is not active while the old Scheduled Task
    # process keeps running. Reconcile the description revision to activate
    # the installed recovery fix without a second scheduler or relay.
    if ($task -and -not ([string]$task.Description).Contains($RemoteRelayTaskSpecVersion)) {
      $drift.Add('runner_version_mismatch') | Out-Null
    }

    if ($drift.Count -gt 0) {
      if ($task -and $task.State -eq 'Running') {
        Stop-ScheduledTask -TaskName $RemoteRelayTaskName -ErrorAction SilentlyContinue | Out-Null
        Start-Sleep -Seconds 1
      }

      $desiredAction = New-ScheduledTaskAction -Execute "powershell.exe" -Argument $relayArgs -WorkingDirectory $PSScriptRoot
      $desiredTrigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
      $desiredSettings = New-ScheduledTaskSettingsSet \`
        -AllowStartIfOnBatteries \`
        -DontStopIfGoingOnBatteries \`
        -RestartInterval (New-TimeSpan -Minutes 1) \`
        -RestartCount 999 \`
        -StartWhenAvailable \`
        -ExecutionTimeLimit ([TimeSpan]::Zero) \`
        -Hidden
      $desiredPrincipal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Limited
      $description = "J Fortitude Remote Desktop Commander relay spec $RemoteRelayTaskSpecVersion"
      Register-ScheduledTask -TaskName $RemoteRelayTaskName -Action $desiredAction -Trigger $desiredTrigger \`
        -Settings $desiredSettings -Principal $desiredPrincipal -Description $description -Force | Out-Null
      Log "Reconciled dedicated Remote Desktop Commander relay task. drift=$($drift -join ',') spec=$RemoteRelayTaskSpecVersion"
      $task = Get-ScheduledTask -TaskName $RemoteRelayTaskName -ErrorAction SilentlyContinue
    }

    if (-not $task) { return $false }

    $ownedRelay = Find-TaskOwnedRemoteDesktopCommanderProcess
    if ($task.State -eq 'Running' -and -not $ownedRelay) {
      Log "Remote Desktop Commander task is Running without a task-owned relay child; restarting task ownership."
      Stop-ScheduledTask -TaskName $RemoteRelayTaskName -ErrorAction SilentlyContinue | Out-Null
      Start-Sleep -Seconds 1
      $task = Get-ScheduledTask -TaskName $RemoteRelayTaskName -ErrorAction SilentlyContinue
    }

    if ($task.State -ne "Running") {
      $relayProcesses = @(Get-RemoteDesktopCommanderProcesses)
      # Jwoffice can also have a previously installed primary Remote Desktop
      # Commander Scheduled Task. Never kill its relay as "unmanaged" just
      # because this secondary Unk task is idle: two restart loops can
      # otherwise terminate each other's working child process.
      $primaryTask = Get-ScheduledTask -TaskName 'JFortitude-RemoteDesktopCommander' -ErrorAction SilentlyContinue
      if ($primaryTask -and $primaryTask.State -eq "Running" -and $relayProcesses.Count -gt 0) {
        Log "Primary Remote Desktop Commander task is running with a relay; preserving existing process. Execution remains unverified."
        Write-RemoteRelayReceipt @{ ok = $false; state = 'primary_relay_owner_execution_unverified'; primary_task_name = 'JFortitude-RemoteDesktopCommander'; primary_task_running = $true; relay_present = $true; dedicated_task = $false; execution_probe_required = $true }
        return $true  # handled by the existing primary task; do not launch fallback
      }
      if ($relayProcesses.Count -gt 0) {
        # Unknown process ownership is not evidence that a relay is disposable.
        # Preserve the already-running transport rather than starting a competing
        # relay. Execution readiness still requires a real remote tool-call probe.
        $relayPids = @($relayProcesses | ForEach-Object { [int]$_.ProcessId })
        Log "Preserving relay with unverified task owner. pids=$($relayPids -join ',')."
        Write-RemoteRelayReceipt @{ ok = $false; state = 'unowned_relay_execution_unverified'; relay_present = $true; dedicated_task = $false; execution_probe_required = $true }
        return $true
      }
      Start-ScheduledTask -TaskName $RemoteRelayTaskName | Out-Null
      Start-Sleep -Seconds 3
      $task = Get-ScheduledTask -TaskName $RemoteRelayTaskName -ErrorAction SilentlyContinue
    }

    $ownedRelay = Find-TaskOwnedRemoteDesktopCommanderProcess
    if ($task -and $task.State -eq "Running" -and $ownedRelay) {
      $runnerReceiptState = 'missing'
      $runnerReceiptAgeSeconds = ReceiptAgeSeconds $RemoteRelayRunnerReceipt
      try {
        if (Test-Path $RemoteRelayRunnerReceipt) {
          $runnerReceipt = Get-Content $RemoteRelayRunnerReceipt -Raw -ErrorAction Stop | ConvertFrom-Json
          $runnerReceiptState = [string]$runnerReceipt.state
        }
      } catch {
        $runnerReceiptState = 'unreadable'
      }

      # Process supervision is proven, but neither Task Scheduler nor a remote
      # presence ping proves that the local MCP execution plane can forward a
      # command. Keep the task alive while reporting readiness fail-closed.
      Write-RemoteRelayReceipt @{
        ok = $false
        state = 'task_owned_relay_execution_unverified'
        process_supervised = $true
        task_owner_pid = [int]$ownedRelay.Runner.ProcessId
        relay_pid = [int]$ownedRelay.Relay.ProcessId
        dedicated_task = $true
        persisted_session = $true
        runner_receipt_state = $runnerReceiptState
        runner_receipt_age_seconds = $runnerReceiptAgeSeconds
        execution_probe_required = $true
        task_reconciled = ($drift.Count -gt 0)
        drift_reasons = @($drift)
        unmanaged_relay_migrated = $unmanagedRelayMigrated
      }
      return $true
    }

    $relayProcess = Find-RemoteDesktopCommanderProcess
    Log "Remote Desktop Commander dedicated task/relay is not task-owned. task_state=$($task.State) relay_present=$([bool]$relayProcess)"
    Write-RemoteRelayReceipt @{ ok = $false; state = 'task_or_relay_not_task_owned'; dedicated_task = $true; task_state = [string]$task.State; relay_present = [bool]$relayProcess; execution_probe_required = $true; task_reconciled = ($drift.Count -gt 0); drift_reasons = @($drift); unmanaged_relay_migrated = $unmanagedRelayMigrated }
    return $false
  } catch {
    Log "Remote Desktop Commander dedicated task repair failed: $($_.Exception.Message)"
    Write-RemoteRelayReceipt @{ ok = $false; state = 'task_registration_or_start_failed'; dedicated_task = $true; reason = $_.Exception.Message }
    return $false
  }
}

function Ensure-RemoteDesktopCommander {
  # Remote Desktop Commander stores the paired-device session under the user
  # profile and its remote agent is intentionally foreground by default. Run
  # this only in the interactive user's context; the boot/SYSTEM keepalive must
  # not create a second device identity or use another user's credential store.
  if ($env:USERNAME -eq "SYSTEM") {
    Write-RemoteRelayReceipt @{ ok = $false; state = 'deferred_to_user_session'; reason = 'system_context_not_allowed' }
    return
  }

  try {
    # The dedicated Scheduled Task is the canonical owner. Reconcile/start it
    # even if a legacy relay process is already present; unmanaged processes are
    # migrated into task ownership so restart policy cannot remain bypassed.
    if (Ensure-RemoteDesktopCommanderTask) { return }

    # Scheduled-task reconciliation can fail while an independently owned
    # relay still exists. Do not spawn a competing device session in the
    # fallback: this recovery owns no such process and cannot safely kill it.
    # A live authenticated tool call is still required to prove delivery.
    $existingRelays = @(Get-RemoteDesktopCommanderProcesses)
    if ($existingRelays.Count -gt 0) {
      Log "Preserving existing relay after scheduled-task repair failure; fallback suppressed. Remote tool execution remains unverified."
      Write-RemoteRelayReceipt @{ ok = $false; state = 'fallback_suppressed_existing_relay_execution_unverified'; relay_present = $true; dedicated_task = $false; execution_probe_required = $true }
      return
    }

    $npx = Get-Command npx.cmd -ErrorAction SilentlyContinue
    if (-not $npx) { $npx = Get-Command npx -ErrorAction SilentlyContinue }
    if (-not $npx) {
      Log "Remote Desktop Commander ensure failed; npx not found."
      Write-RemoteRelayReceipt @{ ok = $false; state = 'not_running'; reason = 'npx_not_found' }
      return
    }

    # Fallback direct launch remains available only if dedicated task ownership
    # cannot be established. The next healthy keepalive will attempt migration
    # back into the task rather than accepting fallback as a permanent state.
    $comspec = if ($env:ComSpec) { $env:ComSpec } else { 'C:\\Windows\\System32\\cmd.exe' }
    if (-not (Test-Path $comspec)) {
      Log "Remote Desktop Commander ensure failed; cmd.exe not found."
      Write-RemoteRelayReceipt @{ ok = $false; state = 'not_running'; reason = 'cmd_not_found' }
      return
    }

    $stdout = Join-Path $StateDir 'remote_desktop_commander.stdout.log'
    $stderr = Join-Path $StateDir 'remote_desktop_commander.stderr.log'
    $command = "npx --yes $RemoteDesktopCommanderPackage remote --persist-session"
    $proc = Start-Process -FilePath $comspec -ArgumentList @('/d','/s','/c',$command) -WindowStyle Hidden -PassThru -RedirectStandardOutput $stdout -RedirectStandardError $stderr
    Start-Sleep -Seconds 3

    $stillRunning = Get-Process -Id $proc.Id -ErrorAction SilentlyContinue
    if ($stillRunning) {
      Log "Remote Desktop Commander relay fallback start requested. pid=$($proc.Id) package=$RemoteDesktopCommanderPackage"
      Write-RemoteRelayReceipt @{ ok = $false; state = 'fallback_start_execution_unverified'; pid = [int]$proc.Id; started = $true; persisted_session = $true; windows_cmd_wrapper = $true; dedicated_task = $false; execution_probe_required = $true }
    } else {
      $tail = ''
      try { $tail = ((Get-Content $stderr -Tail 20 -ErrorAction SilentlyContinue) -join "\`n") } catch {}
      Log "Remote Desktop Commander relay exited during fallback startup."
      Write-RemoteRelayReceipt @{ ok = $false; state = 'startup_exited'; started = $true; windows_cmd_wrapper = $true; dedicated_task = $false; error_tail = $tail }
    }
  } catch {
    Log "Remote Desktop Commander ensure failed: $($_.Exception.Message)"
    Write-RemoteRelayReceipt @{ ok = $false; state = 'watchdog_error'; reason = $_.Exception.Message }
  }
}

function Assert-PowerPosture {
  if (-not (Test-Path $PersistenceRepair)) { return }
  $age = ReceiptAgeSeconds $PowerReceiptFile
  if ($null -ne $age -and $age -lt $PowerRepairCadenceSeconds) { return }
  # Preserve the installed host's recovery behavior: do not start duplicate
  # power repairs, and never let a child outlive the scheduled parent budget.
  try {
    $scriptPattern = [regex]::Escape($PersistenceRepair)
    $inFlight = @(Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction Stop | Where-Object {
      ([string]$_.CommandLine) -match ($scriptPattern + '(?:["\\s]|$)') -and
      ([string]$_.CommandLine) -match '(?i)-ActionId\\s+(?:keepalive_tick|boot_keepalive)(?:\\s|$)'
    })
    if ($inFlight.Count -gt 0) { Log 'Power posture repair already active; no duplicate started.'; return }
  } catch { Log 'Power posture process ownership unavailable; deferring duplicate risk.'; return }
  $remainingMs = [int][Math]::Floor(125000 - ([DateTime]::UtcNow - $KeepAliveStartedUtc).TotalMilliseconds)
  if ($remainingMs -lt 10000) { Log 'Power posture repair deferred: insufficient parent-task budget.'; return }
  $p = $null
  try {
    $actionId = if ($env:USERNAME -eq 'SYSTEM') { 'boot_keepalive' } else { 'keepalive_tick' }
    $outFile = Join-Path $StateDir 'power_posture_last.stdout.log'
    $errFile = Join-Path $StateDir 'power_posture_last.stderr.log'
    $args = @('-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',('"' + $PersistenceRepair + '"'),'-Apply','-ActionId',$actionId)
    $p = Start-Process -FilePath 'powershell.exe' -ArgumentList $args -WindowStyle Hidden -PassThru -RedirectStandardOutput $outFile -RedirectStandardError $errFile -ErrorAction Stop
    if (-not $p.WaitForExit($remainingMs)) {
      # Kill only the exact child we started, via its process handle.
      try { $p.Kill(); [void]$p.WaitForExit(5000) } catch { Log 'Power repair child cleanup failed.' }
      Log 'Power posture repair exceeded parent-task budget.'
      return
    }
    Log "Power posture assertion completed. action=$actionId exit=$($p.ExitCode)"
  } catch { Log 'Power posture assertion failed.' }
  finally { if ($null -ne $p) { $p.Dispose() } }
}

# The installed companion is a long-lived copy, not a read-through to GitHub.
# A stale installation can keep heartbeating the forbidden legacy source even
# after the canonical package has been corrected. Repair exactly that known
# config drift, then let the existing supervisor restart ONE Unk process.
# Never touch Kim's private planner, queue, or inference workers.
# The installed supervisor may also retain a Lovable-managed reporting origin.
# Use the same canonical target as the companion and never allow an inherited
# UNK_SUPABASE_URL to redirect privileged supervisor reports to legacy.
function Repair-StaleUnkSupervisorRoute {
  $scriptFile = Join-Path $PSScriptRoot "unk_supervisor.py"
  if (-not (Test-Path -LiteralPath $scriptFile)) { return }
  try {
    $installed = [System.IO.File]::ReadAllText($scriptFile)
    $canonicalRef = 'SUPABASE_URL = "https://kwbegsybeyyxfmavjswv.supabase.co"'
    if ($installed.Contains($canonicalRef) -and
        -not $installed.Contains('SUPABASE_URL = os.environ.get("UNK_SUPABASE_URL")')) { return }
    $blockRegex = [regex]::new('(?ms)^SUPABASE_URL = [^\\r\\n]+.{0,1400}?(?=\\r?\\nSTART_REQUEST_FILE = )')
    $matches = $blockRegex.Matches($installed)
    if ($matches.Count -ne 1 -or
        -not $matches[0].Value.Contains('SUPABASE_ANON_KEY =') -or
        -not $matches[0].Value.Contains('REPORT_URL =') -or
        -not ($matches[0].Value.Contains('https://pefatniumnrxwbgnwvvh.supabase.co') -or
              $matches[0].Value.Contains('os.environ.get("UNK_SUPABASE_URL")'))) {
      Log "Unk supervisor K-route recovery deferred: unexpected installed config."
      return
    }
    $canonicalBlock = @'
SUPABASE_URL = "https://kwbegsybeyyxfmavjswv.supabase.co"
SUPABASE_ANON_KEY = os.environ.get("UNK_SUPABASE_ANON_KEY") or "sb_publishable_71YhGNn088MamieIZXBAaw_kv3w4wc9"
REPORT_URL = f"{SUPABASE_URL}/functions/v1/desktop-supervisor-report"
'@
    $patched = $blockRegex.Replace($installed, $canonicalBlock, 1)
    if (-not $patched.Contains($canonicalRef) -or
        $patched.Contains('https://pefatniumnrxwbgnwvvh.supabase.co')) {
      Log "Unk supervisor K-route recovery refused: post-write target invalid."
      return
    }
    $temporary = "$scriptFile.project-k.tmp.py"
    $backup = "$scriptFile.before-project-k-$(Get-Date -Format 'yyyyMMddHHmmss').bak"
    [System.IO.File]::WriteAllText($temporary, $patched, (New-Object System.Text.UTF8Encoding($false)))
    python -m py_compile $temporary 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
      Remove-Item -LiteralPath $temporary -Force -ErrorAction SilentlyContinue
      Log "Unk supervisor K-route recovery deferred: Python syntax failed."
      return
    }
    [System.IO.File]::Replace($temporary, $scriptFile, $backup)
    Log "Unk supervisor reporting route repaired atomically to owner Project K."
    # Only the existing supervisor process may be stopped; its registered
    # UnkSupervisor task and keepalive retain independent restart ownership.
    $live = @(Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object {
      $_.Name -match '^python' -and $_.CommandLine -match 'unk_supervisor[.]py'
    })
    if ($live.Count -eq 1) {
      Stop-Process -Id $live[0].ProcessId -ErrorAction Stop
      Log "Unk supervisor stale process stopped for existing scheduled-task restart."
    } elseif ($live.Count -gt 1) {
      Log "Unk supervisor K-route installed; duplicate processes require existing-task reconciliation."
    }
  } catch {
    Log "Unk supervisor K-route recovery failed; error_class=$($_.Exception.GetType().Name)"
  }
}

function Repair-StaleUnkCompanionRoute {
  $scriptFile = Join-Path $PSScriptRoot "unk_companion.py"
  if (-not (Test-Path -LiteralPath $scriptFile)) {
    Log "Unk K-route recovery deferred: installed companion missing."
    return
  }
  try {
    $installed = [System.IO.File]::ReadAllText($scriptFile)
    $newRef = 'SUPABASE_PROJECT_REF = "kwbegsybeyyxfmavjswv"'
    $oldRef = 'SUPABASE_PROJECT_REF = "pefatniumnrxwbgnwvvh"'
    if ($installed.Contains($newRef) -and -not $installed.Contains($oldRef)) { return }
    if (-not $installed.Contains($oldRef)) {
      Log "Unk K-route recovery deferred: unrecognized installed target."
      return
    }
    # This bounded match covers only the original public routing block; do not
    # replace unrelated credentials, runtime capabilities, or user-owned state.
    $blockRegex = [regex]::new('(?ms)^SUPABASE_PROJECT_REF = "pefatniumnrxwbgnwvvh".{0,1200}?(?=\\r?\\nPOLL_SECONDS = )')
    $found = $blockRegex.Matches($installed)
    if ($found.Count -ne 1 -or
        -not $found[0].Value.Contains('FUNCTIONS_BASE =') -or
        -not $found[0].Value.Contains('COMPANION_URL =')) {
      Log "Unk K-route recovery deferred: ambiguous legacy routing block."
      return
    }
    $canonicalBlock = @'
SUPABASE_PROJECT_REF = "kwbegsybeyyxfmavjswv"
SUPABASE_ANON_KEY = os.environ.get("SUPABASE_ANON_KEY", "").strip() or "sb_publishable_71YhGNn088MamieIZXBAaw_kv3w4wc9"
FUNCTIONS_BASE = f"https://{SUPABASE_PROJECT_REF}.functions.supabase.co"
COMPANION_URL = f"{FUNCTIONS_BASE}/desktop-companion"
'@
    $patched = $blockRegex.Replace($installed, $canonicalBlock, 1)
    if ($patched.Contains($oldRef) -or -not $patched.Contains($newRef)) {
      Log "Unk K-route recovery refused: target verification failed."
      return
    }
    $temporary = "$scriptFile.project-k.tmp.py"
    $backup = "$scriptFile.before-project-k-$(Get-Date -Format 'yyyyMMddHHmmss').bak"
    [System.IO.File]::WriteAllText($temporary, $patched, (New-Object System.Text.UTF8Encoding($false)))
    python -m py_compile $temporary 2>&1 | Out-Null
    if ($LASTEXITCODE -ne 0) {
      Remove-Item -LiteralPath $temporary -Force -ErrorAction SilentlyContinue
      Log "Unk K-route recovery deferred: candidate Python syntax check failed."
      return
    }
    [System.IO.File]::Replace($temporary, $scriptFile, $backup)
    Log "Unk companion installed routing repaired atomically to owner Project K."
    # A running Python interpreter retains its OLD loaded routing constants.
    # Stop precisely one old Unk child; existing supervisor owns restart and
    # heartbeat verification. No second scheduler or companion is created.
    $live = @(Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object {
      $_.Name -match '^python' -and $_.CommandLine -match 'unk_companion[.]py'
    })
    if ($live.Count -eq 1) {
      Stop-Process -Id $live[0].ProcessId -ErrorAction Stop
      Log "Unk companion legacy process stopped for supervised K-route restart."
    } elseif ($live.Count -gt 1) {
      Log "Unk K-route repair installed; multiple child processes require existing supervisor reconciliation."
    }
  } catch {
    Log "Unk K-route recovery failed; error_class=$($_.Exception.GetType().Name)"
  }
}

try {
  Repair-StaleUnkCompanionRoute
  Repair-StaleUnkSupervisorRoute
  Ensure-AIBridge
  Ensure-FixerWorker
  Ensure-MediaMirrorWorker
  Ensure-RemoteDesktopCommander

  $task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue

  $needsReinstall = $false
  if ($task) {
    try {
      $actionArg = ($task.Actions | Select-Object -First 1).Arguments
      if ($actionArg -match '"?([A-Za-z]:\\\\[^"]+unk_supervisor\\.py)"?') {
        $scriptPath = $Matches[1]
        if (-not (Test-Path $scriptPath)) {
          Log "Registered supervisor script missing: $scriptPath; will reinstall from durable copy."
          $needsReinstall = $true
        }
      }
    } catch {}
  }

  if (-not $task -or $needsReinstall) {
    if ($env:USERNAME -eq "SYSTEM") {
      Log "Supervisor task missing/stale, but running as SYSTEM; waiting for user-session keepalive to repair."
      exit 0
    }
    Log "Supervisor task missing or stale; repairing task registration."
    $durableInstaller = Join-Path (Join-Path $env:LOCALAPPDATA "UnkCompanion") "install_supervisor.ps1"
    $localInstaller = Join-Path $PSScriptRoot "install_supervisor.ps1"
    $installer = if (Test-Path $durableInstaller) { $durableInstaller } elseif (Test-Path $localInstaller) { $localInstaller } else { $null }
    if ($installer) {
      & powershell.exe -NoProfile -ExecutionPolicy Bypass -File $installer -RepairOnly -SkipVerify | Out-Null
    }
    $task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
  }

  if (-not $task) {
    Log "Supervisor task still missing after repair attempt."
    exit 1
  }

  $age = MarkerAgeSeconds
  $stale = ($null -eq $age) -or ($age -gt 240)
  if ($task.State -ne "Running" -or $stale) {
    Log "Starting supervisor task. state=$($task.State) marker_age_secs=$age"
    if ($task.State -eq "Running") {
      Stop-ScheduledTask -TaskName $TaskName | Out-Null
      Start-Sleep -Seconds 2
    }
    try {
      Start-ScheduledTask -TaskName $TaskName | Out-Null
      Log "Supervisor start requested by keepalive."
    } catch {
      Log "Supervisor start failed from keepalive: $($_.Exception.Message)"
    }
  } else {
    Log "Supervisor healthy. state=$($task.State) marker_age_secs=$age"
  }
  Assert-PowerPosture
} catch {
  Log "Keepalive failure: $($_.Exception.Message)"
  exit 1
}
`,Vr={launched:{label:"Companion launched",tone:"bg-blue-500/15 text-blue-700 dark:text-blue-300",icon:e.jsx(ge,{className:"h-3.5 w-3.5"})},restarted:{label:"Auto-restarted",tone:"bg-amber-500/15 text-amber-700 dark:text-amber-300",icon:e.jsx(oe,{className:"h-3.5 w-3.5"})},heartbeat_stale_restart:{label:"Heartbeat stale → restart",tone:"bg-amber-500/15 text-amber-700 dark:text-amber-300",icon:e.jsx(Ee,{className:"h-3.5 w-3.5"})},update_staged:{label:"Update staged",tone:"bg-slate-500/15 text-slate-700 dark:text-slate-300",icon:e.jsx(Vn,{className:"h-3.5 w-3.5"})},update_verified:{label:"Update verified",tone:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",icon:e.jsx(ee,{className:"h-3.5 w-3.5"})},update_rolled_back:{label:"Update rolled back",tone:"bg-red-500/15 text-red-700 dark:text-red-300",icon:e.jsx(Ne,{className:"h-3.5 w-3.5"})},escalation:{label:"Escalation",tone:"bg-red-500/15 text-red-700 dark:text-red-300",icon:e.jsx(ie,{className:"h-3.5 w-3.5"})},supervisor_online:{label:"Supervisor online",tone:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",icon:e.jsx(ee,{className:"h-3.5 w-3.5"})},supervisor_stopped:{label:"Supervisor stopped",tone:"bg-slate-500/15 text-slate-700 dark:text-slate-300",icon:e.jsx(An,{className:"h-3.5 w-3.5"})},process_start_requested:{label:"Process start requested",tone:"bg-blue-500/15 text-blue-700 dark:text-blue-300",icon:e.jsx(ge,{className:"h-3.5 w-3.5"})},process_start_receipt:{label:"Process start receipt",tone:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",icon:e.jsx(ee,{className:"h-3.5 w-3.5"})},process_start_failed:{label:"Process start failed",tone:"bg-red-500/15 text-red-700 dark:text-red-300",icon:e.jsx(Ne,{className:"h-3.5 w-3.5"})},install_verified:{label:"Install verified",tone:"bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",icon:e.jsx(ee,{className:"h-3.5 w-3.5"})},task_self_healed:{label:"Task self-healed",tone:"bg-amber-500/15 text-amber-700 dark:text-amber-300",icon:e.jsx(Re,{className:"h-3.5 w-3.5"})},keepalive_started_supervisor:{label:"Keepalive started supervisor",tone:"bg-blue-500/15 text-blue-700 dark:text-blue-300",icon:e.jsx(Re,{className:"h-3.5 w-3.5"})}};function Jr({deviceId:t}){const[n,s]=w.useState([]),[o,i]=w.useState(!0);return w.useEffect(()=>{let r=!1;async function c(){const{data:l}=await C.from("desktop_supervisor_events").select("id, event_kind, message, evidence, created_at").eq("device_id",t).order("created_at",{ascending:!1}).limit(20);r||(s(l??[]),i(!1))}c();const d=setInterval(c,3e4);return()=>{r=!0,clearInterval(d)}},[t]),e.jsxs(W,{children:[e.jsx(vt,{className:"pb-2",children:e.jsx(yt,{className:"text-sm",children:"Supervisor timeline"})}),e.jsx(bt,{className:"text-sm",children:o?e.jsx("p",{className:"text-muted-foreground",children:"Loading…"}):n.length===0?e.jsxs("p",{className:"text-muted-foreground",children:["No supervisor events yet. Once ",e.jsx("code",{children:"setup_unk.ps1"})," installs the supervisor and keepalive task, launched/restart/update events will appear here."]}):e.jsx("ol",{className:"space-y-2",children:n.map(r=>{const c=Vr[r.event_kind]??{label:r.event_kind,tone:"bg-slate-500/15",icon:e.jsx(Ee,{className:"h-3.5 w-3.5"})};return e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsxs(P,{className:c.tone+" gap-1",children:[c.icon,c.label]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[r.message&&e.jsx("div",{className:"text-xs",children:r.message}),e.jsx("div",{className:"text-[10px] text-muted-foreground",children:new Date(r.created_at).toLocaleString()})]})]},r.id)})})})]})}const Yr=24*60*60*1e3;async function Zr(){const t=Date.now(),n=new Date(t-Yr).toISOString(),[s,o,i,r,c,d,l]=await Promise.all([Ze(),C.from("desktop_devices").select("id, device_name, status, last_heartbeat_at, kind").neq("kind","mobile_approver").neq("status","revoked"),C.from("desktop_action_requests").select("id",{count:"exact",head:!0}).eq("status","failed").eq("failure_reason","facebook_login_required_in_browser_profile").gte("created_at",n),C.from("desktop_action_requests").select("id",{count:"exact",head:!0}).eq("capability","browser_release_locks").in("status",["pending","approved","auto_approved"]).is("executed_at",null),C.from("recovery_escalations").select("id",{count:"exact",head:!0}).eq("status","open"),C.rpc("recovery_queue_health"),C.from("desktop_action_requests").select("id",{count:"exact",head:!0}).in("capability",["publish_facebook","publish_instagram","meta_publish"]).eq("status","failed").gte("created_at",n)]),m=o.data??[],f=s.desktop.ok?s.desktop.total_active===0?{key:"heartbeat",label:"Desktop heartbeat",state:"red",detail:"No desktop enrolled",owner:"Founder"}:s.desktop.fresh>0?{key:"heartbeat",label:"Desktop heartbeat",state:"green",detail:`${s.desktop.fresh}/${s.desktop.total_active} online · last ${Math.round(s.desktop.heartbeat_age_seconds??0)}s ago`}:{key:"heartbeat",label:"Desktop heartbeat",state:"red",detail:`No fresh heartbeat in ${Math.round(Ot/1e3)}s`,owner:"Founder — start companion"}:{key:"heartbeat",label:"Desktop heartbeat",state:"unknown",detail:"Status unavailable — query failed"},g=s.supervisor.state==="unknown"?{key:"supervisor",label:"Supervisor",state:"unknown",detail:"Status unavailable — query failed"}:s.supervisor.state==="running"?{key:"supervisor",label:"Supervisor",state:"green",detail:s.supervisor.reason}:s.supervisor.state==="recovering"?{key:"supervisor",label:"Supervisor",state:"yellow",detail:s.supervisor.reason,owner:"Unk — auto-retry"}:s.supervisor.state==="human_action"?{key:"supervisor",label:"Supervisor",state:"red",detail:s.supervisor.reason,owner:"Founder — re-run installer"}:{key:"supervisor",label:"Supervisor",state:"red",detail:s.supervisor.reason,owner:"Founder"},h=r.count??0,k=h>0?{key:"browser",label:"Browser unlocked",state:"yellow",detail:`${h} browser lock release pending`,owner:"Unk — auto-resolves next heartbeat"}:{key:"browser",label:"Browser unlocked",state:"green",detail:"No stuck browser sessions"},v=i.count??0,y=l.count??0,L=v>0?{key:"meta",label:"Meta credentials",state:"yellow",detail:`Facebook sign-in expired — ${v} publish(es) waiting`,owner:"Founder — re-sign-in (2 min)"}:y>10?{key:"meta",label:"Meta credentials",state:"yellow",detail:`${y} Meta publish failure(s) in 24h — check root cause`,owner:"Ops — investigate"}:{key:"meta",label:"Meta credentials",state:"green",detail:"Sign-in fresh, publishes clean"},S=c.count??0,u=d.data??{},x=u.unique_actionable??0,N=u.jason_needed??0,R=u.runtime_failures??0,j=u.bookkeeping_only??0,T=u.state??"healthy",B=S>0?{key:"recovery",label:"Recovery queue",state:"red",detail:`${S} escalation(s) open`,owner:"Founder — review",href:"/grant-engine/recovery-queue?filter=open"}:N>0?{key:"recovery",label:"Recovery queue",state:"yellow",detail:`${N} task(s) need your input`,owner:"Founder",href:"/grant-engine/recovery-queue?filter=jason"}:R>0?{key:"recovery",label:"Recovery queue",state:"yellow",detail:`${R} active runtime failure(s)`,owner:"Unk — auto-retry",href:"/grant-engine/recovery-queue?filter=open"}:x>j?{key:"recovery",label:"Recovery queue",state:"yellow",detail:`${x-j} engineering-owned condition(s) open`,owner:"Engineering — repair required",href:"/grant-engine/recovery-queue?filter=open"}:T==="degraded"?{key:"recovery",label:"Recovery queue",state:"yellow",detail:x>0?`${x} bookkeeping condition(s) need review`:"Recovery health degraded — source query needs review",owner:"Engineering — review required",href:"/grant-engine/recovery-queue?filter=open"}:{key:"recovery",label:"Recovery queue",state:"green",detail:j>0?`${x} unique condition(s) · ${j} bookkeeping only`:"0 open",href:"/grant-engine/recovery-queue?filter=open"},H=[f,g,k,L,B],J=new Set(["heartbeat","supervisor","recovery"]),U=H.some(I=>I.state==="red"&&J.has(I.key)),p=H.some(I=>I.state==="yellow")||H.some(I=>I.state==="red"),_=U?"red":p?"yellow":"green",E=m.filter(I=>I.status==="active").map(I=>{const M=[],Z=I.last_heartbeat_at&&t-new Date(I.last_heartbeat_at).getTime()<Ot;Z||M.push("Heartbeat stale"),s.supervisor.state==="human_action"&&M.push("Supervisor needs human action"),v>0&&M.push("Facebook sign-in expired");let re="trusted";return!Z||s.supervisor.state==="human_action"||v>0&&m.length===1||N>0?re="attention":(s.supervisor.state==="recovering"||h>0||R>0)&&(re="degraded"),re==="trusted"&&M.length===0&&M.push("All checks passed"),{device_id:I.id,device_name:I.device_name,level:re,reasons:M}});return{overall:_,checks:H,devices:E,generated_at:new Date().toISOString()}}const Qr={green:{badge:"border-emerald-500/40 text-emerald-700 bg-emerald-500/5",icon:se,label:"OK"},yellow:{badge:"border-amber-500/40 text-amber-700 bg-amber-500/5",icon:ie,label:"Watch"},red:{badge:"border-destructive/50 text-destructive bg-destructive/5",icon:Qe,label:"Blocked"},unknown:{badge:"border-muted-foreground/30 text-muted-foreground",icon:ie,label:"—"}},Xr={trusted:{dot:"🟢",label:"Trusted",badge:"border-emerald-500/40 text-emerald-700"},degraded:{dot:"🟡",label:"Degraded",badge:"border-amber-500/40 text-amber-700"},attention:{dot:"🔴",label:"Needs attention",badge:"border-destructive/50 text-destructive"}};function es(){const[t,n]=w.useState(null),[s,o]=w.useState(!1),i=async()=>{o(!0);try{n(await Zr())}catch(m){console.warn("[TrustUnkPanel]",m)}finally{o(!1)}};w.useEffect(()=>{i();const m=setInterval(i,6e4);return()=>clearInterval(m)},[]);const r=((t==null?void 0:t.checks)??[]).filter(m=>m.state==="yellow"),c=((t==null?void 0:t.checks)??[]).filter(m=>m.state==="red"),d=t?t.overall==="green"?"Trust Unk today":t.overall==="yellow"?c.length+r.length===1?`Trust Unk — 1 thing to check: ${[...c,...r][0].label.toLowerCase()}`:`Trust Unk — ${c.length+r.length} things to check`:c.length===1?`Hold off — fix ${c[0].label.toLowerCase()} first`:`Hold off — ${c.length} outages to resolve`:"Checking…",l=(t==null?void 0:t.overall)==="green"?"text-emerald-600":(t==null?void 0:t.overall)==="yellow"?"text-amber-700":(t==null?void 0:t.overall)==="red"?"text-destructive":"text-muted-foreground";return e.jsxs(W,{className:"p-4 md:p-5 space-y-4 border-2",children:[e.jsxs("div",{className:"flex items-start justify-between flex-wrap gap-3",children:[e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1",children:[e.jsx(ee,{className:"h-3.5 w-3.5"})," Executive trust check"]}),e.jsx("h2",{className:"text-xl md:text-2xl font-serif mt-1",children:"Can I trust Unk today?"}),e.jsx("p",{className:`text-2xl md:text-3xl font-semibold mt-1 leading-tight ${l}`,children:d})]}),e.jsxs($,{size:"sm",variant:"ghost",onClick:i,disabled:s,children:[e.jsx(oe,{className:`h-3 w-3 mr-1 ${s?"animate-spin":""}`})," Refresh"]})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2",children:[((t==null?void 0:t.checks)??[]).map(m=>{const f=Qr[m.state],g=f.icon,h=e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-medium",children:[e.jsx(g,{className:"h-3.5 w-3.5"}),e.jsx("span",{children:m.label})]}),e.jsx("div",{className:"text-[11px] mt-1 opacity-90",children:m.detail}),m.state!=="green"&&m.owner&&e.jsxs("div",{className:"text-[10px] mt-1 opacity-75",children:["Owner: ",m.owner]}),m.href&&e.jsxs("span",{className:"mt-2 inline-flex items-center gap-1 text-[10px] font-medium underline underline-offset-2",children:["Open recovery queue ",e.jsx(Pn,{className:"h-3 w-3"})]})]});return m.href?e.jsx(In,{to:m.href,"aria-label":`${m.label}: ${m.detail}. Open recovery queue`,className:`block rounded-lg border p-3 text-left transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${f.badge}`,children:h},m.key):e.jsx("div",{className:`rounded-lg border p-3 ${f.badge}`,children:h},m.key)}),!t&&Array.from({length:5}).map((m,f)=>e.jsx("div",{className:"rounded-lg border p-3 h-20 animate-pulse bg-muted/30"},f))]}),t&&t.devices.length>0&&e.jsxs("div",{className:"pt-2 border-t space-y-2",children:[e.jsx("div",{className:"text-xs uppercase tracking-widest text-muted-foreground",children:"Supervisor confidence per desktop"}),e.jsx("div",{className:"grid gap-2 sm:grid-cols-2",children:t.devices.map(m=>{const f=Xr[m.level];return e.jsxs("div",{className:"flex items-start justify-between gap-2 rounded border p-2 text-xs",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsxs("div",{className:"font-medium truncate",children:[f.dot," ",m.device_name]}),e.jsx("div",{className:"text-[11px] text-muted-foreground mt-0.5",children:m.reasons.join(" · ")})]}),e.jsx(P,{variant:"outline",className:f.badge,children:f.label})]},m.device_id)})})]}),t&&e.jsxs("div",{className:"text-[10px] text-muted-foreground",children:["Snapshot ",new Date(t.generated_at).toLocaleTimeString()," · auto-refresh 60s"]})]})}async function ts(){const t=await Ze();return{publish:{queued:t.publishing.queued,running:t.publishing.dispatched,completed:t.publishing.published_24h,failed:t.publishing.failed_24h},receipts:{successes:t.publishing.verified_receipts_24h,screenshots:t.publishing.screenshots_24h,post_urls:t.publishing.post_urls_24h},campaign:{published:t.publishing.verified_stv_receipts,target:Jn},window_hours:ze,heartbeat_ok:t.desktop.fresh>0,desktop_detail:t.desktop.total_active===0?"no desktop enrolled":`${t.desktop.fresh}/${t.desktop.total_active} fresh · last ${Math.round(t.desktop.heartbeat_age_seconds??0)}s ago`,generated_at:new Date().toISOString()}}function ns({label:t,c:n,icon:s}){return e.jsxs("div",{className:"rounded-lg border p-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-medium text-muted-foreground",children:[e.jsx(s,{className:"h-3.5 w-3.5"})," ",t]}),e.jsxs("div",{className:"mt-2 grid grid-cols-4 gap-1 text-center",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-lg font-bold",children:n.queued}),e.jsx("div",{className:"text-[10px] text-muted-foreground",children:"Queued"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-lg font-bold text-amber-600",children:n.running}),e.jsx("div",{className:"text-[10px] text-muted-foreground",children:"Running"})]}),e.jsxs("div",{children:[e.jsx("div",{className:`text-lg font-bold ${n.completed>0?"text-emerald-600":"text-muted-foreground"}`,children:n.completed}),e.jsx("div",{className:"text-[10px] text-muted-foreground",children:"Done"})]}),e.jsxs("div",{children:[e.jsx("div",{className:`text-lg font-bold ${n.failed>0?"text-destructive":"text-muted-foreground"}`,children:n.failed}),e.jsx("div",{className:"text-[10px] text-muted-foreground",children:"Failed"})]})]})]})}function rs(){const[t,n]=w.useState(null),[s,o]=w.useState(!1),i=async()=>{o(!0);try{n(await ts())}catch(l){console.warn("[VerifiedWorkPanel]",l)}finally{o(!1)}};w.useEffect(()=>{i();const l=setInterval(i,6e4);return()=>clearInterval(l)},[]);const r=t!=null&&t.heartbeat_ok&&t.publish.completed===0&&t.receipts.successes===0&&t.receipts.post_urls===0,c=t?[{label:"Publish jobs created",ok:t.publish.queued+t.publish.running+t.publish.completed+t.publish.failed>0},{label:"Unk claimed jobs (dispatched)",ok:t.publish.running+t.publish.completed+t.publish.failed>0},{label:"Browser reached publisher",ok:t.publish.completed+t.publish.failed>0},{label:"Post button clicked (receipt)",ok:t.receipts.successes>0||t.publish.completed>0},{label:"Post URL returned",ok:t.receipts.post_urls>0},{label:"Screenshot captured",ok:t.receipts.screenshots>0}]:[],d=c.find(l=>!l.ok);return e.jsxs(W,{className:`p-4 md:p-5 space-y-4 border-2 ${r?"border-destructive/60":""}`,children:[e.jsxs("div",{className:"flex items-start justify-between flex-wrap gap-3",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1",children:[e.jsx(Ct,{className:"h-3.5 w-3.5"})," Verified work · last ",(t==null?void 0:t.window_hours)??ze,"h"]}),e.jsx("h2",{className:"text-xl md:text-2xl font-serif mt-1",children:"Is Unk actually publishing?"}),e.jsx("p",{className:`text-3xl font-bold mt-1 ${t?t.publish.completed>0?"text-emerald-600":t.heartbeat_ok?"text-destructive":"text-muted-foreground":"text-muted-foreground"}`,children:t==null?"…":t.publish.completed>0?`Yes — ${t.publish.completed} verified publish(es)`:t.heartbeat_ok?"No verified work":"No — Unk offline"})]}),e.jsxs($,{size:"sm",variant:"ghost",onClick:i,disabled:s,children:[e.jsx(oe,{className:`h-3 w-3 mr-1 ${s?"animate-spin":""}`})," Refresh"]})]}),t&&e.jsxs("div",{className:"grid gap-3 md:grid-cols-2 lg:grid-cols-3",children:[e.jsx(ns,{label:"Publish jobs (24h)",c:t.publish,icon:Ct}),e.jsxs("div",{className:"rounded-lg border p-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-medium text-muted-foreground",children:[e.jsx(ge,{className:"h-3.5 w-3.5"})," Desktop"]}),e.jsx("div",{className:"mt-2 text-sm",children:t.desktop_detail})]}),e.jsxs("div",{className:"rounded-lg border p-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-medium text-muted-foreground",children:[e.jsx(se,{className:"h-3.5 w-3.5"})," Browser receipts"]}),e.jsxs("div",{className:"mt-2 grid grid-cols-3 gap-1 text-center",children:[e.jsxs("div",{children:[e.jsx("div",{className:`text-lg font-bold ${t.receipts.successes>0?"text-emerald-600":"text-muted-foreground"}`,children:t.receipts.successes}),e.jsx("div",{className:"text-[10px] text-muted-foreground",children:"Success"})]}),e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:`text-lg font-bold ${t.receipts.screenshots>0?"text-emerald-600":"text-muted-foreground"}`,children:t.receipts.screenshots}),e.jsxs("div",{className:"text-[10px] text-muted-foreground flex items-center gap-0.5",children:[e.jsx(On,{className:"h-2.5 w-2.5"}),"Shots"]})]}),e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:`text-lg font-bold ${t.receipts.post_urls>0?"text-emerald-600":"text-muted-foreground"}`,children:t.receipts.post_urls}),e.jsxs("div",{className:"text-[10px] text-muted-foreground flex items-center gap-0.5",children:[e.jsx(Xn,{className:"h-2.5 w-2.5"}),"URLs"]})]})]})]}),e.jsxs("div",{className:"rounded-lg border p-3",children:[e.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-medium text-muted-foreground",children:[e.jsx(Ye,{className:"h-3.5 w-3.5"})," Campaign progress"]}),e.jsxs("div",{className:"mt-3 text-center",children:[e.jsxs("div",{className:`text-3xl font-bold ${t.campaign.published>0?"text-emerald-600":"text-destructive"}`,children:[t.campaign.published,"/",t.campaign.target]}),e.jsx("div",{className:"text-[10px] text-muted-foreground mt-1",children:"Published this window"})]})]})]}),r&&e.jsxs("div",{className:"rounded-lg border-2 border-destructive/60 bg-destructive/5 p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(Fn,{className:"h-5 w-5 text-destructive shrink-0 mt-0.5"}),e.jsxs("div",{className:"flex-1",children:[e.jsx("div",{className:"font-semibold text-destructive",children:"Investigation open"}),e.jsxs("div",{className:"text-sm mt-0.5",children:["Why has a healthy Unk produced zero verified publishes in the last ",t==null?void 0:t.window_hours,"h?"]}),e.jsx("div",{className:"text-xs text-muted-foreground mt-1",children:"Heartbeat is green but no post URLs, screenshots, or completed publish jobs exist. The publishing workflow is not operational. Walk the pipeline — first missing receipt = broken stage."})]})]}),e.jsx("div",{className:"grid gap-1.5 pl-7",children:c.map((l,m)=>{const f=d===l,g=l.ok?se:Qe;return e.jsxs("div",{className:`flex items-center gap-2 text-xs ${l.ok?"text-emerald-700":f?"text-destructive font-medium":"text-muted-foreground"}`,children:[e.jsxs("span",{className:"font-mono text-[10px] opacity-60",children:[m+1,"."]}),e.jsx(g,{className:"h-3.5 w-3.5"}),e.jsx("span",{children:l.label}),f&&e.jsx(P,{variant:"destructive",className:"ml-1 text-[10px] py-0",children:"Breaks here"})]},l.label)})})]}),t&&e.jsxs("div",{className:"text-[10px] text-muted-foreground",children:["Snapshot ",new Date(t.generated_at).toLocaleTimeString()," · auto-refresh 60s · window ",t.window_hours,"h"]})]})}const ss={unk:"bg-blue-100 text-blue-800 border-blue-200",lovable:"bg-purple-100 text-purple-800 border-purple-200",chatgpt:"bg-emerald-100 text-emerald-800 border-emerald-200",jason:"bg-amber-100 text-amber-800 border-amber-200",monitoring:"bg-slate-100 text-slate-800 border-slate-200"},os={diagnosing:"bg-slate-100 text-slate-700",plan_ready:"bg-blue-100 text-blue-800",implementing:"bg-amber-100 text-amber-800",verifying:"bg-purple-100 text-purple-800",completed:"bg-emerald-100 text-emerald-800",wont_fix:"bg-red-100 text-red-800"},is={recover:"L1 · Recover",repair:"L2 · Repair",prevention:"L3 · Prevention"};function as(){const{toast:t}=Ce(),n=C,[s,o]=w.useState([]),[i,r]=w.useState([]),[c,d]=w.useState(null),[l,m]=w.useState(!0),[f,g]=w.useState(!1),[h,k]=w.useState(null),[v,y]=w.useState(!1),[L,S]=w.useState(!1),[u,x]=w.useState({symptom:"",incident_ref:"",failure_class:"",category:"",owner:"lovable",level:"repair",status:"diagnosing",root_cause:"",repair_plan:"",architecture_changes:"",doctrine_updated:"",regression_test:"",regression_test_passed:!1,regression_prevented:!1,reproduction_method:"",reproduction_result:"not_attempted",post_repair_success_evidence:"",elimination_verified:!1,mission_name:"",mission_baseline:"",mission_current:"",mission_target:"",mission_evidence:"",mission_resumed:!1});async function N(){m(!0);const[p,_,E]=await Promise.all([n.from("mesh_repairs").select("*").order("created_at",{ascending:!1}).limit(50),n.from("mesh_failure_recurrence").select("*").order("total_repairs",{ascending:!1}).limit(20),Ze()]);p.error&&t({title:"Load failed",description:p.error.message,variant:"destructive"}),o(p.data??[]),r(_.data??[]),d(E),m(!1)}w.useEffect(()=>{N()},[]);const R=w.useMemo(()=>{if(!c)return new Map;const p=new Map;for(const _ of s)p.set(_.id,Yn({failure_class:_.failure_class,status:_.status,created_at:_.created_at},c));return p},[s,c]);async function j(p,_){const E=`Auto-reconciled from live OpsStatus at ${new Date().toISOString()}: ${_}`,{error:I}=await n.from("mesh_repairs").update({status:"completed",completed_at:new Date().toISOString(),post_repair_success_evidence:E,elimination_verified:!0,mission_resumed:!0,mission_evidence:_}).eq("id",p.id);if(I){t({title:"Update failed",description:I.message,variant:"destructive"});return}t({title:`${p.repair_code} marked recovered by live evidence`}),N()}const T=w.useMemo(()=>{let p=0,_=0;for(const E of s){if(E.status==="completed"||E.status==="wont_fix")continue;const I=R.get(E.id);(I==null?void 0:I.live_state)==="recovered_by_evidence"?p++:_++}return{recovered:p,remaining:_}},[s,R]),B=w.useMemo(()=>{const p=s.length,_=s.filter(Z=>!["completed","wont_fix"].includes(Z.status)).length,E=s.filter(Z=>Z.regression_prevented).length,I=s.filter(Z=>Z.elimination_verified).length,M=i.filter(Z=>Z.verdict==="redesign_required"||Z.architectural_flag).length;return{total:p,open:_,prevented:E,eliminated:I,architectural:M}},[s,i]);function H(){k(null),x({symptom:"",incident_ref:"",failure_class:"",category:"",owner:"lovable",level:"repair",status:"diagnosing",root_cause:"",repair_plan:"",architecture_changes:"",doctrine_updated:"",regression_test:"",regression_test_passed:!1,regression_prevented:!1,reproduction_method:"",reproduction_result:"not_attempted",post_repair_success_evidence:"",elimination_verified:!1,mission_name:"",mission_baseline:"",mission_current:"",mission_target:"",mission_evidence:"",mission_resumed:!1})}function J(p){k(p),x({symptom:p.symptom,incident_ref:p.incident_ref??"",failure_class:p.failure_class??"",category:p.category??"",owner:p.owner,level:p.level,status:p.status,root_cause:p.root_cause??"",repair_plan:p.repair_plan??"",architecture_changes:p.architecture_changes??"",doctrine_updated:p.doctrine_updated??"",regression_test:p.regression_test??"",regression_test_passed:p.regression_test_passed,regression_prevented:p.regression_prevented,reproduction_method:p.reproduction_method??"",reproduction_result:p.reproduction_result??"not_attempted",post_repair_success_evidence:p.post_repair_success_evidence??"",elimination_verified:p.elimination_verified,mission_name:p.mission_name??"",mission_baseline:p.mission_baseline??"",mission_current:p.mission_current??"",mission_target:p.mission_target??"",mission_evidence:p.mission_evidence??"",mission_resumed:p.mission_resumed}),g(!0)}async function U(){if(!u.symptom.trim()){t({title:"Symptom required",variant:"destructive"});return}if(u.status==="completed"&&!u.elimination_verified){t({title:"Evidence of Elimination required",description:"Reproduce the failure (or use a representative test) and record post-repair success before marking completed.",variant:"destructive"});return}if(u.status==="completed"&&!u.mission_resumed){t({title:"Mission Evidence required",description:"A repair is complete only when the blocked mission has resumed. Set Mission resumed with baseline → current progress and evidence.",variant:"destructive"});return}y(!0);const p={...u,incident_ref:u.incident_ref||null,failure_class:u.failure_class||null,category:u.category||null,root_cause:u.root_cause||null,repair_plan:u.repair_plan||null,architecture_changes:u.architecture_changes||null,doctrine_updated:u.doctrine_updated||null,regression_test:u.regression_test||null,reproduction_method:u.reproduction_method||null,post_repair_success_evidence:u.post_repair_success_evidence||null,mission_name:u.mission_name||null,mission_baseline:u.mission_baseline||null,mission_current:u.mission_current||null,mission_target:u.mission_target||null,mission_evidence:u.mission_evidence||null};u.status==="completed"&&(p.completed_at=new Date().toISOString());const _=h?n.from("mesh_repairs").update(p).eq("id",h.id):n.from("mesh_repairs").insert(p),{error:E}=await _;if(y(!1),E){t({title:"Save failed",description:E.message,variant:"destructive"});return}t({title:h?"Repair updated":"Repair logged"}),g(!1),H(),N()}return e.jsxs(W,{className:"p-6",children:[e.jsxs("div",{className:"flex items-start justify-between mb-4",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(Re,{className:"h-5 w-5 text-purple-700"}),e.jsx("h2",{className:"text-lg font-bold",children:"Repair Engineering Ledger"})]}),e.jsxs("p",{className:"text-sm text-muted-foreground mt-1",children:["Detect → Diagnose → Recover → ",e.jsx("b",{children:"Repair"})," → Verify → ",e.jsx("b",{children:"Prevent"}),". An incident is not resolved until recovery succeeded, root-cause repair completed, and the regression test passed."]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs($,{variant:"outline",size:"sm",onClick:N,disabled:l,children:[e.jsx(oe,{className:`h-4 w-4 mr-1 ${l?"animate-spin":""}`}),"Refresh"]}),e.jsxs(Dn,{open:f,onOpenChange:p=>{g(p),p||H()},children:[e.jsx(Ln,{asChild:!0,children:e.jsxs($,{size:"sm",onClick:H,children:[e.jsx(Yt,{className:"h-4 w-4 mr-1"})," Log repair"]})}),e.jsxs(Un,{className:"max-w-2xl max-h-[85vh] overflow-y-auto",children:[e.jsx(Mn,{children:e.jsx(Bn,{children:h?`Edit ${h.repair_code}`:"New repair"})}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx(z,{children:"Symptom *"}),e.jsx(le,{rows:2,value:u.symptom,onChange:p=>x(_=>({..._,symptom:p.target.value})),placeholder:"What broke, observed externally?"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx(z,{children:"Incident ref"}),e.jsx(ne,{value:u.incident_ref,onChange:p=>x(_=>({..._,incident_ref:p.target.value})),placeholder:"INC-2026-0042"})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Failure class"}),e.jsx(ne,{value:u.failure_class,onChange:p=>x(_=>({..._,failure_class:p.target.value})),placeholder:"browser_selector_drift"})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Category"}),e.jsx(ne,{value:u.category,onChange:p=>x(_=>({..._,category:p.target.value})),placeholder:"publishing / desktop / grants"})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Owner"}),e.jsxs(De,{value:u.owner,onValueChange:p=>x(_=>({..._,owner:p})),children:[e.jsx(Le,{children:e.jsx(Ue,{})}),e.jsx(Me,{children:["unk","lovable","chatgpt","jason","monitoring"].map(p=>e.jsx(ce,{value:p,children:p},p))})]})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Level"}),e.jsxs(De,{value:u.level,onValueChange:p=>x(_=>({..._,level:p})),children:[e.jsx(Le,{children:e.jsx(Ue,{})}),e.jsxs(Me,{children:[e.jsx(ce,{value:"recover",children:"L1 · Recover (minutes)"}),e.jsx(ce,{value:"repair",children:"L2 · Repair (hours)"}),e.jsx(ce,{value:"prevention",children:"L3 · Prevention (days)"})]})]})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Status"}),e.jsxs(De,{value:u.status,onValueChange:p=>x(_=>({..._,status:p})),children:[e.jsx(Le,{children:e.jsx(Ue,{})}),e.jsx(Me,{children:["diagnosing","plan_ready","implementing","verifying","completed","wont_fix"].map(p=>e.jsx(ce,{value:p,children:p},p))})]})]})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Root cause"}),e.jsx(le,{rows:2,value:u.root_cause,onChange:p=>x(_=>({..._,root_cause:p.target.value})),placeholder:"Why did this happen — not the symptom, the cause."})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Repair plan (L2)"}),e.jsx(le,{rows:3,value:u.repair_plan,onChange:p=>x(_=>({..._,repair_plan:p.target.value})),placeholder:"Update selector XPATH in multi_platform_publisher.py; deploy new version."})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Architecture changes"}),e.jsx(le,{rows:2,value:u.architecture_changes,onChange:p=>x(_=>({..._,architecture_changes:p.target.value}))})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Doctrine updated (L3)"}),e.jsx(le,{rows:2,value:u.doctrine_updated,onChange:p=>x(_=>({..._,doctrine_updated:p.target.value})),placeholder:"Browser flows now smoke-tested nightly."})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Regression test"}),e.jsx(le,{rows:2,value:u.regression_test,onChange:p=>x(_=>({..._,regression_test:p.target.value})),placeholder:"Nightly smoke test against Meta composer."})]}),e.jsxs("div",{className:"flex gap-4 pt-2 flex-wrap",children:[e.jsxs("label",{className:"flex items-center gap-2 text-sm",children:[e.jsx("input",{type:"checkbox",checked:u.regression_test_passed,onChange:p=>x(_=>({..._,regression_test_passed:p.target.checked}))}),"Regression test passed"]}),e.jsxs("label",{className:"flex items-center gap-2 text-sm",children:[e.jsx("input",{type:"checkbox",checked:u.regression_prevented,onChange:p=>x(_=>({..._,regression_prevented:p.target.checked}))}),"Regression prevented"]})]}),e.jsxs("div",{className:"rounded border-2 border-purple-200 bg-purple-50/40 p-3 mt-2 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-semibold text-purple-900",children:[e.jsx(it,{className:"h-4 w-4"})," Evidence of Elimination (required to complete)"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Prove the specific failure mode is gone. Reproduce the original failure (or run a representative test), then confirm a valid input succeeds afterward."}),e.jsxs("div",{children:[e.jsx(z,{children:"Reproduction method"}),e.jsx(le,{rows:2,value:u.reproduction_method,onChange:p=>x(_=>({..._,reproduction_method:p.target.value})),placeholder:"Inject invalid Meta token and confirm detection→recovery→escalation path fires."})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx(z,{children:"Reproduction result"}),e.jsxs(De,{value:u.reproduction_result,onValueChange:p=>x(_=>({..._,reproduction_result:p})),children:[e.jsx(Le,{children:e.jsx(Ue,{})}),e.jsxs(Me,{children:[e.jsx(ce,{value:"failure_reproduced",children:"Failure reproduced (best)"}),e.jsx(ce,{value:"representative_test",children:"Representative test"}),e.jsx(ce,{value:"failure_not_reproduced",children:"Failure NOT reproduced"}),e.jsx(ce,{value:"not_attempted",children:"Not attempted"})]})]})]}),e.jsxs("label",{className:"flex items-end gap-2 text-sm pb-2",children:[e.jsx("input",{type:"checkbox",checked:u.elimination_verified,onChange:p=>x(_=>({..._,elimination_verified:p.target.checked}))}),"Elimination verified"]})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Post-repair success evidence"}),e.jsx(le,{rows:2,value:u.post_repair_success_evidence,onChange:p=>x(_=>({..._,post_repair_success_evidence:p.target.value})),placeholder:"Valid token → publish job completed with URL https://…"})]})]}),e.jsxs("div",{className:"rounded border-2 border-emerald-200 bg-emerald-50/40 p-3 mt-2 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-semibold text-emerald-900",children:[e.jsx(_t,{className:"h-4 w-4"})," Mission Evidence (required to complete)"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"A repair is not complete because the bug disappeared. It is complete when the mission that was blocked has resumed with measurable, verified progress."}),e.jsxs("div",{children:[e.jsx(z,{children:"Blocked mission"}),e.jsx(ne,{value:u.mission_name,onChange:p=>x(_=>({..._,mission_name:p.target.value})),placeholder:"STV publishing campaign / grant XYZ / participant onboarding"})]}),e.jsxs("div",{className:"grid grid-cols-3 gap-3",children:[e.jsxs("div",{children:[e.jsx(z,{children:"Baseline"}),e.jsx(ne,{value:u.mission_baseline,onChange:p=>x(_=>({..._,mission_baseline:p.target.value})),placeholder:"0/28"})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Current"}),e.jsx(ne,{value:u.mission_current,onChange:p=>x(_=>({..._,mission_current:p.target.value})),placeholder:"3/28"})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Target"}),e.jsx(ne,{value:u.mission_target,onChange:p=>x(_=>({..._,mission_target:p.target.value})),placeholder:"28/28"})]})]}),e.jsxs("div",{children:[e.jsx(z,{children:"Mission evidence"}),e.jsx(le,{rows:2,value:u.mission_evidence,onChange:p=>x(_=>({..._,mission_evidence:p.target.value})),placeholder:"3 verified post URLs, mesh_verifications rows, recovery queue empty"})]}),e.jsxs("label",{className:"flex items-center gap-2 text-sm font-semibold text-emerald-900",children:[e.jsx("input",{type:"checkbox",checked:u.mission_resumed,onChange:p=>x(_=>({..._,mission_resumed:p.target.checked}))}),"Mission resumed — real-world outcome verified"]})]})]}),e.jsxs(Wn,{children:[e.jsx($,{variant:"outline",onClick:()=>g(!1),children:"Cancel"}),e.jsx($,{onClick:U,disabled:v,children:v?"Saving…":h?"Save":"Log repair"})]})]})]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-3 mb-4",children:[e.jsx(ke,{icon:e.jsx(Re,{className:"h-4 w-4"}),label:"Total repairs",value:l?"—":B.total}),e.jsx(ke,{icon:e.jsx(Ye,{className:"h-4 w-4 text-amber-700"}),label:l?"Open":`Open (${T.remaining} truly)`,value:l?"—":B.open,tone:"amber"}),e.jsx(ke,{icon:e.jsx(it,{className:"h-4 w-4 text-purple-700"}),label:"Elimination verified",value:l?"—":B.eliminated,tone:"purple"}),e.jsx(ke,{icon:e.jsx(ee,{className:"h-4 w-4 text-emerald-700"}),label:"Regressions prevented",value:l?"—":B.prevented,tone:"emerald"}),e.jsx(ke,{icon:e.jsx(He,{className:"h-4 w-4 text-red-700"}),label:"Architectural flags",value:l?"—":B.architectural,tone:"red"})]}),T.recovered>0&&e.jsx("div",{className:"mb-4 rounded border-2 border-emerald-300 bg-emerald-50 p-3 text-sm",children:e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(se,{className:"h-4 w-4 text-emerald-700 mt-0.5 shrink-0"}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"font-semibold text-emerald-900",children:[T.recovered," incident",T.recovered===1?"":"s"," recovered by live evidence"]}),e.jsx("div",{className:"text-xs text-emerald-800 mt-0.5",children:"Current heartbeat, supervisor state, and verified receipts prove these are no longer blocking. Click the green chip on each to confirm the recovery in the ledger."})]})]})}),i.length>0&&e.jsxs("div",{className:"mb-5 rounded border bg-slate-50/50 p-3",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-2 text-sm font-semibold",children:[e.jsx(He,{className:"h-4 w-4 text-red-700"}),"Failure Recurrence Rate",e.jsx("span",{className:"text-xs font-normal text-muted-foreground",children:"— 3+ repeats with no prevention win = redesign, not another patch."})]}),e.jsx("div",{className:"space-y-1",children:i.map(p=>{const _={redesign_required:"bg-red-100 text-red-800 border-red-300",monitor_architecture:"bg-amber-100 text-amber-800 border-amber-300",watch:"bg-blue-100 text-blue-800 border-blue-300",stable:"bg-emerald-100 text-emerald-800 border-emerald-300"}[p.verdict];return e.jsxs("div",{className:"flex items-center justify-between gap-3 text-sm py-1 border-b last:border-0",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-1 min-w-0",children:[e.jsx(P,{variant:"outline",className:_,children:p.verdict.replace(/_/g," ")}),e.jsx("span",{className:"font-mono text-xs truncate",children:p.failure_class})]}),e.jsxs("div",{className:"flex items-center gap-4 text-xs text-muted-foreground whitespace-nowrap",children:[e.jsxs("span",{children:[p.total_repairs," repairs"]}),e.jsxs("span",{children:[p.recurrences_90d," in 90d"]}),e.jsxs("span",{className:"text-emerald-700",children:[p.prevention_wins," prevented"]})]})]},p.failure_class)})})]}),(()=>{const p=s.filter(M=>M.owner==="monitoring"),_=p.filter(M=>!["completed","wont_fix"].includes(M.status)).length,E=p.filter(M=>!["completed","wont_fix"].includes(M.status)).sort((M,Z)=>M.created_at.localeCompare(Z.created_at))[0],I=E?Math.round((Date.now()-new Date(E.created_at).getTime())/6e4):null;return p.length===0?null:e.jsx("div",{className:"mb-4 rounded border bg-slate-50/60 p-3",children:e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"text-sm font-semibold flex items-center gap-2",children:[e.jsx(ee,{className:"h-4 w-4 text-slate-600"}),"Operations Monitoring"]}),e.jsxs("div",{className:"mt-1 text-xs text-muted-foreground space-x-3",children:[e.jsxs("span",{children:[_," open verification claim",_===1?"":"s"]}),e.jsxs("span",{children:[p.length-_," confirmed"]}),I!==null&&e.jsxs("span",{children:["Oldest open: ",I," min"]}),e.jsxs("span",{children:[p.length," total records"]})]})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("a",{href:"/grant-engine/operations-log",children:e.jsx($,{variant:"outline",size:"sm",children:"View detailed log"})}),e.jsx($,{variant:"ghost",size:"sm",onClick:()=>S(M=>!M),children:L?"Hide inline":`Show ${p.length} inline`})]})]})})})(),l?e.jsx("div",{className:"text-sm text-muted-foreground",children:"Loading…"}):(()=>{const p=L?s:s.filter(_=>_.owner!=="monitoring");return p.length===0?e.jsxs("div",{className:"rounded border border-dashed p-6 text-center text-sm text-muted-foreground",children:[e.jsx(ie,{className:"h-5 w-5 mx-auto mb-2 opacity-60"}),"No actionable repairs. Monitoring-generated records are in the detailed log."]}):e.jsx("div",{className:"space-y-2",children:p.map(_=>{const E=R.get(_.id),I=(E==null?void 0:E.live_state)==="recovered_by_evidence";return e.jsx("div",{className:`rounded border p-3 hover:bg-muted/40 cursor-pointer ${I?"border-emerald-300 bg-emerald-50/40":""}`,onClick:()=>J(_),children:e.jsxs("div",{className:"flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1",children:[e.jsx("span",{className:"font-mono text-xs font-semibold",children:_.repair_code}),e.jsx(P,{variant:"outline",className:os[_.status],children:_.status}),e.jsx(P,{variant:"outline",className:ss[_.owner],children:_.owner}),e.jsx(P,{variant:"outline",children:is[_.level]}),I&&e.jsxs(P,{variant:"outline",className:"bg-emerald-100 text-emerald-900 border-emerald-400 cursor-pointer hover:bg-emerald-200",onClick:M=>{M.stopPropagation(),j(_,E.note)},title:"Click to mark recovered in the ledger",children:[e.jsx(se,{className:"h-3 w-3 mr-1"})," recovered by live evidence — click to confirm"]}),_.elimination_verified&&e.jsxs(P,{variant:"outline",className:"bg-purple-50 text-purple-800 border-purple-200",children:[e.jsx(it,{className:"h-3 w-3 mr-1"})," elimination ✓"]}),_.regression_test_passed&&e.jsxs(P,{variant:"outline",className:"bg-emerald-50 text-emerald-800 border-emerald-200",children:[e.jsx(se,{className:"h-3 w-3 mr-1"})," regression ✓"]}),_.mission_resumed&&e.jsxs(P,{variant:"outline",className:"bg-emerald-100 text-emerald-900 border-emerald-300",children:[e.jsx(_t,{className:"h-3 w-3 mr-1"})," mission resumed"]}),_.architectural_flag&&e.jsxs(P,{variant:"outline",className:"bg-red-100 text-red-800 border-red-300",children:[e.jsx(He,{className:"h-3 w-3 mr-1"})," architectural"]}),_.prior_repairs_in_class>0&&e.jsxs(P,{variant:"outline",className:"bg-amber-50 text-amber-700 border-amber-200",children:["recurrence #",_.prior_repairs_in_class+1]})]}),e.jsx("div",{className:"text-sm font-medium truncate",children:_.symptom}),I&&(E==null?void 0:E.note)&&e.jsxs("div",{className:"text-xs text-emerald-800 mt-1",children:[e.jsx("span",{className:"font-medium",children:"Live evidence:"})," ",E.note]}),_.root_cause&&e.jsxs("div",{className:"text-xs text-muted-foreground mt-1 line-clamp-2",children:[e.jsx("span",{className:"font-medium text-foreground",children:"Root cause:"})," ",_.root_cause]})]}),e.jsx("div",{className:"text-xs text-muted-foreground whitespace-nowrap",children:new Date(_.created_at).toLocaleDateString()})]})},_.id)})})})()]})}function ke({icon:t,label:n,value:s,tone:o="slate"}){const i={slate:"bg-slate-50",amber:"bg-amber-50",emerald:"bg-emerald-50",purple:"bg-purple-50",red:"bg-red-50"}[o]??"bg-slate-50";return e.jsxs("div",{className:`rounded border p-3 ${i}`,children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs text-muted-foreground",children:[t,e.jsx("span",{children:n})]}),e.jsx("div",{className:"text-2xl font-bold mt-1",children:s})]})}const Mt=90,ut=5,Bt=C;async function ls(t){const{count:n,error:s}=await t;return s?null:n??0}async function cs(){const t=await Ze();let n,s;if(!t.desktop.ok)n=null,s="Status unavailable — desktop evidence query failed";else if(t.desktop.total_active===0)n=null,s="Not enough data — no desktop enrolled";else{n=Math.round(t.desktop.fresh/t.desktop.total_active*100);const T=t.desktop.latest_heartbeat_at?new Date(t.desktop.latest_heartbeat_at).toLocaleTimeString():"∅";s=`${t.desktop.fresh}/${t.desktop.total_active} desktops fresh (window ${t.desktop.fresh_window_seconds}s) · latest heartbeat ${T} (${t.desktop.heartbeat_age_seconds??"∅"}s ago) · supervisor: ${t.supervisor.reason}`}const o=t.publishing.verified_receipts_24h+t.publishing.failed_24h;let i,r;t.publishing.ok?o===0?(i=null,r=`Not enough data — 0 verified receipts and 0 failures in last ${ze}h`):(i=Math.round(t.publishing.verified_receipts_24h/o*100),r=`${t.publishing.verified_receipts_24h} verified · ${t.publishing.failed_24h} failed (${ze}h) · ${t.publishing.verified_stv_receipts} STV all-time`):(i=null,r="Status unavailable — publishing evidence query failed");const c=await ls(Bt.from("mesh_repairs").select("id",{count:"exact",head:!0}).eq("status","completed")),d=c!==null&&t.recovery_queue.ok,l=t.recovery_queue.ok?t.recovery_queue.open_actionable:0,m=d?c+l:0,f=!d||m===0?null:Math.round(c/m*100),g=c===null?"Status unavailable — completed-repair evidence query failed":t.recovery_queue.ok?m===0?"Not enough data — no repairs logged":`${c} completed · ${l} actionable · ${t.recovery_queue.reason}`:"Status unavailable — recovery queue evidence query failed",{data:h,error:k}=await Bt.from("mesh_failure_recurrence").select("verdict, recurrences_90d"),v=k?-1:(h??[]).length,y=k?0:(h??[]).filter(T=>["redesign_required","monitor_architecture"].includes(T.verdict)).length,L=v<=0?null:Math.max(0,Math.round(100-y/v*100)),S=k?`Status unavailable — recurrence evidence query failed: ${k.message}`:v===0?"Not enough data — no recurrence classes tracked":`${y}/${v} classes flagged for architecture review`,u=t.publishing.verified_stv_receipts,x=t.mission_completion.target,N=!t.publishing.ok||x===0||u===0?null:Math.min(100,Math.round(u/x*100)),R=t.publishing.ok?x===0?"Not enough data — no mission target configured":u===0?"Not enough data — 0 verified STV receipts yet":`${u}/${x} verified STV receipts`:"Status unavailable — verified mission receipt evidence query failed";return{factors:[{key:"trust",label:"Operational Trust",score:n,icon:ee,detail:s},{key:"work",label:"Verified Work",score:i,icon:se,detail:r},{key:"repair",label:"Repair Effectiveness",score:f,icon:Re,detail:g},{key:"recurrence",label:"Failure Recurrence",score:L,icon:He,detail:S},{key:"mission",label:"Mission Completion",score:N,icon:_t,detail:R}],ops:t}}function ds(){const[t,n]=w.useState(null),[s,o]=w.useState(!1),[i,r]=w.useState(null),[c,d]=w.useState(null);async function l(){o(!0),d(null);try{const{factors:y}=await cs();n(y),r(new Date)}catch(y){console.warn("[MissionReliability]",y),d(y instanceof Error?y.message:String(y)),n(null)}finally{o(!1)}}w.useEffect(()=>{l();const y=setInterval(()=>void l(),12e4);return()=>clearInterval(y)},[]);const m=w.useMemo(()=>(t==null?void 0:t.filter(y=>y.score!==null).length)??0,[t]),f=w.useMemo(()=>{if(!t||t.length!==ut)return null;const y=t.filter(L=>L.score!==null);return y.length!==t.length?null:Math.round(y.reduce((L,S)=>L+S.score,0)/ut)},[t]),g=f!==null,h=g&&f<Mt,k=g?f>=90?"emerald":f>=75?"amber":"red":"amber",v={emerald:"text-emerald-700 bg-emerald-50 border-emerald-200",amber:"text-amber-800 bg-amber-50 border-amber-200",red:"text-red-800 bg-red-50 border-red-200"};return c?e.jsx(W,{className:"p-5 border-amber-500/40 bg-amber-500/5",children:e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(ie,{className:"h-5 w-5 text-amber-700 mt-0.5"}),e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold",children:"Mission Reliability could not be verified"}),e.jsx("div",{className:"mt-1 text-xs text-muted-foreground",children:c}),e.jsxs($,{variant:"outline",size:"sm",className:"mt-3",onClick:l,disabled:s,children:[e.jsx(oe,{className:`h-4 w-4 mr-1 ${s?"animate-spin":""}`})," Retry"]})]})]})}):e.jsxs(W,{className:"p-6",children:[e.jsxs("div",{className:"flex items-start justify-between mb-4 gap-3 flex-wrap",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(At,{className:"h-5 w-5 text-primary"}),e.jsx("h2",{className:"text-lg font-bold",children:"Mission Reliability"})]}),e.jsx("p",{className:"text-sm text-muted-foreground mt-1",children:"Can the platform run unattended and leave behind verified mission progress? All five factors must be measured before a composite exists."})]}),e.jsxs($,{variant:"outline",size:"sm",onClick:l,disabled:s,children:[e.jsx(oe,{className:`h-4 w-4 mr-1 ${s?"animate-spin":""}`})," Refresh"]})]}),e.jsx("div",{className:`rounded-lg border-2 p-5 mb-4 ${v[k]}`,children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold uppercase tracking-widest opacity-80",children:"Composite score"}),e.jsxs("div",{className:"flex items-baseline gap-3 mt-1 flex-wrap",children:[e.jsx("div",{className:"text-5xl font-bold tabular-nums",children:f===null?"—":`${f}%`}),e.jsx(P,{variant:"outline",className:"bg-white/60",children:g?f>=90?"Healthy":f>=75?"Watch":"Improvement mode":`Not fully measured · ${m}/${ut}`})]}),!g&&e.jsx("div",{className:"text-xs opacity-80 mt-1",children:"Partial evidence is never averaged into a platform reliability score."}),i&&e.jsxs("div",{className:"text-[11px] opacity-70 mt-1",children:["Updated ",i.toLocaleTimeString()]})]}),e.jsx(At,{className:"h-16 w-16 opacity-30"})]})}),h&&e.jsx("div",{className:"rounded border-2 border-red-300 bg-red-50 p-4 mb-4",children:e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx(ie,{className:"h-5 w-5 text-red-700 mt-0.5 flex-shrink-0"}),e.jsxs("div",{children:[e.jsxs("div",{className:"font-bold text-red-900 mb-1",children:["Improvement Mode — reliability below ",Mt,"%"]}),e.jsx("p",{className:"text-sm text-red-800 mb-2",children:"Prioritize open repairs before adding unrelated features."})]})]})}),e.jsx("div",{className:"space-y-2",children:(t??[]).map(y=>{const L=y.icon,S=y.score===null?"text-amber-700":y.score>=90?"text-emerald-700":y.score>=75?"text-amber-700":"text-red-700";return e.jsxs("div",{className:"rounded border p-3",children:[e.jsxs("div",{className:"flex items-center justify-between mb-1.5 gap-2 flex-wrap",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(L,{className:`h-4 w-4 ${S}`}),e.jsx("span",{className:"text-sm font-semibold",children:y.label})]}),e.jsx("span",{className:`text-sm font-bold tabular-nums ${S}`,children:y.score===null?"Unmeasured":`${y.score}%`})]}),y.score!==null&&e.jsx(Gn,{value:y.score,className:"h-1.5 mb-1.5"}),e.jsx("div",{className:"text-xs text-muted-foreground",children:y.detail})]},y.key)})})]})}const qe=t=>t?new Date(t).toLocaleString():"—";function ps(t){return t==="verified"?e.jsx(P,{className:"bg-emerald-600",children:"Verified"}):t==="rolled_back"?e.jsx(P,{variant:"destructive",children:"Rolled back"}):t==="verifying"?e.jsx(P,{className:"bg-blue-600",children:"Verifying…"}):t==="staged"?e.jsx(P,{variant:"secondary",children:"Staged"}):e.jsx(P,{variant:"outline",children:t})}function us({deviceId:t,runningVersion:n,runningBuildRef:s,lastHeartbeatAt:o,latestBuildUrl:i}){const[r,c]=w.useState(null),[d,l]=w.useState(null),[m,f]=w.useState(!0),[g,h]=w.useState(!1),[k,v]=w.useState(0);w.useEffect(()=>{let j=!0;return(async()=>{f(!0);const[{data:T},{data:B}]=await Promise.all([C.from("desktop_update_verifications").select("*").eq("device_id",t).order("created_at",{ascending:!1}).limit(1),C.from("desktop_update_verifications").select("*").eq("device_id",t).eq("status","verified").order("verified_at",{ascending:!1}).limit(1)]);j&&(c((T==null?void 0:T[0])??null),l((B==null?void 0:B[0])??null),f(!1))})(),()=>{j=!1}},[t,k]);const y=async()=>{if(!N){Se.error(R);return}if(confirm("Force-accept this staged build only because Ground Zero is online and its fresh heartbeat reports the staged build. Continue?")){h(!0);try{const{data:j,error:T}=await C.functions.invoke("desktop-update-verify",{body:{action:"force_accept",device_id:t}});T||j!=null&&j.error?Se.error((j==null?void 0:j.error)||(T==null?void 0:T.message)||"Force-accept failed"):(Se.success("Build force-accepted"),v(B=>B+1))}finally{h(!1)}}},L=i.split("/").pop()??i,S=!!o&&Date.now()-new Date(o).getTime()<=2*60*1e3,u=!!r&&["rolled_back","staged","verifying"].includes(r.status),x=!!r&&!!s&&(!r.new_build_ref||s===r.new_build_ref),N=u&&S&&x,R=u?S?s?x?"Ground Zero is online and reporting the staged build.":"Ground Zero is not reporting the staged build.":"Ground Zero is online, but the heartbeat has no running build receipt yet.":"Start or restart Ground Zero first; force-accept is locked until a fresh heartbeat arrives.":"No staged, verifying, or rolled-back build is waiting for rescue.";return e.jsxs("div",{className:"rounded border bg-muted/20 p-3 space-y-2 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-1 text-xs font-medium",children:[e.jsx(er,{className:"h-3 w-3"})," Version receipt"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-4",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Verified running: "}),n?e.jsx("span",{className:"font-mono",children:n}):e.jsx("span",{className:"text-muted-foreground",children:"unknown (no heartbeat)"})]}),e.jsxs("div",{className:"truncate",title:i,children:[e.jsx("span",{className:"text-muted-foreground",children:"Latest build asset: "}),e.jsx("span",{className:"font-mono",children:L})]}),e.jsxs("div",{className:"md:col-span-2 truncate",title:s??void 0,children:[e.jsx("span",{className:"text-muted-foreground",children:"Running build receipt: "}),e.jsx("span",{className:"font-mono",children:s??"none reported"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Last update result: "}),m?"…":r?ps(r.status):e.jsx("span",{className:"text-muted-foreground",children:"never updated"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Last verified update: "}),m?"…":d?e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx(se,{className:"h-3 w-3 text-emerald-600"}),qe(d.verified_at)]}):e.jsx("span",{className:"text-muted-foreground",children:"none on record"})]})]}),r&&e.jsxs("div",{className:"border-t pt-2 grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-4",children:[e.jsxs("div",{className:"truncate",title:r.prev_build_ref??void 0,children:[e.jsx("span",{className:"text-muted-foreground",children:"From: "}),e.jsx("span",{className:"font-mono",children:r.prev_build_ref??"—"})]}),e.jsxs("div",{className:"truncate",title:r.new_build_ref??void 0,children:[e.jsx("span",{className:"text-muted-foreground",children:"To: "}),e.jsx("span",{className:"font-mono",children:r.new_build_ref??"—"})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Staged: "}),qe(r.created_at)]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Token ack: "}),r.token_ack_at?e.jsxs("span",{className:"inline-flex items-center gap-1",children:[e.jsx(se,{className:"h-3 w-3 text-emerald-600"})," ",qe(r.token_ack_at)]}):e.jsxs("span",{className:"inline-flex items-center gap-1 text-muted-foreground",children:[e.jsx(Ye,{className:"h-3 w-3"})," waiting"]})]}),e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Heartbeats seen: "}),r.heartbeats_seen??0," / 2"]}),r.status==="rolled_back"&&e.jsxs("div",{className:"md:col-span-2 text-red-700 inline-flex items-start gap-1",children:[e.jsx(Qe,{className:"h-3 w-3 mt-0.5"}),e.jsxs("span",{children:["Rolled back: ",r.rollback_reason??"no reason recorded"," (",qe(r.rolled_back_at),")"]})]}),(r.status==="rolled_back"||r.status==="staged"||r.status==="verifying")&&e.jsxs("div",{className:"md:col-span-2 pt-1",children:[e.jsxs($,{size:"sm",variant:"outline",onClick:y,disabled:g||!N,children:[g?e.jsx(Vt,{className:"h-3 w-3 mr-1 animate-spin"}):e.jsx(ee,{className:"h-3 w-3 mr-1"}),"Force accept live staged build"]}),e.jsx("p",{className:"text-[11px] text-muted-foreground mt-1",children:R})]})]})]})}function _s(){var f;const{toast:t}=Ce(),[n,s]=w.useState(!1),[o,i]=w.useState(null),[r,c]=w.useState(null),[d,l]=w.useState(null),m=async()=>{s(!0),i(null),l(null);try{const{data:g,error:h}=await C.functions.invoke("desktop-heartbeat-watchdog",{body:{manual:!0}});if(h)throw h;const k=g??{};i(k),c(new Date().toISOString());const{data:v}=await C.from("infrastructure_events").select("id, failure_class, title, description, detected_at, resumed_at, auto_resolved").order("detected_at",{ascending:!1}).limit(1).maybeSingle();v&&l(v),t({title:"Watchdog complete",description:`Checked ${k.checked??0} stale device(s), alerted ${k.alerted??0}.`})}catch(g){const h=(g==null?void 0:g.message)??String(g);i({ok:!1,error:h}),t({title:"Watchdog failed",description:h,variant:"destructive"})}finally{s(!1)}};return e.jsxs(W,{className:"p-5 space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3 flex-wrap",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg font-semibold flex items-center gap-2",children:[e.jsx(Ne,{className:"h-4 w-4 text-amber-500"})," Recovery Watchdog"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Runs the backend repair pass on demand: classifies any stale desktop, writes an Infrastructure Recovery receipt, and closes prior events if heartbeat returned."})]}),e.jsxs($,{onClick:m,disabled:n,size:"sm",children:[n?e.jsx(Vt,{className:"h-4 w-4 mr-2 animate-spin"}):e.jsx(Ne,{className:"h-4 w-4 mr-2"}),n?"Running…":"Run recovery watchdog now"]})]}),o&&e.jsxs("div",{className:"rounded-md border p-3 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm",children:[o.ok?e.jsx(se,{className:"h-4 w-4 text-emerald-500"}):e.jsx(Ne,{className:"h-4 w-4 text-rose-500"}),e.jsx("span",{className:"font-medium",children:o.ok?"Receipt":"Failed"}),r&&e.jsxs("span",{className:"text-xs text-muted-foreground",children:["· ",new Date(r).toLocaleTimeString()]}),o.ok&&e.jsxs(e.Fragment,{children:[e.jsxs(P,{variant:"outline",children:["checked ",o.checked??0]}),e.jsxs(P,{variant:o.alerted?"destructive":"outline",children:["alerted ",o.alerted??0]})]})]}),o.error&&e.jsx("div",{className:"text-xs text-rose-500",children:o.error}),o.results&&o.results.length>0&&e.jsx("ul",{className:"text-xs space-y-1",children:o.results.map((g,h)=>e.jsxs("li",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-medium",children:g.device}),e.jsx(P,{variant:"secondary",children:g.action}),g.minutes_silent!=null&&e.jsxs("span",{className:"text-muted-foreground",children:["silent ",g.minutes_silent,"m"]})]},h))}),o.ok&&(((f=o.results)==null?void 0:f.length)??0)===0&&e.jsx("div",{className:"text-xs text-muted-foreground",children:"Nothing stale. All active desktop companions reported within the heartbeat window."})]}),d&&e.jsxs("div",{className:"rounded-md border p-3 text-xs",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"font-medium",children:"Latest infrastructure event"}),e.jsx(P,{variant:"outline",children:d.failure_class}),d.resumed_at?e.jsx(P,{variant:"outline",children:"resumed"}):e.jsx(P,{variant:"destructive",children:"open"})]}),e.jsx("div",{className:"mt-1",children:d.title}),d.description&&e.jsx("div",{className:"text-muted-foreground mt-0.5",children:d.description}),e.jsx("div",{className:"text-[11px] text-muted-foreground mt-1",children:new Date(d.detected_at).toLocaleString()})]})]})}const Wt={meta_token:"Meta / Facebook Token",meta_dashboard:"Meta Dashboard",companion:"Desktop Companion",publish_queue:"Publish Queue",browser_signin:"Browser Sign-in",connector_token:"Connector Tokens",edge_function:"Edge Functions",stuck_job:"Stuck Jobs",ai_budget:"AI Budget",cron_heartbeat:"Cron Heartbeat"},Gt=(t,n)=>t==="healthy"?e.jsx(P,{className:"bg-emerald-600 hover:bg-emerald-600",children:"Healthy"}):t==="repaired"?e.jsx(P,{className:"bg-blue-600 hover:bg-blue-600",children:"Auto-repaired"}):t==="repair_queued"?e.jsx(P,{className:"bg-amber-600 hover:bg-amber-600",children:"Repair queued"}):t==="unhealable"?e.jsx(P,{variant:"destructive",children:"Needs Jason"}):t==="escalated"?e.jsx(P,{variant:"destructive",children:"Escalated"}):e.jsx(P,{variant:"outline",children:t});function ms(){const[t,n]=w.useState([]),[s,o]=w.useState([]),[i,r]=w.useState(!1),c=async()=>{const[{data:g},{data:h}]=await Promise.all([C.from("platform_heal_status").select("*"),C.from("platform_heal_events").select("id, domain, check_key, status, severity, detected_issue, repair_action, triggered_by, created_at").order("created_at",{ascending:!1}).limit(15)]);n(g??[]),o((h??[]).map(k=>({...k,last_checked_at:k.created_at})))};w.useEffect(()=>{c();const g=setInterval(c,3e4);return()=>clearInterval(g)},[]);const d=async()=>{var g;r(!0);try{const{data:h,error:k}=await C.functions.invoke("publish-preflight-heal",{body:{triggered_by:"manual"}});if(k)throw k;const v=((g=h==null?void 0:h.blockers)==null?void 0:g.length)??0;Se[v?"warning":"success"](v?`Heal ran. ${v} blocker(s) need Jason.`:"Self-heal complete. All green."),await c()}catch(h){Se.error(`Self-heal failed: ${(h==null?void 0:h.message)??h}`)}finally{r(!1)}},l=["meta_token","meta_dashboard","companion","publish_queue","browser_signin","connector_token","edge_function","stuck_job","ai_budget","cron_heartbeat"],m=new Map(t.map(g=>[g.domain,g])),f=t.find(g=>g.status==="unhealable"||g.status==="escalated");return e.jsxs(W,{children:[e.jsxs(vt,{className:"flex flex-row items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[f?e.jsx(ie,{className:"h-5 w-5 text-destructive"}):e.jsx(ee,{className:"h-5 w-5 text-emerald-600"}),e.jsx(yt,{children:"Platform Self-Heal"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx($,{size:"sm",variant:"ghost",asChild:!0,children:e.jsx("a",{href:"/grant-engine/self-heal",children:"Full center →"})}),e.jsxs($,{size:"sm",variant:"outline",onClick:d,disabled:i,children:[e.jsx(oe,{className:`h-4 w-4 mr-2 ${i?"animate-spin":""}`}),"Run heal now"]})]})]}),e.jsxs(bt,{className:"space-y-4",children:[e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-2",children:l.map(g=>{const h=m.get(g);return e.jsxs("div",{className:"flex items-start justify-between border rounded-md p-3",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("div",{className:"font-medium text-sm",children:Wt[g]??g}),h!=null&&h.detected_issue?e.jsx("div",{className:"text-xs text-muted-foreground mt-1 truncate",children:h.detected_issue}):e.jsx("div",{className:"text-xs text-muted-foreground mt-1",children:h!=null&&h.last_checked_at?`Checked ${new Date(h.last_checked_at).toLocaleTimeString()}`:"Not yet checked"}),(h==null?void 0:h.repair_action)&&e.jsx("div",{className:"text-xs mt-1",children:h.repair_action})]}),e.jsx("div",{className:"ml-2 shrink-0",children:h?Gt(h.status,h.severity):e.jsx(P,{variant:"outline",children:"—"})})]},g)})}),e.jsxs("div",{children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-medium mb-2",children:[e.jsx(Ee,{className:"h-4 w-4"})," Recent heal activity"]}),e.jsxs("div",{className:"space-y-1 max-h-64 overflow-y-auto text-xs",children:[s.length===0&&e.jsx("div",{className:"text-muted-foreground",children:"No heal events yet."}),s.map(g=>e.jsxs("div",{className:"flex items-start justify-between gap-2 border-b pb-1",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("span",{className:"font-mono text-[10px] text-muted-foreground mr-2",children:new Date(g.last_checked_at).toLocaleTimeString()}),e.jsx("span",{className:"font-medium",children:Wt[g.domain]??g.domain}),e.jsxs("span",{className:"text-muted-foreground",children:[" · ",g.check_key]}),g.detected_issue&&e.jsx("div",{className:"text-muted-foreground truncate",children:g.detected_issue}),g.repair_action&&e.jsx("div",{children:g.repair_action})]}),e.jsx("div",{className:"shrink-0",children:Gt(g.status,g.severity)})]},g.id))]})]})]})]})}const mn={green:"bg-emerald-500",yellow:"bg-amber-500",red:"bg-rose-500",gray:"bg-muted-foreground/40"},hs={green:"text-emerald-700 dark:text-emerald-300",yellow:"text-amber-700 dark:text-amber-300",red:"text-rose-700 dark:text-rose-300",gray:"text-muted-foreground"};function Ke({light:t,label:n}){const s=(t==null?void 0:t.status)??"gray",o=t!=null&&t.evidence_at?new Date(t.evidence_at).toLocaleString():null,i=(t==null?void 0:t.reason)??(t==null?void 0:t.url)??(t==null?void 0:t.path)??(t==null?void 0:t.source_id)??null,r=[`${n}: ${s}`,o?`evidence: ${o}`:null,i?`source: ${i}`:null].filter(Boolean).join(" · ");return e.jsxs("span",{className:"inline-flex items-center gap-1.5",title:r,children:[e.jsx("span",{className:`h-2.5 w-2.5 rounded-full ${mn[s]}`}),e.jsx("span",{className:`text-[11px] ${hs[s]}`,children:n})]})}function fs(){var h,k;const[t,n]=w.useState(null),[s,o]=w.useState([]),[i,r]=w.useState(!1),[c,d]=w.useState(null);async function l(){const[{data:v},{data:y}]=await Promise.all([C.from("operational_lights_v1").select("*").maybeSingle(),C.from("publishing_pipeline_lights").select("*").order("created_at",{ascending:!1}).limit(10)]);n(v??null),o(y??[])}w.useEffect(()=>{l();const v=setInterval(l,3e4);return()=>clearInterval(v)},[]);async function m(){r(!0),d(null);const{data:v,error:y}=await C.functions.invoke("media-waiting-dispatcher",{body:{max_jobs:1}});if(r(!1),y){d(`Dispatcher error: ${y.message}`);return}d(`Dispatcher ran: ${(v==null?void 0:v.dispatched)??0} job(s) dispatched (single proof run).`),l()}if(!t)return null;const f=((h=t.light_overall)==null?void 0:h.status)??"gray",g=t.last_heartbeat_at?tr(new Date(t.last_heartbeat_at),{addSuffix:!0}):"never";return e.jsxs(W,{children:[e.jsxs(vt,{className:"flex flex-row items-center justify-between space-y-0 pb-2",children:[e.jsx(yt,{className:"text-base",children:"Publishing trunk · evidence-backed"}),e.jsx(P,{className:f==="green"?"bg-emerald-600 text-white":f==="yellow"?"bg-amber-500 text-white":f==="red"?"bg-rose-600 text-white":"bg-muted text-muted-foreground",children:f.toUpperCase()})]}),e.jsxs(bt,{className:"space-y-3 text-sm",children:[e.jsxs("div",{className:"flex flex-wrap gap-4",children:[e.jsx(Ke,{light:t.light_ground_zero,label:`Ground Zero (${g})`}),e.jsx(Ke,{light:t.light_dispatch,label:`Dispatch ${t.claimed_green}/${t.jobs_in_window}`}),e.jsx(Ke,{light:t.light_browser,label:`Browser reached ${t.publisher_green}`}),e.jsx(Ke,{light:t.light_publishing,label:`Verified ${t.verified_green} (url-only ${t.url_green})`})]}),e.jsx("div",{className:"text-[11px] text-muted-foreground border-l-2 border-muted pl-2",children:(k=t.light_overall)==null?void 0:k.rule}),s.length>0&&e.jsxs("div",{className:"mt-2 space-y-1.5",children:[e.jsx("div",{className:"text-[10px] uppercase tracking-widest text-muted-foreground",children:"Per-job pipeline (last 10)"}),e.jsx("div",{className:"overflow-x-auto",children:e.jsxs("table",{className:"w-full text-[11px]",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"text-muted-foreground",children:[e.jsx("th",{className:"text-left pr-2 pb-1",children:"job"}),e.jsx("th",{className:"pb-1",children:"create"}),e.jsx("th",{className:"pb-1",children:"claim"}),e.jsx("th",{className:"pb-1",children:"browser"}),e.jsx("th",{className:"pb-1",children:"click"}),e.jsx("th",{className:"pb-1",children:"url"}),e.jsx("th",{className:"pb-1",children:"shot"}),e.jsx("th",{className:"pb-1",children:"verified"}),e.jsx("th",{className:"pb-1 text-left pl-2",children:"note"})]})}),e.jsx("tbody",{children:s.map(v=>{var L,S;const y=v.error||v.last_dispatch_error||((L=v.light_publisher_reached)==null?void 0:L.reason)||((S=v.light_claimed)==null?void 0:S.reason)||v.status;return e.jsxs("tr",{className:"border-t border-muted/40",children:[e.jsxs("td",{className:"pr-2 py-1 font-mono",children:[v.job_id.slice(0,8),"·",v.platform]}),[v.light_created,v.light_claimed,v.light_publisher_reached,v.light_post_clicked,v.light_url_returned,v.light_screenshot,v.light_verified].map((u,x)=>{const N=(u==null?void 0:u.status)??"gray",R=u!=null&&u.evidence_at?new Date(u.evidence_at).toLocaleString():null,j=(u==null?void 0:u.reason)??(u==null?void 0:u.url)??(u==null?void 0:u.path)??(u==null?void 0:u.source_id)??"";return e.jsx("td",{className:"text-center py-1",title:`${N}${R?` · ${R}`:""}${j?` · ${j}`:""}`,children:e.jsx("span",{className:`inline-block h-2 w-2 rounded-full ${mn[N]}`})},x)}),e.jsx("td",{className:"pl-2 py-1 text-muted-foreground truncate max-w-[240px]",title:y??"",children:y})]},v.job_id)})})]})})]}),e.jsxs("div",{className:"flex items-center gap-2 pt-2",children:[e.jsx($,{size:"sm",variant:"outline",onClick:m,disabled:i,children:i?"Running…":"Run dispatcher (1 job)"}),e.jsx("span",{className:"text-[11px] text-muted-foreground",children:"Cron: every 1 min. Manual run claims one job only (no burst)."})]}),c&&e.jsx("div",{className:"text-xs text-muted-foreground",children:c})]})]})}const qt="unk_remote_access_prefs_v1",Kt={provider:"quick_assist",anydesk_id:"",teamviewer_id:"",rustdesk_id:""};function gs(){const{toast:t}=Ce(),[n,s]=w.useState(Kt);w.useEffect(()=>{try{const r=localStorage.getItem(qt);r&&s({...Kt,...JSON.parse(r)})}catch{}},[]);const o=r=>{s(r);try{localStorage.setItem(qt,JSON.stringify(r))}catch{}},i=async(r,c)=>{try{await navigator.clipboard.writeText(r),t({title:`${c} copied`})}catch{t({title:"Copy failed",variant:"destructive"})}};return e.jsxs(W,{className:"p-4 space-y-4",children:[e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"rounded-md bg-primary/10 p-2",children:e.jsx(mt,{className:"h-5 w-5 text-primary"})}),e.jsxs("div",{className:"flex-1",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsx("h3",{className:"font-semibold",children:"Remote into Ground Zero from your phone"}),e.jsxs(P,{variant:"secondary",className:"gap-1",children:[e.jsx(ee,{className:"h-3 w-3"})," Recommended"]})]}),e.jsx("p",{className:"text-sm text-muted-foreground mt-1",children:"When Meta shows a 2FA prompt, permission dialog, or login checkpoint, open your desktop from your phone and approve it live. Uses a trusted remote-desktop app — no custom streaming to break."}),e.jsxs("div",{className:"mt-2 flex items-start gap-2 rounded-md border border-amber-500/30 bg-amber-500/10 p-2 text-xs",children:[e.jsx(ie,{className:"h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5"}),e.jsxs("span",{children:[e.jsx("b",{children:"Network blocks Google?"})," Chrome Remote Desktop needs"," ",e.jsx("code",{children:"remotedesktop.google.com"}),". Use ",e.jsx("b",{children:"Quick Assist"})," (built into Windows, Microsoft domains only) or ",e.jsx("b",{children:"RustDesk"})," (open source, own relays / self-hostable) instead."]})]})]})]}),e.jsxs("div",{className:"grid gap-3 md:grid-cols-3 lg:grid-cols-5",children:[e.jsx(we,{active:n.provider==="quick_assist",onSelect:()=>o({...n,provider:"quick_assist"}),title:"Quick Assist",subtitle:"Built into Windows · no install"}),e.jsx(we,{active:n.provider==="rustdesk",onSelect:()=>o({...n,provider:"rustdesk"}),title:"RustDesk",subtitle:"Open source · self-hostable"}),e.jsx(we,{active:n.provider==="chrome_remote_desktop",onSelect:()=>o({...n,provider:"chrome_remote_desktop"}),title:"Chrome Remote Desktop",subtitle:"Google account · may be blocked"}),e.jsx(we,{active:n.provider==="anydesk",onSelect:()=>o({...n,provider:"anydesk"}),title:"AnyDesk",subtitle:"Free personal · fast"}),e.jsx(we,{active:n.provider==="teamviewer",onSelect:()=>o({...n,provider:"teamviewer"}),title:"TeamViewer",subtitle:"Free personal"})]}),n.provider==="quick_assist"&&e.jsxs("div",{className:"rounded-md border p-3 space-y-3 text-sm",children:[e.jsx("p",{className:"text-muted-foreground",children:"Quick Assist is built into Windows 10/11 and uses Microsoft's own servers — it works on most networks that block Google Remote Desktop. No install on the desktop. You do need the Quick Assist / Remote Help app or a web browser on your phone signed into a Microsoft account."}),e.jsxs("ol",{className:"list-decimal ml-4 space-y-1 text-muted-foreground",children:[e.jsxs("li",{children:["On your ",e.jsx("b",{children:"phone"}),", open Quick Assist (install from the Microsoft Store on Android; on iOS use the Remote Help web flow below), sign in with a Microsoft account, tap ",e.jsx("b",{children:"Help someone"}),", and copy the 6-digit security code."]}),e.jsxs("li",{children:["On ",e.jsx("b",{children:"Ground Zero"}),", press ",e.jsx("kbd",{children:"Ctrl + Windows + Q"}),' (or search "Quick Assist" in Start), click ',e.jsx("b",{children:"Get help"}),", and paste the code."]}),e.jsx("li",{children:"Approve the connection on Ground Zero, then approve the Meta prompt from your phone."})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx($,{asChild:!0,size:"sm",children:e.jsx("a",{href:"ms-quick-assist:",rel:"noreferrer",children:"Open Quick Assist on this device"})}),e.jsx($,{asChild:!0,size:"sm",variant:"secondary",children:e.jsxs("a",{href:"https://apps.microsoft.com/detail/9p7bp5vnwkx5",target:"_blank",rel:"noreferrer",children:["Get Quick Assist (Windows Store) ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})}),e.jsx($,{asChild:!0,size:"sm",variant:"secondary",children:e.jsxs("a",{href:"https://play.google.com/store/apps/details?id=com.microsoft.rdc.androidx",target:"_blank",rel:"noreferrer",children:["Android: Windows App ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})}),e.jsx($,{asChild:!0,size:"sm",variant:"secondary",children:e.jsxs("a",{href:"https://apps.apple.com/app/windows-app-mobile/id714464092",target:"_blank",rel:"noreferrer",children:["iOS: Windows App ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})})]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Quick Assist sessions are one-time. For always-on access without a code, pick RustDesk or AnyDesk."})]}),n.provider==="rustdesk"&&e.jsxs("div",{className:"rounded-md border p-3 space-y-3 text-sm",children:[e.jsx("p",{className:"text-muted-foreground",children:"RustDesk is open source, works peer-to-peer, and — critically — you can point it at your own relay server, so it survives networks that block commercial remote-desktop vendors. Free forever, no account required."}),e.jsxs("ol",{className:"list-decimal ml-4 space-y-1 text-muted-foreground",children:[e.jsxs("li",{children:["Install RustDesk on Ground Zero and set a strong ",e.jsx("b",{children:"permanent password"})," in Settings → Security."]}),e.jsx("li",{children:"Copy the 9-digit RustDesk ID shown on the main screen and paste it below."}),e.jsx("li",{children:"Install RustDesk on your phone, enter the ID + password, approve Meta prompts live."}),e.jsx("li",{children:"Optional: if the default public relays are blocked too, self-host a relay (docs link below) and set it in both clients."})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx(z,{htmlFor:"rustdesk_id",children:"Ground Zero RustDesk ID"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx(ne,{id:"rustdesk_id",inputMode:"numeric",placeholder:"123 456 789",value:n.rustdesk_id,onChange:r=>o({...n,rustdesk_id:r.target.value})}),e.jsx($,{variant:"secondary",onClick:()=>i(n.rustdesk_id,"RustDesk ID"),disabled:!n.rustdesk_id,children:e.jsx(he,{className:"h-4 w-4"})})]})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx($,{asChild:!0,size:"sm",children:e.jsxs("a",{href:"https://rustdesk.com/download",target:"_blank",rel:"noreferrer",children:["Download RustDesk ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})}),e.jsx($,{asChild:!0,size:"sm",variant:"outline",children:e.jsxs("a",{href:"https://rustdesk.com/docs/en/self-host/",target:"_blank",rel:"noreferrer",children:["Self-host relay ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})})]})]}),n.provider==="chrome_remote_desktop"&&e.jsxs("div",{className:"rounded-md border p-3 space-y-3 text-sm",children:[e.jsxs("p",{className:"text-muted-foreground",children:["The ",e.jsx("code",{children:"/access"})," page only lists computers you have already set up as a host. First time? Use ",e.jsx("b",{children:"Set up"})," below to install the host on Ground Zero, or use"," ",e.jsx("b",{children:"Quick Share"})," for a one-time session with an access code (no install needed). If ",e.jsx("code",{children:"remotedesktop.google.com"})," is blocked on your network, switch to Quick Assist or RustDesk above."]}),e.jsxs("ol",{className:"list-decimal ml-4 space-y-1 text-muted-foreground",children:[e.jsxs("li",{children:["On Ground Zero (Windows), open the ",e.jsx("b",{children:"Set up"})," link below in Chrome, click ",e.jsx("b",{children:"Turn on"}),' under "Set up remote access", download the installer, and set a PIN.']}),e.jsxs("li",{children:["Install ",e.jsx("b",{children:"Chrome Remote Desktop"})," from the App Store / Play Store on your phone. Sign in with the same Google account."]}),e.jsxs("li",{children:["After setup, Ground Zero appears on the ",e.jsx("b",{children:"Access"})," page and in the phone app. Tap it, enter the PIN, approve Meta prompts live."]}),e.jsxs("li",{children:["No time to set up the host? Open ",e.jsx("b",{children:"Quick Share"})," on Ground Zero, generate a one-time code, then enter it on your phone at the same page."]})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx($,{asChild:!0,size:"sm",children:e.jsxs("a",{href:"https://remotedesktop.google.com/home",target:"_blank",rel:"noreferrer",children:["Set up (first time) ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})}),e.jsx($,{asChild:!0,size:"sm",variant:"secondary",children:e.jsxs("a",{href:"https://remotedesktop.google.com/access",target:"_blank",rel:"noreferrer",children:["Access my computers ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})}),e.jsx($,{asChild:!0,size:"sm",variant:"secondary",children:e.jsxs("a",{href:"https://remotedesktop.google.com/support",target:"_blank",rel:"noreferrer",children:["Quick Share (one-time code) ",e.jsx(_e,{className:"h-3 w-3 ml-1"})]})}),e.jsx($,{asChild:!0,size:"sm",variant:"outline",children:e.jsx("a",{href:"https://apps.apple.com/app/chrome-remote-desktop/id944025852",target:"_blank",rel:"noreferrer",children:"iOS app"})}),e.jsx($,{asChild:!0,size:"sm",variant:"outline",children:e.jsx("a",{href:"https://play.google.com/store/apps/details?id=com.google.chromeremotedesktop",target:"_blank",rel:"noreferrer",children:"Android app"})})]})]}),n.provider==="anydesk"&&e.jsxs("div",{className:"rounded-md border p-3 space-y-3 text-sm",children:[e.jsxs("ol",{className:"list-decimal ml-4 space-y-1 text-muted-foreground",children:[e.jsxs("li",{children:["Install AnyDesk on Ground Zero (Windows) and set ",e.jsx("b",{children:"Unattended access"})," with a password."]}),e.jsx("li",{children:"Copy the 9-digit AnyDesk ID shown on the desktop app and paste it below."}),e.jsx("li",{children:"Install AnyDesk on your phone, then use the button below to open the session directly."})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx(z,{htmlFor:"anydesk_id",children:"Ground Zero AnyDesk ID"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx(ne,{id:"anydesk_id",inputMode:"numeric",placeholder:"123 456 789",value:n.anydesk_id,onChange:r=>o({...n,anydesk_id:r.target.value})}),e.jsx($,{variant:"secondary",onClick:()=>i(n.anydesk_id,"AnyDesk ID"),disabled:!n.anydesk_id,children:e.jsx(he,{className:"h-4 w-4"})})]})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx($,{asChild:!0,size:"sm",disabled:!n.anydesk_id,children:e.jsx("a",{href:`anydesk:${n.anydesk_id.replace(/\s+/g,"")}`,children:"Connect from this phone"})}),e.jsx($,{asChild:!0,size:"sm",variant:"outline",children:e.jsx("a",{href:"https://anydesk.com/en/downloads",target:"_blank",rel:"noreferrer",children:"Downloads"})})]})]}),n.provider==="teamviewer"&&e.jsxs("div",{className:"rounded-md border p-3 space-y-3 text-sm",children:[e.jsxs("ol",{className:"list-decimal ml-4 space-y-1 text-muted-foreground",children:[e.jsxs("li",{children:["Install TeamViewer on Ground Zero and enable ",e.jsx("b",{children:"Easy access"})," so you don't have to approve every connect."]}),e.jsx("li",{children:"Copy your TeamViewer ID and paste it below."}),e.jsx("li",{children:"Install TeamViewer on your phone. Use the button below to launch the session."})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsx(z,{htmlFor:"tv_id",children:"Ground Zero TeamViewer ID"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx(ne,{id:"tv_id",inputMode:"numeric",placeholder:"1 234 567 890",value:n.teamviewer_id,onChange:r=>o({...n,teamviewer_id:r.target.value})}),e.jsx($,{variant:"secondary",onClick:()=>i(n.teamviewer_id,"TeamViewer ID"),disabled:!n.teamviewer_id,children:e.jsx(he,{className:"h-4 w-4"})})]})]}),e.jsxs("div",{className:"flex gap-2 flex-wrap",children:[e.jsx($,{asChild:!0,size:"sm",disabled:!n.teamviewer_id,children:e.jsx("a",{href:`teamviewer8://remotecontrol?device=${n.teamviewer_id.replace(/\s+/g,"")}`,children:"Connect from this phone"})}),e.jsx($,{asChild:!0,size:"sm",variant:"outline",children:e.jsx("a",{href:"https://www.teamviewer.com/en-us/download/",target:"_blank",rel:"noreferrer",children:"Downloads"})})]})]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Tip: keep the remote-desktop host running on Ground Zero at all times. When Unk needs a human for Meta 2FA or permissions, the /approvals push will tap your phone — open the remote app and approve it in seconds."})]})}function we({active:t,onSelect:n,title:s,subtitle:o}){return e.jsxs("button",{type:"button",onClick:n,className:`text-left rounded-md border p-3 transition ${t?"border-primary bg-primary/5":"hover:border-muted-foreground/40"}`,children:[e.jsx("div",{className:"font-medium text-sm",children:s}),e.jsx("div",{className:"text-xs text-muted-foreground",children:o})]})}const Te="https://kwbegsybeyyxfmavjswv.supabase.co/functions/v1/companion-package?build=latest",hn=`${Te}&meta=1`,fn=/^[0-9a-f]{64}$/i;function xs(t){if(!fn.test(t))throw new Error(`Invalid companion package SHA256: ${t}`);return`${Te}&sha=${t.toLowerCase()}`}async function vs(){const t=await fetch(hn,{cache:"no-store",headers:{"Cache-Control":"no-store",Pragma:"no-cache"}});if(!t.ok)throw new Error(`companion-package metadata failed [${t.status}]: ${await t.text()}`);const n=await t.json(),s=String((n==null?void 0:n.sha256)??"").trim().toLowerCase();if(!fn.test(s))throw new Error("companion-package metadata returned no valid 64-hex sha256 — refusing to update.");return{build:String((n==null?void 0:n.build)??"latest"),bytes:Number((n==null?void 0:n.bytes)??0),sha256:s,buildUrl:xs(s)}}function Ht(t){return`$m=Invoke-RestMethod -UseBasicParsing -Uri '${hn}' -Headers @{'Cache-Control'='no-store'};$sha=("" + $m.sha256).Trim().ToLower();if($sha -notmatch '^[0-9a-f]{64}$'){throw 'companion-package metadata returned no valid sha256'};$u='${Te}&sha=' + $sha;Invoke-WebRequest -UseBasicParsing -Uri $u -OutFile ${t} -Headers @{'Cache-Control'='no-store'};$local=(Get-FileHash ${t} -Algorithm SHA256).Hash.ToLower();if($local -ne $sha){throw "SHA256 mismatch: expected $sha got $local"};`}const ys=`Unk Connector Escort — Google Drive

Goal: add/link a SECOND Google Drive connection for jason@blackarchives.org.

1. In Lovable, open the workspace-level Connectors area.
2. Search/select Google Drive — not Gmail, Calendar, Docs, or general Google.
3. Choose + Add connection / Connect another account.
4. On Google, choose Use another account and sign in as jason@blackarchives.org.
5. Keep Drive read permission selected and approve.
6. Return to Lovable and finish linking the new connection to this project.
7. Tell Lovable chat: "I did it" so the agent can verify another google_drive row.

If you only see Gmail or Calendar afterward, repeat under Google Drive.`,de=C,pe=t=>t!==null&&typeof t=="object"&&!Array.isArray(t)?t:{},bs=90*1e3,zt=t=>t.status==="active"&&!!t.last_heartbeat_at&&Date.now()-new Date(t.last_heartbeat_at).getTime()<bs,ue=t=>t?new Date(t).toLocaleString():"—",Gs=()=>{qn({title:"Desktop Command Center — Living OS",description:"Enroll, monitor, and command the J. Fortitude desktop companion under your existing trust + approval model.",path:"/grant-engine/desktop-command",image:"/placeholder.svg"});const{toast:t}=Ce(),[n,s]=w.useState([]),[o,i]=w.useState([]),[r,c]=w.useState([]),[d,l]=w.useState([]),[m,f]=w.useState({}),[g,h]=w.useState({}),[k,v]=w.useState(!1),[y,L]=w.useState(null),[S,u]=w.useState(""),[x,N]=w.useState(!1),[R,j]=w.useState(null),[T,B]=w.useState(0),[H,J]=w.useState(!1),[U,p]=w.useState(!1),[_,E]=w.useState(!1),[I,M]=w.useState(null),[Z,re]=w.useState(!1),Y=async()=>{v(!0);const[a,b,O,D,F,G]=await Promise.all([C.from("desktop_devices").select("*").order("created_at",{ascending:!1}),C.from("desktop_action_requests").select("id, capability, action_type, intent_summary, risk_level, status, created_at").in("status",["approved","auto_approved"]).is("executed_at",null).or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`).order("created_at",{ascending:!1}).limit(20),de.from("desktop_action_templates").select("*").eq("enabled",!0).order("sort_order",{ascending:!0}),de.from("desktop_action_audit_log").select("id, created_at, event_type, capability, action_type, template_slug, risk_level, actor, user_id, note, action_request_id").order("created_at",{ascending:!1}).limit(50),de.from("mobile_push_subscriptions").select("device_id, last_seen_at, last_notified_at, last_error").is("revoked_at",null),de.from("desktop_supervisor_events").select("device_id, event_kind, message, created_at").order("created_at",{ascending:!1}).limit(500)]);s(a.data??[]),i(b.data??[]),c(O.data??[]),l(D.data??[]),f(Object.fromEntries((F.data??[]).filter(K=>K.device_id).map(K=>[K.device_id,{last_seen_at:K.last_seen_at,last_notified_at:K.last_notified_at,last_error:K.last_error}])));const V={};for(const K of G.data??[])!K.device_id||V[K.device_id]||(V[K.device_id]={event_kind:K.event_kind,message:K.message,created_at:K.created_at});h(V),v(!1);const q=new Date(Date.now()-24*60*60*1e3).toISOString(),{count:A}=await C.from("desktop_action_requests").select("id",{count:"exact",head:!0}).eq("status","failed").eq("failure_reason","facebook_login_required_in_browser_profile").gte("created_at",q);B(A??0)},gn=async()=>{J(!0);try{const{data:a,error:b}=await C.functions.invoke("stv-retry-login-blocked",{body:{open_signin:!0}});if(b)throw b;t({title:"Sign-in launched",description:String(pe(a).message??"Unk is opening Business Suite in his browser. Sign in, then click 'Retry login-blocked jobs'.")}),Y()}catch(a){t({title:"Sign-in launch failed",description:String((a==null?void 0:a.message)??a),variant:"destructive"})}finally{J(!1)}},xn=async()=>{p(!0);try{const{data:a,error:b}=await C.functions.invoke("stv-retry-login-blocked",{body:{}});if(b)throw b;const O=Number(pe(a).requeued_count??0);t({title:O>0?`Re-queued ${O} job(s)`:"Nothing to retry",description:O>0?"Unk will publish them on the next sweep.":"No login-blocked jobs in the last 24h."}),Y()}catch(a){t({title:"Retry failed",description:String((a==null?void 0:a.message)??a),variant:"destructive"})}finally{p(!1)}},vn=async()=>{var a;E(!0);try{const{data:b}=await C.auth.getUser(),O=(a=b.user)==null?void 0:a.id;if(!O)throw new Error("Not signed in.");const D=new Date().toISOString(),F=new Date(Date.now()+60*60*1e3).toISOString(),{error:G}=await de.from("desktop_action_requests").insert({user_id:O,capability:"browser_release_locks",action_type:"browser_release_locks",intent_summary:"Force-close all Unk/Playwright Facebook browser windows",payload:{reason:"manual_pre_retry"},risk_level:"low",status:"approved",requested_by:"lovable",approved_at:D,approved_by:O,expires_at:F});if(G)throw G;t({title:"Force-close queued",description:"Unk will kill any Playwright Chromium windows using his browser profile on the next heartbeat (~15s)."}),setTimeout(()=>void Y(),3e3)}catch(b){t({title:"Force-close failed to queue",description:String((b==null?void 0:b.message)??b),variant:"destructive"})}finally{E(!1)}},yn=async a=>{const b=a.device_name||a.hostname||"Ground Zero";if(confirm(`Ask the installed Ground Zero supervisor to restart the local companion process on ${b}?

This does not mark the update verified. It must return a process-start receipt and a fresh heartbeat first.`)){M(a.id);try{const{data:O,error:D}=await de.rpc("request_ground_zero_process_start",{_device_id:a.id,_mode:"restart"});if(D)throw D;t({title:"Start/restart requested",description:String(pe(O).message??"Waiting for the installed supervisor to return process, log, and heartbeat receipts.")}),await Y()}catch(O){t({title:"Recovery request failed",description:String((O==null?void 0:O.message)??O),variant:"destructive"})}finally{M(null)}}};w.useEffect(()=>{Y();const a=setInterval(Y,15e3);return()=>clearInterval(a)},[]);const bn=async()=>{const a=S.trim();if(!a){t({title:"Name required",description:"Give this desktop a friendly name first.",variant:"destructive"});return}N(!0);const b=4,O=F=>{const G=pe(F),V=pe(G.context),q=String(G.message??F??"").toLowerCase(),A=Number(G.status??V.status??0);return A&&A>=400&&A<500&&A!==408&&A!==429?!1:q.includes("failed to send a request")||q.includes("failed to fetch")||q.includes("networkerror")||q.includes("load failed")||q.includes("timeout")||q.includes("temporarily")||q.includes("unavailable")||q.includes("boot")||A===0||A===408||A===429||A>=500&&A<=599};let D=null;try{for(let F=1;F<=b;F++)try{const{data:G,error:V}=await C.functions.invoke("desktop-enroll-start",{body:{device_name:a}});if(V)throw V;F>1?t({title:"Enrollment code created",description:`Recovered after ${F} attempts. Run the companion and paste the code.`}):t({title:"Enrollment code created",description:"Run the companion on the desktop and paste this code."}),u(""),await Y();return}catch(G){if(D=G,F===b||!O(G))throw G;const V=Math.min(8e3,500*2**(F-1))+Math.floor(Math.random()*250);t({title:"Reconnecting…",description:`Edge function not ready (attempt ${F}/${b}). Retrying in ${Math.round(V/1e3)}s.`}),await new Promise(q=>setTimeout(q,V))}}catch(F){t({title:"Enrollment failed",description:`${String((F==null?void 0:F.message)??F)} — tried ${b} times. Please try again in a moment.`,variant:"destructive"})}finally{N(!1)}},kn=async a=>{if(!confirm("Revoke this device? The companion will lose access immediately."))return;const{error:b}=await C.from("desktop_devices").update({status:"revoked",revoked_at:new Date().toISOString(),revoked_reason:"manual"}).eq("id",a);if(b){t({title:"Revoke failed",description:b.message,variant:"destructive"});return}t({title:"Device revoked"}),Y()},wn=async a=>{if(!confirm("Delete this device record entirely?"))return;const{error:b}=await C.from("desktop_devices").delete().eq("id",a);if(b){t({title:"Delete failed",description:b.message,variant:"destructive"});return}Y()},[rt,Et]=w.useState(null),Nn=async a=>{var D;const b=a.device_name||a.hostname||"this companion",O=a.last_heartbeat_at?(Date.now()-new Date(a.last_heartbeat_at).getTime())/6e4:1/0;if(O>5){t({title:"Cannot update — device offline",description:`Last heartbeat ${isFinite(O)?Math.round(O)+" min ago":"never"}. Wait for it to come back online before updating.`,variant:"destructive"});return}if(confirm(`Push the latest Companion build to ${b} and verify it comes back healthy?

Two-phase update: Unk will self-update, restart, ack a one-time token, then must produce 2 clean heartbeats within 5 minutes. If not, the platform auto-rolls back to the previous build and opens a critical governance signal.`)){Et(a.id);try{const{data:F}=await C.auth.getUser(),G=(D=F.user)==null?void 0:D.id;if(!G)throw new Error("Not signed in.");const V=new Date().toISOString(),q=new Date(Date.now()+60*60*1e3).toISOString(),A=await vs(),{data:K,error:X}=await C.functions.invoke("desktop-update-verify",{body:{action:"stage_update",device_id:a.id,requested_by:G,new_build_ref:A.buildUrl}});if(X)throw X;const Q=pe(K).token;if(typeof Q!="string"||!Q)throw new Error("desktop-update-verify did not return a token");const{error:jt}=await C.from("desktop_action_requests").insert({user_id:G,capability:"self_update",action_type:"self_update",intent_summary:`Update companion on ${b} to build ${A.build} (${A.sha256.slice(0,12)}…, two-phase verify)`,payload:{zip_url:A.buildUrl,expect_zip_sha256:A.sha256,target_device_id:a.id,update_verification_token:Q},risk_level:"medium",status:"auto_approved",requested_by:"lovable",approved_at:V,expires_at:q});if(jt)throw jt;const{error:Tt}=await C.from("desktop_action_requests").insert({user_id:G,capability:"restart_companion",action_type:"restart_companion",intent_summary:`Restart companion on ${b} after self_update (two-phase verify)`,payload:{reason:"post_self_update",target_device_id:a.id},risk_level:"low",status:"auto_approved",requested_by:"lovable",approved_at:V,expires_at:q});if(Tt)throw Tt;t({title:"Update staged & verifying",description:`${b} will self-update, restart, and must post 2 clean heartbeats within 5 min or auto-rollback.`}),setTimeout(()=>void Y(),3e3)}catch(F){t({title:"Update failed to queue",description:String((F==null?void 0:F.message)??F),variant:"destructive"})}finally{Et(null)}}},Sn=a=>{const b=document.createElement("textarea");b.value=a,b.setAttribute("readonly",""),b.style.position="fixed",b.style.left="-9999px",b.style.top="0",document.body.appendChild(b),b.focus(),b.select(),b.setSelectionRange(0,a.length);const O=document.execCommand("copy");return b.remove(),O},st=async(a,b)=>{try{await navigator.clipboard.writeText(a),t({title:`${b} copied`});return}catch{if(Sn(a)){t({title:`${b} copied`});return}window.prompt(`Copy this ${b.toLowerCase()} manually:`,a),t({title:"Copy manually",description:"A copy box opened with the text selected."})}},Ie=async a=>{try{const b=a==="unk_companion.py"?Kr:a==="install_supervisor.ps1"?Hr:a==="unk_keepalive.ps1"?zr:qr,O=new Blob([b],{type:a.endsWith(".py")?"text/x-python;charset=utf-8":a.endsWith(".ps1")?"text/x-powershell;charset=utf-8":"text/markdown;charset=utf-8"}),D=URL.createObjectURL(O),F=document.createElement("a");F.href=D,F.download=a,document.body.appendChild(F),F.click(),F.remove(),setTimeout(()=>URL.revokeObjectURL(D),1e3),t({title:"Download started",description:a})}catch(b){t({title:"Download failed",description:String((b==null?void 0:b.message)??b),variant:"destructive"})}},$n=()=>{try{const a=["@echo off","REM Self-elevating installer for the full Unk supervisor package","net session >nul 2>&1","if %errorlevel% neq 0 (",`  powershell -Command "Start-Process '%~f0' -Verb RunAs"`,"  exit /b",")","echo Downloading and running full Unk supervisor package as admin...",`powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop';$d=Join-Path $env:TEMP ('unk-supervisor-' + [guid]::NewGuid());New-Item -ItemType Directory -Force $d|Out-Null;$z=Join-Path $d 'desktop-companion.zip';${Ht("$z")}Expand-Archive -Force $z $d;$i=Get-ChildItem $d -Recurse -Filter install_supervisor.ps1|Select-Object -First 1;if(!$i){throw 'install_supervisor.ps1 not found after unzip'};cd $i.DirectoryName;& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $i.FullName"`,"echo.","echo Done. You can close this window.","pause",""].join(`\r
`),b=new Blob([a],{type:"application/octet-stream"}),O=URL.createObjectURL(b),D=document.createElement("a");D.href=O,D.download="Run_Supervisor_Installer_As_Admin.cmd",document.body.appendChild(D),D.click(),D.remove(),setTimeout(()=>URL.revokeObjectURL(O),1e3),t({title:"Admin runner downloaded",description:"Double-click Run_Supervisor_Installer_As_Admin.cmd, then click Yes on the UAC prompt."})}catch(a){t({title:"Download failed",description:String((a==null?void 0:a.message)??a),variant:"destructive"})}},Oe=a=>a==="calendar_create_event"||a==="email_draft",En=async a=>{var D;const b=Oe(a.capability),O=b?`Run "${a.title}"?

This is a CLOUD action (${a.risk_level} risk). It runs server-side via the connector gateway — no desktop required.`:a.requires_approval?`Launch "${a.title}"?

This is ${a.risk_level.toUpperCase()} risk and requires admin approval before the companion executes it.`:`Launch "${a.title}"?

This ${a.risk_level} risk template is pre-approved and will run on the next heartbeat.`;if(confirm(O)){L(a.slug);try{const{data:F}=await C.auth.getUser(),G=(D=F.user)==null?void 0:D.id;if(!G)throw new Error("Not signed in.");if(b){const{data:K,error:X}=await C.functions.invoke("cloud-action-dispatch",{body:{capability:a.capability,template_slug:a.slug,intent_summary:a.title,risk_level:a.risk_level,payload:a.default_payload??{}}});if(X)throw X;const Q=pe(K).ok===!0;t({title:Q?"Cloud action complete":"Cloud action failed",description:Q?`${a.title} ran via ${String(pe(K).provider??"connector gateway")}.`:String(pe(K).error??"Unknown error"),variant:Q?void 0:"destructive"}),Y();return}const V=new Date().toISOString(),q=!a.requires_approval,{error:A}=await de.from("desktop_action_requests").insert({user_id:G,capability:a.capability,action_type:a.action_type,intent_summary:a.title,payload:{...a.default_payload??{},allowed_path:a.allowed_path,expected_artifact:a.expected_artifact,template_slug:a.slug},risk_level:a.risk_level,status:q?"approved":"pending",requested_by:"unk-template",approved_at:q?V:null,approved_by:q?G:null,template_slug:a.slug});if(A)throw A;t({title:q?"Action queued":"Approval requested",description:q?"Companion will pick this up on the next heartbeat.":"Approve it in Governance to release it to the companion."}),Y()}catch(F){t({title:"Launch failed",description:String((F==null?void 0:F.message)??F),variant:"destructive"})}finally{L(null)}}},Rn=async()=>{var a;re(!0);try{const{data:b}=await C.auth.getUser(),O=(a=b.user)==null?void 0:a.id;if(!O)throw new Error("Not signed in.");const D=new Date().toISOString(),F=new Date(Date.now()+60*60*1e3).toISOString(),G={user_id:O,risk_level:"low",status:"approved",requested_by:"connector-escort",approved_at:D,approved_by:O,expires_at:F},{error:V}=await de.from("desktop_action_requests").insert({...G,capability:"write_clipboard",action_type:"connector_checklist_clipboard",intent_summary:"Copy Google Drive connector checklist for Jason",payload:{text:ys},template_slug:"connector_escort_google_drive_blackarchives_clipboard"});if(V)throw V;const{error:q}=await de.from("desktop_action_requests").insert({...G,capability:"open_url",action_type:"connector_escort_open_lovable",intent_summary:"Open Lovable so Jason can reach workspace Connectors",payload:{url:"https://lovable.app"},template_slug:"connector_escort_google_drive_blackarchives_open"});if(q)throw q;t({title:"Unk escort queued",description:"Unk will copy the Drive checklist and open Lovable on the next heartbeat."}),Y()}catch(b){t({title:"Escort failed to queue",description:String((b==null?void 0:b.message)??b),variant:"destructive"})}finally{re(!1)}},ot=n.filter(a=>a.kind!=="mobile_approver"),Rt=n.filter(a=>a.kind==="mobile_approver"),jn=ot.filter(a=>a.status==="active").length,Fe=ot.filter(zt).length,Tn=Rt.filter(a=>a.status==="active").length,Cn=Rt.filter(a=>{var b;return a.status==="active"&&m[a.id]&&!((b=m[a.id])!=null&&b.last_error)}).length;return e.jsxs("div",{className:"space-y-6 p-4 md:p-6 max-w-6xl mx-auto",children:[e.jsxs("header",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm text-muted-foreground",children:[e.jsx(mt,{className:"h-4 w-4"})," Desktop Companion · Phase 1"]}),e.jsx("h1",{className:"text-2xl md:text-3xl font-semibold",children:"Desktop Command Center"}),e.jsx("p",{className:"text-sm text-muted-foreground max-w-3xl",children:"Enroll Unk's hands on your Windows machine. Every action flows through the existing permission profiles, trust ledger, and approval gate — nothing executes that you (or an admin) haven't approved. Phase 2 will ship the companion script that pairs with the codes minted here."})]}),e.jsx(es,{}),e.jsx(ms,{}),e.jsx(fs,{}),e.jsx(ds,{}),e.jsx(rs,{}),e.jsx(as,{}),e.jsx(_s,{}),e.jsx(Zn,{}),e.jsx(Qn,{}),e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3",children:[e.jsxs(W,{className:"p-4",children:[e.jsx("div",{className:"text-xs text-muted-foreground",children:"Desktop companions"}),e.jsxs("div",{className:"text-2xl font-semibold",children:[jn,"/",ot.length]})]}),e.jsxs(W,{className:"p-4",children:[e.jsx("div",{className:"text-xs text-muted-foreground",children:"Desktop online"}),e.jsx("div",{className:"text-2xl font-semibold text-emerald-600",children:Fe})]}),e.jsxs(W,{className:"p-4",children:[e.jsx("div",{className:"text-xs text-muted-foreground",children:"Phone approvers"}),e.jsxs("div",{className:"text-2xl font-semibold text-emerald-600",children:[Cn,"/",Tn]})]}),e.jsxs(W,{className:"p-4",children:[e.jsx("div",{className:"text-xs text-muted-foreground",children:"Pending actions"}),e.jsx("div",{className:"text-2xl font-semibold",children:o.length})]})]}),e.jsx(zn,{}),e.jsxs(W,{className:"p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-medium",children:[e.jsx(Yt,{className:"h-4 w-4"})," Enroll a new desktop"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Step 1: download the companion script onto the Windows PC. Step 2: give the desktop a name and create a one-time enrollment code (valid 15 minutes). Step 3: run the companion and paste the code. The companion receives a long-lived device key that's stored only on that machine."}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx($,{size:"sm",variant:"outline",onClick:()=>Ie("unk_companion.py"),children:"Download Python script"}),e.jsx($,{size:"sm",variant:"outline",onClick:()=>Ie("install_supervisor.ps1"),children:"Download supervisor installer"}),e.jsx($,{size:"sm",variant:"outline",onClick:()=>Ie("unk_keepalive.ps1"),children:"Download keepalive repair"}),e.jsx($,{size:"sm",onClick:$n,children:"Run installer as admin"}),e.jsx($,{size:"sm",variant:"ghost",onClick:()=>Ie("README.md"),children:"Download README"})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row gap-2",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx(z,{htmlFor:"device-name",className:"sr-only",children:"Device name"}),e.jsx(ne,{id:"device-name",placeholder:"e.g. Jason's Windows desktop",value:S,onChange:a=>u(a.target.value)})]}),e.jsx($,{onClick:bn,disabled:x,children:x?"Creating…":"Create enrollment code"})]})]}),e.jsx(Gr,{onEnrolled:()=>void Y()}),e.jsx(gs,{}),R&&e.jsxs(W,{className:"p-4 border-amber-500/50 bg-amber-500/5 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-medium text-amber-700",children:[e.jsx(Be,{className:"h-4 w-4"})," Device key (shown once)"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"Save this in the companion's config. It will not be shown again."}),e.jsx("code",{className:"block text-xs bg-background border rounded p-2 break-all",children:R.device_key}),e.jsxs($,{size:"sm",variant:"outline",onClick:()=>st(R.device_key,"Device key"),children:[e.jsx(he,{className:"h-3 w-3 mr-1"})," Copy"]}),e.jsx($,{size:"sm",variant:"ghost",onClick:()=>j(null),children:"Dismiss"})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("div",{className:"flex items-center justify-between flex-wrap gap-2",children:e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg font-semibold flex items-center gap-2",children:[e.jsx(Pt,{className:"h-4 w-4"})," Bot Action Templates"]}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"One-tap prebuilt desktop requests. Low-risk templates auto-approve; high-risk wait for the approval gate."})]})}),e.jsx(W,{className:"p-3 space-y-3",children:e.jsxs("div",{className:"flex items-start justify-between gap-3 flex-wrap",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"text-sm font-medium flex items-center gap-2",children:[e.jsx(Be,{className:"h-4 w-4"})," Unk Connector Escort"]}),e.jsx("div",{className:"text-xs text-muted-foreground max-w-2xl",children:"Opens Lovable and puts the Google Drive connection checklist on the desktop clipboard for the human-only consent step."})]}),e.jsxs($,{size:"sm",onClick:Rn,disabled:Z||Fe===0,children:[e.jsx(ge,{className:"h-3 w-3 mr-1"}),Z?"Queuing…":"Have Unk guide it"]})]})}),r.length===0?e.jsx(W,{className:"p-4 text-sm text-muted-foreground",children:"No templates available."}):e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:r.map(a=>{const b=a.risk_level==="high"?"border-destructive/50 text-destructive":a.risk_level==="medium"?"border-amber-500/40 text-amber-700":"border-emerald-500/40 text-emerald-700";return e.jsxs(W,{className:"p-3 space-y-2",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("div",{className:"text-sm font-medium truncate",children:a.title}),a.description&&e.jsx("div",{className:"text-xs text-muted-foreground line-clamp-2",children:a.description})]}),e.jsxs("div",{className:"flex flex-col items-end gap-1 shrink-0",children:[e.jsx(P,{variant:"outline",className:b,children:a.risk_level}),a.requires_approval&&e.jsxs(P,{variant:"outline",className:"border-muted-foreground/30 text-[10px]",children:[e.jsx(ee,{className:"h-3 w-3 mr-1"})," approval"]})]})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[11px] text-muted-foreground",children:[e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-foreground",children:"Capability:"})," ",a.capability]}),e.jsxs("div",{children:[e.jsx("span",{className:"font-medium text-foreground",children:"Action:"})," ",a.action_type]}),a.allowed_path&&e.jsxs("div",{className:"col-span-2 truncate",children:[e.jsx("span",{className:"font-medium text-foreground",children:"Path:"})," ",a.allowed_path]}),a.expected_artifact&&e.jsxs("div",{className:"col-span-2",children:[e.jsx("span",{className:"font-medium text-foreground",children:"Artifact:"})," ",a.expected_artifact]})]}),e.jsx("div",{className:"flex justify-end",children:e.jsxs($,{size:"sm",onClick:()=>En(a),disabled:y===a.slug||!Oe(a.capability)&&Fe===0,title:!Oe(a.capability)&&Fe===0?"No online device — companion offline.":void 0,children:[e.jsx(ge,{className:"h-3 w-3 mr-1"}),y===a.slug?"Launching…":Oe(a.capability)?"Run cloud":a.requires_approval?"Request":"Run"]})})]},a.id)})})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("h2",{className:"text-lg font-semibold",children:"Devices"}),e.jsxs($,{size:"sm",variant:"ghost",onClick:Y,disabled:k,children:[e.jsx(oe,{className:`h-3 w-3 mr-1 ${k?"animate-spin":""}`})," Refresh"]})]}),n.length===0&&e.jsx(W,{className:"p-6 text-sm text-muted-foreground text-center",children:"No devices enrolled yet. Create an enrollment code above to get started."}),n.map(a=>{var V,q;const b=a.kind==="mobile_approver",O=!b&&zt(a),D=b?m[a.id]:null,F=b&&a.status==="active"&&!!D&&!D.last_error,G=b?Jt:mt;return e.jsxs(W,{className:"p-4 space-y-3",children:[e.jsxs("div",{className:"flex items-start justify-between gap-3 flex-wrap",children:[e.jsxs("div",{children:[e.jsxs("div",{className:"font-medium flex items-center gap-2",children:[e.jsx(G,{className:"h-4 w-4"})," ",a.device_name]}),e.jsx("div",{className:"text-xs text-muted-foreground",children:b?`Phone approver · ${D?"push subscription active":"push subscription not found"}`:`${a.hostname??"—"} · ${a.os??"OS unknown"}`})]}),e.jsx("div",{className:"flex gap-2 flex-wrap",children:a.status==="active"?b?F?e.jsxs(P,{variant:"outline",className:"border-emerald-500/40 text-emerald-700",children:[e.jsx(It,{className:"h-3 w-3 mr-1"})," Approver ready"]}):e.jsxs(P,{variant:"outline",className:"border-amber-500/40 text-amber-700",children:[e.jsx(It,{className:"h-3 w-3 mr-1"})," Enrolled — push missing"]}):O?e.jsxs(P,{variant:"outline",className:"border-emerald-500/40 text-emerald-700",children:[e.jsx(Ee,{className:"h-3 w-3 mr-1"})," Online — running"]}):e.jsxs(P,{variant:"outline",className:"border-amber-500/40 text-amber-700",children:[e.jsx(Ee,{className:"h-3 w-3 mr-1"})," Enrolled — companion not running"]}):a.status==="pending"?e.jsx(P,{variant:"outline",className:"border-amber-500/40 text-amber-700",children:b?"Phone QR pending":"Pending pairing"}):e.jsx(P,{variant:"outline",className:"border-destructive/40 text-destructive",children:"Revoked"})})]}),a.status==="pending"&&a.enrollment_code&&e.jsxs("div",{className:"rounded border border-amber-500/40 bg-amber-500/5 p-3 space-y-2",children:[e.jsxs("div",{className:"text-xs text-amber-700 flex items-center gap-1",children:[e.jsx(Be,{className:"h-3 w-3"})," Enrollment code (paste in companion)"]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("code",{className:"text-lg font-mono tracking-widest bg-background border rounded px-2 py-1",children:a.enrollment_code}),e.jsx($,{size:"sm",variant:"outline",onClick:()=>st(a.enrollment_code,"Code"),children:e.jsx(he,{className:"h-3 w-3"})})]}),e.jsxs("div",{className:"text-[11px] text-muted-foreground",children:["Expires ",ue(a.enrollment_code_expires_at)]}),b?e.jsxs("div",{className:"text-[11px] text-amber-700/90 border-t border-amber-500/30 pt-2",children:[e.jsx("strong",{children:"Phone approver pending."})," Finish this from the phone QR/link flow. Phones do not send desktop heartbeats."]}):e.jsxs("div",{className:"text-[11px] text-amber-700/90 border-t border-amber-500/30 pt-2",children:[e.jsx("strong",{children:"Desktop only."})," This code is for the Windows/Mac",e.jsx("code",{className:"mx-1 px-1 bg-background border rounded",children:"unk_companion.py"}),"installer. A phone cannot check in here — phones won't run the companion. To turn a phone into an approver, use the ",e.jsx("em",{children:"Enroll a phone (approver)"}),"card above (QR code flow). If this row was meant for a phone, hit"," ",e.jsx("strong",{children:"Revoke"})," — it will never check in."]})]}),a.status==="active"&&b&&e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Enrolled"}),e.jsx("div",{children:ue(a.enrolled_at)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Push verified"}),e.jsx("div",{children:ue((D==null?void 0:D.last_seen_at)??null)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Last notified"}),e.jsx("div",{children:ue((D==null?void 0:D.last_notified_at)??null)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Device ID"}),e.jsx("div",{className:"font-mono text-[10px] truncate",children:a.id})]}),(D==null?void 0:D.last_error)&&e.jsxs("div",{className:"col-span-2 md:col-span-4 text-amber-700",children:["Push diagnostic: ",D.last_error]})]}),a.status==="active"&&!b&&(()=>{const A=g[a.id],K=A?(Date.now()-new Date(A.created_at).getTime())/6e4:null;let X="Never reported",Q="text-muted-foreground";return A&&(A.event_kind==="escalation"?(X="Escalated",Q="text-red-600 font-medium"):A.event_kind==="supervisor_stopped"?(X="Stopped",Q="text-amber-700 font-medium"):A.event_kind==="process_start_requested"?(X="Start pending",Q="text-red-600 font-medium"):A.event_kind==="process_start_failed"?(X="Start failed",Q="text-red-600 font-medium"):["supervisor_online","supervisor_poll","process_start_receipt"].includes(A.event_kind)&&K!==null&&K<5?(X="Running",Q="text-emerald-700 font-medium"):A.event_kind==="manual_ping_requested"?(X="Ping pending",Q="text-red-600 font-medium"):(X=`Stale (${K!==null?Math.round(K):"?"}m ago)`,Q="text-amber-700")),e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-3 text-xs",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Enrolled"}),e.jsx("div",{children:ue(a.enrolled_at)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Last heartbeat"}),e.jsx("div",{children:ue(a.last_heartbeat_at)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Last IP"}),e.jsx("div",{children:a.last_ip??"—"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-muted-foreground",children:"Device ID"}),e.jsx("div",{className:"font-mono text-[10px] truncate",children:a.id})]})]}),e.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-3 text-xs rounded border bg-muted/20 px-3 py-2",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-muted-foreground",children:"Supervisor: "}),e.jsx("span",{className:Q,children:X})]}),e.jsxs("div",{className:"text-muted-foreground",children:["Last event: ",A?ue(A.created_at):"—",A!=null&&A.event_kind?` · ${A.event_kind}`:""]}),(A==null?void 0:A.message)&&e.jsxs("div",{className:"text-muted-foreground truncate max-w-full md:max-w-[420px]",title:A.message,children:['"',A.message,'"']}),e.jsx($,{size:"sm",variant:"outline",className:"h-6 px-2 text-[11px] ml-auto",onClick:()=>Y(),children:"Verify supervisor"}),e.jsxs($,{size:"sm",variant:"secondary",className:"h-6 px-2 text-[11px]",onClick:()=>yn(a),disabled:I===a.id,title:"Ask the installed supervisor to kill/relaunch unk_companion.py and return process/log/heartbeat receipts.",children:[e.jsx(ge,{className:"h-3 w-3 mr-1"}),I===a.id?"Requesting…":"Start/Restart Ground Zero"]})]})]})})(),!b&&a.status==="active"&&e.jsx(us,{deviceId:a.id,runningVersion:typeof((V=a.last_status)==null?void 0:V.companion_version)=="string"?a.last_status.companion_version:null,runningBuildRef:typeof((q=a.last_status)==null?void 0:q.companion_build_ref)=="string"?a.last_status.companion_build_ref:null,lastHeartbeatAt:a.last_heartbeat_at,latestBuildUrl:Te}),a.status==="active"&&!b&&a.last_status&&Object.keys(a.last_status).length>0&&e.jsxs("details",{className:"text-xs",children:[e.jsx("summary",{className:"cursor-pointer text-muted-foreground",children:"Last reported status"}),e.jsx("pre",{className:"mt-2 bg-muted/40 rounded p-2 overflow-auto text-[11px]",children:JSON.stringify(a.last_status,null,2)})]}),!b&&a.status!=="revoked"&&(!O||a.status==="pending")&&(()=>{const A=a.enrollment_code??"PASTE_CODE_HERE",K='$ErrorActionPreference="Stop";$d="$HOME\\Downloads";$z="$d\\desktop-companion.zip";'+Ht("$z")+`Expand-Archive -Force $z $d;$s=Get-ChildItem $d -Recurse -Filter setup_unk.ps1|Select-Object -First 1;if(!$s){throw "setup_unk.ps1 not found after unzip"};cd $s.DirectoryName;powershell -ExecutionPolicy Bypass -File $s.FullName ${A}`;return e.jsxs("div",{className:"rounded border bg-muted/30 p-3 space-y-2",children:[e.jsxs("div",{className:"text-xs font-medium flex items-center gap-1",children:[e.jsx(Pt,{className:"h-3 w-3"})," One-command install (Windows PowerShell)"]}),e.jsxs("div",{className:"text-[11px] text-muted-foreground",children:["Downloads the zip, extracts to ",e.jsx("code",{children:"Downloads\\desktop-companion"}),', installs Python deps, and launches the companion — all in one paste. Open PowerShell (Start → "PowerShell") and paste:']}),e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("pre",{className:"flex-1 text-[11px] bg-background border rounded p-2 overflow-x-auto whitespace-pre-wrap break-all",children:K}),e.jsx($,{size:"sm",variant:"outline",onClick:()=>st(K,"Command"),children:e.jsx(he,{className:"h-3 w-3"})})]}),!a.enrollment_code&&e.jsxs("div",{className:"text-[11px] text-amber-700",children:["No live enrollment code on this device — replace ",e.jsx("code",{children:"PASTE_CODE_HERE"})," with a fresh code from the enroll card above."]})]})})(),e.jsxs("div",{className:"flex gap-2 justify-end flex-wrap",children:[!b&&a.status!=="revoked"&&(!O||a.status==="pending")&&e.jsx($,{size:"sm",variant:"secondary",asChild:!0,children:e.jsx("a",{href:Te,download:"desktop-companion.zip",children:"Download Companion (.zip)"})}),!b&&a.status==="active"&&O&&e.jsxs($,{size:"sm",variant:"default",disabled:rt===a.id,onClick:()=>Nn(a),title:"Push the latest ZIP to this companion and restart it",children:[e.jsx(oe,{className:`h-3 w-3 mr-1 ${rt===a.id?"animate-spin":""}`}),rt===a.id?"Queuing…":"Update & Restart"]}),a.status!=="revoked"&&e.jsxs($,{size:"sm",variant:"outline",onClick:()=>kn(a.id),children:[e.jsx(ee,{className:"h-3 w-3 mr-1"})," Revoke"]}),e.jsxs($,{size:"sm",variant:"ghost",onClick:()=>wn(a.id),children:[e.jsx(Kn,{className:"h-3 w-3 mr-1"})," Delete"]})]}),!b&&a.status!=="pending"&&e.jsx("div",{className:"mt-3",children:e.jsx(Jr,{deviceId:a.id})})]},a.id)})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h2",{className:"text-lg font-semibold",children:"Approved actions waiting to execute"}),o.length===0?e.jsx(W,{className:"p-6 text-sm text-muted-foreground text-center",children:"No approved-but-unexecuted desktop actions. New actions appear here once approved through the existing gate."}):o.map(a=>e.jsxs(W,{className:"p-3 flex items-start justify-between gap-3",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsx("div",{className:"text-sm font-medium",children:a.intent_summary??a.action_type}),e.jsxs("div",{className:"text-xs text-muted-foreground",children:[a.capability," · ",a.action_type]})]}),e.jsxs("div",{className:"flex flex-col items-end gap-1",children:[a.risk_level&&e.jsx(P,{variant:"outline",className:a.risk_level==="critical"||a.risk_level==="high"?"border-destructive/50 text-destructive":"border-muted-foreground/30",children:a.risk_level}),e.jsx("div",{className:"text-[11px] text-muted-foreground",children:ue(a.created_at)})]})]},a.id))]}),e.jsxs("section",{className:"space-y-3",children:[e.jsxs("h2",{className:"text-lg font-semibold flex items-center gap-2",children:[e.jsx(Be,{className:"h-4 w-4"})," Facebook sign-in retry"]}),e.jsx(W,{className:"p-4 space-y-3",children:e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"text-sm",children:[e.jsx("div",{className:"font-medium",children:T>0?`${T} publish job(s) blocked on Facebook sign-in (last 24h)`:"No Facebook sign-in blocks in the last 24h"}),e.jsxs("div",{className:"text-xs text-muted-foreground mt-0.5",children:["If Unk's browser isn't signed into Business Suite, publish jobs fail with"," ",e.jsx("code",{className:"text-[11px]",children:"facebook_login_required_in_browser_profile"}),". Click ",e.jsx("em",{children:"Open sign-in"}),", sign in inside Unk's Chrome window, then click ",e.jsx("em",{children:"Retry"}),"."]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsx($,{size:"sm",variant:"destructive",onClick:vn,disabled:_,title:"Kills any Playwright Chromium windows using Unk's Facebook browser profile so the next publish can launch cleanly.",children:_?"Force-closing…":"Force-close browser windows"}),e.jsx($,{size:"sm",variant:"outline",onClick:gn,disabled:H,children:H?"Opening…":"Open sign-in"}),e.jsx($,{size:"sm",onClick:xn,disabled:U||T===0,children:U?"Re-queueing…":"Retry login-blocked jobs"})]})]})})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("h2",{className:"text-lg font-semibold flex items-center gap-2",children:[e.jsx(Hn,{className:"h-4 w-4"})," Execution audit log"]}),e.jsxs("span",{className:"text-xs text-muted-foreground",children:["Last ",d.length," events"]})]}),d.length===0?e.jsx(W,{className:"p-6 text-sm text-muted-foreground text-center",children:"No template launches recorded yet. Every request, approval, dispatch, success, and failure shows up here automatically."}):e.jsx(W,{className:"divide-y",children:d.map(a=>{var D;const b=a.event_type==="succeeded"?se:a.event_type==="failed"||a.event_type==="rejected"||a.event_type==="revoked"?Qe:a.event_type==="dispatched"?ge:a.event_type==="approved"?ee:Ye,O=a.event_type==="succeeded"?"text-emerald-600":a.event_type==="failed"||a.event_type==="rejected"||a.event_type==="revoked"?"text-destructive":a.event_type==="approved"?"text-emerald-600":a.event_type==="dispatched"?"text-amber-600":"text-muted-foreground";return e.jsxs("div",{className:"flex items-start gap-3 p-3 text-xs",children:[e.jsx(b,{className:`h-4 w-4 mt-0.5 shrink-0 ${O}`}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[e.jsx("span",{className:`font-medium uppercase tracking-wide ${O}`,children:a.event_type}),e.jsx("span",{className:"font-medium text-foreground",children:a.template_slug??a.action_type??a.capability}),a.risk_level&&e.jsx(P,{variant:"outline",className:"text-[10px] py-0",children:a.risk_level})]}),a.note&&e.jsx("div",{className:"text-muted-foreground mt-0.5 line-clamp-2",children:a.note}),e.jsxs("div",{className:"text-[10px] text-muted-foreground mt-0.5",children:[ue(a.created_at)," · actor: ",e.jsx("span",{className:"font-mono",children:a.actor??((D=a.user_id)==null?void 0:D.slice(0,8))??"system"})]})]})]},a.id)})})]}),e.jsxs(W,{className:"p-4 border-dashed text-xs text-muted-foreground flex gap-2",children:[e.jsx(ie,{className:"h-4 w-4 shrink-0 mt-0.5"}),e.jsxs("div",{children:["Phase 1 is the platform side only. The Windows companion (Phase 2) is not yet running, so devices will stay ",e.jsx("em",{children:"pending"})," or ",e.jsx("em",{children:"offline"})," until it's paired. Hard rules carry over from the bot lifecycle: no admin/elevated execution, allow-listed paths only, every action requires an approved request, and high-risk actions stay approval-gated."]})]})]})};export{xs as companionBuildUrlForSha,Gs as default,vs as fetchCompanionPackageMeta};
