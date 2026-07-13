(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))e(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&e(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function e(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2022 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xa="148",Qn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xl=0,ns=1,yl=2,Io=1,bl=2,Hi=3,Wn=0,Kt=1,qa=2,cr=3,Cn=0,yi=1,Ca=2,is=3,rs=4,Ml=5,mi=100,wl=101,Sl=102,as=103,ss=104,El=200,Tl=201,Al=202,Cl=203,Fo=204,Uo=205,Ll=206,Pl=207,Rl=208,Dl=209,Il=210,Fl=0,Ul=1,Bl=2,La=3,Ol=4,Nl=5,zl=6,Gl=7,Bo=0,Vl=1,kl=2,yn=0,Hl=1,Wl=2,Xl=3,ql=4,jl=5,Oo=300,Mi=301,wi=302,Pa=303,Ra=304,zr=306,Da=1e3,tn=1001,Ia=1002,Ft=1003,os=1004,qr=1005,jt=1006,Yl=1007,Yi=1008,Xn=1009,Zl=1010,Kl=1011,No=1012,Jl=1013,zn=1014,Gn=1015,Zi=1016,$l=1017,Ql=1018,bi=1020,ec=1021,tc=1022,nn=1023,nc=1024,ic=1025,Vn=1026,Si=1027,rc=1028,ac=1029,sc=1030,oc=1031,lc=1033,jr=33776,Yr=33777,Zr=33778,Kr=33779,ls=35840,cs=35841,us=35842,hs=35843,cc=36196,fs=37492,ds=37496,ps=37808,ms=37809,gs=37810,vs=37811,_s=37812,xs=37813,ys=37814,bs=37815,Ms=37816,ws=37817,Ss=37818,Es=37819,Ts=37820,As=37821,Cs=36492,qn=3e3,ft=3001,uc=3200,hc=3201,fc=0,dc=1,un="srgb",Ki="srgb-linear",Jr=7680,pc=519,Ls=35044,Ps="300 es",Fa=1035;class Kn{addEventListener(i,t){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[i]===void 0&&(e[i]=[]),e[i].indexOf(t)===-1&&e[i].push(t)}hasEventListener(i,t){if(this._listeners===void 0)return!1;const e=this._listeners;return e[i]!==void 0&&e[i].indexOf(t)!==-1}removeEventListener(i,t){if(this._listeners===void 0)return;const n=this._listeners[i];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(i){if(this._listeners===void 0)return;const e=this._listeners[i.type];if(e!==void 0){i.target=this;const n=e.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,i);i.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,Rs=180/Math.PI;function tr(){const f=Math.random()*4294967295|0,i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(Pt[f&255]+Pt[f>>8&255]+Pt[f>>16&255]+Pt[f>>24&255]+"-"+Pt[i&255]+Pt[i>>8&255]+"-"+Pt[i>>16&15|64]+Pt[i>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[e&255]+Pt[e>>8&255]+Pt[e>>16&255]+Pt[e>>24&255]).toLowerCase()}function Nt(f,i,t){return Math.max(i,Math.min(t,f))}function mc(f,i){return(f%i+i)%i}function Qr(f,i,t){return(1-t)*f+t*i}function Ds(f){return(f&f-1)===0&&f!==0}function Ua(f){return Math.pow(2,Math.floor(Math.log(f)/Math.LN2))}function ur(f,i){switch(i.constructor){case Float32Array:return f;case Uint16Array:return f/65535;case Uint8Array:return f/255;case Int16Array:return Math.max(f/32767,-1);case Int8Array:return Math.max(f/127,-1);default:throw new Error("Invalid component type.")}}function Gt(f,i){switch(i.constructor){case Float32Array:return f;case Uint16Array:return Math.round(f*65535);case Uint8Array:return Math.round(f*255);case Int16Array:return Math.round(f*32767);case Int8Array:return Math.round(f*127);default:throw new Error("Invalid component type.")}}class Qe{constructor(i=0,t=0){Qe.prototype.isVector2=!0,this.x=i,this.y=t}get width(){return this.x}set width(i){this.x=i}get height(){return this.y}set height(i){this.y=i}set(i,t){return this.x=i,this.y=t,this}setScalar(i){return this.x=i,this.y=i,this}setX(i){return this.x=i,this}setY(i){return this.y=i,this}setComponent(i,t){switch(i){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+i)}return this}getComponent(i){switch(i){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+i)}}clone(){return new this.constructor(this.x,this.y)}copy(i){return this.x=i.x,this.y=i.y,this}add(i){return this.x+=i.x,this.y+=i.y,this}addScalar(i){return this.x+=i,this.y+=i,this}addVectors(i,t){return this.x=i.x+t.x,this.y=i.y+t.y,this}addScaledVector(i,t){return this.x+=i.x*t,this.y+=i.y*t,this}sub(i){return this.x-=i.x,this.y-=i.y,this}subScalar(i){return this.x-=i,this.y-=i,this}subVectors(i,t){return this.x=i.x-t.x,this.y=i.y-t.y,this}multiply(i){return this.x*=i.x,this.y*=i.y,this}multiplyScalar(i){return this.x*=i,this.y*=i,this}divide(i){return this.x/=i.x,this.y/=i.y,this}divideScalar(i){return this.multiplyScalar(1/i)}applyMatrix3(i){const t=this.x,e=this.y,n=i.elements;return this.x=n[0]*t+n[3]*e+n[6],this.y=n[1]*t+n[4]*e+n[7],this}min(i){return this.x=Math.min(this.x,i.x),this.y=Math.min(this.y,i.y),this}max(i){return this.x=Math.max(this.x,i.x),this.y=Math.max(this.y,i.y),this}clamp(i,t){return this.x=Math.max(i.x,Math.min(t.x,this.x)),this.y=Math.max(i.y,Math.min(t.y,this.y)),this}clampScalar(i,t){return this.x=Math.max(i,Math.min(t,this.x)),this.y=Math.max(i,Math.min(t,this.y)),this}clampLength(i,t){const e=this.length();return this.divideScalar(e||1).multiplyScalar(Math.max(i,Math.min(t,e)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(i){return this.x*i.x+this.y*i.y}cross(i){return this.x*i.y-this.y*i.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(i){return Math.sqrt(this.distanceToSquared(i))}distanceToSquared(i){const t=this.x-i.x,e=this.y-i.y;return t*t+e*e}manhattanDistanceTo(i){return Math.abs(this.x-i.x)+Math.abs(this.y-i.y)}setLength(i){return this.normalize().multiplyScalar(i)}lerp(i,t){return this.x+=(i.x-this.x)*t,this.y+=(i.y-this.y)*t,this}lerpVectors(i,t,e){return this.x=i.x+(t.x-i.x)*e,this.y=i.y+(t.y-i.y)*e,this}equals(i){return i.x===this.x&&i.y===this.y}fromArray(i,t=0){return this.x=i[t],this.y=i[t+1],this}toArray(i=[],t=0){return i[t]=this.x,i[t+1]=this.y,i}fromBufferAttribute(i,t){return this.x=i.getX(t),this.y=i.getY(t),this}rotateAround(i,t){const e=Math.cos(t),n=Math.sin(t),r=this.x-i.x,a=this.y-i.y;return this.x=r*e-a*n+i.x,this.y=r*n+a*e+i.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(i,t,e,n,r,a,s,o,l){const c=this.elements;return c[0]=i,c[1]=n,c[2]=s,c[3]=t,c[4]=r,c[5]=o,c[6]=e,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(i){const t=this.elements,e=i.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(i,t,e){return i.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(i){const t=i.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(i){return this.multiplyMatrices(this,i)}premultiply(i){return this.multiplyMatrices(i,this)}multiplyMatrices(i,t){const e=i.elements,n=t.elements,r=this.elements,a=e[0],s=e[3],o=e[6],l=e[1],c=e[4],u=e[7],h=e[2],d=e[5],g=e[8],m=n[0],p=n[3],v=n[6],x=n[1],_=n[4],b=n[7],y=n[2],w=n[5],E=n[8];return r[0]=a*m+s*x+o*y,r[3]=a*p+s*_+o*w,r[6]=a*v+s*b+o*E,r[1]=l*m+c*x+u*y,r[4]=l*p+c*_+u*w,r[7]=l*v+c*b+u*E,r[2]=h*m+d*x+g*y,r[5]=h*p+d*_+g*w,r[8]=h*v+d*b+g*E,this}multiplyScalar(i){const t=this.elements;return t[0]*=i,t[3]*=i,t[6]*=i,t[1]*=i,t[4]*=i,t[7]*=i,t[2]*=i,t[5]*=i,t[8]*=i,this}determinant(){const i=this.elements,t=i[0],e=i[1],n=i[2],r=i[3],a=i[4],s=i[5],o=i[6],l=i[7],c=i[8];return t*a*c-t*s*l-e*r*c+e*s*o+n*r*l-n*a*o}invert(){const i=this.elements,t=i[0],e=i[1],n=i[2],r=i[3],a=i[4],s=i[5],o=i[6],l=i[7],c=i[8],u=c*a-s*l,h=s*o-c*r,d=l*r-a*o,g=t*u+e*h+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return i[0]=u*m,i[1]=(n*l-c*e)*m,i[2]=(s*e-n*a)*m,i[3]=h*m,i[4]=(c*t-n*o)*m,i[5]=(n*r-s*t)*m,i[6]=d*m,i[7]=(e*o-l*t)*m,i[8]=(a*t-e*r)*m,this}transpose(){let i;const t=this.elements;return i=t[1],t[1]=t[3],t[3]=i,i=t[2],t[2]=t[6],t[6]=i,i=t[5],t[5]=t[7],t[7]=i,this}getNormalMatrix(i){return this.setFromMatrix4(i).invert().transpose()}transposeIntoArray(i){const t=this.elements;return i[0]=t[0],i[1]=t[3],i[2]=t[6],i[3]=t[1],i[4]=t[4],i[5]=t[7],i[6]=t[2],i[7]=t[5],i[8]=t[8],this}setUvTransform(i,t,e,n,r,a,s){const o=Math.cos(r),l=Math.sin(r);return this.set(e*o,e*l,-e*(o*a+l*s)+a+i,-n*l,n*o,-n*(-l*a+o*s)+s+t,0,0,1),this}scale(i,t){return this.premultiply(ea.makeScale(i,t)),this}rotate(i){return this.premultiply(ea.makeRotation(-i)),this}translate(i,t){return this.premultiply(ea.makeTranslation(i,t)),this}makeTranslation(i,t){return this.set(1,0,i,0,1,t,0,0,1),this}makeRotation(i){const t=Math.cos(i),e=Math.sin(i);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(i,t){return this.set(i,0,0,0,t,0,0,0,1),this}equals(i){const t=this.elements,e=i.elements;for(let n=0;n<9;n++)if(t[n]!==e[n])return!1;return!0}fromArray(i,t=0){for(let e=0;e<9;e++)this.elements[e]=i[e+t];return this}toArray(i=[],t=0){const e=this.elements;return i[t]=e[0],i[t+1]=e[1],i[t+2]=e[2],i[t+3]=e[3],i[t+4]=e[4],i[t+5]=e[5],i[t+6]=e[6],i[t+7]=e[7],i[t+8]=e[8],i}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new Ht;function zo(f){for(let i=f.length-1;i>=0;--i)if(f[i]>=65535)return!0;return!1}function Ji(f){return document.createElementNS("http://www.w3.org/1999/xhtml",f)}function kn(f){return f<.04045?f*.0773993808:Math.pow(f*.9478672986+.0521327014,2.4)}function Ur(f){return f<.0031308?f*12.92:1.055*Math.pow(f,.41666)-.055}const ta={[un]:{[Ki]:kn},[Ki]:{[un]:Ur}},Dt={legacyMode:!0,get workingColorSpace(){return Ki},set workingColorSpace(f){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(f,i,t){if(this.legacyMode||i===t||!i||!t)return f;if(ta[i]&&ta[i][t]!==void 0){const e=ta[i][t];return f.r=e(f.r),f.g=e(f.g),f.b=e(f.b),f}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(f,i){return this.convert(f,this.workingColorSpace,i)},toWorkingColorSpace:function(f,i){return this.convert(f,i,this.workingColorSpace)}},Go={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bt={r:0,g:0,b:0},$t={h:0,s:0,l:0},hr={h:0,s:0,l:0};function na(f,i,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?f+(i-f)*6*t:t<1/2?i:t<2/3?f+(i-f)*6*(2/3-t):f}function fr(f,i){return i.r=f.r,i.g=f.g,i.b=f.b,i}let ut=class{constructor(i,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&e===void 0?this.set(i):this.setRGB(i,t,e)}set(i){return i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i),this}setScalar(i){return this.r=i,this.g=i,this.b=i,this}setHex(i,t=un){return i=Math.floor(i),this.r=(i>>16&255)/255,this.g=(i>>8&255)/255,this.b=(i&255)/255,Dt.toWorkingColorSpace(this,t),this}setRGB(i,t,e,n=Dt.workingColorSpace){return this.r=i,this.g=t,this.b=e,Dt.toWorkingColorSpace(this,n),this}setHSL(i,t,e,n=Dt.workingColorSpace){if(i=mc(i,1),t=Nt(t,0,1),e=Nt(e,0,1),t===0)this.r=this.g=this.b=e;else{const r=e<=.5?e*(1+t):e+t-e*t,a=2*e-r;this.r=na(a,r,i+1/3),this.g=na(a,r,i),this.b=na(a,r,i-1/3)}return Dt.toWorkingColorSpace(this,n),this}setStyle(i,t=un){function e(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+i+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(i)){let r;const a=n[1],s=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Dt.toWorkingColorSpace(this,t),e(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Dt.toWorkingColorSpace(this,t),e(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)){const o=parseFloat(r[1])/360,l=parseFloat(r[2])/100,c=parseFloat(r[3])/100;return e(r[4]),this.setHSL(o,l,c,t)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(i)){const r=n[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Dt.toWorkingColorSpace(this,t),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Dt.toWorkingColorSpace(this,t),this}return i&&i.length>0?this.setColorName(i,t):this}setColorName(i,t=un){const e=Go[i.toLowerCase()];return e!==void 0?this.setHex(e,t):console.warn("THREE.Color: Unknown color "+i),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(i){return this.r=i.r,this.g=i.g,this.b=i.b,this}copySRGBToLinear(i){return this.r=kn(i.r),this.g=kn(i.g),this.b=kn(i.b),this}copyLinearToSRGB(i){return this.r=Ur(i.r),this.g=Ur(i.g),this.b=Ur(i.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(i=un){return Dt.fromWorkingColorSpace(fr(this,bt),i),Nt(bt.r*255,0,255)<<16^Nt(bt.g*255,0,255)<<8^Nt(bt.b*255,0,255)<<0}getHexString(i=un){return("000000"+this.getHex(i).toString(16)).slice(-6)}getHSL(i,t=Dt.workingColorSpace){Dt.fromWorkingColorSpace(fr(this,bt),t);const e=bt.r,n=bt.g,r=bt.b,a=Math.max(e,n,r),s=Math.min(e,n,r);let o,l;const c=(s+a)/2;if(s===a)o=0,l=0;else{const u=a-s;switch(l=c<=.5?u/(a+s):u/(2-a-s),a){case e:o=(n-r)/u+(n<r?6:0);break;case n:o=(r-e)/u+2;break;case r:o=(e-n)/u+4;break}o/=6}return i.h=o,i.s=l,i.l=c,i}getRGB(i,t=Dt.workingColorSpace){return Dt.fromWorkingColorSpace(fr(this,bt),t),i.r=bt.r,i.g=bt.g,i.b=bt.b,i}getStyle(i=un){return Dt.fromWorkingColorSpace(fr(this,bt),i),i!==un?`color(${i} ${bt.r} ${bt.g} ${bt.b})`:`rgb(${bt.r*255|0},${bt.g*255|0},${bt.b*255|0})`}offsetHSL(i,t,e){return this.getHSL($t),$t.h+=i,$t.s+=t,$t.l+=e,this.setHSL($t.h,$t.s,$t.l),this}add(i){return this.r+=i.r,this.g+=i.g,this.b+=i.b,this}addColors(i,t){return this.r=i.r+t.r,this.g=i.g+t.g,this.b=i.b+t.b,this}addScalar(i){return this.r+=i,this.g+=i,this.b+=i,this}sub(i){return this.r=Math.max(0,this.r-i.r),this.g=Math.max(0,this.g-i.g),this.b=Math.max(0,this.b-i.b),this}multiply(i){return this.r*=i.r,this.g*=i.g,this.b*=i.b,this}multiplyScalar(i){return this.r*=i,this.g*=i,this.b*=i,this}lerp(i,t){return this.r+=(i.r-this.r)*t,this.g+=(i.g-this.g)*t,this.b+=(i.b-this.b)*t,this}lerpColors(i,t,e){return this.r=i.r+(t.r-i.r)*e,this.g=i.g+(t.g-i.g)*e,this.b=i.b+(t.b-i.b)*e,this}lerpHSL(i,t){this.getHSL($t),i.getHSL(hr);const e=Qr($t.h,hr.h,t),n=Qr($t.s,hr.s,t),r=Qr($t.l,hr.l,t);return this.setHSL(e,n,r),this}equals(i){return i.r===this.r&&i.g===this.g&&i.b===this.b}fromArray(i,t=0){return this.r=i[t],this.g=i[t+1],this.b=i[t+2],this}toArray(i=[],t=0){return i[t]=this.r,i[t+1]=this.g,i[t+2]=this.b,i}fromBufferAttribute(i,t){return this.r=i.getX(t),this.g=i.getY(t),this.b=i.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};ut.NAMES=Go;let ti;class Vo{static getDataURL(i){if(/^data:/i.test(i.src)||typeof HTMLCanvasElement>"u")return i.src;let t;if(i instanceof HTMLCanvasElement)t=i;else{ti===void 0&&(ti=Ji("canvas")),ti.width=i.width,ti.height=i.height;const e=ti.getContext("2d");i instanceof ImageData?e.putImageData(i,0,0):e.drawImage(i,0,0,i.width,i.height),t=ti}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",i),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(i){if(typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap){const t=Ji("canvas");t.width=i.width,t.height=i.height;const e=t.getContext("2d");e.drawImage(i,0,0,i.width,i.height);const n=e.getImageData(0,0,i.width,i.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=kn(r[a]/255)*255;return e.putImageData(n,0,0),t}else if(i.data){const t=i.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(kn(t[e]/255)*255):t[e]=kn(t[e]);return{data:t,width:i.width,height:i.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),i}}class ko{constructor(i=null){this.isSource=!0,this.uuid=tr(),this.data=i,this.version=0}set needsUpdate(i){i===!0&&this.version++}toJSON(i){const t=i===void 0||typeof i=="string";if(!t&&i.images[this.uuid]!==void 0)return i.images[this.uuid];const e={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,s=n.length;a<s;a++)n[a].isDataTexture?r.push(ia(n[a].image)):r.push(ia(n[a]))}else r=ia(n);e.url=r}return t||(i.images[this.uuid]=e),e}}function ia(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap?Vo.getDataURL(f):f.data?{data:Array.from(f.data),width:f.width,height:f.height,type:f.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gc=0;class zt extends Kn{constructor(i=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,e=tn,n=tn,r=jt,a=Yi,s=nn,o=Xn,l=zt.DEFAULT_ANISOTROPY,c=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gc++}),this.uuid=tr(),this.name="",this.source=new ko(i),this.mipmaps=[],this.mapping=t,this.wrapS=e,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=o,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(i){this.source.data=i}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(i){return this.name=i.name,this.source=i.source,this.mipmaps=i.mipmaps.slice(0),this.mapping=i.mapping,this.wrapS=i.wrapS,this.wrapT=i.wrapT,this.magFilter=i.magFilter,this.minFilter=i.minFilter,this.anisotropy=i.anisotropy,this.format=i.format,this.internalFormat=i.internalFormat,this.type=i.type,this.offset.copy(i.offset),this.repeat.copy(i.repeat),this.center.copy(i.center),this.rotation=i.rotation,this.matrixAutoUpdate=i.matrixAutoUpdate,this.matrix.copy(i.matrix),this.generateMipmaps=i.generateMipmaps,this.premultiplyAlpha=i.premultiplyAlpha,this.flipY=i.flipY,this.unpackAlignment=i.unpackAlignment,this.encoding=i.encoding,this.userData=JSON.parse(JSON.stringify(i.userData)),this.needsUpdate=!0,this}toJSON(i){const t=i===void 0||typeof i=="string";if(!t&&i.textures[this.uuid]!==void 0)return i.textures[this.uuid];const e={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(i).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(i.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(i){if(this.mapping!==Oo)return i;if(i.applyMatrix3(this.matrix),i.x<0||i.x>1)switch(this.wrapS){case Da:i.x=i.x-Math.floor(i.x);break;case tn:i.x=i.x<0?0:1;break;case Ia:Math.abs(Math.floor(i.x)%2)===1?i.x=Math.ceil(i.x)-i.x:i.x=i.x-Math.floor(i.x);break}if(i.y<0||i.y>1)switch(this.wrapT){case Da:i.y=i.y-Math.floor(i.y);break;case tn:i.y=i.y<0?0:1;break;case Ia:Math.abs(Math.floor(i.y)%2)===1?i.y=Math.ceil(i.y)-i.y:i.y=i.y-Math.floor(i.y);break}return this.flipY&&(i.y=1-i.y),i}set needsUpdate(i){i===!0&&(this.version++,this.source.needsUpdate=!0)}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Oo;zt.DEFAULT_ANISOTROPY=1;class Tt{constructor(i=0,t=0,e=0,n=1){Tt.prototype.isVector4=!0,this.x=i,this.y=t,this.z=e,this.w=n}get width(){return this.z}set width(i){this.z=i}get height(){return this.w}set height(i){this.w=i}set(i,t,e,n){return this.x=i,this.y=t,this.z=e,this.w=n,this}setScalar(i){return this.x=i,this.y=i,this.z=i,this.w=i,this}setX(i){return this.x=i,this}setY(i){return this.y=i,this}setZ(i){return this.z=i,this}setW(i){return this.w=i,this}setComponent(i,t){switch(i){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+i)}return this}getComponent(i){switch(i){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+i)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(i){return this.x=i.x,this.y=i.y,this.z=i.z,this.w=i.w!==void 0?i.w:1,this}add(i){return this.x+=i.x,this.y+=i.y,this.z+=i.z,this.w+=i.w,this}addScalar(i){return this.x+=i,this.y+=i,this.z+=i,this.w+=i,this}addVectors(i,t){return this.x=i.x+t.x,this.y=i.y+t.y,this.z=i.z+t.z,this.w=i.w+t.w,this}addScaledVector(i,t){return this.x+=i.x*t,this.y+=i.y*t,this.z+=i.z*t,this.w+=i.w*t,this}sub(i){return this.x-=i.x,this.y-=i.y,this.z-=i.z,this.w-=i.w,this}subScalar(i){return this.x-=i,this.y-=i,this.z-=i,this.w-=i,this}subVectors(i,t){return this.x=i.x-t.x,this.y=i.y-t.y,this.z=i.z-t.z,this.w=i.w-t.w,this}multiply(i){return this.x*=i.x,this.y*=i.y,this.z*=i.z,this.w*=i.w,this}multiplyScalar(i){return this.x*=i,this.y*=i,this.z*=i,this.w*=i,this}applyMatrix4(i){const t=this.x,e=this.y,n=this.z,r=this.w,a=i.elements;return this.x=a[0]*t+a[4]*e+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*e+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*e+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*e+a[11]*n+a[15]*r,this}divideScalar(i){return this.multiplyScalar(1/i)}setAxisAngleFromQuaternion(i){this.w=2*Math.acos(i.w);const t=Math.sqrt(1-i.w*i.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=i.x/t,this.y=i.y/t,this.z=i.z/t),this}setAxisAngleFromRotationMatrix(i){let t,e,n,r;const o=i.elements,l=o[0],c=o[4],u=o[8],h=o[1],d=o[5],g=o[9],m=o[2],p=o[6],v=o[10];if(Math.abs(c-h)<.01&&Math.abs(u-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+m)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,b=(d+1)/2,y=(v+1)/2,w=(c+h)/4,E=(u+m)/4,M=(g+p)/4;return _>b&&_>y?_<.01?(e=0,n=.707106781,r=.707106781):(e=Math.sqrt(_),n=w/e,r=E/e):b>y?b<.01?(e=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),e=w/n,r=M/n):y<.01?(e=.707106781,n=.707106781,r=0):(r=Math.sqrt(y),e=E/r,n=M/r),this.set(e,n,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-m)*(u-m)+(h-c)*(h-c));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-m)/x,this.z=(h-c)/x,this.w=Math.acos((l+d+v-1)/2),this}min(i){return this.x=Math.min(this.x,i.x),this.y=Math.min(this.y,i.y),this.z=Math.min(this.z,i.z),this.w=Math.min(this.w,i.w),this}max(i){return this.x=Math.max(this.x,i.x),this.y=Math.max(this.y,i.y),this.z=Math.max(this.z,i.z),this.w=Math.max(this.w,i.w),this}clamp(i,t){return this.x=Math.max(i.x,Math.min(t.x,this.x)),this.y=Math.max(i.y,Math.min(t.y,this.y)),this.z=Math.max(i.z,Math.min(t.z,this.z)),this.w=Math.max(i.w,Math.min(t.w,this.w)),this}clampScalar(i,t){return this.x=Math.max(i,Math.min(t,this.x)),this.y=Math.max(i,Math.min(t,this.y)),this.z=Math.max(i,Math.min(t,this.z)),this.w=Math.max(i,Math.min(t,this.w)),this}clampLength(i,t){const e=this.length();return this.divideScalar(e||1).multiplyScalar(Math.max(i,Math.min(t,e)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(i){return this.x*i.x+this.y*i.y+this.z*i.z+this.w*i.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(i){return this.normalize().multiplyScalar(i)}lerp(i,t){return this.x+=(i.x-this.x)*t,this.y+=(i.y-this.y)*t,this.z+=(i.z-this.z)*t,this.w+=(i.w-this.w)*t,this}lerpVectors(i,t,e){return this.x=i.x+(t.x-i.x)*e,this.y=i.y+(t.y-i.y)*e,this.z=i.z+(t.z-i.z)*e,this.w=i.w+(t.w-i.w)*e,this}equals(i){return i.x===this.x&&i.y===this.y&&i.z===this.z&&i.w===this.w}fromArray(i,t=0){return this.x=i[t],this.y=i[t+1],this.z=i[t+2],this.w=i[t+3],this}toArray(i=[],t=0){return i[t]=this.x,i[t+1]=this.y,i[t+2]=this.z,i[t+3]=this.w,i}fromBufferAttribute(i,t){return this.x=i.getX(t),this.y=i.getY(t),this.z=i.getZ(t),this.w=i.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jn extends Kn{constructor(i=1,t=1,e={}){super(),this.isWebGLRenderTarget=!0,this.width=i,this.height=t,this.depth=1,this.scissor=new Tt(0,0,i,t),this.scissorTest=!1,this.viewport=new Tt(0,0,i,t);const n={width:i,height:t,depth:1};this.texture=new zt(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.internalFormat=e.internalFormat!==void 0?e.internalFormat:null,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jt,this.depthBuffer=e.depthBuffer!==void 0?e.depthBuffer:!0,this.stencilBuffer=e.stencilBuffer!==void 0?e.stencilBuffer:!1,this.depthTexture=e.depthTexture!==void 0?e.depthTexture:null,this.samples=e.samples!==void 0?e.samples:0}setSize(i,t,e=1){(this.width!==i||this.height!==t||this.depth!==e)&&(this.width=i,this.height=t,this.depth=e,this.texture.image.width=i,this.texture.image.height=t,this.texture.image.depth=e,this.dispose()),this.viewport.set(0,0,i,t),this.scissor.set(0,0,i,t)}clone(){return new this.constructor().copy(this)}copy(i){this.width=i.width,this.height=i.height,this.depth=i.depth,this.viewport.copy(i.viewport),this.texture=i.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},i.texture.image);return this.texture.source=new ko(t),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,i.depthTexture!==null&&(this.depthTexture=i.depthTexture.clone()),this.samples=i.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ho extends zt{constructor(i=null,t=1,e=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:i,width:t,height:e,depth:n},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vc extends zt{constructor(i=null,t=1,e=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:i,width:t,height:e,depth:n},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(i=0,t=0,e=0,n=1){this.isQuaternion=!0,this._x=i,this._y=t,this._z=e,this._w=n}static slerpFlat(i,t,e,n,r,a,s){let o=e[n+0],l=e[n+1],c=e[n+2],u=e[n+3];const h=r[a+0],d=r[a+1],g=r[a+2],m=r[a+3];if(s===0){i[t+0]=o,i[t+1]=l,i[t+2]=c,i[t+3]=u;return}if(s===1){i[t+0]=h,i[t+1]=d,i[t+2]=g,i[t+3]=m;return}if(u!==m||o!==h||l!==d||c!==g){let p=1-s;const v=o*h+l*d+c*g+u*m,x=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){const y=Math.sqrt(_),w=Math.atan2(y,v*x);p=Math.sin(p*w)/y,s=Math.sin(s*w)/y}const b=s*x;if(o=o*p+h*b,l=l*p+d*b,c=c*p+g*b,u=u*p+m*b,p===1-s){const y=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=y,l*=y,c*=y,u*=y}}i[t]=o,i[t+1]=l,i[t+2]=c,i[t+3]=u}static multiplyQuaternionsFlat(i,t,e,n,r,a){const s=e[n],o=e[n+1],l=e[n+2],c=e[n+3],u=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return i[t]=s*g+c*u+o*d-l*h,i[t+1]=o*g+c*h+l*u-s*d,i[t+2]=l*g+c*d+s*h-o*u,i[t+3]=c*g-s*u-o*h-l*d,i}get x(){return this._x}set x(i){this._x=i,this._onChangeCallback()}get y(){return this._y}set y(i){this._y=i,this._onChangeCallback()}get z(){return this._z}set z(i){this._z=i,this._onChangeCallback()}get w(){return this._w}set w(i){this._w=i,this._onChangeCallback()}set(i,t,e,n){return this._x=i,this._y=t,this._z=e,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(i){return this._x=i.x,this._y=i.y,this._z=i.z,this._w=i.w,this._onChangeCallback(),this}setFromEuler(i,t){const e=i._x,n=i._y,r=i._z,a=i._order,s=Math.cos,o=Math.sin,l=s(e/2),c=s(n/2),u=s(r/2),h=o(e/2),d=o(n/2),g=o(r/2);switch(a){case"XYZ":this._x=h*c*u+l*d*g,this._y=l*d*u-h*c*g,this._z=l*c*g+h*d*u,this._w=l*c*u-h*d*g;break;case"YXZ":this._x=h*c*u+l*d*g,this._y=l*d*u-h*c*g,this._z=l*c*g-h*d*u,this._w=l*c*u+h*d*g;break;case"ZXY":this._x=h*c*u-l*d*g,this._y=l*d*u+h*c*g,this._z=l*c*g+h*d*u,this._w=l*c*u-h*d*g;break;case"ZYX":this._x=h*c*u-l*d*g,this._y=l*d*u+h*c*g,this._z=l*c*g-h*d*u,this._w=l*c*u+h*d*g;break;case"YZX":this._x=h*c*u+l*d*g,this._y=l*d*u+h*c*g,this._z=l*c*g-h*d*u,this._w=l*c*u-h*d*g;break;case"XZY":this._x=h*c*u-l*d*g,this._y=l*d*u-h*c*g,this._z=l*c*g+h*d*u,this._w=l*c*u+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(i,t){const e=t/2,n=Math.sin(e);return this._x=i.x*n,this._y=i.y*n,this._z=i.z*n,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(i){const t=i.elements,e=t[0],n=t[4],r=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=e+s+u;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(e>s&&e>u){const d=2*Math.sqrt(1+e-s-u);this._w=(c-o)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(s>u){const d=2*Math.sqrt(1+s-e-u);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(o+c)/d}else{const d=2*Math.sqrt(1+u-e-s);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(i,t){let e=i.dot(t)+1;return e<Number.EPSILON?(e=0,Math.abs(i.x)>Math.abs(i.z)?(this._x=-i.y,this._y=i.x,this._z=0,this._w=e):(this._x=0,this._y=-i.z,this._z=i.y,this._w=e)):(this._x=i.y*t.z-i.z*t.y,this._y=i.z*t.x-i.x*t.z,this._z=i.x*t.y-i.y*t.x,this._w=e),this.normalize()}angleTo(i){return 2*Math.acos(Math.abs(Nt(this.dot(i),-1,1)))}rotateTowards(i,t){const e=this.angleTo(i);if(e===0)return this;const n=Math.min(1,t/e);return this.slerp(i,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(i){return this._x*i._x+this._y*i._y+this._z*i._z+this._w*i._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let i=this.length();return i===0?(this._x=0,this._y=0,this._z=0,this._w=1):(i=1/i,this._x=this._x*i,this._y=this._y*i,this._z=this._z*i,this._w=this._w*i),this._onChangeCallback(),this}multiply(i){return this.multiplyQuaternions(this,i)}premultiply(i){return this.multiplyQuaternions(i,this)}multiplyQuaternions(i,t){const e=i._x,n=i._y,r=i._z,a=i._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=e*c+a*s+n*l-r*o,this._y=n*c+a*o+r*s-e*l,this._z=r*c+a*l+e*o-n*s,this._w=a*c-e*s-n*o-r*l,this._onChangeCallback(),this}slerp(i,t){if(t===0)return this;if(t===1)return this.copy(i);const e=this._x,n=this._y,r=this._z,a=this._w;let s=a*i._w+e*i._x+n*i._y+r*i._z;if(s<0?(this._w=-i._w,this._x=-i._x,this._y=-i._y,this._z=-i._z,s=-s):this.copy(i),s>=1)return this._w=a,this._x=e,this._y=n,this._z=r,this;const o=1-s*s;if(o<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*e+t*this._x,this._y=d*n+t*this._y,this._z=d*r+t*this._z,this.normalize(),this._onChangeCallback(),this}const l=Math.sqrt(o),c=Math.atan2(l,s),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=a*u+this._w*h,this._x=e*u+this._x*h,this._y=n*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(i,t,e){return this.copy(i).slerp(t,e)}random(){const i=Math.random(),t=Math.sqrt(1-i),e=Math.sqrt(i),n=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(n),e*Math.sin(r),e*Math.cos(r),t*Math.sin(n))}equals(i){return i._x===this._x&&i._y===this._y&&i._z===this._z&&i._w===this._w}fromArray(i,t=0){return this._x=i[t],this._y=i[t+1],this._z=i[t+2],this._w=i[t+3],this._onChangeCallback(),this}toArray(i=[],t=0){return i[t]=this._x,i[t+1]=this._y,i[t+2]=this._z,i[t+3]=this._w,i}fromBufferAttribute(i,t){return this._x=i.getX(t),this._y=i.getY(t),this._z=i.getZ(t),this._w=i.getW(t),this}_onChange(i){return this._onChangeCallback=i,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class oe{constructor(i=0,t=0,e=0){oe.prototype.isVector3=!0,this.x=i,this.y=t,this.z=e}set(i,t,e){return e===void 0&&(e=this.z),this.x=i,this.y=t,this.z=e,this}setScalar(i){return this.x=i,this.y=i,this.z=i,this}setX(i){return this.x=i,this}setY(i){return this.y=i,this}setZ(i){return this.z=i,this}setComponent(i,t){switch(i){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+i)}return this}getComponent(i){switch(i){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+i)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(i){return this.x=i.x,this.y=i.y,this.z=i.z,this}add(i){return this.x+=i.x,this.y+=i.y,this.z+=i.z,this}addScalar(i){return this.x+=i,this.y+=i,this.z+=i,this}addVectors(i,t){return this.x=i.x+t.x,this.y=i.y+t.y,this.z=i.z+t.z,this}addScaledVector(i,t){return this.x+=i.x*t,this.y+=i.y*t,this.z+=i.z*t,this}sub(i){return this.x-=i.x,this.y-=i.y,this.z-=i.z,this}subScalar(i){return this.x-=i,this.y-=i,this.z-=i,this}subVectors(i,t){return this.x=i.x-t.x,this.y=i.y-t.y,this.z=i.z-t.z,this}multiply(i){return this.x*=i.x,this.y*=i.y,this.z*=i.z,this}multiplyScalar(i){return this.x*=i,this.y*=i,this.z*=i,this}multiplyVectors(i,t){return this.x=i.x*t.x,this.y=i.y*t.y,this.z=i.z*t.z,this}applyEuler(i){return this.applyQuaternion(Is.setFromEuler(i))}applyAxisAngle(i,t){return this.applyQuaternion(Is.setFromAxisAngle(i,t))}applyMatrix3(i){const t=this.x,e=this.y,n=this.z,r=i.elements;return this.x=r[0]*t+r[3]*e+r[6]*n,this.y=r[1]*t+r[4]*e+r[7]*n,this.z=r[2]*t+r[5]*e+r[8]*n,this}applyNormalMatrix(i){return this.applyMatrix3(i).normalize()}applyMatrix4(i){const t=this.x,e=this.y,n=this.z,r=i.elements,a=1/(r[3]*t+r[7]*e+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*e+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*e+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*e+r[10]*n+r[14])*a,this}applyQuaternion(i){const t=this.x,e=this.y,n=this.z,r=i.x,a=i.y,s=i.z,o=i.w,l=o*t+a*n-s*e,c=o*e+s*t-r*n,u=o*n+r*e-a*t,h=-r*t-a*e-s*n;return this.x=l*o+h*-r+c*-s-u*-a,this.y=c*o+h*-a+u*-r-l*-s,this.z=u*o+h*-s+l*-a-c*-r,this}project(i){return this.applyMatrix4(i.matrixWorldInverse).applyMatrix4(i.projectionMatrix)}unproject(i){return this.applyMatrix4(i.projectionMatrixInverse).applyMatrix4(i.matrixWorld)}transformDirection(i){const t=this.x,e=this.y,n=this.z,r=i.elements;return this.x=r[0]*t+r[4]*e+r[8]*n,this.y=r[1]*t+r[5]*e+r[9]*n,this.z=r[2]*t+r[6]*e+r[10]*n,this.normalize()}divide(i){return this.x/=i.x,this.y/=i.y,this.z/=i.z,this}divideScalar(i){return this.multiplyScalar(1/i)}min(i){return this.x=Math.min(this.x,i.x),this.y=Math.min(this.y,i.y),this.z=Math.min(this.z,i.z),this}max(i){return this.x=Math.max(this.x,i.x),this.y=Math.max(this.y,i.y),this.z=Math.max(this.z,i.z),this}clamp(i,t){return this.x=Math.max(i.x,Math.min(t.x,this.x)),this.y=Math.max(i.y,Math.min(t.y,this.y)),this.z=Math.max(i.z,Math.min(t.z,this.z)),this}clampScalar(i,t){return this.x=Math.max(i,Math.min(t,this.x)),this.y=Math.max(i,Math.min(t,this.y)),this.z=Math.max(i,Math.min(t,this.z)),this}clampLength(i,t){const e=this.length();return this.divideScalar(e||1).multiplyScalar(Math.max(i,Math.min(t,e)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(i){return this.x*i.x+this.y*i.y+this.z*i.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(i){return this.normalize().multiplyScalar(i)}lerp(i,t){return this.x+=(i.x-this.x)*t,this.y+=(i.y-this.y)*t,this.z+=(i.z-this.z)*t,this}lerpVectors(i,t,e){return this.x=i.x+(t.x-i.x)*e,this.y=i.y+(t.y-i.y)*e,this.z=i.z+(t.z-i.z)*e,this}cross(i){return this.crossVectors(this,i)}crossVectors(i,t){const e=i.x,n=i.y,r=i.z,a=t.x,s=t.y,o=t.z;return this.x=n*o-r*s,this.y=r*a-e*o,this.z=e*s-n*a,this}projectOnVector(i){const t=i.lengthSq();if(t===0)return this.set(0,0,0);const e=i.dot(this)/t;return this.copy(i).multiplyScalar(e)}projectOnPlane(i){return ra.copy(this).projectOnVector(i),this.sub(ra)}reflect(i){return this.sub(ra.copy(i).multiplyScalar(2*this.dot(i)))}angleTo(i){const t=Math.sqrt(this.lengthSq()*i.lengthSq());if(t===0)return Math.PI/2;const e=this.dot(i)/t;return Math.acos(Nt(e,-1,1))}distanceTo(i){return Math.sqrt(this.distanceToSquared(i))}distanceToSquared(i){const t=this.x-i.x,e=this.y-i.y,n=this.z-i.z;return t*t+e*e+n*n}manhattanDistanceTo(i){return Math.abs(this.x-i.x)+Math.abs(this.y-i.y)+Math.abs(this.z-i.z)}setFromSpherical(i){return this.setFromSphericalCoords(i.radius,i.phi,i.theta)}setFromSphericalCoords(i,t,e){const n=Math.sin(t)*i;return this.x=n*Math.sin(e),this.y=Math.cos(t)*i,this.z=n*Math.cos(e),this}setFromCylindrical(i){return this.setFromCylindricalCoords(i.radius,i.theta,i.y)}setFromCylindricalCoords(i,t,e){return this.x=i*Math.sin(t),this.y=e,this.z=i*Math.cos(t),this}setFromMatrixPosition(i){const t=i.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(i){const t=this.setFromMatrixColumn(i,0).length(),e=this.setFromMatrixColumn(i,1).length(),n=this.setFromMatrixColumn(i,2).length();return this.x=t,this.y=e,this.z=n,this}setFromMatrixColumn(i,t){return this.fromArray(i.elements,t*4)}setFromMatrix3Column(i,t){return this.fromArray(i.elements,t*3)}setFromEuler(i){return this.x=i._x,this.y=i._y,this.z=i._z,this}equals(i){return i.x===this.x&&i.y===this.y&&i.z===this.z}fromArray(i,t=0){return this.x=i[t],this.y=i[t+1],this.z=i[t+2],this}toArray(i=[],t=0){return i[t]=this.x,i[t+1]=this.y,i[t+2]=this.z,i}fromBufferAttribute(i,t){return this.x=i.getX(t),this.y=i.getY(t),this.z=i.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const i=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,e=Math.sqrt(1-i**2);return this.x=e*Math.cos(t),this.y=e*Math.sin(t),this.z=i,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ra=new oe,Is=new Yn;class nr{constructor(i=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=i,this.max=t}set(i,t){return this.min.copy(i),this.max.copy(t),this}setFromArray(i){let t=1/0,e=1/0,n=1/0,r=-1/0,a=-1/0,s=-1/0;for(let o=0,l=i.length;o<l;o+=3){const c=i[o],u=i[o+1],h=i[o+2];c<t&&(t=c),u<e&&(e=u),h<n&&(n=h),c>r&&(r=c),u>a&&(a=u),h>s&&(s=h)}return this.min.set(t,e,n),this.max.set(r,a,s),this}setFromBufferAttribute(i){let t=1/0,e=1/0,n=1/0,r=-1/0,a=-1/0,s=-1/0;for(let o=0,l=i.count;o<l;o++){const c=i.getX(o),u=i.getY(o),h=i.getZ(o);c<t&&(t=c),u<e&&(e=u),h<n&&(n=h),c>r&&(r=c),u>a&&(a=u),h>s&&(s=h)}return this.min.set(t,e,n),this.max.set(r,a,s),this}setFromPoints(i){this.makeEmpty();for(let t=0,e=i.length;t<e;t++)this.expandByPoint(i[t]);return this}setFromCenterAndSize(i,t){const e=In.copy(t).multiplyScalar(.5);return this.min.copy(i).sub(e),this.max.copy(i).add(e),this}setFromObject(i,t=!1){return this.makeEmpty(),this.expandByObject(i,t)}clone(){return new this.constructor().copy(this)}copy(i){return this.min.copy(i.min),this.max.copy(i.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(i){return this.isEmpty()?i.set(0,0,0):i.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(i){return this.isEmpty()?i.set(0,0,0):i.subVectors(this.max,this.min)}expandByPoint(i){return this.min.min(i),this.max.max(i),this}expandByVector(i){return this.min.sub(i),this.max.add(i),this}expandByScalar(i){return this.min.addScalar(-i),this.max.addScalar(i),this}expandByObject(i,t=!1){i.updateWorldMatrix(!1,!1);const e=i.geometry;if(e!==void 0)if(t&&e.attributes!=null&&e.attributes.position!==void 0){const r=e.attributes.position;for(let a=0,s=r.count;a<s;a++)In.fromBufferAttribute(r,a).applyMatrix4(i.matrixWorld),this.expandByPoint(In)}else e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox),aa.applyMatrix4(i.matrixWorld),this.union(aa);const n=i.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(i){return!(i.x<this.min.x||i.x>this.max.x||i.y<this.min.y||i.y>this.max.y||i.z<this.min.z||i.z>this.max.z)}containsBox(i){return this.min.x<=i.min.x&&i.max.x<=this.max.x&&this.min.y<=i.min.y&&i.max.y<=this.max.y&&this.min.z<=i.min.z&&i.max.z<=this.max.z}getParameter(i,t){return t.set((i.x-this.min.x)/(this.max.x-this.min.x),(i.y-this.min.y)/(this.max.y-this.min.y),(i.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(i){return!(i.max.x<this.min.x||i.min.x>this.max.x||i.max.y<this.min.y||i.min.y>this.max.y||i.max.z<this.min.z||i.min.z>this.max.z)}intersectsSphere(i){return this.clampPoint(i.center,In),In.distanceToSquared(i.center)<=i.radius*i.radius}intersectsPlane(i){let t,e;return i.normal.x>0?(t=i.normal.x*this.min.x,e=i.normal.x*this.max.x):(t=i.normal.x*this.max.x,e=i.normal.x*this.min.x),i.normal.y>0?(t+=i.normal.y*this.min.y,e+=i.normal.y*this.max.y):(t+=i.normal.y*this.max.y,e+=i.normal.y*this.min.y),i.normal.z>0?(t+=i.normal.z*this.min.z,e+=i.normal.z*this.max.z):(t+=i.normal.z*this.max.z,e+=i.normal.z*this.min.z),t<=-i.constant&&e>=-i.constant}intersectsTriangle(i){if(this.isEmpty())return!1;this.getCenter(Ii),dr.subVectors(this.max,Ii),ni.subVectors(i.a,Ii),ii.subVectors(i.b,Ii),ri.subVectors(i.c,Ii),wn.subVectors(ii,ni),Sn.subVectors(ri,ii),Fn.subVectors(ni,ri);let t=[0,-wn.z,wn.y,0,-Sn.z,Sn.y,0,-Fn.z,Fn.y,wn.z,0,-wn.x,Sn.z,0,-Sn.x,Fn.z,0,-Fn.x,-wn.y,wn.x,0,-Sn.y,Sn.x,0,-Fn.y,Fn.x,0];return!sa(t,ni,ii,ri,dr)||(t=[1,0,0,0,1,0,0,0,1],!sa(t,ni,ii,ri,dr))?!1:(pr.crossVectors(wn,Sn),t=[pr.x,pr.y,pr.z],sa(t,ni,ii,ri,dr))}clampPoint(i,t){return t.copy(i).clamp(this.min,this.max)}distanceToPoint(i){return In.copy(i).clamp(this.min,this.max).sub(i).length()}getBoundingSphere(i){return this.getCenter(i.center),i.radius=this.getSize(In).length()*.5,i}intersect(i){return this.min.max(i.min),this.max.min(i.max),this.isEmpty()&&this.makeEmpty(),this}union(i){return this.min.min(i.min),this.max.max(i.max),this}applyMatrix4(i){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(i),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(i),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(i),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(i),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(i),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(i),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(i),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(i),this.setFromPoints(pn),this)}translate(i){return this.min.add(i),this.max.add(i),this}equals(i){return i.min.equals(this.min)&&i.max.equals(this.max)}}const pn=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],In=new oe,aa=new nr,ni=new oe,ii=new oe,ri=new oe,wn=new oe,Sn=new oe,Fn=new oe,Ii=new oe,dr=new oe,pr=new oe,Un=new oe;function sa(f,i,t,e,n){for(let r=0,a=f.length-3;r<=a;r+=3){Un.fromArray(f,r);const s=n.x*Math.abs(Un.x)+n.y*Math.abs(Un.y)+n.z*Math.abs(Un.z),o=i.dot(Un),l=t.dot(Un),c=e.dot(Un);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>s)return!1}return!0}const _c=new nr,Fi=new oe,oa=new oe;class Gr{constructor(i=new oe,t=-1){this.center=i,this.radius=t}set(i,t){return this.center.copy(i),this.radius=t,this}setFromPoints(i,t){const e=this.center;t!==void 0?e.copy(t):_c.setFromPoints(i).getCenter(e);let n=0;for(let r=0,a=i.length;r<a;r++)n=Math.max(n,e.distanceToSquared(i[r]));return this.radius=Math.sqrt(n),this}copy(i){return this.center.copy(i.center),this.radius=i.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(i){return i.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(i){return i.distanceTo(this.center)-this.radius}intersectsSphere(i){const t=this.radius+i.radius;return i.center.distanceToSquared(this.center)<=t*t}intersectsBox(i){return i.intersectsSphere(this)}intersectsPlane(i){return Math.abs(i.distanceToPoint(this.center))<=this.radius}clampPoint(i,t){const e=this.center.distanceToSquared(i);return t.copy(i),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(i){return this.isEmpty()?(i.makeEmpty(),i):(i.set(this.center,this.center),i.expandByScalar(this.radius),i)}applyMatrix4(i){return this.center.applyMatrix4(i),this.radius=this.radius*i.getMaxScaleOnAxis(),this}translate(i){return this.center.add(i),this}expandByPoint(i){if(this.isEmpty())return this.center.copy(i),this.radius=0,this;Fi.subVectors(i,this.center);const t=Fi.lengthSq();if(t>this.radius*this.radius){const e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Fi,n/e),this.radius+=n}return this}union(i){return i.isEmpty()?this:this.isEmpty()?(this.copy(i),this):(this.center.equals(i.center)===!0?this.radius=Math.max(this.radius,i.radius):(oa.subVectors(i.center,this.center).setLength(i.radius),this.expandByPoint(Fi.copy(i.center).add(oa)),this.expandByPoint(Fi.copy(i.center).sub(oa))),this)}equals(i){return i.center.equals(this.center)&&i.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new oe,la=new oe,mr=new oe,En=new oe,ca=new oe,gr=new oe,ua=new oe;class Wo{constructor(i=new oe,t=new oe(0,0,-1)){this.origin=i,this.direction=t}set(i,t){return this.origin.copy(i),this.direction.copy(t),this}copy(i){return this.origin.copy(i.origin),this.direction.copy(i.direction),this}at(i,t){return t.copy(this.direction).multiplyScalar(i).add(this.origin)}lookAt(i){return this.direction.copy(i).sub(this.origin).normalize(),this}recast(i){return this.origin.copy(this.at(i,mn)),this}closestPointToPoint(i,t){t.subVectors(i,this.origin);const e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(e).add(this.origin)}distanceToPoint(i){return Math.sqrt(this.distanceSqToPoint(i))}distanceSqToPoint(i){const t=mn.subVectors(i,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(i):(mn.copy(this.direction).multiplyScalar(t).add(this.origin),mn.distanceToSquared(i))}distanceSqToSegment(i,t,e,n){la.copy(i).add(t).multiplyScalar(.5),mr.copy(t).sub(i).normalize(),En.copy(this.origin).sub(la);const r=i.distanceTo(t)*.5,a=-this.direction.dot(mr),s=En.dot(this.direction),o=-En.dot(mr),l=En.lengthSq(),c=Math.abs(1-a*a);let u,h,d,g;if(c>0)if(u=a*o-s,h=a*s-o,g=r*c,u>=0)if(h>=-g)if(h<=g){const m=1/c;u*=m,h*=m,d=u*(u+a*h+2*s)+h*(a*u+h+2*o)+l}else h=r,u=Math.max(0,-(a*h+s)),d=-u*u+h*(h+2*o)+l;else h=-r,u=Math.max(0,-(a*h+s)),d=-u*u+h*(h+2*o)+l;else h<=-g?(u=Math.max(0,-(-a*r+s)),h=u>0?-r:Math.min(Math.max(-r,-o),r),d=-u*u+h*(h+2*o)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-o),r),d=h*(h+2*o)+l):(u=Math.max(0,-(a*r+s)),h=u>0?r:Math.min(Math.max(-r,-o),r),d=-u*u+h*(h+2*o)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+s)),d=-u*u+h*(h+2*o)+l;return e&&e.copy(this.direction).multiplyScalar(u).add(this.origin),n&&n.copy(mr).multiplyScalar(h).add(la),d}intersectSphere(i,t){mn.subVectors(i.center,this.origin);const e=mn.dot(this.direction),n=mn.dot(mn)-e*e,r=i.radius*i.radius;if(n>r)return null;const a=Math.sqrt(r-n),s=e-a,o=e+a;return s<0&&o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(i){return this.distanceSqToPoint(i.center)<=i.radius*i.radius}distanceToPlane(i){const t=i.normal.dot(this.direction);if(t===0)return i.distanceToPoint(this.origin)===0?0:null;const e=-(this.origin.dot(i.normal)+i.constant)/t;return e>=0?e:null}intersectPlane(i,t){const e=this.distanceToPlane(i);return e===null?null:this.at(e,t)}intersectsPlane(i){const t=i.distanceToPoint(this.origin);return t===0||i.normal.dot(this.direction)*t<0}intersectBox(i,t){let e,n,r,a,s,o;const l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(e=(i.min.x-h.x)*l,n=(i.max.x-h.x)*l):(e=(i.max.x-h.x)*l,n=(i.min.x-h.x)*l),c>=0?(r=(i.min.y-h.y)*c,a=(i.max.y-h.y)*c):(r=(i.max.y-h.y)*c,a=(i.min.y-h.y)*c),e>a||r>n||((r>e||isNaN(e))&&(e=r),(a<n||isNaN(n))&&(n=a),u>=0?(s=(i.min.z-h.z)*u,o=(i.max.z-h.z)*u):(s=(i.max.z-h.z)*u,o=(i.min.z-h.z)*u),e>o||s>n)||((s>e||e!==e)&&(e=s),(o<n||n!==n)&&(n=o),n<0)?null:this.at(e>=0?e:n,t)}intersectsBox(i){return this.intersectBox(i,mn)!==null}intersectTriangle(i,t,e,n,r){ca.subVectors(t,i),gr.subVectors(e,i),ua.crossVectors(ca,gr);let a=this.direction.dot(ua),s;if(a>0){if(n)return null;s=1}else if(a<0)s=-1,a=-a;else return null;En.subVectors(this.origin,i);const o=s*this.direction.dot(gr.crossVectors(En,gr));if(o<0)return null;const l=s*this.direction.dot(ca.cross(En));if(l<0||o+l>a)return null;const c=-s*En.dot(ua);return c<0?null:this.at(c/a,r)}applyMatrix4(i){return this.origin.applyMatrix4(i),this.direction.transformDirection(i),this}equals(i){return i.origin.equals(this.origin)&&i.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(i,t,e,n,r,a,s,o,l,c,u,h,d,g,m,p){const v=this.elements;return v[0]=i,v[4]=t,v[8]=e,v[12]=n,v[1]=r,v[5]=a,v[9]=s,v[13]=o,v[2]=l,v[6]=c,v[10]=u,v[14]=h,v[3]=d,v[7]=g,v[11]=m,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(i){const t=this.elements,e=i.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(i){const t=this.elements,e=i.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(i){const t=i.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(i,t,e){return i.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this}makeBasis(i,t,e){return this.set(i.x,t.x,e.x,0,i.y,t.y,e.y,0,i.z,t.z,e.z,0,0,0,0,1),this}extractRotation(i){const t=this.elements,e=i.elements,n=1/ai.setFromMatrixColumn(i,0).length(),r=1/ai.setFromMatrixColumn(i,1).length(),a=1/ai.setFromMatrixColumn(i,2).length();return t[0]=e[0]*n,t[1]=e[1]*n,t[2]=e[2]*n,t[3]=0,t[4]=e[4]*r,t[5]=e[5]*r,t[6]=e[6]*r,t[7]=0,t[8]=e[8]*a,t[9]=e[9]*a,t[10]=e[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(i){const t=this.elements,e=i.x,n=i.y,r=i.z,a=Math.cos(e),s=Math.sin(e),o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(i.order==="XYZ"){const h=a*c,d=a*u,g=s*c,m=s*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=d+g*l,t[5]=h-m*l,t[9]=-s*o,t[2]=m-h*l,t[6]=g+d*l,t[10]=a*o}else if(i.order==="YXZ"){const h=o*c,d=o*u,g=l*c,m=l*u;t[0]=h+m*s,t[4]=g*s-d,t[8]=a*l,t[1]=a*u,t[5]=a*c,t[9]=-s,t[2]=d*s-g,t[6]=m+h*s,t[10]=a*o}else if(i.order==="ZXY"){const h=o*c,d=o*u,g=l*c,m=l*u;t[0]=h-m*s,t[4]=-a*u,t[8]=g+d*s,t[1]=d+g*s,t[5]=a*c,t[9]=m-h*s,t[2]=-a*l,t[6]=s,t[10]=a*o}else if(i.order==="ZYX"){const h=a*c,d=a*u,g=s*c,m=s*u;t[0]=o*c,t[4]=g*l-d,t[8]=h*l+m,t[1]=o*u,t[5]=m*l+h,t[9]=d*l-g,t[2]=-l,t[6]=s*o,t[10]=a*o}else if(i.order==="YZX"){const h=a*o,d=a*l,g=s*o,m=s*l;t[0]=o*c,t[4]=m-h*u,t[8]=g*u+d,t[1]=u,t[5]=a*c,t[9]=-s*c,t[2]=-l*c,t[6]=d*u+g,t[10]=h-m*u}else if(i.order==="XZY"){const h=a*o,d=a*l,g=s*o,m=s*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+m,t[5]=a*c,t[9]=d*u-g,t[2]=g*u-d,t[6]=s*c,t[10]=m*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(i){return this.compose(xc,i,yc)}lookAt(i,t,e){const n=this.elements;return Vt.subVectors(i,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Tn.crossVectors(e,Vt),Tn.lengthSq()===0&&(Math.abs(e.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Tn.crossVectors(e,Vt)),Tn.normalize(),vr.crossVectors(Vt,Tn),n[0]=Tn.x,n[4]=vr.x,n[8]=Vt.x,n[1]=Tn.y,n[5]=vr.y,n[9]=Vt.y,n[2]=Tn.z,n[6]=vr.z,n[10]=Vt.z,this}multiply(i){return this.multiplyMatrices(this,i)}premultiply(i){return this.multiplyMatrices(i,this)}multiplyMatrices(i,t){const e=i.elements,n=t.elements,r=this.elements,a=e[0],s=e[4],o=e[8],l=e[12],c=e[1],u=e[5],h=e[9],d=e[13],g=e[2],m=e[6],p=e[10],v=e[14],x=e[3],_=e[7],b=e[11],y=e[15],w=n[0],E=n[4],M=n[8],A=n[12],L=n[1],I=n[5],N=n[9],P=n[13],U=n[2],k=n[6],V=n[10],j=n[14],R=n[3],q=n[7],X=n[11],H=n[15];return r[0]=a*w+s*L+o*U+l*R,r[4]=a*E+s*I+o*k+l*q,r[8]=a*M+s*N+o*V+l*X,r[12]=a*A+s*P+o*j+l*H,r[1]=c*w+u*L+h*U+d*R,r[5]=c*E+u*I+h*k+d*q,r[9]=c*M+u*N+h*V+d*X,r[13]=c*A+u*P+h*j+d*H,r[2]=g*w+m*L+p*U+v*R,r[6]=g*E+m*I+p*k+v*q,r[10]=g*M+m*N+p*V+v*X,r[14]=g*A+m*P+p*j+v*H,r[3]=x*w+_*L+b*U+y*R,r[7]=x*E+_*I+b*k+y*q,r[11]=x*M+_*N+b*V+y*X,r[15]=x*A+_*P+b*j+y*H,this}multiplyScalar(i){const t=this.elements;return t[0]*=i,t[4]*=i,t[8]*=i,t[12]*=i,t[1]*=i,t[5]*=i,t[9]*=i,t[13]*=i,t[2]*=i,t[6]*=i,t[10]*=i,t[14]*=i,t[3]*=i,t[7]*=i,t[11]*=i,t[15]*=i,this}determinant(){const i=this.elements,t=i[0],e=i[4],n=i[8],r=i[12],a=i[1],s=i[5],o=i[9],l=i[13],c=i[2],u=i[6],h=i[10],d=i[14],g=i[3],m=i[7],p=i[11],v=i[15];return g*(+r*o*u-n*l*u-r*s*h+e*l*h+n*s*d-e*o*d)+m*(+t*o*d-t*l*h+r*a*h-n*a*d+n*l*c-r*o*c)+p*(+t*l*u-t*s*d-r*a*u+e*a*d+r*s*c-e*l*c)+v*(-n*s*c-t*o*u+t*s*h+n*a*u-e*a*h+e*o*c)}transpose(){const i=this.elements;let t;return t=i[1],i[1]=i[4],i[4]=t,t=i[2],i[2]=i[8],i[8]=t,t=i[6],i[6]=i[9],i[9]=t,t=i[3],i[3]=i[12],i[12]=t,t=i[7],i[7]=i[13],i[13]=t,t=i[11],i[11]=i[14],i[14]=t,this}setPosition(i,t,e){const n=this.elements;return i.isVector3?(n[12]=i.x,n[13]=i.y,n[14]=i.z):(n[12]=i,n[13]=t,n[14]=e),this}invert(){const i=this.elements,t=i[0],e=i[1],n=i[2],r=i[3],a=i[4],s=i[5],o=i[6],l=i[7],c=i[8],u=i[9],h=i[10],d=i[11],g=i[12],m=i[13],p=i[14],v=i[15],x=u*p*l-m*h*l+m*o*d-s*p*d-u*o*v+s*h*v,_=g*h*l-c*p*l-g*o*d+a*p*d+c*o*v-a*h*v,b=c*m*l-g*u*l+g*s*d-a*m*d-c*s*v+a*u*v,y=g*u*o-c*m*o-g*s*h+a*m*h+c*s*p-a*u*p,w=t*x+e*_+n*b+r*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return i[0]=x*E,i[1]=(m*h*r-u*p*r-m*n*d+e*p*d+u*n*v-e*h*v)*E,i[2]=(s*p*r-m*o*r+m*n*l-e*p*l-s*n*v+e*o*v)*E,i[3]=(u*o*r-s*h*r-u*n*l+e*h*l+s*n*d-e*o*d)*E,i[4]=_*E,i[5]=(c*p*r-g*h*r+g*n*d-t*p*d-c*n*v+t*h*v)*E,i[6]=(g*o*r-a*p*r-g*n*l+t*p*l+a*n*v-t*o*v)*E,i[7]=(a*h*r-c*o*r+c*n*l-t*h*l-a*n*d+t*o*d)*E,i[8]=b*E,i[9]=(g*u*r-c*m*r-g*e*d+t*m*d+c*e*v-t*u*v)*E,i[10]=(a*m*r-g*s*r+g*e*l-t*m*l-a*e*v+t*s*v)*E,i[11]=(c*s*r-a*u*r-c*e*l+t*u*l+a*e*d-t*s*d)*E,i[12]=y*E,i[13]=(c*m*n-g*u*n+g*e*h-t*m*h-c*e*p+t*u*p)*E,i[14]=(g*s*n-a*m*n-g*e*o+t*m*o+a*e*p-t*s*p)*E,i[15]=(a*u*n-c*s*n+c*e*o-t*u*o-a*e*h+t*s*h)*E,this}scale(i){const t=this.elements,e=i.x,n=i.y,r=i.z;return t[0]*=e,t[4]*=n,t[8]*=r,t[1]*=e,t[5]*=n,t[9]*=r,t[2]*=e,t[6]*=n,t[10]*=r,t[3]*=e,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){const i=this.elements,t=i[0]*i[0]+i[1]*i[1]+i[2]*i[2],e=i[4]*i[4]+i[5]*i[5]+i[6]*i[6],n=i[8]*i[8]+i[9]*i[9]+i[10]*i[10];return Math.sqrt(Math.max(t,e,n))}makeTranslation(i,t,e){return this.set(1,0,0,i,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(i){const t=Math.cos(i),e=Math.sin(i);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(i){const t=Math.cos(i),e=Math.sin(i);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(i){const t=Math.cos(i),e=Math.sin(i);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(i,t){const e=Math.cos(t),n=Math.sin(t),r=1-e,a=i.x,s=i.y,o=i.z,l=r*a,c=r*s;return this.set(l*a+e,l*s-n*o,l*o+n*s,0,l*s+n*o,c*s+e,c*o-n*a,0,l*o-n*s,c*o+n*a,r*o*o+e,0,0,0,0,1),this}makeScale(i,t,e){return this.set(i,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(i,t,e,n,r,a){return this.set(1,e,r,0,i,1,a,0,t,n,1,0,0,0,0,1),this}compose(i,t,e){const n=this.elements,r=t._x,a=t._y,s=t._z,o=t._w,l=r+r,c=a+a,u=s+s,h=r*l,d=r*c,g=r*u,m=a*c,p=a*u,v=s*u,x=o*l,_=o*c,b=o*u,y=e.x,w=e.y,E=e.z;return n[0]=(1-(m+v))*y,n[1]=(d+b)*y,n[2]=(g-_)*y,n[3]=0,n[4]=(d-b)*w,n[5]=(1-(h+v))*w,n[6]=(p+x)*w,n[7]=0,n[8]=(g+_)*E,n[9]=(p-x)*E,n[10]=(1-(h+m))*E,n[11]=0,n[12]=i.x,n[13]=i.y,n[14]=i.z,n[15]=1,this}decompose(i,t,e){const n=this.elements;let r=ai.set(n[0],n[1],n[2]).length();const a=ai.set(n[4],n[5],n[6]).length(),s=ai.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),i.x=n[12],i.y=n[13],i.z=n[14],Qt.copy(this);const l=1/r,c=1/a,u=1/s;return Qt.elements[0]*=l,Qt.elements[1]*=l,Qt.elements[2]*=l,Qt.elements[4]*=c,Qt.elements[5]*=c,Qt.elements[6]*=c,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),e.x=r,e.y=a,e.z=s,this}makePerspective(i,t,e,n,r,a){const s=this.elements,o=2*r/(t-i),l=2*r/(e-n),c=(t+i)/(t-i),u=(e+n)/(e-n),h=-(a+r)/(a-r),d=-2*a*r/(a-r);return s[0]=o,s[4]=0,s[8]=c,s[12]=0,s[1]=0,s[5]=l,s[9]=u,s[13]=0,s[2]=0,s[6]=0,s[10]=h,s[14]=d,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(i,t,e,n,r,a){const s=this.elements,o=1/(t-i),l=1/(e-n),c=1/(a-r),u=(t+i)*o,h=(e+n)*l,d=(a+r)*c;return s[0]=2*o,s[4]=0,s[8]=0,s[12]=-u,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-h,s[2]=0,s[6]=0,s[10]=-2*c,s[14]=-d,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(i){const t=this.elements,e=i.elements;for(let n=0;n<16;n++)if(t[n]!==e[n])return!1;return!0}fromArray(i,t=0){for(let e=0;e<16;e++)this.elements[e]=i[e+t];return this}toArray(i=[],t=0){const e=this.elements;return i[t]=e[0],i[t+1]=e[1],i[t+2]=e[2],i[t+3]=e[3],i[t+4]=e[4],i[t+5]=e[5],i[t+6]=e[6],i[t+7]=e[7],i[t+8]=e[8],i[t+9]=e[9],i[t+10]=e[10],i[t+11]=e[11],i[t+12]=e[12],i[t+13]=e[13],i[t+14]=e[14],i[t+15]=e[15],i}}const ai=new oe,Qt=new xt,xc=new oe(0,0,0),yc=new oe(1,1,1),Tn=new oe,vr=new oe,Vt=new oe,Fs=new xt,Us=new Yn;class ir{constructor(i=0,t=0,e=0,n=ir.DefaultOrder){this.isEuler=!0,this._x=i,this._y=t,this._z=e,this._order=n}get x(){return this._x}set x(i){this._x=i,this._onChangeCallback()}get y(){return this._y}set y(i){this._y=i,this._onChangeCallback()}get z(){return this._z}set z(i){this._z=i,this._onChangeCallback()}get order(){return this._order}set order(i){this._order=i,this._onChangeCallback()}set(i,t,e,n=this._order){return this._x=i,this._y=t,this._z=e,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(i){return this._x=i._x,this._y=i._y,this._z=i._z,this._order=i._order,this._onChangeCallback(),this}setFromRotationMatrix(i,t=this._order,e=!0){const n=i.elements,r=n[0],a=n[4],s=n[8],o=n[1],l=n[5],c=n[9],u=n[2],h=n[6],d=n[10];switch(t){case"XYZ":this._y=Math.asin(Nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(i,t,e){return Fs.makeRotationFromQuaternion(i),this.setFromRotationMatrix(Fs,t,e)}setFromVector3(i,t=this._order){return this.set(i.x,i.y,i.z,t)}reorder(i){return Us.setFromEuler(this),this.setFromQuaternion(Us,i)}equals(i){return i._x===this._x&&i._y===this._y&&i._z===this._z&&i._order===this._order}fromArray(i){return this._x=i[0],this._y=i[1],this._z=i[2],i[3]!==void 0&&(this._order=i[3]),this._onChangeCallback(),this}toArray(i=[],t=0){return i[t]=this._x,i[t+1]=this._y,i[t+2]=this._z,i[t+3]=this._order,i}_onChange(i){return this._onChangeCallback=i,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}toVector3(){console.error("THREE.Euler: .toVector3() has been removed. Use Vector3.setFromEuler() instead")}}ir.DefaultOrder="XYZ";ir.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class Xo{constructor(){this.mask=1}set(i){this.mask=(1<<i|0)>>>0}enable(i){this.mask|=1<<i|0}enableAll(){this.mask=-1}toggle(i){this.mask^=1<<i|0}disable(i){this.mask&=~(1<<i|0)}disableAll(){this.mask=0}test(i){return(this.mask&i.mask)!==0}isEnabled(i){return(this.mask&(1<<i|0))!==0}}let bc=0;const Bs=new oe,si=new Yn,gn=new xt,_r=new oe,Ui=new oe,Mc=new oe,wc=new Yn,Os=new oe(1,0,0),Ns=new oe(0,1,0),zs=new oe(0,0,1),Sc={type:"added"},Gs={type:"removed"};class Lt extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DefaultUp.clone();const i=new oe,t=new ir,e=new Yn,n=new oe(1,1,1);function r(){e.setFromEuler(t,!1)}function a(){t.setFromQuaternion(e,void 0,!1)}t._onChange(r),e._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:i},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ht}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Lt.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Lt.DefaultMatrixWorldAutoUpdate,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(i){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(i),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(i){return this.quaternion.premultiply(i),this}setRotationFromAxisAngle(i,t){this.quaternion.setFromAxisAngle(i,t)}setRotationFromEuler(i){this.quaternion.setFromEuler(i,!0)}setRotationFromMatrix(i){this.quaternion.setFromRotationMatrix(i)}setRotationFromQuaternion(i){this.quaternion.copy(i)}rotateOnAxis(i,t){return si.setFromAxisAngle(i,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(i,t){return si.setFromAxisAngle(i,t),this.quaternion.premultiply(si),this}rotateX(i){return this.rotateOnAxis(Os,i)}rotateY(i){return this.rotateOnAxis(Ns,i)}rotateZ(i){return this.rotateOnAxis(zs,i)}translateOnAxis(i,t){return Bs.copy(i).applyQuaternion(this.quaternion),this.position.add(Bs.multiplyScalar(t)),this}translateX(i){return this.translateOnAxis(Os,i)}translateY(i){return this.translateOnAxis(Ns,i)}translateZ(i){return this.translateOnAxis(zs,i)}localToWorld(i){return this.updateWorldMatrix(!0,!1),i.applyMatrix4(this.matrixWorld)}worldToLocal(i){return this.updateWorldMatrix(!0,!1),i.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(i,t,e){i.isVector3?_r.copy(i):_r.set(i,t,e);const n=this.parent;this.updateWorldMatrix(!0,!1),Ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Ui,_r,this.up):gn.lookAt(_r,Ui,this.up),this.quaternion.setFromRotationMatrix(gn),n&&(gn.extractRotation(n.matrixWorld),si.setFromRotationMatrix(gn),this.quaternion.premultiply(si.invert()))}add(i){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return i===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",i),this):(i&&i.isObject3D?(i.parent!==null&&i.parent.remove(i),i.parent=this,this.children.push(i),i.dispatchEvent(Sc)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",i),this)}remove(i){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}const t=this.children.indexOf(i);return t!==-1&&(i.parent=null,this.children.splice(t,1),i.dispatchEvent(Gs)),this}removeFromParent(){const i=this.parent;return i!==null&&i.remove(this),this}clear(){for(let i=0;i<this.children.length;i++){const t=this.children[i];t.parent=null,t.dispatchEvent(Gs)}return this.children.length=0,this}attach(i){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),i.parent!==null&&(i.parent.updateWorldMatrix(!0,!1),gn.multiply(i.parent.matrixWorld)),i.applyMatrix4(gn),this.add(i),i.updateWorldMatrix(!1,!0),this}getObjectById(i){return this.getObjectByProperty("id",i)}getObjectByName(i){return this.getObjectByProperty("name",i)}getObjectByProperty(i,t){if(this[i]===t)return this;for(let e=0,n=this.children.length;e<n;e++){const a=this.children[e].getObjectByProperty(i,t);if(a!==void 0)return a}}getObjectsByProperty(i,t){let e=[];this[i]===t&&e.push(this);for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectsByProperty(i,t);a.length>0&&(e=e.concat(a))}return e}getWorldPosition(i){return this.updateWorldMatrix(!0,!1),i.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(i){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,i,Mc),i}getWorldScale(i){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,wc,i),i}getWorldDirection(i){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return i.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(i){i(this);const t=this.children;for(let e=0,n=t.length;e<n;e++)t[e].traverse(i)}traverseVisible(i){if(this.visible===!1)return;i(this);const t=this.children;for(let e=0,n=t.length;e<n;e++)t[e].traverseVisible(i)}traverseAncestors(i){const t=this.parent;t!==null&&(i(t),t.traverseAncestors(i))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(i){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,i=!0);const t=this.children;for(let e=0,n=t.length;e<n;e++){const r=t[e];(r.matrixWorldAutoUpdate===!0||i===!0)&&r.updateMatrixWorld(i)}}updateWorldMatrix(i,t){const e=this.parent;if(i===!0&&e!==null&&e.matrixWorldAutoUpdate===!0&&e.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const n=this.children;for(let r=0,a=n.length;r<a;r++){const s=n[r];s.matrixWorldAutoUpdate===!0&&s.updateWorldMatrix(!1,!0)}}}toJSON(i){const t=i===void 0||typeof i=="string",e={};t&&(i={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()));function r(s,o){return s[o.uuid]===void 0&&(s[o.uuid]=o.toJSON(i)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(i).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(i).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(i.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const o=s.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){const u=o[l];r(i.shapes,u)}else r(i.shapes,o)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(i.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let o=0,l=this.material.length;o<l;o++)s.push(r(i.materials,this.material[o]));n.material=s}else n.material=r(i.materials,this.material);if(this.children.length>0){n.children=[];for(let s=0;s<this.children.length;s++)n.children.push(this.children[s].toJSON(i).object)}if(this.animations.length>0){n.animations=[];for(let s=0;s<this.animations.length;s++){const o=this.animations[s];n.animations.push(r(i.animations,o))}}if(t){const s=a(i.geometries),o=a(i.materials),l=a(i.textures),c=a(i.images),u=a(i.shapes),h=a(i.skeletons),d=a(i.animations),g=a(i.nodes);s.length>0&&(e.geometries=s),o.length>0&&(e.materials=o),l.length>0&&(e.textures=l),c.length>0&&(e.images=c),u.length>0&&(e.shapes=u),h.length>0&&(e.skeletons=h),d.length>0&&(e.animations=d),g.length>0&&(e.nodes=g)}return e.object=n,e;function a(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}}clone(i){return new this.constructor().copy(this,i)}copy(i,t=!0){if(this.name=i.name,this.up.copy(i.up),this.position.copy(i.position),this.rotation.order=i.rotation.order,this.quaternion.copy(i.quaternion),this.scale.copy(i.scale),this.matrix.copy(i.matrix),this.matrixWorld.copy(i.matrixWorld),this.matrixAutoUpdate=i.matrixAutoUpdate,this.matrixWorldNeedsUpdate=i.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=i.matrixWorldAutoUpdate,this.layers.mask=i.layers.mask,this.visible=i.visible,this.castShadow=i.castShadow,this.receiveShadow=i.receiveShadow,this.frustumCulled=i.frustumCulled,this.renderOrder=i.renderOrder,this.userData=JSON.parse(JSON.stringify(i.userData)),t===!0)for(let e=0;e<i.children.length;e++){const n=i.children[e];this.add(n.clone())}return this}}Lt.DefaultUp=new oe(0,1,0);Lt.DefaultMatrixAutoUpdate=!0;Lt.DefaultMatrixWorldAutoUpdate=!0;const en=new oe,vn=new oe,ha=new oe,_n=new oe,oi=new oe,li=new oe,Vs=new oe,fa=new oe,da=new oe,pa=new oe;class xn{constructor(i=new oe,t=new oe,e=new oe){this.a=i,this.b=t,this.c=e}static getNormal(i,t,e,n){n.subVectors(e,t),en.subVectors(i,t),n.cross(en);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(i,t,e,n,r){en.subVectors(n,t),vn.subVectors(e,t),ha.subVectors(i,t);const a=en.dot(en),s=en.dot(vn),o=en.dot(ha),l=vn.dot(vn),c=vn.dot(ha),u=a*l-s*s;if(u===0)return r.set(-2,-1,-1);const h=1/u,d=(l*o-s*c)*h,g=(a*c-s*o)*h;return r.set(1-d-g,g,d)}static containsPoint(i,t,e,n){return this.getBarycoord(i,t,e,n,_n),_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getUV(i,t,e,n,r,a,s,o){return this.getBarycoord(i,t,e,n,_n),o.set(0,0),o.addScaledVector(r,_n.x),o.addScaledVector(a,_n.y),o.addScaledVector(s,_n.z),o}static isFrontFacing(i,t,e,n){return en.subVectors(e,t),vn.subVectors(i,t),en.cross(vn).dot(n)<0}set(i,t,e){return this.a.copy(i),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(i,t,e,n){return this.a.copy(i[t]),this.b.copy(i[e]),this.c.copy(i[n]),this}setFromAttributeAndIndices(i,t,e,n){return this.a.fromBufferAttribute(i,t),this.b.fromBufferAttribute(i,e),this.c.fromBufferAttribute(i,n),this}clone(){return new this.constructor().copy(this)}copy(i){return this.a.copy(i.a),this.b.copy(i.b),this.c.copy(i.c),this}getArea(){return en.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),en.cross(vn).length()*.5}getMidpoint(i){return i.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(i){return xn.getNormal(this.a,this.b,this.c,i)}getPlane(i){return i.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(i,t){return xn.getBarycoord(i,this.a,this.b,this.c,t)}getUV(i,t,e,n,r){return xn.getUV(i,this.a,this.b,this.c,t,e,n,r)}containsPoint(i){return xn.containsPoint(i,this.a,this.b,this.c)}isFrontFacing(i){return xn.isFrontFacing(this.a,this.b,this.c,i)}intersectsBox(i){return i.intersectsTriangle(this)}closestPointToPoint(i,t){const e=this.a,n=this.b,r=this.c;let a,s;oi.subVectors(n,e),li.subVectors(r,e),fa.subVectors(i,e);const o=oi.dot(fa),l=li.dot(fa);if(o<=0&&l<=0)return t.copy(e);da.subVectors(i,n);const c=oi.dot(da),u=li.dot(da);if(c>=0&&u<=c)return t.copy(n);const h=o*u-c*l;if(h<=0&&o>=0&&c<=0)return a=o/(o-c),t.copy(e).addScaledVector(oi,a);pa.subVectors(i,r);const d=oi.dot(pa),g=li.dot(pa);if(g>=0&&d<=g)return t.copy(r);const m=d*l-o*g;if(m<=0&&l>=0&&g<=0)return s=l/(l-g),t.copy(e).addScaledVector(li,s);const p=c*g-d*u;if(p<=0&&u-c>=0&&d-g>=0)return Vs.subVectors(r,n),s=(u-c)/(u-c+(d-g)),t.copy(n).addScaledVector(Vs,s);const v=1/(p+m+h);return a=m*v,s=h*v,t.copy(e).addScaledVector(oi,a).addScaledVector(li,s)}equals(i){return i.a.equals(this.a)&&i.b.equals(this.b)&&i.c.equals(this.c)}}let Ec=0;class rr extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ec++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=yi,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Fo,this.blendDst=Uo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(i){this._alphaTest>0!=i>0&&this.version++,this._alphaTest=i}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(i){if(i!==void 0)for(const t in i){const e=i[t];if(e===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}const n=this[t];if(n===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}n&&n.isColor?n.set(e):n&&n.isVector3&&e&&e.isVector3?n.copy(e):this[t]=e}}toJSON(i){const t=i===void 0||typeof i=="string";t&&(i={textures:{},images:{}});const e={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(i).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(i).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(i).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(e.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(i).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(i).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(i).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(i).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(i).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(i).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(i).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(i).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(i).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(i).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(i).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(i).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(i).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(i).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(i).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(i).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(i).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(i).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(i).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(i).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.shadowSide!==null&&(e.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(e.blending=this.blending),this.side!==Wn&&(e.side=this.side),this.vertexColors&&(e.vertexColors=!0),this.opacity<1&&(e.opacity=this.opacity),this.transparent===!0&&(e.transparent=this.transparent),e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.stencilWrite=this.stencilWrite,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(e.rotation=this.rotation),this.polygonOffset===!0&&(e.polygonOffset=!0),this.polygonOffsetFactor!==0&&(e.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(e.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(e.linewidth=this.linewidth),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.dithering===!0&&(e.dithering=!0),this.alphaTest>0&&(e.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(e.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(e.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(e.wireframe=this.wireframe),this.wireframeLinewidth>1&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(e.flatShading=this.flatShading),this.visible===!1&&(e.visible=!1),this.toneMapped===!1&&(e.toneMapped=!1),this.fog===!1&&(e.fog=!1),Object.keys(this.userData).length>0&&(e.userData=this.userData);function n(r){const a=[];for(const s in r){const o=r[s];delete o.metadata,a.push(o)}return a}if(t){const r=n(i.textures),a=n(i.images);r.length>0&&(e.textures=r),a.length>0&&(e.images=a)}return e}clone(){return new this.constructor().copy(this)}copy(i){this.name=i.name,this.blending=i.blending,this.side=i.side,this.vertexColors=i.vertexColors,this.opacity=i.opacity,this.transparent=i.transparent,this.blendSrc=i.blendSrc,this.blendDst=i.blendDst,this.blendEquation=i.blendEquation,this.blendSrcAlpha=i.blendSrcAlpha,this.blendDstAlpha=i.blendDstAlpha,this.blendEquationAlpha=i.blendEquationAlpha,this.depthFunc=i.depthFunc,this.depthTest=i.depthTest,this.depthWrite=i.depthWrite,this.stencilWriteMask=i.stencilWriteMask,this.stencilFunc=i.stencilFunc,this.stencilRef=i.stencilRef,this.stencilFuncMask=i.stencilFuncMask,this.stencilFail=i.stencilFail,this.stencilZFail=i.stencilZFail,this.stencilZPass=i.stencilZPass,this.stencilWrite=i.stencilWrite;const t=i.clippingPlanes;let e=null;if(t!==null){const n=t.length;e=new Array(n);for(let r=0;r!==n;++r)e[r]=t[r].clone()}return this.clippingPlanes=e,this.clipIntersection=i.clipIntersection,this.clipShadows=i.clipShadows,this.shadowSide=i.shadowSide,this.colorWrite=i.colorWrite,this.precision=i.precision,this.polygonOffset=i.polygonOffset,this.polygonOffsetFactor=i.polygonOffsetFactor,this.polygonOffsetUnits=i.polygonOffsetUnits,this.dithering=i.dithering,this.alphaTest=i.alphaTest,this.alphaToCoverage=i.alphaToCoverage,this.premultipliedAlpha=i.premultipliedAlpha,this.visible=i.visible,this.toneMapped=i.toneMapped,this.userData=JSON.parse(JSON.stringify(i.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(i){i===!0&&this.version++}}class qo extends rr{constructor(i){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(i)}copy(i){return super.copy(i),this.color.copy(i.color),this.map=i.map,this.lightMap=i.lightMap,this.lightMapIntensity=i.lightMapIntensity,this.aoMap=i.aoMap,this.aoMapIntensity=i.aoMapIntensity,this.specularMap=i.specularMap,this.alphaMap=i.alphaMap,this.envMap=i.envMap,this.combine=i.combine,this.reflectivity=i.reflectivity,this.refractionRatio=i.refractionRatio,this.wireframe=i.wireframe,this.wireframeLinewidth=i.wireframeLinewidth,this.wireframeLinecap=i.wireframeLinecap,this.wireframeLinejoin=i.wireframeLinejoin,this.fog=i.fog,this}}const _t=new oe,xr=new Qe;class Jt{constructor(i,t,e=!1){if(Array.isArray(i))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=i,this.itemSize=t,this.count=i!==void 0?i.length/t:0,this.normalized=e,this.usage=Ls,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(i){i===!0&&this.version++}setUsage(i){return this.usage=i,this}copy(i){return this.name=i.name,this.array=new i.array.constructor(i.array),this.itemSize=i.itemSize,this.count=i.count,this.normalized=i.normalized,this.usage=i.usage,this}copyAt(i,t,e){i*=this.itemSize,e*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[i+n]=t.array[e+n];return this}copyArray(i){return this.array.set(i),this}applyMatrix3(i){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(i),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(i),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(i){for(let t=0,e=this.count;t<e;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(i),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(i){for(let t=0,e=this.count;t<e;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(i),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(i){for(let t=0,e=this.count;t<e;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(i),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(i,t=0){return this.array.set(i,t),this}getX(i){let t=this.array[i*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(i,t){return this.normalized&&(t=Gt(t,this.array)),this.array[i*this.itemSize]=t,this}getY(i){let t=this.array[i*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(i,t){return this.normalized&&(t=Gt(t,this.array)),this.array[i*this.itemSize+1]=t,this}getZ(i){let t=this.array[i*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(i,t){return this.normalized&&(t=Gt(t,this.array)),this.array[i*this.itemSize+2]=t,this}getW(i){let t=this.array[i*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(i,t){return this.normalized&&(t=Gt(t,this.array)),this.array[i*this.itemSize+3]=t,this}setXY(i,t,e){return i*=this.itemSize,this.normalized&&(t=Gt(t,this.array),e=Gt(e,this.array)),this.array[i+0]=t,this.array[i+1]=e,this}setXYZ(i,t,e,n){return i*=this.itemSize,this.normalized&&(t=Gt(t,this.array),e=Gt(e,this.array),n=Gt(n,this.array)),this.array[i+0]=t,this.array[i+1]=e,this.array[i+2]=n,this}setXYZW(i,t,e,n,r){return i*=this.itemSize,this.normalized&&(t=Gt(t,this.array),e=Gt(e,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.array[i+0]=t,this.array[i+1]=e,this.array[i+2]=n,this.array[i+3]=r,this}onUpload(i){return this.onUploadCallback=i,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const i={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(i.name=this.name),this.usage!==Ls&&(i.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(i.updateRange=this.updateRange),i}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class jo extends Jt{constructor(i,t,e){super(new Uint16Array(i),t,e)}}class Yo extends Jt{constructor(i,t,e){super(new Uint32Array(i),t,e)}}class Hn extends Jt{constructor(i,t,e){super(new Float32Array(i),t,e)}}let Tc=0;const qt=new xt,ma=new Lt,ci=new oe,kt=new nr,Bi=new nr,Et=new oe;class bn extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(i){return Array.isArray(i)?this.index=new(zo(i)?Yo:jo)(i,1):this.index=i,this}getAttribute(i){return this.attributes[i]}setAttribute(i,t){return this.attributes[i]=t,this}deleteAttribute(i){return delete this.attributes[i],this}hasAttribute(i){return this.attributes[i]!==void 0}addGroup(i,t,e=0){this.groups.push({start:i,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(i,t){this.drawRange.start=i,this.drawRange.count=t}applyMatrix4(i){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(i),t.needsUpdate=!0);const e=this.attributes.normal;if(e!==void 0){const r=new Ht().getNormalMatrix(i);e.applyNormalMatrix(r),e.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(i),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(i){return qt.makeRotationFromQuaternion(i),this.applyMatrix4(qt),this}rotateX(i){return qt.makeRotationX(i),this.applyMatrix4(qt),this}rotateY(i){return qt.makeRotationY(i),this.applyMatrix4(qt),this}rotateZ(i){return qt.makeRotationZ(i),this.applyMatrix4(qt),this}translate(i,t,e){return qt.makeTranslation(i,t,e),this.applyMatrix4(qt),this}scale(i,t,e){return qt.makeScale(i,t,e),this.applyMatrix4(qt),this}lookAt(i){return ma.lookAt(i),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(i){const t=[];for(let e=0,n=i.length;e<n;e++){const r=i[e];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Hn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const i=this.attributes.position,t=this.morphAttributes.position;if(i&&i.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(i!==void 0){if(this.boundingBox.setFromBufferAttribute(i),t)for(let e=0,n=t.length;e<n;e++){const r=t[e];kt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);const i=this.attributes.position,t=this.morphAttributes.position;if(i&&i.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new oe,1/0);return}if(i){const e=this.boundingSphere.center;if(kt.setFromBufferAttribute(i),t)for(let r=0,a=t.length;r<a;r++){const s=t[r];Bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(kt.min,Bi.min),kt.expandByPoint(Et),Et.addVectors(kt.max,Bi.max),kt.expandByPoint(Et)):(kt.expandByPoint(Bi.min),kt.expandByPoint(Bi.max))}kt.getCenter(e);let n=0;for(let r=0,a=i.count;r<a;r++)Et.fromBufferAttribute(i,r),n=Math.max(n,e.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){const s=t[r],o=this.morphTargetsRelative;for(let l=0,c=s.count;l<c;l++)Et.fromBufferAttribute(s,l),o&&(ci.fromBufferAttribute(i,l),Et.add(ci)),n=Math.max(n,e.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const i=this.index,t=this.attributes;if(i===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const e=i.array,n=t.position.array,r=t.normal.array,a=t.uv.array,s=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*s),4));const o=this.getAttribute("tangent").array,l=[],c=[];for(let L=0;L<s;L++)l[L]=new oe,c[L]=new oe;const u=new oe,h=new oe,d=new oe,g=new Qe,m=new Qe,p=new Qe,v=new oe,x=new oe;function _(L,I,N){u.fromArray(n,L*3),h.fromArray(n,I*3),d.fromArray(n,N*3),g.fromArray(a,L*2),m.fromArray(a,I*2),p.fromArray(a,N*2),h.sub(u),d.sub(u),m.sub(g),p.sub(g);const P=1/(m.x*p.y-p.x*m.y);isFinite(P)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(P),x.copy(d).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(P),l[L].add(v),l[I].add(v),l[N].add(v),c[L].add(x),c[I].add(x),c[N].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.length}]);for(let L=0,I=b.length;L<I;++L){const N=b[L],P=N.start,U=N.count;for(let k=P,V=P+U;k<V;k+=3)_(e[k+0],e[k+1],e[k+2])}const y=new oe,w=new oe,E=new oe,M=new oe;function A(L){E.fromArray(r,L*3),M.copy(E);const I=l[L];y.copy(I),y.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(M,I);const P=w.dot(c[L])<0?-1:1;o[L*4]=y.x,o[L*4+1]=y.y,o[L*4+2]=y.z,o[L*4+3]=P}for(let L=0,I=b.length;L<I;++L){const N=b[L],P=N.start,U=N.count;for(let k=P,V=P+U;k<V;k+=3)A(e[k+0]),A(e[k+1]),A(e[k+2])}}computeVertexNormals(){const i=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0)e=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let h=0,d=e.count;h<d;h++)e.setXYZ(h,0,0,0);const n=new oe,r=new oe,a=new oe,s=new oe,o=new oe,l=new oe,c=new oe,u=new oe;if(i)for(let h=0,d=i.count;h<d;h+=3){const g=i.getX(h+0),m=i.getX(h+1),p=i.getX(h+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,p),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),l.fromBufferAttribute(e,p),s.add(c),o.add(c),l.add(c),e.setXYZ(g,s.x,s.y,s.z),e.setXYZ(m,o.x,o.y,o.z),e.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)n.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),e.setXYZ(h+0,c.x,c.y,c.z),e.setXYZ(h+1,c.x,c.y,c.z),e.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),e.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const i=this.attributes.normal;for(let t=0,e=i.count;t<e;t++)Et.fromBufferAttribute(i,t),Et.normalize(),i.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function i(s,o){const l=s.array,c=s.itemSize,u=s.normalized,h=new l.constructor(o.length*c);let d=0,g=0;for(let m=0,p=o.length;m<p;m++){s.isInterleavedBufferAttribute?d=o[m]*s.data.stride+s.offset:d=o[m]*c;for(let v=0;v<c;v++)h[g++]=l[d++]}return new Jt(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bn,e=this.index.array,n=this.attributes;for(const s in n){const o=n[s],l=i(o,e);t.setAttribute(s,l)}const r=this.morphAttributes;for(const s in r){const o=[],l=r[s];for(let c=0,u=l.length;c<u;c++){const h=l[c],d=i(h,e);o.push(d)}t.morphAttributes[s]=o}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let s=0,o=a.length;s<o;s++){const l=a[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const i={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),Object.keys(this.userData).length>0&&(i.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(i[l]=o[l]);return i}i.data={attributes:{}};const t=this.index;t!==null&&(i.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const e=this.attributes;for(const o in e){const l=e[o];i.data.attributes[o]=l.toJSON(i.data)}const n={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){const d=l[u];c.push(d.toJSON(i.data))}c.length>0&&(n[o]=c,r=!0)}r&&(i.data.morphAttributes=n,i.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(i.data.groups=JSON.parse(JSON.stringify(a)));const s=this.boundingSphere;return s!==null&&(i.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),i}clone(){return new this.constructor().copy(this)}copy(i){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=i.name;const e=i.index;e!==null&&this.setIndex(e.clone(t));const n=i.attributes;for(const l in n){const c=n[l];this.setAttribute(l,c.clone(t))}const r=i.morphAttributes;for(const l in r){const c=[],u=r[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=i.morphTargetsRelative;const a=i.groups;for(let l=0,c=a.length;l<c;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const s=i.boundingBox;s!==null&&(this.boundingBox=s.clone());const o=i.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=i.drawRange.start,this.drawRange.count=i.drawRange.count,this.userData=i.userData,i.parameters!==void 0&&(this.parameters=Object.assign({},i.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}}const ks=new xt,ui=new Wo,ga=new Gr,Oi=new oe,Ni=new oe,zi=new oe,va=new oe,yr=new oe,br=new Qe,Mr=new Qe,wr=new Qe,_a=new oe,Sr=new oe;class An extends Lt{constructor(i=new bn,t=new qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=i,this.material=t,this.updateMorphTargets()}copy(i,t){return super.copy(i,t),i.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=i.morphTargetInfluences.slice()),i.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},i.morphTargetDictionary)),this.material=i.material,this.geometry=i.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(i,t){const e=this.geometry,n=e.attributes.position,r=e.morphAttributes.position,a=e.morphTargetsRelative;t.fromBufferAttribute(n,i);const s=this.morphTargetInfluences;if(r&&s){yr.set(0,0,0);for(let o=0,l=r.length;o<l;o++){const c=s[o],u=r[o];c!==0&&(va.fromBufferAttribute(u,i),a?yr.addScaledVector(va,c):yr.addScaledVector(va.sub(t),c))}t.add(yr)}return this.isSkinnedMesh&&this.boneTransform(i,t),t}raycast(i,t){const e=this.geometry,n=this.material,r=this.matrixWorld;if(n===void 0||(e.boundingSphere===null&&e.computeBoundingSphere(),ga.copy(e.boundingSphere),ga.applyMatrix4(r),i.ray.intersectsSphere(ga)===!1)||(ks.copy(r).invert(),ui.copy(i.ray).applyMatrix4(ks),e.boundingBox!==null&&ui.intersectsBox(e.boundingBox)===!1))return;let a;const s=e.index,o=e.attributes.position,l=e.attributes.uv,c=e.attributes.uv2,u=e.groups,h=e.drawRange;if(s!==null)if(Array.isArray(n))for(let d=0,g=u.length;d<g;d++){const m=u[d],p=n[m.materialIndex],v=Math.max(m.start,h.start),x=Math.min(s.count,Math.min(m.start+m.count,h.start+h.count));for(let _=v,b=x;_<b;_+=3){const y=s.getX(_),w=s.getX(_+1),E=s.getX(_+2);a=Er(this,p,i,ui,l,c,y,w,E),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const d=Math.max(0,h.start),g=Math.min(s.count,h.start+h.count);for(let m=d,p=g;m<p;m+=3){const v=s.getX(m),x=s.getX(m+1),_=s.getX(m+2);a=Er(this,n,i,ui,l,c,v,x,_),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(o!==void 0)if(Array.isArray(n))for(let d=0,g=u.length;d<g;d++){const m=u[d],p=n[m.materialIndex],v=Math.max(m.start,h.start),x=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let _=v,b=x;_<b;_+=3){const y=_,w=_+1,E=_+2;a=Er(this,p,i,ui,l,c,y,w,E),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const d=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let m=d,p=g;m<p;m+=3){const v=m,x=m+1,_=m+2;a=Er(this,n,i,ui,l,c,v,x,_),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function Ac(f,i,t,e,n,r,a,s){let o;if(i.side===Kt?o=e.intersectTriangle(a,r,n,!0,s):o=e.intersectTriangle(n,r,a,i.side===Wn,s),o===null)return null;Sr.copy(s),Sr.applyMatrix4(f.matrixWorld);const l=t.ray.origin.distanceTo(Sr);return l<t.near||l>t.far?null:{distance:l,point:Sr.clone(),object:f}}function Er(f,i,t,e,n,r,a,s,o){f.getVertexPosition(a,Oi),f.getVertexPosition(s,Ni),f.getVertexPosition(o,zi);const l=Ac(f,i,t,e,Oi,Ni,zi,_a);if(l){n&&(br.fromBufferAttribute(n,a),Mr.fromBufferAttribute(n,s),wr.fromBufferAttribute(n,o),l.uv=xn.getUV(_a,Oi,Ni,zi,br,Mr,wr,new Qe)),r&&(br.fromBufferAttribute(r,a),Mr.fromBufferAttribute(r,s),wr.fromBufferAttribute(r,o),l.uv2=xn.getUV(_a,Oi,Ni,zi,br,Mr,wr,new Qe));const c={a,b:s,c:o,normal:new oe,materialIndex:0};xn.getNormal(Oi,Ni,zi,c.normal),l.face=c}return l}class ar extends bn{constructor(i=1,t=1,e=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:i,height:t,depth:e,widthSegments:n,heightSegments:r,depthSegments:a};const s=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const o=[],l=[],c=[],u=[];let h=0,d=0;g("z","y","x",-1,-1,e,t,i,a,r,0),g("z","y","x",1,-1,e,t,-i,a,r,1),g("x","z","y",1,1,i,e,t,n,a,2),g("x","z","y",1,-1,i,e,-t,n,a,3),g("x","y","z",1,-1,i,t,e,n,r,4),g("x","y","z",-1,-1,i,t,-e,n,r,5),this.setIndex(o),this.setAttribute("position",new Hn(l,3)),this.setAttribute("normal",new Hn(c,3)),this.setAttribute("uv",new Hn(u,2));function g(m,p,v,x,_,b,y,w,E,M,A){const L=b/E,I=y/M,N=b/2,P=y/2,U=w/2,k=E+1,V=M+1;let j=0,R=0;const q=new oe;for(let X=0;X<V;X++){const H=X*I-P;for(let Y=0;Y<k;Y++){const K=Y*L-N;q[m]=K*x,q[p]=H*_,q[v]=U,l.push(q.x,q.y,q.z),q[m]=0,q[p]=0,q[v]=w>0?1:-1,c.push(q.x,q.y,q.z),u.push(Y/E),u.push(1-X/M),j+=1}}for(let X=0;X<M;X++)for(let H=0;H<E;H++){const Y=h+H+k*X,K=h+H+k*(X+1),O=h+(H+1)+k*(X+1),B=h+(H+1)+k*X;o.push(Y,K,B),o.push(K,O,B),R+=6}s.addGroup(d,R,A),d+=R,h+=j}}static fromJSON(i){return new ar(i.width,i.height,i.depth,i.widthSegments,i.heightSegments,i.depthSegments)}}function Ei(f){const i={};for(const t in f){i[t]={};for(const e in f[t]){const n=f[t][e];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?i[t][e]=n.clone():Array.isArray(n)?i[t][e]=n.slice():i[t][e]=n}}return i}function It(f){const i={};for(let t=0;t<f.length;t++){const e=Ei(f[t]);for(const n in e)i[n]=e[n]}return i}function Cc(f){const i=[];for(let t=0;t<f.length;t++)i.push(f[t].clone());return i}function Zo(f){return f.getRenderTarget()===null&&f.outputEncoding===ft?un:Ki}const Lc={clone:Ei,merge:It};var Pc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends rr{constructor(i){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pc,this.fragmentShader=Rc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,i!==void 0&&this.setValues(i)}copy(i){return super.copy(i),this.fragmentShader=i.fragmentShader,this.vertexShader=i.vertexShader,this.uniforms=Ei(i.uniforms),this.uniformsGroups=Cc(i.uniformsGroups),this.defines=Object.assign({},i.defines),this.wireframe=i.wireframe,this.wireframeLinewidth=i.wireframeLinewidth,this.fog=i.fog,this.lights=i.lights,this.clipping=i.clipping,this.extensions=Object.assign({},i.extensions),this.glslVersion=i.glslVersion,this}toJSON(i){const t=super.toJSON(i);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(i).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;const e={};for(const n in this.extensions)this.extensions[n]===!0&&(e[n]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}}class Ko extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt}copy(i,t){return super.copy(i,t),this.matrixWorldInverse.copy(i.matrixWorldInverse),this.projectionMatrix.copy(i.projectionMatrix),this.projectionMatrixInverse.copy(i.projectionMatrixInverse),this}getWorldDirection(i){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return i.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(i){super.updateMatrixWorld(i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(i,t){super.updateWorldMatrix(i,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Yt extends Ko{constructor(i=50,t=1,e=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=i,this.zoom=1,this.near=e,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(i,t){return super.copy(i,t),this.fov=i.fov,this.zoom=i.zoom,this.near=i.near,this.far=i.far,this.focus=i.focus,this.aspect=i.aspect,this.view=i.view===null?null:Object.assign({},i.view),this.filmGauge=i.filmGauge,this.filmOffset=i.filmOffset,this}setFocalLength(i){const t=.5*this.getFilmHeight()/i;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const i=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/i}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(i,t,e,n,r,a){this.aspect=i/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=i,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const i=this.near;let t=i*Math.tan($r*.5*this.fov)/this.zoom,e=2*t,n=this.aspect*e,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/o,t-=a.offsetY*e/l,n*=a.width/o,e*=a.height/l}const s=this.filmOffset;s!==0&&(r+=i*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-e,i,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(i){const t=super.toJSON(i);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const hi=-90,fi=1;class Dc extends Lt{constructor(i,t,e){super(),this.type="CubeCamera",this.renderTarget=e;const n=new Yt(hi,fi,i,t);n.layers=this.layers,n.up.set(0,1,0),n.lookAt(1,0,0),this.add(n);const r=new Yt(hi,fi,i,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);const a=new Yt(hi,fi,i,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);const s=new Yt(hi,fi,i,t);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(0,-1,0),this.add(s);const o=new Yt(hi,fi,i,t);o.layers=this.layers,o.up.set(0,1,0),o.lookAt(0,0,1),this.add(o);const l=new Yt(hi,fi,i,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,-1),this.add(l)}update(i,t){this.parent===null&&this.updateMatrixWorld();const e=this.renderTarget,[n,r,a,s,o,l]=this.children,c=i.getRenderTarget(),u=i.toneMapping,h=i.xr.enabled;i.toneMapping=yn,i.xr.enabled=!1;const d=e.texture.generateMipmaps;e.texture.generateMipmaps=!1,i.setRenderTarget(e,0),i.render(t,n),i.setRenderTarget(e,1),i.render(t,r),i.setRenderTarget(e,2),i.render(t,a),i.setRenderTarget(e,3),i.render(t,s),i.setRenderTarget(e,4),i.render(t,o),e.texture.generateMipmaps=d,i.setRenderTarget(e,5),i.render(t,l),i.setRenderTarget(c),i.toneMapping=u,i.xr.enabled=h,e.texture.needsPMREMUpdate=!0}}class Jo extends zt{constructor(i,t,e,n,r,a,s,o,l,c){i=i!==void 0?i:[],t=t!==void 0?t:Mi,super(i,t,e,n,r,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(i){this.image=i}}class Ic extends jn{constructor(i=1,t={}){super(i,i,t),this.isWebGLCubeRenderTarget=!0;const e={width:i,height:i,depth:1},n=[e,e,e,e,e,e];this.texture=new Jo(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(i,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const e={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ar(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:Ei(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Kt,blending:Cn});r.uniforms.tEquirect.value=t;const a=new An(n,r),s=t.minFilter;return t.minFilter===Yi&&(t.minFilter=jt),new Dc(1,10,this).update(i,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(i,t,e,n){const r=i.getRenderTarget();for(let a=0;a<6;a++)i.setRenderTarget(this,a),i.clear(t,e,n);i.setRenderTarget(r)}}const xa=new oe,Fc=new oe,Uc=new Ht;class Bn{constructor(i=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=i,this.constant=t}set(i,t){return this.normal.copy(i),this.constant=t,this}setComponents(i,t,e,n){return this.normal.set(i,t,e),this.constant=n,this}setFromNormalAndCoplanarPoint(i,t){return this.normal.copy(i),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(i,t,e){const n=xa.subVectors(e,t).cross(Fc.subVectors(i,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,i),this}copy(i){return this.normal.copy(i.normal),this.constant=i.constant,this}normalize(){const i=1/this.normal.length();return this.normal.multiplyScalar(i),this.constant*=i,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(i){return this.normal.dot(i)+this.constant}distanceToSphere(i){return this.distanceToPoint(i.center)-i.radius}projectPoint(i,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(i)).add(i)}intersectLine(i,t){const e=i.delta(xa),n=this.normal.dot(e);if(n===0)return this.distanceToPoint(i.start)===0?t.copy(i.start):null;const r=-(i.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e).multiplyScalar(r).add(i.start)}intersectsLine(i){const t=this.distanceToPoint(i.start),e=this.distanceToPoint(i.end);return t<0&&e>0||e<0&&t>0}intersectsBox(i){return i.intersectsPlane(this)}intersectsSphere(i){return i.intersectsPlane(this)}coplanarPoint(i){return i.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(i,t){const e=t||Uc.getNormalMatrix(i),n=this.coplanarPoint(xa).applyMatrix4(i),r=this.normal.applyMatrix3(e).normalize();return this.constant=-n.dot(r),this}translate(i){return this.constant-=i.dot(this.normal),this}equals(i){return i.normal.equals(this.normal)&&i.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new Gr,Tr=new oe;class ja{constructor(i=new Bn,t=new Bn,e=new Bn,n=new Bn,r=new Bn,a=new Bn){this.planes=[i,t,e,n,r,a]}set(i,t,e,n,r,a){const s=this.planes;return s[0].copy(i),s[1].copy(t),s[2].copy(e),s[3].copy(n),s[4].copy(r),s[5].copy(a),this}copy(i){const t=this.planes;for(let e=0;e<6;e++)t[e].copy(i.planes[e]);return this}setFromProjectionMatrix(i){const t=this.planes,e=i.elements,n=e[0],r=e[1],a=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8],d=e[9],g=e[10],m=e[11],p=e[12],v=e[13],x=e[14],_=e[15];return t[0].setComponents(s-n,u-o,m-h,_-p).normalize(),t[1].setComponents(s+n,u+o,m+h,_+p).normalize(),t[2].setComponents(s+r,u+l,m+d,_+v).normalize(),t[3].setComponents(s-r,u-l,m-d,_-v).normalize(),t[4].setComponents(s-a,u-c,m-g,_-x).normalize(),t[5].setComponents(s+a,u+c,m+g,_+x).normalize(),this}intersectsObject(i){const t=i.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(i.matrixWorld),this.intersectsSphere(di)}intersectsSprite(i){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(i.matrixWorld),this.intersectsSphere(di)}intersectsSphere(i){const t=this.planes,e=i.center,n=-i.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<n)return!1;return!0}intersectsBox(i){const t=this.planes;for(let e=0;e<6;e++){const n=t[e];if(Tr.x=n.normal.x>0?i.max.x:i.min.x,Tr.y=n.normal.y>0?i.max.y:i.min.y,Tr.z=n.normal.z>0?i.max.z:i.min.z,n.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(i){const t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(i)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $o(){let f=null,i=!1,t=null,e=null;function n(r,a){t(r,a),e=f.requestAnimationFrame(n)}return{start:function(){i!==!0&&t!==null&&(e=f.requestAnimationFrame(n),i=!0)},stop:function(){f.cancelAnimationFrame(e),i=!1},setAnimationLoop:function(r){t=r},setContext:function(r){f=r}}}function Bc(f,i){const t=i.isWebGL2,e=new WeakMap;function n(l,c){const u=l.array,h=l.usage,d=f.createBuffer();f.bindBuffer(c,d),f.bufferData(c,u,h),l.onUploadCallback();let g;if(u instanceof Float32Array)g=5126;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(u instanceof Int16Array)g=5122;else if(u instanceof Uint32Array)g=5125;else if(u instanceof Int32Array)g=5124;else if(u instanceof Int8Array)g=5120;else if(u instanceof Uint8Array)g=5121;else if(u instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version}}function r(l,c,u){const h=c.array,d=c.updateRange;f.bindBuffer(u,l),d.count===-1?f.bufferSubData(u,0,h):(t?f.bufferSubData(u,d.offset*h.BYTES_PER_ELEMENT,h,d.offset,d.count):f.bufferSubData(u,d.offset*h.BYTES_PER_ELEMENT,h.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(f.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u===void 0?e.set(l,n(l,c)):u.version<l.version&&(r(u.buffer,l,c),u.version=l.version)}return{get:a,remove:s,update:o}}class Ya extends bn{constructor(i=1,t=1,e=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:i,height:t,widthSegments:e,heightSegments:n};const r=i/2,a=t/2,s=Math.floor(e),o=Math.floor(n),l=s+1,c=o+1,u=i/s,h=t/o,d=[],g=[],m=[],p=[];for(let v=0;v<c;v++){const x=v*h-a;for(let _=0;_<l;_++){const b=_*u-r;g.push(b,-x,0),m.push(0,0,1),p.push(_/s),p.push(1-v/o)}}for(let v=0;v<o;v++)for(let x=0;x<s;x++){const _=x+l*v,b=x+l*(v+1),y=x+1+l*(v+1),w=x+1+l*v;d.push(_,b,w),d.push(b,y,w)}this.setIndex(d),this.setAttribute("position",new Hn(g,3)),this.setAttribute("normal",new Hn(m,3)),this.setAttribute("uv",new Hn(p,2))}static fromJSON(i){return new Ya(i.width,i.height,i.widthSegments,i.heightSegments)}}var Oc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Nc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zc=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Gc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hc="vec3 transformed = vec3( position );",Wc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xc=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,qc=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,jc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$c=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,nu=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,iu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ru=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,ou=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",uu=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Mu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Su=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( PHYSICALLY_CORRECT_LIGHTS )
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#else
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Tu=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,Au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ru=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,Du=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Iu=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Bu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ou=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ju=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Yu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,Ju=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,th=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,nh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,ih=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,rh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,ah=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,lh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ch=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ph=`#if NUM_SPOT_LIGHT_COORDS > 0
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
  uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,mh=`#if NUM_SPOT_LIGHT_COORDS > 0
  uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gh=`#if defined( USE_SHADOWMAP ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_COORDS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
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
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
#endif`,vh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_h=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,yh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bh=`#ifdef USE_SKINNING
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
#endif`,Mh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Th=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,Ah=`#ifdef USE_TRANSMISSION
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
		float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		#ifdef texture2DLodEXT
			return texture2DLodEXT( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#else
			return texture2D( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#endif
	}
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,Ch=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Lh=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Ph=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,Rh=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Dh=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Ih=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Fh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bh=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,Oh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nh=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,zh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Vh=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,kh=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Hh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,Wh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,jh=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yh=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zh=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Kh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,$h=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,ef=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,af=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,of=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,cf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,hf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ff=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,df=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,pf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,mf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Je={alphamap_fragment:Oc,alphamap_pars_fragment:Nc,alphatest_fragment:zc,alphatest_pars_fragment:Gc,aomap_fragment:Vc,aomap_pars_fragment:kc,begin_vertex:Hc,beginnormal_vertex:Wc,bsdfs:Xc,iridescence_fragment:qc,bumpmap_pars_fragment:jc,clipping_planes_fragment:Yc,clipping_planes_pars_fragment:Zc,clipping_planes_pars_vertex:Kc,clipping_planes_vertex:Jc,color_fragment:$c,color_pars_fragment:Qc,color_pars_vertex:eu,color_vertex:tu,common:nu,cube_uv_reflection_fragment:iu,defaultnormal_vertex:ru,displacementmap_pars_vertex:au,displacementmap_vertex:su,emissivemap_fragment:ou,emissivemap_pars_fragment:lu,encodings_fragment:cu,encodings_pars_fragment:uu,envmap_fragment:hu,envmap_common_pars_fragment:fu,envmap_pars_fragment:du,envmap_pars_vertex:pu,envmap_physical_pars_fragment:Tu,envmap_vertex:mu,fog_vertex:gu,fog_pars_vertex:vu,fog_fragment:_u,fog_pars_fragment:xu,gradientmap_pars_fragment:yu,lightmap_fragment:bu,lightmap_pars_fragment:Mu,lights_lambert_fragment:wu,lights_lambert_pars_fragment:Su,lights_pars_begin:Eu,lights_toon_fragment:Au,lights_toon_pars_fragment:Cu,lights_phong_fragment:Lu,lights_phong_pars_fragment:Pu,lights_physical_fragment:Ru,lights_physical_pars_fragment:Du,lights_fragment_begin:Iu,lights_fragment_maps:Fu,lights_fragment_end:Uu,logdepthbuf_fragment:Bu,logdepthbuf_pars_fragment:Ou,logdepthbuf_pars_vertex:Nu,logdepthbuf_vertex:zu,map_fragment:Gu,map_pars_fragment:Vu,map_particle_fragment:ku,map_particle_pars_fragment:Hu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:Xu,morphcolor_vertex:qu,morphnormal_vertex:ju,morphtarget_pars_vertex:Yu,morphtarget_vertex:Zu,normal_fragment_begin:Ku,normal_fragment_maps:Ju,normal_pars_fragment:$u,normal_pars_vertex:Qu,normal_vertex:eh,normalmap_pars_fragment:th,clearcoat_normal_fragment_begin:nh,clearcoat_normal_fragment_maps:ih,clearcoat_pars_fragment:rh,iridescence_pars_fragment:ah,output_fragment:sh,packing:oh,premultiplied_alpha_fragment:lh,project_vertex:ch,dithering_fragment:uh,dithering_pars_fragment:hh,roughnessmap_fragment:fh,roughnessmap_pars_fragment:dh,shadowmap_pars_fragment:ph,shadowmap_pars_vertex:mh,shadowmap_vertex:gh,shadowmask_pars_fragment:vh,skinbase_vertex:_h,skinning_pars_vertex:xh,skinning_vertex:yh,skinnormal_vertex:bh,specularmap_fragment:Mh,specularmap_pars_fragment:wh,tonemapping_fragment:Sh,tonemapping_pars_fragment:Eh,transmission_fragment:Th,transmission_pars_fragment:Ah,uv_pars_fragment:Ch,uv_pars_vertex:Lh,uv_vertex:Ph,uv2_pars_fragment:Rh,uv2_pars_vertex:Dh,uv2_vertex:Ih,worldpos_vertex:Fh,background_vert:Uh,background_frag:Bh,backgroundCube_vert:Oh,backgroundCube_frag:Nh,cube_vert:zh,cube_frag:Gh,depth_vert:Vh,depth_frag:kh,distanceRGBA_vert:Hh,distanceRGBA_frag:Wh,equirect_vert:Xh,equirect_frag:qh,linedashed_vert:jh,linedashed_frag:Yh,meshbasic_vert:Zh,meshbasic_frag:Kh,meshlambert_vert:Jh,meshlambert_frag:$h,meshmatcap_vert:Qh,meshmatcap_frag:ef,meshnormal_vert:tf,meshnormal_frag:nf,meshphong_vert:rf,meshphong_frag:af,meshphysical_vert:sf,meshphysical_frag:of,meshtoon_vert:lf,meshtoon_frag:cf,points_vert:uf,points_frag:hf,shadow_vert:ff,shadow_frag:df,sprite_vert:pf,sprite_frag:mf},Se={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new Ht},uv2Transform:{value:new Ht},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new Ht}}},hn={basic:{uniforms:It([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:It([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ut(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:It([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:It([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:It([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ut(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:It([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:It([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:It([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:It([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:It([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:It([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:It([Se.common,Se.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:It([Se.lights,Se.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};hn.physical={uniforms:It([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Ar={r:0,b:0,g:0};function gf(f,i,t,e,n,r,a){const s=new ut(0);let o=r===!0?0:1,l,c,u=null,h=0,d=null;function g(p,v){let x=!1,_=v.isScene===!0?v.background:null;_&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:i).get(_));const b=f.xr,y=b.getSession&&b.getSession();y&&y.environmentBlendMode==="additive"&&(_=null),_===null?m(s,o):_&&_.isColor&&(m(_,1),x=!0),(f.autoClear||x)&&f.clear(f.autoClearColor,f.autoClearDepth,f.autoClearStencil),_&&(_.isCubeTexture||_.mapping===zr)?(c===void 0&&(c=new An(new ar(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Ei(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_.encoding!==ft,(u!==_||h!==_.version||d!==f.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=f.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new An(new Ya(2,2),new Zn({name:"BackgroundMaterial",uniforms:Ei(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=_.encoding!==ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==f.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=f.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function m(p,v){p.getRGB(Ar,Zo(f)),e.buffers.color.setClear(Ar.r,Ar.g,Ar.b,v,a)}return{getClearColor:function(){return s},setClearColor:function(p,v=1){s.set(p),o=v,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,m(s,o)},render:g}}function vf(f,i,t,e){const n=f.getParameter(34921),r=e.isWebGL2?null:i.get("OES_vertex_array_object"),a=e.isWebGL2||r!==null,s={},o=p(null);let l=o,c=!1;function u(U,k,V,j,R){let q=!1;if(a){const X=m(j,V,k);l!==X&&(l=X,d(l.object)),q=v(U,j,V,R),q&&x(U,j,V,R)}else{const X=k.wireframe===!0;(l.geometry!==j.id||l.program!==V.id||l.wireframe!==X)&&(l.geometry=j.id,l.program=V.id,l.wireframe=X,q=!0)}R!==null&&t.update(R,34963),(q||c)&&(c=!1,M(U,k,V,j),R!==null&&f.bindBuffer(34963,t.get(R).buffer))}function h(){return e.isWebGL2?f.createVertexArray():r.createVertexArrayOES()}function d(U){return e.isWebGL2?f.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return e.isWebGL2?f.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function m(U,k,V){const j=V.wireframe===!0;let R=s[U.id];R===void 0&&(R={},s[U.id]=R);let q=R[k.id];q===void 0&&(q={},R[k.id]=q);let X=q[j];return X===void 0&&(X=p(h()),q[j]=X),X}function p(U){const k=[],V=[],j=[];for(let R=0;R<n;R++)k[R]=0,V[R]=0,j[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:j,object:U,attributes:{},index:null}}function v(U,k,V,j){const R=l.attributes,q=k.attributes;let X=0;const H=V.getAttributes();for(const Y in H)if(H[Y].location>=0){const O=R[Y];let B=q[Y];if(B===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(B=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(B=U.instanceColor)),O===void 0||O.attribute!==B||B&&O.data!==B.data)return!0;X++}return l.attributesNum!==X||l.index!==j}function x(U,k,V,j){const R={},q=k.attributes;let X=0;const H=V.getAttributes();for(const Y in H)if(H[Y].location>=0){let O=q[Y];O===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(O=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(O=U.instanceColor));const B={};B.attribute=O,O&&O.data&&(B.data=O.data),R[Y]=B,X++}l.attributes=R,l.attributesNum=X,l.index=j}function _(){const U=l.newAttributes;for(let k=0,V=U.length;k<V;k++)U[k]=0}function b(U){y(U,0)}function y(U,k){const V=l.newAttributes,j=l.enabledAttributes,R=l.attributeDivisors;V[U]=1,j[U]===0&&(f.enableVertexAttribArray(U),j[U]=1),R[U]!==k&&((e.isWebGL2?f:i.get("ANGLE_instanced_arrays"))[e.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,k),R[U]=k)}function w(){const U=l.newAttributes,k=l.enabledAttributes;for(let V=0,j=k.length;V<j;V++)k[V]!==U[V]&&(f.disableVertexAttribArray(V),k[V]=0)}function E(U,k,V,j,R,q){e.isWebGL2===!0&&(V===5124||V===5125)?f.vertexAttribIPointer(U,k,V,R,q):f.vertexAttribPointer(U,k,V,j,R,q)}function M(U,k,V,j){if(e.isWebGL2===!1&&(U.isInstancedMesh||j.isInstancedBufferGeometry)&&i.get("ANGLE_instanced_arrays")===null)return;_();const R=j.attributes,q=V.getAttributes(),X=k.defaultAttributeValues;for(const H in q){const Y=q[H];if(Y.location>=0){let K=R[H];if(K===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){const O=K.normalized,B=K.itemSize,F=t.get(K);if(F===void 0)continue;const Q=F.buffer,ee=F.type,$=F.bytesPerElement;if(K.isInterleavedBufferAttribute){const ie=K.data,ge=ie.stride,_e=K.offset;if(ie.isInstancedInterleavedBuffer){for(let C=0;C<Y.locationSize;C++)y(Y.location+C,ie.meshPerAttribute);U.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let C=0;C<Y.locationSize;C++)b(Y.location+C);f.bindBuffer(34962,Q);for(let C=0;C<Y.locationSize;C++)E(Y.location+C,B/Y.locationSize,ee,O,ge*$,(_e+B/Y.locationSize*C)*$)}else{if(K.isInstancedBufferAttribute){for(let ie=0;ie<Y.locationSize;ie++)y(Y.location+ie,K.meshPerAttribute);U.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ie=0;ie<Y.locationSize;ie++)b(Y.location+ie);f.bindBuffer(34962,Q);for(let ie=0;ie<Y.locationSize;ie++)E(Y.location+ie,B/Y.locationSize,ee,O,B*$,B/Y.locationSize*ie*$)}}else if(X!==void 0){const O=X[H];if(O!==void 0)switch(O.length){case 2:f.vertexAttrib2fv(Y.location,O);break;case 3:f.vertexAttrib3fv(Y.location,O);break;case 4:f.vertexAttrib4fv(Y.location,O);break;default:f.vertexAttrib1fv(Y.location,O)}}}}w()}function A(){N();for(const U in s){const k=s[U];for(const V in k){const j=k[V];for(const R in j)g(j[R].object),delete j[R];delete k[V]}delete s[U]}}function L(U){if(s[U.id]===void 0)return;const k=s[U.id];for(const V in k){const j=k[V];for(const R in j)g(j[R].object),delete j[R];delete k[V]}delete s[U.id]}function I(U){for(const k in s){const V=s[k];if(V[U.id]===void 0)continue;const j=V[U.id];for(const R in j)g(j[R].object),delete j[R];delete V[U.id]}}function N(){P(),c=!0,l!==o&&(l=o,d(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:b,disableUnusedAttributes:w}}function _f(f,i,t,e){const n=e.isWebGL2;let r;function a(l){r=l}function s(l,c){f.drawArrays(r,l,c),t.update(c,r,1)}function o(l,c,u){if(u===0)return;let h,d;if(n)h=f,d="drawArraysInstanced";else if(h=i.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",h===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[d](r,l,c,u),t.update(c,r,u)}this.setMode=a,this.render=s,this.renderInstances=o}function xf(f,i,t){let e;function n(){if(e!==void 0)return e;if(i.has("EXT_texture_filter_anisotropic")===!0){const E=i.get("EXT_texture_filter_anisotropic");e=f.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else e=0;return e}function r(E){if(E==="highp"){if(f.getShaderPrecisionFormat(35633,36338).precision>0&&f.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";E="mediump"}return E==="mediump"&&f.getShaderPrecisionFormat(35633,36337).precision>0&&f.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&f instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&f instanceof WebGL2ComputeRenderingContext;let s=t.precision!==void 0?t.precision:"highp";const o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);const l=a||i.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,u=f.getParameter(34930),h=f.getParameter(35660),d=f.getParameter(3379),g=f.getParameter(34076),m=f.getParameter(34921),p=f.getParameter(36347),v=f.getParameter(36348),x=f.getParameter(36349),_=h>0,b=a||i.has("OES_texture_float"),y=_&&b,w=a?f.getParameter(36183):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:n,getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:p,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:y,maxSamples:w}}function yf(f){const i=this;let t=null,e=0,n=!1,r=!1;const a=new Bn,s=new Ht,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h,d){const g=u.length!==0||h||e!==0||n;return n=h,t=c(u,d,0),e=u.length,g},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1,l()},this.setState=function(u,h,d){const g=u.clippingPlanes,m=u.clipIntersection,p=u.clipShadows,v=f.get(u);if(!n||g===null||g.length===0||r&&!p)r?c(null):l();else{const x=r?0:e,_=x*4;let b=v.clippingState||null;o.value=b,b=c(g,h,_,d);for(let y=0;y!==_;++y)b[y]=t[y];v.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=e>0),i.numPlanes=e,i.numIntersection=0}function c(u,h,d,g){const m=u!==null?u.length:0;let p=null;if(m!==0){if(p=o.value,g!==!0||p===null){const v=d+m*4,x=h.matrixWorldInverse;s.getNormalMatrix(x),(p===null||p.length<v)&&(p=new Float32Array(v));for(let _=0,b=d;_!==m;++_,b+=4)a.copy(u[_]).applyMatrix4(x,s),a.normal.toArray(p,b),p[b+3]=a.constant}o.value=p,o.needsUpdate=!0}return i.numPlanes=m,i.numIntersection=0,p}}function bf(f){let i=new WeakMap;function t(a,s){return s===Pa?a.mapping=Mi:s===Ra&&(a.mapping=wi),a}function e(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){const s=a.mapping;if(s===Pa||s===Ra)if(i.has(a)){const o=i.get(a).texture;return t(o,a.mapping)}else{const o=a.image;if(o&&o.height>0){const l=new Ic(o.height/2);return l.fromEquirectangularTexture(f,a),i.set(a,l),a.addEventListener("dispose",n),t(l.texture,a.mapping)}else return null}}return a}function n(a){const s=a.target;s.removeEventListener("dispose",n);const o=i.get(s);o!==void 0&&(i.delete(s),o.dispose())}function r(){i=new WeakMap}return{get:e,dispose:r}}class Qo extends Ko{constructor(i=-1,t=1,e=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=i,this.right=t,this.top=e,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(i,t){return super.copy(i,t),this.left=i.left,this.right=i.right,this.top=i.top,this.bottom=i.bottom,this.near=i.near,this.far=i.far,this.zoom=i.zoom,this.view=i.view===null?null:Object.assign({},i.view),this}setViewOffset(i,t,e,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=i,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const i=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=e-i,a=e+i,s=n+t,o=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,s,o,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(i){const t=super.toJSON(i);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const _i=4,Hs=[.125,.215,.35,.446,.526,.582],Nn=20,ya=new Qo,Ws=new ut;let ba=null;const On=(1+Math.sqrt(5))/2,pi=1/On,Xs=[new oe(1,1,1),new oe(-1,1,1),new oe(1,1,-1),new oe(-1,1,-1),new oe(0,On,pi),new oe(0,On,-pi),new oe(pi,0,On),new oe(-pi,0,On),new oe(On,pi,0),new oe(-On,pi,0)];class qs{constructor(i){this._renderer=i,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(i,t=0,e=.1,n=100){ba=this._renderer.getRenderTarget(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(i,e,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(i,t=null){return this._fromTexture(i,t)}fromCubemap(i,t=null){return this._fromTexture(i,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ys(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(i){this._lodMax=Math.floor(Math.log2(i)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let i=0;i<this._lodPlanes.length;i++)this._lodPlanes[i].dispose()}_cleanup(i){this._renderer.setRenderTarget(ba),i.scissorTest=!1,Cr(i,0,0,i.width,i.height)}_fromTexture(i,t){i.mapping===Mi||i.mapping===wi?this._setSize(i.image.length===0?16:i.image[0].width||i.image[0].image.width):this._setSize(i.image.width/4),ba=this._renderer.getRenderTarget();const e=t||this._allocateTargets();return this._textureToCubeUV(i,e),this._applyPMREM(e),this._cleanup(e),e}_allocateTargets(){const i=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,e={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Zi,format:nn,encoding:qn,depthBuffer:!1},n=js(i,t,e);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=js(i,t,e);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mf(r)),this._blurMaterial=wf(r,i,t)}return n}_compileMaterial(i){const t=new An(this._lodPlanes[0],i);this._renderer.compile(t,ya)}_sceneToCubeUV(i,t,e,n){const s=new Yt(90,1,t,e),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(Ws),c.toneMapping=yn,c.autoClear=!1;const d=new qo({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new An(new ar,d);let m=!1;const p=i.background;p?p.isColor&&(d.color.copy(p),i.background=null,m=!0):(d.color.copy(Ws),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(s.up.set(0,o[v],0),s.lookAt(l[v],0,0)):x===1?(s.up.set(0,0,o[v]),s.lookAt(0,l[v],0)):(s.up.set(0,o[v],0),s.lookAt(0,0,l[v]));const _=this._cubeSize;Cr(n,x*_,v>2?_:0,_,_),c.setRenderTarget(n),m&&c.render(g,s),c.render(i,s)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=h,c.autoClear=u,i.background=p}_textureToCubeUV(i,t){const e=this._renderer,n=i.mapping===Mi||i.mapping===wi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zs()),this._cubemapMaterial.uniforms.flipEnvMap.value=i.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ys());const r=n?this._cubemapMaterial:this._equirectMaterial,a=new An(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=i;const o=this._cubeSize;Cr(t,0,0,3*o,2*o),e.setRenderTarget(t),e.render(a,ya)}_applyPMREM(i){const t=this._renderer,e=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){const r=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Xs[(n-1)%Xs.length];this._blur(i,n-1,n,r,a)}t.autoClear=e}_blur(i,t,e,n,r){const a=this._pingPongRenderTarget;this._halfBlur(i,a,t,e,n,"latitudinal",r),this._halfBlur(a,i,e,e,n,"longitudinal",r)}_halfBlur(i,t,e,n,r,a,s){const o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new An(this._lodPlanes[n],l),h=l.uniforms,d=this._sizeLods[e]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Nn-1),m=r/g,p=isFinite(r)?1+Math.floor(c*m):Nn;p>Nn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Nn}`);const v=[];let x=0;for(let E=0;E<Nn;++E){const M=E/m,A=Math.exp(-M*M/2);v.push(A),E===0?x+=A:E<p&&(x+=2*A)}for(let E=0;E<v.length;E++)v[E]=v[E]/x;h.envMap.value=i.texture,h.samples.value=p,h.weights.value=v,h.latitudinal.value=a==="latitudinal",s&&(h.poleAxis.value=s);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-e;const b=this._sizeLods[n],y=3*b*(n>_-_i?n-_+_i:0),w=4*(this._cubeSize-b);Cr(t,y,w,3*b,2*b),o.setRenderTarget(t),o.render(u,ya)}}function Mf(f){const i=[],t=[],e=[];let n=f;const r=f-_i+1+Hs.length;for(let a=0;a<r;a++){const s=Math.pow(2,n);t.push(s);let o=1/s;a>f-_i?o=Hs[a-f+_i-1]:a===0&&(o=0),e.push(o);const l=1/(s-2),c=-l,u=1+l,h=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,m=3,p=2,v=1,x=new Float32Array(m*g*d),_=new Float32Array(p*g*d),b=new Float32Array(v*g*d);for(let w=0;w<d;w++){const E=w%3*2/3-1,M=w>2?0:-1,A=[E,M,0,E+2/3,M,0,E+2/3,M+1,0,E,M,0,E+2/3,M+1,0,E,M+1,0];x.set(A,m*g*w),_.set(h,p*g*w);const L=[w,w,w,w,w,w];b.set(L,v*g*w)}const y=new bn;y.setAttribute("position",new Jt(x,m)),y.setAttribute("uv",new Jt(_,p)),y.setAttribute("faceIndex",new Jt(b,v)),i.push(y),n>_i&&n--}return{lodPlanes:i,sizeLods:t,sigmas:e}}function js(f,i,t){const e=new jn(f,i,t);return e.texture.mapping=zr,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function Cr(f,i,t,e,n){f.viewport.set(i,t,e,n),f.scissor.set(i,t,e,n)}function wf(f,i,t){const e=new Float32Array(Nn),n=new oe(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${f}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ys(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Zs(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Za(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sf(f){let i=new WeakMap,t=null;function e(s){if(s&&s.isTexture){const o=s.mapping,l=o===Pa||o===Ra,c=o===Mi||o===wi;if(l||c)if(s.isRenderTargetTexture&&s.needsPMREMUpdate===!0){s.needsPMREMUpdate=!1;let u=i.get(s);return t===null&&(t=new qs(f)),u=l?t.fromEquirectangular(s,u):t.fromCubemap(s,u),i.set(s,u),u.texture}else{if(i.has(s))return i.get(s).texture;{const u=s.image;if(l&&u&&u.height>0||c&&u&&n(u)){t===null&&(t=new qs(f));const h=l?t.fromEquirectangular(s):t.fromCubemap(s);return i.set(s,h),s.addEventListener("dispose",r),h.texture}else return null}}}return s}function n(s){let o=0;const l=6;for(let c=0;c<l;c++)s[c]!==void 0&&o++;return o===l}function r(s){const o=s.target;o.removeEventListener("dispose",r);const l=i.get(o);l!==void 0&&(i.delete(o),l.dispose())}function a(){i=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:e,dispose:a}}function Ef(f){const i={};function t(e){if(i[e]!==void 0)return i[e];let n;switch(e){case"WEBGL_depth_texture":n=f.getExtension("WEBGL_depth_texture")||f.getExtension("MOZ_WEBGL_depth_texture")||f.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=f.getExtension("EXT_texture_filter_anisotropic")||f.getExtension("MOZ_EXT_texture_filter_anisotropic")||f.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=f.getExtension("WEBGL_compressed_texture_s3tc")||f.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||f.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=f.getExtension("WEBGL_compressed_texture_pvrtc")||f.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=f.getExtension(e)}return i[e]=n,n}return{has:function(e){return t(e)!==null},init:function(e){e.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(e){const n=t(e);return n===null&&console.warn("THREE.WebGLRenderer: "+e+" extension not supported."),n}}}function Tf(f,i,t,e){const n={},r=new WeakMap;function a(u){const h=u.target;h.index!==null&&i.remove(h.index);for(const g in h.attributes)i.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete n[h.id];const d=r.get(h);d&&(i.remove(d),r.delete(h)),e.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function s(u,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h}function o(u){const h=u.attributes;for(const g in h)i.update(h[g],34962);const d=u.morphAttributes;for(const g in d){const m=d[g];for(let p=0,v=m.length;p<v;p++)i.update(m[p],34962)}}function l(u){const h=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const x=d.array;m=d.version;for(let _=0,b=x.length;_<b;_+=3){const y=x[_+0],w=x[_+1],E=x[_+2];h.push(y,w,w,E,E,y)}}else{const x=g.array;m=g.version;for(let _=0,b=x.length/3-1;_<b;_+=3){const y=_+0,w=_+1,E=_+2;h.push(y,w,w,E,E,y)}}const p=new(zo(h)?Yo:jo)(h,1);p.version=m;const v=r.get(u);v&&i.remove(v),r.set(u,p)}function c(u){const h=r.get(u);if(h){const d=u.index;d!==null&&h.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:s,update:o,getWireframeAttribute:c}}function Af(f,i,t,e){const n=e.isWebGL2;let r;function a(h){r=h}let s,o;function l(h){s=h.type,o=h.bytesPerElement}function c(h,d){f.drawElements(r,d,s,h*o),t.update(d,r,1)}function u(h,d,g){if(g===0)return;let m,p;if(n)m=f,p="drawElementsInstanced";else if(m=i.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,d,s,h*o,g),t.update(d,r,g)}this.setMode=a,this.setIndex=l,this.render=c,this.renderInstances=u}function Cf(f){const i={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(r,a,s){switch(t.calls++,a){case 4:t.triangles+=s*(r/3);break;case 1:t.lines+=s*(r/2);break;case 3:t.lines+=s*(r-1);break;case 2:t.lines+=s*r;break;case 0:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:i,render:t,programs:null,autoReset:!0,reset:n,update:e}}function Lf(f,i){return f[0]-i[0]}function Pf(f,i){return Math.abs(i[1])-Math.abs(f[1])}function Rf(f,i,t){const e={},n=new Float32Array(8),r=new WeakMap,a=new Tt,s=[];for(let l=0;l<8;l++)s[l]=[l,0];function o(l,c,u,h){const d=l.morphTargetInfluences;if(i.isWebGL2===!0){const m=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=m!==void 0?m.length:0;let v=r.get(c);if(v===void 0||v.count!==p){let V=function(){U.dispose(),r.delete(c),c.removeEventListener("dispose",V)};var g=V;v!==void 0&&v.texture.dispose();const b=c.morphAttributes.position!==void 0,y=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,E=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],A=c.morphAttributes.color||[];let L=0;b===!0&&(L=1),y===!0&&(L=2),w===!0&&(L=3);let I=c.attributes.position.count*L,N=1;I>i.maxTextureSize&&(N=Math.ceil(I/i.maxTextureSize),I=i.maxTextureSize);const P=new Float32Array(I*N*4*p),U=new Ho(P,I,N,p);U.type=Gn,U.needsUpdate=!0;const k=L*4;for(let j=0;j<p;j++){const R=E[j],q=M[j],X=A[j],H=I*N*4*j;for(let Y=0;Y<R.count;Y++){const K=Y*k;b===!0&&(a.fromBufferAttribute(R,Y),P[H+K+0]=a.x,P[H+K+1]=a.y,P[H+K+2]=a.z,P[H+K+3]=0),y===!0&&(a.fromBufferAttribute(q,Y),P[H+K+4]=a.x,P[H+K+5]=a.y,P[H+K+6]=a.z,P[H+K+7]=0),w===!0&&(a.fromBufferAttribute(X,Y),P[H+K+8]=a.x,P[H+K+9]=a.y,P[H+K+10]=a.z,P[H+K+11]=X.itemSize===4?a.w:1)}}v={count:p,texture:U,size:new Qe(I,N)},r.set(c,v),c.addEventListener("dispose",V)}let x=0;for(let b=0;b<d.length;b++)x+=d[b];const _=c.morphTargetsRelative?1:1-x;h.getUniforms().setValue(f,"morphTargetBaseInfluence",_),h.getUniforms().setValue(f,"morphTargetInfluences",d),h.getUniforms().setValue(f,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(f,"morphTargetsTextureSize",v.size)}else{const m=d===void 0?0:d.length;let p=e[c.id];if(p===void 0||p.length!==m){p=[];for(let y=0;y<m;y++)p[y]=[y,0];e[c.id]=p}for(let y=0;y<m;y++){const w=p[y];w[0]=y,w[1]=d[y]}p.sort(Pf);for(let y=0;y<8;y++)y<m&&p[y][1]?(s[y][0]=p[y][0],s[y][1]=p[y][1]):(s[y][0]=Number.MAX_SAFE_INTEGER,s[y][1]=0);s.sort(Lf);const v=c.morphAttributes.position,x=c.morphAttributes.normal;let _=0;for(let y=0;y<8;y++){const w=s[y],E=w[0],M=w[1];E!==Number.MAX_SAFE_INTEGER&&M?(v&&c.getAttribute("morphTarget"+y)!==v[E]&&c.setAttribute("morphTarget"+y,v[E]),x&&c.getAttribute("morphNormal"+y)!==x[E]&&c.setAttribute("morphNormal"+y,x[E]),n[y]=M,_+=M):(v&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),x&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),n[y]=0)}const b=c.morphTargetsRelative?1:1-_;h.getUniforms().setValue(f,"morphTargetBaseInfluence",b),h.getUniforms().setValue(f,"morphTargetInfluences",n)}}return{update:o}}function Df(f,i,t,e){let n=new WeakMap;function r(o){const l=e.render.frame,c=o.geometry,u=i.get(o,c);return n.get(u)!==l&&(i.update(u),n.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),t.update(o.instanceMatrix,34962),o.instanceColor!==null&&t.update(o.instanceColor,34962)),u}function a(){n=new WeakMap}function s(o){const l=o.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const el=new zt,tl=new Ho,nl=new vc,il=new Jo,Ks=[],Js=[],$s=new Float32Array(16),Qs=new Float32Array(9),eo=new Float32Array(4);function Ai(f,i,t){const e=f[0];if(e<=0||e>0)return f;const n=i*t;let r=Ks[n];if(r===void 0&&(r=new Float32Array(n),Ks[n]=r),i!==0){e.toArray(r,0);for(let a=1,s=0;a!==i;++a)s+=t,f[a].toArray(r,s)}return r}function Mt(f,i){if(f.length!==i.length)return!1;for(let t=0,e=f.length;t<e;t++)if(f[t]!==i[t])return!1;return!0}function wt(f,i){for(let t=0,e=i.length;t<e;t++)f[t]=i[t]}function Vr(f,i){let t=Js[i];t===void 0&&(t=new Int32Array(i),Js[i]=t);for(let e=0;e!==i;++e)t[e]=f.allocateTextureUnit();return t}function If(f,i){const t=this.cache;t[0]!==i&&(f.uniform1f(this.addr,i),t[0]=i)}function Ff(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y)&&(f.uniform2f(this.addr,i.x,i.y),t[0]=i.x,t[1]=i.y);else{if(Mt(t,i))return;f.uniform2fv(this.addr,i),wt(t,i)}}function Uf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y||t[2]!==i.z)&&(f.uniform3f(this.addr,i.x,i.y,i.z),t[0]=i.x,t[1]=i.y,t[2]=i.z);else if(i.r!==void 0)(t[0]!==i.r||t[1]!==i.g||t[2]!==i.b)&&(f.uniform3f(this.addr,i.r,i.g,i.b),t[0]=i.r,t[1]=i.g,t[2]=i.b);else{if(Mt(t,i))return;f.uniform3fv(this.addr,i),wt(t,i)}}function Bf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y||t[2]!==i.z||t[3]!==i.w)&&(f.uniform4f(this.addr,i.x,i.y,i.z,i.w),t[0]=i.x,t[1]=i.y,t[2]=i.z,t[3]=i.w);else{if(Mt(t,i))return;f.uniform4fv(this.addr,i),wt(t,i)}}function Of(f,i){const t=this.cache,e=i.elements;if(e===void 0){if(Mt(t,i))return;f.uniformMatrix2fv(this.addr,!1,i),wt(t,i)}else{if(Mt(t,e))return;eo.set(e),f.uniformMatrix2fv(this.addr,!1,eo),wt(t,e)}}function Nf(f,i){const t=this.cache,e=i.elements;if(e===void 0){if(Mt(t,i))return;f.uniformMatrix3fv(this.addr,!1,i),wt(t,i)}else{if(Mt(t,e))return;Qs.set(e),f.uniformMatrix3fv(this.addr,!1,Qs),wt(t,e)}}function zf(f,i){const t=this.cache,e=i.elements;if(e===void 0){if(Mt(t,i))return;f.uniformMatrix4fv(this.addr,!1,i),wt(t,i)}else{if(Mt(t,e))return;$s.set(e),f.uniformMatrix4fv(this.addr,!1,$s),wt(t,e)}}function Gf(f,i){const t=this.cache;t[0]!==i&&(f.uniform1i(this.addr,i),t[0]=i)}function Vf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y)&&(f.uniform2i(this.addr,i.x,i.y),t[0]=i.x,t[1]=i.y);else{if(Mt(t,i))return;f.uniform2iv(this.addr,i),wt(t,i)}}function kf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y||t[2]!==i.z)&&(f.uniform3i(this.addr,i.x,i.y,i.z),t[0]=i.x,t[1]=i.y,t[2]=i.z);else{if(Mt(t,i))return;f.uniform3iv(this.addr,i),wt(t,i)}}function Hf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y||t[2]!==i.z||t[3]!==i.w)&&(f.uniform4i(this.addr,i.x,i.y,i.z,i.w),t[0]=i.x,t[1]=i.y,t[2]=i.z,t[3]=i.w);else{if(Mt(t,i))return;f.uniform4iv(this.addr,i),wt(t,i)}}function Wf(f,i){const t=this.cache;t[0]!==i&&(f.uniform1ui(this.addr,i),t[0]=i)}function Xf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y)&&(f.uniform2ui(this.addr,i.x,i.y),t[0]=i.x,t[1]=i.y);else{if(Mt(t,i))return;f.uniform2uiv(this.addr,i),wt(t,i)}}function qf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y||t[2]!==i.z)&&(f.uniform3ui(this.addr,i.x,i.y,i.z),t[0]=i.x,t[1]=i.y,t[2]=i.z);else{if(Mt(t,i))return;f.uniform3uiv(this.addr,i),wt(t,i)}}function jf(f,i){const t=this.cache;if(i.x!==void 0)(t[0]!==i.x||t[1]!==i.y||t[2]!==i.z||t[3]!==i.w)&&(f.uniform4ui(this.addr,i.x,i.y,i.z,i.w),t[0]=i.x,t[1]=i.y,t[2]=i.z,t[3]=i.w);else{if(Mt(t,i))return;f.uniform4uiv(this.addr,i),wt(t,i)}}function Yf(f,i,t){const e=this.cache,n=t.allocateTextureUnit();e[0]!==n&&(f.uniform1i(this.addr,n),e[0]=n),t.setTexture2D(i||el,n)}function Zf(f,i,t){const e=this.cache,n=t.allocateTextureUnit();e[0]!==n&&(f.uniform1i(this.addr,n),e[0]=n),t.setTexture3D(i||nl,n)}function Kf(f,i,t){const e=this.cache,n=t.allocateTextureUnit();e[0]!==n&&(f.uniform1i(this.addr,n),e[0]=n),t.setTextureCube(i||il,n)}function Jf(f,i,t){const e=this.cache,n=t.allocateTextureUnit();e[0]!==n&&(f.uniform1i(this.addr,n),e[0]=n),t.setTexture2DArray(i||tl,n)}function $f(f){switch(f){case 5126:return If;case 35664:return Ff;case 35665:return Uf;case 35666:return Bf;case 35674:return Of;case 35675:return Nf;case 35676:return zf;case 5124:case 35670:return Gf;case 35667:case 35671:return Vf;case 35668:case 35672:return kf;case 35669:case 35673:return Hf;case 5125:return Wf;case 36294:return Xf;case 36295:return qf;case 36296:return jf;case 35678:case 36198:case 36298:case 36306:case 35682:return Yf;case 35679:case 36299:case 36307:return Zf;case 35680:case 36300:case 36308:case 36293:return Kf;case 36289:case 36303:case 36311:case 36292:return Jf}}function Qf(f,i){f.uniform1fv(this.addr,i)}function ed(f,i){const t=Ai(i,this.size,2);f.uniform2fv(this.addr,t)}function td(f,i){const t=Ai(i,this.size,3);f.uniform3fv(this.addr,t)}function nd(f,i){const t=Ai(i,this.size,4);f.uniform4fv(this.addr,t)}function id(f,i){const t=Ai(i,this.size,4);f.uniformMatrix2fv(this.addr,!1,t)}function rd(f,i){const t=Ai(i,this.size,9);f.uniformMatrix3fv(this.addr,!1,t)}function ad(f,i){const t=Ai(i,this.size,16);f.uniformMatrix4fv(this.addr,!1,t)}function sd(f,i){f.uniform1iv(this.addr,i)}function od(f,i){f.uniform2iv(this.addr,i)}function ld(f,i){f.uniform3iv(this.addr,i)}function cd(f,i){f.uniform4iv(this.addr,i)}function ud(f,i){f.uniform1uiv(this.addr,i)}function hd(f,i){f.uniform2uiv(this.addr,i)}function fd(f,i){f.uniform3uiv(this.addr,i)}function dd(f,i){f.uniform4uiv(this.addr,i)}function pd(f,i,t){const e=this.cache,n=i.length,r=Vr(t,n);Mt(e,r)||(f.uniform1iv(this.addr,r),wt(e,r));for(let a=0;a!==n;++a)t.setTexture2D(i[a]||el,r[a])}function md(f,i,t){const e=this.cache,n=i.length,r=Vr(t,n);Mt(e,r)||(f.uniform1iv(this.addr,r),wt(e,r));for(let a=0;a!==n;++a)t.setTexture3D(i[a]||nl,r[a])}function gd(f,i,t){const e=this.cache,n=i.length,r=Vr(t,n);Mt(e,r)||(f.uniform1iv(this.addr,r),wt(e,r));for(let a=0;a!==n;++a)t.setTextureCube(i[a]||il,r[a])}function vd(f,i,t){const e=this.cache,n=i.length,r=Vr(t,n);Mt(e,r)||(f.uniform1iv(this.addr,r),wt(e,r));for(let a=0;a!==n;++a)t.setTexture2DArray(i[a]||tl,r[a])}function _d(f){switch(f){case 5126:return Qf;case 35664:return ed;case 35665:return td;case 35666:return nd;case 35674:return id;case 35675:return rd;case 35676:return ad;case 5124:case 35670:return sd;case 35667:case 35671:return od;case 35668:case 35672:return ld;case 35669:case 35673:return cd;case 5125:return ud;case 36294:return hd;case 36295:return fd;case 36296:return dd;case 35678:case 36198:case 36298:case 36306:case 35682:return pd;case 35679:case 36299:case 36307:return md;case 35680:case 36300:case 36308:case 36293:return gd;case 36289:case 36303:case 36311:case 36292:return vd}}class xd{constructor(i,t,e){this.id=i,this.addr=e,this.cache=[],this.setValue=$f(t.type)}}class yd{constructor(i,t,e){this.id=i,this.addr=e,this.cache=[],this.size=t.size,this.setValue=_d(t.type)}}class bd{constructor(i){this.id=i,this.seq=[],this.map={}}setValue(i,t,e){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const s=n[r];s.setValue(i,t[s.id],e)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function to(f,i){f.seq.push(i),f.map[i.id]=i}function Md(f,i,t){const e=f.name,n=e.length;for(Ma.lastIndex=0;;){const r=Ma.exec(e),a=Ma.lastIndex;let s=r[1];const o=r[2]==="]",l=r[3];if(o&&(s=s|0),l===void 0||l==="["&&a+2===n){to(t,l===void 0?new xd(s,f,i):new yd(s,f,i));break}else{let u=t.map[s];u===void 0&&(u=new bd(s),to(t,u)),t=u}}}class Br{constructor(i,t){this.seq=[],this.map={};const e=i.getProgramParameter(t,35718);for(let n=0;n<e;++n){const r=i.getActiveUniform(t,n),a=i.getUniformLocation(t,r.name);Md(r,a,this)}}setValue(i,t,e,n){const r=this.map[t];r!==void 0&&r.setValue(i,e,n)}setOptional(i,t,e){const n=t[e];n!==void 0&&this.setValue(i,e,n)}static upload(i,t,e,n){for(let r=0,a=t.length;r!==a;++r){const s=t[r],o=e[s.id];o.needsUpdate!==!1&&s.setValue(i,o.value,n)}}static seqWithValue(i,t){const e=[];for(let n=0,r=i.length;n!==r;++n){const a=i[n];a.id in t&&e.push(a)}return e}}function no(f,i,t){const e=f.createShader(i);return f.shaderSource(e,t),f.compileShader(e),e}let wd=0;function Sd(f,i){const t=f.split(`
`),e=[],n=Math.max(i-6,0),r=Math.min(i+6,t.length);for(let a=n;a<r;a++){const s=a+1;e.push(`${s===i?">":" "} ${s}: ${t[a]}`)}return e.join(`
`)}function Ed(f){switch(f){case qn:return["Linear","( value )"];case ft:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",f),["Linear","( value )"]}}function io(f,i,t){const e=f.getShaderParameter(i,35713),n=f.getShaderInfoLog(i).trim();if(e&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+Sd(f.getShaderSource(i),a)}else return n}function Td(f,i){const t=Ed(i);return"vec4 "+f+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Ad(f,i){let t;switch(i){case Hl:t="Linear";break;case Wl:t="Reinhard";break;case Xl:t="OptimizedCineon";break;case ql:t="ACESFilmic";break;case jl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),t="Linear"}return"vec3 "+f+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Cd(f){return[f.extensionDerivatives||f.envMapCubeUVHeight||f.bumpMap||f.tangentSpaceNormalMap||f.clearcoatNormalMap||f.flatShading||f.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(f.extensionFragDepth||f.logarithmicDepthBuffer)&&f.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",f.extensionDrawBuffers&&f.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(f.extensionShaderTextureLOD||f.envMap||f.transmission)&&f.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Wi).join(`
`)}function Ld(f){const i=[];for(const t in f){const e=f[t];e!==!1&&i.push("#define "+t+" "+e)}return i.join(`
`)}function Pd(f,i){const t={},e=f.getProgramParameter(i,35721);for(let n=0;n<e;n++){const r=f.getActiveAttrib(i,n),a=r.name;let s=1;r.type===35674&&(s=2),r.type===35675&&(s=3),r.type===35676&&(s=4),t[a]={type:r.type,location:f.getAttribLocation(i,a),locationSize:s}}return t}function Wi(f){return f!==""}function ro(f,i){const t=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return f.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function ao(f,i){return f.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}const Rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(f){return f.replace(Rd,Dd)}function Dd(f,i){const t=Je[i];if(t===void 0)throw new Error("Can not resolve #include <"+i+">");return Ba(t)}const Id=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function so(f){return f.replace(Id,Fd)}function Fd(f,i,t,e){let n="";for(let r=parseInt(i);r<parseInt(t);r++)n+=e.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function oo(f){let i="precision "+f.precision+` float;
precision `+f.precision+" int;";return f.precision==="highp"?i+=`
#define HIGH_PRECISION`:f.precision==="mediump"?i+=`
#define MEDIUM_PRECISION`:f.precision==="lowp"&&(i+=`
#define LOW_PRECISION`),i}function Ud(f){let i="SHADOWMAP_TYPE_BASIC";return f.shadowMapType===Io?i="SHADOWMAP_TYPE_PCF":f.shadowMapType===bl?i="SHADOWMAP_TYPE_PCF_SOFT":f.shadowMapType===Hi&&(i="SHADOWMAP_TYPE_VSM"),i}function Bd(f){let i="ENVMAP_TYPE_CUBE";if(f.envMap)switch(f.envMapMode){case Mi:case wi:i="ENVMAP_TYPE_CUBE";break;case zr:i="ENVMAP_TYPE_CUBE_UV";break}return i}function Od(f){let i="ENVMAP_MODE_REFLECTION";if(f.envMap)switch(f.envMapMode){case wi:i="ENVMAP_MODE_REFRACTION";break}return i}function Nd(f){let i="ENVMAP_BLENDING_NONE";if(f.envMap)switch(f.combine){case Bo:i="ENVMAP_BLENDING_MULTIPLY";break;case Vl:i="ENVMAP_BLENDING_MIX";break;case kl:i="ENVMAP_BLENDING_ADD";break}return i}function zd(f){const i=f.envMapCubeUVHeight;if(i===null)return null;const t=Math.log2(i)-2,e=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:e,maxMip:t}}function Gd(f,i,t,e){const n=f.getContext(),r=t.defines;let a=t.vertexShader,s=t.fragmentShader;const o=Ud(t),l=Bd(t),c=Od(t),u=Nd(t),h=zd(t),d=t.isWebGL2?"":Cd(t),g=Ld(r),m=n.createProgram();let p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=[g].filter(Wi).join(`
`),p.length>0&&(p+=`
`),v=[d,g].filter(Wi).join(`
`),v.length>0&&(v+=`
`)):(p=[oo(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wi).join(`
`),v=[d,oo(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yn?"#define TONE_MAPPING":"",t.toneMapping!==yn?Je.tonemapping_pars_fragment:"",t.toneMapping!==yn?Ad("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.encodings_pars_fragment,Td("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wi).join(`
`)),a=Ba(a),a=ro(a,t),a=ao(a,t),s=Ba(s),s=ro(s,t),s=ao(s,t),a=so(a),s=so(s),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===Ps?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ps?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const _=x+p+a,b=x+v+s,y=no(n,35633,_),w=no(n,35632,b);if(n.attachShader(m,y),n.attachShader(m,w),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),f.debug.checkShaderErrors){const A=n.getProgramInfoLog(m).trim(),L=n.getShaderInfoLog(y).trim(),I=n.getShaderInfoLog(w).trim();let N=!0,P=!0;if(n.getProgramParameter(m,35714)===!1){N=!1;const U=io(n,y,"vertex"),k=io(n,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,35715)+`

Program Info Log: `+A+`
`+U+`
`+k)}else A!==""?console.warn("THREE.WebGLProgram: Program Info Log:",A):(L===""||I==="")&&(P=!1);P&&(this.diagnostics={runnable:N,programLog:A,vertexShader:{log:L,prefix:p},fragmentShader:{log:I,prefix:v}})}n.deleteShader(y),n.deleteShader(w);let E;this.getUniforms=function(){return E===void 0&&(E=new Br(n,m)),E};let M;return this.getAttributes=function(){return M===void 0&&(M=Pd(n,m)),M},this.destroy=function(){e.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.name=t.shaderName,this.id=wd++,this.cacheKey=i,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}let Vd=0;class kd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(i){const t=i.vertexShader,e=i.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(e),a=this._getShaderCacheForMaterial(i);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(i){const t=this.materialCache.get(i);for(const e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(i),this}getVertexShaderID(i){return this._getShaderStage(i.vertexShader).id}getFragmentShaderID(i){return this._getShaderStage(i.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(i){const t=this.materialCache;let e=t.get(i);return e===void 0&&(e=new Set,t.set(i,e)),e}_getShaderStage(i){const t=this.shaderCache;let e=t.get(i);return e===void 0&&(e=new Hd(i),t.set(i,e)),e}}class Hd{constructor(i){this.id=Vd++,this.code=i,this.usedTimes=0}}function Wd(f,i,t,e,n,r,a){const s=new Xo,o=new kd,l=[],c=n.isWebGL2,u=n.logarithmicDepthBuffer,h=n.vertexTextures;let d=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M,A,L,I,N){const P=I.fog,U=N.geometry,k=M.isMeshStandardMaterial?I.environment:null,V=(M.isMeshStandardMaterial?t:i).get(M.envMap||k),j=V&&V.mapping===zr?V.image.height:null,R=g[M.type];M.precision!==null&&(d=n.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=q!==void 0?q.length:0;let H=0;U.morphAttributes.position!==void 0&&(H=1),U.morphAttributes.normal!==void 0&&(H=2),U.morphAttributes.color!==void 0&&(H=3);let Y,K,O,B;if(R){const ge=hn[R];Y=ge.vertexShader,K=ge.fragmentShader}else Y=M.vertexShader,K=M.fragmentShader,o.update(M),O=o.getVertexShaderID(M),B=o.getFragmentShaderID(M);const F=f.getRenderTarget(),Q=M.alphaTest>0,ee=M.clearcoat>0,$=M.iridescence>0;return{isWebGL2:c,shaderID:R,shaderName:M.type,vertexShader:Y,fragmentShader:K,defines:M.defines,customVertexShaderID:O,customFragmentShaderID:B,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,instancing:N.isInstancedMesh===!0,instancingColor:N.isInstancedMesh===!0&&N.instanceColor!==null,supportsVertexTextures:h,outputEncoding:F===null?f.outputEncoding:F.isXRRenderTarget===!0?F.texture.encoding:qn,map:!!M.map,matcap:!!M.matcap,envMap:!!V,envMapMode:V&&V.mapping,envMapCubeUVHeight:j,lightMap:!!M.lightMap,aoMap:!!M.aoMap,emissiveMap:!!M.emissiveMap,bumpMap:!!M.bumpMap,normalMap:!!M.normalMap,objectSpaceNormalMap:M.normalMapType===dc,tangentSpaceNormalMap:M.normalMapType===fc,decodeVideoTexture:!!M.map&&M.map.isVideoTexture===!0&&M.map.encoding===ft,clearcoat:ee,clearcoatMap:ee&&!!M.clearcoatMap,clearcoatRoughnessMap:ee&&!!M.clearcoatRoughnessMap,clearcoatNormalMap:ee&&!!M.clearcoatNormalMap,iridescence:$,iridescenceMap:$&&!!M.iridescenceMap,iridescenceThicknessMap:$&&!!M.iridescenceThicknessMap,displacementMap:!!M.displacementMap,roughnessMap:!!M.roughnessMap,metalnessMap:!!M.metalnessMap,specularMap:!!M.specularMap,specularIntensityMap:!!M.specularIntensityMap,specularColorMap:!!M.specularColorMap,opaque:M.transparent===!1&&M.blending===yi,alphaMap:!!M.alphaMap,alphaTest:Q,gradientMap:!!M.gradientMap,sheen:M.sheen>0,sheenColorMap:!!M.sheenColorMap,sheenRoughnessMap:!!M.sheenRoughnessMap,transmission:M.transmission>0,transmissionMap:!!M.transmissionMap,thicknessMap:!!M.thicknessMap,combine:M.combine,vertexTangents:!!M.normalMap&&!!U.attributes.tangent,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUvs:!!M.map||!!M.bumpMap||!!M.normalMap||!!M.specularMap||!!M.alphaMap||!!M.emissiveMap||!!M.roughnessMap||!!M.metalnessMap||!!M.clearcoatMap||!!M.clearcoatRoughnessMap||!!M.clearcoatNormalMap||!!M.iridescenceMap||!!M.iridescenceThicknessMap||!!M.displacementMap||!!M.transmissionMap||!!M.thicknessMap||!!M.specularIntensityMap||!!M.specularColorMap||!!M.sheenColorMap||!!M.sheenRoughnessMap,uvsVertexOnly:!(M.map||M.bumpMap||M.normalMap||M.specularMap||M.alphaMap||M.emissiveMap||M.roughnessMap||M.metalnessMap||M.clearcoatNormalMap||M.iridescenceMap||M.iridescenceThicknessMap||M.transmission>0||M.transmissionMap||M.thicknessMap||M.specularIntensityMap||M.specularColorMap||M.sheen>0||M.sheenColorMap||M.sheenRoughnessMap)&&!!M.displacementMap,fog:!!P,useFog:M.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:!!M.flatShading,sizeAttenuation:M.sizeAttenuation,logarithmicDepthBuffer:u,skinning:N.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:H,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:f.shadowMap.enabled&&L.length>0,shadowMapType:f.shadowMap.type,toneMapping:M.toneMapped?f.toneMapping:yn,physicallyCorrectLights:f.physicallyCorrectLights,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qa,flipSided:M.side===Kt,useDepthPacking:!!M.depthPacking,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:M.extensions&&M.extensions.derivatives,extensionFragDepth:M.extensions&&M.extensions.fragDepth,extensionDrawBuffers:M.extensions&&M.extensions.drawBuffers,extensionShaderTextureLOD:M.extensions&&M.extensions.shaderTextureLOD,rendererExtensionFragDepth:c||e.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||e.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||e.has("EXT_shader_texture_lod"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){const A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)A.push(L),A.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(v(A,M),x(A,M),A.push(f.outputEncoding)),A.push(M.customProgramCacheKey),A.join()}function v(M,A){M.push(A.precision),M.push(A.outputEncoding),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.combine),M.push(A.vertexUvs),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function x(M,A){s.disableAll(),A.isWebGL2&&s.enable(0),A.supportsVertexTextures&&s.enable(1),A.instancing&&s.enable(2),A.instancingColor&&s.enable(3),A.map&&s.enable(4),A.matcap&&s.enable(5),A.envMap&&s.enable(6),A.lightMap&&s.enable(7),A.aoMap&&s.enable(8),A.emissiveMap&&s.enable(9),A.bumpMap&&s.enable(10),A.normalMap&&s.enable(11),A.objectSpaceNormalMap&&s.enable(12),A.tangentSpaceNormalMap&&s.enable(13),A.clearcoat&&s.enable(14),A.clearcoatMap&&s.enable(15),A.clearcoatRoughnessMap&&s.enable(16),A.clearcoatNormalMap&&s.enable(17),A.iridescence&&s.enable(18),A.iridescenceMap&&s.enable(19),A.iridescenceThicknessMap&&s.enable(20),A.displacementMap&&s.enable(21),A.specularMap&&s.enable(22),A.roughnessMap&&s.enable(23),A.metalnessMap&&s.enable(24),A.gradientMap&&s.enable(25),A.alphaMap&&s.enable(26),A.alphaTest&&s.enable(27),A.vertexColors&&s.enable(28),A.vertexAlphas&&s.enable(29),A.vertexUvs&&s.enable(30),A.vertexTangents&&s.enable(31),A.uvsVertexOnly&&s.enable(32),M.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.skinning&&s.enable(4),A.morphTargets&&s.enable(5),A.morphNormals&&s.enable(6),A.morphColors&&s.enable(7),A.premultipliedAlpha&&s.enable(8),A.shadowMapEnabled&&s.enable(9),A.physicallyCorrectLights&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.specularIntensityMap&&s.enable(15),A.specularColorMap&&s.enable(16),A.transmission&&s.enable(17),A.transmissionMap&&s.enable(18),A.thicknessMap&&s.enable(19),A.sheen&&s.enable(20),A.sheenColorMap&&s.enable(21),A.sheenRoughnessMap&&s.enable(22),A.decodeVideoTexture&&s.enable(23),A.opaque&&s.enable(24),M.push(s.mask)}function _(M){const A=g[M.type];let L;if(A){const I=hn[A];L=Lc.clone(I.uniforms)}else L=M.uniforms;return L}function b(M,A){let L;for(let I=0,N=l.length;I<N;I++){const P=l[I];if(P.cacheKey===A){L=P,++L.usedTimes;break}}return L===void 0&&(L=new Gd(f,A,M,r),l.push(L)),L}function y(M){if(--M.usedTimes===0){const A=l.indexOf(M);l[A]=l[l.length-1],l.pop(),M.destroy()}}function w(M){o.remove(M)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:w,programs:l,dispose:E}}function Xd(){let f=new WeakMap;function i(r){let a=f.get(r);return a===void 0&&(a={},f.set(r,a)),a}function t(r){f.delete(r)}function e(r,a,s){f.get(r)[a]=s}function n(){f=new WeakMap}return{get:i,remove:t,update:e,dispose:n}}function qd(f,i){return f.groupOrder!==i.groupOrder?f.groupOrder-i.groupOrder:f.renderOrder!==i.renderOrder?f.renderOrder-i.renderOrder:f.material.id!==i.material.id?f.material.id-i.material.id:f.z!==i.z?f.z-i.z:f.id-i.id}function lo(f,i){return f.groupOrder!==i.groupOrder?f.groupOrder-i.groupOrder:f.renderOrder!==i.renderOrder?f.renderOrder-i.renderOrder:f.z!==i.z?i.z-f.z:f.id-i.id}function co(){const f=[];let i=0;const t=[],e=[],n=[];function r(){i=0,t.length=0,e.length=0,n.length=0}function a(u,h,d,g,m,p){let v=f[i];return v===void 0?(v={id:u.id,object:u,geometry:h,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:p},f[i]=v):(v.id=u.id,v.object=u,v.geometry=h,v.material=d,v.groupOrder=g,v.renderOrder=u.renderOrder,v.z=m,v.group=p),i++,v}function s(u,h,d,g,m,p){const v=a(u,h,d,g,m,p);d.transmission>0?e.push(v):d.transparent===!0?n.push(v):t.push(v)}function o(u,h,d,g,m,p){const v=a(u,h,d,g,m,p);d.transmission>0?e.unshift(v):d.transparent===!0?n.unshift(v):t.unshift(v)}function l(u,h){t.length>1&&t.sort(u||qd),e.length>1&&e.sort(h||lo),n.length>1&&n.sort(h||lo)}function c(){for(let u=i,h=f.length;u<h;u++){const d=f[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:e,transparent:n,init:r,push:s,unshift:o,finish:c,sort:l}}function jd(){let f=new WeakMap;function i(e,n){const r=f.get(e);let a;return r===void 0?(a=new co,f.set(e,[a])):n>=r.length?(a=new co,r.push(a)):a=r[n],a}function t(){f=new WeakMap}return{get:i,dispose:t}}function Yd(){const f={};return{get:function(i){if(f[i.id]!==void 0)return f[i.id];let t;switch(i.type){case"DirectionalLight":t={direction:new oe,color:new ut};break;case"SpotLight":t={position:new oe,direction:new oe,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return f[i.id]=t,t}}}function Zd(){const f={};return{get:function(i){if(f[i.id]!==void 0)return f[i.id];let t;switch(i.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return f[i.id]=t,t}}}let Kd=0;function Jd(f,i){return(i.castShadow?2:0)-(f.castShadow?2:0)+(i.map?1:0)-(f.map?1:0)}function $d(f,i){const t=new Yd,e=Zd(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let c=0;c<9;c++)n.probe.push(new oe);const r=new oe,a=new xt,s=new xt;function o(c,u){let h=0,d=0,g=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let m=0,p=0,v=0,x=0,_=0,b=0,y=0,w=0,E=0,M=0;c.sort(Jd);const A=u!==!0?Math.PI:1;for(let I=0,N=c.length;I<N;I++){const P=c[I],U=P.color,k=P.intensity,V=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*k*A,d+=U.g*k*A,g+=U.b*k*A;else if(P.isLightProbe)for(let R=0;R<9;R++)n.probe[R].addScaledVector(P.sh.coefficients[R],k);else if(P.isDirectionalLight){const R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity*A),P.castShadow){const q=P.shadow,X=e.get(P);X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=R,m++}else if(P.isSpotLight){const R=t.get(P);R.position.setFromMatrixPosition(P.matrixWorld),R.color.copy(U).multiplyScalar(k*A),R.distance=V,R.coneCos=Math.cos(P.angle),R.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),R.decay=P.decay,n.spot[v]=R;const q=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,q.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[v]=q.matrix,P.castShadow){const X=e.get(P);X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=j,w++}v++}else if(P.isRectAreaLight){const R=t.get(P);R.color.copy(U).multiplyScalar(k),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=R,x++}else if(P.isPointLight){const R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity*A),R.distance=P.distance,R.decay=P.decay,P.castShadow){const q=P.shadow,X=e.get(P);X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=R,p++}else if(P.isHemisphereLight){const R=t.get(P);R.skyColor.copy(P.color).multiplyScalar(k*A),R.groundColor.copy(P.groundColor).multiplyScalar(k*A),n.hemi[_]=R,_++}}x>0&&(i.isWebGL2||f.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):f.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=g;const L=n.hash;(L.directionalLength!==m||L.pointLength!==p||L.spotLength!==v||L.rectAreaLength!==x||L.hemiLength!==_||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==w||L.numSpotMaps!==E)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=w+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,L.directionalLength=m,L.pointLength=p,L.spotLength=v,L.rectAreaLength=x,L.hemiLength=_,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=w,L.numSpotMaps=E,n.version=Kd++)}function l(c,u){let h=0,d=0,g=0,m=0,p=0;const v=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){const b=c[x];if(b.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),h++}else if(b.isSpotLight){const y=n.spot[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),g++}else if(b.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),s.identity(),a.copy(b.matrixWorld),a.premultiply(v),s.extractRotation(a),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),m++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(v),d++}else if(b.isHemisphereLight){const y=n.hemi[p];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(v),p++}}}return{setup:o,setupView:l,state:n}}function uo(f,i){const t=new $d(f,i),e=[],n=[];function r(){e.length=0,n.length=0}function a(u){e.push(u)}function s(u){n.push(u)}function o(u){t.setup(e,u)}function l(u){t.setupView(e,u)}return{init:r,state:{lightsArray:e,shadowsArray:n,lights:t},setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Qd(f,i){let t=new WeakMap;function e(r,a=0){const s=t.get(r);let o;return s===void 0?(o=new uo(f,i),t.set(r,[o])):a>=s.length?(o=new uo(f,i),s.push(o)):o=s[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class ep extends rr{constructor(i){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(i)}copy(i){return super.copy(i),this.depthPacking=i.depthPacking,this.map=i.map,this.alphaMap=i.alphaMap,this.displacementMap=i.displacementMap,this.displacementScale=i.displacementScale,this.displacementBias=i.displacementBias,this.wireframe=i.wireframe,this.wireframeLinewidth=i.wireframeLinewidth,this}}class tp extends rr{constructor(i){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new oe,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(i)}copy(i){return super.copy(i),this.referencePosition.copy(i.referencePosition),this.nearDistance=i.nearDistance,this.farDistance=i.farDistance,this.map=i.map,this.alphaMap=i.alphaMap,this.displacementMap=i.displacementMap,this.displacementScale=i.displacementScale,this.displacementBias=i.displacementBias,this}}const np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ip=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function rp(f,i,t){let e=new ja;const n=new Qe,r=new Qe,a=new Tt,s=new ep({depthPacking:hc}),o=new tp,l={},c=t.maxTextureSize,u={0:Kt,1:Wn,2:qa},h=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:np,fragmentShader:ip}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const g=new bn;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new An(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io,this.render=function(b,y,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const E=f.getRenderTarget(),M=f.getActiveCubeFace(),A=f.getActiveMipmapLevel(),L=f.state;L.setBlending(Cn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);for(let I=0,N=b.length;I<N;I++){const P=b[I],U=P.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);const k=U.getFrameExtents();if(n.multiply(k),r.copy(U.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/k.x),n.x=r.x*k.x,U.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/k.y),n.y=r.y*k.y,U.mapSize.y=r.y)),U.map===null){const j=this.type!==Hi?{minFilter:Ft,magFilter:Ft}:{};U.map=new jn(n.x,n.y,j),U.map.texture.name=P.name+".shadowMap",U.camera.updateProjectionMatrix()}f.setRenderTarget(U.map),f.clear();const V=U.getViewportCount();for(let j=0;j<V;j++){const R=U.getViewport(j);a.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),L.viewport(a),U.updateMatrices(P,j),e=U.getFrustum(),_(y,w,U.camera,P,this.type)}U.isPointLightShadow!==!0&&this.type===Hi&&v(U,w),U.needsUpdate=!1}p.needsUpdate=!1,f.setRenderTarget(E,M,A)};function v(b,y){const w=i.update(m);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(n.x,n.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,f.setRenderTarget(b.mapPass),f.clear(),f.renderBufferDirect(y,null,w,h,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,f.setRenderTarget(b.map),f.clear(),f.renderBufferDirect(y,null,w,d,m,null)}function x(b,y,w,E,M,A){let L=null;const I=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)L=I;else if(L=w.isPointLight===!0?o:s,f.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){const N=L.uuid,P=y.uuid;let U=l[N];U===void 0&&(U={},l[N]=U);let k=U[P];k===void 0&&(k=L.clone(),U[P]=k),L=k}return L.visible=y.visible,L.wireframe=y.wireframe,A===Hi?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:u[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(L.referencePosition.setFromMatrixPosition(w.matrixWorld),L.nearDistance=E,L.farDistance=M),L}function _(b,y,w,E,M){if(b.visible===!1)return;if(b.layers.test(y.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Hi)&&(!b.frustumCulled||e.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const I=i.update(b),N=b.material;if(Array.isArray(N)){const P=I.groups;for(let U=0,k=P.length;U<k;U++){const V=P[U],j=N[V.materialIndex];if(j&&j.visible){const R=x(b,j,E,w.near,w.far,M);f.renderBufferDirect(w,null,I,R,b,V)}}}else if(N.visible){const P=x(b,N,E,w.near,w.far,M);f.renderBufferDirect(w,null,I,P,b,null)}}const L=b.children;for(let I=0,N=L.length;I<N;I++)_(L[I],y,w,E,M)}}function ap(f,i,t){const e=t.isWebGL2;function n(){let J=!1;const ue=new Tt;let xe=null;const Re=new Tt(0,0,0,0);return{setMask:function(Oe){xe!==Oe&&!J&&(f.colorMask(Oe,Oe,Oe,Oe),xe=Oe)},setLocked:function(Oe){J=Oe},setClear:function(Oe,it,gt,St,sn){sn===!0&&(Oe*=St,it*=St,gt*=St),ue.set(Oe,it,gt,St),Re.equals(ue)===!1&&(f.clearColor(Oe,it,gt,St),Re.copy(ue))},reset:function(){J=!1,xe=null,Re.set(-1,0,0,0)}}}function r(){let J=!1,ue=null,xe=null,Re=null;return{setTest:function(Oe){Oe?Q(2929):ee(2929)},setMask:function(Oe){ue!==Oe&&!J&&(f.depthMask(Oe),ue=Oe)},setFunc:function(Oe){if(xe!==Oe){switch(Oe){case Fl:f.depthFunc(512);break;case Ul:f.depthFunc(519);break;case Bl:f.depthFunc(513);break;case La:f.depthFunc(515);break;case Ol:f.depthFunc(514);break;case Nl:f.depthFunc(518);break;case zl:f.depthFunc(516);break;case Gl:f.depthFunc(517);break;default:f.depthFunc(515)}xe=Oe}},setLocked:function(Oe){J=Oe},setClear:function(Oe){Re!==Oe&&(f.clearDepth(Oe),Re=Oe)},reset:function(){J=!1,ue=null,xe=null,Re=null}}}function a(){let J=!1,ue=null,xe=null,Re=null,Oe=null,it=null,gt=null,St=null,sn=null;return{setTest:function(ct){J||(ct?Q(2960):ee(2960))},setMask:function(ct){ue!==ct&&!J&&(f.stencilMask(ct),ue=ct)},setFunc:function(ct,Ut,Bt){(xe!==ct||Re!==Ut||Oe!==Bt)&&(f.stencilFunc(ct,Ut,Bt),xe=ct,Re=Ut,Oe=Bt)},setOp:function(ct,Ut,Bt){(it!==ct||gt!==Ut||St!==Bt)&&(f.stencilOp(ct,Ut,Bt),it=ct,gt=Ut,St=Bt)},setLocked:function(ct){J=ct},setClear:function(ct){sn!==ct&&(f.clearStencil(ct),sn=ct)},reset:function(){J=!1,ue=null,xe=null,Re=null,Oe=null,it=null,gt=null,St=null,sn=null}}}const s=new n,o=new r,l=new a,c=new WeakMap,u=new WeakMap;let h={},d={},g=new WeakMap,m=[],p=null,v=!1,x=null,_=null,b=null,y=null,w=null,E=null,M=null,A=!1,L=null,I=null,N=null,P=null,U=null;const k=f.getParameter(35661);let V=!1,j=0;const R=f.getParameter(7938);R.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(R)[1]),V=j>=1):R.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),V=j>=2);let q=null,X={};const H=f.getParameter(3088),Y=f.getParameter(2978),K=new Tt().fromArray(H),O=new Tt().fromArray(Y);function B(J,ue,xe){const Re=new Uint8Array(4),Oe=f.createTexture();f.bindTexture(J,Oe),f.texParameteri(J,10241,9728),f.texParameteri(J,10240,9728);for(let it=0;it<xe;it++)f.texImage2D(ue+it,0,6408,1,1,0,6408,5121,Re);return Oe}const F={};F[3553]=B(3553,3553,1),F[34067]=B(34067,34069,6),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Q(2929),o.setFunc(La),Ie(!1),We(ns),Q(2884),He(Cn);function Q(J){h[J]!==!0&&(f.enable(J),h[J]=!0)}function ee(J){h[J]!==!1&&(f.disable(J),h[J]=!1)}function $(J,ue){return d[J]!==ue?(f.bindFramebuffer(J,ue),d[J]=ue,e&&(J===36009&&(d[36160]=ue),J===36160&&(d[36009]=ue)),!0):!1}function ie(J,ue){let xe=m,Re=!1;if(J)if(xe=g.get(ue),xe===void 0&&(xe=[],g.set(ue,xe)),J.isWebGLMultipleRenderTargets){const Oe=J.texture;if(xe.length!==Oe.length||xe[0]!==36064){for(let it=0,gt=Oe.length;it<gt;it++)xe[it]=36064+it;xe.length=Oe.length,Re=!0}}else xe[0]!==36064&&(xe[0]=36064,Re=!0);else xe[0]!==1029&&(xe[0]=1029,Re=!0);Re&&(t.isWebGL2?f.drawBuffers(xe):i.get("WEBGL_draw_buffers").drawBuffersWEBGL(xe))}function ge(J){return p!==J?(f.useProgram(J),p=J,!0):!1}const _e={[mi]:32774,[wl]:32778,[Sl]:32779};if(e)_e[as]=32775,_e[ss]=32776;else{const J=i.get("EXT_blend_minmax");J!==null&&(_e[as]=J.MIN_EXT,_e[ss]=J.MAX_EXT)}const C={[El]:0,[Tl]:1,[Al]:768,[Fo]:770,[Il]:776,[Rl]:774,[Ll]:772,[Cl]:769,[Uo]:771,[Dl]:775,[Pl]:773};function He(J,ue,xe,Re,Oe,it,gt,St){if(J===Cn){v===!0&&(ee(3042),v=!1);return}if(v===!1&&(Q(3042),v=!0),J!==Ml){if(J!==x||St!==A){if((_!==mi||w!==mi)&&(f.blendEquation(32774),_=mi,w=mi),St)switch(J){case yi:f.blendFuncSeparate(1,771,1,771);break;case Ca:f.blendFunc(1,1);break;case is:f.blendFuncSeparate(0,769,0,1);break;case rs:f.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case yi:f.blendFuncSeparate(770,771,1,771);break;case Ca:f.blendFunc(770,1);break;case is:f.blendFuncSeparate(0,769,0,1);break;case rs:f.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}b=null,y=null,E=null,M=null,x=J,A=St}return}Oe=Oe||ue,it=it||xe,gt=gt||Re,(ue!==_||Oe!==w)&&(f.blendEquationSeparate(_e[ue],_e[Oe]),_=ue,w=Oe),(xe!==b||Re!==y||it!==E||gt!==M)&&(f.blendFuncSeparate(C[xe],C[Re],C[it],C[gt]),b=xe,y=Re,E=it,M=gt),x=J,A=!1}function qe(J,ue){J.side===qa?ee(2884):Q(2884);let xe=J.side===Kt;ue&&(xe=!xe),Ie(xe),J.blending===yi&&J.transparent===!1?He(Cn):He(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),s.setMask(J.colorWrite);const Re=J.stencilWrite;l.setTest(Re),Re&&(l.setMask(J.stencilWriteMask),l.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),l.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Pe(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Q(32926):ee(32926)}function Ie(J){L!==J&&(J?f.frontFace(2304):f.frontFace(2305),L=J)}function We(J){J!==xl?(Q(2884),J!==I&&(J===ns?f.cullFace(1029):J===yl?f.cullFace(1028):f.cullFace(1032))):ee(2884),I=J}function pe(J){J!==N&&(V&&f.lineWidth(J),N=J)}function Pe(J,ue,xe){J?(Q(32823),(P!==ue||U!==xe)&&(f.polygonOffset(ue,xe),P=ue,U=xe)):ee(32823)}function ze(J){J?Q(3089):ee(3089)}function Ge(J){J===void 0&&(J=33984+k-1),q!==J&&(f.activeTexture(J),q=J)}function z(J,ue,xe){xe===void 0&&(q===null?xe=33984+k-1:xe=q);let Re=X[xe];Re===void 0&&(Re={type:void 0,texture:void 0},X[xe]=Re),(Re.type!==J||Re.texture!==ue)&&(q!==xe&&(f.activeTexture(xe),q=xe),f.bindTexture(J,ue||F[J]),Re.type=J,Re.texture=ue)}function D(){const J=X[q];J!==void 0&&J.type!==void 0&&(f.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function le(){try{f.compressedTexImage2D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ve(){try{f.compressedTexImage3D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function me(){try{f.texSubImage2D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ye(){try{f.texSubImage3D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function De(){try{f.compressedTexSubImage2D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function W(){try{f.compressedTexSubImage3D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function te(){try{f.texStorage2D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ae(){try{f.texStorage3D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Le(){try{f.texImage2D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ee(){try{f.texImage3D.apply(f,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ue(J){K.equals(J)===!1&&(f.scissor(J.x,J.y,J.z,J.w),K.copy(J))}function Fe(J){O.equals(J)===!1&&(f.viewport(J.x,J.y,J.z,J.w),O.copy(J))}function Ye(J,ue){let xe=u.get(ue);xe===void 0&&(xe=new WeakMap,u.set(ue,xe));let Re=xe.get(J);Re===void 0&&(Re=f.getUniformBlockIndex(ue,J.name),xe.set(J,Re))}function $e(J,ue){const Re=u.get(ue).get(J);c.get(ue)!==Re&&(f.uniformBlockBinding(ue,Re,J.__bindingPointIndex),c.set(ue,Re))}function at(){f.disable(3042),f.disable(2884),f.disable(2929),f.disable(32823),f.disable(3089),f.disable(2960),f.disable(32926),f.blendEquation(32774),f.blendFunc(1,0),f.blendFuncSeparate(1,0,1,0),f.colorMask(!0,!0,!0,!0),f.clearColor(0,0,0,0),f.depthMask(!0),f.depthFunc(513),f.clearDepth(1),f.stencilMask(4294967295),f.stencilFunc(519,0,4294967295),f.stencilOp(7680,7680,7680),f.clearStencil(0),f.cullFace(1029),f.frontFace(2305),f.polygonOffset(0,0),f.activeTexture(33984),f.bindFramebuffer(36160,null),e===!0&&(f.bindFramebuffer(36009,null),f.bindFramebuffer(36008,null)),f.useProgram(null),f.lineWidth(1),f.scissor(0,0,f.canvas.width,f.canvas.height),f.viewport(0,0,f.canvas.width,f.canvas.height),h={},q=null,X={},d={},g=new WeakMap,m=[],p=null,v=!1,x=null,_=null,b=null,y=null,w=null,E=null,M=null,A=!1,L=null,I=null,N=null,P=null,U=null,K.set(0,0,f.canvas.width,f.canvas.height),O.set(0,0,f.canvas.width,f.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Q,disable:ee,bindFramebuffer:$,drawBuffers:ie,useProgram:ge,setBlending:He,setMaterial:qe,setFlipSided:Ie,setCullFace:We,setLineWidth:pe,setPolygonOffset:Pe,setScissorTest:ze,activeTexture:Ge,bindTexture:z,unbindTexture:D,compressedTexImage2D:le,compressedTexImage3D:ve,texImage2D:Le,texImage3D:Ee,updateUBOMapping:Ye,uniformBlockBinding:$e,texStorage2D:te,texStorage3D:Ae,texSubImage2D:me,texSubImage3D:ye,compressedTexSubImage2D:De,compressedTexSubImage3D:W,scissor:Ue,viewport:Fe,reset:at}}function sp(f,i,t,e,n,r,a){const s=n.isWebGL2,o=n.maxTextures,l=n.maxCubemapSize,c=n.maxTextureSize,u=n.maxSamples,h=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap;let m;const p=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,D){return v?new OffscreenCanvas(z,D):Ji("canvas")}function _(z,D,le,ve){let me=1;if((z.width>ve||z.height>ve)&&(me=ve/Math.max(z.width,z.height)),me<1||D===!0)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap){const ye=D?Ua:Math.floor,De=ye(me*z.width),W=ye(me*z.height);m===void 0&&(m=x(De,W));const te=le?x(De,W):m;return te.width=De,te.height=W,te.getContext("2d").drawImage(z,0,0,De,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+De+"x"+W+")."),te}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),z;return z}function b(z){return Ds(z.width)&&Ds(z.height)}function y(z){return s?!1:z.wrapS!==tn||z.wrapT!==tn||z.minFilter!==Ft&&z.minFilter!==jt}function w(z,D){return z.generateMipmaps&&D&&z.minFilter!==Ft&&z.minFilter!==jt}function E(z){f.generateMipmap(z)}function M(z,D,le,ve,me=!1){if(s===!1)return D;if(z!==null){if(f[z]!==void 0)return f[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ye=D;return D===6403&&(le===5126&&(ye=33326),le===5131&&(ye=33325),le===5121&&(ye=33321)),D===33319&&(le===5126&&(ye=33328),le===5131&&(ye=33327),le===5121&&(ye=33323)),D===6408&&(le===5126&&(ye=34836),le===5131&&(ye=34842),le===5121&&(ye=ve===ft&&me===!1?35907:32856),le===32819&&(ye=32854),le===32820&&(ye=32855)),(ye===33325||ye===33326||ye===33327||ye===33328||ye===34842||ye===34836)&&i.get("EXT_color_buffer_float"),ye}function A(z,D,le){return w(z,le)===!0||z.isFramebufferTexture&&z.minFilter!==Ft&&z.minFilter!==jt?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function L(z){return z===Ft||z===os||z===qr?9728:9729}function I(z){const D=z.target;D.removeEventListener("dispose",I),P(D),D.isVideoTexture&&g.delete(D)}function N(z){const D=z.target;D.removeEventListener("dispose",N),k(D)}function P(z){const D=e.get(z);if(D.__webglInit===void 0)return;const le=z.source,ve=p.get(le);if(ve){const me=ve[D.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(z),Object.keys(ve).length===0&&p.delete(le)}e.remove(z)}function U(z){const D=e.get(z);f.deleteTexture(D.__webglTexture);const le=z.source,ve=p.get(le);delete ve[D.__cacheKey],a.memory.textures--}function k(z){const D=z.texture,le=e.get(z),ve=e.get(D);if(ve.__webglTexture!==void 0&&(f.deleteTexture(ve.__webglTexture),a.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let me=0;me<6;me++)f.deleteFramebuffer(le.__webglFramebuffer[me]),le.__webglDepthbuffer&&f.deleteRenderbuffer(le.__webglDepthbuffer[me]);else{if(f.deleteFramebuffer(le.__webglFramebuffer),le.__webglDepthbuffer&&f.deleteRenderbuffer(le.__webglDepthbuffer),le.__webglMultisampledFramebuffer&&f.deleteFramebuffer(le.__webglMultisampledFramebuffer),le.__webglColorRenderbuffer)for(let me=0;me<le.__webglColorRenderbuffer.length;me++)le.__webglColorRenderbuffer[me]&&f.deleteRenderbuffer(le.__webglColorRenderbuffer[me]);le.__webglDepthRenderbuffer&&f.deleteRenderbuffer(le.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let me=0,ye=D.length;me<ye;me++){const De=e.get(D[me]);De.__webglTexture&&(f.deleteTexture(De.__webglTexture),a.memory.textures--),e.remove(D[me])}e.remove(D),e.remove(z)}let V=0;function j(){V=0}function R(){const z=V;return z>=o&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+o),V+=1,z}function q(z){const D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.encoding),D.join()}function X(z,D){const le=e.get(z);if(z.isVideoTexture&&ze(z),z.isRenderTargetTexture===!1&&z.version>0&&le.__version!==z.version){const ve=z.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(le,z,D);return}}t.bindTexture(3553,le.__webglTexture,33984+D)}function H(z,D){const le=e.get(z);if(z.version>0&&le.__version!==z.version){ee(le,z,D);return}t.bindTexture(35866,le.__webglTexture,33984+D)}function Y(z,D){const le=e.get(z);if(z.version>0&&le.__version!==z.version){ee(le,z,D);return}t.bindTexture(32879,le.__webglTexture,33984+D)}function K(z,D){const le=e.get(z);if(z.version>0&&le.__version!==z.version){$(le,z,D);return}t.bindTexture(34067,le.__webglTexture,33984+D)}const O={[Da]:10497,[tn]:33071,[Ia]:33648},B={[Ft]:9728,[os]:9984,[qr]:9986,[jt]:9729,[Yl]:9985,[Yi]:9987};function F(z,D,le){if(le?(f.texParameteri(z,10242,O[D.wrapS]),f.texParameteri(z,10243,O[D.wrapT]),(z===32879||z===35866)&&f.texParameteri(z,32882,O[D.wrapR]),f.texParameteri(z,10240,B[D.magFilter]),f.texParameteri(z,10241,B[D.minFilter])):(f.texParameteri(z,10242,33071),f.texParameteri(z,10243,33071),(z===32879||z===35866)&&f.texParameteri(z,32882,33071),(D.wrapS!==tn||D.wrapT!==tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),f.texParameteri(z,10240,L(D.magFilter)),f.texParameteri(z,10241,L(D.minFilter)),D.minFilter!==Ft&&D.minFilter!==jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),i.has("EXT_texture_filter_anisotropic")===!0){const ve=i.get("EXT_texture_filter_anisotropic");if(D.magFilter===Ft||D.minFilter!==qr&&D.minFilter!==Yi||D.type===Gn&&i.has("OES_texture_float_linear")===!1||s===!1&&D.type===Zi&&i.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||e.get(D).__currentAnisotropy)&&(f.texParameterf(z,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),e.get(D).__currentAnisotropy=D.anisotropy)}}function Q(z,D){let le=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",I));const ve=D.source;let me=p.get(ve);me===void 0&&(me={},p.set(ve,me));const ye=q(D);if(ye!==z.__cacheKey){me[ye]===void 0&&(me[ye]={texture:f.createTexture(),usedTimes:0},a.memory.textures++,le=!0),me[ye].usedTimes++;const De=me[z.__cacheKey];De!==void 0&&(me[z.__cacheKey].usedTimes--,De.usedTimes===0&&U(D)),z.__cacheKey=ye,z.__webglTexture=me[ye].texture}return le}function ee(z,D,le){let ve=3553;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ve=35866),D.isData3DTexture&&(ve=32879);const me=Q(z,D),ye=D.source;t.bindTexture(ve,z.__webglTexture,33984+le);const De=e.get(ye);if(ye.version!==De.__version||me===!0){t.activeTexture(33984+le),f.pixelStorei(37440,D.flipY),f.pixelStorei(37441,D.premultiplyAlpha),f.pixelStorei(3317,D.unpackAlignment),f.pixelStorei(37443,0);const W=y(D)&&b(D.image)===!1;let te=_(D.image,W,!1,c);te=Ge(D,te);const Ae=b(te)||s,Le=r.convert(D.format,D.encoding);let Ee=r.convert(D.type),Ue=M(D.internalFormat,Le,Ee,D.encoding,D.isVideoTexture);F(ve,D,Ae);let Fe;const Ye=D.mipmaps,$e=s&&D.isVideoTexture!==!0,at=De.__version===void 0||me===!0,J=A(D,te,Ae);if(D.isDepthTexture)Ue=6402,s?D.type===Gn?Ue=36012:D.type===zn?Ue=33190:D.type===bi?Ue=35056:Ue=33189:D.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Vn&&Ue===6402&&D.type!==No&&D.type!==zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=zn,Ee=r.convert(D.type)),D.format===Si&&Ue===6402&&(Ue=34041,D.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=bi,Ee=r.convert(D.type))),at&&($e?t.texStorage2D(3553,1,Ue,te.width,te.height):t.texImage2D(3553,0,Ue,te.width,te.height,0,Le,Ee,null));else if(D.isDataTexture)if(Ye.length>0&&Ae){$e&&at&&t.texStorage2D(3553,J,Ue,Ye[0].width,Ye[0].height);for(let ue=0,xe=Ye.length;ue<xe;ue++)Fe=Ye[ue],$e?t.texSubImage2D(3553,ue,0,0,Fe.width,Fe.height,Le,Ee,Fe.data):t.texImage2D(3553,ue,Ue,Fe.width,Fe.height,0,Le,Ee,Fe.data);D.generateMipmaps=!1}else $e?(at&&t.texStorage2D(3553,J,Ue,te.width,te.height),t.texSubImage2D(3553,0,0,0,te.width,te.height,Le,Ee,te.data)):t.texImage2D(3553,0,Ue,te.width,te.height,0,Le,Ee,te.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){$e&&at&&t.texStorage3D(35866,J,Ue,Ye[0].width,Ye[0].height,te.depth);for(let ue=0,xe=Ye.length;ue<xe;ue++)Fe=Ye[ue],D.format!==nn?Le!==null?$e?t.compressedTexSubImage3D(35866,ue,0,0,0,Fe.width,Fe.height,te.depth,Le,Fe.data,0,0):t.compressedTexImage3D(35866,ue,Ue,Fe.width,Fe.height,te.depth,0,Fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?t.texSubImage3D(35866,ue,0,0,0,Fe.width,Fe.height,te.depth,Le,Ee,Fe.data):t.texImage3D(35866,ue,Ue,Fe.width,Fe.height,te.depth,0,Le,Ee,Fe.data)}else{$e&&at&&t.texStorage2D(3553,J,Ue,Ye[0].width,Ye[0].height);for(let ue=0,xe=Ye.length;ue<xe;ue++)Fe=Ye[ue],D.format!==nn?Le!==null?$e?t.compressedTexSubImage2D(3553,ue,0,0,Fe.width,Fe.height,Le,Fe.data):t.compressedTexImage2D(3553,ue,Ue,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?t.texSubImage2D(3553,ue,0,0,Fe.width,Fe.height,Le,Ee,Fe.data):t.texImage2D(3553,ue,Ue,Fe.width,Fe.height,0,Le,Ee,Fe.data)}else if(D.isDataArrayTexture)$e?(at&&t.texStorage3D(35866,J,Ue,te.width,te.height,te.depth),t.texSubImage3D(35866,0,0,0,0,te.width,te.height,te.depth,Le,Ee,te.data)):t.texImage3D(35866,0,Ue,te.width,te.height,te.depth,0,Le,Ee,te.data);else if(D.isData3DTexture)$e?(at&&t.texStorage3D(32879,J,Ue,te.width,te.height,te.depth),t.texSubImage3D(32879,0,0,0,0,te.width,te.height,te.depth,Le,Ee,te.data)):t.texImage3D(32879,0,Ue,te.width,te.height,te.depth,0,Le,Ee,te.data);else if(D.isFramebufferTexture){if(at)if($e)t.texStorage2D(3553,J,Ue,te.width,te.height);else{let ue=te.width,xe=te.height;for(let Re=0;Re<J;Re++)t.texImage2D(3553,Re,Ue,ue,xe,0,Le,Ee,null),ue>>=1,xe>>=1}}else if(Ye.length>0&&Ae){$e&&at&&t.texStorage2D(3553,J,Ue,Ye[0].width,Ye[0].height);for(let ue=0,xe=Ye.length;ue<xe;ue++)Fe=Ye[ue],$e?t.texSubImage2D(3553,ue,0,0,Le,Ee,Fe):t.texImage2D(3553,ue,Ue,Le,Ee,Fe);D.generateMipmaps=!1}else $e?(at&&t.texStorage2D(3553,J,Ue,te.width,te.height),t.texSubImage2D(3553,0,0,0,Le,Ee,te)):t.texImage2D(3553,0,Ue,Le,Ee,te);w(D,Ae)&&E(ve),De.__version=ye.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function $(z,D,le){if(D.image.length!==6)return;const ve=Q(z,D),me=D.source;t.bindTexture(34067,z.__webglTexture,33984+le);const ye=e.get(me);if(me.version!==ye.__version||ve===!0){t.activeTexture(33984+le),f.pixelStorei(37440,D.flipY),f.pixelStorei(37441,D.premultiplyAlpha),f.pixelStorei(3317,D.unpackAlignment),f.pixelStorei(37443,0);const De=D.isCompressedTexture||D.image[0].isCompressedTexture,W=D.image[0]&&D.image[0].isDataTexture,te=[];for(let ue=0;ue<6;ue++)!De&&!W?te[ue]=_(D.image[ue],!1,!0,l):te[ue]=W?D.image[ue].image:D.image[ue],te[ue]=Ge(D,te[ue]);const Ae=te[0],Le=b(Ae)||s,Ee=r.convert(D.format,D.encoding),Ue=r.convert(D.type),Fe=M(D.internalFormat,Ee,Ue,D.encoding),Ye=s&&D.isVideoTexture!==!0,$e=ye.__version===void 0||ve===!0;let at=A(D,Ae,Le);F(34067,D,Le);let J;if(De){Ye&&$e&&t.texStorage2D(34067,at,Fe,Ae.width,Ae.height);for(let ue=0;ue<6;ue++){J=te[ue].mipmaps;for(let xe=0;xe<J.length;xe++){const Re=J[xe];D.format!==nn?Ee!==null?Ye?t.compressedTexSubImage2D(34069+ue,xe,0,0,Re.width,Re.height,Ee,Re.data):t.compressedTexImage2D(34069+ue,xe,Fe,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(34069+ue,xe,0,0,Re.width,Re.height,Ee,Ue,Re.data):t.texImage2D(34069+ue,xe,Fe,Re.width,Re.height,0,Ee,Ue,Re.data)}}}else{J=D.mipmaps,Ye&&$e&&(J.length>0&&at++,t.texStorage2D(34067,at,Fe,te[0].width,te[0].height));for(let ue=0;ue<6;ue++)if(W){Ye?t.texSubImage2D(34069+ue,0,0,0,te[ue].width,te[ue].height,Ee,Ue,te[ue].data):t.texImage2D(34069+ue,0,Fe,te[ue].width,te[ue].height,0,Ee,Ue,te[ue].data);for(let xe=0;xe<J.length;xe++){const Oe=J[xe].image[ue].image;Ye?t.texSubImage2D(34069+ue,xe+1,0,0,Oe.width,Oe.height,Ee,Ue,Oe.data):t.texImage2D(34069+ue,xe+1,Fe,Oe.width,Oe.height,0,Ee,Ue,Oe.data)}}else{Ye?t.texSubImage2D(34069+ue,0,0,0,Ee,Ue,te[ue]):t.texImage2D(34069+ue,0,Fe,Ee,Ue,te[ue]);for(let xe=0;xe<J.length;xe++){const Re=J[xe];Ye?t.texSubImage2D(34069+ue,xe+1,0,0,Ee,Ue,Re.image[ue]):t.texImage2D(34069+ue,xe+1,Fe,Ee,Ue,Re.image[ue])}}}w(D,Le)&&E(34067),ye.__version=me.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function ie(z,D,le,ve,me){const ye=r.convert(le.format,le.encoding),De=r.convert(le.type),W=M(le.internalFormat,ye,De,le.encoding);e.get(D).__hasExternalTextures||(me===32879||me===35866?t.texImage3D(me,0,W,D.width,D.height,D.depth,0,ye,De,null):t.texImage2D(me,0,W,D.width,D.height,0,ye,De,null)),t.bindFramebuffer(36160,z),Pe(D)?h.framebufferTexture2DMultisampleEXT(36160,ve,me,e.get(le).__webglTexture,0,pe(D)):(me===3553||me>=34069&&me<=34074)&&f.framebufferTexture2D(36160,ve,me,e.get(le).__webglTexture,0),t.bindFramebuffer(36160,null)}function ge(z,D,le){if(f.bindRenderbuffer(36161,z),D.depthBuffer&&!D.stencilBuffer){let ve=33189;if(le||Pe(D)){const me=D.depthTexture;me&&me.isDepthTexture&&(me.type===Gn?ve=36012:me.type===zn&&(ve=33190));const ye=pe(D);Pe(D)?h.renderbufferStorageMultisampleEXT(36161,ye,ve,D.width,D.height):f.renderbufferStorageMultisample(36161,ye,ve,D.width,D.height)}else f.renderbufferStorage(36161,ve,D.width,D.height);f.framebufferRenderbuffer(36160,36096,36161,z)}else if(D.depthBuffer&&D.stencilBuffer){const ve=pe(D);le&&Pe(D)===!1?f.renderbufferStorageMultisample(36161,ve,35056,D.width,D.height):Pe(D)?h.renderbufferStorageMultisampleEXT(36161,ve,35056,D.width,D.height):f.renderbufferStorage(36161,34041,D.width,D.height),f.framebufferRenderbuffer(36160,33306,36161,z)}else{const ve=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let me=0;me<ve.length;me++){const ye=ve[me],De=r.convert(ye.format,ye.encoding),W=r.convert(ye.type),te=M(ye.internalFormat,De,W,ye.encoding),Ae=pe(D);le&&Pe(D)===!1?f.renderbufferStorageMultisample(36161,Ae,te,D.width,D.height):Pe(D)?h.renderbufferStorageMultisampleEXT(36161,Ae,te,D.width,D.height):f.renderbufferStorage(36161,te,D.width,D.height)}}f.bindRenderbuffer(36161,null)}function _e(z,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!e.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),X(D.depthTexture,0);const ve=e.get(D.depthTexture).__webglTexture,me=pe(D);if(D.depthTexture.format===Vn)Pe(D)?h.framebufferTexture2DMultisampleEXT(36160,36096,3553,ve,0,me):f.framebufferTexture2D(36160,36096,3553,ve,0);else if(D.depthTexture.format===Si)Pe(D)?h.framebufferTexture2DMultisampleEXT(36160,33306,3553,ve,0,me):f.framebufferTexture2D(36160,33306,3553,ve,0);else throw new Error("Unknown depthTexture format")}function C(z){const D=e.get(z),le=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!D.__autoAllocateDepthBuffer){if(le)throw new Error("target.depthTexture not supported in Cube render targets");_e(D.__webglFramebuffer,z)}else if(le){D.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)t.bindFramebuffer(36160,D.__webglFramebuffer[ve]),D.__webglDepthbuffer[ve]=f.createRenderbuffer(),ge(D.__webglDepthbuffer[ve],z,!1)}else t.bindFramebuffer(36160,D.__webglFramebuffer),D.__webglDepthbuffer=f.createRenderbuffer(),ge(D.__webglDepthbuffer,z,!1);t.bindFramebuffer(36160,null)}function He(z,D,le){const ve=e.get(z);D!==void 0&&ie(ve.__webglFramebuffer,z,z.texture,36064,3553),le!==void 0&&C(z)}function qe(z){const D=z.texture,le=e.get(z),ve=e.get(D);z.addEventListener("dispose",N),z.isWebGLMultipleRenderTargets!==!0&&(ve.__webglTexture===void 0&&(ve.__webglTexture=f.createTexture()),ve.__version=D.version,a.memory.textures++);const me=z.isWebGLCubeRenderTarget===!0,ye=z.isWebGLMultipleRenderTargets===!0,De=b(z)||s;if(me){le.__webglFramebuffer=[];for(let W=0;W<6;W++)le.__webglFramebuffer[W]=f.createFramebuffer()}else{if(le.__webglFramebuffer=f.createFramebuffer(),ye)if(n.drawBuffers){const W=z.texture;for(let te=0,Ae=W.length;te<Ae;te++){const Le=e.get(W[te]);Le.__webglTexture===void 0&&(Le.__webglTexture=f.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(s&&z.samples>0&&Pe(z)===!1){const W=ye?D:[D];le.__webglMultisampledFramebuffer=f.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,le.__webglMultisampledFramebuffer);for(let te=0;te<W.length;te++){const Ae=W[te];le.__webglColorRenderbuffer[te]=f.createRenderbuffer(),f.bindRenderbuffer(36161,le.__webglColorRenderbuffer[te]);const Le=r.convert(Ae.format,Ae.encoding),Ee=r.convert(Ae.type),Ue=M(Ae.internalFormat,Le,Ee,Ae.encoding,z.isXRRenderTarget===!0),Fe=pe(z);f.renderbufferStorageMultisample(36161,Fe,Ue,z.width,z.height),f.framebufferRenderbuffer(36160,36064+te,36161,le.__webglColorRenderbuffer[te])}f.bindRenderbuffer(36161,null),z.depthBuffer&&(le.__webglDepthRenderbuffer=f.createRenderbuffer(),ge(le.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(36160,null)}}if(me){t.bindTexture(34067,ve.__webglTexture),F(34067,D,De);for(let W=0;W<6;W++)ie(le.__webglFramebuffer[W],z,D,36064,34069+W);w(D,De)&&E(34067),t.unbindTexture()}else if(ye){const W=z.texture;for(let te=0,Ae=W.length;te<Ae;te++){const Le=W[te],Ee=e.get(Le);t.bindTexture(3553,Ee.__webglTexture),F(3553,Le,De),ie(le.__webglFramebuffer,z,Le,36064+te,3553),w(Le,De)&&E(3553)}t.unbindTexture()}else{let W=3553;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(s?W=z.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(W,ve.__webglTexture),F(W,D,De),ie(le.__webglFramebuffer,z,D,36064,W),w(D,De)&&E(W),t.unbindTexture()}z.depthBuffer&&C(z)}function Ie(z){const D=b(z)||s,le=z.isWebGLMultipleRenderTargets===!0?z.texture:[z.texture];for(let ve=0,me=le.length;ve<me;ve++){const ye=le[ve];if(w(ye,D)){const De=z.isWebGLCubeRenderTarget?34067:3553,W=e.get(ye).__webglTexture;t.bindTexture(De,W),E(De),t.unbindTexture()}}}function We(z){if(s&&z.samples>0&&Pe(z)===!1){const D=z.isWebGLMultipleRenderTargets?z.texture:[z.texture],le=z.width,ve=z.height;let me=16384;const ye=[],De=z.stencilBuffer?33306:36096,W=e.get(z),te=z.isWebGLMultipleRenderTargets===!0;if(te)for(let Ae=0;Ae<D.length;Ae++)t.bindFramebuffer(36160,W.__webglMultisampledFramebuffer),f.framebufferRenderbuffer(36160,36064+Ae,36161,null),t.bindFramebuffer(36160,W.__webglFramebuffer),f.framebufferTexture2D(36009,36064+Ae,3553,null,0);t.bindFramebuffer(36008,W.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,W.__webglFramebuffer);for(let Ae=0;Ae<D.length;Ae++){ye.push(36064+Ae),z.depthBuffer&&ye.push(De);const Le=W.__ignoreDepthValues!==void 0?W.__ignoreDepthValues:!1;if(Le===!1&&(z.depthBuffer&&(me|=256),z.stencilBuffer&&(me|=1024)),te&&f.framebufferRenderbuffer(36008,36064,36161,W.__webglColorRenderbuffer[Ae]),Le===!0&&(f.invalidateFramebuffer(36008,[De]),f.invalidateFramebuffer(36009,[De])),te){const Ee=e.get(D[Ae]).__webglTexture;f.framebufferTexture2D(36009,36064,3553,Ee,0)}f.blitFramebuffer(0,0,le,ve,0,0,le,ve,me,9728),d&&f.invalidateFramebuffer(36008,ye)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),te)for(let Ae=0;Ae<D.length;Ae++){t.bindFramebuffer(36160,W.__webglMultisampledFramebuffer),f.framebufferRenderbuffer(36160,36064+Ae,36161,W.__webglColorRenderbuffer[Ae]);const Le=e.get(D[Ae]).__webglTexture;t.bindFramebuffer(36160,W.__webglFramebuffer),f.framebufferTexture2D(36009,36064+Ae,3553,Le,0)}t.bindFramebuffer(36009,W.__webglMultisampledFramebuffer)}}function pe(z){return Math.min(u,z.samples)}function Pe(z){const D=e.get(z);return s&&z.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ze(z){const D=a.render.frame;g.get(z)!==D&&(g.set(z,D),z.update())}function Ge(z,D){const le=z.encoding,ve=z.format,me=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===Fa||le!==qn&&(le===ft?s===!1?i.has("EXT_sRGB")===!0&&ve===nn?(z.format=Fa,z.minFilter=jt,z.generateMipmaps=!1):D=Vo.sRGBToLinear(D):(ve!==nn||me!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",le)),D}this.allocateTextureUnit=R,this.resetTextureUnits=j,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=K,this.rebindTextures=He,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=C,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Pe}function op(f,i,t){const e=t.isWebGL2;function n(r,a=null){let s;if(r===Xn)return 5121;if(r===$l)return 32819;if(r===Ql)return 32820;if(r===Zl)return 5120;if(r===Kl)return 5122;if(r===No)return 5123;if(r===Jl)return 5124;if(r===zn)return 5125;if(r===Gn)return 5126;if(r===Zi)return e?5131:(s=i.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===ec)return 6406;if(r===nn)return 6408;if(r===nc)return 6409;if(r===ic)return 6410;if(r===Vn)return 6402;if(r===Si)return 34041;if(r===tc)return console.warn("THREE.WebGLRenderer: THREE.RGBFormat has been removed. Use THREE.RGBAFormat instead. https://github.com/mrdoob/three.js/pull/23228"),6408;if(r===Fa)return s=i.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===rc)return 6403;if(r===ac)return 36244;if(r===sc)return 33319;if(r===oc)return 33320;if(r===lc)return 36249;if(r===jr||r===Yr||r===Zr||r===Kr)if(a===ft)if(s=i.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(r===jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=i.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ls||r===cs||r===us||r===hs)if(s=i.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===ls)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===us)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cc)return s=i.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fs||r===ds)if(s=i.get("WEBGL_compressed_texture_etc"),s!==null){if(r===fs)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===ds)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ps||r===ms||r===gs||r===vs||r===_s||r===xs||r===ys||r===bs||r===Ms||r===ws||r===Ss||r===Es||r===Ts||r===As)if(s=i.get("WEBGL_compressed_texture_astc"),s!==null){if(r===ps)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ms)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===gs)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vs)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_s)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xs)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ys)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bs)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ms)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ws)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ss)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Es)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ts)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===As)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cs)if(s=i.get("EXT_texture_compression_bptc"),s!==null){if(r===Cs)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;return r===bi?e?34042:(s=i.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):f[r]!==void 0?f[r]:null}return{convert:n}}class lp extends Yt{constructor(i=[]){super(),this.isArrayCamera=!0,this.cameras=i}}class Lr extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const cp={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(i){return this._targetRay!==null&&this._targetRay.dispatchEvent(i),this._grip!==null&&this._grip.dispatchEvent(i),this._hand!==null&&this._hand.dispatchEvent(i),this}connect(i){if(i&&i.hand){const t=this._hand;if(t)for(const e of i.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:i}),this}disconnect(i){return this.dispatchEvent({type:"disconnected",data:i}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(i,t,e){let n=null,r=null,a=null;const s=this._targetRay,o=this._grip,l=this._hand;if(i&&t.session.visibilityState!=="visible-blurred"){if(l&&i.hand){a=!0;for(const m of i.hand.values()){const p=t.getJointPose(m,e),v=this._getHandJoint(l,m);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.jointRadius=p.radius),v.visible=p!==null}const c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:i.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:i.handedness,target:this}))}else o!==null&&i.gripSpace&&(r=t.getPose(i.gripSpace,e),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(n=t.getPose(i.targetRaySpace,e),n===null&&r!==null&&(n=r),n!==null&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),n.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(n.linearVelocity)):s.hasLinearVelocity=!1,n.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(n.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return s!==null&&(s.visible=n!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(i,t){if(i.joints[t.jointName]===void 0){const e=new Lr;e.matrixAutoUpdate=!1,e.visible=!1,i.joints[t.jointName]=e,i.add(e)}return i.joints[t.jointName]}}class up extends zt{constructor(i,t,e,n,r,a,s,o,l,c){if(c=c!==void 0?c:Vn,c!==Vn&&c!==Si)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");e===void 0&&c===Vn&&(e=zn),e===void 0&&c===Si&&(e=bi),super(null,n,r,a,s,o,c,e,l),this.isDepthTexture=!0,this.image={width:i,height:t},this.magFilter=s!==void 0?s:Ft,this.minFilter=o!==void 0?o:Ft,this.flipY=!1,this.generateMipmaps=!1}}class hp extends Kn{constructor(i,t){super();const e=this;let n=null,r=1,a=null,s="local-floor",o=null,l=null,c=null,u=null,h=null,d=null;const g=t.getContextAttributes();let m=null,p=null;const v=[],x=[],_=new Set,b=new Map,y=new Yt;y.layers.enable(1),y.viewport=new Tt;const w=new Yt;w.layers.enable(2),w.viewport=new Tt;const E=[y,w],M=new lp;M.layers.enable(1),M.layers.enable(2);let A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Y=v[H];return Y===void 0&&(Y=new wa,v[H]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(H){let Y=v[H];return Y===void 0&&(Y=new wa,v[H]=Y),Y.getGripSpace()},this.getHand=function(H){let Y=v[H];return Y===void 0&&(Y=new wa,v[H]=Y),Y.getHandSpace()};function I(H){const Y=x.indexOf(H.inputSource);if(Y===-1)return;const K=v[Y];K!==void 0&&K.dispatchEvent({type:H.type,data:H.inputSource})}function N(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",P);for(let H=0;H<v.length;H++){const Y=x[H];Y!==null&&(x[H]=null,v[H].disconnect(Y))}A=null,L=null,i.setRenderTarget(m),h=null,u=null,c=null,n=null,p=null,X.stop(),e.isPresenting=!1,e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,e.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){s=H,e.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(H){o=H},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return c},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(m=i.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",N),n.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),n.renderState.layers===void 0||i.capabilities.isWebGL2===!1){const Y={antialias:n.renderState.layers===void 0?g.antialias:!0,alpha:g.alpha,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(n,t,Y),n.updateRenderState({baseLayer:h}),p=new jn(h.framebufferWidth,h.framebufferHeight,{format:nn,type:Xn,encoding:i.outputEncoding,stencilBuffer:g.stencil})}else{let Y=null,K=null,O=null;g.depth&&(O=g.stencil?35056:33190,Y=g.stencil?Si:Vn,K=g.stencil?bi:zn);const B={colorFormat:32856,depthFormat:O,scaleFactor:r};c=new XRWebGLBinding(n,t),u=c.createProjectionLayer(B),n.updateRenderState({layers:[u]}),p=new jn(u.textureWidth,u.textureHeight,{format:nn,type:Xn,depthTexture:new up(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,encoding:i.outputEncoding,samples:g.antialias?4:0});const F=i.properties.get(p);F.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(1),o=null,a=await n.requestReferenceSpace(s),X.setContext(n),X.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}};function P(H){for(let Y=0;Y<H.removed.length;Y++){const K=H.removed[Y],O=x.indexOf(K);O>=0&&(x[O]=null,v[O].disconnect(K))}for(let Y=0;Y<H.added.length;Y++){const K=H.added[Y];let O=x.indexOf(K);if(O===-1){for(let F=0;F<v.length;F++)if(F>=x.length){x.push(K),O=F;break}else if(x[F]===null){x[F]=K,O=F;break}if(O===-1)break}const B=v[O];B&&B.connect(K)}}const U=new oe,k=new oe;function V(H,Y,K){U.setFromMatrixPosition(Y.matrixWorld),k.setFromMatrixPosition(K.matrixWorld);const O=U.distanceTo(k),B=Y.projectionMatrix.elements,F=K.projectionMatrix.elements,Q=B[14]/(B[10]-1),ee=B[14]/(B[10]+1),$=(B[9]+1)/B[5],ie=(B[9]-1)/B[5],ge=(B[8]-1)/B[0],_e=(F[8]+1)/F[0],C=Q*ge,He=Q*_e,qe=O/(-ge+_e),Ie=qe*-ge;Y.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Ie),H.translateZ(qe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();const We=Q+qe,pe=ee+qe,Pe=C-Ie,ze=He+(O-Ie),Ge=$*ee/pe*We,z=ie*ee/pe*We;H.projectionMatrix.makePerspective(Pe,ze,Ge,z,We,pe)}function j(H,Y){Y===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Y.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;M.near=w.near=y.near=H.near,M.far=w.far=y.far=H.far,(A!==M.near||L!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,L=M.far);const Y=H.parent,K=M.cameras;j(M,Y);for(let B=0;B<K.length;B++)j(K[B],Y);M.matrixWorld.decompose(M.position,M.quaternion,M.scale),H.matrix.copy(M.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);const O=H.children;for(let B=0,F=O.length;B<F;B++)O[B].updateMatrixWorld(!0);K.length===2?V(M,y,w):M.projectionMatrix.copy(y.projectionMatrix)},this.getCamera=function(){return M},this.getFoveation=function(){if(u!==null)return u.fixedFoveation;if(h!==null)return h.fixedFoveation},this.setFoveation=function(H){u!==null&&(u.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.getPlanes=function(){return _};let R=null;function q(H,Y){if(l=Y.getViewerPose(o||a),d=Y,l!==null){const K=l.views;h!==null&&(i.setRenderTargetFramebuffer(p,h.framebuffer),i.setRenderTarget(p));let O=!1;K.length!==M.cameras.length&&(M.cameras.length=0,O=!0);for(let B=0;B<K.length;B++){const F=K[B];let Q=null;if(h!==null)Q=h.getViewport(F);else{const $=c.getViewSubImage(u,F);Q=$.viewport,B===0&&(i.setRenderTargetTextures(p,$.colorTexture,u.ignoreDepthValues?void 0:$.depthStencilTexture),i.setRenderTarget(p))}let ee=E[B];ee===void 0&&(ee=new Yt,ee.layers.enable(B),ee.viewport=new Tt,E[B]=ee),ee.matrix.fromArray(F.transform.matrix),ee.projectionMatrix.fromArray(F.projectionMatrix),ee.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&M.matrix.copy(ee.matrix),O===!0&&M.cameras.push(ee)}}for(let K=0;K<v.length;K++){const O=x[K],B=v[K];O!==null&&B!==void 0&&B.update(O,Y,o||a)}if(R&&R(H,Y),Y.detectedPlanes){e.dispatchEvent({type:"planesdetected",data:Y.detectedPlanes});let K=null;for(const O of _)Y.detectedPlanes.has(O)||(K===null&&(K=[]),K.push(O));if(K!==null)for(const O of K)_.delete(O),b.delete(O),e.dispatchEvent({type:"planeremoved",data:O});for(const O of Y.detectedPlanes)if(!_.has(O))_.add(O),b.set(O,Y.lastChangedTime),e.dispatchEvent({type:"planeadded",data:O});else{const B=b.get(O);O.lastChangedTime>B&&(b.set(O,O.lastChangedTime),e.dispatchEvent({type:"planechanged",data:O}))}}d=null}const X=new $o;X.setAnimationLoop(q),this.setAnimationLoop=function(H){R=H},this.dispose=function(){}}}function fp(f,i){function t(m,p){p.color.getRGB(m.fogColor.value,Zo(f)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function e(m,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(m,p):p.isMeshToonMaterial?(n(m,p),c(m,p)):p.isMeshPhongMaterial?(n(m,p),l(m,p)):p.isMeshStandardMaterial?(n(m,p),u(m,p),p.isMeshPhysicalMaterial&&h(m,p,_)):p.isMeshMatcapMaterial?(n(m,p),d(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),g(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?s(m,p,v,x):p.isSpriteMaterial?o(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map),p.alphaMap&&(m.alphaMap.value=p.alphaMap),p.bumpMap&&(m.bumpMap.value=p.bumpMap,m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.displacementMap&&(m.displacementMap.value=p.displacementMap,m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap),p.normalMap&&(m.normalMap.value=p.normalMap,m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.specularMap&&(m.specularMap.value=p.specularMap),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=i.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const b=f.physicallyCorrectLights!==!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*b}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity);let x;p.map?x=p.map:p.specularMap?x=p.specularMap:p.displacementMap?x=p.displacementMap:p.normalMap?x=p.normalMap:p.bumpMap?x=p.bumpMap:p.roughnessMap?x=p.roughnessMap:p.metalnessMap?x=p.metalnessMap:p.alphaMap?x=p.alphaMap:p.emissiveMap?x=p.emissiveMap:p.clearcoatMap?x=p.clearcoatMap:p.clearcoatNormalMap?x=p.clearcoatNormalMap:p.clearcoatRoughnessMap?x=p.clearcoatRoughnessMap:p.iridescenceMap?x=p.iridescenceMap:p.iridescenceThicknessMap?x=p.iridescenceThicknessMap:p.specularIntensityMap?x=p.specularIntensityMap:p.specularColorMap?x=p.specularColorMap:p.transmissionMap?x=p.transmissionMap:p.thicknessMap?x=p.thicknessMap:p.sheenColorMap?x=p.sheenColorMap:p.sheenRoughnessMap&&(x=p.sheenRoughnessMap),x!==void 0&&(x.isWebGLRenderTarget&&(x=x.texture),x.matrixAutoUpdate===!0&&x.updateMatrix(),m.uvTransform.value.copy(x.matrix));let _;p.aoMap?_=p.aoMap:p.lightMap&&(_=p.lightMap),_!==void 0&&(_.isWebGLRenderTarget&&(_=_.texture),_.matrixAutoUpdate===!0&&_.updateMatrix(),m.uv2Transform.value.copy(_.matrix))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function s(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map),p.alphaMap&&(m.alphaMap.value=p.alphaMap),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _;p.map?_=p.map:p.alphaMap&&(_=p.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),m.uvTransform.value.copy(_.matrix))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map),p.alphaMap&&(m.alphaMap.value=p.alphaMap),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v;p.map?v=p.map:p.alphaMap&&(v=p.alphaMap),v!==void 0&&(v.matrixAutoUpdate===!0&&v.updateMatrix(),m.uvTransform.value.copy(v.matrix))}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function c(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.roughness.value=p.roughness,m.metalness.value=p.metalness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap),p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap),i.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap)),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),m.clearcoatNormalMap.value=p.clearcoatNormalMap,p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap)),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap)}function d(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){m.referencePosition.value.copy(p.referencePosition),m.nearDistance.value=p.nearDistance,m.farDistance.value=p.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:e}}function dp(f,i,t,e){let n={},r={},a=[];const s=t.isWebGL2?f.getParameter(35375):0;function o(x,_){const b=_.program;e.uniformBlockBinding(x,b)}function l(x,_){let b=n[x.id];b===void 0&&(g(x),b=c(x),n[x.id]=b,x.addEventListener("dispose",p));const y=_.program;e.updateUBOMapping(x,y);const w=i.render.frame;r[x.id]!==w&&(h(x),r[x.id]=w)}function c(x){const _=u();x.__bindingPointIndex=_;const b=f.createBuffer(),y=x.__size,w=x.usage;return f.bindBuffer(35345,b),f.bufferData(35345,y,w),f.bindBuffer(35345,null),f.bindBufferBase(35345,_,b),b}function u(){for(let x=0;x<s;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const _=n[x.id],b=x.uniforms,y=x.__cache;f.bindBuffer(35345,_);for(let w=0,E=b.length;w<E;w++){const M=b[w];if(d(M,w,y)===!0){const A=M.__offset,L=Array.isArray(M.value)?M.value:[M.value];let I=0;for(let N=0;N<L.length;N++){const P=L[N],U=m(P);typeof P=="number"?(M.__data[0]=P,f.bufferSubData(35345,A+I,M.__data)):P.isMatrix3?(M.__data[0]=P.elements[0],M.__data[1]=P.elements[1],M.__data[2]=P.elements[2],M.__data[3]=P.elements[0],M.__data[4]=P.elements[3],M.__data[5]=P.elements[4],M.__data[6]=P.elements[5],M.__data[7]=P.elements[0],M.__data[8]=P.elements[6],M.__data[9]=P.elements[7],M.__data[10]=P.elements[8],M.__data[11]=P.elements[0]):(P.toArray(M.__data,I),I+=U.storage/Float32Array.BYTES_PER_ELEMENT)}f.bufferSubData(35345,A,M.__data)}}f.bindBuffer(35345,null)}function d(x,_,b){const y=x.value;if(b[_]===void 0){if(typeof y=="number")b[_]=y;else{const w=Array.isArray(y)?y:[y],E=[];for(let M=0;M<w.length;M++)E.push(w[M].clone());b[_]=E}return!0}else if(typeof y=="number"){if(b[_]!==y)return b[_]=y,!0}else{const w=Array.isArray(b[_])?b[_]:[b[_]],E=Array.isArray(y)?y:[y];for(let M=0;M<w.length;M++){const A=w[M];if(A.equals(E[M])===!1)return A.copy(E[M]),!0}}return!1}function g(x){const _=x.uniforms;let b=0;const y=16;let w=0;for(let E=0,M=_.length;E<M;E++){const A=_[E],L={boundary:0,storage:0},I=Array.isArray(A.value)?A.value:[A.value];for(let N=0,P=I.length;N<P;N++){const U=I[N],k=m(U);L.boundary+=k.boundary,L.storage+=k.storage}if(A.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=b,E>0){w=b%y;const N=y-w;w!==0&&N-L.boundary<0&&(b+=y-w,A.__offset=b)}b+=L.storage}return w=b%y,w>0&&(b+=y-w),x.__size=b,x.__cache={},this}function m(x){const _={boundary:0,storage:0};return typeof x=="number"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){const _=x.target;_.removeEventListener("dispose",p);const b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),f.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function v(){for(const x in n)f.deleteBuffer(n[x]);a=[],n={},r={}}return{bind:o,update:l,dispose:v}}function pp(){const f=Ji("canvas");return f.style.display="block",f}function rl(f={}){this.isWebGLRenderer=!0;const i=f.canvas!==void 0?f.canvas:pp(),t=f.context!==void 0?f.context:null,e=f.depth!==void 0?f.depth:!0,n=f.stencil!==void 0?f.stencil:!0,r=f.antialias!==void 0?f.antialias:!1,a=f.premultipliedAlpha!==void 0?f.premultipliedAlpha:!0,s=f.preserveDrawingBuffer!==void 0?f.preserveDrawingBuffer:!1,o=f.powerPreference!==void 0?f.powerPreference:"default",l=f.failIfMajorPerformanceCaveat!==void 0?f.failIfMajorPerformanceCaveat:!1;let c;t!==null?c=t.getContextAttributes().alpha:c=f.alpha!==void 0?f.alpha:!1;let u=null,h=null;const d=[],g=[];this.domElement=i,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=qn,this.physicallyCorrectLights=!1,this.toneMapping=yn,this.toneMappingExposure=1;const m=this;let p=!1,v=0,x=0,_=null,b=-1,y=null;const w=new Tt,E=new Tt;let M=null,A=i.width,L=i.height,I=1,N=null,P=null;const U=new Tt(0,0,A,L),k=new Tt(0,0,A,L);let V=!1;const j=new ja;let R=!1,q=!1,X=null;const H=new xt,Y=new Qe,K=new oe,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function B(){return _===null?I:1}let F=t;function Q(G,re){for(let he=0;he<G.length;he++){const ne=G[he],fe=i.getContext(ne,re);if(fe!==null)return fe}return null}try{const G={alpha:!0,depth:e,stencil:n,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:s,powerPreference:o,failIfMajorPerformanceCaveat:l};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Xa}`),i.addEventListener("webglcontextlost",Ue,!1),i.addEventListener("webglcontextrestored",Fe,!1),i.addEventListener("webglcontextcreationerror",Ye,!1),F===null){const re=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&re.shift(),F=Q(re,G),F===null)throw Q(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(G){throw console.error("THREE.WebGLRenderer: "+G.message),G}let ee,$,ie,ge,_e,C,He,qe,Ie,We,pe,Pe,ze,Ge,z,D,le,ve,me,ye,De,W,te,Ae;function Le(){ee=new Ef(F),$=new xf(F,ee,f),ee.init($),W=new op(F,ee,$),ie=new ap(F,ee,$),ge=new Cf,_e=new Xd,C=new sp(F,ee,ie,_e,$,W,ge),He=new bf(m),qe=new Sf(m),Ie=new Bc(F,$),te=new vf(F,ee,Ie,$),We=new Tf(F,Ie,ge,te),pe=new Df(F,We,Ie,ge),me=new Rf(F,$,C),D=new yf(_e),Pe=new Wd(m,He,qe,ee,$,te,D),ze=new fp(m,_e),Ge=new jd,z=new Qd(ee,$),ve=new gf(m,He,qe,ie,pe,c,a),le=new rp(m,pe,$),Ae=new dp(F,ge,$,ie),ye=new _f(F,ee,ge,$),De=new Af(F,ee,ge,$),ge.programs=Pe.programs,m.capabilities=$,m.extensions=ee,m.properties=_e,m.renderLists=Ge,m.shadowMap=le,m.state=ie,m.info=ge}Le();const Ee=new hp(m,F);this.xr=Ee,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const G=ee.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){const G=ee.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(G){G!==void 0&&(I=G,this.setSize(A,L,!1))},this.getSize=function(G){return G.set(A,L)},this.setSize=function(G,re,he){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=G,L=re,i.width=Math.floor(G*I),i.height=Math.floor(re*I),he!==!1&&(i.style.width=G+"px",i.style.height=re+"px"),this.setViewport(0,0,G,re)},this.getDrawingBufferSize=function(G){return G.set(A*I,L*I).floor()},this.setDrawingBufferSize=function(G,re,he){A=G,L=re,I=he,i.width=Math.floor(G*he),i.height=Math.floor(re*he),this.setViewport(0,0,G,re)},this.getCurrentViewport=function(G){return G.copy(w)},this.getViewport=function(G){return G.copy(U)},this.setViewport=function(G,re,he,ne){G.isVector4?U.set(G.x,G.y,G.z,G.w):U.set(G,re,he,ne),ie.viewport(w.copy(U).multiplyScalar(I).floor())},this.getScissor=function(G){return G.copy(k)},this.setScissor=function(G,re,he,ne){G.isVector4?k.set(G.x,G.y,G.z,G.w):k.set(G,re,he,ne),ie.scissor(E.copy(k).multiplyScalar(I).floor())},this.getScissorTest=function(){return V},this.setScissorTest=function(G){ie.setScissorTest(V=G)},this.setOpaqueSort=function(G){N=G},this.setTransparentSort=function(G){P=G},this.getClearColor=function(G){return G.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(G=!0,re=!0,he=!0){let ne=0;G&&(ne|=16384),re&&(ne|=256),he&&(ne|=1024),F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Ue,!1),i.removeEventListener("webglcontextrestored",Fe,!1),i.removeEventListener("webglcontextcreationerror",Ye,!1),Ge.dispose(),z.dispose(),_e.dispose(),He.dispose(),qe.dispose(),pe.dispose(),te.dispose(),Ae.dispose(),Pe.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Re),Ee.removeEventListener("sessionend",Oe),X&&(X.dispose(),X=null),it.stop()};function Ue(G){G.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),p=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),p=!1;const G=ge.autoReset,re=le.enabled,he=le.autoUpdate,ne=le.needsUpdate,fe=le.type;Le(),ge.autoReset=G,le.enabled=re,le.autoUpdate=he,le.needsUpdate=ne,le.type=fe}function Ye(G){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function $e(G){const re=G.target;re.removeEventListener("dispose",$e),at(re)}function at(G){J(G),_e.remove(G)}function J(G){const re=_e.get(G).programs;re!==void 0&&(re.forEach(function(he){Pe.releaseProgram(he)}),G.isShaderMaterial&&Pe.releaseShaderCache(G))}this.renderBufferDirect=function(G,re,he,ne,fe,Ve){re===null&&(re=O);const Xe=fe.isMesh&&fe.matrixWorld.determinant()<0,je=sr(G,re,he,ne,fe);ie.setMaterial(ne,Xe);let Ze=he.index,rt=1;ne.wireframe===!0&&(Ze=We.getWireframeAttribute(he),rt=2);const et=he.drawRange,Ke=he.attributes.position;let dt=et.start*rt,Rt=(et.start+et.count)*rt;Ve!==null&&(dt=Math.max(dt,Ve.start*rt),Rt=Math.min(Rt,(Ve.start+Ve.count)*rt)),Ze!==null?(dt=Math.max(dt,0),Rt=Math.min(Rt,Ze.count)):Ke!=null&&(dt=Math.max(dt,0),Rt=Math.min(Rt,Ke.count));const Wt=Rt-dt;if(Wt<0||Wt===1/0)return;te.setup(fe,ne,je,he,Ze);let Xt,pt=ye;if(Ze!==null&&(Xt=Ie.get(Ze),pt=De,pt.setIndex(Xt)),fe.isMesh)ne.wireframe===!0?(ie.setLineWidth(ne.wireframeLinewidth*B()),pt.setMode(1)):pt.setMode(4);else if(fe.isLine){let tt=ne.linewidth;tt===void 0&&(tt=1),ie.setLineWidth(tt*B()),fe.isLineSegments?pt.setMode(1):fe.isLineLoop?pt.setMode(2):pt.setMode(3)}else fe.isPoints?pt.setMode(0):fe.isSprite&&pt.setMode(4);if(fe.isInstancedMesh)pt.renderInstances(dt,Wt,fe.count);else if(he.isInstancedBufferGeometry){const tt=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Pi=Math.min(he.instanceCount,tt);pt.renderInstances(dt,Wt,Pi)}else pt.render(dt,Wt)},this.compile=function(G,re){function he(ne,fe,Ve){ne.transparent===!0&&ne.side===cr?(ne.side=Kt,ne.needsUpdate=!0,Bt(ne,fe,Ve),ne.side=Wn,ne.needsUpdate=!0,Bt(ne,fe,Ve),ne.side=cr):Bt(ne,fe,Ve)}h=z.get(G),h.init(),g.push(h),G.traverseVisible(function(ne){ne.isLight&&ne.layers.test(re.layers)&&(h.pushLight(ne),ne.castShadow&&h.pushShadow(ne))}),h.setupLights(m.physicallyCorrectLights),G.traverse(function(ne){const fe=ne.material;if(fe)if(Array.isArray(fe))for(let Ve=0;Ve<fe.length;Ve++){const Xe=fe[Ve];he(Xe,G,ne)}else he(fe,G,ne)}),g.pop(),h=null};let ue=null;function xe(G){ue&&ue(G)}function Re(){it.stop()}function Oe(){it.start()}const it=new $o;it.setAnimationLoop(xe),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(G){ue=G,Ee.setAnimationLoop(G),G===null?it.stop():it.start()},Ee.addEventListener("sessionstart",Re),Ee.addEventListener("sessionend",Oe),this.render=function(G,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(p===!0)return;G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(re),re=Ee.getCamera()),G.isScene===!0&&G.onBeforeRender(m,G,re,_),h=z.get(G,g.length),h.init(),g.push(h),H.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),j.setFromProjectionMatrix(H),q=this.localClippingEnabled,R=D.init(this.clippingPlanes,q,re),u=Ge.get(G,d.length),u.init(),d.push(u),gt(G,re,0,m.sortObjects),u.finish(),m.sortObjects===!0&&u.sort(N,P),R===!0&&D.beginShadows();const he=h.state.shadowsArray;if(le.render(he,G,re),R===!0&&D.endShadows(),this.info.autoReset===!0&&this.info.reset(),ve.render(u,G),h.setupLights(m.physicallyCorrectLights),re.isArrayCamera){const ne=re.cameras;for(let fe=0,Ve=ne.length;fe<Ve;fe++){const Xe=ne[fe];St(u,G,Xe,Xe.viewport)}}else St(u,G,re);_!==null&&(C.updateMultisampleRenderTarget(_),C.updateRenderTargetMipmap(_)),G.isScene===!0&&G.onAfterRender(m,G,re),te.resetDefaultState(),b=-1,y=null,g.pop(),g.length>0?h=g[g.length-1]:h=null,d.pop(),d.length>0?u=d[d.length-1]:u=null};function gt(G,re,he,ne){if(G.visible===!1)return;if(G.layers.test(re.layers)){if(G.isGroup)he=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(re);else if(G.isLight)h.pushLight(G),G.castShadow&&h.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||j.intersectsSprite(G)){ne&&K.setFromMatrixPosition(G.matrixWorld).applyMatrix4(H);const Xe=pe.update(G),je=G.material;je.visible&&u.push(G,Xe,je,he,K.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(G.isSkinnedMesh&&G.skeleton.frame!==ge.render.frame&&(G.skeleton.update(),G.skeleton.frame=ge.render.frame),!G.frustumCulled||j.intersectsObject(G))){ne&&K.setFromMatrixPosition(G.matrixWorld).applyMatrix4(H);const Xe=pe.update(G),je=G.material;if(Array.isArray(je)){const Ze=Xe.groups;for(let rt=0,et=Ze.length;rt<et;rt++){const Ke=Ze[rt],dt=je[Ke.materialIndex];dt&&dt.visible&&u.push(G,Xe,dt,he,K.z,Ke)}}else je.visible&&u.push(G,Xe,je,he,K.z,null)}}const Ve=G.children;for(let Xe=0,je=Ve.length;Xe<je;Xe++)gt(Ve[Xe],re,he,ne)}function St(G,re,he,ne){const fe=G.opaque,Ve=G.transmissive,Xe=G.transparent;h.setupLightsView(he),Ve.length>0&&sn(fe,re,he),ne&&ie.viewport(w.copy(ne)),fe.length>0&&ct(fe,re,he),Ve.length>0&&ct(Ve,re,he),Xe.length>0&&ct(Xe,re,he),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function sn(G,re,he){const ne=$.isWebGL2;X===null&&(X=new jn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?Zi:Xn,minFilter:Yi,samples:ne&&r===!0?4:0})),m.getDrawingBufferSize(Y),ne?X.setSize(Y.x,Y.y):X.setSize(Ua(Y.x),Ua(Y.y));const fe=m.getRenderTarget();m.setRenderTarget(X),m.clear();const Ve=m.toneMapping;m.toneMapping=yn,ct(G,re,he),m.toneMapping=Ve,C.updateMultisampleRenderTarget(X),C.updateRenderTargetMipmap(X),m.setRenderTarget(fe)}function ct(G,re,he){const ne=re.isScene===!0?re.overrideMaterial:null;for(let fe=0,Ve=G.length;fe<Ve;fe++){const Xe=G[fe],je=Xe.object,Ze=Xe.geometry,rt=ne===null?Xe.material:ne,et=Xe.group;je.layers.test(he.layers)&&Ut(je,re,he,Ze,rt,et)}}function Ut(G,re,he,ne,fe,Ve){G.onBeforeRender(m,re,he,ne,fe,Ve),G.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),fe.onBeforeRender(m,re,he,ne,G,Ve),fe.transparent===!0&&fe.side===cr?(fe.side=Kt,fe.needsUpdate=!0,m.renderBufferDirect(he,re,ne,fe,G,Ve),fe.side=Wn,fe.needsUpdate=!0,m.renderBufferDirect(he,re,ne,fe,G,Ve),fe.side=cr):m.renderBufferDirect(he,re,ne,fe,G,Ve),G.onAfterRender(m,re,he,ne,fe,Ve)}function Bt(G,re,he){re.isScene!==!0&&(re=O);const ne=_e.get(G),fe=h.state.lights,Ve=h.state.shadowsArray,Xe=fe.state.version,je=Pe.getParameters(G,fe.state,Ve,re,he),Ze=Pe.getProgramCacheKey(je);let rt=ne.programs;ne.environment=G.isMeshStandardMaterial?re.environment:null,ne.fog=re.fog,ne.envMap=(G.isMeshStandardMaterial?qe:He).get(G.envMap||ne.environment),rt===void 0&&(G.addEventListener("dispose",$e),rt=new Map,ne.programs=rt);let et=rt.get(Ze);if(et!==void 0){if(ne.currentProgram===et&&ne.lightsStateVersion===Xe)return Li(G,je),et}else je.uniforms=Pe.getUniforms(G),G.onBuild(he,je,m),G.onBeforeCompile(je,m),et=Pe.acquireProgram(je,Ze),rt.set(Ze,et),ne.uniforms=je.uniforms;const Ke=ne.uniforms;(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(Ke.clippingPlanes=D.uniform),Li(G,je),ne.needsLights=or(G),ne.lightsStateVersion=Xe,ne.needsLights&&(Ke.ambientLightColor.value=fe.state.ambient,Ke.lightProbe.value=fe.state.probe,Ke.directionalLights.value=fe.state.directional,Ke.directionalLightShadows.value=fe.state.directionalShadow,Ke.spotLights.value=fe.state.spot,Ke.spotLightShadows.value=fe.state.spotShadow,Ke.rectAreaLights.value=fe.state.rectArea,Ke.ltc_1.value=fe.state.rectAreaLTC1,Ke.ltc_2.value=fe.state.rectAreaLTC2,Ke.pointLights.value=fe.state.point,Ke.pointLightShadows.value=fe.state.pointShadow,Ke.hemisphereLights.value=fe.state.hemi,Ke.directionalShadowMap.value=fe.state.directionalShadowMap,Ke.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ke.spotShadowMap.value=fe.state.spotShadowMap,Ke.spotLightMatrix.value=fe.state.spotLightMatrix,Ke.spotLightMap.value=fe.state.spotLightMap,Ke.pointShadowMap.value=fe.state.pointShadowMap,Ke.pointShadowMatrix.value=fe.state.pointShadowMatrix);const dt=et.getUniforms(),Rt=Br.seqWithValue(dt.seq,Ke);return ne.currentProgram=et,ne.uniformsList=Rt,et}function Li(G,re){const he=_e.get(G);he.outputEncoding=re.outputEncoding,he.instancing=re.instancing,he.skinning=re.skinning,he.morphTargets=re.morphTargets,he.morphNormals=re.morphNormals,he.morphColors=re.morphColors,he.morphTargetsCount=re.morphTargetsCount,he.numClippingPlanes=re.numClippingPlanes,he.numIntersection=re.numClipIntersection,he.vertexAlphas=re.vertexAlphas,he.vertexTangents=re.vertexTangents,he.toneMapping=re.toneMapping}function sr(G,re,he,ne,fe){re.isScene!==!0&&(re=O),C.resetTextureUnits();const Ve=re.fog,Xe=ne.isMeshStandardMaterial?re.environment:null,je=_===null?m.outputEncoding:_.isXRRenderTarget===!0?_.texture.encoding:qn,Ze=(ne.isMeshStandardMaterial?qe:He).get(ne.envMap||Xe),rt=ne.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,et=!!ne.normalMap&&!!he.attributes.tangent,Ke=!!he.morphAttributes.position,dt=!!he.morphAttributes.normal,Rt=!!he.morphAttributes.color,Wt=ne.toneMapped?m.toneMapping:yn,Xt=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,pt=Xt!==void 0?Xt.length:0,tt=_e.get(ne),Pi=h.state.lights;if(R===!0&&(q===!0||G!==y)){const ot=G===y&&ne.id===b;D.setState(ne,G,ot)}let vt=!1;ne.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Pi.state.version||tt.outputEncoding!==je||fe.isInstancedMesh&&tt.instancing===!1||!fe.isInstancedMesh&&tt.instancing===!0||fe.isSkinnedMesh&&tt.skinning===!1||!fe.isSkinnedMesh&&tt.skinning===!0||tt.envMap!==Ze||ne.fog===!0&&tt.fog!==Ve||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==D.numPlanes||tt.numIntersection!==D.numIntersection)||tt.vertexAlphas!==rt||tt.vertexTangents!==et||tt.morphTargets!==Ke||tt.morphNormals!==dt||tt.morphColors!==Rt||tt.toneMapping!==Wt||$.isWebGL2===!0&&tt.morphTargetsCount!==pt)&&(vt=!0):(vt=!0,tt.__version=ne.version);let on=tt.currentProgram;vt===!0&&(on=Bt(ne,re,fe));let Ri=!1,Dn=!1,Di=!1;const Ct=on.getUniforms(),dn=tt.uniforms;if(ie.useProgram(on.program)&&(Ri=!0,Dn=!0,Di=!0),ne.id!==b&&(b=ne.id,Dn=!0),Ri||y!==G){if(Ct.setValue(F,"projectionMatrix",G.projectionMatrix),$.logarithmicDepthBuffer&&Ct.setValue(F,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),y!==G&&(y=G,Dn=!0,Di=!0),ne.isShaderMaterial||ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshStandardMaterial||ne.envMap){const ot=Ct.map.cameraPosition;ot!==void 0&&ot.setValue(F,K.setFromMatrixPosition(G.matrixWorld))}(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ct.setValue(F,"isOrthographic",G.isOrthographicCamera===!0),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial||ne.isShadowMaterial||fe.isSkinnedMesh)&&Ct.setValue(F,"viewMatrix",G.matrixWorldInverse)}if(fe.isSkinnedMesh){Ct.setOptional(F,fe,"bindMatrix"),Ct.setOptional(F,fe,"bindMatrixInverse");const ot=fe.skeleton;ot&&($.floatVertexTextures?(ot.boneTexture===null&&ot.computeBoneTexture(),Ct.setValue(F,"boneTexture",ot.boneTexture,C),Ct.setValue(F,"boneTextureSize",ot.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const $n=he.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0&&$.isWebGL2===!0)&&me.update(fe,he,ne,on),(Dn||tt.receiveShadow!==fe.receiveShadow)&&(tt.receiveShadow=fe.receiveShadow,Ct.setValue(F,"receiveShadow",fe.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(dn.envMap.value=Ze,dn.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),Dn&&(Ct.setValue(F,"toneMappingExposure",m.toneMappingExposure),tt.needsLights&&Hr(dn,Di),Ve&&ne.fog===!0&&ze.refreshFogUniforms(dn,Ve),ze.refreshMaterialUniforms(dn,ne,I,L,X),Br.upload(F,tt.uniformsList,dn,C)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Br.upload(F,tt.uniformsList,dn,C),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ct.setValue(F,"center",fe.center),Ct.setValue(F,"modelViewMatrix",fe.modelViewMatrix),Ct.setValue(F,"normalMatrix",fe.normalMatrix),Ct.setValue(F,"modelMatrix",fe.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){const ot=ne.uniformsGroups;for(let S=0,T=ot.length;S<T;S++)if($.isWebGL2){const Z=ot[S];Ae.update(Z,on),Ae.bind(Z,on)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return on}function Hr(G,re){G.ambientLightColor.needsUpdate=re,G.lightProbe.needsUpdate=re,G.directionalLights.needsUpdate=re,G.directionalLightShadows.needsUpdate=re,G.pointLights.needsUpdate=re,G.pointLightShadows.needsUpdate=re,G.spotLights.needsUpdate=re,G.spotLightShadows.needsUpdate=re,G.rectAreaLights.needsUpdate=re,G.hemisphereLights.needsUpdate=re}function or(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return _},this.setRenderTargetTextures=function(G,re,he){_e.get(G.texture).__webglTexture=re,_e.get(G.depthTexture).__webglTexture=he;const ne=_e.get(G);ne.__hasExternalTextures=!0,ne.__hasExternalTextures&&(ne.__autoAllocateDepthBuffer=he===void 0,ne.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(G,re){const he=_e.get(G);he.__webglFramebuffer=re,he.__useDefaultFramebuffer=re===void 0},this.setRenderTarget=function(G,re=0,he=0){_=G,v=re,x=he;let ne=!0,fe=null,Ve=!1,Xe=!1;if(G){const Ze=_e.get(G);Ze.__useDefaultFramebuffer!==void 0?(ie.bindFramebuffer(36160,null),ne=!1):Ze.__webglFramebuffer===void 0?C.setupRenderTarget(G):Ze.__hasExternalTextures&&C.rebindTextures(G,_e.get(G.texture).__webglTexture,_e.get(G.depthTexture).__webglTexture);const rt=G.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Xe=!0);const et=_e.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(fe=et[re],Ve=!0):$.isWebGL2&&G.samples>0&&C.useMultisampledRTT(G)===!1?fe=_e.get(G).__webglMultisampledFramebuffer:fe=et,w.copy(G.viewport),E.copy(G.scissor),M=G.scissorTest}else w.copy(U).multiplyScalar(I).floor(),E.copy(k).multiplyScalar(I).floor(),M=V;if(ie.bindFramebuffer(36160,fe)&&$.drawBuffers&&ne&&ie.drawBuffers(G,fe),ie.viewport(w),ie.scissor(E),ie.setScissorTest(M),Ve){const Ze=_e.get(G.texture);F.framebufferTexture2D(36160,36064,34069+re,Ze.__webglTexture,he)}else if(Xe){const Ze=_e.get(G.texture),rt=re||0;F.framebufferTextureLayer(36160,36064,Ze.__webglTexture,he||0,rt)}b=-1},this.readRenderTargetPixels=function(G,re,he,ne,fe,Ve,Xe){if(!(G&&G.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=_e.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&Xe!==void 0&&(je=je[Xe]),je){ie.bindFramebuffer(36160,je);try{const Ze=G.texture,rt=Ze.format,et=Ze.type;if(rt!==nn&&W.convert(rt)!==F.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ke=et===Zi&&(ee.has("EXT_color_buffer_half_float")||$.isWebGL2&&ee.has("EXT_color_buffer_float"));if(et!==Xn&&W.convert(et)!==F.getParameter(35738)&&!(et===Gn&&($.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!Ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=G.width-ne&&he>=0&&he<=G.height-fe&&F.readPixels(re,he,ne,fe,W.convert(rt),W.convert(et),Ve)}finally{const Ze=_!==null?_e.get(_).__webglFramebuffer:null;ie.bindFramebuffer(36160,Ze)}}},this.copyFramebufferToTexture=function(G,re,he=0){const ne=Math.pow(2,-he),fe=Math.floor(re.image.width*ne),Ve=Math.floor(re.image.height*ne);C.setTexture2D(re,0),F.copyTexSubImage2D(3553,he,0,0,G.x,G.y,fe,Ve),ie.unbindTexture()},this.copyTextureToTexture=function(G,re,he,ne=0){const fe=re.image.width,Ve=re.image.height,Xe=W.convert(he.format),je=W.convert(he.type);C.setTexture2D(he,0),F.pixelStorei(37440,he.flipY),F.pixelStorei(37441,he.premultiplyAlpha),F.pixelStorei(3317,he.unpackAlignment),re.isDataTexture?F.texSubImage2D(3553,ne,G.x,G.y,fe,Ve,Xe,je,re.image.data):re.isCompressedTexture?F.compressedTexSubImage2D(3553,ne,G.x,G.y,re.mipmaps[0].width,re.mipmaps[0].height,Xe,re.mipmaps[0].data):F.texSubImage2D(3553,ne,G.x,G.y,Xe,je,re.image),ne===0&&he.generateMipmaps&&F.generateMipmap(3553),ie.unbindTexture()},this.copyTextureToTexture3D=function(G,re,he,ne,fe=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ve=G.max.x-G.min.x+1,Xe=G.max.y-G.min.y+1,je=G.max.z-G.min.z+1,Ze=W.convert(ne.format),rt=W.convert(ne.type);let et;if(ne.isData3DTexture)C.setTexture3D(ne,0),et=32879;else if(ne.isDataArrayTexture)C.setTexture2DArray(ne,0),et=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(37440,ne.flipY),F.pixelStorei(37441,ne.premultiplyAlpha),F.pixelStorei(3317,ne.unpackAlignment);const Ke=F.getParameter(3314),dt=F.getParameter(32878),Rt=F.getParameter(3316),Wt=F.getParameter(3315),Xt=F.getParameter(32877),pt=he.isCompressedTexture?he.mipmaps[0]:he.image;F.pixelStorei(3314,pt.width),F.pixelStorei(32878,pt.height),F.pixelStorei(3316,G.min.x),F.pixelStorei(3315,G.min.y),F.pixelStorei(32877,G.min.z),he.isDataTexture||he.isData3DTexture?F.texSubImage3D(et,fe,re.x,re.y,re.z,Ve,Xe,je,Ze,rt,pt.data):he.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(et,fe,re.x,re.y,re.z,Ve,Xe,je,Ze,pt.data)):F.texSubImage3D(et,fe,re.x,re.y,re.z,Ve,Xe,je,Ze,rt,pt),F.pixelStorei(3314,Ke),F.pixelStorei(32878,dt),F.pixelStorei(3316,Rt),F.pixelStorei(3315,Wt),F.pixelStorei(32877,Xt),fe===0&&ne.generateMipmaps&&F.generateMipmap(et),ie.unbindTexture()},this.initTexture=function(G){G.isCubeTexture?C.setTextureCube(G,0):G.isData3DTexture?C.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?C.setTexture2DArray(G,0):C.setTexture2D(G,0),ie.unbindTexture()},this.resetState=function(){v=0,x=0,_=null,ie.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}class mp extends rl{}mp.prototype.isWebGL1Renderer=!0;class gp extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(i,t){return super.copy(i,t),i.background!==null&&(this.background=i.background.clone()),i.environment!==null&&(this.environment=i.environment.clone()),i.fog!==null&&(this.fog=i.fog.clone()),this.backgroundBlurriness=i.backgroundBlurriness,this.backgroundIntensity=i.backgroundIntensity,i.overrideMaterial!==null&&(this.overrideMaterial=i.overrideMaterial.clone()),this.matrixAutoUpdate=i.matrixAutoUpdate,this}toJSON(i){const t=super.toJSON(i);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(i){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=i}}class al extends rr{constructor(i){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(i)}copy(i){return super.copy(i),this.color.copy(i.color),this.map=i.map,this.alphaMap=i.alphaMap,this.size=i.size,this.sizeAttenuation=i.sizeAttenuation,this.fog=i.fog,this}}const ho=new xt,Oa=new Wo,Pr=new Gr,Rr=new oe;class vp extends Lt{constructor(i=new bn,t=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=i,this.material=t,this.updateMorphTargets()}copy(i,t){return super.copy(i,t),this.material=i.material,this.geometry=i.geometry,this}raycast(i,t){const e=this.geometry,n=this.matrixWorld,r=i.params.Points.threshold,a=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere),Pr.applyMatrix4(n),Pr.radius+=r,i.ray.intersectsSphere(Pr)===!1)return;ho.copy(n).invert(),Oa.copy(i.ray).applyMatrix4(ho);const s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=e.index,u=e.attributes.position;if(l!==null){const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=h,m=d;g<m;g++){const p=l.getX(g);Rr.fromBufferAttribute(u,p),fo(Rr,p,o,n,i,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=h,m=d;g<m;g++)Rr.fromBufferAttribute(u,g),fo(Rr,g,o,n,i,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){const n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}}function fo(f,i,t,e,n,r,a){const s=Oa.distanceSqToPoint(f);if(s<t){const o=new oe;Oa.closestPointToPoint(f,o),o.applyMatrix4(e);const l=n.ray.origin.distanceTo(o);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(s),point:o,index:i,face:null,object:a})}}const po={enabled:!1,files:{},add:function(f,i){this.enabled!==!1&&(this.files[f]=i)},get:function(f){if(this.enabled!==!1)return this.files[f]},remove:function(f){delete this.files[f]},clear:function(){this.files={}}};class _p{constructor(i,t,e){const n=this;let r=!1,a=0,s=0,o;const l=[];this.onStart=void 0,this.onLoad=i,this.onProgress=t,this.onError=e,this.itemStart=function(c){s++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,s),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,s),a===s&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){const u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}}const xp=new _p;class sl{constructor(i){this.manager=i!==void 0?i:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(i,t){const e=this;return new Promise(function(n,r){e.load(i,n,t,r)})}parse(){}setCrossOrigin(i){return this.crossOrigin=i,this}setWithCredentials(i){return this.withCredentials=i,this}setPath(i){return this.path=i,this}setResourcePath(i){return this.resourcePath=i,this}setRequestHeader(i){return this.requestHeader=i,this}}class yp extends sl{constructor(i){super(i)}load(i,t,e,n){this.path!==void 0&&(i=this.path+i),i=this.manager.resolveURL(i);const r=this,a=po.get(i);if(a!==void 0)return r.manager.itemStart(i),setTimeout(function(){t&&t(a),r.manager.itemEnd(i)},0),a;const s=Ji("img");function o(){c(),po.add(i,this),t&&t(this),r.manager.itemEnd(i)}function l(u){c(),n&&n(u),r.manager.itemError(i),r.manager.itemEnd(i)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),i.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),r.manager.itemStart(i),s.src=i,s}}class bp extends sl{constructor(i){super(i)}load(i,t,e,n){const r=new zt,a=new yp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(i,function(s){r.image=s,r.needsUpdate=!0,t!==void 0&&t(r)},e,n),r}}class Mp extends Lt{constructor(i,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(i),this.intensity=t}dispose(){}copy(i,t){return super.copy(i,t),this.color.copy(i.color),this.intensity=i.intensity,this}toJSON(i){const t=super.toJSON(i);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Sa=new xt,mo=new oe,go=new oe;class wp{constructor(i){this.camera=i,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(i){const t=this.camera,e=this.matrix;mo.setFromMatrixPosition(i.matrixWorld),t.position.copy(mo),go.setFromMatrixPosition(i.target.matrixWorld),t.lookAt(go),t.updateMatrixWorld(),Sa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sa),e.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.multiply(Sa)}getViewport(i){return this._viewports[i]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(i){return this.camera=i.camera.clone(),this.bias=i.bias,this.radius=i.radius,this.mapSize.copy(i.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const i={};return this.bias!==0&&(i.bias=this.bias),this.normalBias!==0&&(i.normalBias=this.normalBias),this.radius!==1&&(i.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(i.mapSize=this.mapSize.toArray()),i.camera=this.camera.toJSON(!1).object,delete i.camera.matrix,i}}class Sp extends wp{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ep extends Mp{constructor(i,t){super(i,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DefaultUp),this.updateMatrix(),this.target=new Lt,this.shadow=new Sp}dispose(){this.shadow.dispose()}copy(i){return super.copy(i),this.target=i.target.clone(),this.shadow=i.shadow.clone(),this}}class vo{constructor(i=1,t=0,e=0){return this.radius=i,this.phi=t,this.theta=e,this}set(i,t,e){return this.radius=i,this.phi=t,this.theta=e,this}copy(i){return this.radius=i.radius,this.phi=i.phi,this.theta=i.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(i){return this.setFromCartesianCoords(i.x,i.y,i.z)}setFromCartesianCoords(i,t,e){return this.radius=Math.sqrt(i*i+t*t+e*e),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(i,e),this.phi=Math.acos(Nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);const _o={type:"change"},Ea={type:"start"},xo={type:"end"};class Tp extends Kn{constructor(i,t){super(),this.object=i,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new oe,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qn.ROTATE,MIDDLE:Qn.DOLLY,RIGHT:Qn.PAN},this.touches={ONE:ei.ROTATE,TWO:ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return s.phi},this.getAzimuthalAngle=function(){return s.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(W){W.addEventListener("keydown",Ge),this._domElementKeyEvents=W},this.saveState=function(){e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=function(){e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(_o),e.update(),r=n.NONE},this.update=function(){const W=new oe,te=new Yn().setFromUnitVectors(i.up,new oe(0,1,0)),Ae=te.clone().invert(),Le=new oe,Ee=new Yn,Ue=2*Math.PI;return function(){const Ye=e.object.position;W.copy(Ye).sub(e.target),W.applyQuaternion(te),s.setFromVector3(W),e.autoRotate&&r===n.NONE&&A(E()),e.enableDamping?(s.theta+=o.theta*e.dampingFactor,s.phi+=o.phi*e.dampingFactor):(s.theta+=o.theta,s.phi+=o.phi);let $e=e.minAzimuthAngle,at=e.maxAzimuthAngle;return isFinite($e)&&isFinite(at)&&($e<-Math.PI?$e+=Ue:$e>Math.PI&&($e-=Ue),at<-Math.PI?at+=Ue:at>Math.PI&&(at-=Ue),$e<=at?s.theta=Math.max($e,Math.min(at,s.theta)):s.theta=s.theta>($e+at)/2?Math.max($e,s.theta):Math.min(at,s.theta)),s.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,s.phi)),s.makeSafe(),s.radius*=l,s.radius=Math.max(e.minDistance,Math.min(e.maxDistance,s.radius)),e.enableDamping===!0?e.target.addScaledVector(c,e.dampingFactor):e.target.add(c),W.setFromSpherical(s),W.applyQuaternion(Ae),Ye.copy(e.target).add(W),e.object.lookAt(e.target),e.enableDamping===!0?(o.theta*=1-e.dampingFactor,o.phi*=1-e.dampingFactor,c.multiplyScalar(1-e.dampingFactor)):(o.set(0,0,0),c.set(0,0,0)),l=1,u||Le.distanceToSquared(e.object.position)>a||8*(1-Ee.dot(e.object.quaternion))>a?(e.dispatchEvent(_o),Le.copy(e.object.position),Ee.copy(e.object.quaternion),u=!1,!0):!1}}(),this.dispose=function(){e.domElement.removeEventListener("contextmenu",le),e.domElement.removeEventListener("pointerdown",He),e.domElement.removeEventListener("pointercancel",We),e.domElement.removeEventListener("wheel",ze),e.domElement.removeEventListener("pointermove",qe),e.domElement.removeEventListener("pointerup",Ie),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",Ge)};const e=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=n.NONE;const a=1e-6,s=new vo,o=new vo;let l=1;const c=new oe;let u=!1;const h=new Qe,d=new Qe,g=new Qe,m=new Qe,p=new Qe,v=new Qe,x=new Qe,_=new Qe,b=new Qe,y=[],w={};function E(){return 2*Math.PI/60/60*e.autoRotateSpeed}function M(){return Math.pow(.95,e.zoomSpeed)}function A(W){o.theta-=W}function L(W){o.phi-=W}const I=function(){const W=new oe;return function(Ae,Le){W.setFromMatrixColumn(Le,0),W.multiplyScalar(-Ae),c.add(W)}}(),N=function(){const W=new oe;return function(Ae,Le){e.screenSpacePanning===!0?W.setFromMatrixColumn(Le,1):(W.setFromMatrixColumn(Le,0),W.crossVectors(e.object.up,W)),W.multiplyScalar(Ae),c.add(W)}}(),P=function(){const W=new oe;return function(Ae,Le){const Ee=e.domElement;if(e.object.isPerspectiveCamera){const Ue=e.object.position;W.copy(Ue).sub(e.target);let Fe=W.length();Fe*=Math.tan(e.object.fov/2*Math.PI/180),I(2*Ae*Fe/Ee.clientHeight,e.object.matrix),N(2*Le*Fe/Ee.clientHeight,e.object.matrix)}else e.object.isOrthographicCamera?(I(Ae*(e.object.right-e.object.left)/e.object.zoom/Ee.clientWidth,e.object.matrix),N(Le*(e.object.top-e.object.bottom)/e.object.zoom/Ee.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}}();function U(W){e.object.isPerspectiveCamera?l/=W:e.object.isOrthographicCamera?(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom*W)),e.object.updateProjectionMatrix(),u=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function k(W){e.object.isPerspectiveCamera?l*=W:e.object.isOrthographicCamera?(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/W)),e.object.updateProjectionMatrix(),u=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function V(W){h.set(W.clientX,W.clientY)}function j(W){x.set(W.clientX,W.clientY)}function R(W){m.set(W.clientX,W.clientY)}function q(W){d.set(W.clientX,W.clientY),g.subVectors(d,h).multiplyScalar(e.rotateSpeed);const te=e.domElement;A(2*Math.PI*g.x/te.clientHeight),L(2*Math.PI*g.y/te.clientHeight),h.copy(d),e.update()}function X(W){_.set(W.clientX,W.clientY),b.subVectors(_,x),b.y>0?U(M()):b.y<0&&k(M()),x.copy(_),e.update()}function H(W){p.set(W.clientX,W.clientY),v.subVectors(p,m).multiplyScalar(e.panSpeed),P(v.x,v.y),m.copy(p),e.update()}function Y(W){W.deltaY<0?k(M()):W.deltaY>0&&U(M()),e.update()}function K(W){let te=!1;switch(W.code){case e.keys.UP:W.ctrlKey||W.metaKey||W.shiftKey?L(2*Math.PI*e.rotateSpeed/e.domElement.clientHeight):P(0,e.keyPanSpeed),te=!0;break;case e.keys.BOTTOM:W.ctrlKey||W.metaKey||W.shiftKey?L(-2*Math.PI*e.rotateSpeed/e.domElement.clientHeight):P(0,-e.keyPanSpeed),te=!0;break;case e.keys.LEFT:W.ctrlKey||W.metaKey||W.shiftKey?A(2*Math.PI*e.rotateSpeed/e.domElement.clientHeight):P(e.keyPanSpeed,0),te=!0;break;case e.keys.RIGHT:W.ctrlKey||W.metaKey||W.shiftKey?A(-2*Math.PI*e.rotateSpeed/e.domElement.clientHeight):P(-e.keyPanSpeed,0),te=!0;break}te&&(W.preventDefault(),e.update())}function O(){if(y.length===1)h.set(y[0].pageX,y[0].pageY);else{const W=.5*(y[0].pageX+y[1].pageX),te=.5*(y[0].pageY+y[1].pageY);h.set(W,te)}}function B(){if(y.length===1)m.set(y[0].pageX,y[0].pageY);else{const W=.5*(y[0].pageX+y[1].pageX),te=.5*(y[0].pageY+y[1].pageY);m.set(W,te)}}function F(){const W=y[0].pageX-y[1].pageX,te=y[0].pageY-y[1].pageY,Ae=Math.sqrt(W*W+te*te);x.set(0,Ae)}function Q(){e.enableZoom&&F(),e.enablePan&&B()}function ee(){e.enableZoom&&F(),e.enableRotate&&O()}function $(W){if(y.length==1)d.set(W.pageX,W.pageY);else{const Ae=De(W),Le=.5*(W.pageX+Ae.x),Ee=.5*(W.pageY+Ae.y);d.set(Le,Ee)}g.subVectors(d,h).multiplyScalar(e.rotateSpeed);const te=e.domElement;A(2*Math.PI*g.x/te.clientHeight),L(2*Math.PI*g.y/te.clientHeight),h.copy(d)}function ie(W){if(y.length===1)p.set(W.pageX,W.pageY);else{const te=De(W),Ae=.5*(W.pageX+te.x),Le=.5*(W.pageY+te.y);p.set(Ae,Le)}v.subVectors(p,m).multiplyScalar(e.panSpeed),P(v.x,v.y),m.copy(p)}function ge(W){const te=De(W),Ae=W.pageX-te.x,Le=W.pageY-te.y,Ee=Math.sqrt(Ae*Ae+Le*Le);_.set(0,Ee),b.set(0,Math.pow(_.y/x.y,e.zoomSpeed)),U(b.y),x.copy(_)}function _e(W){e.enableZoom&&ge(W),e.enablePan&&ie(W)}function C(W){e.enableZoom&&ge(W),e.enableRotate&&$(W)}function He(W){e.enabled!==!1&&(y.length===0&&(e.domElement.setPointerCapture(W.pointerId),e.domElement.addEventListener("pointermove",qe),e.domElement.addEventListener("pointerup",Ie)),ve(W),W.pointerType==="touch"?z(W):pe(W))}function qe(W){e.enabled!==!1&&(W.pointerType==="touch"?D(W):Pe(W))}function Ie(W){me(W),y.length===0&&(e.domElement.releasePointerCapture(W.pointerId),e.domElement.removeEventListener("pointermove",qe),e.domElement.removeEventListener("pointerup",Ie)),e.dispatchEvent(xo),r=n.NONE}function We(W){me(W)}function pe(W){let te;switch(W.button){case 0:te=e.mouseButtons.LEFT;break;case 1:te=e.mouseButtons.MIDDLE;break;case 2:te=e.mouseButtons.RIGHT;break;default:te=-1}switch(te){case Qn.DOLLY:if(e.enableZoom===!1)return;j(W),r=n.DOLLY;break;case Qn.ROTATE:if(W.ctrlKey||W.metaKey||W.shiftKey){if(e.enablePan===!1)return;R(W),r=n.PAN}else{if(e.enableRotate===!1)return;V(W),r=n.ROTATE}break;case Qn.PAN:if(W.ctrlKey||W.metaKey||W.shiftKey){if(e.enableRotate===!1)return;V(W),r=n.ROTATE}else{if(e.enablePan===!1)return;R(W),r=n.PAN}break;default:r=n.NONE}r!==n.NONE&&e.dispatchEvent(Ea)}function Pe(W){switch(r){case n.ROTATE:if(e.enableRotate===!1)return;q(W);break;case n.DOLLY:if(e.enableZoom===!1)return;X(W);break;case n.PAN:if(e.enablePan===!1)return;H(W);break}}function ze(W){e.enabled===!1||e.enableZoom===!1||r!==n.NONE||(W.preventDefault(),e.dispatchEvent(Ea),Y(W),e.dispatchEvent(xo))}function Ge(W){e.enabled===!1||e.enablePan===!1||K(W)}function z(W){switch(ye(W),y.length){case 1:switch(e.touches.ONE){case ei.ROTATE:if(e.enableRotate===!1)return;O(),r=n.TOUCH_ROTATE;break;case ei.PAN:if(e.enablePan===!1)return;B(),r=n.TOUCH_PAN;break;default:r=n.NONE}break;case 2:switch(e.touches.TWO){case ei.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;Q(),r=n.TOUCH_DOLLY_PAN;break;case ei.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;ee(),r=n.TOUCH_DOLLY_ROTATE;break;default:r=n.NONE}break;default:r=n.NONE}r!==n.NONE&&e.dispatchEvent(Ea)}function D(W){switch(ye(W),r){case n.TOUCH_ROTATE:if(e.enableRotate===!1)return;$(W),e.update();break;case n.TOUCH_PAN:if(e.enablePan===!1)return;ie(W),e.update();break;case n.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;_e(W),e.update();break;case n.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;C(W),e.update();break;default:r=n.NONE}}function le(W){e.enabled!==!1&&W.preventDefault()}function ve(W){y.push(W)}function me(W){delete w[W.pointerId];for(let te=0;te<y.length;te++)if(y[te].pointerId==W.pointerId){y.splice(te,1);return}}function ye(W){let te=w[W.pointerId];te===void 0&&(te=new Qe,w[W.pointerId]=te),te.set(W.pageX,W.pageY)}function De(W){const te=W.pointerId===y[0].pointerId?y[1]:y[0];return w[te.pointerId]}e.domElement.addEventListener("contextmenu",le),e.domElement.addEventListener("pointerdown",He),e.domElement.addEventListener("pointercancel",We),e.domElement.addEventListener("wheel",ze,{passive:!1}),this.update()}}function Ap(f){if(f&&!(typeof window>"u")){var i=document.createElement("style");return i.setAttribute("type","text/css"),i.innerHTML=f,document.head.appendChild(i),f}}function xi(f,i){var t=f.__state.conversionName.toString(),e=Math.round(f.r),n=Math.round(f.g),r=Math.round(f.b),a=f.a,s=Math.round(f.h),o=f.s.toFixed(1),l=f.v.toFixed(1);if(i||t==="THREE_CHAR_HEX"||t==="SIX_CHAR_HEX"){for(var c=f.hex.toString(16);c.length<6;)c="0"+c;return"#"+c}else{if(t==="CSS_RGB")return"rgb("+e+","+n+","+r+")";if(t==="CSS_RGBA")return"rgba("+e+","+n+","+r+","+a+")";if(t==="HEX")return"0x"+f.hex.toString(16);if(t==="RGB_ARRAY")return"["+e+","+n+","+r+"]";if(t==="RGBA_ARRAY")return"["+e+","+n+","+r+","+a+"]";if(t==="RGB_OBJ")return"{r:"+e+",g:"+n+",b:"+r+"}";if(t==="RGBA_OBJ")return"{r:"+e+",g:"+n+",b:"+r+",a:"+a+"}";if(t==="HSV_OBJ")return"{h:"+s+",s:"+o+",v:"+l+"}";if(t==="HSVA_OBJ")return"{h:"+s+",s:"+o+",v:"+l+",a:"+a+"}"}return"unknown format"}var yo=Array.prototype.forEach,Gi=Array.prototype.slice,de={BREAK:{},extend:function(i){return this.each(Gi.call(arguments,1),function(t){var e=this.isObject(t)?Object.keys(t):[];e.forEach((function(n){this.isUndefined(t[n])||(i[n]=t[n])}).bind(this))},this),i},defaults:function(i){return this.each(Gi.call(arguments,1),function(t){var e=this.isObject(t)?Object.keys(t):[];e.forEach((function(n){this.isUndefined(i[n])&&(i[n]=t[n])}).bind(this))},this),i},compose:function(){var i=Gi.call(arguments);return function(){for(var t=Gi.call(arguments),e=i.length-1;e>=0;e--)t=[i[e].apply(this,t)];return t[0]}},each:function(i,t,e){if(i){if(yo&&i.forEach&&i.forEach===yo)i.forEach(t,e);else if(i.length===i.length+0){var n=void 0,r=void 0;for(n=0,r=i.length;n<r;n++)if(n in i&&t.call(e,i[n],n)===this.BREAK)return}else for(var a in i)if(t.call(e,i[a],a)===this.BREAK)return}},defer:function(i){setTimeout(i,0)},debounce:function(i,t,e){var n=void 0;return function(){var r=this,a=arguments;function s(){n=null,e||i.apply(r,a)}var o=e||!n;clearTimeout(n),n=setTimeout(s,t),o&&i.apply(r,a)}},toArray:function(i){return i.toArray?i.toArray():Gi.call(i)},isUndefined:function(i){return i===void 0},isNull:function(i){return i===null},isNaN:function(f){function i(t){return f.apply(this,arguments)}return i.toString=function(){return f.toString()},i}(function(f){return isNaN(f)}),isArray:Array.isArray||function(f){return f.constructor===Array},isObject:function(i){return i===Object(i)},isNumber:function(i){return i===i+0},isString:function(i){return i===i+""},isBoolean:function(i){return i===!1||i===!0},isFunction:function(i){return i instanceof Function}},Cp=[{litmus:de.isString,conversions:{THREE_CHAR_HEX:{read:function(i){var t=i.match(/^#([A-F0-9])([A-F0-9])([A-F0-9])$/i);return t===null?!1:{space:"HEX",hex:parseInt("0x"+t[1].toString()+t[1].toString()+t[2].toString()+t[2].toString()+t[3].toString()+t[3].toString(),0)}},write:xi},SIX_CHAR_HEX:{read:function(i){var t=i.match(/^#([A-F0-9]{6})$/i);return t===null?!1:{space:"HEX",hex:parseInt("0x"+t[1].toString(),0)}},write:xi},CSS_RGB:{read:function(i){var t=i.match(/^rgb\(\s*(\S+)\s*,\s*(\S+)\s*,\s*(\S+)\s*\)/);return t===null?!1:{space:"RGB",r:parseFloat(t[1]),g:parseFloat(t[2]),b:parseFloat(t[3])}},write:xi},CSS_RGBA:{read:function(i){var t=i.match(/^rgba\(\s*(\S+)\s*,\s*(\S+)\s*,\s*(\S+)\s*,\s*(\S+)\s*\)/);return t===null?!1:{space:"RGB",r:parseFloat(t[1]),g:parseFloat(t[2]),b:parseFloat(t[3]),a:parseFloat(t[4])}},write:xi}}},{litmus:de.isNumber,conversions:{HEX:{read:function(i){return{space:"HEX",hex:i,conversionName:"HEX"}},write:function(i){return i.hex}}}},{litmus:de.isArray,conversions:{RGB_ARRAY:{read:function(i){return i.length!==3?!1:{space:"RGB",r:i[0],g:i[1],b:i[2]}},write:function(i){return[i.r,i.g,i.b]}},RGBA_ARRAY:{read:function(i){return i.length!==4?!1:{space:"RGB",r:i[0],g:i[1],b:i[2],a:i[3]}},write:function(i){return[i.r,i.g,i.b,i.a]}}}},{litmus:de.isObject,conversions:{RGBA_OBJ:{read:function(i){return de.isNumber(i.r)&&de.isNumber(i.g)&&de.isNumber(i.b)&&de.isNumber(i.a)?{space:"RGB",r:i.r,g:i.g,b:i.b,a:i.a}:!1},write:function(i){return{r:i.r,g:i.g,b:i.b,a:i.a}}},RGB_OBJ:{read:function(i){return de.isNumber(i.r)&&de.isNumber(i.g)&&de.isNumber(i.b)?{space:"RGB",r:i.r,g:i.g,b:i.b}:!1},write:function(i){return{r:i.r,g:i.g,b:i.b}}},HSVA_OBJ:{read:function(i){return de.isNumber(i.h)&&de.isNumber(i.s)&&de.isNumber(i.v)&&de.isNumber(i.a)?{space:"HSV",h:i.h,s:i.s,v:i.v,a:i.a}:!1},write:function(i){return{h:i.h,s:i.s,v:i.v,a:i.a}}},HSV_OBJ:{read:function(i){return de.isNumber(i.h)&&de.isNumber(i.s)&&de.isNumber(i.v)?{space:"HSV",h:i.h,s:i.s,v:i.v}:!1},write:function(i){return{h:i.h,s:i.s,v:i.v}}}}}],Vi=void 0,Dr=void 0,Na=function(){Dr=!1;var i=arguments.length>1?de.toArray(arguments):arguments[0];return de.each(Cp,function(t){if(t.litmus(i))return de.each(t.conversions,function(e,n){if(Vi=e.read(i),Dr===!1&&Vi!==!1)return Dr=Vi,Vi.conversionName=n,Vi.conversion=e,de.BREAK}),de.BREAK}),Dr},bo=void 0,Or={hsv_to_rgb:function(i,t,e){var n=Math.floor(i/60)%6,r=i/60-Math.floor(i/60),a=e*(1-t),s=e*(1-r*t),o=e*(1-(1-r)*t),l=[[e,o,a],[s,e,a],[a,e,o],[a,s,e],[o,a,e],[e,a,s]][n];return{r:l[0]*255,g:l[1]*255,b:l[2]*255}},rgb_to_hsv:function(i,t,e){var n=Math.min(i,t,e),r=Math.max(i,t,e),a=r-n,s=void 0,o=void 0;if(r!==0)o=a/r;else return{h:NaN,s:0,v:0};return i===r?s=(t-e)/a:t===r?s=2+(e-i)/a:s=4+(i-t)/a,s/=6,s<0&&(s+=1),{h:s*360,s:o,v:r/255}},rgb_to_hex:function(i,t,e){var n=this.hex_with_component(0,2,i);return n=this.hex_with_component(n,1,t),n=this.hex_with_component(n,0,e),n},component_from_hex:function(i,t){return i>>t*8&255},hex_with_component:function(i,t,e){return e<<(bo=t*8)|i&~(255<<bo)}},Lp=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(f){return typeof f}:function(f){return f&&typeof Symbol=="function"&&f.constructor===Symbol&&f!==Symbol.prototype?"symbol":typeof f},rn=function(f,i){if(!(f instanceof i))throw new TypeError("Cannot call a class as a function")},an=function(){function f(i,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}return function(i,t,e){return t&&f(i.prototype,t),e&&f(i,e),i}}(),Ln=function f(i,t,e){i===null&&(i=Function.prototype);var n=Object.getOwnPropertyDescriptor(i,t);if(n===void 0){var r=Object.getPrototypeOf(i);return r===null?void 0:f(r,t,e)}else{if("value"in n)return n.value;var a=n.get;return a===void 0?void 0:a.call(e)}},Pn=function(f,i){if(typeof i!="function"&&i!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof i);f.prototype=Object.create(i&&i.prototype,{constructor:{value:f,enumerable:!1,writable:!0,configurable:!0}}),i&&(Object.setPrototypeOf?Object.setPrototypeOf(f,i):f.__proto__=i)},Rn=function(f,i){if(!f)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i&&(typeof i=="object"||typeof i=="function")?i:f},At=function(){function f(){if(rn(this,f),this.__state=Na.apply(this,arguments),this.__state===!1)throw new Error("Failed to interpret color arguments");this.__state.a=this.__state.a||1}return an(f,[{key:"toString",value:function(){return xi(this)}},{key:"toHexString",value:function(){return xi(this,!0)}},{key:"toOriginal",value:function(){return this.__state.conversion.write(this)}}]),f}();function Ka(f,i,t){Object.defineProperty(f,i,{get:function(){return this.__state.space==="RGB"?this.__state[i]:(At.recalculateRGB(this,i,t),this.__state[i])},set:function(n){this.__state.space!=="RGB"&&(At.recalculateRGB(this,i,t),this.__state.space="RGB"),this.__state[i]=n}})}function Ja(f,i){Object.defineProperty(f,i,{get:function(){return this.__state.space==="HSV"?this.__state[i]:(At.recalculateHSV(this),this.__state[i])},set:function(e){this.__state.space!=="HSV"&&(At.recalculateHSV(this),this.__state.space="HSV"),this.__state[i]=e}})}At.recalculateRGB=function(f,i,t){if(f.__state.space==="HEX")f.__state[i]=Or.component_from_hex(f.__state.hex,t);else if(f.__state.space==="HSV")de.extend(f.__state,Or.hsv_to_rgb(f.__state.h,f.__state.s,f.__state.v));else throw new Error("Corrupted color state")};At.recalculateHSV=function(f){var i=Or.rgb_to_hsv(f.r,f.g,f.b);de.extend(f.__state,{s:i.s,v:i.v}),de.isNaN(i.h)?de.isUndefined(f.__state.h)&&(f.__state.h=0):f.__state.h=i.h};At.COMPONENTS=["r","g","b","h","s","v","hex","a"];Ka(At.prototype,"r",2);Ka(At.prototype,"g",1);Ka(At.prototype,"b",0);Ja(At.prototype,"h");Ja(At.prototype,"s");Ja(At.prototype,"v");Object.defineProperty(At.prototype,"a",{get:function(){return this.__state.a},set:function(i){this.__state.a=i}});Object.defineProperty(At.prototype,"hex",{get:function(){return this.__state.space!=="HEX"&&(this.__state.hex=Or.rgb_to_hex(this.r,this.g,this.b),this.__state.space="HEX"),this.__state.hex},set:function(i){this.__state.space="HEX",this.__state.hex=i}});var Jn=function(){function f(i,t){rn(this,f),this.initialValue=i[t],this.domElement=document.createElement("div"),this.object=i,this.property=t,this.__onChange=void 0,this.__onFinishChange=void 0}return an(f,[{key:"onChange",value:function(t){return this.__onChange=t,this}},{key:"onFinishChange",value:function(t){return this.__onFinishChange=t,this}},{key:"setValue",value:function(t){return this.object[this.property]=t,this.__onChange&&this.__onChange.call(this,t),this.updateDisplay(),this}},{key:"getValue",value:function(){return this.object[this.property]}},{key:"updateDisplay",value:function(){return this}},{key:"isModified",value:function(){return this.initialValue!==this.getValue()}}]),f}(),Pp={HTMLEvents:["change"],MouseEvents:["click","mousemove","mousedown","mouseup","mouseover"],KeyboardEvents:["keydown"]},ol={};de.each(Pp,function(f,i){de.each(f,function(t){ol[t]=i})});var Rp=/(\d+(\.\d+)?)px/;function cn(f){if(f==="0"||de.isUndefined(f))return 0;var i=f.match(Rp);return de.isNull(i)?0:parseFloat(i[1])}var ae={makeSelectable:function(i,t){i===void 0||i.style===void 0||(i.onselectstart=t?function(){return!1}:function(){},i.style.MozUserSelect=t?"auto":"none",i.style.KhtmlUserSelect=t?"auto":"none",i.unselectable=t?"on":"off")},makeFullscreen:function(i,t,e){var n=e,r=t;de.isUndefined(r)&&(r=!0),de.isUndefined(n)&&(n=!0),i.style.position="absolute",r&&(i.style.left=0,i.style.right=0),n&&(i.style.top=0,i.style.bottom=0)},fakeEvent:function(i,t,e,n){var r=e||{},a=ol[t];if(!a)throw new Error("Event type "+t+" not supported.");var s=document.createEvent(a);switch(a){case"MouseEvents":{var o=r.x||r.clientX||0,l=r.y||r.clientY||0;s.initMouseEvent(t,r.bubbles||!1,r.cancelable||!0,window,r.clickCount||1,0,0,o,l,!1,!1,!1,!1,0,null);break}case"KeyboardEvents":{var c=s.initKeyboardEvent||s.initKeyEvent;de.defaults(r,{cancelable:!0,ctrlKey:!1,altKey:!1,shiftKey:!1,metaKey:!1,keyCode:void 0,charCode:void 0}),c(t,r.bubbles||!1,r.cancelable,window,r.ctrlKey,r.altKey,r.shiftKey,r.metaKey,r.keyCode,r.charCode);break}default:{s.initEvent(t,r.bubbles||!1,r.cancelable||!0);break}}de.defaults(s,n),i.dispatchEvent(s)},bind:function(i,t,e,n){var r=n||!1;return i.addEventListener?i.addEventListener(t,e,r):i.attachEvent&&i.attachEvent("on"+t,e),ae},unbind:function(i,t,e,n){var r=n||!1;return i.removeEventListener?i.removeEventListener(t,e,r):i.detachEvent&&i.detachEvent("on"+t,e),ae},addClass:function(i,t){if(i.className===void 0)i.className=t;else if(i.className!==t){var e=i.className.split(/ +/);e.indexOf(t)===-1&&(e.push(t),i.className=e.join(" ").replace(/^\s+/,"").replace(/\s+$/,""))}return ae},removeClass:function(i,t){if(t)if(i.className===t)i.removeAttribute("class");else{var e=i.className.split(/ +/),n=e.indexOf(t);n!==-1&&(e.splice(n,1),i.className=e.join(" "))}else i.className=void 0;return ae},hasClass:function(i,t){return new RegExp("(?:^|\\s+)"+t+"(?:\\s+|$)").test(i.className)||!1},getWidth:function(i){var t=getComputedStyle(i);return cn(t["border-left-width"])+cn(t["border-right-width"])+cn(t["padding-left"])+cn(t["padding-right"])+cn(t.width)},getHeight:function(i){var t=getComputedStyle(i);return cn(t["border-top-width"])+cn(t["border-bottom-width"])+cn(t["padding-top"])+cn(t["padding-bottom"])+cn(t.height)},getOffset:function(i){var t=i,e={left:0,top:0};if(t.offsetParent)do e.left+=t.offsetLeft,e.top+=t.offsetTop,t=t.offsetParent;while(t);return e},isActive:function(i){return i===document.activeElement&&(i.type||i.href)}},ll=function(f){Pn(i,f);function i(t,e){rn(this,i);var n=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e)),r=n;n.__prev=n.getValue(),n.__checkbox=document.createElement("input"),n.__checkbox.setAttribute("type","checkbox");function a(){r.setValue(!r.__prev)}return ae.bind(n.__checkbox,"change",a,!1),n.domElement.appendChild(n.__checkbox),n.updateDisplay(),n}return an(i,[{key:"setValue",value:function(e){var n=Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"setValue",this).call(this,e);return this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue()),this.__prev=this.getValue(),n}},{key:"updateDisplay",value:function(){return this.getValue()===!0?(this.__checkbox.setAttribute("checked","checked"),this.__checkbox.checked=!0,this.__prev=!0):(this.__checkbox.checked=!1,this.__prev=!1),Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"updateDisplay",this).call(this)}}]),i}(Jn),Dp=function(f){Pn(i,f);function i(t,e,n){rn(this,i);var r=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e)),a=n,s=r;if(r.__select=document.createElement("select"),de.isArray(a)){var o={};de.each(a,function(l){o[l]=l}),a=o}return de.each(a,function(l,c){var u=document.createElement("option");u.innerHTML=c,u.setAttribute("value",l),s.__select.appendChild(u)}),r.updateDisplay(),ae.bind(r.__select,"change",function(){var l=this.options[this.selectedIndex].value;s.setValue(l)}),r.domElement.appendChild(r.__select),r}return an(i,[{key:"setValue",value:function(e){var n=Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"setValue",this).call(this,e);return this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue()),n}},{key:"updateDisplay",value:function(){return ae.isActive(this.__select)?this:(this.__select.value=this.getValue(),Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"updateDisplay",this).call(this))}}]),i}(Jn),Ip=function(f){Pn(i,f);function i(t,e){rn(this,i);var n=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e)),r=n;function a(){r.setValue(r.__input.value)}function s(){r.__onFinishChange&&r.__onFinishChange.call(r,r.getValue())}return n.__input=document.createElement("input"),n.__input.setAttribute("type","text"),ae.bind(n.__input,"keyup",a),ae.bind(n.__input,"change",a),ae.bind(n.__input,"blur",s),ae.bind(n.__input,"keydown",function(o){o.keyCode===13&&this.blur()}),n.updateDisplay(),n.domElement.appendChild(n.__input),n}return an(i,[{key:"updateDisplay",value:function(){return ae.isActive(this.__input)||(this.__input.value=this.getValue()),Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"updateDisplay",this).call(this)}}]),i}(Jn);function Mo(f){var i=f.toString();return i.indexOf(".")>-1?i.length-i.indexOf(".")-1:0}var cl=function(f){Pn(i,f);function i(t,e,n){rn(this,i);var r=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e)),a=n||{};return r.__min=a.min,r.__max=a.max,r.__step=a.step,de.isUndefined(r.__step)?r.initialValue===0?r.__impliedStep=1:r.__impliedStep=Math.pow(10,Math.floor(Math.log(Math.abs(r.initialValue))/Math.LN10))/10:r.__impliedStep=r.__step,r.__precision=Mo(r.__impliedStep),r}return an(i,[{key:"setValue",value:function(e){var n=e;return this.__min!==void 0&&n<this.__min?n=this.__min:this.__max!==void 0&&n>this.__max&&(n=this.__max),this.__step!==void 0&&n%this.__step!==0&&(n=Math.round(n/this.__step)*this.__step),Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"setValue",this).call(this,n)}},{key:"min",value:function(e){return this.__min=e,this}},{key:"max",value:function(e){return this.__max=e,this}},{key:"step",value:function(e){return this.__step=e,this.__impliedStep=e,this.__precision=Mo(e),this}}]),i}(Jn);function Fp(f,i){var t=Math.pow(10,i);return Math.round(f*t)/t}var Nr=function(f){Pn(i,f);function i(t,e,n){rn(this,i);var r=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e,n));r.__truncationSuspended=!1;var a=r,s=void 0;function o(){var g=parseFloat(a.__input.value);de.isNaN(g)||a.setValue(g)}function l(){a.__onFinishChange&&a.__onFinishChange.call(a,a.getValue())}function c(){l()}function u(g){var m=s-g.clientY;a.setValue(a.getValue()+m*a.__impliedStep),s=g.clientY}function h(){ae.unbind(window,"mousemove",u),ae.unbind(window,"mouseup",h),l()}function d(g){ae.bind(window,"mousemove",u),ae.bind(window,"mouseup",h),s=g.clientY}return r.__input=document.createElement("input"),r.__input.setAttribute("type","text"),ae.bind(r.__input,"change",o),ae.bind(r.__input,"blur",c),ae.bind(r.__input,"mousedown",d),ae.bind(r.__input,"keydown",function(g){g.keyCode===13&&(a.__truncationSuspended=!0,this.blur(),a.__truncationSuspended=!1,l())}),r.updateDisplay(),r.domElement.appendChild(r.__input),r}return an(i,[{key:"updateDisplay",value:function(){return this.__input.value=this.__truncationSuspended?this.getValue():Fp(this.getValue(),this.__precision),Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"updateDisplay",this).call(this)}}]),i}(cl);function wo(f,i,t,e,n){return e+(n-e)*((f-i)/(t-i))}var za=function(f){Pn(i,f);function i(t,e,n,r,a){rn(this,i);var s=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e,{min:n,max:r,step:a})),o=s;s.__background=document.createElement("div"),s.__foreground=document.createElement("div"),ae.bind(s.__background,"mousedown",l),ae.bind(s.__background,"touchstart",h),ae.addClass(s.__background,"slider"),ae.addClass(s.__foreground,"slider-fg");function l(m){document.activeElement.blur(),ae.bind(window,"mousemove",c),ae.bind(window,"mouseup",u),c(m)}function c(m){m.preventDefault();var p=o.__background.getBoundingClientRect();return o.setValue(wo(m.clientX,p.left,p.right,o.__min,o.__max)),!1}function u(){ae.unbind(window,"mousemove",c),ae.unbind(window,"mouseup",u),o.__onFinishChange&&o.__onFinishChange.call(o,o.getValue())}function h(m){m.touches.length===1&&(ae.bind(window,"touchmove",d),ae.bind(window,"touchend",g),d(m))}function d(m){var p=m.touches[0].clientX,v=o.__background.getBoundingClientRect();o.setValue(wo(p,v.left,v.right,o.__min,o.__max))}function g(){ae.unbind(window,"touchmove",d),ae.unbind(window,"touchend",g),o.__onFinishChange&&o.__onFinishChange.call(o,o.getValue())}return s.updateDisplay(),s.__background.appendChild(s.__foreground),s.domElement.appendChild(s.__background),s}return an(i,[{key:"updateDisplay",value:function(){var e=(this.getValue()-this.__min)/(this.__max-this.__min);return this.__foreground.style.width=e*100+"%",Ln(i.prototype.__proto__||Object.getPrototypeOf(i.prototype),"updateDisplay",this).call(this)}}]),i}(cl),ul=function(f){Pn(i,f);function i(t,e,n){rn(this,i);var r=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e)),a=r;return r.__button=document.createElement("div"),r.__button.innerHTML=n===void 0?"Fire":n,ae.bind(r.__button,"click",function(s){return s.preventDefault(),a.fire(),!1}),ae.addClass(r.__button,"button"),r.domElement.appendChild(r.__button),r}return an(i,[{key:"fire",value:function(){this.__onChange&&this.__onChange.call(this),this.getValue().call(this.object),this.__onFinishChange&&this.__onFinishChange.call(this,this.getValue())}}]),i}(Jn),Ga=function(f){Pn(i,f);function i(t,e){rn(this,i);var n=Rn(this,(i.__proto__||Object.getPrototypeOf(i)).call(this,t,e));n.__color=new At(n.getValue()),n.__temp=new At(0);var r=n;n.domElement=document.createElement("div"),ae.makeSelectable(n.domElement,!1),n.__selector=document.createElement("div"),n.__selector.className="selector",n.__saturation_field=document.createElement("div"),n.__saturation_field.className="saturation-field",n.__field_knob=document.createElement("div"),n.__field_knob.className="field-knob",n.__field_knob_border="2px solid ",n.__hue_knob=document.createElement("div"),n.__hue_knob.className="hue-knob",n.__hue_field=document.createElement("div"),n.__hue_field.className="hue-field",n.__input=document.createElement("input"),n.__input.type="text",n.__input_textShadow="0 1px 1px ",ae.bind(n.__input,"keydown",function(m){m.keyCode===13&&u.call(this)}),ae.bind(n.__input,"blur",u),ae.bind(n.__selector,"mousedown",function(){ae.addClass(this,"drag").bind(window,"mouseup",function(){ae.removeClass(r.__selector,"drag")})}),ae.bind(n.__selector,"touchstart",function(){ae.addClass(this,"drag").bind(window,"touchend",function(){ae.removeClass(r.__selector,"drag")})});var a=document.createElement("div");de.extend(n.__selector.style,{width:"122px",height:"102px",padding:"3px",backgroundColor:"#222",boxShadow:"0px 1px 3px rgba(0,0,0,0.3)"}),de.extend(n.__field_knob.style,{position:"absolute",width:"12px",height:"12px",border:n.__field_knob_border+(n.__color.v<.5?"#fff":"#000"),boxShadow:"0px 1px 3px rgba(0,0,0,0.5)",borderRadius:"12px",zIndex:1}),de.extend(n.__hue_knob.style,{position:"absolute",width:"15px",height:"2px",borderRight:"4px solid #fff",zIndex:1}),de.extend(n.__saturation_field.style,{width:"100px",height:"100px",border:"1px solid #555",marginRight:"3px",display:"inline-block",cursor:"pointer"}),de.extend(a.style,{width:"100%",height:"100%",background:"none"}),So(a,"top","rgba(0,0,0,0)","#000"),de.extend(n.__hue_field.style,{width:"15px",height:"100px",border:"1px solid #555",cursor:"ns-resize",position:"absolute",top:"3px",right:"3px"}),Bp(n.__hue_field),de.extend(n.__input.style,{outline:"none",textAlign:"center",color:"#fff",border:0,fontWeight:"bold",textShadow:n.__input_textShadow+"rgba(0,0,0,0.7)"}),ae.bind(n.__saturation_field,"mousedown",s),ae.bind(n.__saturation_field,"touchstart",s),ae.bind(n.__field_knob,"mousedown",s),ae.bind(n.__field_knob,"touchstart",s),ae.bind(n.__hue_field,"mousedown",o),ae.bind(n.__hue_field,"touchstart",o);function s(m){d(m),ae.bind(window,"mousemove",d),ae.bind(window,"touchmove",d),ae.bind(window,"mouseup",l),ae.bind(window,"touchend",l)}function o(m){g(m),ae.bind(window,"mousemove",g),ae.bind(window,"touchmove",g),ae.bind(window,"mouseup",c),ae.bind(window,"touchend",c)}function l(){ae.unbind(window,"mousemove",d),ae.unbind(window,"touchmove",d),ae.unbind(window,"mouseup",l),ae.unbind(window,"touchend",l),h()}function c(){ae.unbind(window,"mousemove",g),ae.unbind(window,"touchmove",g),ae.unbind(window,"mouseup",c),ae.unbind(window,"touchend",c),h()}function u(){var m=Na(this.value);m!==!1?(r.__color.__state=m,r.setValue(r.__color.toOriginal())):this.value=r.__color.toString()}function h(){r.__onFinishChange&&r.__onFinishChange.call(r,r.__color.toOriginal())}n.__saturation_field.appendChild(a),n.__selector.appendChild(n.__field_knob),n.__selector.appendChild(n.__saturation_field),n.__selector.appendChild(n.__hue_field),n.__hue_field.appendChild(n.__hue_knob),n.domElement.appendChild(n.__input),n.domElement.appendChild(n.__selector),n.updateDisplay();function d(m){m.type.indexOf("touch")===-1&&m.preventDefault();var p=r.__saturation_field.getBoundingClientRect(),v=m.touches&&m.touches[0]||m,x=v.clientX,_=v.clientY,b=(x-p.left)/(p.right-p.left),y=1-(_-p.top)/(p.bottom-p.top);return y>1?y=1:y<0&&(y=0),b>1?b=1:b<0&&(b=0),r.__color.v=y,r.__color.s=b,r.setValue(r.__color.toOriginal()),!1}function g(m){m.type.indexOf("touch")===-1&&m.preventDefault();var p=r.__hue_field.getBoundingClientRect(),v=m.touches&&m.touches[0]||m,x=v.clientY,_=1-(x-p.top)/(p.bottom-p.top);return _>1?_=1:_<0&&(_=0),r.__color.h=_*360,r.setValue(r.__color.toOriginal()),!1}return n}return an(i,[{key:"updateDisplay",value:function(){var e=Na(this.getValue());if(e!==!1){var n=!1;de.each(At.COMPONENTS,function(s){if(!de.isUndefined(e[s])&&!de.isUndefined(this.__color.__state[s])&&e[s]!==this.__color.__state[s])return n=!0,{}},this),n&&de.extend(this.__color.__state,e)}de.extend(this.__temp.__state,this.__color.__state),this.__temp.a=1;var r=this.__color.v<.5||this.__color.s>.5?255:0,a=255-r;de.extend(this.__field_knob.style,{marginLeft:100*this.__color.s-7+"px",marginTop:100*(1-this.__color.v)-7+"px",backgroundColor:this.__temp.toHexString(),border:this.__field_knob_border+"rgb("+r+","+r+","+r+")"}),this.__hue_knob.style.marginTop=(1-this.__color.h/360)*100+"px",this.__temp.s=1,this.__temp.v=1,So(this.__saturation_field,"left","#fff",this.__temp.toHexString()),this.__input.value=this.__color.toString(),de.extend(this.__input.style,{backgroundColor:this.__color.toHexString(),color:"rgb("+r+","+r+","+r+")",textShadow:this.__input_textShadow+"rgba("+a+","+a+","+a+",.7)"})}}]),i}(Jn),Up=["-moz-","-o-","-webkit-","-ms-",""];function So(f,i,t,e){f.style.background="",de.each(Up,function(n){f.style.cssText+="background: "+n+"linear-gradient("+i+", "+t+" 0%, "+e+" 100%); "})}function Bp(f){f.style.background="",f.style.cssText+="background: -moz-linear-gradient(top,  #ff0000 0%, #ff00ff 17%, #0000ff 34%, #00ffff 50%, #00ff00 67%, #ffff00 84%, #ff0000 100%);",f.style.cssText+="background: -webkit-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",f.style.cssText+="background: -o-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",f.style.cssText+="background: -ms-linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);",f.style.cssText+="background: linear-gradient(top,  #ff0000 0%,#ff00ff 17%,#0000ff 34%,#00ffff 50%,#00ff00 67%,#ffff00 84%,#ff0000 100%);"}var Op={load:function(i,t){var e=t||document,n=e.createElement("link");n.type="text/css",n.rel="stylesheet",n.href=i,e.getElementsByTagName("head")[0].appendChild(n)},inject:function(i,t){var e=t||document,n=document.createElement("style");n.type="text/css",n.innerHTML=i;var r=e.getElementsByTagName("head")[0];try{r.appendChild(n)}catch{}}},Np=`<div id="dg-save" class="dg dialogue">

  Here's the new load parameter for your <code>GUI</code>'s constructor:

  <textarea id="dg-new-constructor"></textarea>

  <div id="dg-save-locally">

    <input id="dg-local-storage" type="checkbox"/> Automatically save
    values to <code>localStorage</code> on exit.

    <div id="dg-local-explain">The values saved to <code>localStorage</code> will
      override those passed to <code>dat.GUI</code>'s constructor. This makes it
      easier to work incrementally, but <code>localStorage</code> is fragile,
      and your friends may not see the same values you do.

    </div>

  </div>

</div>`,zp=function(i,t){var e=i[t];return de.isArray(arguments[2])||de.isObject(arguments[2])?new Dp(i,t,arguments[2]):de.isNumber(e)?de.isNumber(arguments[2])&&de.isNumber(arguments[3])?de.isNumber(arguments[4])?new za(i,t,arguments[2],arguments[3],arguments[4]):new za(i,t,arguments[2],arguments[3]):de.isNumber(arguments[4])?new Nr(i,t,{min:arguments[2],max:arguments[3],step:arguments[4]}):new Nr(i,t,{min:arguments[2],max:arguments[3]}):de.isString(e)?new Ip(i,t):de.isFunction(e)?new ul(i,t,""):de.isBoolean(e)?new ll(i,t):null};function Gp(f){setTimeout(f,1e3/60)}var Vp=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.oRequestAnimationFrame||window.msRequestAnimationFrame||Gp,kp=function(){function f(){rn(this,f),this.backgroundElement=document.createElement("div"),de.extend(this.backgroundElement.style,{backgroundColor:"rgba(0,0,0,0.8)",top:0,left:0,display:"none",zIndex:"1000",opacity:0,WebkitTransition:"opacity 0.2s linear",transition:"opacity 0.2s linear"}),ae.makeFullscreen(this.backgroundElement),this.backgroundElement.style.position="fixed",this.domElement=document.createElement("div"),de.extend(this.domElement.style,{position:"fixed",display:"none",zIndex:"1001",opacity:0,WebkitTransition:"-webkit-transform 0.2s ease-out, opacity 0.2s linear",transition:"transform 0.2s ease-out, opacity 0.2s linear"}),document.body.appendChild(this.backgroundElement),document.body.appendChild(this.domElement);var i=this;ae.bind(this.backgroundElement,"click",function(){i.hide()})}return an(f,[{key:"show",value:function(){var t=this;this.backgroundElement.style.display="block",this.domElement.style.display="block",this.domElement.style.opacity=0,this.domElement.style.webkitTransform="scale(1.1)",this.layout(),de.defer(function(){t.backgroundElement.style.opacity=1,t.domElement.style.opacity=1,t.domElement.style.webkitTransform="scale(1)"})}},{key:"hide",value:function(){var t=this,e=function n(){t.domElement.style.display="none",t.backgroundElement.style.display="none",ae.unbind(t.domElement,"webkitTransitionEnd",n),ae.unbind(t.domElement,"transitionend",n),ae.unbind(t.domElement,"oTransitionEnd",n)};ae.bind(this.domElement,"webkitTransitionEnd",e),ae.bind(this.domElement,"transitionend",e),ae.bind(this.domElement,"oTransitionEnd",e),this.backgroundElement.style.opacity=0,this.domElement.style.opacity=0,this.domElement.style.webkitTransform="scale(1.1)"}},{key:"layout",value:function(){this.domElement.style.left=window.innerWidth/2-ae.getWidth(this.domElement)/2+"px",this.domElement.style.top=window.innerHeight/2-ae.getHeight(this.domElement)/2+"px"}}]),f}(),Hp=Ap(`.dg ul{list-style:none;margin:0;padding:0;width:100%;clear:both}.dg.ac{position:fixed;top:0;left:0;right:0;height:0;z-index:0}.dg:not(.ac) .main{overflow:hidden}.dg.main{-webkit-transition:opacity .1s linear;-o-transition:opacity .1s linear;-moz-transition:opacity .1s linear;transition:opacity .1s linear}.dg.main.taller-than-window{overflow-y:auto}.dg.main.taller-than-window .close-button{opacity:1;margin-top:-1px;border-top:1px solid #2c2c2c}.dg.main ul.closed .close-button{opacity:1 !important}.dg.main:hover .close-button,.dg.main .close-button.drag{opacity:1}.dg.main .close-button{-webkit-transition:opacity .1s linear;-o-transition:opacity .1s linear;-moz-transition:opacity .1s linear;transition:opacity .1s linear;border:0;line-height:19px;height:20px;cursor:pointer;text-align:center;background-color:#000}.dg.main .close-button.close-top{position:relative}.dg.main .close-button.close-bottom{position:absolute}.dg.main .close-button:hover{background-color:#111}.dg.a{float:right;margin-right:15px;overflow-y:visible}.dg.a.has-save>ul.close-top{margin-top:0}.dg.a.has-save>ul.close-bottom{margin-top:27px}.dg.a.has-save>ul.closed{margin-top:0}.dg.a .save-row{top:0;z-index:1002}.dg.a .save-row.close-top{position:relative}.dg.a .save-row.close-bottom{position:fixed}.dg li{-webkit-transition:height .1s ease-out;-o-transition:height .1s ease-out;-moz-transition:height .1s ease-out;transition:height .1s ease-out;-webkit-transition:overflow .1s linear;-o-transition:overflow .1s linear;-moz-transition:overflow .1s linear;transition:overflow .1s linear}.dg li:not(.folder){cursor:auto;height:27px;line-height:27px;padding:0 4px 0 5px}.dg li.folder{padding:0;border-left:4px solid rgba(0,0,0,0)}.dg li.title{cursor:pointer;margin-left:-4px}.dg .closed li:not(.title),.dg .closed ul li,.dg .closed ul li>*{height:0;overflow:hidden;border:0}.dg .cr{clear:both;padding-left:3px;height:27px;overflow:hidden}.dg .property-name{cursor:default;float:left;clear:left;width:40%;overflow:hidden;text-overflow:ellipsis}.dg .cr.function .property-name{width:100%}.dg .c{float:left;width:60%;position:relative}.dg .c input[type=text]{border:0;margin-top:4px;padding:3px;width:100%;float:right}.dg .has-slider input[type=text]{width:30%;margin-left:0}.dg .slider{float:left;width:66%;margin-left:-5px;margin-right:0;height:19px;margin-top:4px}.dg .slider-fg{height:100%}.dg .c input[type=checkbox]{margin-top:7px}.dg .c select{margin-top:5px}.dg .cr.function,.dg .cr.function .property-name,.dg .cr.function *,.dg .cr.boolean,.dg .cr.boolean *{cursor:pointer}.dg .cr.color{overflow:visible}.dg .selector{display:none;position:absolute;margin-left:-9px;margin-top:23px;z-index:10}.dg .c:hover .selector,.dg .selector.drag{display:block}.dg li.save-row{padding:0}.dg li.save-row .button{display:inline-block;padding:0px 6px}.dg.dialogue{background-color:#222;width:460px;padding:15px;font-size:13px;line-height:15px}#dg-new-constructor{padding:10px;color:#222;font-family:Monaco, monospace;font-size:10px;border:0;resize:none;box-shadow:inset 1px 1px 1px #888;word-wrap:break-word;margin:12px 0;display:block;width:440px;overflow-y:scroll;height:100px;position:relative}#dg-local-explain{display:none;font-size:11px;line-height:17px;border-radius:3px;background-color:#333;padding:8px;margin-top:10px}#dg-local-explain code{font-size:10px}#dat-gui-save-locally{display:none}.dg{color:#eee;font:11px 'Lucida Grande', sans-serif;text-shadow:0 -1px 0 #111}.dg.main::-webkit-scrollbar{width:5px;background:#1a1a1a}.dg.main::-webkit-scrollbar-corner{height:0;display:none}.dg.main::-webkit-scrollbar-thumb{border-radius:5px;background:#676767}.dg li:not(.folder){background:#1a1a1a;border-bottom:1px solid #2c2c2c}.dg li.save-row{line-height:25px;background:#dad5cb;border:0}.dg li.save-row select{margin-left:5px;width:108px}.dg li.save-row .button{margin-left:5px;margin-top:1px;border-radius:2px;font-size:9px;line-height:7px;padding:4px 4px 5px 4px;background:#c5bdad;color:#fff;text-shadow:0 1px 0 #b0a58f;box-shadow:0 -1px 0 #b0a58f;cursor:pointer}.dg li.save-row .button.gears{background:#c5bdad url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAANCAYAAAB/9ZQ7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAQJJREFUeNpiYKAU/P//PwGIC/ApCABiBSAW+I8AClAcgKxQ4T9hoMAEUrxx2QSGN6+egDX+/vWT4e7N82AMYoPAx/evwWoYoSYbACX2s7KxCxzcsezDh3evFoDEBYTEEqycggWAzA9AuUSQQgeYPa9fPv6/YWm/Acx5IPb7ty/fw+QZblw67vDs8R0YHyQhgObx+yAJkBqmG5dPPDh1aPOGR/eugW0G4vlIoTIfyFcA+QekhhHJhPdQxbiAIguMBTQZrPD7108M6roWYDFQiIAAv6Aow/1bFwXgis+f2LUAynwoIaNcz8XNx3Dl7MEJUDGQpx9gtQ8YCueB+D26OECAAQDadt7e46D42QAAAABJRU5ErkJggg==) 2px 1px no-repeat;height:7px;width:8px}.dg li.save-row .button:hover{background-color:#bab19e;box-shadow:0 -1px 0 #b0a58f}.dg li.folder{border-bottom:0}.dg li.title{padding-left:16px;background:#000 url(data:image/gif;base64,R0lGODlhBQAFAJEAAP////Pz8////////yH5BAEAAAIALAAAAAAFAAUAAAIIlI+hKgFxoCgAOw==) 6px 10px no-repeat;cursor:pointer;border-bottom:1px solid rgba(255,255,255,0.2)}.dg .closed li.title{background-image:url(data:image/gif;base64,R0lGODlhBQAFAJEAAP////Pz8////////yH5BAEAAAIALAAAAAAFAAUAAAIIlGIWqMCbWAEAOw==)}.dg .cr.boolean{border-left:3px solid #806787}.dg .cr.color{border-left:3px solid}.dg .cr.function{border-left:3px solid #e61d5f}.dg .cr.number{border-left:3px solid #2FA1D6}.dg .cr.number input[type=text]{color:#2FA1D6}.dg .cr.string{border-left:3px solid #1ed36f}.dg .cr.string input[type=text]{color:#1ed36f}.dg .cr.function:hover,.dg .cr.boolean:hover{background:#111}.dg .c input[type=text]{background:#303030;outline:none}.dg .c input[type=text]:hover{background:#3c3c3c}.dg .c input[type=text]:focus{background:#494949;color:#fff}.dg .c .slider{background:#303030;cursor:ew-resize}.dg .c .slider-fg{background:#2FA1D6;max-width:100%}.dg .c .slider:hover{background:#3c3c3c}.dg .c .slider:hover .slider-fg{background:#44abda}
`);Op.inject(Hp);var Eo="dg",To=72,Ao=20,$i="Default",Xi=function(){try{return!!window.localStorage}catch{return!1}}(),qi=void 0,Co=!0,gi=void 0,Ta=!1,hl=[],ht=function f(i){var t=this,e=i||{};this.domElement=document.createElement("div"),this.__ul=document.createElement("ul"),this.domElement.appendChild(this.__ul),ae.addClass(this.domElement,Eo),this.__folders={},this.__controllers=[],this.__rememberedObjects=[],this.__rememberedObjectIndecesToControllers=[],this.__listening=[],e=de.defaults(e,{closeOnTop:!1,autoPlace:!0,width:f.DEFAULT_WIDTH}),e=de.defaults(e,{resizable:e.autoPlace,hideable:e.autoPlace}),de.isUndefined(e.load)?e.load={preset:$i}:e.preset&&(e.load.preset=e.preset),de.isUndefined(e.parent)&&e.hideable&&hl.push(this),e.resizable=de.isUndefined(e.parent)&&e.resizable,e.autoPlace&&de.isUndefined(e.scrollable)&&(e.scrollable=!0);var n=Xi&&localStorage.getItem(vi(this,"isLocal"))==="true",r=void 0,a=void 0;if(Object.defineProperties(this,{parent:{get:function(){return e.parent}},scrollable:{get:function(){return e.scrollable}},autoPlace:{get:function(){return e.autoPlace}},closeOnTop:{get:function(){return e.closeOnTop}},preset:{get:function(){return t.parent?t.getRoot().preset:e.load.preset},set:function(h){t.parent?t.getRoot().preset=h:e.load.preset=h,jp(this),t.revert()}},width:{get:function(){return e.width},set:function(h){e.width=h,Ha(t,h)}},name:{get:function(){return e.name},set:function(h){e.name=h,a&&(a.innerHTML=e.name)}},closed:{get:function(){return e.closed},set:function(h){e.closed=h,e.closed?ae.addClass(t.__ul,f.CLASS_CLOSED):ae.removeClass(t.__ul,f.CLASS_CLOSED),this.onResize(),t.__closeButton&&(t.__closeButton.innerHTML=h?f.TEXT_OPEN:f.TEXT_CLOSED)}},load:{get:function(){return e.load}},useLocalStorage:{get:function(){return n},set:function(h){Xi&&(n=h,h?ae.bind(window,"unload",r):ae.unbind(window,"unload",r),localStorage.setItem(vi(t,"isLocal"),h))}}}),de.isUndefined(e.parent)){if(this.closed=e.closed||!1,ae.addClass(this.domElement,f.CLASS_MAIN),ae.makeSelectable(this.domElement,!1),Xi&&n){t.useLocalStorage=!0;var s=localStorage.getItem(vi(this,"gui"));s&&(e.load=JSON.parse(s))}this.__closeButton=document.createElement("div"),this.__closeButton.innerHTML=f.TEXT_CLOSED,ae.addClass(this.__closeButton,f.CLASS_CLOSE_BUTTON),e.closeOnTop?(ae.addClass(this.__closeButton,f.CLASS_CLOSE_TOP),this.domElement.insertBefore(this.__closeButton,this.domElement.childNodes[0])):(ae.addClass(this.__closeButton,f.CLASS_CLOSE_BOTTOM),this.domElement.appendChild(this.__closeButton)),ae.bind(this.__closeButton,"click",function(){t.closed=!t.closed})}else{e.closed===void 0&&(e.closed=!0);var o=document.createTextNode(e.name);ae.addClass(o,"controller-name"),a=$a(t,o);var l=function(h){return h.preventDefault(),t.closed=!t.closed,!1};ae.addClass(this.__ul,f.CLASS_CLOSED),ae.addClass(a,"title"),ae.bind(a,"click",l),e.closed||(this.closed=!1)}e.autoPlace&&(de.isUndefined(e.parent)&&(Co&&(gi=document.createElement("div"),ae.addClass(gi,Eo),ae.addClass(gi,f.CLASS_AUTO_PLACE_CONTAINER),document.body.appendChild(gi),Co=!1),gi.appendChild(this.domElement),ae.addClass(this.domElement,f.CLASS_AUTO_PLACE)),this.parent||Ha(t,e.width)),this.__resizeHandler=function(){t.onResizeDebounced()},ae.bind(window,"resize",this.__resizeHandler),ae.bind(this.__ul,"webkitTransitionEnd",this.__resizeHandler),ae.bind(this.__ul,"transitionend",this.__resizeHandler),ae.bind(this.__ul,"oTransitionEnd",this.__resizeHandler),this.onResize(),e.resizable&&qp(this),r=function(){Xi&&localStorage.getItem(vi(t,"isLocal"))==="true"&&localStorage.setItem(vi(t,"gui"),JSON.stringify(t.getSaveObject()))},this.saveToLocalStorageIfPossible=r;function c(){var u=t.getRoot();u.width+=1,de.defer(function(){u.width-=1})}e.parent||c()};ht.toggleHide=function(){Ta=!Ta,de.each(hl,function(f){f.domElement.style.display=Ta?"none":""})};ht.CLASS_AUTO_PLACE="a";ht.CLASS_AUTO_PLACE_CONTAINER="ac";ht.CLASS_MAIN="main";ht.CLASS_CONTROLLER_ROW="cr";ht.CLASS_TOO_TALL="taller-than-window";ht.CLASS_CLOSED="closed";ht.CLASS_CLOSE_BUTTON="close-button";ht.CLASS_CLOSE_TOP="close-top";ht.CLASS_CLOSE_BOTTOM="close-bottom";ht.CLASS_DRAG="drag";ht.DEFAULT_WIDTH=245;ht.TEXT_CLOSED="Close Controls";ht.TEXT_OPEN="Open Controls";ht._keydownHandler=function(f){document.activeElement.type!=="text"&&(f.which===To||f.keyCode===To)&&ht.toggleHide()};ae.bind(window,"keydown",ht._keydownHandler,!1);de.extend(ht.prototype,{add:function(i,t){return ji(this,i,t,{factoryArgs:Array.prototype.slice.call(arguments,2)})},addColor:function(i,t){return ji(this,i,t,{color:!0})},remove:function(i){this.__ul.removeChild(i.__li),this.__controllers.splice(this.__controllers.indexOf(i),1);var t=this;de.defer(function(){t.onResize()})},destroy:function(){if(this.parent)throw new Error("Only the root GUI should be removed with .destroy(). For subfolders, use gui.removeFolder(folder) instead.");this.autoPlace&&gi.removeChild(this.domElement);var i=this;de.each(this.__folders,function(t){i.removeFolder(t)}),ae.unbind(window,"keydown",ht._keydownHandler,!1),Lo(this)},addFolder:function(i){if(this.__folders[i]!==void 0)throw new Error('You already have a folder in this GUI by the name "'+i+'"');var t={name:i,parent:this};t.autoPlace=this.autoPlace,this.load&&this.load.folders&&this.load.folders[i]&&(t.closed=this.load.folders[i].closed,t.load=this.load.folders[i]);var e=new ht(t);this.__folders[i]=e;var n=$a(this,e.domElement);return ae.addClass(n,"folder"),e},removeFolder:function(i){this.__ul.removeChild(i.domElement.parentElement),delete this.__folders[i.name],this.load&&this.load.folders&&this.load.folders[i.name]&&delete this.load.folders[i.name],Lo(i);var t=this;de.each(i.__folders,function(e){i.removeFolder(e)}),de.defer(function(){t.onResize()})},open:function(){this.closed=!1},close:function(){this.closed=!0},hide:function(){this.domElement.style.display="none"},show:function(){this.domElement.style.display=""},onResize:function(){var i=this.getRoot();if(i.scrollable){var t=ae.getOffset(i.__ul).top,e=0;de.each(i.__ul.childNodes,function(n){i.autoPlace&&n===i.__save_row||(e+=ae.getHeight(n))}),window.innerHeight-t-Ao<e?(ae.addClass(i.domElement,ht.CLASS_TOO_TALL),i.__ul.style.height=window.innerHeight-t-Ao+"px"):(ae.removeClass(i.domElement,ht.CLASS_TOO_TALL),i.__ul.style.height="auto")}i.__resize_handle&&de.defer(function(){i.__resize_handle.style.height=i.__ul.offsetHeight+"px"}),i.__closeButton&&(i.__closeButton.style.width=i.width+"px")},onResizeDebounced:de.debounce(function(){this.onResize()},50),remember:function(){if(de.isUndefined(qi)&&(qi=new kp,qi.domElement.innerHTML=Np),this.parent)throw new Error("You can only call remember on a top level GUI.");var i=this;de.each(Array.prototype.slice.call(arguments),function(t){i.__rememberedObjects.length===0&&Xp(i),i.__rememberedObjects.indexOf(t)===-1&&i.__rememberedObjects.push(t)}),this.autoPlace&&Ha(this,this.width)},getRoot:function(){for(var i=this;i.parent;)i=i.parent;return i},getSaveObject:function(){var i=this.load;return i.closed=this.closed,this.__rememberedObjects.length>0&&(i.preset=this.preset,i.remembered||(i.remembered={}),i.remembered[this.preset]=Ir(this)),i.folders={},de.each(this.__folders,function(t,e){i.folders[e]=t.getSaveObject()}),i},save:function(){this.load.remembered||(this.load.remembered={}),this.load.remembered[this.preset]=Ir(this),Va(this,!1),this.saveToLocalStorageIfPossible()},saveAs:function(i){this.load.remembered||(this.load.remembered={},this.load.remembered[$i]=Ir(this,!0)),this.load.remembered[i]=Ir(this),this.preset=i,ka(this,i,!0),this.saveToLocalStorageIfPossible()},revert:function(i){de.each(this.__controllers,function(t){this.getRoot().load.remembered?fl(i||this.getRoot(),t):t.setValue(t.initialValue),t.__onFinishChange&&t.__onFinishChange.call(t,t.getValue())},this),de.each(this.__folders,function(t){t.revert(t)}),i||Va(this.getRoot(),!1)},listen:function(i){var t=this.__listening.length===0;this.__listening.push(i),t&&dl(this.__listening)},updateDisplay:function(){de.each(this.__controllers,function(i){i.updateDisplay()}),de.each(this.__folders,function(i){i.updateDisplay()})}});function $a(f,i,t){var e=document.createElement("li");return i&&e.appendChild(i),t?f.__ul.insertBefore(e,t):f.__ul.appendChild(e),f.onResize(),e}function Lo(f){ae.unbind(window,"resize",f.__resizeHandler),f.saveToLocalStorageIfPossible&&ae.unbind(window,"unload",f.saveToLocalStorageIfPossible)}function Va(f,i){var t=f.__preset_select[f.__preset_select.selectedIndex];i?t.innerHTML=t.value+"*":t.innerHTML=t.value}function Wp(f,i,t){if(t.__li=i,t.__gui=f,de.extend(t,{options:function(a){if(arguments.length>1){var s=t.__li.nextElementSibling;return t.remove(),ji(f,t.object,t.property,{before:s,factoryArgs:[de.toArray(arguments)]})}if(de.isArray(a)||de.isObject(a)){var o=t.__li.nextElementSibling;return t.remove(),ji(f,t.object,t.property,{before:o,factoryArgs:[a]})}},name:function(a){return t.__li.firstElementChild.firstElementChild.innerHTML=a,t},listen:function(){return t.__gui.listen(t),t},remove:function(){return t.__gui.remove(t),t}}),t instanceof za){var e=new Nr(t.object,t.property,{min:t.__min,max:t.__max,step:t.__step});de.each(["updateDisplay","onChange","onFinishChange","step","min","max"],function(r){var a=t[r],s=e[r];t[r]=e[r]=function(){var o=Array.prototype.slice.call(arguments);return s.apply(e,o),a.apply(t,o)}}),ae.addClass(i,"has-slider"),t.domElement.insertBefore(e.domElement,t.domElement.firstElementChild)}else if(t instanceof Nr){var n=function(a){if(de.isNumber(t.__min)&&de.isNumber(t.__max)){var s=t.__li.firstElementChild.firstElementChild.innerHTML,o=t.__gui.__listening.indexOf(t)>-1;t.remove();var l=ji(f,t.object,t.property,{before:t.__li.nextElementSibling,factoryArgs:[t.__min,t.__max,t.__step]});return l.name(s),o&&l.listen(),l}return a};t.min=de.compose(n,t.min),t.max=de.compose(n,t.max)}else t instanceof ll?(ae.bind(i,"click",function(){ae.fakeEvent(t.__checkbox,"click")}),ae.bind(t.__checkbox,"click",function(r){r.stopPropagation()})):t instanceof ul?(ae.bind(i,"click",function(){ae.fakeEvent(t.__button,"click")}),ae.bind(i,"mouseover",function(){ae.addClass(t.__button,"hover")}),ae.bind(i,"mouseout",function(){ae.removeClass(t.__button,"hover")})):t instanceof Ga&&(ae.addClass(i,"color"),t.updateDisplay=de.compose(function(r){return i.style.borderLeftColor=t.__color.toString(),r},t.updateDisplay),t.updateDisplay());t.setValue=de.compose(function(r){return f.getRoot().__preset_select&&t.isModified()&&Va(f.getRoot(),!0),r},t.setValue)}function fl(f,i){var t=f.getRoot(),e=t.__rememberedObjects.indexOf(i.object);if(e!==-1){var n=t.__rememberedObjectIndecesToControllers[e];if(n===void 0&&(n={},t.__rememberedObjectIndecesToControllers[e]=n),n[i.property]=i,t.load&&t.load.remembered){var r=t.load.remembered,a=void 0;if(r[f.preset])a=r[f.preset];else if(r[$i])a=r[$i];else return;if(a[e]&&a[e][i.property]!==void 0){var s=a[e][i.property];i.initialValue=s,i.setValue(s)}}}}function ji(f,i,t,e){if(i[t]===void 0)throw new Error('Object "'+i+'" has no property "'+t+'"');var n=void 0;if(e.color)n=new Ga(i,t);else{var r=[i,t].concat(e.factoryArgs);n=zp.apply(f,r)}e.before instanceof Jn&&(e.before=e.before.__li),fl(f,n),ae.addClass(n.domElement,"c");var a=document.createElement("span");ae.addClass(a,"property-name"),a.innerHTML=n.property;var s=document.createElement("div");s.appendChild(a),s.appendChild(n.domElement);var o=$a(f,s,e.before);return ae.addClass(o,ht.CLASS_CONTROLLER_ROW),n instanceof Ga?ae.addClass(o,"color"):ae.addClass(o,Lp(n.getValue())),Wp(f,o,n),f.__controllers.push(n),n}function vi(f,i){return document.location.href+"."+i}function ka(f,i,t){var e=document.createElement("option");e.innerHTML=i,e.value=i,f.__preset_select.appendChild(e),t&&(f.__preset_select.selectedIndex=f.__preset_select.length-1)}function Po(f,i){i.style.display=f.useLocalStorage?"block":"none"}function Xp(f){var i=f.__save_row=document.createElement("li");ae.addClass(f.domElement,"has-save"),f.__ul.insertBefore(i,f.__ul.firstChild),ae.addClass(i,"save-row");var t=document.createElement("span");t.innerHTML="&nbsp;",ae.addClass(t,"button gears");var e=document.createElement("span");e.innerHTML="Save",ae.addClass(e,"button"),ae.addClass(e,"save");var n=document.createElement("span");n.innerHTML="New",ae.addClass(n,"button"),ae.addClass(n,"save-as");var r=document.createElement("span");r.innerHTML="Revert",ae.addClass(r,"button"),ae.addClass(r,"revert");var a=f.__preset_select=document.createElement("select");if(f.load&&f.load.remembered?de.each(f.load.remembered,function(u,h){ka(f,h,h===f.preset)}):ka(f,$i,!1),ae.bind(a,"change",function(){for(var u=0;u<f.__preset_select.length;u++)f.__preset_select[u].innerHTML=f.__preset_select[u].value;f.preset=this.value}),i.appendChild(a),i.appendChild(t),i.appendChild(e),i.appendChild(n),i.appendChild(r),Xi){var s=document.getElementById("dg-local-explain"),o=document.getElementById("dg-local-storage"),l=document.getElementById("dg-save-locally");l.style.display="block",localStorage.getItem(vi(f,"isLocal"))==="true"&&o.setAttribute("checked","checked"),Po(f,s),ae.bind(o,"change",function(){f.useLocalStorage=!f.useLocalStorage,Po(f,s)})}var c=document.getElementById("dg-new-constructor");ae.bind(c,"keydown",function(u){u.metaKey&&(u.which===67||u.keyCode===67)&&qi.hide()}),ae.bind(t,"click",function(){c.innerHTML=JSON.stringify(f.getSaveObject(),void 0,2),qi.show(),c.focus(),c.select()}),ae.bind(e,"click",function(){f.save()}),ae.bind(n,"click",function(){var u=prompt("Enter a new preset name.");u&&f.saveAs(u)}),ae.bind(r,"click",function(){f.revert()})}function qp(f){var i=void 0;f.__resize_handle=document.createElement("div"),de.extend(f.__resize_handle.style,{width:"6px",marginLeft:"-3px",height:"200px",cursor:"ew-resize",position:"absolute"});function t(r){return r.preventDefault(),f.width+=i-r.clientX,f.onResize(),i=r.clientX,!1}function e(){ae.removeClass(f.__closeButton,ht.CLASS_DRAG),ae.unbind(window,"mousemove",t),ae.unbind(window,"mouseup",e)}function n(r){return r.preventDefault(),i=r.clientX,ae.addClass(f.__closeButton,ht.CLASS_DRAG),ae.bind(window,"mousemove",t),ae.bind(window,"mouseup",e),!1}ae.bind(f.__resize_handle,"mousedown",n),ae.bind(f.__closeButton,"mousedown",n),f.domElement.insertBefore(f.__resize_handle,f.domElement.firstElementChild)}function Ha(f,i){f.domElement.style.width=i+"px",f.__save_row&&f.autoPlace&&(f.__save_row.style.width=i+"px"),f.__closeButton&&(f.__closeButton.style.width=i+"px")}function Ir(f,i){var t={};return de.each(f.__rememberedObjects,function(e,n){var r={},a=f.__rememberedObjectIndecesToControllers[n];de.each(a,function(s,o){r[o]=i?s.initialValue:s.getValue()}),t[n]=r}),t}function jp(f){for(var i=0;i<f.__preset_select.length;i++)f.__preset_select[i].value===f.preset&&(f.__preset_select.selectedIndex=i)}function dl(f){f.length!==0&&Vp.call(window,function(){dl(f)}),de.each(f,function(i){i.updateDisplay()})}var Yp=ht,Ro={exports:{}},Wa={exports:{}};(function(f,i){var t={REVISION:"77"};f.exports=t,Number.EPSILON===void 0&&(Number.EPSILON=Math.pow(2,-52)),Math.sign===void 0&&(Math.sign=function(e){return e<0?-1:e>0?1:+e}),Function.prototype.name===void 0&&Object.defineProperty(Function.prototype,"name",{get:function(){return this.toString().match(/^\s*function\s*(\S*)\s*\(/)[1]}}),Object.assign===void 0&&function(){Object.assign=function(e){if(e==null)throw new TypeError("Cannot convert undefined or null to object");for(var n=Object(e),r=1;r<arguments.length;r++){var a=arguments[r];if(a!=null)for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(n[s]=a[s])}return n}}(),Object.assign(t,{MOUSE:{LEFT:0,MIDDLE:1,RIGHT:2},CullFaceNone:0,CullFaceBack:1,CullFaceFront:2,CullFaceFrontBack:3,FrontFaceDirectionCW:0,FrontFaceDirectionCCW:1,BasicShadowMap:0,PCFShadowMap:1,PCFSoftShadowMap:2,FrontSide:0,BackSide:1,DoubleSide:2,FlatShading:1,SmoothShading:2,NoColors:0,FaceColors:1,VertexColors:2,NoBlending:0,NormalBlending:1,AdditiveBlending:2,SubtractiveBlending:3,MultiplyBlending:4,CustomBlending:5,AddEquation:100,SubtractEquation:101,ReverseSubtractEquation:102,MinEquation:103,MaxEquation:104,ZeroFactor:200,OneFactor:201,SrcColorFactor:202,OneMinusSrcColorFactor:203,SrcAlphaFactor:204,OneMinusSrcAlphaFactor:205,DstAlphaFactor:206,OneMinusDstAlphaFactor:207,DstColorFactor:208,OneMinusDstColorFactor:209,SrcAlphaSaturateFactor:210,NeverDepth:0,AlwaysDepth:1,LessDepth:2,LessEqualDepth:3,EqualDepth:4,GreaterEqualDepth:5,GreaterDepth:6,NotEqualDepth:7,MultiplyOperation:0,MixOperation:1,AddOperation:2,NoToneMapping:0,LinearToneMapping:1,ReinhardToneMapping:2,Uncharted2ToneMapping:3,CineonToneMapping:4,UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,SphericalReflectionMapping:305,CubeUVReflectionMapping:306,CubeUVRefractionMapping:307,RepeatWrapping:1e3,ClampToEdgeWrapping:1001,MirroredRepeatWrapping:1002,NearestFilter:1003,NearestMipMapNearestFilter:1004,NearestMipMapLinearFilter:1005,LinearFilter:1006,LinearMipMapNearestFilter:1007,LinearMipMapLinearFilter:1008,UnsignedByteType:1009,ByteType:1010,ShortType:1011,UnsignedShortType:1012,IntType:1013,UnsignedIntType:1014,FloatType:1015,HalfFloatType:1025,UnsignedShort4444Type:1016,UnsignedShort5551Type:1017,UnsignedShort565Type:1018,AlphaFormat:1019,RGBFormat:1020,RGBAFormat:1021,LuminanceFormat:1022,LuminanceAlphaFormat:1023,RGBEFormat:t.RGBAFormat,DepthFormat:1026,RGB_S3TC_DXT1_Format:2001,RGBA_S3TC_DXT1_Format:2002,RGBA_S3TC_DXT3_Format:2003,RGBA_S3TC_DXT5_Format:2004,RGB_PVRTC_4BPPV1_Format:2100,RGB_PVRTC_2BPPV1_Format:2101,RGBA_PVRTC_4BPPV1_Format:2102,RGBA_PVRTC_2BPPV1_Format:2103,RGB_ETC1_Format:2151,LoopOnce:2200,LoopRepeat:2201,LoopPingPong:2202,InterpolateDiscrete:2300,InterpolateLinear:2301,InterpolateSmooth:2302,ZeroCurvatureEnding:2400,ZeroSlopeEnding:2401,WrapAroundEnding:2402,TrianglesDrawMode:0,TriangleStripDrawMode:1,TriangleFanDrawMode:2,LinearEncoding:3e3,sRGBEncoding:3001,GammaEncoding:3007,RGBEEncoding:3002,LogLuvEncoding:3003,RGBM7Encoding:3004,RGBM16Encoding:3005,RGBDEncoding:3006,BasicDepthPacking:3200,RGBADepthPacking:3201}),t.Color=function(e,n,r){return n===void 0&&r===void 0?this.set(e):this.setRGB(e,n,r)},t.Color.prototype={constructor:t.Color,r:1,g:1,b:1,set:function(e){return e instanceof t.Color?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this},setScalar:function(e){this.r=e,this.g=e,this.b=e},setHex:function(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,this},setRGB:function(e,n,r){return this.r=e,this.g=n,this.b=r,this},setHSL:function(){function e(n,r,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?n+(r-n)*6*a:a<1/2?r:a<2/3?n+(r-n)*6*(2/3-a):n}return function(n,r,a){if(n=t.Math.euclideanModulo(n,1),r=t.Math.clamp(r,0,1),a=t.Math.clamp(a,0,1),r===0)this.r=this.g=this.b=a;else{var s=a<=.5?a*(1+r):a+r-a*r,o=2*a-s;this.r=e(o,s,n+1/3),this.g=e(o,s,n),this.b=e(o,s,n-1/3)}return this}}(),setStyle:function(e){function n(g){g!==void 0&&parseFloat(g)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}var r;if(r=/^((?:rgb|hsl)a?)\(\s*([^\)]*)\)/.exec(e)){var a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(a[1],10))/255,this.g=Math.min(255,parseInt(a[2],10))/255,this.b=Math.min(255,parseInt(a[3],10))/255,n(a[5]),this;if(a=/^(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(a[1],10))/100,this.g=Math.min(100,parseInt(a[2],10))/100,this.b=Math.min(100,parseInt(a[3],10))/100,n(a[5]),this;break;case"hsl":case"hsla":if(a=/^([0-9]*\.?[0-9]+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(,\s*([0-9]*\.?[0-9]+)\s*)?$/.exec(o)){var l=parseFloat(a[1])/360,c=parseInt(a[2],10)/100,u=parseInt(a[3],10)/100;return n(a[5]),this.setHSL(l,c,u)}break}}else if(r=/^\#([A-Fa-f0-9]+)$/.exec(e)){var h=r[1],d=h.length;if(d===3)return this.r=parseInt(h.charAt(0)+h.charAt(0),16)/255,this.g=parseInt(h.charAt(1)+h.charAt(1),16)/255,this.b=parseInt(h.charAt(2)+h.charAt(2),16)/255,this;if(d===6)return this.r=parseInt(h.charAt(0)+h.charAt(1),16)/255,this.g=parseInt(h.charAt(2)+h.charAt(3),16)/255,this.b=parseInt(h.charAt(4)+h.charAt(5),16)/255,this}if(e&&e.length>0){var h=t.ColorKeywords[e];h!==void 0?this.setHex(h):console.warn("THREE.Color: Unknown color "+e)}return this},clone:function(){return new this.constructor(this.r,this.g,this.b)},copy:function(e){return this.r=e.r,this.g=e.g,this.b=e.b,this},copyGammaToLinear:function(e,n){return n===void 0&&(n=2),this.r=Math.pow(e.r,n),this.g=Math.pow(e.g,n),this.b=Math.pow(e.b,n),this},copyLinearToGamma:function(e,n){n===void 0&&(n=2);var r=n>0?1/n:1;return this.r=Math.pow(e.r,r),this.g=Math.pow(e.g,r),this.b=Math.pow(e.b,r),this},convertGammaToLinear:function(){var e=this.r,n=this.g,r=this.b;return this.r=e*e,this.g=n*n,this.b=r*r,this},convertLinearToGamma:function(){return this.r=Math.sqrt(this.r),this.g=Math.sqrt(this.g),this.b=Math.sqrt(this.b),this},getHex:function(){return this.r*255<<16^this.g*255<<8^this.b*255<<0},getHexString:function(){return("000000"+this.getHex().toString(16)).slice(-6)},getHSL:function(e){var n=e||{h:0,s:0,l:0},r=this.r,a=this.g,s=this.b,o=Math.max(r,a,s),l=Math.min(r,a,s),c,u,h=(l+o)/2;if(l===o)c=0,u=0;else{var d=o-l;switch(u=h<=.5?d/(o+l):d/(2-o-l),o){case r:c=(a-s)/d+(a<s?6:0);break;case a:c=(s-r)/d+2;break;case s:c=(r-a)/d+4;break}c/=6}return n.h=c,n.s=u,n.l=h,n},getStyle:function(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"},offsetHSL:function(e,n,r){var a=this.getHSL();return a.h+=e,a.s+=n,a.l+=r,this.setHSL(a.h,a.s,a.l),this},add:function(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this},addColors:function(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this},addScalar:function(e){return this.r+=e,this.g+=e,this.b+=e,this},multiply:function(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this},multiplyScalar:function(e){return this.r*=e,this.g*=e,this.b*=e,this},lerp:function(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this},equals:function(e){return e.r===this.r&&e.g===this.g&&e.b===this.b},fromArray:function(e,n){return n===void 0&&(n=0),this.r=e[n],this.g=e[n+1],this.b=e[n+2],this},toArray:function(e,n){return e===void 0&&(e=[]),n===void 0&&(n=0),e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}},t.ColorKeywords={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},t.Quaternion=function(e,n,r,a){this._x=e||0,this._y=n||0,this._z=r||0,this._w=a!==void 0?a:1},t.Quaternion.prototype={constructor:t.Quaternion,get x(){return this._x},set x(e){this._x=e,this.onChangeCallback()},get y(){return this._y},set y(e){this._y=e,this.onChangeCallback()},get z(){return this._z},set z(e){this._z=e,this.onChangeCallback()},get w(){return this._w},set w(e){this._w=e,this.onChangeCallback()},set:function(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this.onChangeCallback(),this},clone:function(){return new this.constructor(this._x,this._y,this._z,this._w)},copy:function(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this.onChangeCallback(),this},setFromEuler:function(e,n){if(!(e instanceof t.Euler))throw new Error("THREE.Quaternion: .setFromEuler() now expects a Euler rotation rather than a Vector3 and order.");var r=Math.cos(e._x/2),a=Math.cos(e._y/2),s=Math.cos(e._z/2),o=Math.sin(e._x/2),l=Math.sin(e._y/2),c=Math.sin(e._z/2),u=e.order;return u==="XYZ"?(this._x=o*a*s+r*l*c,this._y=r*l*s-o*a*c,this._z=r*a*c+o*l*s,this._w=r*a*s-o*l*c):u==="YXZ"?(this._x=o*a*s+r*l*c,this._y=r*l*s-o*a*c,this._z=r*a*c-o*l*s,this._w=r*a*s+o*l*c):u==="ZXY"?(this._x=o*a*s-r*l*c,this._y=r*l*s+o*a*c,this._z=r*a*c+o*l*s,this._w=r*a*s-o*l*c):u==="ZYX"?(this._x=o*a*s-r*l*c,this._y=r*l*s+o*a*c,this._z=r*a*c-o*l*s,this._w=r*a*s+o*l*c):u==="YZX"?(this._x=o*a*s+r*l*c,this._y=r*l*s+o*a*c,this._z=r*a*c-o*l*s,this._w=r*a*s-o*l*c):u==="XZY"&&(this._x=o*a*s-r*l*c,this._y=r*l*s-o*a*c,this._z=r*a*c+o*l*s,this._w=r*a*s+o*l*c),n!==!1&&this.onChangeCallback(),this},setFromAxisAngle:function(e,n){var r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this.onChangeCallback(),this},setFromRotationMatrix:function(e){var n=e.elements,r=n[0],a=n[4],s=n[8],o=n[1],l=n[5],c=n[9],u=n[2],h=n[6],d=n[10],g=r+l+d,m;return g>0?(m=.5/Math.sqrt(g+1),this._w=.25/m,this._x=(h-c)*m,this._y=(s-u)*m,this._z=(o-a)*m):r>l&&r>d?(m=2*Math.sqrt(1+r-l-d),this._w=(h-c)/m,this._x=.25*m,this._y=(a+o)/m,this._z=(s+u)/m):l>d?(m=2*Math.sqrt(1+l-r-d),this._w=(s-u)/m,this._x=(a+o)/m,this._y=.25*m,this._z=(c+h)/m):(m=2*Math.sqrt(1+d-r-l),this._w=(o-a)/m,this._x=(s+u)/m,this._y=(c+h)/m,this._z=.25*m),this.onChangeCallback(),this},setFromUnitVectors:function(){var e,n,r=1e-6;return function(a,s){return e===void 0&&(e=new t.Vector3),n=a.dot(s)+1,n<r?(n=0,Math.abs(a.x)>Math.abs(a.z)?e.set(-a.y,a.x,0):e.set(0,-a.z,a.y)):e.crossVectors(a,s),this._x=e.x,this._y=e.y,this._z=e.z,this._w=n,this.normalize()}}(),inverse:function(){return this.conjugate().normalize()},conjugate:function(){return this._x*=-1,this._y*=-1,this._z*=-1,this.onChangeCallback(),this},dot:function(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w},lengthSq:function(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w},length:function(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)},normalize:function(){var e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this.onChangeCallback(),this},multiply:function(e,n){return n!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,n)):this.multiplyQuaternions(this,e)},premultiply:function(e){return this.multiplyQuaternions(e,this)},multiplyQuaternions:function(e,n){var r=e._x,a=e._y,s=e._z,o=e._w,l=n._x,c=n._y,u=n._z,h=n._w;return this._x=r*h+o*l+a*u-s*c,this._y=a*h+o*c+s*l-r*u,this._z=s*h+o*u+r*c-a*l,this._w=o*h-r*l-a*c-s*u,this.onChangeCallback(),this},slerp:function(e,n){if(n===0)return this;if(n===1)return this.copy(e);var r=this._x,a=this._y,s=this._z,o=this._w,l=o*e._w+r*e._x+a*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=r,this._y=a,this._z=s,this;var c=Math.sqrt(1-l*l);if(Math.abs(c)<.001)return this._w=.5*(o+this._w),this._x=.5*(r+this._x),this._y=.5*(a+this._y),this._z=.5*(s+this._z),this;var u=Math.atan2(c,l),h=Math.sin((1-n)*u)/c,d=Math.sin(n*u)/c;return this._w=o*h+this._w*d,this._x=r*h+this._x*d,this._y=a*h+this._y*d,this._z=s*h+this._z*d,this.onChangeCallback(),this},equals:function(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w},fromArray:function(e,n){return n===void 0&&(n=0),this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this.onChangeCallback(),this},toArray:function(e,n){return e===void 0&&(e=[]),n===void 0&&(n=0),e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e},onChange:function(e){return this.onChangeCallback=e,this},onChangeCallback:function(){}},Object.assign(t.Quaternion,{slerp:function(e,n,r,a){return r.copy(e).slerp(n,a)},slerpFlat:function(e,n,r,a,s,o,l){var c=r[a+0],u=r[a+1],h=r[a+2],d=r[a+3],g=s[o+0],m=s[o+1],p=s[o+2],v=s[o+3];if(d!==v||c!==g||u!==m||h!==p){var x=1-l,_=c*g+u*m+h*p+d*v,b=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){var w=Math.sqrt(y),E=Math.atan2(w,_*b);x=Math.sin(x*E)/w,l=Math.sin(l*E)/w}var M=l*b;if(c=c*x+g*M,u=u*x+m*M,h=h*x+p*M,d=d*x+v*M,x===1-l){var A=1/Math.sqrt(c*c+u*u+h*h+d*d);c*=A,u*=A,h*=A,d*=A}}e[n]=c,e[n+1]=u,e[n+2]=h,e[n+3]=d}}),t.Vector2=function(e,n){this.x=e||0,this.y=n||0},t.Vector2.prototype={constructor:t.Vector2,get width(){return this.x},set width(e){this.x=e},get height(){return this.y},set height(e){this.y=e},set:function(e,n){return this.x=e,this.y=n,this},setScalar:function(e){return this.x=e,this.y=e,this},setX:function(e){return this.x=e,this},setY:function(e){return this.y=e,this},setComponent:function(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}},getComponent:function(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}},clone:function(){return new this.constructor(this.x,this.y)},copy:function(e){return this.x=e.x,this.y=e.y,this},add:function(e,n){return n!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,n)):(this.x+=e.x,this.y+=e.y,this)},addScalar:function(e){return this.x+=e,this.y+=e,this},addVectors:function(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this},addScaledVector:function(e,n){return this.x+=e.x*n,this.y+=e.y*n,this},sub:function(e,n){return n!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,n)):(this.x-=e.x,this.y-=e.y,this)},subScalar:function(e){return this.x-=e,this.y-=e,this},subVectors:function(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this},multiply:function(e){return this.x*=e.x,this.y*=e.y,this},multiplyScalar:function(e){return isFinite(e)?(this.x*=e,this.y*=e):(this.x=0,this.y=0),this},divide:function(e){return this.x/=e.x,this.y/=e.y,this},divideScalar:function(e){return this.multiplyScalar(1/e)},min:function(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this},max:function(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this},clamp:function(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this},clampScalar:function(){var e,n;return function(a,s){return e===void 0&&(e=new t.Vector2,n=new t.Vector2),e.set(a,a),n.set(s,s),this.clamp(e,n)}}(),clampLength:function(e,n){var r=this.length();return this.multiplyScalar(Math.max(e,Math.min(n,r))/r)},floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},roundToZero:function(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this},negate:function(){return this.x=-this.x,this.y=-this.y,this},dot:function(e){return this.x*e.x+this.y*e.y},lengthSq:function(){return this.x*this.x+this.y*this.y},length:function(){return Math.sqrt(this.x*this.x+this.y*this.y)},lengthManhattan:function(){return Math.abs(this.x)+Math.abs(this.y)},normalize:function(){return this.divideScalar(this.length())},angle:function(){var e=Math.atan2(this.y,this.x);return e<0&&(e+=2*Math.PI),e},distanceTo:function(e){return Math.sqrt(this.distanceToSquared(e))},distanceToSquared:function(e){var n=this.x-e.x,r=this.y-e.y;return n*n+r*r},setLength:function(e){return this.multiplyScalar(e/this.length())},lerp:function(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this},lerpVectors:function(e,n,r){return this.subVectors(n,e).multiplyScalar(r).add(e)},equals:function(e){return e.x===this.x&&e.y===this.y},fromArray:function(e,n){return n===void 0&&(n=0),this.x=e[n],this.y=e[n+1],this},toArray:function(e,n){return e===void 0&&(e=[]),n===void 0&&(n=0),e[n]=this.x,e[n+1]=this.y,e},fromAttribute:function(e,n,r){return r===void 0&&(r=0),n=n*e.itemSize+r,this.x=e.array[n],this.y=e.array[n+1],this},rotateAround:function(e,n){var r=Math.cos(n),a=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*r-o*a+e.x,this.y=s*a+o*r+e.y,this}},t.Vector3=function(e,n,r){this.x=e||0,this.y=n||0,this.z=r||0},t.Vector3.prototype={constructor:t.Vector3,set:function(e,n,r){return this.x=e,this.y=n,this.z=r,this},setScalar:function(e){return this.x=e,this.y=e,this.z=e,this},setX:function(e){return this.x=e,this},setY:function(e){return this.y=e,this},setZ:function(e){return this.z=e,this},setComponent:function(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}},getComponent:function(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}},clone:function(){return new this.constructor(this.x,this.y,this.z)},copy:function(e){return this.x=e.x,this.y=e.y,this.z=e.z,this},add:function(e,n){return n!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,n)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)},addScalar:function(e){return this.x+=e,this.y+=e,this.z+=e,this},addVectors:function(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this},addScaledVector:function(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this},sub:function(e,n){return n!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,n)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)},subScalar:function(e){return this.x-=e,this.y-=e,this.z-=e,this},subVectors:function(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this},multiply:function(e,n){return n!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,n)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)},multiplyScalar:function(e){return isFinite(e)?(this.x*=e,this.y*=e,this.z*=e):(this.x=0,this.y=0,this.z=0),this},multiplyVectors:function(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this},applyEuler:function(){var e;return function(r){return r instanceof t.Euler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),e===void 0&&(e=new t.Quaternion),this.applyQuaternion(e.setFromEuler(r))}}(),applyAxisAngle:function(){var e;return function(r,a){return e===void 0&&(e=new t.Quaternion),this.applyQuaternion(e.setFromAxisAngle(r,a))}}(),applyMatrix3:function(e){var n=this.x,r=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*r+s[6]*a,this.y=s[1]*n+s[4]*r+s[7]*a,this.z=s[2]*n+s[5]*r+s[8]*a,this},applyMatrix4:function(e){var n=this.x,r=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*r+s[8]*a+s[12],this.y=s[1]*n+s[5]*r+s[9]*a+s[13],this.z=s[2]*n+s[6]*r+s[10]*a+s[14],this},applyProjection:function(e){var n=this.x,r=this.y,a=this.z,s=e.elements,o=1/(s[3]*n+s[7]*r+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*r+s[8]*a+s[12])*o,this.y=(s[1]*n+s[5]*r+s[9]*a+s[13])*o,this.z=(s[2]*n+s[6]*r+s[10]*a+s[14])*o,this},applyQuaternion:function(e){var n=this.x,r=this.y,a=this.z,s=e.x,o=e.y,l=e.z,c=e.w,u=c*n+o*a-l*r,h=c*r+l*n-s*a,d=c*a+s*r-o*n,g=-s*n-o*r-l*a;return this.x=u*c+g*-s+h*-l-d*-o,this.y=h*c+g*-o+d*-s-u*-l,this.z=d*c+g*-l+u*-o-h*-s,this},project:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.multiplyMatrices(r.projectionMatrix,e.getInverse(r.matrixWorld)),this.applyProjection(e)}}(),unproject:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.multiplyMatrices(r.matrixWorld,e.getInverse(r.projectionMatrix)),this.applyProjection(e)}}(),transformDirection:function(e){var n=this.x,r=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*r+s[8]*a,this.y=s[1]*n+s[5]*r+s[9]*a,this.z=s[2]*n+s[6]*r+s[10]*a,this.normalize()},divide:function(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this},divideScalar:function(e){return this.multiplyScalar(1/e)},min:function(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this},max:function(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this},clamp:function(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this},clampScalar:function(){var e,n;return function(a,s){return e===void 0&&(e=new t.Vector3,n=new t.Vector3),e.set(a,a,a),n.set(s,s,s),this.clamp(e,n)}}(),clampLength:function(e,n){var r=this.length();return this.multiplyScalar(Math.max(e,Math.min(n,r))/r)},floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this},ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this},round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this},roundToZero:function(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this},negate:function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this},dot:function(e){return this.x*e.x+this.y*e.y+this.z*e.z},lengthSq:function(){return this.x*this.x+this.y*this.y+this.z*this.z},length:function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)},lengthManhattan:function(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)},normalize:function(){return this.divideScalar(this.length())},setLength:function(e){return this.multiplyScalar(e/this.length())},lerp:function(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this},lerpVectors:function(e,n,r){return this.subVectors(n,e).multiplyScalar(r).add(e)},cross:function(e,n){if(n!==void 0)return console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,n);var r=this.x,a=this.y,s=this.z;return this.x=a*e.z-s*e.y,this.y=s*e.x-r*e.z,this.z=r*e.y-a*e.x,this},crossVectors:function(e,n){var r=e.x,a=e.y,s=e.z,o=n.x,l=n.y,c=n.z;return this.x=a*c-s*l,this.y=s*o-r*c,this.z=r*l-a*o,this},projectOnVector:function(){var e,n;return function(a){return e===void 0&&(e=new t.Vector3),e.copy(a).normalize(),n=this.dot(e),this.copy(e).multiplyScalar(n)}}(),projectOnPlane:function(){var e;return function(r){return e===void 0&&(e=new t.Vector3),e.copy(this).projectOnVector(r),this.sub(e)}}(),reflect:function(){var e;return function(r){return e===void 0&&(e=new t.Vector3),this.sub(e.copy(r).multiplyScalar(2*this.dot(r)))}}(),angleTo:function(e){var n=this.dot(e)/Math.sqrt(this.lengthSq()*e.lengthSq());return Math.acos(t.Math.clamp(n,-1,1))},distanceTo:function(e){return Math.sqrt(this.distanceToSquared(e))},distanceToSquared:function(e){var n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a},setFromSpherical:function(e){var n=Math.sin(e.phi)*e.radius;return this.x=n*Math.sin(e.theta),this.y=Math.cos(e.phi)*e.radius,this.z=n*Math.cos(e.theta),this},setFromMatrixPosition:function(e){return this.setFromMatrixColumn(e,3)},setFromMatrixScale:function(e){var n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this},setFromMatrixColumn:function(e,n){if(typeof e=="number"){console.warn("THREE.Vector3: setFromMatrixColumn now expects ( matrix, index ).");var r=e;e=n,n=r}return this.fromArray(e.elements,n*4)},equals:function(e){return e.x===this.x&&e.y===this.y&&e.z===this.z},fromArray:function(e,n){return n===void 0&&(n=0),this.x=e[n],this.y=e[n+1],this.z=e[n+2],this},toArray:function(e,n){return e===void 0&&(e=[]),n===void 0&&(n=0),e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e},fromAttribute:function(e,n,r){return r===void 0&&(r=0),n=n*e.itemSize+r,this.x=e.array[n],this.y=e.array[n+1],this.z=e.array[n+2],this}},t.Vector4=function(e,n,r,a){this.x=e||0,this.y=n||0,this.z=r||0,this.w=a!==void 0?a:1},t.Vector4.prototype={constructor:t.Vector4,set:function(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this},setScalar:function(e){return this.x=e,this.y=e,this.z=e,this.w=e,this},setX:function(e){return this.x=e,this},setY:function(e){return this.y=e,this},setZ:function(e){return this.z=e,this},setW:function(e){return this.w=e,this},setComponent:function(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}},getComponent:function(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}},clone:function(){return new this.constructor(this.x,this.y,this.z,this.w)},copy:function(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this},add:function(e,n){return n!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,n)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)},addScalar:function(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this},addVectors:function(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this},addScaledVector:function(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this},sub:function(e,n){return n!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,n)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)},subScalar:function(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this},subVectors:function(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this},multiplyScalar:function(e){return isFinite(e)?(this.x*=e,this.y*=e,this.z*=e,this.w*=e):(this.x=0,this.y=0,this.z=0,this.w=0),this},applyMatrix4:function(e){var n=this.x,r=this.y,a=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*r+o[8]*a+o[12]*s,this.y=o[1]*n+o[5]*r+o[9]*a+o[13]*s,this.z=o[2]*n+o[6]*r+o[10]*a+o[14]*s,this.w=o[3]*n+o[7]*r+o[11]*a+o[15]*s,this},divideScalar:function(e){return this.multiplyScalar(1/e)},setAxisAngleFromQuaternion:function(e){this.w=2*Math.acos(e.w);var n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this},setAxisAngleFromRotationMatrix:function(e){var n,r,a,s,o=.01,l=.1,c=e.elements,u=c[0],h=c[4],d=c[8],g=c[1],m=c[5],p=c[9],v=c[2],x=c[6],_=c[10];if(Math.abs(h-g)<o&&Math.abs(d-v)<o&&Math.abs(p-x)<o){if(Math.abs(h+g)<l&&Math.abs(d+v)<l&&Math.abs(p+x)<l&&Math.abs(u+m+_-3)<l)return this.set(1,0,0,0),this;n=Math.PI;var b=(u+1)/2,y=(m+1)/2,w=(_+1)/2,E=(h+g)/4,M=(d+v)/4,A=(p+x)/4;return b>y&&b>w?b<o?(r=0,a=.707106781,s=.707106781):(r=Math.sqrt(b),a=E/r,s=M/r):y>w?y<o?(r=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),r=E/a,s=A/a):w<o?(r=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),r=M/s,a=A/s),this.set(r,a,s,n),this}var L=Math.sqrt((x-p)*(x-p)+(d-v)*(d-v)+(g-h)*(g-h));return Math.abs(L)<.001&&(L=1),this.x=(x-p)/L,this.y=(d-v)/L,this.z=(g-h)/L,this.w=Math.acos((u+m+_-1)/2),this},min:function(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this},max:function(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this},clamp:function(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this},clampScalar:function(){var e,n;return function(a,s){return e===void 0&&(e=new t.Vector4,n=new t.Vector4),e.set(a,a,a,a),n.set(s,s,s,s),this.clamp(e,n)}}(),floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this},ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this},round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this},roundToZero:function(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this},negate:function(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this},dot:function(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w},lengthSq:function(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w},length:function(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)},lengthManhattan:function(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)},normalize:function(){return this.divideScalar(this.length())},setLength:function(e){return this.multiplyScalar(e/this.length())},lerp:function(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this},lerpVectors:function(e,n,r){return this.subVectors(n,e).multiplyScalar(r).add(e)},equals:function(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w},fromArray:function(e,n){return n===void 0&&(n=0),this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this},toArray:function(e,n){return e===void 0&&(e=[]),n===void 0&&(n=0),e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e},fromAttribute:function(e,n,r){return r===void 0&&(r=0),n=n*e.itemSize+r,this.x=e.array[n],this.y=e.array[n+1],this.z=e.array[n+2],this.w=e.array[n+3],this}},t.Euler=function(e,n,r,a){this._x=e||0,this._y=n||0,this._z=r||0,this._order=a||t.Euler.DefaultOrder},t.Euler.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"],t.Euler.DefaultOrder="XYZ",t.Euler.prototype={constructor:t.Euler,get x(){return this._x},set x(e){this._x=e,this.onChangeCallback()},get y(){return this._y},set y(e){this._y=e,this.onChangeCallback()},get z(){return this._z},set z(e){this._z=e,this.onChangeCallback()},get order(){return this._order},set order(e){this._order=e,this.onChangeCallback()},set:function(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._order=a||this._order,this.onChangeCallback(),this},clone:function(){return new this.constructor(this._x,this._y,this._z,this._order)},copy:function(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this.onChangeCallback(),this},setFromRotationMatrix:function(e,n,r){var a=t.Math.clamp,s=e.elements,o=s[0],l=s[4],c=s[8],u=s[1],h=s[5],d=s[9],g=s[2],m=s[6],p=s[10];return n=n||this._order,n==="XYZ"?(this._y=Math.asin(a(c,-1,1)),Math.abs(c)<.99999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(m,h),this._z=0)):n==="YXZ"?(this._x=Math.asin(-a(d,-1,1)),Math.abs(d)<.99999?(this._y=Math.atan2(c,p),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-g,o),this._z=0)):n==="ZXY"?(this._x=Math.asin(a(m,-1,1)),Math.abs(m)<.99999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(u,o))):n==="ZYX"?(this._y=Math.asin(-a(g,-1,1)),Math.abs(g)<.99999?(this._x=Math.atan2(m,p),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,h))):n==="YZX"?(this._z=Math.asin(a(u,-1,1)),Math.abs(u)<.99999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(c,p))):n==="XZY"?(this._z=Math.asin(-a(l,-1,1)),Math.abs(l)<.99999?(this._x=Math.atan2(m,h),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-d,p),this._y=0)):console.warn("THREE.Euler: .setFromRotationMatrix() given unsupported order: "+n),this._order=n,r!==!1&&this.onChangeCallback(),this},setFromQuaternion:function(){var e;return function(n,r,a){return e===void 0&&(e=new t.Matrix4),e.makeRotationFromQuaternion(n),this.setFromRotationMatrix(e,r,a)}}(),setFromVector3:function(e,n){return this.set(e.x,e.y,e.z,n||this._order)},reorder:function(){var e=new t.Quaternion;return function(n){return e.setFromEuler(this),this.setFromQuaternion(e,n)}}(),equals:function(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order},fromArray:function(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this.onChangeCallback(),this},toArray:function(e,n){return e===void 0&&(e=[]),n===void 0&&(n=0),e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e},toVector3:function(e){return e?e.set(this._x,this._y,this._z):new t.Vector3(this._x,this._y,this._z)},onChange:function(e){return this.onChangeCallback=e,this},onChangeCallback:function(){}},t.Line3=function(e,n){this.start=e!==void 0?e:new t.Vector3,this.end=n!==void 0?n:new t.Vector3},t.Line3.prototype={constructor:t.Line3,set:function(e,n){return this.start.copy(e),this.end.copy(n),this},clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.start.copy(e.start),this.end.copy(e.end),this},center:function(e){var n=e||new t.Vector3;return n.addVectors(this.start,this.end).multiplyScalar(.5)},delta:function(e){var n=e||new t.Vector3;return n.subVectors(this.end,this.start)},distanceSq:function(){return this.start.distanceToSquared(this.end)},distance:function(){return this.start.distanceTo(this.end)},at:function(e,n){var r=n||new t.Vector3;return this.delta(r).multiplyScalar(e).add(this.start)},closestPointToPointParameter:function(){var e=new t.Vector3,n=new t.Vector3;return function(r,a){e.subVectors(r,this.start),n.subVectors(this.end,this.start);var s=n.dot(n),o=n.dot(e),l=o/s;return a&&(l=t.Math.clamp(l,0,1)),l}}(),closestPointToPoint:function(e,n,r){var a=this.closestPointToPointParameter(e,n),s=r||new t.Vector3;return this.delta(s).multiplyScalar(a).add(this.start)},applyMatrix4:function(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this},equals:function(e){return e.start.equals(this.start)&&e.end.equals(this.end)}},t.Box2=function(e,n){this.min=e!==void 0?e:new t.Vector2(1/0,1/0),this.max=n!==void 0?n:new t.Vector2(-1/0,-1/0)},t.Box2.prototype={constructor:t.Box2,set:function(e,n){return this.min.copy(e),this.max.copy(n),this},setFromPoints:function(e){this.makeEmpty();for(var n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this},setFromCenterAndSize:function(){var e=new t.Vector2;return function(n,r){var a=e.copy(r).multiplyScalar(.5);return this.min.copy(n).sub(a),this.max.copy(n).add(a),this}}(),clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.min.copy(e.min),this.max.copy(e.max),this},makeEmpty:function(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this},isEmpty:function(){return this.max.x<this.min.x||this.max.y<this.min.y},center:function(e){var n=e||new t.Vector2;return n.addVectors(this.min,this.max).multiplyScalar(.5)},size:function(e){var n=e||new t.Vector2;return n.subVectors(this.max,this.min)},expandByPoint:function(e){return this.min.min(e),this.max.max(e),this},expandByVector:function(e){return this.min.sub(e),this.max.add(e),this},expandByScalar:function(e){return this.min.addScalar(-e),this.max.addScalar(e),this},containsPoint:function(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y)},containsBox:function(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y},getParameter:function(e,n){var r=n||new t.Vector2;return r.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))},intersectsBox:function(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y)},clampPoint:function(e,n){var r=n||new t.Vector2;return r.copy(e).clamp(this.min,this.max)},distanceToPoint:function(){var e=new t.Vector2;return function(n){var r=e.copy(n).clamp(this.min,this.max);return r.sub(n).length()}}(),intersect:function(e){return this.min.max(e.min),this.max.min(e.max),this},union:function(e){return this.min.min(e.min),this.max.max(e.max),this},translate:function(e){return this.min.add(e),this.max.add(e),this},equals:function(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},t.Box3=function(e,n){this.min=e!==void 0?e:new t.Vector3(1/0,1/0,1/0),this.max=n!==void 0?n:new t.Vector3(-1/0,-1/0,-1/0)},t.Box3.prototype={constructor:t.Box3,set:function(e,n){return this.min.copy(e),this.max.copy(n),this},setFromArray:function(e){for(var n=1/0,r=1/0,a=1/0,s=-1/0,o=-1/0,l=-1/0,c=0,u=e.length;c<u;c+=3){var h=e[c],d=e[c+1],g=e[c+2];h<n&&(n=h),d<r&&(r=d),g<a&&(a=g),h>s&&(s=h),d>o&&(o=d),g>l&&(l=g)}this.min.set(n,r,a),this.max.set(s,o,l)},setFromPoints:function(e){this.makeEmpty();for(var n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this},setFromCenterAndSize:function(){var e=new t.Vector3;return function(n,r){var a=e.copy(r).multiplyScalar(.5);return this.min.copy(n).sub(a),this.max.copy(n).add(a),this}}(),setFromObject:function(){var e=new t.Vector3;return function(n){var r=this;return n.updateMatrixWorld(!0),this.makeEmpty(),n.traverse(function(a){var s=a.geometry;if(s!==void 0){if(s instanceof t.Geometry)for(var o=s.vertices,l=0,c=o.length;l<c;l++)e.copy(o[l]),e.applyMatrix4(a.matrixWorld),r.expandByPoint(e);else if(s instanceof t.BufferGeometry&&s.attributes.position!==void 0)for(var u=s.attributes.position.array,l=0,c=u.length;l<c;l+=3)e.fromArray(u,l),e.applyMatrix4(a.matrixWorld),r.expandByPoint(e)}}),this}}(),clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.min.copy(e.min),this.max.copy(e.max),this},makeEmpty:function(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this},isEmpty:function(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z},center:function(e){var n=e||new t.Vector3;return n.addVectors(this.min,this.max).multiplyScalar(.5)},size:function(e){var n=e||new t.Vector3;return n.subVectors(this.max,this.min)},expandByPoint:function(e){return this.min.min(e),this.max.max(e),this},expandByVector:function(e){return this.min.sub(e),this.max.add(e),this},expandByScalar:function(e){return this.min.addScalar(-e),this.max.addScalar(e),this},containsPoint:function(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)},containsBox:function(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z},getParameter:function(e,n){var r=n||new t.Vector3;return r.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))},intersectsBox:function(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)},intersectsSphere:function(){var e;return function(r){return e===void 0&&(e=new t.Vector3),this.clampPoint(r.center,e),e.distanceToSquared(r.center)<=r.radius*r.radius}}(),intersectsPlane:function(e){var n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=e.constant&&r>=e.constant},clampPoint:function(e,n){var r=n||new t.Vector3;return r.copy(e).clamp(this.min,this.max)},distanceToPoint:function(){var e=new t.Vector3;return function(n){var r=e.copy(n).clamp(this.min,this.max);return r.sub(n).length()}}(),getBoundingSphere:function(){var e=new t.Vector3;return function(n){var r=n||new t.Sphere;return r.center=this.center(),r.radius=this.size(e).length()*.5,r}}(),intersect:function(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this},union:function(e){return this.min.min(e.min),this.max.max(e.max),this},applyMatrix4:function(){var e=[new t.Vector3,new t.Vector3,new t.Vector3,new t.Vector3,new t.Vector3,new t.Vector3,new t.Vector3,new t.Vector3];return function(n){return this.isEmpty()?this:(e[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),e[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),e[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),e[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),e[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),e[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),e[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),e[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(e),this)}}(),translate:function(e){return this.min.add(e),this.max.add(e),this},equals:function(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},t.Matrix3=function(){this.elements=new Float32Array([1,0,0,0,1,0,0,0,1]),arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")},t.Matrix3.prototype={constructor:t.Matrix3,set:function(e,n,r,a,s,o,l,c,u){var h=this.elements;return h[0]=e,h[1]=a,h[2]=l,h[3]=n,h[4]=s,h[5]=c,h[6]=r,h[7]=o,h[8]=u,this},identity:function(){return this.set(1,0,0,0,1,0,0,0,1),this},clone:function(){return new this.constructor().fromArray(this.elements)},copy:function(e){var n=e.elements;return this.set(n[0],n[3],n[6],n[1],n[4],n[7],n[2],n[5],n[8]),this},setFromMatrix4:function(e){var n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this},applyToVector3Array:function(){var e;return function(n,r,a){e===void 0&&(e=new t.Vector3),r===void 0&&(r=0),a===void 0&&(a=n.length);for(var s=0,o=r;s<a;s+=3,o+=3)e.fromArray(n,o),e.applyMatrix3(this),e.toArray(n,o);return n}}(),applyToBuffer:function(){var e;return function(r,a,s){e===void 0&&(e=new t.Vector3),a===void 0&&(a=0),s===void 0&&(s=r.length/r.itemSize);for(var o=0,l=a;o<s;o++,l++)e.x=r.getX(l),e.y=r.getY(l),e.z=r.getZ(l),e.applyMatrix3(this),r.setXYZ(e.x,e.y,e.z);return r}}(),multiplyScalar:function(e){var n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this},determinant:function(){var e=this.elements,n=e[0],r=e[1],a=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],h=e[8];return n*o*h-n*l*u-r*s*h+r*l*c+a*s*u-a*o*c},getInverse:function(e,n){e instanceof t.Matrix4&&console.error("THREE.Matrix3.getInverse no longer takes a Matrix4 argument.");var r=e.elements,a=this.elements,s=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],g=r[7],m=r[8],p=m*u-h*g,v=h*d-m*c,x=g*c-u*d,_=s*p+o*v+l*x;if(_===0){var b="THREE.Matrix3.getInverse(): can't invert matrix, determinant is 0";if(n)throw new Error(b);return console.warn(b),this.identity()}var y=1/_;return a[0]=p*y,a[1]=(l*g-m*o)*y,a[2]=(h*o-l*u)*y,a[3]=v*y,a[4]=(m*s-l*d)*y,a[5]=(l*c-h*s)*y,a[6]=x*y,a[7]=(o*d-g*s)*y,a[8]=(u*s-o*c)*y,this},transpose:function(){var e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this},flattenToArrayOffset:function(e,n){return console.warn("THREE.Matrix3: .flattenToArrayOffset is deprecated - just use .toArray instead."),this.toArray(e,n)},getNormalMatrix:function(e){return this.setFromMatrix4(e).getInverse(this).transpose()},transposeIntoArray:function(e){var n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this},fromArray:function(e){return this.elements.set(e),this},toArray:function(e,n){e===void 0&&(e=[]),n===void 0&&(n=0);var r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}},t.Matrix4=function(){this.elements=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")},t.Matrix4.prototype={constructor:t.Matrix4,set:function(e,n,r,a,s,o,l,c,u,h,d,g,m,p,v,x){var _=this.elements;return _[0]=e,_[4]=n,_[8]=r,_[12]=a,_[1]=s,_[5]=o,_[9]=l,_[13]=c,_[2]=u,_[6]=h,_[10]=d,_[14]=g,_[3]=m,_[7]=p,_[11]=v,_[15]=x,this},identity:function(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this},clone:function(){return new t.Matrix4().fromArray(this.elements)},copy:function(e){return this.elements.set(e.elements),this},copyPosition:function(e){var n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this},extractBasis:function(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this},makeBasis:function(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this},extractRotation:function(){var e;return function(n){e===void 0&&(e=new t.Vector3);var r=this.elements,a=n.elements,s=1/e.setFromMatrixColumn(n,0).length(),o=1/e.setFromMatrixColumn(n,1).length(),l=1/e.setFromMatrixColumn(n,2).length();return r[0]=a[0]*s,r[1]=a[1]*s,r[2]=a[2]*s,r[4]=a[4]*o,r[5]=a[5]*o,r[6]=a[6]*o,r[8]=a[8]*l,r[9]=a[9]*l,r[10]=a[10]*l,this}}(),makeRotationFromEuler:function(e){e instanceof t.Euler||console.error("THREE.Matrix: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");var n=this.elements,r=e.x,a=e.y,s=e.z,o=Math.cos(r),l=Math.sin(r),c=Math.cos(a),u=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){var g=o*h,m=o*d,p=l*h,v=l*d;n[0]=c*h,n[4]=-c*d,n[8]=u,n[1]=m+p*u,n[5]=g-v*u,n[9]=-l*c,n[2]=v-g*u,n[6]=p+m*u,n[10]=o*c}else if(e.order==="YXZ"){var x=c*h,_=c*d,b=u*h,y=u*d;n[0]=x+y*l,n[4]=b*l-_,n[8]=o*u,n[1]=o*d,n[5]=o*h,n[9]=-l,n[2]=_*l-b,n[6]=y+x*l,n[10]=o*c}else if(e.order==="ZXY"){var x=c*h,_=c*d,b=u*h,y=u*d;n[0]=x-y*l,n[4]=-o*d,n[8]=b+_*l,n[1]=_+b*l,n[5]=o*h,n[9]=y-x*l,n[2]=-o*u,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){var g=o*h,m=o*d,p=l*h,v=l*d;n[0]=c*h,n[4]=p*u-m,n[8]=g*u+v,n[1]=c*d,n[5]=v*u+g,n[9]=m*u-p,n[2]=-u,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){var w=o*c,E=o*u,M=l*c,A=l*u;n[0]=c*h,n[4]=A-w*d,n[8]=M*d+E,n[1]=d,n[5]=o*h,n[9]=-l*h,n[2]=-u*h,n[6]=E*d+M,n[10]=w-A*d}else if(e.order==="XZY"){var w=o*c,E=o*u,M=l*c,A=l*u;n[0]=c*h,n[4]=-d,n[8]=u*h,n[1]=w*d+A,n[5]=o*h,n[9]=E*d-M,n[2]=M*d-E,n[6]=l*h,n[10]=A*d+w}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this},makeRotationFromQuaternion:function(e){var n=this.elements,r=e.x,a=e.y,s=e.z,o=e.w,l=r+r,c=a+a,u=s+s,h=r*l,d=r*c,g=r*u,m=a*c,p=a*u,v=s*u,x=o*l,_=o*c,b=o*u;return n[0]=1-(m+v),n[4]=d-b,n[8]=g+_,n[1]=d+b,n[5]=1-(h+v),n[9]=p-x,n[2]=g-_,n[6]=p+x,n[10]=1-(h+m),n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this},lookAt:function(){var e,n,r;return function(a,s,o){e===void 0&&(e=new t.Vector3,n=new t.Vector3,r=new t.Vector3);var l=this.elements;return r.subVectors(a,s).normalize(),r.lengthSq()===0&&(r.z=1),e.crossVectors(o,r).normalize(),e.lengthSq()===0&&(r.z+=1e-4,e.crossVectors(o,r).normalize()),n.crossVectors(r,e),l[0]=e.x,l[4]=n.x,l[8]=r.x,l[1]=e.y,l[5]=n.y,l[9]=r.y,l[2]=e.z,l[6]=n.z,l[10]=r.z,this}}(),multiply:function(e,n){return n!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,n)):this.multiplyMatrices(this,e)},premultiply:function(e){return this.multiplyMatrices(e,this)},multiplyMatrices:function(e,n){var r=e.elements,a=n.elements,s=this.elements,o=r[0],l=r[4],c=r[8],u=r[12],h=r[1],d=r[5],g=r[9],m=r[13],p=r[2],v=r[6],x=r[10],_=r[14],b=r[3],y=r[7],w=r[11],E=r[15],M=a[0],A=a[4],L=a[8],I=a[12],N=a[1],P=a[5],U=a[9],k=a[13],V=a[2],j=a[6],R=a[10],q=a[14],X=a[3],H=a[7],Y=a[11],K=a[15];return s[0]=o*M+l*N+c*V+u*X,s[4]=o*A+l*P+c*j+u*H,s[8]=o*L+l*U+c*R+u*Y,s[12]=o*I+l*k+c*q+u*K,s[1]=h*M+d*N+g*V+m*X,s[5]=h*A+d*P+g*j+m*H,s[9]=h*L+d*U+g*R+m*Y,s[13]=h*I+d*k+g*q+m*K,s[2]=p*M+v*N+x*V+_*X,s[6]=p*A+v*P+x*j+_*H,s[10]=p*L+v*U+x*R+_*Y,s[14]=p*I+v*k+x*q+_*K,s[3]=b*M+y*N+w*V+E*X,s[7]=b*A+y*P+w*j+E*H,s[11]=b*L+y*U+w*R+E*Y,s[15]=b*I+y*k+w*q+E*K,this},multiplyToArray:function(e,n,r){var a=this.elements;return this.multiplyMatrices(e,n),r[0]=a[0],r[1]=a[1],r[2]=a[2],r[3]=a[3],r[4]=a[4],r[5]=a[5],r[6]=a[6],r[7]=a[7],r[8]=a[8],r[9]=a[9],r[10]=a[10],r[11]=a[11],r[12]=a[12],r[13]=a[13],r[14]=a[14],r[15]=a[15],this},multiplyScalar:function(e){var n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this},applyToVector3Array:function(){var e;return function(n,r,a){e===void 0&&(e=new t.Vector3),r===void 0&&(r=0),a===void 0&&(a=n.length);for(var s=0,o=r;s<a;s+=3,o+=3)e.fromArray(n,o),e.applyMatrix4(this),e.toArray(n,o);return n}}(),applyToBuffer:function(){var e;return function(r,a,s){e===void 0&&(e=new t.Vector3),a===void 0&&(a=0),s===void 0&&(s=r.length/r.itemSize);for(var o=0,l=a;o<s;o++,l++)e.x=r.getX(l),e.y=r.getY(l),e.z=r.getZ(l),e.applyMatrix4(this),r.setXYZ(e.x,e.y,e.z);return r}}(),determinant:function(){var e=this.elements,n=e[0],r=e[4],a=e[8],s=e[12],o=e[1],l=e[5],c=e[9],u=e[13],h=e[2],d=e[6],g=e[10],m=e[14],p=e[3],v=e[7],x=e[11],_=e[15];return p*(+s*c*d-a*u*d-s*l*g+r*u*g+a*l*m-r*c*m)+v*(+n*c*m-n*u*g+s*o*g-a*o*m+a*u*h-s*c*h)+x*(+n*u*d-n*l*m-s*o*d+r*o*m+s*l*h-r*u*h)+_*(-a*l*h-n*c*d+n*l*g+a*o*d-r*o*g+r*c*h)},transpose:function(){var e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this},flattenToArrayOffset:function(e,n){return console.warn("THREE.Matrix3: .flattenToArrayOffset is deprecated - just use .toArray instead."),this.toArray(e,n)},getPosition:function(){var e;return function(){return e===void 0&&(e=new t.Vector3),console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),e.setFromMatrixColumn(this,3)}}(),setPosition:function(e){var n=this.elements;return n[12]=e.x,n[13]=e.y,n[14]=e.z,this},getInverse:function(e,n){var r=this.elements,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],d=a[6],g=a[7],m=a[8],p=a[9],v=a[10],x=a[11],_=a[12],b=a[13],y=a[14],w=a[15],E=p*y*g-b*v*g+b*d*x-h*y*x-p*d*w+h*v*w,M=_*v*g-m*y*g-_*d*x+u*y*x+m*d*w-u*v*w,A=m*b*g-_*p*g+_*h*x-u*b*x-m*h*w+u*p*w,L=_*p*d-m*b*d-_*h*v+u*b*v+m*h*y-u*p*y,I=s*E+o*M+l*A+c*L;if(I===0){var N="THREE.Matrix4.getInverse(): can't invert matrix, determinant is 0";if(n)throw new Error(N);return console.warn(N),this.identity()}var P=1/I;return r[0]=E*P,r[1]=(b*v*c-p*y*c-b*l*x+o*y*x+p*l*w-o*v*w)*P,r[2]=(h*y*c-b*d*c+b*l*g-o*y*g-h*l*w+o*d*w)*P,r[3]=(p*d*c-h*v*c-p*l*g+o*v*g+h*l*x-o*d*x)*P,r[4]=M*P,r[5]=(m*y*c-_*v*c+_*l*x-s*y*x-m*l*w+s*v*w)*P,r[6]=(_*d*c-u*y*c-_*l*g+s*y*g+u*l*w-s*d*w)*P,r[7]=(u*v*c-m*d*c+m*l*g-s*v*g-u*l*x+s*d*x)*P,r[8]=A*P,r[9]=(_*p*c-m*b*c-_*o*x+s*b*x+m*o*w-s*p*w)*P,r[10]=(u*b*c-_*h*c+_*o*g-s*b*g-u*o*w+s*h*w)*P,r[11]=(m*h*c-u*p*c-m*o*g+s*p*g+u*o*x-s*h*x)*P,r[12]=L*P,r[13]=(m*b*l-_*p*l+_*o*v-s*b*v-m*o*y+s*p*y)*P,r[14]=(_*h*l-u*b*l-_*o*d+s*b*d+u*o*y-s*h*y)*P,r[15]=(u*p*l-m*h*l+m*o*d-s*p*d-u*o*v+s*h*v)*P,this},scale:function(e){var n=this.elements,r=e.x,a=e.y,s=e.z;return n[0]*=r,n[4]*=a,n[8]*=s,n[1]*=r,n[5]*=a,n[9]*=s,n[2]*=r,n[6]*=a,n[10]*=s,n[3]*=r,n[7]*=a,n[11]*=s,this},getMaxScaleOnAxis:function(){var e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))},makeTranslation:function(e,n,r){return this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this},makeRotationX:function(e){var n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this},makeRotationY:function(e){var n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this},makeRotationZ:function(e){var n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this},makeRotationAxis:function(e,n){var r=Math.cos(n),a=Math.sin(n),s=1-r,o=e.x,l=e.y,c=e.z,u=s*o,h=s*l;return this.set(u*o+r,u*l-a*c,u*c+a*l,0,u*l+a*c,h*l+r,h*c-a*o,0,u*c-a*l,h*c+a*o,s*c*c+r,0,0,0,0,1),this},makeScale:function(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this},compose:function(e,n,r){return this.makeRotationFromQuaternion(n),this.scale(r),this.setPosition(e),this},decompose:function(){var e,n;return function(r,a,s){e===void 0&&(e=new t.Vector3,n=new t.Matrix4);var o=this.elements,l=e.set(o[0],o[1],o[2]).length(),c=e.set(o[4],o[5],o[6]).length(),u=e.set(o[8],o[9],o[10]).length(),h=this.determinant();h<0&&(l=-l),r.x=o[12],r.y=o[13],r.z=o[14],n.elements.set(this.elements);var d=1/l,g=1/c,m=1/u;return n.elements[0]*=d,n.elements[1]*=d,n.elements[2]*=d,n.elements[4]*=g,n.elements[5]*=g,n.elements[6]*=g,n.elements[8]*=m,n.elements[9]*=m,n.elements[10]*=m,a.setFromRotationMatrix(n),s.x=l,s.y=c,s.z=u,this}}(),makeFrustum:function(e,n,r,a,s,o){var l=this.elements,c=2*s/(n-e),u=2*s/(a-r),h=(n+e)/(n-e),d=(a+r)/(a-r),g=-(o+s)/(o-s),m=-2*o*s/(o-s);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this},makePerspective:function(e,n,r,a){var s=r*Math.tan(t.Math.DEG2RAD*e*.5),o=-s,l=o*n,c=s*n;return this.makeFrustum(l,c,o,s,r,a)},makeOrthographic:function(e,n,r,a,s,o){var l=this.elements,c=1/(n-e),u=1/(r-a),h=1/(o-s),d=(n+e)*c,g=(r+a)*u,m=(o+s)*h;return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=-2*h,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this},equals:function(e){for(var n=this.elements,r=e.elements,a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0},fromArray:function(e){return this.elements.set(e),this},toArray:function(e,n){e===void 0&&(e=[]),n===void 0&&(n=0);var r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}},t.Ray=function(e,n){this.origin=e!==void 0?e:new t.Vector3,this.direction=n!==void 0?n:new t.Vector3},t.Ray.prototype={constructor:t.Ray,set:function(e,n){return this.origin.copy(e),this.direction.copy(n),this},clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this},at:function(e,n){var r=n||new t.Vector3;return r.copy(this.direction).multiplyScalar(e).add(this.origin)},lookAt:function(e){return this.direction.copy(e).sub(this.origin).normalize(),this},recast:function(){var e=new t.Vector3;return function(n){return this.origin.copy(this.at(n,e)),this}}(),closestPointToPoint:function(e,n){var r=n||new t.Vector3;r.subVectors(e,this.origin);var a=r.dot(this.direction);return a<0?r.copy(this.origin):r.copy(this.direction).multiplyScalar(a).add(this.origin)},distanceToPoint:function(e){return Math.sqrt(this.distanceSqToPoint(e))},distanceSqToPoint:function(){var e=new t.Vector3;return function(n){var r=e.subVectors(n,this.origin).dot(this.direction);return r<0?this.origin.distanceToSquared(n):(e.copy(this.direction).multiplyScalar(r).add(this.origin),e.distanceToSquared(n))}}(),distanceSqToSegment:function(){var e=new t.Vector3,n=new t.Vector3,r=new t.Vector3;return function(a,s,o,l){e.copy(a).add(s).multiplyScalar(.5),n.copy(s).sub(a).normalize(),r.copy(this.origin).sub(e);var c=a.distanceTo(s)*.5,u=-this.direction.dot(n),h=r.dot(this.direction),d=-r.dot(n),g=r.lengthSq(),m=Math.abs(1-u*u),p,v,x,_;if(m>0)if(p=u*d-h,v=u*h-d,_=c*m,p>=0)if(v>=-_)if(v<=_){var b=1/m;p*=b,v*=b,x=p*(p+u*v+2*h)+v*(u*p+v+2*d)+g}else v=c,p=Math.max(0,-(u*v+h)),x=-p*p+v*(v+2*d)+g;else v=-c,p=Math.max(0,-(u*v+h)),x=-p*p+v*(v+2*d)+g;else v<=-_?(p=Math.max(0,-(-u*c+h)),v=p>0?-c:Math.min(Math.max(-c,-d),c),x=-p*p+v*(v+2*d)+g):v<=_?(p=0,v=Math.min(Math.max(-c,-d),c),x=v*(v+2*d)+g):(p=Math.max(0,-(u*c+h)),v=p>0?c:Math.min(Math.max(-c,-d),c),x=-p*p+v*(v+2*d)+g);else v=u>0?-c:c,p=Math.max(0,-(u*v+h)),x=-p*p+v*(v+2*d)+g;return o&&o.copy(this.direction).multiplyScalar(p).add(this.origin),l&&l.copy(n).multiplyScalar(v).add(e),x}}(),intersectSphere:function(){var e=new t.Vector3;return function(n,r){e.subVectors(n.center,this.origin);var a=e.dot(this.direction),s=e.dot(e)-a*a,o=n.radius*n.radius;if(s>o)return null;var l=Math.sqrt(o-s),c=a-l,u=a+l;return c<0&&u<0?null:c<0?this.at(u,r):this.at(c,r)}}(),intersectsSphere:function(e){return this.distanceToPoint(e.center)<=e.radius},distanceToPlane:function(e){var n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;var r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null},intersectPlane:function(e,n){var r=this.distanceToPlane(e);return r===null?null:this.at(r,n)},intersectsPlane:function(e){var n=e.distanceToPoint(this.origin);if(n===0)return!0;var r=e.normal.dot(this.direction);return r*n<0},intersectBox:function(e,n){var r,a,s,o,l,c,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,g=this.origin;return u>=0?(r=(e.min.x-g.x)*u,a=(e.max.x-g.x)*u):(r=(e.max.x-g.x)*u,a=(e.min.x-g.x)*u),h>=0?(s=(e.min.y-g.y)*h,o=(e.max.y-g.y)*h):(s=(e.max.y-g.y)*h,o=(e.min.y-g.y)*h),r>o||s>a||((s>r||r!==r)&&(r=s),(o<a||a!==a)&&(a=o),d>=0?(l=(e.min.z-g.z)*d,c=(e.max.z-g.z)*d):(l=(e.max.z-g.z)*d,c=(e.min.z-g.z)*d),r>c||l>a)||((l>r||r!==r)&&(r=l),(c<a||a!==a)&&(a=c),a<0)?null:this.at(r>=0?r:a,n)},intersectsBox:function(){var e=new t.Vector3;return function(n){return this.intersectBox(n,e)!==null}}(),intersectTriangle:function(){var e=new t.Vector3,n=new t.Vector3,r=new t.Vector3,a=new t.Vector3;return function(s,o,l,c,u){n.subVectors(o,s),r.subVectors(l,s),a.crossVectors(n,r);var h=this.direction.dot(a),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;e.subVectors(this.origin,s);var g=d*this.direction.dot(r.crossVectors(e,r));if(g<0)return null;var m=d*this.direction.dot(n.cross(e));if(m<0||g+m>h)return null;var p=-d*e.dot(a);return p<0?null:this.at(p/h,u)}}(),applyMatrix4:function(e){return this.direction.add(this.origin).applyMatrix4(e),this.origin.applyMatrix4(e),this.direction.sub(this.origin),this.direction.normalize(),this},equals:function(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}},t.Sphere=function(e,n){this.center=e!==void 0?e:new t.Vector3,this.radius=n!==void 0?n:0},t.Sphere.prototype={constructor:t.Sphere,set:function(e,n){return this.center.copy(e),this.radius=n,this},setFromPoints:function(){var e=new t.Box3;return function(n,r){var a=this.center;r!==void 0?a.copy(r):e.setFromPoints(n).center(a);for(var s=0,o=0,l=n.length;o<l;o++)s=Math.max(s,a.distanceToSquared(n[o]));return this.radius=Math.sqrt(s),this}}(),clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.center.copy(e.center),this.radius=e.radius,this},empty:function(){return this.radius<=0},containsPoint:function(e){return e.distanceToSquared(this.center)<=this.radius*this.radius},distanceToPoint:function(e){return e.distanceTo(this.center)-this.radius},intersectsSphere:function(e){var n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n},intersectsBox:function(e){return e.intersectsSphere(this)},intersectsPlane:function(e){return Math.abs(this.center.dot(e.normal)-e.constant)<=this.radius},clampPoint:function(e,n){var r=this.center.distanceToSquared(e),a=n||new t.Vector3;return a.copy(e),r>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a},getBoundingBox:function(e){var n=e||new t.Box3;return n.set(this.center,this.center),n.expandByScalar(this.radius),n},applyMatrix4:function(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this},translate:function(e){return this.center.add(e),this},equals:function(e){return e.center.equals(this.center)&&e.radius===this.radius}},t.Frustum=function(e,n,r,a,s,o){this.planes=[e!==void 0?e:new t.Plane,n!==void 0?n:new t.Plane,r!==void 0?r:new t.Plane,a!==void 0?a:new t.Plane,s!==void 0?s:new t.Plane,o!==void 0?o:new t.Plane]},t.Frustum.prototype={constructor:t.Frustum,set:function(e,n,r,a,s,o){var l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(r),l[3].copy(a),l[4].copy(s),l[5].copy(o),this},clone:function(){return new this.constructor().copy(this)},copy:function(e){for(var n=this.planes,r=0;r<6;r++)n[r].copy(e.planes[r]);return this},setFromMatrix:function(e){var n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],g=r[8],m=r[9],p=r[10],v=r[11],x=r[12],_=r[13],b=r[14],y=r[15];return n[0].setComponents(l-a,d-c,v-g,y-x).normalize(),n[1].setComponents(l+a,d+c,v+g,y+x).normalize(),n[2].setComponents(l+s,d+u,v+m,y+_).normalize(),n[3].setComponents(l-s,d-u,v-m,y-_).normalize(),n[4].setComponents(l-o,d-h,v-p,y-b).normalize(),n[5].setComponents(l+o,d+h,v+p,y+b).normalize(),this},intersectsObject:function(){var e=new t.Sphere;return function(n){var r=n.geometry;return r.boundingSphere===null&&r.computeBoundingSphere(),e.copy(r.boundingSphere).applyMatrix4(n.matrixWorld),this.intersectsSphere(e)}}(),intersectsSprite:function(){var e=new t.Sphere;return function(n){return e.center.set(0,0,0),e.radius=.7071067811865476,e.applyMatrix4(n.matrixWorld),this.intersectsSphere(e)}}(),intersectsSphere:function(e){for(var n=this.planes,r=e.center,a=-e.radius,s=0;s<6;s++){var o=n[s].distanceToPoint(r);if(o<a)return!1}return!0},intersectsBox:function(){var e=new t.Vector3,n=new t.Vector3;return function(r){for(var a=this.planes,s=0;s<6;s++){var o=a[s];e.x=o.normal.x>0?r.min.x:r.max.x,n.x=o.normal.x>0?r.max.x:r.min.x,e.y=o.normal.y>0?r.min.y:r.max.y,n.y=o.normal.y>0?r.max.y:r.min.y,e.z=o.normal.z>0?r.min.z:r.max.z,n.z=o.normal.z>0?r.max.z:r.min.z;var l=o.distanceToPoint(e),c=o.distanceToPoint(n);if(l<0&&c<0)return!1}return!0}}(),containsPoint:function(e){for(var n=this.planes,r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}},t.Plane=function(e,n){this.normal=e!==void 0?e:new t.Vector3(1,0,0),this.constant=n!==void 0?n:0},t.Plane.prototype={constructor:t.Plane,set:function(e,n){return this.normal.copy(e),this.constant=n,this},setComponents:function(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this},setFromNormalAndCoplanarPoint:function(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this},setFromCoplanarPoints:function(){var e=new t.Vector3,n=new t.Vector3;return function(r,a,s){var o=e.subVectors(s,a).cross(n.subVectors(r,a)).normalize();return this.setFromNormalAndCoplanarPoint(o,r),this}}(),clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.normal.copy(e.normal),this.constant=e.constant,this},normalize:function(){var e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this},negate:function(){return this.constant*=-1,this.normal.negate(),this},distanceToPoint:function(e){return this.normal.dot(e)+this.constant},distanceToSphere:function(e){return this.distanceToPoint(e.center)-e.radius},projectPoint:function(e,n){return this.orthoPoint(e,n).sub(e).negate()},orthoPoint:function(e,n){var r=this.distanceToPoint(e),a=n||new t.Vector3;return a.copy(this.normal).multiplyScalar(r)},intersectLine:function(){var e=new t.Vector3;return function(n,r){var a=r||new t.Vector3,s=n.delta(e),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):void 0;var l=-(n.start.dot(this.normal)+this.constant)/o;if(!(l<0||l>1))return a.copy(s).multiplyScalar(l).add(n.start)}}(),intersectsLine:function(e){var n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0},intersectsBox:function(e){return e.intersectsPlane(this)},intersectsSphere:function(e){return e.intersectsPlane(this)},coplanarPoint:function(e){var n=e||new t.Vector3;return n.copy(this.normal).multiplyScalar(-this.constant)},applyMatrix4:function(){var e=new t.Vector3,n=new t.Matrix3;return function(r,a){var s=this.coplanarPoint(e).applyMatrix4(r),o=a||n.getNormalMatrix(r),l=this.normal.applyMatrix3(o).normalize();return this.constant=-s.dot(l),this}}(),translate:function(e){return this.constant=this.constant-e.dot(this.normal),this},equals:function(e){return e.normal.equals(this.normal)&&e.constant===this.constant}},t.Spherical=function(e,n,r){return this.radius=e!==void 0?e:1,this.phi=n!==void 0?n:0,this.theta=r!==void 0?r:0,this},t.Spherical.prototype={constructor:t.Spherical,set:function(e,n,r){return this.radius=e,this.phi=n,this.theta=r,this},clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.radius.copy(e.radius),this.phi.copy(e.phi),this.theta.copy(e.theta),this},makeSafe:function(){var e=1e-6;return this.phi=Math.max(e,Math.min(Math.PI-e,this.phi)),this},setFromVector3:function(e){return this.radius=e.length(),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e.x,e.z),this.phi=Math.acos(t.Math.clamp(e.y/this.radius,-1,1))),this}},t.Math={DEG2RAD:Math.PI/180,RAD2DEG:180/Math.PI,generateUUID:function(){var e="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split(""),n=new Array(36),r=0,a;return function(){for(var s=0;s<36;s++)s===8||s===13||s===18||s===23?n[s]="-":s===14?n[s]="4":(r<=2&&(r=33554432+Math.random()*16777216|0),a=r&15,r=r>>4,n[s]=e[s===19?a&3|8:a]);return n.join("")}}(),clamp:function(e,n,r){return Math.max(n,Math.min(r,e))},euclideanModulo:function(e,n){return(e%n+n)%n},mapLinear:function(e,n,r,a,s){return a+(e-n)*(s-a)/(r-n)},smoothstep:function(e,n,r){return e<=n?0:e>=r?1:(e=(e-n)/(r-n),e*e*(3-2*e))},smootherstep:function(e,n,r){return e<=n?0:e>=r?1:(e=(e-n)/(r-n),e*e*e*(e*(e*6-15)+10))},random16:function(){return console.warn("THREE.Math.random16() has been deprecated. Use Math.random() instead."),Math.random()},randInt:function(e,n){return e+Math.floor(Math.random()*(n-e+1))},randFloat:function(e,n){return e+Math.random()*(n-e)},randFloatSpread:function(e){return e*(.5-Math.random())},degToRad:function(e){return e*t.Math.DEG2RAD},radToDeg:function(e){return e*t.Math.RAD2DEG},isPowerOfTwo:function(e){return(e&e-1)===0&&e!==0},nearestPowerOfTwo:function(e){return Math.pow(2,Math.round(Math.log(e)/Math.LN2))},nextPowerOfTwo:function(e){return e--,e|=e>>1,e|=e>>2,e|=e>>4,e|=e>>8,e|=e>>16,e++,e}},t.Spline=function(e){this.points=e;var n=[],r={x:0,y:0,z:0},a,s,o,l,c,u,h,d,g;this.initFromArray=function(p){this.points=[];for(var v=0;v<p.length;v++)this.points[v]={x:p[v][0],y:p[v][1],z:p[v][2]}},this.getPoint=function(p){return a=(this.points.length-1)*p,s=Math.floor(a),o=a-s,n[0]=s===0?s:s-1,n[1]=s,n[2]=s>this.points.length-2?this.points.length-1:s+1,n[3]=s>this.points.length-3?this.points.length-1:s+2,u=this.points[n[0]],h=this.points[n[1]],d=this.points[n[2]],g=this.points[n[3]],l=o*o,c=o*l,r.x=m(u.x,h.x,d.x,g.x,o,l,c),r.y=m(u.y,h.y,d.y,g.y,o,l,c),r.z=m(u.z,h.z,d.z,g.z,o,l,c),r},this.getControlPointsArray=function(){var p,v,x=this.points.length,_=[];for(p=0;p<x;p++)v=this.points[p],_[p]=[v.x,v.y,v.z];return _},this.getLength=function(p){var v,x,_,b,y=0,w=0,E=0,M=new t.Vector3,A=new t.Vector3,L=[],I=0;for(L[0]=0,p||(p=100),_=this.points.length*p,M.copy(this.points[0]),v=1;v<_;v++)x=v/_,b=this.getPoint(x),A.copy(b),I+=A.distanceTo(M),M.copy(b),y=(this.points.length-1)*x,w=Math.floor(y),w!==E&&(L[w]=I,E=w);return L[L.length]=I,{chunks:L,total:I}},this.reparametrizeByArcLength=function(p){var v,x,_,b,y,w,E,M,A=[],L=new t.Vector3,I=this.getLength();for(A.push(L.copy(this.points[0]).clone()),v=1;v<this.points.length;v++){for(w=I.chunks[v]-I.chunks[v-1],E=Math.ceil(p*w/I.total),b=(v-1)/(this.points.length-1),y=v/(this.points.length-1),x=1;x<E-1;x++)_=b+x*(1/E)*(y-b),M=this.getPoint(_),A.push(L.copy(M).clone());A.push(L.copy(this.points[v]).clone())}this.points=A};function m(p,v,x,_,b,y,w){var E=(x-p)*.5,M=(_-v)*.5;return(2*(v-x)+E+M)*w+(-3*(v-x)-2*E-M)*y+E*b+v}},t.Triangle=function(e,n,r){this.a=e!==void 0?e:new t.Vector3,this.b=n!==void 0?n:new t.Vector3,this.c=r!==void 0?r:new t.Vector3},t.Triangle.normal=function(){var e=new t.Vector3;return function(n,r,a,s){var o=s||new t.Vector3;o.subVectors(a,r),e.subVectors(n,r),o.cross(e);var l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}}(),t.Triangle.barycoordFromPoint=function(){var e=new t.Vector3,n=new t.Vector3,r=new t.Vector3;return function(a,s,o,l,c){e.subVectors(l,s),n.subVectors(o,s),r.subVectors(a,s);var u=e.dot(e),h=e.dot(n),d=e.dot(r),g=n.dot(n),m=n.dot(r),p=u*g-h*h,v=c||new t.Vector3;if(p===0)return v.set(-2,-1,-1);var x=1/p,_=(g*d-h*m)*x,b=(u*m-h*d)*x;return v.set(1-_-b,b,_)}}(),t.Triangle.containsPoint=function(){var e=new t.Vector3;return function(n,r,a,s){var o=t.Triangle.barycoordFromPoint(n,r,a,s,e);return o.x>=0&&o.y>=0&&o.x+o.y<=1}}(),t.Triangle.prototype={constructor:t.Triangle,set:function(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this},setFromPointsAndIndices:function(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this},clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this},area:function(){var e=new t.Vector3,n=new t.Vector3;return function(){return e.subVectors(this.c,this.b),n.subVectors(this.a,this.b),e.cross(n).length()*.5}}(),midpoint:function(e){var n=e||new t.Vector3;return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)},normal:function(e){return t.Triangle.normal(this.a,this.b,this.c,e)},plane:function(e){var n=e||new t.Plane;return n.setFromCoplanarPoints(this.a,this.b,this.c)},barycoordFromPoint:function(e,n){return t.Triangle.barycoordFromPoint(e,this.a,this.b,this.c,n)},containsPoint:function(e){return t.Triangle.containsPoint(e,this.a,this.b,this.c)},closestPointToPoint:function(){var e,n,r,a;return function(o,l){e===void 0&&(e=new t.Plane,n=[new t.Line3,new t.Line3,new t.Line3],r=new t.Vector3,a=new t.Vector3);var c=l||new t.Vector3,u=1/0;if(e.setFromCoplanarPoints(this.a,this.b,this.c),e.projectPoint(o,r),this.containsPoint(r)===!0)c.copy(r);else{n[0].set(this.a,this.b),n[1].set(this.b,this.c),n[2].set(this.c,this.a);for(var h=0;h<n.length;h++){n[h].closestPointToPoint(r,!0,a);var d=r.distanceToSquared(a);d<u&&(u=d,c.copy(a))}}return c}}(),equals:function(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},t.Interpolant=function(e,n,r,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new n.constructor(r),this.sampleValues=n,this.valueSize=r},t.Interpolant.prototype={constructor:t.Interpolant,evaluate:function(e){var n=this.parameterPositions,r=this._cachedIndex,a=n[r],s=n[r-1];e:{t:{var o;n:{i:if(!(e<a)){for(var l=r+2;;){if(a===void 0){if(e<s)break i;return r=n.length,this._cachedIndex=r,this.afterEnd_(r-1,e,s)}if(r===l)break;if(s=a,a=n[++r],e<a)break t}o=n.length;break n}if(!(e>=s)){var c=n[1];e<c&&(r=2,s=c);for(var l=r-2;;){if(s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,a);if(r===l)break;if(a=s,s=n[--r-1],e>=s)break t}o=r,r=0;break n}break e}for(;r<o;){var u=r+o>>>1;e<n[u]?o=u:r=u+1}if(a=n[r],s=n[r-1],s===void 0)return this._cachedIndex=0,this.beforeStart_(0,e,a);if(a===void 0)return r=n.length,this._cachedIndex=r,this.afterEnd_(r-1,s,e)}this._cachedIndex=r,this.intervalChanged_(r,s,a)}return this.interpolate_(r,s,e,a)},settings:null,DefaultSettings_:{},getSettings_:function(){return this.settings||this.DefaultSettings_},copySampleValue_:function(e){for(var n=this.resultBuffer,r=this.sampleValues,a=this.valueSize,s=e*a,o=0;o!==a;++o)n[o]=r[s+o];return n},interpolate_:function(e,n,r,a){throw new Error("call to abstract method")},intervalChanged_:function(e,n,r){}},Object.assign(t.Interpolant.prototype,{beforeStart_:t.Interpolant.prototype.copySampleValue_,afterEnd_:t.Interpolant.prototype.copySampleValue_}),t.CubicInterpolant=function(e,n,r,a){t.Interpolant.call(this,e,n,r,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0},t.CubicInterpolant.prototype=Object.assign(Object.create(t.Interpolant.prototype),{constructor:t.CubicInterpolant,DefaultSettings_:{endingStart:t.ZeroCurvatureEnding,endingEnd:t.ZeroCurvatureEnding},intervalChanged_:function(e,n,r){var a=this.parameterPositions,s=e-2,o=e+1,l=a[s],c=a[o];if(l===void 0)switch(this.getSettings_().endingStart){case t.ZeroSlopeEnding:s=e,l=2*n-r;break;case t.WrapAroundEnding:s=a.length-2,l=n+a[s]-a[s+1];break;default:s=e,l=r}if(c===void 0)switch(this.getSettings_().endingEnd){case t.ZeroSlopeEnding:o=e,c=2*r-n;break;case t.WrapAroundEnding:o=1,c=r+a[1]-a[0];break;default:o=e-1,c=n}var u=(r-n)*.5,h=this.valueSize;this._weightPrev=u/(n-l),this._weightNext=u/(c-r),this._offsetPrev=s*h,this._offsetNext=o*h},interpolate_:function(e,n,r,a){for(var s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,h=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,m=this._weightNext,p=(r-n)/(a-n),v=p*p,x=v*p,_=-g*x+2*g*v-g*p,b=(1+g)*x+(-1.5-2*g)*v+(-.5+g)*p+1,y=(-1-m)*x+(1.5+m)*v+.5*p,w=m*x-m*v,E=0;E!==l;++E)s[E]=_*o[h+E]+b*o[u+E]+y*o[c+E]+w*o[d+E];return s}}),t.DiscreteInterpolant=function(e,n,r,a){t.Interpolant.call(this,e,n,r,a)},t.DiscreteInterpolant.prototype=Object.assign(Object.create(t.Interpolant.prototype),{constructor:t.DiscreteInterpolant,interpolate_:function(e,n,r,a){return this.copySampleValue_(e-1)}}),t.LinearInterpolant=function(e,n,r,a){t.Interpolant.call(this,e,n,r,a)},t.LinearInterpolant.prototype=Object.assign(Object.create(t.Interpolant.prototype),{constructor:t.LinearInterpolant,interpolate_:function(e,n,r,a){for(var s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,h=(r-n)/(a-n),d=1-h,g=0;g!==l;++g)s[g]=o[u+g]*d+o[c+g]*h;return s}}),t.QuaternionLinearInterpolant=function(e,n,r,a){t.Interpolant.call(this,e,n,r,a)},t.QuaternionLinearInterpolant.prototype=Object.assign(Object.create(t.Interpolant.prototype),{constructor:t.QuaternionLinearInterpolant,interpolate_:function(e,n,r,a){for(var s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,u=(r-n)/(a-n),h=c+l;c!==h;c+=4)t.Quaternion.slerpFlat(s,0,o,c-l,o,c,u);return s}}),t.Clock=function(e){this.autoStart=e!==void 0?e:!0,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1},t.Clock.prototype={constructor:t.Clock,start:function(){this.startTime=(performance||Date).now(),this.oldTime=this.startTime,this.running=!0},stop:function(){this.getElapsedTime(),this.running=!1},getElapsedTime:function(){return this.getDelta(),this.elapsedTime},getDelta:function(){var e=0;if(this.autoStart&&!this.running&&this.start(),this.running){var n=(performance||Date).now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}},t.EventDispatcher=function(){},Object.assign(t.EventDispatcher.prototype,{addEventListener:function(e,n){this._listeners===void 0&&(this._listeners={});var r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)},hasEventListener:function(e,n){if(this._listeners===void 0)return!1;var r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1},removeEventListener:function(e,n){if(this._listeners!==void 0){var r=this._listeners,a=r[e];if(a!==void 0){var s=a.indexOf(n);s!==-1&&a.splice(s,1)}}},dispatchEvent:function(e){if(this._listeners!==void 0){var n=this._listeners,r=n[e.type];if(r!==void 0){e.target=this;var a=[],s=0,o=r.length;for(s=0;s<o;s++)a[s]=r[s];for(s=0;s<o;s++)a[s].call(this,e)}}}}),t.Layers=function(){this.mask=1},t.Layers.prototype={constructor:t.Layers,set:function(e){this.mask=1<<e},enable:function(e){this.mask|=1<<e},toggle:function(e){this.mask^=1<<e},disable:function(e){this.mask&=~(1<<e)},test:function(e){return(this.mask&e.mask)!==0}},function(e){e.Raycaster=function(a,s,o,l){this.ray=new e.Ray(a,s),this.near=o||0,this.far=l||1/0,this.params={Mesh:{},Line:{},LOD:{},Points:{threshold:1},Sprite:{}},Object.defineProperties(this.params,{PointCloud:{get:function(){return console.warn("THREE.Raycaster: params.PointCloud has been renamed to params.Points."),this.Points}}})};function n(a,s){return a.distance-s.distance}function r(a,s,o,l){if(a.visible!==!1&&(a.raycast(s,o),l===!0))for(var c=a.children,u=0,h=c.length;u<h;u++)r(c[u],s,o,!0)}e.Raycaster.prototype={constructor:e.Raycaster,linePrecision:1,set:function(a,s){this.ray.set(a,s)},setFromCamera:function(a,s){s instanceof e.PerspectiveCamera?(this.ray.origin.setFromMatrixPosition(s.matrixWorld),this.ray.direction.set(a.x,a.y,.5).unproject(s).sub(this.ray.origin).normalize()):s instanceof e.OrthographicCamera?(this.ray.origin.set(a.x,a.y,-1).unproject(s),this.ray.direction.set(0,0,-1).transformDirection(s.matrixWorld)):console.error("THREE.Raycaster: Unsupported camera type.")},intersectObject:function(a,s){var o=[];return r(a,this,o,s),o.sort(n),o},intersectObjects:function(a,s){var o=[];if(Array.isArray(a)===!1)return console.warn("THREE.Raycaster.intersectObjects: objects is not an Array."),o;for(var l=0,c=a.length;l<c;l++)r(a[l],this,o,s);return o.sort(n),o}}}(t),t.Object3D=function(){Object.defineProperty(this,"id",{value:t.Object3DIdCount++}),this.uuid=t.Math.generateUUID(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.Object3D.DefaultUp.clone();var e=new t.Vector3,n=new t.Euler,r=new t.Quaternion,a=new t.Vector3(1,1,1);function s(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n.onChange(s),r.onChange(o),Object.defineProperties(this,{position:{enumerable:!0,value:e},rotation:{enumerable:!0,value:n},quaternion:{enumerable:!0,value:r},scale:{enumerable:!0,value:a},modelViewMatrix:{value:new t.Matrix4},normalMatrix:{value:new t.Matrix3}}),this.matrix=new t.Matrix4,this.matrixWorld=new t.Matrix4,this.matrixAutoUpdate=t.Object3D.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new t.Layers,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.userData={}},t.Object3D.DefaultUp=new t.Vector3(0,1,0),t.Object3D.DefaultMatrixAutoUpdate=!0,Object.assign(t.Object3D.prototype,t.EventDispatcher.prototype,{applyMatrix:function(e){this.matrix.multiplyMatrices(e,this.matrix),this.matrix.decompose(this.position,this.quaternion,this.scale)},setRotationFromAxisAngle:function(e,n){this.quaternion.setFromAxisAngle(e,n)},setRotationFromEuler:function(e){this.quaternion.setFromEuler(e,!0)},setRotationFromMatrix:function(e){this.quaternion.setFromRotationMatrix(e)},setRotationFromQuaternion:function(e){this.quaternion.copy(e)},rotateOnAxis:function(){var e=new t.Quaternion;return function(n,r){return e.setFromAxisAngle(n,r),this.quaternion.multiply(e),this}}(),rotateX:function(){var e=new t.Vector3(1,0,0);return function(n){return this.rotateOnAxis(e,n)}}(),rotateY:function(){var e=new t.Vector3(0,1,0);return function(n){return this.rotateOnAxis(e,n)}}(),rotateZ:function(){var e=new t.Vector3(0,0,1);return function(n){return this.rotateOnAxis(e,n)}}(),translateOnAxis:function(){var e=new t.Vector3;return function(n,r){return e.copy(n).applyQuaternion(this.quaternion),this.position.add(e.multiplyScalar(r)),this}}(),translateX:function(){var e=new t.Vector3(1,0,0);return function(n){return this.translateOnAxis(e,n)}}(),translateY:function(){var e=new t.Vector3(0,1,0);return function(n){return this.translateOnAxis(e,n)}}(),translateZ:function(){var e=new t.Vector3(0,0,1);return function(n){return this.translateOnAxis(e,n)}}(),localToWorld:function(e){return e.applyMatrix4(this.matrixWorld)},worldToLocal:function(){var e=new t.Matrix4;return function(n){return n.applyMatrix4(e.getInverse(this.matrixWorld))}}(),lookAt:function(){var e=new t.Matrix4;return function(n){e.lookAt(n,this.position,this.up),this.quaternion.setFromRotationMatrix(e)}}(),add:function(e){if(arguments.length>1){for(var n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e instanceof t.Object3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,e.dispatchEvent({type:"added"}),this.children.push(e)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)},remove:function(e){if(arguments.length>1)for(var n=0;n<arguments.length;n++)this.remove(arguments[n]);var r=this.children.indexOf(e);r!==-1&&(e.parent=null,e.dispatchEvent({type:"removed"}),this.children.splice(r,1))},getObjectById:function(e){return this.getObjectByProperty("id",e)},getObjectByName:function(e){return this.getObjectByProperty("name",e)},getObjectByProperty:function(e,n){if(this[e]===n)return this;for(var r=0,a=this.children.length;r<a;r++){var s=this.children[r],o=s.getObjectByProperty(e,n);if(o!==void 0)return o}},getWorldPosition:function(e){var n=e||new t.Vector3;return this.updateMatrixWorld(!0),n.setFromMatrixPosition(this.matrixWorld)},getWorldQuaternion:function(){var e=new t.Vector3,n=new t.Vector3;return function(r){var a=r||new t.Quaternion;return this.updateMatrixWorld(!0),this.matrixWorld.decompose(e,a,n),a}}(),getWorldRotation:function(){var e=new t.Quaternion;return function(n){var r=n||new t.Euler;return this.getWorldQuaternion(e),r.setFromQuaternion(e,this.rotation.order,!1)}}(),getWorldScale:function(){var e=new t.Vector3,n=new t.Quaternion;return function(r){var a=r||new t.Vector3;return this.updateMatrixWorld(!0),this.matrixWorld.decompose(e,n,a),a}}(),getWorldDirection:function(){var e=new t.Quaternion;return function(n){var r=n||new t.Vector3;return this.getWorldQuaternion(e),r.set(0,0,1).applyQuaternion(e)}}(),raycast:function(){},traverse:function(e){e(this);for(var n=this.children,r=0,a=n.length;r<a;r++)n[r].traverse(e)},traverseVisible:function(e){if(this.visible!==!1){e(this);for(var n=this.children,r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}},traverseAncestors:function(e){var n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))},updateMatrix:function(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0},updateMatrixWorld:function(e){this.matrixAutoUpdate===!0&&this.updateMatrix(),(this.matrixWorldNeedsUpdate===!0||e===!0)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);for(var n=0,r=this.children.length;n<r;n++)this.children[n].updateMatrixWorld(e)},toJSON:function(e){var n=e===void 0||e==="",r={};n&&(e={geometries:{},materials:{},textures:{},images:{}},r.metadata={version:4.4,type:"Object",generator:"Object3D.toJSON"});var a={};if(a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),JSON.stringify(this.userData)!=="{}"&&(a.userData=this.userData),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),a.matrix=this.matrix.toArray(),this.geometry!==void 0&&(e.geometries[this.geometry.uuid]===void 0&&(e.geometries[this.geometry.uuid]=this.geometry.toJSON(e)),a.geometry=this.geometry.uuid),this.material!==void 0&&(e.materials[this.material.uuid]===void 0&&(e.materials[this.material.uuid]=this.material.toJSON(e)),a.material=this.material.uuid),this.children.length>0){a.children=[];for(var s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(n){var o=h(e.geometries),l=h(e.materials),c=h(e.textures),u=h(e.images);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),u.length>0&&(r.images=u)}return r.object=a,r;function h(d){var g=[];for(var m in d){var p=d[m];delete p.metadata,g.push(p)}return g}},clone:function(e){return new this.constructor().copy(this,e)},copy:function(e,n){if(n===void 0&&(n=!0),this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(var r=0;r<e.children.length;r++){var a=e.children[r];this.add(a.clone())}return this}}),t.Object3DIdCount=0,t.Face3=function(e,n,r,a,s,o){this.a=e,this.b=n,this.c=r,this.normal=a instanceof t.Vector3?a:new t.Vector3,this.vertexNormals=Array.isArray(a)?a:[],this.color=s instanceof t.Color?s:new t.Color,this.vertexColors=Array.isArray(s)?s:[],this.materialIndex=o!==void 0?o:0},t.Face3.prototype={constructor:t.Face3,clone:function(){return new this.constructor().copy(this)},copy:function(e){this.a=e.a,this.b=e.b,this.c=e.c,this.normal.copy(e.normal),this.color.copy(e.color),this.materialIndex=e.materialIndex;for(var n=0,r=e.vertexNormals.length;n<r;n++)this.vertexNormals[n]=e.vertexNormals[n].clone();for(var n=0,r=e.vertexColors.length;n<r;n++)this.vertexColors[n]=e.vertexColors[n].clone();return this}},t.BufferAttribute=function(e,n,r){this.uuid=t.Math.generateUUID(),this.array=e,this.itemSize=n,this.dynamic=!1,this.updateRange={offset:0,count:-1},this.version=0,this.normalized=r===!0},t.BufferAttribute.prototype={constructor:t.BufferAttribute,get count(){return this.array.length/this.itemSize},set needsUpdate(e){e===!0&&this.version++},setDynamic:function(e){return this.dynamic=e,this},copy:function(e){return this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.dynamic=e.dynamic,this},copyAt:function(e,n,r){e*=this.itemSize,r*=n.itemSize;for(var a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[r+a];return this},copyArray:function(e){return this.array.set(e),this},copyColorsArray:function(e){for(var n=this.array,r=0,a=0,s=e.length;a<s;a++){var o=e[a];o===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",a),o=new t.Color),n[r++]=o.r,n[r++]=o.g,n[r++]=o.b}return this},copyIndicesArray:function(e){for(var n=this.array,r=0,a=0,s=e.length;a<s;a++){var o=e[a];n[r++]=o.a,n[r++]=o.b,n[r++]=o.c}return this},copyVector2sArray:function(e){for(var n=this.array,r=0,a=0,s=e.length;a<s;a++){var o=e[a];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",a),o=new t.Vector2),n[r++]=o.x,n[r++]=o.y}return this},copyVector3sArray:function(e){for(var n=this.array,r=0,a=0,s=e.length;a<s;a++){var o=e[a];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",a),o=new t.Vector3),n[r++]=o.x,n[r++]=o.y,n[r++]=o.z}return this},copyVector4sArray:function(e){for(var n=this.array,r=0,a=0,s=e.length;a<s;a++){var o=e[a];o===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",a),o=new t.Vector4),n[r++]=o.x,n[r++]=o.y,n[r++]=o.z,n[r++]=o.w}return this},set:function(e,n){return n===void 0&&(n=0),this.array.set(e,n),this},getX:function(e){return this.array[e*this.itemSize]},setX:function(e,n){return this.array[e*this.itemSize]=n,this},getY:function(e){return this.array[e*this.itemSize+1]},setY:function(e,n){return this.array[e*this.itemSize+1]=n,this},getZ:function(e){return this.array[e*this.itemSize+2]},setZ:function(e,n){return this.array[e*this.itemSize+2]=n,this},getW:function(e){return this.array[e*this.itemSize+3]},setW:function(e,n){return this.array[e*this.itemSize+3]=n,this},setXY:function(e,n,r){return e*=this.itemSize,this.array[e+0]=n,this.array[e+1]=r,this},setXYZ:function(e,n,r,a){return e*=this.itemSize,this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this},setXYZW:function(e,n,r,a,s){return e*=this.itemSize,this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=s,this},clone:function(){return new this.constructor().copy(this)}},t.Int8Attribute=function(e,n){return new t.BufferAttribute(new Int8Array(e),n)},t.Uint8Attribute=function(e,n){return new t.BufferAttribute(new Uint8Array(e),n)},t.Uint8ClampedAttribute=function(e,n){return new t.BufferAttribute(new Uint8ClampedArray(e),n)},t.Int16Attribute=function(e,n){return new t.BufferAttribute(new Int16Array(e),n)},t.Uint16Attribute=function(e,n){return new t.BufferAttribute(new Uint16Array(e),n)},t.Int32Attribute=function(e,n){return new t.BufferAttribute(new Int32Array(e),n)},t.Uint32Attribute=function(e,n){return new t.BufferAttribute(new Uint32Array(e),n)},t.Float32Attribute=function(e,n){return new t.BufferAttribute(new Float32Array(e),n)},t.Float64Attribute=function(e,n){return new t.BufferAttribute(new Float64Array(e),n)},t.DynamicBufferAttribute=function(e,n){return console.warn("THREE.DynamicBufferAttribute has been removed. Use new THREE.BufferAttribute().setDynamic( true ) instead."),new t.BufferAttribute(e,n).setDynamic(!0)},t.InstancedBufferAttribute=function(e,n,r){t.BufferAttribute.call(this,e,n),this.meshPerAttribute=r||1},t.InstancedBufferAttribute.prototype=Object.create(t.BufferAttribute.prototype),t.InstancedBufferAttribute.prototype.constructor=t.InstancedBufferAttribute,t.InstancedBufferAttribute.prototype.copy=function(e){return t.BufferAttribute.prototype.copy.call(this,e),this.meshPerAttribute=e.meshPerAttribute,this},t.InterleavedBuffer=function(e,n){this.uuid=t.Math.generateUUID(),this.array=e,this.stride=n,this.dynamic=!1,this.updateRange={offset:0,count:-1},this.version=0},t.InterleavedBuffer.prototype={constructor:t.InterleavedBuffer,get length(){return this.array.length},get count(){return this.array.length/this.stride},set needsUpdate(e){e===!0&&this.version++},setDynamic:function(e){return this.dynamic=e,this},copy:function(e){return this.array=new e.array.constructor(e.array),this.stride=e.stride,this.dynamic=e.dynamic,this},copyAt:function(e,n,r){e*=this.stride,r*=n.stride;for(var a=0,s=this.stride;a<s;a++)this.array[e+a]=n.array[r+a];return this},set:function(e,n){return n===void 0&&(n=0),this.array.set(e,n),this},clone:function(){return new this.constructor().copy(this)}},t.InstancedInterleavedBuffer=function(e,n,r){t.InterleavedBuffer.call(this,e,n),this.meshPerAttribute=r||1},t.InstancedInterleavedBuffer.prototype=Object.create(t.InterleavedBuffer.prototype),t.InstancedInterleavedBuffer.prototype.constructor=t.InstancedInterleavedBuffer,t.InstancedInterleavedBuffer.prototype.copy=function(e){return t.InterleavedBuffer.prototype.copy.call(this,e),this.meshPerAttribute=e.meshPerAttribute,this},t.InterleavedBufferAttribute=function(e,n,r){this.uuid=t.Math.generateUUID(),this.data=e,this.itemSize=n,this.offset=r},t.InterleavedBufferAttribute.prototype={constructor:t.InterleavedBufferAttribute,get length(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Please use .count."),this.array.length},get count(){return this.data.count},setX:function(e,n){return this.data.array[e*this.data.stride+this.offset]=n,this},setY:function(e,n){return this.data.array[e*this.data.stride+this.offset+1]=n,this},setZ:function(e,n){return this.data.array[e*this.data.stride+this.offset+2]=n,this},setW:function(e,n){return this.data.array[e*this.data.stride+this.offset+3]=n,this},getX:function(e){return this.data.array[e*this.data.stride+this.offset]},getY:function(e){return this.data.array[e*this.data.stride+this.offset+1]},getZ:function(e){return this.data.array[e*this.data.stride+this.offset+2]},getW:function(e){return this.data.array[e*this.data.stride+this.offset+3]},setXY:function(e,n,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=n,this.data.array[e+1]=r,this},setXYZ:function(e,n,r,a){return e=e*this.data.stride+this.offset,this.data.array[e+0]=n,this.data.array[e+1]=r,this.data.array[e+2]=a,this},setXYZW:function(e,n,r,a,s){return e=e*this.data.stride+this.offset,this.data.array[e+0]=n,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=s,this}},t.Geometry=function(){Object.defineProperty(this,"id",{value:t.GeometryIdCount++}),this.uuid=t.Math.generateUUID(),this.name="",this.type="Geometry",this.vertices=[],this.colors=[],this.faces=[],this.faceVertexUvs=[[]],this.morphTargets=[],this.morphNormals=[],this.skinWeights=[],this.skinIndices=[],this.lineDistances=[],this.boundingBox=null,this.boundingSphere=null,this.verticesNeedUpdate=!1,this.elementsNeedUpdate=!1,this.uvsNeedUpdate=!1,this.normalsNeedUpdate=!1,this.colorsNeedUpdate=!1,this.lineDistancesNeedUpdate=!1,this.groupsNeedUpdate=!1},Object.assign(t.Geometry.prototype,t.EventDispatcher.prototype,{applyMatrix:function(e){for(var n=new t.Matrix3().getNormalMatrix(e),r=0,a=this.vertices.length;r<a;r++){var s=this.vertices[r];s.applyMatrix4(e)}for(var r=0,a=this.faces.length;r<a;r++){var o=this.faces[r];o.normal.applyMatrix3(n).normalize();for(var l=0,c=o.vertexNormals.length;l<c;l++)o.vertexNormals[l].applyMatrix3(n).normalize()}return this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this.verticesNeedUpdate=!0,this.normalsNeedUpdate=!0,this},rotateX:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.makeRotationX(r),this.applyMatrix(e),this}}(),rotateY:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.makeRotationY(r),this.applyMatrix(e),this}}(),rotateZ:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.makeRotationZ(r),this.applyMatrix(e),this}}(),translate:function(){var e;return function(r,a,s){return e===void 0&&(e=new t.Matrix4),e.makeTranslation(r,a,s),this.applyMatrix(e),this}}(),scale:function(){var e;return function(r,a,s){return e===void 0&&(e=new t.Matrix4),e.makeScale(r,a,s),this.applyMatrix(e),this}}(),lookAt:function(){var e;return function(r){e===void 0&&(e=new t.Object3D),e.lookAt(r),e.updateMatrix(),this.applyMatrix(e.matrix)}}(),fromBufferGeometry:function(e){var n=this,r=e.index!==null?e.index.array:void 0,a=e.attributes,s=a.position.array,o=a.normal!==void 0?a.normal.array:void 0,l=a.color!==void 0?a.color.array:void 0,c=a.uv!==void 0?a.uv.array:void 0,u=a.uv2!==void 0?a.uv2.array:void 0;u!==void 0&&(this.faceVertexUvs[1]=[]);for(var h=[],d=[],g=[],m=0,p=0;m<s.length;m+=3,p+=2)n.vertices.push(new t.Vector3(s[m],s[m+1],s[m+2])),o!==void 0&&h.push(new t.Vector3(o[m],o[m+1],o[m+2])),l!==void 0&&n.colors.push(new t.Color(l[m],l[m+1],l[m+2])),c!==void 0&&d.push(new t.Vector2(c[p],c[p+1])),u!==void 0&&g.push(new t.Vector2(u[p],u[p+1]));function v(E,M,A,L){var I=o!==void 0?[h[E].clone(),h[M].clone(),h[A].clone()]:[],N=l!==void 0?[n.colors[E].clone(),n.colors[M].clone(),n.colors[A].clone()]:[],P=new t.Face3(E,M,A,I,N,L);n.faces.push(P),c!==void 0&&n.faceVertexUvs[0].push([d[E].clone(),d[M].clone(),d[A].clone()]),u!==void 0&&n.faceVertexUvs[1].push([g[E].clone(),g[M].clone(),g[A].clone()])}if(r!==void 0){var x=e.groups;if(x.length>0)for(var m=0;m<x.length;m++)for(var _=x[m],b=_.start,y=_.count,p=b,w=b+y;p<w;p+=3)v(r[p],r[p+1],r[p+2],_.materialIndex);else for(var m=0;m<r.length;m+=3)v(r[m],r[m+1],r[m+2])}else for(var m=0;m<s.length/3;m+=3)v(m,m+1,m+2);return this.computeFaceNormals(),e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this},center:function(){this.computeBoundingBox();var e=this.boundingBox.center().negate();return this.translate(e.x,e.y,e.z),e},normalize:function(){this.computeBoundingSphere();var e=this.boundingSphere.center,n=this.boundingSphere.radius,r=n===0?1:1/n,a=new t.Matrix4;return a.set(r,0,0,-r*e.x,0,r,0,-r*e.y,0,0,r,-r*e.z,0,0,0,1),this.applyMatrix(a),this},computeFaceNormals:function(){for(var e=new t.Vector3,n=new t.Vector3,r=0,a=this.faces.length;r<a;r++){var s=this.faces[r],o=this.vertices[s.a],l=this.vertices[s.b],c=this.vertices[s.c];e.subVectors(c,l),n.subVectors(o,l),e.cross(n),e.normalize(),s.normal.copy(e)}},computeVertexNormals:function(e){e===void 0&&(e=!0);var n,r,a,s,o,l;for(l=new Array(this.vertices.length),n=0,r=this.vertices.length;n<r;n++)l[n]=new t.Vector3;if(e){var c,u,h,d=new t.Vector3,g=new t.Vector3;for(a=0,s=this.faces.length;a<s;a++)o=this.faces[a],c=this.vertices[o.a],u=this.vertices[o.b],h=this.vertices[o.c],d.subVectors(h,u),g.subVectors(c,u),d.cross(g),l[o.a].add(d),l[o.b].add(d),l[o.c].add(d)}else for(a=0,s=this.faces.length;a<s;a++)o=this.faces[a],l[o.a].add(o.normal),l[o.b].add(o.normal),l[o.c].add(o.normal);for(n=0,r=this.vertices.length;n<r;n++)l[n].normalize();for(a=0,s=this.faces.length;a<s;a++){o=this.faces[a];var m=o.vertexNormals;m.length===3?(m[0].copy(l[o.a]),m[1].copy(l[o.b]),m[2].copy(l[o.c])):(m[0]=l[o.a].clone(),m[1]=l[o.b].clone(),m[2]=l[o.c].clone())}this.faces.length>0&&(this.normalsNeedUpdate=!0)},computeMorphNormals:function(){var e,n,r,a,s;for(r=0,a=this.faces.length;r<a;r++)for(s=this.faces[r],s.__originalFaceNormal?s.__originalFaceNormal.copy(s.normal):s.__originalFaceNormal=s.normal.clone(),s.__originalVertexNormals||(s.__originalVertexNormals=[]),e=0,n=s.vertexNormals.length;e<n;e++)s.__originalVertexNormals[e]?s.__originalVertexNormals[e].copy(s.vertexNormals[e]):s.__originalVertexNormals[e]=s.vertexNormals[e].clone();var o=new t.Geometry;for(o.faces=this.faces,e=0,n=this.morphTargets.length;e<n;e++){if(!this.morphNormals[e]){this.morphNormals[e]={},this.morphNormals[e].faceNormals=[],this.morphNormals[e].vertexNormals=[];var l=this.morphNormals[e].faceNormals,c=this.morphNormals[e].vertexNormals,h,d;for(r=0,a=this.faces.length;r<a;r++)h=new t.Vector3,d={a:new t.Vector3,b:new t.Vector3,c:new t.Vector3},l.push(h),c.push(d)}var u=this.morphNormals[e];o.vertices=this.morphTargets[e].vertices,o.computeFaceNormals(),o.computeVertexNormals();var h,d;for(r=0,a=this.faces.length;r<a;r++)s=this.faces[r],h=u.faceNormals[r],d=u.vertexNormals[r],h.copy(s.normal),d.a.copy(s.vertexNormals[0]),d.b.copy(s.vertexNormals[1]),d.c.copy(s.vertexNormals[2])}for(r=0,a=this.faces.length;r<a;r++)s=this.faces[r],s.normal=s.__originalFaceNormal,s.vertexNormals=s.__originalVertexNormals},computeTangents:function(){console.warn("THREE.Geometry: .computeTangents() has been removed.")},computeLineDistances:function(){for(var e=0,n=this.vertices,r=0,a=n.length;r<a;r++)r>0&&(e+=n[r].distanceTo(n[r-1])),this.lineDistances[r]=e},computeBoundingBox:function(){this.boundingBox===null&&(this.boundingBox=new t.Box3),this.boundingBox.setFromPoints(this.vertices)},computeBoundingSphere:function(){this.boundingSphere===null&&(this.boundingSphere=new t.Sphere),this.boundingSphere.setFromPoints(this.vertices)},merge:function(e,n,r){if(!(e instanceof t.Geometry)){console.error("THREE.Geometry.merge(): geometry not an instance of THREE.Geometry.",e);return}var a,s=this.vertices.length,o=this.vertices,l=e.vertices,c=this.faces,u=e.faces,h=this.faceVertexUvs[0],d=e.faceVertexUvs[0];r===void 0&&(r=0),n!==void 0&&(a=new t.Matrix3().getNormalMatrix(n));for(var g=0,m=l.length;g<m;g++){var p=l[g],v=p.clone();n!==void 0&&v.applyMatrix4(n),o.push(v)}for(g=0,m=u.length;g<m;g++){var x=u[g],_,b,y,w=x.vertexNormals,E=x.vertexColors;_=new t.Face3(x.a+s,x.b+s,x.c+s),_.normal.copy(x.normal),a!==void 0&&_.normal.applyMatrix3(a).normalize();for(var M=0,A=w.length;M<A;M++)b=w[M].clone(),a!==void 0&&b.applyMatrix3(a).normalize(),_.vertexNormals.push(b);_.color.copy(x.color);for(var M=0,A=E.length;M<A;M++)y=E[M],_.vertexColors.push(y.clone());_.materialIndex=x.materialIndex+r,c.push(_)}for(g=0,m=d.length;g<m;g++){var L=d[g],I=[];if(L!==void 0){for(var M=0,A=L.length;M<A;M++)I.push(L[M].clone());h.push(I)}}},mergeMesh:function(e){if(!(e instanceof t.Mesh)){console.error("THREE.Geometry.mergeMesh(): mesh not an instance of THREE.Mesh.",e);return}e.matrixAutoUpdate&&e.updateMatrix(),this.merge(e.geometry,e.matrix)},mergeVertices:function(){var e={},n=[],r=[],a,s,o=4,l=Math.pow(10,o),c,u,h,d,g,m;for(c=0,u=this.vertices.length;c<u;c++)a=this.vertices[c],s=Math.round(a.x*l)+"_"+Math.round(a.y*l)+"_"+Math.round(a.z*l),e[s]===void 0?(e[s]=c,n.push(this.vertices[c]),r[c]=n.length-1):r[c]=r[e[s]];var p=[];for(c=0,u=this.faces.length;c<u;c++){h=this.faces[c],h.a=r[h.a],h.b=r[h.b],h.c=r[h.c],d=[h.a,h.b,h.c];for(var v=0;v<3;v++)if(d[v]===d[(v+1)%3]){p.push(c);break}}for(c=p.length-1;c>=0;c--){var x=p[c];for(this.faces.splice(x,1),g=0,m=this.faceVertexUvs.length;g<m;g++)this.faceVertexUvs[g].splice(x,1)}var _=this.vertices.length-n.length;return this.vertices=n,_},sortFacesByMaterialIndex:function(){for(var e=this.faces,n=e.length,r=0;r<n;r++)e[r]._id=r;function a(h,d){return h.materialIndex-d.materialIndex}e.sort(a);var s=this.faceVertexUvs[0],o=this.faceVertexUvs[1],l,c;s&&s.length===n&&(l=[]),o&&o.length===n&&(c=[]);for(var r=0;r<n;r++){var u=e[r]._id;l&&l.push(s[u]),c&&c.push(o[u])}l&&(this.faceVertexUvs[0]=l),c&&(this.faceVertexUvs[1]=c)},toJSON:function(){var e={metadata:{version:4.4,type:"Geometry",generator:"Geometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),this.parameters!==void 0){var n=this.parameters;for(var r in n)n[r]!==void 0&&(e[r]=n[r]);return e}for(var a=[],s=0;s<this.vertices.length;s++){var o=this.vertices[s];a.push(o.x,o.y,o.z)}for(var l=[],c=[],u={},h=[],d={},g=[],m={},s=0;s<this.faces.length;s++){var p=this.faces[s],v=!0,x=!1,_=this.faceVertexUvs[0][s]!==void 0,b=p.normal.length()>0,y=p.vertexNormals.length>0,w=p.color.r!==1||p.color.g!==1||p.color.b!==1,E=p.vertexColors.length>0,M=0;if(M=N(M,0,0),M=N(M,1,v),M=N(M,2,x),M=N(M,3,_),M=N(M,4,b),M=N(M,5,y),M=N(M,6,w),M=N(M,7,E),l.push(M),l.push(p.a,p.b,p.c),l.push(p.materialIndex),_){var A=this.faceVertexUvs[0][s];l.push(k(A[0]),k(A[1]),k(A[2]))}if(b&&l.push(P(p.normal)),y){var L=p.vertexNormals;l.push(P(L[0]),P(L[1]),P(L[2]))}if(w&&l.push(U(p.color)),E){var I=p.vertexColors;l.push(U(I[0]),U(I[1]),U(I[2]))}}function N(V,j,R){return R?V|1<<j:V&~(1<<j)}function P(V){var j=V.x.toString()+V.y.toString()+V.z.toString();return u[j]!==void 0||(u[j]=c.length/3,c.push(V.x,V.y,V.z)),u[j]}function U(V){var j=V.r.toString()+V.g.toString()+V.b.toString();return d[j]!==void 0||(d[j]=h.length,h.push(V.getHex())),d[j]}function k(V){var j=V.x.toString()+V.y.toString();return m[j]!==void 0||(m[j]=g.length/2,g.push(V.x,V.y)),m[j]}return e.data={},e.data.vertices=a,e.data.normals=c,h.length>0&&(e.data.colors=h),g.length>0&&(e.data.uvs=[g]),e.data.faces=l,e},clone:function(){return new t.Geometry().copy(this)},copy:function(e){this.vertices=[],this.faces=[],this.faceVertexUvs=[[]];for(var n=e.vertices,r=0,a=n.length;r<a;r++)this.vertices.push(n[r].clone());for(var s=e.faces,r=0,a=s.length;r<a;r++)this.faces.push(s[r].clone());for(var r=0,a=e.faceVertexUvs.length;r<a;r++){var o=e.faceVertexUvs[r];this.faceVertexUvs[r]===void 0&&(this.faceVertexUvs[r]=[]);for(var l=0,c=o.length;l<c;l++){for(var u=o[l],h=[],d=0,g=u.length;d<g;d++){var m=u[d];h.push(m.clone())}this.faceVertexUvs[r].push(h)}}return this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),t.GeometryIdCount=0,t.DirectGeometry=function(){Object.defineProperty(this,"id",{value:t.GeometryIdCount++}),this.uuid=t.Math.generateUUID(),this.name="",this.type="DirectGeometry",this.indices=[],this.vertices=[],this.normals=[],this.colors=[],this.uvs=[],this.uvs2=[],this.groups=[],this.morphTargets={},this.skinWeights=[],this.skinIndices=[],this.boundingBox=null,this.boundingSphere=null,this.verticesNeedUpdate=!1,this.normalsNeedUpdate=!1,this.colorsNeedUpdate=!1,this.uvsNeedUpdate=!1,this.groupsNeedUpdate=!1},Object.assign(t.DirectGeometry.prototype,t.EventDispatcher.prototype,{computeBoundingBox:t.Geometry.prototype.computeBoundingBox,computeBoundingSphere:t.Geometry.prototype.computeBoundingSphere,computeFaceNormals:function(){console.warn("THREE.DirectGeometry: computeFaceNormals() is not a method of this type of geometry.")},computeVertexNormals:function(){console.warn("THREE.DirectGeometry: computeVertexNormals() is not a method of this type of geometry.")},computeGroups:function(e){for(var n,r=[],a,s=e.faces,o=0;o<s.length;o++){var l=s[o];l.materialIndex!==a&&(a=l.materialIndex,n!==void 0&&(n.count=o*3-n.start,r.push(n)),n={start:o*3,materialIndex:a})}n!==void 0&&(n.count=o*3-n.start,r.push(n)),this.groups=r},fromGeometry:function(e){var n=e.faces,r=e.vertices,a=e.faceVertexUvs,s=a[0]&&a[0].length>0,o=a[1]&&a[1].length>0,l=e.morphTargets,c=l.length,u;if(c>0){u=[];for(var h=0;h<c;h++)u[h]=[];this.morphTargets.position=u}var d=e.morphNormals,g=d.length,m;if(g>0){m=[];for(var h=0;h<g;h++)m[h]=[];this.morphTargets.normal=m}for(var p=e.skinIndices,v=e.skinWeights,x=p.length===r.length,_=v.length===r.length,h=0;h<n.length;h++){var b=n[h];this.vertices.push(r[b.a],r[b.b],r[b.c]);var y=b.vertexNormals;if(y.length===3)this.normals.push(y[0],y[1],y[2]);else{var w=b.normal;this.normals.push(w,w,w)}var E=b.vertexColors;if(E.length===3)this.colors.push(E[0],E[1],E[2]);else{var M=b.color;this.colors.push(M,M,M)}if(s===!0){var A=a[0][h];A!==void 0?this.uvs.push(A[0],A[1],A[2]):(console.warn("THREE.DirectGeometry.fromGeometry(): Undefined vertexUv ",h),this.uvs.push(new t.Vector2,new t.Vector2,new t.Vector2))}if(o===!0){var A=a[1][h];A!==void 0?this.uvs2.push(A[0],A[1],A[2]):(console.warn("THREE.DirectGeometry.fromGeometry(): Undefined vertexUv2 ",h),this.uvs2.push(new t.Vector2,new t.Vector2,new t.Vector2))}for(var L=0;L<c;L++){var I=l[L].vertices;u[L].push(I[b.a],I[b.b],I[b.c])}for(var L=0;L<g;L++){var N=d[L].vertexNormals[h];m[L].push(N.a,N.b,N.c)}x&&this.skinIndices.push(p[b.a],p[b.b],p[b.c]),_&&this.skinWeights.push(v[b.a],v[b.b],v[b.c])}return this.computeGroups(e),this.verticesNeedUpdate=e.verticesNeedUpdate,this.normalsNeedUpdate=e.normalsNeedUpdate,this.colorsNeedUpdate=e.colorsNeedUpdate,this.uvsNeedUpdate=e.uvsNeedUpdate,this.groupsNeedUpdate=e.groupsNeedUpdate,this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),t.BufferGeometry=function(){Object.defineProperty(this,"id",{value:t.GeometryIdCount++}),this.uuid=t.Math.generateUUID(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0}},Object.assign(t.BufferGeometry.prototype,t.EventDispatcher.prototype,{getIndex:function(){return this.index},setIndex:function(e){this.index=e},addAttribute:function(e,n){if(!(n instanceof t.BufferAttribute)&&!(n instanceof t.InterleavedBufferAttribute)){console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.addAttribute(e,new t.BufferAttribute(arguments[1],arguments[2]));return}if(e==="index"){console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(n);return}return this.attributes[e]=n,this},getAttribute:function(e){return this.attributes[e]},removeAttribute:function(e){return delete this.attributes[e],this},addGroup:function(e,n,r){this.groups.push({start:e,count:n,materialIndex:r!==void 0?r:0})},clearGroups:function(){this.groups=[]},setDrawRange:function(e,n){this.drawRange.start=e,this.drawRange.count=n},applyMatrix:function(e){var n=this.attributes.position;n!==void 0&&(e.applyToVector3Array(n.array),n.needsUpdate=!0);var r=this.attributes.normal;if(r!==void 0){var a=new t.Matrix3().getNormalMatrix(e);a.applyToVector3Array(r.array),r.needsUpdate=!0}return this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this},rotateX:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.makeRotationX(r),this.applyMatrix(e),this}}(),rotateY:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.makeRotationY(r),this.applyMatrix(e),this}}(),rotateZ:function(){var e;return function(r){return e===void 0&&(e=new t.Matrix4),e.makeRotationZ(r),this.applyMatrix(e),this}}(),translate:function(){var e;return function(r,a,s){return e===void 0&&(e=new t.Matrix4),e.makeTranslation(r,a,s),this.applyMatrix(e),this}}(),scale:function(){var e;return function(r,a,s){return e===void 0&&(e=new t.Matrix4),e.makeScale(r,a,s),this.applyMatrix(e),this}}(),lookAt:function(){var e;return function(r){e===void 0&&(e=new t.Object3D),e.lookAt(r),e.updateMatrix(),this.applyMatrix(e.matrix)}}(),center:function(){this.computeBoundingBox();var e=this.boundingBox.center().negate();return this.translate(e.x,e.y,e.z),e},setFromObject:function(e){var n=e.geometry;if(e instanceof t.Points||e instanceof t.Line){var r=new t.Float32Attribute(n.vertices.length*3,3),a=new t.Float32Attribute(n.colors.length*3,3);if(this.addAttribute("position",r.copyVector3sArray(n.vertices)),this.addAttribute("color",a.copyColorsArray(n.colors)),n.lineDistances&&n.lineDistances.length===n.vertices.length){var s=new t.Float32Attribute(n.lineDistances.length,1);this.addAttribute("lineDistance",s.copyArray(n.lineDistances))}n.boundingSphere!==null&&(this.boundingSphere=n.boundingSphere.clone()),n.boundingBox!==null&&(this.boundingBox=n.boundingBox.clone())}else e instanceof t.Mesh&&n instanceof t.Geometry&&this.fromGeometry(n);return this},updateFromObject:function(e){var n=e.geometry;if(e instanceof t.Mesh){var r=n.__directGeometry;if(r===void 0)return this.fromGeometry(n);r.verticesNeedUpdate=n.verticesNeedUpdate,r.normalsNeedUpdate=n.normalsNeedUpdate,r.colorsNeedUpdate=n.colorsNeedUpdate,r.uvsNeedUpdate=n.uvsNeedUpdate,r.groupsNeedUpdate=n.groupsNeedUpdate,n.verticesNeedUpdate=!1,n.normalsNeedUpdate=!1,n.colorsNeedUpdate=!1,n.uvsNeedUpdate=!1,n.groupsNeedUpdate=!1,n=r}if(n.verticesNeedUpdate===!0){var a=this.attributes.position;a!==void 0&&(a.copyVector3sArray(n.vertices),a.needsUpdate=!0),n.verticesNeedUpdate=!1}if(n.normalsNeedUpdate===!0){var a=this.attributes.normal;a!==void 0&&(a.copyVector3sArray(n.normals),a.needsUpdate=!0),n.normalsNeedUpdate=!1}if(n.colorsNeedUpdate===!0){var a=this.attributes.color;a!==void 0&&(a.copyColorsArray(n.colors),a.needsUpdate=!0),n.colorsNeedUpdate=!1}if(n.uvsNeedUpdate){var a=this.attributes.uv;a!==void 0&&(a.copyVector2sArray(n.uvs),a.needsUpdate=!0),n.uvsNeedUpdate=!1}if(n.lineDistancesNeedUpdate){var a=this.attributes.lineDistance;a!==void 0&&(a.copyArray(n.lineDistances),a.needsUpdate=!0),n.lineDistancesNeedUpdate=!1}return n.groupsNeedUpdate&&(n.computeGroups(e.geometry),this.groups=n.groups,n.groupsNeedUpdate=!1),this},fromGeometry:function(e){return e.__directGeometry=new t.DirectGeometry().fromGeometry(e),this.fromDirectGeometry(e.__directGeometry)},fromDirectGeometry:function(e){var n=new Float32Array(e.vertices.length*3);if(this.addAttribute("position",new t.BufferAttribute(n,3).copyVector3sArray(e.vertices)),e.normals.length>0){var r=new Float32Array(e.normals.length*3);this.addAttribute("normal",new t.BufferAttribute(r,3).copyVector3sArray(e.normals))}if(e.colors.length>0){var a=new Float32Array(e.colors.length*3);this.addAttribute("color",new t.BufferAttribute(a,3).copyColorsArray(e.colors))}if(e.uvs.length>0){var s=new Float32Array(e.uvs.length*2);this.addAttribute("uv",new t.BufferAttribute(s,2).copyVector2sArray(e.uvs))}if(e.uvs2.length>0){var o=new Float32Array(e.uvs2.length*2);this.addAttribute("uv2",new t.BufferAttribute(o,2).copyVector2sArray(e.uvs2))}if(e.indices.length>0){var l=e.vertices.length>65535?Uint32Array:Uint16Array,c=new l(e.indices.length*3);this.setIndex(new t.BufferAttribute(c,1).copyIndicesArray(e.indices))}this.groups=e.groups;for(var u in e.morphTargets){for(var h=[],d=e.morphTargets[u],g=0,m=d.length;g<m;g++){var p=d[g],v=new t.Float32Attribute(p.length*3,3);h.push(v.copyVector3sArray(p))}this.morphAttributes[u]=h}if(e.skinIndices.length>0){var x=new t.Float32Attribute(e.skinIndices.length*4,4);this.addAttribute("skinIndex",x.copyVector4sArray(e.skinIndices))}if(e.skinWeights.length>0){var _=new t.Float32Attribute(e.skinWeights.length*4,4);this.addAttribute("skinWeight",_.copyVector4sArray(e.skinWeights))}return e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),this},computeBoundingBox:function(){this.boundingBox===null&&(this.boundingBox=new t.Box3);var e=this.attributes.position.array;e!==void 0?this.boundingBox.setFromArray(e):this.boundingBox.makeEmpty(),(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox: Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)},computeBoundingSphere:function(){var e=new t.Box3,n=new t.Vector3;return function(){this.boundingSphere===null&&(this.boundingSphere=new t.Sphere);var a=this.attributes.position.array;if(a){var s=this.boundingSphere.center;e.setFromArray(a),e.center(s);for(var o=0,l=0,c=a.length;l<c;l+=3)n.fromArray(a,l),o=Math.max(o,s.distanceToSquared(n));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}}(),computeFaceNormals:function(){},computeVertexNormals:function(){var e=this.index,n=this.attributes,r=this.groups;if(n.position){var a=n.position.array;if(n.normal===void 0)this.addAttribute("normal",new t.BufferAttribute(new Float32Array(a.length),3));else for(var s=n.normal.array,o=0,l=s.length;o<l;o++)s[o]=0;var c=n.normal.array,u,h,d,g=new t.Vector3,m=new t.Vector3,p=new t.Vector3,v=new t.Vector3,x=new t.Vector3;if(e){var _=e.array;r.length===0&&this.addGroup(0,_.length);for(var b=0,y=r.length;b<y;++b)for(var w=r[b],E=w.start,M=w.count,o=E,l=E+M;o<l;o+=3)u=_[o+0]*3,h=_[o+1]*3,d=_[o+2]*3,g.fromArray(a,u),m.fromArray(a,h),p.fromArray(a,d),v.subVectors(p,m),x.subVectors(g,m),v.cross(x),c[u]+=v.x,c[u+1]+=v.y,c[u+2]+=v.z,c[h]+=v.x,c[h+1]+=v.y,c[h+2]+=v.z,c[d]+=v.x,c[d+1]+=v.y,c[d+2]+=v.z}else for(var o=0,l=a.length;o<l;o+=9)g.fromArray(a,o),m.fromArray(a,o+3),p.fromArray(a,o+6),v.subVectors(p,m),x.subVectors(g,m),v.cross(x),c[o]=v.x,c[o+1]=v.y,c[o+2]=v.z,c[o+3]=v.x,c[o+4]=v.y,c[o+5]=v.z,c[o+6]=v.x,c[o+7]=v.y,c[o+8]=v.z;this.normalizeNormals(),n.normal.needsUpdate=!0}},merge:function(e,n){if(!(e instanceof t.BufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);return}n===void 0&&(n=0);var r=this.attributes;for(var a in r)if(e.attributes[a]!==void 0)for(var s=r[a],o=s.array,l=e.attributes[a],c=l.array,u=l.itemSize,h=0,d=u*n;h<c.length;h++,d++)o[d]=c[h];return this},normalizeNormals:function(){for(var e=this.attributes.normal.array,n,r,a,s,o=0,l=e.length;o<l;o+=3)n=e[o],r=e[o+1],a=e[o+2],s=1/Math.sqrt(n*n+r*r+a*a),e[o]*=s,e[o+1]*=s,e[o+2]*=s},toNonIndexed:function(){if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): Geometry is already non-indexed."),this;var e=new t.BufferGeometry,n=this.index.array,r=this.attributes;for(var a in r){for(var s=r[a],o=s.array,l=s.itemSize,c=new o.constructor(n.length*l),u=0,h=0,d=0,g=n.length;d<g;d++){u=n[d]*l;for(var m=0;m<l;m++)c[h++]=o[u++]}e.addAttribute(a,new t.BufferAttribute(c,l))}return e},toJSON:function(){var e={metadata:{version:4.4,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),this.parameters!==void 0){var n=this.parameters;for(var r in n)n[r]!==void 0&&(e[r]=n[r]);return e}e.data={attributes:{}};var a=this.index;if(a!==null){var s=Array.prototype.slice.call(a.array);e.data.index={type:a.array.constructor.name,array:s}}var o=this.attributes;for(var r in o){var l=o[r],s=Array.prototype.slice.call(l.array);e.data.attributes[r]={itemSize:l.itemSize,type:l.array.constructor.name,array:s,normalized:l.normalized}}var c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));var u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e},clone:function(){return new t.BufferGeometry().copy(this)},copy:function(e){var n=e.index;n!==null&&this.setIndex(n.clone());var r=e.attributes;for(var a in r){var s=r[a];this.addAttribute(a,s.clone())}for(var o=e.groups,l=0,c=o.length;l<c;l++){var u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}return this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),t.BufferGeometry.MaxIndex=65535,t.InstancedBufferGeometry=function(){t.BufferGeometry.call(this),this.type="InstancedBufferGeometry",this.maxInstancedCount=void 0},t.InstancedBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.InstancedBufferGeometry.prototype.constructor=t.InstancedBufferGeometry,t.InstancedBufferGeometry.prototype.addGroup=function(e,n,r){this.groups.push({start:e,count:n,instances:r})},t.InstancedBufferGeometry.prototype.copy=function(e){var n=e.index;n!==null&&this.setIndex(n.clone());var r=e.attributes;for(var a in r){var s=r[a];this.addAttribute(a,s.clone())}for(var o=e.groups,l=0,c=o.length;l<c;l++){var u=o[l];this.addGroup(u.start,u.count,u.instances)}return this},t.Uniform=function(e){typeof e=="string"&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),e=arguments[1]),this.value=e,this.dynamic=!1},t.Uniform.prototype={constructor:t.Uniform,onUpdate:function(e){return this.dynamic=!0,this.onUpdateCallback=e,this}},t.AnimationAction=function(){throw new Error("THREE.AnimationAction: Use mixer.clipAction for construction.")},t.AnimationAction._new=function(n,r,a){this._mixer=n,this._clip=r,this._localRoot=a||null;for(var s=r.tracks,o=s.length,l=new Array(o),c={endingStart:t.ZeroCurvatureEnding,endingEnd:t.ZeroCurvatureEnding},u=0;u!==o;++u){var h=s[u].createInterpolant(null);l[u]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=l,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=t.LoopRepeat,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0},t.AnimationAction._new.prototype={constructor:t.AnimationAction._new,play:function(){return this._mixer._activateAction(this),this},stop:function(){return this._mixer._deactivateAction(this),this.reset()},reset:function(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()},isRunning:function(){return this._startTime,this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)},isScheduled:function(){return this._mixer._isActiveAction(this)},startAt:function(e){return this._startTime=e,this},setLoop:function(e,n){return this.loop=e,this.repetitions=n,this},setEffectiveWeight:function(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()},getEffectiveWeight:function(){return this._effectiveWeight},fadeIn:function(e){return this._scheduleFading(e,0,1)},fadeOut:function(e){return this._scheduleFading(e,1,0)},crossFadeFrom:function(e,n,r){if(this._mixer,e.fadeOut(n),this.fadeIn(n),r){var a=this._clip.duration,s=e._clip.duration,o=s/a,l=a/s;e.warp(1,o,n),this.warp(l,1,n)}return this},crossFadeTo:function(e,n,r){return e.crossFadeFrom(this,n,r)},stopFading:function(){var e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this},setEffectiveTimeScale:function(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()},getEffectiveTimeScale:function(){return this._effectiveTimeScale},setDuration:function(e){return this.timeScale=this._clip.duration/e,this.stopWarping()},syncWith:function(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()},halt:function(e){return this.warp(this._effectiveTimeScale,0,e)},warp:function(e,n,r){var a=this._mixer,s=a.time,o=this._timeScaleInterpolant,l=this.timeScale;o===null&&(o=a._lendControlInterpolant(),this._timeScaleInterpolant=o);var c=o.parameterPositions,u=o.sampleValues;return c[0]=s,c[1]=s+r,u[0]=e/l,u[1]=n/l,this},stopWarping:function(){var e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this},getMixer:function(){return this._mixer},getClip:function(){return this._clip},getRoot:function(){return this._localRoot||this._mixer._root},_update:function(e,n,r,a){var s=this._startTime;if(s!==null){var o=(e-s)*r;if(o<0||r===0)return;this._startTime=null,n=r*o}n*=this._updateTimeScale(e);var l=this._updateTime(n),c=this._updateWeight(e);if(c>0)for(var u=this._interpolants,h=this._propertyBindings,d=0,g=u.length;d!==g;++d)u[d].evaluate(l),h[d].accumulate(a,c)},_updateWeight:function(e){var n=0;if(this.enabled){n=this.weight;var r=this._weightInterpolant;if(r!==null){var a=r.evaluate(e)[0];n*=a,e>r.parameterPositions[1]&&(this.stopFading(),a===0&&(this.enabled=!1))}}return this._effectiveWeight=n,n},_updateTimeScale:function(e){var n=0;if(!this.paused){n=this.timeScale;var r=this._timeScaleInterpolant;if(r!==null){var a=r.evaluate(e)[0];n*=a,e>r.parameterPositions[1]&&(this.stopWarping(),n===0?this.paused=!0:this.timeScale=n)}}return this._effectiveTimeScale=n,n},_updateTime:function(e){var n=this.time+e;if(e===0)return n;var r=this._clip.duration,a=this.loop,s=this._loopCount;if(a===t.LoopOnce){s===-1&&(this.loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=r)n=r;else if(n<0)n=0;else break e;this.clampWhenFinished?this.paused=!0:this.enabled=!1,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{var o=a===t.LoopPingPong;if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),n>=r||n<0){var l=Math.floor(n/r);n-=r*l,s+=Math.abs(l);var c=this.repetitions-s;if(c<0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?r:0,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===0){var u=e<0;this._setEndings(u,!u,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}if(o&&(s&1)===1)return this.time=n,r-n}return this.time=n,n},_setEndings:function(e,n,r){var a=this._interpolantSettings;r?(a.endingStart=t.ZeroSlopeEnding,a.endingEnd=t.ZeroSlopeEnding):(e?a.endingStart=this.zeroSlopeAtStart?t.ZeroSlopeEnding:t.ZeroCurvatureEnding:a.endingStart=t.WrapAroundEnding,n?a.endingEnd=this.zeroSlopeAtEnd?t.ZeroSlopeEnding:t.ZeroCurvatureEnding:a.endingEnd=t.WrapAroundEnding)},_scheduleFading:function(e,n,r){var a=this._mixer,s=a.time,o=this._weightInterpolant;o===null&&(o=a._lendControlInterpolant(),this._weightInterpolant=o);var l=o.parameterPositions,c=o.sampleValues;return l[0]=s,c[0]=n,l[1]=s+e,c[1]=r,this}},t.AnimationClip=function(e,n,r){this.name=e,this.tracks=r,this.duration=n!==void 0?n:-1,this.uuid=t.Math.generateUUID(),this.duration<0&&this.resetDuration(),this.trim(),this.optimize()},t.AnimationClip.prototype={constructor:t.AnimationClip,resetDuration:function(){for(var e=this.tracks,n=0,r=0,a=e.length;r!==a;++r){var s=this.tracks[r];n=Math.max(n,s.times[s.times.length-1])}this.duration=n},trim:function(){for(var e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this},optimize:function(){for(var e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}},Object.assign(t.AnimationClip,{parse:function(e){for(var n=[],r=e.tracks,a=1/(e.fps||1),s=0,o=r.length;s!==o;++s)n.push(t.KeyframeTrack.parse(r[s]).scale(a));return new t.AnimationClip(e.name,e.duration,n)},toJSON:function(e){for(var n=[],r=e.tracks,a={name:e.name,duration:e.duration,tracks:n},s=0,o=r.length;s!==o;++s)n.push(t.KeyframeTrack.toJSON(r[s]));return a},CreateFromMorphTargetSequence:function(e,n,r,a){for(var s=n.length,o=[],l=0;l<s;l++){var c=[],u=[];c.push((l+s-1)%s,l,(l+1)%s),u.push(0,1,0);var h=t.AnimationUtils.getKeyframeOrder(c);c=t.AnimationUtils.sortedArray(c,1,h),u=t.AnimationUtils.sortedArray(u,1,h),!a&&c[0]===0&&(c.push(s),u.push(u[0])),o.push(new t.NumberKeyframeTrack(".morphTargetInfluences["+n[l].name+"]",c,u).scale(1/r))}return new t.AnimationClip(e,-1,o)},findByName:function(e,n){var r=e;if(!Array.isArray(e)){var a=e;r=a.geometry&&a.geometry.animations||a.animations}for(var s=0;s<r.length;s++)if(r[s].name===n)return r[s];return null},CreateClipsFromMorphTargetSequences:function(e,n,r){for(var a={},s=/^([\w-]*?)([\d]+)$/,o=0,l=e.length;o<l;o++){var c=e[o],u=c.name.match(s);if(u&&u.length>1){var h=u[1],d=a[h];d||(a[h]=d=[]),d.push(c)}}var g=[];for(var h in a)g.push(t.AnimationClip.CreateFromMorphTargetSequence(h,a[h],n,r));return g},parseAnimation:function(e,n,r){if(!e)return console.error("  no animation in JSONLoader data"),null;for(var a=function(E,M,A,L,I){if(A.length!==0){var N=[],P=[];t.AnimationUtils.flattenJSON(A,N,P,L),N.length!==0&&I.push(new E(M,N,P))}},s=[],o=e.name||"default",l=e.length||-1,c=e.fps||30,u=e.hierarchy||[],h=0;h<u.length;h++){var d=u[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){for(var g={},m=0;m<d.length;m++)if(d[m].morphTargets)for(var p=0;p<d[m].morphTargets.length;p++)g[d[m].morphTargets[p]]=-1;for(var v in g){for(var x=[],_=[],p=0;p!==d[m].morphTargets.length;++p){var b=d[m];x.push(b.time),_.push(b.morphTarget===v?1:0)}s.push(new t.NumberKeyframeTrack(".morphTargetInfluence["+v+"]",x,_))}l=g.length*(c||1)}else{var y=".bones["+n[h].name+"]";a(t.VectorKeyframeTrack,y+".position",d,"pos",s),a(t.QuaternionKeyframeTrack,y+".quaternion",d,"rot",s),a(t.VectorKeyframeTrack,y+".scale",d,"scl",s)}}if(s.length===0)return null;var w=new t.AnimationClip(o,l,s);return w}}),t.AnimationMixer=function(e){this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1},Object.assign(t.AnimationMixer.prototype,t.EventDispatcher.prototype,{clipAction:function(e,n){var r=n||this._root,a=r.uuid,s=typeof e=="string"?t.AnimationClip.findByName(r,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(l!==void 0){var u=l.actionByRoot[a];if(u!==void 0)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;var h=new t.AnimationMixer._Action(this,s,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h},existingAction:function(e,n){var r=n||this._root,a=r.uuid,s=typeof e=="string"?t.AnimationClip.findByName(r,e):e,o=s?s.uuid:e,l=this._actionsByClip[o];return l!==void 0&&l.actionByRoot[a]||null},stopAllAction:function(){var e=this._actions,n=this._nActiveActions,r=this._bindings,a=this._nActiveBindings;this._nActiveActions=0,this._nActiveBindings=0;for(var s=0;s!==n;++s)e[s].reset();for(var s=0;s!==a;++s)r[s].useCount=0;return this},update:function(e){e*=this.timeScale;for(var n=this._actions,r=this._nActiveActions,a=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1,l=0;l!==r;++l){var c=n[l];c.enabled&&c._update(a,e,s,o)}for(var u=this._bindings,h=this._nActiveBindings,l=0;l!==h;++l)u[l].apply(o);return this},getRoot:function(){return this._root},uncacheClip:function(e){var n=this._actions,r=e.uuid,a=this._actionsByClip,s=a[r];if(s!==void 0){for(var o=s.knownActions,l=0,c=o.length;l!==c;++l){var u=o[l];this._deactivateAction(u);var h=u._cacheIndex,d=n[n.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,d._cacheIndex=h,n[h]=d,n.pop(),this._removeInactiveBindingsForAction(u)}delete a[r]}},uncacheRoot:function(e){var n=e.uuid,r=this._actionsByClip;for(var a in r){var s=r[a].actionByRoot,o=s[n];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}var l=this._bindingsByRootAndName,c=l[n];if(c!==void 0)for(var u in c){var h=c[u];h.restoreOriginalState(),this._removeInactiveBinding(h)}},uncacheAction:function(e,n){var r=this.existingAction(e,n);r!==null&&(this._deactivateAction(r),this._removeInactiveAction(r))}}),t.AnimationMixer._Action=t.AnimationAction._new,Object.assign(t.AnimationMixer.prototype,{_bindAction:function(e,n){var r=e._localRoot||this._root,a=e._clip.tracks,s=a.length,o=e._propertyBindings,l=e._interpolants,c=r.uuid,u=this._bindingsByRootAndName,h=u[c];h===void 0&&(h={},u[c]=h);for(var d=0;d!==s;++d){var g=a[d],m=g.name,p=h[m];if(p!==void 0)o[d]=p;else{if(p=o[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,m));continue}var v=n&&n._propertyBindings[d].binding.parsedPath;p=new t.PropertyMixer(t.PropertyBinding.create(r,m,v),g.ValueTypeName,g.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,m),o[d]=p}l[d].resultBuffer=p.buffer}},_activateAction:function(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){var n=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,n)}for(var s=e._propertyBindings,o=0,l=s.length;o!==l;++o){var c=s[o];c.useCount++===0&&(this._lendBinding(c),c.saveOriginalState())}this._lendAction(e)}},_deactivateAction:function(e){if(this._isActiveAction(e)){for(var n=e._propertyBindings,r=0,a=n.length;r!==a;++r){var s=n[r];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}},_initMemoryManager:function(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;var e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}},_isActiveAction:function(e){var n=e._cacheIndex;return n!==null&&n<this._nActiveActions},_addInactiveAction:function(e,n,r){var a=this._actions,s=this._actionsByClip,o=s[n];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[n]=o;else{var l=o.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=a.length,a.push(e),o.actionByRoot[r]=e},_removeInactiveAction:function(e){var n=this._actions,r=n[n.length-1],a=e._cacheIndex;r._cacheIndex=a,n[a]=r,n.pop(),e._cacheIndex=null;var s=e._clip.uuid,o=this._actionsByClip,l=o[s],c=l.knownActions,u=c[c.length-1],h=e._byClipCacheIndex;u._byClipCacheIndex=h,c[h]=u,c.pop(),e._byClipCacheIndex=null;var d=l.actionByRoot,g=(n._localRoot||this._root).uuid;delete d[g],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)},_removeInactiveBindingsForAction:function(e){for(var n=e._propertyBindings,r=0,a=n.length;r!==a;++r){var s=n[r];--s.referenceCount===0&&this._removeInactiveBinding(s)}},_lendAction:function(e){var n=this._actions,r=e._cacheIndex,a=this._nActiveActions++,s=n[a];e._cacheIndex=a,n[a]=e,s._cacheIndex=r,n[r]=s},_takeBackAction:function(e){var n=this._actions,r=e._cacheIndex,a=--this._nActiveActions,s=n[a];e._cacheIndex=a,n[a]=e,s._cacheIndex=r,n[r]=s},_addInactiveBinding:function(e,n,r){var a=this._bindingsByRootAndName,s=a[n],o=this._bindings;s===void 0&&(s={},a[n]=s),s[r]=e,e._cacheIndex=o.length,o.push(e)},_removeInactiveBinding:function(e){var n=this._bindings,r=e.binding,a=r.rootNode.uuid,s=r.path,o=this._bindingsByRootAndName,l=o[a],c=n[n.length-1],u=e._cacheIndex;c._cacheIndex=u,n[u]=c,n.pop(),delete l[s];e:{for(var h in l)break e;delete o[a]}},_lendBinding:function(e){var n=this._bindings,r=e._cacheIndex,a=this._nActiveBindings++,s=n[a];e._cacheIndex=a,n[a]=e,s._cacheIndex=r,n[r]=s},_takeBackBinding:function(e){var n=this._bindings,r=e._cacheIndex,a=--this._nActiveBindings,s=n[a];e._cacheIndex=a,n[a]=e,s._cacheIndex=r,n[r]=s},_lendControlInterpolant:function(){var e=this._controlInterpolants,n=this._nActiveControlInterpolants++,r=e[n];return r===void 0&&(r=new t.LinearInterpolant(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),r.__cacheIndex=n,e[n]=r),r},_takeBackControlInterpolant:function(e){var n=this._controlInterpolants,r=e.__cacheIndex,a=--this._nActiveControlInterpolants,s=n[a];e.__cacheIndex=a,n[a]=e,s.__cacheIndex=r,n[r]=s},_controlInterpolantsResultBuffer:new Float32Array(1)}),t.AnimationObjectGroup=function(e){this.uuid=t.Math.generateUUID(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;var n={};this._indicesByUUID=n;for(var r=0,a=arguments.length;r!==a;++r)n[arguments[r].uuid]=r;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};var s=this;this.stats={objects:{get total(){return s._objects.length},get inUse(){return this.total-s.nCachedObjects_}},get bindingsPerObject(){return s._bindings.length}}},t.AnimationObjectGroup.prototype={constructor:t.AnimationObjectGroup,add:function(e){for(var n=this._objects,r=n.length,a=this.nCachedObjects_,s=this._indicesByUUID,o=this._paths,l=this._parsedPaths,c=this._bindings,u=c.length,h=0,d=arguments.length;h!==d;++h){var g=arguments[h],m=g.uuid,p=s[m];if(p===void 0){p=r++,s[m]=p,n.push(g);for(var v=0,x=u;v!==x;++v)c[v].push(new t.PropertyBinding(g,o[v],l[v]))}else if(p<a){var _=n[p],b=--a,y=n[b];s[y.uuid]=p,n[p]=y,s[m]=b,n[b]=g;for(var v=0,x=u;v!==x;++v){var w=c[v],E=w[b],M=w[p];w[p]=E,M===void 0&&(M=new t.PropertyBinding(g,o[v],l[v])),w[b]=M}}else n[p]!==_&&console.error("Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes...")}this.nCachedObjects_=a},remove:function(e){var n=this._objects;n.length;for(var r=this.nCachedObjects_,a=this._indicesByUUID,s=this._bindings,o=s.length,l=0,c=arguments.length;l!==c;++l){var u=arguments[l],h=u.uuid,d=a[h];if(d!==void 0&&d>=r){var g=r++,m=n[g];a[m.uuid]=d,n[d]=m,a[h]=g,n[g]=u;for(var p=0,v=o;p!==v;++p){var x=s[p],_=x[g],b=x[d];x[d]=_,x[g]=b}}}this.nCachedObjects_=r},uncache:function(e){for(var n=this._objects,r=n.length,a=this.nCachedObjects_,s=this._indicesByUUID,o=this._bindings,l=o.length,c=0,u=arguments.length;c!==u;++c){var h=arguments[c],d=h.uuid,g=s[d];if(g!==void 0)if(delete s[d],g<a){var m=--a,p=n[m],v=--r,x=n[v];s[p.uuid]=g,n[g]=p,s[x.uuid]=m,n[m]=x,n.pop();for(var _=0,b=l;_!==b;++_){var y=o[_],w=y[m],E=y[v];y[g]=w,y[m]=E,y.pop()}}else{var v=--r,x=n[v];s[x.uuid]=g,n[g]=x,n.pop();for(var _=0,b=l;_!==b;++_){var y=o[_];y[g]=y[v],y.pop()}}}this.nCachedObjects_=a},subscribe_:function(e,n){var r=this._bindingsIndicesByPath,a=r[e],s=this._bindings;if(a!==void 0)return s[a];var o=this._paths,l=this._parsedPaths,c=this._objects,u=c.length,h=this.nCachedObjects_,d=new Array(u);a=s.length,r[e]=a,o.push(e),l.push(n),s.push(d);for(var g=h,m=c.length;g!==m;++g){var p=c[g];d[g]=new t.PropertyBinding(p,e,n)}return d},unsubscribe_:function(e){var n=this._bindingsIndicesByPath,r=n[e];if(r!==void 0){var a=this._paths,s=this._parsedPaths,o=this._bindings,l=o.length-1,c=o[l],u=e[l];n[u]=r,o[r]=c,o.pop(),s[r]=s[l],s.pop(),a[r]=a[l],a.pop()}}},t.AnimationUtils={arraySlice:function(e,n,r){return t.AnimationUtils.isTypedArray(e)?new e.constructor(e.subarray(n,r)):e.slice(n,r)},convertArray:function(e,n,r){return!e||!r&&e.constructor===n?e:typeof n.BYTES_PER_ELEMENT=="number"?new n(e):Array.prototype.slice.call(e)},isTypedArray:function(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)},getKeyframeOrder:function(e){function n(o,l){return e[o]-e[l]}for(var r=e.length,a=new Array(r),s=0;s!==r;++s)a[s]=s;return a.sort(n),a},sortedArray:function(e,n,r){for(var a=e.length,s=new e.constructor(a),o=0,l=0;l!==a;++o)for(var c=r[o]*n,u=0;u!==n;++u)s[l++]=e[c+u];return s},flattenJSON:function(e,n,r,a){for(var s=1,o=e[0];o!==void 0&&o[a]===void 0;)o=e[s++];if(o!==void 0){var l=o[a];if(l!==void 0)if(Array.isArray(l))do l=o[a],l!==void 0&&(n.push(o.time),r.push.apply(r,l)),o=e[s++];while(o!==void 0);else if(l.toArray!==void 0)do l=o[a],l!==void 0&&(n.push(o.time),l.toArray(r,r.length)),o=e[s++];while(o!==void 0);else do l=o[a],l!==void 0&&(n.push(o.time),r.push(l)),o=e[s++];while(o!==void 0)}}},t.KeyframeTrack=function(e,n,r,a){if(e===void 0)throw new Error("track name is undefined");if(n===void 0||n.length===0)throw new Error("no keyframes in track named "+e);this.name=e,this.times=t.AnimationUtils.convertArray(n,this.TimeBufferType),this.values=t.AnimationUtils.convertArray(r,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation),this.validate(),this.optimize()},t.KeyframeTrack.prototype={constructor:t.KeyframeTrack,TimeBufferType:Float32Array,ValueBufferType:Float32Array,DefaultInterpolation:t.InterpolateLinear,InterpolantFactoryMethodDiscrete:function(e){return new t.DiscreteInterpolant(this.times,this.values,this.getValueSize(),e)},InterpolantFactoryMethodLinear:function(e){return new t.LinearInterpolant(this.times,this.values,this.getValueSize(),e)},InterpolantFactoryMethodSmooth:function(e){return new t.CubicInterpolant(this.times,this.values,this.getValueSize(),e)},setInterpolation:function(e){var n;switch(e){case t.InterpolateDiscrete:n=this.InterpolantFactoryMethodDiscrete;break;case t.InterpolateLinear:n=this.InterpolantFactoryMethodLinear;break;case t.InterpolateSmooth:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){var r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);console.warn(r);return}this.createInterpolant=n},getInterpolation:function(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return t.InterpolateDiscrete;case this.InterpolantFactoryMethodLinear:return t.InterpolateLinear;case this.InterpolantFactoryMethodSmooth:return t.InterpolateSmooth}},getValueSize:function(){return this.values.length/this.times.length},shift:function(e){if(e!==0)for(var n=this.times,r=0,a=n.length;r!==a;++r)n[r]+=e;return this},scale:function(e){if(e!==1)for(var n=this.times,r=0,a=n.length;r!==a;++r)n[r]*=e;return this},trim:function(e,n){for(var r=this.times,a=r.length,s=0,o=a-1;s!==a&&r[s]<e;)++s;for(;o!==-1&&r[o]>n;)--o;if(++o,s!==0||o!==a){s>=o&&(o=Math.max(o,1),s=o-1);var l=this.getValueSize();this.times=t.AnimationUtils.arraySlice(r,s,o),this.values=t.AnimationUtils.arraySlice(this.values,s*l,o*l)}return this},validate:function(){var e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("invalid value size in track",this),e=!1);var r=this.times,a=this.values,s=r.length;s===0&&(console.error("track is empty",this),e=!1);for(var o=null,l=0;l!==s;l++){var c=r[l];if(typeof c=="number"&&isNaN(c)){console.error("time is not a valid number",this,l,c),e=!1;break}if(o!==null&&o>c){console.error("out of order keys",this,l,c,o),e=!1;break}o=c}if(a!==void 0&&t.AnimationUtils.isTypedArray(a))for(var l=0,u=a.length;l!==u;++l){var h=a[l];if(isNaN(h)){console.error("value is not a valid number",this,l,h),e=!1;break}}return e},optimize:function(){for(var e=this.times,n=this.values,r=this.getValueSize(),a=1,s=1,o=e.length-1;s<=o;++s){var l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==c[0]))for(var h=s*r,d=h-r,g=h+r,m=0;m!==r;++m){var p=n[h+m];if(p!==n[d+m]||p!==n[g+m]){l=!0;break}}if(l){if(s!==a){e[a]=e[s];for(var v=s*r,x=a*r,m=0;m!==r;++m)n[x+m]=n[v+m]}++a}}return a!==e.length&&(this.times=t.AnimationUtils.arraySlice(e,0,a),this.values=t.AnimationUtils.arraySlice(n,0,a*r)),this}},Object.assign(t.KeyframeTrack,{parse:function(e){if(e.type===void 0)throw new Error("track type undefined, can not parse");var n=t.KeyframeTrack._getTrackTypeForValueTypeName(e.type);if(e.times===void 0){var r=[],a=[];t.AnimationUtils.flattenJSON(e.keys,r,a,"value"),e.times=r,e.values=a}return n.parse!==void 0?n.parse(e):new n(e.name,e.times,e.values,e.interpolation)},toJSON:function(e){var n=e.constructor,r;if(n.toJSON!==void 0)r=n.toJSON(e);else{r={name:e.name,times:t.AnimationUtils.convertArray(e.times,Array),values:t.AnimationUtils.convertArray(e.values,Array)};var a=e.getInterpolation();a!==e.DefaultInterpolation&&(r.interpolation=a)}return r.type=e.ValueTypeName,r},_getTrackTypeForValueTypeName:function(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return t.NumberKeyframeTrack;case"vector":case"vector2":case"vector3":case"vector4":return t.VectorKeyframeTrack;case"color":return t.ColorKeyframeTrack;case"quaternion":return t.QuaternionKeyframeTrack;case"bool":case"boolean":return t.BooleanKeyframeTrack;case"string":return t.StringKeyframeTrack}throw new Error("Unsupported typeName: "+e)}}),t.PropertyBinding=function(e,n,r){this.path=n,this.parsedPath=r||t.PropertyBinding.parseTrackName(n),this.node=t.PropertyBinding.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e},t.PropertyBinding.prototype={constructor:t.PropertyBinding,getValue:function(n,r){this.bind(),this.getValue(n,r)},setValue:function(n,r){this.bind(),this.setValue(n,r)},bind:function(){var e=this.node,n=this.parsedPath,r=n.objectName,a=n.propertyName,s=n.propertyIndex;if(e||(e=t.PropertyBinding.findNode(this.rootNode,n.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("  trying to update node for track: "+this.path+" but it wasn't found.");return}if(r){var o=n.objectIndex;switch(r){case"materials":if(!e.material){console.error("  can not bind to material as node does not have a material",this);return}if(!e.material.materials){console.error("  can not bind to material.materials as node.material does not have a materials array",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("  can not bind to bones as node does not have a skeleton",this);return}e=e.skeleton.bones;for(var l=0;l<e.length;l++)if(e[l].name===o){o=l;break}break;default:if(e[r]===void 0){console.error("  can not bind to objectName of node, undefined",this);return}e=e[r]}if(o!==void 0){if(e[o]===void 0){console.error("  trying to bind to objectIndex of objectName, but is undefined:",this,e);return}e=e[o]}}var c=e[a];if(!c){var u=n.nodeName;console.error("  trying to update property for track: "+u+"."+a+" but it wasn't found.",e);return}var h=this.Versioning.None;e.needsUpdate!==void 0?(h=this.Versioning.NeedsUpdate,this.targetObject=e):e.matrixWorldNeedsUpdate!==void 0&&(h=this.Versioning.MatrixWorldNeedsUpdate,this.targetObject=e);var d=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("  can not bind to morphTargetInfluences becasuse node does not have a geometry",this);return}if(!e.geometry.morphTargets){console.error("  can not bind to morphTargetInfluences becasuse node does not have a geometry.morphTargets",this);return}for(var l=0;l<this.node.geometry.morphTargets.length;l++)if(e.geometry.morphTargets[l].name===s){s=l;break}}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):c.length!==void 0?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=a;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]},unbind:function(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Object.assign(t.PropertyBinding.prototype,{_getValue_unavailable:function(){},_setValue_unavailable:function(){},_getValue_unbound:t.PropertyBinding.prototype.getValue,_setValue_unbound:t.PropertyBinding.prototype.setValue,BindingType:{Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Versioning:{None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},GetterByBindingType:[function(n,r){n[r]=this.node[this.propertyName]},function(n,r){for(var a=this.resolvedProperty,s=0,o=a.length;s!==o;++s)n[r++]=a[s]},function(n,r){n[r]=this.resolvedProperty[this.propertyIndex]},function(n,r){this.resolvedProperty.toArray(n,r)}],SetterByBindingTypeAndVersioning:[[function(n,r){this.node[this.propertyName]=n[r]},function(n,r){this.node[this.propertyName]=n[r],this.targetObject.needsUpdate=!0},function(n,r){this.node[this.propertyName]=n[r],this.targetObject.matrixWorldNeedsUpdate=!0}],[function(n,r){for(var a=this.resolvedProperty,s=0,o=a.length;s!==o;++s)a[s]=n[r++]},function(n,r){for(var a=this.resolvedProperty,s=0,o=a.length;s!==o;++s)a[s]=n[r++];this.targetObject.needsUpdate=!0},function(n,r){for(var a=this.resolvedProperty,s=0,o=a.length;s!==o;++s)a[s]=n[r++];this.targetObject.matrixWorldNeedsUpdate=!0}],[function(n,r){this.resolvedProperty[this.propertyIndex]=n[r]},function(n,r){this.resolvedProperty[this.propertyIndex]=n[r],this.targetObject.needsUpdate=!0},function(n,r){this.resolvedProperty[this.propertyIndex]=n[r],this.targetObject.matrixWorldNeedsUpdate=!0}],[function(n,r){this.resolvedProperty.fromArray(n,r)},function(n,r){this.resolvedProperty.fromArray(n,r),this.targetObject.needsUpdate=!0},function(n,r){this.resolvedProperty.fromArray(n,r),this.targetObject.matrixWorldNeedsUpdate=!0}]]}),t.PropertyBinding.Composite=function(e,n,r){var a=r||t.PropertyBinding.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,a)},t.PropertyBinding.Composite.prototype={constructor:t.PropertyBinding.Composite,getValue:function(e,n){this.bind();var r=this._targetGroup.nCachedObjects_,a=this._bindings[r];a!==void 0&&a.getValue(e,n)},setValue:function(e,n){for(var r=this._bindings,a=this._targetGroup.nCachedObjects_,s=r.length;a!==s;++a)r[a].setValue(e,n)},bind:function(){for(var e=this._bindings,n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].bind()},unbind:function(){for(var e=this._bindings,n=this._targetGroup.nCachedObjects_,r=e.length;n!==r;++n)e[n].unbind()}},t.PropertyBinding.create=function(e,n,r){return e instanceof t.AnimationObjectGroup?new t.PropertyBinding.Composite(e,n,r):new t.PropertyBinding(e,n,r)},t.PropertyBinding.parseTrackName=function(e){var n=/^(([\w]+\/)*)([\w-\d]+)?(\.([\w]+)(\[([\w\d\[\]\_.:\- ]+)\])?)?(\.([\w.]+)(\[([\w\d\[\]\_. ]+)\])?)$/,r=n.exec(e);if(!r)throw new Error("cannot parse trackName at all: "+e);r.index===n.lastIndex&&n.lastIndex++;var a={nodeName:r[3],objectName:r[5],objectIndex:r[7],propertyName:r[9],propertyIndex:r[11]};if(a.propertyName===null||a.propertyName.length===0)throw new Error("can not parse propertyName from trackName: "+e);return a},t.PropertyBinding.findNode=function(e,n){if(!n||n===""||n==="root"||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){var r=function(l){for(var c=0;c<l.bones.length;c++){var u=l.bones[c];if(u.name===n)return u}return null},a=r(e.skeleton);if(a)return a}if(e.children){var s=function(l){for(var c=0;c<l.length;c++){var u=l[c];if(u.name===n||u.uuid===n)return u;var h=s(u.children);if(h)return h}return null},o=s(e.children);if(o)return o}return null},t.PropertyMixer=function(e,n,r){this.binding=e,this.valueSize=r;var a=Float64Array,s;switch(n){case"quaternion":s=this._slerp;break;case"string":case"bool":a=Array,s=this._select;break;default:s=this._lerp}this.buffer=new a(r*4),this._mixBufferRegion=s,this.cumulativeWeight=0,this.useCount=0,this.referenceCount=0},t.PropertyMixer.prototype={constructor:t.PropertyMixer,accumulate:function(e,n){var r=this.buffer,a=this.valueSize,s=e*a+a,o=this.cumulativeWeight;if(o===0){for(var l=0;l!==a;++l)r[s+l]=r[l];o=n}else{o+=n;var c=n/o;this._mixBufferRegion(r,s,0,c,a)}this.cumulativeWeight=o},apply:function(e){var n=this.valueSize,r=this.buffer,a=e*n+n,s=this.cumulativeWeight,o=this.binding;if(this.cumulativeWeight=0,s<1){var l=n*3;this._mixBufferRegion(r,a,l,1-s,n)}for(var c=n,u=n+n;c!==u;++c)if(r[c]!==r[c+n]){o.setValue(r,a);break}},saveOriginalState:function(){var e=this.binding,n=this.buffer,r=this.valueSize,a=r*3;e.getValue(n,a);for(var s=r,o=a;s!==o;++s)n[s]=n[a+s%r];this.cumulativeWeight=0},restoreOriginalState:function(){var e=this.valueSize*3;this.binding.setValue(this.buffer,e)},_select:function(e,n,r,a,s){if(a>=.5)for(var o=0;o!==s;++o)e[n+o]=e[r+o]},_slerp:function(e,n,r,a,s){t.Quaternion.slerpFlat(e,n,e,n,e,r,a)},_lerp:function(e,n,r,a,s){for(var o=1-a,l=0;l!==s;++l){var c=n+l;e[c]=e[c]*o+e[r+l]*a}}},t.BooleanKeyframeTrack=function(e,n,r){t.KeyframeTrack.call(this,e,n,r)},t.BooleanKeyframeTrack.prototype=Object.assign(Object.create(t.KeyframeTrack.prototype),{constructor:t.BooleanKeyframeTrack,ValueTypeName:"bool",ValueBufferType:Array,DefaultInterpolation:t.InterpolateDiscrete,InterpolantFactoryMethodLinear:void 0,InterpolantFactoryMethodSmooth:void 0}),t.ColorKeyframeTrack=function(e,n,r,a){t.KeyframeTrack.call(this,e,n,r,a)},t.ColorKeyframeTrack.prototype=Object.assign(Object.create(t.KeyframeTrack.prototype),{constructor:t.ColorKeyframeTrack,ValueTypeName:"color"}),t.NumberKeyframeTrack=function(e,n,r,a){t.KeyframeTrack.call(this,e,n,r,a)},t.NumberKeyframeTrack.prototype=Object.assign(Object.create(t.KeyframeTrack.prototype),{constructor:t.NumberKeyframeTrack,ValueTypeName:"number"}),t.QuaternionKeyframeTrack=function(e,n,r,a){t.KeyframeTrack.call(this,e,n,r,a)},t.QuaternionKeyframeTrack.prototype=Object.assign(Object.create(t.KeyframeTrack.prototype),{constructor:t.QuaternionKeyframeTrack,ValueTypeName:"quaternion",DefaultInterpolation:t.InterpolateLinear,InterpolantFactoryMethodLinear:function(e){return new t.QuaternionLinearInterpolant(this.times,this.values,this.getValueSize(),e)},InterpolantFactoryMethodSmooth:void 0}),t.StringKeyframeTrack=function(e,n,r,a){t.KeyframeTrack.call(this,e,n,r,a)},t.StringKeyframeTrack.prototype=Object.assign(Object.create(t.KeyframeTrack.prototype),{constructor:t.StringKeyframeTrack,ValueTypeName:"string",ValueBufferType:Array,DefaultInterpolation:t.InterpolateDiscrete,InterpolantFactoryMethodLinear:void 0,InterpolantFactoryMethodSmooth:void 0}),t.VectorKeyframeTrack=function(e,n,r,a){t.KeyframeTrack.call(this,e,n,r,a)},t.VectorKeyframeTrack.prototype=Object.assign(Object.create(t.KeyframeTrack.prototype),{constructor:t.VectorKeyframeTrack,ValueTypeName:"vector"}),t.Audio=function(e){t.Object3D.call(this),this.type="Audio",this.context=e.context,this.source=this.context.createBufferSource(),this.source.onended=this.onEnded.bind(this),this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.startTime=0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.sourceType="empty",this.filters=[]},t.Audio.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Audio,getOutput:function(){return this.gain},setNodeSource:function(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this},setBuffer:function(e){return this.source.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this},play:function(){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}var e=this.context.createBufferSource();return e.buffer=this.source.buffer,e.loop=this.source.loop,e.onended=this.source.onended,e.start(0,this.startTime),e.playbackRate.value=this.playbackRate,this.isPlaying=!0,this.source=e,this.connect()},pause:function(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.source.stop(),this.startTime=this.context.currentTime,this},stop:function(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.source.stop(),this.startTime=0,this},connect:function(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(var e=1,n=this.filters.length;e<n;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this},disconnect:function(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(var e=1,n=this.filters.length;e<n;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this},getFilters:function(){return this.filters},setFilters:function(e){return e||(e=[]),this.isPlaying===!0?(this.disconnect(),this.filters=e,this.connect()):this.filters=e,this},getFilter:function(){return this.getFilters()[0]},setFilter:function(e){return this.setFilters(e?[e]:[])},setPlaybackRate:function(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&(this.source.playbackRate.value=this.playbackRate),this},getPlaybackRate:function(){return this.playbackRate},onEnded:function(){this.isPlaying=!1},getLoop:function(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.source.loop},setLoop:function(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this.source.loop=e},getVolume:function(){return this.gain.gain.value},setVolume:function(e){return this.gain.gain.value=e,this}}),t.AudioAnalyser=function(e,n){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=n!==void 0?n:2048,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)},Object.assign(t.AudioAnalyser.prototype,{getFrequencyData:function(){return this.analyser.getByteFrequencyData(this.data),this.data},getAverageFrequency:function(){for(var e=0,n=this.getFrequencyData(),r=0;r<n.length;r++)e+=n[r];return e/n.length}}),Object.defineProperty(t,"AudioContext",{get:function(){var e;return function(){return e===void 0&&(e=new(window.AudioContext||window.webkitAudioContext)),e}}()}),t.PositionalAudio=function(e){t.Audio.call(this,e),this.panner=this.context.createPanner(),this.panner.connect(this.gain)},t.PositionalAudio.prototype=Object.assign(Object.create(t.Audio.prototype),{constructor:t.PositionalAudio,getOutput:function(){return this.panner},getRefDistance:function(){return this.panner.refDistance},setRefDistance:function(e){this.panner.refDistance=e},getRolloffFactor:function(){return this.panner.rolloffFactor},setRolloffFactor:function(e){this.panner.rolloffFactor=e},getDistanceModel:function(){return this.panner.distanceModel},setDistanceModel:function(e){this.panner.distanceModel=e},getMaxDistance:function(){return this.panner.maxDistance},setMaxDistance:function(e){this.panner.maxDistance=e},updateMatrixWorld:function(){var e=new t.Vector3;return function(r){t.Object3D.prototype.updateMatrixWorld.call(this,r),e.setFromMatrixPosition(this.matrixWorld),this.panner.setPosition(e.x,e.y,e.z)}}()}),t.AudioListener=function(){t.Object3D.call(this),this.type="AudioListener",this.context=t.AudioContext,this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null},t.AudioListener.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.AudioListener,getInput:function(){return this.gain},removeFilter:function(){this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null)},getFilter:function(){return this.filter},setFilter:function(e){this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination)},getMasterVolume:function(){return this.gain.gain.value},setMasterVolume:function(e){this.gain.gain.value=e},updateMatrixWorld:function(){var e=new t.Vector3,n=new t.Quaternion,r=new t.Vector3,a=new t.Vector3;return function(o){t.Object3D.prototype.updateMatrixWorld.call(this,o);var l=this.context.listener,c=this.up;this.matrixWorld.decompose(e,n,r),a.set(0,0,-1).applyQuaternion(n),l.setPosition(e.x,e.y,e.z),l.setOrientation(a.x,a.y,a.z,c.x,c.y,c.z)}}()}),t.Camera=function(){t.Object3D.call(this),this.type="Camera",this.matrixWorldInverse=new t.Matrix4,this.projectionMatrix=new t.Matrix4},t.Camera.prototype=Object.create(t.Object3D.prototype),t.Camera.prototype.constructor=t.Camera,t.Camera.prototype.getWorldDirection=function(){var e=new t.Quaternion;return function(n){var r=n||new t.Vector3;return this.getWorldQuaternion(e),r.set(0,0,-1).applyQuaternion(e)}}(),t.Camera.prototype.lookAt=function(){var e=new t.Matrix4;return function(n){e.lookAt(this.position,n,this.up),this.quaternion.setFromRotationMatrix(e)}}(),t.Camera.prototype.clone=function(){return new this.constructor().copy(this)},t.Camera.prototype.copy=function(e){return t.Object3D.prototype.copy.call(this,e),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this},t.CubeCamera=function(e,n,r){t.Object3D.call(this),this.type="CubeCamera";var a=90,s=1,o=new t.PerspectiveCamera(a,s,e,n);o.up.set(0,-1,0),o.lookAt(new t.Vector3(1,0,0)),this.add(o);var l=new t.PerspectiveCamera(a,s,e,n);l.up.set(0,-1,0),l.lookAt(new t.Vector3(-1,0,0)),this.add(l);var c=new t.PerspectiveCamera(a,s,e,n);c.up.set(0,0,1),c.lookAt(new t.Vector3(0,1,0)),this.add(c);var u=new t.PerspectiveCamera(a,s,e,n);u.up.set(0,0,-1),u.lookAt(new t.Vector3(0,-1,0)),this.add(u);var h=new t.PerspectiveCamera(a,s,e,n);h.up.set(0,-1,0),h.lookAt(new t.Vector3(0,0,1)),this.add(h);var d=new t.PerspectiveCamera(a,s,e,n);d.up.set(0,-1,0),d.lookAt(new t.Vector3(0,0,-1)),this.add(d);var g={format:t.RGBFormat,magFilter:t.LinearFilter,minFilter:t.LinearFilter};this.renderTarget=new t.WebGLRenderTargetCube(r,r,g),this.updateCubeMap=function(m,p){this.parent===null&&this.updateMatrixWorld();var v=this.renderTarget,x=v.texture.generateMipmaps;v.texture.generateMipmaps=!1,v.activeCubeFace=0,m.render(p,o,v),v.activeCubeFace=1,m.render(p,l,v),v.activeCubeFace=2,m.render(p,c,v),v.activeCubeFace=3,m.render(p,u,v),v.activeCubeFace=4,m.render(p,h,v),v.texture.generateMipmaps=x,v.activeCubeFace=5,m.render(p,d,v),m.setRenderTarget(null)}},t.CubeCamera.prototype=Object.create(t.Object3D.prototype),t.CubeCamera.prototype.constructor=t.CubeCamera,t.OrthographicCamera=function(e,n,r,a,s,o){t.Camera.call(this),this.type="OrthographicCamera",this.zoom=1,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=s!==void 0?s:.1,this.far=o!==void 0?o:2e3,this.updateProjectionMatrix()},t.OrthographicCamera.prototype=Object.assign(Object.create(t.Camera.prototype),{constructor:t.OrthographicCamera,copy:function(e){return t.Camera.prototype.copy.call(this,e),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this},updateProjectionMatrix:function(){var e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;this.projectionMatrix.makeOrthographic(r-e,r+e,a+n,a-n,this.near,this.far)},toJSON:function(e){var n=t.Object3D.prototype.toJSON.call(this,e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,n}}),t.PerspectiveCamera=function(e,n,r,a){t.Camera.call(this),this.type="PerspectiveCamera",this.fov=e!==void 0?e:50,this.zoom=1,this.near=r!==void 0?r:.1,this.far=a!==void 0?a:2e3,this.focus=10,this.aspect=n!==void 0?n:1,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()},t.PerspectiveCamera.prototype=Object.assign(Object.create(t.Camera.prototype),{constructor:t.PerspectiveCamera,copy:function(e){return t.Camera.prototype.copy.call(this,e),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this},setFocalLength:function(e){var n=.5*this.getFilmHeight()/e;this.fov=t.Math.RAD2DEG*2*Math.atan(n),this.updateProjectionMatrix()},getFocalLength:function(){var e=Math.tan(t.Math.DEG2RAD*.5*this.fov);return .5*this.getFilmHeight()/e},getEffectiveFOV:function(){return t.Math.RAD2DEG*2*Math.atan(Math.tan(t.Math.DEG2RAD*.5*this.fov)/this.zoom)},getFilmWidth:function(){return this.filmGauge*Math.min(this.aspect,1)},getFilmHeight:function(){return this.filmGauge/Math.max(this.aspect,1)},setViewOffset:function(e,n,r,a,s,o){this.aspect=e/n,this.view={fullWidth:e,fullHeight:n,offsetX:r,offsetY:a,width:s,height:o},this.updateProjectionMatrix()},clearViewOffset:function(){this.view=null,this.updateProjectionMatrix()},updateProjectionMatrix:function(){var e=this.near,n=e*Math.tan(t.Math.DEG2RAD*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,s=-.5*a,o=this.view;if(o!==null){var l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*a/l,n-=o.offsetY*r/c,a*=o.width/l,r*=o.height/c}var u=this.filmOffset;u!==0&&(s+=e*u/this.getFilmWidth()),this.projectionMatrix.makeFrustum(s,s+a,n-r,n,e,this.far)},toJSON:function(e){var n=t.Object3D.prototype.toJSON.call(this,e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}),t.StereoCamera=function(){this.type="StereoCamera",this.aspect=1,this.cameraL=new t.PerspectiveCamera,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new t.PerspectiveCamera,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1},Object.assign(t.StereoCamera.prototype,{update:function(){var e,n,r,a,s,o=new t.Matrix4,l=new t.Matrix4;return function(u){var h=e!==u.focus||n!==u.fov||r!==u.aspect*this.aspect||a!==u.near||s!==u.far;if(h){e=u.focus,n=u.fov,r=u.aspect*this.aspect,a=u.near,s=u.far;var d=u.projectionMatrix.clone(),g=.064/2,m=g*a/e,p=a*Math.tan(t.Math.DEG2RAD*n*.5),v,x;l.elements[12]=-g,o.elements[12]=g,v=-p*r+m,x=p*r+m,d.elements[0]=2*a/(x-v),d.elements[8]=(x+v)/(x-v),this.cameraL.projectionMatrix.copy(d),v=-p*r-m,x=p*r-m,d.elements[0]=2*a/(x-v),d.elements[8]=(x+v)/(x-v),this.cameraR.projectionMatrix.copy(d)}this.cameraL.matrixWorld.copy(u.matrixWorld).multiply(l),this.cameraR.matrixWorld.copy(u.matrixWorld).multiply(o)}}()}),t.Light=function(e,n){t.Object3D.call(this),this.type="Light",this.color=new t.Color(e),this.intensity=n!==void 0?n:1,this.receiveShadow=void 0},t.Light.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Light,copy:function(e){return t.Object3D.prototype.copy.call(this,e),this.color.copy(e.color),this.intensity=e.intensity,this},toJSON:function(e){var n=t.Object3D.prototype.toJSON.call(this,e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),n}}),t.LightShadow=function(e){this.camera=e,this.bias=0,this.radius=1,this.mapSize=new t.Vector2(512,512),this.map=null,this.matrix=new t.Matrix4},Object.assign(t.LightShadow.prototype,{copy:function(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this},clone:function(){return new this.constructor().copy(this)}}),t.AmbientLight=function(e,n){t.Light.call(this,e,n),this.type="AmbientLight",this.castShadow=void 0},t.AmbientLight.prototype=Object.assign(Object.create(t.Light.prototype),{constructor:t.AmbientLight}),t.DirectionalLight=function(e,n){t.Light.call(this,e,n),this.type="DirectionalLight",this.position.set(0,1,0),this.updateMatrix(),this.target=new t.Object3D,this.shadow=new t.DirectionalLightShadow},t.DirectionalLight.prototype=Object.assign(Object.create(t.Light.prototype),{constructor:t.DirectionalLight,copy:function(e){return t.Light.prototype.copy.call(this,e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}),t.DirectionalLightShadow=function(e){t.LightShadow.call(this,new t.OrthographicCamera(-5,5,5,-5,.5,500))},t.DirectionalLightShadow.prototype=Object.assign(Object.create(t.LightShadow.prototype),{constructor:t.DirectionalLightShadow}),t.HemisphereLight=function(e,n,r){t.Light.call(this,e,r),this.type="HemisphereLight",this.castShadow=void 0,this.position.set(0,1,0),this.updateMatrix(),this.groundColor=new t.Color(n)},t.HemisphereLight.prototype=Object.assign(Object.create(t.Light.prototype),{constructor:t.HemisphereLight,copy:function(e){return t.Light.prototype.copy.call(this,e),this.groundColor.copy(e.groundColor),this}}),t.PointLight=function(e,n,r,a){t.Light.call(this,e,n),this.type="PointLight",Object.defineProperty(this,"power",{get:function(){return this.intensity*4*Math.PI},set:function(s){this.intensity=s/(4*Math.PI)}}),this.distance=r!==void 0?r:0,this.decay=a!==void 0?a:1,this.shadow=new t.LightShadow(new t.PerspectiveCamera(90,1,.5,500))},t.PointLight.prototype=Object.assign(Object.create(t.Light.prototype),{constructor:t.PointLight,copy:function(e){return t.Light.prototype.copy.call(this,e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}),t.SpotLight=function(e,n,r,a,s,o){t.Light.call(this,e,n),this.type="SpotLight",this.position.set(0,1,0),this.updateMatrix(),this.target=new t.Object3D,Object.defineProperty(this,"power",{get:function(){return this.intensity*Math.PI},set:function(l){this.intensity=l/Math.PI}}),this.distance=r!==void 0?r:0,this.angle=a!==void 0?a:Math.PI/3,this.penumbra=s!==void 0?s:0,this.decay=o!==void 0?o:1,this.shadow=new t.SpotLightShadow},t.SpotLight.prototype=Object.assign(Object.create(t.Light.prototype),{constructor:t.SpotLight,copy:function(e){return t.Light.prototype.copy.call(this,e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}),t.SpotLightShadow=function(){t.LightShadow.call(this,new t.PerspectiveCamera(50,1,.5,500))},t.SpotLightShadow.prototype=Object.assign(Object.create(t.LightShadow.prototype),{constructor:t.SpotLightShadow,update:function(e){var n=t.Math.RAD2DEG*2*e.angle,r=this.mapSize.width/this.mapSize.height,a=e.distance||500,s=this.camera;(n!==s.fov||r!==s.aspect||a!==s.far)&&(s.fov=n,s.aspect=r,s.far=a,s.updateProjectionMatrix())}}),t.AudioLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.AudioLoader.prototype={constructor:t.AudioLoader,load:function(e,n,r,a){var s=new t.XHRLoader(this.manager);s.setResponseType("arraybuffer"),s.load(e,function(o){var l=t.AudioContext;l.decodeAudioData(o,function(c){n(c)})},r,a)}},t.Cache={enabled:!1,files:{},add:function(e,n){this.enabled!==!1&&(this.files[e]=n)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},t.Loader=function(){this.onLoadStart=function(){},this.onLoadProgress=function(){},this.onLoadComplete=function(){}},t.Loader.prototype={constructor:t.Loader,crossOrigin:void 0,extractUrlBase:function(e){var n=e.split("/");return n.length===1?"./":(n.pop(),n.join("/")+"/")},initMaterials:function(e,n,r){for(var a=[],s=0;s<e.length;++s)a[s]=this.createMaterial(e[s],n,r);return a},createMaterial:function(){var e,n,r;return function(a,s,o){e===void 0&&(e=new t.Color),n===void 0&&(n=new t.TextureLoader),r===void 0&&(r=new t.MaterialLoader);var l={};function c(g,m,p,v,x){var _=s+g,b=t.Loader.Handlers.get(_),y;b!==null?y=b.load(_):(n.setCrossOrigin(o),y=n.load(_)),m!==void 0&&(y.repeat.fromArray(m),m[0]!==1&&(y.wrapS=t.RepeatWrapping),m[1]!==1&&(y.wrapT=t.RepeatWrapping)),p!==void 0&&y.offset.fromArray(p),v!==void 0&&(v[0]==="repeat"&&(y.wrapS=t.RepeatWrapping),v[0]==="mirror"&&(y.wrapS=t.MirroredRepeatWrapping),v[1]==="repeat"&&(y.wrapT=t.RepeatWrapping),v[1]==="mirror"&&(y.wrapT=t.MirroredRepeatWrapping)),x!==void 0&&(y.anisotropy=x);var w=t.Math.generateUUID();return l[w]=y,w}var u={uuid:t.Math.generateUUID(),type:"MeshLambertMaterial"};for(var h in a){var d=a[h];switch(h){case"DbgColor":case"DbgIndex":case"opticalDensity":case"illumination":break;case"DbgName":u.name=d;break;case"blending":u.blending=t[d];break;case"colorAmbient":case"mapAmbient":console.warn("THREE.Loader.createMaterial:",h,"is no longer supported.");break;case"colorDiffuse":u.color=e.fromArray(d).getHex();break;case"colorSpecular":u.specular=e.fromArray(d).getHex();break;case"colorEmissive":u.emissive=e.fromArray(d).getHex();break;case"specularCoef":u.shininess=d;break;case"shading":d.toLowerCase()==="basic"&&(u.type="MeshBasicMaterial"),d.toLowerCase()==="phong"&&(u.type="MeshPhongMaterial");break;case"mapDiffuse":u.map=c(d,a.mapDiffuseRepeat,a.mapDiffuseOffset,a.mapDiffuseWrap,a.mapDiffuseAnisotropy);break;case"mapDiffuseRepeat":case"mapDiffuseOffset":case"mapDiffuseWrap":case"mapDiffuseAnisotropy":break;case"mapLight":u.lightMap=c(d,a.mapLightRepeat,a.mapLightOffset,a.mapLightWrap,a.mapLightAnisotropy);break;case"mapLightRepeat":case"mapLightOffset":case"mapLightWrap":case"mapLightAnisotropy":break;case"mapAO":u.aoMap=c(d,a.mapAORepeat,a.mapAOOffset,a.mapAOWrap,a.mapAOAnisotropy);break;case"mapAORepeat":case"mapAOOffset":case"mapAOWrap":case"mapAOAnisotropy":break;case"mapBump":u.bumpMap=c(d,a.mapBumpRepeat,a.mapBumpOffset,a.mapBumpWrap,a.mapBumpAnisotropy);break;case"mapBumpScale":u.bumpScale=d;break;case"mapBumpRepeat":case"mapBumpOffset":case"mapBumpWrap":case"mapBumpAnisotropy":break;case"mapNormal":u.normalMap=c(d,a.mapNormalRepeat,a.mapNormalOffset,a.mapNormalWrap,a.mapNormalAnisotropy);break;case"mapNormalFactor":u.normalScale=[d,d];break;case"mapNormalRepeat":case"mapNormalOffset":case"mapNormalWrap":case"mapNormalAnisotropy":break;case"mapSpecular":u.specularMap=c(d,a.mapSpecularRepeat,a.mapSpecularOffset,a.mapSpecularWrap,a.mapSpecularAnisotropy);break;case"mapSpecularRepeat":case"mapSpecularOffset":case"mapSpecularWrap":case"mapSpecularAnisotropy":break;case"mapAlpha":u.alphaMap=c(d,a.mapAlphaRepeat,a.mapAlphaOffset,a.mapAlphaWrap,a.mapAlphaAnisotropy);break;case"mapAlphaRepeat":case"mapAlphaOffset":case"mapAlphaWrap":case"mapAlphaAnisotropy":break;case"flipSided":u.side=t.BackSide;break;case"doubleSided":u.side=t.DoubleSide;break;case"transparency":console.warn("THREE.Loader.createMaterial: transparency has been renamed to opacity"),u.opacity=d;break;case"depthTest":case"depthWrite":case"colorWrite":case"opacity":case"reflectivity":case"transparent":case"visible":case"wireframe":u[h]=d;break;case"vertexColors":d===!0&&(u.vertexColors=t.VertexColors),d==="face"&&(u.vertexColors=t.FaceColors);break;default:console.error("THREE.Loader.createMaterial: Unsupported",h,d);break}}return u.type==="MeshBasicMaterial"&&delete u.emissive,u.type!=="MeshPhongMaterial"&&delete u.specular,u.opacity<1&&(u.transparent=!0),r.setTextures(l),r.parse(u)}}()},t.Loader.Handlers={handlers:[],add:function(e,n){this.handlers.push(e,n)},get:function(e){for(var n=this.handlers,r=0,a=n.length;r<a;r+=2){var s=n[r],o=n[r+1];if(s.test(e))return o}return null}},t.XHRLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.XHRLoader.prototype={constructor:t.XHRLoader,load:function(e,n,r,a){this.path!==void 0&&(e=this.path+e);var s=this,o=t.Cache.get(e);if(o!==void 0)return n&&setTimeout(function(){n(o)},0),o;var l=new XMLHttpRequest;return l.overrideMimeType("text/plain"),l.open("GET",e,!0),l.addEventListener("load",function(c){var u=c.target.response;t.Cache.add(e,u),this.status===200?(n&&n(u),s.manager.itemEnd(e)):this.status===0?(console.warn("THREE.XHRLoader: HTTP Status 0 received."),n&&n(u),s.manager.itemEnd(e)):(a&&a(c),s.manager.itemError(e))},!1),r!==void 0&&l.addEventListener("progress",function(c){r(c)},!1),l.addEventListener("error",function(c){a&&a(c),s.manager.itemError(e)},!1),this.responseType!==void 0&&(l.responseType=this.responseType),this.withCredentials!==void 0&&(l.withCredentials=this.withCredentials),l.send(null),s.manager.itemStart(e),l},setPath:function(e){this.path=e},setResponseType:function(e){this.responseType=e},setWithCredentials:function(e){this.withCredentials=e}},t.FontLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.FontLoader.prototype={constructor:t.FontLoader,load:function(e,n,r,a){var s=this,o=new t.XHRLoader(this.manager);o.load(e,function(l){var c;try{c=JSON.parse(l)}catch{console.warn("THREE.FontLoader: typeface.js support is being deprecated. Use typeface.json instead."),c=JSON.parse(l.substring(65,l.length-2))}var u=s.parse(c);n&&n(u)},r,a)},parse:function(e){return new t.Font(e)}},t.ImageLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.ImageLoader.prototype={constructor:t.ImageLoader,load:function(e,n,r,a){this.path!==void 0&&(e=this.path+e);var s=this,o=t.Cache.get(e);if(o!==void 0)return s.manager.itemStart(e),n?setTimeout(function(){n(o),s.manager.itemEnd(e)},0):s.manager.itemEnd(e),o;var l=document.createElement("img");return l.addEventListener("load",function(c){t.Cache.add(e,this),n&&n(this),s.manager.itemEnd(e)},!1),r!==void 0&&l.addEventListener("progress",function(c){r(c)},!1),l.addEventListener("error",function(c){a&&a(c),s.manager.itemError(e)},!1),this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l},setCrossOrigin:function(e){this.crossOrigin=e},setPath:function(e){this.path=e}},t.JSONLoader=function(e){typeof e=="boolean"&&(console.warn("THREE.JSONLoader: showStatus parameter has been removed from constructor."),e=void 0),this.manager=e!==void 0?e:t.DefaultLoadingManager,this.withCredentials=!1},t.JSONLoader.prototype={constructor:t.JSONLoader,get statusDomElement(){return this._statusDomElement===void 0&&(this._statusDomElement=document.createElement("div")),console.warn("THREE.JSONLoader: .statusDomElement has been removed."),this._statusDomElement},load:function(e,n,r,a){var s=this,o=this.texturePath&&typeof this.texturePath=="string"?this.texturePath:t.Loader.prototype.extractUrlBase(e),l=new t.XHRLoader(this.manager);l.setWithCredentials(this.withCredentials),l.load(e,function(c){var u=JSON.parse(c),h=u.metadata;if(h!==void 0){var d=h.type;if(d!==void 0){if(d.toLowerCase()==="object"){console.error("THREE.JSONLoader: "+e+" should be loaded with THREE.ObjectLoader instead.");return}if(d.toLowerCase()==="scene"){console.error("THREE.JSONLoader: "+e+" should be loaded with THREE.SceneLoader instead.");return}}}var g=s.parse(u,o);n(g.geometry,g.materials)},r,a)},setTexturePath:function(e){this.texturePath=e},parse:function(e,n){var r=new t.Geometry,a=e.scale!==void 0?1/e.scale:1;s(a),o(),l(a),c(),r.computeFaceNormals(),r.computeBoundingSphere();function s(h){function d(ie,ge){return ie&1<<ge}var g,m,p,v,x,_,b,y,w,E,M,A,L,I,N,P,U,k,V,j,R,q,X,H,Y,K,O,B=e.faces,F=e.vertices,Q=e.normals,ee=e.colors,$=0;if(e.uvs!==void 0){for(g=0;g<e.uvs.length;g++)e.uvs[g].length&&$++;for(g=0;g<$;g++)r.faceVertexUvs[g]=[]}for(v=0,x=F.length;v<x;)k=new t.Vector3,k.x=F[v++]*h,k.y=F[v++]*h,k.z=F[v++]*h,r.vertices.push(k);for(v=0,x=B.length;v<x;)if(E=B[v++],M=d(E,0),A=d(E,1),L=d(E,3),I=d(E,4),N=d(E,5),P=d(E,6),U=d(E,7),M){if(j=new t.Face3,j.a=B[v],j.b=B[v+1],j.c=B[v+3],R=new t.Face3,R.a=B[v+1],R.b=B[v+2],R.c=B[v+3],v+=4,A&&(w=B[v++],j.materialIndex=w,R.materialIndex=w),p=r.faces.length,L)for(g=0;g<$;g++)for(H=e.uvs[g],r.faceVertexUvs[g][p]=[],r.faceVertexUvs[g][p+1]=[],m=0;m<4;m++)y=B[v++],K=H[y*2],O=H[y*2+1],Y=new t.Vector2(K,O),m!==2&&r.faceVertexUvs[g][p].push(Y),m!==0&&r.faceVertexUvs[g][p+1].push(Y);if(I&&(b=B[v++]*3,j.normal.set(Q[b++],Q[b++],Q[b]),R.normal.copy(j.normal)),N)for(g=0;g<4;g++)b=B[v++]*3,X=new t.Vector3(Q[b++],Q[b++],Q[b]),g!==2&&j.vertexNormals.push(X),g!==0&&R.vertexNormals.push(X);if(P&&(_=B[v++],q=ee[_],j.color.setHex(q),R.color.setHex(q)),U)for(g=0;g<4;g++)_=B[v++],q=ee[_],g!==2&&j.vertexColors.push(new t.Color(q)),g!==0&&R.vertexColors.push(new t.Color(q));r.faces.push(j),r.faces.push(R)}else{if(V=new t.Face3,V.a=B[v++],V.b=B[v++],V.c=B[v++],A&&(w=B[v++],V.materialIndex=w),p=r.faces.length,L)for(g=0;g<$;g++)for(H=e.uvs[g],r.faceVertexUvs[g][p]=[],m=0;m<3;m++)y=B[v++],K=H[y*2],O=H[y*2+1],Y=new t.Vector2(K,O),r.faceVertexUvs[g][p].push(Y);if(I&&(b=B[v++]*3,V.normal.set(Q[b++],Q[b++],Q[b])),N)for(g=0;g<3;g++)b=B[v++]*3,X=new t.Vector3(Q[b++],Q[b++],Q[b]),V.vertexNormals.push(X);if(P&&(_=B[v++],V.color.setHex(ee[_])),U)for(g=0;g<3;g++)_=B[v++],V.vertexColors.push(new t.Color(ee[_]));r.faces.push(V)}}function o(){var h=e.influencesPerVertex!==void 0?e.influencesPerVertex:2;if(e.skinWeights)for(var d=0,g=e.skinWeights.length;d<g;d+=h){var m=e.skinWeights[d],p=h>1?e.skinWeights[d+1]:0,v=h>2?e.skinWeights[d+2]:0,x=h>3?e.skinWeights[d+3]:0;r.skinWeights.push(new t.Vector4(m,p,v,x))}if(e.skinIndices)for(var d=0,g=e.skinIndices.length;d<g;d+=h){var _=e.skinIndices[d],b=h>1?e.skinIndices[d+1]:0,y=h>2?e.skinIndices[d+2]:0,w=h>3?e.skinIndices[d+3]:0;r.skinIndices.push(new t.Vector4(_,b,y,w))}r.bones=e.bones,r.bones&&r.bones.length>0&&(r.skinWeights.length!==r.skinIndices.length||r.skinIndices.length!==r.vertices.length)&&console.warn("When skinning, number of vertices ("+r.vertices.length+"), skinIndices ("+r.skinIndices.length+"), and skinWeights ("+r.skinWeights.length+") should match.")}function l(h){if(e.morphTargets!==void 0)for(var d=0,g=e.morphTargets.length;d<g;d++){r.morphTargets[d]={},r.morphTargets[d].name=e.morphTargets[d].name,r.morphTargets[d].vertices=[];for(var m=r.morphTargets[d].vertices,p=e.morphTargets[d].vertices,v=0,x=p.length;v<x;v+=3){var _=new t.Vector3;_.x=p[v]*h,_.y=p[v+1]*h,_.z=p[v+2]*h,m.push(_)}}if(e.morphColors!==void 0&&e.morphColors.length>0){console.warn('THREE.JSONLoader: "morphColors" no longer supported. Using them as face colors.');for(var b=r.faces,y=e.morphColors[0].colors,d=0,g=b.length;d<g;d++)b[d].color.fromArray(y,d*3)}}function c(){var h=[],d=[];e.animation!==void 0&&d.push(e.animation),e.animations!==void 0&&(e.animations.length?d=d.concat(e.animations):d.push(e.animations));for(var g=0;g<d.length;g++){var m=t.AnimationClip.parseAnimation(d[g],r.bones);m&&h.push(m)}if(r.morphTargets){var p=t.AnimationClip.CreateClipsFromMorphTargetSequences(r.morphTargets,10);h=h.concat(p)}h.length>0&&(r.animations=h)}if(e.materials===void 0||e.materials.length===0)return{geometry:r};var u=t.Loader.prototype.initMaterials(e.materials,n,this.crossOrigin);return{geometry:r,materials:u}}},t.LoadingManager=function(e,n,r){var a=this,s=!1,o=0,l=0;this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=r,this.itemStart=function(c){l++,s===!1&&a.onStart!==void 0&&a.onStart(c,o,l),s=!0},this.itemEnd=function(c){o++,a.onProgress!==void 0&&a.onProgress(c,o,l),o===l&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(c){a.onError!==void 0&&a.onError(c)}},t.DefaultLoadingManager=new t.LoadingManager,t.BufferGeometryLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.BufferGeometryLoader.prototype={constructor:t.BufferGeometryLoader,load:function(e,n,r,a){var s=this,o=new t.XHRLoader(s.manager);o.load(e,function(l){n(s.parse(JSON.parse(l)))},r,a)},parse:function(e){var n=new t.BufferGeometry,r=e.data.index,a={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(r!==void 0){var s=new a[r.type](r.array);n.setIndex(new t.BufferAttribute(s,1))}var o=e.data.attributes;for(var l in o){var c=o[l],s=new a[c.type](c.array);n.addAttribute(l,new t.BufferAttribute(s,c.itemSize,c.normalized))}var u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(var h=0,d=u.length;h!==d;++h){var g=u[h];n.addGroup(g.start,g.count,g.materialIndex)}var m=e.data.boundingSphere;if(m!==void 0){var p=new t.Vector3;m.center!==void 0&&p.fromArray(m.center),n.boundingSphere=new t.Sphere(p,m.radius)}return n}},t.MaterialLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager,this.textures={}},t.MaterialLoader.prototype={constructor:t.MaterialLoader,load:function(e,n,r,a){var s=this,o=new t.XHRLoader(s.manager);o.load(e,function(l){n(s.parse(JSON.parse(l)))},r,a)},setTextures:function(e){this.textures=e},getTexture:function(e){var n=this.textures;return n[e]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",e),n[e]},parse:function(e){var n=new t[e.type];if(e.uuid!==void 0&&(n.uuid=e.uuid),e.name!==void 0&&(n.name=e.name),e.color!==void 0&&n.color.setHex(e.color),e.roughness!==void 0&&(n.roughness=e.roughness),e.metalness!==void 0&&(n.metalness=e.metalness),e.emissive!==void 0&&n.emissive.setHex(e.emissive),e.specular!==void 0&&n.specular.setHex(e.specular),e.shininess!==void 0&&(n.shininess=e.shininess),e.uniforms!==void 0&&(n.uniforms=e.uniforms),e.vertexShader!==void 0&&(n.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(n.fragmentShader=e.fragmentShader),e.vertexColors!==void 0&&(n.vertexColors=e.vertexColors),e.shading!==void 0&&(n.shading=e.shading),e.blending!==void 0&&(n.blending=e.blending),e.side!==void 0&&(n.side=e.side),e.opacity!==void 0&&(n.opacity=e.opacity),e.transparent!==void 0&&(n.transparent=e.transparent),e.alphaTest!==void 0&&(n.alphaTest=e.alphaTest),e.depthTest!==void 0&&(n.depthTest=e.depthTest),e.depthWrite!==void 0&&(n.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(n.colorWrite=e.colorWrite),e.wireframe!==void 0&&(n.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=e.wireframeLinewidth),e.size!==void 0&&(n.size=e.size),e.sizeAttenuation!==void 0&&(n.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(n.map=this.getTexture(e.map)),e.alphaMap!==void 0&&(n.alphaMap=this.getTexture(e.alphaMap),n.transparent=!0),e.bumpMap!==void 0&&(n.bumpMap=this.getTexture(e.bumpMap)),e.bumpScale!==void 0&&(n.bumpScale=e.bumpScale),e.normalMap!==void 0&&(n.normalMap=this.getTexture(e.normalMap)),e.normalScale!==void 0){var r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),n.normalScale=new t.Vector2().fromArray(r)}if(e.displacementMap!==void 0&&(n.displacementMap=this.getTexture(e.displacementMap)),e.displacementScale!==void 0&&(n.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(n.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(n.roughnessMap=this.getTexture(e.roughnessMap)),e.metalnessMap!==void 0&&(n.metalnessMap=this.getTexture(e.metalnessMap)),e.emissiveMap!==void 0&&(n.emissiveMap=this.getTexture(e.emissiveMap)),e.emissiveIntensity!==void 0&&(n.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(n.specularMap=this.getTexture(e.specularMap)),e.envMap!==void 0&&(n.envMap=this.getTexture(e.envMap),n.combine=t.MultiplyOperation),e.reflectivity&&(n.reflectivity=e.reflectivity),e.lightMap!==void 0&&(n.lightMap=this.getTexture(e.lightMap)),e.lightMapIntensity!==void 0&&(n.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(n.aoMap=this.getTexture(e.aoMap)),e.aoMapIntensity!==void 0&&(n.aoMapIntensity=e.aoMapIntensity),e.materials!==void 0)for(var a=0,s=e.materials.length;a<s;a++)n.materials.push(this.parse(e.materials[a]));return n}},t.ObjectLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager,this.texturePath=""},t.ObjectLoader.prototype={constructor:t.ObjectLoader,load:function(e,n,r,a){this.texturePath===""&&(this.texturePath=e.substring(0,e.lastIndexOf("/")+1));var s=this,o=new t.XHRLoader(s.manager);o.load(e,function(l){s.parse(JSON.parse(l),n)},r,a)},setTexturePath:function(e){this.texturePath=e},setCrossOrigin:function(e){this.crossOrigin=e},parse:function(e,n){var r=this.parseGeometries(e.geometries),a=this.parseImages(e.images,function(){n!==void 0&&n(l)}),s=this.parseTextures(e.textures,a),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,r,o);return e.animations&&(l.animations=this.parseAnimations(e.animations)),(e.images===void 0||e.images.length===0)&&n!==void 0&&n(l),l},parseGeometries:function(e){var n={};if(e!==void 0)for(var r=new t.JSONLoader,a=new t.BufferGeometryLoader,s=0,o=e.length;s<o;s++){var l,c=e[s];switch(c.type){case"PlaneGeometry":case"PlaneBufferGeometry":l=new t[c.type](c.width,c.height,c.widthSegments,c.heightSegments);break;case"BoxGeometry":case"BoxBufferGeometry":case"CubeGeometry":l=new t[c.type](c.width,c.height,c.depth,c.widthSegments,c.heightSegments,c.depthSegments);break;case"CircleGeometry":case"CircleBufferGeometry":l=new t[c.type](c.radius,c.segments,c.thetaStart,c.thetaLength);break;case"CylinderGeometry":case"CylinderBufferGeometry":l=new t[c.type](c.radiusTop,c.radiusBottom,c.height,c.radialSegments,c.heightSegments,c.openEnded,c.thetaStart,c.thetaLength);break;case"ConeGeometry":case"ConeBufferGeometry":l=new t[c.type](c.radius,c.height,c.radialSegments,c.heightSegments,c.openEnded,c.thetaStart,c.thetaLength);break;case"SphereGeometry":case"SphereBufferGeometry":l=new t[c.type](c.radius,c.widthSegments,c.heightSegments,c.phiStart,c.phiLength,c.thetaStart,c.thetaLength);break;case"DodecahedronGeometry":case"IcosahedronGeometry":case"OctahedronGeometry":case"TetrahedronGeometry":l=new t[c.type](c.radius,c.detail);break;case"RingGeometry":case"RingBufferGeometry":l=new t[c.type](c.innerRadius,c.outerRadius,c.thetaSegments,c.phiSegments,c.thetaStart,c.thetaLength);break;case"TorusGeometry":case"TorusBufferGeometry":l=new t[c.type](c.radius,c.tube,c.radialSegments,c.tubularSegments,c.arc);break;case"TorusKnotGeometry":case"TorusKnotBufferGeometry":l=new t[c.type](c.radius,c.tube,c.tubularSegments,c.radialSegments,c.p,c.q);break;case"LatheGeometry":case"LatheBufferGeometry":l=new t[c.type](c.points,c.segments,c.phiStart,c.phiLength);break;case"BufferGeometry":l=a.parse(c);break;case"Geometry":l=r.parse(c.data,this.texturePath).geometry;break;default:console.warn('THREE.ObjectLoader: Unsupported geometry type "'+c.type+'"');continue}l.uuid=c.uuid,c.name!==void 0&&(l.name=c.name),n[c.uuid]=l}return n},parseMaterials:function(e,n){var r={};if(e!==void 0){var a=new t.MaterialLoader;a.setTextures(n);for(var s=0,o=e.length;s<o;s++){var l=a.parse(e[s]);r[l.uuid]=l}}return r},parseAnimations:function(e){for(var n=[],r=0;r<e.length;r++){var a=t.AnimationClip.parse(e[r]);n.push(a)}return n},parseImages:function(e,n){var r=this,a={};function s(g){return r.manager.itemStart(g),l.load(g,function(){r.manager.itemEnd(g)})}if(e!==void 0&&e.length>0){var o=new t.LoadingManager(n),l=new t.ImageLoader(o);l.setCrossOrigin(this.crossOrigin);for(var c=0,u=e.length;c<u;c++){var h=e[c],d=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(h.url)?h.url:r.texturePath+h.url;a[h.uuid]=s(d)}}return a},parseTextures:function(e,n){function r(u){return typeof u=="number"?u:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",u),t[u])}var a={};if(e!==void 0)for(var s=0,o=e.length;s<o;s++){var l=e[s];l.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',l.uuid),n[l.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",l.image);var c=new t.Texture(n[l.image]);c.needsUpdate=!0,c.uuid=l.uuid,l.name!==void 0&&(c.name=l.name),l.mapping!==void 0&&(c.mapping=r(l.mapping)),l.offset!==void 0&&(c.offset=new t.Vector2(l.offset[0],l.offset[1])),l.repeat!==void 0&&(c.repeat=new t.Vector2(l.repeat[0],l.repeat[1])),l.minFilter!==void 0&&(c.minFilter=r(l.minFilter)),l.magFilter!==void 0&&(c.magFilter=r(l.magFilter)),l.anisotropy!==void 0&&(c.anisotropy=l.anisotropy),Array.isArray(l.wrap)&&(c.wrapS=r(l.wrap[0]),c.wrapT=r(l.wrap[1])),a[l.uuid]=c}return a},parseObject:function(){var e=new t.Matrix4;return function(n,r,a){var s;function o(p){return r[p]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",p),r[p]}function l(p){if(p!==void 0)return a[p]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",p),a[p]}switch(n.type){case"Scene":s=new t.Scene;break;case"PerspectiveCamera":s=new t.PerspectiveCamera(n.fov,n.aspect,n.near,n.far),n.focus!==void 0&&(s.focus=n.focus),n.zoom!==void 0&&(s.zoom=n.zoom),n.filmGauge!==void 0&&(s.filmGauge=n.filmGauge),n.filmOffset!==void 0&&(s.filmOffset=n.filmOffset),n.view!==void 0&&(s.view=Object.assign({},n.view));break;case"OrthographicCamera":s=new t.OrthographicCamera(n.left,n.right,n.top,n.bottom,n.near,n.far);break;case"AmbientLight":s=new t.AmbientLight(n.color,n.intensity);break;case"DirectionalLight":s=new t.DirectionalLight(n.color,n.intensity);break;case"PointLight":s=new t.PointLight(n.color,n.intensity,n.distance,n.decay);break;case"SpotLight":s=new t.SpotLight(n.color,n.intensity,n.distance,n.angle,n.penumbra,n.decay);break;case"HemisphereLight":s=new t.HemisphereLight(n.color,n.groundColor,n.intensity);break;case"Mesh":var c=o(n.geometry),u=l(n.material);c.bones&&c.bones.length>0?s=new t.SkinnedMesh(c,u):s=new t.Mesh(c,u);break;case"LOD":s=new t.LOD;break;case"Line":s=new t.Line(o(n.geometry),l(n.material),n.mode);break;case"PointCloud":case"Points":s=new t.Points(o(n.geometry),l(n.material));break;case"Sprite":s=new t.Sprite(l(n.material));break;case"Group":s=new t.Group;break;default:s=new t.Object3D}if(s.uuid=n.uuid,n.name!==void 0&&(s.name=n.name),n.matrix!==void 0?(e.fromArray(n.matrix),e.decompose(s.position,s.quaternion,s.scale)):(n.position!==void 0&&s.position.fromArray(n.position),n.rotation!==void 0&&s.rotation.fromArray(n.rotation),n.scale!==void 0&&s.scale.fromArray(n.scale)),n.castShadow!==void 0&&(s.castShadow=n.castShadow),n.receiveShadow!==void 0&&(s.receiveShadow=n.receiveShadow),n.visible!==void 0&&(s.visible=n.visible),n.userData!==void 0&&(s.userData=n.userData),n.children!==void 0)for(var h in n.children)s.add(this.parseObject(n.children[h],r,a));if(n.type==="LOD")for(var d=n.levels,g=0;g<d.length;g++){var m=d[g],h=s.getObjectByProperty("uuid",m.object);h!==void 0&&s.addLevel(h,m.distance)}return s}}()},t.TextureLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.TextureLoader.prototype={constructor:t.TextureLoader,load:function(e,n,r,a){var s=new t.Texture,o=new t.ImageLoader(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,n!==void 0&&n(s)},r,a),s},setCrossOrigin:function(e){this.crossOrigin=e},setPath:function(e){this.path=e}},t.CubeTextureLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager},t.CubeTextureLoader.prototype={constructor:t.CubeTextureLoader,load:function(e,n,r,a){var s=new t.CubeTexture,o=new t.ImageLoader(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);var l=0;function c(h){o.load(e[h],function(d){s.images[h]=d,l++,l===6&&(s.needsUpdate=!0,n&&n(s))},void 0,a)}for(var u=0;u<e.length;++u)c(u);return s},setCrossOrigin:function(e){this.crossOrigin=e},setPath:function(e){this.path=e}},t.DataTextureLoader=t.BinaryTextureLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager,this._parser=null},t.BinaryTextureLoader.prototype={constructor:t.BinaryTextureLoader,load:function(e,n,r,a){var s=this,o=new t.DataTexture,l=new t.XHRLoader(this.manager);return l.setResponseType("arraybuffer"),l.load(e,function(c){var u=s._parser(c);u&&(u.image!==void 0?o.image=u.image:u.data!==void 0&&(o.image.width=u.width,o.image.height=u.height,o.image.data=u.data),o.wrapS=u.wrapS!==void 0?u.wrapS:t.ClampToEdgeWrapping,o.wrapT=u.wrapT!==void 0?u.wrapT:t.ClampToEdgeWrapping,o.magFilter=u.magFilter!==void 0?u.magFilter:t.LinearFilter,o.minFilter=u.minFilter!==void 0?u.minFilter:t.LinearMipMapLinearFilter,o.anisotropy=u.anisotropy!==void 0?u.anisotropy:1,u.format!==void 0&&(o.format=u.format),u.type!==void 0&&(o.type=u.type),u.mipmaps!==void 0&&(o.mipmaps=u.mipmaps),u.mipmapCount===1&&(o.minFilter=t.LinearFilter),o.needsUpdate=!0,n&&n(o,u))},r,a),o}},t.CompressedTextureLoader=function(e){this.manager=e!==void 0?e:t.DefaultLoadingManager,this._parser=null},t.CompressedTextureLoader.prototype={constructor:t.CompressedTextureLoader,load:function(e,n,r,a){var s=this,o=[],l=new t.CompressedTexture;l.image=o;var c=new t.XHRLoader(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer");function u(m){c.load(e[m],function(p){var v=s._parser(p,!0);o[m]={width:v.width,height:v.height,format:v.format,mipmaps:v.mipmaps},h+=1,h===6&&(v.mipmapCount===1&&(l.minFilter=t.LinearFilter),l.format=v.format,l.needsUpdate=!0,n&&n(l))},r,a)}if(Array.isArray(e))for(var h=0,d=0,g=e.length;d<g;++d)u(d);else c.load(e,function(m){var p=s._parser(m,!0);if(p.isCubemap)for(var v=p.mipmaps.length/p.mipmapCount,x=0;x<v;x++){o[x]={mipmaps:[]};for(var _=0;_<p.mipmapCount;_++)o[x].mipmaps.push(p.mipmaps[x*p.mipmapCount+_]),o[x].format=p.format,o[x].width=p.width,o[x].height=p.height}else l.image.width=p.width,l.image.height=p.height,l.mipmaps=p.mipmaps;p.mipmapCount===1&&(l.minFilter=t.LinearFilter),l.format=p.format,l.needsUpdate=!0,n&&n(l)},r,a);return l},setPath:function(e){this.path=e}},t.Material=function(){Object.defineProperty(this,"id",{value:t.MaterialIdCount++}),this.uuid=t.Math.generateUUID(),this.name="",this.type="Material",this.fog=!0,this.lights=!0,this.blending=t.NormalBlending,this.side=t.FrontSide,this.shading=t.SmoothShading,this.vertexColors=t.NoColors,this.opacity=1,this.transparent=!1,this.blendSrc=t.SrcAlphaFactor,this.blendDst=t.OneMinusSrcAlphaFactor,this.blendEquation=t.AddEquation,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=t.LessEqualDepth,this.depthTest=!0,this.depthWrite=!0,this.clippingPlanes=null,this.clipShadows=!1,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.alphaTest=0,this.premultipliedAlpha=!1,this.overdraw=0,this.visible=!0,this._needsUpdate=!0},t.Material.prototype={constructor:t.Material,get needsUpdate(){return this._needsUpdate},set needsUpdate(e){e===!0&&this.update(),this._needsUpdate=e},setValues:function(e){if(e!==void 0)for(var n in e){var r=e[n];if(r===void 0){console.warn("THREE.Material: '"+n+"' parameter is undefined.");continue}var a=this[n];if(a===void 0){console.warn("THREE."+this.type+": '"+n+"' is not a property of this material.");continue}a instanceof t.Color?a.set(r):a instanceof t.Vector3&&r instanceof t.Vector3?a.copy(r):n==="overdraw"?this[n]=Number(r):this[n]=r}},toJSON:function(e){var n=e===void 0;n&&(e={textures:{},images:{}});var r={metadata:{version:4.4,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color instanceof t.Color&&(r.color=this.color.getHex()),this.roughness!==.5&&(r.roughness=this.roughness),this.metalness!==.5&&(r.metalness=this.metalness),this.emissive instanceof t.Color&&(r.emissive=this.emissive.getHex()),this.specular instanceof t.Color&&(r.specular=this.specular.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.map instanceof t.Texture&&(r.map=this.map.toJSON(e).uuid),this.alphaMap instanceof t.Texture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap instanceof t.Texture&&(r.lightMap=this.lightMap.toJSON(e).uuid),this.bumpMap instanceof t.Texture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap instanceof t.Texture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalScale=this.normalScale.toArray()),this.displacementMap instanceof t.Texture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap instanceof t.Texture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap instanceof t.Texture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap instanceof t.Texture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap instanceof t.Texture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.envMap instanceof t.Texture&&(r.envMap=this.envMap.toJSON(e).uuid,r.reflectivity=this.reflectivity),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==t.NormalBlending&&(r.blending=this.blending),this.shading!==t.SmoothShading&&(r.shading=this.shading),this.side!==t.FrontSide&&(r.side=this.side),this.vertexColors!==t.NoColors&&(r.vertexColors=this.vertexColors),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=this.transparent),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(r.wireframe=this.wireframe),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth);function a(l){var c=[];for(var u in l){var h=l[u];delete h.metadata,c.push(h)}return c}if(n){var s=a(e.textures),o=a(e.images);s.length>0&&(r.textures=s),o.length>0&&(r.images=o)}return r},clone:function(){return new this.constructor().copy(this)},copy:function(e){this.name=e.name,this.fog=e.fog,this.lights=e.lights,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.alphaTest=e.alphaTest,this.premultipliedAlpha=e.premultipliedAlpha,this.overdraw=e.overdraw,this.visible=e.visible,this.clipShadows=e.clipShadows;var n=e.clippingPlanes,r=null;if(n!==null){var a=n.length;r=new Array(a);for(var s=0;s!==a;++s)r[s]=n[s].clone()}return this.clippingPlanes=r,this},update:function(){this.dispatchEvent({type:"update"})},dispose:function(){this.dispatchEvent({type:"dispose"})}},Object.assign(t.Material.prototype,t.EventDispatcher.prototype),t.MaterialIdCount=0,t.LineBasicMaterial=function(e){t.Material.call(this),this.type="LineBasicMaterial",this.color=new t.Color(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.lights=!1,this.setValues(e)},t.LineBasicMaterial.prototype=Object.create(t.Material.prototype),t.LineBasicMaterial.prototype.constructor=t.LineBasicMaterial,t.LineBasicMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this},t.LineDashedMaterial=function(e){t.Material.call(this),this.type="LineDashedMaterial",this.color=new t.Color(16777215),this.linewidth=1,this.scale=1,this.dashSize=3,this.gapSize=1,this.lights=!1,this.setValues(e)},t.LineDashedMaterial.prototype=Object.create(t.Material.prototype),t.LineDashedMaterial.prototype.constructor=t.LineDashedMaterial,t.LineDashedMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.linewidth=e.linewidth,this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this},t.MeshBasicMaterial=function(e){t.Material.call(this),this.type="MeshBasicMaterial",this.color=new t.Color(16777215),this.map=null,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=t.MultiplyOperation,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.lights=!1,this.setValues(e)},t.MeshBasicMaterial.prototype=Object.create(t.Material.prototype),t.MeshBasicMaterial.prototype.constructor=t.MeshBasicMaterial,t.MeshBasicMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.map=e.map,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this},t.MeshDepthMaterial=function(e){t.Material.call(this),this.type="MeshDepthMaterial",this.depthPacking=t.BasicDepthPacking,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.setValues(e)},t.MeshDepthMaterial.prototype=Object.create(t.Material.prototype),t.MeshDepthMaterial.prototype.constructor=t.MeshDepthMaterial,t.MeshDepthMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this},t.MeshLambertMaterial=function(e){t.Material.call(this),this.type="MeshLambertMaterial",this.color=new t.Color(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new t.Color(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=t.MultiplyOperation,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)},t.MeshLambertMaterial.prototype=Object.create(t.Material.prototype),t.MeshLambertMaterial.prototype.constructor=t.MeshLambertMaterial,t.MeshLambertMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this},t.MeshNormalMaterial=function(e){t.Material.call(this,e),this.type="MeshNormalMaterial",this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.morphTargets=!1,this.setValues(e)},t.MeshNormalMaterial.prototype=Object.create(t.Material.prototype),t.MeshNormalMaterial.prototype.constructor=t.MeshNormalMaterial,t.MeshNormalMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this},t.MeshPhongMaterial=function(e){t.Material.call(this),this.type="MeshPhongMaterial",this.color=new t.Color(16777215),this.specular=new t.Color(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new t.Color(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalScale=new t.Vector2(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=t.MultiplyOperation,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)},t.MeshPhongMaterial.prototype=Object.create(t.Material.prototype),t.MeshPhongMaterial.prototype.constructor=t.MeshPhongMaterial,t.MeshPhongMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this},t.MeshStandardMaterial=function(e){t.Material.call(this),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new t.Color(16777215),this.roughness=.5,this.metalness=.5,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new t.Color(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalScale=new t.Vector2(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(e)},t.MeshStandardMaterial.prototype=Object.create(t.Material.prototype),t.MeshStandardMaterial.prototype.constructor=t.MeshStandardMaterial,t.MeshStandardMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this},t.MeshPhysicalMaterial=function(e){t.MeshStandardMaterial.call(this),this.defines={PHYSICAL:""},this.type="MeshPhysicalMaterial",this.reflectivity=.5,this.setValues(e)},t.MeshPhysicalMaterial.prototype=Object.create(t.MeshStandardMaterial.prototype),t.MeshPhysicalMaterial.prototype.constructor=t.MeshPhysicalMaterial,t.MeshPhysicalMaterial.prototype.copy=function(e){return t.MeshStandardMaterial.prototype.copy.call(this,e),this.defines={PHYSICAL:""},this.reflectivity=e.reflectivity,this},t.MultiMaterial=function(e){this.uuid=t.Math.generateUUID(),this.type="MultiMaterial",this.materials=e instanceof Array?e:[],this.visible=!0},t.MultiMaterial.prototype={constructor:t.MultiMaterial,toJSON:function(e){for(var n={metadata:{version:4.2,type:"material",generator:"MaterialExporter"},uuid:this.uuid,type:this.type,materials:[]},r=this.materials,a=0,s=r.length;a<s;a++){var o=r[a].toJSON(e);delete o.metadata,n.materials.push(o)}return n.visible=this.visible,n},clone:function(){for(var e=new this.constructor,n=0;n<this.materials.length;n++)e.materials.push(this.materials[n].clone());return e.visible=this.visible,e}},t.PointsMaterial=function(e){t.Material.call(this),this.type="PointsMaterial",this.color=new t.Color(16777215),this.map=null,this.size=1,this.sizeAttenuation=!0,this.lights=!1,this.setValues(e)},t.PointsMaterial.prototype=Object.create(t.Material.prototype),t.PointsMaterial.prototype.constructor=t.PointsMaterial,t.PointsMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.map=e.map,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this},t.ShaderMaterial=function(e){t.Material.call(this),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,e!==void 0&&(e.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))},t.ShaderMaterial.prototype=Object.create(t.Material.prototype),t.ShaderMaterial.prototype.constructor=t.ShaderMaterial,t.ShaderMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=t.UniformsUtils.clone(e.uniforms),this.defines=e.defines,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=e.extensions,this},t.ShaderMaterial.prototype.toJSON=function(e){var n=t.Material.prototype.toJSON.call(this,e);return n.uniforms=this.uniforms,n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n},t.RawShaderMaterial=function(e){t.ShaderMaterial.call(this,e),this.type="RawShaderMaterial"},t.RawShaderMaterial.prototype=Object.create(t.ShaderMaterial.prototype),t.RawShaderMaterial.prototype.constructor=t.RawShaderMaterial,t.SpriteMaterial=function(e){t.Material.call(this),this.type="SpriteMaterial",this.color=new t.Color(16777215),this.map=null,this.rotation=0,this.fog=!1,this.lights=!1,this.setValues(e)},t.SpriteMaterial.prototype=Object.create(t.Material.prototype),t.SpriteMaterial.prototype.constructor=t.SpriteMaterial,t.SpriteMaterial.prototype.copy=function(e){return t.Material.prototype.copy.call(this,e),this.color.copy(e.color),this.map=e.map,this.rotation=e.rotation,this},t.ShadowMaterial=function(){t.ShaderMaterial.call(this,{uniforms:t.UniformsUtils.merge([t.UniformsLib.lights,{opacity:{value:1}}]),vertexShader:t.ShaderChunk.shadow_vert,fragmentShader:t.ShaderChunk.shadow_frag}),this.lights=!0,this.transparent=!0,Object.defineProperties(this,{opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}}})},t.ShadowMaterial.prototype=Object.create(t.ShaderMaterial.prototype),t.ShadowMaterial.prototype.constructor=t.ShadowMaterial,t.Texture=function(e,n,r,a,s,o,l,c,u,h){Object.defineProperty(this,"id",{value:t.TextureIdCount++}),this.uuid=t.Math.generateUUID(),this.name="",this.sourceFile="",this.image=e!==void 0?e:t.Texture.DEFAULT_IMAGE,this.mipmaps=[],this.mapping=n!==void 0?n:t.Texture.DEFAULT_MAPPING,this.wrapS=r!==void 0?r:t.ClampToEdgeWrapping,this.wrapT=a!==void 0?a:t.ClampToEdgeWrapping,this.magFilter=s!==void 0?s:t.LinearFilter,this.minFilter=o!==void 0?o:t.LinearMipMapLinearFilter,this.anisotropy=u!==void 0?u:1,this.format=l!==void 0?l:t.RGBAFormat,this.type=c!==void 0?c:t.UnsignedByteType,this.offset=new t.Vector2(0,0),this.repeat=new t.Vector2(1,1),this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=h!==void 0?h:t.LinearEncoding,this.version=0,this.onUpdate=null},t.Texture.DEFAULT_IMAGE=void 0,t.Texture.DEFAULT_MAPPING=t.UVMapping,t.Texture.prototype={constructor:t.Texture,set needsUpdate(e){e===!0&&this.version++},clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this},toJSON:function(e){if(e.textures[this.uuid]!==void 0)return e.textures[this.uuid];function n(s){var o;return s.toDataURL!==void 0?o=s:(o=document.createElement("canvas"),o.width=s.width,o.height=s.height,o.getContext("2d").drawImage(s,0,0,s.width,s.height)),o.width>2048||o.height>2048?o.toDataURL("image/jpeg",.6):o.toDataURL("image/png")}var r={metadata:{version:4.4,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],wrap:[this.wrapS,this.wrapT],minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy};if(this.image!==void 0){var a=this.image;a.uuid===void 0&&(a.uuid=t.Math.generateUUID()),e.images[a.uuid]===void 0&&(e.images[a.uuid]={uuid:a.uuid,url:n(a)}),r.image=a.uuid}return e.textures[this.uuid]=r,r},dispose:function(){this.dispatchEvent({type:"dispose"})},transformUv:function(e){if(this.mapping===t.UVMapping){if(e.multiply(this.repeat),e.add(this.offset),e.x<0||e.x>1)switch(this.wrapS){case t.RepeatWrapping:e.x=e.x-Math.floor(e.x);break;case t.ClampToEdgeWrapping:e.x=e.x<0?0:1;break;case t.MirroredRepeatWrapping:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case t.RepeatWrapping:e.y=e.y-Math.floor(e.y);break;case t.ClampToEdgeWrapping:e.y=e.y<0?0:1;break;case t.MirroredRepeatWrapping:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}this.flipY&&(e.y=1-e.y)}}},Object.assign(t.Texture.prototype,t.EventDispatcher.prototype),t.TextureIdCount=0,t.DepthTexture=function(e,n,r,a,s,o,l,c,u){t.Texture.call(this,null,a,s,o,l,c,t.DepthFormat,r,u),this.image={width:e,height:n},this.type=r!==void 0?r:t.UnsignedShortType,this.magFilter=l!==void 0?l:t.NearestFilter,this.minFilter=c!==void 0?c:t.NearestFilter,this.flipY=!1,this.generateMipmaps=!1},t.DepthTexture.prototype=Object.create(t.Texture.prototype),t.DepthTexture.prototype.constructor=t.DepthTexture,t.CanvasTexture=function(e,n,r,a,s,o,l,c,u){t.Texture.call(this,e,n,r,a,s,o,l,c,u),this.needsUpdate=!0},t.CanvasTexture.prototype=Object.create(t.Texture.prototype),t.CanvasTexture.prototype.constructor=t.CanvasTexture,t.CubeTexture=function(e,n,r,a,s,o,l,c,u,h){e=e!==void 0?e:[],n=n!==void 0?n:t.CubeReflectionMapping,t.Texture.call(this,e,n,r,a,s,o,l,c,u,h),this.flipY=!1},t.CubeTexture.prototype=Object.create(t.Texture.prototype),t.CubeTexture.prototype.constructor=t.CubeTexture,Object.defineProperty(t.CubeTexture.prototype,"images",{get:function(){return this.image},set:function(e){this.image=e}}),t.CompressedTexture=function(e,n,r,a,s,o,l,c,u,h,d,g){t.Texture.call(this,null,o,l,c,u,h,a,s,d,g),this.image={width:n,height:r},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1},t.CompressedTexture.prototype=Object.create(t.Texture.prototype),t.CompressedTexture.prototype.constructor=t.CompressedTexture,t.DataTexture=function(e,n,r,a,s,o,l,c,u,h,d,g){t.Texture.call(this,null,o,l,c,u,h,a,s,d,g),this.image={data:e,width:n,height:r},this.magFilter=u!==void 0?u:t.NearestFilter,this.minFilter=h!==void 0?h:t.NearestFilter,this.flipY=!1,this.generateMipmaps=!1},t.DataTexture.prototype=Object.create(t.Texture.prototype),t.DataTexture.prototype.constructor=t.DataTexture,t.VideoTexture=function(e,n,r,a,s,o,l,c,u){t.Texture.call(this,e,n,r,a,s,o,l,c,u),this.generateMipmaps=!1;var h=this;function d(){requestAnimationFrame(d),e.readyState>=e.HAVE_CURRENT_DATA&&(h.needsUpdate=!0)}d()},t.VideoTexture.prototype=Object.create(t.Texture.prototype),t.VideoTexture.prototype.constructor=t.VideoTexture,t.Group=function(){t.Object3D.call(this),this.type="Group"},t.Group.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Group}),t.Points=function(e,n){t.Object3D.call(this),this.type="Points",this.geometry=e!==void 0?e:new t.BufferGeometry,this.material=n!==void 0?n:new t.PointsMaterial({color:Math.random()*16777215})},t.Points.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Points,raycast:function(){var e=new t.Matrix4,n=new t.Ray,r=new t.Sphere;return function(s,o){var l=this,c=this.geometry,u=this.matrixWorld,h=s.params.Points.threshold;if(c.boundingSphere===null&&c.computeBoundingSphere(),r.copy(c.boundingSphere),r.applyMatrix4(u),s.ray.intersectsSphere(r)===!1)return;e.getInverse(u),n.copy(s.ray).applyMatrix4(e);var d=h/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,m=new t.Vector3;function p(L,I){var N=n.distanceSqToPoint(L);if(N<g){var P=n.closestPointToPoint(L);P.applyMatrix4(u);var U=s.ray.origin.distanceTo(P);if(U<s.near||U>s.far)return;o.push({distance:U,distanceToRay:Math.sqrt(N),point:P.clone(),index:I,face:null,object:l})}}if(c instanceof t.BufferGeometry){var v=c.index,x=c.attributes,_=x.position.array;if(v!==null)for(var b=v.array,y=0,w=b.length;y<w;y++){var E=b[y];m.fromArray(_,E*3),p(m,E)}else for(var y=0,M=_.length/3;y<M;y++)m.fromArray(_,y*3),p(m,y)}else for(var A=c.vertices,y=0,M=A.length;y<M;y++)p(A[y],y)}}(),clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}}),t.Line=function(e,n,r){if(r===1)return console.warn("THREE.Line: parameter THREE.LinePieces no longer supported. Created THREE.LineSegments instead."),new t.LineSegments(e,n);t.Object3D.call(this),this.type="Line",this.geometry=e!==void 0?e:new t.BufferGeometry,this.material=n!==void 0?n:new t.LineBasicMaterial({color:Math.random()*16777215})},t.Line.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Line,raycast:function(){var e=new t.Matrix4,n=new t.Ray,r=new t.Sphere;return function(s,o){var l=s.linePrecision,c=l*l,u=this.geometry,h=this.matrixWorld;if(u.boundingSphere===null&&u.computeBoundingSphere(),r.copy(u.boundingSphere),r.applyMatrix4(h),s.ray.intersectsSphere(r)!==!1){e.getInverse(h),n.copy(s.ray).applyMatrix4(e);var d=new t.Vector3,g=new t.Vector3,m=new t.Vector3,p=new t.Vector3,v=this instanceof t.LineSegments?2:1;if(u instanceof t.BufferGeometry){var x=u.index,_=u.attributes,b=_.position.array;if(x!==null)for(var y=x.array,w=0,E=y.length-1;w<E;w+=v){var M=y[w],A=y[w+1];d.fromArray(b,M*3),g.fromArray(b,A*3);var L=n.distanceSqToSegment(d,g,p,m);if(!(L>c)){p.applyMatrix4(this.matrixWorld);var I=s.ray.origin.distanceTo(p);I<s.near||I>s.far||o.push({distance:I,point:m.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}else for(var w=0,E=b.length/3-1;w<E;w+=v){d.fromArray(b,3*w),g.fromArray(b,3*w+3);var L=n.distanceSqToSegment(d,g,p,m);if(!(L>c)){p.applyMatrix4(this.matrixWorld);var I=s.ray.origin.distanceTo(p);I<s.near||I>s.far||o.push({distance:I,point:m.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}}else if(u instanceof t.Geometry)for(var N=u.vertices,P=N.length,w=0;w<P-1;w+=v){var L=n.distanceSqToSegment(N[w],N[w+1],p,m);if(!(L>c)){p.applyMatrix4(this.matrixWorld);var I=s.ray.origin.distanceTo(p);I<s.near||I>s.far||o.push({distance:I,point:m.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}}}}(),clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}}),t.LineSegments=function(e,n){t.Line.call(this,e,n),this.type="LineSegments"},t.LineSegments.prototype=Object.assign(Object.create(t.Line.prototype),{constructor:t.LineSegments}),t.Mesh=function(e,n){t.Object3D.call(this),this.type="Mesh",this.geometry=e!==void 0?e:new t.BufferGeometry,this.material=n!==void 0?n:new t.MeshBasicMaterial({color:Math.random()*16777215}),this.drawMode=t.TrianglesDrawMode,this.updateMorphTargets()},t.Mesh.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Mesh,setDrawMode:function(e){this.drawMode=e},updateMorphTargets:function(){if(this.geometry.morphTargets!==void 0&&this.geometry.morphTargets.length>0){this.morphTargetBase=-1,this.morphTargetInfluences=[],this.morphTargetDictionary={};for(var e=0,n=this.geometry.morphTargets.length;e<n;e++)this.morphTargetInfluences.push(0),this.morphTargetDictionary[this.geometry.morphTargets[e].name]=e}},getMorphTargetIndexByName:function(e){return this.morphTargetDictionary[e]!==void 0?this.morphTargetDictionary[e]:(console.warn("THREE.Mesh.getMorphTargetIndexByName: morph target "+e+" does not exist. Returning 0."),0)},raycast:function(){var e=new t.Matrix4,n=new t.Ray,r=new t.Sphere,a=new t.Vector3,s=new t.Vector3,o=new t.Vector3,l=new t.Vector3,c=new t.Vector3,u=new t.Vector3,h=new t.Vector2,d=new t.Vector2,g=new t.Vector2,m=new t.Vector3,p=new t.Vector3,v=new t.Vector3;function x(y,w,E,M,A,L,I){return t.Triangle.barycoordFromPoint(y,w,E,M,m),A.multiplyScalar(m.x),L.multiplyScalar(m.y),I.multiplyScalar(m.z),A.add(L).add(I),A.clone()}function _(y,w,E,M,A,L,I){var N,P=y.material;if(P.side===t.BackSide?N=E.intersectTriangle(L,A,M,!0,I):N=E.intersectTriangle(M,A,L,P.side!==t.DoubleSide,I),N===null)return null;v.copy(I),v.applyMatrix4(y.matrixWorld);var U=w.ray.origin.distanceTo(v);return U<w.near||U>w.far?null:{distance:U,point:v.clone(),object:y}}function b(y,w,E,M,A,L,I,N){a.fromArray(M,L*3),s.fromArray(M,I*3),o.fromArray(M,N*3);var P=_(y,w,E,a,s,o,p);return P&&(A&&(h.fromArray(A,L*2),d.fromArray(A,I*2),g.fromArray(A,N*2),P.uv=x(p,a,s,o,h,d,g)),P.face=new t.Face3(L,I,N,t.Triangle.normal(a,s,o)),P.faceIndex=L),P}return function(w,E){var M=this.geometry,A=this.material,L=this.matrixWorld;if(A!==void 0&&(M.boundingSphere===null&&M.computeBoundingSphere(),r.copy(M.boundingSphere),r.applyMatrix4(L),w.ray.intersectsSphere(r)!==!1&&(e.getInverse(L),n.copy(w.ray).applyMatrix4(e),!(M.boundingBox!==null&&n.intersectsBox(M.boundingBox)===!1)))){var I,N;if(M instanceof t.BufferGeometry){var P,U,k,V=M.index,j=M.attributes,R=j.position.array;if(j.uv!==void 0&&(I=j.uv.array),V!==null)for(var q=V.array,X=0,H=q.length;X<H;X+=3)P=q[X],U=q[X+1],k=q[X+2],N=b(this,w,n,R,I,P,U,k),N&&(N.faceIndex=Math.floor(X/3),E.push(N));else for(var X=0,H=R.length;X<H;X+=9)P=X/3,U=P+1,k=P+2,N=b(this,w,n,R,I,P,U,k),N&&(N.index=P,E.push(N))}else if(M instanceof t.Geometry){var Y,K,O,B=A instanceof t.MultiMaterial,F=B===!0?A.materials:null,Q=M.vertices,ee=M.faces,$=M.faceVertexUvs[0];$.length>0&&(I=$);for(var ie=0,ge=ee.length;ie<ge;ie++){var _e=ee[ie],C=B===!0?F[_e.materialIndex]:A;if(C!==void 0){if(Y=Q[_e.a],K=Q[_e.b],O=Q[_e.c],C.morphTargets===!0){var He=M.morphTargets,qe=this.morphTargetInfluences;a.set(0,0,0),s.set(0,0,0),o.set(0,0,0);for(var Ie=0,We=He.length;Ie<We;Ie++){var pe=qe[Ie];if(pe!==0){var Pe=He[Ie].vertices;a.addScaledVector(l.subVectors(Pe[_e.a],Y),pe),s.addScaledVector(c.subVectors(Pe[_e.b],K),pe),o.addScaledVector(u.subVectors(Pe[_e.c],O),pe)}}a.add(Y),s.add(K),o.add(O),Y=a,K=s,O=o}if(N=_(this,w,n,Y,K,O,p),N){if(I){var ze=I[ie];h.copy(ze[0]),d.copy(ze[1]),g.copy(ze[2]),N.uv=x(p,Y,K,O,h,d,g)}N.face=_e,N.faceIndex=ie,E.push(N)}}}}}}}(),clone:function(){return new this.constructor(this.geometry,this.material).copy(this)}}),t.Bone=function(e){t.Object3D.call(this),this.type="Bone",this.skin=e},t.Bone.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Bone,copy:function(e){return t.Object3D.prototype.copy.call(this,e),this.skin=e.skin,this}}),t.Skeleton=function(e,n,r){if(this.useVertexTexture=r!==void 0?r:!0,this.identityMatrix=new t.Matrix4,e=e||[],this.bones=e.slice(0),this.useVertexTexture){var a=Math.sqrt(this.bones.length*4);a=t.Math.nextPowerOfTwo(Math.ceil(a)),a=Math.max(a,4),this.boneTextureWidth=a,this.boneTextureHeight=a,this.boneMatrices=new Float32Array(this.boneTextureWidth*this.boneTextureHeight*4),this.boneTexture=new t.DataTexture(this.boneMatrices,this.boneTextureWidth,this.boneTextureHeight,t.RGBAFormat,t.FloatType)}else this.boneMatrices=new Float32Array(16*this.bones.length);if(n===void 0)this.calculateInverses();else if(this.bones.length===n.length)this.boneInverses=n.slice(0);else{console.warn("THREE.Skeleton bonInverses is the wrong length."),this.boneInverses=[];for(var s=0,o=this.bones.length;s<o;s++)this.boneInverses.push(new t.Matrix4)}},Object.assign(t.Skeleton.prototype,{calculateInverses:function(){this.boneInverses=[];for(var e=0,n=this.bones.length;e<n;e++){var r=new t.Matrix4;this.bones[e]&&r.getInverse(this.bones[e].matrixWorld),this.boneInverses.push(r)}},pose:function(){for(var e,n=0,r=this.bones.length;n<r;n++)e=this.bones[n],e&&e.matrixWorld.getInverse(this.boneInverses[n]);for(var n=0,r=this.bones.length;n<r;n++)e=this.bones[n],e&&(e.parent?(e.matrix.getInverse(e.parent.matrixWorld),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))},update:function(){var e=new t.Matrix4;return function(){for(var r=0,a=this.bones.length;r<a;r++){var s=this.bones[r]?this.bones[r].matrixWorld:this.identityMatrix;e.multiplyMatrices(s,this.boneInverses[r]),e.toArray(this.boneMatrices,r*16)}this.useVertexTexture&&(this.boneTexture.needsUpdate=!0)}}(),clone:function(){return new t.Skeleton(this.bones,this.boneInverses,this.useVertexTexture)}}),t.SkinnedMesh=function(e,n,r){t.Mesh.call(this,e,n),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new t.Matrix4,this.bindMatrixInverse=new t.Matrix4;var a=[];if(this.geometry&&this.geometry.bones!==void 0){for(var s,o,l=0,c=this.geometry.bones.length;l<c;++l)o=this.geometry.bones[l],s=new t.Bone(this),a.push(s),s.name=o.name,s.position.fromArray(o.pos),s.quaternion.fromArray(o.rotq),o.scl!==void 0&&s.scale.fromArray(o.scl);for(var l=0,c=this.geometry.bones.length;l<c;++l)o=this.geometry.bones[l],o.parent!==-1&&o.parent!==null&&a[o.parent]!==void 0?a[o.parent].add(a[l]):this.add(a[l])}this.normalizeSkinWeights(),this.updateMatrixWorld(!0),this.bind(new t.Skeleton(a,void 0,r),this.matrixWorld)},t.SkinnedMesh.prototype=Object.assign(Object.create(t.Mesh.prototype),{constructor:t.SkinnedMesh,bind:function(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.getInverse(n)},pose:function(){this.skeleton.pose()},normalizeSkinWeights:function(){if(this.geometry instanceof t.Geometry)for(var e=0;e<this.geometry.skinWeights.length;e++){var n=this.geometry.skinWeights[e],r=1/n.lengthManhattan();r!==1/0?n.multiplyScalar(r):n.set(1,0,0,0)}else if(this.geometry instanceof t.BufferGeometry)for(var a=new t.Vector4,s=this.geometry.attributes.skinWeight,e=0;e<s.count;e++){a.x=s.getX(e),a.y=s.getY(e),a.z=s.getZ(e),a.w=s.getW(e);var r=1/a.lengthManhattan();r!==1/0?a.multiplyScalar(r):a.set(1,0,0,0),s.setXYZW(e,a.x,a.y,a.z,a.w)}},updateMatrixWorld:function(e){t.Mesh.prototype.updateMatrixWorld.call(this,!0),this.bindMode==="attached"?this.bindMatrixInverse.getInverse(this.matrixWorld):this.bindMode==="detached"?this.bindMatrixInverse.getInverse(this.bindMatrix):console.warn("THREE.SkinnedMesh unrecognized bindMode: "+this.bindMode)},clone:function(){return new this.constructor(this.geometry,this.material,this.useVertexTexture).copy(this)}}),t.LOD=function(){t.Object3D.call(this),this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}})},t.LOD.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.LOD,copy:function(e){t.Object3D.prototype.copy.call(this,e,!1);for(var n=e.levels,r=0,a=n.length;r<a;r++){var s=n[r];this.addLevel(s.object.clone(),s.distance)}return this},addLevel:function(e,n){n===void 0&&(n=0),n=Math.abs(n);for(var r=this.levels,a=0;a<r.length&&!(n<r[a].distance);a++);r.splice(a,0,{distance:n,object:e}),this.add(e)},getObjectForDistance:function(e){for(var n=this.levels,r=1,a=n.length;r<a&&!(e<n[r].distance);r++);return n[r-1].object},raycast:function(){var e=new t.Vector3;return function(r,a){e.setFromMatrixPosition(this.matrixWorld);var s=r.ray.origin.distanceTo(e);this.getObjectForDistance(s).raycast(r,a)}}(),update:function(){var e=new t.Vector3,n=new t.Vector3;return function(a){var s=this.levels;if(s.length>1){e.setFromMatrixPosition(a.matrixWorld),n.setFromMatrixPosition(this.matrixWorld);var o=e.distanceTo(n);s[0].object.visible=!0;for(var l=1,c=s.length;l<c&&o>=s[l].distance;l++)s[l-1].object.visible=!1,s[l].object.visible=!0;for(;l<c;l++)s[l].object.visible=!1}}}(),toJSON:function(e){var n=t.Object3D.prototype.toJSON.call(this,e);n.object.levels=[];for(var r=this.levels,a=0,s=r.length;a<s;a++){var o=r[a];n.object.levels.push({object:o.object.uuid,distance:o.distance})}return n}}),t.Sprite=function(e){t.Object3D.call(this),this.type="Sprite",this.material=e!==void 0?e:new t.SpriteMaterial},t.Sprite.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.Sprite,raycast:function(){var e=new t.Vector3;return function(r,a){e.setFromMatrixPosition(this.matrixWorld);var s=r.ray.distanceSqToPoint(e),o=this.scale.x*this.scale.y/4;s>o||a.push({distance:Math.sqrt(s),point:this.position,face:null,object:this})}}(),clone:function(){return new this.constructor(this.material).copy(this)}}),t.LensFlare=function(e,n,r,a,s){t.Object3D.call(this),this.lensFlares=[],this.positionScreen=new t.Vector3,this.customUpdateCallback=void 0,e!==void 0&&this.add(e,n,r,a,s)},t.LensFlare.prototype=Object.assign(Object.create(t.Object3D.prototype),{constructor:t.LensFlare,copy:function(e){t.Object3D.prototype.copy.call(this,e),this.positionScreen.copy(e.positionScreen),this.customUpdateCallback=e.customUpdateCallback;for(var n=0,r=e.lensFlares.length;n<r;n++)this.lensFlares.push(e.lensFlares[n]);return this},add:function(e,n,r,a,s,o){n===void 0&&(n=-1),r===void 0&&(r=0),o===void 0&&(o=1),s===void 0&&(s=new t.Color(16777215)),a===void 0&&(a=t.NormalBlending),r=Math.min(r,Math.max(0,r)),this.lensFlares.push({texture:e,size:n,distance:r,x:0,y:0,z:0,scale:1,rotation:0,opacity:o,color:s,blending:a})},updateLensFlares:function(){var e,n=this.lensFlares.length,r,a=-this.positionScreen.x*2,s=-this.positionScreen.y*2;for(e=0;e<n;e++)r=this.lensFlares[e],r.x=this.positionScreen.x+a*r.distance,r.y=this.positionScreen.y+s*r.distance,r.wantedRotation=r.x*Math.PI*.25,r.rotation+=(r.wantedRotation-r.rotation)*.25}}),t.Scene=function(){t.Object3D.call(this),this.type="Scene",this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0},t.Scene.prototype=Object.create(t.Object3D.prototype),t.Scene.prototype.constructor=t.Scene,t.Scene.prototype.copy=function(e,n){return t.Object3D.prototype.copy.call(this,e,n),e.fog!==null&&(this.fog=e.fog.clone()),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this},t.Fog=function(e,n,r){this.name="",this.color=new t.Color(e),this.near=n!==void 0?n:1,this.far=r!==void 0?r:1e3},t.Fog.prototype.clone=function(){return new t.Fog(this.color.getHex(),this.near,this.far)},t.FogExp2=function(e,n){this.name="",this.color=new t.Color(e),this.density=n!==void 0?n:25e-5},t.FogExp2.prototype.clone=function(){return new t.FogExp2(this.color.getHex(),this.density)},t.ShaderChunk={},t.ShaderChunk.alphamap_fragment=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif
`,t.ShaderChunk.alphamap_pars_fragment=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif
`,t.ShaderChunk.alphatest_fragment=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif
`,t.ShaderChunk.aomap_fragment=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( PHYSICAL )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif
`,t.ShaderChunk.aomap_pars_fragment=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t.ShaderChunk.begin_vertex=`
vec3 transformed = vec3( position );
`,t.ShaderChunk.beginnormal_vertex=`
vec3 objectNormal = vec3( normal );
`,t.ShaderChunk.bsdfs=`bool testLightInRange( const in float lightDistance, const in float cutoffDistance ) {
	return any( bvec2( cutoffDistance == 0.0, lightDistance < cutoffDistance ) );
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
		if( decayExponent > 0.0 ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
			float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
			float maxDistanceCutoffFactor = pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
			return distanceFalloff * maxDistanceCutoffFactor;
#else
			return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
#endif
		}
		return 1.0;
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNL = saturate( dot( geometry.normal, incidentLight.direction ) );
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
}
vec3 BRDF_Specular_GGX_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 AB = vec2( -1.04, 1.04 ) * a004 + r.zw;
	return specularColor * AB.x + AB.y;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
`,t.ShaderChunk.bumpmap_pars_fragment=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy ) {
		vec3 vSigmaX = dFdx( surf_pos );
		vec3 vSigmaY = dFdy( surf_pos );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 );
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif
`,t.ShaderChunk.clipping_planes_fragment=`#if NUM_CLIPPING_PLANES > 0
	for ( int i = 0; i < NUM_CLIPPING_PLANES; ++ i ) {
		vec4 plane = clippingPlanes[ i ];
		if ( dot( vViewPosition, plane.xyz ) > plane.w ) discard;
	}
#endif
`,t.ShaderChunk.clipping_planes_pars_fragment=`#if NUM_CLIPPING_PLANES > 0
	#if ! defined( PHYSICAL ) && ! defined( PHONG )
		varying vec3 vViewPosition;
	#endif
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif
`,t.ShaderChunk.clipping_planes_pars_vertex=`#if NUM_CLIPPING_PLANES > 0 && ! defined( PHYSICAL ) && ! defined( PHONG )
	varying vec3 vViewPosition;
#endif
`,t.ShaderChunk.clipping_planes_vertex=`#if NUM_CLIPPING_PLANES > 0 && ! defined( PHYSICAL ) && ! defined( PHONG )
	vViewPosition = - mvPosition.xyz;
#endif
`,t.ShaderChunk.color_fragment=`#ifdef USE_COLOR
	diffuseColor.rgb *= vColor;
#endif`,t.ShaderChunk.color_pars_fragment=`#ifdef USE_COLOR
	varying vec3 vColor;
#endif
`,t.ShaderChunk.color_pars_vertex=`#ifdef USE_COLOR
	varying vec3 vColor;
#endif`,t.ShaderChunk.color_vertex=`#ifdef USE_COLOR
	vColor.xyz = color.xyz;
#endif`,t.ShaderChunk.common=`#define PI 3.14159265359
#define PI2 6.28318530718
#define RECIPROCAL_PI 0.31830988618
#define RECIPROCAL_PI2 0.15915494
#define LOG2 1.442695
#define EPSILON 1e-6
#define saturate(a) clamp( a, 0.0, 1.0 )
#define whiteCompliment(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
`,t.ShaderChunk.cube_uv_reflection_fragment=`#ifdef ENVMAP_TYPE_CUBE_UV
#define cubeUV_textureSize (1024.0)
int getFaceFromDirection(vec3 direction) {
	vec3 absDirection = abs(direction);
	int face = -1;
	if( absDirection.x > absDirection.z ) {
		if(absDirection.x > absDirection.y )
			face = direction.x > 0.0 ? 0 : 3;
		else
			face = direction.y > 0.0 ? 1 : 4;
	}
	else {
		if(absDirection.z > absDirection.y )
			face = direction.z > 0.0 ? 2 : 5;
		else
			face = direction.y > 0.0 ? 1 : 4;
	}
	return face;
}
#define cubeUV_maxLods1  (log2(cubeUV_textureSize*0.25) - 1.0)
#define cubeUV_rangeClamp (exp2((6.0 - 1.0) * 2.0))
vec2 MipLevelInfo( vec3 vec, float roughnessLevel, float roughness ) {
	float scale = exp2(cubeUV_maxLods1 - roughnessLevel);
	float dxRoughness = dFdx(roughness);
	float dyRoughness = dFdy(roughness);
	vec3 dx = dFdx( vec * scale * dxRoughness );
	vec3 dy = dFdy( vec * scale * dyRoughness );
	float d = max( dot( dx, dx ), dot( dy, dy ) );
	d = clamp(d, 1.0, cubeUV_rangeClamp);
	float mipLevel = 0.5 * log2(d);
	return vec2(floor(mipLevel), fract(mipLevel));
}
#define cubeUV_maxLods2 (log2(cubeUV_textureSize*0.25) - 2.0)
#define cubeUV_rcpTextureSize (1.0 / cubeUV_textureSize)
vec2 getCubeUV(vec3 direction, float roughnessLevel, float mipLevel) {
	mipLevel = roughnessLevel > cubeUV_maxLods2 - 3.0 ? 0.0 : mipLevel;
	float a = 16.0 * cubeUV_rcpTextureSize;
	vec2 exp2_packed = exp2( vec2( roughnessLevel, mipLevel ) );
	vec2 rcp_exp2_packed = vec2( 1.0 ) / exp2_packed;
	float powScale = exp2_packed.x * exp2_packed.y;
	float scale = rcp_exp2_packed.x * rcp_exp2_packed.y * 0.25;
	float mipOffset = 0.75*(1.0 - rcp_exp2_packed.y) * rcp_exp2_packed.x;
	bool bRes = mipLevel == 0.0;
	scale =  bRes && (scale < a) ? a : scale;
	vec3 r;
	vec2 offset;
	int face = getFaceFromDirection(direction);
	float rcpPowScale = 1.0 / powScale;
	if( face == 0) {
		r = vec3(direction.x, -direction.z, direction.y);
		offset = vec2(0.0+mipOffset,0.75 * rcpPowScale);
		offset.y = bRes && (offset.y < 2.0*a) ?  a : offset.y;
	}
	else if( face == 1) {
		r = vec3(direction.y, direction.x, direction.z);
		offset = vec2(scale+mipOffset, 0.75 * rcpPowScale);
		offset.y = bRes && (offset.y < 2.0*a) ?  a : offset.y;
	}
	else if( face == 2) {
		r = vec3(direction.z, direction.x, direction.y);
		offset = vec2(2.0*scale+mipOffset, 0.75 * rcpPowScale);
		offset.y = bRes && (offset.y < 2.0*a) ?  a : offset.y;
	}
	else if( face == 3) {
		r = vec3(direction.x, direction.z, direction.y);
		offset = vec2(0.0+mipOffset,0.5 * rcpPowScale);
		offset.y = bRes && (offset.y < 2.0*a) ?  0.0 : offset.y;
	}
	else if( face == 4) {
		r = vec3(direction.y, direction.x, -direction.z);
		offset = vec2(scale+mipOffset, 0.5 * rcpPowScale);
		offset.y = bRes && (offset.y < 2.0*a) ?  0.0 : offset.y;
	}
	else {
		r = vec3(direction.z, -direction.x, direction.y);
		offset = vec2(2.0*scale+mipOffset, 0.5 * rcpPowScale);
		offset.y = bRes && (offset.y < 2.0*a) ?  0.0 : offset.y;
	}
	r = normalize(r);
	float texelOffset = 0.5 * cubeUV_rcpTextureSize;
	vec2 s = ( r.yz / abs( r.x ) + vec2( 1.0 ) ) * 0.5;
	vec2 base = offset + vec2( texelOffset );
	return base + s * ( scale - 2.0 * texelOffset );
}
#define cubeUV_maxLods3 (log2(cubeUV_textureSize*0.25) - 3.0)
vec4 textureCubeUV(vec3 reflectedDirection, float roughness ) {
	float roughnessVal = roughness* cubeUV_maxLods3;
	float r1 = floor(roughnessVal);
	float r2 = r1 + 1.0;
	float t = fract(roughnessVal);
	vec2 mipInfo = MipLevelInfo(reflectedDirection, r1, roughness);
	float s = mipInfo.y;
	float level0 = mipInfo.x;
	float level1 = level0 + 1.0;
	level1 = level1 > 5.0 ? 5.0 : level1;
	level0 += min( floor( s + 0.5 ), 5.0 );
	vec2 uv_10 = getCubeUV(reflectedDirection, r1, level0);
	vec4 color10 = envMapTexelToLinear(texture2D(envMap, uv_10));
	vec2 uv_20 = getCubeUV(reflectedDirection, r2, level0);
	vec4 color20 = envMapTexelToLinear(texture2D(envMap, uv_20));
	vec4 result = mix(color10, color20, t);
	return vec4(result.rgb, 1.0);
}
#endif
`,t.ShaderChunk.defaultnormal_vertex=`#ifdef FLIP_SIDED
	objectNormal = -objectNormal;
#endif
vec3 transformedNormal = normalMatrix * objectNormal;
`,t.ShaderChunk.displacementmap_vertex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normal * ( texture2D( displacementMap, uv ).x * displacementScale + displacementBias );
#endif
`,t.ShaderChunk.displacementmap_pars_vertex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif
`,t.ShaderChunk.emissivemap_fragment=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif
`,t.ShaderChunk.emissivemap_pars_fragment=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif
`,t.ShaderChunk.encodings_pars_fragment=`
vec4 LinearToLinear( in vec4 value ) {
  return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
  return vec4( pow( value.xyz, vec3( gammaFactor ) ), value.w );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
  return vec4( pow( value.xyz, vec3( 1.0 / gammaFactor ) ), value.w );
}
vec4 sRGBToLinear( in vec4 value ) {
  return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.w );
}
vec4 LinearTosRGB( in vec4 value ) {
  return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.w );
}
vec4 RGBEToLinear( in vec4 value ) {
  return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
  float maxComponent = max( max( value.r, value.g ), value.b );
  float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
  return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
  return vec4( value.xyz * value.w * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
  float maxRGB = max( value.x, max( value.g, value.b ) );
  float M      = clamp( maxRGB / maxRange, 0.0, 1.0 );
  M            = ceil( M * 255.0 ) / 255.0;
  return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
    return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
    float maxRGB = max( value.x, max( value.g, value.b ) );
    float D      = max( maxRange / maxRGB, 1.0 );
    D            = min( floor( D ) / 255.0, 1.0 );
    return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value )  {
  vec3 Xp_Y_XYZp = value.rgb * cLogLuvM;
  Xp_Y_XYZp = max(Xp_Y_XYZp, vec3(1e-6, 1e-6, 1e-6));
  vec4 vResult;
  vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
  float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
  vResult.w = fract(Le);
  vResult.z = (Le - (floor(vResult.w*255.0))/255.0)/255.0;
  return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
  float Le = value.z * 255.0 + value.w;
  vec3 Xp_Y_XYZp;
  Xp_Y_XYZp.y = exp2((Le - 127.0) / 2.0);
  Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
  Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
  vec3 vRGB = Xp_Y_XYZp.rgb * cLogLuvInverseM;
  return vec4( max(vRGB, 0.0), 1.0 );
}
`,t.ShaderChunk.encodings_fragment=`  gl_FragColor = linearToOutputTexel( gl_FragColor );
`,t.ShaderChunk.envmap_fragment=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		vec3 cameraToVertex = normalize( vWorldPosition - cameraPosition );
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToVertex, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef DOUBLE_SIDED
		float flipNormal = ( float( gl_FrontFacing ) * 2.0 - 1.0 );
	#else
		float flipNormal = 1.0;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, flipNormal * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#elif defined( ENVMAP_TYPE_EQUIREC )
		vec2 sampleUV;
		sampleUV.y = saturate( flipNormal * reflectVec.y * 0.5 + 0.5 );
		sampleUV.x = atan( flipNormal * reflectVec.z, flipNormal * reflectVec.x ) * RECIPROCAL_PI2 + 0.5;
		vec4 envColor = texture2D( envMap, sampleUV );
	#elif defined( ENVMAP_TYPE_SPHERE )
		vec3 reflectView = flipNormal * normalize((viewMatrix * vec4( reflectVec, 0.0 )).xyz + vec3(0.0,0.0,1.0));
		vec4 envColor = texture2D( envMap, reflectView.xy * 0.5 + 0.5 );
	#endif
	envColor = envMapTexelToLinear( envColor );
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif
`,t.ShaderChunk.envmap_pars_fragment=`#if defined( USE_ENVMAP ) || defined( PHYSICAL )
	uniform float reflectivity;
	uniform float envMapIntenstiy;
#endif
#ifdef USE_ENVMAP
	#if ! defined( PHYSICAL ) && ( defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) )
		varying vec3 vWorldPosition;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	uniform float flipEnvMap;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( PHYSICAL )
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif
`,t.ShaderChunk.envmap_pars_vertex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif
`,t.ShaderChunk.envmap_vertex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif
`,t.ShaderChunk.fog_fragment=`#ifdef USE_FOG
	#ifdef USE_LOGDEPTHBUF_EXT
		float depth = gl_FragDepthEXT / gl_FragCoord.w;
	#else
		float depth = gl_FragCoord.z / gl_FragCoord.w;
	#endif
	#ifdef FOG_EXP2
		float fogFactor = whiteCompliment( exp2( - fogDensity * fogDensity * depth * depth * LOG2 ) );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, depth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif
`,t.ShaderChunk.fog_pars_fragment=`#ifdef USE_FOG
	uniform vec3 fogColor;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t.ShaderChunk.lightmap_fragment=`#ifdef USE_LIGHTMAP
	reflectedLight.indirectDiffuse += PI * texture2D( lightMap, vUv2 ).xyz * lightMapIntensity;
#endif
`,t.ShaderChunk.lightmap_pars_fragment=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t.ShaderChunk.lights_lambert_vertex=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
#if NUM_POINT_LIGHTS > 0
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
#endif
#if NUM_DIR_LIGHTS > 0
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
#endif
#if NUM_HEMI_LIGHTS > 0
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vLightFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vLightBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
#endif
`,t.ShaderChunk.lights_pars=`uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
		int shadow;
		float shadowBias;
		float shadowRadius;
		vec2 shadowMapSize;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
		int shadow;
		float shadowBias;
		float shadowRadius;
		vec2 shadowMapSize;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		if ( testLightInRange( lightDistance, pointLight.distance ) ) {
			directLight.color = pointLight.color;
			directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
		}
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
		int shadow;
		float shadowBias;
		float shadowRadius;
		vec2 shadowMapSize;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight  ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( all( bvec2( angleCos > spotLight.coneCos, testLightInRange( lightDistance, spotLight.distance ) ) ) ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
		}
	}
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif
#if defined( USE_ENVMAP ) && defined( PHYSICAL )
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		#ifdef DOUBLE_SIDED
			float flipNormal = ( float( gl_FrontFacing ) * 2.0 - 1.0 );
		#else
			float flipNormal = 1.0;
		#endif
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = flipNormal * vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec3 queryVec = flipNormal * vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			vec4 envMapColor = textureCubeUV( queryVec, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float blinnShininessExponent, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float desiredMIPLevel = maxMIPLevelScalar - 0.79248 - 0.5 * log2( pow2( blinnShininessExponent ) + 1.0 );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in GeometricContext geometry, const in float blinnShininessExponent, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -geometry.viewDir, geometry.normal );
		#else
			vec3 reflectVec = refract( -geometry.viewDir, geometry.normal, refractionRatio );
		#endif
		#ifdef DOUBLE_SIDED
			float flipNormal = ( float( gl_FrontFacing ) * 2.0 - 1.0 );
		#else
			float flipNormal = 1.0;
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( blinnShininessExponent, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = flipNormal * vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec3 queryReflectVec = flipNormal * vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			vec4 envMapColor = textureCubeUV(queryReflectVec, BlinnExponentToGGXRoughness(blinnShininessExponent));
		#elif defined( ENVMAP_TYPE_EQUIREC )
			vec2 sampleUV;
			sampleUV.y = saturate( flipNormal * reflectVec.y * 0.5 + 0.5 );
			sampleUV.x = atan( flipNormal * reflectVec.z, flipNormal * reflectVec.x ) * RECIPROCAL_PI2 + 0.5;
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = texture2DLodEXT( envMap, sampleUV, specularMIPLevel );
			#else
				vec4 envMapColor = texture2D( envMap, sampleUV, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_SPHERE )
			vec3 reflectView = flipNormal * normalize((viewMatrix * vec4( reflectVec, 0.0 )).xyz + vec3(0.0,0.0,1.0));
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = texture2DLodEXT( envMap, reflectView.xy * 0.5 + 0.5, specularMIPLevel );
			#else
				vec4 envMapColor = texture2D( envMap, reflectView.xy * 0.5 + 0.5, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif
`,t.ShaderChunk.lights_phong_fragment=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`,t.ShaderChunk.lights_phong_pars_fragment=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3	diffuseColor;
	vec3	specularColor;
	float	specularShininess;
	float	specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)
`,t.ShaderChunk.lights_physical_fragment=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.specularRoughness = clamp( roughnessFactor, 0.04, 1.0 );
#ifdef STANDARD
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.16 * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#endif
`,t.ShaderChunk.lights_physical_pars_fragment=`struct PhysicalMaterial {
	vec3	diffuseColor;
	float	specularRoughness;
	vec3	specularColor;
	#ifndef STANDARD
	#endif
};
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_GGX( directLight, geometry, material.specularColor, material.specularRoughness );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectSpecular += radiance * BRDF_Specular_GGX_Environment( geometry, material.specularColor, material.specularRoughness );
}
#define RE_Direct				RE_Direct_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
#define Material_BlinnShininessExponent( material )   GGXRoughnessToBlinnExponent( material.specularRoughness )
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
`,t.ShaderChunk.lights_template=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = normalize( vViewPosition );
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#ifdef USE_SHADOWMAP
		directLight.color *= all( bvec2( pointLight.shadow, directLight.visible ) ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#ifdef USE_SHADOWMAP
		directLight.color *= all( bvec2( spotLight.shadow, directLight.visible ) ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#ifdef USE_SHADOWMAP
		directLight.color *= all( bvec2( directionalLight.shadow, directLight.visible ) ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#ifdef USE_LIGHTMAP
		vec3 lightMapIrradiance = texture2D( lightMap, vUv2 ).xyz * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
	#endif
	#if defined( USE_ENVMAP ) && defined( PHYSICAL ) && defined( ENVMAP_TYPE_CUBE_UV )
	 	irradiance += getLightProbeIndirectIrradiance( geometry, 8 );
	#endif
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	vec3 radiance = getLightProbeIndirectRadiance( geometry, Material_BlinnShininessExponent( material ), 8 );
	RE_IndirectSpecular( radiance, geometry, material, reflectedLight );
#endif
`,t.ShaderChunk.logdepthbuf_fragment=`#if defined(USE_LOGDEPTHBUF) && defined(USE_LOGDEPTHBUF_EXT)
	gl_FragDepthEXT = log2(vFragDepth) * logDepthBufFC * 0.5;
#endif`,t.ShaderChunk.logdepthbuf_pars_fragment=`#ifdef USE_LOGDEPTHBUF
	uniform float logDepthBufFC;
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
	#endif
#endif
`,t.ShaderChunk.logdepthbuf_pars_vertex=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
	#endif
	uniform float logDepthBufFC;
#endif`,t.ShaderChunk.logdepthbuf_vertex=`#ifdef USE_LOGDEPTHBUF
	gl_Position.z = log2(max( EPSILON, gl_Position.w + 1.0 )) * logDepthBufFC;
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
	#else
		gl_Position.z = (gl_Position.z - 1.0) * gl_Position.w;
	#endif
#endif
`,t.ShaderChunk.map_fragment=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif
`,t.ShaderChunk.map_pars_fragment=`#ifdef USE_MAP
	uniform sampler2D map;
#endif
`,t.ShaderChunk.map_particle_fragment=`#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, vec2( gl_PointCoord.x, 1.0 - gl_PointCoord.y ) * offsetRepeat.zw + offsetRepeat.xy );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
`,t.ShaderChunk.map_particle_pars_fragment=`#ifdef USE_MAP
	uniform vec4 offsetRepeat;
	uniform sampler2D map;
#endif
`,t.ShaderChunk.metalnessmap_fragment=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.r;
#endif
`,t.ShaderChunk.metalnessmap_pars_fragment=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t.ShaderChunk.morphnormal_vertex=`#ifdef USE_MORPHNORMALS
	objectNormal += ( morphNormal0 - normal ) * morphTargetInfluences[ 0 ];
	objectNormal += ( morphNormal1 - normal ) * morphTargetInfluences[ 1 ];
	objectNormal += ( morphNormal2 - normal ) * morphTargetInfluences[ 2 ];
	objectNormal += ( morphNormal3 - normal ) * morphTargetInfluences[ 3 ];
#endif
`,t.ShaderChunk.morphtarget_pars_vertex=`#ifdef USE_MORPHTARGETS
	#ifndef USE_MORPHNORMALS
	uniform float morphTargetInfluences[ 8 ];
	#else
	uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,t.ShaderChunk.morphtarget_vertex=`#ifdef USE_MORPHTARGETS
	transformed += ( morphTarget0 - position ) * morphTargetInfluences[ 0 ];
	transformed += ( morphTarget1 - position ) * morphTargetInfluences[ 1 ];
	transformed += ( morphTarget2 - position ) * morphTargetInfluences[ 2 ];
	transformed += ( morphTarget3 - position ) * morphTargetInfluences[ 3 ];
	#ifndef USE_MORPHNORMALS
	transformed += ( morphTarget4 - position ) * morphTargetInfluences[ 4 ];
	transformed += ( morphTarget5 - position ) * morphTargetInfluences[ 5 ];
	transformed += ( morphTarget6 - position ) * morphTargetInfluences[ 6 ];
	transformed += ( morphTarget7 - position ) * morphTargetInfluences[ 7 ];
	#endif
#endif
`,t.ShaderChunk.normal_fragment=`#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * ( -1.0 + 2.0 * float( gl_FrontFacing ) );
	#endif
#endif
#ifdef USE_NORMALMAP
	normal = perturbNormal2Arb( -vViewPosition, normal );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd() );
#endif
`,t.ShaderChunk.normalmap_pars_fragment=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 S = normalize( q0 * st1.t - q1 * st0.t );
		vec3 T = normalize( -q0 * st1.s + q1 * st0.s );
		vec3 N = normalize( surf_norm );
		vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
		mapN.xy = normalScale * mapN.xy;
		mat3 tsn = mat3( S, T, N );
		return normalize( tsn * mapN );
	}
#endif
`,t.ShaderChunk.packing=`vec3 packNormalToRGB( const in vec3 normal ) {
  return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
  return 1.0 - 2.0 * rgb.xyz;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256.,  256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
float viewZToOrthoDepth( const in float viewZ, const in float near, const in float far ) {
  return ( viewZ + near ) / ( near - far );
}
float OrthoDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
  return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
  return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
  return ( near * far ) / ( ( far - near ) * invClipZ - far );
}
`,t.ShaderChunk.premultiplied_alpha_fragment=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif
`,t.ShaderChunk.project_vertex=`#ifdef USE_SKINNING
	vec4 mvPosition = modelViewMatrix * skinned;
#else
	vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );
#endif
gl_Position = projectionMatrix * mvPosition;
`,t.ShaderChunk.roughnessmap_fragment=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.r;
#endif
`,t.ShaderChunk.roughnessmap_pars_fragment=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t.ShaderChunk.shadowmap_pars_fragment=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHTS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHTS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHTS ];
	#endif
	#if NUM_SPOT_LIGHTS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHTS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHTS ];
	#endif
	#if NUM_POINT_LIGHTS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHTS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHTS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	float texture2DShadowLerp( sampler2D depths, vec2 size, vec2 uv, float compare ) {
		const vec2 offset = vec2( 0.0, 1.0 );
		vec2 texelSize = vec2( 1.0 ) / size;
		vec2 centroidUV = floor( uv * size + 0.5 ) / size;
		float lb = texture2DCompare( depths, centroidUV + texelSize * offset.xx, compare );
		float lt = texture2DCompare( depths, centroidUV + texelSize * offset.xy, compare );
		float rb = texture2DCompare( depths, centroidUV + texelSize * offset.yx, compare );
		float rt = texture2DCompare( depths, centroidUV + texelSize * offset.yy, compare );
		vec2 f = fract( uv * size + 0.5 );
		float a = mix( lb, lt, f.y );
		float b = mix( rb, rt, f.y );
		float c = mix( a, b, f.x );
		return c;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			return (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			return (
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DShadowLerp( shadowMap, shadowMapSize, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return 1.0;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		float dp = ( length( lightToPosition ) - shadowBias ) / 1000.0;
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif
`,t.ShaderChunk.shadowmap_pars_vertex=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHTS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHTS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHTS ];
	#endif
	#if NUM_SPOT_LIGHTS > 0
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHTS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHTS ];
	#endif
	#if NUM_POINT_LIGHTS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHTS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHTS ];
	#endif
#endif
`,t.ShaderChunk.shadowmap_vertex=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHTS > 0
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * worldPosition;
	}
	#endif
	#if NUM_SPOT_LIGHTS > 0
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * worldPosition;
	}
	#endif
	#if NUM_POINT_LIGHTS > 0
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * worldPosition;
	}
	#endif
#endif
`,t.ShaderChunk.shadowmask_pars_fragment=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHTS > 0
	DirectionalLight directionalLight;
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		shadow *= bool( directionalLight.shadow ) ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#endif
	#if NUM_SPOT_LIGHTS > 0
	SpotLight spotLight;
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		shadow *= bool( spotLight.shadow ) ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
	}
	#endif
	#if NUM_POINT_LIGHTS > 0
	PointLight pointLight;
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		shadow *= bool( pointLight.shadow ) ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ] ) : 1.0;
	}
	#endif
	#endif
	return shadow;
}
`,t.ShaderChunk.skinbase_vertex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t.ShaderChunk.skinning_pars_vertex=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform sampler2D boneTexture;
		uniform int boneTextureWidth;
		uniform int boneTextureHeight;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureWidth ) );
			float y = floor( j / float( boneTextureWidth ) );
			float dx = 1.0 / float( boneTextureWidth );
			float dy = 1.0 / float( boneTextureHeight );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif
`,t.ShaderChunk.skinning_vertex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	skinned  = bindMatrixInverse * skinned;
#endif
`,t.ShaderChunk.skinnormal_vertex=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix  = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
#endif
`,t.ShaderChunk.specularmap_fragment=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t.ShaderChunk.specularmap_pars_fragment=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t.ShaderChunk.tonemapping_fragment=`#if defined( TONE_MAPPING )
  gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif
`,t.ShaderChunk.tonemapping_pars_fragment=`#define saturate(a) clamp( a, 0.0, 1.0 )
uniform float toneMappingExposure;
uniform float toneMappingWhitePoint;
vec3 LinearToneMapping( vec3 color ) {
  return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
  color *= toneMappingExposure;
  return saturate( color / ( vec3( 1.0 ) + color ) );
}
#define Uncharted2Helper( x ) max( ( ( x * ( 0.15 * x + 0.10 * 0.50 ) + 0.20 * 0.02 ) / ( x * ( 0.15 * x + 0.50 ) + 0.20 * 0.30 ) ) - 0.02 / 0.30, vec3( 0.0 ) )
vec3 Uncharted2ToneMapping( vec3 color ) {
  color *= toneMappingExposure;
  return saturate( Uncharted2Helper( color ) / Uncharted2Helper( vec3( toneMappingWhitePoint ) ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
  color *= toneMappingExposure;
  color = max( vec3( 0.0 ), color - 0.004 );
  return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
`,t.ShaderChunk.uv2_pars_fragment=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,t.ShaderChunk.uv2_pars_vertex=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
#endif`,t.ShaderChunk.uv2_vertex=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = uv2;
#endif`,t.ShaderChunk.uv_pars_fragment=`#if defined( USE_MAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_SPECULARMAP ) || defined( USE_ALPHAMAP ) || defined( USE_EMISSIVEMAP ) || defined( USE_ROUGHNESSMAP ) || defined( USE_METALNESSMAP )
	varying vec2 vUv;
#endif`,t.ShaderChunk.uv_pars_vertex=`#if defined( USE_MAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_SPECULARMAP ) || defined( USE_ALPHAMAP ) || defined( USE_EMISSIVEMAP ) || defined( USE_ROUGHNESSMAP ) || defined( USE_METALNESSMAP )
	varying vec2 vUv;
	uniform vec4 offsetRepeat;
#endif
`,t.ShaderChunk.uv_vertex=`#if defined( USE_MAP ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( USE_SPECULARMAP ) || defined( USE_ALPHAMAP ) || defined( USE_EMISSIVEMAP ) || defined( USE_ROUGHNESSMAP ) || defined( USE_METALNESSMAP )
	vUv = uv * offsetRepeat.zw + offsetRepeat.xy;
#endif`,t.ShaderChunk.worldpos_vertex=`#if defined( USE_ENVMAP ) || defined( PHONG ) || defined( PHYSICAL ) || defined( LAMBERT ) || defined ( USE_SHADOWMAP )
	#ifdef USE_SKINNING
		vec4 worldPosition = modelMatrix * skinned;
	#else
		vec4 worldPosition = modelMatrix * vec4( transformed, 1.0 );
	#endif
#endif
`,t.UniformsUtils={merge:function(e){for(var n={},r=0;r<e.length;r++){var a=this.clone(e[r]);for(var s in a)n[s]=a[s]}return n},clone:function(e){var n={};for(var r in e){n[r]={};for(var a in e[r]){var s=e[r][a];s instanceof t.Color||s instanceof t.Vector2||s instanceof t.Vector3||s instanceof t.Vector4||s instanceof t.Matrix3||s instanceof t.Matrix4||s instanceof t.Texture?n[r][a]=s.clone():Array.isArray(s)?n[r][a]=s.slice():n[r][a]=s}}return n}},t.UniformsLib={common:{diffuse:{type:"c",value:new t.Color(15658734)},opacity:{type:"1f",value:1},map:{type:"t",value:null},offsetRepeat:{type:"v4",value:new t.Vector4(0,0,1,1)},specularMap:{type:"t",value:null},alphaMap:{type:"t",value:null},envMap:{type:"t",value:null},flipEnvMap:{type:"1f",value:-1},reflectivity:{type:"1f",value:1},refractionRatio:{type:"1f",value:.98}},aomap:{aoMap:{type:"t",value:null},aoMapIntensity:{type:"1f",value:1}},lightmap:{lightMap:{type:"t",value:null},lightMapIntensity:{type:"1f",value:1}},emissivemap:{emissiveMap:{type:"t",value:null}},bumpmap:{bumpMap:{type:"t",value:null},bumpScale:{type:"1f",value:1}},normalmap:{normalMap:{type:"t",value:null},normalScale:{type:"v2",value:new t.Vector2(1,1)}},displacementmap:{displacementMap:{type:"t",value:null},displacementScale:{type:"1f",value:1},displacementBias:{type:"1f",value:0}},roughnessmap:{roughnessMap:{type:"t",value:null}},metalnessmap:{metalnessMap:{type:"t",value:null}},fog:{fogDensity:{type:"1f",value:25e-5},fogNear:{type:"1f",value:1},fogFar:{type:"1f",value:2e3},fogColor:{type:"c",value:new t.Color(16777215)}},lights:{ambientLightColor:{type:"3fv",value:[]},directionalLights:{type:"sa",value:[],properties:{direction:{type:"v3"},color:{type:"c"},shadow:{type:"1i"},shadowBias:{type:"1f"},shadowRadius:{type:"1f"},shadowMapSize:{type:"v2"}}},directionalShadowMap:{type:"tv",value:[]},directionalShadowMatrix:{type:"m4v",value:[]},spotLights:{type:"sa",value:[],properties:{color:{type:"c"},position:{type:"v3"},direction:{type:"v3"},distance:{type:"1f"},coneCos:{type:"1f"},penumbraCos:{type:"1f"},decay:{type:"1f"},shadow:{type:"1i"},shadowBias:{type:"1f"},shadowRadius:{type:"1f"},shadowMapSize:{type:"v2"}}},spotShadowMap:{type:"tv",value:[]},spotShadowMatrix:{type:"m4v",value:[]},pointLights:{type:"sa",value:[],properties:{color:{type:"c"},position:{type:"v3"},decay:{type:"1f"},distance:{type:"1f"},shadow:{type:"1i"},shadowBias:{type:"1f"},shadowRadius:{type:"1f"},shadowMapSize:{type:"v2"}}},pointShadowMap:{type:"tv",value:[]},pointShadowMatrix:{type:"m4v",value:[]},hemisphereLights:{type:"sa",value:[],properties:{direction:{type:"v3"},skyColor:{type:"c"},groundColor:{type:"c"}}}},points:{diffuse:{type:"c",value:new t.Color(15658734)},opacity:{type:"1f",value:1},size:{type:"1f",value:1},scale:{type:"1f",value:1},map:{type:"t",value:null},offsetRepeat:{type:"v4",value:new t.Vector4(0,0,1,1)}}},t.ShaderChunk.cube_frag=`uniform samplerCube tCube;
uniform float tFlip;
varying vec3 vWorldPosition;
#include <common>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	gl_FragColor = textureCube( tCube, vec3( tFlip * vWorldPosition.x, vWorldPosition.yz ) );
	#include <logdepthbuf_fragment>
}
`,t.ShaderChunk.cube_vert=`varying vec3 vWorldPosition;
#include <common>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vWorldPosition = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
}
`,t.ShaderChunk.depth_frag=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( gl_FragCoord.z ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( gl_FragCoord.z );
	#endif
}
`,t.ShaderChunk.depth_vert=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
	#include <begin_vertex>
	#include <displacementmap_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
}
`,t.ShaderChunk.distanceRGBA_frag=`uniform vec3 lightPos;
varying vec4 vWorldPosition;
#include <common>
#include <packing>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	gl_FragColor = packDepthToRGBA( length( vWorldPosition.xyz - lightPos.xyz ) / 1000.0 );
}
`,t.ShaderChunk.distanceRGBA_vert=`varying vec4 vWorldPosition;
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <skinbase_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition;
}
`,t.ShaderChunk.equirect_frag=`uniform sampler2D tEquirect;
uniform float tFlip;
varying vec3 vWorldPosition;
#include <common>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 direction = normalize( vWorldPosition );
	vec2 sampleUV;
	sampleUV.y = saturate( tFlip * direction.y * -0.5 + 0.5 );
	sampleUV.x = atan( direction.z, direction.x ) * RECIPROCAL_PI2 + 0.5;
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <logdepthbuf_fragment>
}
`,t.ShaderChunk.equirect_vert=`varying vec3 vWorldPosition;
#include <common>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vWorldPosition = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
}
`,t.ShaderChunk.linedashed_frag=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <premultiplied_alpha_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`,t.ShaderChunk.linedashed_vert=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
	vLineDistance = scale * lineDistance;
	vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
}
`,t.ShaderChunk.meshbasic_frag=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight;
	reflectedLight.directDiffuse = vec3( 0.0 );
	reflectedLight.directSpecular = vec3( 0.0 );
	reflectedLight.indirectDiffuse = diffuseColor.rgb;
	reflectedLight.indirectSpecular = vec3( 0.0 );
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <premultiplied_alpha_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`,t.ShaderChunk.meshbasic_vert=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
}
`,t.ShaderChunk.meshlambert_frag=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
#endif
#include <common>
#include <packing>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_pars_fragment>
#include <bsdfs>
#include <lights_pars>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	reflectedLight.indirectDiffuse = getAmbientLightIrradiance( ambientLightColor );
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <premultiplied_alpha_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`,t.ShaderChunk.meshlambert_vert=`#define LAMBERT
varying vec3 vLightFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars>
#include <color_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
}
`,t.ShaderChunk.meshphong_frag=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_template>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <premultiplied_alpha_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`,t.ShaderChunk.meshphong_vert=`#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <displacementmap_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
}
`,t.ShaderChunk.meshphysical_frag=`#define PHYSICAL
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
uniform float envMapIntensity;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <packing>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <lights_pars>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_template>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <premultiplied_alpha_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`,t.ShaderChunk.meshphysical_vert=`#define PHYSICAL
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
	#include <begin_vertex>
	#include <displacementmap_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
}
`,t.ShaderChunk.normal_frag=`uniform float opacity;
varying vec3 vNormal;
#include <common>
#include <packing>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	gl_FragColor = vec4( packNormalToRGB( vNormal ), opacity );
	#include <logdepthbuf_fragment>
}
`,t.ShaderChunk.normal_vert=`varying vec3 vNormal;
#include <common>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vNormal = normalize( normalMatrix * normal );
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
}
`,t.ShaderChunk.points_frag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <premultiplied_alpha_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}
`,t.ShaderChunk.points_vert=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
	#include <begin_vertex>
	#include <project_vertex>
	#ifdef USE_SIZEATTENUATION
		gl_PointSize = size * ( scale / - mvPosition.z );
	#else
		gl_PointSize = size;
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
}
`,t.ShaderChunk.shadow_frag=`uniform float opacity;
#include <common>
#include <packing>
#include <bsdfs>
#include <lights_pars>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( 0.0, 0.0, 0.0, opacity * ( 1.0  - getShadowMask() ) );
}
`,t.ShaderChunk.shadow_vert=`#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
}
`,t.ShaderLib={basic:{uniforms:t.UniformsUtils.merge([t.UniformsLib.common,t.UniformsLib.aomap,t.UniformsLib.fog]),vertexShader:t.ShaderChunk.meshbasic_vert,fragmentShader:t.ShaderChunk.meshbasic_frag},lambert:{uniforms:t.UniformsUtils.merge([t.UniformsLib.common,t.UniformsLib.aomap,t.UniformsLib.lightmap,t.UniformsLib.emissivemap,t.UniformsLib.fog,t.UniformsLib.lights,{emissive:{type:"c",value:new t.Color(0)}}]),vertexShader:t.ShaderChunk.meshlambert_vert,fragmentShader:t.ShaderChunk.meshlambert_frag},phong:{uniforms:t.UniformsUtils.merge([t.UniformsLib.common,t.UniformsLib.aomap,t.UniformsLib.lightmap,t.UniformsLib.emissivemap,t.UniformsLib.bumpmap,t.UniformsLib.normalmap,t.UniformsLib.displacementmap,t.UniformsLib.fog,t.UniformsLib.lights,{emissive:{type:"c",value:new t.Color(0)},specular:{type:"c",value:new t.Color(1118481)},shininess:{type:"1f",value:30}}]),vertexShader:t.ShaderChunk.meshphong_vert,fragmentShader:t.ShaderChunk.meshphong_frag},standard:{uniforms:t.UniformsUtils.merge([t.UniformsLib.common,t.UniformsLib.aomap,t.UniformsLib.lightmap,t.UniformsLib.emissivemap,t.UniformsLib.bumpmap,t.UniformsLib.normalmap,t.UniformsLib.displacementmap,t.UniformsLib.roughnessmap,t.UniformsLib.metalnessmap,t.UniformsLib.fog,t.UniformsLib.lights,{emissive:{type:"c",value:new t.Color(0)},roughness:{type:"1f",value:.5},metalness:{type:"1f",value:0},envMapIntensity:{type:"1f",value:1}}]),vertexShader:t.ShaderChunk.meshphysical_vert,fragmentShader:t.ShaderChunk.meshphysical_frag},points:{uniforms:t.UniformsUtils.merge([t.UniformsLib.points,t.UniformsLib.fog]),vertexShader:t.ShaderChunk.points_vert,fragmentShader:t.ShaderChunk.points_frag},dashed:{uniforms:t.UniformsUtils.merge([t.UniformsLib.common,t.UniformsLib.fog,{scale:{type:"1f",value:1},dashSize:{type:"1f",value:1},totalSize:{type:"1f",value:2}}]),vertexShader:t.ShaderChunk.linedashed_vert,fragmentShader:t.ShaderChunk.linedashed_frag},depth:{uniforms:t.UniformsUtils.merge([t.UniformsLib.common,t.UniformsLib.displacementmap]),vertexShader:t.ShaderChunk.depth_vert,fragmentShader:t.ShaderChunk.depth_frag},normal:{uniforms:{opacity:{type:"1f",value:1}},vertexShader:t.ShaderChunk.normal_vert,fragmentShader:t.ShaderChunk.normal_frag},cube:{uniforms:{tCube:{type:"t",value:null},tFlip:{type:"1f",value:-1}},vertexShader:t.ShaderChunk.cube_vert,fragmentShader:t.ShaderChunk.cube_frag},equirect:{uniforms:{tEquirect:{type:"t",value:null},tFlip:{type:"1f",value:-1}},vertexShader:t.ShaderChunk.equirect_vert,fragmentShader:t.ShaderChunk.equirect_frag},distanceRGBA:{uniforms:{lightPos:{type:"v3",value:new t.Vector3}},vertexShader:t.ShaderChunk.distanceRGBA_vert,fragmentShader:t.ShaderChunk.distanceRGBA_frag}},t.ShaderLib.physical={uniforms:t.UniformsUtils.merge([t.ShaderLib.standard.uniforms,{}]),vertexShader:t.ShaderChunk.meshphysical_vert,fragmentShader:t.ShaderChunk.meshphysical_frag},t.WebGLRenderer=function(e){console.log("THREE.WebGLRenderer",t.REVISION),e=e||{};var n=e.canvas!==void 0?e.canvas:document.createElement("canvas"),r=e.context!==void 0?e.context:null,a=e.alpha!==void 0?e.alpha:!1,s=e.depth!==void 0?e.depth:!0,o=e.stencil!==void 0?e.stencil:!0,l=e.antialias!==void 0?e.antialias:!1,c=e.premultipliedAlpha!==void 0?e.premultipliedAlpha:!0,u=e.preserveDrawingBuffer!==void 0?e.preserveDrawingBuffer:!1,h=[],d=[],g=-1,m=[],p=-1,v=new Float32Array(8),x=[],_=[];this.domElement=n,this.context=null,this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.gammaInput=!1,this.gammaOutput=!1,this.physicallyCorrectLights=!1,this.toneMapping=t.LinearToneMapping,this.toneMappingExposure=1,this.toneMappingWhitePoint=1,this.maxMorphTargets=8,this.maxMorphNormals=4,this.autoScaleCubemaps=!0;var b=this,y=null,w=null,E=null,M=-1,A="",L=null,I=new t.Vector4,N=null,P=new t.Vector4,U=0,k=new t.Color(0),V=0,j=n.width,R=n.height,q=1,X=new t.Vector4(0,0,j,R),H=!1,Y=new t.Vector4(0,0,j,R),K=new t.Frustum,O=new t.WebGLClipping,B=!1,F=!1,Q=new t.Sphere,ee=new t.Matrix4,$=new t.Vector3,ie={hash:"",ambient:[0,0,0],directional:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadowMap:[],spotShadowMatrix:[],point:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],shadows:[]},ge={geometries:0,textures:0},_e={calls:0,vertices:0,faces:0,points:0};this.info={render:_e,memory:ge,programs:null};var C;try{var He={alpha:a,depth:s,stencil:o,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u};if(C=r||n.getContext("webgl",He)||n.getContext("experimental-webgl",He),C===null)throw n.getContext("webgl")!==null?"Error creating WebGL context with your selected attributes.":"Error creating WebGL context.";C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}}),n.addEventListener("webglcontextlost",Le,!1)}catch(S){console.error("THREE.WebGLRenderer: "+S)}var qe=typeof WebGL2RenderingContext<"u"&&C instanceof WebGL2RenderingContext,Ie=new t.WebGLExtensions(C);Ie.get("WEBGL_depth_texture"),Ie.get("OES_texture_float"),Ie.get("OES_texture_float_linear"),Ie.get("OES_texture_half_float"),Ie.get("OES_texture_half_float_linear"),Ie.get("OES_standard_derivatives"),Ie.get("ANGLE_instanced_arrays"),Ie.get("OES_element_index_uint")&&(t.BufferGeometry.MaxIndex=4294967296);var We=new t.WebGLCapabilities(C,Ie,e),pe=new t.WebGLState(C,Ie,ot),Pe=new t.WebGLProperties,ze=new t.WebGLObjects(C,Pe,this.info),Ge=new t.WebGLPrograms(this,We),z=new t.WebGLLights;this.info.programs=Ge.programs;var D=new t.WebGLBufferRenderer(C,Ie,_e),le=new t.WebGLIndexedBufferRenderer(C,Ie,_e);function ve(){return w===null?q:1}function me(S,T,Z,se){c===!0&&(S*=se,T*=se,Z*=se),pe.clearColor(S,T,Z,se)}function ye(){pe.init(),pe.scissor(I.copy(X).multiplyScalar(q)),pe.viewport(P.copy(Y).multiplyScalar(q)),me(k.r,k.g,k.b,V)}function De(){y=null,L=null,A="",M=-1,pe.reset()}ye(),this.context=C,this.capabilities=We,this.extensions=Ie,this.properties=Pe,this.state=pe;var W=new t.WebGLShadowMap(this,ie,ze);this.shadowMap=W;var te=new t.SpritePlugin(this,x),Ae=new t.LensFlarePlugin(this,_);this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){Ie.get("WEBGL_lose_context").loseContext()},this.getMaxAnisotropy=function(){var S;return function(){if(S!==void 0)return S;var Z=Ie.get("EXT_texture_filter_anisotropic");return Z!==null?S=C.getParameter(Z.MAX_TEXTURE_MAX_ANISOTROPY_EXT):S=0,S}}(),this.getPrecision=function(){return We.precision},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(Y.z,Y.w,!1))},this.getSize=function(){return{width:j,height:R}},this.setSize=function(S,T,Z){j=S,R=T,n.width=S*q,n.height=T*q,Z!==!1&&(n.style.width=S+"px",n.style.height=T+"px"),this.setViewport(0,0,S,T)},this.setViewport=function(S,T,Z,se){pe.viewport(Y.set(S,T,Z,se))},this.setScissor=function(S,T,Z,se){pe.scissor(X.set(S,T,Z,se))},this.setScissorTest=function(S){pe.setScissorTest(H=S)},this.getClearColor=function(){return k},this.setClearColor=function(S,T){k.set(S),V=T!==void 0?T:1,me(k.r,k.g,k.b,V)},this.getClearAlpha=function(){return V},this.setClearAlpha=function(S){V=S,me(k.r,k.g,k.b,V)},this.clear=function(S,T,Z){var se=0;(S===void 0||S)&&(se|=C.COLOR_BUFFER_BIT),(T===void 0||T)&&(se|=C.DEPTH_BUFFER_BIT),(Z===void 0||Z)&&(se|=C.STENCIL_BUFFER_BIT),C.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.clearTarget=function(S,T,Z,se){this.setRenderTarget(S),this.clear(T,Z,se)},this.resetGLState=De,this.dispose=function(){n.removeEventListener("webglcontextlost",Le,!1)};function Le(S){S.preventDefault(),De(),ye(),Pe.clear()}function Ee(S){var T=S.target;T.removeEventListener("dispose",Ee),Ye(T),ge.textures--}function Ue(S){var T=S.target;T.removeEventListener("dispose",Ue),$e(T),ge.textures--}function Fe(S){var T=S.target;T.removeEventListener("dispose",Fe),at(T)}function Ye(S){var T=Pe.get(S);if(S.image&&T.__image__webglTextureCube)C.deleteTexture(T.__image__webglTextureCube);else{if(T.__webglInit===void 0)return;C.deleteTexture(T.__webglTexture)}Pe.delete(S)}function $e(S){var T=Pe.get(S),Z=Pe.get(S.texture);if(S){if(Z.__webglTexture!==void 0&&C.deleteTexture(Z.__webglTexture),S.depthTexture&&S.depthTexture.dispose(),S instanceof t.WebGLRenderTargetCube)for(var se=0;se<6;se++)C.deleteFramebuffer(T.__webglFramebuffer[se]),T.__webglDepthbuffer&&C.deleteRenderbuffer(T.__webglDepthbuffer[se]);else C.deleteFramebuffer(T.__webglFramebuffer),T.__webglDepthbuffer&&C.deleteRenderbuffer(T.__webglDepthbuffer);Pe.delete(S.texture),Pe.delete(S)}}function at(S){J(S),Pe.delete(S)}function J(S){var T=Pe.get(S).program;S.program=void 0,T!==void 0&&Ge.releaseProgram(T)}this.renderBufferImmediate=function(S,T,Z){pe.initAttributes();var se=Pe.get(S);S.hasPositions&&!se.position&&(se.position=C.createBuffer()),S.hasNormals&&!se.normal&&(se.normal=C.createBuffer()),S.hasUvs&&!se.uv&&(se.uv=C.createBuffer()),S.hasColors&&!se.color&&(se.color=C.createBuffer());var ce=T.getAttributes();if(S.hasPositions&&(C.bindBuffer(C.ARRAY_BUFFER,se.position),C.bufferData(C.ARRAY_BUFFER,S.positionArray,C.DYNAMIC_DRAW),pe.enableAttribute(ce.position),C.vertexAttribPointer(ce.position,3,C.FLOAT,!1,0,0)),S.hasNormals){if(C.bindBuffer(C.ARRAY_BUFFER,se.normal),Z.type!=="MeshPhongMaterial"&&Z.type!=="MeshStandardMaterial"&&Z.type!=="MeshPhysicalMaterial"&&Z.shading===t.FlatShading)for(var be=0,Ce=S.count*3;be<Ce;be+=9){var Me=S.normalArray,ke=(Me[be+0]+Me[be+3]+Me[be+6])/3,Ne=(Me[be+1]+Me[be+4]+Me[be+7])/3,Te=(Me[be+2]+Me[be+5]+Me[be+8])/3;Me[be+0]=ke,Me[be+1]=Ne,Me[be+2]=Te,Me[be+3]=ke,Me[be+4]=Ne,Me[be+5]=Te,Me[be+6]=ke,Me[be+7]=Ne,Me[be+8]=Te}C.bufferData(C.ARRAY_BUFFER,S.normalArray,C.DYNAMIC_DRAW),pe.enableAttribute(ce.normal),C.vertexAttribPointer(ce.normal,3,C.FLOAT,!1,0,0)}S.hasUvs&&Z.map&&(C.bindBuffer(C.ARRAY_BUFFER,se.uv),C.bufferData(C.ARRAY_BUFFER,S.uvArray,C.DYNAMIC_DRAW),pe.enableAttribute(ce.uv),C.vertexAttribPointer(ce.uv,2,C.FLOAT,!1,0,0)),S.hasColors&&Z.vertexColors!==t.NoColors&&(C.bindBuffer(C.ARRAY_BUFFER,se.color),C.bufferData(C.ARRAY_BUFFER,S.colorArray,C.DYNAMIC_DRAW),pe.enableAttribute(ce.color),C.vertexAttribPointer(ce.color,3,C.FLOAT,!1,0,0)),pe.disableUnusedAttributes(),C.drawArrays(C.TRIANGLES,0,S.count),S.count=0},this.renderBufferDirect=function(S,T,Z,se,ce,be){Li(se);var Ce=sr(S,T,se,ce),Me=!1,ke=Z.id+"_"+Ce.id+"_"+se.wireframe;ke!==A&&(A=ke,Me=!0);var Ne=ce.morphTargetInfluences;if(Ne!==void 0){for(var Te=[],we=0,lt=Ne.length;we<lt;we++){var st=Ne[we];Te.push([st,we])}Te.sort(xe),Te.length>8&&(Te.length=8);for(var mt=Z.morphAttributes,we=0,lt=Te.length;we<lt;we++){var st=Te[we];if(v[we]=st[0],st[0]!==0){var yt=st[1];se.morphTargets===!0&&mt.position&&Z.addAttribute("morphTarget"+we,mt.position[yt]),se.morphNormals===!0&&mt.normal&&Z.addAttribute("morphNormal"+we,mt.normal[yt])}else se.morphTargets===!0&&Z.removeAttribute("morphTarget"+we),se.morphNormals===!0&&Z.removeAttribute("morphNormal"+we)}Ce.getUniforms().setValue(C,"morphTargetInfluences",v),Me=!0}var yt=Z.index,Ot=Z.attributes.position;se.wireframe===!0&&(yt=ze.getWireframeAttribute(Z));var Be;yt!==null?(Be=le,Be.setIndex(yt)):Be=D,Me&&(ue(se,Ce,Z),yt!==null&&C.bindBuffer(C.ELEMENT_ARRAY_BUFFER,ze.getAttributeBuffer(yt)));var lr=0,ln=1/0;yt!==null?ln=yt.count:Ot!==void 0&&(ln=Ot.count);var Qa=Z.drawRange.start,gl=Z.drawRange.count,es=be!==null?be.start:0,vl=be!==null?be.count:1/0,Wr=Math.max(lr,Qa,es),_l=Math.min(lr+ln,Qa+gl,es+vl)-1,ts=Math.max(0,_l-Wr+1);if(ce instanceof t.Mesh)if(se.wireframe===!0)pe.setLineWidth(se.wireframeLinewidth*ve()),Be.setMode(C.LINES);else switch(ce.drawMode){case t.TrianglesDrawMode:Be.setMode(C.TRIANGLES);break;case t.TriangleStripDrawMode:Be.setMode(C.TRIANGLE_STRIP);break;case t.TriangleFanDrawMode:Be.setMode(C.TRIANGLE_FAN);break}else if(ce instanceof t.Line){var Xr=se.linewidth;Xr===void 0&&(Xr=1),pe.setLineWidth(Xr*ve()),ce instanceof t.LineSegments?Be.setMode(C.LINES):Be.setMode(C.LINE_STRIP)}else ce instanceof t.Points&&Be.setMode(C.POINTS);Z instanceof t.InstancedBufferGeometry?Z.maxInstancedCount>0&&Be.renderInstances(Z,Wr,ts):Be.render(Wr,ts)};function ue(S,T,Z,se){var ce;if(Z instanceof t.InstancedBufferGeometry&&(ce=Ie.get("ANGLE_instanced_arrays"),ce===null)){console.error("THREE.WebGLRenderer.setupVertexAttributes: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}se===void 0&&(se=0),pe.initAttributes();var be=Z.attributes,Ce=T.getAttributes(),Me=S.defaultAttributeValues;for(var ke in Ce){var Ne=Ce[ke];if(Ne>=0){var Te=be[ke];if(Te!==void 0){var we=C.FLOAT,lt=Te.array,st=Te.normalized;lt instanceof Float32Array?we=C.FLOAT:lt instanceof Float64Array?console.warn("Unsupported data buffer format: Float64Array"):lt instanceof Uint16Array?we=C.UNSIGNED_SHORT:lt instanceof Int16Array?we=C.SHORT:lt instanceof Uint32Array?we=C.UNSIGNED_INT:lt instanceof Int32Array?we=C.INT:lt instanceof Int8Array?we=C.BYTE:lt instanceof Uint8Array&&(we=C.UNSIGNED_BYTE);var mt=Te.itemSize,yt=ze.getAttributeBuffer(Te);if(Te instanceof t.InterleavedBufferAttribute){var Ot=Te.data,Be=Ot.stride,lr=Te.offset;Ot instanceof t.InstancedInterleavedBuffer?(pe.enableAttributeAndDivisor(Ne,Ot.meshPerAttribute,ce),Z.maxInstancedCount===void 0&&(Z.maxInstancedCount=Ot.meshPerAttribute*Ot.count)):pe.enableAttribute(Ne),C.bindBuffer(C.ARRAY_BUFFER,yt),C.vertexAttribPointer(Ne,mt,we,st,Be*Ot.array.BYTES_PER_ELEMENT,(se*Be+lr)*Ot.array.BYTES_PER_ELEMENT)}else Te instanceof t.InstancedBufferAttribute?(pe.enableAttributeAndDivisor(Ne,Te.meshPerAttribute,ce),Z.maxInstancedCount===void 0&&(Z.maxInstancedCount=Te.meshPerAttribute*Te.count)):pe.enableAttribute(Ne),C.bindBuffer(C.ARRAY_BUFFER,yt),C.vertexAttribPointer(Ne,mt,we,st,0,se*mt*Te.array.BYTES_PER_ELEMENT)}else if(Me!==void 0){var ln=Me[ke];if(ln!==void 0)switch(ln.length){case 2:C.vertexAttrib2fv(Ne,ln);break;case 3:C.vertexAttrib3fv(Ne,ln);break;case 4:C.vertexAttrib4fv(Ne,ln);break;default:C.vertexAttrib1fv(Ne,ln)}}}}pe.disableUnusedAttributes()}function xe(S,T){return Math.abs(T[0])-Math.abs(S[0])}function Re(S,T){return S.object.renderOrder!==T.object.renderOrder?S.object.renderOrder-T.object.renderOrder:S.material.id!==T.material.id?S.material.id-T.material.id:S.z!==T.z?S.z-T.z:S.id-T.id}function Oe(S,T){return S.object.renderOrder!==T.object.renderOrder?S.object.renderOrder-T.object.renderOrder:S.z!==T.z?T.z-S.z:S.id-T.id}this.render=function(S,T,Z,se){if(!(T instanceof t.Camera)){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}var ce=S.fog;if(A="",M=-1,L=null,S.autoUpdate===!0&&S.updateMatrixWorld(),T.parent===null&&T.updateMatrixWorld(),T.matrixWorldInverse.getInverse(T.matrixWorld),ee.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),K.setFromMatrix(ee),h.length=0,g=-1,p=-1,x.length=0,_.length=0,F=this.localClippingEnabled,B=O.init(this.clippingPlanes,F,T),ct(S,T),d.length=g+1,m.length=p+1,b.sortObjects===!0&&(d.sort(Re),m.sort(Oe)),B&&O.beginShadows(),Ze(h),W.render(S,T),rt(h,T),B&&O.endShadows(),_e.calls=0,_e.vertices=0,_e.faces=0,_e.points=0,Z===void 0&&(Z=null),this.setRenderTarget(Z),(this.autoClear||se)&&this.clear(this.autoClearColor,this.autoClearDepth,this.autoClearStencil),S.overrideMaterial){var be=S.overrideMaterial;Ut(d,T,ce,be),Ut(m,T,ce,be)}else pe.setBlending(t.NoBlending),Ut(d,T,ce),Ut(m,T,ce);if(te.render(S,T),Ae.render(S,T,P),Z){var Ce=Z.texture;Ce.generateMipmaps&&Xt(Z)&&Ce.minFilter!==t.NearestFilter&&Ce.minFilter!==t.LinearFilter&&dn(Z)}pe.setDepthTest(!0),pe.setDepthWrite(!0),pe.setColorWrite(!0)};function it(S,T,Z,se,ce){var be,Ce;Z.transparent?(be=m,Ce=++p):(be=d,Ce=++g);var Me=be[Ce];Me!==void 0?(Me.id=S.id,Me.object=S,Me.geometry=T,Me.material=Z,Me.z=$.z,Me.group=ce):(Me={id:S.id,object:S,geometry:T,material:Z,z:$.z,group:ce},be.push(Me))}function gt(S){var T=S.geometry;return T.boundingSphere===null&&T.computeBoundingSphere(),Q.copy(T.boundingSphere).applyMatrix4(S.matrixWorld),sn(Q)}function St(S){return Q.center.set(0,0,0),Q.radius=.7071067811865476,Q.applyMatrix4(S.matrixWorld),sn(Q)}function sn(S){if(!K.intersectsSphere(S))return!1;var T=O.numPlanes;if(T===0)return!0;var Z=b.clippingPlanes,se=S.center,ce=-S.radius,be=0;do if(Z[be].distanceToPoint(se)<ce)return!1;while(++be!==T);return!0}function ct(S,T){if(S.visible!==!1){if(S.layers.test(T.layers)){if(S instanceof t.Light)h.push(S);else if(S instanceof t.Sprite)(S.frustumCulled===!1||St(S)===!0)&&x.push(S);else if(S instanceof t.LensFlare)_.push(S);else if(S instanceof t.ImmediateRenderObject)b.sortObjects===!0&&($.setFromMatrixPosition(S.matrixWorld),$.applyProjection(ee)),it(S,null,S.material,$.z,null);else if((S instanceof t.Mesh||S instanceof t.Line||S instanceof t.Points)&&(S instanceof t.SkinnedMesh&&S.skeleton.update(),S.frustumCulled===!1||gt(S)===!0)){var Z=S.material;if(Z.visible===!0){b.sortObjects===!0&&($.setFromMatrixPosition(S.matrixWorld),$.applyProjection(ee));var se=ze.update(S);if(Z instanceof t.MultiMaterial)for(var ce=se.groups,be=Z.materials,Ce=0,Me=ce.length;Ce<Me;Ce++){var ke=ce[Ce],Ne=be[ke.materialIndex];Ne.visible===!0&&it(S,se,Ne,$.z,ke)}else it(S,se,Z,$.z,null)}}}for(var Te=S.children,Ce=0,Me=Te.length;Ce<Me;Ce++)ct(Te[Ce],T)}}function Ut(S,T,Z,se){for(var ce=0,be=S.length;ce<be;ce++){var Ce=S[ce],Me=Ce.object,ke=Ce.geometry,Ne=se===void 0?Ce.material:se,Te=Ce.group;if(Me.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,Me.matrixWorld),Me.normalMatrix.getNormalMatrix(Me.modelViewMatrix),Me instanceof t.ImmediateRenderObject){Li(Ne);var we=sr(T,Z,Ne,Me);A="",Me.render(function(lt){b.renderBufferImmediate(lt,we,Ne)})}else b.renderBufferDirect(T,Z,ke,Ne,Me,Te)}}function Bt(S,T,Z){var se=Pe.get(S),ce=Ge.getParameters(S,ie,T,O.numPlanes,Z),be=Ge.getProgramCode(S,ce),Ce=se.program,Me=!0;if(Ce===void 0)S.addEventListener("dispose",Fe);else if(Ce.code!==be)J(S);else{if(ce.shaderID!==void 0)return;Me=!1}if(Me){if(ce.shaderID){var ke=t.ShaderLib[ce.shaderID];se.__webglShader={name:S.type,uniforms:t.UniformsUtils.clone(ke.uniforms),vertexShader:ke.vertexShader,fragmentShader:ke.fragmentShader}}else se.__webglShader={name:S.type,uniforms:S.uniforms,vertexShader:S.vertexShader,fragmentShader:S.fragmentShader};S.__webglShader=se.__webglShader,Ce=Ge.acquireProgram(S,ce,be),se.program=Ce,S.program=Ce}var Ne=Ce.getAttributes();if(S.morphTargets){S.numSupportedMorphTargets=0;for(var Te=0;Te<b.maxMorphTargets;Te++)Ne["morphTarget"+Te]>=0&&S.numSupportedMorphTargets++}if(S.morphNormals){S.numSupportedMorphNormals=0;for(var Te=0;Te<b.maxMorphNormals;Te++)Ne["morphNormal"+Te]>=0&&S.numSupportedMorphNormals++}var we=se.__webglShader.uniforms;(!(S instanceof t.ShaderMaterial)&&!(S instanceof t.RawShaderMaterial)||S.clipping===!0)&&(se.numClippingPlanes=O.numPlanes,we.clippingPlanes=O.uniform),S.lights&&(se.lightsHash=ie.hash,we.ambientLightColor.value=ie.ambient,we.directionalLights.value=ie.directional,we.spotLights.value=ie.spot,we.pointLights.value=ie.point,we.hemisphereLights.value=ie.hemi,we.directionalShadowMap.value=ie.directionalShadowMap,we.directionalShadowMatrix.value=ie.directionalShadowMatrix,we.spotShadowMap.value=ie.spotShadowMap,we.spotShadowMatrix.value=ie.spotShadowMatrix,we.pointShadowMap.value=ie.pointShadowMap,we.pointShadowMatrix.value=ie.pointShadowMatrix);var lt=se.program.getUniforms(),st=t.WebGLUniforms.seqWithValue(lt.seq,we);se.uniformsList=st,se.dynamicUniforms=t.WebGLUniforms.splitDynamic(st,we)}function Li(S){S.side!==t.DoubleSide?pe.enable(C.CULL_FACE):pe.disable(C.CULL_FACE),pe.setFlipSided(S.side===t.BackSide),S.transparent===!0?pe.setBlending(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.premultipliedAlpha):pe.setBlending(t.NoBlending),pe.setDepthFunc(S.depthFunc),pe.setDepthTest(S.depthTest),pe.setDepthWrite(S.depthWrite),pe.setColorWrite(S.colorWrite),pe.setPolygonOffset(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits)}function sr(S,T,Z,se){U=0;var ce=Pe.get(Z);if(B){if(F||S!==L){var be=S===L&&Z.id===M;O.setState(Z.clippingPlanes,Z.clipShadows,S,ce,be)}ce.numClippingPlanes!==void 0&&ce.numClippingPlanes!==O.numPlanes&&(Z.needsUpdate=!0)}ce.program===void 0&&(Z.needsUpdate=!0),ce.lightsHash!==void 0&&ce.lightsHash!==ie.hash&&(Z.needsUpdate=!0),Z.needsUpdate&&(Bt(Z,T,se),Z.needsUpdate=!1);var Ce=!1,Me=!1,ke=!1,Ne=ce.program,Te=Ne.getUniforms(),we=ce.__webglShader.uniforms;if(Ne.id!==y&&(C.useProgram(Ne.program),y=Ne.id,Ce=!0,Me=!0,ke=!0),Z.id!==M&&(M=Z.id,Me=!0),Ce||S!==L){if(Te.set(C,S,"projectionMatrix"),We.logarithmicDepthBuffer&&Te.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),S!==L&&(L=S,Me=!0,ke=!0),Z instanceof t.ShaderMaterial||Z instanceof t.MeshPhongMaterial||Z instanceof t.MeshStandardMaterial||Z.envMap){var lt=Te.map.cameraPosition;lt!==void 0&&lt.setValue(C,$.setFromMatrixPosition(S.matrixWorld))}(Z instanceof t.MeshPhongMaterial||Z instanceof t.MeshLambertMaterial||Z instanceof t.MeshBasicMaterial||Z instanceof t.MeshStandardMaterial||Z instanceof t.ShaderMaterial||Z.skinning)&&Te.setValue(C,"viewMatrix",S.matrixWorldInverse),Te.set(C,b,"toneMappingExposure"),Te.set(C,b,"toneMappingWhitePoint")}if(Z.skinning){Te.setOptional(C,se,"bindMatrix"),Te.setOptional(C,se,"bindMatrixInverse");var st=se.skeleton;st&&(We.floatVertexTextures&&st.useVertexTexture?(Te.set(C,st,"boneTexture"),Te.set(C,st,"boneTextureWidth"),Te.set(C,st,"boneTextureHeight")):Te.setOptional(C,st,"boneMatrices"))}Me&&(Z.lights&&je(we,ke),T&&Z.fog&&he(we,T),(Z instanceof t.MeshBasicMaterial||Z instanceof t.MeshLambertMaterial||Z instanceof t.MeshPhongMaterial||Z instanceof t.MeshStandardMaterial||Z instanceof t.MeshDepthMaterial)&&Hr(we,Z),Z instanceof t.LineBasicMaterial?or(we,Z):Z instanceof t.LineDashedMaterial?(or(we,Z),G(we,Z)):Z instanceof t.PointsMaterial?re(we,Z):Z instanceof t.MeshLambertMaterial?ne(we,Z):Z instanceof t.MeshPhongMaterial?fe(we,Z):Z instanceof t.MeshPhysicalMaterial?Xe(we,Z):Z instanceof t.MeshStandardMaterial?Ve(we,Z):Z instanceof t.MeshDepthMaterial?Z.displacementMap&&(we.displacementMap.value=Z.displacementMap,we.displacementScale.value=Z.displacementScale,we.displacementBias.value=Z.displacementBias):Z instanceof t.MeshNormalMaterial&&(we.opacity.value=Z.opacity),t.WebGLUniforms.upload(C,ce.uniformsList,we,b)),Te.set(C,se,"modelViewMatrix"),Te.set(C,se,"normalMatrix"),Te.setValue(C,"modelMatrix",se.matrixWorld);var mt=ce.dynamicUniforms;return mt!==null&&(t.WebGLUniforms.evalDynamic(mt,we,se,S),t.WebGLUniforms.upload(C,mt,we,b)),Ne}function Hr(S,T){S.opacity.value=T.opacity,S.diffuse.value=T.color,T.emissive&&S.emissive.value.copy(T.emissive).multiplyScalar(T.emissiveIntensity),S.map.value=T.map,S.specularMap.value=T.specularMap,S.alphaMap.value=T.alphaMap,T.aoMap&&(S.aoMap.value=T.aoMap,S.aoMapIntensity.value=T.aoMapIntensity);var Z;if(T.map?Z=T.map:T.specularMap?Z=T.specularMap:T.displacementMap?Z=T.displacementMap:T.normalMap?Z=T.normalMap:T.bumpMap?Z=T.bumpMap:T.roughnessMap?Z=T.roughnessMap:T.metalnessMap?Z=T.metalnessMap:T.alphaMap?Z=T.alphaMap:T.emissiveMap&&(Z=T.emissiveMap),Z!==void 0){Z instanceof t.WebGLRenderTarget&&(Z=Z.texture);var se=Z.offset,ce=Z.repeat;S.offsetRepeat.value.set(se.x,se.y,ce.x,ce.y)}S.envMap.value=T.envMap,S.flipEnvMap.value=T.envMap instanceof t.CubeTexture?-1:1,S.reflectivity.value=T.reflectivity,S.refractionRatio.value=T.refractionRatio}function or(S,T){S.diffuse.value=T.color,S.opacity.value=T.opacity}function G(S,T){S.dashSize.value=T.dashSize,S.totalSize.value=T.dashSize+T.gapSize,S.scale.value=T.scale}function re(S,T){if(S.diffuse.value=T.color,S.opacity.value=T.opacity,S.size.value=T.size*q,S.scale.value=n.clientHeight*.5,S.map.value=T.map,T.map!==null){var Z=T.map.offset,se=T.map.repeat;S.offsetRepeat.value.set(Z.x,Z.y,se.x,se.y)}}function he(S,T){S.fogColor.value=T.color,T instanceof t.Fog?(S.fogNear.value=T.near,S.fogFar.value=T.far):T instanceof t.FogExp2&&(S.fogDensity.value=T.density)}function ne(S,T){T.lightMap&&(S.lightMap.value=T.lightMap,S.lightMapIntensity.value=T.lightMapIntensity),T.emissiveMap&&(S.emissiveMap.value=T.emissiveMap)}function fe(S,T){S.specular.value=T.specular,S.shininess.value=Math.max(T.shininess,1e-4),T.lightMap&&(S.lightMap.value=T.lightMap,S.lightMapIntensity.value=T.lightMapIntensity),T.emissiveMap&&(S.emissiveMap.value=T.emissiveMap),T.bumpMap&&(S.bumpMap.value=T.bumpMap,S.bumpScale.value=T.bumpScale),T.normalMap&&(S.normalMap.value=T.normalMap,S.normalScale.value.copy(T.normalScale)),T.displacementMap&&(S.displacementMap.value=T.displacementMap,S.displacementScale.value=T.displacementScale,S.displacementBias.value=T.displacementBias)}function Ve(S,T){S.roughness.value=T.roughness,S.metalness.value=T.metalness,T.roughnessMap&&(S.roughnessMap.value=T.roughnessMap),T.metalnessMap&&(S.metalnessMap.value=T.metalnessMap),T.lightMap&&(S.lightMap.value=T.lightMap,S.lightMapIntensity.value=T.lightMapIntensity),T.emissiveMap&&(S.emissiveMap.value=T.emissiveMap),T.bumpMap&&(S.bumpMap.value=T.bumpMap,S.bumpScale.value=T.bumpScale),T.normalMap&&(S.normalMap.value=T.normalMap,S.normalScale.value.copy(T.normalScale)),T.displacementMap&&(S.displacementMap.value=T.displacementMap,S.displacementScale.value=T.displacementScale,S.displacementBias.value=T.displacementBias),T.envMap&&(S.envMapIntensity.value=T.envMapIntensity)}function Xe(S,T){Ve(S,T)}function je(S,T){S.ambientLightColor.needsUpdate=T,S.directionalLights.needsUpdate=T,S.pointLights.needsUpdate=T,S.spotLights.needsUpdate=T,S.hemisphereLights.needsUpdate=T}function Ze(S){for(var T=0,Z=0,se=S.length;Z<se;Z++){var ce=S[Z];ce.castShadow&&(ie.shadows[T++]=ce)}ie.shadows.length=T}function rt(S,T){var Z,se,ce,be=0,Ce=0,Me=0,ke,Ne,Te,we,lt=T.matrixWorldInverse,st=0,mt=0,yt=0,Ot=0;for(Z=0,se=S.length;Z<se;Z++)if(ce=S[Z],ke=ce.color,Ne=ce.intensity,Te=ce.distance,we=ce.shadow&&ce.shadow.map?ce.shadow.map.texture:null,ce instanceof t.AmbientLight)be+=ke.r*Ne,Ce+=ke.g*Ne,Me+=ke.b*Ne;else if(ce instanceof t.DirectionalLight){var Be=z.get(ce);Be.color.copy(ce.color).multiplyScalar(ce.intensity),Be.direction.setFromMatrixPosition(ce.matrixWorld),$.setFromMatrixPosition(ce.target.matrixWorld),Be.direction.sub($),Be.direction.transformDirection(lt),Be.shadow=ce.castShadow,ce.castShadow&&(Be.shadowBias=ce.shadow.bias,Be.shadowRadius=ce.shadow.radius,Be.shadowMapSize=ce.shadow.mapSize),ie.directionalShadowMap[st]=we,ie.directionalShadowMatrix[st]=ce.shadow.matrix,ie.directional[st++]=Be}else if(ce instanceof t.SpotLight){var Be=z.get(ce);Be.position.setFromMatrixPosition(ce.matrixWorld),Be.position.applyMatrix4(lt),Be.color.copy(ke).multiplyScalar(Ne),Be.distance=Te,Be.direction.setFromMatrixPosition(ce.matrixWorld),$.setFromMatrixPosition(ce.target.matrixWorld),Be.direction.sub($),Be.direction.transformDirection(lt),Be.coneCos=Math.cos(ce.angle),Be.penumbraCos=Math.cos(ce.angle*(1-ce.penumbra)),Be.decay=ce.distance===0?0:ce.decay,Be.shadow=ce.castShadow,ce.castShadow&&(Be.shadowBias=ce.shadow.bias,Be.shadowRadius=ce.shadow.radius,Be.shadowMapSize=ce.shadow.mapSize),ie.spotShadowMap[yt]=we,ie.spotShadowMatrix[yt]=ce.shadow.matrix,ie.spot[yt++]=Be}else if(ce instanceof t.PointLight){var Be=z.get(ce);Be.position.setFromMatrixPosition(ce.matrixWorld),Be.position.applyMatrix4(lt),Be.color.copy(ce.color).multiplyScalar(ce.intensity),Be.distance=ce.distance,Be.decay=ce.distance===0?0:ce.decay,Be.shadow=ce.castShadow,ce.castShadow&&(Be.shadowBias=ce.shadow.bias,Be.shadowRadius=ce.shadow.radius,Be.shadowMapSize=ce.shadow.mapSize),ie.pointShadowMap[mt]=we,ie.pointShadowMatrix[mt]===void 0&&(ie.pointShadowMatrix[mt]=new t.Matrix4),$.setFromMatrixPosition(ce.matrixWorld).negate(),ie.pointShadowMatrix[mt].identity().setPosition($),ie.point[mt++]=Be}else if(ce instanceof t.HemisphereLight){var Be=z.get(ce);Be.direction.setFromMatrixPosition(ce.matrixWorld),Be.direction.transformDirection(lt),Be.direction.normalize(),Be.skyColor.copy(ce.color).multiplyScalar(Ne),Be.groundColor.copy(ce.groundColor).multiplyScalar(Ne),ie.hemi[Ot++]=Be}ie.ambient[0]=be,ie.ambient[1]=Ce,ie.ambient[2]=Me,ie.directional.length=st,ie.spot.length=yt,ie.point.length=mt,ie.hemi.length=Ot,ie.hash=st+","+mt+","+yt+","+Ot+","+ie.shadows.length}this.setFaceCulling=function(S,T){pe.setCullFace(S),pe.setFlipSided(T===t.FrontFaceDirectionCW)};function et(){var S=U;return S>=We.maxTextures&&console.warn("WebGLRenderer: trying to use "+S+" texture units while this GPU supports only "+We.maxTextures),U+=1,S}function Ke(S,T,Z){var se;if(Z?(C.texParameteri(S,C.TEXTURE_WRAP_S,ot(T.wrapS)),C.texParameteri(S,C.TEXTURE_WRAP_T,ot(T.wrapT)),C.texParameteri(S,C.TEXTURE_MAG_FILTER,ot(T.magFilter)),C.texParameteri(S,C.TEXTURE_MIN_FILTER,ot(T.minFilter))):(C.texParameteri(S,C.TEXTURE_WRAP_S,C.CLAMP_TO_EDGE),C.texParameteri(S,C.TEXTURE_WRAP_T,C.CLAMP_TO_EDGE),(T.wrapS!==t.ClampToEdgeWrapping||T.wrapT!==t.ClampToEdgeWrapping)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.",T),C.texParameteri(S,C.TEXTURE_MAG_FILTER,$n(T.magFilter)),C.texParameteri(S,C.TEXTURE_MIN_FILTER,$n(T.minFilter)),T.minFilter!==t.NearestFilter&&T.minFilter!==t.LinearFilter&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.",T)),se=Ie.get("EXT_texture_filter_anisotropic"),se){if(T.type===t.FloatType&&Ie.get("OES_texture_float_linear")===null||T.type===t.HalfFloatType&&Ie.get("OES_texture_half_float_linear")===null)return;(T.anisotropy>1||Pe.get(T).__currentAnisotropy)&&(C.texParameterf(S,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,b.getMaxAnisotropy())),Pe.get(T).__currentAnisotropy=T.anisotropy)}}function dt(S,T,Z){S.__webglInit===void 0&&(S.__webglInit=!0,T.addEventListener("dispose",Ee),S.__webglTexture=C.createTexture(),ge.textures++),pe.activeTexture(C.TEXTURE0+Z),pe.bindTexture(C.TEXTURE_2D,S.__webglTexture),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,T.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,T.unpackAlignment);var se=Wt(T.image,We.maxTextureSize);pt(T)&&Xt(se)===!1&&(se=tt(se));var ce=Xt(se),be=ot(T.format),Ce=ot(T.type);Ke(C.TEXTURE_2D,T,ce);var Me,ke=T.mipmaps;if(T instanceof t.DepthTexture){var Ne=C.DEPTH_COMPONENT;if(T.type===t.FloatType){if(!qe)throw new Error("Float Depth Texture only supported in WebGL2.0");Ne=C.DEPTH_COMPONENT32F}else qe&&(Ne=C.DEPTH_COMPONENT16);pe.texImage2D(C.TEXTURE_2D,0,Ne,se.width,se.height,0,be,Ce,null)}else if(T instanceof t.DataTexture)if(ke.length>0&&ce){for(var Te=0,we=ke.length;Te<we;Te++)Me=ke[Te],pe.texImage2D(C.TEXTURE_2D,Te,be,Me.width,Me.height,0,be,Ce,Me.data);T.generateMipmaps=!1}else pe.texImage2D(C.TEXTURE_2D,0,be,se.width,se.height,0,be,Ce,se.data);else if(T instanceof t.CompressedTexture)for(var Te=0,we=ke.length;Te<we;Te++)Me=ke[Te],T.format!==t.RGBAFormat&&T.format!==t.RGBFormat?pe.getCompressedTextureFormats().indexOf(be)>-1?pe.compressedTexImage2D(C.TEXTURE_2D,Te,be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe.texImage2D(C.TEXTURE_2D,Te,be,Me.width,Me.height,0,be,Ce,Me.data);else if(ke.length>0&&ce){for(var Te=0,we=ke.length;Te<we;Te++)Me=ke[Te],pe.texImage2D(C.TEXTURE_2D,Te,be,be,Ce,Me);T.generateMipmaps=!1}else pe.texImage2D(C.TEXTURE_2D,0,be,be,Ce,se);T.generateMipmaps&&ce&&C.generateMipmap(C.TEXTURE_2D),S.__version=T.version,T.onUpdate&&T.onUpdate(T)}function Rt(S,T){var Z=Pe.get(S);if(S.version>0&&Z.__version!==S.version){var se=S.image;if(se===void 0){console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined",S);return}if(se.complete===!1){console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete",S);return}dt(Z,S,T);return}pe.activeTexture(C.TEXTURE0+T),pe.bindTexture(C.TEXTURE_2D,Z.__webglTexture)}function Wt(S,T){if(S.width>T||S.height>T){var Z=T/Math.max(S.width,S.height),se=document.createElement("canvas");se.width=Math.floor(S.width*Z),se.height=Math.floor(S.height*Z);var ce=se.getContext("2d");return ce.drawImage(S,0,0,S.width,S.height,0,0,se.width,se.height),console.warn("THREE.WebGLRenderer: image is too big ("+S.width+"x"+S.height+"). Resized to "+se.width+"x"+se.height,S),se}return S}function Xt(S){return t.Math.isPowerOfTwo(S.width)&&t.Math.isPowerOfTwo(S.height)}function pt(S){return S.wrapS!==t.ClampToEdgeWrapping||S.wrapT!==t.ClampToEdgeWrapping||S.minFilter!==t.NearestFilter&&S.minFilter!==t.LinearFilter}function tt(S){if(S instanceof HTMLImageElement||S instanceof HTMLCanvasElement){var T=document.createElement("canvas");T.width=t.Math.nearestPowerOfTwo(S.width),T.height=t.Math.nearestPowerOfTwo(S.height);var Z=T.getContext("2d");return Z.drawImage(S,0,0,T.width,T.height),console.warn("THREE.WebGLRenderer: image is not power of two ("+S.width+"x"+S.height+"). Resized to "+T.width+"x"+T.height,S),T}return S}function Pi(S,T){var Z=Pe.get(S);if(S.image.length===6)if(S.version>0&&Z.__version!==S.version){Z.__image__webglTextureCube||(S.addEventListener("dispose",Ee),Z.__image__webglTextureCube=C.createTexture(),ge.textures++),pe.activeTexture(C.TEXTURE0+T),pe.bindTexture(C.TEXTURE_CUBE_MAP,Z.__image__webglTextureCube),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,S.flipY);for(var se=S instanceof t.CompressedTexture,ce=S.image[0]instanceof t.DataTexture,be=[],Ce=0;Ce<6;Ce++)b.autoScaleCubemaps&&!se&&!ce?be[Ce]=Wt(S.image[Ce],We.maxCubemapSize):be[Ce]=ce?S.image[Ce].image:S.image[Ce];var Me=be[0],ke=Xt(Me),Ne=ot(S.format),Te=ot(S.type);Ke(C.TEXTURE_CUBE_MAP,S,ke);for(var Ce=0;Ce<6;Ce++)if(!se)ce?pe.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,be[Ce].width,be[Ce].height,0,Ne,Te,be[Ce].data):pe.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ne,Ne,Te,be[Ce]);else for(var we,lt=be[Ce].mipmaps,st=0,mt=lt.length;st<mt;st++)we=lt[st],S.format!==t.RGBAFormat&&S.format!==t.RGBFormat?pe.getCompressedTextureFormats().indexOf(Ne)>-1?pe.compressedTexImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,Ne,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe.texImage2D(C.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,st,Ne,we.width,we.height,0,Ne,Te,we.data);S.generateMipmaps&&ke&&C.generateMipmap(C.TEXTURE_CUBE_MAP),Z.__version=S.version,S.onUpdate&&S.onUpdate(S)}else pe.activeTexture(C.TEXTURE0+T),pe.bindTexture(C.TEXTURE_CUBE_MAP,Z.__image__webglTextureCube)}function vt(S,T){pe.activeTexture(C.TEXTURE0+T),pe.bindTexture(C.TEXTURE_CUBE_MAP,Pe.get(S).__webglTexture)}this.allocTextureUnit=et,this.setTexture2D=function(){var S=!1;return function(T,Z){T instanceof t.WebGLRenderTarget&&(S||(console.warn("THREE.WebGLRenderer.setTexture2D: don't use render targets as textures. Use their .texture property instead."),S=!0),T=T.texture),Rt(T,Z)}}(),this.setTexture=function(){var S=!1;return function(T,Z){S||(console.warn("THREE.WebGLRenderer: .setTexture is deprecated, use setTexture2D instead."),S=!0),b.setTexture2D(T,Z)}}(),this.setTextureCube=function(){var S=!1;return function(T,Z){T instanceof t.WebGLRenderTargetCube&&(S||(console.warn("THREE.WebGLRenderer.setTextureCube: don't use cube render targets as textures. Use their .texture property instead."),S=!0),T=T.texture),T instanceof t.CubeTexture||Array.isArray(T.image)&&T.image.length===6?Pi(T,Z):vt(T,Z)}}();function on(S,T,Z,se){var ce=ot(T.texture.format),be=ot(T.texture.type);pe.texImage2D(se,0,ce,T.width,T.height,0,ce,be,null),C.bindFramebuffer(C.FRAMEBUFFER,S),C.framebufferTexture2D(C.FRAMEBUFFER,Z,se,Pe.get(T.texture).__webglTexture,0),C.bindFramebuffer(C.FRAMEBUFFER,null)}function Ri(S,T){C.bindRenderbuffer(C.RENDERBUFFER,S),T.depthBuffer&&!T.stencilBuffer?(C.renderbufferStorage(C.RENDERBUFFER,C.DEPTH_COMPONENT16,T.width,T.height),C.framebufferRenderbuffer(C.FRAMEBUFFER,C.DEPTH_ATTACHMENT,C.RENDERBUFFER,S)):T.depthBuffer&&T.stencilBuffer?(C.renderbufferStorage(C.RENDERBUFFER,C.DEPTH_STENCIL,T.width,T.height),C.framebufferRenderbuffer(C.FRAMEBUFFER,C.DEPTH_STENCIL_ATTACHMENT,C.RENDERBUFFER,S)):C.renderbufferStorage(C.RENDERBUFFER,C.RGBA4,T.width,T.height),C.bindRenderbuffer(C.RENDERBUFFER,null)}function Dn(S,T){var Z=T instanceof t.WebGLRenderTargetCube;if(Z)throw new Error("Depth Texture with cube render targets is not supported!");if(C.bindFramebuffer(C.FRAMEBUFFER,S),!(T.depthTexture instanceof t.DepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!Pe.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),b.setTexture2D(T.depthTexture,0);var se=Pe.get(T.depthTexture).__webglTexture;C.framebufferTexture2D(C.FRAMEBUFFER,C.DEPTH_ATTACHMENT,C.TEXTURE_2D,se,0)}function Di(S){var T=Pe.get(S),Z=S instanceof t.WebGLRenderTargetCube;if(S.depthTexture){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Dn(T.__webglFramebuffer,S)}else if(Z){T.__webglDepthbuffer=[];for(var se=0;se<6;se++)C.bindFramebuffer(C.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]=C.createRenderbuffer(),Ri(T.__webglDepthbuffer[se],S)}else C.bindFramebuffer(C.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=C.createRenderbuffer(),Ri(T.__webglDepthbuffer,S);C.bindFramebuffer(C.FRAMEBUFFER,null)}function Ct(S){var T=Pe.get(S),Z=Pe.get(S.texture);S.addEventListener("dispose",Ue),Z.__webglTexture=C.createTexture(),ge.textures++;var se=S instanceof t.WebGLRenderTargetCube,ce=t.Math.isPowerOfTwo(S.width)&&t.Math.isPowerOfTwo(S.height);if(se){T.__webglFramebuffer=[];for(var be=0;be<6;be++)T.__webglFramebuffer[be]=C.createFramebuffer()}else T.__webglFramebuffer=C.createFramebuffer();if(se){pe.bindTexture(C.TEXTURE_CUBE_MAP,Z.__webglTexture),Ke(C.TEXTURE_CUBE_MAP,S.texture,ce);for(var be=0;be<6;be++)on(T.__webglFramebuffer[be],S,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+be);S.texture.generateMipmaps&&ce&&C.generateMipmap(C.TEXTURE_CUBE_MAP),pe.bindTexture(C.TEXTURE_CUBE_MAP,null)}else pe.bindTexture(C.TEXTURE_2D,Z.__webglTexture),Ke(C.TEXTURE_2D,S.texture,ce),on(T.__webglFramebuffer,S,C.COLOR_ATTACHMENT0,C.TEXTURE_2D),S.texture.generateMipmaps&&ce&&C.generateMipmap(C.TEXTURE_2D),pe.bindTexture(C.TEXTURE_2D,null);S.depthBuffer&&Di(S)}this.getCurrentRenderTarget=function(){return w},this.setRenderTarget=function(S){w=S,S&&Pe.get(S).__webglFramebuffer===void 0&&Ct(S);var T=S instanceof t.WebGLRenderTargetCube,Z;if(S){var se=Pe.get(S);T?Z=se.__webglFramebuffer[S.activeCubeFace]:Z=se.__webglFramebuffer,I.copy(S.scissor),N=S.scissorTest,P.copy(S.viewport)}else Z=null,I.copy(X).multiplyScalar(q),N=H,P.copy(Y).multiplyScalar(q);if(E!==Z&&(C.bindFramebuffer(C.FRAMEBUFFER,Z),E=Z),pe.scissor(I),pe.setScissorTest(N),pe.viewport(P),T){var ce=Pe.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+S.activeCubeFace,ce.__webglTexture,S.activeMipMapLevel)}},this.readRenderTargetPixels=function(S,T,Z,se,ce,be){if(!(S instanceof t.WebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}var Ce=Pe.get(S).__webglFramebuffer;if(Ce){var Me=!1;Ce!==E&&(C.bindFramebuffer(C.FRAMEBUFFER,Ce),Me=!0);try{var ke=S.texture;if(ke.format!==t.RGBAFormat&&ot(ke.format)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.type!==t.UnsignedByteType&&ot(ke.type)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke.type===t.FloatType&&Ie.get("WEBGL_color_buffer_float"))&&!(ke.type===t.HalfFloatType&&Ie.get("EXT_color_buffer_half_float"))){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C.checkFramebufferStatus(C.FRAMEBUFFER)===C.FRAMEBUFFER_COMPLETE?T>=0&&T<=S.width-se&&Z>=0&&Z<=S.height-ce&&C.readPixels(T,Z,se,ce,ot(ke.format),ot(ke.type),be):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{Me&&C.bindFramebuffer(C.FRAMEBUFFER,E)}}};function dn(S){var T=S instanceof t.WebGLRenderTargetCube?C.TEXTURE_CUBE_MAP:C.TEXTURE_2D,Z=Pe.get(S.texture).__webglTexture;pe.bindTexture(T,Z),C.generateMipmap(T),pe.bindTexture(T,null)}function $n(S){return S===t.NearestFilter||S===t.NearestMipMapNearestFilter||S===t.NearestMipMapLinearFilter?C.NEAREST:C.LINEAR}function ot(S){var T;if(S===t.RepeatWrapping)return C.REPEAT;if(S===t.ClampToEdgeWrapping)return C.CLAMP_TO_EDGE;if(S===t.MirroredRepeatWrapping)return C.MIRRORED_REPEAT;if(S===t.NearestFilter)return C.NEAREST;if(S===t.NearestMipMapNearestFilter)return C.NEAREST_MIPMAP_NEAREST;if(S===t.NearestMipMapLinearFilter)return C.NEAREST_MIPMAP_LINEAR;if(S===t.LinearFilter)return C.LINEAR;if(S===t.LinearMipMapNearestFilter)return C.LINEAR_MIPMAP_NEAREST;if(S===t.LinearMipMapLinearFilter)return C.LINEAR_MIPMAP_LINEAR;if(S===t.UnsignedByteType)return C.UNSIGNED_BYTE;if(S===t.UnsignedShort4444Type)return C.UNSIGNED_SHORT_4_4_4_4;if(S===t.UnsignedShort5551Type)return C.UNSIGNED_SHORT_5_5_5_1;if(S===t.UnsignedShort565Type)return C.UNSIGNED_SHORT_5_6_5;if(S===t.ByteType)return C.BYTE;if(S===t.ShortType)return C.SHORT;if(S===t.UnsignedShortType)return C.UNSIGNED_SHORT;if(S===t.IntType)return C.INT;if(S===t.UnsignedIntType)return C.UNSIGNED_INT;if(S===t.FloatType)return C.FLOAT;if(T=Ie.get("OES_texture_half_float"),T!==null&&S===t.HalfFloatType)return T.HALF_FLOAT_OES;if(S===t.AlphaFormat)return C.ALPHA;if(S===t.RGBFormat)return C.RGB;if(S===t.RGBAFormat)return C.RGBA;if(S===t.LuminanceFormat)return C.LUMINANCE;if(S===t.LuminanceAlphaFormat)return C.LUMINANCE_ALPHA;if(S===t.DepthFormat)return C.DEPTH_COMPONENT;if(S===t.AddEquation)return C.FUNC_ADD;if(S===t.SubtractEquation)return C.FUNC_SUBTRACT;if(S===t.ReverseSubtractEquation)return C.FUNC_REVERSE_SUBTRACT;if(S===t.ZeroFactor)return C.ZERO;if(S===t.OneFactor)return C.ONE;if(S===t.SrcColorFactor)return C.SRC_COLOR;if(S===t.OneMinusSrcColorFactor)return C.ONE_MINUS_SRC_COLOR;if(S===t.SrcAlphaFactor)return C.SRC_ALPHA;if(S===t.OneMinusSrcAlphaFactor)return C.ONE_MINUS_SRC_ALPHA;if(S===t.DstAlphaFactor)return C.DST_ALPHA;if(S===t.OneMinusDstAlphaFactor)return C.ONE_MINUS_DST_ALPHA;if(S===t.DstColorFactor)return C.DST_COLOR;if(S===t.OneMinusDstColorFactor)return C.ONE_MINUS_DST_COLOR;if(S===t.SrcAlphaSaturateFactor)return C.SRC_ALPHA_SATURATE;if(T=Ie.get("WEBGL_compressed_texture_s3tc"),T!==null){if(S===t.RGB_S3TC_DXT1_Format)return T.COMPRESSED_RGB_S3TC_DXT1_EXT;if(S===t.RGBA_S3TC_DXT1_Format)return T.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(S===t.RGBA_S3TC_DXT3_Format)return T.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(S===t.RGBA_S3TC_DXT5_Format)return T.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(T=Ie.get("WEBGL_compressed_texture_pvrtc"),T!==null){if(S===t.RGB_PVRTC_4BPPV1_Format)return T.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(S===t.RGB_PVRTC_2BPPV1_Format)return T.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(S===t.RGBA_PVRTC_4BPPV1_Format)return T.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(S===t.RGBA_PVRTC_2BPPV1_Format)return T.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(T=Ie.get("WEBGL_compressed_texture_etc1"),T!==null&&S===t.RGB_ETC1_Format)return T.COMPRESSED_RGB_ETC1_WEBGL;if(T=Ie.get("EXT_blend_minmax"),T!==null){if(S===t.MinEquation)return T.MIN_EXT;if(S===t.MaxEquation)return T.MAX_EXT}return 0}},t.WebGLRenderTarget=function(e,n,r){this.uuid=t.Math.generateUUID(),this.width=e,this.height=n,this.scissor=new t.Vector4(0,0,e,n),this.scissorTest=!1,this.viewport=new t.Vector4(0,0,e,n),r=r||{},r.minFilter===void 0&&(r.minFilter=t.LinearFilter),this.texture=new t.Texture(void 0,void 0,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.encoding),this.depthBuffer=r.depthBuffer!==void 0?r.depthBuffer:!0,this.stencilBuffer=r.stencilBuffer!==void 0?r.stencilBuffer:!0,this.depthTexture=null},Object.assign(t.WebGLRenderTarget.prototype,t.EventDispatcher.prototype,{setSize:function(e,n){(this.width!==e||this.height!==n)&&(this.width=e,this.height=n,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)},clone:function(){return new this.constructor().copy(this)},copy:function(e){return this.width=e.width,this.height=e.height,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),t.WebGLRenderTargetCube=function(e,n,r){t.WebGLRenderTarget.call(this,e,n,r),this.activeCubeFace=0,this.activeMipMapLevel=0},t.WebGLRenderTargetCube.prototype=Object.create(t.WebGLRenderTarget.prototype),t.WebGLRenderTargetCube.prototype.constructor=t.WebGLRenderTargetCube,t.WebGLBufferRenderer=function(e,n,r){var a;function s(c){a=c}function o(c,u){e.drawArrays(a,c,u),r.calls++,r.vertices+=u,a===e.TRIANGLES&&(r.faces+=u/3)}function l(c){var u=n.get("ANGLE_instanced_arrays");if(u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}var h=c.attributes.position,d=0;h instanceof t.InterleavedBufferAttribute?(d=h.data.count,u.drawArraysInstancedANGLE(a,0,d,c.maxInstancedCount)):(d=h.count,u.drawArraysInstancedANGLE(a,0,d,c.maxInstancedCount)),r.calls++,r.vertices+=d*c.maxInstancedCount,a===e.TRIANGLES&&(r.faces+=c.maxInstancedCount*d/3)}this.setMode=s,this.render=o,this.renderInstances=l},t.WebGLClipping=function(){var e=this,n=null,r=0,a=!1,s=!1,o=new t.Plane,l=new t.Matrix3,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.init=function(d,g,m){var p=d.length!==0||g||r!==0||a;return a=g,n=h(d,m,0),r=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1,u()},this.setState=function(d,g,m,p,v){if(!a||d===null||d.length===0||s&&!g)s?h(null):u();else{var x=s?0:r,_=x*4,b=p.clippingState||null;c.value=b,b=h(d,m,_,v);for(var y=0;y!==_;++y)b[y]=n[y];p.clippingState=b,this.numPlanes+=x}};function u(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),e.numPlanes=r}function h(d,g,m,p){var v=d!==null?d.length:0,x=null;if(v!==0){if(x=c.value,p!==!0||x===null){var _=m+v*4,b=g.matrixWorldInverse;l.getNormalMatrix(b),(x===null||x.length<_)&&(x=new Float32Array(_));for(var y=0,w=m;y!==v;++y,w+=4)o.copy(d[y]).applyMatrix4(b,l),o.normal.toArray(x,w),x[w+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=v,x}},t.WebGLIndexedBufferRenderer=function(e,n,r){var a;function s(d){a=d}var o,l;function c(d){d.array instanceof Uint32Array&&n.get("OES_element_index_uint")?(o=e.UNSIGNED_INT,l=4):(o=e.UNSIGNED_SHORT,l=2)}function u(d,g){e.drawElements(a,g,o,d*l),r.calls++,r.vertices+=g,a===e.TRIANGLES&&(r.faces+=g/3)}function h(d,g,m){var p=n.get("ANGLE_instanced_arrays");if(p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p.drawElementsInstancedANGLE(a,m,o,g*l,d.maxInstancedCount),r.calls++,r.vertices+=m*d.maxInstancedCount,a===e.TRIANGLES&&(r.faces+=d.maxInstancedCount*m/3)}this.setMode=s,this.setIndex=c,this.render=u,this.renderInstances=h},t.WebGLExtensions=function(e){var n={};this.get=function(r){if(n[r]!==void 0)return n[r];var a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;case"WEBGL_compressed_texture_etc1":a=e.getExtension("WEBGL_compressed_texture_etc1");break;default:a=e.getExtension(r)}return a===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),n[r]=a,a}},t.WebGLCapabilities=function(e,n,r){function a(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}this.getMaxPrecision=a,this.precision=r.precision!==void 0?r.precision:"highp",this.logarithmicDepthBuffer=r.logarithmicDepthBuffer!==void 0?r.logarithmicDepthBuffer:!1,this.maxTextures=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.maxVertexTextures=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxCubemapSize=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),this.maxAttributes=e.getParameter(e.MAX_VERTEX_ATTRIBS),this.maxVertexUniforms=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),this.maxVaryings=e.getParameter(e.MAX_VARYING_VECTORS),this.maxFragmentUniforms=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),this.vertexTextures=this.maxVertexTextures>0,this.floatFragmentTextures=!!n.get("OES_texture_float"),this.floatVertexTextures=this.vertexTextures&&this.floatFragmentTextures;var s=a(this.precision);s!==this.precision&&(console.warn("THREE.WebGLRenderer:",this.precision,"not supported, using",s,"instead."),this.precision=s),this.logarithmicDepthBuffer&&(this.logarithmicDepthBuffer=!!n.get("EXT_frag_depth"))},t.WebGLGeometries=function(e,n,r){var a={};function s(d){var g=d.geometry;if(a[g.id]!==void 0)return a[g.id];g.addEventListener("dispose",o);var m;return g instanceof t.BufferGeometry?m=g:g instanceof t.Geometry&&(g._bufferGeometry===void 0&&(g._bufferGeometry=new t.BufferGeometry().setFromObject(d)),m=g._bufferGeometry),a[g.id]=m,r.memory.geometries++,m}function o(d){var g=d.target,m=a[g.id];m.index!==null&&c(m.index),u(m.attributes),g.removeEventListener("dispose",o),delete a[g.id];var p=n.get(g);p.wireframe&&c(p.wireframe),n.delete(g);var v=n.get(m);v.wireframe&&c(v.wireframe),n.delete(m),r.memory.geometries--}function l(d){return d instanceof t.InterleavedBufferAttribute?n.get(d.data).__webglBuffer:n.get(d).__webglBuffer}function c(d){var g=l(d);g!==void 0&&(e.deleteBuffer(g),h(d))}function u(d){for(var g in d)c(d[g])}function h(d){d instanceof t.InterleavedBufferAttribute?n.delete(d.data):n.delete(d)}this.get=s},t.WebGLLights=function(){var e={};this.get=function(n){if(e[n.id]!==void 0)return e[n.id];var r;switch(n.type){case"DirectionalLight":r={direction:new t.Vector3,color:new t.Color,shadow:!1,shadowBias:0,shadowRadius:1,shadowMapSize:new t.Vector2};break;case"SpotLight":r={position:new t.Vector3,direction:new t.Vector3,color:new t.Color,distance:0,coneCos:0,penumbraCos:0,decay:0,shadow:!1,shadowBias:0,shadowRadius:1,shadowMapSize:new t.Vector2};break;case"PointLight":r={position:new t.Vector3,color:new t.Color,distance:0,decay:0,shadow:!1,shadowBias:0,shadowRadius:1,shadowMapSize:new t.Vector2};break;case"HemisphereLight":r={direction:new t.Vector3,skyColor:new t.Color,groundColor:new t.Color};break}return e[n.id]=r,r}},t.WebGLObjects=function(e,n,r){var a=new t.WebGLGeometries(e,n,r);function s(g){var m=a.get(g);g.geometry instanceof t.Geometry&&m.updateFromObject(g);var p=m.index,v=m.attributes;p!==null&&o(p,e.ELEMENT_ARRAY_BUFFER);for(var x in v)o(v[x],e.ARRAY_BUFFER);var _=m.morphAttributes;for(var x in _)for(var b=_[x],y=0,w=b.length;y<w;y++)o(b[y],e.ARRAY_BUFFER);return m}function o(g,m){var p=g instanceof t.InterleavedBufferAttribute?g.data:g,v=n.get(p);v.__webglBuffer===void 0?l(v,p,m):v.version!==p.version&&c(v,p,m)}function l(g,m,p){g.__webglBuffer=e.createBuffer(),e.bindBuffer(p,g.__webglBuffer);var v=m.dynamic?e.DYNAMIC_DRAW:e.STATIC_DRAW;e.bufferData(p,m.array,v),g.version=m.version}function c(g,m,p){e.bindBuffer(p,g.__webglBuffer),m.dynamic===!1||m.updateRange.count===-1?e.bufferSubData(p,0,m.array):m.updateRange.count===0?console.error("THREE.WebGLObjects.updateBuffer: dynamic THREE.BufferAttribute marked as needsUpdate but updateRange.count is 0, ensure you are using set methods or updating manually."):(e.bufferSubData(p,m.updateRange.offset*m.array.BYTES_PER_ELEMENT,m.array.subarray(m.updateRange.offset,m.updateRange.offset+m.updateRange.count)),m.updateRange.count=0),g.version=m.version}function u(g){return g instanceof t.InterleavedBufferAttribute?n.get(g.data).__webglBuffer:n.get(g).__webglBuffer}function h(g){var m=n.get(g);if(m.wireframe!==void 0)return m.wireframe;var p=[],v=g.index,x=g.attributes,_=x.position;if(v!==null)for(var b={},y=v.array,w=0,E=y.length;w<E;w+=3){var M=y[w+0],A=y[w+1],L=y[w+2];d(b,M,A)&&p.push(M,A),d(b,A,L)&&p.push(A,L),d(b,L,M)&&p.push(L,M)}else for(var y=x.position.array,w=0,E=y.length/3-1;w<E;w+=3){var M=w+0,A=w+1,L=w+2;p.push(M,A,A,L,L,M)}var I=_.count>65535?Uint32Array:Uint16Array,N=new t.BufferAttribute(new I(p),1);return o(N,e.ELEMENT_ARRAY_BUFFER),m.wireframe=N,N}function d(g,m,p){if(m>p){var v=m;m=p,p=v}var x=g[m];return x===void 0?(g[m]=[p],!0):x.indexOf(p)===-1?(x.push(p),!0):!1}this.getAttributeBuffer=u,this.getWireframeAttribute=h,this.update=s},t.WebGLProgram=function(){var e=0;function n(m){switch(m){case t.LinearEncoding:return["Linear","( value )"];case t.sRGBEncoding:return["sRGB","( value )"];case t.RGBEEncoding:return["RGBE","( value )"];case t.RGBM7Encoding:return["RGBM","( value, 7.0 )"];case t.RGBM16Encoding:return["RGBM","( value, 16.0 )"];case t.RGBDEncoding:return["RGBD","( value, 256.0 )"];case t.GammaEncoding:return["Gamma","( value, float( GAMMA_FACTOR ) )"];default:throw new Error("unsupported encoding: "+m)}}function r(m,p){var v=n(p);return"vec4 "+m+"( vec4 value ) { return "+v[0]+"ToLinear"+v[1]+"; }"}function a(m,p){var v=n(p);return"vec4 "+m+"( vec4 value ) { return LinearTo"+v[0]+v[1]+"; }"}function s(m,p){var v;switch(p){case t.LinearToneMapping:v="Linear";break;case t.ReinhardToneMapping:v="Reinhard";break;case t.Uncharted2ToneMapping:v="Uncharted2";break;case t.CineonToneMapping:v="OptimizedCineon";break;default:throw new Error("unsupported toneMapping: "+p)}return"vec3 "+m+"( vec3 color ) { return "+v+"ToneMapping( color ); }"}function o(m,p,v){m=m||{};var x=[m.derivatives||p.envMapCubeUV||p.bumpMap||p.normalMap||p.flatShading?"#extension GL_OES_standard_derivatives : enable":"",(m.fragDepth||p.logarithmicDepthBuffer)&&v.get("EXT_frag_depth")?"#extension GL_EXT_frag_depth : enable":"",m.drawBuffers&&v.get("WEBGL_draw_buffers")?"#extension GL_EXT_draw_buffers : require":"",(m.shaderTextureLOD||p.envMap)&&v.get("EXT_shader_texture_lod")?"#extension GL_EXT_shader_texture_lod : enable":""];return x.filter(u).join(`
`)}function l(m){var p=[];for(var v in m){var x=m[v];x!==!1&&p.push("#define "+v+" "+x)}return p.join(`
`)}function c(m,p,v){for(var x={},_=m.getProgramParameter(p,m.ACTIVE_ATTRIBUTES),b=0;b<_;b++){var y=m.getActiveAttrib(p,b),w=y.name;x[w]=m.getAttribLocation(p,w)}return x}function u(m){return m!==""}function h(m,p){return m.replace(/NUM_DIR_LIGHTS/g,p.numDirLights).replace(/NUM_SPOT_LIGHTS/g,p.numSpotLights).replace(/NUM_POINT_LIGHTS/g,p.numPointLights).replace(/NUM_HEMI_LIGHTS/g,p.numHemiLights)}function d(m){var p=/#include +<([\w\d.]+)>/g;function v(x,_){var b=t.ShaderChunk[_];if(b===void 0)throw new Error("Can not resolve #include <"+_+">");return d(b)}return m.replace(p,v)}function g(m){var p=/for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g;function v(x,_,b,y){for(var w="",E=parseInt(_);E<parseInt(b);E++)w+=y.replace(/\[ i \]/g,"[ "+E+" ]");return w}return m.replace(p,v)}return function(p,v,x,_){var b=p.context,y=x.extensions,w=x.defines,E=x.__webglShader.vertexShader,M=x.__webglShader.fragmentShader,A="SHADOWMAP_TYPE_BASIC";_.shadowMapType===t.PCFShadowMap?A="SHADOWMAP_TYPE_PCF":_.shadowMapType===t.PCFSoftShadowMap&&(A="SHADOWMAP_TYPE_PCF_SOFT");var L="ENVMAP_TYPE_CUBE",I="ENVMAP_MODE_REFLECTION",N="ENVMAP_BLENDING_MULTIPLY";if(_.envMap){switch(x.envMap.mapping){case t.CubeReflectionMapping:case t.CubeRefractionMapping:L="ENVMAP_TYPE_CUBE";break;case t.CubeUVReflectionMapping:case t.CubeUVRefractionMapping:L="ENVMAP_TYPE_CUBE_UV";break;case t.EquirectangularReflectionMapping:case t.EquirectangularRefractionMapping:L="ENVMAP_TYPE_EQUIREC";break;case t.SphericalReflectionMapping:L="ENVMAP_TYPE_SPHERE";break}switch(x.envMap.mapping){case t.CubeRefractionMapping:case t.EquirectangularRefractionMapping:I="ENVMAP_MODE_REFRACTION";break}switch(x.combine){case t.MultiplyOperation:N="ENVMAP_BLENDING_MULTIPLY";break;case t.MixOperation:N="ENVMAP_BLENDING_MIX";break;case t.AddOperation:N="ENVMAP_BLENDING_ADD";break}}var P=p.gammaFactor>0?p.gammaFactor:1,U=o(y,_,p.extensions),k=l(w),V=b.createProgram(),j,R;x instanceof t.RawShaderMaterial?(j="",R=""):(j=["precision "+_.precision+" float;","precision "+_.precision+" int;","#define SHADER_NAME "+x.__webglShader.name,k,_.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+P,"#define MAX_BONES "+_.maxBones,_.map?"#define USE_MAP":"",_.envMap?"#define USE_ENVMAP":"",_.envMap?"#define "+I:"",_.lightMap?"#define USE_LIGHTMAP":"",_.aoMap?"#define USE_AOMAP":"",_.emissiveMap?"#define USE_EMISSIVEMAP":"",_.bumpMap?"#define USE_BUMPMAP":"",_.normalMap?"#define USE_NORMALMAP":"",_.displacementMap&&_.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",_.specularMap?"#define USE_SPECULARMAP":"",_.roughnessMap?"#define USE_ROUGHNESSMAP":"",_.metalnessMap?"#define USE_METALNESSMAP":"",_.alphaMap?"#define USE_ALPHAMAP":"",_.vertexColors?"#define USE_COLOR":"",_.flatShading?"#define FLAT_SHADED":"",_.skinning?"#define USE_SKINNING":"",_.useVertexTexture?"#define BONE_TEXTURE":"",_.morphTargets?"#define USE_MORPHTARGETS":"",_.morphNormals&&_.flatShading===!1?"#define USE_MORPHNORMALS":"",_.doubleSided?"#define DOUBLE_SIDED":"",_.flipSided?"#define FLIP_SIDED":"","#define NUM_CLIPPING_PLANES "+_.numClippingPlanes,_.shadowMapEnabled?"#define USE_SHADOWMAP":"",_.shadowMapEnabled?"#define "+A:"",_.sizeAttenuation?"#define USE_SIZEATTENUATION":"",_.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",_.logarithmicDepthBuffer&&p.extensions.get("EXT_frag_depth")?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_COLOR","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(u).join(`
`),R=[U,"precision "+_.precision+" float;","precision "+_.precision+" int;","#define SHADER_NAME "+x.__webglShader.name,k,_.alphaTest?"#define ALPHATEST "+_.alphaTest:"","#define GAMMA_FACTOR "+P,_.useFog&&_.fog?"#define USE_FOG":"",_.useFog&&_.fogExp?"#define FOG_EXP2":"",_.map?"#define USE_MAP":"",_.envMap?"#define USE_ENVMAP":"",_.envMap?"#define "+L:"",_.envMap?"#define "+I:"",_.envMap?"#define "+N:"",_.lightMap?"#define USE_LIGHTMAP":"",_.aoMap?"#define USE_AOMAP":"",_.emissiveMap?"#define USE_EMISSIVEMAP":"",_.bumpMap?"#define USE_BUMPMAP":"",_.normalMap?"#define USE_NORMALMAP":"",_.specularMap?"#define USE_SPECULARMAP":"",_.roughnessMap?"#define USE_ROUGHNESSMAP":"",_.metalnessMap?"#define USE_METALNESSMAP":"",_.alphaMap?"#define USE_ALPHAMAP":"",_.vertexColors?"#define USE_COLOR":"",_.flatShading?"#define FLAT_SHADED":"",_.doubleSided?"#define DOUBLE_SIDED":"",_.flipSided?"#define FLIP_SIDED":"","#define NUM_CLIPPING_PLANES "+_.numClippingPlanes,_.shadowMapEnabled?"#define USE_SHADOWMAP":"",_.shadowMapEnabled?"#define "+A:"",_.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",_.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",_.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",_.logarithmicDepthBuffer&&p.extensions.get("EXT_frag_depth")?"#define USE_LOGDEPTHBUF_EXT":"",_.envMap&&p.extensions.get("EXT_shader_texture_lod")?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;",_.toneMapping!==t.NoToneMapping?"#define TONE_MAPPING":"",_.toneMapping!==t.NoToneMapping?t.ShaderChunk.tonemapping_pars_fragment:"",_.toneMapping!==t.NoToneMapping?s("toneMapping",_.toneMapping):"",_.outputEncoding||_.mapEncoding||_.envMapEncoding||_.emissiveMapEncoding?t.ShaderChunk.encodings_pars_fragment:"",_.mapEncoding?r("mapTexelToLinear",_.mapEncoding):"",_.envMapEncoding?r("envMapTexelToLinear",_.envMapEncoding):"",_.emissiveMapEncoding?r("emissiveMapTexelToLinear",_.emissiveMapEncoding):"",_.outputEncoding?a("linearToOutputTexel",_.outputEncoding):"",_.depthPacking?"#define DEPTH_PACKING "+x.depthPacking:"",`
`].filter(u).join(`
`)),E=d(E),E=h(E,_),M=d(M),M=h(M,_),x instanceof t.ShaderMaterial||(E=g(E),M=g(M));var q=j+E,X=R+M,H=t.WebGLShader(b,b.VERTEX_SHADER,q),Y=t.WebGLShader(b,b.FRAGMENT_SHADER,X);b.attachShader(V,H),b.attachShader(V,Y),x.index0AttributeName!==void 0?b.bindAttribLocation(V,0,x.index0AttributeName):_.morphTargets===!0&&b.bindAttribLocation(V,0,"position"),b.linkProgram(V);var K=b.getProgramInfoLog(V),O=b.getShaderInfoLog(H),B=b.getShaderInfoLog(Y),F=!0,Q=!0;b.getProgramParameter(V,b.LINK_STATUS)===!1?(F=!1,console.error("THREE.WebGLProgram: shader error: ",b.getError(),"gl.VALIDATE_STATUS",b.getProgramParameter(V,b.VALIDATE_STATUS),"gl.getProgramInfoLog",K,O,B)):K!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",K):(O===""||B==="")&&(Q=!1),Q&&(this.diagnostics={runnable:F,material:x,programLog:K,vertexShader:{log:O,prefix:j},fragmentShader:{log:B,prefix:R}}),b.deleteShader(H),b.deleteShader(Y);var ee;this.getUniforms=function(){return ee===void 0&&(ee=new t.WebGLUniforms(b,V,p)),ee};var $;return this.getAttributes=function(){return $===void 0&&($=c(b,V)),$},this.destroy=function(){b.deleteProgram(V),this.program=void 0},Object.defineProperties(this,{uniforms:{get:function(){return console.warn("THREE.WebGLProgram: .uniforms is now .getUniforms()."),this.getUniforms()}},attributes:{get:function(){return console.warn("THREE.WebGLProgram: .attributes is now .getAttributes()."),this.getAttributes()}}}),this.id=e++,this.code=v,this.usedTimes=1,this.program=V,this.vertexShader=H,this.fragmentShader=Y,this}}(),t.WebGLPrograms=function(e,n){var r=[],a={MeshDepthMaterial:"depth",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points"},s=["precision","supportsVertexTextures","map","mapEncoding","envMap","envMapMode","envMapEncoding","lightMap","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","displacementMap","specularMap","roughnessMap","metalnessMap","alphaMap","combine","vertexColors","fog","useFog","fogExp","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","maxMorphTargets","maxMorphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","depthPacking"];function o(c){if(n.floatVertexTextures&&c&&c.skeleton&&c.skeleton.useVertexTexture)return 1024;var u=n.maxVertexUniforms,h=Math.floor((u-20)/4),d=h;return c!==void 0&&c instanceof t.SkinnedMesh&&(d=Math.min(c.skeleton.bones.length,d),d<c.skeleton.bones.length&&console.warn("WebGLRenderer: too many bones - "+c.skeleton.bones.length+", this GPU supports just "+d+" (try OpenGL instead of ANGLE)")),d}function l(c,u){var h;return c?c instanceof t.Texture?h=c.encoding:c instanceof t.WebGLRenderTarget&&(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),h=c.texture.encoding):h=t.LinearEncoding,h===t.LinearEncoding&&u&&(h=t.GammaEncoding),h}this.getParameters=function(c,u,h,d,g){var m=a[c.type],p=o(g),v=e.getPrecision();c.precision!==null&&(v=n.getMaxPrecision(c.precision),v!==c.precision&&console.warn("THREE.WebGLProgram.getParameters:",c.precision,"not supported, using",v,"instead."));var x=e.getCurrentRenderTarget(),_={shaderID:m,precision:v,supportsVertexTextures:n.vertexTextures,outputEncoding:l(x?x.texture:null,e.gammaOutput),map:!!c.map,mapEncoding:l(c.map,e.gammaInput),envMap:!!c.envMap,envMapMode:c.envMap&&c.envMap.mapping,envMapEncoding:l(c.envMap,e.gammaInput),envMapCubeUV:!!c.envMap&&(c.envMap.mapping===t.CubeUVReflectionMapping||c.envMap.mapping===t.CubeUVRefractionMapping),lightMap:!!c.lightMap,aoMap:!!c.aoMap,emissiveMap:!!c.emissiveMap,emissiveMapEncoding:l(c.emissiveMap,e.gammaInput),bumpMap:!!c.bumpMap,normalMap:!!c.normalMap,displacementMap:!!c.displacementMap,roughnessMap:!!c.roughnessMap,metalnessMap:!!c.metalnessMap,specularMap:!!c.specularMap,alphaMap:!!c.alphaMap,combine:c.combine,vertexColors:c.vertexColors,fog:h,useFog:c.fog,fogExp:h instanceof t.FogExp2,flatShading:c.shading===t.FlatShading,sizeAttenuation:c.sizeAttenuation,logarithmicDepthBuffer:n.logarithmicDepthBuffer,skinning:c.skinning,maxBones:p,useVertexTexture:n.floatVertexTextures&&g&&g.skeleton&&g.skeleton.useVertexTexture,morphTargets:c.morphTargets,morphNormals:c.morphNormals,maxMorphTargets:e.maxMorphTargets,maxMorphNormals:e.maxMorphNormals,numDirLights:u.directional.length,numPointLights:u.point.length,numSpotLights:u.spot.length,numHemiLights:u.hemi.length,numClippingPlanes:d,shadowMapEnabled:e.shadowMap.enabled&&g.receiveShadow&&u.shadows.length>0,shadowMapType:e.shadowMap.type,toneMapping:e.toneMapping,physicallyCorrectLights:e.physicallyCorrectLights,premultipliedAlpha:c.premultipliedAlpha,alphaTest:c.alphaTest,doubleSided:c.side===t.DoubleSide,flipSided:c.side===t.BackSide,depthPacking:c.depthPacking!==void 0?c.depthPacking:!1};return _},this.getProgramCode=function(c,u){var h=[];if(u.shaderID?h.push(u.shaderID):(h.push(c.fragmentShader),h.push(c.vertexShader)),c.defines!==void 0)for(var d in c.defines)h.push(d),h.push(c.defines[d]);for(var g=0;g<s.length;g++)h.push(u[s[g]]);return h.join()},this.acquireProgram=function(c,u,h){for(var d,g=0,m=r.length;g<m;g++){var p=r[g];if(p.code===h){d=p,++d.usedTimes;break}}return d===void 0&&(d=new t.WebGLProgram(e,h,c,u),r.push(d)),d},this.releaseProgram=function(c){if(--c.usedTimes===0){var u=r.indexOf(c);r[u]=r[r.length-1],r.pop(),c.destroy()}},this.programs=r},t.WebGLProperties=function(){var e={};this.get=function(n){var r=n.uuid,a=e[r];return a===void 0&&(a={},e[r]=a),a},this.delete=function(n){delete e[n.uuid]},this.clear=function(){e={}}},t.WebGLShader=function(){function e(n){for(var r=n.split(`
`),a=0;a<r.length;a++)r[a]=a+1+": "+r[a];return r.join(`
`)}return function(r,a,s){var o=r.createShader(a);return r.shaderSource(o,s),r.compileShader(o),r.getShaderParameter(o,r.COMPILE_STATUS)===!1&&console.error("THREE.WebGLShader: Shader couldn't compile."),r.getShaderInfoLog(o)!==""&&console.warn("THREE.WebGLShader: gl.getShaderInfoLog()",a===r.VERTEX_SHADER?"vertex":"fragment",r.getShaderInfoLog(o),e(s)),o}}(),t.WebGLShadowMap=function(e,n,r){var a=e.context,s=e.state,o=new t.Frustum,l=new t.Matrix4,c=n.shadows,u=new t.Vector2,h=new t.Vector3,d=new t.Vector3,g=[],m=1,p=2,v=(m|p)+1,x=new Array(v),_=new Array(v),b={},y=[new t.Vector3(1,0,0),new t.Vector3(-1,0,0),new t.Vector3(0,0,1),new t.Vector3(0,0,-1),new t.Vector3(0,1,0),new t.Vector3(0,-1,0)],w=[new t.Vector3(0,1,0),new t.Vector3(0,1,0),new t.Vector3(0,1,0),new t.Vector3(0,1,0),new t.Vector3(0,0,1),new t.Vector3(0,0,-1)],E=[new t.Vector4,new t.Vector4,new t.Vector4,new t.Vector4,new t.Vector4,new t.Vector4],M=new t.MeshDepthMaterial;M.depthPacking=t.RGBADepthPacking,M.clipping=!0;for(var A=t.ShaderLib.distanceRGBA,L=t.UniformsUtils.clone(A.uniforms),I=0;I!==v;++I){var N=(I&m)!==0,P=(I&p)!==0,U=M.clone();U.morphTargets=N,U.skinning=P,x[I]=U;var k=new t.ShaderMaterial({defines:{USE_SHADOWMAP:""},uniforms:L,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,morphTargets:N,skinning:P,clipping:!0});_[I]=k}var V=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=t.PCFShadowMap,this.renderReverseSided=!0,this.renderSingleSided=!0,this.render=function(q,X){if(V.enabled!==!1&&!(V.autoUpdate===!1&&V.needsUpdate===!1)&&c.length!==0){s.clearColor(1,1,1,1),s.disable(a.BLEND),s.setDepthTest(!0),s.setScissorTest(!1);for(var H,Y,K=0,O=c.length;K<O;K++){var B=c[K],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}var Q=F.camera;if(u.copy(F.mapSize),B instanceof t.PointLight){H=6,Y=!0;var ee=u.x,$=u.y;E[0].set(ee*2,$,ee,$),E[1].set(0,$,ee,$),E[2].set(ee*3,$,ee,$),E[3].set(ee,$,ee,$),E[4].set(ee*3,0,ee,$),E[5].set(ee,0,ee,$),u.x*=4,u.y*=2}else H=1,Y=!1;if(F.map===null){var ie={minFilter:t.NearestFilter,magFilter:t.NearestFilter,format:t.RGBAFormat};F.map=new t.WebGLRenderTarget(u.x,u.y,ie),Q.updateProjectionMatrix()}F instanceof t.SpotLightShadow&&F.update(B);var ge=F.map,_e=F.matrix;d.setFromMatrixPosition(B.matrixWorld),Q.position.copy(d),e.setRenderTarget(ge),e.clear();for(var C=0;C<H;C++){if(Y){h.copy(Q.position),h.add(y[C]),Q.up.copy(w[C]),Q.lookAt(h);var He=E[C];s.viewport(He)}else h.setFromMatrixPosition(B.target.matrixWorld),Q.lookAt(h);Q.updateMatrixWorld(),Q.matrixWorldInverse.getInverse(Q.matrixWorld),_e.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_e.multiply(Q.projectionMatrix),_e.multiply(Q.matrixWorldInverse),l.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),o.setFromMatrix(l),g.length=0,R(q,X,Q);for(var qe=0,Ie=g.length;qe<Ie;qe++){var We=g[qe],pe=r.update(We),Pe=We.material;if(Pe instanceof t.MultiMaterial)for(var ze=pe.groups,Ge=Pe.materials,z=0,D=ze.length;z<D;z++){var le=ze[z],ve=Ge[le.materialIndex];if(ve.visible===!0){var me=j(We,ve,Y,d);e.renderBufferDirect(Q,null,pe,me,We,le)}}else{var me=j(We,Pe,Y,d);e.renderBufferDirect(Q,null,pe,me,We,null)}}}}var ye=e.getClearColor(),De=e.getClearAlpha();e.setClearColor(ye,De),V.needsUpdate=!1}};function j(q,X,H,Y){var K=q.geometry,O=null,B=x,F=q.customDepthMaterial;if(H&&(B=_,F=q.customDistanceMaterial),F)O=F;else{var Q=K.morphTargets!==void 0&&K.morphTargets.length>0&&X.morphTargets,ee=q instanceof t.SkinnedMesh&&X.skinning,$=0;Q&&($|=m),ee&&($|=p),O=B[$]}if(e.localClippingEnabled&&X.clipShadows===!0&&X.clippingPlanes.length!==0){var ie=O.uuid,ge=X.uuid,_e=b[ie];_e===void 0&&(_e={},b[ie]=_e);var C=_e[ge];C===void 0&&(C=O.clone(),_e[ge]=C),O=C}O.visible=X.visible,O.wireframe=X.wireframe;var He=X.side;return V.renderSingleSided&&He==t.DoubleSide&&(He=t.FrontSide),V.renderReverseSided&&(He===t.FrontSide?He=t.BackSide:He===t.BackSide&&(He=t.FrontSide)),O.side=He,O.clipShadows=X.clipShadows,O.clippingPlanes=X.clippingPlanes,O.wireframeLinewidth=X.wireframeLinewidth,O.linewidth=X.linewidth,H&&O.uniforms.lightPos!==void 0&&O.uniforms.lightPos.value.copy(Y),O}function R(q,X,H){if(q.visible!==!1){if(q.layers.test(X.layers)&&(q instanceof t.Mesh||q instanceof t.Line||q instanceof t.Points)&&q.castShadow&&(q.frustumCulled===!1||o.intersectsObject(q)===!0)){var Y=q.material;Y.visible===!0&&(q.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,q.matrixWorld),g.push(q))}for(var K=q.children,O=0,B=K.length;O<B;O++)R(K[O],X,H)}}},t.WebGLState=function(e,n,r){var a=this;this.buffers={color:new t.WebGLColorBuffer(e,this),depth:new t.WebGLDepthBuffer(e,this),stencil:new t.WebGLStencilBuffer(e,this)};var s=e.getParameter(e.MAX_VERTEX_ATTRIBS),o=new Uint8Array(s),l=new Uint8Array(s),c=new Uint8Array(s),u={},h=null,d=null,g=null,m=null,p=null,v=null,x=null,_=null,b=!1,y=null,w=null,E=null,M=null,A=null,L=null,I=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),N=null,P={},U=new t.Vector4,k=new t.Vector4;function V(R,q,X){var H=new Uint8Array(3),Y=e.createTexture();e.bindTexture(R,Y),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(var K=0;K<X;K++)e.texImage2D(q+K,0,e.RGB,1,1,0,e.RGB,e.UNSIGNED_BYTE,H);return Y}var j={};j[e.TEXTURE_2D]=V(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=V(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),this.init=function(){this.clearColor(0,0,0,1),this.clearDepth(1),this.clearStencil(0),this.enable(e.DEPTH_TEST),this.setDepthFunc(t.LessEqualDepth),this.setFlipSided(!1),this.setCullFace(t.CullFaceBack),this.enable(e.CULL_FACE),this.enable(e.BLEND),this.setBlending(t.NormalBlending)},this.initAttributes=function(){for(var R=0,q=o.length;R<q;R++)o[R]=0},this.enableAttribute=function(R){if(o[R]=1,l[R]===0&&(e.enableVertexAttribArray(R),l[R]=1),c[R]!==0){var q=n.get("ANGLE_instanced_arrays");q.vertexAttribDivisorANGLE(R,0),c[R]=0}},this.enableAttributeAndDivisor=function(R,q,X){o[R]=1,l[R]===0&&(e.enableVertexAttribArray(R),l[R]=1),c[R]!==q&&(X.vertexAttribDivisorANGLE(R,q),c[R]=q)},this.disableUnusedAttributes=function(){for(var R=0,q=l.length;R!==q;++R)l[R]!==o[R]&&(e.disableVertexAttribArray(R),l[R]=0)},this.enable=function(R){u[R]!==!0&&(e.enable(R),u[R]=!0)},this.disable=function(R){u[R]!==!1&&(e.disable(R),u[R]=!1)},this.getCompressedTextureFormats=function(){if(h===null&&(h=[],n.get("WEBGL_compressed_texture_pvrtc")||n.get("WEBGL_compressed_texture_s3tc")||n.get("WEBGL_compressed_texture_etc1")))for(var R=e.getParameter(e.COMPRESSED_TEXTURE_FORMATS),q=0;q<R.length;q++)h.push(R[q]);return h},this.setBlending=function(R,q,X,H,Y,K,O,B){if(R!==t.NoBlending)this.enable(e.BLEND);else{this.disable(e.BLEND),d=R;return}(R!==d||B!==b)&&(R===t.AdditiveBlending?B?(e.blendEquationSeparate(e.FUNC_ADD,e.FUNC_ADD),e.blendFuncSeparate(e.ONE,e.ONE,e.ONE,e.ONE)):(e.blendEquation(e.FUNC_ADD),e.blendFunc(e.SRC_ALPHA,e.ONE)):R===t.SubtractiveBlending?B?(e.blendEquationSeparate(e.FUNC_ADD,e.FUNC_ADD),e.blendFuncSeparate(e.ZERO,e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ONE_MINUS_SRC_ALPHA)):(e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ZERO,e.ONE_MINUS_SRC_COLOR)):R===t.MultiplyBlending?B?(e.blendEquationSeparate(e.FUNC_ADD,e.FUNC_ADD),e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA)):(e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ZERO,e.SRC_COLOR)):B?(e.blendEquationSeparate(e.FUNC_ADD,e.FUNC_ADD),e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA)):(e.blendEquationSeparate(e.FUNC_ADD,e.FUNC_ADD),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA)),d=R,b=B),R===t.CustomBlending?(Y=Y||q,K=K||X,O=O||H,(q!==g||Y!==v)&&(e.blendEquationSeparate(r(q),r(Y)),g=q,v=Y),(X!==m||H!==p||K!==x||O!==_)&&(e.blendFuncSeparate(r(X),r(H),r(K),r(O)),m=X,p=H,x=K,_=O)):(g=null,m=null,p=null,v=null,x=null,_=null)},this.setColorWrite=function(R){this.buffers.color.setMask(R)},this.setDepthTest=function(R){this.buffers.depth.setTest(R)},this.setDepthWrite=function(R){this.buffers.depth.setMask(R)},this.setDepthFunc=function(R){this.buffers.depth.setFunc(R)},this.setStencilTest=function(R){this.buffers.stencil.setTest(R)},this.setStencilWrite=function(R){this.buffers.stencil.setMask(R)},this.setStencilFunc=function(R,q,X){this.buffers.stencil.setFunc(R,q,X)},this.setStencilOp=function(R,q,X){this.buffers.stencil.setOp(R,q,X)},this.setFlipSided=function(R){y!==R&&(R?e.frontFace(e.CW):e.frontFace(e.CCW),y=R)},this.setCullFace=function(R){R!==t.CullFaceNone?(this.enable(e.CULL_FACE),R!==w&&(R===t.CullFaceBack?e.cullFace(e.BACK):R===t.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):this.disable(e.CULL_FACE),w=R},this.setLineWidth=function(R){R!==E&&(e.lineWidth(R),E=R)},this.setPolygonOffset=function(R,q,X){R?(this.enable(e.POLYGON_OFFSET_FILL),(M!==q||A!==X)&&(e.polygonOffset(q,X),M=q,A=X)):this.disable(e.POLYGON_OFFSET_FILL)},this.getScissorTest=function(){return L},this.setScissorTest=function(R){L=R,R?this.enable(e.SCISSOR_TEST):this.disable(e.SCISSOR_TEST)},this.activeTexture=function(R){R===void 0&&(R=e.TEXTURE0+I-1),N!==R&&(e.activeTexture(R),N=R)},this.bindTexture=function(R,q){N===null&&a.activeTexture();var X=P[N];X===void 0&&(X={type:void 0,texture:void 0},P[N]=X),(X.type!==R||X.texture!==q)&&(e.bindTexture(R,q||j[R]),X.type=R,X.texture=q)},this.compressedTexImage2D=function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(R){console.error(R)}},this.texImage2D=function(){try{e.texImage2D.apply(e,arguments)}catch(R){console.error(R)}},this.clearColor=function(R,q,X,H){this.buffers.color.setClear(R,q,X,H)},this.clearDepth=function(R){this.buffers.depth.setClear(R)},this.clearStencil=function(R){this.buffers.stencil.setClear(R)},this.scissor=function(R){U.equals(R)===!1&&(e.scissor(R.x,R.y,R.z,R.w),U.copy(R))},this.viewport=function(R){k.equals(R)===!1&&(e.viewport(R.x,R.y,R.z,R.w),k.copy(R))},this.reset=function(){for(var R=0;R<l.length;R++)l[R]===1&&(e.disableVertexAttribArray(R),l[R]=0);u={},h=null,N=null,P={},d=null,y=null,w=null,this.buffers.color.reset(),this.buffers.depth.reset(),this.buffers.stencil.reset()}},t.WebGLColorBuffer=function(e,n){var r=!1,a=new t.Vector4,s=null,o=new t.Vector4;this.setMask=function(l){s!==l&&!r&&(e.colorMask(l,l,l,l),s=l)},this.setLocked=function(l){r=l},this.setClear=function(l,c,u,h){a.set(l,c,u,h),o.equals(a)===!1&&(e.clearColor(l,c,u,h),o.copy(a))},this.reset=function(){r=!1,s=null,o=new t.Vector4}},t.WebGLDepthBuffer=function(e,n){var r=!1,a=null,s=null,o=null;this.setTest=function(l){l?n.enable(e.DEPTH_TEST):n.disable(e.DEPTH_TEST)},this.setMask=function(l){a!==l&&!r&&(e.depthMask(l),a=l)},this.setFunc=function(l){if(s!==l){if(l)switch(l){case t.NeverDepth:e.depthFunc(e.NEVER);break;case t.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case t.LessDepth:e.depthFunc(e.LESS);break;case t.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case t.EqualDepth:e.depthFunc(e.EQUAL);break;case t.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case t.GreaterDepth:e.depthFunc(e.GREATER);break;case t.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}else e.depthFunc(e.LEQUAL);s=l}},this.setLocked=function(l){r=l},this.setClear=function(l){o!==l&&(e.clearDepth(l),o=l)},this.reset=function(){r=!1,a=null,s=null,o=null}},t.WebGLStencilBuffer=function(e,n){var r=!1,a=null,s=null,o=null,l=null,c=null,u=null,h=null,d=null;this.setTest=function(g){g?n.enable(e.STENCIL_TEST):n.disable(e.STENCIL_TEST)},this.setMask=function(g){a!==g&&!r&&(e.stencilMask(g),a=g)},this.setFunc=function(g,m,p){(s!==g||o!==m||l!==p)&&(e.stencilFunc(g,m,p),s=g,o=m,l=p)},this.setOp=function(g,m,p){(c!==g||u!==m||h!==p)&&(e.stencilOp(g,m,p),c=g,u=m,h=p)},this.setLocked=function(g){r=g},this.setClear=function(g){d!==g&&(e.clearStencil(g),d=g)},this.reset=function(){r=!1,a=null,s=null,o=null,l=null,c=null,u=null,h=null,d=null}},t.WebGLUniforms=function(){var e=function(){this.seq=[],this.map={}},n=[],r=[],a=function(O,B,F){var Q=O[0];if(Q<=0||Q>0)return O;var ee=B*F,$=n[ee];if($===void 0&&($=new Float32Array(ee),n[ee]=$),B!==0){Q.toArray($,0);for(var ie=1,ge=0;ie!==B;++ie)ge+=F,O[ie].toArray($,ge)}return $},s=function(O,B){var F=r[B];F===void 0&&(F=new Int32Array(B),r[B]=F);for(var Q=0;Q!==B;++Q)F[Q]=O.allocTextureUnit();return F},o=function(O,B){O.uniform1f(this.addr,B)},l=function(O,B){O.uniform1i(this.addr,B)},c=function(O,B){B.x===void 0?O.uniform2fv(this.addr,B):O.uniform2f(this.addr,B.x,B.y)},u=function(O,B){B.x!==void 0?O.uniform3f(this.addr,B.x,B.y,B.z):B.r!==void 0?O.uniform3f(this.addr,B.r,B.g,B.b):O.uniform3fv(this.addr,B)},h=function(O,B){B.x===void 0?O.uniform4fv(this.addr,B):O.uniform4f(this.addr,B.x,B.y,B.z,B.w)},d=function(O,B){O.uniformMatrix2fv(this.addr,!1,B.elements||B)},g=function(O,B){O.uniformMatrix3fv(this.addr,!1,B.elements||B)},m=function(O,B){O.uniformMatrix4fv(this.addr,!1,B.elements||B)},p=function(O,B,F){var Q=F.allocTextureUnit();O.uniform1i(this.addr,Q),B&&F.setTexture2D(B,Q)},v=function(O,B,F){var Q=F.allocTextureUnit();O.uniform1i(this.addr,Q),B&&F.setTextureCube(B,Q)},x=function(O,B){O.uniform2iv(this.addr,B)},_=function(O,B){O.uniform3iv(this.addr,B)},b=function(O,B){O.uniform4iv(this.addr,B)},y=function(O){switch(O){case 5126:return o;case 35664:return c;case 35665:return u;case 35666:return h;case 35674:return d;case 35675:return g;case 35676:return m;case 35678:return p;case 35680:return v;case 5124:case 35670:return l;case 35667:case 35671:return x;case 35668:case 35672:return _;case 35669:case 35673:return b}},w=function(O,B){O.uniform1fv(this.addr,B)},E=function(O,B){O.uniform1iv(this.addr,B)},M=function(O,B){O.uniform2fv(this.addr,a(B,this.size,2))},A=function(O,B){O.uniform3fv(this.addr,a(B,this.size,3))},L=function(O,B){O.uniform4fv(this.addr,a(B,this.size,4))},I=function(O,B){O.uniformMatrix2fv(this.addr,!1,a(B,this.size,4))},N=function(O,B){O.uniformMatrix3fv(this.addr,!1,a(B,this.size,9))},P=function(O,B){O.uniformMatrix4fv(this.addr,!1,a(B,this.size,16))},U=function(O,B,F){var Q=B.length,ee=s(F,Q);O.uniform1iv(this.addr,ee);for(var $=0;$!==Q;++$){var ie=B[$];ie&&F.setTexture2D(ie,ee[$])}},k=function(O,B,F){var Q=B.length,ee=s(F,Q);O.uniform1iv(this.addr,ee);for(var $=0;$!==Q;++$){var ie=B[$];ie&&F.setTextureCube(ie,ee[$])}},V=function(O){switch(O){case 5126:return w;case 35664:return M;case 35665:return A;case 35666:return L;case 35674:return I;case 35675:return N;case 35676:return P;case 35678:return U;case 35680:return k;case 5124:case 35670:return E;case 35667:case 35671:return x;case 35668:case 35672:return _;case 35669:case 35673:return b}},j=function(B,F,Q){this.id=B,this.addr=Q,this.setValue=y(F.type)},R=function(O,B,F){this.id=O,this.addr=F,this.size=B.size,this.setValue=V(B.type)},q=function(O){this.id=O,e.call(this)};q.prototype.setValue=function(O,B){for(var F=this.seq,Q=0,ee=F.length;Q!==ee;++Q){var $=F[Q];$.setValue(O,B[$.id])}};var X=/([\w\d_]+)(\])?(\[|\.)?/g,H=function(O,B){O.seq.push(B),O.map[B.id]=B},Y=function(O,B,F){var Q=O.name,ee=Q.length;for(X.lastIndex=0;;){var $=X.exec(Q),ie=X.lastIndex,ge=$[1],_e=$[2]==="]",C=$[3];if(_e&&(ge=ge|0),C===void 0||C==="["&&ie+2===ee){H(F,C===void 0?new j(ge,O,B):new R(ge,O,B));break}else{var He=F.map,qe=He[ge];qe===void 0&&(qe=new q(ge),H(F,qe)),F=qe}}},K=function(B,F,Q){e.call(this),this.renderer=Q;for(var ee=B.getProgramParameter(F,B.ACTIVE_UNIFORMS),$=0;$!==ee;++$){var ie=B.getActiveUniform(F,$),ge=ie.name,_e=B.getUniformLocation(F,ge);Y(ie,_e,this)}};return K.prototype.setValue=function(O,B,F){var Q=this.map[B];Q!==void 0&&Q.setValue(O,F,this.renderer)},K.prototype.set=function(O,B,F){var Q=this.map[F];Q!==void 0&&Q.setValue(O,B[F],this.renderer)},K.prototype.setOptional=function(O,B,F){var Q=B[F];Q!==void 0&&this.setValue(O,F,Q)},K.upload=function(O,B,F,Q){for(var ee=0,$=B.length;ee!==$;++ee){var ie=B[ee],ge=F[ie.id];ge.needsUpdate!==!1&&ie.setValue(O,ge.value,Q)}},K.seqWithValue=function(O,B){for(var F=[],Q=0,ee=O.length;Q!==ee;++Q){var $=O[Q];$.id in B&&F.push($)}return F},K.splitDynamic=function(O,B){for(var F=null,Q=O.length,ee=0,$=0;$!==Q;++$){var ie=O[$],ge=B[ie.id];ge&&ge.dynamic===!0?(F===null&&(F=[]),F.push(ie)):(ee<$&&(O[ee]=ie),++ee)}return ee<Q&&(O.length=ee),F},K.evalDynamic=function(O,B,F,Q){for(var ee=0,$=O.length;ee!==$;++ee){var ie=B[O[ee].id],ge=ie.onUpdateCallback;ge!==void 0&&ge.call(ie,F,Q)}},K}(),t.LensFlarePlugin=function(e,n){var r=e.context,a=e.state,s,o,l,c,u,h,d,g;function m(){var v=new Float32Array([-1,-1,0,0,1,-1,1,0,1,1,1,1,-1,1,0,1]),x=new Uint16Array([0,1,2,0,2,3]);s=r.createBuffer(),o=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferData(r.ARRAY_BUFFER,v,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,o),r.bufferData(r.ELEMENT_ARRAY_BUFFER,x,r.STATIC_DRAW),d=r.createTexture(),g=r.createTexture(),a.bindTexture(r.TEXTURE_2D,d),r.texImage2D(r.TEXTURE_2D,0,r.RGB,16,16,0,r.RGB,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),a.bindTexture(r.TEXTURE_2D,g),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,16,16,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),l={vertexShader:["uniform lowp int renderType;","uniform vec3 screenPosition;","uniform vec2 scale;","uniform float rotation;","uniform sampler2D occlusionMap;","attribute vec2 position;","attribute vec2 uv;","varying vec2 vUV;","varying float vVisibility;","void main() {","vUV = uv;","vec2 pos = position;","if ( renderType == 2 ) {","vec4 visibility = texture2D( occlusionMap, vec2( 0.1, 0.1 ) );","visibility += texture2D( occlusionMap, vec2( 0.5, 0.1 ) );","visibility += texture2D( occlusionMap, vec2( 0.9, 0.1 ) );","visibility += texture2D( occlusionMap, vec2( 0.9, 0.5 ) );","visibility += texture2D( occlusionMap, vec2( 0.9, 0.9 ) );","visibility += texture2D( occlusionMap, vec2( 0.5, 0.9 ) );","visibility += texture2D( occlusionMap, vec2( 0.1, 0.9 ) );","visibility += texture2D( occlusionMap, vec2( 0.1, 0.5 ) );","visibility += texture2D( occlusionMap, vec2( 0.5, 0.5 ) );","vVisibility =        visibility.r / 9.0;","vVisibility *= 1.0 - visibility.g / 9.0;","vVisibility *=       visibility.b / 9.0;","vVisibility *= 1.0 - visibility.a / 9.0;","pos.x = cos( rotation ) * position.x - sin( rotation ) * position.y;","pos.y = sin( rotation ) * position.x + cos( rotation ) * position.y;","}","gl_Position = vec4( ( pos * scale + screenPosition.xy ).xy, screenPosition.z, 1.0 );","}"].join(`
`),fragmentShader:["uniform lowp int renderType;","uniform sampler2D map;","uniform float opacity;","uniform vec3 color;","varying vec2 vUV;","varying float vVisibility;","void main() {","if ( renderType == 0 ) {","gl_FragColor = vec4( 1.0, 0.0, 1.0, 0.0 );","} else if ( renderType == 1 ) {","gl_FragColor = texture2D( map, vUV );","} else {","vec4 texture = texture2D( map, vUV );","texture.a *= opacity * vVisibility;","gl_FragColor = texture;","gl_FragColor.rgb *= color;","}","}"].join(`
`)},c=p(l),u={vertex:r.getAttribLocation(c,"position"),uv:r.getAttribLocation(c,"uv")},h={renderType:r.getUniformLocation(c,"renderType"),map:r.getUniformLocation(c,"map"),occlusionMap:r.getUniformLocation(c,"occlusionMap"),opacity:r.getUniformLocation(c,"opacity"),color:r.getUniformLocation(c,"color"),scale:r.getUniformLocation(c,"scale"),rotation:r.getUniformLocation(c,"rotation"),screenPosition:r.getUniformLocation(c,"screenPosition")}}this.render=function(v,x,_){if(n.length!==0){var b=new t.Vector3,y=_.w/_.z,w=_.z*.5,E=_.w*.5,M=16/_.w,A=new t.Vector2(M*y,M),L=new t.Vector3(1,1,0),I=new t.Vector2(1,1),N=new t.Box2;N.min.set(0,0),N.max.set(_.z-16,_.w-16),c===void 0&&m(),r.useProgram(c),a.initAttributes(),a.enableAttribute(u.vertex),a.enableAttribute(u.uv),a.disableUnusedAttributes(),r.uniform1i(h.occlusionMap,0),r.uniform1i(h.map,1),r.bindBuffer(r.ARRAY_BUFFER,s),r.vertexAttribPointer(u.vertex,2,r.FLOAT,!1,2*8,0),r.vertexAttribPointer(u.uv,2,r.FLOAT,!1,2*8,8),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,o),a.disable(r.CULL_FACE),a.setDepthWrite(!1);for(var P=0,U=n.length;P<U;P++){M=16/_.w,A.set(M*y,M);var k=n[P];if(b.set(k.matrixWorld.elements[12],k.matrixWorld.elements[13],k.matrixWorld.elements[14]),b.applyMatrix4(x.matrixWorldInverse),b.applyProjection(x.projectionMatrix),L.copy(b),I.x=_.x+L.x*w+w-8,I.y=_.y+L.y*E+E-8,N.containsPoint(I)===!0){a.activeTexture(r.TEXTURE0),a.bindTexture(r.TEXTURE_2D,null),a.activeTexture(r.TEXTURE1),a.bindTexture(r.TEXTURE_2D,d),r.copyTexImage2D(r.TEXTURE_2D,0,r.RGB,I.x,I.y,16,16,0),r.uniform1i(h.renderType,0),r.uniform2f(h.scale,A.x,A.y),r.uniform3f(h.screenPosition,L.x,L.y,L.z),a.disable(r.BLEND),a.enable(r.DEPTH_TEST),r.drawElements(r.TRIANGLES,6,r.UNSIGNED_SHORT,0),a.activeTexture(r.TEXTURE0),a.bindTexture(r.TEXTURE_2D,g),r.copyTexImage2D(r.TEXTURE_2D,0,r.RGBA,I.x,I.y,16,16,0),r.uniform1i(h.renderType,1),a.disable(r.DEPTH_TEST),a.activeTexture(r.TEXTURE1),a.bindTexture(r.TEXTURE_2D,d),r.drawElements(r.TRIANGLES,6,r.UNSIGNED_SHORT,0),k.positionScreen.copy(L),k.customUpdateCallback?k.customUpdateCallback(k):k.updateLensFlares(),r.uniform1i(h.renderType,2),a.enable(r.BLEND);for(var V=0,j=k.lensFlares.length;V<j;V++){var R=k.lensFlares[V];R.opacity>.001&&R.scale>.001&&(L.x=R.x,L.y=R.y,L.z=R.z,M=R.size*R.scale/_.w,A.x=M*y,A.y=M,r.uniform3f(h.screenPosition,L.x,L.y,L.z),r.uniform2f(h.scale,A.x,A.y),r.uniform1f(h.rotation,R.rotation),r.uniform1f(h.opacity,R.opacity),r.uniform3f(h.color,R.color.r,R.color.g,R.color.b),a.setBlending(R.blending,R.blendEquation,R.blendSrc,R.blendDst),e.setTexture2D(R.texture,1),r.drawElements(r.TRIANGLES,6,r.UNSIGNED_SHORT,0))}}}a.enable(r.CULL_FACE),a.enable(r.DEPTH_TEST),a.setDepthWrite(!0),e.resetGLState()}};function p(v){var x=r.createProgram(),_=r.createShader(r.FRAGMENT_SHADER),b=r.createShader(r.VERTEX_SHADER),y="precision "+e.getPrecision()+` float;
`;return r.shaderSource(_,y+v.fragmentShader),r.shaderSource(b,y+v.vertexShader),r.compileShader(_),r.compileShader(b),r.attachShader(x,_),r.attachShader(x,b),r.linkProgram(x),x}},t.SpritePlugin=function(e,n){var r=e.context,a=e.state,s,o,l,c,u,h,d=new t.Vector3,g=new t.Quaternion,m=new t.Vector3;function p(){var _=new Float32Array([-.5,-.5,0,0,.5,-.5,1,0,.5,.5,1,1,-.5,.5,0,1]),b=new Uint16Array([0,1,2,0,2,3]);s=r.createBuffer(),o=r.createBuffer(),r.bindBuffer(r.ARRAY_BUFFER,s),r.bufferData(r.ARRAY_BUFFER,_,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,o),r.bufferData(r.ELEMENT_ARRAY_BUFFER,b,r.STATIC_DRAW),l=v(),c={position:r.getAttribLocation(l,"position"),uv:r.getAttribLocation(l,"uv")},u={uvOffset:r.getUniformLocation(l,"uvOffset"),uvScale:r.getUniformLocation(l,"uvScale"),rotation:r.getUniformLocation(l,"rotation"),scale:r.getUniformLocation(l,"scale"),color:r.getUniformLocation(l,"color"),map:r.getUniformLocation(l,"map"),opacity:r.getUniformLocation(l,"opacity"),modelViewMatrix:r.getUniformLocation(l,"modelViewMatrix"),projectionMatrix:r.getUniformLocation(l,"projectionMatrix"),fogType:r.getUniformLocation(l,"fogType"),fogDensity:r.getUniformLocation(l,"fogDensity"),fogNear:r.getUniformLocation(l,"fogNear"),fogFar:r.getUniformLocation(l,"fogFar"),fogColor:r.getUniformLocation(l,"fogColor"),alphaTest:r.getUniformLocation(l,"alphaTest")};var y=document.createElement("canvas");y.width=8,y.height=8;var w=y.getContext("2d");w.fillStyle="white",w.fillRect(0,0,8,8),h=new t.Texture(y),h.needsUpdate=!0}this.render=function(_,b){if(n.length!==0){l===void 0&&p(),r.useProgram(l),a.initAttributes(),a.enableAttribute(c.position),a.enableAttribute(c.uv),a.disableUnusedAttributes(),a.disable(r.CULL_FACE),a.enable(r.BLEND),r.bindBuffer(r.ARRAY_BUFFER,s),r.vertexAttribPointer(c.position,2,r.FLOAT,!1,2*8,0),r.vertexAttribPointer(c.uv,2,r.FLOAT,!1,2*8,8),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,o),r.uniformMatrix4fv(u.projectionMatrix,!1,b.projectionMatrix.elements),a.activeTexture(r.TEXTURE0),r.uniform1i(u.map,0);var y=0,w=0,E=_.fog;E?(r.uniform3f(u.fogColor,E.color.r,E.color.g,E.color.b),E instanceof t.Fog?(r.uniform1f(u.fogNear,E.near),r.uniform1f(u.fogFar,E.far),r.uniform1i(u.fogType,1),y=1,w=1):E instanceof t.FogExp2&&(r.uniform1f(u.fogDensity,E.density),r.uniform1i(u.fogType,2),y=2,w=2)):(r.uniform1i(u.fogType,0),y=0,w=0);for(var M=0,A=n.length;M<A;M++){var L=n[M];L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld),L.z=-L.modelViewMatrix.elements[14]}n.sort(x);for(var I=[],M=0,A=n.length;M<A;M++){var L=n[M],N=L.material;r.uniform1f(u.alphaTest,N.alphaTest),r.uniformMatrix4fv(u.modelViewMatrix,!1,L.modelViewMatrix.elements),L.matrixWorld.decompose(d,g,m),I[0]=m.x,I[1]=m.y;var P=0;_.fog&&N.fog&&(P=w),y!==P&&(r.uniform1i(u.fogType,P),y=P),N.map!==null?(r.uniform2f(u.uvOffset,N.map.offset.x,N.map.offset.y),r.uniform2f(u.uvScale,N.map.repeat.x,N.map.repeat.y)):(r.uniform2f(u.uvOffset,0,0),r.uniform2f(u.uvScale,1,1)),r.uniform1f(u.opacity,N.opacity),r.uniform3f(u.color,N.color.r,N.color.g,N.color.b),r.uniform1f(u.rotation,N.rotation),r.uniform2fv(u.scale,I),a.setBlending(N.blending,N.blendEquation,N.blendSrc,N.blendDst),a.setDepthTest(N.depthTest),a.setDepthWrite(N.depthWrite),N.map?e.setTexture2D(N.map,0):e.setTexture2D(h,0),r.drawElements(r.TRIANGLES,6,r.UNSIGNED_SHORT,0)}a.enable(r.CULL_FACE),e.resetGLState()}};function v(){var _=r.createProgram(),b=r.createShader(r.VERTEX_SHADER),y=r.createShader(r.FRAGMENT_SHADER);return r.shaderSource(b,["precision "+e.getPrecision()+" float;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform float rotation;","uniform vec2 scale;","uniform vec2 uvOffset;","uniform vec2 uvScale;","attribute vec2 position;","attribute vec2 uv;","varying vec2 vUV;","void main() {","vUV = uvOffset + uv * uvScale;","vec2 alignedPosition = position * scale;","vec2 rotatedPosition;","rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;","rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;","vec4 finalPosition;","finalPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );","finalPosition.xy += rotatedPosition;","finalPosition = projectionMatrix * finalPosition;","gl_Position = finalPosition;","}"].join(`
`)),r.shaderSource(y,["precision "+e.getPrecision()+" float;","uniform vec3 color;","uniform sampler2D map;","uniform float opacity;","uniform int fogType;","uniform vec3 fogColor;","uniform float fogDensity;","uniform float fogNear;","uniform float fogFar;","uniform float alphaTest;","varying vec2 vUV;","void main() {","vec4 texture = texture2D( map, vUV );","if ( texture.a < alphaTest ) discard;","gl_FragColor = vec4( color * texture.xyz, texture.a * opacity );","if ( fogType > 0 ) {","float depth = gl_FragCoord.z / gl_FragCoord.w;","float fogFactor = 0.0;","if ( fogType == 1 ) {","fogFactor = smoothstep( fogNear, fogFar, depth );","} else {","const float LOG2 = 1.442695;","fogFactor = exp2( - fogDensity * fogDensity * depth * depth * LOG2 );","fogFactor = 1.0 - clamp( fogFactor, 0.0, 1.0 );","}","gl_FragColor = mix( gl_FragColor, vec4( fogColor, gl_FragColor.w ), fogFactor );","}","}"].join(`
`)),r.compileShader(b),r.compileShader(y),r.attachShader(_,b),r.attachShader(_,y),r.linkProgram(_),_}function x(_,b){return _.renderOrder!==b.renderOrder?_.renderOrder-b.renderOrder:_.z!==b.z?b.z-_.z:b.id-_.id}},Object.assign(t,{Face4:function(e,n,r,a,s,o,l){return console.warn("THREE.Face4 has been removed. A THREE.Face3 will be created instead."),new t.Face3(e,n,r,s,o,l)},LineStrip:0,LinePieces:1,MeshFaceMaterial:t.MultiMaterial,PointCloud:function(e,n){return console.warn("THREE.PointCloud has been renamed to THREE.Points."),new t.Points(e,n)},Particle:t.Sprite,ParticleSystem:function(e,n){return console.warn("THREE.ParticleSystem has been renamed to THREE.Points."),new t.Points(e,n)},PointCloudMaterial:function(e){return console.warn("THREE.PointCloudMaterial has been renamed to THREE.PointsMaterial."),new t.PointsMaterial(e)},ParticleBasicMaterial:function(e){return console.warn("THREE.ParticleBasicMaterial has been renamed to THREE.PointsMaterial."),new t.PointsMaterial(e)},ParticleSystemMaterial:function(e){return console.warn("THREE.ParticleSystemMaterial has been renamed to THREE.PointsMaterial."),new t.PointsMaterial(e)},Vertex:function(e,n,r){return console.warn("THREE.Vertex has been removed. Use THREE.Vector3 instead."),new t.Vector3(e,n,r)}}),Object.assign(t.Box2.prototype,{empty:function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()},isIntersectionBox:function(e){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(e)}}),Object.assign(t.Box3.prototype,{empty:function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()},isIntersectionBox:function(e){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(e)},isIntersectionSphere:function(e){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(e)}}),Object.assign(t.Matrix3.prototype,{multiplyVector3:function(e){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),e.applyMatrix3(this)},multiplyVector3Array:function(e){return console.warn("THREE.Matrix3: .multiplyVector3Array() has been renamed. Use matrix.applyToVector3Array( array ) instead."),this.applyToVector3Array(e)}}),Object.assign(t.Matrix4.prototype,{extractPosition:function(e){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(e)},setRotationFromQuaternion:function(e){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(e)},multiplyVector3:function(e){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) or vector.applyProjection( matrix ) instead."),e.applyProjection(this)},multiplyVector4:function(e){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),e.applyMatrix4(this)},multiplyVector3Array:function(e){return console.warn("THREE.Matrix4: .multiplyVector3Array() has been renamed. Use matrix.applyToVector3Array( array ) instead."),this.applyToVector3Array(e)},rotateAxis:function(e){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),e.transformDirection(this)},crossVector:function(e){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),e.applyMatrix4(this)},translate:function(e){console.error("THREE.Matrix4: .translate() has been removed.")},rotateX:function(e){console.error("THREE.Matrix4: .rotateX() has been removed.")},rotateY:function(e){console.error("THREE.Matrix4: .rotateY() has been removed.")},rotateZ:function(e){console.error("THREE.Matrix4: .rotateZ() has been removed.")},rotateByAxis:function(e,n){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")}}),Object.assign(t.Plane.prototype,{isIntersectionLine:function(e){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(e)}}),Object.assign(t.Quaternion.prototype,{multiplyVector3:function(e){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),e.applyQuaternion(this)}}),Object.assign(t.Ray.prototype,{isIntersectionBox:function(e){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(e)},isIntersectionPlane:function(e){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(e)},isIntersectionSphere:function(e){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(e)}}),Object.assign(t.Vector3.prototype,{setEulerFromRotationMatrix:function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")},setEulerFromQuaternion:function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")},getPositionFromMatrix:function(e){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(e)},getScaleFromMatrix:function(e){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(e)},getColumnFromMatrix:function(e,n){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(n,e)}}),Object.assign(t.Object3D.prototype,{getChildByName:function(e){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(e)},renderDepth:function(e){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")},translate:function(e,n){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(n,e)}}),Object.defineProperties(t.Object3D.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(e){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=e}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(e){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}}),Object.defineProperties(t.LOD.prototype,{objects:{get:function(){return console.warn("THREE.LOD: .objects has been renamed to .levels."),this.levels}}}),t.PerspectiveCamera.prototype.setLens=function(e,n){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),n!==void 0&&(this.filmGauge=n),this.setFocalLength(e)},Object.defineProperties(t.Light.prototype,{onlyShadow:{set:function(e){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(e){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=e}},shadowCameraLeft:{set:function(e){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=e}},shadowCameraRight:{set:function(e){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=e}},shadowCameraTop:{set:function(e){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=e}},shadowCameraBottom:{set:function(e){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=e}},shadowCameraNear:{set:function(e){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=e}},shadowCameraFar:{set:function(e){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=e}},shadowCameraVisible:{set:function(e){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(e){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=e}},shadowDarkness:{set:function(e){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(e){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=e}},shadowMapHeight:{set:function(e){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=e}}}),Object.defineProperties(t.BufferAttribute.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Please use .count."),this.array.length}}}),Object.assign(t.BufferGeometry.prototype,{addIndex:function(e){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(e)},addDrawCall:function(e,n,r){r!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(e,n)},clearDrawCalls:function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()},computeTangents:function(){console.warn("THREE.BufferGeometry: .computeTangents() has been removed.")},computeOffsets:function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")}}),Object.defineProperties(t.BufferGeometry.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}}),Object.defineProperties(t.Material.prototype,{wrapAround:{get:function(){console.warn("THREE."+this.type+": .wrapAround has been removed.")},set:function(e){console.warn("THREE."+this.type+": .wrapAround has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE."+this.type+": .wrapRGB has been removed."),new t.Color}}}),Object.defineProperties(t.MeshPhongMaterial.prototype,{metal:{get:function(){return console.warn("THREE.MeshPhongMaterial: .metal has been removed. Use THREE.MeshStandardMaterial instead."),!1},set:function(e){console.warn("THREE.MeshPhongMaterial: .metal has been removed. Use THREE.MeshStandardMaterial instead")}}}),Object.defineProperties(t.ShaderMaterial.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(e){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=e}}}),t.EventDispatcher.prototype=Object.assign(Object.create({constructor:t.EventDispatcher,apply:function(e){console.warn("THREE.EventDispatcher: .apply is deprecated, just inherit or Object.assign the prototype to mix-in."),Object.assign(e,this)}}),t.EventDispatcher.prototype),Object.assign(t.WebGLRenderer.prototype,{supportsFloatTextures:function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")},supportsHalfFloatTextures:function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")},supportsStandardDerivatives:function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")},supportsCompressedTextureS3TC:function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")},supportsCompressedTexturePVRTC:function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")},supportsBlendMinMax:function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")},supportsVertexTextures:function(){return this.capabilities.vertexTextures},supportsInstancedArrays:function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")},enableScissorTest:function(e){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(e)},initMaterial:function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")},addPrePlugin:function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")},addPostPlugin:function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")},updateShadowMap:function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")}}),Object.defineProperties(t.WebGLRenderer.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(e){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=e}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(e){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=e}},shadowMapCullFace:{get:function(){return this.shadowMap.cullFace},set:function(e){console.warn("THREE.WebGLRenderer: .shadowMapCullFace is now .shadowMap.cullFace."),this.shadowMap.cullFace=e}}}),Object.defineProperties(t.WebGLShadowMap.prototype,{cullFace:{get:function(){return this.renderReverseSided?t.CullFaceFront:t.CullFaceBack},set:function(e){var n=e!==t.CullFaceBack;console.warn("WebGLRenderer: .shadowMap.cullFace is deprecated. Set .shadowMap.renderReverseSided to "+n+"."),this.renderReverseSided=n}}}),Object.defineProperties(t.WebGLRenderTarget.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(e){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=e}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(e){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=e}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(e){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=e}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(e){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=e}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(e){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=e}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(e){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=e}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(e){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=e}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(e){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=e}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(e){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=e}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(e){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=e}}}),Object.assign(t.Audio.prototype,{load:function(e){console.warn("THREE.Audio: .load has been deprecated. Please use THREE.AudioLoader.");var n=this,r=new t.AudioLoader;return r.load(e,function(a){n.setBuffer(a)}),this}}),Object.assign(t.AudioAnalyser.prototype,{getData:function(e){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()}}),t.GeometryUtils={merge:function(e,n,r){console.warn("THREE.GeometryUtils: .merge() has been moved to Geometry. Use geometry.merge( geometry2, matrix, materialIndexOffset ) instead.");var a;n instanceof t.Mesh&&(n.matrixAutoUpdate&&n.updateMatrix(),a=n.matrix,n=n.geometry),e.merge(n,a,r)},center:function(e){return console.warn("THREE.GeometryUtils: .center() has been moved to Geometry. Use geometry.center() instead."),e.center()}},t.ImageUtils={crossOrigin:void 0,loadTexture:function(e,n,r,a){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");var s=new t.TextureLoader;s.setCrossOrigin(this.crossOrigin);var o=s.load(e,r,void 0,a);return n&&(o.mapping=n),o},loadTextureCube:function(e,n,r,a){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");var s=new t.CubeTextureLoader;s.setCrossOrigin(this.crossOrigin);var o=s.load(e,r,void 0,a);return n&&(o.mapping=n),o},loadCompressedTexture:function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")},loadCompressedTextureCube:function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")}},t.Projector=function(){console.error("THREE.Projector has been moved to /examples/js/renderers/Projector.js."),this.projectVector=function(e,n){console.warn("THREE.Projector: .projectVector() is now vector.project()."),e.project(n)},this.unprojectVector=function(e,n){console.warn("THREE.Projector: .unprojectVector() is now vector.unproject()."),e.unproject(n)},this.pickingRay=function(e,n){console.error("THREE.Projector: .pickingRay() is now raycaster.setFromCamera().")}},t.CanvasRenderer=function(){console.error("THREE.CanvasRenderer has been moved to /examples/js/renderers/CanvasRenderer.js"),this.domElement=document.createElement("canvas"),this.clear=function(){},this.render=function(){},this.setClearColor=function(){},this.setSize=function(){}},t.CurveUtils={tangentQuadraticBezier:function(e,n,r,a){return 2*(1-e)*(r-n)+2*e*(a-r)},tangentCubicBezier:function(e,n,r,a,s){return-3*n*(1-e)*(1-e)+3*r*(1-e)*(1-e)-6*e*r*(1-e)+6*e*a*(1-e)-3*e*e*a+3*e*e*s},tangentSpline:function(e,n,r,a,s){var o=6*e*e-6*e,l=3*e*e-4*e+1,c=-6*e*e+6*e,u=3*e*e-2*e;return o+l+c+u},interpolate:function(e,n,r,a,s){var o=(r-e)*.5,l=(a-n)*.5,c=s*s,u=s*c;return(2*n-2*r+o+l)*u+(-3*n+3*r-2*o-l)*c+o*s+n}},t.SceneUtils={createMultiMaterialObject:function(e,n){for(var r=new t.Group,a=0,s=n.length;a<s;a++)r.add(new t.Mesh(e,n[a]));return r},detach:function(e,n,r){e.applyMatrix(n.matrixWorld),n.remove(e),r.add(e)},attach:function(e,n,r){var a=new t.Matrix4;a.getInverse(r.matrixWorld),e.applyMatrix(a),n.remove(e),r.add(e)}},t.ShapeUtils={area:function(e){for(var n=e.length,r=0,a=n-1,s=0;s<n;a=s++)r+=e[a].x*e[s].y-e[s].x*e[a].y;return r*.5},triangulate:function(){function e(n,r,a,s,o,l){var c,u,h,d,g,m,p,v,x;if(u=n[l[r]].x,h=n[l[r]].y,d=n[l[a]].x,g=n[l[a]].y,m=n[l[s]].x,p=n[l[s]].y,Number.EPSILON>(d-u)*(p-h)-(g-h)*(m-u))return!1;var _,b,y,w,E,M,A,L,I,N,P,U,k,V,j;for(_=m-d,b=p-g,y=u-m,w=h-p,E=d-u,M=g-h,c=0;c<o;c++)if(v=n[l[c]].x,x=n[l[c]].y,!(v===u&&x===h||v===d&&x===g||v===m&&x===p)&&(A=v-u,L=x-h,I=v-d,N=x-g,P=v-m,U=x-p,j=_*N-b*I,k=E*L-M*A,V=y*U-w*P,j>=-Number.EPSILON&&V>=-Number.EPSILON&&k>=-Number.EPSILON))return!1;return!0}return function(n,r){var a=n.length;if(a<3)return null;var s=[],o=[],l=[],c,u,h;if(t.ShapeUtils.area(n)>0)for(u=0;u<a;u++)o[u]=u;else for(u=0;u<a;u++)o[u]=a-1-u;var d=a,g=2*d;for(u=d-1;d>2;){if(g--<=0)return console.warn("THREE.ShapeUtils: Unable to triangulate polygon! in triangulate()"),r?l:s;if(c=u,d<=c&&(c=0),u=c+1,d<=u&&(u=0),h=u+1,d<=h&&(h=0),e(n,c,u,h,d,o)){var m,p,v,x,_;for(m=o[c],p=o[u],v=o[h],s.push([n[m],n[p],n[v]]),l.push([o[c],o[u],o[h]]),x=u,_=u+1;_<d;x++,_++)o[x]=o[_];d--,g=2*d}}return r?l:s}}(),triangulateShape:function(e,n){function r(y,w,E){return y.x!==w.x?y.x<w.x?y.x<=E.x&&E.x<=w.x:w.x<=E.x&&E.x<=y.x:y.y<w.y?y.y<=E.y&&E.y<=w.y:w.y<=E.y&&E.y<=y.y}function a(y,w,E,M,A){var L=w.x-y.x,I=w.y-y.y,N=M.x-E.x,P=M.y-E.y,U=y.x-E.x,k=y.y-E.y,V=I*N-L*P,j=I*U-L*k;if(Math.abs(V)>Number.EPSILON){var R;if(V>0){if(j<0||j>V)return[];if(R=P*U-N*k,R<0||R>V)return[]}else{if(j>0||j<V)return[];if(R=P*U-N*k,R>0||R<V)return[]}if(R===0)return A&&(j===0||j===V)?[]:[y];if(R===V)return A&&(j===0||j===V)?[]:[w];if(j===0)return[E];if(j===V)return[M];var q=R/V;return[{x:y.x+q*L,y:y.y+q*I}]}else{if(j!==0||P*U!==N*k)return[];var X=L===0&&I===0,H=N===0&&P===0;if(X&&H)return y.x!==E.x||y.y!==E.y?[]:[y];if(X)return r(E,M,y)?[y]:[];if(H)return r(y,w,E)?[E]:[];var Y,K,O,B,F,Q,ee,$;return L!==0?(y.x<w.x?(Y=y,O=y.x,K=w,B=w.x):(Y=w,O=w.x,K=y,B=y.x),E.x<M.x?(F=E,ee=E.x,Q=M,$=M.x):(F=M,ee=M.x,Q=E,$=E.x)):(y.y<w.y?(Y=y,O=y.y,K=w,B=w.y):(Y=w,O=w.y,K=y,B=y.y),E.y<M.y?(F=E,ee=E.y,Q=M,$=M.y):(F=M,ee=M.y,Q=E,$=E.y)),O<=ee?B<ee?[]:B===ee?A?[]:[F]:B<=$?[F,K]:[F,Q]:O>$?[]:O===$?A?[]:[Y]:B<=$?[Y,K]:[Y,Q]}}function s(y,w,E,M){var A=w.x-y.x,L=w.y-y.y,I=E.x-y.x,N=E.y-y.y,P=M.x-y.x,U=M.y-y.y,k=A*N-L*I,V=A*U-L*P;if(Math.abs(k)>Number.EPSILON){var j=P*N-U*I;return k>0?V>=0&&j>=0:V>=0||j>=0}else return V>0}function o(y,w){var E=y.concat(),M;function A($,ie){var ge=E.length-1,_e=$-1;_e<0&&(_e=ge);var C=$+1;C>ge&&(C=0);var He=s(E[$],E[_e],E[C],M[ie]);if(!He)return!1;var qe=M.length-1,Ie=ie-1;Ie<0&&(Ie=qe);var We=ie+1;return We>qe&&(We=0),He=s(M[ie],M[Ie],M[We],E[$]),!!He}function L($,ie){var ge,_e,C;for(ge=0;ge<E.length;ge++)if(_e=ge+1,_e%=E.length,C=a($,ie,E[ge],E[_e],!0),C.length>0)return!0;return!1}var I=[];function N($,ie){var ge,_e,C,He,qe;for(ge=0;ge<I.length;ge++)for(_e=w[I[ge]],C=0;C<_e.length;C++)if(He=C+1,He%=_e.length,qe=a($,ie,_e[C],_e[He],!0),qe.length>0)return!0;return!1}for(var P,U,k,V,j,R,q=[],X,H,Y,K,O=0,B=w.length;O<B;O++)I.push(O);for(var F=0,Q=I.length*2;I.length>0;){if(Q--,Q<0){console.log("Infinite Loop! Holes left:"+I.length+", Probably Hole outside Shape!");break}for(U=F;U<E.length;U++){k=E[U],P=-1;for(var O=0;O<I.length;O++)if(j=I[O],R=k.x+":"+k.y+":"+j,q[R]===void 0){M=w[j];for(var ee=0;ee<M.length;ee++)if(V=M[ee],!!A(U,ee)&&!L(k,V)&&!N(k,V)){P=ee,I.splice(O,1),X=E.slice(0,U+1),H=E.slice(U),Y=M.slice(P),K=M.slice(0,P+1),E=X.concat(Y).concat(K).concat(H),F=U;break}if(P>=0)break;q[R]=!0}if(P>=0)break}}return E}for(var l,c,u,h,d,g,m={},p=e.concat(),v=0,x=n.length;v<x;v++)Array.prototype.push.apply(p,n[v]);for(l=0,c=p.length;l<c;l++)d=p[l].x+":"+p[l].y,m[d]!==void 0&&console.warn("THREE.Shape: Duplicate point",d),m[d]=l;var _=o(e,n),b=t.ShapeUtils.triangulate(_,!1);for(l=0,c=b.length;l<c;l++)for(h=b[l],u=0;u<3;u++)d=h[u].x+":"+h[u].y,g=m[d],g!==void 0&&(h[u]=g);return b.concat()},isClockWise:function(e){return t.ShapeUtils.area(e)<0},b2:function(){function e(a,s){var o=1-a;return o*o*s}function n(a,s){return 2*(1-a)*a*s}function r(a,s){return a*a*s}return function(a,s,o,l){return e(a,s)+n(a,o)+r(a,l)}}(),b3:function(){function e(s,o){var l=1-s;return l*l*l*o}function n(s,o){var l=1-s;return 3*l*l*s*o}function r(s,o){var l=1-s;return 3*l*s*s*o}function a(s,o){return s*s*s*o}return function(s,o,l,c,u){return e(s,o)+n(s,l)+r(s,c)+a(s,u)}}()},t.Curve=function(){},t.Curve.prototype={constructor:t.Curve,getPoint:function(e){return console.warn("THREE.Curve: Warning, getPoint() not implemented!"),null},getPointAt:function(e){var n=this.getUtoTmapping(e);return this.getPoint(n)},getPoints:function(e){e||(e=5);var n,r=[];for(n=0;n<=e;n++)r.push(this.getPoint(n/e));return r},getSpacedPoints:function(e){e||(e=5);var n,r=[];for(n=0;n<=e;n++)r.push(this.getPointAt(n/e));return r},getLength:function(){var e=this.getLengths();return e[e.length-1]},getLengths:function(e){if(e||(e=this.__arcLengthDivisions?this.__arcLengthDivisions:200),this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;var n=[],r,a=this.getPoint(0),s,o=0;for(n.push(0),s=1;s<=e;s++)r=this.getPoint(s/e),o+=r.distanceTo(a),n.push(o),a=r;return this.cacheArcLengths=n,n},updateArcLengths:function(){this.needsUpdate=!0,this.getLengths()},getUtoTmapping:function(e,n){var r=this.getLengths(),a=0,s=r.length,o;n?o=n:o=e*r[s-1];for(var l=0,c=s-1,u;l<=c;)if(a=Math.floor(l+(c-l)/2),u=r[a]-o,u<0)l=a+1;else if(u>0)c=a-1;else{c=a;break}if(a=c,r[a]===o){var p=a/(s-1);return p}var h=r[a],d=r[a+1],g=d-h,m=(o-h)/g,p=(a+m)/(s-1);return p},getTangent:function(e){var n=1e-4,r=e-n,a=e+n;r<0&&(r=0),a>1&&(a=1);var s=this.getPoint(r),o=this.getPoint(a),l=o.clone().sub(s);return l.normalize()},getTangentAt:function(e){var n=this.getUtoTmapping(e);return this.getTangent(n)}},t.Curve.create=function(e,n){return e.prototype=Object.create(t.Curve.prototype),e.prototype.constructor=e,e.prototype.getPoint=n,e},t.CurvePath=function(){this.curves=[],this.autoClose=!1},t.CurvePath.prototype=Object.assign(Object.create(t.Curve.prototype),{constructor:t.CurvePath,add:function(e){this.curves.push(e)},closePath:function(){var e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);e.equals(n)||this.curves.push(new t.LineCurve(n,e))},getPoint:function(e){for(var n=e*this.getLength(),r=this.getCurveLengths(),a=0;a<r.length;){if(r[a]>=n){var s=r[a]-n,o=this.curves[a],l=1-s/o.getLength();return o.getPointAt(l)}a++}return null},getLength:function(){var e=this.getCurveLengths();return e[e.length-1]},getCurveLengths:function(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;for(var e=[],n=0,r=0,a=this.curves.length;r<a;r++)n+=this.curves[r].getLength(),e.push(n);return this.cacheLengths=e,e},createPointsGeometry:function(e){var n=this.getPoints(e);return this.createGeometry(n)},createSpacedPointsGeometry:function(e){var n=this.getSpacedPoints(e);return this.createGeometry(n)},createGeometry:function(e){for(var n=new t.Geometry,r=0,a=e.length;r<a;r++){var s=e[r];n.vertices.push(new t.Vector3(s.x,s.y,s.z||0))}return n}}),t.Font=function(e){this.data=e},Object.assign(t.Font.prototype,{generateShapes:function(e,n,r){function a(d){for(var g=String(d).split(""),m=n/o.resolution,p=0,v=[],x=0;x<g.length;x++){var _=s(g[x],m,p);p+=_.offset,v.push(_.path)}return v}function s(d,g,m){var p=o.glyphs[d]||o.glyphs["?"];if(p){var v=new t.Path,x=[],_=t.ShapeUtils.b2,b=t.ShapeUtils.b3,y,w,E,M,A,L,I,N,P,U,k;if(p.o)for(var V=p._cachedOutline||(p._cachedOutline=p.o.split(" ")),j=0,R=V.length;j<R;){var q=V[j++];switch(q){case"m":y=V[j++]*g+m,w=V[j++]*g,v.moveTo(y,w);break;case"l":y=V[j++]*g+m,w=V[j++]*g,v.lineTo(y,w);break;case"q":if(E=V[j++]*g+m,M=V[j++]*g,I=V[j++]*g+m,N=V[j++]*g,v.quadraticCurveTo(I,N,E,M),k=x[x.length-1],k){A=k.x,L=k.y;for(var X=1;X<=r;X++){var H=X/r;_(H,A,I,E),_(H,L,N,M)}}break;case"b":if(E=V[j++]*g+m,M=V[j++]*g,I=V[j++]*g+m,N=V[j++]*g,P=V[j++]*g+m,U=V[j++]*g,v.bezierCurveTo(I,N,P,U,E,M),k=x[x.length-1],k){A=k.x,L=k.y;for(var X=1;X<=r;X++){var H=X/r;b(H,A,I,P,E),b(H,L,N,U,M)}}break}}return{offset:p.ha*g,path:v}}}n===void 0&&(n=100),r===void 0&&(r=4);for(var o=this.data,l=a(e),c=[],u=0,h=l.length;u<h;u++)Array.prototype.push.apply(c,l[u].toShapes());return c}}),t.Path=function(e){t.CurvePath.call(this),this.actions=[],e&&this.fromPoints(e)},t.Path.prototype=Object.assign(Object.create(t.CurvePath.prototype),{constructor:t.Path,fromPoints:function(e){this.moveTo(e[0].x,e[0].y);for(var n=1,r=e.length;n<r;n++)this.lineTo(e[n].x,e[n].y)},moveTo:function(e,n){this.actions.push({action:"moveTo",args:[e,n]})},lineTo:function(e,n){var r=this.actions[this.actions.length-1].args,a=r[r.length-2],s=r[r.length-1],o=new t.LineCurve(new t.Vector2(a,s),new t.Vector2(e,n));this.curves.push(o),this.actions.push({action:"lineTo",args:[e,n]})},quadraticCurveTo:function(e,n,r,a){var s=this.actions[this.actions.length-1].args,o=s[s.length-2],l=s[s.length-1],c=new t.QuadraticBezierCurve(new t.Vector2(o,l),new t.Vector2(e,n),new t.Vector2(r,a));this.curves.push(c),this.actions.push({action:"quadraticCurveTo",args:[e,n,r,a]})},bezierCurveTo:function(e,n,r,a,s,o){var l=this.actions[this.actions.length-1].args,c=l[l.length-2],u=l[l.length-1],h=new t.CubicBezierCurve(new t.Vector2(c,u),new t.Vector2(e,n),new t.Vector2(r,a),new t.Vector2(s,o));this.curves.push(h),this.actions.push({action:"bezierCurveTo",args:[e,n,r,a,s,o]})},splineThru:function(e){var n=Array.prototype.slice.call(arguments),r=this.actions[this.actions.length-1].args,a=r[r.length-2],s=r[r.length-1],o=[new t.Vector2(a,s)];Array.prototype.push.apply(o,e);var l=new t.SplineCurve(o);this.curves.push(l),this.actions.push({action:"splineThru",args:n})},arc:function(e,n,r,a,s,o){var l=this.actions[this.actions.length-1].args,c=l[l.length-2],u=l[l.length-1];this.absarc(e+c,n+u,r,a,s,o)},absarc:function(e,n,r,a,s,o){this.absellipse(e,n,r,r,a,s,o)},ellipse:function(e,n,r,a,s,o,l,c){var u=this.actions[this.actions.length-1].args,h=u[u.length-2],d=u[u.length-1];this.absellipse(e+h,n+d,r,a,s,o,l,c)},absellipse:function(e,n,r,a,s,o,l,c){var u=[e,n,r,a,s,o,l,c||0],h=new t.EllipseCurve(e,n,r,a,s,o,l,c);this.curves.push(h);var d=h.getPoint(1);u.push(d.x),u.push(d.y),this.actions.push({action:"ellipse",args:u})},getSpacedPoints:function(e){e||(e=40);for(var n=[],r=0;r<e;r++)n.push(this.getPoint(r/e));return this.autoClose&&n.push(n[0]),n},getPoints:function(e){e=e||12;for(var n=t.ShapeUtils.b2,r=t.ShapeUtils.b3,a=[],s,o,l,c,u,h,d,g,m,p,v,x=0,_=this.actions.length;x<_;x++){var b=this.actions[x],y=b.action,w=b.args;switch(y){case"moveTo":a.push(new t.Vector2(w[0],w[1]));break;case"lineTo":a.push(new t.Vector2(w[0],w[1]));break;case"quadraticCurveTo":s=w[2],o=w[3],u=w[0],h=w[1],a.length>0?(m=a[a.length-1],d=m.x,g=m.y):(m=this.actions[x-1].args,d=m[m.length-2],g=m[m.length-1]);for(var E=1;E<=e;E++){var M=E/e;p=n(M,d,u,s),v=n(M,g,h,o),a.push(new t.Vector2(p,v))}break;case"bezierCurveTo":s=w[4],o=w[5],u=w[0],h=w[1],l=w[2],c=w[3],a.length>0?(m=a[a.length-1],d=m.x,g=m.y):(m=this.actions[x-1].args,d=m[m.length-2],g=m[m.length-1]);for(var E=1;E<=e;E++){var M=E/e;p=r(M,d,u,l,s),v=r(M,g,h,c,o),a.push(new t.Vector2(p,v))}break;case"splineThru":m=this.actions[x-1].args;var A=new t.Vector2(m[m.length-2],m[m.length-1]),L=[A],I=e*w[0].length;L=L.concat(w[0]);for(var N=new t.SplineCurve(L),E=1;E<=I;E++)a.push(N.getPointAt(E/I));break;case"arc":for(var U=w[0],k=w[1],P=w[2],R=w[3],q=w[4],X=!!w[5],Y=q-R,K,O=e*2,E=1;E<=O;E++){var M=E/O;X||(M=1-M),K=R+M*Y,p=U+P*Math.cos(K),v=k+P*Math.sin(K),a.push(new t.Vector2(p,v))}break;case"ellipse":var U=w[0],k=w[1],V=w[2],j=w[3],R=w[4],q=w[5],X=!!w[6],H=w[7],Y=q-R,K,O=e*2,B,F;H!==0&&(B=Math.cos(H),F=Math.sin(H));for(var E=1;E<=O;E++){var M=E/O;if(X||(M=1-M),K=R+M*Y,p=U+V*Math.cos(K),v=k+j*Math.sin(K),H!==0){var Q=p,ee=v;p=(Q-U)*B-(ee-k)*F+U,v=(Q-U)*F+(ee-k)*B+k}a.push(new t.Vector2(p,v))}break}}var $=a[a.length-1];return Math.abs($.x-a[0].x)<Number.EPSILON&&Math.abs($.y-a[0].y)<Number.EPSILON&&a.splice(a.length-1,1),this.autoClose&&a.push(a[0]),a},toShapes:function(e,n){function r(q){for(var X=[],H=new t.Path,Y=0,K=q.length;Y<K;Y++){var O=q[Y],B=O.args,F=O.action;F==="moveTo"&&H.actions.length!==0&&(X.push(H),H=new t.Path),H[F].apply(H,B)}return H.actions.length!==0&&X.push(H),X}function a(q){for(var X=[],H=0,Y=q.length;H<Y;H++){var K=q[H],O=new t.Shape;O.actions=K.actions,O.curves=K.curves,X.push(O)}return X}function s(q,X){for(var H=X.length,Y=!1,K=H-1,O=0;O<H;K=O++){var B=X[K],F=X[O],Q=F.x-B.x,ee=F.y-B.y;if(Math.abs(ee)>Number.EPSILON){if(ee<0&&(B=X[O],Q=-Q,F=X[K],ee=-ee),q.y<B.y||q.y>F.y)continue;if(q.y===B.y){if(q.x===B.x)return!0}else{var $=ee*(q.x-B.x)-Q*(q.y-B.y);if($===0)return!0;if($<0)continue;Y=!Y}}else{if(q.y!==B.y)continue;if(F.x<=q.x&&q.x<=B.x||B.x<=q.x&&q.x<=F.x)return!0}}return Y}var o=t.ShapeUtils.isClockWise,l=r(this.actions);if(l.length===0)return[];if(n===!0)return a(l);var c,u,h,d=[];if(l.length===1)return u=l[0],h=new t.Shape,h.actions=u.actions,h.curves=u.curves,d.push(h),d;var g=!o(l[0].getPoints());g=e?!g:g;var m=[],p=[],v=[],x=0,_;p[x]=void 0,v[x]=[];for(var b=0,y=l.length;b<y;b++)u=l[b],_=u.getPoints(),c=o(_),c=e?!c:c,c?(!g&&p[x]&&x++,p[x]={s:new t.Shape,p:_},p[x].s.actions=u.actions,p[x].s.curves=u.curves,g&&x++,v[x]=[]):v[x].push({h:u,p:_[0]});if(!p[0])return a(l);if(p.length>1){for(var w=!1,E=[],M=0,A=p.length;M<A;M++)m[M]=[];for(var M=0,A=p.length;M<A;M++)for(var L=v[M],I=0;I<L.length;I++){for(var N=L[I],P=!0,U=0;U<p.length;U++)s(N.p,p[U].p)&&(M!==U&&E.push({froms:M,tos:U,hole:I}),P?(P=!1,m[U].push(N)):w=!0);P&&m[M].push(N)}E.length>0&&(w||(v=m))}for(var k,b=0,V=p.length;b<V;b++){h=p[b].s,d.push(h),k=v[b];for(var j=0,R=k.length;j<R;j++)h.holes.push(k[j].h)}return d}}),t.Shape=function(){t.Path.apply(this,arguments),this.holes=[]},t.Shape.prototype=Object.assign(Object.create(t.Path.prototype),{constructor:t.Shape,extrude:function(e){return new t.ExtrudeGeometry(this,e)},makeGeometry:function(e){return new t.ShapeGeometry(this,e)},getPointsHoles:function(e){for(var n=[],r=0,a=this.holes.length;r<a;r++)n[r]=this.holes[r].getPoints(e);return n},extractAllPoints:function(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}},extractPoints:function(e){return this.extractAllPoints(e)}}),t.LineCurve=function(e,n){this.v1=e,this.v2=n},t.LineCurve.prototype=Object.create(t.Curve.prototype),t.LineCurve.prototype.constructor=t.LineCurve,t.LineCurve.prototype.getPoint=function(e){var n=this.v2.clone().sub(this.v1);return n.multiplyScalar(e).add(this.v1),n},t.LineCurve.prototype.getPointAt=function(e){return this.getPoint(e)},t.LineCurve.prototype.getTangent=function(e){var n=this.v2.clone().sub(this.v1);return n.normalize()},t.QuadraticBezierCurve=function(e,n,r){this.v0=e,this.v1=n,this.v2=r},t.QuadraticBezierCurve.prototype=Object.create(t.Curve.prototype),t.QuadraticBezierCurve.prototype.constructor=t.QuadraticBezierCurve,t.QuadraticBezierCurve.prototype.getPoint=function(e){var n=t.ShapeUtils.b2;return new t.Vector2(n(e,this.v0.x,this.v1.x,this.v2.x),n(e,this.v0.y,this.v1.y,this.v2.y))},t.QuadraticBezierCurve.prototype.getTangent=function(e){var n=t.CurveUtils.tangentQuadraticBezier;return new t.Vector2(n(e,this.v0.x,this.v1.x,this.v2.x),n(e,this.v0.y,this.v1.y,this.v2.y)).normalize()},t.CubicBezierCurve=function(e,n,r,a){this.v0=e,this.v1=n,this.v2=r,this.v3=a},t.CubicBezierCurve.prototype=Object.create(t.Curve.prototype),t.CubicBezierCurve.prototype.constructor=t.CubicBezierCurve,t.CubicBezierCurve.prototype.getPoint=function(e){var n=t.ShapeUtils.b3;return new t.Vector2(n(e,this.v0.x,this.v1.x,this.v2.x,this.v3.x),n(e,this.v0.y,this.v1.y,this.v2.y,this.v3.y))},t.CubicBezierCurve.prototype.getTangent=function(e){var n=t.CurveUtils.tangentCubicBezier;return new t.Vector2(n(e,this.v0.x,this.v1.x,this.v2.x,this.v3.x),n(e,this.v0.y,this.v1.y,this.v2.y,this.v3.y)).normalize()},t.SplineCurve=function(e){this.points=e??[]},t.SplineCurve.prototype=Object.create(t.Curve.prototype),t.SplineCurve.prototype.constructor=t.SplineCurve,t.SplineCurve.prototype.getPoint=function(e){var n=this.points,r=(n.length-1)*e,a=Math.floor(r),s=r-a,o=n[a===0?a:a-1],l=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2],h=t.CurveUtils.interpolate;return new t.Vector2(h(o.x,l.x,c.x,u.x,s),h(o.y,l.y,c.y,u.y,s))},t.EllipseCurve=function(e,n,r,a,s,o,l,c){this.aX=e,this.aY=n,this.xRadius=r,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c||0},t.EllipseCurve.prototype=Object.create(t.Curve.prototype),t.EllipseCurve.prototype.constructor=t.EllipseCurve,t.EllipseCurve.prototype.getPoint=function(e){var n=this.aEndAngle-this.aStartAngle;n<0&&(n+=Math.PI*2),n>Math.PI*2&&(n-=Math.PI*2);var r;this.aClockwise===!0?r=this.aEndAngle+(1-e)*(Math.PI*2-n):r=this.aStartAngle+e*n;var a=this.aX+this.xRadius*Math.cos(r),s=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){var o=Math.cos(this.aRotation),l=Math.sin(this.aRotation),c=a,u=s;a=(c-this.aX)*o-(u-this.aY)*l+this.aX,s=(c-this.aX)*l+(u-this.aY)*o+this.aY}return new t.Vector2(a,s)},t.ArcCurve=function(e,n,r,a,s,o){t.EllipseCurve.call(this,e,n,r,r,a,s,o)},t.ArcCurve.prototype=Object.create(t.EllipseCurve.prototype),t.ArcCurve.prototype.constructor=t.ArcCurve,t.LineCurve3=t.Curve.create(function(e,n){this.v1=e,this.v2=n},function(e){var n=new t.Vector3;return n.subVectors(this.v2,this.v1),n.multiplyScalar(e),n.add(this.v1),n}),t.QuadraticBezierCurve3=t.Curve.create(function(e,n,r){this.v0=e,this.v1=n,this.v2=r},function(e){var n=t.ShapeUtils.b2;return new t.Vector3(n(e,this.v0.x,this.v1.x,this.v2.x),n(e,this.v0.y,this.v1.y,this.v2.y),n(e,this.v0.z,this.v1.z,this.v2.z))}),t.CubicBezierCurve3=t.Curve.create(function(e,n,r,a){this.v0=e,this.v1=n,this.v2=r,this.v3=a},function(e){var n=t.ShapeUtils.b3;return new t.Vector3(n(e,this.v0.x,this.v1.x,this.v2.x,this.v3.x),n(e,this.v0.y,this.v1.y,this.v2.y,this.v3.y),n(e,this.v0.z,this.v1.z,this.v2.z,this.v3.z))}),t.SplineCurve3=t.Curve.create(function(e){console.warn("THREE.SplineCurve3 will be deprecated. Please use THREE.CatmullRomCurve3"),this.points=e??[]},function(e){var n=this.points,r=(n.length-1)*e,a=Math.floor(r),s=r-a,o=n[a==0?a:a-1],l=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2],h=t.CurveUtils.interpolate;return new t.Vector3(h(o.x,l.x,c.x,u.x,s),h(o.y,l.y,c.y,u.y,s),h(o.z,l.z,c.z,u.z,s))}),t.CatmullRomCurve3=function(){var e=new t.Vector3,n=new s,r=new s,a=new s;function s(){}return s.prototype.init=function(o,l,c,u){this.c0=o,this.c1=c,this.c2=-3*o+3*l-2*c-u,this.c3=2*o-2*l+c+u},s.prototype.initNonuniformCatmullRom=function(o,l,c,u,h,d,g){var m=(l-o)/h-(c-o)/(h+d)+(c-l)/d,p=(c-l)/d-(u-l)/(d+g)+(u-c)/g;m*=d,p*=d,this.init(l,c,m,p)},s.prototype.initCatmullRom=function(o,l,c,u,h){this.init(l,c,h*(c-o),h*(u-l))},s.prototype.calc=function(o){var l=o*o,c=l*o;return this.c0+this.c1*o+this.c2*l+this.c3*c},t.Curve.create(function(o){this.points=o||[],this.closed=!1},function(o){var l=this.points,c,u,h,d;d=l.length,d<2&&console.log("duh, you need at least 2 points"),c=(d-(this.closed?0:1))*o,u=Math.floor(c),h=c-u,this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/l.length)+1)*l.length:h===0&&u===d-1&&(u=d-2,h=1);var g,m,p,v;if(this.closed||u>0?g=l[(u-1)%d]:(e.subVectors(l[0],l[1]).add(l[0]),g=e),m=l[u%d],p=l[(u+1)%d],this.closed||u+2<d?v=l[(u+2)%d]:(e.subVectors(l[d-1],l[d-2]).add(l[d-1]),v=e),this.type===void 0||this.type==="centripetal"||this.type==="chordal"){var x=this.type==="chordal"?.5:.25,_=Math.pow(g.distanceToSquared(m),x),b=Math.pow(m.distanceToSquared(p),x),y=Math.pow(p.distanceToSquared(v),x);b<1e-4&&(b=1),_<1e-4&&(_=b),y<1e-4&&(y=b),n.initNonuniformCatmullRom(g.x,m.x,p.x,v.x,_,b,y),r.initNonuniformCatmullRom(g.y,m.y,p.y,v.y,_,b,y),a.initNonuniformCatmullRom(g.z,m.z,p.z,v.z,_,b,y)}else if(this.type==="catmullrom"){var w=this.tension!==void 0?this.tension:.5;n.initCatmullRom(g.x,m.x,p.x,v.x,w),r.initCatmullRom(g.y,m.y,p.y,v.y,w),a.initCatmullRom(g.z,m.z,p.z,v.z,w)}var E=new t.Vector3(n.calc(h),r.calc(h),a.calc(h));return E})}(),t.ClosedSplineCurve3=function(e){console.warn("THREE.ClosedSplineCurve3 has been deprecated. Please use THREE.CatmullRomCurve3."),t.CatmullRomCurve3.call(this,e),this.type="catmullrom",this.closed=!0},t.ClosedSplineCurve3.prototype=Object.create(t.CatmullRomCurve3.prototype),t.BoxGeometry=function(e,n,r,a,s,o){t.Geometry.call(this),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:s,depthSegments:o},this.fromBufferGeometry(new t.BoxBufferGeometry(e,n,r,a,s,o)),this.mergeVertices()},t.BoxGeometry.prototype=Object.create(t.Geometry.prototype),t.BoxGeometry.prototype.constructor=t.BoxGeometry,t.CubeGeometry=t.BoxGeometry,t.BoxBufferGeometry=function(e,n,r,a,s,o){t.BufferGeometry.call(this),this.type="BoxBufferGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:s,depthSegments:o};var l=this;a=Math.floor(a)||1,s=Math.floor(s)||1,o=Math.floor(o)||1;var c=y(a,s,o),u=w(a,s,o),h=new(u>65535?Uint32Array:Uint16Array)(u),d=new Float32Array(c*3),g=new Float32Array(c*3),m=new Float32Array(c*2),p=0,v=0,x=0,_=0,b=0;E("z","y","x",-1,-1,r,n,e,o,s,0),E("z","y","x",1,-1,r,n,-e,o,s,1),E("x","z","y",1,1,e,r,n,a,o,2),E("x","z","y",1,-1,e,r,-n,a,o,3),E("x","y","z",1,-1,e,n,r,a,s,4),E("x","y","z",-1,-1,e,n,-r,a,s,5),this.setIndex(new t.BufferAttribute(h,1)),this.addAttribute("position",new t.BufferAttribute(d,3)),this.addAttribute("normal",new t.BufferAttribute(g,3)),this.addAttribute("uv",new t.BufferAttribute(m,2));function y(M,A,L){var I=0;return I+=(M+1)*(A+1)*2,I+=(M+1)*(L+1)*2,I+=(L+1)*(A+1)*2,I}function w(M,A,L){var I=0;return I+=M*A*2,I+=M*L*2,I+=L*A*2,I*6}function E(M,A,L,I,N,P,U,k,V,j,R){for(var q=P/V,X=U/j,H=P/2,Y=U/2,K=k/2,O=V+1,B=j+1,F=0,Q=0,ee=new t.Vector3,$=0;$<B;$++)for(var ie=$*X-Y,ge=0;ge<O;ge++){var _e=ge*q-H;ee[M]=_e*I,ee[A]=ie*N,ee[L]=K,d[p]=ee.x,d[p+1]=ee.y,d[p+2]=ee.z,ee[M]=0,ee[A]=0,ee[L]=k>0?1:-1,g[p]=ee.x,g[p+1]=ee.y,g[p+2]=ee.z,m[v]=ge/V,m[v+1]=1-$/j,p+=3,v+=2,F+=1}for($=0;$<j;$++)for(ge=0;ge<V;ge++){var C=_+ge+O*$,He=_+ge+O*($+1),qe=_+(ge+1)+O*($+1),Ie=_+(ge+1)+O*$;h[x]=C,h[x+1]=He,h[x+2]=Ie,h[x+3]=He,h[x+4]=qe,h[x+5]=Ie,x+=6,Q+=6}l.addGroup(b,Q,R),b+=Q,_+=F}},t.BoxBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.BoxBufferGeometry.prototype.constructor=t.BoxBufferGeometry,t.CircleGeometry=function(e,n,r,a){t.Geometry.call(this),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:r,thetaLength:a},this.fromBufferGeometry(new t.CircleBufferGeometry(e,n,r,a))},t.CircleGeometry.prototype=Object.create(t.Geometry.prototype),t.CircleGeometry.prototype.constructor=t.CircleGeometry,t.CircleBufferGeometry=function(e,n,r,a){t.BufferGeometry.call(this),this.type="CircleBufferGeometry",this.parameters={radius:e,segments:n,thetaStart:r,thetaLength:a},e=e||50,n=n!==void 0?Math.max(3,n):8,r=r!==void 0?r:0,a=a!==void 0?a:Math.PI*2;var s=n+2,o=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*2);l[2]=1,c[0]=.5,c[1]=.5;for(var u=0,h=3,d=2;u<=n;u++,h+=3,d+=2){var g=r+u/n*a;o[h]=e*Math.cos(g),o[h+1]=e*Math.sin(g),l[h+2]=1,c[d]=(o[h]/e+1)/2,c[d+1]=(o[h+1]/e+1)/2}for(var m=[],h=1;h<=n;h++)m.push(h,h+1,0);this.setIndex(new t.BufferAttribute(new Uint16Array(m),1)),this.addAttribute("position",new t.BufferAttribute(o,3)),this.addAttribute("normal",new t.BufferAttribute(l,3)),this.addAttribute("uv",new t.BufferAttribute(c,2)),this.boundingSphere=new t.Sphere(new t.Vector3,e)},t.CircleBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.CircleBufferGeometry.prototype.constructor=t.CircleBufferGeometry,t.CylinderBufferGeometry=function(e,n,r,a,s,o,l,c){t.BufferGeometry.call(this),this.type="CylinderBufferGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};var u=this;e=e!==void 0?e:20,n=n!==void 0?n:20,r=r!==void 0?r:100,a=Math.floor(a)||8,s=Math.floor(s)||1,o=o!==void 0?o:!1,l=l!==void 0?l:0,c=c!==void 0?c:2*Math.PI;var h=0;o===!1&&(e>0&&h++,n>0&&h++);var d=M(),g=A(),m=new t.BufferAttribute(new(g>65535?Uint32Array:Uint16Array)(g),1),p=new t.BufferAttribute(new Float32Array(d*3),3),v=new t.BufferAttribute(new Float32Array(d*3),3),x=new t.BufferAttribute(new Float32Array(d*2),2),_=0,b=0,y=[],w=r/2,E=0;L(),o===!1&&(e>0&&I(!0),n>0&&I(!1)),this.setIndex(m),this.addAttribute("position",p),this.addAttribute("normal",v),this.addAttribute("uv",x);function M(){var N=(a+1)*(s+1);return o===!1&&(N+=(a+1)*h+a*h),N}function A(){var N=a*s*2*3;return o===!1&&(N+=a*h*3),N}function L(){var N,P,U=new t.Vector3,k=new t.Vector3,V=0,j=(n-e)/r;for(P=0;P<=s;P++){var R=[],q=P/s,X=q*(n-e)+e;for(N=0;N<=a;N++){var H=N/a;k.x=X*Math.sin(H*c+l),k.y=-q*r+w,k.z=X*Math.cos(H*c+l),p.setXYZ(_,k.x,k.y,k.z),U.copy(k),(e===0&&P===0||n===0&&P===s)&&(U.x=Math.sin(H*c+l),U.z=Math.cos(H*c+l)),U.setY(Math.sqrt(U.x*U.x+U.z*U.z)*j).normalize(),v.setXYZ(_,U.x,U.y,U.z),x.setXY(_,H,1-q),R.push(_),_++}y.push(R)}for(N=0;N<a;N++)for(P=0;P<s;P++){var Y=y[P][N],K=y[P+1][N],O=y[P+1][N+1],B=y[P][N+1];m.setX(b,Y),b++,m.setX(b,K),b++,m.setX(b,B),b++,m.setX(b,K),b++,m.setX(b,O),b++,m.setX(b,B),b++,V+=6}u.addGroup(E,V,0),E+=V}function I(N){var P,U,k,V=new t.Vector2,j=new t.Vector3,R=0,q=N===!0?e:n,X=N===!0?1:-1;for(U=_,P=1;P<=a;P++)p.setXYZ(_,0,w*X,0),v.setXYZ(_,0,X,0),V.x=.5,V.y=.5,x.setXY(_,V.x,V.y),_++;for(k=_,P=0;P<=a;P++){var H=P/a,Y=H*c+l,K=Math.cos(Y),O=Math.sin(Y);j.x=q*O,j.y=w*X,j.z=q*K,p.setXYZ(_,j.x,j.y,j.z),v.setXYZ(_,0,X,0),V.x=K*.5+.5,V.y=O*.5*X+.5,x.setXY(_,V.x,V.y),_++}for(P=0;P<a;P++){var B=U+P,F=k+P;N===!0?(m.setX(b,F),b++,m.setX(b,F+1),b++,m.setX(b,B),b++):(m.setX(b,F+1),b++,m.setX(b,F),b++,m.setX(b,B),b++),R+=3}u.addGroup(E,R,N===!0?1:2),E+=R}},t.CylinderBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.CylinderBufferGeometry.prototype.constructor=t.CylinderBufferGeometry,t.CylinderGeometry=function(e,n,r,a,s,o,l,c){t.Geometry.call(this),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c},this.fromBufferGeometry(new t.CylinderBufferGeometry(e,n,r,a,s,o,l,c)),this.mergeVertices()},t.CylinderGeometry.prototype=Object.create(t.Geometry.prototype),t.CylinderGeometry.prototype.constructor=t.CylinderGeometry,t.ConeBufferGeometry=function(e,n,r,a,s,o,l){t.CylinderBufferGeometry.call(this,0,e,n,r,a,s,o,l),this.type="ConeBufferGeometry",this.parameters={radius:e,height:n,radialSegments:r,heightSegments:a,thetaStart:o,thetaLength:l}},t.ConeBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.ConeBufferGeometry.prototype.constructor=t.ConeBufferGeometry,t.ConeGeometry=function(e,n,r,a,s,o,l){t.CylinderGeometry.call(this,0,e,n,r,a,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l}},t.ConeGeometry.prototype=Object.create(t.CylinderGeometry.prototype),t.ConeGeometry.prototype.constructor=t.ConeGeometry,t.EdgesGeometry=function(e,n){t.BufferGeometry.call(this),n=n!==void 0?n:1;var r=Math.cos(t.Math.DEG2RAD*n),a=[0,0],s={};function o(y,w){return y-w}var l=["a","b","c"],c;e instanceof t.BufferGeometry?(c=new t.Geometry,c.fromBufferGeometry(e)):c=e.clone(),c.mergeVertices(),c.computeFaceNormals();for(var u=c.vertices,h=c.faces,d=0,g=h.length;d<g;d++)for(var m=h[d],p=0;p<3;p++){a[0]=m[l[p]],a[1]=m[l[(p+1)%3]],a.sort(o);var v=a.toString();s[v]===void 0?s[v]={vert1:a[0],vert2:a[1],face1:d,face2:void 0}:s[v].face2=d}var x=[];for(var v in s){var _=s[v];if(_.face2===void 0||h[_.face1].normal.dot(h[_.face2].normal)<=r){var b=u[_.vert1];x.push(b.x),x.push(b.y),x.push(b.z),b=u[_.vert2],x.push(b.x),x.push(b.y),x.push(b.z)}}this.addAttribute("position",new t.BufferAttribute(new Float32Array(x),3))},t.EdgesGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.EdgesGeometry.prototype.constructor=t.EdgesGeometry,t.ExtrudeGeometry=function(e,n){if(typeof e>"u"){e=[];return}t.Geometry.call(this),this.type="ExtrudeGeometry",e=Array.isArray(e)?e:[e],this.addShapeList(e,n),this.computeFaceNormals()},t.ExtrudeGeometry.prototype=Object.create(t.Geometry.prototype),t.ExtrudeGeometry.prototype.constructor=t.ExtrudeGeometry,t.ExtrudeGeometry.prototype.addShapeList=function(e,n){for(var r=e.length,a=0;a<r;a++){var s=e[a];this.addShape(s,n)}},t.ExtrudeGeometry.prototype.addShape=function(e,n){var r=n.amount!==void 0?n.amount:100,a=n.bevelThickness!==void 0?n.bevelThickness:6,s=n.bevelSize!==void 0?n.bevelSize:a-2,o=n.bevelSegments!==void 0?n.bevelSegments:3,l=n.bevelEnabled!==void 0?n.bevelEnabled:!0,c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,h=n.extrudePath,d,g=!1,m=n.UVGenerator!==void 0?n.UVGenerator:t.ExtrudeGeometry.WorldUVGenerator,p,v,x,_;h&&(d=h.getSpacedPoints(u),g=!0,l=!1,p=n.frames!==void 0?n.frames:new t.TubeGeometry.FrenetFrames(h,u,!1),v=new t.Vector3,x=new t.Vector3,_=new t.Vector3),l||(o=0,a=0,s=0);var b,y,w,E=this,M=this.vertices.length,A=e.extractPoints(c),L=A.shape,I=A.holes,N=!t.ShapeUtils.isClockWise(L);if(N){for(L=L.reverse(),y=0,w=I.length;y<w;y++)b=I[y],t.ShapeUtils.isClockWise(b)&&(I[y]=b.reverse());N=!1}var P=t.ShapeUtils.triangulateShape(L,I),U=L;for(y=0,w=I.length;y<w;y++)b=I[y],L=L.concat(b);function k(ze,Ge,z){return Ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ge.clone().multiplyScalar(z).add(ze)}var V,j,R,q,X,H=L.length,Y,K=P.length;function O(ze,Ge,z){var D,le,ve=1,me=ze.x-Ge.x,ye=ze.y-Ge.y,De=z.x-ze.x,W=z.y-ze.y,te=me*me+ye*ye,Ae=me*W-ye*De;if(Math.abs(Ae)>Number.EPSILON){var Le=Math.sqrt(te),Ee=Math.sqrt(De*De+W*W),Ue=Ge.x-ye/Le,Fe=Ge.y+me/Le,Ye=z.x-W/Ee,$e=z.y+De/Ee,at=((Ye-Ue)*W-($e-Fe)*De)/(me*W-ye*De);D=Ue+me*at-ze.x,le=Fe+ye*at-ze.y;var J=D*D+le*le;if(J<=2)return new t.Vector2(D,le);ve=Math.sqrt(J/2)}else{var ue=!1;me>Number.EPSILON?De>Number.EPSILON&&(ue=!0):me<-Number.EPSILON?De<-Number.EPSILON&&(ue=!0):Math.sign(ye)===Math.sign(W)&&(ue=!0),ue?(D=-ye,le=me,ve=Math.sqrt(te)):(D=me,le=ye,ve=Math.sqrt(te/2))}return new t.Vector2(D/ve,le/ve)}for(var B=[],F=0,Q=U.length,ee=Q-1,$=F+1;F<Q;F++,ee++,$++)ee===Q&&(ee=0),$===Q&&($=0),B[F]=O(U[F],U[ee],U[$]);var ie=[],ge,_e=B.concat();for(y=0,w=I.length;y<w;y++){for(b=I[y],ge=[],F=0,Q=b.length,ee=Q-1,$=F+1;F<Q;F++,ee++,$++)ee===Q&&(ee=0),$===Q&&($=0),ge[F]=O(b[F],b[ee],b[$]);ie.push(ge),_e=_e.concat(ge)}for(V=0;V<o;V++){for(R=V/o,q=a*(1-R),j=s*Math.sin(R*Math.PI/2),F=0,Q=U.length;F<Q;F++)X=k(U[F],B[F],j),We(X.x,X.y,-q);for(y=0,w=I.length;y<w;y++)for(b=I[y],ge=ie[y],F=0,Q=b.length;F<Q;F++)X=k(b[F],ge[F],j),We(X.x,X.y,-q)}for(j=s,F=0;F<H;F++)X=l?k(L[F],_e[F],j):L[F],g?(x.copy(p.normals[0]).multiplyScalar(X.x),v.copy(p.binormals[0]).multiplyScalar(X.y),_.copy(d[0]).add(x).add(v),We(_.x,_.y,_.z)):We(X.x,X.y,0);var C;for(C=1;C<=u;C++)for(F=0;F<H;F++)X=l?k(L[F],_e[F],j):L[F],g?(x.copy(p.normals[C]).multiplyScalar(X.x),v.copy(p.binormals[C]).multiplyScalar(X.y),_.copy(d[C]).add(x).add(v),We(_.x,_.y,_.z)):We(X.x,X.y,r/u*C);for(V=o-1;V>=0;V--){for(R=V/o,q=a*(1-R),j=s*Math.sin(R*Math.PI/2),F=0,Q=U.length;F<Q;F++)X=k(U[F],B[F],j),We(X.x,X.y,r+q);for(y=0,w=I.length;y<w;y++)for(b=I[y],ge=ie[y],F=0,Q=b.length;F<Q;F++)X=k(b[F],ge[F],j),g?We(X.x,X.y+d[u-1].y,d[u-1].x+q):We(X.x,X.y,r+q)}He(),qe();function He(){if(l){var ze=0,Ge=H*ze;for(F=0;F<K;F++)Y=P[F],pe(Y[2]+Ge,Y[1]+Ge,Y[0]+Ge);for(ze=u+o*2,Ge=H*ze,F=0;F<K;F++)Y=P[F],pe(Y[0]+Ge,Y[1]+Ge,Y[2]+Ge)}else{for(F=0;F<K;F++)Y=P[F],pe(Y[2],Y[1],Y[0]);for(F=0;F<K;F++)Y=P[F],pe(Y[0]+H*u,Y[1]+H*u,Y[2]+H*u)}}function qe(){var ze=0;for(Ie(U,ze),ze+=U.length,y=0,w=I.length;y<w;y++)b=I[y],Ie(b,ze),ze+=b.length}function Ie(ze,Ge){var z,D;for(F=ze.length;--F>=0;){z=F,D=F-1,D<0&&(D=ze.length-1);var le=0,ve=u+o*2;for(le=0;le<ve;le++){var me=H*le,ye=H*(le+1),De=Ge+z+me,W=Ge+D+me,te=Ge+D+ye,Ae=Ge+z+ye;Pe(De,W,te,Ae)}}}function We(ze,Ge,z){E.vertices.push(new t.Vector3(ze,Ge,z))}function pe(ze,Ge,z){ze+=M,Ge+=M,z+=M,E.faces.push(new t.Face3(ze,Ge,z,null,null,0));var D=m.generateTopUV(E,ze,Ge,z);E.faceVertexUvs[0].push(D)}function Pe(ze,Ge,z,D,le,ve,me,ye,De){ze+=M,Ge+=M,z+=M,D+=M,E.faces.push(new t.Face3(ze,Ge,D,null,null,1)),E.faces.push(new t.Face3(Ge,z,D,null,null,1));var W=m.generateSideWallUV(E,ze,Ge,z,D);E.faceVertexUvs[0].push([W[0],W[1],W[3]]),E.faceVertexUvs[0].push([W[1],W[2],W[3]])}},t.ExtrudeGeometry.WorldUVGenerator={generateTopUV:function(e,n,r,a){var s=e.vertices,o=s[n],l=s[r],c=s[a];return[new t.Vector2(o.x,o.y),new t.Vector2(l.x,l.y),new t.Vector2(c.x,c.y)]},generateSideWallUV:function(e,n,r,a,s){var o=e.vertices,l=o[n],c=o[r],u=o[a],h=o[s];return Math.abs(l.y-c.y)<.01?[new t.Vector2(l.x,1-l.z),new t.Vector2(c.x,1-c.z),new t.Vector2(u.x,1-u.z),new t.Vector2(h.x,1-h.z)]:[new t.Vector2(l.y,1-l.z),new t.Vector2(c.y,1-c.z),new t.Vector2(u.y,1-u.z),new t.Vector2(h.y,1-h.z)]}},t.ShapeGeometry=function(e,n){t.Geometry.call(this),this.type="ShapeGeometry",Array.isArray(e)===!1&&(e=[e]),this.addShapeList(e,n),this.computeFaceNormals()},t.ShapeGeometry.prototype=Object.create(t.Geometry.prototype),t.ShapeGeometry.prototype.constructor=t.ShapeGeometry,t.ShapeGeometry.prototype.addShapeList=function(e,n){for(var r=0,a=e.length;r<a;r++)this.addShape(e[r],n);return this},t.ShapeGeometry.prototype.addShape=function(e,n){n===void 0&&(n={});var r=n.curveSegments!==void 0?n.curveSegments:12,a=n.material,s=n.UVGenerator===void 0?t.ExtrudeGeometry.WorldUVGenerator:n.UVGenerator,o,l,c,u=this.vertices.length,h=e.extractPoints(r),d=h.shape,g=h.holes,m=!t.ShapeUtils.isClockWise(d);if(m){for(d=d.reverse(),o=0,l=g.length;o<l;o++)c=g[o],t.ShapeUtils.isClockWise(c)&&(g[o]=c.reverse());m=!1}var p=t.ShapeUtils.triangulateShape(d,g);for(o=0,l=g.length;o<l;o++)c=g[o],d=d.concat(c);var v,x=d.length,_,b=p.length;for(o=0;o<x;o++)v=d[o],this.vertices.push(new t.Vector3(v.x,v.y,0));for(o=0;o<b;o++){_=p[o];var y=_[0]+u,w=_[1]+u,E=_[2]+u;this.faces.push(new t.Face3(y,w,E,null,null,a)),this.faceVertexUvs[0].push(s.generateTopUV(this,y,w,E))}},t.LatheBufferGeometry=function(e,n,r,a){t.BufferGeometry.call(this),this.type="LatheBufferGeometry",this.parameters={points:e,segments:n,phiStart:r,phiLength:a},n=Math.floor(n)||12,r=r||0,a=a||Math.PI*2,a=t.Math.clamp(a,0,Math.PI*2);var s=(n+1)*e.length,o=n*e.length*2*3,l=new t.BufferAttribute(new(o>65535?Uint32Array:Uint16Array)(o),1),c=new t.BufferAttribute(new Float32Array(s*3),3),u=new t.BufferAttribute(new Float32Array(s*2),2),h=0,d=0,g;1/(e.length-1);var m=1/n,p=new t.Vector3,v=new t.Vector2,x,_;for(x=0;x<=n;x++){var b=r+x*m*a,y=Math.sin(b),w=Math.cos(b);for(_=0;_<=e.length-1;_++)p.x=e[_].x*y,p.y=e[_].y,p.z=e[_].x*w,c.setXYZ(h,p.x,p.y,p.z),v.x=x/n,v.y=_/(e.length-1),u.setXY(h,v.x,v.y),h++}for(x=0;x<n;x++)for(_=0;_<e.length-1;_++){g=_+x*e.length;var E=g,M=g+e.length,A=g+e.length+1,L=g+1;l.setX(d,E),d++,l.setX(d,M),d++,l.setX(d,L),d++,l.setX(d,M),d++,l.setX(d,A),d++,l.setX(d,L),d++}if(this.setIndex(l),this.addAttribute("position",c),this.addAttribute("uv",u),this.computeVertexNormals(),a===Math.PI*2){var I=this.attributes.normal.array,N=new t.Vector3,P=new t.Vector3,U=new t.Vector3;for(g=n*e.length*3,x=0,_=0;x<e.length;x++,_+=3)N.x=I[_+0],N.y=I[_+1],N.z=I[_+2],P.x=I[g+_+0],P.y=I[g+_+1],P.z=I[g+_+2],U.addVectors(N,P).normalize(),I[_+0]=I[g+_+0]=U.x,I[_+1]=I[g+_+1]=U.y,I[_+2]=I[g+_+2]=U.z}},t.LatheBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.LatheBufferGeometry.prototype.constructor=t.LatheBufferGeometry,t.LatheGeometry=function(e,n,r,a){t.Geometry.call(this),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:r,phiLength:a},this.fromBufferGeometry(new t.LatheBufferGeometry(e,n,r,a)),this.mergeVertices()},t.LatheGeometry.prototype=Object.create(t.Geometry.prototype),t.LatheGeometry.prototype.constructor=t.LatheGeometry,t.PlaneGeometry=function(e,n,r,a){t.Geometry.call(this),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a},this.fromBufferGeometry(new t.PlaneBufferGeometry(e,n,r,a))},t.PlaneGeometry.prototype=Object.create(t.Geometry.prototype),t.PlaneGeometry.prototype.constructor=t.PlaneGeometry,t.PlaneBufferGeometry=function(e,n,r,a){t.BufferGeometry.call(this),this.type="PlaneBufferGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};for(var s=e/2,o=n/2,l=Math.floor(r)||1,c=Math.floor(a)||1,u=l+1,h=c+1,d=e/l,g=n/c,m=new Float32Array(u*h*3),p=new Float32Array(u*h*3),v=new Float32Array(u*h*2),x=0,_=0,b=0;b<h;b++)for(var y=b*g-o,w=0;w<u;w++){var E=w*d-s;m[x]=E,m[x+1]=-y,p[x+2]=1,v[_]=w/l,v[_+1]=1-b/c,x+=3,_+=2}x=0;for(var M=new(m.length/3>65535?Uint32Array:Uint16Array)(l*c*6),b=0;b<c;b++)for(var w=0;w<l;w++){var A=w+u*b,L=w+u*(b+1),I=w+1+u*(b+1),N=w+1+u*b;M[x]=A,M[x+1]=L,M[x+2]=N,M[x+3]=L,M[x+4]=I,M[x+5]=N,x+=6}this.setIndex(new t.BufferAttribute(M,1)),this.addAttribute("position",new t.BufferAttribute(m,3)),this.addAttribute("normal",new t.BufferAttribute(p,3)),this.addAttribute("uv",new t.BufferAttribute(v,2))},t.PlaneBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.PlaneBufferGeometry.prototype.constructor=t.PlaneBufferGeometry,t.RingBufferGeometry=function(e,n,r,a,s,o){t.BufferGeometry.call(this),this.type="RingBufferGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:o},e=e||20,n=n||50,s=s!==void 0?s:0,o=o!==void 0?o:Math.PI*2,r=r!==void 0?Math.max(3,r):8,a=a!==void 0?Math.max(1,a):1;var l=(r+1)*(a+1),c=r*a*2*3,u=new t.BufferAttribute(new(c>65535?Uint32Array:Uint16Array)(c),1),h=new t.BufferAttribute(new Float32Array(l*3),3),d=new t.BufferAttribute(new Float32Array(l*3),3),g=new t.BufferAttribute(new Float32Array(l*2),2),m=0,p=0,v,x=e,_=(n-e)/a,b=new t.Vector3,y=new t.Vector2,w,E;for(w=0;w<=a;w++){for(E=0;E<=r;E++)v=s+E/r*o,b.x=x*Math.cos(v),b.y=x*Math.sin(v),h.setXYZ(m,b.x,b.y,b.z),d.setXYZ(m,0,0,1),y.x=(b.x/n+1)/2,y.y=(b.y/n+1)/2,g.setXY(m,y.x,y.y),m++;x+=_}for(w=0;w<a;w++){var M=w*(r+1);for(E=0;E<r;E++){v=E+M;var A=v,L=v+r+1,I=v+r+2,N=v+1;u.setX(p,A),p++,u.setX(p,L),p++,u.setX(p,I),p++,u.setX(p,A),p++,u.setX(p,I),p++,u.setX(p,N),p++}}this.setIndex(u),this.addAttribute("position",h),this.addAttribute("normal",d),this.addAttribute("uv",g)},t.RingBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.RingBufferGeometry.prototype.constructor=t.RingBufferGeometry,t.RingGeometry=function(e,n,r,a,s,o){t.Geometry.call(this),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:a,thetaStart:s,thetaLength:o},this.fromBufferGeometry(new t.RingBufferGeometry(e,n,r,a,s,o))},t.RingGeometry.prototype=Object.create(t.Geometry.prototype),t.RingGeometry.prototype.constructor=t.RingGeometry,t.SphereGeometry=function(e,n,r,a,s,o,l){t.Geometry.call(this),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:a,phiLength:s,thetaStart:o,thetaLength:l},this.fromBufferGeometry(new t.SphereBufferGeometry(e,n,r,a,s,o,l))},t.SphereGeometry.prototype=Object.create(t.Geometry.prototype),t.SphereGeometry.prototype.constructor=t.SphereGeometry,t.SphereBufferGeometry=function(e,n,r,a,s,o,l){t.BufferGeometry.call(this),this.type="SphereBufferGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:a,phiLength:s,thetaStart:o,thetaLength:l},e=e||50,n=Math.max(3,Math.floor(n)||8),r=Math.max(2,Math.floor(r)||6),a=a!==void 0?a:0,s=s!==void 0?s:Math.PI*2,o=o!==void 0?o:0,l=l!==void 0?l:Math.PI;for(var c=o+l,u=(n+1)*(r+1),h=new t.BufferAttribute(new Float32Array(u*3),3),d=new t.BufferAttribute(new Float32Array(u*3),3),g=new t.BufferAttribute(new Float32Array(u*2),2),m=0,p=[],v=new t.Vector3,x=0;x<=r;x++){for(var _=[],b=x/r,y=0;y<=n;y++){var w=y/n,E=-e*Math.cos(a+w*s)*Math.sin(o+b*l),M=e*Math.cos(o+b*l),A=e*Math.sin(a+w*s)*Math.sin(o+b*l);v.set(E,M,A).normalize(),h.setXYZ(m,E,M,A),d.setXYZ(m,v.x,v.y,v.z),g.setXY(m,w,1-b),_.push(m),m++}p.push(_)}for(var L=[],x=0;x<r;x++)for(var y=0;y<n;y++){var I=p[x][y+1],N=p[x][y],P=p[x+1][y],U=p[x+1][y+1];(x!==0||o>0)&&L.push(I,N,U),(x!==r-1||c<Math.PI)&&L.push(N,P,U)}this.setIndex(new(h.count>65535?t.Uint32Attribute:t.Uint16Attribute)(L,1)),this.addAttribute("position",h),this.addAttribute("normal",d),this.addAttribute("uv",g),this.boundingSphere=new t.Sphere(new t.Vector3,e)},t.SphereBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.SphereBufferGeometry.prototype.constructor=t.SphereBufferGeometry,t.TextGeometry=function(e,n){n=n||{};var r=n.font;if(!(r instanceof t.Font))return console.error("THREE.TextGeometry: font parameter is not an instance of THREE.Font."),new t.Geometry;var a=r.generateShapes(e,n.size,n.curveSegments);n.amount=n.height!==void 0?n.height:50,n.bevelThickness===void 0&&(n.bevelThickness=10),n.bevelSize===void 0&&(n.bevelSize=8),n.bevelEnabled===void 0&&(n.bevelEnabled=!1),t.ExtrudeGeometry.call(this,a,n),this.type="TextGeometry"},t.TextGeometry.prototype=Object.create(t.ExtrudeGeometry.prototype),t.TextGeometry.prototype.constructor=t.TextGeometry,t.TorusBufferGeometry=function(e,n,r,a,s){t.BufferGeometry.call(this),this.type="TorusBufferGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:a,arc:s},e=e||100,n=n||40,r=Math.floor(r)||8,a=Math.floor(a)||6,s=s||Math.PI*2;var o=(r+1)*(a+1),l=r*a*2*3,c=new(l>65535?Uint32Array:Uint16Array)(l),u=new Float32Array(o*3),h=new Float32Array(o*3),d=new Float32Array(o*2),g=0,m=0,p=0,v=new t.Vector3,x=new t.Vector3,_=new t.Vector3,b,y;for(b=0;b<=r;b++)for(y=0;y<=a;y++){var w=y/a*s,E=b/r*Math.PI*2;x.x=(e+n*Math.cos(E))*Math.cos(w),x.y=(e+n*Math.cos(E))*Math.sin(w),x.z=n*Math.sin(E),u[g]=x.x,u[g+1]=x.y,u[g+2]=x.z,v.x=e*Math.cos(w),v.y=e*Math.sin(w),_.subVectors(x,v).normalize(),h[g]=_.x,h[g+1]=_.y,h[g+2]=_.z,d[m]=y/a,d[m+1]=b/r,g+=3,m+=2}for(b=1;b<=r;b++)for(y=1;y<=a;y++){var M=(a+1)*b+y-1,A=(a+1)*(b-1)+y-1,L=(a+1)*(b-1)+y,I=(a+1)*b+y;c[p]=M,c[p+1]=A,c[p+2]=I,c[p+3]=A,c[p+4]=L,c[p+5]=I,p+=6}this.setIndex(new t.BufferAttribute(c,1)),this.addAttribute("position",new t.BufferAttribute(u,3)),this.addAttribute("normal",new t.BufferAttribute(h,3)),this.addAttribute("uv",new t.BufferAttribute(d,2))},t.TorusBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.TorusBufferGeometry.prototype.constructor=t.TorusBufferGeometry,t.TorusGeometry=function(e,n,r,a,s){t.Geometry.call(this),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:a,arc:s},this.fromBufferGeometry(new t.TorusBufferGeometry(e,n,r,a,s))},t.TorusGeometry.prototype=Object.create(t.Geometry.prototype),t.TorusGeometry.prototype.constructor=t.TorusGeometry,t.TorusKnotBufferGeometry=function(e,n,r,a,s,o){t.BufferGeometry.call(this),this.type="TorusKnotBufferGeometry",this.parameters={radius:e,tube:n,tubularSegments:r,radialSegments:a,p:s,q:o},e=e||100,n=n||40,r=Math.floor(r)||64,a=Math.floor(a)||8,s=s||2,o=o||3;var l=(a+1)*(r+1),c=a*r*2*3,u=new t.BufferAttribute(new(c>65535?Uint32Array:Uint16Array)(c),1),h=new t.BufferAttribute(new Float32Array(l*3),3),d=new t.BufferAttribute(new Float32Array(l*3),3),g=new t.BufferAttribute(new Float32Array(l*2),2),m,p,v=0,x=0,_=new t.Vector3,b=new t.Vector3,y=new t.Vector2,w=new t.Vector3,E=new t.Vector3,M=new t.Vector3,A=new t.Vector3,L=new t.Vector3;for(m=0;m<=r;++m){var I=m/r*s*Math.PI*2;for(q(I,s,o,e,w),q(I+.01,s,o,e,E),A.subVectors(E,w),L.addVectors(E,w),M.crossVectors(A,L),L.crossVectors(M,A),M.normalize(),L.normalize(),p=0;p<=a;++p){var N=p/a*Math.PI*2,P=-n*Math.cos(N),U=n*Math.sin(N);_.x=w.x+(P*L.x+U*M.x),_.y=w.y+(P*L.y+U*M.y),_.z=w.z+(P*L.z+U*M.z),h.setXYZ(v,_.x,_.y,_.z),b.subVectors(_,w).normalize(),d.setXYZ(v,b.x,b.y,b.z),y.x=m/r,y.y=p/a,g.setXY(v,y.x,y.y),v++}}for(p=1;p<=r;p++)for(m=1;m<=a;m++){var k=(a+1)*(p-1)+(m-1),V=(a+1)*p+(m-1),j=(a+1)*p+m,R=(a+1)*(p-1)+m;u.setX(x,k),x++,u.setX(x,V),x++,u.setX(x,R),x++,u.setX(x,V),x++,u.setX(x,j),x++,u.setX(x,R),x++}this.setIndex(u),this.addAttribute("position",h),this.addAttribute("normal",d),this.addAttribute("uv",g);function q(X,H,Y,K,O){var B=Math.cos(X),F=Math.sin(X),Q=Y/H*X,ee=Math.cos(Q);O.x=K*(2+ee)*.5*B,O.y=K*(2+ee)*F*.5,O.z=K*Math.sin(Q)*.5}},t.TorusKnotBufferGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.TorusKnotBufferGeometry.prototype.constructor=t.TorusKnotBufferGeometry,t.TorusKnotGeometry=function(e,n,r,a,s,o,l){t.Geometry.call(this),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:r,radialSegments:a,p:s,q:o},l!==void 0&&console.warn("THREE.TorusKnotGeometry: heightScale has been deprecated. Use .scale( x, y, z ) instead."),this.fromBufferGeometry(new t.TorusKnotBufferGeometry(e,n,r,a,s,o)),this.mergeVertices()},t.TorusKnotGeometry.prototype=Object.create(t.Geometry.prototype),t.TorusKnotGeometry.prototype.constructor=t.TorusKnotGeometry,t.TubeGeometry=function(e,n,r,a,s,o){t.Geometry.call(this),this.type="TubeGeometry",this.parameters={path:e,segments:n,radius:r,radialSegments:a,closed:s,taper:o},n=n||64,r=r||1,a=a||8,s=s||!1,o=o||t.TubeGeometry.NoTaper;var l=[],c=this,u,h,d=n+1,g,m,p,v,x,_,b=new t.Vector3,y,w,E,M,A,L,I,N,P,U,k,V,j=new t.TubeGeometry.FrenetFrames(e,n,s),R=j.tangents,q=j.normals,X=j.binormals;this.tangents=R,this.normals=q,this.binormals=X;function H(Y,K,O){return c.vertices.push(new t.Vector3(Y,K,O))-1}for(y=0;y<d;y++)for(l[y]=[],g=y/(d-1),_=e.getPointAt(g),R[y],u=q[y],h=X[y],p=r*o(g),w=0;w<a;w++)m=w/a*2*Math.PI,v=-p*Math.cos(m),x=p*Math.sin(m),b.copy(_),b.x+=v*u.x+x*h.x,b.y+=v*u.y+x*h.y,b.z+=v*u.z+x*h.z,l[y][w]=H(b.x,b.y,b.z);for(y=0;y<n;y++)for(w=0;w<a;w++)E=s?(y+1)%n:y+1,M=(w+1)%a,A=l[y][w],L=l[E][w],I=l[E][M],N=l[y][M],P=new t.Vector2(y/n,w/a),U=new t.Vector2((y+1)/n,w/a),k=new t.Vector2((y+1)/n,(w+1)/a),V=new t.Vector2(y/n,(w+1)/a),this.faces.push(new t.Face3(A,L,N)),this.faceVertexUvs[0].push([P,U,V]),this.faces.push(new t.Face3(L,I,N)),this.faceVertexUvs[0].push([U.clone(),k,V.clone()]);this.computeFaceNormals(),this.computeVertexNormals()},t.TubeGeometry.prototype=Object.create(t.Geometry.prototype),t.TubeGeometry.prototype.constructor=t.TubeGeometry,t.TubeGeometry.NoTaper=function(e){return 1},t.TubeGeometry.SinusoidalTaper=function(e){return Math.sin(Math.PI*e)},t.TubeGeometry.FrenetFrames=function(e,n,r){var a=new t.Vector3,s=[],o=[],l=[],c=new t.Vector3,u=new t.Matrix4,h=n+1,d,g,m,p,v,x,_;for(this.tangents=s,this.normals=o,this.binormals=l,x=0;x<h;x++)_=x/(h-1),s[x]=e.getTangentAt(_),s[x].normalize();b();function b(){o[0]=new t.Vector3,l[0]=new t.Vector3,g=Number.MAX_VALUE,m=Math.abs(s[0].x),p=Math.abs(s[0].y),v=Math.abs(s[0].z),m<=g&&(g=m,a.set(1,0,0)),p<=g&&(g=p,a.set(0,1,0)),v<=g&&a.set(0,0,1),c.crossVectors(s[0],a).normalize(),o[0].crossVectors(s[0],c),l[0].crossVectors(s[0],o[0])}for(x=1;x<h;x++)o[x]=o[x-1].clone(),l[x]=l[x-1].clone(),c.crossVectors(s[x-1],s[x]),c.length()>Number.EPSILON&&(c.normalize(),d=Math.acos(t.Math.clamp(s[x-1].dot(s[x]),-1,1)),o[x].applyMatrix4(u.makeRotationAxis(c,d))),l[x].crossVectors(s[x],o[x]);if(r)for(d=Math.acos(t.Math.clamp(o[0].dot(o[h-1]),-1,1)),d/=h-1,s[0].dot(c.crossVectors(o[0],o[h-1]))>0&&(d=-d),x=1;x<h;x++)o[x].applyMatrix4(u.makeRotationAxis(s[x],d*x)),l[x].crossVectors(s[x],o[x])},t.PolyhedronGeometry=function(e,n,r,a){t.Geometry.call(this),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:r,detail:a},r=r||1,a=a||0;for(var s=this,o=0,l=e.length;o<l;o+=3)E(new t.Vector3(e[o],e[o+1],e[o+2]));for(var c=this.vertices,u=[],o=0,h=0,l=n.length;o<l;o+=3,h++){var d=c[n[o]],g=c[n[o+1]],m=c[n[o+2]];u[h]=new t.Face3(d.index,g.index,m.index,[d.clone(),g.clone(),m.clone()],void 0,h)}for(var p=new t.Vector3,o=0,l=u.length;o<l;o++)A(u[o],a);for(var o=0,l=this.faceVertexUvs[0].length;o<l;o++){var v=this.faceVertexUvs[0][o],x=v[0].x,_=v[1].x,b=v[2].x,y=Math.max(x,_,b),w=Math.min(x,_,b);y>.9&&w<.1&&(x<.2&&(v[0].x+=1),_<.2&&(v[1].x+=1),b<.2&&(v[2].x+=1))}for(var o=0,l=this.vertices.length;o<l;o++)this.vertices[o].multiplyScalar(r);this.mergeVertices(),this.computeFaceNormals(),this.boundingSphere=new t.Sphere(new t.Vector3,r);function E(P){var U=P.normalize().clone();U.index=s.vertices.push(U)-1;var k=L(P)/2/Math.PI+.5,V=I(P)/Math.PI+.5;return U.uv=new t.Vector2(k,1-V),U}function M(P,U,k,V){var j=new t.Face3(P.index,U.index,k.index,[P.clone(),U.clone(),k.clone()],void 0,V);s.faces.push(j),p.copy(P).add(U).add(k).divideScalar(3);var R=L(p);s.faceVertexUvs[0].push([N(P.uv,P,R),N(U.uv,U,R),N(k.uv,k,R)])}function A(P,U){for(var k=Math.pow(2,U),V=E(s.vertices[P.a]),j=E(s.vertices[P.b]),R=E(s.vertices[P.c]),q=[],X=P.materialIndex,H=0;H<=k;H++){q[H]=[];for(var Y=E(V.clone().lerp(R,H/k)),K=E(j.clone().lerp(R,H/k)),O=k-H,B=0;B<=O;B++)B===0&&H===k?q[H][B]=Y:q[H][B]=E(Y.clone().lerp(K,B/O))}for(var H=0;H<k;H++)for(var B=0;B<2*(k-H)-1;B++){var F=Math.floor(B/2);B%2===0?M(q[H][F+1],q[H+1][F],q[H][F],X):M(q[H][F+1],q[H+1][F+1],q[H+1][F],X)}}function L(P){return Math.atan2(P.z,-P.x)}function I(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}function N(P,U,k){return k<0&&P.x===1&&(P=new t.Vector2(P.x-1,P.y)),U.x===0&&U.z===0&&(P=new t.Vector2(k/2/Math.PI+.5,P.y)),P.clone()}},t.PolyhedronGeometry.prototype=Object.create(t.Geometry.prototype),t.PolyhedronGeometry.prototype.constructor=t.PolyhedronGeometry,t.DodecahedronGeometry=function(e,n){var r=(1+Math.sqrt(5))/2,a=1/r,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];t.PolyhedronGeometry.call(this,s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}},t.DodecahedronGeometry.prototype=Object.create(t.PolyhedronGeometry.prototype),t.DodecahedronGeometry.prototype.constructor=t.DodecahedronGeometry,t.IcosahedronGeometry=function(e,n){var r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];t.PolyhedronGeometry.call(this,a,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}},t.IcosahedronGeometry.prototype=Object.create(t.PolyhedronGeometry.prototype),t.IcosahedronGeometry.prototype.constructor=t.IcosahedronGeometry,t.OctahedronGeometry=function(e,n){var r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];t.PolyhedronGeometry.call(this,r,a,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}},t.OctahedronGeometry.prototype=Object.create(t.PolyhedronGeometry.prototype),t.OctahedronGeometry.prototype.constructor=t.OctahedronGeometry,t.TetrahedronGeometry=function(e,n){var r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];t.PolyhedronGeometry.call(this,r,a,e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}},t.TetrahedronGeometry.prototype=Object.create(t.PolyhedronGeometry.prototype),t.TetrahedronGeometry.prototype.constructor=t.TetrahedronGeometry,t.ParametricGeometry=function(e,n,r){t.Geometry.call(this),this.type="ParametricGeometry",this.parameters={func:e,slices:n,stacks:r};var a=this.vertices,s=this.faces,o=this.faceVertexUvs[0],l,c,u,h,d,g=n+1;for(l=0;l<=r;l++)for(d=l/r,c=0;c<=n;c++)h=c/n,u=e(h,d),a.push(u);var m,p,v,x,_,b,y,w;for(l=0;l<r;l++)for(c=0;c<n;c++)m=l*g+c,p=l*g+c+1,v=(l+1)*g+c+1,x=(l+1)*g+c,_=new t.Vector2(c/n,l/r),b=new t.Vector2((c+1)/n,l/r),y=new t.Vector2((c+1)/n,(l+1)/r),w=new t.Vector2(c/n,(l+1)/r),s.push(new t.Face3(m,p,x)),o.push([_,b,w]),s.push(new t.Face3(p,v,x)),o.push([b.clone(),y,w.clone()]);this.computeFaceNormals(),this.computeVertexNormals()},t.ParametricGeometry.prototype=Object.create(t.Geometry.prototype),t.ParametricGeometry.prototype.constructor=t.ParametricGeometry,t.WireframeGeometry=function(e){t.BufferGeometry.call(this);var n=[0,0],r={};function a(k,V){return k-V}var s=["a","b","c"];if(e instanceof t.Geometry){for(var o=e.vertices,l=e.faces,c=0,u=new Uint32Array(6*l.length),h=0,d=l.length;h<d;h++)for(var g=l[h],m=0;m<3;m++){n[0]=g[s[m]],n[1]=g[s[(m+1)%3]],n.sort(a);var p=n.toString();r[p]===void 0&&(u[2*c]=n[0],u[2*c+1]=n[1],r[p]=!0,c++)}for(var v=new Float32Array(c*2*3),h=0,d=c;h<d;h++)for(var m=0;m<2;m++){var x=o[u[2*h+m]],_=6*h+3*m;v[_+0]=x.x,v[_+1]=x.y,v[_+2]=x.z}this.addAttribute("position",new t.BufferAttribute(v,3))}else if(e instanceof t.BufferGeometry)if(e.index!==null){var b=e.index.array,o=e.attributes.position,y=e.groups,c=0;y.length===0&&e.addGroup(0,b.length);for(var u=new Uint32Array(2*b.length),w=0,E=y.length;w<E;++w)for(var M=y[w],A=M.start,L=M.count,h=A,I=A+L;h<I;h+=3)for(var m=0;m<3;m++){n[0]=b[h+m],n[1]=b[h+(m+1)%3],n.sort(a);var p=n.toString();r[p]===void 0&&(u[2*c]=n[0],u[2*c+1]=n[1],r[p]=!0,c++)}for(var v=new Float32Array(c*2*3),h=0,d=c;h<d;h++)for(var m=0;m<2;m++){var _=6*h+3*m,N=u[2*h+m];v[_+0]=o.getX(N),v[_+1]=o.getY(N),v[_+2]=o.getZ(N)}this.addAttribute("position",new t.BufferAttribute(v,3))}else{for(var o=e.attributes.position.array,c=o.length/3,P=c/3,v=new Float32Array(c*2*3),h=0,d=P;h<d;h++)for(var m=0;m<3;m++){var _=18*h+6*m,U=9*h+3*m;v[_+0]=o[U],v[_+1]=o[U+1],v[_+2]=o[U+2];var N=9*h+3*((m+1)%3);v[_+3]=o[N],v[_+4]=o[N+1],v[_+5]=o[N+2]}this.addAttribute("position",new t.BufferAttribute(v,3))}},t.WireframeGeometry.prototype=Object.create(t.BufferGeometry.prototype),t.WireframeGeometry.prototype.constructor=t.WireframeGeometry,t.AxisHelper=function(e){e=e||1;var n=new Float32Array([0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e]),r=new Float32Array([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1]),a=new t.BufferGeometry;a.addAttribute("position",new t.BufferAttribute(n,3)),a.addAttribute("color",new t.BufferAttribute(r,3));var s=new t.LineBasicMaterial({vertexColors:t.VertexColors});t.LineSegments.call(this,a,s)},t.AxisHelper.prototype=Object.create(t.LineSegments.prototype),t.AxisHelper.prototype.constructor=t.AxisHelper,t.ArrowHelper=function(){var e=new t.BufferGeometry;e.addAttribute("position",new t.Float32Attribute([0,0,0,0,1,0],3));var n=new t.CylinderBufferGeometry(0,.5,1,5,1);return n.translate(0,-.5,0),function(a,s,o,l,c,u){t.Object3D.call(this),l===void 0&&(l=16776960),o===void 0&&(o=1),c===void 0&&(c=.2*o),u===void 0&&(u=.2*c),this.position.copy(s),this.line=new t.Line(e,new t.LineBasicMaterial({color:l})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new t.Mesh(n,new t.MeshBasicMaterial({color:l})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(a),this.setLength(o,c,u)}}(),t.ArrowHelper.prototype=Object.create(t.Object3D.prototype),t.ArrowHelper.prototype.constructor=t.ArrowHelper,t.ArrowHelper.prototype.setDirection=function(){var e=new t.Vector3,n;return function(a){a.y>.99999?this.quaternion.set(0,0,0,1):a.y<-.99999?this.quaternion.set(1,0,0,0):(e.set(a.z,0,-a.x).normalize(),n=Math.acos(a.y),this.quaternion.setFromAxisAngle(e,n))}}(),t.ArrowHelper.prototype.setLength=function(e,n,r){n===void 0&&(n=.2*e),r===void 0&&(r=.2*n),this.line.scale.set(1,Math.max(0,e-n),1),this.line.updateMatrix(),this.cone.scale.set(r,n,r),this.cone.position.y=e,this.cone.updateMatrix()},t.ArrowHelper.prototype.setColor=function(e){this.line.material.color.copy(e),this.cone.material.color.copy(e)},t.BoxHelper=function(e){var n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(8*3),a=new t.BufferGeometry;a.setIndex(new t.BufferAttribute(n,1)),a.addAttribute("position",new t.BufferAttribute(r,3)),t.LineSegments.call(this,a,new t.LineBasicMaterial({color:16776960})),e!==void 0&&this.update(e)},t.BoxHelper.prototype=Object.create(t.LineSegments.prototype),t.BoxHelper.prototype.constructor=t.BoxHelper,t.BoxHelper.prototype.update=function(){var e=new t.Box3;return function(n){if(n instanceof t.Box3?e.copy(n):e.setFromObject(n),!e.isEmpty()){var r=e.min,a=e.max,s=this.geometry.attributes.position,o=s.array;o[0]=a.x,o[1]=a.y,o[2]=a.z,o[3]=r.x,o[4]=a.y,o[5]=a.z,o[6]=r.x,o[7]=r.y,o[8]=a.z,o[9]=a.x,o[10]=r.y,o[11]=a.z,o[12]=a.x,o[13]=a.y,o[14]=r.z,o[15]=r.x,o[16]=a.y,o[17]=r.z,o[18]=r.x,o[19]=r.y,o[20]=r.z,o[21]=a.x,o[22]=r.y,o[23]=r.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}}}(),t.BoundingBoxHelper=function(e,n){var r=n!==void 0?n:8947848;this.object=e,this.box=new t.Box3,t.Mesh.call(this,new t.BoxGeometry(1,1,1),new t.MeshBasicMaterial({color:r,wireframe:!0}))},t.BoundingBoxHelper.prototype=Object.create(t.Mesh.prototype),t.BoundingBoxHelper.prototype.constructor=t.BoundingBoxHelper,t.BoundingBoxHelper.prototype.update=function(){this.box.setFromObject(this.object),this.box.size(this.scale),this.box.center(this.position)},t.CameraHelper=function(e){var n=new t.Geometry,r=new t.LineBasicMaterial({color:16777215,vertexColors:t.FaceColors}),a={},s=16755200,o=16711680,l=43775,c=16777215,u=3355443;h("n1","n2",s),h("n2","n4",s),h("n4","n3",s),h("n3","n1",s),h("f1","f2",s),h("f2","f4",s),h("f4","f3",s),h("f3","f1",s),h("n1","f1",s),h("n2","f2",s),h("n3","f3",s),h("n4","f4",s),h("p","n1",o),h("p","n2",o),h("p","n3",o),h("p","n4",o),h("u1","u2",l),h("u2","u3",l),h("u3","u1",l),h("c","t",c),h("p","c",u),h("cn1","cn2",u),h("cn3","cn4",u),h("cf1","cf2",u),h("cf3","cf4",u);function h(g,m,p){d(g,p),d(m,p)}function d(g,m){n.vertices.push(new t.Vector3),n.colors.push(new t.Color(m)),a[g]===void 0&&(a[g]=[]),a[g].push(n.vertices.length-1)}t.LineSegments.call(this,n,r),this.camera=e,this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update()},t.CameraHelper.prototype=Object.create(t.LineSegments.prototype),t.CameraHelper.prototype.constructor=t.CameraHelper,t.CameraHelper.prototype.update=function(){var e,n,r=new t.Vector3,a=new t.Camera;function s(o,l,c,u){r.set(l,c,u).unproject(a);var h=n[o];if(h!==void 0)for(var d=0,g=h.length;d<g;d++)e.vertices[h[d]].copy(r)}return function(){e=this.geometry,n=this.pointMap;var o=1,l=1;a.projectionMatrix.copy(this.camera.projectionMatrix),s("c",0,0,-1),s("t",0,0,1),s("n1",-o,-l,-1),s("n2",o,-l,-1),s("n3",-o,l,-1),s("n4",o,l,-1),s("f1",-o,-l,1),s("f2",o,-l,1),s("f3",-o,l,1),s("f4",o,l,1),s("u1",o*.7,l*1.1,-1),s("u2",-o*.7,l*1.1,-1),s("u3",0,l*2,-1),s("cf1",-o,0,1),s("cf2",o,0,1),s("cf3",0,-l,1),s("cf4",0,l,1),s("cn1",-o,0,-1),s("cn2",o,0,-1),s("cn3",0,-l,-1),s("cn4",0,l,-1),e.verticesNeedUpdate=!0}}(),t.DirectionalLightHelper=function(e,n){t.Object3D.call(this),this.light=e,this.light.updateMatrixWorld(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,n===void 0&&(n=1);var r=new t.BufferGeometry;r.addAttribute("position",new t.Float32Attribute([-n,n,0,n,n,0,n,-n,0,-n,-n,0,-n,n,0],3));var a=new t.LineBasicMaterial({fog:!1});this.add(new t.Line(r,a)),r=new t.BufferGeometry,r.addAttribute("position",new t.Float32Attribute([0,0,0,0,0,1],3)),this.add(new t.Line(r,a)),this.update()},t.DirectionalLightHelper.prototype=Object.create(t.Object3D.prototype),t.DirectionalLightHelper.prototype.constructor=t.DirectionalLightHelper,t.DirectionalLightHelper.prototype.dispose=function(){var e=this.children[0],n=this.children[1];e.geometry.dispose(),e.material.dispose(),n.geometry.dispose(),n.material.dispose()},t.DirectionalLightHelper.prototype.update=function(){var e=new t.Vector3,n=new t.Vector3,r=new t.Vector3;return function(){e.setFromMatrixPosition(this.light.matrixWorld),n.setFromMatrixPosition(this.light.target.matrixWorld),r.subVectors(n,e);var a=this.children[0],s=this.children[1];a.lookAt(r),a.material.color.copy(this.light.color).multiplyScalar(this.light.intensity),s.lookAt(r),s.scale.z=r.length()}}(),t.EdgesHelper=function(e,n,r){var a=n!==void 0?n:16777215;t.LineSegments.call(this,new t.EdgesGeometry(e.geometry,r),new t.LineBasicMaterial({color:a})),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1},t.EdgesHelper.prototype=Object.create(t.LineSegments.prototype),t.EdgesHelper.prototype.constructor=t.EdgesHelper,t.FaceNormalsHelper=function(e,n,r,a){this.object=e,this.size=n!==void 0?n:1;var s=r!==void 0?r:16776960,o=a!==void 0?a:1,l=0,c=this.object.geometry;c instanceof t.Geometry?l=c.faces.length:console.warn("THREE.FaceNormalsHelper: only THREE.Geometry is supported. Use THREE.VertexNormalsHelper, instead.");var u=new t.BufferGeometry,h=new t.Float32Attribute(l*2*3,3);u.addAttribute("position",h),t.LineSegments.call(this,u,new t.LineBasicMaterial({color:s,linewidth:o})),this.matrixAutoUpdate=!1,this.update()},t.FaceNormalsHelper.prototype=Object.create(t.LineSegments.prototype),t.FaceNormalsHelper.prototype.constructor=t.FaceNormalsHelper,t.FaceNormalsHelper.prototype.update=function(){var e=new t.Vector3,n=new t.Vector3,r=new t.Matrix3;return function(){this.object.updateMatrixWorld(!0),r.getNormalMatrix(this.object.matrixWorld);for(var s=this.object.matrixWorld,o=this.geometry.attributes.position,l=this.object.geometry,c=l.vertices,u=l.faces,h=0,d=0,g=u.length;d<g;d++){var m=u[d],p=m.normal;e.copy(c[m.a]).add(c[m.b]).add(c[m.c]).divideScalar(3).applyMatrix4(s),n.copy(p).applyMatrix3(r).normalize().multiplyScalar(this.size).add(e),o.setXYZ(h,e.x,e.y,e.z),h=h+1,o.setXYZ(h,n.x,n.y,n.z),h=h+1}return o.needsUpdate=!0,this}}(),t.GridHelper=function(e,n,r,a){r=new t.Color(r!==void 0?r:4473924),a=new t.Color(a!==void 0?a:8947848);for(var s=[],o=[],l=-e,c=0;l<=e;l+=n){s.push(-e,0,l,e,0,l),s.push(l,0,-e,l,0,e);var u=l===0?r:a;u.toArray(o,c),c+=3,u.toArray(o,c),c+=3,u.toArray(o,c),c+=3,u.toArray(o,c),c+=3}var h=new t.BufferGeometry;h.addAttribute("position",new t.Float32Attribute(s,3)),h.addAttribute("color",new t.Float32Attribute(o,3));var d=new t.LineBasicMaterial({vertexColors:t.VertexColors});t.LineSegments.call(this,h,d)},t.GridHelper.prototype=Object.create(t.LineSegments.prototype),t.GridHelper.prototype.constructor=t.GridHelper,t.GridHelper.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")},t.HemisphereLightHelper=function(e,n){t.Object3D.call(this),this.light=e,this.light.updateMatrixWorld(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.colors=[new t.Color,new t.Color];var r=new t.SphereGeometry(n,4,2);r.rotateX(-Math.PI/2);for(var a=0,s=8;a<s;a++)r.faces[a].color=this.colors[a<4?0:1];var o=new t.MeshBasicMaterial({vertexColors:t.FaceColors,wireframe:!0});this.lightSphere=new t.Mesh(r,o),this.add(this.lightSphere),this.update()},t.HemisphereLightHelper.prototype=Object.create(t.Object3D.prototype),t.HemisphereLightHelper.prototype.constructor=t.HemisphereLightHelper,t.HemisphereLightHelper.prototype.dispose=function(){this.lightSphere.geometry.dispose(),this.lightSphere.material.dispose()},t.HemisphereLightHelper.prototype.update=function(){var e=new t.Vector3;return function(){this.colors[0].copy(this.light.color).multiplyScalar(this.light.intensity),this.colors[1].copy(this.light.groundColor).multiplyScalar(this.light.intensity),this.lightSphere.lookAt(e.setFromMatrixPosition(this.light.matrixWorld).negate()),this.lightSphere.geometry.colorsNeedUpdate=!0}}(),t.PointLightHelper=function(e,n){this.light=e,this.light.updateMatrixWorld();var r=new t.SphereBufferGeometry(n,4,2),a=new t.MeshBasicMaterial({wireframe:!0,fog:!1});a.color.copy(this.light.color).multiplyScalar(this.light.intensity),t.Mesh.call(this,r,a),this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1},t.PointLightHelper.prototype=Object.create(t.Mesh.prototype),t.PointLightHelper.prototype.constructor=t.PointLightHelper,t.PointLightHelper.prototype.dispose=function(){this.geometry.dispose(),this.material.dispose()},t.PointLightHelper.prototype.update=function(){this.material.color.copy(this.light.color).multiplyScalar(this.light.intensity)},t.SkeletonHelper=function(e){this.bones=this.getBoneList(e);for(var n=new t.Geometry,r=0;r<this.bones.length;r++){var a=this.bones[r];a.parent instanceof t.Bone&&(n.vertices.push(new t.Vector3),n.vertices.push(new t.Vector3),n.colors.push(new t.Color(0,0,1)),n.colors.push(new t.Color(0,1,0)))}n.dynamic=!0;var s=new t.LineBasicMaterial({vertexColors:t.VertexColors,depthTest:!1,depthWrite:!1,transparent:!0});t.LineSegments.call(this,n,s),this.root=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.update()},t.SkeletonHelper.prototype=Object.create(t.LineSegments.prototype),t.SkeletonHelper.prototype.constructor=t.SkeletonHelper,t.SkeletonHelper.prototype.getBoneList=function(e){var n=[];e instanceof t.Bone&&n.push(e);for(var r=0;r<e.children.length;r++)n.push.apply(n,this.getBoneList(e.children[r]));return n},t.SkeletonHelper.prototype.update=function(){for(var e=this.geometry,n=new t.Matrix4().getInverse(this.root.matrixWorld),r=new t.Matrix4,a=0,s=0;s<this.bones.length;s++){var o=this.bones[s];o.parent instanceof t.Bone&&(r.multiplyMatrices(n,o.matrixWorld),e.vertices[a].setFromMatrixPosition(r),r.multiplyMatrices(n,o.parent.matrixWorld),e.vertices[a+1].setFromMatrixPosition(r),a+=2)}e.verticesNeedUpdate=!0,e.computeBoundingSphere()},t.SpotLightHelper=function(e){t.Object3D.call(this),this.light=e,this.light.updateMatrixWorld(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;for(var n=new t.BufferGeometry,r=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1],a=0,s=1,o=32;a<o;a++,s++){var l=a/o*Math.PI*2,c=s/o*Math.PI*2;r.push(Math.cos(l),Math.sin(l),1,Math.cos(c),Math.sin(c),1)}n.addAttribute("position",new t.Float32Attribute(r,3));var u=new t.LineBasicMaterial({fog:!1});this.cone=new t.LineSegments(n,u),this.add(this.cone),this.update()},t.SpotLightHelper.prototype=Object.create(t.Object3D.prototype),t.SpotLightHelper.prototype.constructor=t.SpotLightHelper,t.SpotLightHelper.prototype.dispose=function(){this.cone.geometry.dispose(),this.cone.material.dispose()},t.SpotLightHelper.prototype.update=function(){var e=new t.Vector3,n=new t.Vector3;return function(){var r=this.light.distance?this.light.distance:1e3,a=r*Math.tan(this.light.angle);this.cone.scale.set(a,a,r),e.setFromMatrixPosition(this.light.matrixWorld),n.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(n.sub(e)),this.cone.material.color.copy(this.light.color).multiplyScalar(this.light.intensity)}}(),t.VertexNormalsHelper=function(e,n,r,a){this.object=e,this.size=n!==void 0?n:1;var s=r!==void 0?r:16711680,o=a!==void 0?a:1,l=0,c=this.object.geometry;c instanceof t.Geometry?l=c.faces.length*3:c instanceof t.BufferGeometry&&(l=c.attributes.normal.count);var u=new t.BufferGeometry,h=new t.Float32Attribute(l*2*3,3);u.addAttribute("position",h),t.LineSegments.call(this,u,new t.LineBasicMaterial({color:s,linewidth:o})),this.matrixAutoUpdate=!1,this.update()},t.VertexNormalsHelper.prototype=Object.create(t.LineSegments.prototype),t.VertexNormalsHelper.prototype.constructor=t.VertexNormalsHelper,t.VertexNormalsHelper.prototype.update=function(){var e=new t.Vector3,n=new t.Vector3,r=new t.Matrix3;return function(){var s=["a","b","c"];this.object.updateMatrixWorld(!0),r.getNormalMatrix(this.object.matrixWorld);var o=this.object.matrixWorld,l=this.geometry.attributes.position,c=this.object.geometry;if(c instanceof t.Geometry)for(var u=c.vertices,h=c.faces,d=0,g=0,m=h.length;g<m;g++)for(var p=h[g],v=0,x=p.vertexNormals.length;v<x;v++){var _=u[p[s[v]]],b=p.vertexNormals[v];e.copy(_).applyMatrix4(o),n.copy(b).applyMatrix3(r).normalize().multiplyScalar(this.size).add(e),l.setXYZ(d,e.x,e.y,e.z),d=d+1,l.setXYZ(d,n.x,n.y,n.z),d=d+1}else if(c instanceof t.BufferGeometry)for(var y=c.attributes.position,w=c.attributes.normal,d=0,v=0,x=y.count;v<x;v++)e.set(y.getX(v),y.getY(v),y.getZ(v)).applyMatrix4(o),n.set(w.getX(v),w.getY(v),w.getZ(v)),n.applyMatrix3(r).normalize().multiplyScalar(this.size).add(e),l.setXYZ(d,e.x,e.y,e.z),d=d+1,l.setXYZ(d,n.x,n.y,n.z),d=d+1;return l.needsUpdate=!0,this}}(),t.WireframeHelper=function(e,n){var r=n!==void 0?n:16777215;t.LineSegments.call(this,new t.WireframeGeometry(e.geometry),new t.LineBasicMaterial({color:r})),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1},t.WireframeHelper.prototype=Object.create(t.LineSegments.prototype),t.WireframeHelper.prototype.constructor=t.WireframeHelper,t.ImmediateRenderObject=function(e){t.Object3D.call(this),this.material=e,this.render=function(n){}},t.ImmediateRenderObject.prototype=Object.create(t.Object3D.prototype),t.ImmediateRenderObject.prototype.constructor=t.ImmediateRenderObject,t.MorphBlendMesh=function(e,n){t.Mesh.call(this,e,n),this.animationsMap={},this.animationsList=[];var r=this.geometry.morphTargets.length,a="__default",s=0,o=r-1,l=r/1;this.createAnimation(a,s,o,l),this.setAnimationWeight(a,1)},t.MorphBlendMesh.prototype=Object.create(t.Mesh.prototype),t.MorphBlendMesh.prototype.constructor=t.MorphBlendMesh,t.MorphBlendMesh.prototype.createAnimation=function(e,n,r,a){var s={start:n,end:r,length:r-n+1,fps:a,duration:(r-n)/a,lastFrame:0,currentFrame:0,active:!1,time:0,direction:1,weight:1,directionBackwards:!1,mirroredLoop:!1};this.animationsMap[e]=s,this.animationsList.push(s)},t.MorphBlendMesh.prototype.autoCreateAnimations=function(e){for(var n=/([a-z]+)_?(\d+)/i,r,a={},s=this.geometry,o=0,l=s.morphTargets.length;o<l;o++){var c=s.morphTargets[o],u=c.name.match(n);if(u&&u.length>1){var h=u[1];a[h]||(a[h]={start:1/0,end:-1/0});var d=a[h];o<d.start&&(d.start=o),o>d.end&&(d.end=o),r||(r=h)}}for(var h in a){var d=a[h];this.createAnimation(h,d.start,d.end,e)}this.firstAnimation=r},t.MorphBlendMesh.prototype.setAnimationDirectionForward=function(e){var n=this.animationsMap[e];n&&(n.direction=1,n.directionBackwards=!1)},t.MorphBlendMesh.prototype.setAnimationDirectionBackward=function(e){var n=this.animationsMap[e];n&&(n.direction=-1,n.directionBackwards=!0)},t.MorphBlendMesh.prototype.setAnimationFPS=function(e,n){var r=this.animationsMap[e];r&&(r.fps=n,r.duration=(r.end-r.start)/r.fps)},t.MorphBlendMesh.prototype.setAnimationDuration=function(e,n){var r=this.animationsMap[e];r&&(r.duration=n,r.fps=(r.end-r.start)/r.duration)},t.MorphBlendMesh.prototype.setAnimationWeight=function(e,n){var r=this.animationsMap[e];r&&(r.weight=n)},t.MorphBlendMesh.prototype.setAnimationTime=function(e,n){var r=this.animationsMap[e];r&&(r.time=n)},t.MorphBlendMesh.prototype.getAnimationTime=function(e){var n=0,r=this.animationsMap[e];return r&&(n=r.time),n},t.MorphBlendMesh.prototype.getAnimationDuration=function(e){var n=-1,r=this.animationsMap[e];return r&&(n=r.duration),n},t.MorphBlendMesh.prototype.playAnimation=function(e){var n=this.animationsMap[e];n?(n.time=0,n.active=!0):console.warn("THREE.MorphBlendMesh: animation["+e+"] undefined in .playAnimation()")},t.MorphBlendMesh.prototype.stopAnimation=function(e){var n=this.animationsMap[e];n&&(n.active=!1)},t.MorphBlendMesh.prototype.update=function(e){for(var n=0,r=this.animationsList.length;n<r;n++){var a=this.animationsList[n];if(a.active){var s=a.duration/a.length;a.time+=a.direction*e,a.mirroredLoop?(a.time>a.duration||a.time<0)&&(a.direction*=-1,a.time>a.duration&&(a.time=a.duration,a.directionBackwards=!0),a.time<0&&(a.time=0,a.directionBackwards=!1)):(a.time=a.time%a.duration,a.time<0&&(a.time+=a.duration));var o=a.start+t.Math.clamp(Math.floor(a.time/s),0,a.length-1),l=a.weight;o!==a.currentFrame&&(this.morphTargetInfluences[a.lastFrame]=0,this.morphTargetInfluences[a.currentFrame]=1*l,this.morphTargetInfluences[o]=0,a.lastFrame=a.currentFrame,a.currentFrame=o);var c=a.time%s/s;a.directionBackwards&&(c=1-c),a.currentFrame!==a.lastFrame?(this.morphTargetInfluences[a.currentFrame]=c*l,this.morphTargetInfluences[a.lastFrame]=(1-c)*l):this.morphTargetInfluences[a.currentFrame]=l}}},f.exports&&(i=f.exports=t),i.THREE=t})(Wa,Wa.exports);var Zp=Wa.exports;(function(f,i){var t=Zp;console.warn("WARNING: The 'three.js' npm package is deprecated in favor of the 'three' npm package, please upgrade."),f.exports&&(i=f.exports=t),i.THREE=t})(Ro,Ro.exports);const Mn=new Yp;window.addEventListener("mousemove",f=>{f.clientX/Zt.width-.5,-(f.clientY/Zt.width-.5)});const Kp=new bp,Do=Kp.load("/11.jpeg"),Qi=new gp,nt={};nt.count=1e5;nt.size=.01;nt.radius=5;nt.branches=3;nt.spin=1;nt.randomness=.2;nt.randomnessPower=3;nt.insideColor="#4825c5";nt.outsideColor="#553C91";let ki=null,Aa=null,Fr=null;const fn=()=>{Fr!==null&&(ki.dispose(),Aa.dispose(),Qi.remove(Fr)),ki=new bn;const f=new Float32Array(nt.count*3),i=new Float32Array(nt.count*3),t=new ut(nt.insideColor),e=new ut(nt.outsideColor);for(let n=0;n<nt.count;n++){const r=n*3,a=Math.random()*nt.radius,s=a*nt.spin,o=n%nt.branches/nt.branches*Math.PI*2,l=Math.pow(Math.random(),nt.randomnessPower)*(Math.random()<.5?1:-1)*nt.randomness*a,c=Math.pow(Math.random(),nt.randomnessPower)*(Math.random()<.5?1:-1)*nt.randomness*a,u=Math.pow(Math.random(),nt.randomnessPower)*(Math.random()<.5?1:-1)*nt.randomness*a;f[r+0]=Math.cos(o+s)*a+l,f[r+1]=c,f[r+2]=Math.sin(o+s)*a+u;const h=t.clone();h.lerp(e,a/nt.radius),i[r]=h.r,i[r+1]=h.g,i[r+2]=h.b}ki.setAttribute("position",new Jt(f,3)),ki.setAttribute("color",new Jt(i,3)),Aa=new al({size:nt.size,map:Do,transparent:!0,alphaMap:Do,sizeAttenuation:!0,depthWrite:!1,blending:Ca,vertexColors:!0}),Fr=new vp(ki,Aa),Qi.add(Fr)};fn();Mn.add(nt,"count").min(100).max(1e6).step(100).onFinishChange(fn);Mn.add(nt,"size").min(.001).max(.1).step(.001).onFinishChange(fn);Mn.add(nt,"radius").min(.01).max(20).step(.01).onFinishChange(fn);Mn.add(nt,"branches").min(2).max(20).step(1).onFinishChange(fn);Mn.add(nt,"spin").min(-5).max(5).step(.001).onFinishChange(fn);Mn.add(nt,"randomness").min(0).max(2).step(.01).onFinishChange(fn);Mn.add(nt,"randomnessPower").min(1).max(10).step(.001).onFinishChange(fn);Mn.addColor(nt,"insideColor").onFinishChange(fn);Mn.addColor(nt,"outsideColor").onFinishChange(fn);const Ci=new Ep("#ffffff",1);Ci.castShadow=!0;Ci.position.set(.25,3,2.25);Ci.shadow.camera.far=15;Ci.shadow.mapSize.set(1024,1024);Ci.shadow.normalBias=.05;Qi.add(Ci);const Zt={width:window.innerWidth,height:window.innerHeight};window.addEventListener("resize",()=>{Zt.width=window.innerWidth,Zt.height=window.innerHeight,Ti.aspect=Zt.width/Zt.height,Ti.updateProjectionMatrix(),er.setSize(Zt.width,Zt.height),er.setPixelRatio(Math.min(window.devicePixelRatio,2))});const Ti=new Yt(75,Zt.width/Zt.height,.1,1e3),pl=document.querySelector(".webgl"),kr=new Tp(Ti,pl);kr.enableDamping=!0;Ti.position.set(3,3,8);kr.target.set(0,0,0);kr.update();Qi.add(Ti);const er=new rl({canvas:pl,antialias:!0});er.setSize(Zt.width,Zt.height);er.setPixelRatio(Math.min(window.devicePixelRatio,2));const ml=()=>{kr.update(),er.render(Qi,Ti),window.requestAnimationFrame(ml)};ml();
//# sourceMappingURL=index-2b8cb5db.js.map
