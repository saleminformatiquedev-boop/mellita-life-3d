(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rs="170",Jl=0,Ks=1,Ql=2,ul=1,cl=2,pn=3,Dn=0,Ut=1,gn=2,Pn=0,bi=1,Zs=2,js=3,Js=4,eu=5,qn=100,tu=101,nu=102,iu=103,au=104,ru=200,su=201,ou=202,lu=203,Nr=204,Fr=205,uu=206,cu=207,hu=208,du=209,fu=210,mu=211,pu=212,gu=213,xu=214,Br=0,Or=1,Hr=2,Ci=3,Gr=4,kr=5,Vr=6,Wr=7,hl=0,_u=1,yu=2,Ln=0,vu=1,Mu=2,Su=3,Eu=4,Tu=5,bu=6,Au=7,dl=300,Ri=301,zi=302,Xr=303,qr=304,Ja=306,Yr=1e3,$n=1001,$r=1002,kt=1003,wu=1004,da=1005,en=1006,ar=1007,Kn=1008,yn=1009,fl=1010,ml=1011,oa=1012,zs=1013,Jn=1014,on=1015,ua=1016,Ps=1017,Ls=1018,Pi=1020,pl=35902,gl=1021,xl=1022,tn=1023,_l=1024,yl=1025,Ai=1026,Li=1027,Is=1028,Ds=1029,vl=1030,Us=1031,Ns=1033,Oa=33776,Ha=33777,Ga=33778,ka=33779,Kr=35840,Zr=35841,jr=35842,Jr=35843,Qr=36196,es=37492,ts=37496,ns=37808,is=37809,as=37810,rs=37811,ss=37812,os=37813,ls=37814,us=37815,cs=37816,hs=37817,ds=37818,fs=37819,ms=37820,ps=37821,Va=36492,gs=36494,xs=36495,Ml=36283,_s=36284,ys=36285,vs=36286,Cu=3200,Ru=3201,Sl=0,zu=1,Rn="",Gt="srgb",Ui="srgb-linear",Qa="linear",st="srgb",ai=7680,Qs=519,Pu=512,Lu=513,Iu=514,El=515,Du=516,Uu=517,Nu=518,Fu=519,Ms=35044,eo="300 es",xn=2e3,Ya=2001;class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rr=Math.PI/180,Ss=180/Math.PI;function In(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function Bu(i,e){return(i%e+e)%e}function sr(i,e,t){return(1-t)*i+t*e}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,t,n,a,r,s,o,l,u){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,u)}set(e,t,n,a,r,s,o,l,u){const h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],u=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],M=a[0],m=a[3],c=a[6],T=a[1],E=a[4],v=a[7],L=a[2],A=a[5],w=a[8];return r[0]=s*M+o*T+l*L,r[3]=s*m+o*E+l*A,r[6]=s*c+o*v+l*w,r[1]=u*M+h*T+f*L,r[4]=u*m+h*E+f*A,r[7]=u*c+h*v+f*w,r[2]=d*M+p*T+_*L,r[5]=d*m+p*E+_*A,r[8]=d*c+p*v+_*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],h=e[8];return t*s*h-t*o*u-n*r*h+n*o*l+a*r*u-a*s*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],h=e[8],f=h*s-o*u,d=o*l-h*r,p=u*r-s*l,_=t*f+n*d+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(a*u-h*n)*M,e[2]=(o*n-a*s)*M,e[3]=d*M,e[4]=(h*t-a*l)*M,e[5]=(a*r-o*t)*M,e[6]=p*M,e[7]=(n*l-u*t)*M,e[8]=(s*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){const l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*s+u*o)+s+e,-a*u,a*l,-a*(-u*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(or.makeScale(e,t)),this}rotate(e){return this.premultiply(or.makeRotation(-e)),this}translate(e,t){return this.premultiply(or.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const or=new He;function Tl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){const i=$a("canvas");return i.style.display="block",i}const to={};function ia(i){i in to||(to[i]=!0,console.warn(i))}function Hu(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ku(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:Ui,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(i.r=_n(i.r),i.g=_n(i.g),i.b=_n(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?Qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const no=[.64,.33,.3,.6,.15,.06],io=[.2126,.7152,.0722],ao=[.3127,.329],ro=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),so=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[Ui]:{primaries:no,whitePoint:ao,transfer:Qa,toXYZ:ro,fromXYZ:so,luminanceCoefficients:io,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:no,whitePoint:ao,transfer:st,toXYZ:ro,fromXYZ:so,luminanceCoefficients:io,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});let ri;class Vu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ri===void 0&&(ri=$a("canvas")),ri.width=e.width,ri.height=e.height;const n=ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$a("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=_n(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_n(t[n]/255)*255):t[n]=_n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wu=0;class bl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(lr(a[s].image)):r.push(lr(a[s]))}else r=lr(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function lr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xu=0;class At extends Ni{constructor(e=At.DEFAULT_IMAGE,t=At.DEFAULT_MAPPING,n=$n,a=$n,r=en,s=Kn,o=tn,l=yn,u=At.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=In(),this.name="",this.source=new bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yr:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yr:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=dl;At.DEFAULT_ANISOTROPY=1;class mt{constructor(e=0,t=0,n=0,a=1){mt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const l=e.elements,u=l[0],h=l[4],f=l[8],d=l[1],p=l[5],_=l[9],M=l[2],m=l[6],c=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(u+1)/2,v=(p+1)/2,L=(c+1)/2,A=(h+d)/4,w=(f+M)/4,R=(_+m)/4;return E>v&&E>L?E<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(E),a=A/n,r=w/n):v>L?v<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(v),n=A/a,r=R/a):L<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(L),n=w/r,a=R/r),this.set(n,a,r,t),this}let T=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(f-M)/T,this.z=(d-h)/T,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qu extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);const a={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new At(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Al extends At{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yu extends At{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=kt,this.minFilter=kt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ca{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let l=n[a+0],u=n[a+1],h=n[a+2],f=n[a+3];const d=r[s+0],p=r[s+1],_=r[s+2],M=r[s+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=M;return}if(f!==M||l!==d||u!==p||h!==_){let m=1-o;const c=l*d+u*p+h*_+f*M,T=c>=0?1:-1,E=1-c*c;if(E>Number.EPSILON){const L=Math.sqrt(E),A=Math.atan2(L,c*T);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const v=o*T;if(l=l*m+d*v,u=u*m+p*v,h=h*m+_*v,f=f*m+M*v,m===1-o){const L=1/Math.sqrt(l*l+u*u+h*h+f*f);l*=L,u*=L,h*=L,f*=L}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,a,r,s){const o=n[a],l=n[a+1],u=n[a+2],h=n[a+3],f=r[s],d=r[s+1],p=r[s+2],_=r[s+3];return e[t]=o*_+h*f+l*p-u*d,e[t+1]=l*_+h*d+u*f-o*p,e[t+2]=u*_+h*p+o*d-l*f,e[t+3]=h*_-o*f-l*d-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,u=o(n/2),h=o(a/2),f=o(r/2),d=l(n/2),p=l(a/2),_=l(r/2);switch(s){case"XYZ":this._x=d*h*f+u*p*_,this._y=u*p*f-d*h*_,this._z=u*h*_+d*p*f,this._w=u*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+u*p*_,this._y=u*p*f-d*h*_,this._z=u*h*_-d*p*f,this._w=u*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-u*p*_,this._y=u*p*f+d*h*_,this._z=u*h*_+d*p*f,this._w=u*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-u*p*_,this._y=u*p*f+d*h*_,this._z=u*h*_-d*p*f,this._w=u*h*f+d*p*_;break;case"YZX":this._x=d*h*f+u*p*_,this._y=u*p*f+d*h*_,this._z=u*h*_-d*p*f,this._w=u*h*f-d*p*_;break;case"XZY":this._x=d*h*f-u*p*_,this._y=u*p*f-d*h*_,this._z=u*h*_+d*p*f,this._w=u*h*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],u=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-u)*p,this._z=(s-a)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+u)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(r-u)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(s-a)/p,this._x=(r+u)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+s*o+a*u-r*l,this._y=a*h+s*l+r*o-n*u,this._z=r*h+s*u+n*l-a*o,this._w=s*h-n*o-a*l-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,a=this._y,r=this._z,s=this._w;let o=s*e._w+n*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=a,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*s+t*this._w,this._x=p*n+t*this._x,this._y=p*a+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const u=Math.sqrt(l),h=Math.atan2(u,o),f=Math.sin((1-t)*h)/u,d=Math.sin(t*h)/u;return this._w=s*f+this._w*d,this._x=n*f+this._x*d,this._y=a*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,u=2*(s*a-o*n),h=2*(o*t-r*a),f=2*(r*n-s*t);return this.x=t+l*u+s*f-o*h,this.y=n+l*h+o*u-r*f,this.z=a+l*f+r*h-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-n*l,this.z=n*o-a*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ur.copy(this).projectOnVector(e),this.sub(ur)}reflect(e){return this.sub(ur.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ur=new N,oo=new ca;class ti{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,jt):jt.fromBufferAttribute(r,s),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}const a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xi),ma.subVectors(this.max,Xi),si.subVectors(e.a,Xi),oi.subVectors(e.b,Xi),li.subVectors(e.c,Xi),En.subVectors(oi,si),Tn.subVectors(li,oi),Fn.subVectors(si,li);let t=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Fn.z,Fn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Fn.z,0,-Fn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Fn.y,Fn.x,0];return!cr(t,si,oi,li,ma)||(t=[1,0,0,0,1,0,0,0,1],!cr(t,si,oi,li,ma))?!1:(pa.crossVectors(En,Tn),t=[pa.x,pa.y,pa.z],cr(t,si,oi,li,ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const cn=[new N,new N,new N,new N,new N,new N,new N,new N],jt=new N,fa=new ti,si=new N,oi=new N,li=new N,En=new N,Tn=new N,Fn=new N,Xi=new N,ma=new N,pa=new N,Bn=new N;function cr(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Bn.fromArray(i,r);const o=a.x*Math.abs(Bn.x)+a.y*Math.abs(Bn.y)+a.z*Math.abs(Bn.z),l=e.dot(Bn),u=t.dot(Bn),h=n.dot(Bn);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}const $u=new ti,qi=new N,hr=new N;class ha{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qi.subVectors(e,this.center);const t=qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(qi,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qi.copy(e.center).add(hr)),this.expandByPoint(qi.copy(e.center).sub(hr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hn=new N,dr=new N,ga=new N,bn=new N,fr=new N,xa=new N,mr=new N;class Ku{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){dr.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),bn.copy(this.origin).sub(dr);const r=e.distanceTo(t)*.5,s=-this.direction.dot(ga),o=bn.dot(this.direction),l=-bn.dot(ga),u=bn.lengthSq(),h=Math.abs(1-s*s);let f,d,p,_;if(h>0)if(f=s*l-o,d=s*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){const M=1/h;f*=M,d*=M,p=f*(f+s*d+2*o)+d*(s*f+d+2*l)+u}else d=r,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+u;else d=-r,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+u;else d<=-_?(f=Math.max(0,-(-s*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+u):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+u):(f=Math.max(0,-(s*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+u);else d=s>0?-r:r,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),a&&a.copy(dr).addScaledVector(ga,d),p}intersectSphere(e,t){hn.subVectors(e.center,this.origin);const n=hn.dot(this.direction),a=hn.dot(hn)-n*n,r=e.radius*e.radius;if(a>r)return null;const s=Math.sqrt(r-a),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,l;const u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,a=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,a=(e.min.x-d.x)*u),h>=0?(r=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,a,r){fr.subVectors(t,e),xa.subVectors(n,e),mr.crossVectors(fr,xa);let s=this.direction.dot(mr),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;bn.subVectors(this.origin,e);const l=o*this.direction.dot(xa.crossVectors(bn,xa));if(l<0)return null;const u=o*this.direction.dot(fr.cross(bn));if(u<0||l+u>s)return null;const h=-o*bn.dot(mr);return h<0?null:this.at(h/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,a,r,s,o,l,u,h,f,d,p,_,M,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,u,h,f,d,p,_,M,m)}set(e,t,n,a,r,s,o,l,u,h,f,d,p,_,M,m){const c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=a,c[1]=r,c[5]=s,c[9]=o,c[13]=l,c[2]=u,c[6]=h,c[10]=f,c[14]=d,c[3]=p,c[7]=_,c[11]=M,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,a=1/ui.setFromMatrixColumn(e,0).length(),r=1/ui.setFromMatrixColumn(e,1).length(),s=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(a),u=Math.sin(a),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=s*h,p=s*f,_=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=u,t[1]=p+_*u,t[5]=d-M*u,t[9]=-o*l,t[2]=M-d*u,t[6]=_+p*u,t[10]=s*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,_=u*h,M=u*f;t[0]=d+M*o,t[4]=_*o-p,t[8]=s*u,t[1]=s*f,t[5]=s*h,t[9]=-o,t[2]=p*o-_,t[6]=M+d*o,t[10]=s*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,_=u*h,M=u*f;t[0]=d-M*o,t[4]=-s*f,t[8]=_+p*o,t[1]=p+_*o,t[5]=s*h,t[9]=M-d*o,t[2]=-s*u,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const d=s*h,p=s*f,_=o*h,M=o*f;t[0]=l*h,t[4]=_*u-p,t[8]=d*u+M,t[1]=l*f,t[5]=M*u+d,t[9]=p*u-_,t[2]=-u,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const d=s*l,p=s*u,_=o*l,M=o*u;t[0]=l*h,t[4]=M-d*f,t[8]=_*f+p,t[1]=f,t[5]=s*h,t[9]=-o*h,t[2]=-u*h,t[6]=p*f+_,t[10]=d-M*f}else if(e.order==="XZY"){const d=s*l,p=s*u,_=o*l,M=o*u;t[0]=l*h,t[4]=-f,t[8]=u*h,t[1]=d*f+M,t[5]=s*h,t[9]=p*f-_,t[2]=_*f-p,t[6]=o*h,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zu,e,ju)}lookAt(e,t,n){const a=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),An.crossVectors(n,Ot),An.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),An.crossVectors(n,Ot)),An.normalize(),_a.crossVectors(Ot,An),a[0]=An.x,a[4]=_a.x,a[8]=Ot.x,a[1]=An.y,a[5]=_a.y,a[9]=Ot.y,a[2]=An.z,a[6]=_a.z,a[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],u=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],M=n[6],m=n[10],c=n[14],T=n[3],E=n[7],v=n[11],L=n[15],A=a[0],w=a[4],R=a[8],S=a[12],y=a[1],C=a[5],B=a[9],F=a[13],$=a[2],Z=a[6],Y=a[10],j=a[14],k=a[3],ne=a[7],de=a[11],_e=a[15];return r[0]=s*A+o*y+l*$+u*k,r[4]=s*w+o*C+l*Z+u*ne,r[8]=s*R+o*B+l*Y+u*de,r[12]=s*S+o*F+l*j+u*_e,r[1]=h*A+f*y+d*$+p*k,r[5]=h*w+f*C+d*Z+p*ne,r[9]=h*R+f*B+d*Y+p*de,r[13]=h*S+f*F+d*j+p*_e,r[2]=_*A+M*y+m*$+c*k,r[6]=_*w+M*C+m*Z+c*ne,r[10]=_*R+M*B+m*Y+c*de,r[14]=_*S+M*F+m*j+c*_e,r[3]=T*A+E*y+v*$+L*k,r[7]=T*w+E*C+v*Z+L*ne,r[11]=T*R+E*B+v*Y+L*de,r[15]=T*S+E*F+v*j+L*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],u=e[13],h=e[2],f=e[6],d=e[10],p=e[14],_=e[3],M=e[7],m=e[11],c=e[15];return _*(+r*l*f-a*u*f-r*o*d+n*u*d+a*o*p-n*l*p)+M*(+t*l*p-t*u*d+r*s*d-a*s*p+a*u*h-r*l*h)+m*(+t*u*f-t*o*p-r*s*f+n*s*p+r*o*h-n*u*h)+c*(-a*o*h-t*l*f+t*o*d+a*s*f-n*s*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],h=e[8],f=e[9],d=e[10],p=e[11],_=e[12],M=e[13],m=e[14],c=e[15],T=f*m*u-M*d*u+M*l*p-o*m*p-f*l*c+o*d*c,E=_*d*u-h*m*u-_*l*p+s*m*p+h*l*c-s*d*c,v=h*M*u-_*f*u+_*o*p-s*M*p-h*o*c+s*f*c,L=_*f*l-h*M*l-_*o*d+s*M*d+h*o*m-s*f*m,A=t*T+n*E+a*v+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=T*w,e[1]=(M*d*r-f*m*r-M*a*p+n*m*p+f*a*c-n*d*c)*w,e[2]=(o*m*r-M*l*r+M*a*u-n*m*u-o*a*c+n*l*c)*w,e[3]=(f*l*r-o*d*r-f*a*u+n*d*u+o*a*p-n*l*p)*w,e[4]=E*w,e[5]=(h*m*r-_*d*r+_*a*p-t*m*p-h*a*c+t*d*c)*w,e[6]=(_*l*r-s*m*r-_*a*u+t*m*u+s*a*c-t*l*c)*w,e[7]=(s*d*r-h*l*r+h*a*u-t*d*u-s*a*p+t*l*p)*w,e[8]=v*w,e[9]=(_*f*r-h*M*r-_*n*p+t*M*p+h*n*c-t*f*c)*w,e[10]=(s*M*r-_*o*r+_*n*u-t*M*u-s*n*c+t*o*c)*w,e[11]=(h*o*r-s*f*r-h*n*u+t*f*u+s*n*p-t*o*p)*w,e[12]=L*w,e[13]=(h*M*a-_*f*a+_*n*d-t*M*d-h*n*m+t*f*m)*w,e[14]=(_*o*a-s*M*a-_*n*l+t*M*l+s*n*m-t*o*m)*w,e[15]=(s*f*a-h*o*a+h*n*l-t*f*l-s*n*d+t*o*d)*w,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,u=r*s,h=r*o;return this.set(u*s+n,u*o-a*l,u*l+a*o,0,u*o+a*l,h*o+n,h*l-a*s,0,u*l-a*o,h*l+a*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,u=r+r,h=s+s,f=o+o,d=r*u,p=r*h,_=r*f,M=s*h,m=s*f,c=o*f,T=l*u,E=l*h,v=l*f,L=n.x,A=n.y,w=n.z;return a[0]=(1-(M+c))*L,a[1]=(p+v)*L,a[2]=(_-E)*L,a[3]=0,a[4]=(p-v)*A,a[5]=(1-(d+c))*A,a[6]=(m+T)*A,a[7]=0,a[8]=(_+E)*w,a[9]=(m-T)*w,a[10]=(1-(d+M))*w,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;let r=ui.set(a[0],a[1],a[2]).length();const s=ui.set(a[4],a[5],a[6]).length(),o=ui.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Jt.copy(this);const u=1/r,h=1/s,f=1/o;return Jt.elements[0]*=u,Jt.elements[1]*=u,Jt.elements[2]*=u,Jt.elements[4]*=h,Jt.elements[5]*=h,Jt.elements[6]*=h,Jt.elements[8]*=f,Jt.elements[9]*=f,Jt.elements[10]*=f,t.setFromRotationMatrix(Jt),n.x=r,n.y=s,n.z=o,this}makePerspective(e,t,n,a,r,s,o=xn){const l=this.elements,u=2*r/(t-e),h=2*r/(n-a),f=(t+e)/(t-e),d=(n+a)/(n-a);let p,_;if(o===xn)p=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(o===Ya)p=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=xn){const l=this.elements,u=1/(t-e),h=1/(n-a),f=1/(s-r),d=(t+e)*u,p=(n+a)*h;let _,M;if(o===xn)_=(s+r)*f,M=-2*f;else if(o===Ya)_=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ui=new N,Jt=new ct,Zu=new N(0,0,0),ju=new N(1,1,1),An=new N,_a=new N,Ot=new N,lo=new ct,uo=new ca;class ln{constructor(e=0,t=0,n=0,a=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],u=a[5],h=a[9],f=a[2],d=a[6],p=a[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uo.setFromEuler(this),this.setFromQuaternion(uo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ju=0;const co=new N,ci=new ca,dn=new ct,ya=new N,Yi=new N,Qu=new N,ec=new ca,ho=new N(1,0,0),fo=new N(0,1,0),mo=new N(0,0,1),po={type:"added"},tc={type:"removed"},hi={type:"childadded",child:null},pr={type:"childremoved",child:null};class yt extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new N,t=new ln,n=new ca,a=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ct},normalMatrix:{value:new He}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(ho,e)}rotateY(e){return this.rotateOnAxis(fo,e)}rotateZ(e){return this.rotateOnAxis(mo,e)}translateOnAxis(e,t){return co.copy(e).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ho,e)}translateY(e){return this.translateOnAxis(fo,e)}translateZ(e){return this.translateOnAxis(mo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Yi,ya,this.up):dn.lookAt(ya,Yi,this.up),this.quaternion.setFromRotationMatrix(dn),a&&(dn.extractRotation(a.matrixWorld),ci.setFromRotationMatrix(dn),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(po),hi.child=e,this.dispatchEvent(hi),hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tc),pr.child=e,this.dispatchEvent(pr),pr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(po),hi.child=e,this.dispatchEvent(hi),hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,Qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,ec,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const f=l[u];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),u=s(e.textures),h=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),_=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=a,n;function s(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}yt.DEFAULT_UP=new N(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qt=new N,fn=new N,gr=new N,mn=new N,di=new N,fi=new N,go=new N,xr=new N,_r=new N,yr=new N,vr=new mt,Mr=new mt,Sr=new mt;class qt{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Qt.subVectors(e,t),a.cross(Qt);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){Qt.subVectors(a,t),fn.subVectors(n,t),gr.subVectors(e,t);const s=Qt.dot(Qt),o=Qt.dot(fn),l=Qt.dot(gr),u=fn.dot(fn),h=fn.dot(gr),f=s*u-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,p=(u*l-o*h)*d,_=(s*h-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,n,a,r,s,o,l){return this.getBarycoord(e,t,n,a,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mn.x),l.addScaledVector(s,mn.y),l.addScaledVector(o,mn.z),l)}static getInterpolatedAttribute(e,t,n,a,r,s){return vr.setScalar(0),Mr.setScalar(0),Sr.setScalar(0),vr.fromBufferAttribute(e,t),Mr.fromBufferAttribute(e,n),Sr.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(vr,r.x),s.addScaledVector(Mr,r.y),s.addScaledVector(Sr,r.z),s}static isFrontFacing(e,t,n,a){return Qt.subVectors(n,t),fn.subVectors(e,t),Qt.cross(fn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Qt.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return qt.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let s,o;di.subVectors(a,n),fi.subVectors(r,n),xr.subVectors(e,n);const l=di.dot(xr),u=fi.dot(xr);if(l<=0&&u<=0)return t.copy(n);_r.subVectors(e,a);const h=di.dot(_r),f=fi.dot(_r);if(h>=0&&f<=h)return t.copy(a);const d=l*f-h*u;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(di,s);yr.subVectors(e,r);const p=di.dot(yr),_=fi.dot(yr);if(_>=0&&p<=_)return t.copy(r);const M=p*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(n).addScaledVector(fi,o);const m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return go.subVectors(r,a),o=(f-h)/(f-h+(p-_)),t.copy(a).addScaledVector(go,o);const c=1/(m+M+d);return s=M*c,o=d*c,t.copy(n).addScaledVector(di,s).addScaledVector(fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},va={h:0,s:0,l:0};function Er(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,a=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,a),this}setHSL(e,t,n,a=Ke.workingColorSpace){if(e=Bu(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Er(s,r,e+1/3),this.g=Er(s,r,e),this.b=Er(s,r,e-1/3)}return Ke.toWorkingColorSpace(this,a),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=Cl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ke.fromWorkingColorSpace(bt.copy(this),e),Math.round(It(bt.r*255,0,255))*65536+Math.round(It(bt.g*255,0,255))*256+Math.round(It(bt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(bt.copy(this),t);const n=bt.r,a=bt.g,r=bt.b,s=Math.max(n,a,r),o=Math.min(n,a,r);let l,u;const h=(o+s)/2;if(o===s)l=0,u=0;else{const f=s-o;switch(u=h<=.5?f/(s+o):f/(2-s-o),s){case n:l=(a-r)/f+(a<r?6:0);break;case a:l=(r-n)/f+2;break;case r:l=(n-a)/f+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(bt.copy(this),t),e.r=bt.r,e.g=bt.g,e.b=bt.b,e}getStyle(e=Gt){Ke.fromWorkingColorSpace(bt.copy(this),e);const t=bt.r,n=bt.g,a=bt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(va);const n=sr(wn.h,va.h,t),a=sr(wn.s,va.s,t),r=sr(wn.l,va.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bt=new qe;qe.NAMES=Cl;let nc=0;class Fi extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=In(),this.name="",this.blending=bi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const s=[];for(const o in r){const l=r[o];delete l.metadata,s.push(l)}return s}if(t){const r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rl extends Fi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xt=new N,Ma=new Ge;class $t{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ms,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),a=ot(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),a=ot(a,this.array),r=ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ms&&(e.usage=this.usage),e}}class zl extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Pl extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class wt extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ic=0;const Wt=new ct,Tr=new yt,mi=new N,Ht=new ti,$i=new ti,St=new N;class nn extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?Pl:zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,n){return Wt.makeTranslation(e,t,n),this.applyMatrix4(Wt),this}scale(e,t,n){return Wt.makeScale(e,t,n),this.applyMatrix4(Wt),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new wt(n,3))}else{for(let n=0,a=t.count;n<a;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];Ht.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ha);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const o=t[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Ht.min,$i.min),Ht.expandByPoint(St),St.addVectors(Ht.max,$i.max),Ht.expandByPoint(St)):(Ht.expandByPoint($i.min),Ht.expandByPoint($i.max))}Ht.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)St.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(St));if(t)for(let r=0,s=t.length;r<s;r++){const o=t[r],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)St.fromBufferAttribute(o,u),l&&(mi.fromBufferAttribute(e,u),St.add(mi)),a=Math.max(a,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new N,l[R]=new N;const u=new N,h=new N,f=new N,d=new Ge,p=new Ge,_=new Ge,M=new N,m=new N;function c(R,S,y){u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,y),h.sub(u),f.sub(u),p.sub(d),_.sub(d);const C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(C),o[R].add(M),o[S].add(M),o[y].add(M),l[R].add(m),l[S].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,S=T.length;R<S;++R){const y=T[R],C=y.start,B=y.count;for(let F=C,$=C+B;F<$;F+=3)c(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const E=new N,v=new N,L=new N,A=new N;function w(R){L.fromBufferAttribute(a,R),A.copy(L);const S=o[R];E.copy(S),E.sub(L.multiplyScalar(L.dot(S))).normalize(),v.crossVectors(A,S);const C=v.dot(l[R])<0?-1:1;s.setXYZW(R,E.x,E.y,E.z,C)}for(let R=0,S=T.length;R<S;++R){const y=T[R],C=y.start,B=y.count;for(let F=C,$=C+B;F<$;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const a=new N,r=new N,s=new N,o=new N,l=new N,u=new N,h=new N,f=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),s.fromBufferAttribute(t,m),h.subVectors(s,r),f.subVectors(a,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,m),o.add(h),l.add(h),u.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=t.count;d<p;d+=3)a.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,r),f.subVectors(a,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){const u=o.array,h=o.itemSize,f=o.normalized,d=new u.constructor(l.length*h);let p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let c=0;c<h;c++)d[_++]=u[p++]}return new $t(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],u=e(l,n);t.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const l=[],u=r[o];for(let h=0,f=u.length;h<f;h++){const d=u[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const u=s[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const u=n[l];e.data.attributes[l]=u.toJSON(e.data)}const a={};let r=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let f=0,d=u.length;f<d;f++){const p=u[f];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const a=e.attributes;for(const u in a){const h=a[u];this.setAttribute(u,h.clone(t))}const r=e.morphAttributes;for(const u in r){const h=[],f=r[u];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let u=0,h=s.length;u<h;u++){const f=s[u];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xo=new ct,On=new Ku,Sa=new ha,_o=new N,Ea=new N,Ta=new N,ba=new N,br=new N,Aa=new N,yo=new N,wa=new N;class Ye extends yt{constructor(e=new nn,t=new Rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(r&&o){Aa.set(0,0,0);for(let l=0,u=r.length;l<u;l++){const h=o[l],f=r[l];h!==0&&(br.fromBufferAttribute(f,e),s?Aa.addScaledVector(br,h):Aa.addScaledVector(br.sub(t),h))}t.add(Aa)}return t}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),On.copy(e.ray).recast(e.near),!(Sa.containsPoint(On.origin)===!1&&(On.intersectSphere(Sa,_o)===null||On.origin.distanceToSquared(_o)>(e.far-e.near)**2))&&(xo.copy(r).invert(),On.copy(e.ray).applyMatrix4(xo),!(n.boundingBox!==null&&On.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,On)))}_computeIntersections(e,t,n){let a;const r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,M=d.length;_<M;_++){const m=d[_],c=s[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,L=E;v<L;v+=3){const A=o.getX(v),w=o.getX(v+1),R=o.getX(v+2);a=Ca(this,c,e,n,u,h,f,A,w,R),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,c=M;m<c;m+=3){const T=o.getX(m),E=o.getX(m+1),v=o.getX(m+2);a=Ca(this,s,e,n,u,h,f,T,E,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,M=d.length;_<M;_++){const m=d[_],c=s[m.materialIndex],T=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=T,L=E;v<L;v+=3){const A=v,w=v+1,R=v+2;a=Ca(this,c,e,n,u,h,f,A,w,R),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=m.materialIndex,t.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,c=M;m<c;m+=3){const T=m,E=m+1,v=m+2;a=Ca(this,s,e,n,u,h,f,T,E,v),a&&(a.faceIndex=Math.floor(m/3),t.push(a))}}}}function ac(i,e,t,n,a,r,s,o){let l;if(e.side===Ut?l=n.intersectTriangle(s,r,a,!0,o):l=n.intersectTriangle(a,r,s,e.side===Dn,o),l===null)return null;wa.copy(o),wa.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(wa);return u<t.near||u>t.far?null:{distance:u,point:wa.clone(),object:i}}function Ca(i,e,t,n,a,r,s,o,l,u){i.getVertexPosition(o,Ea),i.getVertexPosition(l,Ta),i.getVertexPosition(u,ba);const h=ac(i,e,t,n,Ea,Ta,ba,yo);if(h){const f=new N;qt.getBarycoord(yo,Ea,Ta,ba,f),a&&(h.uv=qt.getInterpolatedAttribute(a,o,l,u,f,new Ge)),r&&(h.uv1=qt.getInterpolatedAttribute(r,o,l,u,f,new Ge)),s&&(h.normal=qt.getInterpolatedAttribute(s,o,l,u,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c:u,normal:new N,materialIndex:0};qt.getNormal(Ea,Ta,ba,d.normal),h.face=d,h.barycoord=f}return h}class pt extends nn{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const l=[],u=[],h=[],f=[];let d=0,p=0;_("z","y","x",-1,-1,n,t,e,s,r,0),_("z","y","x",1,-1,n,t,-e,s,r,1),_("x","z","y",1,1,e,n,t,a,s,2),_("x","z","y",1,-1,e,n,-t,a,s,3),_("x","y","z",1,-1,e,t,n,a,r,4),_("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function _(M,m,c,T,E,v,L,A,w,R,S){const y=v/w,C=L/R,B=v/2,F=L/2,$=A/2,Z=w+1,Y=R+1;let j=0,k=0;const ne=new N;for(let de=0;de<Y;de++){const _e=de*C-F;for(let Ie=0;Ie<Z;Ie++){const $e=Ie*y-B;ne[M]=$e*T,ne[m]=_e*E,ne[c]=$,u.push(ne.x,ne.y,ne.z),ne[M]=0,ne[m]=0,ne[c]=A>0?1:-1,h.push(ne.x,ne.y,ne.z),f.push(Ie/w),f.push(1-de/R),j+=1}}for(let de=0;de<R;de++)for(let _e=0;_e<w;_e++){const Ie=d+_e+Z*de,$e=d+_e+Z*(de+1),G=d+(_e+1)+Z*(de+1),Q=d+(_e+1)+Z*de;l.push(Ie,$e,Q),l.push($e,G,Q),k+=6}o.addGroup(p,k,S),p+=k,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ii(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function zt(i){const e={};for(let t=0;t<i.length;t++){const n=Ii(i[t]);for(const a in n)e[a]=n[a]}return e}function rc(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ll(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const sc={clone:Ii,merge:zt};var oc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Fi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oc,this.fragmentShader=lc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=rc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Il extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new N,vo=new Ge,Mo=new Ge;class Xt extends Il{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-e/Cn.z)}getViewSize(e,t){return this.getViewBounds(e,vo,Mo),t.subVectors(Mo,vo)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rr*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,u=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*n/u,a*=s.width/l,n*=s.height/u}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const pi=-90,gi=1;class uc extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Xt(pi,gi,e,t);a.layers=this.layers,this.add(a);const r=new Xt(pi,gi,e,t);r.layers=this.layers,this.add(r);const s=new Xt(pi,gi,e,t);s.layers=this.layers,this.add(s);const o=new Xt(pi,gi,e,t);o.layers=this.layers,this.add(o);const l=new Xt(pi,gi,e,t);l.layers=this.layers,this.add(l);const u=new Xt(pi,gi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,l]=t;for(const u of t)this.remove(u);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,l,u,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,s),e.setRenderTarget(n,2,a),e.render(t,o),e.setRenderTarget(n,3,a),e.render(t,l),e.setRenderTarget(n,4,a),e.render(t,u),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,a),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Dl extends At{constructor(e,t,n,a,r,s,o,l,u,h){e=e!==void 0?e:[],t=t!==void 0?t:Ri,super(e,t,n,a,r,s,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cc extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new Dl(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new pt(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Pn});r.uniforms.tEquirect.value=t;const s=new Ye(a,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=en),new uc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,a){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}}const Ar=new N,hc=new N,dc=new He;class Vn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=Ar.subVectors(n,t).cross(hc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ar),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||dc.getNormalMatrix(e),a=this.coplanarPoint(Ar).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hn=new ha,Ra=new N;class Fs{constructor(e=new Vn,t=new Vn,n=new Vn,a=new Vn,r=new Vn,s=new Vn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn){const n=this.planes,a=e.elements,r=a[0],s=a[1],o=a[2],l=a[3],u=a[4],h=a[5],f=a[6],d=a[7],p=a[8],_=a[9],M=a[10],m=a[11],c=a[12],T=a[13],E=a[14],v=a[15];if(n[0].setComponents(l-r,d-u,m-p,v-c).normalize(),n[1].setComponents(l+r,d+u,m+p,v+c).normalize(),n[2].setComponents(l+s,d+h,m+_,v+T).normalize(),n[3].setComponents(l-s,d-h,m-_,v-T).normalize(),n[4].setComponents(l-o,d-f,m-M,v-E).normalize(),t===xn)n[5].setComponents(l+o,d+f,m+M,v+E).normalize();else if(t===Ya)n[5].setComponents(o,f,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hn)}intersectsSprite(e){return Hn.center.set(0,0,0),Hn.radius=.7071067811865476,Hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hn)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(Ra.x=a.normal.x>0?e.max.x:e.min.x,Ra.y=a.normal.y>0?e.max.y:e.min.y,Ra.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ul(){let i=null,e=!1,t=null,n=null;function a(r,s){t(r,s),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fc(i){const e=new WeakMap;function t(o,l){const u=o.array,h=o.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,h),o.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,u){const h=l.array,f=l.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){const _=f[d],M=f[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,f[d]=M)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){const M=f[p];i.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:a,remove:r,update:s}}class Di extends nn{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(a),u=o+1,h=l+1,f=e/o,d=t/l,p=[],_=[],M=[],m=[];for(let c=0;c<h;c++){const T=c*d-s;for(let E=0;E<u;E++){const v=E*f-r;_.push(v,-T,0),M.push(0,0,1),m.push(E/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let T=0;T<o;T++){const E=T+u*c,v=T+u*(c+1),L=T+1+u*(c+1),A=T+1+u*c;p.push(E,v,A),p.push(v,L,A)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(M,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}var mc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pc=`#ifdef USE_ALPHAHASH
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
#endif`,gc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_c=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sc=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ec=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wc=`#ifdef USE_IRIDESCENCE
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
#endif`,Cc=`#ifdef USE_BUMPMAP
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
#endif`,Rc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ic=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Fc=`#define PI 3.141592653589793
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
} // validated`,Bc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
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
#endif`,Oc=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qc=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Yc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,Kc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,jc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,th=`#ifdef USE_GRADIENTMAP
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
}`,nh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ah=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,sh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,oh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,fh=`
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
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ph=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_h=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Eh=`#if defined( USE_POINTS_UV )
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
#endif`,Th=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ah=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ch=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rh=`#ifdef USE_MORPHTARGETS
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
#endif`,zh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ph=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ih=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nh=`#ifdef USE_NORMALMAP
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
#endif`,Fh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$h=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,jh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Jh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Qh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ed=`#ifdef USE_SKINNING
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
#endif`,td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nd=`#ifdef USE_SKINNING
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
#endif`,id=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ld=`#ifdef USE_TRANSMISSION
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
#endif`,ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,md=`uniform sampler2D t2D;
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
}`,pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yd=`#include <common>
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
}`,vd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Md=`#define DISTANCE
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
}`,Sd=`#define DISTANCE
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
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Td=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bd=`uniform float scale;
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
}`,Ad=`uniform vec3 diffuse;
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
}`,wd=`#include <common>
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
}`,Cd=`uniform vec3 diffuse;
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
}`,Rd=`#define LAMBERT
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
}`,zd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pd=`#define MATCAP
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
}`,Ld=`#define MATCAP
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
}`,Id=`#define NORMAL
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
}`,Dd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ud=`#define PHONG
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
}`,Nd=`#define PHONG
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
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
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
}`,Fd=`#define STANDARD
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
}`,Bd=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Od=`#define TOON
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
}`,Hd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gd=`uniform float size;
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
}`,kd=`uniform vec3 diffuse;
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
}`,Vd=`#include <common>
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
}`,Wd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xd=`uniform float rotation;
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
}`,qd=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:mc,alphahash_pars_fragment:pc,alphamap_fragment:gc,alphamap_pars_fragment:xc,alphatest_fragment:_c,alphatest_pars_fragment:yc,aomap_fragment:vc,aomap_pars_fragment:Mc,batching_pars_vertex:Sc,batching_vertex:Ec,begin_vertex:Tc,beginnormal_vertex:bc,bsdfs:Ac,iridescence_fragment:wc,bumpmap_pars_fragment:Cc,clipping_planes_fragment:Rc,clipping_planes_pars_fragment:zc,clipping_planes_pars_vertex:Pc,clipping_planes_vertex:Lc,color_fragment:Ic,color_pars_fragment:Dc,color_pars_vertex:Uc,color_vertex:Nc,common:Fc,cube_uv_reflection_fragment:Bc,defaultnormal_vertex:Oc,displacementmap_pars_vertex:Hc,displacementmap_vertex:Gc,emissivemap_fragment:kc,emissivemap_pars_fragment:Vc,colorspace_fragment:Wc,colorspace_pars_fragment:Xc,envmap_fragment:qc,envmap_common_pars_fragment:Yc,envmap_pars_fragment:$c,envmap_pars_vertex:Kc,envmap_physical_pars_fragment:sh,envmap_vertex:Zc,fog_vertex:jc,fog_pars_vertex:Jc,fog_fragment:Qc,fog_pars_fragment:eh,gradientmap_pars_fragment:th,lightmap_pars_fragment:nh,lights_lambert_fragment:ih,lights_lambert_pars_fragment:ah,lights_pars_begin:rh,lights_toon_fragment:oh,lights_toon_pars_fragment:lh,lights_phong_fragment:uh,lights_phong_pars_fragment:ch,lights_physical_fragment:hh,lights_physical_pars_fragment:dh,lights_fragment_begin:fh,lights_fragment_maps:mh,lights_fragment_end:ph,logdepthbuf_fragment:gh,logdepthbuf_pars_fragment:xh,logdepthbuf_pars_vertex:_h,logdepthbuf_vertex:yh,map_fragment:vh,map_pars_fragment:Mh,map_particle_fragment:Sh,map_particle_pars_fragment:Eh,metalnessmap_fragment:Th,metalnessmap_pars_fragment:bh,morphinstance_vertex:Ah,morphcolor_vertex:wh,morphnormal_vertex:Ch,morphtarget_pars_vertex:Rh,morphtarget_vertex:zh,normal_fragment_begin:Ph,normal_fragment_maps:Lh,normal_pars_fragment:Ih,normal_pars_vertex:Dh,normal_vertex:Uh,normalmap_pars_fragment:Nh,clearcoat_normal_fragment_begin:Fh,clearcoat_normal_fragment_maps:Bh,clearcoat_pars_fragment:Oh,iridescence_pars_fragment:Hh,opaque_fragment:Gh,packing:kh,premultiplied_alpha_fragment:Vh,project_vertex:Wh,dithering_fragment:Xh,dithering_pars_fragment:qh,roughnessmap_fragment:Yh,roughnessmap_pars_fragment:$h,shadowmap_pars_fragment:Kh,shadowmap_pars_vertex:Zh,shadowmap_vertex:jh,shadowmask_pars_fragment:Jh,skinbase_vertex:Qh,skinning_pars_vertex:ed,skinning_vertex:td,skinnormal_vertex:nd,specularmap_fragment:id,specularmap_pars_fragment:ad,tonemapping_fragment:rd,tonemapping_pars_fragment:sd,transmission_fragment:od,transmission_pars_fragment:ld,uv_pars_fragment:ud,uv_pars_vertex:cd,uv_vertex:hd,worldpos_vertex:dd,background_vert:fd,background_frag:md,backgroundCube_vert:pd,backgroundCube_frag:gd,cube_vert:xd,cube_frag:_d,depth_vert:yd,depth_frag:vd,distanceRGBA_vert:Md,distanceRGBA_frag:Sd,equirect_vert:Ed,equirect_frag:Td,linedashed_vert:bd,linedashed_frag:Ad,meshbasic_vert:wd,meshbasic_frag:Cd,meshlambert_vert:Rd,meshlambert_frag:zd,meshmatcap_vert:Pd,meshmatcap_frag:Ld,meshnormal_vert:Id,meshnormal_frag:Dd,meshphong_vert:Ud,meshphong_frag:Nd,meshphysical_vert:Fd,meshphysical_frag:Bd,meshtoon_vert:Od,meshtoon_frag:Hd,points_vert:Gd,points_frag:kd,shadow_vert:Vd,shadow_frag:Wd,sprite_vert:Xd,sprite_frag:qd},se={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},rn={basic:{uniforms:zt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:zt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:zt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:zt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:zt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:zt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:zt([se.points,se.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:zt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:zt([se.common,se.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:zt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:zt([se.sprite,se.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:zt([se.common,se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:zt([se.lights,se.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};rn.physical={uniforms:zt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const za={r:0,b:0,g:0},Gn=new ln,Yd=new ct;function $d(i,e,t,n,a,r,s){const o=new qe(0);let l=r===!0?0:1,u,h,f=null,d=0,p=null;function _(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?t:e).get(E)),E}function M(T){let E=!1;const v=_(T);v===null?c(o,l):v&&v.isColor&&(c(v,1),E=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,s):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,E){const v=_(E);v&&(v.isCubeTexture||v.mapping===Ja)?(h===void 0&&(h=new Ye(new pt(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ii(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Gn.copy(E.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yd.makeRotationFromEuler(Gn)),h.material.toneMapped=Ke.getTransfer(v.colorSpace)!==st,(f!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new Ye(new Di(2,2),new Un({name:"BackgroundMaterial",uniforms:Ii(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Ke.getTransfer(v.colorSpace)!==st,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function c(T,E){T.getRGB(za,Ll(i)),n.buffers.color.setClear(za.r,za.g,za.b,E,s)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),l=E,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,c(o,l)},render:M,addToRenderList:m}}function Kd(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null);let r=a,s=!1;function o(y,C,B,F,$){let Z=!1;const Y=f(F,B,C);r!==Y&&(r=Y,u(r.object)),Z=p(y,F,B,$),Z&&_(y,F,B,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,v(y,C,B,F),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function u(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,C,B){const F=B.wireframe===!0;let $=n[y.id];$===void 0&&($={},n[y.id]=$);let Z=$[C.id];Z===void 0&&(Z={},$[C.id]=Z);let Y=Z[F];return Y===void 0&&(Y=d(l()),Z[F]=Y),Y}function d(y){const C=[],B=[],F=[];for(let $=0;$<t;$++)C[$]=0,B[$]=0,F[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,C,B,F){const $=r.attributes,Z=C.attributes;let Y=0;const j=B.getAttributes();for(const k in j)if(j[k].location>=0){const de=$[k];let _e=Z[k];if(_e===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),de===void 0||de.attribute!==_e||_e&&de.data!==_e.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function _(y,C,B,F){const $={},Z=C.attributes;let Y=0;const j=B.getAttributes();for(const k in j)if(j[k].location>=0){let de=Z[k];de===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));const _e={};_e.attribute=de,de&&de.data&&(_e.data=de.data),$[k]=_e,Y++}r.attributes=$,r.attributesNum=Y,r.index=F}function M(){const y=r.newAttributes;for(let C=0,B=y.length;C<B;C++)y[C]=0}function m(y){c(y,0)}function c(y,C){const B=r.newAttributes,F=r.enabledAttributes,$=r.attributeDivisors;B[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),$[y]!==C&&(i.vertexAttribDivisor(y,C),$[y]=C)}function T(){const y=r.newAttributes,C=r.enabledAttributes;for(let B=0,F=C.length;B<F;B++)C[B]!==y[B]&&(i.disableVertexAttribArray(B),C[B]=0)}function E(y,C,B,F,$,Z,Y){Y===!0?i.vertexAttribIPointer(y,C,B,$,Z):i.vertexAttribPointer(y,C,B,F,$,Z)}function v(y,C,B,F){M();const $=F.attributes,Z=B.getAttributes(),Y=C.defaultAttributeValues;for(const j in Z){const k=Z[j];if(k.location>=0){let ne=$[j];if(ne===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const de=ne.normalized,_e=ne.itemSize,Ie=e.get(ne);if(Ie===void 0)continue;const $e=Ie.buffer,G=Ie.type,Q=Ie.bytesPerElement,ge=G===i.INT||G===i.UNSIGNED_INT||ne.gpuType===zs;if(ne.isInterleavedBufferAttribute){const ie=ne.data,be=ie.stride,Ce=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Fe=0;Fe<k.locationSize;Fe++)c(k.location+Fe,ie.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Fe=0;Fe<k.locationSize;Fe++)m(k.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Fe=0;Fe<k.locationSize;Fe++)E(k.location+Fe,_e/k.locationSize,G,de,be*Q,(Ce+_e/k.locationSize*Fe)*Q,ge)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<k.locationSize;ie++)c(k.location+ie,ne.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<k.locationSize;ie++)m(k.location+ie);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let ie=0;ie<k.locationSize;ie++)E(k.location+ie,_e/k.locationSize,G,de,_e*Q,_e/k.locationSize*ie*Q,ge)}}else if(Y!==void 0){const de=Y[j];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(k.location,de);break;case 3:i.vertexAttrib3fv(k.location,de);break;case 4:i.vertexAttrib4fv(k.location,de);break;default:i.vertexAttrib1fv(k.location,de)}}}}T()}function L(){R();for(const y in n){const C=n[y];for(const B in C){const F=C[B];for(const $ in F)h(F[$].object),delete F[$];delete C[B]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const B in C){const F=C[B];for(const $ in F)h(F[$].object),delete F[$];delete C[B]}delete n[y.id]}function w(y){for(const C in n){const B=n[C];if(B[y.id]===void 0)continue;const F=B[y.id];for(const $ in F)h(F[$].object),delete F[$];delete B[y.id]}}function R(){S(),s=!0,r!==a&&(r=a,u(r.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:M,enableAttribute:m,disableUnusedAttributes:T}}function Zd(i,e,t){let n;function a(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function s(u,h,f){f!==0&&(i.drawArraysInstanced(n,u,h,f),t.update(h,n,f))}function o(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];t.update(p,n,1)}function l(u,h,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<u.length;_++)s(u[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,h,0,d,0,f);let _=0;for(let M=0;M<f;M++)_+=h[M]*d[M];t.update(_,n,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jd(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(w){return!(w!==tn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const R=w===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==on&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const h=l(u);h!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:T,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:L,maxSamples:A}}function Jd(i){const e=this;let t=null,n=0,a=!1,r=!1;const s=new Vn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||a;return a=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){const _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,c=i.get(f);if(!a||_===null||_.length===0||r&&!m)r?h(null):u();else{const T=r?0:n,E=T*4;let v=c.clippingState||null;l.value=v,v=h(_,d,E,p);for(let L=0;L!==E;++L)v[L]=t[L];c.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,_){const M=f!==null?f.length:0;let m=null;if(M!==0){if(m=l.value,_!==!0||m===null){const c=p+M*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<c)&&(m=new Float32Array(c));for(let E=0,v=p;E!==M;++E,v+=4)s.copy(f[E]).applyMatrix4(T,o),s.normal.toArray(m,v),m[v+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function Qd(i){let e=new WeakMap;function t(s,o){return o===Xr?s.mapping=Ri:o===qr&&(s.mapping=zi),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===Xr||o===qr)if(e.has(s)){const l=e.get(s).texture;return t(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const u=new cc(l.height);return u.fromEquirectangularTexture(i,s),e.set(s,u),s.addEventListener("dispose",a),t(u.texture,s.mapping)}else return null}}return s}function a(s){const o=s.target;o.removeEventListener("dispose",a);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Nl extends Il{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,s=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,s=r+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ti=4,So=[.125,.215,.35,.446,.526,.582],Yn=20,wr=new Nl,Eo=new qe;let Cr=null,Rr=0,zr=0,Pr=!1;const Wn=(1+Math.sqrt(5))/2,xi=1/Wn,To=[new N(-Wn,xi,0),new N(Wn,xi,0),new N(-xi,0,Wn),new N(xi,0,Wn),new N(0,Wn,-xi),new N(0,Wn,xi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class bo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100){Cr=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Co(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cr,Rr,zr),this._renderer.xr.enabled=Pr,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cr=this._renderer.getRenderTarget(),Rr=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:ua,format:tn,colorSpace:Ui,depthBuffer:!1},a=Ao(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ao(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ef(r)),this._blurMaterial=tf(r,e,t)}return a}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,wr)}_sceneToCubeUV(e,t,n,a){const o=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Eo),h.toneMapping=Ln,h.autoClear=!1;const p=new Rl({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),_=new Ye(new pt,p);let M=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,M=!0):(p.color.copy(Eo),M=!0);for(let c=0;c<6;c++){const T=c%3;T===0?(o.up.set(0,l[c],0),o.lookAt(u[c],0,0)):T===1?(o.up.set(0,0,l[c]),o.lookAt(0,u[c],0)):(o.up.set(0,l[c],0),o.lookAt(0,0,u[c]));const E=this._cubeSize;Pa(a,T*E,c>2?E:0,E,E),h.setRenderTarget(a),M&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===Ri||e.mapping===zi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Co()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wo());const r=a?this._cubemapMaterial:this._equirectMaterial,s=new Ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Pa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(s,wr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=To[(a-r-1)%To.length];this._blur(e,r-1,r,s,o)}t.autoClear=n}_blur(e,t,n,a,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,a,"latitudinal",r),this._halfBlur(s,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,s,o){const l=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ye(this._lodPlanes[a],u),d=u.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Yn-1),M=r/_,m=isFinite(r)?1+Math.floor(h*M):Yn;m>Yn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yn}`);const c=[];let T=0;for(let w=0;w<Yn;++w){const R=w/M,S=Math.exp(-R*R/2);c.push(S),w===0?T+=S:w<m&&(T+=2*S)}for(let w=0;w<c.length;w++)c[w]=c[w]/T;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=c,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=_,d.mipInt.value=E-n;const v=this._sizeLods[a],L=3*v*(a>E-Ti?a-E+Ti:0),A=4*(this._cubeSize-v);Pa(t,L,A,3*v,2*v),l.setRenderTarget(t),l.render(f,wr)}}function ef(i){const e=[],t=[],n=[];let a=i;const r=i-Ti+1+So.length;for(let s=0;s<r;s++){const o=Math.pow(2,a);t.push(o);let l=1/o;s>i-Ti?l=So[s-i+Ti-1]:s===0&&(l=0),n.push(l);const u=1/(o-2),h=-u,f=1+u,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,M=3,m=2,c=1,T=new Float32Array(M*_*p),E=new Float32Array(m*_*p),v=new Float32Array(c*_*p);for(let A=0;A<p;A++){const w=A%3*2/3-1,R=A>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];T.set(S,M*_*A),E.set(d,m*_*A);const y=[A,A,A,A,A,A];v.set(y,c*_*A)}const L=new nn;L.setAttribute("position",new $t(T,M)),L.setAttribute("uv",new $t(E,m)),L.setAttribute("faceIndex",new $t(v,c)),e.push(L),a>Ti&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ao(i,e,t){const n=new Qn(i,e,t);return n.texture.mapping=Ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pa(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function tf(i,e,t){const n=new Float32Array(Yn),a=new N(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Yn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Bs(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function wo(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bs(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Co(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Bs(){return`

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
	`}function nf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,u=l===Xr||l===qr,h=l===Ri||l===zi;if(u||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new bo(i)),f=u?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return u&&p&&p.height>0||h&&p&&a(p)?(t===null&&(t=new bo(i)),f=u?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function a(o){let l=0;const u=6;for(let h=0;h<u;h++)o[h]!==void 0&&l++;return l===u}function r(o){const l=o.target;l.removeEventListener("dispose",r);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function af(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function rf(i,e,t,n){const a={},r=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const M=d.morphAttributes[_];for(let m=0,c=M.length;m<c;m++)e.remove(M[m])}d.removeEventListener("dispose",s),delete a[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)e.update(d[_],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const _ in p){const M=p[_];for(let m=0,c=M.length;m<c;m++)e.update(M[m],i.ARRAY_BUFFER)}}function u(f){const d=[],p=f.index,_=f.attributes.position;let M=0;if(p!==null){const T=p.array;M=p.version;for(let E=0,v=T.length;E<v;E+=3){const L=T[E+0],A=T[E+1],w=T[E+2];d.push(L,A,A,w,w,L)}}else if(_!==void 0){const T=_.array;M=_.version;for(let E=0,v=T.length/3-1;E<v;E+=3){const L=E+0,A=E+1,w=E+2;d.push(L,A,A,w,w,L)}}else return;const m=new(Tl(d)?Pl:zl)(d,1);m.version=M;const c=r.get(f);c&&e.remove(c),r.set(f,m)}function h(f){const d=r.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&u(f)}else u(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function sf(i,e,t){let n;function a(d){n=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*s),t.update(p,n,1)}function u(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*s,_),t.update(p,n,_))}function h(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let m=0;for(let c=0;c<_;c++)m+=p[c];t.update(m,n,1)}function f(d,p,_,M){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<d.length;c++)u(d[c]/s,p[c],M[c]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,M,0,_);let c=0;for(let T=0;T<_;T++)c+=p[T]*M[T];t.update(c,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function of(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function lf(i,e,t){const n=new WeakMap,a=new mt;function r(s,o,l){const u=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let y=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),M===!0&&(v=2),m===!0&&(v=3);let L=o.attributes.position.count*v,A=1;L>e.maxTextureSize&&(A=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const w=new Float32Array(L*A*4*f),R=new Al(w,L,A,f);R.type=on,R.needsUpdate=!0;const S=v*4;for(let C=0;C<f;C++){const B=c[C],F=T[C],$=E[C],Z=L*A*4*C;for(let Y=0;Y<B.count;Y++){const j=Y*S;_===!0&&(a.fromBufferAttribute(B,Y),w[Z+j+0]=a.x,w[Z+j+1]=a.y,w[Z+j+2]=a.z,w[Z+j+3]=0),M===!0&&(a.fromBufferAttribute(F,Y),w[Z+j+4]=a.x,w[Z+j+5]=a.y,w[Z+j+6]=a.z,w[Z+j+7]=0),m===!0&&(a.fromBufferAttribute($,Y),w[Z+j+8]=a.x,w[Z+j+9]=a.y,w[Z+j+10]=a.z,w[Z+j+11]=$.itemSize===4?a.w:1)}}d={count:f,texture:R,size:new Ge(L,A)},n.set(o,d),o.addEventListener("dispose",y)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let _=0;for(let m=0;m<u.length;m++)_+=u[m];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function uf(i,e,t,n){let a=new WeakMap;function r(l){const u=n.render.frame,h=l.geometry,f=e.get(l,h);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==u&&(d.update(),a.set(d,u))}return f}function s(){a=new WeakMap}function o(l){const u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:s}}class Fl extends At{constructor(e,t,n,a,r,s,o,l,u,h=Ai){if(h!==Ai&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ai&&(n=Jn),n===void 0&&h===Li&&(n=Pi),super(null,a,r,s,o,l,h,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:kt,this.minFilter=l!==void 0?l:kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Bl=new At,Ro=new Fl(1,1),Ol=new Al,Hl=new Yu,Gl=new Dl,zo=[],Po=[],Lo=new Float32Array(16),Io=new Float32Array(9),Do=new Float32Array(4);function Bi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=zo[a];if(r===void 0&&(r=new Float32Array(a),zo[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function er(i,e){let t=Po[e];t===void 0&&(t=new Int32Array(e),Po[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function df(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function ff(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function mf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Do.set(n),i.uniformMatrix2fv(this.addr,!1,Do),Mt(t,n)}}function pf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Io.set(n),i.uniformMatrix3fv(this.addr,!1,Io),Mt(t,n)}}function gf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(vt(t,n))return;Lo.set(n),i.uniformMatrix4fv(this.addr,!1,Lo),Mt(t,n)}}function xf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function vf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function Mf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function Ef(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function Tf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function bf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(Ro.compareFunction=El,r=Ro):r=Bl,t.setTexture2D(e||r,a)}function Af(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Hl,a)}function wf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||Gl,a)}function Cf(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Ol,a)}function Rf(i){switch(i){case 5126:return cf;case 35664:return hf;case 35665:return df;case 35666:return ff;case 35674:return mf;case 35675:return pf;case 35676:return gf;case 5124:case 35670:return xf;case 35667:case 35671:return _f;case 35668:case 35672:return yf;case 35669:case 35673:return vf;case 5125:return Mf;case 36294:return Sf;case 36295:return Ef;case 36296:return Tf;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Af;case 35680:case 36300:case 36308:case 36293:return wf;case 36289:case 36303:case 36311:case 36292:return Cf}}function zf(i,e){i.uniform1fv(this.addr,e)}function Pf(i,e){const t=Bi(e,this.size,2);i.uniform2fv(this.addr,t)}function Lf(i,e){const t=Bi(e,this.size,3);i.uniform3fv(this.addr,t)}function If(i,e){const t=Bi(e,this.size,4);i.uniform4fv(this.addr,t)}function Df(i,e){const t=Bi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Uf(i,e){const t=Bi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nf(i,e){const t=Bi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ff(i,e){i.uniform1iv(this.addr,e)}function Bf(i,e){i.uniform2iv(this.addr,e)}function Of(i,e){i.uniform3iv(this.addr,e)}function Hf(i,e){i.uniform4iv(this.addr,e)}function Gf(i,e){i.uniform1uiv(this.addr,e)}function kf(i,e){i.uniform2uiv(this.addr,e)}function Vf(i,e){i.uniform3uiv(this.addr,e)}function Wf(i,e){i.uniform4uiv(this.addr,e)}function Xf(i,e,t){const n=this.cache,a=e.length,r=er(t,a);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||Bl,r[s])}function qf(i,e,t){const n=this.cache,a=e.length,r=er(t,a);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Hl,r[s])}function Yf(i,e,t){const n=this.cache,a=e.length,r=er(t,a);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||Gl,r[s])}function $f(i,e,t){const n=this.cache,a=e.length,r=er(t,a);vt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Ol,r[s])}function Kf(i){switch(i){case 5126:return zf;case 35664:return Pf;case 35665:return Lf;case 35666:return If;case 35674:return Df;case 35675:return Uf;case 35676:return Nf;case 5124:case 35670:return Ff;case 35667:case 35671:return Bf;case 35668:case 35672:return Of;case 35669:case 35673:return Hf;case 5125:return Gf;case 36294:return kf;case 36295:return Vf;case 36296:return Wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return $f}}class Zf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rf(t.type)}}class jf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kf(t.type)}}class Jf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(e,t[o.id],n)}}}const Lr=/(\w+)(\])?(\[|\.)?/g;function Uo(i,e){i.seq.push(e),i.map[e.id]=e}function Qf(i,e,t){const n=i.name,a=n.length;for(Lr.lastIndex=0;;){const r=Lr.exec(n),s=Lr.lastIndex;let o=r[1];const l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===a){Uo(t,u===void 0?new Zf(o,i,e):new jf(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Jf(o),Uo(t,f)),t=f}}}class Wa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);Qf(r,s,this)}}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const s=e[a];s.id in t&&n.push(s)}return n}}function No(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const em=37297;let tm=0;function nm(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const Fo=new He;function im(i){Ke._getMatrix(Fo,Ke.workingColorSpace,i);const e=`mat3( ${Fo.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case Qa:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=i.getShaderInfoLog(e).trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const s=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+nm(i.getShaderSource(e),s)}else return a}function am(i,e){const t=im(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rm(i,e){let t;switch(e){case vu:t="Linear";break;case Mu:t="Reinhard";break;case Su:t="Cineon";break;case Eu:t="ACESFilmic";break;case bu:t="AgX";break;case Au:t="Neutral";break;case Tu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const La=new N;function sm(){Ke.getLuminanceCoefficients(La);const i=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function om(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function lm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function um(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),s=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function aa(i){return i!==""}function Oo(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ho(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Es(i){return i.replace(cm,dm)}const hm=new Map;function dm(i,e){let t=Ve[e];if(t===void 0){const n=hm.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Es(t)}const fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Go(i){return i.replace(fm,mm)}function mm(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function ko(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ul?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pn&&(e="SHADOWMAP_TYPE_VSM"),e}function gm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case zi:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zi:e="ENVMAP_MODE_REFRACTION";break}return e}function _m(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hl:e="ENVMAP_BLENDING_MULTIPLY";break;case _u:e="ENVMAP_BLENDING_MIX";break;case yu:e="ENVMAP_BLENDING_ADD";break}return e}function ym(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vm(i,e,t,n){const a=i.getContext(),r=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=pm(t),u=gm(t),h=xm(t),f=_m(t),d=ym(t),p=om(t),_=lm(r),M=a.createProgram();let m,c,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(aa).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(aa).join(`
`),c.length>0&&(c+=`
`)):(m=[ko(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),c=[ko(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Ln?rm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,am("linearToOutputTexel",t.outputColorSpace),sm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),s=Es(s),s=Oo(s,t),s=Ho(s,t),o=Es(o),o=Oo(o,t),o=Ho(o,t),s=Go(s),o=Go(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",t.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);const E=T+m+s,v=T+c+o,L=No(a,a.VERTEX_SHADER,E),A=No(a,a.FRAGMENT_SHADER,v);a.attachShader(M,L),a.attachShader(M,A),t.index0AttributeName!==void 0?a.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function w(C){if(i.debug.checkShaderErrors){const B=a.getProgramInfoLog(M).trim(),F=a.getShaderInfoLog(L).trim(),$=a.getShaderInfoLog(A).trim();let Z=!0,Y=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,M,L,A);else{const j=Bo(a,L,"vertex"),k=Bo(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+j+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||$==="")&&(Y=!1);Y&&(C.diagnostics={runnable:Z,programLog:B,vertexShader:{log:F,prefix:m},fragmentShader:{log:$,prefix:c}})}a.deleteShader(L),a.deleteShader(A),R=new Wa(a,M),S=um(a,M)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(M,em)),y},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tm++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=A,this}let Mm=0;class Sm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Em(e),t.set(e,n)),n}}class Em{constructor(e){this.id=Mm++,this.code=e,this.usedTimes=0}}function Tm(i,e,t,n,a,r,s){const o=new wl,l=new Sm,u=new Set,h=[],f=a.logarithmicDepthBuffer,d=a.vertexTextures;let p=a.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(S){return u.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,B,F){const $=B.fog,Z=F.geometry,Y=S.isMeshStandardMaterial?B.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),k=j&&j.mapping===Ja?j.image.height:null,ne=_[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const de=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=de!==void 0?de.length:0;let Ie=0;Z.morphAttributes.position!==void 0&&(Ie=1),Z.morphAttributes.normal!==void 0&&(Ie=2),Z.morphAttributes.color!==void 0&&(Ie=3);let $e,G,Q,ge;if(ne){const je=rn[ne];$e=je.vertexShader,G=je.fragmentShader}else $e=S.vertexShader,G=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),ge=l.getFragmentShaderID(S);const ie=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ce=F.isInstancedMesh===!0,Fe=F.isBatchedMesh===!0,nt=!!S.map,Be=!!S.matcap,it=!!j,I=!!S.aoMap,Et=!!S.lightMap,Pe=!!S.bumpMap,ke=!!S.normalMap,Ee=!!S.displacementMap,Qe=!!S.emissiveMap,Se=!!S.metalnessMap,b=!!S.roughnessMap,g=S.anisotropy>0,U=S.clearcoat>0,V=S.dispersion>0,q=S.iridescence>0,X=S.sheen>0,me=S.transmission>0,te=g&&!!S.anisotropyMap,le=U&&!!S.clearcoatMap,Xe=U&&!!S.clearcoatNormalMap,J=U&&!!S.clearcoatRoughnessMap,ue=q&&!!S.iridescenceMap,oe=q&&!!S.iridescenceThicknessMap,Ae=X&&!!S.sheenColorMap,fe=X&&!!S.sheenRoughnessMap,We=!!S.specularMap,Le=!!S.specularColorMap,Ze=!!S.specularIntensityMap,z=me&&!!S.transmissionMap,ae=me&&!!S.thicknessMap,W=!!S.gradientMap,K=!!S.alphaMap,ce=S.alphaTest>0,re=!!S.alphaHash,Re=!!S.extensions;let at=Ln;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(at=i.toneMapping);const gt={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:$e,fragmentShader:G,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&F._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&F.instanceColor!==null,instancingMorph:Ce&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ui,alphaToCoverage:!!S.alphaToCoverage,map:nt,matcap:Be,envMap:it,envMapMode:it&&j.mapping,envMapCubeUVHeight:k,aoMap:I,lightMap:Et,bumpMap:Pe,normalMap:ke,displacementMap:d&&Ee,emissiveMap:Qe,normalMapObjectSpace:ke&&S.normalMapType===zu,normalMapTangentSpace:ke&&S.normalMapType===Sl,metalnessMap:Se,roughnessMap:b,anisotropy:g,anisotropyMap:te,clearcoat:U,clearcoatMap:le,clearcoatNormalMap:Xe,clearcoatRoughnessMap:J,dispersion:V,iridescence:q,iridescenceMap:ue,iridescenceThicknessMap:oe,sheen:X,sheenColorMap:Ae,sheenRoughnessMap:fe,specularMap:We,specularColorMap:Le,specularIntensityMap:Ze,transmission:me,transmissionMap:z,thicknessMap:ae,gradientMap:W,opaque:S.transparent===!1&&S.blending===bi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ce,alphaHash:re,combine:S.combine,mapUv:nt&&M(S.map.channel),aoMapUv:I&&M(S.aoMap.channel),lightMapUv:Et&&M(S.lightMap.channel),bumpMapUv:Pe&&M(S.bumpMap.channel),normalMapUv:ke&&M(S.normalMap.channel),displacementMapUv:Ee&&M(S.displacementMap.channel),emissiveMapUv:Qe&&M(S.emissiveMap.channel),metalnessMapUv:Se&&M(S.metalnessMap.channel),roughnessMapUv:b&&M(S.roughnessMap.channel),anisotropyMapUv:te&&M(S.anisotropyMap.channel),clearcoatMapUv:le&&M(S.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&M(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&M(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&M(S.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&M(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&M(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&M(S.sheenRoughnessMap.channel),specularMapUv:We&&M(S.specularMap.channel),specularColorMapUv:Le&&M(S.specularColorMap.channel),specularIntensityMapUv:Ze&&M(S.specularIntensityMap.channel),transmissionMapUv:z&&M(S.transmissionMap.channel),thicknessMapUv:ae&&M(S.thicknessMap.channel),alphaMapUv:K&&M(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ke||g),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(nt||K),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:be,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:nt&&S.map.isVideoTexture===!0&&Ke.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:Qe&&S.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Re&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&S.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=u.has(1),gt.vertexUv2s=u.has(2),gt.vertexUv3s=u.has(3),u.clear(),gt}function c(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(T(y,S),E(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function T(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function E(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=_[S.type];let C;if(y){const B=rn[y];C=sc.clone(B.uniforms)}else C=S.uniforms;return C}function L(S,y){let C;for(let B=0,F=h.length;B<F;B++){const $=h[B];if($.cacheKey===y){C=$,++C.usedTimes;break}}return C===void 0&&(C=new vm(i,y,S,r),h.push(C)),C}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:v,acquireProgram:L,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:R}}function bm(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,l){i.get(s)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function Am(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wo(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(f,d,p,_,M,m){let c=i[e];return c===void 0?(c={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:M,group:m},i[e]=c):(c.id=f.id,c.object=f,c.geometry=d,c.material=p,c.groupOrder=_,c.renderOrder=f.renderOrder,c.z=M,c.group=m),e++,c}function o(f,d,p,_,M,m){const c=s(f,d,p,_,M,m);p.transmission>0?n.push(c):p.transparent===!0?a.push(c):t.push(c)}function l(f,d,p,_,M,m){const c=s(f,d,p,_,M,m);p.transmission>0?n.unshift(c):p.transparent===!0?a.unshift(c):t.unshift(c)}function u(f,d){t.length>1&&t.sort(f||Am),n.length>1&&n.sort(d||Vo),a.length>1&&a.sort(d||Vo)}function h(){for(let f=e,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:o,unshift:l,finish:h,sort:u}}function wm(){let i=new WeakMap;function e(n,a){const r=i.get(n);let s;return r===void 0?(s=new Wo,i.set(n,[s])):a>=r.length?(s=new Wo,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Rm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zm=0;function Pm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lm(i){const e=new Cm,t=Rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new N);const a=new N,r=new ct,s=new ct;function o(u){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,_=0,M=0,m=0,c=0,T=0,E=0,v=0,L=0,A=0,w=0;u.sort(Pm);for(let S=0,y=u.length;S<y;S++){const C=u[S],B=C.color,F=C.intensity,$=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*F,f+=B.g*F,d+=B.b*F;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],F);w++}else if(C.isDirectionalLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,k=t.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=C.shadow.matrix,T++}n.directional[p]=Y,p++}else if(C.isSpotLight){const Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(B).multiplyScalar(F),Y.distance=$,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[M]=Y;const j=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,j.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[M]=j.matrix,C.castShadow){const k=t.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[M]=k,n.spotShadowMap[M]=Z,v++}M++}else if(C.isRectAreaLight){const Y=e.get(C);Y.color.copy(B).multiplyScalar(F),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=Y,m++}else if(C.isPointLight){const Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const j=C.shadow,k=t.get(C);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=C.shadow.matrix,E++}n.point[_]=Y,_++}else if(C.isHemisphereLight){const Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(F),Y.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[c]=Y,c++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==p||R.pointLength!==_||R.spotLength!==M||R.rectAreaLength!==m||R.hemiLength!==c||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==L||R.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=_,n.hemi.length=c,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,R.directionalLength=p,R.pointLength=_,R.spotLength=M,R.rectAreaLength=m,R.hemiLength=c,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=L,R.numLightProbes=w,n.version=zm++)}function l(u,h){let f=0,d=0,p=0,_=0,M=0;const m=h.matrixWorldInverse;for(let c=0,T=u.length;c<T;c++){const E=u[c];if(E.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),f++}else if(E.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),a.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),s.identity(),r.copy(E.matrixWorld),r.premultiply(m),s.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(E.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const v=n.hemi[M];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:n}}function Xo(i){const e=new Lm(i),t=[],n=[];function a(h){u.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function s(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function Im(i){let e=new WeakMap;function t(a,r=0){const s=e.get(a);let o;return s===void 0?(o=new Xo(i),e.set(a,[o])):r>=s.length?(o=new Xo(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Dm extends Fi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Um extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fm=`uniform sampler2D shadow_pass;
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
}`;function Bm(i,e,t){let n=new Fs;const a=new Ge,r=new Ge,s=new mt,o=new Dm({depthPacking:Ru}),l=new Um,u={},h=t.maxTextureSize,f={[Dn]:Ut,[Ut]:Dn,[gn]:gn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Nm,fragmentShader:Fm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ye(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let c=this.type;this.render=function(A,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Pn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const F=c!==pn&&this.type===pn,$=c===pn&&this.type!==pn;for(let Z=0,Y=A.length;Z<Y;Z++){const j=A[Z],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);const ne=k.getFrameExtents();if(a.multiply(ne),r.copy(k.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/ne.x),a.x=r.x*ne.x,k.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/ne.y),a.y=r.y*ne.y,k.mapSize.y=r.y)),k.map===null||F===!0||$===!0){const _e=this.type!==pn?{minFilter:kt,magFilter:kt}:{};k.map!==null&&k.map.dispose(),k.map=new Qn(a.x,a.y,_e),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const de=k.getViewportCount();for(let _e=0;_e<de;_e++){const Ie=k.getViewport(_e);s.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),B.viewport(s),k.updateMatrices(j,_e),n=k.getFrustum(),v(w,R,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===pn&&T(k,R),k.needsUpdate=!1}c=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function T(A,w){const R=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qn(a.x,a.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,R,d,M,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,R,p,M,null)}function E(A,w,R,S){let y=null;const C=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=y.uuid,F=w.uuid;let $=u[B];$===void 0&&($={},u[B]=$);let Z=$[F];Z===void 0&&(Z=y.clone(),$[F]=Z,w.addEventListener("dispose",L)),y=Z}if(y.visible=w.visible,y.wireframe=w.wireframe,S===pn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=i.properties.get(y);B.light=R}return y}function v(A,w,R,S,y){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===pn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const F=e.update(A),$=A.material;if(Array.isArray($)){const Z=F.groups;for(let Y=0,j=Z.length;Y<j;Y++){const k=Z[Y],ne=$[k.materialIndex];if(ne&&ne.visible){const de=E(A,ne,S,y);A.onBeforeShadow(i,A,w,R,F,de,k),i.renderBufferDirect(R,null,F,de,A,k),A.onAfterShadow(i,A,w,R,F,de,k)}}}else if($.visible){const Z=E(A,$,S,y);A.onBeforeShadow(i,A,w,R,F,Z,null),i.renderBufferDirect(R,null,F,Z,A,null),A.onAfterShadow(i,A,w,R,F,Z,null)}}const B=A.children;for(let F=0,$=B.length;F<$;F++)v(B[F],w,R,S,y)}function L(A){A.target.removeEventListener("dispose",L);for(const R in u){const S=u[R],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Om={[Br]:Or,[Hr]:Vr,[Gr]:Wr,[Ci]:kr,[Or]:Br,[Vr]:Hr,[Wr]:Gr,[kr]:Ci};function Hm(i,e){function t(){let z=!1;const ae=new mt;let W=null;const K=new mt(0,0,0,0);return{setMask:function(ce){W!==ce&&!z&&(i.colorMask(ce,ce,ce,ce),W=ce)},setLocked:function(ce){z=ce},setClear:function(ce,re,Re,at,gt){gt===!0&&(ce*=at,re*=at,Re*=at),ae.set(ce,re,Re,at),K.equals(ae)===!1&&(i.clearColor(ce,re,Re,at),K.copy(ae))},reset:function(){z=!1,W=null,K.set(-1,0,0,0)}}}function n(){let z=!1,ae=!1,W=null,K=null,ce=null;return{setReversed:function(re){if(ae!==re){const Re=e.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT);const at=ce;ce=null,this.setClear(at)}ae=re},getReversed:function(){return ae},setTest:function(re){re?ie(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(re){W!==re&&!z&&(i.depthMask(re),W=re)},setFunc:function(re){if(ae&&(re=Om[re]),K!==re){switch(re){case Br:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case kr:i.depthFunc(i.GEQUAL);break;case Vr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=re}},setLocked:function(re){z=re},setClear:function(re){ce!==re&&(ae&&(re=1-re),i.clearDepth(re),ce=re)},reset:function(){z=!1,W=null,K=null,ce=null,ae=!1}}}function a(){let z=!1,ae=null,W=null,K=null,ce=null,re=null,Re=null,at=null,gt=null;return{setTest:function(je){z||(je?ie(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(je){ae!==je&&!z&&(i.stencilMask(je),ae=je)},setFunc:function(je,Nt,Kt){(W!==je||K!==Nt||ce!==Kt)&&(i.stencilFunc(je,Nt,Kt),W=je,K=Nt,ce=Kt)},setOp:function(je,Nt,Kt){(re!==je||Re!==Nt||at!==Kt)&&(i.stencilOp(je,Nt,Kt),re=je,Re=Nt,at=Kt)},setLocked:function(je){z=je},setClear:function(je){gt!==je&&(i.clearStencil(je),gt=je)},reset:function(){z=!1,ae=null,W=null,K=null,ce=null,re=null,Re=null,at=null,gt=null}}}const r=new t,s=new n,o=new a,l=new WeakMap,u=new WeakMap;let h={},f={},d=new WeakMap,p=[],_=null,M=!1,m=null,c=null,T=null,E=null,v=null,L=null,A=null,w=new qe(0,0,0),R=0,S=!1,y=null,C=null,B=null,F=null,$=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,j=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),Y=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Y=j>=2);let ne=null,de={};const _e=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),$e=new mt().fromArray(_e),G=new mt().fromArray(Ie);function Q(z,ae,W,K){const ce=new Uint8Array(4),re=i.createTexture();i.bindTexture(z,re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<W;Re++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ae+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return re}const ge={};ge[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),s.setFunc(Ci),Pe(!1),ke(Ks),ie(i.CULL_FACE),I(Pn);function ie(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function be(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ce(z,ae){return f[z]!==ae?(i.bindFramebuffer(z,ae),f[z]=ae,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Fe(z,ae){let W=p,K=!1;if(z){W=d.get(ae),W===void 0&&(W=[],d.set(ae,W));const ce=z.textures;if(W.length!==ce.length||W[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Re=ce.length;re<Re;re++)W[re]=i.COLOR_ATTACHMENT0+re;W.length=ce.length,K=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,K=!0);K&&i.drawBuffers(W)}function nt(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const Be={[qn]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[nu]:i.FUNC_REVERSE_SUBTRACT};Be[iu]=i.MIN,Be[au]=i.MAX;const it={[ru]:i.ZERO,[su]:i.ONE,[ou]:i.SRC_COLOR,[Nr]:i.SRC_ALPHA,[fu]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[uu]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[Fr]:i.ONE_MINUS_SRC_ALPHA,[du]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[gu]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,ae,W,K,ce,re,Re,at,gt,je){if(z===Pn){M===!0&&(be(i.BLEND),M=!1);return}if(M===!1&&(ie(i.BLEND),M=!0),z!==eu){if(z!==m||je!==S){if((c!==qn||v!==qn)&&(i.blendEquation(i.FUNC_ADD),c=qn,v=qn),je)switch(z){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.ONE,i.ONE);break;case js:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Js:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case js:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Js:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}T=null,E=null,L=null,A=null,w.set(0,0,0),R=0,m=z,S=je}return}ce=ce||ae,re=re||W,Re=Re||K,(ae!==c||ce!==v)&&(i.blendEquationSeparate(Be[ae],Be[ce]),c=ae,v=ce),(W!==T||K!==E||re!==L||Re!==A)&&(i.blendFuncSeparate(it[W],it[K],it[re],it[Re]),T=W,E=K,L=re,A=Re),(at.equals(w)===!1||gt!==R)&&(i.blendColor(at.r,at.g,at.b,gt),w.copy(at),R=gt),m=z,S=!1}function Et(z,ae){z.side===gn?be(i.CULL_FACE):ie(i.CULL_FACE);let W=z.side===Ut;ae&&(W=!W),Pe(W),z.blending===bi&&z.transparent===!1?I(Pn):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),r.setMask(z.colorWrite);const K=z.stencilWrite;o.setTest(K),K&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Qe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function ke(z){z!==Jl?(ie(i.CULL_FACE),z!==C&&(z===Ks?i.cullFace(i.BACK):z===Ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),C=z}function Ee(z){z!==B&&(Y&&i.lineWidth(z),B=z)}function Qe(z,ae,W){z?(ie(i.POLYGON_OFFSET_FILL),(F!==ae||$!==W)&&(i.polygonOffset(ae,W),F=ae,$=W)):be(i.POLYGON_OFFSET_FILL)}function Se(z){z?ie(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function b(z){z===void 0&&(z=i.TEXTURE0+Z-1),ne!==z&&(i.activeTexture(z),ne=z)}function g(z,ae,W){W===void 0&&(ne===null?W=i.TEXTURE0+Z-1:W=ne);let K=de[W];K===void 0&&(K={type:void 0,texture:void 0},de[W]=K),(K.type!==z||K.texture!==ae)&&(ne!==W&&(i.activeTexture(W),ne=W),i.bindTexture(z,ae||ge[z]),K.type=z,K.texture=ae)}function U(){const z=de[ne];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(z){$e.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$e.copy(z))}function fe(z){G.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),G.copy(z))}function We(z,ae){let W=u.get(ae);W===void 0&&(W=new WeakMap,u.set(ae,W));let K=W.get(z);K===void 0&&(K=i.getUniformBlockIndex(ae,z.name),W.set(z,K))}function Le(z,ae){const K=u.get(ae).get(z);l.get(ae)!==K&&(i.uniformBlockBinding(ae,K,z.__bindingPointIndex),l.set(ae,K))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,de={},f={},d=new WeakMap,p=[],_=null,M=!1,m=null,c=null,T=null,E=null,v=null,L=null,A=null,w=new qe(0,0,0),R=0,S=!1,y=null,C=null,B=null,F=null,$=null,$e.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ie,disable:be,bindFramebuffer:Ce,drawBuffers:Fe,useProgram:nt,setBlending:I,setMaterial:Et,setFlipSided:Pe,setCullFace:ke,setLineWidth:Ee,setPolygonOffset:Qe,setScissorTest:Se,activeTexture:b,bindTexture:g,unbindTexture:U,compressedTexImage2D:V,compressedTexImage3D:q,texImage2D:ue,texImage3D:oe,updateUBOMapping:We,uniformBlockBinding:Le,texStorage2D:Xe,texStorage3D:J,texSubImage2D:X,texSubImage3D:me,compressedTexSubImage2D:te,compressedTexSubImage3D:le,scissor:Ae,viewport:fe,reset:Ze}}function qo(i,e,t,n){const a=Gm(n);switch(t){case gl:return i*e;case _l:return i*e;case yl:return i*e*2;case Is:return i*e/a.components*a.byteLength;case Ds:return i*e/a.components*a.byteLength;case vl:return i*e*2/a.components*a.byteLength;case Us:return i*e*2/a.components*a.byteLength;case xl:return i*e*3/a.components*a.byteLength;case tn:return i*e*4/a.components*a.byteLength;case Ns:return i*e*4/a.components*a.byteLength;case Oa:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zr:case Jr:return Math.max(i,16)*Math.max(e,8)/4;case Kr:case jr:return Math.max(i,8)*Math.max(e,8)/2;case Qr:case es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case is:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case as:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ss:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case os:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ls:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case us:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hs:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ds:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fs:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ms:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ps:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Va:case gs:case xs:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case _s:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ys:case vs:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gm(i){switch(i){case yn:case fl:return{byteLength:1,components:1};case oa:case ml:case ua:return{byteLength:2,components:1};case Ps:case Ls:return{byteLength:2,components:4};case Jn:case zs:case on:return{byteLength:4,components:1};case pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function km(i,e,t,n,a,r,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ge,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,g){return p?new OffscreenCanvas(b,g):$a("canvas")}function M(b,g,U){let V=1;const q=Se(b);if((q.width>U||q.height>U)&&(V=U/Math.max(q.width,q.height)),V<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const X=Math.floor(V*q.width),me=Math.floor(V*q.height);f===void 0&&(f=_(X,me));const te=g?_(X,me):f;return te.width=X,te.height=me,te.getContext("2d").drawImage(b,0,0,X,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+X+"x"+me+")."),te}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),b;return b}function m(b){return b.generateMipmaps}function c(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,g,U,V,q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let X=g;if(g===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),g===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),g===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),g===i.RGBA){const me=q?Qa:Ke.getTransfer(V);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=me===st?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function v(b,g){let U;return b?g===null||g===Jn||g===Pi?U=i.DEPTH24_STENCIL8:g===on?U=i.DEPTH32F_STENCIL8:g===oa&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Jn||g===Pi?U=i.DEPTH_COMPONENT24:g===on?U=i.DEPTH_COMPONENT32F:g===oa&&(U=i.DEPTH_COMPONENT16),U}function L(b,g){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==kt&&b.minFilter!==en?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function A(b){const g=b.target;g.removeEventListener("dispose",A),R(g),g.isVideoTexture&&h.delete(g)}function w(b){const g=b.target;g.removeEventListener("dispose",w),y(g)}function R(b){const g=n.get(b);if(g.__webglInit===void 0)return;const U=b.source,V=d.get(U);if(V){const q=V[g.__cacheKey];q.usedTimes--,q.usedTimes===0&&S(b),Object.keys(V).length===0&&d.delete(U)}n.remove(b)}function S(b){const g=n.get(b);i.deleteTexture(g.__webglTexture);const U=b.source,V=d.get(U);delete V[g.__cacheKey],s.memory.textures--}function y(b){const g=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(g.__webglFramebuffer[V]))for(let q=0;q<g.__webglFramebuffer[V].length;q++)i.deleteFramebuffer(g.__webglFramebuffer[V][q]);else i.deleteFramebuffer(g.__webglFramebuffer[V]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[V])}else{if(Array.isArray(g.__webglFramebuffer))for(let V=0;V<g.__webglFramebuffer.length;V++)i.deleteFramebuffer(g.__webglFramebuffer[V]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let V=0;V<g.__webglColorRenderbuffer.length;V++)g.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[V]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const U=b.textures;for(let V=0,q=U.length;V<q;V++){const X=n.get(U[V]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),s.memory.textures--),n.remove(U[V])}n.remove(b)}let C=0;function B(){C=0}function F(){const b=C;return b>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),C+=1,b}function $(b){const g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function Z(b,g){const U=n.get(b);if(b.isVideoTexture&&Ee(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){const V=b.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(U,b,g);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function Y(b,g){const U=n.get(b);if(b.version>0&&U.__version!==b.version){G(U,b,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function j(b,g){const U=n.get(b);if(b.version>0&&U.__version!==b.version){G(U,b,g);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function k(b,g){const U=n.get(b);if(b.version>0&&U.__version!==b.version){Q(U,b,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}const ne={[Yr]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},de={[kt]:i.NEAREST,[wu]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ar]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},_e={[Pu]:i.NEVER,[Fu]:i.ALWAYS,[Lu]:i.LESS,[El]:i.LEQUAL,[Iu]:i.EQUAL,[Nu]:i.GEQUAL,[Du]:i.GREATER,[Uu]:i.NOTEQUAL};function Ie(b,g){if(g.type===on&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===en||g.magFilter===ar||g.magFilter===da||g.magFilter===Kn||g.minFilter===en||g.minFilter===ar||g.minFilter===da||g.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,ne[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ne[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ne[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,de[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,de[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,_e[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===kt||g.minFilter!==da&&g.minFilter!==Kn||g.type===on&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function $e(b,g){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",A));const V=g.source;let q=d.get(V);q===void 0&&(q={},d.set(V,q));const X=$(g);if(X!==b.__cacheKey){q[X]===void 0&&(q[X]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,U=!0),q[X].usedTimes++;const me=q[b.__cacheKey];me!==void 0&&(q[b.__cacheKey].usedTimes--,me.usedTimes===0&&S(g)),b.__cacheKey=X,b.__webglTexture=q[X].texture}return U}function G(b,g,U){let V=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(V=i.TEXTURE_3D);const q=$e(b,g),X=g.source;t.bindTexture(V,b.__webglTexture,i.TEXTURE0+U);const me=n.get(X);if(X.version!==me.__version||q===!0){t.activeTexture(i.TEXTURE0+U);const te=Ke.getPrimaries(Ke.workingColorSpace),le=g.colorSpace===Rn?null:Ke.getPrimaries(g.colorSpace),Xe=g.colorSpace===Rn||te===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let J=M(g.image,!1,a.maxTextureSize);J=Qe(g,J);const ue=r.convert(g.format,g.colorSpace),oe=r.convert(g.type);let Ae=E(g.internalFormat,ue,oe,g.colorSpace,g.isVideoTexture);Ie(V,g);let fe;const We=g.mipmaps,Le=g.isVideoTexture!==!0,Ze=me.__version===void 0||q===!0,z=X.dataReady,ae=L(g,J);if(g.isDepthTexture)Ae=v(g.format===Li,g.type),Ze&&(Le?t.texStorage2D(i.TEXTURE_2D,1,Ae,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Ae,J.width,J.height,0,ue,oe,null));else if(g.isDataTexture)if(We.length>0){Le&&Ze&&t.texStorage2D(i.TEXTURE_2D,ae,Ae,We[0].width,We[0].height);for(let W=0,K=We.length;W<K;W++)fe=We[W],Le?z&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,fe.width,fe.height,ue,oe,fe.data):t.texImage2D(i.TEXTURE_2D,W,Ae,fe.width,fe.height,0,ue,oe,fe.data);g.generateMipmaps=!1}else Le?(Ze&&t.texStorage2D(i.TEXTURE_2D,ae,Ae,J.width,J.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,ue,oe,J.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,J.width,J.height,0,ue,oe,J.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Le&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ae,We[0].width,We[0].height,J.depth);for(let W=0,K=We.length;W<K;W++)if(fe=We[W],g.format!==tn)if(ue!==null)if(Le){if(z)if(g.layerUpdates.size>0){const ce=qo(fe.width,fe.height,g.format,g.type);for(const re of g.layerUpdates){const Re=fe.data.subarray(re*ce/fe.data.BYTES_PER_ELEMENT,(re+1)*ce/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,re,fe.width,fe.height,1,ue,Re)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,fe.width,fe.height,J.depth,ue,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ae,fe.width,fe.height,J.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,fe.width,fe.height,J.depth,ue,oe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ae,fe.width,fe.height,J.depth,0,ue,oe,fe.data)}else{Le&&Ze&&t.texStorage2D(i.TEXTURE_2D,ae,Ae,We[0].width,We[0].height);for(let W=0,K=We.length;W<K;W++)fe=We[W],g.format!==tn?ue!==null?Le?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?z&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,fe.width,fe.height,ue,oe,fe.data):t.texImage2D(i.TEXTURE_2D,W,Ae,fe.width,fe.height,0,ue,oe,fe.data)}else if(g.isDataArrayTexture)if(Le){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ae,J.width,J.height,J.depth),z)if(g.layerUpdates.size>0){const W=qo(J.width,J.height,g.format,g.type);for(const K of g.layerUpdates){const ce=J.data.subarray(K*W/J.data.BYTES_PER_ELEMENT,(K+1)*W/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,J.width,J.height,1,ue,oe,ce)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,oe,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,J.width,J.height,J.depth,0,ue,oe,J.data);else if(g.isData3DTexture)Le?(Ze&&t.texStorage3D(i.TEXTURE_3D,ae,Ae,J.width,J.height,J.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,oe,J.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,J.width,J.height,J.depth,0,ue,oe,J.data);else if(g.isFramebufferTexture){if(Ze)if(Le)t.texStorage2D(i.TEXTURE_2D,ae,Ae,J.width,J.height);else{let W=J.width,K=J.height;for(let ce=0;ce<ae;ce++)t.texImage2D(i.TEXTURE_2D,ce,Ae,W,K,0,ue,oe,null),W>>=1,K>>=1}}else if(We.length>0){if(Le&&Ze){const W=Se(We[0]);t.texStorage2D(i.TEXTURE_2D,ae,Ae,W.width,W.height)}for(let W=0,K=We.length;W<K;W++)fe=We[W],Le?z&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ue,oe,fe):t.texImage2D(i.TEXTURE_2D,W,Ae,ue,oe,fe);g.generateMipmaps=!1}else if(Le){if(Ze){const W=Se(J);t.texStorage2D(i.TEXTURE_2D,ae,Ae,W.width,W.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,oe,J)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ue,oe,J);m(g)&&c(V),me.__version=X.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function Q(b,g,U){if(g.image.length!==6)return;const V=$e(b,g),q=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);const X=n.get(q);if(q.version!==X.__version||V===!0){t.activeTexture(i.TEXTURE0+U);const me=Ke.getPrimaries(Ke.workingColorSpace),te=g.colorSpace===Rn?null:Ke.getPrimaries(g.colorSpace),le=g.colorSpace===Rn||me===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const Xe=g.isCompressedTexture||g.image[0].isCompressedTexture,J=g.image[0]&&g.image[0].isDataTexture,ue=[];for(let K=0;K<6;K++)!Xe&&!J?ue[K]=M(g.image[K],!0,a.maxCubemapSize):ue[K]=J?g.image[K].image:g.image[K],ue[K]=Qe(g,ue[K]);const oe=ue[0],Ae=r.convert(g.format,g.colorSpace),fe=r.convert(g.type),We=E(g.internalFormat,Ae,fe,g.colorSpace),Le=g.isVideoTexture!==!0,Ze=X.__version===void 0||V===!0,z=q.dataReady;let ae=L(g,oe);Ie(i.TEXTURE_CUBE_MAP,g);let W;if(Xe){Le&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,We,oe.width,oe.height);for(let K=0;K<6;K++){W=ue[K].mipmaps;for(let ce=0;ce<W.length;ce++){const re=W[ce];g.format!==tn?Ae!==null?Le?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,re.width,re.height,Ae,re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,We,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,re.width,re.height,Ae,fe,re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,We,re.width,re.height,0,Ae,fe,re.data)}}}else{if(W=g.mipmaps,Le&&Ze){W.length>0&&ae++;const K=Se(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,We,K.width,K.height)}for(let K=0;K<6;K++)if(J){Le?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ue[K].width,ue[K].height,Ae,fe,ue[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,ue[K].width,ue[K].height,0,Ae,fe,ue[K].data);for(let ce=0;ce<W.length;ce++){const Re=W[ce].image[K].image;Le?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Re.width,Re.height,Ae,fe,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,We,Re.width,Re.height,0,Ae,fe,Re.data)}}else{Le?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ae,fe,ue[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,Ae,fe,ue[K]);for(let ce=0;ce<W.length;ce++){const re=W[ce];Le?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Ae,fe,re.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,We,Ae,fe,re.image[K])}}}m(g)&&c(i.TEXTURE_CUBE_MAP),X.__version=q.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function ge(b,g,U,V,q,X){const me=r.convert(U.format,U.colorSpace),te=r.convert(U.type),le=E(U.internalFormat,me,te,U.colorSpace),Xe=n.get(g),J=n.get(U);if(J.__renderTarget=g,!Xe.__hasExternalTextures){const ue=Math.max(1,g.width>>X),oe=Math.max(1,g.height>>X);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,X,le,ue,oe,g.depth,0,me,te,null):t.texImage2D(q,X,le,ue,oe,0,me,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ke(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,q,J.__webglTexture,0,Pe(g)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,q,J.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(b,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){const V=g.depthTexture,q=V&&V.isDepthTexture?V.type:null,X=v(g.stencilBuffer,q),me=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=Pe(g);ke(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,X,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,X,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,X,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,b)}else{const V=g.textures;for(let q=0;q<V.length;q++){const X=V[q],me=r.convert(X.format,X.colorSpace),te=r.convert(X.type),le=E(X.internalFormat,me,te,X.colorSpace),Xe=Pe(g);U&&ke(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,le,g.width,g.height):ke(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,le,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,le,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(b,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(g.depthTexture);V.__renderTarget=g,(!V.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z(g.depthTexture,0);const q=V.__webglTexture,X=Pe(g);if(g.depthTexture.format===Ai)ke(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(g.depthTexture.format===Li)ke(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ce(b){const g=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){const V=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),V){const q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,V.removeEventListener("dispose",q)};V.addEventListener("dispose",q),g.__depthDisposeCallback=q}g.__boundDepthTexture=V}if(b.depthTexture&&!g.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");be(g.__webglFramebuffer,b)}else if(U){g.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[V]),g.__webglDepthbuffer[V]===void 0)g.__webglDepthbuffer[V]=i.createRenderbuffer(),ie(g.__webglDepthbuffer[V],b,!1);else{const q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),ie(g.__webglDepthbuffer,b,!1);else{const V=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(b,g,U){const V=n.get(b);g!==void 0&&ge(V.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ce(b)}function nt(b){const g=b.texture,U=n.get(b),V=n.get(g);b.addEventListener("dispose",w);const q=b.textures,X=b.isWebGLCubeRenderTarget===!0,me=q.length>1;if(me||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=g.version,s.memory.textures++),X){U.__webglFramebuffer=[];for(let te=0;te<6;te++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[te]=[];for(let le=0;le<g.mipmaps.length;le++)U.__webglFramebuffer[te][le]=i.createFramebuffer()}else U.__webglFramebuffer[te]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let te=0;te<g.mipmaps.length;te++)U.__webglFramebuffer[te]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(me)for(let te=0,le=q.length;te<le;te++){const Xe=n.get(q[te]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),s.memory.textures++)}if(b.samples>0&&ke(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let te=0;te<q.length;te++){const le=q[te];U.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[te]);const Xe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),ue=E(le.internalFormat,Xe,J,le.colorSpace,b.isXRRenderTarget===!0),oe=Pe(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ue,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,U.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,g);for(let te=0;te<6;te++)if(g.mipmaps&&g.mipmaps.length>0)for(let le=0;le<g.mipmaps.length;le++)ge(U.__webglFramebuffer[te][le],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,le);else ge(U.__webglFramebuffer[te],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);m(g)&&c(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let te=0,le=q.length;te<le;te++){const Xe=q[te],J=n.get(Xe);t.bindTexture(i.TEXTURE_2D,J.__webglTexture),Ie(i.TEXTURE_2D,Xe),ge(U.__webglFramebuffer,b,Xe,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,0),m(Xe)&&c(i.TEXTURE_2D)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(te=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,V.__webglTexture),Ie(te,g),g.mipmaps&&g.mipmaps.length>0)for(let le=0;le<g.mipmaps.length;le++)ge(U.__webglFramebuffer[le],b,g,i.COLOR_ATTACHMENT0,te,le);else ge(U.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,te,0);m(g)&&c(te),t.unbindTexture()}b.depthBuffer&&Ce(b)}function Be(b){const g=b.textures;for(let U=0,V=g.length;U<V;U++){const q=g[U];if(m(q)){const X=T(b),me=n.get(q).__webglTexture;t.bindTexture(X,me),c(X),t.unbindTexture()}}}const it=[],I=[];function Et(b){if(b.samples>0){if(ke(b)===!1){const g=b.textures,U=b.width,V=b.height;let q=i.COLOR_BUFFER_BIT;const X=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(b),te=g.length>1;if(te)for(let le=0;le<g.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let le=0;le<g.length;le++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[le]);const Xe=n.get(g[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,U,V,0,0,U,V,q,i.NEAREST),l===!0&&(it.length=0,I.length=0,it.push(i.COLOR_ATTACHMENT0+le),b.depthBuffer&&b.resolveDepthBuffer===!1&&(it.push(X),I.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let le=0;le<g.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,me.__webglColorRenderbuffer[le]);const Xe=n.get(g[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Pe(b){return Math.min(a.maxSamples,b.samples)}function ke(b){const g=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ee(b){const g=s.render.frame;h.get(b)!==g&&(h.set(b,g),b.update())}function Qe(b,g){const U=b.colorSpace,V=b.format,q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Ui&&U!==Rn&&(Ke.getTransfer(U)===st?(V!==tn||q!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),g}function Se(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=B,this.setTexture2D=Z,this.setTexture2DArray=Y,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=Fe,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ke}function Vm(i,e){function t(n,a=Rn){let r;const s=Ke.getTransfer(a);if(n===yn)return i.UNSIGNED_BYTE;if(n===Ps)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ls)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fl)return i.BYTE;if(n===ml)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===zs)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===ua)return i.HALF_FLOAT;if(n===gl)return i.ALPHA;if(n===xl)return i.RGB;if(n===tn)return i.RGBA;if(n===_l)return i.LUMINANCE;if(n===yl)return i.LUMINANCE_ALPHA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Is)return i.RED;if(n===Ds)return i.RED_INTEGER;if(n===vl)return i.RG;if(n===Us)return i.RG_INTEGER;if(n===Ns)return i.RGBA_INTEGER;if(n===Oa||n===Ha||n===Ga||n===ka)if(s===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===Zr||n===jr||n===Jr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qr||n===es||n===ts)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qr||n===es)return s===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ts)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ns||n===is||n===as||n===rs||n===ss||n===os||n===ls||n===us||n===cs||n===hs||n===ds||n===fs||n===ms||n===ps)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ns)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===is)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===as)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rs)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ss)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===os)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ls)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===us)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cs)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hs)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ds)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fs)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ms)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ps)return s===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Va||n===gs||n===xs)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Va)return s===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gs)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xs)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===_s||n===ys||n===vs)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_s)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ys)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vs)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Wm extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zn extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xm={type:"move"};class Ir{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null;const o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),c=this._getHandJoint(u,M);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}const h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;u.inputState.pinching&&d>p+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=p-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xm)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ym=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $m{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const a=new At,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Un({vertexShader:qm,fragmentShader:Ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends Ni{constructor(e,t){super();const n=this;let a=null,r=1,s=null,o="local-floor",l=1,u=null,h=null,f=null,d=null,p=null,_=null;const M=new $m,m=t.getContextAttributes();let c=null,T=null;const E=[],v=[],L=new Ge;let A=null;const w=new Xt;w.viewport=new mt;const R=new Xt;R.viewport=new mt;const S=[w,R],y=new Wm;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=E[G];return Q===void 0&&(Q=new Ir,E[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=E[G];return Q===void 0&&(Q=new Ir,E[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=E[G];return Q===void 0&&(Q=new Ir,E[G]=Q),Q.getHandSpace()};function F(G){const Q=v.indexOf(G.inputSource);if(Q===-1)return;const ge=E[Q];ge!==void 0&&(ge.update(G.inputSource,G.frame,u||s),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function $(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",$),a.removeEventListener("inputsourceschange",Z);for(let G=0;G<E.length;G++){const Q=v[G];Q!==null&&(v[G]=null,E[G].disconnect(Q))}C=null,B=null,M.reset(),e.setRenderTarget(c),p=null,d=null,f=null,a=null,T=null,$e.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(G){u=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(c=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",$),a.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),a.renderState.layers===void 0){const Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,t,Q),a.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Qn(p.framebufferWidth,p.framebufferHeight,{format:tn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ge=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?Li:Ai,ge=m.stencil?Pi:Jn);const be={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=new XRWebGLBinding(a,t),d=f.createProjectionLayer(be),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Qn(d.textureWidth,d.textureHeight,{format:tn,type:yn,depthTexture:new Fl(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await a.requestReferenceSpace(o),$e.setContext(a),$e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Z(G){for(let Q=0;Q<G.removed.length;Q++){const ge=G.removed[Q],ie=v.indexOf(ge);ie>=0&&(v[ie]=null,E[ie].disconnect(ge))}for(let Q=0;Q<G.added.length;Q++){const ge=G.added[Q];let ie=v.indexOf(ge);if(ie===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=v.length){v.push(ge),ie=Ce;break}else if(v[Ce]===null){v[Ce]=ge,ie=Ce;break}if(ie===-1)break}const be=E[ie];be&&be.connect(ge)}}const Y=new N,j=new N;function k(G,Q,ge){Y.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(ge.matrixWorld);const ie=Y.distanceTo(j),be=Q.projectionMatrix.elements,Ce=ge.projectionMatrix.elements,Fe=be[14]/(be[10]-1),nt=be[14]/(be[10]+1),Be=(be[9]+1)/be[5],it=(be[9]-1)/be[5],I=(be[8]-1)/be[0],Et=(Ce[8]+1)/Ce[0],Pe=Fe*I,ke=Fe*Et,Ee=ie/(-I+Et),Qe=Ee*-I;if(Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Qe),G.translateZ(Ee),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),be[10]===-1)G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Se=Fe+Ee,b=nt+Ee,g=Pe-Qe,U=ke+(ie-Qe),V=Be*nt/b*Se,q=it*nt/b*Se;G.projectionMatrix.makePerspective(g,U,V,q,Se,b),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ne(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let Q=G.near,ge=G.far;M.texture!==null&&(M.depthNear>0&&(Q=M.depthNear),M.depthFar>0&&(ge=M.depthFar)),y.near=R.near=w.near=Q,y.far=R.far=w.far=ge,(C!==y.near||B!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,B=y.far),w.layers.mask=G.layers.mask|2,R.layers.mask=G.layers.mask|4,y.layers.mask=w.layers.mask|R.layers.mask;const ie=G.parent,be=y.cameras;ne(y,ie);for(let Ce=0;Ce<be.length;Ce++)ne(be[Ce],ie);be.length===2?k(y,w,R):y.projectionMatrix.copy(w.projectionMatrix),de(G,y,ie)};function de(G,Q,ge){ge===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ss*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let _e=null;function Ie(G,Q){if(h=Q.getViewerPose(u||s),_=Q,h!==null){const ge=h.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let ie=!1;ge.length!==y.cameras.length&&(y.cameras.length=0,ie=!0);for(let Ce=0;Ce<ge.length;Ce++){const Fe=ge[Ce];let nt=null;if(p!==null)nt=p.getViewport(Fe);else{const it=f.getViewSubImage(d,Fe);nt=it.viewport,Ce===0&&(e.setRenderTargetTextures(T,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),e.setRenderTarget(T))}let Be=S[Ce];Be===void 0&&(Be=new Xt,Be.layers.enable(Ce),Be.viewport=new mt,S[Ce]=Be),Be.matrix.fromArray(Fe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Fe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(nt.x,nt.y,nt.width,nt.height),Ce===0&&(y.matrix.copy(Be.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ie===!0&&y.cameras.push(Be)}const be=a.enabledFeatures;if(be&&be.includes("depth-sensing")){const Ce=f.getDepthInformation(ge[0]);Ce&&Ce.isValid&&Ce.texture&&M.init(e,Ce,a.renderState)}}for(let ge=0;ge<E.length;ge++){const ie=v[ge],be=E[ge];ie!==null&&be!==void 0&&be.update(ie,Q,u||s)}_e&&_e(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),_=null}const $e=new Ul;$e.setAnimationLoop(Ie),this.setAnimationLoop=function(G){_e=G},this.dispose=function(){}}}const kn=new ln,Zm=new ct;function jm(i,e){function t(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,Ll(i)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function a(m,c,T,E,v){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(m,c):c.isMeshToonMaterial?(r(m,c),f(m,c)):c.isMeshPhongMaterial?(r(m,c),h(m,c)):c.isMeshStandardMaterial?(r(m,c),d(m,c),c.isMeshPhysicalMaterial&&p(m,c,v)):c.isMeshMatcapMaterial?(r(m,c),_(m,c)):c.isMeshDepthMaterial?r(m,c):c.isMeshDistanceMaterial?(r(m,c),M(m,c)):c.isMeshNormalMaterial?r(m,c):c.isLineBasicMaterial?(s(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,T,E):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,t(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,t(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===Ut&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,t(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===Ut&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,t(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,t(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);const T=e.get(c),E=T.envMap,v=T.envMapRotation;E&&(m.envMap.value=E,kn.copy(v),kn.x*=-1,kn.y*=-1,kn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(kn.y*=-1,kn.z*=-1),m.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(kn)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,m.aoMapTransform))}function s(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,t(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,T,E){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*T,m.scale.value=E*.5,c.map&&(m.map.value=c.map,t(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,t(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,t(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function h(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function f(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function d(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,T){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ut&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,c){c.matcap&&(m.matcap.value=c.matcap)}function M(m,c){const T=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Jm(i,e,t,n){let a={},r={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,E){const v=E.program;n.uniformBlockBinding(T,v)}function u(T,E){let v=a[T.id];v===void 0&&(_(T),v=h(T),a[T.id]=v,T.addEventListener("dispose",m));const L=E.program;n.updateUBOMapping(T,L);const A=e.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){const E=f();T.__bindingPointIndex=E;const v=i.createBuffer(),L=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,v),v}function f(){for(let T=0;T<o;T++)if(s.indexOf(T)===-1)return s.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const E=a[T.id],v=T.uniforms,L=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,w=v.length;A<w;A++){const R=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,y=R.length;S<y;S++){const C=R[S];if(p(C,A,S,L)===!0){const B=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let $=0;for(let Z=0;Z<F.length;Z++){const Y=F[Z],j=M(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,B+$,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,$),$+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,E,v,L){const A=T.value,w=E+"_"+v;if(L[w]===void 0)return typeof A=="number"||typeof A=="boolean"?L[w]=A:L[w]=A.clone(),!0;{const R=L[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return L[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(T){const E=T.uniforms;let v=0;const L=16;for(let w=0,R=E.length;w<R;w++){const S=Array.isArray(E[w])?E[w]:[E[w]];for(let y=0,C=S.length;y<C;y++){const B=S[y],F=Array.isArray(B.value)?B.value:[B.value];for(let $=0,Z=F.length;$<Z;$++){const Y=F[$],j=M(Y),k=v%L,ne=k%j.boundary,de=k+ne;v+=ne,de!==0&&L-de<j.storage&&(v+=L-de),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=j.storage}}}const A=v%L;return A>0&&(v+=L-A),T.__size=v,T.__cache={},this}function M(T){const E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=48,E.storage=48):T.isMatrix4?(E.boundary=64,E.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),E}function m(T){const E=T.target;E.removeEventListener("dispose",m);const v=s.indexOf(E.__bindingPointIndex);s.splice(v,1),i.deleteBuffer(a[E.id]),delete a[E.id],delete r[E.id]}function c(){for(const T in a)i.deleteBuffer(a[T]);s=[],a={},r={}}return{bind:l,update:u,dispose:c}}class Qm{constructor(e={}){const{canvas:t=Ou(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;const _=new Uint32Array(4),M=new Int32Array(4);let m=null,c=null;const T=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=Ln,this.toneMappingExposure=1;const v=this;let L=!1,A=0,w=0,R=null,S=-1,y=null;const C=new mt,B=new mt;let F=null;const $=new qe(0);let Z=0,Y=t.width,j=t.height,k=1,ne=null,de=null;const _e=new mt(0,0,Y,j),Ie=new mt(0,0,Y,j);let $e=!1;const G=new Fs;let Q=!1,ge=!1;const ie=new ct,be=new ct,Ce=new N,Fe=new mt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function it(){return R===null?k:1}let I=n;function Et(x,P){return t.getContext(x,P)}try{const x={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rs}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",re,!1),I===null){const P="webgl2";if(I=Et(P,x),I===null)throw Et(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Pe,ke,Ee,Qe,Se,b,g,U,V,q,X,me,te,le,Xe,J,ue,oe,Ae,fe,We,Le,Ze,z;function ae(){Pe=new af(I),Pe.init(),Le=new Vm(I,Pe),ke=new jd(I,Pe,e,Le),Ee=new Hm(I,Pe),ke.reverseDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Qe=new of(I),Se=new bm,b=new km(I,Pe,Ee,Se,ke,Le,Qe),g=new Qd(v),U=new nf(v),V=new fc(I),Ze=new Kd(I,V),q=new rf(I,V,Qe,Ze),X=new uf(I,q,V,Qe),Ae=new lf(I,ke,b),J=new Jd(Se),me=new Tm(v,g,U,Pe,ke,Ze,J),te=new jm(v,Se),le=new wm,Xe=new Im(Pe),oe=new $d(v,g,U,Ee,X,p,l),ue=new Bm(v,X,ke),z=new Jm(I,Qe,ke,Ee),fe=new Zd(I,Pe,Qe),We=new sf(I,Pe,Qe),Qe.programs=me.programs,v.capabilities=ke,v.extensions=Pe,v.properties=Se,v.renderLists=le,v.shadowMap=ue,v.state=Ee,v.info=Qe}ae();const W=new Km(v,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const x=Pe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Pe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(x){x!==void 0&&(k=x,this.setSize(Y,j,!1))},this.getSize=function(x){return x.set(Y,j)},this.setSize=function(x,P,O=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=x,j=P,t.width=Math.floor(x*k),t.height=Math.floor(P*k),O===!0&&(t.style.width=x+"px",t.style.height=P+"px"),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(Y*k,j*k).floor()},this.setDrawingBufferSize=function(x,P,O){Y=x,j=P,k=O,t.width=Math.floor(x*O),t.height=Math.floor(P*O),this.setViewport(0,0,x,P)},this.getCurrentViewport=function(x){return x.copy(C)},this.getViewport=function(x){return x.copy(_e)},this.setViewport=function(x,P,O,H){x.isVector4?_e.set(x.x,x.y,x.z,x.w):_e.set(x,P,O,H),Ee.viewport(C.copy(_e).multiplyScalar(k).round())},this.getScissor=function(x){return x.copy(Ie)},this.setScissor=function(x,P,O,H){x.isVector4?Ie.set(x.x,x.y,x.z,x.w):Ie.set(x,P,O,H),Ee.scissor(B.copy(Ie).multiplyScalar(k).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(x){Ee.setScissorTest($e=x)},this.setOpaqueSort=function(x){ne=x},this.setTransparentSort=function(x){de=x},this.getClearColor=function(x){return x.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(x=!0,P=!0,O=!0){let H=0;if(x){let D=!1;if(R!==null){const ee=R.texture.format;D=ee===Ns||ee===Us||ee===Ds}if(D){const ee=R.texture.type,he=ee===yn||ee===Jn||ee===oa||ee===Pi||ee===Ps||ee===Ls,ye=oe.getClearColor(),ve=oe.getClearAlpha(),Ue=ye.r,Oe=ye.g,Me=ye.b;he?(_[0]=Ue,_[1]=Oe,_[2]=Me,_[3]=ve,I.clearBufferuiv(I.COLOR,0,_)):(M[0]=Ue,M[1]=Oe,M[2]=Me,M[3]=ve,I.clearBufferiv(I.COLOR,0,M))}else H|=I.COLOR_BUFFER_BIT}P&&(H|=I.DEPTH_BUFFER_BIT),O&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",re,!1),le.dispose(),Xe.dispose(),Se.dispose(),g.dispose(),U.dispose(),X.dispose(),Ze.dispose(),z.dispose(),me.dispose(),W.dispose(),W.removeEventListener("sessionstart",vn),W.removeEventListener("sessionend",Hi),Ft.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const x=Qe.autoReset,P=ue.enabled,O=ue.autoUpdate,H=ue.needsUpdate,D=ue.type;ae(),Qe.autoReset=x,ue.enabled=P,ue.autoUpdate=O,ue.needsUpdate=H,ue.type=D}function re(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Re(x){const P=x.target;P.removeEventListener("dispose",Re),at(P)}function at(x){gt(x),Se.remove(x)}function gt(x){const P=Se.get(x).programs;P!==void 0&&(P.forEach(function(O){me.releaseProgram(O)}),x.isShaderMaterial&&me.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,O,H,D,ee){P===null&&(P=nt);const he=D.isMesh&&D.matrixWorld.determinant()<0,ye=ht(x,P,O,H,D);Ee.setMaterial(H,he);let ve=O.index,Ue=1;if(H.wireframe===!0){if(ve=q.getWireframeAttribute(O),ve===void 0)return;Ue=2}const Oe=O.drawRange,Me=O.attributes.position;let Je=Oe.start*Ue,ut=(Oe.start+Oe.count)*Ue;ee!==null&&(Je=Math.max(Je,ee.start*Ue),ut=Math.min(ut,(ee.start+ee.count)*Ue)),ve!==null?(Je=Math.max(Je,0),ut=Math.min(ut,ve.count)):Me!=null&&(Je=Math.max(Je,0),ut=Math.min(ut,Me.count));const dt=ut-Je;if(dt<0||dt===1/0)return;Ze.setup(D,H,ye,O,ve);let Pt,et=fe;if(ve!==null&&(Pt=V.get(ve),et=We,et.setIndex(Pt)),D.isMesh)H.wireframe===!0?(Ee.setLineWidth(H.wireframeLinewidth*it()),et.setMode(I.LINES)):et.setMode(I.TRIANGLES);else if(D.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),Ee.setLineWidth(Te*it()),D.isLineSegments?et.setMode(I.LINES):D.isLineLoop?et.setMode(I.LINE_LOOP):et.setMode(I.LINE_STRIP)}else D.isPoints?et.setMode(I.POINTS):D.isSprite&&et.setMode(I.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)et.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))et.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Te=D._multiDrawStarts,un=D._multiDrawCounts,tt=D._multiDrawCount,Zt=ve?V.get(ve).bytesPerElement:1,ii=Se.get(H).currentProgram.getUniforms();for(let Bt=0;Bt<tt;Bt++)ii.setValue(I,"_gl_DrawID",Bt),et.render(Te[Bt]/Zt,un[Bt])}else if(D.isInstancedMesh)et.renderInstances(Je,dt,D.count);else if(O.isInstancedBufferGeometry){const Te=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,un=Math.min(O.instanceCount,Te);et.renderInstances(Je,dt,un)}else et.render(Je,dt)};function je(x,P,O){x.transparent===!0&&x.side===gn&&x.forceSinglePass===!1?(x.side=Ut,x.needsUpdate=!0,Ne(x,P,O),x.side=Dn,x.needsUpdate=!0,Ne(x,P,O),x.side=gn):Ne(x,P,O)}this.compile=function(x,P,O=null){O===null&&(O=x),c=Xe.get(O),c.init(P),E.push(c),O.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),x!==O&&x.traverseVisible(function(D){D.isLight&&D.layers.test(P.layers)&&(c.pushLight(D),D.castShadow&&c.pushShadow(D))}),c.setupLights();const H=new Set;return x.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const ee=D.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){const ye=ee[he];je(ye,O,D),H.add(ye)}else je(ee,O,D),H.add(ee)}),E.pop(),c=null,H},this.compileAsync=function(x,P,O=null){const H=this.compile(x,P,O);return new Promise(D=>{function ee(){if(H.forEach(function(he){Se.get(he).currentProgram.isReady()&&H.delete(he)}),H.size===0){D(x);return}setTimeout(ee,10)}Pe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Nt=null;function Kt(x){Nt&&Nt(x)}function vn(){Ft.stop()}function Hi(){Ft.start()}const Ft=new Ul;Ft.setAnimationLoop(Kt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(x){Nt=x,W.setAnimationLoop(x),x===null?Ft.stop():Ft.start()},W.addEventListener("sessionstart",vn),W.addEventListener("sessionend",Hi),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(P),P=W.getCamera()),x.isScene===!0&&x.onBeforeRender(v,x,P,R),c=Xe.get(x,E.length),c.init(P),E.push(c),be.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),G.setFromProjectionMatrix(be),ge=this.localClippingEnabled,Q=J.init(this.clippingPlanes,ge),m=le.get(x,T.length),m.init(),T.push(m),W.enabled===!0&&W.isPresenting===!0){const ee=v.xr.getDepthSensingMesh();ee!==null&&Nn(ee,P,-1/0,v.sortObjects)}Nn(x,P,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ne,de),Be=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Be&&oe.addToRenderList(m,x),this.info.render.frame++,Q===!0&&J.beginShadows();const O=c.state.shadowsArray;ue.render(O,x,P),Q===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,D=m.transmissive;if(c.setupLights(),P.isArrayCamera){const ee=P.cameras;if(D.length>0)for(let he=0,ye=ee.length;he<ye;he++){const ve=ee[he];ki(H,D,x,ve)}Be&&oe.render(x);for(let he=0,ye=ee.length;he<ye;he++){const ve=ee[he];Gi(m,x,ve,ve.viewport)}}else D.length>0&&ki(H,D,x,P),Be&&oe.render(x),Gi(m,x,P);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),x.isScene===!0&&x.onAfterRender(v,x,P),Ze.resetDefaultState(),S=-1,y=null,E.pop(),E.length>0?(c=E[E.length-1],Q===!0&&J.setGlobalState(v.clippingPlanes,c.state.camera)):c=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Nn(x,P,O,H){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)c.pushLight(x),x.castShadow&&c.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||G.intersectsSprite(x)){H&&Fe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(be);const he=X.update(x),ye=x.material;ye.visible&&m.push(x,he,ye,O,Fe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||G.intersectsObject(x))){const he=X.update(x),ye=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Fe.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Fe.copy(he.boundingSphere.center)),Fe.applyMatrix4(x.matrixWorld).applyMatrix4(be)),Array.isArray(ye)){const ve=he.groups;for(let Ue=0,Oe=ve.length;Ue<Oe;Ue++){const Me=ve[Ue],Je=ye[Me.materialIndex];Je&&Je.visible&&m.push(x,he,Je,O,Fe.z,Me)}}else ye.visible&&m.push(x,he,ye,O,Fe.z,null)}}const ee=x.children;for(let he=0,ye=ee.length;he<ye;he++)Nn(ee[he],P,O,H)}function Gi(x,P,O,H){const D=x.opaque,ee=x.transmissive,he=x.transparent;c.setupLightsView(O),Q===!0&&J.setGlobalState(v.clippingPlanes,O),H&&Ee.viewport(C.copy(H)),D.length>0&&ni(D,P,O),ee.length>0&&ni(ee,P,O),he.length>0&&ni(he,P,O),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function ki(x,P,O,H){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[H.id]===void 0&&(c.state.transmissionRenderTarget[H.id]=new Qn(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?ua:yn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const ee=c.state.transmissionRenderTarget[H.id],he=H.viewport||C;ee.setSize(he.z,he.w);const ye=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor($),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Be&&oe.render(O);const ve=v.toneMapping;v.toneMapping=Ln;const Ue=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),c.setupLightsView(H),Q===!0&&J.setGlobalState(v.clippingPlanes,H),ni(x,O,H),b.updateMultisampleRenderTarget(ee),b.updateRenderTargetMipmap(ee),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Me=0,Je=P.length;Me<Je;Me++){const ut=P[Me],dt=ut.object,Pt=ut.geometry,et=ut.material,Te=ut.group;if(et.side===gn&&dt.layers.test(H.layers)){const un=et.side;et.side=Ut,et.needsUpdate=!0,xe(dt,O,H,Pt,et,Te),et.side=un,et.needsUpdate=!0,Oe=!0}}Oe===!0&&(b.updateMultisampleRenderTarget(ee),b.updateRenderTargetMipmap(ee))}v.setRenderTarget(ye),v.setClearColor($,Z),Ue!==void 0&&(H.viewport=Ue),v.toneMapping=ve}function ni(x,P,O){const H=P.isScene===!0?P.overrideMaterial:null;for(let D=0,ee=x.length;D<ee;D++){const he=x[D],ye=he.object,ve=he.geometry,Ue=H===null?he.material:H,Oe=he.group;ye.layers.test(O.layers)&&xe(ye,P,O,ve,Ue,Oe)}}function xe(x,P,O,H,D,ee){x.onBeforeRender(v,P,O,H,D,ee),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),D.onBeforeRender(v,P,O,H,x,ee),D.transparent===!0&&D.side===gn&&D.forceSinglePass===!1?(D.side=Ut,D.needsUpdate=!0,v.renderBufferDirect(O,P,H,D,x,ee),D.side=Dn,D.needsUpdate=!0,v.renderBufferDirect(O,P,H,D,x,ee),D.side=gn):v.renderBufferDirect(O,P,H,D,x,ee),x.onAfterRender(v,P,O,H,D,ee)}function Ne(x,P,O){P.isScene!==!0&&(P=nt);const H=Se.get(x),D=c.state.lights,ee=c.state.shadowsArray,he=D.state.version,ye=me.getParameters(x,D.state,ee,P,O),ve=me.getProgramCacheKey(ye);let Ue=H.programs;H.environment=x.isMeshStandardMaterial?P.environment:null,H.fog=P.fog,H.envMap=(x.isMeshStandardMaterial?U:g).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Ue===void 0&&(x.addEventListener("dispose",Re),Ue=new Map,H.programs=Ue);let Oe=Ue.get(ve);if(Oe!==void 0){if(H.currentProgram===Oe&&H.lightsStateVersion===he)return De(x,ye),Oe}else ye.uniforms=me.getUniforms(x),x.onBeforeCompile(ye,v),Oe=me.acquireProgram(ye,ve),Ue.set(ve,Oe),H.uniforms=ye.uniforms;const Me=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Me.clippingPlanes=J.uniform),De(x,ye),H.needsLights=Ct(x),H.lightsStateVersion=he,H.needsLights&&(Me.ambientLightColor.value=D.state.ambient,Me.lightProbe.value=D.state.probe,Me.directionalLights.value=D.state.directional,Me.directionalLightShadows.value=D.state.directionalShadow,Me.spotLights.value=D.state.spot,Me.spotLightShadows.value=D.state.spotShadow,Me.rectAreaLights.value=D.state.rectArea,Me.ltc_1.value=D.state.rectAreaLTC1,Me.ltc_2.value=D.state.rectAreaLTC2,Me.pointLights.value=D.state.point,Me.pointLightShadows.value=D.state.pointShadow,Me.hemisphereLights.value=D.state.hemi,Me.directionalShadowMap.value=D.state.directionalShadowMap,Me.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Me.spotShadowMap.value=D.state.spotShadowMap,Me.spotLightMatrix.value=D.state.spotLightMatrix,Me.spotLightMap.value=D.state.spotLightMap,Me.pointShadowMap.value=D.state.pointShadowMap,Me.pointShadowMatrix.value=D.state.pointShadowMatrix),H.currentProgram=Oe,H.uniformsList=null,Oe}function ze(x){if(x.uniformsList===null){const P=x.currentProgram.getUniforms();x.uniformsList=Wa.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function De(x,P){const O=Se.get(x);O.outputColorSpace=P.outputColorSpace,O.batching=P.batching,O.batchingColor=P.batchingColor,O.instancing=P.instancing,O.instancingColor=P.instancingColor,O.instancingMorph=P.instancingMorph,O.skinning=P.skinning,O.morphTargets=P.morphTargets,O.morphNormals=P.morphNormals,O.morphColors=P.morphColors,O.morphTargetsCount=P.morphTargetsCount,O.numClippingPlanes=P.numClippingPlanes,O.numIntersection=P.numClipIntersection,O.vertexAlphas=P.vertexAlphas,O.vertexTangents=P.vertexTangents,O.toneMapping=P.toneMapping}function ht(x,P,O,H,D){P.isScene!==!0&&(P=nt),b.resetTextureUnits();const ee=P.fog,he=H.isMeshStandardMaterial?P.environment:null,ye=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ui,ve=(H.isMeshStandardMaterial?U:g).get(H.envMap||he),Ue=H.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Oe=!!O.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Me=!!O.morphAttributes.position,Je=!!O.morphAttributes.normal,ut=!!O.morphAttributes.color;let dt=Ln;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(dt=v.toneMapping);const Pt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,et=Pt!==void 0?Pt.length:0,Te=Se.get(H),un=c.state.lights;if(Q===!0&&(ge===!0||x!==y)){const Vt=x===y&&H.id===S;J.setState(H,x,Vt)}let tt=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==un.state.version||Te.outputColorSpace!==ye||D.isBatchedMesh&&Te.batching===!1||!D.isBatchedMesh&&Te.batching===!0||D.isBatchedMesh&&Te.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Te.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Te.instancing===!1||!D.isInstancedMesh&&Te.instancing===!0||D.isSkinnedMesh&&Te.skinning===!1||!D.isSkinnedMesh&&Te.skinning===!0||D.isInstancedMesh&&Te.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Te.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Te.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Te.instancingMorph===!1&&D.morphTexture!==null||Te.envMap!==ve||H.fog===!0&&Te.fog!==ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==Oe||Te.morphTargets!==Me||Te.morphNormals!==Je||Te.morphColors!==ut||Te.toneMapping!==dt||Te.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Te.__version=H.version);let Zt=Te.currentProgram;tt===!0&&(Zt=Ne(H,P,D));let ii=!1,Bt=!1,Vi=!1;const ft=Zt.getUniforms(),an=Te.uniforms;if(Ee.useProgram(Zt.program)&&(ii=!0,Bt=!0,Vi=!0),H.id!==S&&(S=H.id,Bt=!0),ii||y!==x){Ee.buffers.depth.getReversed()?(ie.copy(x.projectionMatrix),Gu(ie),ku(ie),ft.setValue(I,"projectionMatrix",ie)):ft.setValue(I,"projectionMatrix",x.projectionMatrix),ft.setValue(I,"viewMatrix",x.matrixWorldInverse);const Mn=ft.map.cameraPosition;Mn!==void 0&&Mn.setValue(I,Ce.setFromMatrixPosition(x.matrixWorld)),ke.logarithmicDepthBuffer&&ft.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,Bt=!0,Vi=!0)}if(D.isSkinnedMesh){ft.setOptional(I,D,"bindMatrix"),ft.setOptional(I,D,"bindMatrixInverse");const Vt=D.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ft.setValue(I,"boneTexture",Vt.boneTexture,b))}D.isBatchedMesh&&(ft.setOptional(I,D,"batchingTexture"),ft.setValue(I,"batchingTexture",D._matricesTexture,b),ft.setOptional(I,D,"batchingIdTexture"),ft.setValue(I,"batchingIdTexture",D._indirectTexture,b),ft.setOptional(I,D,"batchingColorTexture"),D._colorsTexture!==null&&ft.setValue(I,"batchingColorTexture",D._colorsTexture,b));const Wi=O.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&Ae.update(D,O,Zt),(Bt||Te.receiveShadow!==D.receiveShadow)&&(Te.receiveShadow=D.receiveShadow,ft.setValue(I,"receiveShadow",D.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(an.envMap.value=ve,an.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&P.environment!==null&&(an.envMapIntensity.value=P.environmentIntensity),Bt&&(ft.setValue(I,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&lt(an,Vi),ee&&H.fog===!0&&te.refreshFogUniforms(an,ee),te.refreshMaterialUniforms(an,H,k,j,c.state.transmissionRenderTarget[x.id]),Wa.upload(I,ze(Te),an,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Wa.upload(I,ze(Te),an,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(I,"center",D.center),ft.setValue(I,"modelViewMatrix",D.modelViewMatrix),ft.setValue(I,"normalMatrix",D.normalMatrix),ft.setValue(I,"modelMatrix",D.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Vt=H.uniformsGroups;for(let Mn=0,Sn=Vt.length;Mn<Sn;Mn++){const $s=Vt[Mn];z.update($s,Zt),z.bind($s,Zt)}}return Zt}function lt(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function Ct(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(x,P,O){Se.get(x.texture).__webglTexture=P,Se.get(x.depthTexture).__webglTexture=O;const H=Se.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=O===void 0,H.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,P){const O=Se.get(x);O.__webglFramebuffer=P,O.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,O=0){R=x,A=P,w=O;let H=!0,D=null,ee=!1,he=!1;if(x){const ve=Se.get(x);if(ve.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(ve.__webglFramebuffer===void 0)b.setupRenderTarget(x);else if(ve.__hasExternalTextures)b.rebindTextures(x,Se.get(x.texture).__webglTexture,Se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Me=x.depthTexture;if(ve.__boundDepthTexture!==Me){if(Me!==null&&Se.has(Me)&&(x.width!==Me.image.width||x.height!==Me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(x)}}const Ue=x.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(he=!0);const Oe=Se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Oe[P])?D=Oe[P][O]:D=Oe[P],ee=!0):x.samples>0&&b.useMultisampledRTT(x)===!1?D=Se.get(x).__webglMultisampledFramebuffer:Array.isArray(Oe)?D=Oe[O]:D=Oe,C.copy(x.viewport),B.copy(x.scissor),F=x.scissorTest}else C.copy(_e).multiplyScalar(k).floor(),B.copy(Ie).multiplyScalar(k).floor(),F=$e;if(Ee.bindFramebuffer(I.FRAMEBUFFER,D)&&H&&Ee.drawBuffers(x,D),Ee.viewport(C),Ee.scissor(B),Ee.setScissorTest(F),ee){const ve=Se.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+P,ve.__webglTexture,O)}else if(he){const ve=Se.get(x.texture),Ue=P||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,Ue)}S=-1},this.readRenderTargetPixels=function(x,P,O,H,D,ee,he){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){Ee.bindFramebuffer(I.FRAMEBUFFER,ye);try{const ve=x.texture,Ue=ve.format,Oe=ve.type;if(!ke.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-H&&O>=0&&O<=x.height-D&&I.readPixels(P,O,H,D,Le.convert(Ue),Le.convert(Oe),ee)}finally{const ve=R!==null?Se.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(x,P,O,H,D,ee,he){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&he!==void 0&&(ye=ye[he]),ye){const ve=x.texture,Ue=ve.format,Oe=ve.type;if(!ke.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=x.width-H&&O>=0&&O<=x.height-D){Ee.bindFramebuffer(I.FRAMEBUFFER,ye);const Me=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Me),I.bufferData(I.PIXEL_PACK_BUFFER,ee.byteLength,I.STREAM_READ),I.readPixels(P,O,H,D,Le.convert(Ue),Le.convert(Oe),0);const Je=R!==null?Se.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(I.FRAMEBUFFER,Je);const ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hu(I,ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Me),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ee),I.deleteBuffer(Me),I.deleteSync(ut),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,P=null,O=0){x.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-O),D=Math.floor(x.image.width*H),ee=Math.floor(x.image.height*H),he=P!==null?P.x:0,ye=P!==null?P.y:0;b.setTexture2D(x,0),I.copyTexSubImage2D(I.TEXTURE_2D,O,0,0,he,ye,D,ee),Ee.unbindTexture()},this.copyTextureToTexture=function(x,P,O=null,H=null,D=0){x.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],P=arguments[2],D=arguments[3]||0,O=null);let ee,he,ye,ve,Ue,Oe,Me,Je,ut;const dt=x.isCompressedTexture?x.mipmaps[D]:x.image;O!==null?(ee=O.max.x-O.min.x,he=O.max.y-O.min.y,ye=O.isBox3?O.max.z-O.min.z:1,ve=O.min.x,Ue=O.min.y,Oe=O.isBox3?O.min.z:0):(ee=dt.width,he=dt.height,ye=dt.depth||1,ve=0,Ue=0,Oe=0),H!==null?(Me=H.x,Je=H.y,ut=H.z):(Me=0,Je=0,ut=0);const Pt=Le.convert(P.format),et=Le.convert(P.type);let Te;P.isData3DTexture?(b.setTexture3D(P,0),Te=I.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(b.setTexture2DArray(P,0),Te=I.TEXTURE_2D_ARRAY):(b.setTexture2D(P,0),Te=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,P.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,P.unpackAlignment);const un=I.getParameter(I.UNPACK_ROW_LENGTH),tt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Zt=I.getParameter(I.UNPACK_SKIP_PIXELS),ii=I.getParameter(I.UNPACK_SKIP_ROWS),Bt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ve),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);const Vi=x.isDataArrayTexture||x.isData3DTexture,ft=P.isDataArrayTexture||P.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const an=Se.get(x),Wi=Se.get(P),Vt=Se.get(an.__renderTarget),Mn=Se.get(Wi.__renderTarget);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Sn=0;Sn<ye;Sn++)Vi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(x).__webglTexture,D,Oe+Sn),x.isDepthTexture?(ft&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,D,ut+Sn),I.blitFramebuffer(ve,Ue,ee,he,Me,Je,ee,he,I.DEPTH_BUFFER_BIT,I.NEAREST)):ft?I.copyTexSubImage3D(Te,D,Me,Je,ut+Sn,ve,Ue,ee,he):I.copyTexSubImage2D(Te,D,Me,Je,ut+Sn,ve,Ue,ee,he);Ee.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ft?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(Te,D,Me,Je,ut,ee,he,ye,Pt,et,dt.data):P.isCompressedArrayTexture?I.compressedTexSubImage3D(Te,D,Me,Je,ut,ee,he,ye,Pt,dt.data):I.texSubImage3D(Te,D,Me,Je,ut,ee,he,ye,Pt,et,dt):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,D,Me,Je,ee,he,Pt,et,dt.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,D,Me,Je,dt.width,dt.height,Pt,dt.data):I.texSubImage2D(I.TEXTURE_2D,D,Me,Je,ee,he,Pt,et,dt);I.pixelStorei(I.UNPACK_ROW_LENGTH,un),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ii),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bt),D===0&&P.generateMipmaps&&I.generateMipmap(Te),Ee.unbindTexture()},this.copyTextureToTexture3D=function(x,P,O=null,H=null,D=0){return x.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,H=arguments[1]||null,x=arguments[2],P=arguments[3],D=arguments[4]||0),ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,P,O,H,D)},this.initRenderTarget=function(x){Se.get(x).__webglFramebuffer===void 0&&b.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?b.setTextureCube(x,0):x.isData3DTexture?b.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?b.setTexture2DArray(x,0):b.setTexture2D(x,0),Ee.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Ee.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class Os{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new Os(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ep extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class tp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ms,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rt=new N;class Ka{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),a=ot(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ot(t,this.array),n=ot(n,this.array),a=ot(a,this.array),r=ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ka(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hs extends Fi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let _i;const Ki=new N,yi=new N,vi=new N,Mi=new Ge,Zi=new Ge,kl=new ct,Ia=new N,ji=new N,Da=new N,Yo=new Ge,Dr=new Ge,$o=new Ge;class Vl extends yt{constructor(e=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",_i===void 0){_i=new nn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tp(t,5);_i.setIndex([0,1,2,0,2,3]),_i.setAttribute("position",new Ka(n,3,0,!1)),_i.setAttribute("uv",new Ka(n,2,3,!1))}this.geometry=_i,this.material=e,this.center=new Ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yi.setFromMatrixScale(this.matrixWorld),kl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yi.multiplyScalar(-vi.z);const n=this.material.rotation;let a,r;n!==0&&(r=Math.cos(n),a=Math.sin(n));const s=this.center;Ua(Ia.set(-.5,-.5,0),vi,s,yi,a,r),Ua(ji.set(.5,-.5,0),vi,s,yi,a,r),Ua(Da.set(.5,.5,0),vi,s,yi,a,r),Yo.set(0,0),Dr.set(1,0),$o.set(1,1);let o=e.ray.intersectTriangle(Ia,ji,Da,!1,Ki);if(o===null&&(Ua(ji.set(-.5,.5,0),vi,s,yi,a,r),Dr.set(0,1),o=e.ray.intersectTriangle(Ia,Da,ji,!1,Ki),o===null))return;const l=e.ray.origin.distanceTo(Ki);l<e.near||l>e.far||t.push({distance:l,point:Ki.clone(),uv:qt.getInterpolation(Ki,Ia,ji,Da,Yo,Dr,$o,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ua(i,e,t,n,a,r){Mi.subVectors(i,t).addScalar(.5).multiply(n),a!==void 0?(Zi.x=r*Mi.x-a*Mi.y,Zi.y=a*Mi.x+r*Mi.y):Zi.copy(Mi),i.copy(e),i.x+=Zi.x,i.y+=Zi.y,i.applyMatrix4(kl)}class np extends At{constructor(e=null,t=1,n=1,a,r,s,o,l,u=kt,h=kt,f,d){super(null,s,o,l,u,h,a,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ko extends $t{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Si=new ct,Zo=new ct,Na=[],jo=new ti,ip=new ct,Ji=new Ye,Qi=new ha;class ea extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,ip)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Si),jo.copy(e.boundingBox).applyMatrix4(Si),this.boundingBox.union(jo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ha),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Si),Qi.copy(e.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(Qi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(e,t){const n=this.matrixWorld,a=this.count;if(Ji.geometry=this.geometry,Ji.material=this.material,Ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),e.ray.intersectsSphere(Qi)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Si),Zo.multiplyMatrices(n,Si),Ji.matrixWorld=Zo,Ji.raycast(e,Na);for(let s=0,o=Na.length;s<o;s++){const l=Na[s];l.instanceId=r,l.object=this,t.push(l)}Na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new np(new Float32Array(a*this.count),a,this.count,Is,on));const r=this.morphTexture.source.data.data;let s=0;for(let u=0;u<n.length;u++)s+=n[u];const o=this.geometry.morphTargetsRelative?1:1-s,l=a*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Gs extends At{constructor(e,t,n,a,r,s,o,l,u){super(e,t,n,a,r,s,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ei extends nn{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};const u=this;a=Math.floor(a),r=Math.floor(r);const h=[],f=[],d=[],p=[];let _=0;const M=[],m=n/2;let c=0;T(),s===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(p,2));function T(){const v=new N,L=new N;let A=0;const w=(t-e)/n;for(let R=0;R<=r;R++){const S=[],y=R/r,C=y*(t-e)+e;for(let B=0;B<=a;B++){const F=B/a,$=F*l+o,Z=Math.sin($),Y=Math.cos($);L.x=C*Z,L.y=-y*n+m,L.z=C*Y,f.push(L.x,L.y,L.z),v.set(Z,w,Y).normalize(),d.push(v.x,v.y,v.z),p.push(F,1-y),S.push(_++)}M.push(S)}for(let R=0;R<a;R++)for(let S=0;S<r;S++){const y=M[S][R],C=M[S+1][R],B=M[S+1][R+1],F=M[S][R+1];(e>0||S!==0)&&(h.push(y,C,F),A+=3),(t>0||S!==r-1)&&(h.push(C,B,F),A+=3)}u.addGroup(c,A,0),c+=A}function E(v){const L=_,A=new Ge,w=new N;let R=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let B=1;B<=a;B++)f.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),_++;const C=_;for(let B=0;B<=a;B++){const $=B/a*l+o,Z=Math.cos($),Y=Math.sin($);w.x=S*Y,w.y=m*y,w.z=S*Z,f.push(w.x,w.y,w.z),d.push(0,y,0),A.x=Z*.5+.5,A.y=Y*.5*y+.5,p.push(A.x,A.y),_++}for(let B=0;B<a;B++){const F=L+B,$=C+B;v===!0?h.push($,$+1,F):h.push($+1,$,F),R+=3}u.addGroup(c,R,v===!0?1:2),c+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ks extends ei{constructor(e=1,t=1,n=32,a=1,r=!1,s=0,o=Math.PI*2){super(0,e,t,n,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(e){return new ks(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vs extends nn{constructor(e=[],t=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:a};const r=[],s=[];o(a),u(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(T){const E=new N,v=new N,L=new N;for(let A=0;A<t.length;A+=3)p(t[A+0],E),p(t[A+1],v),p(t[A+2],L),l(E,v,L,T)}function l(T,E,v,L){const A=L+1,w=[];for(let R=0;R<=A;R++){w[R]=[];const S=T.clone().lerp(v,R/A),y=E.clone().lerp(v,R/A),C=A-R;for(let B=0;B<=C;B++)B===0&&R===A?w[R][B]=S:w[R][B]=S.clone().lerp(y,B/C)}for(let R=0;R<A;R++)for(let S=0;S<2*(A-R)-1;S++){const y=Math.floor(S/2);S%2===0?(d(w[R][y+1]),d(w[R+1][y]),d(w[R][y])):(d(w[R][y+1]),d(w[R+1][y+1]),d(w[R+1][y]))}}function u(T){const E=new N;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(T),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){const T=new N;for(let E=0;E<r.length;E+=3){T.x=r[E+0],T.y=r[E+1],T.z=r[E+2];const v=m(T)/2/Math.PI+.5,L=c(T)/Math.PI+.5;s.push(v,1-L)}_(),f()}function f(){for(let T=0;T<s.length;T+=6){const E=s[T+0],v=s[T+2],L=s[T+4],A=Math.max(E,v,L),w=Math.min(E,v,L);A>.9&&w<.1&&(E<.2&&(s[T+0]+=1),v<.2&&(s[T+2]+=1),L<.2&&(s[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function p(T,E){const v=T*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function _(){const T=new N,E=new N,v=new N,L=new N,A=new Ge,w=new Ge,R=new Ge;for(let S=0,y=0;S<r.length;S+=9,y+=6){T.set(r[S+0],r[S+1],r[S+2]),E.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),A.set(s[y+0],s[y+1]),w.set(s[y+2],s[y+3]),R.set(s[y+4],s[y+5]),L.copy(T).add(E).add(v).divideScalar(3);const C=m(L);M(A,y+0,T,C),M(w,y+2,E,C),M(R,y+4,v,C)}}function M(T,E,v,L){L<0&&T.x===1&&(s[E]=T.x-1),v.x===0&&v.z===0&&(s[E]=L/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function c(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.vertices,e.indices,e.radius,e.details)}}class tr extends Vs{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new tr(e.radius,e.detail)}}class Ws extends nn{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let u=0;const h=[],f=new N,d=new N,p=[],_=[],M=[],m=[];for(let c=0;c<=n;c++){const T=[],E=c/n;let v=0;c===0&&s===0?v=.5/t:c===n&&l===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){const A=L/t;f.x=-e*Math.cos(a+A*r)*Math.sin(s+E*o),f.y=e*Math.cos(s+E*o),f.z=e*Math.sin(a+A*r)*Math.sin(s+E*o),_.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),m.push(A+v,1-E),T.push(u++)}h.push(T)}for(let c=0;c<n;c++)for(let T=0;T<t;T++){const E=h[c][T+1],v=h[c][T],L=h[c+1][T],A=h[c+1][T+1];(c!==0||s>0)&&p.push(E,v,A),(c!==n-1||l<Math.PI)&&p.push(v,L,A)}this.setIndex(p),this.setAttribute("position",new wt(_,3)),this.setAttribute("normal",new wt(M,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _t extends Fi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wl extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ap extends Wl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ur=new ct,Jo=new N,Qo=new N;class rp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),Ur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ur),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ur)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class sp extends rp{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class op extends Wl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new sp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=el(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=el();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function el(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rs}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rs);const la=1e4,jn=[{id:"peintre",name:"Sami (Peintre)",role:"Artiste Peintre — Centre de Mellita",position:{x:-143.1,z:-1.5},shirtColor:14251863,pantsColor:3359061,hatColor:16708551,status:"Ouvert",greeting:"Bonjour ! Je suis Sami, artiste peintre à Mellita. Je peins les couchers de soleil, les maisons blanches et la mer de Kerkennah.",offers:[{id:"p1",name:"Tableau Coucher de soleil Kerkennah",price:120},{id:"p2",name:"Portrait personnalisé",price:85},{id:"p3",name:"Atelier peinture (1h)",price:45}]},{id:"marin",name:"Ammi Salah (Marin)",role:"Marin-Pêcheur — Mellita / El Gharbi",position:{x:42.2,z:-45},shirtColor:482151,pantsColor:1976635,hatColor:15193781,status:"Ouvert",greeting:"Marhaba ! Je suis Ammi Salah, marin de Kerkennah. Je propose des sorties en flouka, de la pêche traditionnelle et du poisson frais.",offers:[{id:"m1",name:"Excursion en barque flouka (2h)",price:75},{id:"m2",name:"Poulpe frais de Kerkennah (1 kg)",price:42},{id:"m3",name:"Initiation pêche à la Charfiya",price:60}]},{id:"medecin",name:"Dr. Nadia (Médecin)",role:"Médecin — Hôpital / Dispensaire de Mellita",position:{x:-287.4,z:-33.5},shirtColor:16777215,pantsColor:1483594,hatColor:16777215,status:"Ouvert",greeting:"Bonjour ! Je suis Dr. Nadia à l’Hôpital / Dispensaire de Mellita. Je veille sur la santé des habitants et des visiteurs.",offers:[{id:"d1",name:"Consultation médicale",price:35},{id:"d2",name:"Trousse de premiers secours",price:50},{id:"d3",name:"Bilan de santé complet",price:90}]},{id:"prof1",name:"Prof. Ali (Professeur)",role:"Professeur — École Primaire de Mellita",position:{x:-302.5,z:42.5},shirtColor:959977,pantsColor:1976635,hatColor:16316143,status:"Ouvert",greeting:"Bienvenue à l’École de Mellita ! Je suis Professeur Ali. Je donne des cours de langues, de soutien scolaire et je partage l’histoire de Kerkennah.",offers:[{id:"a1",name:"Cours d’arabe / français (1h)",price:40},{id:"a2",name:"Guide historique Cercina & Mellita",price:25},{id:"a3",name:"Soutien scolaire individuel",price:35}]},{id:"prof2",name:"Prof. Sonia (Professeure)",role:"Professeure — École Primaire de Mellita",position:{x:-295.5,z:42.5},shirtColor:9133302,pantsColor:1976635,hatColor:16316143,status:"Ouvert",greeting:"Bonjour ! Je suis Professeure Sonia à l’École de Mellita. J’enseigne les sciences, l’écologie marine de Kerkennah et l’informatique.",offers:[{id:"s1",name:"Atelier écologie marine & posidonie",price:35},{id:"s2",name:"Cours initiation informatique (1h)",price:45},{id:"s3",name:"Cahier pédagogique de l’île",price:20}]}],up=34.651481,cp=11.032184,hp=JSON.parse('[{"x":137.7,"z":-9.5,"amenity":null,"name":null},{"x":273.6,"z":-92.4,"amenity":"bank","name":"الاتحاد الدولي للبنوك"},{"x":7.2,"z":132.8,"amenity":null,"name":null},{"x":28.9,"z":125.2,"amenity":null,"name":null},{"x":37,"z":117.2,"amenity":null,"name":null},{"x":43.4,"z":122,"amenity":null,"name":null},{"x":59.4,"z":114,"amenity":null,"name":null},{"x":23.3,"z":107.5,"amenity":null,"name":null},{"x":16.8,"z":76.5,"amenity":null,"name":null},{"x":50.2,"z":70.5,"amenity":null,"name":null},{"x":42.6,"z":88.9,"amenity":null,"name":null},{"x":52.3,"z":86.9,"amenity":null,"name":null},{"x":31.4,"z":89.9,"amenity":null,"name":null},{"x":-14,"z":54.6,"amenity":null,"name":null},{"x":-21.7,"z":38.8,"amenity":null,"name":null},{"x":30.5,"z":14,"amenity":null,"name":null},{"x":20.8,"z":15.3,"amenity":null,"name":null},{"x":17.4,"z":123.5,"amenity":null,"name":null},{"x":79.6,"z":105,"amenity":null,"name":null},{"x":91.2,"z":99.5,"amenity":null,"name":null},{"x":76.4,"z":89.8,"amenity":null,"name":null},{"x":96.8,"z":78,"amenity":null,"name":null},{"x":112.5,"z":97.6,"amenity":null,"name":null},{"x":126.6,"z":94.5,"amenity":null,"name":null},{"x":120.7,"z":83.1,"amenity":null,"name":null},{"x":142.6,"z":86.8,"amenity":null,"name":null},{"x":162,"z":95.1,"amenity":null,"name":null},{"x":151.5,"z":98.2,"amenity":null,"name":null},{"x":175.7,"z":121.9,"amenity":null,"name":null},{"x":191.5,"z":103.6,"amenity":null,"name":null},{"x":191.1,"z":96.2,"amenity":null,"name":null},{"x":176.4,"z":83.9,"amenity":null,"name":null},{"x":184,"z":73.8,"amenity":null,"name":null},{"x":193,"z":75.4,"amenity":null,"name":null},{"x":199.6,"z":69.7,"amenity":null,"name":null},{"x":162.9,"z":62.7,"amenity":null,"name":null},{"x":158.8,"z":38.9,"amenity":null,"name":null},{"x":143.6,"z":62.5,"amenity":null,"name":null},{"x":129.5,"z":51.7,"amenity":null,"name":null},{"x":133.4,"z":121.3,"amenity":null,"name":null},{"x":147.7,"z":164.3,"amenity":null,"name":null},{"x":185.9,"z":142.4,"amenity":null,"name":null},{"x":88.2,"z":37.7,"amenity":null,"name":null},{"x":67.7,"z":59.6,"amenity":null,"name":null},{"x":81.7,"z":64.8,"amenity":null,"name":null},{"x":54.6,"z":43.6,"amenity":null,"name":null},{"x":68.3,"z":40,"amenity":null,"name":null},{"x":120.1,"z":41.3,"amenity":null,"name":null},{"x":130.5,"z":32,"amenity":null,"name":null},{"x":74.1,"z":-4,"amenity":null,"name":null},{"x":92.8,"z":-18,"amenity":null,"name":null},{"x":119,"z":-9.9,"amenity":null,"name":null},{"x":168.6,"z":-22.6,"amenity":null,"name":null},{"x":181,"z":-30.9,"amenity":null,"name":null},{"x":185.5,"z":-22.4,"amenity":null,"name":null},{"x":185.5,"z":-10.8,"amenity":null,"name":null},{"x":152.1,"z":-25.4,"amenity":null,"name":null},{"x":-152.9,"z":131,"amenity":null,"name":null},{"x":-156.3,"z":116.2,"amenity":null,"name":null},{"x":-153.6,"z":108.7,"amenity":null,"name":null},{"x":-165.1,"z":130.6,"amenity":null,"name":null},{"x":-168,"z":140.2,"amenity":null,"name":null},{"x":-171.3,"z":147,"amenity":null,"name":null},{"x":-145.5,"z":71.4,"amenity":null,"name":null},{"x":-143.9,"z":84.4,"amenity":null,"name":null},{"x":-139.4,"z":105.8,"amenity":null,"name":null},{"x":-129.5,"z":104.1,"amenity":null,"name":null},{"x":-132.6,"z":126.3,"amenity":null,"name":null},{"x":-121.5,"z":121.8,"amenity":null,"name":null},{"x":-102.3,"z":93.7,"amenity":null,"name":null},{"x":-117.8,"z":97.8,"amenity":null,"name":null},{"x":-93.1,"z":108.4,"amenity":null,"name":null},{"x":-87.1,"z":110,"amenity":null,"name":null},{"x":-121.2,"z":67.7,"amenity":null,"name":null},{"x":-101.7,"z":69.2,"amenity":null,"name":null},{"x":-108.7,"z":56.4,"amenity":null,"name":null},{"x":-81,"z":65.6,"amenity":null,"name":null},{"x":-53.1,"z":84.9,"amenity":null,"name":null},{"x":-67.9,"z":85.9,"amenity":null,"name":null},{"x":-69.5,"z":77.7,"amenity":null,"name":null},{"x":-80.4,"z":91,"amenity":null,"name":null},{"x":-69.5,"z":104.8,"amenity":null,"name":null},{"x":-55.2,"z":35.4,"amenity":null,"name":null},{"x":-38.2,"z":81,"amenity":null,"name":null},{"x":-30.6,"z":71.4,"amenity":null,"name":null},{"x":-27.1,"z":101.8,"amenity":null,"name":null},{"x":-17.6,"z":109.8,"amenity":null,"name":null},{"x":-19.3,"z":127.2,"amenity":null,"name":null},{"x":-36,"z":122.6,"amenity":null,"name":null},{"x":-42.2,"z":125.3,"amenity":null,"name":null},{"x":-49.8,"z":126.9,"amenity":null,"name":null},{"x":-41.6,"z":114.1,"amenity":null,"name":null},{"x":-46.6,"z":103.8,"amenity":null,"name":null},{"x":-10.3,"z":146.1,"amenity":null,"name":null},{"x":-18.2,"z":148.7,"amenity":null,"name":null},{"x":-25.6,"z":150.8,"amenity":null,"name":null},{"x":-54.3,"z":156.3,"amenity":null,"name":null},{"x":-64.6,"z":147.4,"amenity":null,"name":null},{"x":-73.7,"z":163.8,"amenity":null,"name":null},{"x":-64.7,"z":126,"amenity":null,"name":null},{"x":-116.2,"z":139.9,"amenity":null,"name":null},{"x":-123.2,"z":146.6,"amenity":null,"name":null},{"x":-113.8,"z":150.4,"amenity":null,"name":null},{"x":-90.3,"z":136,"amenity":null,"name":null},{"x":-100.7,"z":150,"amenity":null,"name":null},{"x":-99.4,"z":158.5,"amenity":null,"name":null},{"x":-86.9,"z":143.3,"amenity":null,"name":null},{"x":-83.7,"z":149.3,"amenity":null,"name":null},{"x":-94.8,"z":168.5,"amenity":null,"name":null},{"x":-171.8,"z":171.2,"amenity":null,"name":null},{"x":-141,"z":217.8,"amenity":null,"name":null},{"x":-131.8,"z":230.9,"amenity":null,"name":null},{"x":-139.8,"z":246.9,"amenity":null,"name":null},{"x":-122.6,"z":265.4,"amenity":null,"name":null},{"x":-115.3,"z":262.3,"amenity":null,"name":null},{"x":-133.6,"z":273.4,"amenity":null,"name":null},{"x":-144.9,"z":289.1,"amenity":null,"name":null},{"x":-171.7,"z":283.4,"amenity":null,"name":null},{"x":-193.8,"z":253.7,"amenity":null,"name":null},{"x":-191.2,"z":271,"amenity":null,"name":null},{"x":-263.9,"z":241.4,"amenity":null,"name":null},{"x":-186.5,"z":284.4,"amenity":null,"name":null},{"x":-195.2,"z":288.9,"amenity":null,"name":null},{"x":-210.5,"z":282.7,"amenity":null,"name":null},{"x":-159.6,"z":294.3,"amenity":null,"name":null},{"x":-127.5,"z":290,"amenity":null,"name":null},{"x":-96.2,"z":323,"amenity":null,"name":null},{"x":-106.3,"z":301.3,"amenity":null,"name":null},{"x":-65.6,"z":300.7,"amenity":null,"name":null},{"x":-67.4,"z":295.1,"amenity":null,"name":null},{"x":-72.7,"z":282.3,"amenity":null,"name":null},{"x":-131.4,"z":348.1,"amenity":null,"name":null},{"x":-210,"z":359.6,"amenity":null,"name":null},{"x":-227.1,"z":362.6,"amenity":null,"name":null},{"x":-243.7,"z":330.6,"amenity":null,"name":null},{"x":-254.9,"z":320.2,"amenity":null,"name":null},{"x":-232.3,"z":324.6,"amenity":null,"name":null},{"x":-283,"z":331,"amenity":null,"name":null},{"x":-211.5,"z":485.2,"amenity":null,"name":null},{"x":-124,"z":445,"amenity":null,"name":null},{"x":-125,"z":478.5,"amenity":null,"name":null},{"x":-54.5,"z":361,"amenity":null,"name":null},{"x":-59.1,"z":388.5,"amenity":null,"name":null},{"x":-71.7,"z":342.4,"amenity":null,"name":null},{"x":-104.9,"z":358.1,"amenity":null,"name":null},{"x":-92.9,"z":353.2,"amenity":null,"name":null},{"x":-132.7,"z":386.5,"amenity":null,"name":null},{"x":-107.3,"z":375.1,"amenity":null,"name":null},{"x":-119,"z":374,"amenity":null,"name":null},{"x":-58.7,"z":433.5,"amenity":null,"name":null},{"x":-44.5,"z":423.6,"amenity":null,"name":null},{"x":-2,"z":408.6,"amenity":null,"name":null},{"x":-17.1,"z":426.7,"amenity":null,"name":null},{"x":21.4,"z":449.7,"amenity":null,"name":null},{"x":54.2,"z":407.8,"amenity":null,"name":null},{"x":60.6,"z":439,"amenity":null,"name":null},{"x":47.5,"z":429.2,"amenity":null,"name":null},{"x":46.7,"z":381.7,"amenity":null,"name":null},{"x":-43.9,"z":404.2,"amenity":null,"name":null},{"x":142.3,"z":447.3,"amenity":null,"name":null},{"x":137.3,"z":388,"amenity":null,"name":null},{"x":140.8,"z":399,"amenity":null,"name":null},{"x":129.2,"z":368.2,"amenity":null,"name":null},{"x":117.9,"z":411.2,"amenity":null,"name":null},{"x":86,"z":367,"amenity":null,"name":null},{"x":97.8,"z":345.7,"amenity":null,"name":null},{"x":120.6,"z":345.5,"amenity":null,"name":null},{"x":67,"z":348.6,"amenity":null,"name":null},{"x":188.4,"z":358.4,"amenity":null,"name":null},{"x":171.2,"z":378.9,"amenity":null,"name":null},{"x":254.7,"z":326.2,"amenity":null,"name":null},{"x":242.2,"z":300.4,"amenity":null,"name":null},{"x":352.8,"z":350.5,"amenity":null,"name":null},{"x":252,"z":237.1,"amenity":null,"name":null},{"x":241,"z":221.9,"amenity":null,"name":null},{"x":241.8,"z":209,"amenity":null,"name":null},{"x":286.8,"z":195.1,"amenity":null,"name":null},{"x":307.5,"z":141.3,"amenity":null,"name":null},{"x":304.5,"z":163.1,"amenity":null,"name":null},{"x":318.6,"z":103.8,"amenity":null,"name":null},{"x":301.6,"z":114.3,"amenity":null,"name":null},{"x":287.9,"z":123.6,"amenity":null,"name":null},{"x":249.3,"z":151.9,"amenity":null,"name":null},{"x":264.5,"z":141.6,"amenity":null,"name":null},{"x":227.2,"z":182.6,"amenity":null,"name":null},{"x":239.7,"z":189.4,"amenity":null,"name":null},{"x":223.1,"z":176.9,"amenity":null,"name":null},{"x":236.3,"z":154.9,"amenity":null,"name":null},{"x":234.7,"z":139.3,"amenity":null,"name":null},{"x":219.9,"z":147.1,"amenity":null,"name":null},{"x":270.1,"z":213.2,"amenity":null,"name":null},{"x":270.3,"z":255.8,"amenity":null,"name":null},{"x":159.8,"z":207.6,"amenity":null,"name":null},{"x":197,"z":224.5,"amenity":null,"name":null},{"x":211.3,"z":244,"amenity":null,"name":null},{"x":193.1,"z":249.3,"amenity":null,"name":null},{"x":236.5,"z":83,"amenity":null,"name":null},{"x":225.7,"z":83.5,"amenity":null,"name":null},{"x":144.6,"z":303.8,"amenity":null,"name":null},{"x":145.2,"z":242.3,"amenity":null,"name":null},{"x":131.2,"z":235.9,"amenity":null,"name":null},{"x":130.6,"z":247.5,"amenity":null,"name":null},{"x":124.3,"z":260.4,"amenity":null,"name":null},{"x":157.8,"z":260.5,"amenity":null,"name":null},{"x":141.3,"z":269.4,"amenity":null,"name":null},{"x":103.5,"z":279.3,"amenity":null,"name":null},{"x":130,"z":279.4,"amenity":null,"name":null},{"x":96.7,"z":248.8,"amenity":null,"name":null},{"x":-268.2,"z":383,"amenity":null,"name":null},{"x":-370.7,"z":119.2,"amenity":null,"name":null},{"x":-366.1,"z":128.5,"amenity":null,"name":null},{"x":-347.8,"z":130,"amenity":null,"name":null},{"x":-379.7,"z":123.8,"amenity":null,"name":null},{"x":-375,"z":133.3,"amenity":null,"name":null},{"x":-365.9,"z":145,"amenity":null,"name":null},{"x":-377.9,"z":104.3,"amenity":null,"name":null},{"x":-386.9,"z":108.9,"amenity":null,"name":null},{"x":-390.7,"z":90.8,"amenity":null,"name":null},{"x":-398.3,"z":75.1,"amenity":null,"name":null},{"x":-403.7,"z":64.7,"amenity":null,"name":null},{"x":-404,"z":50.8,"amenity":null,"name":null},{"x":-413.1,"z":56.1,"amenity":null,"name":null},{"x":-363.4,"z":87.5,"amenity":null,"name":null},{"x":-364.7,"z":64.7,"amenity":null,"name":null},{"x":-371.3,"z":78.7,"amenity":null,"name":null},{"x":-379.4,"z":62.1,"amenity":null,"name":null},{"x":-382.2,"z":50.7,"amenity":null,"name":null},{"x":-345,"z":25.3,"amenity":null,"name":null},{"x":-356.3,"z":38.3,"amenity":null,"name":null},{"x":-435.6,"z":67.4,"amenity":null,"name":null},{"x":-435.1,"z":80.6,"amenity":null,"name":null},{"x":-426.9,"z":74.8,"amenity":null,"name":null},{"x":-425,"z":89.1,"amenity":null,"name":null},{"x":-419,"z":100.3,"amenity":null,"name":null},{"x":-417.6,"z":116.4,"amenity":null,"name":null},{"x":-407.9,"z":109.4,"amenity":null,"name":null},{"x":-401.7,"z":120.7,"amenity":null,"name":null},{"x":-412.8,"z":125.8,"amenity":null,"name":null},{"x":-395.8,"z":135.5,"amenity":null,"name":null},{"x":-386.9,"z":151.9,"amenity":null,"name":null},{"x":-395.2,"z":161.7,"amenity":null,"name":null},{"x":-403.3,"z":145.3,"amenity":null,"name":null},{"x":-404.8,"z":134.6,"amenity":null,"name":null},{"x":-138.9,"z":-8.1,"amenity":null,"name":null},{"x":-119.5,"z":-9.8,"amenity":null,"name":null},{"x":-108.9,"z":-2.5,"amenity":null,"name":null},{"x":-120,"z":5.5,"amenity":null,"name":null},{"x":-127.8,"z":3.4,"amenity":null,"name":null},{"x":-138.3,"z":4.2,"amenity":null,"name":null},{"x":-95.3,"z":-2.7,"amenity":null,"name":null},{"x":-90.9,"z":-9.4,"amenity":null,"name":null},{"x":-81.9,"z":-8.5,"amenity":null,"name":null},{"x":-71.7,"z":-6.6,"amenity":null,"name":null},{"x":-80.2,"z":9.6,"amenity":null,"name":null},{"x":-91.7,"z":11.1,"amenity":null,"name":null},{"x":-87.5,"z":19.9,"amenity":null,"name":null},{"x":-66.2,"z":-15.1,"amenity":null,"name":null},{"x":-97.8,"z":22.6,"amenity":null,"name":null},{"x":-112.3,"z":15.6,"amenity":null,"name":null},{"x":-104.7,"z":28.7,"amenity":null,"name":null},{"x":-118.9,"z":32.3,"amenity":null,"name":null},{"x":-133.7,"z":51.4,"amenity":null,"name":null},{"x":-19.9,"z":364.7,"amenity":null,"name":null},{"x":-29.2,"z":361.5,"amenity":null,"name":null},{"x":31.5,"z":347.1,"amenity":null,"name":null},{"x":12.8,"z":364.1,"amenity":null,"name":null},{"x":41,"z":328,"amenity":null,"name":null},{"x":33.6,"z":326.2,"amenity":null,"name":null},{"x":51.3,"z":320,"amenity":null,"name":null},{"x":50.3,"z":334.1,"amenity":null,"name":null},{"x":62,"z":304.7,"amenity":null,"name":null},{"x":12.2,"z":329.8,"amenity":null,"name":null},{"x":-3.5,"z":341,"amenity":null,"name":null},{"x":-11.2,"z":339,"amenity":null,"name":null},{"x":-21.6,"z":329,"amenity":null,"name":null},{"x":-11.6,"z":315.8,"amenity":null,"name":null},{"x":5.4,"z":316,"amenity":null,"name":null},{"x":-40.9,"z":337.3,"amenity":null,"name":null},{"x":-39.7,"z":319.6,"amenity":null,"name":null},{"x":-38.9,"z":313.2,"amenity":null,"name":null},{"x":-27.6,"z":300.9,"amenity":null,"name":null},{"x":-3.6,"z":296.5,"amenity":null,"name":null},{"x":14.9,"z":293.9,"amenity":null,"name":null},{"x":30.9,"z":299.7,"amenity":null,"name":null},{"x":9.7,"z":270.6,"amenity":null,"name":null},{"x":39.5,"z":259.2,"amenity":null,"name":null},{"x":54.7,"z":277,"amenity":null,"name":null},{"x":68.5,"z":262.3,"amenity":null,"name":null},{"x":66.2,"z":278.5,"amenity":null,"name":null},{"x":78.9,"z":278.5,"amenity":null,"name":null},{"x":65.1,"z":288.4,"amenity":null,"name":null},{"x":8.3,"z":245.2,"amenity":null,"name":null},{"x":-104.9,"z":257.7,"amenity":null,"name":null},{"x":-52.8,"z":252.6,"amenity":null,"name":null},{"x":-30.5,"z":250,"amenity":null,"name":null},{"x":-42.6,"z":251,"amenity":null,"name":null},{"x":-49.7,"z":266.2,"amenity":null,"name":null},{"x":-59.5,"z":235.5,"amenity":null,"name":null},{"x":-560.8,"z":194.6,"amenity":null,"name":null},{"x":-534.2,"z":191.9,"amenity":null,"name":null},{"x":-545.5,"z":167.5,"amenity":null,"name":null},{"x":-561.6,"z":138.4,"amenity":null,"name":null},{"x":-517.6,"z":146.6,"amenity":null,"name":null},{"x":-531.1,"z":142.5,"amenity":null,"name":null},{"x":-486.7,"z":188.9,"amenity":null,"name":null},{"x":-449.6,"z":200.9,"amenity":null,"name":null},{"x":-507.8,"z":120.2,"amenity":null,"name":null},{"x":-489.7,"z":108.7,"amenity":null,"name":null},{"x":-477.8,"z":149.9,"amenity":null,"name":null},{"x":-469.5,"z":168.2,"amenity":null,"name":null},{"x":-424,"z":174.4,"amenity":null,"name":null},{"x":-428.3,"z":165.2,"amenity":null,"name":null},{"x":-417.1,"z":159.6,"amenity":null,"name":null},{"x":-428.8,"z":152.5,"amenity":null,"name":null},{"x":-434.4,"z":140.6,"amenity":null,"name":null},{"x":-438,"z":132.2,"amenity":null,"name":null},{"x":-438.3,"z":119.3,"amenity":null,"name":null},{"x":-448.1,"z":124.4,"amenity":null,"name":null},{"x":-443.3,"z":109.4,"amenity":null,"name":null},{"x":-453.1,"z":114.4,"amenity":null,"name":null},{"x":-448.6,"z":98.7,"amenity":null,"name":null},{"x":-458.6,"z":103.6,"amenity":null,"name":null},{"x":-453.3,"z":88.5,"amenity":null,"name":null},{"x":-458.3,"z":78.8,"amenity":null,"name":null},{"x":-463.4,"z":93.2,"amenity":null,"name":null},{"x":-469.3,"z":83.8,"amenity":null,"name":null},{"x":-476.6,"z":84.8,"amenity":null,"name":null},{"x":-502.5,"z":230.1,"amenity":null,"name":null},{"x":-501.1,"z":246.2,"amenity":null,"name":null},{"x":-406.4,"z":182.6,"amenity":null,"name":null},{"x":-387,"z":171.7,"amenity":null,"name":null},{"x":-375.4,"z":181.6,"amenity":null,"name":null},{"x":-397,"z":190.7,"amenity":null,"name":null},{"x":-370.9,"z":164.2,"amenity":null,"name":null},{"x":-341.1,"z":175.9,"amenity":null,"name":null},{"x":-323.9,"z":167,"amenity":null,"name":null},{"x":-294.2,"z":219.5,"amenity":null,"name":null},{"x":-307.5,"z":192,"amenity":null,"name":null},{"x":-559.7,"z":467.9,"amenity":null,"name":null},{"x":-552.2,"z":312.9,"amenity":null,"name":null},{"x":-545.3,"z":326.6,"amenity":null,"name":null},{"x":-540,"z":345,"amenity":null,"name":null},{"x":-497.7,"z":376.8,"amenity":null,"name":null},{"x":-536.8,"z":368.5,"amenity":null,"name":null},{"x":-529.7,"z":383.9,"amenity":null,"name":null},{"x":-536.1,"z":402,"amenity":null,"name":null},{"x":-559.9,"z":422.1,"amenity":null,"name":null},{"x":-567.8,"z":399.3,"amenity":null,"name":null},{"x":-217.4,"z":-271.3,"amenity":null,"name":null},{"x":-217.4,"z":-256.4,"amenity":null,"name":null},{"x":-222.8,"z":-252.6,"amenity":null,"name":null},{"x":-199.5,"z":-253.8,"amenity":null,"name":null},{"x":-182.6,"z":-272.3,"amenity":null,"name":null},{"x":-153.7,"z":-272.5,"amenity":null,"name":null},{"x":-188,"z":-315.1,"amenity":null,"name":null},{"x":-291.5,"z":-49.7,"amenity":null,"name":null},{"x":-268.8,"z":-59.1,"amenity":null,"name":null},{"x":-257.5,"z":-67.5,"amenity":null,"name":null},{"x":-257.9,"z":-59.2,"amenity":null,"name":null},{"x":-250.8,"z":-53.1,"amenity":null,"name":null},{"x":-249.1,"z":-69.7,"amenity":null,"name":null},{"x":-245.5,"z":-61.5,"amenity":null,"name":null},{"x":-207.1,"z":-69.6,"amenity":null,"name":null},{"x":-191.9,"z":-72.1,"amenity":null,"name":null},{"x":-212.7,"z":-46.7,"amenity":null,"name":null},{"x":-197.9,"z":-48.4,"amenity":null,"name":null},{"x":-186.5,"z":-49.1,"amenity":null,"name":null},{"x":-309.1,"z":-45.9,"amenity":null,"name":null},{"x":-302.7,"z":-33.6,"amenity":null,"name":null},{"x":-320.6,"z":-39.5,"amenity":null,"name":null},{"x":-333.7,"z":-34.2,"amenity":null,"name":null},{"x":-359.9,"z":-14.4,"amenity":null,"name":null},{"x":-348.3,"z":-20.4,"amenity":null,"name":null},{"x":-349.4,"z":-16.9,"amenity":null,"name":null},{"x":-356.6,"z":-11.3,"amenity":null,"name":null},{"x":-392.5,"z":-2.3,"amenity":null,"name":null},{"x":41.9,"z":-58.6,"amenity":null,"name":null},{"x":24.3,"z":-56.4,"amenity":null,"name":null},{"x":10.3,"z":-57.8,"amenity":null,"name":null},{"x":0.6,"z":-56.3,"amenity":null,"name":null},{"x":0,"z":-77.1,"amenity":null,"name":null},{"x":-3,"z":-93.1,"amenity":null,"name":null},{"x":11.7,"z":-103.1,"amenity":null,"name":null},{"x":39.4,"z":-97.2,"amenity":null,"name":null},{"x":47.8,"z":-79.9,"amenity":null,"name":null},{"x":56.1,"z":-79.9,"amenity":null,"name":null},{"x":62.2,"z":-61.8,"amenity":null,"name":null},{"x":211.7,"z":157.6,"amenity":null,"name":null},{"x":-17.1,"z":244.8,"amenity":null,"name":null},{"x":-20.3,"z":232.6,"amenity":null,"name":null},{"x":-46.1,"z":224.5,"amenity":null,"name":null},{"x":-38.8,"z":215.5,"amenity":null,"name":null},{"x":-22.7,"z":190.8,"amenity":null,"name":null},{"x":-28.1,"z":197.6,"amenity":null,"name":null},{"x":-11.4,"z":209,"amenity":null,"name":null},{"x":-10.2,"z":200,"amenity":null,"name":null},{"x":-9.1,"z":177.9,"amenity":null,"name":null},{"x":1.7,"z":186.5,"amenity":null,"name":null},{"x":-65.6,"z":206,"amenity":null,"name":null},{"x":-74.5,"z":196.8,"amenity":null,"name":null},{"x":-69.8,"z":188.5,"amenity":null,"name":null},{"x":-89,"z":194.2,"amenity":null,"name":null},{"x":-82,"z":220,"amenity":null,"name":null},{"x":-104.2,"z":226.6,"amenity":null,"name":null},{"x":-114.6,"z":213.7,"amenity":null,"name":null},{"x":-106.3,"z":209.4,"amenity":null,"name":null},{"x":-111.4,"z":199.6,"amenity":null,"name":null},{"x":-100.2,"z":187.4,"amenity":null,"name":null},{"x":28.3,"z":211,"amenity":null,"name":null},{"x":24,"z":200.1,"amenity":null,"name":null},{"x":37.8,"z":212.2,"amenity":null,"name":null},{"x":49.2,"z":204.8,"amenity":null,"name":null},{"x":48,"z":196,"amenity":null,"name":null},{"x":59.1,"z":181.9,"amenity":null,"name":null},{"x":61.4,"z":189.7,"amenity":null,"name":null},{"x":77.5,"z":192,"amenity":null,"name":null},{"x":86,"z":179.1,"amenity":null,"name":null},{"x":89.8,"z":193.9,"amenity":null,"name":null},{"x":76.1,"z":174.8,"amenity":null,"name":null},{"x":110.7,"z":195.1,"amenity":null,"name":null},{"x":119.9,"z":187.7,"amenity":null,"name":null},{"x":98.9,"z":121.7,"amenity":null,"name":null},{"x":82.9,"z":128.4,"amenity":null,"name":null},{"x":98.9,"z":145.4,"amenity":null,"name":null},{"x":81.3,"z":150.4,"amenity":null,"name":null},{"x":75.7,"z":160.8,"amenity":null,"name":null},{"x":42.4,"z":177.4,"amenity":null,"name":null},{"x":36.3,"z":161.7,"amenity":null,"name":null},{"x":50.9,"z":164.1,"amenity":null,"name":null},{"x":45.5,"z":150.8,"amenity":null,"name":null},{"x":23.8,"z":152.9,"amenity":null,"name":null},{"x":55.4,"z":173.9,"amenity":null,"name":null},{"x":26.1,"z":174.5,"amenity":null,"name":null},{"x":73.9,"z":210.1,"amenity":null,"name":null},{"x":67.8,"z":214.6,"amenity":null,"name":null},{"x":87.5,"z":203.3,"amenity":null,"name":null},{"x":96.5,"z":214.8,"amenity":null,"name":null},{"x":84.9,"z":228.5,"amenity":null,"name":null},{"x":55.5,"z":234.5,"amenity":null,"name":null},{"x":70.7,"z":237,"amenity":null,"name":null},{"x":71.9,"z":228.4,"amenity":null,"name":null},{"x":100.4,"z":222.2,"amenity":null,"name":null},{"x":-546.1,"z":232.9,"amenity":null,"name":null},{"x":-530.5,"z":237.9,"amenity":null,"name":null},{"x":-560.7,"z":254,"amenity":null,"name":null},{"x":-548.3,"z":270.1,"amenity":null,"name":null},{"x":-539.8,"z":286.4,"amenity":null,"name":null},{"x":-555.8,"z":293.5,"amenity":null,"name":null},{"x":-526.1,"z":350,"amenity":null,"name":null},{"x":-46,"z":-44.8,"amenity":null,"name":null},{"x":-57.5,"z":-53.3,"amenity":null,"name":null},{"x":-77.7,"z":-65.7,"amenity":null,"name":null},{"x":-64,"z":-70.3,"amenity":null,"name":null},{"x":-77.8,"z":-79.5,"amenity":null,"name":null},{"x":-55.6,"z":-79.1,"amenity":null,"name":null},{"x":-49.1,"z":-71.3,"amenity":null,"name":null},{"x":-27.8,"z":-81.7,"amenity":null,"name":null},{"x":-39.9,"z":-98.3,"amenity":null,"name":null},{"x":-28.4,"z":-71.7,"amenity":null,"name":null},{"x":-119.4,"z":-43.5,"amenity":null,"name":null},{"x":-93.1,"z":-42.6,"amenity":null,"name":null},{"x":-97.5,"z":-51.7,"amenity":null,"name":null},{"x":-94.5,"z":-52,"amenity":null,"name":null},{"x":-126.2,"z":-64.7,"amenity":null,"name":null},{"x":-121.1,"z":-74.2,"amenity":null,"name":null},{"x":-144.1,"z":-55,"amenity":null,"name":null},{"x":-164.5,"z":-51.1,"amenity":null,"name":null},{"x":-175.1,"z":-68.6,"amenity":null,"name":null},{"x":-174.6,"z":-80.3,"amenity":null,"name":null},{"x":-156.1,"z":-80.9,"amenity":null,"name":null},{"x":-141.2,"z":-87.3,"amenity":null,"name":null},{"x":-128.7,"z":-89.6,"amenity":null,"name":null},{"x":-98.1,"z":-86.1,"amenity":null,"name":null},{"x":-85.7,"z":-91.7,"amenity":null,"name":null},{"x":-98,"z":-100.1,"amenity":null,"name":null},{"x":-109.7,"z":-96,"amenity":null,"name":null},{"x":-99.1,"z":-121.8,"amenity":null,"name":null},{"x":-128.5,"z":-122.1,"amenity":null,"name":null},{"x":-116.4,"z":-113,"amenity":null,"name":null},{"x":-100.8,"z":-138.9,"amenity":null,"name":null},{"x":-83.5,"z":-136.9,"amenity":null,"name":null},{"x":-102,"z":-158.5,"amenity":null,"name":null},{"x":-121.1,"z":-160.3,"amenity":null,"name":null},{"x":-140.6,"z":-138.1,"amenity":null,"name":null},{"x":-142.1,"z":-150.5,"amenity":null,"name":null},{"x":-121.7,"z":-149.8,"amenity":null,"name":null},{"x":-151.9,"z":-163.8,"amenity":null,"name":null},{"x":-139.3,"z":-177.4,"amenity":null,"name":null},{"x":-117.2,"z":-204,"amenity":null,"name":null},{"x":-106.8,"z":-205.2,"amenity":null,"name":null},{"x":-97.2,"z":-208.7,"amenity":null,"name":null},{"x":-126.6,"z":-222.4,"amenity":null,"name":null},{"x":-159.9,"z":-205,"amenity":null,"name":null},{"x":-156.8,"z":-190.1,"amenity":null,"name":null},{"x":-143.6,"z":-206.2,"amenity":null,"name":null},{"x":-150.7,"z":-204.1,"amenity":null,"name":null},{"x":-175.4,"z":-177.5,"amenity":null,"name":null},{"x":-174.7,"z":-193.4,"amenity":null,"name":null},{"x":-176.3,"z":-203.5,"amenity":null,"name":null},{"x":-187.4,"z":-210.2,"amenity":null,"name":null},{"x":-198.6,"z":-208.3,"amenity":null,"name":null},{"x":-200.7,"z":-223.8,"amenity":null,"name":null},{"x":-188.6,"z":-231.5,"amenity":null,"name":null},{"x":-168.3,"z":-228.9,"amenity":null,"name":null},{"x":-157,"z":-222.5,"amenity":null,"name":null},{"x":-148,"z":-221.6,"amenity":null,"name":null},{"x":-157.9,"z":-242.8,"amenity":null,"name":null},{"x":-138,"z":-233.1,"amenity":null,"name":null},{"x":-123.8,"z":-241,"amenity":null,"name":null},{"x":-120.2,"z":-254.3,"amenity":null,"name":null},{"x":-101.2,"z":-227.2,"amenity":null,"name":null},{"x":-105.2,"z":-241.3,"amenity":null,"name":null},{"x":-200.2,"z":-182.2,"amenity":null,"name":null},{"x":-187.6,"z":-165.3,"amenity":null,"name":null},{"x":-202.6,"z":-160,"amenity":null,"name":null},{"x":-193.6,"z":-148.5,"amenity":null,"name":null},{"x":-230.6,"z":-203.5,"amenity":null,"name":null},{"x":-213.3,"z":-201.4,"amenity":null,"name":null},{"x":-163.7,"z":-126.9,"amenity":null,"name":null},{"x":-156.3,"z":-109.5,"amenity":null,"name":null},{"x":-177.9,"z":-99.8,"amenity":null,"name":null},{"x":-203,"z":-108.9,"amenity":null,"name":null},{"x":-208.4,"z":-97.3,"amenity":null,"name":null},{"x":-232.9,"z":-90.1,"amenity":null,"name":null},{"x":-255.6,"z":-126,"amenity":null,"name":null},{"x":-265.3,"z":-121.9,"amenity":null,"name":null},{"x":-238,"z":-147.5,"amenity":null,"name":null},{"x":-246.5,"z":-161.7,"amenity":null,"name":null},{"x":-273.9,"z":-86.5,"amenity":null,"name":null},{"x":-271.8,"z":-95.5,"amenity":null,"name":null},{"x":-282.8,"z":-107.2,"amenity":null,"name":null},{"x":-294.3,"z":-144.8,"amenity":null,"name":null},{"x":-318.4,"z":-143.4,"amenity":null,"name":null},{"x":-288.3,"z":-177.6,"amenity":null,"name":null},{"x":-289.4,"z":-167.1,"amenity":null,"name":null},{"x":-285.4,"z":-158.8,"amenity":null,"name":null},{"x":-273.1,"z":-175,"amenity":null,"name":null},{"x":-261.5,"z":-196.2,"amenity":null,"name":null},{"x":-256.5,"z":-186.9,"amenity":null,"name":null},{"x":-243.2,"z":-179.1,"amenity":null,"name":null},{"x":-299.1,"z":-183.4,"amenity":null,"name":null},{"x":-332.3,"z":-167.8,"amenity":null,"name":null},{"x":-318.3,"z":-170.8,"amenity":null,"name":null},{"x":-306.1,"z":-176.6,"amenity":null,"name":null},{"x":-314,"z":-164.4,"amenity":null,"name":null},{"x":-380.6,"z":235.6,"amenity":null,"name":null},{"x":-389.4,"z":256.4,"amenity":null,"name":null},{"x":-389.8,"z":265.1,"amenity":null,"name":null},{"x":-189.1,"z":119.6,"amenity":null,"name":null},{"x":-205.6,"z":133.4,"amenity":null,"name":null},{"x":-223.6,"z":140.1,"amenity":null,"name":null},{"x":-211.8,"z":155.7,"amenity":null,"name":null},{"x":-242.3,"z":153.7,"amenity":null,"name":null},{"x":-240.6,"z":144.3,"amenity":null,"name":null},{"x":-279.8,"z":194.6,"amenity":null,"name":null},{"x":-284.3,"z":193.1,"amenity":null,"name":null},{"x":-240.5,"z":164,"amenity":null,"name":null},{"x":-235.9,"z":164.5,"amenity":null,"name":null},{"x":-227.2,"z":162.6,"amenity":null,"name":null},{"x":-225.6,"z":170.8,"amenity":null,"name":null},{"x":-238.1,"z":173.6,"amenity":null,"name":null},{"x":-260.8,"z":161.2,"amenity":null,"name":null},{"x":-242.7,"z":190.2,"amenity":null,"name":null},{"x":-288.1,"z":174.6,"amenity":null,"name":null},{"x":-304.3,"z":148,"amenity":null,"name":null},{"x":-277.6,"z":123.8,"amenity":null,"name":null},{"x":-256.4,"z":111.5,"amenity":null,"name":null},{"x":-263.6,"z":117.6,"amenity":null,"name":null},{"x":-287.2,"z":101.4,"amenity":null,"name":null},{"x":-273.3,"z":92.2,"amenity":null,"name":null},{"x":-299.9,"z":83.2,"amenity":null,"name":null},{"x":-286,"z":71.4,"amenity":null,"name":null},{"x":-321.5,"z":85.9,"amenity":null,"name":null},{"x":-322.9,"z":110.4,"amenity":null,"name":null},{"x":-309.1,"z":110.1,"amenity":null,"name":null},{"x":-340.3,"z":111.7,"amenity":null,"name":null},{"x":-291.5,"z":112.9,"amenity":null,"name":null},{"x":-258.5,"z":61.5,"amenity":null,"name":null},{"x":-247.6,"z":54.6,"amenity":null,"name":null},{"x":-238.7,"z":58.8,"amenity":null,"name":null},{"x":-231.4,"z":51.3,"amenity":null,"name":null},{"x":-250.3,"z":82.6,"amenity":null,"name":null},{"x":-193.2,"z":52.6,"amenity":null,"name":null},{"x":-188.1,"z":60.6,"amenity":null,"name":null},{"x":-185.2,"z":72.8,"amenity":null,"name":null},{"x":-175.8,"z":68.9,"amenity":null,"name":null},{"x":-197.5,"z":37.3,"amenity":null,"name":null},{"x":-160.1,"z":36.8,"amenity":null,"name":null},{"x":-142.2,"z":35.5,"amenity":null,"name":null},{"x":-141.9,"z":27.6,"amenity":null,"name":null},{"x":-150.4,"z":18.3,"amenity":null,"name":null},{"x":-184.2,"z":-8.2,"amenity":null,"name":null},{"x":-186.6,"z":9.6,"amenity":null,"name":null},{"x":-211.2,"z":-7.3,"amenity":null,"name":null},{"x":-232.5,"z":-5.8,"amenity":null,"name":null},{"x":-220.6,"z":8.5,"amenity":null,"name":null},{"x":-203.5,"z":9.5,"amenity":null,"name":null},{"x":-194.2,"z":19.8,"amenity":null,"name":null},{"x":-175.5,"z":30.4,"amenity":null,"name":null},{"x":-298.2,"z":135.8,"amenity":null,"name":null},{"x":-159.3,"z":77.2,"amenity":null,"name":null},{"x":-173.4,"z":77,"amenity":null,"name":null},{"x":-211.4,"z":55.6,"amenity":null,"name":null},{"x":-319.2,"z":46.2,"amenity":null,"name":null},{"x":-318.2,"z":12.9,"amenity":null,"name":null},{"x":-219.2,"z":61.5,"amenity":null,"name":null},{"x":-214.1,"z":73.6,"amenity":null,"name":null},{"x":-231.2,"z":77.3,"amenity":null,"name":null},{"x":-335.9,"z":243.2,"amenity":null,"name":null},{"x":-354.7,"z":229,"amenity":null,"name":null},{"x":-361.4,"z":210.2,"amenity":null,"name":null},{"x":-332.3,"z":197.5,"amenity":null,"name":null},{"x":-326.5,"z":218.1,"amenity":null,"name":null},{"x":-309,"z":211.2,"amenity":null,"name":null},{"x":-326.7,"z":240.8,"amenity":null,"name":null},{"x":-445.4,"z":248,"amenity":null,"name":null},{"x":-407.2,"z":268.4,"amenity":null,"name":null},{"x":-458.4,"z":270.1,"amenity":null,"name":null},{"x":-478.1,"z":276.8,"amenity":null,"name":null},{"x":-493.6,"z":286.8,"amenity":null,"name":null},{"x":-504.7,"z":269.3,"amenity":null,"name":null},{"x":-439.4,"z":267.6,"amenity":null,"name":null},{"x":-486,"z":266.5,"amenity":null,"name":null},{"x":-499,"z":349.6,"amenity":null,"name":null},{"x":-481.7,"z":363,"amenity":null,"name":null},{"x":-461,"z":356.7,"amenity":null,"name":null},{"x":-431.9,"z":346,"amenity":null,"name":null},{"x":-438.8,"z":327.8,"amenity":null,"name":null},{"x":-436.8,"z":307.9,"amenity":null,"name":null},{"x":-446.9,"z":300.8,"amenity":null,"name":null},{"x":-407.6,"z":301.7,"amenity":null,"name":null},{"x":-384.3,"z":305.8,"amenity":null,"name":null},{"x":-384.8,"z":287.8,"amenity":null,"name":null},{"x":-508.6,"z":364.6,"amenity":null,"name":null},{"x":-513,"z":369.8,"amenity":null,"name":null},{"x":-408,"z":333.4,"amenity":null,"name":null},{"x":-481.3,"z":308.4,"amenity":null,"name":null},{"x":-503,"z":428.8,"amenity":null,"name":null},{"x":-464.1,"z":409,"amenity":null,"name":null},{"x":-479.2,"z":425.6,"amenity":null,"name":null},{"x":-447.9,"z":385,"amenity":null,"name":null},{"x":-414,"z":400.5,"amenity":null,"name":null},{"x":-417.6,"z":414.5,"amenity":null,"name":null},{"x":-403.2,"z":395.1,"amenity":null,"name":null},{"x":-395.3,"z":402.8,"amenity":null,"name":null},{"x":-401.9,"z":368.4,"amenity":null,"name":null},{"x":-366.9,"z":388.5,"amenity":null,"name":null},{"x":-389,"z":345.3,"amenity":null,"name":null},{"x":-359.4,"z":335.5,"amenity":null,"name":null},{"x":-363.9,"z":316.7,"amenity":null,"name":null},{"x":-312.9,"z":261.9,"amenity":null,"name":null},{"x":-304.3,"z":270.4,"amenity":null,"name":null},{"x":-349.6,"z":290.2,"amenity":null,"name":null},{"x":-333.1,"z":299.4,"amenity":null,"name":null},{"x":-316.7,"z":285.4,"amenity":null,"name":null},{"x":-315.6,"z":310.9,"amenity":null,"name":null},{"x":-307.8,"z":294.5,"amenity":null,"name":null},{"x":-306.8,"z":320.1,"amenity":null,"name":null},{"x":-315.2,"z":332.1,"amenity":null,"name":null},{"x":-301.9,"z":334.5,"amenity":null,"name":null},{"x":-302.3,"z":338.2,"amenity":null,"name":null},{"x":-313.6,"z":348,"amenity":null,"name":null},{"x":-299.9,"z":356,"amenity":null,"name":null},{"x":-296.4,"z":365,"amenity":null,"name":null},{"x":-310,"z":365,"amenity":null,"name":null},{"x":-326.8,"z":367.6,"amenity":null,"name":null},{"x":-530.5,"z":463.3,"amenity":null,"name":null},{"x":-521.8,"z":463,"amenity":null,"name":null},{"x":-498.9,"z":458.1,"amenity":null,"name":null},{"x":-502.1,"z":493.9,"amenity":null,"name":null},{"x":-464.1,"z":445.8,"amenity":null,"name":null},{"x":-451.4,"z":437.5,"amenity":null,"name":null},{"x":-445.8,"z":457.6,"amenity":null,"name":null},{"x":-429,"z":441.8,"amenity":null,"name":null},{"x":-402.3,"z":426.8,"amenity":null,"name":null},{"x":-366.3,"z":423.1,"amenity":null,"name":null},{"x":-345.4,"z":416.1,"amenity":null,"name":null},{"x":-342.4,"z":441.4,"amenity":null,"name":null},{"x":-327.9,"z":432.5,"amenity":null,"name":null},{"x":-291.5,"z":395.9,"amenity":null,"name":null},{"x":-288.1,"z":427,"amenity":null,"name":null},{"x":-275.3,"z":429.8,"amenity":null,"name":null},{"x":-298.5,"z":451.7,"amenity":null,"name":null},{"x":-268.3,"z":445.7,"amenity":null,"name":null},{"x":-261.6,"z":436.6,"amenity":null,"name":null},{"x":-248.9,"z":440.6,"amenity":null,"name":null},{"x":-308,"z":403.3,"amenity":null,"name":null},{"x":-324.9,"z":405.9,"amenity":null,"name":null},{"x":-329.1,"z":416,"amenity":null,"name":null},{"x":-551.5,"z":-485.4,"amenity":null,"name":null},{"x":-529.7,"z":-494.5,"amenity":null,"name":null},{"x":-420.1,"z":-471,"amenity":null,"name":null},{"x":-432.7,"z":-476.9,"amenity":null,"name":null},{"x":-467.4,"z":-504.6,"amenity":null,"name":null},{"x":-470.2,"z":-495.3,"amenity":null,"name":null},{"x":-444.6,"z":-495.8,"amenity":null,"name":null},{"x":-414.2,"z":-493.3,"amenity":null,"name":null},{"x":-369.5,"z":-493.9,"amenity":null,"name":null},{"x":-566.8,"z":-164.1,"amenity":null,"name":null},{"x":-549.2,"z":-157.6,"amenity":null,"name":null},{"x":-521.1,"z":-250.7,"amenity":null,"name":null},{"x":-545.1,"z":-240.9,"amenity":null,"name":null},{"x":-569,"z":-225.3,"amenity":null,"name":null},{"x":-565.2,"z":0.4,"amenity":null,"name":null},{"x":-555.8,"z":14.1,"amenity":null,"name":null},{"x":-509,"z":10.4,"amenity":null,"name":null},{"x":-503.2,"z":8.2,"amenity":null,"name":null},{"x":-480.3,"z":-5,"amenity":null,"name":null},{"x":-436.5,"z":-25.4,"amenity":null,"name":null},{"x":-564.5,"z":-263.3,"amenity":null,"name":null},{"x":-536.5,"z":-270.1,"amenity":null,"name":null},{"x":-533.1,"z":-293.1,"amenity":null,"name":null},{"x":-499.5,"z":-282.6,"amenity":null,"name":null},{"x":-511.5,"z":-295.2,"amenity":null,"name":null},{"x":-518.6,"z":-276.9,"amenity":null,"name":null},{"x":-507.2,"z":47.5,"amenity":null,"name":null},{"x":-475.6,"z":44.1,"amenity":null,"name":null},{"x":-485.9,"z":54.8,"amenity":null,"name":null},{"x":-481,"z":30,"amenity":null,"name":null},{"x":-457.6,"z":20.7,"amenity":null,"name":null},{"x":-416.3,"z":1.7,"amenity":null,"name":null},{"x":-416.9,"z":1.2,"amenity":null,"name":null},{"x":-442.1,"z":6.6,"amenity":null,"name":null},{"x":-431.2,"z":29.4,"amenity":null,"name":null},{"x":-415.1,"z":22.3,"amenity":null,"name":null},{"x":-383.5,"z":-34.8,"amenity":null,"name":null},{"x":-403.7,"z":-99.1,"amenity":null,"name":null},{"x":-408.8,"z":-119.8,"amenity":null,"name":null},{"x":-402.4,"z":-83.3,"amenity":null,"name":null},{"x":-438.1,"z":-107.1,"amenity":null,"name":null},{"x":-443.4,"z":-94.4,"amenity":null,"name":null},{"x":-463.9,"z":-65.5,"amenity":null,"name":null},{"x":-525.6,"z":-74.1,"amenity":null,"name":null},{"x":-522.8,"z":-56.6,"amenity":null,"name":null},{"x":-505,"z":-65,"amenity":null,"name":null},{"x":-480.4,"z":-78,"amenity":null,"name":null},{"x":-324.1,"z":-481.6,"amenity":null,"name":null},{"x":-354.4,"z":-390.9,"amenity":null,"name":null},{"x":-321.5,"z":-407.6,"amenity":null,"name":null},{"x":-294.7,"z":-399.8,"amenity":null,"name":null},{"x":-279.9,"z":-378.3,"amenity":null,"name":null},{"x":-299.1,"z":-364.3,"amenity":null,"name":null},{"x":-344.2,"z":-364.3,"amenity":null,"name":null},{"x":-331.9,"z":-361.9,"amenity":null,"name":null},{"x":-326.3,"z":-391.1,"amenity":null,"name":null},{"x":-319.5,"z":-456.8,"amenity":null,"name":null},{"x":529.7,"z":-329.1,"amenity":null,"name":null},{"x":504.1,"z":-251.7,"amenity":null,"name":null},{"x":529.9,"z":-272.7,"amenity":null,"name":null},{"x":521.5,"z":-259.6,"amenity":null,"name":null},{"x":469.3,"z":-342.8,"amenity":null,"name":null},{"x":492.7,"z":-355,"amenity":null,"name":null},{"x":469.8,"z":-322.1,"amenity":null,"name":null},{"x":539.7,"z":-347.8,"amenity":null,"name":null},{"x":533.3,"z":-369.4,"amenity":null,"name":null},{"x":515.2,"z":-384.4,"amenity":null,"name":null},{"x":427.6,"z":-281.7,"amenity":null,"name":null},{"x":440.6,"z":-295.9,"amenity":null,"name":null},{"x":438.3,"z":-299.3,"amenity":null,"name":null},{"x":445.5,"z":-316.4,"amenity":null,"name":null},{"x":447.6,"z":-333.9,"amenity":null,"name":null},{"x":384,"z":-296.6,"amenity":null,"name":null},{"x":403.5,"z":-305.1,"amenity":null,"name":null},{"x":395.8,"z":-283,"amenity":null,"name":null},{"x":505.1,"z":-225.3,"amenity":null,"name":null},{"x":527.9,"z":-230.8,"amenity":null,"name":null},{"x":536.1,"z":-199.4,"amenity":null,"name":null},{"x":501.9,"z":-205.3,"amenity":null,"name":null},{"x":482.1,"z":-201.7,"amenity":null,"name":null},{"x":455.1,"z":-239.7,"amenity":null,"name":null},{"x":429.5,"z":-246.8,"amenity":null,"name":null},{"x":441.7,"z":-236.2,"amenity":null,"name":null},{"x":399.5,"z":-271.7,"amenity":null,"name":null},{"x":387.6,"z":-263.7,"amenity":null,"name":null},{"x":268.6,"z":-504.8,"amenity":null,"name":null},{"x":254.3,"z":-509.3,"amenity":null,"name":null},{"x":244.7,"z":-505,"amenity":null,"name":null},{"x":-348.1,"z":-160.2,"amenity":null,"name":null},{"x":-384.1,"z":-145.2,"amenity":null,"name":null},{"x":-366.3,"z":-154.5,"amenity":null,"name":null},{"x":-358.3,"z":-140.7,"amenity":null,"name":null},{"x":-338.8,"z":-134.2,"amenity":null,"name":null},{"x":-333.4,"z":-121.1,"amenity":null,"name":null},{"x":-362.5,"z":-115.8,"amenity":null,"name":null},{"x":-380.9,"z":-114,"amenity":null,"name":null},{"x":-361.9,"z":-93.8,"amenity":null,"name":null},{"x":-347.1,"z":-106.7,"amenity":null,"name":null},{"x":-324,"z":-99.3,"amenity":null,"name":null},{"x":-340.4,"z":-90.9,"amenity":null,"name":null},{"x":-349.2,"z":-95,"amenity":null,"name":null},{"x":-352.4,"z":-89.6,"amenity":null,"name":null},{"x":-318.8,"z":-74.4,"amenity":null,"name":null},{"x":-312.7,"z":-64,"amenity":null,"name":null},{"x":-327.6,"z":-74,"amenity":null,"name":null},{"x":-336.2,"z":-72.2,"amenity":null,"name":null},{"x":-325.1,"z":-65.9,"amenity":null,"name":null},{"x":-303.3,"z":-85.9,"amenity":null,"name":null},{"x":-293.1,"z":-67.6,"amenity":null,"name":null},{"x":-342.6,"z":-57.4,"amenity":null,"name":null},{"x":-345.7,"z":-124.2,"amenity":null,"name":null},{"x":-361,"z":-122.1,"amenity":null,"name":null},{"x":-382.6,"z":-80.5,"amenity":null,"name":null},{"x":-381.6,"z":-68.5,"amenity":null,"name":null},{"x":-366.4,"z":-65.1,"amenity":null,"name":null},{"x":-362.9,"z":-58.5,"amenity":null,"name":null},{"x":-352.8,"z":-49,"amenity":null,"name":null},{"x":-368.9,"z":-43.3,"amenity":null,"name":null},{"x":-484,"z":-104.4,"amenity":null,"name":null},{"x":-475.6,"z":-131.7,"amenity":null,"name":null},{"x":-486.3,"z":-183.8,"amenity":null,"name":null},{"x":-487.2,"z":-166.8,"amenity":null,"name":null},{"x":-440.3,"z":-178.3,"amenity":null,"name":null},{"x":-413.9,"z":-151.9,"amenity":null,"name":null},{"x":-425.5,"z":-173.2,"amenity":null,"name":null},{"x":-421,"z":-161.2,"amenity":null,"name":null},{"x":-368.1,"z":-77.1,"amenity":null,"name":null},{"x":-414.6,"z":-176.3,"amenity":null,"name":null},{"x":-419.1,"z":-193,"amenity":null,"name":null},{"x":-413,"z":-210.2,"amenity":null,"name":null},{"x":-404.9,"z":-237.5,"amenity":null,"name":null},{"x":-431.2,"z":-237.8,"amenity":null,"name":null},{"x":-389,"z":-164.6,"amenity":null,"name":null},{"x":-382.4,"z":-199.7,"amenity":null,"name":null},{"x":-364.1,"z":-210.7,"amenity":null,"name":null},{"x":-356.7,"z":-187.8,"amenity":null,"name":null},{"x":-370.3,"z":-182.2,"amenity":null,"name":null},{"x":-363.2,"z":-230.6,"amenity":null,"name":null},{"x":-360.5,"z":-272.1,"amenity":null,"name":null},{"x":-360,"z":-288.2,"amenity":null,"name":null},{"x":-376.3,"z":-288.9,"amenity":null,"name":null},{"x":-389.7,"z":-264.4,"amenity":null,"name":null},{"x":-397.5,"z":-297.2,"amenity":null,"name":null},{"x":-413.1,"z":-289.9,"amenity":null,"name":null},{"x":-440.4,"z":-263.4,"amenity":null,"name":null},{"x":-460.5,"z":-257.1,"amenity":null,"name":null},{"x":-454.8,"z":-280.9,"amenity":null,"name":null},{"x":-482.9,"z":-268.7,"amenity":null,"name":null},{"x":-479.3,"z":-257.4,"amenity":null,"name":null},{"x":-491,"z":-247.9,"amenity":null,"name":null},{"x":-498.2,"z":-257.8,"amenity":null,"name":null},{"x":-380.6,"z":-342.1,"amenity":null,"name":null},{"x":-368.5,"z":-354,"amenity":null,"name":null},{"x":-359.8,"z":-349.4,"amenity":null,"name":null},{"x":-373.2,"z":-371.8,"amenity":null,"name":null},{"x":-390.3,"z":-364.2,"amenity":null,"name":null},{"x":-399.8,"z":-455,"amenity":null,"name":null},{"x":-411,"z":-429.8,"amenity":null,"name":null},{"x":-385.5,"z":-440,"amenity":null,"name":null},{"x":-378.9,"z":-422.6,"amenity":null,"name":null},{"x":-380.3,"z":-409,"amenity":null,"name":null},{"x":-376.2,"z":-397.8,"amenity":null,"name":null},{"x":-414.1,"z":-389.5,"amenity":null,"name":null},{"x":-433,"z":-446.7,"amenity":null,"name":null},{"x":-428.5,"z":-429.2,"amenity":null,"name":null},{"x":-421.4,"z":-399.7,"amenity":null,"name":null},{"x":-439.4,"z":-315.7,"amenity":null,"name":null},{"x":-453,"z":-311.4,"amenity":null,"name":null},{"x":-458.5,"z":-299.4,"amenity":null,"name":null},{"x":-419.4,"z":-316.8,"amenity":null,"name":null},{"x":-411.9,"z":-324.5,"amenity":null,"name":null},{"x":-423.5,"z":-337,"amenity":null,"name":null},{"x":-434.7,"z":-353.6,"amenity":null,"name":null},{"x":-448.7,"z":-362.6,"amenity":null,"name":null},{"x":-466.5,"z":-431,"amenity":null,"name":null},{"x":-469.9,"z":-422.6,"amenity":null,"name":null},{"x":-505,"z":-417.6,"amenity":null,"name":null},{"x":-518.2,"z":-417.7,"amenity":null,"name":null},{"x":-559.4,"z":-408,"amenity":null,"name":null},{"x":-538.1,"z":-405.7,"amenity":null,"name":null},{"x":-524.4,"z":-411.4,"amenity":null,"name":null},{"x":-493.1,"z":-487.9,"amenity":null,"name":null},{"x":-488.2,"z":-474.7,"amenity":null,"name":null},{"x":-535.6,"z":-446.3,"amenity":null,"name":null},{"x":-519.2,"z":-459.9,"amenity":null,"name":null},{"x":-555.9,"z":-455.6,"amenity":null,"name":null},{"x":-568.4,"z":-436.3,"amenity":null,"name":null},{"x":-565.9,"z":-100.3,"amenity":null,"name":null},{"x":-549.1,"z":-105.1,"amenity":null,"name":null},{"x":-531,"z":-103.6,"amenity":null,"name":null},{"x":-524.7,"z":-91.1,"amenity":null,"name":null},{"x":-538.7,"z":-86.3,"amenity":null,"name":null},{"x":-567.1,"z":-76.7,"amenity":null,"name":null},{"x":-499.6,"z":-117.2,"amenity":null,"name":null},{"x":-346.3,"z":-203.4,"amenity":null,"name":null},{"x":-336.1,"z":-201,"amenity":null,"name":null},{"x":-320,"z":-198.2,"amenity":null,"name":null},{"x":-319.2,"z":-211.4,"amenity":null,"name":null},{"x":-302.2,"z":-210.1,"amenity":null,"name":null},{"x":-284.8,"z":-215.6,"amenity":null,"name":null},{"x":-287.8,"z":-222.5,"amenity":null,"name":null},{"x":-271.5,"z":-225.1,"amenity":null,"name":null},{"x":-261.7,"z":-219.8,"amenity":null,"name":null},{"x":-268.4,"z":-242.6,"amenity":null,"name":null},{"x":-291.6,"z":-244.5,"amenity":null,"name":null},{"x":-318.6,"z":-234.9,"amenity":null,"name":null},{"x":-339,"z":-226.4,"amenity":null,"name":null},{"x":-321.1,"z":-260.6,"amenity":null,"name":null},{"x":-308.7,"z":-255.3,"amenity":null,"name":null},{"x":-246.8,"z":-270.6,"amenity":null,"name":null},{"x":-246.7,"z":-260.1,"amenity":null,"name":null},{"x":-252.3,"z":-284.5,"amenity":null,"name":null},{"x":-276.5,"z":-275.8,"amenity":null,"name":null},{"x":-237,"z":-246.4,"amenity":null,"name":null},{"x":-222.3,"z":-306.5,"amenity":null,"name":null},{"x":-195.6,"z":-343,"amenity":null,"name":null},{"x":-258.2,"z":-305.8,"amenity":null,"name":null},{"x":-282.2,"z":-340,"amenity":null,"name":null},{"x":-266.3,"z":-344.3,"amenity":null,"name":null},{"x":-257.1,"z":-335.6,"amenity":null,"name":null},{"x":-297.7,"z":-325.7,"amenity":null,"name":null},{"x":-300.5,"z":-333.8,"amenity":null,"name":null},{"x":-317.4,"z":-331.6,"amenity":null,"name":null},{"x":-329.5,"z":-338.5,"amenity":null,"name":null},{"x":-351.7,"z":-329.3,"amenity":null,"name":null},{"x":-356.6,"z":-316.7,"amenity":null,"name":null},{"x":-347,"z":-308.3,"amenity":null,"name":null},{"x":-334.1,"z":-306.6,"amenity":null,"name":null},{"x":-335,"z":-315.3,"amenity":null,"name":null},{"x":-324.5,"z":-315.3,"amenity":null,"name":null},{"x":-322.5,"z":-303.8,"amenity":null,"name":null},{"x":-313.7,"z":-309.5,"amenity":null,"name":null},{"x":-305.3,"z":-299.3,"amenity":null,"name":null},{"x":-228.2,"z":-380.4,"amenity":null,"name":null},{"x":-227.6,"z":-392.5,"amenity":null,"name":null},{"x":-218.6,"z":-397.9,"amenity":null,"name":null},{"x":-247.1,"z":-391.5,"amenity":null,"name":null},{"x":-247.8,"z":-382.1,"amenity":null,"name":null},{"x":-260.5,"z":-412.3,"amenity":null,"name":null},{"x":-242.5,"z":-402.2,"amenity":null,"name":null},{"x":-250.1,"z":-434.2,"amenity":null,"name":null},{"x":-258.5,"z":-441.1,"amenity":null,"name":null},{"x":-266.9,"z":-435.8,"amenity":null,"name":null},{"x":-278.1,"z":-431.5,"amenity":null,"name":null},{"x":-292.2,"z":-463,"amenity":null,"name":null},{"x":-281.7,"z":-457.7,"amenity":null,"name":null},{"x":-254.5,"z":-457.9,"amenity":null,"name":null},{"x":-239.1,"z":-443.5,"amenity":null,"name":null},{"x":-220.5,"z":-449.7,"amenity":null,"name":null},{"x":-222.6,"z":-420,"amenity":null,"name":null},{"x":-242.9,"z":-460.3,"amenity":null,"name":null},{"x":-229.8,"z":-472.9,"amenity":null,"name":null},{"x":-254.7,"z":-477,"amenity":null,"name":null},{"x":-270.6,"z":-470,"amenity":null,"name":null},{"x":-261.3,"z":-498.5,"amenity":null,"name":null},{"x":-290.7,"z":-493.4,"amenity":null,"name":null},{"x":-286.2,"z":-478.7,"amenity":null,"name":null},{"x":-280.3,"z":-504.9,"amenity":null,"name":null},{"x":81.4,"z":-67,"amenity":null,"name":null},{"x":102,"z":-68.7,"amenity":null,"name":null},{"x":92.1,"z":-102.5,"amenity":null,"name":null},{"x":111.2,"z":-89.6,"amenity":null,"name":null},{"x":117,"z":-66.2,"amenity":null,"name":null},{"x":116.9,"z":-77.1,"amenity":null,"name":null},{"x":107.4,"z":-107.3,"amenity":null,"name":null},{"x":139.5,"z":-64.1,"amenity":null,"name":null},{"x":152.6,"z":-65.7,"amenity":null,"name":null},{"x":162.6,"z":-66.4,"amenity":null,"name":null},{"x":177.7,"z":-68.5,"amenity":null,"name":null},{"x":161.2,"z":-81.8,"amenity":null,"name":null},{"x":166.7,"z":-80.5,"amenity":null,"name":null},{"x":159.5,"z":-94.6,"amenity":null,"name":null},{"x":157.9,"z":-102.5,"amenity":null,"name":null},{"x":154.6,"z":-114.8,"amenity":null,"name":null},{"x":140.7,"z":-107.5,"amenity":null,"name":null},{"x":142.9,"z":-82.6,"amenity":null,"name":null},{"x":186.7,"z":-72,"amenity":null,"name":null},{"x":181.9,"z":-94.5,"amenity":null,"name":null},{"x":199,"z":-75.6,"amenity":null,"name":null},{"x":201.4,"z":-92.4,"amenity":null,"name":null},{"x":197.7,"z":-126.4,"amenity":null,"name":null},{"x":191.5,"z":-114,"amenity":null,"name":null},{"x":168.4,"z":-125.1,"amenity":null,"name":null},{"x":171.2,"z":-116.3,"amenity":null,"name":null},{"x":182.6,"z":-148,"amenity":null,"name":null},{"x":170.8,"z":-140.9,"amenity":null,"name":null},{"x":163,"z":-163.2,"amenity":null,"name":null},{"x":155.9,"z":-175.4,"amenity":null,"name":null},{"x":155.2,"z":-185.9,"amenity":null,"name":null},{"x":163.1,"z":-188.6,"amenity":null,"name":null},{"x":184,"z":-182.8,"amenity":null,"name":null},{"x":188.8,"z":-184.7,"amenity":null,"name":null},{"x":197,"z":-166.9,"amenity":null,"name":null},{"x":218.1,"z":-75.6,"amenity":null,"name":null},{"x":225.6,"z":-76.6,"amenity":null,"name":null},{"x":240.9,"z":-84.6,"amenity":null,"name":null},{"x":232.7,"z":-98.3,"amenity":null,"name":null},{"x":222.8,"z":-92.4,"amenity":null,"name":null},{"x":286.9,"z":-97.6,"amenity":null,"name":null},{"x":272.5,"z":-112,"amenity":null,"name":null},{"x":299.2,"z":-101.1,"amenity":null,"name":null},{"x":273.5,"z":-151.4,"amenity":null,"name":null},{"x":281.4,"z":-150.4,"amenity":null,"name":null},{"x":257,"z":-127.4,"amenity":null,"name":null},{"x":225.8,"z":-118.1,"amenity":null,"name":null},{"x":238.9,"z":-125.3,"amenity":null,"name":null},{"x":318.7,"z":-237.5,"amenity":null,"name":null},{"x":284.9,"z":-236,"amenity":null,"name":null},{"x":280.9,"z":-250.7,"amenity":null,"name":null},{"x":307.9,"z":-194.1,"amenity":null,"name":null},{"x":372.7,"z":-127,"amenity":null,"name":null},{"x":336.9,"z":-149.7,"amenity":null,"name":null},{"x":317.4,"z":-146.8,"amenity":null,"name":null},{"x":311.1,"z":-167,"amenity":null,"name":null},{"x":329.3,"z":-168.9,"amenity":null,"name":null},{"x":346.5,"z":-177.3,"amenity":null,"name":null},{"x":327.3,"z":-120.9,"amenity":null,"name":null},{"x":344.5,"z":-126.8,"amenity":null,"name":null},{"x":348.4,"z":-112.2,"amenity":null,"name":null},{"x":355.5,"z":-117.9,"amenity":null,"name":null},{"x":352.2,"z":-130.7,"amenity":null,"name":null},{"x":329.9,"z":-216.4,"amenity":null,"name":null},{"x":441.6,"z":-158.1,"amenity":null,"name":null},{"x":427.9,"z":-174,"amenity":null,"name":null},{"x":402.6,"z":-200.3,"amenity":null,"name":null},{"x":383.2,"z":-190,"amenity":null,"name":null},{"x":371.8,"z":-183.7,"amenity":null,"name":null},{"x":408.5,"z":-163.3,"amenity":null,"name":null},{"x":394,"z":-148.5,"amenity":null,"name":null},{"x":402.8,"z":-130.7,"amenity":null,"name":null},{"x":488.1,"z":-184.3,"amenity":null,"name":null},{"x":399.7,"z":-218.6,"amenity":null,"name":null},{"x":404.9,"z":-224.9,"amenity":null,"name":null},{"x":378.7,"z":-229.9,"amenity":null,"name":null},{"x":412.4,"z":-207.7,"amenity":null,"name":null},{"x":353.3,"z":-233,"amenity":null,"name":null},{"x":337.6,"z":-246.8,"amenity":null,"name":null},{"x":181.2,"z":-250.5,"amenity":null,"name":null},{"x":180.5,"z":-243.8,"amenity":null,"name":null},{"x":233.9,"z":-262.3,"amenity":null,"name":null},{"x":280.4,"z":-278.5,"amenity":null,"name":null},{"x":125.7,"z":-400.8,"amenity":null,"name":null},{"x":145.8,"z":-398.3,"amenity":null,"name":null},{"x":157.4,"z":-402.3,"amenity":null,"name":null},{"x":147.4,"z":-382.2,"amenity":null,"name":null},{"x":133.3,"z":-387.4,"amenity":null,"name":null},{"x":164.2,"z":-379.4,"amenity":null,"name":null},{"x":122.4,"z":-377.1,"amenity":null,"name":null},{"x":114.1,"z":-393.2,"amenity":null,"name":null},{"x":105.2,"z":-389.8,"amenity":null,"name":null},{"x":112.1,"z":-371.4,"amenity":null,"name":null},{"x":100.4,"z":-365.4,"amenity":null,"name":null},{"x":99.9,"z":-378.4,"amenity":null,"name":null},{"x":116.4,"z":-347.4,"amenity":null,"name":null},{"x":137.7,"z":-354.8,"amenity":null,"name":null},{"x":169.8,"z":-353.3,"amenity":null,"name":null},{"x":151.9,"z":-361,"amenity":null,"name":null},{"x":164.2,"z":-369.9,"amenity":null,"name":null},{"x":168.9,"z":-360.4,"amenity":null,"name":null},{"x":134.1,"z":-339.9,"amenity":null,"name":null},{"x":126.8,"z":-334.3,"amenity":null,"name":null}]'),nr={centerLat:up,centerLon:cp,buildings:hp},Xs=[{id:"est-1",name:"École Primaire de Mellita",category:"Éducation",color:482151,x:-299.4,z:32.9,description:"École primaire officielle de Mellita (المدرسة الابتدائية مليتة) sur l’île El Gharbi.",services:["Inscription scolaire","Bibliothèque jeunesse","Activités éducatives"],products:[{name:"Kit fournitures scolaires",price:35},{name:"Livre Histoire de Kerkennah",price:25},{name:"Don soutien éducatif",price:100}]},{id:"est-2",name:"Hôpital / Dispensaire de Mellita",category:"Santé",color:1483594,x:-287.4,z:-44,description:"Centre de Santé de Base (مستوصف مليتة) assurant les soins et urgences de proximité.",services:["Soins infirmiers","Urgences légères","Vaccinations & suivi"],products:[{name:"Consultation générale",price:30},{name:"Trousse premiers secours",price:50},{name:"Bilan tension & vitamines",price:45}]},{id:"est-3",name:"La Poste de Mellita (3015)",category:"Services Publics",color:16436245,x:137.1,z:-10.3,description:"Bureau de Poste officiel de Mellita (مكتب بريد مليتة 3015) : mandats, colis et e-DINAR.",services:["Envoi de colis","Cartes postales & timbres","Transferts & e-DINAR"],products:[{name:"Carnet 5 cartes postales Kerkennah",price:12},{name:"Envoi colis express Sfax",price:25},{name:"Recharge carte e-DINAR",price:50}]},{id:"est-4",name:"Épicerie & Commerce du Centre",category:"Épicerie",color:14251863,x:-143.1,z:-11.7,description:"Épicerie centrale de Mellita avec produits frais, pain chaud et articles du quotidien.",services:["Alimentation générale","Produits locaux","Livraison village"],products:[{name:"Pain tabouna chaud",price:5},{name:"Huile d’olive de Kerkennah (1L)",price:28},{name:"Pack eau & jus frais",price:12}]},{id:"est-5",name:"Magasin Le Bon Prix — Mellita",category:"Épicerie",color:16096779,x:217.8,z:140.5,description:"Supérette complète du sud-est de Mellita : alimentation, légumes et produits ménagers.",services:["Supermarché","Fruits & légumes","Épicerie fine"],products:[{name:"Panier courses complet",price:75},{name:"Dattes Rotbi (1 kg)",price:22},{name:"Épices couscous kerkennien",price:18}]},{id:"est-6",name:"Café Salah — Mellita",category:"Café & Resto",color:2139808,x:42.2,z:-56.6,description:"Café traditionnel emblématique de Mellita (مقهي صلاح), point de rencontre des habitants.",services:["Terrasse ombragée","Thé & café turc","Wi-Fi visiteur"],products:[{name:"Thé à la menthe aux pignons",price:8},{name:"Café turc & eau fraîche",price:6},{name:"Citronnade maison",price:7}]},{id:"est-7",name:"Café Wajdi Brayek",category:"Café & Resto",color:2139808,x:-213,z:-46.8,description:"Café convivial à proximité du centre-ouest de Mellita.",services:["Boissons chaudes & froides","Petit-déjeuner","Espace détente"],products:[{name:"Petit-déjeuner kerkennien",price:18},{name:"Cappuccino & croissant",price:10},{name:"Jus d’orange pressé",price:8}]},{id:"est-8",name:"Banque UIB Mellita",category:"Banque & Services",color:1920728,x:273.6,z:-92.4,description:"Agence bancaire et distributeur automatique (الاتحاد الدولي للبنوك) à Mellita.",services:["Retrait DAB 24/7","Change de devises","Conseil financier"],products:[{name:"Carnet chèques voyageur",price:15},{name:"Assurance séjour île",price:40},{name:"Frais ouverture dossier pro",price:60}]},{id:"est-9",name:"Grande Mosquée de Mellita",category:"Patrimoine",color:482151,x:-214.5,z:-263.3,description:"Lieu de prière et monument architectural au minaret carré blanc de Mellita.",services:["Visite cour extérieure","Patrimoine religieux","Point d’eau"],products:[{name:"Don entretien mosquée",price:50},{name:"Livret architecture Kerkennah",price:15}]}],Ts=[{name:"Épicerie El Baraka",category:"Épicerie",color:14251863,services:["Alimentation","Pain frais","Boissons"],products:[{name:"Sac provisions",price:32},{name:"Fromage & olives",price:16},{name:"Boisson fraîche",price:4}]},{name:"Épicerie El Gharbi",category:"Épicerie",color:14251863,services:["Produits du terroir","Légumes","Épices"],products:[{name:"Panier légumes bio",price:25},{name:"Harissa artisanale",price:12},{name:"Figues séchées",price:20}]},{name:"Boulangerie Tabouna Mellita",category:"Boulangerie",color:16096779,services:["Pain tabouna","Mlawi chaud","Pâtisserie"],products:[{name:"Lot 3 pains tabouna",price:9},{name:"Mlawi huile d’olive",price:7},{name:"Plateau makroudh",price:24}]},{name:"Pharmacie de Mellita",category:"Santé",color:1483594,services:["Médicaments","Parapharmacie","Conseil santé"],products:[{name:"Crème solaire SPF50",price:38},{name:"Spray anti-moustiques",price:18},{name:"Vitamines C",price:22}]},{name:"Poissonnerie du Port El Gharbi",category:"Produits Mer",color:165063,services:["Poisson frais du jour","Poulpe de Kerkennah","Nettoyage"],products:[{name:"Poulpe frais (1 kg)",price:42},{name:"Daurades royales",price:38},{name:"Crevettes du golfe",price:55}]},{name:"Restaurant Le Poulpe d’Or",category:"Café & Resto",color:2139808,services:["Couscous au poulpe","Grillades mer","Sur place / Emporter"],products:[{name:"Couscous au poulpe",price:34},{name:"Poisson grillé complet",price:30},{name:"Salade poulpe & câpres",price:18}]},{name:"Atelier Vannerie & Alfa",category:"Artisanat",color:11817737,services:["Tressage main","Souvenirs","Ateliers découverte"],products:[{name:"Couffin de Mellita",price:65},{name:"Chapeau de paille",price:35},{name:"Nasse décorative",price:48}]},{name:"Huilerie Traditionnelle El Gharbi",category:"Terroir",color:6660877,services:["Dégustation","Pressage à froid","Bidons 1L–5L"],products:[{name:"Bouteille Huile Bio 1L",price:30},{name:"Bidon Huile 5L",price:135},{name:"Savon à l’huile d’olive",price:10}]},{name:"Location Vélos Électriques Mellita",category:"Mobilité",color:959977,services:["Vélos électriques","Casques inclus","Carte pistes"],products:[{name:"Location vélo 2h",price:25},{name:"Location vélo journée",price:55},{name:"Circuit guidé El Gharbi",price:75}]},{name:"Maison d’Hôtes Dar Mellita",category:"Hébergement",color:482151,services:["Chambres climatisées","Petit-déjeuner","Patio calme"],products:[{name:"Nuitée chambre double",price:180},{name:"Accès journée & déjeuner",price:65},{name:"Atelier cuisine locale",price:55}]},{name:"Épicerie Sidi Youssef Route",category:"Épicerie",color:14251863,services:["Dépannage 7j/7","Glaces","Snacking"],products:[{name:"Pack pique-nique plage",price:28},{name:"Glace artisanale",price:6},{name:"Eau minérale (pack 6)",price:10}]},{name:"Épicerie El Amal",category:"Épicerie",color:14251863,services:["Fruits frais","Produits laitiers","Épicerie"],products:[{name:"Pastèque de saison",price:14},{name:"Yaourts & lait frais",price:11},{name:"Confiture figues",price:16}]},{name:"Boucherie & Volaille Mellita",category:"Alimentation",color:14427686,services:["Viande fraîche","Préparation grillades","Commande"],products:[{name:"Brochettes marinées",price:36},{name:"Poulet fermier",price:28},{name:"Merguez maison",price:24}]},{name:"Pâtisserie Les Palmiers",category:"Boulangerie",color:16096779,services:["Pâtisserie tunisienne","Gâteaux aux dattes","Coffrets"],products:[{name:"Coffret baklawa",price:45},{name:"Biscuits dattes & orge",price:18},{name:"Bambalouni chaud",price:5}]},{name:"Coiffeur & Barbier du Centre",category:"Services",color:6514417,services:["Coupe homme","Barbe traditionnelle","Soins"],products:[{name:"Coupe + barbe",price:20},{name:"Coupe express",price:12},{name:"Soin visage",price:25}]},{name:"Salon de Beauté Yasmine",category:"Services",color:15485081,services:["Coiffure","Soins naturels","Henné"],products:[{name:"Soin huile figue de barbarie",price:45},{name:"Tatouage henné traditionnel",price:25},{name:"Brushing",price:30}]},{name:"Quincaillerie & Bricolage Mellita",category:"Commerce",color:4674921,services:["Outillage","Plomberie","Matériel pêche"],products:[{name:"Kit hameçons & fil",price:22},{name:"Lampe solaire portable",price:45},{name:"Boîte à outils",price:60}]},{name:"Librairie & Papeterie El Gharbi",category:"Commerce",color:9133302,services:["Livres","Fournitures","Photocopies"],products:[{name:"Carte papier de Kerkennah",price:12},{name:"Carnet de voyage",price:18},{name:"Stylo & bloc-notes",price:8}]},{name:"Garage & Réparation Scooters",category:"Mobilité",color:3359061,services:["Mécanique","Pneus","Dépannage"],products:[{name:"Révision vélo/scooter",price:35},{name:"Réparation crevaison",price:15},{name:"Lavage écologique",price:20}]},{name:"Station Carburant & Gaz Mellita",category:"Mobilité",color:15357964,services:["Carburant","Bouteilles gaz","Pression pneus"],products:[{name:"Plein essence scooter",price:25},{name:"Plein voiture",price:95},{name:"Bouteille gaz domestique",price:18}]},{name:"Boutique Télécom & Cartes SIM",category:"Services",color:2450411,services:["Cartes SIM 4G/5G","Recharges","Accessoires"],products:[{name:"Carte SIM Touriste 20 Go",price:35},{name:"Câble USB-C rapide",price:18},{name:"Batterie externe",price:65}]},{name:"Pressing & Blanchisserie Mellita",category:"Services",color:440020,services:["Lavage express","Repassage","Linge maison"],products:[{name:"Panier linge 5 kg",price:22},{name:"Repassage 5 pièces",price:15},{name:"Nettoyage express 2h",price:30}]},{name:"Gargote El Nakhla",category:"Café & Resto",color:2139808,services:["Plats du jour","Kafteji","Sandwichs thon"],products:[{name:"Assiette kafteji",price:12},{name:"Sandwich thon & harissa",price:8},{name:"Brik à l’œuf",price:5}]},{name:"Glacier & Jus Frais Kerkennah",category:"Café & Resto",color:15485081,services:["Glaces maison","Jus de figue","Smoothies"],products:[{name:"Coupe 3 boules",price:12},{name:"Jus frais du jour",price:9},{name:"Crêpe miel & amandes",price:14}]},{name:"Épicerie Nord Mellita",category:"Épicerie",color:14251863,services:["Alimentation","Boissons","Épices"],products:[{name:"Panier petit-déjeuner",price:22},{name:"Thon en bocal local",price:16},{name:"Pain & fromage",price:9}]},{name:"Épicerie Sud Plage",category:"Épicerie",color:14251863,services:["Articles plage","Eau glacée","Snacks"],products:[{name:"Parasol de plage",price:45},{name:"Masque & tuba snorkeling",price:55},{name:"Pack boissons fraîches",price:12}]},{name:"Miellerie & Plantes Aromatiques",category:"Terroir",color:13273604,services:["Miel de thym","Tisanes","Huiles essentielles"],products:[{name:"Pot miel de Kerkennah",price:48},{name:"Tisane romarin & thym",price:14},{name:"Huile essentielle romarin",price:32}]},{name:"Coopérative Poulpe Séché",category:"Produits Mer",color:165063,services:["Poulpe séché","Conserves marines","Emballage voyage"],products:[{name:"Poulpe séché traditionnel",price:58},{name:"Bocal poisson huile olive",price:28},{name:"Fleur de sel de Kerkennah",price:12}]},{name:"Boutique Mode & Foutas",category:"Artisanat",color:959977,services:["Foutas coton","Tenues été","Sacs plage"],products:[{name:"Fouta Kerkennah",price:35},{name:"Tote bag brodé",price:22},{name:"Tunique lin été",price:75}]},{name:"Atelier Poterie & Gargoulettes",category:"Artisanat",color:11817737,services:["Poterie argile","Gargoulettes poulpe","Initiation"],products:[{name:"Gargoulette décorative",price:32},{name:"Assiette céramique peinte",price:28},{name:"Atelier poterie 1h",price:45}]},{name:"Agence Excursions Flouka",category:"Tourisme",color:482151,services:["Sorties en mer","Pêche Charfiya","Coucher soleil"],products:[{name:"Balade flouka 2h",price:75},{name:"Découverte Charfiya UNESCO",price:65},{name:"Sortie coucher de soleil",price:85}]},{name:"Club Kayak & Paddle Mellita",category:"Tourisme",color:165063,services:["Kayak mer","Stand-up paddle","Gilets fournis"],products:[{name:"Location kayak 1h",price:35},{name:"Location paddle 1h",price:30},{name:"Sortie guidée lagon",price:60}]},{name:"Villa Vacances Les Oliviers",category:"Hébergement",color:482151,services:["Location semaine","Jardin","Barbecue"],products:[{name:"Nuitée villa famille",price:260},{name:"Forfait week-end 2 nuits",price:480},{name:"Panier accueil terroir",price:40}]},{name:"Appartements Vue Mer El Gharbi",category:"Hébergement",color:482151,services:["Studios équipés","Wi-Fi fibre","Télétravail"],products:[{name:"Nuitée studio",price:120},{name:"Pass télétravail journée",price:25},{name:"Petit-déjeuner livré",price:18}]},{name:"Espace Coworking Mellita Digital",category:"Services",color:5195493,services:["Fibre optique","Bureaux climatisés","Salle réunion"],products:[{name:"Pass journée coworking",price:25},{name:"Pass semaine",price:110},{name:"Café illimité + impression",price:12}]},{name:"Cabinet Vétérinaire & Animaux",category:"Santé",color:1483594,services:["Soins animaux","Aliments","Conseils"],products:[{name:"Croquettes sac 2 kg",price:24},{name:"Consultation animale",price:35},{name:"Collier antiparasitaire",price:18}]},{name:"Marché Fruits & Légumes Mellita",category:"Alimentation",color:6660877,services:["Producteurs locaux","Herbes fraîches","Vrac"],products:[{name:"Panier fruits de saison",price:22},{name:"Botte fenouil & menthe",price:6},{name:"Caisse tomates & poivrons",price:18}]},{name:"Atelier Couture & Retouches",category:"Artisanat",color:14362487,services:["Retouches rapides","Vêtements traditionnels","Broderie"],products:[{name:"Retouche express",price:15},{name:"Écharpe brodée main",price:38},{name:"Coussin artisanal",price:30}]},{name:"Menuiserie Bois & Barques",category:"Artisanat",color:9584654,services:["Entretien barques","Mobilier bois","Sur mesure"],products:[{name:"Maquette flouka en bois",price:55},{name:"Tabouret bois d’olivier",price:70},{name:"Planche à découper olivier",price:32}]},{name:"Club Sportif & Fitness Mellita",category:"Sport",color:14753096,services:["Musculation","Yoga plage","Coaching"],products:[{name:"Séance fitness",price:15},{name:"Cours yoga coucher soleil",price:25},{name:"Abonnement mois",price:90}]},{name:"Taxis & Navettes Port Sidi Youssef",category:"Mobilité",color:15381256,services:["Transfert bac SONOTRAK","Tour de l’île","24/7"],products:[{name:"Course Mellita ↔ Sidi Youssef",price:18},{name:"Course Mellita ↔ Remla",price:22},{name:"Tour complet 2 îles",price:120}]}],tl=Xs.map(i=>({x:i.x,z:i.z})),Ei=(nr.buildings||[]).filter(i=>Math.abs(i.x)<420&&Math.abs(i.z)<340),Xl=[];let dp=Math.max(1,Math.floor(Ei.length/(Ts.length+10))),nl=0;for(let i=0;i<Ts.length;i++){const e=Ts[i];let t=null,n=0;for(;n<Ei.length;){const a=Ei[(nl*dp+n)%Ei.length];if(!tl.some(s=>Math.hypot(s.x-a.x,s.z-a.z)<26)){t=a;break}n++}nl++,t||(t=Ei[i*19%Ei.length]||{x:(i-20)*18,z:i%5*35}),tl.push({x:t.x,z:t.z}),Xl.push({id:`est-${Xs.length+i+1}`,name:e.name,category:e.category,color:e.color,x:t.x,z:t.z,description:`${e.name} à Mellita (Île El Gharbi, Kerkennah) — services et produits disponibles sur place.`,services:e.services,products:e.products})}const Za=[...Xs,...Xl],ra=nr.centerLat,Xa=nr.centerLon,bs=111320,As=111320*Math.cos(ra*Math.PI/180);function fp(i,e){const t=ra-e/bs,n=Xa+i/As;return{lat:t,lon:n}}function mp(i,e,t){const n=2**t,a=Math.floor((e+180)/360*n),r=i*Math.PI/180,s=Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n);return{x:a,y:s}}function il(i,e,t){const n=2**t,a=i/n*360-180;return{lat:Math.atan(Math.sinh(Math.PI*(1-2*e/n)))*180/Math.PI,lon:a}}function al(i,e="rgba(7, 91, 103, 0.92)",t="#F8F6EF",n=!1){const a=document.createElement("canvas");a.width=n?256:420,a.height=n?54:76;const r=a.getContext("2d");r.fillStyle=e,r.beginPath(),r.roundRect(4,4,a.width-8,a.height-8,n?10:14),r.fill(),r.strokeStyle="#E7D6B5",r.lineWidth=n?2:3,r.stroke(),r.fillStyle=t,r.font=n?"bold 14px sans-serif":"bold 21px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i.slice(0,n?28:42),a.width/2,a.height/2);const s=new Gs(a);s.generateMipmaps=!1,s.minFilter=en;const o=new Vl(new Hs({map:s,transparent:!0}));return o.scale.set(n?6.8:9.5,n?1.35:1.7,1),o}function pp(i){const e=[],t={boats:[],seaMesh:null,setMapStyle:null},n=new _t({color:16316143,roughness:.85}),a=new _t({color:15721419,roughness:.88}),r=new _t({color:2139808,roughness:.55}),s=new _t({color:482151,roughness:.55}),o=new _t({color:14427686,roughness:.45}),l=new _t({color:1483594,roughness:.5}),u=new _t({color:16436245,roughness:.5}),h=new _t({color:14251863,roughness:.7}),f=new _t({color:16096779,roughness:.35}),d=new _t({color:1976635,roughness:.8}),p=17,_=5,M=Math.floor(_/2),m=mp(ra,Xa,p),c=il(m.x-M,m.y-M,p),T=il(m.x+M+1,m.y+M+1,p),E=(c.lon-Xa)*As,v=(T.lon-Xa)*As,L=-(c.lat-ra)*bs,A=-(T.lat-ra)*bs,w=v-E,R=A-L,S=(E+v)/2,y=(L+A)/2,C=document.createElement("canvas");C.width=_*256,C.height=_*256;const B=C.getContext("2d");B.fillStyle="#e7d6b5",B.fillRect(0,0,C.width,C.height);const F=new Gs(C);F.colorSpace=Gt,F.anisotropy=4;const $=new Di(w,R);$.rotateX(-Math.PI/2);const Z=new _t({map:F,roughness:.95,metalness:0}),Y=new Ye($,Z);Y.position.set(S,0,y),Y.receiveShadow=!0,i.add(Y);function j(U="satellite"){for(let V=-M;V<=M;V++)for(let q=-M;q<=M;q++){const X=m.x+q,me=m.y+V,te=U==="satellite"?`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${p}/${me}/${X}`:`https://tile.openstreetmap.org/${p}/${X}/${me}.png`,le=new Image;le.crossOrigin="anonymous",le.onload=()=>{B.drawImage(le,(q+M)*256,(V+M)*256,256,256),F.needsUpdate=!0},le.src=te}}j("satellite"),t.setMapStyle=j;const k=new Di(3600,3600);k.rotateX(-Math.PI/2);const ne=new Ye(k,new _t({color:1546395,roughness:.35}));ne.position.y=-.35,i.add(ne);const de=nr.buildings||[],_e=de.length,Ie=new ea(new pt(8.5,4.2,7.2),n,_e),$e=new ea(new pt(8.8,.35,7.5),a,_e);Ie.castShadow=!1,Ie.receiveShadow=!0;const G=new yt;de.forEach((U,V)=>{const q=.85+V%4*.12,X=V*37%100*.015;G.position.set(U.x,2.1*q,U.z),G.rotation.set(0,X,0),G.scale.set(1,q,1),G.updateMatrix(),Ie.setMatrixAt(V,G.matrix),G.position.set(U.x,4.2*q+.16,U.z),G.scale.set(1,1,1),G.updateMatrix(),$e.setMatrixAt(V,G.matrix)}),i.add(Ie,$e);function Q({x:U,z:V,w:q,h:X,d:me,wallMat:te=n,accentMat:le=r,label:Xe}){const J=new Zn,ue=new Ye(new pt(q,X,me),te);ue.position.y=X/2,ue.castShadow=!0,ue.receiveShadow=!0,J.add(ue);const oe=new Ye(new pt(q+.25,.5,me+.25),le);oe.position.y=X-.25,J.add(oe);const Ae=al(Xe);return Ae.position.set(0,X+3.2,0),J.add(Ae),J.position.set(U,.05,V),i.add(J),e.push({x:U,z:V,radius:Math.max(q,me)*.52}),J}const ge=Q({x:-299.4,z:32.9,w:18,h:5.5,d:10,wallMat:a,accentMat:s,label:"École de Mellita — Kerkennah, Sfax"}),ie=new Ye(new ei(.1,.12,9,6),n);ie.position.set(-7,4.5,7),ge.add(ie);const be=new Ye(new pt(2.4,1.5,.1),o);be.position.set(-5.7,8.2,7),ge.add(be);const Ce=Q({x:-287.4,z:-44,w:15,h:5.5,d:10,wallMat:n,accentMat:l,label:"Hôpital / Dispensaire de Mellita"}),Fe=new Ye(new pt(.8,2.6,.25),o);Fe.position.set(0,4,5.1);const nt=new Ye(new pt(2.6,.8,.25),o);nt.position.set(0,4,5.1),Ce.add(Fe,nt);const Be=new Zn,it=new Ye(new pt(4.2,1.9,2),n);it.position.y=1.25,Be.add(it);const I=new Ye(new pt(4.26,.35,2.04),o);I.position.y=1.1,Be.add(I);for(const[U,V]of[[-1.3,1],[1.3,1],[-1.3,-1],[1.3,-1]]){const q=new Ye(new ei(.38,.38,.25,10),d);q.rotation.x=Math.PI/2,q.position.set(U,.38,V),Be.add(q)}Be.position.set(-277,.05,-39),i.add(Be);const Et=Q({x:-214.5,z:-263.3,w:15,h:6,d:12,wallMat:n,accentMat:s,label:"Mosquée de Mellita"}),Pe=new Ye(new pt(3.2,16,3.2),n);Pe.position.set(6,8,4),Et.add(Pe);const ke=new Ye(new ks(2,3,4),r);ke.position.set(6,17.5,4),ke.rotation.y=Math.PI/4,Et.add(ke),Q({x:137.1,z:-10.3,w:12,h:5,d:9,wallMat:n,accentMat:u,label:"La Poste de Mellita (3015)"}),Q({x:-143.1,z:-11.7,w:11,h:4.8,d:8.5,wallMat:a,accentMat:h,label:"Épicerie & Commerce du Centre"}),Q({x:217.8,z:140.5,w:13,h:5,d:9.5,wallMat:n,accentMat:f,label:"Épicerie Magasin Le Bon Prix"}),Q({x:42.2,z:-56.6,w:11,h:4.8,d:8.5,wallMat:n,accentMat:r,label:"Épicerie & Café Salah — Mellita"});const Ee=Za.length,Qe=new ea(new pt(10.5,4.6,8.5),n,Ee),Se=new ea(new pt(10.8,.55,8.8),new _t({color:16777215,roughness:.45}),Ee),b=new ea(new tr(.95),new _t({color:16777215,emissive:2139808,emissiveIntensity:.45}),Ee),g=new qe;return Za.forEach((U,V)=>{G.position.set(U.x,2.3,U.z),G.rotation.set(0,0,0),G.scale.set(1,1,1),G.updateMatrix(),Qe.setMatrixAt(V,G.matrix),G.position.set(U.x,4.45,U.z),G.updateMatrix(),Se.setMatrixAt(V,G.matrix),g.setHex(U.color||2139808),Se.setColorAt(V,g),G.position.set(U.x,6.2,U.z+4.8),G.updateMatrix(),b.setMatrixAt(V,G.matrix),b.setColorAt(V,g);const q=al(`${U.name}`,"rgba(7, 91, 103, 0.9)","#F8F6EF",!0);q.position.set(U.x,7.6,U.z+2.4),i.add(q)}),Se.instanceColor.needsUpdate=!0,b.instanceColor.needsUpdate=!0,i.add(Qe,Se,b),{obstacles:e,animated:t,mapBounds:{minX:E,maxX:v,minZ:L,maxZ:A}}}function ql({shirtColor:i=2139808,pantsColor:e=1976635,hatColor:t=15193781,isPlayer:n=!1,label:a=""}={}){const r=new Zn,s=new _t({color:15843995,roughness:.7}),o=new _t({color:i,roughness:.6}),l=new _t({color:e,roughness:.7}),u=new _t({color:t,roughness:.8}),h=new Ye(new pt(.75,.9,.42),o);h.position.y=1.35,h.castShadow=!0,r.add(h);const f=new Ye(new Ws(.32,16,16),s);f.position.y=2.12,f.castShadow=!0,r.add(f);const d=new Ye(new ei(.5,.5,.07,16),u);d.position.y=2.34,d.castShadow=!0,r.add(d);const p=new Ye(new ei(.28,.32,.24,16),u);if(p.position.y=2.48,p.castShadow=!0,r.add(p),n){const L=new _t({color:14251863,roughness:.6}),A=new Ye(new pt(.52,.65,.25),L);A.position.set(0,1.38,-.32),A.castShadow=!0,r.add(A)}const _=new pt(.2,.75,.2),M=new Ye(_,o);M.position.set(-.5,1.35,0),M.castShadow=!0,r.add(M);const m=new Ye(_,o);m.position.set(.5,1.35,0),m.castShadow=!0,r.add(m);const c=new pt(.24,.82,.24),T=new Ye(c,l);T.position.set(-.19,.45,0),T.castShadow=!0,r.add(T);const E=new Ye(c,l);E.position.set(.19,.45,0),E.castShadow=!0,r.add(E);let v=null;if(!n&&a){const L=document.createElement("canvas");L.width=320,L.height=72;const A=L.getContext("2d");A.fillStyle="rgba(7, 91, 103, 0.88)",A.beginPath(),A.roundRect(10,10,300,52,16),A.fill(),A.strokeStyle="#E7D6B5",A.lineWidth=3,A.stroke(),A.fillStyle="#F8F6EF",A.font="bold 24px sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText(a,160,36);const w=new Gs(L),R=new Vl(new Hs({map:w,transparent:!0}));R.position.set(0,3.25,0),R.scale.set(2.8,.65,1),r.add(R),v=new Ye(new tr(.24),new _t({color:16436245,emissive:14251782,emissiveIntensity:.45,roughness:.25})),v.position.set(0,3.9,0),r.add(v)}return{group:r,limbs:{leftArm:M,rightArm:m,leftLeg:T,rightLeg:E},markerMesh:v}}function gp(i,e,t){const n=Math.sin(e*9)*.65*t;i.leftLeg.rotation.x=n,i.rightLeg.rotation.x=-n,i.leftArm.rotation.x=-n*.85,i.rightArm.rotation.x=n*.85}function ta(i){return`${Math.round(i).toLocaleString("fr-FR")} $`}function xp({npcs:i,onTransfer:e,onResetWallet:t,onAdminUpdateProfile:n,onAdminAddOffer:a,onAdminDeleteOffer:r,onAdminNpcTransfer:s,onTriggerNpc:o,onTriggerEst:l}){const u=document.getElementById("start-overlay"),h=document.getElementById("start-btn"),f=document.getElementById("hud"),d=document.getElementById("player-balance"),p=document.getElementById("open-transfer-btn"),_=document.getElementById("open-char-admin-btn"),M=document.getElementById("reset-wallet-btn"),m=document.getElementById("inventory-panel"),c=document.getElementById("inventory-list"),T=document.getElementById("interact-npc-btn"),E=document.getElementById("interact-npc-text"),v=document.getElementById("interact-est-btn"),L=document.getElementById("interact-est-text"),A=document.getElementById("mobile-interact-btn"),w=document.getElementById("toast"),R=document.getElementById("dialogue-box"),S=document.getElementById("dialogue-name"),y=document.getElementById("dialogue-role"),C=document.getElementById("dialogue-npc-balance"),B=document.getElementById("dialogue-open-admin"),F=document.getElementById("dialogue-text"),$=document.getElementById("dialogue-choices"),Z=document.getElementById("dialogue-close"),Y=document.getElementById("direct-amount-input"),j=document.getElementById("direct-send-btn"),k=document.getElementById("shop-box"),ne=document.getElementById("shop-name"),de=document.getElementById("shop-category"),_e=document.getElementById("shop-desc"),Ie=document.getElementById("shop-services"),$e=document.getElementById("shop-products"),G=document.getElementById("shop-close"),Q=document.getElementById("est-search-input"),ge=document.getElementById("transfer-modal"),ie=document.getElementById("transfer-modal-close"),be=document.getElementById("modal-player-balance"),Ce=document.getElementById("transfer-target"),Fe=document.getElementById("transfer-amount"),nt=document.getElementById("transfer-submit-btn"),Be=document.getElementById("all-balances-list"),it=document.getElementById("tx-history-list"),I=document.getElementById("char-admin-modal"),Et=document.getElementById("char-admin-close"),Pe=document.getElementById("admin-char-select"),ke=document.getElementById("admin-char-balance"),Ee=document.getElementById("admin-char-status"),Qe=document.getElementById("admin-char-greeting"),Se=document.getElementById("admin-save-profile"),b=document.getElementById("admin-offers-list"),g=document.getElementById("admin-new-offer-name"),U=document.getElementById("admin-new-offer-price"),V=document.getElementById("admin-add-offer-btn"),q=document.getElementById("admin-send-to"),X=document.getElementById("admin-send-amount"),me=document.getElementById("admin-send-btn"),te=document.getElementById("time-toggle-btn"),le=document.getElementById("map-style-btn"),Xe=document.getElementById("gps-coords"),J=document.getElementById("teleport-buttons"),ue=document.getElementById("minimap"),oe=ue.getContext("2d");let Ae=null,fe=!1,We=!1,Le=!1,Ze=!1,z=null,ae=null;for(const xe of i){const Ne=document.createElement("option");Ne.value=xe.id,Ne.textContent=`${xe.name} (${xe.role})`,Ce.appendChild(Ne);const ze=document.createElement("option");ze.value=xe.id,ze.textContent=`${xe.name}`,Pe.appendChild(ze)}function W(xe){w.textContent=xe,w.classList.remove("hidden"),clearTimeout(Ae),Ae=setTimeout(()=>{w.classList.add("hidden")},3200)}function K(xe){if(!xe)return;const Ne=Pe.value||i[0].id,ze=xe.npcProfiles[Ne];if(!ze)return;ke.textContent=ta(xe.npcBalances[Ne]??1e4),Ee.value=ze.status||"Ouvert",Qe.value=ze.greeting||"",b.innerHTML="";for(const ht of ze.offers||[]){const lt=document.createElement("div");lt.className="balance-item";const Ct=document.createElement("span");Ct.textContent=`${ht.name} — ${ht.price} $`;const x=document.createElement("button");x.type="button",x.className="del-offer-btn",x.textContent="Supprimer",x.addEventListener("click",()=>r(Ne,ht.id)),lt.append(Ct,x),b.appendChild(lt)}q.innerHTML="";const De=document.createElement("option");De.value="__PLAYER__",De.textContent="Moi (Joueur principal)",q.appendChild(De);for(const ht of i){if(ht.id===Ne)continue;const lt=document.createElement("option");lt.value=ht.id,lt.textContent=ht.name,q.appendChild(lt)}}function ce(xe){ae=xe;const Ne=ta(xe.playerBalance);if(d.textContent=Ne,be.textContent=Ne,z&&(C.textContent=ta(xe.npcBalances[z]??1e4)),xe.inventory.length>0){m.classList.remove("hidden"),c.innerHTML="";for(const ze of xe.inventory.slice(-6)){const De=document.createElement("span");De.className="pill pill-item",De.textContent=ze,c.appendChild(De)}}else m.classList.add("hidden");Be.innerHTML="";for(const ze of i){const De=document.createElement("div");De.className="balance-item",De.innerHTML=`<span><strong>${ze.name}</strong></span><span>${ta(xe.npcBalances[ze.id]??1e4)}</span>`,Be.appendChild(De)}if(it.innerHTML="",xe.history.length===0){const ze=document.createElement("div");ze.className="history-item",ze.textContent="Aucune transaction pour le moment.",it.appendChild(ze)}else for(const ze of xe.history.slice(0,6)){const De=document.createElement("div");De.className="history-item",De.textContent=ze,it.appendChild(De)}Ze&&K(xe)}function re({npcLabel:xe,estLabel:Ne}){const ze=fe||Le||We||Ze;!ze&&xe?(E.textContent=xe,T.classList.remove("hidden")):T.classList.add("hidden"),!ze&&Ne?(L.textContent=Ne,v.classList.remove("hidden")):v.classList.add("hidden");const De=xe||Ne;!ze&&De?(A.textContent=De,A.classList.remove("hidden")):A.classList.add("hidden")}T.addEventListener("click",()=>o()),v.addEventListener("click",()=>l());function Re(){fe=!1,z=null,R.classList.add("hidden")}function at(){We=!1,k.classList.add("hidden")}function gt(){Ze=!1,I.classList.add("hidden")}function je(xe){Re(),at(),Le=!1,ge.classList.add("hidden"),Ze=!0,re({npcLabel:null,estLabel:null}),xe&&(Pe.value=xe),K(ae),I.classList.remove("hidden")}function Nt(xe,Ne,ze){at(),fe=!0,z=xe.id,re({npcLabel:null,estLabel:null});const De=Ne.npcProfiles[xe.id]||xe;if(R.classList.remove("hidden"),S.textContent=De.name,y.textContent=`${De.role} • Statut : ${De.status}`,C.textContent=ta(Ne.npcBalances[xe.id]??1e4),F.textContent=De.greeting,$.innerHTML="",De.status==="En pause"){const ht=document.createElement("div");ht.className="history-item",ht.textContent="Ce personnage est actuellement en pause (modifiable via son Admin).",$.appendChild(ht)}else for(const ht of De.offers||[]){const lt=document.createElement("button");lt.type="button",lt.className="choice-btn",lt.textContent=`🛒 ${ht.name} — ${ht.price} $`,lt.addEventListener("click",()=>{ze.buyItem(xe.id,ht.name,ht.price)}),$.appendChild(lt)}}function Kt(xe,Ne){Re(),We=!0,re({npcLabel:null,estLabel:null}),ne.textContent=xe.name,de.textContent=`${xe.category} • Mellita, Kerkennah`,_e.textContent=xe.description,Ie.innerHTML="";for(const ze of xe.services||[]){const De=document.createElement("span");De.className="pill",De.textContent=ze,Ie.appendChild(De)}$e.innerHTML="";for(const ze of xe.products||[]){const De=document.createElement("button");De.type="button",De.className="choice-btn",De.textContent=`🛒 ${ze.name} — ${ze.price} $`,De.addEventListener("click",()=>{Ne(xe,ze)}),$e.appendChild(De)}k.classList.remove("hidden")}Z.addEventListener("click",Re),B.addEventListener("click",()=>je(z)),G.addEventListener("click",at),Et.addEventListener("click",gt),_.addEventListener("click",()=>je(Pe.value||i[0].id)),Pe.addEventListener("change",()=>K(ae)),Se.addEventListener("click",()=>{n(Pe.value,{status:Ee.value,greeting:Qe.value.trim()})}),V.addEventListener("click",()=>{const xe=g.value.trim(),Ne=Number(U.value);!xe||!Ne||Ne<=0||(a(Pe.value,xe,Ne),g.value="")}),me.addEventListener("click",()=>{const xe=Pe.value,Ne=q.value,ze=Number(X.value);s(xe,Ne,ze)}),j.addEventListener("click",()=>{z&&e(z,Number(Y.value))}),document.querySelectorAll(".quick-amt").forEach(xe=>{xe.addEventListener("click",()=>{z&&e(z,Number(xe.getAttribute("data-amt")))})}),p.addEventListener("click",()=>{Re(),at(),gt(),Le=!0,re({npcLabel:null,estLabel:null}),ge.classList.remove("hidden")}),ie.addEventListener("click",()=>{Le=!1,ge.classList.add("hidden")}),nt.addEventListener("click",()=>{e(Ce.value,Number(Fe.value))}),M.addEventListener("click",()=>t());const vn=document.getElementById("joystick-zone"),Hi=document.getElementById("joystick-knob"),Ft={x:0,y:0};let Nn=null;function Gi(xe,Ne){const ze=vn.getBoundingClientRect(),De=ze.left+ze.width/2,ht=ze.top+ze.height/2,lt=ze.width*.36;let Ct=xe-De,x=Ne-ht;const P=Math.hypot(Ct,x);P>lt&&(Ct=Ct/P*lt,x=x/P*lt),Hi.style.transform=`translate(calc(-50% + ${Ct}px), calc(-50% + ${x}px))`,Ft.x=Ct/lt,Ft.y=x/lt}function ki(){Nn=null,Ft.x=0,Ft.y=0,Hi.style.transform="translate(-50%, -50%)"}vn.addEventListener("touchstart",xe=>{const Ne=xe.changedTouches[0];Nn=Ne.identifier,Gi(Ne.clientX,Ne.clientY)}),vn.addEventListener("touchmove",xe=>{for(const Ne of xe.changedTouches)Ne.identifier===Nn&&Gi(Ne.clientX,Ne.clientY)}),vn.addEventListener("touchend",ki),vn.addEventListener("touchcancel",ki);function ni(xe,Ne){const ze=ue.width,De=ue.height,ht=ze/2,lt=De/2,Ct=.16;oe.clearRect(0,0,ze,De),oe.fillStyle="#d9cfa8",oe.fillRect(0,0,ze,De),oe.strokeStyle="rgba(7, 91, 103, 0.14)",oe.lineWidth=1,oe.beginPath(),oe.moveTo(ht,0),oe.lineTo(ht,De),oe.moveTo(0,lt),oe.lineTo(ze,lt),oe.stroke();for(const x of Ne)oe.fillStyle="#f59e0b",oe.beginPath(),oe.arc(ht+x.position.x*Ct,lt+x.position.z*Ct,4,0,Math.PI*2),oe.fill();oe.fillStyle="#075b67",oe.strokeStyle="#ffffff",oe.lineWidth=2,oe.beginPath(),oe.arc(ht+xe.x*Ct,lt+xe.z*Ct,4.5,0,Math.PI*2),oe.fill(),oe.stroke()}return{startOverlay:u,startBtn:h,hudEl:f,mobileInteractBtn:A,timeToggleBtn:te,mapStyleBtn:le,gpsCoordsEl:Xe,teleportContainer:J,estSearchInput:Q,joystickVec:Ft,isUiBlocking:()=>fe||Le||We||Ze,showToast:W,updateEconomyUI:ce,setPrompts:re,openDialogue:Nt,closeDialogue:Re,openShop:Kt,closeShop:at,closeAdmin:gt,drawMinimap:ni}}const Yl="mellita_life_economy_v2";function qa(){const i={},e={};for(const t of jn)i[t.id]=la,e[t.id]={name:t.name,role:t.role,status:t.status,greeting:t.greeting,offers:t.offers.map(n=>({...n}))};return{playerBalance:la,npcBalances:i,npcProfiles:e,inventory:[],history:[]}}function _p(){try{const i=localStorage.getItem(Yl);if(!i)return qa();const e=JSON.parse(i),t=qa();return{playerBalance:typeof e.playerBalance=="number"?e.playerBalance:t.playerBalance,npcBalances:{...t.npcBalances,...e.npcBalances||{}},npcProfiles:{...t.npcProfiles,...e.npcProfiles||{}},inventory:Array.isArray(e.inventory)?e.inventory:[],history:Array.isArray(e.history)?e.history:[]}}catch{return qa()}}function zn(i){localStorage.setItem(Yl,JSON.stringify({playerBalance:i.playerBalance,npcBalances:i.npcBalances,npcProfiles:i.npcProfiles,inventory:i.inventory,history:i.history.slice(0,30)}))}const $l=document.getElementById("game-canvas"),Oi=new Qm({canvas:$l,antialias:!0});Oi.setSize(window.innerWidth,window.innerHeight);Oi.setPixelRatio(Math.min(window.devicePixelRatio,1.5));Oi.shadowMap.enabled=!0;Oi.shadowMap.type=cl;const Yt=new ep;Yt.background=new qe(8902632);Yt.fog=new Os(8902632,.0014);const sa=new Xt(58,window.innerWidth/window.innerHeight,.1,1400),ws=new ap(16316143,2139808,.85);Yt.add(ws);const Dt=new op(16774620,1.35);Dt.position.set(42,55,28);Dt.castShadow=!0;Dt.shadow.mapSize.set(1024,1024);Dt.shadow.camera.left=-70;Dt.shadow.camera.right=70;Dt.shadow.camera.top=70;Dt.shadow.camera.bottom=-70;Yt.add(Dt);const{obstacles:Kl,animated:rl,mapBounds:Fa}=pp(Yt),rt=ql({shirtColor:15680580,pantsColor:1920728,hatColor:15193781,isPlayer:!0});rt.group.position.set(-143.1,.1,8);rt.group.rotation.y=Math.PI;Yt.add(rt.group);const sl=jn.map(i=>{const e=ql({shirtColor:i.shirtColor,pantsColor:i.pantsColor,hatColor:i.hatColor,label:i.name});return e.group.position.set(i.position.x,.1,i.position.z),Yt.add(e.group),Kl.push({x:i.position.x,z:i.position.z,radius:.75}),{data:i,...e}}),na=_p(),pe={started:!1,sunset:!1,playerBalance:na.playerBalance,npcBalances:na.npcBalances,npcProfiles:na.npcProfiles,inventory:na.inventory,history:na.history,nearNpc:null,nearEst:null},ir={transferMoney(i,e,t="Transfert"){const n=Math.floor(Number(e));if(!Number.isFinite(n)||n<=0)return we.showToast("Montant invalide."),!1;if(n>pe.playerBalance)return we.showToast(`Solde insuffisant (${pe.playerBalance.toLocaleString("fr-FR")} $).`),!1;const a=jn.find(r=>r.id===i);return a?(pe.playerBalance-=n,pe.npcBalances[i]=(pe.npcBalances[i]??la)+n,pe.history.unshift(`-${n.toLocaleString("fr-FR")} $ → ${a.name} (${t})`),zn(pe),we.updateEconomyUI(pe),we.showToast(`Envoyé ${n.toLocaleString("fr-FR")} $ à ${a.name} !`),!0):!1},buyItem(i,e,t){const n=ir.transferMoney(i,t,`Achat: ${e}`);return n&&(pe.inventory.push(e),zn(pe),we.updateEconomyUI(pe),we.showToast(`Acheté : ${e} (-${t} $)`)),n},buyFromEstablishment(i,e){return e.price>pe.playerBalance?(we.showToast(`Solde insuffisant (${pe.playerBalance.toLocaleString("fr-FR")} $).`),!1):(pe.playerBalance-=e.price,pe.inventory.push(e.name),pe.history.unshift(`-${e.price} $ → ${i.name} (${e.name})`),zn(pe),we.updateEconomyUI(pe),we.showToast(`Acheté à ${i.name} : ${e.name} (-${e.price} $)`),!0)}};function qs(){if(!pe.nearNpc)return;const i=pe.nearNpc,e=rt.group.position.x-i.group.position.x,t=rt.group.position.z-i.group.position.z;i.group.rotation.y=Math.atan2(e,t),we.openDialogue(i.data,pe,ir)}function ja(){pe.nearEst&&we.openShop(pe.nearEst,ir.buyFromEstablishment)}const we=xp({npcs:jn,onTransfer:(i,e)=>ir.transferMoney(i,e,"Don direct"),onResetWallet:()=>{const i=qa();pe.playerBalance=i.playerBalance,pe.npcBalances=i.npcBalances,pe.npcProfiles=i.npcProfiles,pe.inventory=[],pe.history=[],zn(pe),we.updateEconomyUI(pe),we.showToast("Soldes et profils réinitialisés à 10 000 $ !")},onAdminUpdateProfile:(i,e)=>{const t=pe.npcProfiles[i];t&&(t.status=e.status,e.greeting&&(t.greeting=e.greeting),zn(pe),we.updateEconomyUI(pe),we.showToast(`Profil de ${t.name} mis à jour !`))},onAdminAddOffer:(i,e,t)=>{const n=pe.npcProfiles[i];n&&(n.offers.push({id:`o-${Date.now()}`,name:e,price:Math.floor(t)}),zn(pe),we.updateEconomyUI(pe),we.showToast(`Service ajouté pour ${n.name} : ${e} (${t} $)`))},onAdminDeleteOffer:(i,e)=>{const t=pe.npcProfiles[i];t&&(t.offers=t.offers.filter(n=>n.id!==e),zn(pe),we.updateEconomyUI(pe),we.showToast("Service supprimé."))},onAdminNpcTransfer:(i,e,t)=>{const n=Math.floor(Number(t));if(!Number.isFinite(n)||n<=0){we.showToast("Montant invalide.");return}const a=pe.npcBalances[i]??la;if(n>a){we.showToast("Solde insuffisant sur ce personnage.");return}const r=jn.find(s=>s.id===i);if(pe.npcBalances[i]=a-n,e==="__PLAYER__")pe.playerBalance+=n,pe.history.unshift(`+${n.toLocaleString("fr-FR")} $ ← ${r==null?void 0:r.name} (Admin)`),we.showToast(`${r==null?void 0:r.name} t’a envoyé ${n.toLocaleString("fr-FR")} $ !`);else{const s=jn.find(o=>o.id===e);pe.npcBalances[e]=(pe.npcBalances[e]??la)+n,pe.history.unshift(`${r==null?void 0:r.name} → ${s==null?void 0:s.name} : ${n.toLocaleString("fr-FR")} $`),we.showToast(`${r==null?void 0:r.name} a envoyé ${n.toLocaleString("fr-FR")} $ à ${s==null?void 0:s.name}`)}zn(pe),we.updateEconomyUI(pe)},onTriggerNpc:qs,onTriggerEst:ja});we.updateEconomyUI(pe);function Zl(i=""){const e=i.trim().toLowerCase();we.teleportContainer.innerHTML="";const t=Za.filter(n=>!e||n.name.toLowerCase().includes(e)||n.category.toLowerCase().includes(e));for(const n of t){const a=document.createElement("button");a.type="button",a.className="tp-btn",a.textContent=`${n.name} (${n.category})`,a.addEventListener("click",()=>{rt.group.position.set(n.x,.1,n.z+9.5),we.showToast(`Devant : ${n.name}`)}),we.teleportContainer.appendChild(a)}}Zl();we.estSearchInput.addEventListener("input",i=>{Zl(i.target.value)});let Ba="satellite";we.mapStyleBtn.addEventListener("click",()=>{Ba=Ba==="satellite"?"osm":"satellite",rl.setMapStyle&&rl.setMapStyle(Ba),we.showToast(Ba==="satellite"?"Vue Satellite réelle activée":"Vue Plan OpenStreetMap activée")});we.startBtn.addEventListener("click",()=>{pe.started=!0,we.startOverlay.classList.add("hidden"),we.hudEl.classList.remove("hidden"),we.showToast("Bienvenue à Mellita ! Approche-toi d’un établissement (F) ou d’une personne (E).")});we.timeToggleBtn.addEventListener("click",()=>{pe.sunset=!pe.sunset,pe.sunset?(Yt.background.setHex(15242603),Yt.fog.color.setHex(15242603),Dt.color.setHex(16752222),Dt.intensity=1.25,Dt.position.set(-55,18,-25),ws.intensity=.6):(Yt.background.setHex(8902632),Yt.fog.color.setHex(8902632),Dt.color.setHex(16774620),Dt.intensity=1.35,Dt.position.set(42,55,28),ws.intensity=.85)});const Lt={};let Xn=Math.PI,Ys=!1,Cs=0;window.addEventListener("keydown",i=>{Lt[i.code]=!0,pe.started&&!we.isUiBlocking()&&((i.code==="KeyE"||i.code==="Space")&&(pe.nearNpc?qs():pe.nearEst&&ja()),i.code==="KeyF"&&pe.nearEst&&ja()),i.code==="Escape"&&we.isUiBlocking()&&(we.closeDialogue(),we.closeShop(),we.closeAdmin())});window.addEventListener("keyup",i=>{Lt[i.code]=!1});$l.addEventListener("pointerdown",i=>{Ys=!0,Cs=i.clientX});window.addEventListener("pointermove",i=>{if(!Ys||!pe.started||we.isUiBlocking())return;const e=i.clientX-Cs;Cs=i.clientX,Xn-=e*.006});window.addEventListener("pointerup",()=>{Ys=!1});we.mobileInteractBtn.addEventListener("click",()=>{pe.started&&!we.isUiBlocking()&&(pe.nearNpc?qs():pe.nearEst&&ja())});function ol(i,e){if(i<Fa.minX+15||i>Fa.maxX-15||e<Fa.minZ+15||e>Fa.maxZ-15)return!1;for(const t of Kl)if(Math.hypot(i-t.x,e-t.z)<t.radius+.55)return!1;return!0}window.addEventListener("resize",()=>{sa.aspect=window.innerWidth/window.innerHeight,sa.updateProjectionMatrix(),Oi.setSize(window.innerWidth,window.innerHeight)});const ll=new lp;function jl(){requestAnimationFrame(jl);const i=Math.min(ll.getDelta(),.05),e=ll.elapsedTime;for(const s of sl)s.limbs.rightArm.rotation.z=Math.sin(e*2.2+s.data.position.x)*.12,s.markerMesh&&(s.markerMesh.visible=!0,s.markerMesh.rotation.y=e*2,s.markerMesh.position.y=3.9+Math.sin(e*3)*.16);let t=!1;if(pe.started&&!we.isUiBlocking()){Lt.KeyQ&&(Xn+=1.9*i),Lt.KeyR&&(Xn-=1.9*i);let s=0,o=0;(Lt.KeyW||Lt.ArrowUp)&&(s+=1),(Lt.KeyS||Lt.ArrowDown)&&(s-=1),(Lt.KeyA||Lt.ArrowLeft)&&(o-=1),(Lt.KeyD||Lt.ArrowRight)&&(o+=1),s-=we.joystickVec.y,o+=we.joystickVec.x;const l=Math.hypot(s,o);if(l>.08){t=!0;const _=16*(Lt.ShiftLeft||Lt.ShiftRight?2.2:1)*Math.min(l,1),M=s/l,m=o/l,c=Math.sin(Xn),T=Math.cos(Xn),E=(c*M+T*m)*_*i,v=(T*M-c*m)*_*i,L=rt.group.position.x+E,A=rt.group.position.z+v;ol(L,rt.group.position.z)&&(rt.group.position.x=L),ol(rt.group.position.x,A)&&(rt.group.position.z=A);let R=Math.atan2(E,v)-rt.group.rotation.y;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;rt.group.rotation.y+=R*Math.min(1,i*12)}let u=null,h=6;for(const p of sl){const _=Math.hypot(rt.group.position.x-p.group.position.x,rt.group.position.z-p.group.position.z);_<h&&(h=_,u=p)}let f=null,d=14.5;for(const p of Za){const _=Math.hypot(rt.group.position.x-p.x,rt.group.position.z-p.z);_<d&&(d=_,f=p)}pe.nearNpc=u,pe.nearEst=f,we.setPrompts({npcLabel:u?`Parler / Acheter — ${u.data.name}`:null,estLabel:f?`Services & Boutique — ${f.name}`:null})}gp(rt.limbs,e,t?1:0);const n=11.5,a=6,r=new N(rt.group.position.x-Math.sin(Xn)*n,rt.group.position.y+a,rt.group.position.z-Math.cos(Xn)*n);if(sa.position.lerp(r,Math.min(1,i*7)),sa.lookAt(rt.group.position.x,rt.group.position.y+1.8,rt.group.position.z),pe.started){we.drawMinimap(rt.group.position,jn);const s=fp(rt.group.position.x,rt.group.position.z);we.gpsCoordsEl.textContent=`${s.lat.toFixed(4)}° N, ${s.lon.toFixed(4)}° E`}Oi.render(Yt,sa)}jl();
