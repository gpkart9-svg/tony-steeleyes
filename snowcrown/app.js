(()=>{var mu=0,bl=1,gu=2;var th=1,Zo=2,yn=3,cn=0,Se=1,Me=2,Nn=0,Hi=1,pr=2,Sl=3,El=4,xu=5,oi=100,_u=101,vu=102,wl=103,Tl=104,yu=200,Mu=201,bu=202,Su=203,eo=204,no=205,Eu=206,wu=207,Tu=208,Au=209,Ru=210,Cu=211,Pu=212,Iu=213,Lu=214,Uu=0,Du=1,Nu=2,mr=3,Ou=4,Fu=5,Bu=6,zu=7,Ko=0,ku=1,Hu=2,On=0,Gu=1,Vu=2,Wu=3,Jo=4,Xu=5,qu=6,$u=7;var eh=300,Wi=301,Xi=302,io=303,so=304,$r=306,zn=1e3,je=1001,ro=1002,we=1003,Al=1004;var rs=1005;var Oe=1006,xa=1007;var ci=1008;var Fn=1009,Yu=1010,Zu=1011,jo=1012,nh=1013,Dn=1014,on=1015,_s=1016,ih=1017,sh=1018,ui=1020,Ku=1021,Qe=1023,Ju=1024,ju=1025,di=1026,qi=1027,rh=1028,ah=1029,Qu=1030,oh=1031,lh=1033,_a=33776,va=33777,ya=33778,Ma=33779,Rl=35840,Cl=35841,Pl=35842,Il=35843,ch=36196,Ll=37492,Ul=37496,Dl=37808,Nl=37809,Ol=37810,Fl=37811,Bl=37812,zl=37813,kl=37814,Hl=37815,Gl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,$l=37821,ba=36492,Yl=36494,Zl=36495,td=36283,Kl=36284,Jl=36285,jl=36286;var gr=2300,xr=2301,Sa=2302,Ql=2400,tc=2401,ec=2402;var ed=3200,nd=3201,Qo=0,id=1,Un="",Fe="srgb",Vn="srgb-linear",tl="display-p3",Yr="display-p3-linear",_r="linear",re="srgb",vr="rec709",yr="p3";var _i=7680;var nc=519,sd=512,rd=513,ad=514,hh=515,od=516,ld=517,cd=518,hd=519,ao=35044;var ic="300 es",oo=1035,bn=2e3,Mr=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ea=Math.PI/180,lo=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function wa(i,t,e){return(1-e)*i+e*t}function sc(i){return(i&i-1)===0&&i!==0}function co(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ln(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],x=s[4],S=s[7],R=s[2],C=s[5],y=s[8];return r[0]=o*_+a*b+l*R,r[3]=o*m+a*x+l*C,r[6]=o*p+a*S+l*y,r[1]=c*_+h*b+u*R,r[4]=c*m+h*x+u*C,r[7]=c*p+h*S+u*y,r[2]=d*_+f*b+g*R,r[5]=d*m+f*x+g*C,r[8]=d*p+f*S+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new zt;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=br("canvas");return i.style.display="block",i}var rc={};function dh(i){i in rc||(rc[i]=!0,console.warn(i))}var ac=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),oc=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zs={[Vn]:{transfer:_r,primaries:vr,toReference:i=>i,fromReference:i=>i},[Fe]:{transfer:re,primaries:vr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Yr]:{transfer:_r,primaries:yr,toReference:i=>i.applyMatrix3(oc),fromReference:i=>i.applyMatrix3(ac)},[tl]:{transfer:re,primaries:yr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(oc),fromReference:i=>i.applyMatrix3(ac).convertLinearToSRGB()}},fd=new Set([Vn,Yr]),Qt={enabled:!0,_workingColorSpace:Vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!fd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=zs[t].toReference,s=zs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return zs[i].primaries},getTransfer:function(i){return i===Un?_r:zs[i].transfer}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vi,Sr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=br("canvas")),vi.width=t.width,vi.height=t.height;let n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ra(s[o].image)):r.push(Ra(s[o]))}else r=Ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var md=0,Be=class i extends kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=je,s=je,r=Oe,o=ci,a=Qe,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Bn(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zn:t.x=t.x-Math.floor(t.x);break;case je:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zn:t.y=t.y-Math.floor(t.y);break;case je:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=eh;Be.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,S=(f+1)/2,R=(p+1)/2,C=(h+d)/4,y=(u+_)/4,T=(g+m)/4;return x>S&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=y/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=y/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},wr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let R=Math.sqrt(x),C=Math.atan2(R,p*b);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}let S=a*b;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+_*S,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new I,lc=new Hn,En=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ze):Ze.fromBufferAttribute(r,o),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Hs.subVectors(this.max,as),yi.subVectors(t.a,as),Mi.subVectors(t.b,as),bi.subVectors(t.c,as),An.subVectors(Mi,yi),Rn.subVectors(bi,Mi),ti.subVectors(yi,bi);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-ti.z,ti.y,An.z,0,-An.x,Rn.z,0,-Rn.x,ti.z,0,-ti.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-ti.y,ti.x,0];return!Pa(e,yi,Mi,bi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,yi,Mi,bi,Hs))?!1:(Gs.crossVectors(An,Rn),e=[Gs.x,Gs.y,Gs.z],Pa(e,yi,Mi,bi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mn=[new I,new I,new I,new I,new I,new I,new I,new I],Ze=new I,ks=new En,yi=new I,Mi=new I,bi=new I,An=new I,Rn=new I,ti=new I,as=new I,Hs=new I,Gs=new I,ei=new I;function Pa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ei.fromArray(i,r);let a=s.x*Math.abs(ei.x)+s.y*Math.abs(ei.y)+s.z*Math.abs(ei.z),l=t.dot(ei),c=e.dot(ei),h=n.dot(ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gd=new En,os=new I,Ia=new I,Gn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);let e=os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Ia)),this.expandByPoint(os.copy(t.center).sub(Ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new I,La=new I,Vs=new I,Cn=new I,Ua=new I,Ws=new I,Da=new I,Tr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){La.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(La);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vs),a=Cn.dot(this.direction),l=-Cn.dot(Vs),c=Cn.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(La).addScaledVector(Vs,d),f}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),s=gn.dot(gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,s,r){Ua.subVectors(e,t),Ws.subVectors(n,t),Da.crossVectors(Ua,Ws);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);let l=a*this.direction.dot(Ws.crossVectors(Cn,Ws));if(l<0)return null;let c=a*this.direction.dot(Ua.cross(Cn));if(c<0||l+c>o)return null;let h=-a*Cn.dot(Da);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),o=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Pn.crossVectors(n,ke),Pn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Pn.crossVectors(n,ke)),Pn.normalize(),Xs.crossVectors(ke,Pn),s[0]=Pn.x,s[4]=Xs.x,s[8]=ke.x,s[1]=Pn.y,s[5]=Xs.y,s[9]=ke.y,s[2]=Pn.z,s[6]=Xs.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],x=n[7],S=n[11],R=n[15],C=s[0],y=s[4],T=s[8],N=s[12],v=s[1],A=s[5],q=s[9],F=s[13],w=s[2],D=s[6],O=s[10],X=s[14],k=s[3],Z=s[7],tt=s[11],nt=s[15];return r[0]=o*C+a*v+l*w+c*k,r[4]=o*y+a*A+l*D+c*Z,r[8]=o*T+a*q+l*O+c*tt,r[12]=o*N+a*F+l*X+c*nt,r[1]=h*C+u*v+d*w+f*k,r[5]=h*y+u*A+d*D+f*Z,r[9]=h*T+u*q+d*O+f*tt,r[13]=h*N+u*F+d*X+f*nt,r[2]=g*C+_*v+m*w+p*k,r[6]=g*y+_*A+m*D+p*Z,r[10]=g*T+_*q+m*O+p*tt,r[14]=g*N+_*F+m*X+p*nt,r[3]=b*C+x*v+S*w+R*k,r[7]=b*y+x*A+S*D+R*Z,r[11]=b*T+x*q+S*O+R*tt,r[15]=b*N+x*F+S*X+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,S=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,R=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,C=e*b+n*x+s*S+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/C;return t[0]=b*y,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*y,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*y,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*y,t[4]=x*y,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*y,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*y,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*y,t[8]=S*y,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*y,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*y,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*y,t[12]=R*y,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*y,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*y,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=l*c,x=l*h,S=l*u,R=n.x,C=n.y,y=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+S)*R,s[2]=(g-x)*R,s[3]=0,s[4]=(f-S)*C,s[5]=(1-(d+p))*C,s[6]=(m+b)*C,s[7]=0,s[8]=(g+x)*y,s[9]=(m-b)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),a=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ke.copy(this);let c=1/r,h=1/o,u=1/a;return Ke.elements[0]*=c,Ke.elements[1]*=c,Ke.elements[2]*=c,Ke.elements[4]*=h,Ke.elements[5]*=h,Ke.elements[6]*=h,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,e.setFromRotationMatrix(Ke),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=bn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===bn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Mr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,g,_;if(a===bn)g=(o+r)*u,_=-2*u;else if(a===Mr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Si=new I,Ke=new se,xd=new I(0,0,0),_d=new I(1,1,1),Pn=new I,Xs=new I,ke=new I,cc=new se,hc=new Hn,tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,uc=new I,Ei=new Hn,xn=new se,qs=new I,ls=new I,yd=new I,Md=new Hn,dc=new I(1,0,0),fc=new I(0,1,0),pc=new I(0,0,1),bd={type:"added"},Sd={type:"removed"},Na={type:"childadded",child:null},Oa={type:"childremoved",child:null},te=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new tn,n=new Hn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new zt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ls,qs,this.up):xn.lookAt(qs,ls,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(xn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(bd),Na.child=t,this.dispatchEvent(Na),Na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};te.DEFAULT_UP=new I(0,1,0);te.DEFAULT_MATRIX_AUTO_UPDATE=!0;te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=new I,_n=new I,Fa=new I,vn=new I,wi=new I,Ti=new I,mc=new I,Ba=new I,za=new I,ka=new I,hi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Je.subVectors(t,e),s.cross(Je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Je.subVectors(s,e),_n.subVectors(n,e),Fa.subVectors(t,e);let o=Je.dot(Je),a=Je.dot(_n),l=Je.dot(Fa),c=_n.dot(_n),h=_n.dot(Fa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(o,vn.y),l.addScaledVector(a,vn.z),l)}static isFrontFacing(t,e,n,s){return Je.subVectors(n,e),_n.subVectors(t,e),Je.cross(_n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Je.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;wi.subVectors(s,n),Ti.subVectors(r,n),Ba.subVectors(t,n);let l=wi.dot(Ba),c=Ti.dot(Ba);if(l<=0&&c<=0)return e.copy(n);za.subVectors(t,s);let h=wi.dot(za),u=Ti.dot(za);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(wi,o);ka.subVectors(t,r);let f=wi.dot(ka),g=Ti.dot(ka);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ti,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return mc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(mc,a);let p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(wi,o).addScaledVector(Ti,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=ud(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Aa(t.r),this.g=Aa(t.g),this.b=Aa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Qt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(Te(Pe.r*255,0,255))*65536+Math.round(Te(Pe.g*255,0,255))*256+Math.round(Te(Pe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Pe.copy(this),e);let n=Pe.r,s=Pe.g,r=Pe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Fe){Qt.fromWorkingColorSpace(Pe.copy(this),t);let e=Pe.r,n=Pe.g,s=Pe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL($s);let n=wa(In.h,$s.h,e),s=wa(In.s,$s.s,e),r=wa(In.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pe=new yt;yt.NAMES=fh;var Ed=0,hn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=Hi,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=no,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ge=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new I,Ys=new dt,Zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ao,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ys.fromBufferAttribute(this,e),Ys.applyMatrix3(t),this.setXY(e,Ys.x,Ys.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ln(e,this.array)),e}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ln(e,this.array)),e}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ln(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ln(e,this.array)),e}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ao&&(t.usage=this.usage),t}};var Rr=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cr=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=0,qe=new se,Ga=new te,Ai=new I,He=new En,cs=new En,ye=new I,Kt=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?Cr:Rr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ht(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(He.min,cs.min),He.expandByPoint(ye),ye.addVectors(He.max,cs.max),He.expandByPoint(ye)):(He.expandByPoint(cs.min),He.expandByPoint(cs.max))}He.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ye.fromBufferAttribute(a,c),l&&(Ai.fromBufferAttribute(t,c),ye.add(Ai)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new I,l[T]=new I;let c=new I,h=new I,u=new I,d=new dt,f=new dt,g=new dt,_=new I,m=new I;function p(T,N,v){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(_),a[N].add(_),a[v].add(_),l[T].add(m),l[N].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,N=b.length;T<N;++T){let v=b[T],A=v.start,q=v.count;for(let F=A,w=A+q;F<w;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let x=new I,S=new I,R=new I,C=new I;function y(T){R.fromBufferAttribute(s,T),C.copy(R);let N=a[T];x.copy(N),x.sub(R.multiplyScalar(R.dot(N))).normalize(),S.crossVectors(C,N);let A=S.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,A)}for(let T=0,N=b.length;T<N;++T){let v=b[T],A=v.start,q=v.count;for(let F=A,w=A+q;F<w;F+=3)y(t.getX(F+0)),y(t.getX(F+1)),y(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gc=new se,ni=new Tr,Zs=new Gn,xc=new I,Ri=new I,Ci=new I,Pi=new I,Va=new I,Ks=new I,Js=new dt,js=new dt,Qs=new dt,_c=new I,vc=new I,yc=new I,tr=new I,er=new I,rt=class extends te{constructor(t=new Kt,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ks.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Va.fromBufferAttribute(u,t),o?Ks.addScaledVector(Va,h):Ks.addScaledVector(Va.sub(e),h))}e.add(Ks)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),ni.copy(t.ray).recast(t.near),!(Zs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Zs,xc)===null||ni.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(gc.copy(r).invert(),ni.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,R=x;S<R;S+=3){let C=a.getX(S),y=a.getX(S+1),T=a.getX(S+2);s=nr(this,p,t,n,c,h,u,C,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),S=a.getX(m+2);s=nr(this,o,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,R=x;S<R;S+=3){let C=S,y=S+1,T=S+2;s=nr(this,p,t,n,c,h,u,C,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let b=m,x=m+1,S=m+2;s=nr(this,o,t,n,c,h,u,b,x,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Td(i,t,e,n,s,r,o,a){let l;if(t.side===Se?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===cn,a),l===null)return null;er.copy(a),er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(er);return c<e.near||c>e.far?null:{distance:c,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ri),i.getVertexPosition(l,Ci),i.getVertexPosition(c,Pi);let h=Td(i,t,e,n,Ri,Ci,Pi,tr);if(h){s&&(Js.fromBufferAttribute(s,a),js.fromBufferAttribute(s,l),Qs.fromBufferAttribute(s,c),h.uv=hi.getInterpolation(tr,Ri,Ci,Pi,Js,js,Qs,new dt)),r&&(Js.fromBufferAttribute(r,a),js.fromBufferAttribute(r,l),Qs.fromBufferAttribute(r,c),h.uv1=hi.getInterpolation(tr,Ri,Ci,Pi,Js,js,Qs,new dt)),o&&(_c.fromBufferAttribute(o,a),vc.fromBufferAttribute(o,l),yc.fromBufferAttribute(o,c),h.normal=hi.getInterpolation(tr,Ri,Ci,Pi,_c,vc,yc,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};hi.getNormal(Ri,Ci,Pi,u.normal),h.face=u}return h}var Jt=class i extends Kt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function g(_,m,p,b,x,S,R,C,y,T,N){let v=S/y,A=R/T,q=S/2,F=R/2,w=C/2,D=y+1,O=T+1,X=0,k=0,Z=new I;for(let tt=0;tt<O;tt++){let nt=tt*A-F;for(let ht=0;ht<D;ht++){let wt=ht*v-q;Z[_]=wt*b,Z[m]=nt*x,Z[p]=w,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[p]=C>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ht/y),u.push(1-tt/T),X+=1}}for(let tt=0;tt<T;tt++)for(let nt=0;nt<y;nt++){let ht=d+nt+D*tt,wt=d+nt+D*(tt+1),V=d+(nt+1)+D*(tt+1),j=d+(nt+1)+D*tt;l.push(ht,wt,j),l.push(wt,V,j),k+=6}a.addGroup(f,k,N),f+=k,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=$i(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){return i.getRenderTarget()===null?i.outputColorSpace:Qt.workingColorSpace}var Rd={clone:$i,merge:Ue},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$i(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pr=class extends te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=bn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new I,Mc=new dt,bc=new dt,De=class extends Pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,bc),e.subVectors(bc,Mc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ii=-90,Li=1,fo=class extends te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(Ii,Li,t,e);s.layers=this.layers,this.add(s);let r=new De(Ii,Li,t,e);r.layers=this.layers,this.add(r);let o=new De(Ii,Li,t,e);o.layers=this.layers,this.add(o);let a=new De(Ii,Li,t,e);a.layers=this.layers,this.add(a);let l=new De(Ii,Li,t,e);l.layers=this.layers,this.add(l);let c=new De(Ii,Li,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ir=class extends Be{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Wi,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},po=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:Nn});r.uniforms.tEquirect.value=e;let o=new rt(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=Oe),new fo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wa=new I,Id=new I,Ld=new zt,Mn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wa.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(Wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new Gn,ir=new I,vs=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],x=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,m-f,S-p).normalize(),n[1].setComponents(l+r,d+c,m+f,S+p).normalize(),n[2].setComponents(l+o,d+h,m+g,S+b).normalize(),n[3].setComponents(l-o,d-h,m-g,S-b).normalize(),n[4].setComponents(l-a,d-u,m-_,S-x).normalize(),e===bn)n[5].setComponents(l+a,d+u,m+_,S+x).normalize();else if(e===Mr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(t){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ud(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var ee=class i extends Kt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let x=0;x<c;x++){let S=x*u-r;g.push(S,-b,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,S=b+c*(p+1),R=b+1+c*(p+1),C=b+1+c*p;f.push(x,S,C),f.push(S,R,C)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nd=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$d=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Sf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,Nf=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
	#endif
}`,Vp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Jp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Dd,alphahash_pars_fragment:Nd,alphamap_fragment:Od,alphamap_pars_fragment:Fd,alphatest_fragment:Bd,alphatest_pars_fragment:zd,aomap_fragment:kd,aomap_pars_fragment:Hd,batching_pars_vertex:Gd,batching_vertex:Vd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:$d,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:jd,color_fragment:Qd,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:df,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Rf,envmap_vertex:xf,fog_vertex:_f,fog_pars_vertex:vf,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:bf,lightmap_fragment:Sf,lightmap_pars_fragment:Ef,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Cf,lights_toon_pars_fragment:Pf,lights_phong_fragment:If,lights_phong_pars_fragment:Lf,lights_physical_fragment:Uf,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Of,lights_fragment_end:Ff,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Hf,map_fragment:Gf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Yf,morphcolor_vertex:Zf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Jf,morphtarget_vertex:jf,normal_fragment_begin:Qf,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:vp,shadowmask_pars_fragment:yp,skinbase_vertex:Mp,skinning_pars_vertex:bp,skinning_vertex:Sp,skinnormal_vertex:Ep,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Pp,uv_pars_fragment:Ip,uv_pars_vertex:Lp,uv_vertex:Up,worldpos_vertex:Dp,background_vert:Np,background_frag:Op,backgroundCube_vert:Fp,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:kp,depth_vert:Hp,depth_frag:Gp,distanceRGBA_vert:Vp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:$p,linedashed_frag:Yp,meshbasic_vert:Zp,meshbasic_frag:Kp,meshlambert_vert:Jp,meshlambert_frag:jp,meshmatcap_vert:Qp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},ot={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},an={basic:{uniforms:Ue([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Ue([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new yt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Ue([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Ue([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Ue([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new yt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Ue([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Ue([ot.points,ot.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Ue([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Ue([ot.common,ot.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Ue([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Ue([ot.sprite,ot.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Ue([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Ue([ot.lights,ot.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};an.physical={uniforms:Ue([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var sr={r:0,b:0,g:0},si=new tn,mm=new se;function gm(i,t,e,n,s,r,o){let a=new yt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let b=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===$r)?(h===void 0&&(h=new rt(new Jt(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:$i(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),si.copy(p.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(si)),h.material.toneMapped=Qt.getTransfer(x.colorSpace)!==re,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new rt(new ee(2,2),new Ne({name:"BackgroundMaterial",uniforms:$i(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(sr,ph(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function xm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(w,D,O,X,k){let Z=!1;if(o){let tt=_(X,O,D);c!==tt&&(c=tt,f(c.object)),Z=p(w,X,O,k),Z&&b(w,X,O,k)}else{let tt=D.wireframe===!0;(c.geometry!==X.id||c.program!==O.id||c.wireframe!==tt)&&(c.geometry=X.id,c.program=O.id,c.wireframe=tt,Z=!0)}k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,T(w,D,O,X),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(w){return n.isWebGL2?i.bindVertexArray(w):r.bindVertexArrayOES(w)}function g(w){return n.isWebGL2?i.deleteVertexArray(w):r.deleteVertexArrayOES(w)}function _(w,D,O){let X=O.wireframe===!0,k=a[w.id];k===void 0&&(k={},a[w.id]=k);let Z=k[D.id];Z===void 0&&(Z={},k[D.id]=Z);let tt=Z[X];return tt===void 0&&(tt=m(d()),Z[X]=tt),tt}function m(w){let D=[],O=[],X=[];for(let k=0;k<s;k++)D[k]=0,O[k]=0,X[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:X,object:w,attributes:{},index:null}}function p(w,D,O,X){let k=c.attributes,Z=D.attributes,tt=0,nt=O.getAttributes();for(let ht in nt)if(nt[ht].location>=0){let V=k[ht],j=Z[ht];if(j===void 0&&(ht==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),ht==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),V===void 0||V.attribute!==j||j&&V.data!==j.data)return!0;tt++}return c.attributesNum!==tt||c.index!==X}function b(w,D,O,X){let k={},Z=D.attributes,tt=0,nt=O.getAttributes();for(let ht in nt)if(nt[ht].location>=0){let V=Z[ht];V===void 0&&(ht==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),ht==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let j={};j.attribute=V,V&&V.data&&(j.data=V.data),k[ht]=j,tt++}c.attributes=k,c.attributesNum=tt,c.index=X}function x(){let w=c.newAttributes;for(let D=0,O=w.length;D<O;D++)w[D]=0}function S(w){R(w,0)}function R(w,D){let O=c.newAttributes,X=c.enabledAttributes,k=c.attributeDivisors;O[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),k[w]!==D&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,D),k[w]=D)}function C(){let w=c.newAttributes,D=c.enabledAttributes;for(let O=0,X=D.length;O<X;O++)D[O]!==w[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function y(w,D,O,X,k,Z,tt){tt===!0?i.vertexAttribIPointer(w,D,O,k,Z):i.vertexAttribPointer(w,D,O,X,k,Z)}function T(w,D,O,X){if(n.isWebGL2===!1&&(w.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let k=X.attributes,Z=O.getAttributes(),tt=D.defaultAttributeValues;for(let nt in Z){let ht=Z[nt];if(ht.location>=0){let wt=k[nt];if(wt===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor)),wt!==void 0){let V=wt.normalized,j=wt.itemSize,it=e.get(wt);if(it===void 0)continue;let Mt=it.buffer,$=it.type,K=it.bytesPerElement,ct=n.isWebGL2===!0&&($===i.INT||$===i.UNSIGNED_INT||wt.gpuType===nh);if(wt.isInterleavedBufferAttribute){let mt=wt.data,L=mt.stride,Tt=wt.offset;if(mt.isInstancedInterleavedBuffer){for(let gt=0;gt<ht.locationSize;gt++)R(ht.location+gt,mt.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let gt=0;gt<ht.locationSize;gt++)S(ht.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let gt=0;gt<ht.locationSize;gt++)y(ht.location+gt,j/ht.locationSize,$,V,L*K,(Tt+j/ht.locationSize*gt)*K,ct)}else{if(wt.isInstancedBufferAttribute){for(let mt=0;mt<ht.locationSize;mt++)R(ht.location+mt,wt.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let mt=0;mt<ht.locationSize;mt++)S(ht.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let mt=0;mt<ht.locationSize;mt++)y(ht.location+mt,j/ht.locationSize,$,V,j*K,j/ht.locationSize*mt*K,ct)}}else if(tt!==void 0){let V=tt[nt];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(ht.location,V);break;case 3:i.vertexAttrib3fv(ht.location,V);break;case 4:i.vertexAttrib4fv(ht.location,V);break;default:i.vertexAttrib1fv(ht.location,V)}}}}C()}function N(){q();for(let w in a){let D=a[w];for(let O in D){let X=D[O];for(let k in X)g(X[k].object),delete X[k];delete D[O]}delete a[w]}}function v(w){if(a[w.id]===void 0)return;let D=a[w.id];for(let O in D){let X=D[O];for(let k in X)g(X[k].object),delete X[k];delete D[O]}delete a[w.id]}function A(w){for(let D in a){let O=a[D];if(O[w.id]===void 0)continue;let X=O[w.id];for(let k in X)g(X[k].object),delete X[k];delete O[w.id]}}function q(){F(),h=!0,c!==l&&(c=l,f(c.object))}function F(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:q,resetDefaultState:F,dispose:N,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:S,disableUnusedAttributes:C}}function _m(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function vm(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,S=o||t.has("OES_texture_float"),R=x&&S,C=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:R,maxSamples:C}}function ym(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,x=b*4,S=p.clippingState||null;l.value=S,S=h(g,d,x,f);for(let R=0;R!==x;++R)S[R]=e[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,S=f;x!==_;++x,S+=4)o.copy(u[x]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Mm(i){let t=new WeakMap;function e(o,a){return a===io?o.mapping=Wi:a===so&&(o.mapping=Xi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===io||a===so)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new po(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=class extends Pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zi=4,Sc=[.125,.215,.35,.446,.526,.582],li=20,Xa=new Lr,Ec=new yt,qa=null,$a=0,Ya=0,ai=(1+Math.sqrt(5))/2,Ui=1/ai,wc=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,ai,Ui),new I(0,ai,-Ui),new I(Ui,0,ai),new I(-Ui,0,ai),new I(ai,Ui,0),new I(-ai,Ui,0)],Ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qa,$a,Ya),t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:_s,format:Qe,colorSpace:Vn,depthBuffer:!1},s=Tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Sm(r,t,e)}return s}_compileMaterial(t){let e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,n,s){let a=new De(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ec),h.toneMapping=On,h.autoClear=!1;let f=new ge({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),g=new rt(new Jt,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Ec),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;rr(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Wi||t.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Xa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wc[(s-1)%wc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*li-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);let p=[],b=0;for(let y=0;y<li;++y){let T=y/_,N=Math.exp(-T*T/2);p.push(N),y===0?b+=N:y<m&&(b+=2*N)}for(let y=0;y<p.length;y++)p[y]=p[y]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let S=this._sizeLods[s],R=3*S*(s>x-zi?s-x+zi:0),C=4*(this._cubeSize-S);rr(e,R,C,3*S,2*S),l.setRenderTarget(e),l.render(u,Xa)}};function bm(i){let t=[],e=[],n=[],s=i,r=i-zi+1+Sc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-zi?l=Sc[o-i+zi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*f),x=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let C=0;C<f;C++){let y=C%3*2/3-1,T=C>2?0:-1,N=[y,T,0,y+2/3,T,0,y+2/3,T+1,0,y,T,0,y+2/3,T+1,0,y,T+1,0];b.set(N,_*g*C),x.set(d,m*g*C);let v=[C,C,C,C,C,C];S.set(v,p*g*C)}let R=new Kt;R.setAttribute("position",new Zt(b,_)),R.setAttribute("uv",new Zt(x,m)),R.setAttribute("faceIndex",new Zt(S,p)),t.push(R),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Tc(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=$r,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sm(i,t,e){let n=new Float32Array(li),s=new I(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ac(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Rc(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Em(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===io||l===so,h=l===Wi||l===Xi;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ur(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ur(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let x=0,S=b.length;x<S;x+=3){let R=b[x+0],C=b[x+1],y=b[x+2];d.push(R,C,C,y,y,R)}}else if(g!==void 0){let b=g.array;_=g.version;for(let x=0,S=b.length/3-1;x<S;x+=3){let R=x+0,C=x+1,y=x+2;d.push(R,C,C,y,y,R)}}else return;let m=new(uh(d)?Cr:Rr)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Am(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){i.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let b=0;b<_;b++)p+=g[b];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,t){return i[0]-t[0]}function Pm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Im(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new be,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let q=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",q)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],C=0;m===!0&&(C=1),p===!0&&(C=2),b===!0&&(C=3);let y=h.attributes.position.count*C,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let N=new Float32Array(y*T*4*g),v=new wr(N,y,T,g);v.type=on,v.needsUpdate=!0;let A=C*4;for(let F=0;F<g;F++){let w=x[F],D=S[F],O=R[F],X=y*T*4*F;for(let k=0;k<w.count;k++){let Z=k*A;m===!0&&(o.fromBufferAttribute(w,k),N[X+Z+0]=o.x,N[X+Z+1]=o.y,N[X+Z+2]=o.z,N[X+Z+3]=0),p===!0&&(o.fromBufferAttribute(D,k),N[X+Z+4]=o.x,N[X+Z+5]=o.y,N[X+Z+6]=o.z,N[X+Z+7]=0),b===!0&&(o.fromBufferAttribute(O,k),N[X+Z+8]=o.x,N[X+Z+9]=o.y,N[X+Z+10]=o.z,N[X+Z+11]=O.itemSize===4?o.w:1)}}_={count:g,texture:v,size:new dt(y,T)},r.set(h,_),h.addEventListener("dispose",q)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let m=0;for(let b=0;b<d.length;b++)m+=d[b];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let S=g[x];S[0]=x,S[1]=d[x]}g.sort(Pm);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Cm);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let S=a[x],R=S[0],C=S[1];R!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+x)!==_[R]&&h.setAttribute("morphTarget"+x,_[R]),m&&h.getAttribute("morphNormal"+x)!==m[R]&&h.setAttribute("morphNormal"+x,m[R]),s[x]=C,p+=C):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let b=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function Lm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Dr=class extends Be{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:di,h!==di&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===di&&(n=Dn),n===void 0&&h===qi&&(n=ui),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:we,this.minFilter=l!==void 0?l:we,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gh=new Be,xh=new Dr(1,1);xh.compareFunction=hh;var _h=new wr,vh=new uo,yh=new Ir,Cc=[],Pc=[],Ic=new Float32Array(16),Lc=new Float32Array(9),Uc=new Float32Array(4);function ji(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zr(i,t){let e=Pc[t];e===void 0&&(e=new Int32Array(t),Pc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),_e(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),_e(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),_e(e,t)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;Uc.set(n),i.uniformMatrix2fv(this.addr,!1,Uc),_e(e,n)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;Lc.set(n),i.uniformMatrix3fv(this.addr,!1,Lc),_e(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(xe(e,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),_e(e,n)}}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),_e(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),_e(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),_e(e,t)}}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),_e(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),_e(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),_e(e,t)}}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?xh:gh;e.setTexture2D(t||r,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yh,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_h,s)}function jm(i){switch(i){case 5126:return Um;case 35664:return Dm;case 35665:return Nm;case 35666:return Om;case 35674:return Fm;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Vm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Jm}}function Qm(i,t){i.uniform1fv(this.addr,t)}function t0(i,t){let e=ji(t,this.size,2);i.uniform2fv(this.addr,e)}function e0(i,t){let e=ji(t,this.size,3);i.uniform3fv(this.addr,e)}function n0(i,t){let e=ji(t,this.size,4);i.uniform4fv(this.addr,e)}function i0(i,t){let e=ji(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s0(i,t){let e=ji(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r0(i,t){let e=ji(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a0(i,t){i.uniform1iv(this.addr,t)}function o0(i,t){i.uniform2iv(this.addr,t)}function l0(i,t){i.uniform3iv(this.addr,t)}function c0(i,t){i.uniform4iv(this.addr,t)}function h0(i,t){i.uniform1uiv(this.addr,t)}function u0(i,t){i.uniform2uiv(this.addr,t)}function d0(i,t){i.uniform3uiv(this.addr,t)}function f0(i,t){i.uniform4uiv(this.addr,t)}function p0(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gh,r[o])}function m0(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vh,r[o])}function g0(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yh,r[o])}function x0(i,t,e){let n=this.cache,s=t.length,r=Zr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),_e(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_h,r[o])}function _0(i){switch(i){case 5126:return Qm;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return x0}}var mo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},go=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_0(e.type)}},xo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Za=/(\w+)(\])?(\[|\.)?/g;function Dc(i,t){i.seq.push(t),i.map[t.id]=t}function v0(i,t,e){let n=i.name,s=n.length;for(Za.lastIndex=0;;){let r=Za.exec(n),o=Za.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dc(e,c===void 0?new mo(a,i,t):new go(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xo(a),Dc(e,u)),e=u}}}var Vi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);v0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Nc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var y0=37297,M0=0;function b0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function S0(i){let t=Qt.getPrimaries(Qt.workingColorSpace),e=Qt.getPrimaries(i),n;switch(t===e?n="":t===yr&&e===vr?n="LinearDisplayP3ToLinearSRGB":t===vr&&e===yr&&(n="LinearSRGBToLinearDisplayP3"),i){case Vn:case Yr:return[n,"LinearTransferOETF"];case Fe:case tl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Oc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b0(i.getShaderSource(t),o)}else return s}function E0(i,t){let e=S0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function w0(i,t){let e;switch(t){case Gu:e="Linear";break;case Vu:e="Reinhard";break;case Wu:e="OptimizedCineon";break;case Jo:e="ACESFilmic";break;case qu:e="AgX";break;case $u:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function T0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ki).join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ki).join(`
`)}function R0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ki(i){return i!==""}function Fc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _o(i){return i.replace(P0,L0)}var I0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L0(i,t){let e=Bt[t];if(e===void 0){let n=I0.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _o(e)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(U0,D0)}function D0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:t="ENVMAP_TYPE_CUBE";break;case $r:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Xi&&(t="ENVMAP_MODE_REFRACTION"),t}function B0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ko:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Hu:t="ENVMAP_BLENDING_ADD";break}return t}function z0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=N0(e),c=O0(e),h=F0(e),u=B0(e),d=z0(e),f=e.isWebGL2?"":T0(e),g=A0(e),_=R0(r),m=s.createProgram(),p,b,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ki).join(`
`),p.length>0&&(p+=`
`),b=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ki).join(`
`),b.length>0&&(b+=`
`)):(p=[kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),b=[f,kc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Bt.tonemapping_pars_fragment:"",e.toneMapping!==On?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,E0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ki).join(`
`)),o=_o(o),o=Fc(o,e),o=Bc(o,e),a=_o(a),a=Fc(a,e),a=Bc(a,e),o=zc(o),a=zc(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let S=x+p+o,R=x+b+a,C=Nc(s,s.VERTEX_SHADER,S),y=Nc(s,s.FRAGMENT_SHADER,R);s.attachShader(m,C),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(q){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(m).trim(),w=s.getShaderInfoLog(C).trim(),D=s.getShaderInfoLog(y).trim(),O=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,C,y);else{let k=Oc(s,C,"vertex"),Z=Oc(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+F+`
`+k+`
`+Z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(w===""||D==="")&&(X=!1);X&&(q.diagnostics={runnable:O,programLog:F,vertexShader:{log:w,prefix:p},fragmentShader:{log:D,prefix:b}})}s.deleteShader(C),s.deleteShader(y),N=new Vi(s,m),v=C0(s,m)}let N;this.getUniforms=function(){return N===void 0&&T(this),N};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,y0)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=y,this}var H0=0,vo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yo(t),e.set(t,n)),n}},yo=class{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}};function G0(i,t,e,n,s,r,o){let a=new Ar,l=new vo,c=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,A,q,F,w){let D=F.fog,O=w.geometry,X=v.isMeshStandardMaterial?F.environment:null,k=(v.isMeshStandardMaterial?e:t).get(v.envMap||X),Z=k&&k.mapping===$r?k.image.height:null,tt=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=nt!==void 0?nt.length:0,wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let V,j,it,Mt;if(tt){let ne=an[tt];V=ne.vertexShader,j=ne.fragmentShader}else V=v.vertexShader,j=v.fragmentShader,l.update(v),it=l.getVertexShaderID(v),Mt=l.getFragmentShaderID(v);let $=i.getRenderTarget(),K=w.isInstancedMesh===!0,ct=w.isBatchedMesh===!0,mt=!!v.map,L=!!v.matcap,Tt=!!k,gt=!!v.aoMap,vt=!!v.lightMap,_t=!!v.bumpMap,Xt=!!v.normalMap,It=!!v.displacementMap,Vt=!!v.emissiveMap,ue=!!v.metalnessMap,P=!!v.roughnessMap,M=v.anisotropy>0,Y=v.clearcoat>0,J=v.iridescence>0,et=v.sheen>0,Q=v.transmission>0,Nt=M&&!!v.anisotropyMap,Ct=Y&&!!v.clearcoatMap,lt=Y&&!!v.clearcoatNormalMap,ft=Y&&!!v.clearcoatRoughnessMap,Ot=J&&!!v.iridescenceMap,st=J&&!!v.iridescenceThicknessMap,pe=et&&!!v.sheenColorMap,Wt=et&&!!v.sheenRoughnessMap,At=!!v.specularMap,bt=!!v.specularColorMap,St=!!v.specularIntensityMap,Yt=Q&&!!v.transmissionMap,Ut=Q&&!!v.thicknessMap,ae=!!v.gradientMap,U=!!v.alphaMap,ut=v.alphaTest>0,H=!!v.alphaHash,at=!!v.extensions,pt=On;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pt=i.toneMapping);let qt={isWebGL2:u,shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:j,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:ct,instancing:K,instancingColor:K&&w.instanceColor!==null,instancingMorph:K&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vn,alphaToCoverage:!!v.alphaToCoverage,map:mt,matcap:L,envMap:Tt,envMapMode:Tt&&k.mapping,envMapCubeUVHeight:Z,aoMap:gt,lightMap:vt,bumpMap:_t,normalMap:Xt,displacementMap:f&&It,emissiveMap:Vt,normalMapObjectSpace:Xt&&v.normalMapType===id,normalMapTangentSpace:Xt&&v.normalMapType===Qo,metalnessMap:ue,roughnessMap:P,anisotropy:M,anisotropyMap:Nt,clearcoat:Y,clearcoatMap:Ct,clearcoatNormalMap:lt,clearcoatRoughnessMap:ft,iridescence:J,iridescenceMap:Ot,iridescenceThicknessMap:st,sheen:et,sheenColorMap:pe,sheenRoughnessMap:Wt,specularMap:At,specularColorMap:bt,specularIntensityMap:St,transmission:Q,transmissionMap:Yt,thicknessMap:Ut,gradientMap:ae,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:U,alphaTest:ut,alphaHash:H,combine:v.combine,mapUv:mt&&m(v.map.channel),aoMapUv:gt&&m(v.aoMap.channel),lightMapUv:vt&&m(v.lightMap.channel),bumpMapUv:_t&&m(v.bumpMap.channel),normalMapUv:Xt&&m(v.normalMap.channel),displacementMapUv:It&&m(v.displacementMap.channel),emissiveMapUv:Vt&&m(v.emissiveMap.channel),metalnessMapUv:ue&&m(v.metalnessMap.channel),roughnessMapUv:P&&m(v.roughnessMap.channel),anisotropyMapUv:Nt&&m(v.anisotropyMap.channel),clearcoatMapUv:Ct&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:lt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&m(v.sheenRoughnessMap.channel),specularMapUv:At&&m(v.specularMap.channel),specularColorMapUv:bt&&m(v.specularColorMap.channel),specularIntensityMapUv:St&&m(v.specularIntensityMap.channel),transmissionMapUv:Yt&&m(v.transmissionMap.channel),thicknessMapUv:Ut&&m(v.thicknessMap.channel),alphaMapUv:U&&m(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Xt||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!O.attributes.uv&&(mt||U),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:w.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:wt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:mt&&v.map.isVideoTexture===!0&&Qt.getTransfer(v.map.colorSpace)===re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Me,flipSided:v.side===Se,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:at&&v.extensions.derivatives===!0,extensionFragDepth:at&&v.extensions.fragDepth===!0,extensionDrawBuffers:at&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:at&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function b(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let q in v.defines)A.push(q),A.push(v.defines[q]);return v.isRawShaderMaterial===!1&&(x(A,v),S(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function x(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function S(v,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),v.push(a.mask)}function R(v){let A=_[v.type],q;if(A){let F=an[A];q=Rd.clone(F.uniforms)}else q=v.uniforms;return q}function C(v,A){let q;for(let F=0,w=h.length;F<w;F++){let D=h[F];if(D.cacheKey===A){q=D,++q.usedTimes;break}}return q===void 0&&(q=new k0(i,A,v,r),h.push(q)),q}function y(v){if(--v.usedTimes===0){let A=h.indexOf(v);h[A]=h[h.length-1],h.pop(),v.destroy()}}function T(v){l.remove(v)}function N(){l.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:R,acquireProgram:C,releaseProgram:y,releaseShaderCache:T,programs:h,dispose:N}}function V0(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function W0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||W0),n.length>1&&n.sort(d||Hc),s.length>1&&s.sort(d||Hc)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function X0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gc,i.set(n,[o])):s>=r.length?(o=new Gc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new yt};break;case"SpotLight":e={position:new I,direction:new I,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function $0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y0=0;function Z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K0(i,t){let e=new q0,n=$0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,o=new se,a=new se;function l(h,u){let d=0,f=0,g=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let _=0,m=0,p=0,b=0,x=0,S=0,R=0,C=0,y=0,T=0,N=0;h.sort(Z0);let v=u===!0?Math.PI:1;for(let q=0,F=h.length;q<F;q++){let w=h[q],D=w.color,O=w.intensity,X=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=D.r*O*v,f+=D.g*O*v,g+=D.b*O*v;else if(w.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(w.sh.coefficients[Z],O);N++}else if(w.isDirectionalLight){let Z=e.get(w);if(Z.color.copy(w.color).multiplyScalar(w.intensity*v),w.castShadow){let tt=w.shadow,nt=n.get(w);nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,s.directionalShadow[_]=nt,s.directionalShadowMap[_]=k,s.directionalShadowMatrix[_]=w.shadow.matrix,S++}s.directional[_]=Z,_++}else if(w.isSpotLight){let Z=e.get(w);Z.position.setFromMatrixPosition(w.matrixWorld),Z.color.copy(D).multiplyScalar(O*v),Z.distance=X,Z.coneCos=Math.cos(w.angle),Z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Z.decay=w.decay,s.spot[p]=Z;let tt=w.shadow;if(w.map&&(s.spotLightMap[y]=w.map,y++,tt.updateMatrices(w),w.castShadow&&T++),s.spotLightMatrix[p]=tt.matrix,w.castShadow){let nt=n.get(w);nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,s.spotShadow[p]=nt,s.spotShadowMap[p]=k,C++}p++}else if(w.isRectAreaLight){let Z=e.get(w);Z.color.copy(D).multiplyScalar(O),Z.halfWidth.set(w.width*.5,0,0),Z.halfHeight.set(0,w.height*.5,0),s.rectArea[b]=Z,b++}else if(w.isPointLight){let Z=e.get(w);if(Z.color.copy(w.color).multiplyScalar(w.intensity*v),Z.distance=w.distance,Z.decay=w.decay,w.castShadow){let tt=w.shadow,nt=n.get(w);nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,s.pointShadow[m]=nt,s.pointShadowMap[m]=k,s.pointShadowMatrix[m]=w.shadow.matrix,R++}s.point[m]=Z,m++}else if(w.isHemisphereLight){let Z=e.get(w);Z.skyColor.copy(w.color).multiplyScalar(O*v),Z.groundColor.copy(w.groundColor).multiplyScalar(O*v),s.hemi[x]=Z,x++}}b>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_FLOAT_1,s.rectAreaLTC2=ot.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ot.LTC_HALF_1,s.rectAreaLTC2=ot.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let A=s.hash;(A.directionalLength!==_||A.pointLength!==m||A.spotLength!==p||A.rectAreaLength!==b||A.hemiLength!==x||A.numDirectionalShadows!==S||A.numPointShadows!==R||A.numSpotShadows!==C||A.numSpotMaps!==y||A.numLightProbes!==N)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=b,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=C+y-T,s.spotLightMap.length=y,s.numSpotLightShadowsWithMaps=T,s.numLightProbes=N,A.directionalLength=_,A.pointLength=m,A.spotLength=p,A.rectAreaLength=b,A.hemiLength=x,A.numDirectionalShadows=S,A.numPointShadows=R,A.numSpotShadows=C,A.numSpotMaps=y,A.numLightProbes=N,s.version=Y0++)}function c(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let b=0,x=h.length;b<x;b++){let S=h[b];if(S.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(S.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(S.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=s.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Vc(i,t){let e=new K0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function J0(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Vc(i,t),e.set(r,[l])):o>=a.length?(l=new Vc(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Mo=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bo=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function tg(i,t,e){let n=new vs,s=new dt,r=new dt,o=new be,a=new Mo({depthPacking:nd}),l=new bo,c={},h=e.maxTextureSize,u={[cn]:Se,[Se]:cn,[Me]:Me},d=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(C,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let N=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Nn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let F=p!==yn&&this.type===yn,w=p===yn&&this.type!==yn;for(let D=0,O=C.length;D<O;D++){let X=C[D],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y)),k.map===null||F===!0||w===!0){let nt=this.type!==yn?{minFilter:we,magFilter:we}:{};k.map!==null&&k.map.dispose(),k.map=new Sn(s.x,s.y,nt),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let tt=k.getViewportCount();for(let nt=0;nt<tt;nt++){let ht=k.getViewport(nt);o.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),q.viewport(o),k.updateMatrices(X,nt),n=k.getFrustum(),S(y,T,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===yn&&b(k,T),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,v,A)};function b(C,y){let T=t.update(_);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Sn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(y,null,T,d,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(y,null,T,f,_,null)}function x(C,y,T,N){let v=null,A=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)v=A;else if(v=T.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let q=v.uuid,F=y.uuid,w=c[q];w===void 0&&(w={},c[q]=w);let D=w[F];D===void 0&&(D=v.clone(),w[F]=D,y.addEventListener("dispose",R)),v=D}if(v.visible=y.visible,v.wireframe=y.wireframe,N===yn?v.side=y.shadowSide!==null?y.shadowSide:y.side:v.side=y.shadowSide!==null?y.shadowSide:u[y.side],v.alphaMap=y.alphaMap,v.alphaTest=y.alphaTest,v.map=y.map,v.clipShadows=y.clipShadows,v.clippingPlanes=y.clippingPlanes,v.clipIntersection=y.clipIntersection,v.displacementMap=y.displacementMap,v.displacementScale=y.displacementScale,v.displacementBias=y.displacementBias,v.wireframeLinewidth=y.wireframeLinewidth,v.linewidth=y.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let q=i.properties.get(v);q.light=T}return v}function S(C,y,T,N,v){if(C.visible===!1)return;if(C.layers.test(y.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===yn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let F=t.update(C),w=C.material;if(Array.isArray(w)){let D=F.groups;for(let O=0,X=D.length;O<X;O++){let k=D[O],Z=w[k.materialIndex];if(Z&&Z.visible){let tt=x(C,Z,N,v);C.onBeforeShadow(i,C,y,T,F,tt,k),i.renderBufferDirect(T,null,F,tt,C,k),C.onAfterShadow(i,C,y,T,F,tt,k)}}}else if(w.visible){let D=x(C,w,N,v);C.onBeforeShadow(i,C,y,T,F,D,null),i.renderBufferDirect(T,null,F,D,C,null),C.onAfterShadow(i,C,y,T,F,D,null)}}let q=C.children;for(let F=0,w=q.length;F<w;F++)S(q[F],y,T,N,v)}function R(C){C.target.removeEventListener("dispose",R);for(let T in c){let N=c[T],v=C.target.uuid;v in N&&(N[v].dispose(),delete N[v])}}}function eg(i,t,e){let n=e.isWebGL2;function s(){let U=!1,ut=new be,H=null,at=new be(0,0,0,0);return{setMask:function(pt){H!==pt&&!U&&(i.colorMask(pt,pt,pt,pt),H=pt)},setLocked:function(pt){U=pt},setClear:function(pt,qt,ne,Ee,We){We===!0&&(pt*=Ee,qt*=Ee,ne*=Ee),ut.set(pt,qt,ne,Ee),at.equals(ut)===!1&&(i.clearColor(pt,qt,ne,Ee),at.copy(ut))},reset:function(){U=!1,H=null,at.set(-1,0,0,0)}}}function r(){let U=!1,ut=null,H=null,at=null;return{setTest:function(pt){pt?K(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(pt){ut!==pt&&!U&&(i.depthMask(pt),ut=pt)},setFunc:function(pt){if(H!==pt){switch(pt){case Uu:i.depthFunc(i.NEVER);break;case Du:i.depthFunc(i.ALWAYS);break;case Nu:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Ou:i.depthFunc(i.EQUAL);break;case Fu:i.depthFunc(i.GEQUAL);break;case Bu:i.depthFunc(i.GREATER);break;case zu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=pt}},setLocked:function(pt){U=pt},setClear:function(pt){at!==pt&&(i.clearDepth(pt),at=pt)},reset:function(){U=!1,ut=null,H=null,at=null}}}function o(){let U=!1,ut=null,H=null,at=null,pt=null,qt=null,ne=null,Ee=null,We=null;return{setTest:function(ie){U||(ie?K(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(ie){ut!==ie&&!U&&(i.stencilMask(ie),ut=ie)},setFunc:function(ie,Ie,rn){(H!==ie||at!==Ie||pt!==rn)&&(i.stencilFunc(ie,Ie,rn),H=ie,at=Ie,pt=rn)},setOp:function(ie,Ie,rn){(qt!==ie||ne!==Ie||Ee!==rn)&&(i.stencilOp(ie,Ie,rn),qt=ie,ne=Ie,Ee=rn)},setLocked:function(ie){U=ie},setClear:function(ie){We!==ie&&(i.clearStencil(ie),We=ie)},reset:function(){U=!1,ut=null,H=null,at=null,pt=null,qt=null,ne=null,Ee=null,We=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,b=null,x=null,S=null,R=null,C=null,y=null,T=null,N=new yt(0,0,0),v=0,A=!1,q=null,F=null,w=null,D=null,O=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(tt)[1]),k=Z>=1):tt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),k=Z>=2);let nt=null,ht={},wt=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),j=new be().fromArray(wt),it=new be().fromArray(V);function Mt(U,ut,H,at){let pt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(U,qt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<H;ne++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(ut,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ut+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return qt}let $={};$[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&($[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),K(i.DEPTH_TEST),l.setFunc(mr),It(!1),Vt(bl),K(i.CULL_FACE),_t(Nn);function K(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function ct(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function mt(U,ut){return f[U]!==ut?(i.bindFramebuffer(U,ut),f[U]=ut,n&&(U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut)),!0):!1}function L(U,ut){let H=_,at=!1;if(U){H=g.get(ut),H===void 0&&(H=[],g.set(ut,H));let pt=U.textures;if(H.length!==pt.length||H[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,ne=pt.length;qt<ne;qt++)H[qt]=i.COLOR_ATTACHMENT0+qt;H.length=pt.length,at=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,at=!0);if(at)if(e.isWebGL2)i.drawBuffers(H);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(H);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Tt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let gt={[oi]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};if(n)gt[wl]=i.MIN,gt[Tl]=i.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(gt[wl]=U.MIN_EXT,gt[Tl]=U.MAX_EXT)}let vt={[yu]:i.ZERO,[Mu]:i.ONE,[bu]:i.SRC_COLOR,[eo]:i.SRC_ALPHA,[Ru]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Eu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[Au]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Pu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Lu]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(U,ut,H,at,pt,qt,ne,Ee,We,ie){if(U===Nn){p===!0&&(ct(i.BLEND),p=!1);return}if(p===!1&&(K(i.BLEND),p=!0),U!==xu){if(U!==b||ie!==A){if((x!==oi||C!==oi)&&(i.blendEquation(i.FUNC_ADD),x=oi,C=oi),ie)switch(U){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,R=null,y=null,T=null,N.set(0,0,0),v=0,b=U,A=ie}return}pt=pt||ut,qt=qt||H,ne=ne||at,(ut!==x||pt!==C)&&(i.blendEquationSeparate(gt[ut],gt[pt]),x=ut,C=pt),(H!==S||at!==R||qt!==y||ne!==T)&&(i.blendFuncSeparate(vt[H],vt[at],vt[qt],vt[ne]),S=H,R=at,y=qt,T=ne),(Ee.equals(N)===!1||We!==v)&&(i.blendColor(Ee.r,Ee.g,Ee.b,We),N.copy(Ee),v=We),b=U,A=!1}function Xt(U,ut){U.side===Me?ct(i.CULL_FACE):K(i.CULL_FACE);let H=U.side===Se;ut&&(H=!H),It(H),U.blending===Hi&&U.transparent===!1?_t(Nn):_t(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let at=U.stencilWrite;c.setTest(at),at&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),P(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(U){q!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),q=U)}function Vt(U){U!==mu?(K(i.CULL_FACE),U!==F&&(U===bl?i.cullFace(i.BACK):U===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),F=U}function ue(U){U!==w&&(k&&i.lineWidth(U),w=U)}function P(U,ut,H){U?(K(i.POLYGON_OFFSET_FILL),(D!==ut||O!==H)&&(i.polygonOffset(ut,H),D=ut,O=H)):ct(i.POLYGON_OFFSET_FILL)}function M(U){U?K(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function Y(U){U===void 0&&(U=i.TEXTURE0+X-1),nt!==U&&(i.activeTexture(U),nt=U)}function J(U,ut,H){H===void 0&&(nt===null?H=i.TEXTURE0+X-1:H=nt);let at=ht[H];at===void 0&&(at={type:void 0,texture:void 0},ht[H]=at),(at.type!==U||at.texture!==ut)&&(nt!==H&&(i.activeTexture(H),nt=H),i.bindTexture(U,ut||$[U]),at.type=U,at.texture=ut)}function et(){let U=ht[nt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(U){j.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function St(U){it.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),it.copy(U))}function Yt(U,ut){let H=u.get(ut);H===void 0&&(H=new WeakMap,u.set(ut,H));let at=H.get(U);at===void 0&&(at=i.getUniformBlockIndex(ut,U.name),H.set(U,at))}function Ut(U,ut){let at=u.get(ut).get(U);h.get(ut)!==at&&(i.uniformBlockBinding(ut,at,U.__bindingPointIndex),h.set(ut,at))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},nt=null,ht={},f={},g=new WeakMap,_=[],m=null,p=!1,b=null,x=null,S=null,R=null,C=null,y=null,T=null,N=new yt(0,0,0),v=0,A=!1,q=null,F=null,w=null,D=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:K,disable:ct,bindFramebuffer:mt,drawBuffers:L,useProgram:Tt,setBlending:_t,setMaterial:Xt,setFlipSided:It,setCullFace:Vt,setLineWidth:ue,setPolygonOffset:P,setScissorTest:M,activeTexture:Y,bindTexture:J,unbindTexture:et,compressedTexImage2D:Q,compressedTexImage3D:Nt,texImage2D:Wt,texImage3D:At,updateUBOMapping:Yt,uniformBlockBinding:Ut,texStorage2D:st,texStorage3D:pe,texSubImage2D:Ct,texSubImage3D:lt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ot,scissor:bt,viewport:St,reset:ae}}function ng(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new dt,u=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,M){return g?new OffscreenCanvas(P,M):br("canvas")}function m(P,M,Y,J){let et=1,Q=ue(P);if((Q.width>J||Q.height>J)&&(et=J/Math.max(Q.width,Q.height)),et<1||M===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Nt=M?co:Math.floor,Ct=Nt(et*Q.width),lt=Nt(et*Q.height);d===void 0&&(d=_(Ct,lt));let ft=Y?_(Ct,lt):d;return ft.width=Ct,ft.height=lt,ft.getContext("2d").drawImage(P,0,0,Ct,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Ct+"x"+lt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function p(P){let M=ue(P);return sc(M.width)&&sc(M.height)}function b(P){return a?!1:P.wrapS!==je||P.wrapT!==je||P.minFilter!==we&&P.minFilter!==Oe}function x(P,M){return P.generateMipmaps&&M&&P.minFilter!==we&&P.minFilter!==Oe}function S(P){i.generateMipmap(P)}function R(P,M,Y,J,et=!1){if(a===!1)return M;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=M;if(M===i.RED&&(Y===i.FLOAT&&(Q=i.R32F),Y===i.HALF_FLOAT&&(Q=i.R16F),Y===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Q=i.R8UI),Y===i.UNSIGNED_SHORT&&(Q=i.R16UI),Y===i.UNSIGNED_INT&&(Q=i.R32UI),Y===i.BYTE&&(Q=i.R8I),Y===i.SHORT&&(Q=i.R16I),Y===i.INT&&(Q=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(Q=i.RG32F),Y===i.HALF_FLOAT&&(Q=i.RG16F),Y===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(Q=i.RG8UI),Y===i.UNSIGNED_SHORT&&(Q=i.RG16UI),Y===i.UNSIGNED_INT&&(Q=i.RG32UI),Y===i.BYTE&&(Q=i.RG8I),Y===i.SHORT&&(Q=i.RG16I),Y===i.INT&&(Q=i.RG32I)),M===i.RGBA){let Nt=et?_r:Qt.getTransfer(J);Y===i.FLOAT&&(Q=i.RGBA32F),Y===i.HALF_FLOAT&&(Q=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(Q=Nt===re?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function C(P,M,Y){return x(P,Y)===!0||P.isFramebufferTexture&&P.minFilter!==we&&P.minFilter!==Oe?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function y(P){return P===we||P===Al||P===rs?i.NEAREST:i.LINEAR}function T(P){let M=P.target;M.removeEventListener("dispose",T),v(M),M.isVideoTexture&&u.delete(M)}function N(P){let M=P.target;M.removeEventListener("dispose",N),q(M)}function v(P){let M=n.get(P);if(M.__webglInit===void 0)return;let Y=P.source,J=f.get(Y);if(J){let et=J[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&A(P),Object.keys(J).length===0&&f.delete(Y)}n.remove(P)}function A(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let Y=P.source,J=f.get(Y);delete J[M.__cacheKey],o.memory.textures--}function q(P){let M=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let et=0;et<M.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(M.__webglFramebuffer[J][et]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Y=P.textures;for(let J=0,et=Y.length;J<et;J++){let Q=n.get(Y[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(Y[J])}n.remove(P)}let F=0;function w(){F=0}function D(){let P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function O(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function X(P,M){let Y=n.get(P);if(P.isVideoTexture&&It(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(Y,P,M);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function k(P,M){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){it(Y,P,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function Z(P,M){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){it(Y,P,M);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function tt(P,M){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Mt(Y,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let nt={[zn]:i.REPEAT,[je]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ht={[we]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[rs]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},wt={[sd]:i.NEVER,[hd]:i.ALWAYS,[rd]:i.LESS,[hh]:i.LEQUAL,[ad]:i.EQUAL,[cd]:i.GEQUAL,[od]:i.GREATER,[ld]:i.NOTEQUAL};function V(P,M,Y){if(M.type===on&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Oe||M.magFilter===xa||M.magFilter===rs||M.magFilter===ci||M.minFilter===Oe||M.minFilter===xa||M.minFilter===rs||M.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Y?(i.texParameteri(P,i.TEXTURE_WRAP_S,nt[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,nt[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,nt[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ht[M.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==je||M.wrapT!==je)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,y(M.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,y(M.minFilter)),M.minFilter!==we&&M.minFilter!==Oe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,wt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==rs&&M.minFilter!==ci||M.type===on&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===_s&&t.has("OES_texture_half_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function j(P,M){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",T));let J=M.source,et=f.get(J);et===void 0&&(et={},f.set(J,et));let Q=O(M);if(Q!==P.__cacheKey){et[Q]===void 0&&(et[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),et[Q].usedTimes++;let Nt=et[P.__cacheKey];Nt!==void 0&&(et[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&A(M)),P.__cacheKey=Q,P.__webglTexture=et[Q].texture}return Y}function it(P,M,Y){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let et=j(P,M),Q=M.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+Y);let Nt=n.get(Q);if(Q.version!==Nt.__version||et===!0){e.activeTexture(i.TEXTURE0+Y);let Ct=Qt.getPrimaries(Qt.workingColorSpace),lt=M.colorSpace===Un?null:Qt.getPrimaries(M.colorSpace),ft=M.colorSpace===Un||Ct===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ot=b(M)&&p(M.image)===!1,st=m(M.image,Ot,!1,s.maxTextureSize);st=Vt(M,st);let pe=p(st)||a,Wt=r.convert(M.format,M.colorSpace),At=r.convert(M.type),bt=R(M.internalFormat,Wt,At,M.colorSpace,M.isVideoTexture);V(J,M,pe);let St,Yt=M.mipmaps,Ut=a&&M.isVideoTexture!==!0&&bt!==ch,ae=Nt.__version===void 0||et===!0,U=Q.dataReady,ut=C(M,st,pe);if(M.isDepthTexture)bt=i.DEPTH_COMPONENT,a?M.type===on?bt=i.DEPTH_COMPONENT32F:M.type===Dn?bt=i.DEPTH_COMPONENT24:M.type===ui?bt=i.DEPTH24_STENCIL8:bt=i.DEPTH_COMPONENT16:M.type===on&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===di&&bt===i.DEPTH_COMPONENT&&M.type!==jo&&M.type!==Dn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Dn,At=r.convert(M.type)),M.format===qi&&bt===i.DEPTH_COMPONENT&&(bt=i.DEPTH_STENCIL,M.type!==ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ui,At=r.convert(M.type))),ae&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,bt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,bt,st.width,st.height,0,Wt,At,null));else if(M.isDataTexture)if(Yt.length>0&&pe){Ut&&ae&&e.texStorage2D(i.TEXTURE_2D,ut,bt,Yt[0].width,Yt[0].height);for(let H=0,at=Yt.length;H<at;H++)St=Yt[H],Ut?U&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,St.width,St.height,Wt,At,St.data):e.texImage2D(i.TEXTURE_2D,H,bt,St.width,St.height,0,Wt,At,St.data);M.generateMipmaps=!1}else Ut?(ae&&e.texStorage2D(i.TEXTURE_2D,ut,bt,st.width,st.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Wt,At,st.data)):e.texImage2D(i.TEXTURE_2D,0,bt,st.width,st.height,0,Wt,At,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ut&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,bt,Yt[0].width,Yt[0].height,st.depth);for(let H=0,at=Yt.length;H<at;H++)St=Yt[H],M.format!==Qe?Wt!==null?Ut?U&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,St.width,St.height,st.depth,Wt,St.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,bt,St.width,St.height,st.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,St.width,St.height,st.depth,Wt,At,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,bt,St.width,St.height,st.depth,0,Wt,At,St.data)}else{Ut&&ae&&e.texStorage2D(i.TEXTURE_2D,ut,bt,Yt[0].width,Yt[0].height);for(let H=0,at=Yt.length;H<at;H++)St=Yt[H],M.format!==Qe?Wt!==null?Ut?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,St.width,St.height,Wt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,H,bt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?U&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,St.width,St.height,Wt,At,St.data):e.texImage2D(i.TEXTURE_2D,H,bt,St.width,St.height,0,Wt,At,St.data)}else if(M.isDataArrayTexture)Ut?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,bt,st.width,st.height,st.depth),U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Wt,At,st.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,st.width,st.height,st.depth,0,Wt,At,st.data);else if(M.isData3DTexture)Ut?(ae&&e.texStorage3D(i.TEXTURE_3D,ut,bt,st.width,st.height,st.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Wt,At,st.data)):e.texImage3D(i.TEXTURE_3D,0,bt,st.width,st.height,st.depth,0,Wt,At,st.data);else if(M.isFramebufferTexture){if(ae)if(Ut)e.texStorage2D(i.TEXTURE_2D,ut,bt,st.width,st.height);else{let H=st.width,at=st.height;for(let pt=0;pt<ut;pt++)e.texImage2D(i.TEXTURE_2D,pt,bt,H,at,0,Wt,At,null),H>>=1,at>>=1}}else if(Yt.length>0&&pe){if(Ut&&ae){let H=ue(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ut,bt,H.width,H.height)}for(let H=0,at=Yt.length;H<at;H++)St=Yt[H],Ut?U&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,Wt,At,St):e.texImage2D(i.TEXTURE_2D,H,bt,Wt,At,St);M.generateMipmaps=!1}else if(Ut){if(ae){let H=ue(st);e.texStorage2D(i.TEXTURE_2D,ut,bt,H.width,H.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Wt,At,st)}else e.texImage2D(i.TEXTURE_2D,0,bt,Wt,At,st);x(M,pe)&&S(J),Nt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Mt(P,M,Y){if(M.image.length!==6)return;let J=j(P,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let Q=n.get(et);if(et.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+Y);let Nt=Qt.getPrimaries(Qt.workingColorSpace),Ct=M.colorSpace===Un?null:Qt.getPrimaries(M.colorSpace),lt=M.colorSpace===Un||Nt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ft=M.isCompressedTexture||M.image[0].isCompressedTexture,Ot=M.image[0]&&M.image[0].isDataTexture,st=[];for(let H=0;H<6;H++)!ft&&!Ot?st[H]=m(M.image[H],!1,!0,s.maxCubemapSize):st[H]=Ot?M.image[H].image:M.image[H],st[H]=Vt(M,st[H]);let pe=st[0],Wt=p(pe)||a,At=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),St=R(M.internalFormat,At,bt,M.colorSpace),Yt=a&&M.isVideoTexture!==!0,Ut=Q.__version===void 0||J===!0,ae=et.dataReady,U=C(M,pe,Wt);V(i.TEXTURE_CUBE_MAP,M,Wt);let ut;if(ft){Yt&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,U,St,pe.width,pe.height);for(let H=0;H<6;H++){ut=st[H].mipmaps;for(let at=0;at<ut.length;at++){let pt=ut[at];M.format!==Qe?At!==null?Yt?ae&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at,0,0,pt.width,pt.height,At,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at,St,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at,0,0,pt.width,pt.height,At,bt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at,St,pt.width,pt.height,0,At,bt,pt.data)}}}else{if(ut=M.mipmaps,Yt&&Ut){ut.length>0&&U++;let H=ue(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,U,St,H.width,H.height)}for(let H=0;H<6;H++)if(Ot){Yt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,st[H].width,st[H].height,At,bt,st[H].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,St,st[H].width,st[H].height,0,At,bt,st[H].data);for(let at=0;at<ut.length;at++){let qt=ut[at].image[H].image;Yt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at+1,0,0,qt.width,qt.height,At,bt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at+1,St,qt.width,qt.height,0,At,bt,qt.data)}}else{Yt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,At,bt,st[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,St,At,bt,st[H]);for(let at=0;at<ut.length;at++){let pt=ut[at];Yt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at+1,0,0,At,bt,pt.image[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,at+1,St,At,bt,pt.image[H])}}}x(M,Wt)&&S(i.TEXTURE_CUBE_MAP),Q.__version=et.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function $(P,M,Y,J,et,Q){let Nt=r.convert(Y.format,Y.colorSpace),Ct=r.convert(Y.type),lt=R(Y.internalFormat,Nt,Ct,Y.colorSpace);if(!n.get(M).__hasExternalTextures){let Ot=Math.max(1,M.width>>Q),st=Math.max(1,M.height>>Q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,lt,Ot,st,M.depth,0,Nt,Ct,null):e.texImage2D(et,Q,lt,Ot,st,0,Nt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Xt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,n.get(Y).__webglTexture,0,_t(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,n.get(Y).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(P,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer&&!M.stencilBuffer){let J=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Y||Xt(M)){let et=M.depthTexture;et&&et.isDepthTexture&&(et.type===on?J=i.DEPTH_COMPONENT32F:et.type===Dn&&(J=i.DEPTH_COMPONENT24));let Q=_t(M);Xt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,J,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,J,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(M.depthBuffer&&M.stencilBuffer){let J=_t(M);Y&&Xt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,M.width,M.height):Xt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let J=M.textures;for(let et=0;et<J.length;et++){let Q=J[et],Nt=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),lt=R(Q.internalFormat,Nt,Ct,Q.colorSpace),ft=_t(M);Y&&Xt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,lt,M.width,M.height):Xt(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let J=n.get(M.depthTexture).__webglTexture,et=_t(M);if(M.depthTexture.format===di)Xt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===qi)Xt(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function mt(P){let M=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ct(M.__webglFramebuffer,P)}else if(Y){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]=i.createRenderbuffer(),K(M.__webglDepthbuffer[J],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),K(M.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(P,M,Y){let J=n.get(P);M!==void 0&&$(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&mt(P)}function Tt(P){let M=P.texture,Y=n.get(P),J=n.get(M);P.addEventListener("dispose",N);let et=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Nt=et.length>1,Ct=p(P)||a;if(Nt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,o.memory.textures++),Q){Y.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(a&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[lt]=[];for(let ft=0;ft<M.mipmaps.length;ft++)Y.__webglFramebuffer[lt][ft]=i.createFramebuffer()}else Y.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let lt=0;lt<M.mipmaps.length;lt++)Y.__webglFramebuffer[lt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Nt)if(s.drawBuffers)for(let lt=0,ft=et.length;lt<ft;lt++){let Ot=n.get(et[lt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&Xt(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){let ft=et[lt];Y.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[lt]);let Ot=r.convert(ft.format,ft.colorSpace),st=r.convert(ft.type),pe=R(ft.internalFormat,Ot,st,ft.colorSpace,P.isXRRenderTarget===!0),Wt=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,pe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),K(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),V(i.TEXTURE_CUBE_MAP,M,Ct);for(let lt=0;lt<6;lt++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let ft=0;ft<M.mipmaps.length;ft++)$(Y.__webglFramebuffer[lt][ft],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else $(Y.__webglFramebuffer[lt],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);x(M,Ct)&&S(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let lt=0,ft=et.length;lt<ft;lt++){let Ot=et[lt],st=n.get(Ot);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),V(i.TEXTURE_2D,Ot,Ct),$(Y.__webglFramebuffer,P,Ot,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),x(Ot,Ct)&&S(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,J.__webglTexture),V(lt,M,Ct),a&&M.mipmaps&&M.mipmaps.length>0)for(let ft=0;ft<M.mipmaps.length;ft++)$(Y.__webglFramebuffer[ft],P,M,i.COLOR_ATTACHMENT0,lt,ft);else $(Y.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,lt,0);x(M,Ct)&&S(lt),e.unbindTexture()}P.depthBuffer&&mt(P)}function gt(P){let M=p(P)||a,Y=P.textures;for(let J=0,et=Y.length;J<et;J++){let Q=Y[J];if(x(Q,M)){let Nt=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(Q).__webglTexture;e.bindTexture(Nt,Ct),S(Nt),e.unbindTexture()}}}function vt(P){if(a&&P.samples>0&&Xt(P)===!1){let M=P.textures,Y=P.width,J=P.height,et=i.COLOR_BUFFER_BIT,Q=[],Nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(P),lt=M.length>1;if(lt)for(let ft=0;ft<M.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let ft=0;ft<M.length;ft++){Q.push(i.COLOR_ATTACHMENT0+ft),P.depthBuffer&&Q.push(Nt);let Ot=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(Ot===!1&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),lt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[ft]),Ot===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Nt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Nt])),lt){let st=n.get(M[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,Y,J,0,0,Y,J,et,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let ft=0;ft<M.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[ft]);let Ot=n.get(M[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function _t(P){return Math.min(s.maxSamples,P.samples)}function Xt(P){let M=n.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(P){let M=o.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function Vt(P,M){let Y=P.colorSpace,J=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===oo||Y!==Vn&&Y!==Un&&(Qt.getTransfer(Y)===re?a===!1?t.has("EXT_sRGB")===!0&&J===Qe?(P.format=oo,P.minFilter=Oe,P.generateMipmaps=!1):M=Sr.sRGBToLinear(M):(J!==Qe||et!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=w,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=tt,this.rebindTextures=L,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Xt}function ig(i,t,e){let n=e.isWebGL2;function s(r,o=Un){let a,l=Qt.getTransfer(o);if(r===Fn)return i.UNSIGNED_BYTE;if(r===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(r===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Yu)return i.BYTE;if(r===Zu)return i.SHORT;if(r===jo)return i.UNSIGNED_SHORT;if(r===nh)return i.INT;if(r===Dn)return i.UNSIGNED_INT;if(r===on)return i.FLOAT;if(r===_s)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Ku)return i.ALPHA;if(r===Qe)return i.RGBA;if(r===Ju)return i.LUMINANCE;if(r===ju)return i.LUMINANCE_ALPHA;if(r===di)return i.DEPTH_COMPONENT;if(r===qi)return i.DEPTH_STENCIL;if(r===oo)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===rh)return i.RED;if(r===ah)return i.RED_INTEGER;if(r===Qu)return i.RG;if(r===oh)return i.RG_INTEGER;if(r===lh)return i.RGBA_INTEGER;if(r===_a||r===va||r===ya||r===Ma)if(l===re)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===_a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===_a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===va)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rl||r===Cl||r===Pl||r===Il)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Rl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ch)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ll||r===Ul)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ll)return l===re?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ul)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dl||r===Nl||r===Ol||r===Fl||r===Bl||r===zl||r===kl||r===Hl||r===Gl||r===Vl||r===Wl||r===Xl||r===ql||r===$l)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Dl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ol)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Vl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Wl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xl)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ql)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$l)return l===re?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ba||r===Yl||r===Zl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ba)return l===re?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Yl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===td||r===Kl||r===Jl||r===jl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ba)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ui?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var So=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$t=class extends te{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new Ne({extensions:{fragDepth:!0},vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new rt(new ee(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},wo=class extends kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=new Eo,m=e.getContextAttributes(),p=null,b=null,x=[],S=[],R=new dt,C=null,y=new De;y.layers.enable(1),y.viewport=new be;let T=new De;T.layers.enable(2),T.viewport=new be;let N=[y,T],v=new So;v.layers.enable(1),v.layers.enable(2);let A=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=x[V];return j===void 0&&(j=new ms,x[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=x[V];return j===void 0&&(j=new ms,x[V]=j),j.getGripSpace()},this.getHand=function(V){let j=x[V];return j===void 0&&(j=new ms,x[V]=j),j.getHandSpace()};function F(V){let j=S.indexOf(V.inputSource);if(j===-1)return;let it=x[j];it!==void 0&&(it.update(V.inputSource,V.frame,c||o),it.dispatchEvent({type:V.type,data:V.inputSource}))}function w(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",D);for(let V=0;V<x.length;V++){let j=S[V];j!==null&&(S[V]=null,x[V].disconnect(j))}A=null,q=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",w),s.addEventListener("inputsourceschange",D),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Sn(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,it=null,Mt=null;m.depth&&(Mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?qi:di,it=m.stencil?ui:Dn);let $={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer($),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Sn(d.textureWidth,d.textureHeight,{format:Qe,type:Fn,depthTexture:new Dr(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let K=t.properties.get(b);K.__ignoreDepthValues=d.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(V){for(let j=0;j<V.removed.length;j++){let it=V.removed[j],Mt=S.indexOf(it);Mt>=0&&(S[Mt]=null,x[Mt].disconnect(it))}for(let j=0;j<V.added.length;j++){let it=V.added[j],Mt=S.indexOf(it);if(Mt===-1){for(let K=0;K<x.length;K++)if(K>=S.length){S.push(it),Mt=K;break}else if(S[K]===null){S[K]=it,Mt=K;break}if(Mt===-1)break}let $=x[Mt];$&&$.connect(it)}}let O=new I,X=new I;function k(V,j,it){O.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(it.matrixWorld);let Mt=O.distanceTo(X),$=j.projectionMatrix.elements,K=it.projectionMatrix.elements,ct=$[14]/($[10]-1),mt=$[14]/($[10]+1),L=($[9]+1)/$[5],Tt=($[9]-1)/$[5],gt=($[8]-1)/$[0],vt=(K[8]+1)/K[0],_t=ct*gt,Xt=ct*vt,It=Mt/(-gt+vt),Vt=It*-gt;j.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Vt),V.translateZ(It),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let ue=ct+It,P=mt+It,M=_t-Vt,Y=Xt+(Mt-Vt),J=L*mt/P*ue,et=Tt*mt/P*ue;V.projectionMatrix.makePerspective(M,Y,J,et,ue,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function Z(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;_.texture!==null&&(V.near=_.depthNear,V.far=_.depthFar),v.near=T.near=y.near=V.near,v.far=T.far=y.far=V.far,(A!==v.near||q!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,q=v.far,y.near=A,y.far=q,T.near=A,T.far=q,y.updateProjectionMatrix(),T.updateProjectionMatrix(),V.updateProjectionMatrix());let j=V.parent,it=v.cameras;Z(v,j);for(let Mt=0;Mt<it.length;Mt++)Z(it[Mt],j);it.length===2?k(v,y,T):v.projectionMatrix.copy(y.projectionMatrix),tt(V,v,j)};function tt(V,j,it){it===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=lo*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null};let nt=null;function ht(V,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let it=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Mt=!1;it.length!==v.cameras.length&&(v.cameras.length=0,Mt=!0);for(let K=0;K<it.length;K++){let ct=it[K],mt=null;if(f!==null)mt=f.getViewport(ct);else{let Tt=u.getViewSubImage(d,ct);mt=Tt.viewport,K===0&&(t.setRenderTargetTextures(b,Tt.colorTexture,d.ignoreDepthValues?void 0:Tt.depthStencilTexture),t.setRenderTarget(b))}let L=N[K];L===void 0&&(L=new De,L.layers.enable(K),L.viewport=new be,N[K]=L),L.matrix.fromArray(ct.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(ct.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(mt.x,mt.y,mt.width,mt.height),K===0&&(v.matrix.copy(L.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Mt===!0&&v.cameras.push(L)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")){let K=u.getDepthInformation(it[0]);K&&K.isValid&&K.texture&&_.init(t,K,s.renderState)}}for(let it=0;it<x.length;it++){let Mt=S[it],$=x[it];Mt!==null&&$!==void 0&&$.update(Mt,j,c||o)}_.render(t,v),nt&&nt(V,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let wt=new mh;wt.setAnimationLoop(ht),this.setAnimationLoop=function(V){nt=V},this.dispose=function(){}}},ri=new tn,og=new se;function lg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Se&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Se&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),x=b.envMap,S=b.envMapRotation;if(x&&(m.envMap.value=x,ri.copy(S),ri.x*=-1,ri.y*=-1,ri.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(ri)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let R=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*R,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Se&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,x){let S=x.program;n.uniformBlockBinding(b,S)}function c(b,x){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let R=x.program;n.updateUBOMapping(b,R);let C=t.render.frame;r[b.id]!==C&&(d(b),r[b.id]=C)}function h(b){let x=u();b.__bindingPointIndex=x;let S=i.createBuffer(),R=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,S),S}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],S=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,y=S.length;C<y;C++){let T=Array.isArray(S[C])?S[C]:[S[C]];for(let N=0,v=T.length;N<v;N++){let A=T[N];if(f(A,C,N,R)===!0){let q=A.__offset,F=Array.isArray(A.value)?A.value:[A.value],w=0;for(let D=0;D<F.length;D++){let O=F[D],X=_(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,q+w,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,w),w+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,x,S,R){let C=b.value,y=x+"_"+S;if(R[y]===void 0)return typeof C=="number"||typeof C=="boolean"?R[y]=C:R[y]=C.clone(),!0;{let T=R[y];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return R[y]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function g(b){let x=b.uniforms,S=0,R=16;for(let y=0,T=x.length;y<T;y++){let N=Array.isArray(x[y])?x[y]:[x[y]];for(let v=0,A=N.length;v<A;v++){let q=N[v],F=Array.isArray(q.value)?q.value:[q.value];for(let w=0,D=F.length;w<D;w++){let O=F[w],X=_(O),k=S%R;k!==0&&R-k<X.boundary&&(S+=R-k),q.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=X.storage}}}let C=S%R;return C>0&&(S+=R-C),b.__size=S,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let S=o.indexOf(x.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Yi=class{constructor(t={}){let{canvas:e=dd(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this._useLegacyLights=!1,this.toneMapping=On,this.toneMappingExposure=1;let x=this,S=!1,R=0,C=0,y=null,T=-1,N=null,v=new be,A=new be,q=null,F=new yt(0),w=0,D=e.width,O=e.height,X=1,k=null,Z=null,tt=new be(0,0,D,O),nt=new be(0,0,D,O),ht=!1,wt=new vs,V=!1,j=!1,it=null,Mt=new se,$=new dt,K=new I,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function mt(){return y===null?X:1}let L=n;function Tt(E,B){for(let G=0;G<E.length;G++){let W=E[G],z=e.getContext(W,B);if(z!==null)return z}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),L=Tt(B,E),L===null)throw Tt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let gt,vt,_t,Xt,It,Vt,ue,P,M,Y,J,et,Q,Nt,Ct,lt,ft,Ot,st,pe,Wt,At,bt,St;function Yt(){gt=new wm(L),vt=new vm(L,gt,t),gt.init(vt),At=new ig(L,gt,vt),_t=new eg(L,gt,vt),Xt=new Rm(L),It=new V0,Vt=new ng(L,gt,_t,It,vt,At,Xt),ue=new Mm(x),P=new Em(x),M=new Ud(L,vt),bt=new xm(L,gt,M,vt),Y=new Tm(L,M,Xt,bt),J=new Lm(L,Y,M,Xt),st=new Im(L,vt,Vt),lt=new ym(It),et=new G0(x,ue,P,gt,vt,bt,lt),Q=new lg(x,It),Nt=new X0,Ct=new J0(gt,vt),Ot=new gm(x,ue,P,_t,J,d,l),ft=new tg(x,J,vt),St=new cg(L,Xt,vt,_t),pe=new _m(L,gt,Xt,vt),Wt=new Am(L,gt,Xt,vt),Xt.programs=et.programs,x.capabilities=vt,x.extensions=gt,x.properties=It,x.renderLists=Nt,x.shadowMap=ft,x.state=_t,x.info=Xt}Yt();let Ut=new wo(x,L);this.xr=Ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(D,O,!1))},this.getSize=function(E){return E.set(D,O)},this.setSize=function(E,B,G=!0){if(Ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,O=B,e.width=Math.floor(E*X),e.height=Math.floor(B*X),G===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(D*X,O*X).floor()},this.setDrawingBufferSize=function(E,B,G){D=E,O=B,X=G,e.width=Math.floor(E*G),e.height=Math.floor(B*G),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(v)},this.getViewport=function(E){return E.copy(tt)},this.setViewport=function(E,B,G,W){E.isVector4?tt.set(E.x,E.y,E.z,E.w):tt.set(E,B,G,W),_t.viewport(v.copy(tt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(nt)},this.setScissor=function(E,B,G,W){E.isVector4?nt.set(E.x,E.y,E.z,E.w):nt.set(E,B,G,W),_t.scissor(A.copy(nt).multiplyScalar(X).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){_t.setScissorTest(ht=E)},this.setOpaqueSort=function(E){k=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(E=!0,B=!0,G=!0){let W=0;if(E){let z=!1;if(y!==null){let xt=y.texture.format;z=xt===lh||xt===oh||xt===ah}if(z){let xt=y.texture.type,Et=xt===Fn||xt===Dn||xt===jo||xt===ui||xt===ih||xt===sh,Rt=Ot.getClearColor(),Pt=Ot.getClearAlpha(),kt=Rt.r,Lt=Rt.g,Dt=Rt.b;Et?(f[0]=kt,f[1]=Lt,f[2]=Dt,f[3]=Pt,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=kt,g[1]=Lt,g[2]=Dt,g[3]=Pt,L.clearBufferiv(L.COLOR,0,g))}else W|=L.COLOR_BUFFER_BIT}B&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),Ct.dispose(),It.dispose(),ue.dispose(),P.dispose(),J.dispose(),bt.dispose(),St.dispose(),et.dispose(),Ut.dispose(),Ut.removeEventListener("sessionstart",We),Ut.removeEventListener("sessionend",ie),it&&(it.dispose(),it=null),Ie.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Xt.autoReset,B=ft.enabled,G=ft.autoUpdate,W=ft.needsUpdate,z=ft.type;Yt(),Xt.autoReset=E,ft.enabled=B,ft.autoUpdate=G,ft.needsUpdate=W,ft.type=z}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function H(E){let B=E.target;B.removeEventListener("dispose",H),at(B)}function at(E){pt(E),It.remove(E)}function pt(E){let B=It.get(E).programs;B!==void 0&&(B.forEach(function(G){et.releaseProgram(G)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,G,W,z,xt){B===null&&(B=ct);let Et=z.isMesh&&z.matrixWorld.determinant()<0,Rt=uu(E,B,G,W,z);_t.setMaterial(W,Et);let Pt=G.index,kt=1;if(W.wireframe===!0){if(Pt=Y.getWireframeAttribute(G),Pt===void 0)return;kt=2}let Lt=G.drawRange,Dt=G.attributes.position,de=Lt.start*kt,ze=(Lt.start+Lt.count)*kt;xt!==null&&(de=Math.max(de,xt.start*kt),ze=Math.min(ze,(xt.start+xt.count)*kt)),Pt!==null?(de=Math.max(de,0),ze=Math.min(ze,Pt.count)):Dt!=null&&(de=Math.max(de,0),ze=Math.min(ze,Dt.count));let ve=ze-de;if(ve<0||ve===1/0)return;bt.setup(z,W,Rt,G,Pt);let pn,ce=pe;if(Pt!==null&&(pn=M.get(Pt),ce=Wt,ce.setIndex(pn)),z.isMesh)W.wireframe===!0?(_t.setLineWidth(W.wireframeLinewidth*mt()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(z.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),_t.setLineWidth(Ft*mt()),z.isLineSegments?ce.setMode(L.LINES):z.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else z.isPoints?ce.setMode(L.POINTS):z.isSprite&&ce.setMode(L.TRIANGLES);if(z.isBatchedMesh)ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)ce.renderInstances(de,ve,z.count);else if(G.isInstancedBufferGeometry){let Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,fa=Math.min(G.instanceCount,Ft);ce.renderInstances(de,ve,fa)}else ce.render(de,ve)};function qt(E,B,G){E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=Se,E.needsUpdate=!0,Bs(E,B,G),E.side=cn,E.needsUpdate=!0,Bs(E,B,G),E.side=Me):Bs(E,B,G)}this.compile=function(E,B,G=null){G===null&&(G=E),m=Ct.get(G),m.init(),b.push(m),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights(x._useLegacyLights);let W=new Set;return E.traverse(function(z){let xt=z.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let Rt=xt[Et];qt(Rt,G,z),W.add(Rt)}else qt(xt,G,z),W.add(xt)}),b.pop(),m=null,W},this.compileAsync=function(E,B,G=null){let W=this.compile(E,B,G);return new Promise(z=>{function xt(){if(W.forEach(function(Et){It.get(Et).currentProgram.isReady()&&W.delete(Et)}),W.size===0){z(E);return}setTimeout(xt,10)}gt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ne=null;function Ee(E){ne&&ne(E)}function We(){Ie.stop()}function ie(){Ie.start()}let Ie=new mh;Ie.setAnimationLoop(Ee),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(E){ne=E,Ut.setAnimationLoop(E),E===null?Ie.stop():Ie.start()},Ut.addEventListener("sessionstart",We),Ut.addEventListener("sessionend",ie),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ut.enabled===!0&&Ut.isPresenting===!0&&(Ut.cameraAutoUpdate===!0&&Ut.updateCamera(B),B=Ut.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,y),m=Ct.get(E,b.length),m.init(),b.push(m),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),wt.setFromProjectionMatrix(Mt),j=this.localClippingEnabled,V=lt.init(this.clippingPlanes,j),_=Nt.get(E,p.length),_.init(),p.push(_),rn(E,B,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(k,Z),this.info.render.frame++,V===!0&&lt.beginShadows();let G=m.state.shadowsArray;if(ft.render(G,E,B),V===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ut.enabled===!1||Ut.isPresenting===!1||Ut.hasDepthSensing()===!1)&&Ot.render(_,E),m.setupLights(x._useLegacyLights),B.isArrayCamera){let W=B.cameras;for(let z=0,xt=W.length;z<xt;z++){let Et=W[z];gl(_,E,Et,Et.viewport)}}else gl(_,E,B);y!==null&&(Vt.updateMultisampleRenderTarget(y),Vt.updateRenderTargetMipmap(y)),E.isScene===!0&&E.onAfterRender(x,E,B),bt.resetDefaultState(),T=-1,N=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function rn(E,B,G,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||wt.intersectsSprite(E)){W&&K.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let Et=J.update(E),Rt=E.material;Rt.visible&&_.push(E,Et,Rt,G,K.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||wt.intersectsObject(E))){let Et=J.update(E),Rt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),K.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),K.copy(Et.boundingSphere.center)),K.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Rt)){let Pt=Et.groups;for(let kt=0,Lt=Pt.length;kt<Lt;kt++){let Dt=Pt[kt],de=Rt[Dt.materialIndex];de&&de.visible&&_.push(E,Et,de,G,K.z,Dt)}}else Rt.visible&&_.push(E,Et,Rt,G,K.z,null)}}let xt=E.children;for(let Et=0,Rt=xt.length;Et<Rt;Et++)rn(xt[Et],B,G,W)}function gl(E,B,G,W){let z=E.opaque,xt=E.transmissive,Et=E.transparent;m.setupLightsView(G),V===!0&&lt.setGlobalState(x.clippingPlanes,G),xt.length>0&&hu(z,xt,B,G),W&&_t.viewport(v.copy(W)),z.length>0&&Fs(z,B,G),xt.length>0&&Fs(xt,B,G),Et.length>0&&Fs(Et,B,G),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function hu(E,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let xt=vt.isWebGL2;it===null&&(it=new Sn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")?_s:Fn,minFilter:ci,samples:xt?4:0})),x.getDrawingBufferSize($),xt?it.setSize($.x,$.y):it.setSize(co($.x),co($.y));let Et=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(F),w=x.getClearAlpha(),w<1&&x.setClearColor(16777215,.5),x.clear();let Rt=x.toneMapping;x.toneMapping=On,Fs(E,G,W),Vt.updateMultisampleRenderTarget(it),Vt.updateRenderTargetMipmap(it);let Pt=!1;for(let kt=0,Lt=B.length;kt<Lt;kt++){let Dt=B[kt],de=Dt.object,ze=Dt.geometry,ve=Dt.material,pn=Dt.group;if(ve.side===Me&&de.layers.test(W.layers)){let ce=ve.side;ve.side=Se,ve.needsUpdate=!0,xl(de,G,W,ze,ve,pn),ve.side=ce,ve.needsUpdate=!0,Pt=!0}}Pt===!0&&(Vt.updateMultisampleRenderTarget(it),Vt.updateRenderTargetMipmap(it)),x.setRenderTarget(Et),x.setClearColor(F,w),x.toneMapping=Rt}function Fs(E,B,G){let W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,xt=E.length;z<xt;z++){let Et=E[z],Rt=Et.object,Pt=Et.geometry,kt=W===null?Et.material:W,Lt=Et.group;Rt.layers.test(G.layers)&&xl(Rt,B,G,Pt,kt,Lt)}}function xl(E,B,G,W,z,xt){E.onBeforeRender(x,B,G,W,z,xt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(x,B,G,W,E,xt),z.transparent===!0&&z.side===Me&&z.forceSinglePass===!1?(z.side=Se,z.needsUpdate=!0,x.renderBufferDirect(G,B,W,z,E,xt),z.side=cn,z.needsUpdate=!0,x.renderBufferDirect(G,B,W,z,E,xt),z.side=Me):x.renderBufferDirect(G,B,W,z,E,xt),E.onAfterRender(x,B,G,W,z,xt)}function Bs(E,B,G){B.isScene!==!0&&(B=ct);let W=It.get(E),z=m.state.lights,xt=m.state.shadowsArray,Et=z.state.version,Rt=et.getParameters(E,z.state,xt,B,G),Pt=et.getProgramCacheKey(Rt),kt=W.programs;W.environment=E.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(E.isMeshStandardMaterial?P:ue).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",H),kt=new Map,W.programs=kt);let Lt=kt.get(Pt);if(Lt!==void 0){if(W.currentProgram===Lt&&W.lightsStateVersion===Et)return vl(E,Rt),Lt}else Rt.uniforms=et.getUniforms(E),E.onBuild(G,Rt,x),E.onBeforeCompile(Rt,x),Lt=et.acquireProgram(Rt,Pt),kt.set(Pt,Lt),W.uniforms=Rt.uniforms;let Dt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),vl(E,Rt),W.needsLights=fu(E),W.lightsStateVersion=Et,W.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Lt,W.uniformsList=null,Lt}function _l(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Vi.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function vl(E,B){let G=It.get(E);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function uu(E,B,G,W,z){B.isScene!==!0&&(B=ct),Vt.resetTextureUnits();let xt=B.fog,Et=W.isMeshStandardMaterial?B.environment:null,Rt=y===null?x.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Vn,Pt=(W.isMeshStandardMaterial?P:ue).get(W.envMap||Et),kt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Lt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!G.morphAttributes.position,de=!!G.morphAttributes.normal,ze=!!G.morphAttributes.color,ve=On;W.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(ve=x.toneMapping);let pn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=pn!==void 0?pn.length:0,Ft=It.get(W),fa=m.state.lights;if(V===!0&&(j===!0||E!==N)){let Xe=E===N&&W.id===T;lt.setState(W,E,Xe)}let oe=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==fa.state.version||Ft.outputColorSpace!==Rt||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==Pt||W.fog===!0&&Ft.fog!==xt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==Lt||Ft.morphTargets!==Dt||Ft.morphNormals!==de||Ft.morphColors!==ze||Ft.toneMapping!==ve||vt.isWebGL2===!0&&Ft.morphTargetsCount!==ce)&&(oe=!0):(oe=!0,Ft.__version=W.version);let jn=Ft.currentProgram;oe===!0&&(jn=Bs(W,B,z));let yl=!1,ss=!1,pa=!1,Re=jn.getUniforms(),Qn=Ft.uniforms;if(_t.useProgram(jn.program)&&(yl=!0,ss=!0,pa=!0),W.id!==T&&(T=W.id,ss=!0),yl||N!==E){Re.setValue(L,"projectionMatrix",E.projectionMatrix),Re.setValue(L,"viewMatrix",E.matrixWorldInverse);let Xe=Re.map.cameraPosition;Xe!==void 0&&Xe.setValue(L,K.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&Re.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Re.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),N!==E&&(N=E,ss=!0,pa=!0)}if(z.isSkinnedMesh){Re.setOptional(L,z,"bindMatrix"),Re.setOptional(L,z,"bindMatrixInverse");let Xe=z.skeleton;Xe&&(vt.floatVertexTextures?(Xe.boneTexture===null&&Xe.computeBoneTexture(),Re.setValue(L,"boneTexture",Xe.boneTexture,Vt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}z.isBatchedMesh&&(Re.setOptional(L,z,"batchingTexture"),Re.setValue(L,"batchingTexture",z._matricesTexture,Vt));let ma=G.morphAttributes;if((ma.position!==void 0||ma.normal!==void 0||ma.color!==void 0&&vt.isWebGL2===!0)&&st.update(z,G,jn),(ss||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,Re.setValue(L,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Qn.envMap.value=Pt,Qn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ss&&(Re.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&du(Qn,pa),xt&&W.fog===!0&&Q.refreshFogUniforms(Qn,xt),Q.refreshMaterialUniforms(Qn,W,X,O,it),Vi.upload(L,_l(Ft),Qn,Vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Vi.upload(L,_l(Ft),Qn,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Re.setValue(L,"center",z.center),Re.setValue(L,"modelViewMatrix",z.modelViewMatrix),Re.setValue(L,"normalMatrix",z.normalMatrix),Re.setValue(L,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Xe=W.uniformsGroups;for(let ga=0,pu=Xe.length;ga<pu;ga++)if(vt.isWebGL2){let Ml=Xe[ga];St.update(Ml,jn),St.bind(Ml,jn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return jn}function du(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function fu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(E,B,G){It.get(E.texture).__webglTexture=B,It.get(E.depthTexture).__webglTexture=G;let W=It.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let G=It.get(E);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,G=0){y=E,R=B,C=G;let W=!0,z=null,xt=!1,Et=!1;if(E){let Pt=It.get(E);Pt.__useDefaultFramebuffer!==void 0?(_t.bindFramebuffer(L.FRAMEBUFFER,null),W=!1):Pt.__webglFramebuffer===void 0?Vt.setupRenderTarget(E):Pt.__hasExternalTextures&&Vt.rebindTextures(E,It.get(E.texture).__webglTexture,It.get(E.depthTexture).__webglTexture);let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Et=!0);let Lt=It.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[B])?z=Lt[B][G]:z=Lt[B],xt=!0):vt.isWebGL2&&E.samples>0&&Vt.useMultisampledRTT(E)===!1?z=It.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?z=Lt[G]:z=Lt,v.copy(E.viewport),A.copy(E.scissor),q=E.scissorTest}else v.copy(tt).multiplyScalar(X).floor(),A.copy(nt).multiplyScalar(X).floor(),q=ht;if(_t.bindFramebuffer(L.FRAMEBUFFER,z)&&vt.drawBuffers&&W&&_t.drawBuffers(E,z),_t.viewport(v),_t.scissor(A),_t.setScissorTest(q),xt){let Pt=It.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,G)}else if(Et){let Pt=It.get(E.texture),kt=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,G||0,kt)}T=-1},this.readRenderTargetPixels=function(E,B,G,W,z,xt,Et){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Rt=Rt[Et]),Rt){_t.bindFramebuffer(L.FRAMEBUFFER,Rt);try{let Pt=E.texture,kt=Pt.format,Lt=Pt.type;if(kt!==Qe&&At.convert(kt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=Lt===_s&&(gt.has("EXT_color_buffer_half_float")||vt.isWebGL2&&gt.has("EXT_color_buffer_float"));if(Lt!==Fn&&At.convert(Lt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Lt===on&&(vt.isWebGL2||gt.has("OES_texture_float")||gt.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&G>=0&&G<=E.height-z&&L.readPixels(B,G,W,z,At.convert(kt),At.convert(Lt),xt)}finally{let Pt=y!==null?It.get(y).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.copyFramebufferToTexture=function(E,B,G=0){let W=Math.pow(2,-G),z=Math.floor(B.image.width*W),xt=Math.floor(B.image.height*W);Vt.setTexture2D(B,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,E.x,E.y,z,xt),_t.unbindTexture()},this.copyTextureToTexture=function(E,B,G,W=0){let z=B.image.width,xt=B.image.height,Et=At.convert(G.format),Rt=At.convert(G.type);Vt.setTexture2D(G,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment),B.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,W,E.x,E.y,z,xt,Et,Rt,B.image.data):B.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,W,E.x,E.y,B.mipmaps[0].width,B.mipmaps[0].height,Et,B.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,W,E.x,E.y,Et,Rt,B.image),W===0&&G.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),_t.unbindTexture()},this.copyTextureToTexture3D=function(E,B,G,W,z=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=Math.round(E.max.x-E.min.x),Et=Math.round(E.max.y-E.min.y),Rt=E.max.z-E.min.z+1,Pt=At.convert(W.format),kt=At.convert(W.type),Lt;if(W.isData3DTexture)Vt.setTexture3D(W,0),Lt=L.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)Vt.setTexture2DArray(W,0),Lt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let Dt=L.getParameter(L.UNPACK_ROW_LENGTH),de=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ze=L.getParameter(L.UNPACK_SKIP_PIXELS),ve=L.getParameter(L.UNPACK_SKIP_ROWS),pn=L.getParameter(L.UNPACK_SKIP_IMAGES),ce=G.isCompressedTexture?G.mipmaps[z]:G.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,ce.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,E.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,E.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,E.min.z),G.isDataTexture||G.isData3DTexture?L.texSubImage3D(Lt,z,B.x,B.y,B.z,xt,Et,Rt,Pt,kt,ce.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,z,B.x,B.y,B.z,xt,Et,Rt,Pt,ce.data):L.texSubImage3D(Lt,z,B.x,B.y,B.z,xt,Et,Rt,Pt,kt,ce),L.pixelStorei(L.UNPACK_ROW_LENGTH,Dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,ve),L.pixelStorei(L.UNPACK_SKIP_IMAGES,pn),z===0&&W.generateMipmaps&&L.generateMipmap(Lt),_t.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){R=0,C=0,y=null,_t.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===tl?"display-p3":"srgb",e.unpackColorSpace=Qt.workingColorSpace===Yr?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},To=class extends Yi{};To.prototype.isWebGL1Renderer=!0;var Nr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Or=class extends te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ao,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Le=new I,ys=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ln(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ln(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ln(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ln(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ln(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ms=class extends hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Di,hs=new I,Ni=new I,Oi=new I,Fi=new dt,us=new dt,Mh=new se,ar=new I,ds=new I,or=new I,Wc=new dt,Ka=new dt,Xc=new dt,Br=class extends te{constructor(t=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",Di===void 0){Di=new Kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(e,5);Di.setIndex([0,1,2,0,2,3]),Di.setAttribute("position",new ys(n,3,0,!1)),Di.setAttribute("uv",new ys(n,2,3,!1))}this.geometry=Di,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ni.setFromMatrixScale(this.matrixWorld),Mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ni.multiplyScalar(-Oi.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;lr(ar.set(-.5,-.5,0),Oi,o,Ni,s,r),lr(ds.set(.5,-.5,0),Oi,o,Ni,s,r),lr(or.set(.5,.5,0),Oi,o,Ni,s,r),Wc.set(0,0),Ka.set(1,0),Xc.set(1,1);let a=t.ray.intersectTriangle(ar,ds,or,!1,hs);if(a===null&&(lr(ds.set(-.5,.5,0),Oi,o,Ni,s,r),Ka.set(0,1),a=t.ray.intersectTriangle(ar,or,ds,!1,hs),a===null))return;let l=t.ray.origin.distanceTo(hs);l<t.near||l>t.far||e.push({distance:l,point:hs.clone(),uv:hi.getInterpolation(hs,ar,ds,or,Wc,Ka,Xc,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function lr(i,t,e,n,s,r){Fi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(us.x=r*Fi.x-s*Fi.y,us.y=s*Fi.x+r*Fi.y):us.copy(Fi),i.copy(t),i.x+=us.x,i.y+=us.y,i.applyMatrix4(Mh)}var Ao=class extends Be{constructor(t=null,e=1,n=1,s,r,o,a,l,c=we,h=we,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class extends Zt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bi=new se,qc=new se,cr=[],$c=new En,hg=new se,fs=new rt,ps=new Gn,Ae=class extends rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),$c.copy(t.boundingBox).applyMatrix4(Bi),this.boundingBox.union($c)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bi),ps.copy(t.boundingSphere).applyMatrix4(Bi),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bi),qc.multiplyMatrices(n,Bi),fs.matrixWorld=qc,fs.raycast(t,cr);for(let o=0,a=cr.length;o<a;o++){let l=cr[o];l.instanceId=r,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(s*this.count),s,this.count,rh,on));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ss=class extends hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yc=new se,Ro=new Tr,hr=new Gn,ur=new I,Zi=class extends te{constructor(t=new Kt,e=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;Yc.copy(s).invert(),Ro.copy(t.ray).applyMatrix4(Yc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);ur.fromBufferAttribute(u,m),Zc(ur,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)ur.fromBufferAttribute(u,g),Zc(ur,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zc(i,t,e,n,s,r,o){let a=Ro.distanceSqToPoint(i);if(a<e){let l=new I;Ro.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var wn=class extends Be{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$e=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,l=new se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Es=class extends $e{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Co=class extends Es{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var dr=new I,Ja=new nl,ja=new nl,Qa=new nl,Po=class extends $e{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(dr.subVectors(s[0],s[1]).add(s[0]),c=dr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Qa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ja.calc(l),ja.calc(l),Qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ug(i,t){let e=1-i;return e*e*t}function dg(i,t){return 2*(1-i)*i*t}function fg(i,t){return i*i*t}function gs(i,t,e,n){return ug(i,t)+dg(i,e)+fg(i,n)}function pg(i,t){let e=1-i;return e*e*e*t}function mg(i,t){let e=1-i;return 3*e*e*i*t}function gg(i,t){return 3*(1-i)*i*i*t}function xg(i,t){return i*i*i*t}function xs(i,t,e,n,s){return pg(i,t)+mg(i,e)+gg(i,n)+xg(i,s)}var zr=class extends $e{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,s.x,r.x,o.x,a.x),xs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends $e{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,s.x,r.x,o.x,a.x),xs(t,s.y,r.y,o.y,a.y),xs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kr=class extends $e{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends $e{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends $e{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gs(t,s.x,r.x,o.x),gs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends $e{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gs(t,s.x,r.x,o.x),gs(t,s.y,r.y,o.y),gs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends $e{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Kc(a,l.x,c.x,h.x,u.x),Kc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Po,CubicBezierCurve:zr,CubicBezierCurve3:Io,EllipseCurve:Es,LineCurve:kr,LineCurve3:Lo,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Uo,SplineCurve:Gr}),Do=class extends $e{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jc[s.type]().fromJSON(s))}return this}},No=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new kr(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Hr(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new zr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Es(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Oo=class i extends Kt{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new I,d=new dt,f=new I,g=new I,_=new I,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let b=0;b<=e;b++){let x=n+b*h*s,S=Math.sin(x),R=Math.cos(x);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*S,u.y=t[C].y,u.z=t[C].x*R,o.push(u.x,u.y,u.z),d.x=b/e,d.y=C/(t.length-1),a.push(d.x,d.y);let y=l[3*C+0]*S,T=l[3*C+1],N=l[3*C+0]*R;c.push(y,T,N)}}for(let b=0;b<e;b++)for(let x=0;x<t.length-1;x++){let S=x+b*t.length,R=S,C=S+t.length,y=S+t.length+1,T=S+1;r.push(R,C,T),r.push(y,T,C)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ye=class i extends Oo{constructor(t=1,e=1,n=4,s=8){let r=new No;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Ge=class i extends Kt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function b(){let S=new I,R=new I,C=0,y=(e-t)/n;for(let T=0;T<=r;T++){let N=[],v=T/r,A=v*(e-t)+t;for(let q=0;q<=s;q++){let F=q/s,w=F*l+a,D=Math.sin(w),O=Math.cos(w);R.x=A*D,R.y=-v*n+m,R.z=A*O,u.push(R.x,R.y,R.z),S.set(D,y,O).normalize(),d.push(S.x,S.y,S.z),f.push(F,1-v),N.push(g++)}_.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let v=_[N][T],A=_[N+1][T],q=_[N+1][T+1],F=_[N][T+1];h.push(v,A,F),h.push(A,q,F),C+=6}c.addGroup(p,C,0),p+=C}function x(S){let R=g,C=new dt,y=new I,T=0,N=S===!0?t:e,v=S===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let A=g;for(let q=0;q<=s;q++){let w=q/s*l+a,D=Math.cos(w),O=Math.sin(w);y.x=N*O,y.y=m*v,y.z=N*D,u.push(y.x,y.y,y.z),d.push(0,v,0),C.x=D*.5+.5,C.y=O*.5*v+.5,f.push(C.x,C.y),g++}for(let q=0;q<s;q++){let F=R+q,w=A+q;S===!0?h.push(w,w+1,F):h.push(w+1,w,F),T+=3}c.addGroup(p,T,S===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class i extends Ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var un=class i extends Kt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],x=p/n,S=0;p===0&&o===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let C=R/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(C+S,1-x),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let x=h[p][b+1],S=h[p][b],R=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&f.push(x,S,C),(p!==n-1||l<Math.PI)&&f.push(S,R,C)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vr=class i extends Kt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Gt=class extends hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ws=class extends hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function fr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tc:r=t,a=2*e-n;break;case ec:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:o=t,l=2*n-e;break;case ec:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+b*o[c+R]+x*o[l+R]+S*o[u+R];return r}},Bo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},zo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case xr:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return xr;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=xr;var fi=class extends en{};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=gr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends en{};ko.prototype.ValueTypeName="color";var Ho=class extends en{};Ho.prototype.ValueTypeName="number";var Go=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ts=class extends en{InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};Ts.prototype.ValueTypeName="quaternion";Ts.prototype.DefaultInterpolation=xr;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends en{};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=gr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends en{};Vo.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},vg=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Xr=class extends Wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},to=new se,jc=new I,Qc=new I,qo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(jc),Qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qc),e.updateMatrixWorld(),to.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(to),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(to)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $o=class extends qo{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(te.DEFAULT_UP),this.updateMatrix(),this.target=new te,this.shadow=new $o}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il="\\[\\]\\.:\\/",yg=new RegExp("["+il+"]","g"),sl="[^"+il+"]",Mg="[^"+il.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",sl),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Tg=new RegExp("^"+bg+Sg+Eg+wg+"$"),Ag=["material","materials","bones","map"],Yo=class{constructor(t,e,n){let s=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(t){let e=Tg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Yo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $g=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Xn=[{id:"dh",name:"Downhill",short:"DH",kind:"race",blurb:"The fastest run on the mountain. Big sweeping turns, three jumps, tuck and hold on."},{id:"sg",name:"Super-G",short:"SG",kind:"race",blurb:"Downhill speed with more gates. Carve hard, two jumps."},{id:"gs",name:"Giant Slalom",short:"GS",kind:"race",blurb:"Round, rhythmic turns through wide gates. Smooth is fast."},{id:"sl",name:"Slalom",short:"SL",kind:"race",blurb:"Tight gates, quick feet. Clip the poles out of your way."},{id:"sj",name:"Ski Jump",short:"SJ",kind:"jump",blurb:"Tap at the lip, hold your balance in the air, tap again to land a telemark."},{id:"ba",name:"Big Air",short:"BA",kind:"air",blurb:"Hit the giant kicker. Spin, flip and grab, then land it clean."}],As=Object.fromEntries(Xn.map(i=>[i.id,i])),Rg=[{id:"nord",name:"Nordhavn",c1:"#d8262e",c2:"#ffffff"},{id:"valc",name:"Valcresta",c1:"#1f8f4e",c2:"#f4f1e6"},{id:"kest",name:"Kestrel Isles",c1:"#0c9aa6",c2:"#0d2a3a"},{id:"mont",name:"Montbrise",c1:"#2346c8",c2:"#ffd23f"},{id:"sora",name:"Sorayama",c1:"#f2f2f2",c2:"#c8102e"},{id:"alde",name:"Alder Coast",c1:"#ff7a1a",c2:"#20242c"},{id:"iron",name:"Ironpine",c1:"#6b3fc4",c2:"#e9e2ff"}],mi=[{id:"gold",name:"Gold",c1:"#f3b521",c2:"#15171d"},{id:"red",name:"Red",c1:"#e03131",c2:"#f5f5f5"},{id:"blue",name:"Blue",c1:"#1c6ef2",c2:"#f5f5f5"},{id:"green",name:"Green",c1:"#16a34a",c2:"#101418"},{id:"pink",name:"Pink",c1:"#ff4fa3",c2:"#18131c"},{id:"black",name:"Black",c1:"#1c1f26",c2:"#ffcf3a"}],Rs=[{name:"Tova Lindqvane",team:"nord",skill:1},{name:"Elio Varnetti",team:"valc",skill:.985},{name:"Kaito Mirasu",team:"sora",skill:.97},{name:"Ines Corvallo",team:"mont",skill:.96},{name:"Bram Oosterwyk",team:"kest",skill:.95},{name:"Juno Halberg",team:"alde",skill:.94},{name:"Sasha Vellacort",team:"iron",skill:.93}],Kr=Object.fromEntries(Rg.map(i=>[i.id,i])),qn={rookie:{name:"Rookie",ai:1.07,aiScore:.84,assist:.5},pro:{name:"Pro",ai:1.02,aiScore:.93,assist:.2},legend:{name:"Legend",ai:.985,aiScore:1,assist:0}},bh={name:"Racer",color:"gold",difficulty:"pro",camera:"iso",time:"random",weather:"random",quality:"medium",steer:"touch",tuck:"hold",sens:1,swap:!1,ghost:!0,sound:!0,vibe:!0},Sh={morning:{name:"Morning"},midday:{name:"Midday"},golden:{name:"Golden hour"},night:{name:"Night lights"}},Eh={clear:{name:"Clear"},snow:{name:"Snowfall"}};var wh="snowcrown.settings.v1",Th="snowcrown.progress.v1";function Ah(){return typeof window<"u"&&window.SnowNative}function Rh(i){try{let t=Ah();return t?t.load(i):window.localStorage.getItem(i)}catch{return null}}function Ch(i,t){try{let e=Ah();e?e.save(i,t):window.localStorage.setItem(i,t)}catch{}}function Ph(){let i={};try{i=JSON.parse(Rh(wh)||"{}")||{}}catch{i={}}return Object.assign({},bh,i)}function Ih(i){Ch(wh,JSON.stringify(i))}function Lh(){let i={};try{i=JSON.parse(Rh(Th)||"{}")||{}}catch{i={}}return Object.assign({best:{},ghosts:{},medals:{gold:0,silver:0,bronze:0},champs:0,runs:0,champ:null},i)}function Uh(i){Ch(Th,JSON.stringify(i))}function he(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Cg={dh:{len:1220,width:46,spacing:72,offset:8,gateW:14,amp:36,period:430,pitch:.33,jumps:[.2,.47,.73],R:30,seed:9101,panels:!0},sg:{len:900,width:40,spacing:42,offset:9.5,gateW:11,amp:26,period:300,pitch:.31,jumps:[.36,.69],R:19,seed:9202,panels:!0},gs:{len:760,width:36,spacing:25,offset:8.5,gateW:9,amp:10,period:230,pitch:.29,jumps:[],R:11,seed:9303,panels:!0},sl:{len:480,width:30,spacing:11,offset:5.6,gateW:7,amp:4,period:170,pitch:.24,jumps:[],R:6.2,seed:9404,panels:!1}},rl=140,Pg=30;function Ve(i){return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}function Dh(i){let t=Cg[i],e=he(t.seed),n=t.len,s=-Pg,r=n+rl,o=[e()*6.28,e()*6.28,e()*6.28],a=y=>{let T=Ve((y-10)/70)*(1-.6*Ve((y-n+40)/120));return t.amp*T*(.72*Math.sin(6.283*y/t.period+o[0])+.28*Math.sin(6.283*y/(t.period*.43)+o[1]))},l=[];for(let y=0;y<5;y++)l.push({z:n*(.1+.8*e()),w:40+80*e(),a:(e()-.4)*.12});let c=y=>{if(y<0)return .06+.2*Ve((y+12)/12);let T=t.pitch;T*=.75+.25*Ve(y/50);for(let N of l)T+=N.a*Math.exp(-(((y-N.z)/N.w)**2));T+=.035*Math.sin(y/37+o[2]);for(let N of t.jumps){let v=N*n;T-=.13*Ve((y-v+26)/8)*(1-Ve((y-v)/2.5)),T+=.12*Ve((y-v)/2.5)*(1-Ve((y-v-30)/18))}return T=T*(1-Ve((y-n+50)/50))+.1*Ve((y-n+50)/50),T*=1-Ve((y-n-10)/50),T},h=Math.ceil(r-s)+2,u=new Float32Array(h),d=0;u[0]=0;for(let y=1;y<h;y++){let T=s+y-.5;d-=Math.tan(c(T)),u[y]=d}let f=-u[Math.round(-s)];for(let y=0;y<h;y++)u[y]+=f;let g=y=>{let T=y-s;if(T<=0)return u[0]+(y-s)*0;if(T>=h-1)return u[h-1];let N=T|0,v=T-N;return u[N]*(1-v)+u[N+1]*v},_=t.width/2,m=(y,T)=>{let N=y-a(T),v=Math.abs(N),A=g(T)+.0016*N*N;if(A+=.12*Math.sin(T*.19+N*.05)*Ve(T/30),v>_-2){let q=v-_+2,F=Math.min(q,45);A+=.018*F*F+Math.max(0,q-45)*.55,A+=Ve(q/12)*(1.3*Math.sin(y*.083+T*.041)*Math.sin(T*.067-y*.03)+.6*Math.sin(y*.21+T*.17))}return A},p=[],b=e()<.5?-1:1,x=i==="sl"?22:34,S=0;for(;x<n-22;){let y=a(x)+b*t.offset*(.75+.35*e()),T=_-t.gateW/2-2.2;y=Math.max(a(x)-T,Math.min(a(x)+T,y)),p.push({z:x,x:y,w:t.gateW,color:S%2?"blue":"red",side:b}),b=-b,S++,x+=t.spacing*(.86+.3*e())}if(i==="sl")for(let y=6;y<p.length-4;y+=9){let T=p[y],N=p[y+1];N.x=T.x,N.z=T.z+5.5,N.side=T.side,N.hair=T.hair=!0}let R=[Math.round(n*.33),Math.round(n*.66)],C=t.jumps.map(y=>y*n);return{id:i,P:t,len:n,z0:s,z1:r,half:_,cx:a,H:m,profile:g,gates:p,splits:R,jumps:C,pitchAt:c}}function Nh(i,t,e){return[(i.H(t+.3,e)-i.H(t-.3,e))/(2*.3),(i.H(t,e+.3)-i.H(t,e-.3))/(2*.3)]}var Jr=9.81;function al(i){return{x:i.cx(-6),z:-6,y:i.H(i.cx(-6),-6),vy:0,s:0,th:0,air:!1,airT:0,lastAir:0,tuck:0,lean:0,steer:0,carve:0,crashT:0,t:0,started:!1,finished:!1,finishT:0,gate:0,missed:0,penalty:0,split:0,splitT:[],gateHits:0,outT:0,stopped:!1,jumpLen:0}}function ol(i,t,e,n,s={}){let r=[],o=t.P,a=s.assist||0;if(!i.started)return r;i.finished||(i.t+=n);let l=Math.max(-1,Math.min(1,e.steer||0)),c=!!e.tuck&&i.crashT<=0;i.finished&&(l=0,c=!1),i.steer+=(l-i.steer)*Math.min(1,n*14),i.tuck+=((c?1:0)-i.tuck)*Math.min(1,n*7);let[h,u]=Nh(t,i.x,i.z);if(i.crashT>0)return i.crashT-=n,i.s=Math.max(0,i.s-(6+i.s*.9)*n),i.x+=Math.sin(i.th)*i.s*n,i.z+=Math.cos(i.th)*i.s*n,i.y=t.H(i.x,i.z),i.vy=0,i.th*=1-Math.min(1,n*2),i.crashT<=0&&(i.crashT=0,i.s=Math.max(i.s,6),i.th=0,r.push("up")),Oh(i,t,r),Fh(i,t,r),r;let d=Math.sin(i.th),f=Math.cos(i.th);if(i.air){i.airT+=n,i.vy-=Jr*n,i.s=Math.max(0,i.s-(.0026-8e-4*i.tuck)*i.s*i.s*n),i.th+=i.steer*.1*n,i.x+=Math.sin(i.th)*i.s*n,i.z+=Math.cos(i.th)*i.s*n,i.y+=i.vy*n,i.lean*=1-Math.min(1,n*3);let g=t.H(i.x,i.z);if(i.y<=g){let _=h*Math.sin(i.th)+u*Math.cos(i.th),m=Math.atan2(i.vy,i.s),p=Math.atan(_),b=Math.abs(m-p);i.jumpLen=Math.hypot(i.x-i.takeX,i.z-i.takeZ),i.air=!1,i.y=g,i.lastAir=i.airT,i.vy=i.s*_,Math.abs(i.th)>1.05||b>.62?Bh(i,r):b>.32||Math.abs(i.steer)>.85?(i.s*=.86,r.push("rough")):(i.s*=.985,r.push("land"))}}else{let g=h*d+u*f,_=-Jr*g/Math.sqrt(1+g*g),m=1/Math.sqrt(1+h*h+u*u);_-=.03*Jr*m;let p=.0041-.0019*i.tuck;_-=p*i.s*i.s;let b=o.R*(1+i.tuck*1.1)*(1+Math.max(0,i.s-12)/45),x=i.steer*Math.min(3.2,(i.s+2)/b);x+=-.12*i.th*(1-Math.abs(i.steer));let S=Math.abs(i.steer);_-=(S*S*1.6+S*.3)*(.35+i.s/16)*(1-a*.35),i.th+=x*n;let R=1.5;Math.abs(i.th)>R&&(i.th=Math.sign(i.th)*R,_-=4),i.carve=S*Math.min(1,i.s/14),i.s=Math.max(0,i.s+_*n),i.finished&&(i.s=Math.max(0,i.s-(5+i.s*.35)*n));let C=i.x+Math.sin(i.th)*i.s*n,y=i.z+Math.cos(i.th)*i.s*n,T=t.H(C,y),N=(T-i.y)/n;i.s>8&&N<i.vy-Jr*n*1.08&&i.t>.5?(i.air=!0,i.airT=0,i.takeX=i.x,i.takeZ=i.z,i.vy=i.vy,r.push("takeoff"),i.x=C,i.z=y,i.y+=i.vy*n):(i.x=C,i.z=y,i.y=T,i.vy=N),i.lean+=(i.steer*Math.min(1,i.s/10)-i.lean)*Math.min(1,n*9)}return Oh(i,t,r),Fh(i,t,r),r}function Bh(i,t){i.crashT=2,i.s*=.7,t.push("crash")}function Oh(i,t,e){let n=t.cx(i.z),s=i.x-n,r=t.half-.6;Math.abs(s)>r?(i.x=n+Math.sign(s)*r,i.outT<=0&&(e.push("net"),i.s*=i.s>26?.55:.68,i.th=-Math.sign(s)*.25,i.s>24&&i.crashT<=0&&!i.finished&&Bh(i,e)),i.outT=.4):i.outT-=1/60}function Fh(i,t,e){if(i.finished)!i.stopped&&i.s<.3&&(i.stopped=!0,e.push("stopped"));else{for(;i.gate<t.gates.length&&i.z>=t.gates[i.gate].z;){let n=t.gates[i.gate],s=Math.abs(i.x-n.x);s<=n.w/2+.3?(e.push("gate"),s>n.w/2-.9&&(e.push("pole"),i.gateHits++)):(e.push("miss"),i.missed++,i.penalty+=3),i.lastGate=i.gate,i.gate++}for(;i.split<t.splits.length&&i.z>=t.splits[i.split];)i.splitT.push(i.t+i.penalty),i.split++,e.push("split");i.z>=t.len&&(i.finished=!0,i.finishT=i.t+i.penalty,e.push("finish"))}}function Ig(i){if(i._line)return i._line;let t=[[i.cx(-6),-6]];for(let n of i.gates)t.push([n.x-n.side*(n.w/2-Math.min(n.w*.42,3.2)),n.z]);let e=i.gates.length?i.gates[i.gates.length-1].z:0;for(let n=e+18;n<i.len+80;n+=14)t.push([i.cx(n),n]);return i._line=t}function Lg(i,t,e=1){let n=Ig(t),s=0;for(;s<n.length-2&&n[s+1][1]<=i.z;)s++;let r=3.5+i.s*.33,o=i.x,a=i.z,l=n[n.length-1][0],c=n[n.length-1][1];o=n[s][0]+(n[s+1][0]-n[s][0])*Math.max(0,Math.min(1,(i.z-n[s][1])/Math.max(.01,n[s+1][1]-n[s][1]))),a=i.z;for(let b=s+1;b<n.length;b++){let x=Math.hypot(n[b][0]-o,n[b][1]-a);if(x>=r){let S=r/x;l=o+(n[b][0]-o)*S,c=a+(n[b][1]-a)*S;break}r-=x,o=n[b][0],a=n[b][1]}let u=l-i.x,d=Math.max(.5,c-i.z),f=Math.hypot(u,d),g=Math.atan2(u,d)-i.th,_=t.P.R*(1+i.tuck*1.1)*(1+Math.max(0,i.s-12)/45),m=2*Math.sin(g)/f,p=Math.max(-1,Math.min(1,m*_*(i.s/(i.s+2))*1.1*e));return{steer:p,tuck:Math.abs(p)<.2&&i.s>9}}function zh(i,t={}){let e=al(i);e.started=!0,e.s=3;let n=1/60,s=[],r=0;for(;!e.finished&&r<14400;){let o=Lg(e,i,t.skill||1);ol(e,i,o,n,t),t.record&&r%6===0&&s.push([e.x,e.y,e.z,e.th]),r++}return{time:e.finished?e.finishT:1/0,R:e,rec:s}}var $n=9.81,nn=Math.PI/180;function Yn(i){return i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)}function jr(i,t,e,n,s){let o=Math.ceil((e-t)/.5)+1,a=new Float32Array(o);a[0]=0;for(let h=1;h<o;h++)a[h]=a[h-1]-Math.tan(i(t+(h-.5)*.5))*.5;let l=h=>{let u=(h-t)/.5;if(u<=0)return a[0]-(t-h)*-Math.tan(i(t));if(u>=o-1)return a[o-1]-(h-e)*Math.tan(i(e));let d=u|0,f=u-d;return a[d]*(1-f)+a[d+1]*f},c=s-l(n);return h=>l(h)+c}var ll={K:120,HS:140,tableDeg:11};function kh(){let i=l=>(35-24*Yn((l+34)/26))*nn,t=jr(i,-110,0,0,0),e=l=>{let c=7+28*Yn(l/34);return c*=1-Yn((l-118)/62),Math.max(0,c)*nn},n=jr(e,0,320,0,-3.2),s=new Float32Array(641),r=0;for(let l=1;l<=640;l++){let c=(l-1)*.5,h=l*.5;r+=Math.hypot(.5,n(h)-n(c)),s[l]=r}let o=l=>{if(l<=0)return 0;let c=Math.min(639.99,l*2),h=c|0,u=c-h;return s[h]*(1-u)+s[h+1]*u};return{inrun:t,land:n,inPitch:i,landPitch:e,dist:o,zAtDist:l=>{let c=0,h=320;for(let u=0;u<40;u++){let d=(c+h)/2;o(d)<l?c=d:h=d}return c},start:-78,K:ll.K,HS:ll.HS}}function Hh(i,t=1){return{phase:"gate",z:i.start,y:i.inrun(i.start),v:0,vz:0,vy:0,t:0,flightT:0,bal:0,balV:0,form:.3,height:0,tapE:null,landTap:null,wobble:0,tele:!1,fell:!1,dist:0,gust:0,gustT:0,r:he(t),done:!1,pitch:0}}function Gh(i,t,e,n,s={}){let r=[];if(i.t+=n,i.phase==="gate")return r;if(i.phase==="inrun"){let o=t.inPitch(i.z);if(i.v+=($n*Math.sin(o)-.03*$n*Math.cos(o)-.0012*i.v*i.v)*n,i.z+=i.v*Math.cos(o)*n,i.y=t.inrun(i.z),i.pitch=o,e.tap&&i.tapE==null&&i.z>-14&&(i.tapE=-i.z),i.z>=0){i.phase="flight",i.flightT=0;let a=-ll.tableDeg*nn;i.vz=i.v*Math.cos(a),i.vy=i.v*Math.sin(a);let l=0;i.tapE!=null?l=Math.max(0,1-Math.abs(i.tapE-.6)/4.2):r.push("late"),i.quality=l,i.vy+=3.1*l,i.vz+=.3*l,i.bal=(i.r()-.5)*.3*(1.2-l),r.push("takeoff")}return r}if(i.phase==="flight"){i.flightT+=n,i.gustT-=n,i.gustT<=0&&(i.gustT=.6+i.r()*1,i.gust=(i.r()-.5)*1.6*(s.wind||1));let o=2.8*i.bal+1.9*i.gust-(e.steer||0)*4.2*(s.sens||1)-i.balV*1.1;i.balV+=o*n,i.bal+=i.balV*n,i.bal=Math.max(-1.6,Math.min(1.6,i.bal)),Math.abs(i.bal)>1&&i.wobble===0&&r.push("wobble"),Math.abs(i.bal)>1&&(i.wobble+=n);let a=Yn(i.flightT/.55);i.form=(.35+.65*a)*Math.max(.25,1-.5*i.bal*i.bal);let l=Math.hypot(i.vz,i.vy),c=.0027*i.form,h=55e-5+5e-4*(1-i.form);i.vz+=(-h*l*i.vz-c*l*i.vy)*n,i.vy+=(-$n-h*l*i.vy+c*l*i.vz)*n,i.z+=i.vz*n,i.y+=i.vy*n,i.pitch=Math.atan2(-i.vy,i.vz),e.tap&&i.landTap==null&&i.flightT>.8&&(i.landTap=i.flightT);let u=t.land(i.z);if(i.height=i.y-u,i.y<=u){i.y=u,i.dist=t.dist(i.z);let d=i.landTap==null?99:i.flightT-i.landTap;i.tele=d>=0&&d<.75,i.early=i.landTap!=null&&!i.tele,i.fell=Math.abs(i.bal)>1.25||i.dist>t.HS+6&&!i.tele,i.phase="outrun",i.v=Math.hypot(i.vz,i.vy)*.82,r.push(i.fell?"fall":"land"),i.tele&&!i.fell&&r.push("tele")}return r}if(i.phase==="outrun"){let o=t.landPitch(i.z);i.v=Math.max(0,i.v+($n*Math.sin(o)-(i.fell?4:.6)-.002*i.v*i.v-(i.z>190?4.5:0))*n),i.z+=i.v*Math.cos(o)*n,i.y=t.land(i.z),i.pitch=o,i.v<.5&&!i.done&&(i.done=!0,r.push("stop"))}return r}function Vh(i,t){let e=he(Math.round(i.dist*100)+7),n=[];for(let o=0;o<3;o++){let a=18.5+(e()-.5)*.8;i.tele?a+=1:a-=i.early?1:1.8,a-=Math.min(3.5,i.wobble*2.2),i.quality<.3&&(a-=.5),i.fell&&(a=7+e()*2),n.push(Math.max(0,Math.min(20,Math.round(a*2)/2)))}let s=n.reduce((o,a)=>o+a,0),r=60+(i.dist-t.K)*1.8;return{marks:n,style:s,dpts:r,total:Math.max(0,r+s)}}function Wh(){let i=s=>s<-38?27*nn:s<-16?27*nn*(1-Yn((s+38)/22)):-32*nn*Yn((s+16)/16),t=jr(i,-95,0,0,0),e=s=>{if(s<0)return 0;let r=30*Yn((s-6)/12);return r*=1-Yn((s-46)/34),r*nn},n=jr(e,0,200,0,-2.5);return{inrun:t,land:n,inPitch:i,landPitch:e,start:-70}}function Xh(i=1){return{phase:"gate",z:-70,y:0,v:0,vz:0,vy:0,t:0,flightT:0,spin:0,flip:0,grabT:0,grab:!1,pop:null,done:!1,result:null,pitch:0,height:0,r:he(i),spinDir:0}}function qh(i,t,e,n){let s=[];if(i.t+=n,i.phase==="gate")return s;if(i.phase==="inrun"){let r=t.inPitch(i.z);if(i.v+=($n*Math.sin(r)-.03*$n*Math.cos(r)-.0015*i.v*i.v)*n,i.v=Math.max(i.v,4),i.z+=i.v*Math.cos(r)*n,i.y=t.inrun(i.z),i.pitch=r,e.tap&&i.pop==null&&i.z>-9&&(i.pop=-i.z),i.z>=0){i.phase="air",i.flightT=0;let o=32*nn,a=i.pop==null?0:Math.max(0,1-Math.abs(i.pop-.5)/3.5);i.popQ=a,i.vz=i.v*Math.cos(o),i.vy=i.v*Math.sin(o)+1.6*a,s.push("takeoff")}return s}if(i.phase==="air"){i.flightT+=n;let r=e.steer||0;if(Math.abs(r)>.25)i.spin+=Math.sign(r)*Math.min(1,Math.abs(r)*1.3)*560*nn*n,i.spinDir||(i.spinDir=Math.sign(r));else{let a=Math.round(i.spin/Math.PI)*Math.PI;i.spin+=(a-i.spin)*Math.min(1,n*5)}if(e.flip)i.flip+=430*nn*n;else{let a=Math.round(i.flip/(2*Math.PI))*2*Math.PI;Math.abs(a-i.flip)<.7?i.flip+=(a-i.flip)*Math.min(1,n*4):i.flip+=160*nn*n*Math.sign(a-i.flip)}i.grab=!!e.grab&&i.flightT>.25,i.grab&&(i.grabT+=n),i.vy-=$n*n,i.vz-=8e-4*i.vz*i.vz*n,i.z+=i.vz*n,i.y+=i.vy*n,i.pitch=Math.atan2(-i.vy,i.vz);let o=i.z<0?t.inrun(i.z):t.land(i.z);return i.height=i.y-o,i.y<=o&&i.flightT>.2&&(i.y=o,i.phase="ride",i.result=Dg(i,t),i.v=i.result.crash?Math.hypot(i.vz,i.vy)*.4:Math.hypot(i.vz,i.vy)*.8,s.push(i.result.crash?"crash":"land")),s}if(i.phase==="ride"){let r=t.landPitch(i.z);i.v=Math.max(0,i.v+($n*Math.sin(r)-(i.result.crash?5:.8)-.002*i.v*i.v-(i.z>80?5:0))*n),i.z+=i.v*Math.cos(r)*n,i.y=t.land(i.z),i.pitch=r,i.v<.5&&!i.done&&(i.done=!0,s.push("stop"))}return s}var Ug=["","180","360","540","720","900","1080","1260","1440"];function cl(i,t){let e=Ug[Math.min(8,i)]||String(i*180),n=t===0||t===1?"":t===2?"Double ":t===3?"Triple ":t+"x ";return t>0&&i>=2?`${n}Cork ${e}`:t>0?`${n}Back Flip${i?" "+e:""}`:i>0?e:"Straight Air"}function Dg(i,t){let e=Math.abs(i.spin),n=Math.abs(i.flip),s=Math.round(e/Math.PI),r=Math.round(n/(2*Math.PI)),o=Math.abs(e-s*Math.PI),a=Math.abs(n-r*2*Math.PI),l=i.z<9,c=i.z>62,h=o>.75||a>.95,u=cl(s,r)+(i.grabT>.3?" with a grab":""),d=s%2===1,f=i.r,g=Math.min(46,s*5+r*12+(r&&s>=2?5:0)),_=Math.min(10,i.grabT*6),m=15*(1-o/.75*.6-a/.95*.4);l&&(m-=7),c&&(m-=4),m=Math.max(0,m);let p=h?8+g*.25+f()*6:30+g+_+m;p=Math.min(99,Math.round(p*10)/10);let b=[0,0,0].map(()=>Math.max(0,Math.min(100,Math.round((p+(f()-.5)*3)*10)/10)));return{crash:h,name:u,halfSpins:s,flips:r,grabT:i.grabT,switchLand:d,knuckle:l,flat:c,total:Math.round(b.reduce((x,S)=>x+S,0)/3*10)/10,judges:b,spinErr:o,flipErr:a}}function dn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function gi(i,t=!0){let e=new wn(i);return t&&(e.wrapS=e.wrapT=zn),e.anisotropy=4,e.colorSpace=Fe,e.needsUpdate=!0,e}function $h(){let t=dn(256,256),e=t.getContext("2d"),n=he(11);e.fillStyle="#f4f8ff",e.fillRect(0,0,256,256);for(let s=0;s<256;s+=4)e.fillStyle=`rgba(140,162,204,${.11+n()*.06})`,e.fillRect(0,s,256,1.4);for(let s=0;s<90;s++){let r=n()*256,o=n()*256,a=6+n()*30,l=e.createRadialGradient(r,o,0,r,o,a),c=.05+n()*.06,h=n()<.5;l.addColorStop(0,h?`rgba(170,190,230,${c})`:`rgba(255,255,255,${c*1.5})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2);for(let[u,d]of[[256,0],[-256,0],[0,256],[0,-256]])e.save(),e.translate(u,d),e.fillStyle=l,e.fillRect(r-a,o-a,a*2,a*2),e.restore()}return gi(t)}function Yh(){let t=dn(256,256),e=t.getContext("2d"),n=he(23),s=e.createImageData(256,256),r=s.data,o=new Float32Array(256*256);for(let l=0;l<6;l++){let c=4<<l,h=1/(l+1.2),u=[];for(let d=0;d<c*c;d++)u.push(n());for(let d=0;d<256;d++)for(let f=0;f<256;f++){let g=f/256*c,_=d/256*c,m=g|0,p=_|0,b=g-m,x=_-p,S=u[p%c*c+m%c],R=u[p%c*c+(m+1)%c],C=u[(p+1)%c*c+m%c],y=u[(p+1)%c*c+(m+1)%c],T=b*b*(3-2*b),N=x*x*(3-2*x);o[d*256+f]+=h*((S*(1-T)+R*T)*(1-N)+(C*(1-T)+y*T)*N)}}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=(m,p)=>o[(p+256)%256*256+(m+256)%256],u=(h(c-1,l)-h(c+1,l))*2.2,d=(h(c,l-1)-h(c,l+1))*2.2;n()<.012&&(u+=(n()-.5)*1.8,d+=(n()-.5)*1.8);let f=1,g=Math.hypot(u,d,f),_=(l*256+c)*4;r[_]=(u/g*.5+.5)*255,r[_+1]=(d/g*.5+.5)*255,r[_+2]=(f/g*.5+.5)*255,r[_+3]=255}e.putImageData(s,0,0);let a=new wn(t);return a.wrapS=a.wrapT=zn,a.anisotropy=4,a.needsUpdate=!0,a}function Zh(){let e=dn(128,64),n=e.getContext("2d");n.clearRect(0,0,128,64),n.strokeStyle="rgba(255,110,20,0.95)",n.lineWidth=2.2;for(let s=-64;s<192;s+=10)n.beginPath(),n.moveTo(s,0),n.lineTo(s+64,64),n.stroke(),n.beginPath(),n.moveTo(s+64,0),n.lineTo(s,64),n.stroke();return n.fillStyle="#ff6a10",n.fillRect(0,0,128,5),n.fillRect(0,60,128,4),gi(e)}function Qi(i,t="#11131a",e="#ffffff",n="#f3b521"){let o=dn(1024,128),a=o.getContext("2d");a.fillStyle=t,a.fillRect(0,0,1024,128),a.fillStyle=n,a.fillRect(0,0,1024,10),a.fillRect(0,118,1024,10),a.font="900 70px Arial, sans-serif",a.textBaseline="middle",a.textAlign="center";let l=i.length;for(let c=0;c<l;c++)a.fillStyle=c%2?n:e,a.fillText(i[c],1024*(c+.5)/l,128/2+3);return gi(o)}function ts(i,t=512,e=128,n="#1a2240",s="#ffffff",r=72){let o=dn(t,e),a=o.getContext("2d");return a.fillStyle=n,a.fillRect(0,0,t,e),a.fillStyle=s,a.font=`900 ${r}px Arial, sans-serif`,a.textAlign="center",a.textBaseline="middle",a.fillText(i,t/2,e/2+4),gi(o,!1)}function Qr(){let t=dn(256,256),e=t.getContext("2d");e.fillStyle="#0f2456",e.fillRect(0,0,256,256),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(40,190),e.lineTo(40,90),e.lineTo(88,140),e.lineTo(128,64),e.lineTo(168,140),e.lineTo(216,90),e.lineTo(216,190),e.closePath(),e.fill(),e.fillStyle="#7fd3ff";for(let n of[40,128,216])e.beginPath(),e.arc(n,n===128?58:84,13,0,7),e.fill();return e.fillStyle="#f3b521",e.fillRect(40,200,176,18),gi(t,!1)}function ta(){let t=dn(64,64),e=t.getContext("2d"),n=e.createRadialGradient(64/2,64/2,0,64/2,64/2,64/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.75)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new wn(t);return s.needsUpdate=!0,s}function Kh(){let t=dn(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.15,"rgba(255,248,220,0.8)"),n.addColorStop(.5,"rgba(255,230,180,0.15)"),n.addColorStop(1,"rgba(255,230,180,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let s=new wn(t);return s.needsUpdate=!0,s}function Jh(i,t="#c8102e"){let e=dn(128,64),n=e.getContext("2d");return n.clearRect(0,0,128,64),n.fillStyle=t,n.font="900 52px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),64,34),gi(e,!1)}function jh(){let t=dn(128,128),e=t.getContext("2d"),n=he(31);e.fillStyle="#000",e.fillRect(0,0,128,128);for(let s=0;s<60;s++){let r=n()*Math.PI*2,o=Math.pow(n(),1.6)*44,a=64+Math.cos(r)*o,l=64+Math.sin(r)*o,c=4+n()*16*(1-o/60),h=e.createRadialGradient(a,l,0,a,l,c);h.addColorStop(0,`rgba(255,255,255,${.35+n()*.4})`),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(a-c,l-c,c*2,c*2)}return gi(t,!1)}var ea={low:{px:1,shadow:0,trees:.45,crowd:.5,spray:.5,aa:!1},medium:{px:1.5,shadow:1024,trees:.8,crowd:.8,spray:.8,aa:!0},high:{px:2,shadow:2048,trees:1,crowd:1,spray:1,aa:!0}},hl={morning:{elev:13,az:-40,top:"#4f8fe0",hor:"#ffd6b5",sun:"#ffe2c0",sunI:2.7,hemiS:"#bcd2ff",hemiG:"#8a93ad",hemiI:.95,exp:1,snowTint:"#ffffff"},midday:{elev:40,az:-25,top:"#2a6ad6",hor:"#c4e2ff",sun:"#fffaf0",sunI:3,hemiS:"#cfe0ff",hemiG:"#8f9ab4",hemiI:.82,exp:.93,snowTint:"#ffffff"},golden:{elev:6,az:35,top:"#3b5fb0",hor:"#ffae6b",sun:"#ffb36b",sunI:2.6,hemiS:"#b6c2ff",hemiG:"#9c8a96",hemiI:.8,exp:1.05,snowTint:"#fff4ea"},night:{elev:60,az:10,top:"#040817",hor:"#1d2c52",sun:"#dfe8ff",sunI:1.5,hemiS:"#4a5f9a",hemiG:"#1c2236",hemiI:.55,exp:1.25,snowTint:"#e8f0ff",night:!0}},Ng="varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",Og=`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; uniform float grey;
varying vec3 vDir;
float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
void main(){
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.2, 1.0);
  vec3 col = mix(hor, top, pow(max(h, 0.0), 0.55));
  col = mix(col, hor * 0.92, smoothstep(0.0, -0.2, d.y));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  col += sunCol * (pow(s, 900.0) * 6.0 + pow(s, 30.0) * 0.35 + pow(s, 4.0) * 0.12) * (1.0 - night) * (1.0 - grey * 0.8);
  if (night > 0.5) {
    vec3 q = floor(d * 380.0);
    float st = step(0.9975, hash(q)) * smoothstep(0.02, 0.3, d.y);
    col += vec3(st) * (0.6 + 0.4 * hash(q + 3.0));
  }
  vec3 g = vec3(dot(col, vec3(0.3, 0.55, 0.15)));
  col = mix(col, g * vec3(0.92, 0.95, 1.0) + 0.06, grey);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,na=class{constructor(t,e){this.canvas=t,this.q=ea[e.quality]||ea.medium;let n;try{n=new Yi({canvas:t,antialias:this.q.aa,powerPreference:"high-performance"})}catch{n=new Yi({canvas:t,antialias:!1})}if(this.renderer=n,n.toneMapping=Jo,n.toneMappingExposure=1,n.shadowMap.enabled=this.q.shadow>0,n.shadowMap.type=Zo,this.scene=new Or,this.camera=new De(40,1,.5,6e3),this.scene.add(this.camera),this.skyU={top:{value:new yt},hor:{value:new yt},sunDir:{value:new I(0,1,0)},sunCol:{value:new yt},night:{value:0},grey:{value:0}},this.sky=new rt(new un(4e3,32,16),new Ne({uniforms:this.skyU,vertexShader:Ng,fragmentShader:Og,side:Se,depthWrite:!1,fog:!1})),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.sun=new qr(16777215,3),this.sun.castShadow=this.q.shadow>0,this.sun.castShadow){this.sun.shadow.mapSize.set(this.q.shadow,this.q.shadow);let s=this.sun.shadow.camera;s.left=-45,s.right=45,s.top=45,s.bottom=-45,s.near=1,s.far=400,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04}this.scene.add(this.sun),this.scene.add(this.sun.target),this.hemi=new Xr(16777215,8947848,1),this.scene.add(this.hemi),this.scene.fog=new Nr(16777215,200,1500),this.sunDir=new I,this.mountains=this.makeMountains(),this.scene.add(this.mountains),this.flakes=null,this.weather="clear",this.look=hl.midday,this.shake=0,this.w=1,this.h=1}setQuality(t){this.q=ea[t.quality]||ea.medium,this.resize(this.w,this.h)}resize(t,e){this.w=t,this.h=e;let n=Math.min(this.q.px,typeof window<"u"&&window.devicePixelRatio||1);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}setLook(t,e){let n=this.look=hl[t]||hl.midday;this.time=t,this.weather=e;let s=e==="snow",r=n.elev*Math.PI/180,o=n.az*Math.PI/180;this.sunDir.set(Math.sin(o)*Math.cos(r),Math.sin(r),Math.cos(o)*Math.cos(r)*.6+.4).normalize(),this.skyU.top.value.set(n.top),this.skyU.hor.value.set(n.hor),this.skyU.sunDir.value.copy(this.sunDir),this.skyU.sunCol.value.set(n.sun),this.skyU.night.value=n.night?1:0,this.skyU.grey.value=s?n.night?.35:.72:0,this.sun.color.set(n.sun),this.sun.intensity=n.sunI*(s?.42:1),this.hemi.color.set(n.hemiS),this.hemi.groundColor.set(n.hemiG),this.hemi.intensity=n.hemiI*(s?1.25:1);let a=new yt(n.hor);if(s){let l=a.r*.3+a.g*.55+a.b*.15;a.setRGB(l*.9+.08,l*.93+.08,l+.08)}n.night&&a.multiplyScalar(s?1.4:1),this.scene.fog.color.copy(a),this.scene.fog.near=s?40:n.night?120:220,this.scene.fog.far=s?380:n.night?900:1700,this.renderer.toneMappingExposure=n.exp,this.mountains.material.uniforms.haze.value.copy(a),this.mountains.material.uniforms.hazeAmt.value=s?.92:n.night?.55:.35,this.mountains.material.uniforms.light.value=n.night?.35:t==="golden"?.85:1,this.mountains.material.uniforms.tint.value.set(n.sun),this.renderer.setClearColor(a),this.flakes&&(this.scene.remove(this.flakes),this.flakes.geometry.dispose(),this.flakes=null),s&&(this.flakes=this.makeFlakes())}makeMountains(){let t=he(77),e=220,n=[],s=[],r=[],o=[{R:2300,h:700,j:0},{R:3100,h:1100,j:.5}],a=0;for(let u of o){let d=[],f=.5;for(let g=0;g<=e;g++)f+=(t()-.5)*.35,f=Math.max(.12,Math.min(1,f)),d.push(f);for(let g=0;g<8;g++){let _=t()*e|0,m=5+t()*14,p=.4+t()*.6;for(let b=0;b<=e;b++){let x=Math.min(Math.abs(b-_),e-Math.abs(b-_));d[b]=Math.max(d[b],p*Math.max(0,1-x/m)+t()*.05)}}d[e]=d[0];for(let g=0;g<=e;g++){let _=g/e*Math.PI*2+u.j,m=Math.sin(_)*u.R,p=Math.cos(_)*u.R,b=d[g]*u.h+80;if(n.push(m,-260,p,m,b,p),s.push(.2,.24,.28,1,1,1),g<e){let x=a+g*2;r.push(x,x+2,x+1,x+1,x+2,x+3)}}a+=(e+1)*2}let l=new Kt;l.setAttribute("position",new Ht(n,3)),l.setIndex(r);let c=new Ne({uniforms:{haze:{value:new yt},hazeAmt:{value:.4},light:{value:1},tint:{value:new yt(1,1,1)}},vertexShader:"varying float vH; varying vec3 vW; void main(){ vH = position.y; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 haze; uniform float hazeAmt; uniform float light; uniform vec3 tint; varying float vH; varying vec3 vW;
        float n(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        void main(){
          float stripe = sin(vW.x * 0.02 + vW.z * 0.013 + vH * 0.03) * 0.5 + 0.5;
          float snowLine = 300.0 + stripe * 140.0 + (n(floor(vW.xz * 0.02)) - 0.5) * 60.0;
          vec3 rock = mix(vec3(0.33, 0.36, 0.42), vec3(0.45, 0.48, 0.54), stripe);
          vec3 trees = vec3(0.16, 0.24, 0.22);
          vec3 c = vH < 140.0 ? mix(trees, rock, smoothstep(40.0, 140.0, vH)) : rock;
          c = mix(c, vec3(0.94, 0.96, 1.0) * mix(vec3(1.0), tint, 0.35), smoothstep(snowLine - 30.0, snowLine + 30.0, vH));
          c *= light;
          float hz = hazeAmt + (1.0 - hazeAmt) * smoothstep(500.0, -200.0, vH) * 0.6;
          c = mix(c, haze, clamp(hz, 0.0, 1.0));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,fog:!1,depthWrite:!1}),h=new rt(l,c);return h.renderOrder=-9,h.frustumCulled=!1,h}makeFlakes(){let t=Math.round(2600*(this.q.spray+.2)),e=new Float32Array(t*3),n=he(31);for(let a=0;a<t;a++)e[a*3]=(n()-.5)*120,e[a*3+1]=n()*60,e[a*3+2]=(n()-.5)*120;let s=new Kt;s.setAttribute("position",new Zt(e,3));let r=new Ss({size:.28,map:ta(),transparent:!0,depthWrite:!1,opacity:.9,color:16777215,sizeAttenuation:!0,fog:!0}),o=new Zi(s,r);return o.frustumCulled=!1,this.scene.add(o),o}follow(t,e){let n=this.camera.position;if(this.sky.position.copy(n),this.mountains.position.set(n.x,0,n.z),this.mountains.position.y=t.y-200,this.sun.target.position.copy(t),this.sun.position.copy(t).addScaledVector(this.sunDir,160),this.sun.target.updateMatrixWorld(),this.flakes){let s=this.flakes.geometry.attributes.position,r=s.array;for(let o=0;o<r.length;o+=3){r[o+1]-=e*(2.2+o%7*.25),r[o]+=e*Math.sin(o+r[o+1]*.1)*.6;let a=r[o]-n.x,l=r[o+1]-n.y,c=r[o+2]-n.z;a>60?r[o]-=120:a<-60&&(r[o]+=120),c>60?r[o+2]-=120:c<-60&&(r[o+2]+=120),l<-30?r[o+1]+=60:l>30&&(r[o+1]-=60)}s.needsUpdate=!0}}render(){this.renderer.render(this.scene,this.camera)}};var Zn=.47;function Kn(i,t=.55,e=0){return new Gt({color:i,roughness:t,metalness:e})}var Cs=class{constructor(t={c1:"#f3b521",c2:"#15171d"},e={}){this.root=new $t,this.body=new $t,this.root.add(this.body),this.spinG=new $t,this.body.add(this.spinG);let n=Kn(t.c1,.42),s=Kn(t.c2,.45),r=Kn("#1b1d22",.6),o=Kn("#e9b48f",.7),a=Kn(e.skiColor||"#e8e8ee",.3,.1),l=Kn(t.c1,.3,.1),c=Kn(t.c1,.22,.2),h=new Gt({color:"#ff8a1e",roughness:.08,metalness:.9,emissive:"#331100"}),u=Kn("#cfd3da",.25,.8);this.mats={c1:n,c2:s,helm:c,skiTop:l};let d=S=>(S.castShadow=!0,S.receiveShadow=!1,S);this.skis=[];for(let S of[-.13,.13]){let R=new $t;R.position.set(S,.02,0);let C=d(new rt(new Jt(.085,.025,1.8),a));C.position.z=.05,R.add(C);let y=new rt(new Jt(.07,.006,1.5),l);y.position.set(0,.015,.05),R.add(y);let T=d(new rt(new Jt(.085,.025,.22),a));T.position.set(0,.05,1.02),T.rotation.x=-.45,R.add(T);let N=d(new rt(new Jt(.13,.2,.3),r));N.position.set(0,.11,0),R.add(N),this.spinG.add(R),this.skis.push(R)}this.legs=[],this.pelvis=new $t,this.spinG.add(this.pelvis);let f=d(new rt(new Jt(.34,.2,.24),s));this.pelvis.add(f);for(let S of[-.12,.12]){let R=new $t;R.position.set(S,-.02,0),this.pelvis.add(R);let C=d(new rt(new Ye(.085,Zn-.1,4,8),n));C.position.y=-Zn/2,R.add(C);let y=new rt(new Ye(.088,Zn-.25,4,8),s);y.position.set(S>0?.02:-.02,-Zn/2,0),y.scale.set(.5,1,1.02),R.add(y);let T=new $t;T.position.y=-Zn,R.add(T);let N=d(new rt(new Ye(.075,Zn-.1,4,8),n));N.position.y=-Zn/2,T.add(N),this.legs.push({hip:R,knee:T})}this.torso=new $t,this.torso.position.y=.08,this.pelvis.add(this.torso);let g=d(new rt(new Ye(.17,.3,4,10),n));g.position.y=.3,g.scale.set(1.15,1,.82),this.torso.add(g);let _=new rt(new Ye(.172,.08,4,10),s);_.position.y=.33,_.scale.set(1.16,1,.84),this.torso.add(_),this.bib=new rt(new ee(.26,.2),new Gt({color:"#ffffff",roughness:.8})),this.bib.position.set(0,.32,.145),this.torso.add(this.bib),this.bibBack=this.bib.clone(),this.bibBack.position.z=-.145,this.bibBack.rotation.y=Math.PI,this.torso.add(this.bibBack),this.head=new $t,this.head.position.y=.66,this.torso.add(this.head);let m=new rt(new un(.11,12,10),o);m.position.set(0,-.02,.02),this.head.add(m);let p=d(new rt(new un(.135,16,12,0,Math.PI*2,0,Math.PI*.62),c));p.position.y=0,this.head.add(p);let b=new rt(new Jt(.21,.07,.06),h);b.position.set(0,0,.11),this.head.add(b);let x=new rt(new Vr(.128,.018,4,18),r);x.rotation.x=Math.PI/2,x.position.y=0,this.head.add(x),this.arms=[];for(let S of[-1,1]){let R=new $t;R.position.set(S*.24,.5,0),this.torso.add(R);let C=d(new rt(new Ye(.06,.24,4,8),n));C.position.y=-.15,R.add(C);let y=new $t;y.position.y=-.3,R.add(y);let T=d(new rt(new Ye(.055,.22,4,8),s));T.position.y=-.13,y.add(T);let N=new rt(new un(.06,8,6),r);N.position.y=-.28,y.add(N);let v=new $t;v.position.y=-.28,y.add(v);let A=d(new rt(new Ge(.012,.009,1.2,5),u));A.position.y=-.55,v.add(A);let q=new rt(new Ge(.045,.045,.01,8),r);q.position.y=-1,v.add(q),this.arms.push({sh:R,el:y,pg:v,side:S})}this.root.traverse(S=>{S.isMesh&&(S.frustumCulled=!0)}),this.pose={crouch:.3,tuck:0,lean:0,plant:0,vee:0,tele:0,grab:0,wave:0,armsUp:0,wob:0,sit:0},this.setPose({})}setBib(t){this.bib.material=new Gt({map:t,roughness:.8}),this.bibBack.material=this.bib.material}setColors(t,e){this.mats.c1.color.set(t),this.mats.c2.color.set(e),this.mats.helm.color.set(t),this.mats.skiTop.color.set(t)}setPose(t,e=1){let n=this.pose;for(let a in t)n[a]+=(t[a]-n[a])*e;let s=Math.max(n.crouch,n.tuck*.95),r=.25+s*.95,o=n.tele;for(let a=0;a<2;a++){let l=this.legs[a],c=a===0?-1:1,h=r,u=-r*2;if(o>0){let d=c<0?1:-1;h+=o*d*.45,u+=o*(d>0?-.5:.3)}l.hip.rotation.x=-h,l.knee.rotation.x=-u,l.hip.rotation.z=c*(.04+n.vee*.12)}this.pelvis.position.y=.14+Zn*Math.cos(r)*2*(1-o*.12),this.pelvis.position.z=-Math.sin(r)*.05;for(let a=0;a<2;a++){let l=this.skis[a],c=a===0?-1:1;l.rotation.y=-c*n.vee*.32,l.position.x=c*(.13+n.vee*.08),l.position.z=o*(c<0?.28:-.28),l.rotation.x=0}this.torso.rotation.x=.25+s*.55+n.tuck*.55+n.vee*.75-n.armsUp*.25,this.torso.rotation.z=-n.lean*.25+n.wob*.25,this.head.rotation.x=-(this.torso.rotation.x*.7);for(let a of this.arms){let l=a.side,c=-.55,h=l*.2,u=-.6,d=1.25;if(c+=n.tuck*-.75,u+=n.tuck*-1,d+=n.tuck*.55,h-=n.tuck*l*.12,n.plant*l>0){let f=Math.abs(n.plant);c-=f*.5,d-=f*1.2}c=c*(1-n.vee)+.35*n.vee,u*=1-n.vee,h=h*(1-n.vee)+l*.25*n.vee,d=d*(1-n.vee)+0*n.vee,c=c*(1-n.grab)+-.9*n.grab,u=u*(1-n.grab)+-.2*n.grab,c=c*(1-n.armsUp)+-2.9*n.armsUp,h=h*(1-n.armsUp)+l*.45*n.armsUp,u*=1-n.armsUp*.8,h+=l*n.tele*.9,a.sh.rotation.set(c,0,h),a.el.rotation.x=u,a.pg.rotation.x=d,a.pg.visible=n.vee<.5}this.spinG.rotation.x=n.grab*0}};function Qh(i,t="#111"){let e=document.createElement("canvas");e.width=128,e.height=96;let n=e.getContext("2d");n.fillStyle="#ffffff",n.fillRect(0,0,128,96),n.fillStyle=t,n.font="900 70px Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(i),64,52);let s=new wn(e);return s.colorSpace=Fe,s.needsUpdate=!0,s}var Fg=`attribute float aSize; attribute float aAlpha; varying float vA; uniform float scale;
void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * scale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,Bg=`uniform sampler2D map; uniform vec3 color; varying float vA;
void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(color, t.a * vA); if (gl_FragColor.a < 0.01) discard;
#include <colorspace_fragment>
}`,ia=class{constructor(t,e=900){this.n=e,this.i=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.base=new Float32Array(e);let n=new Kt;n.setAttribute("position",new Zt(this.pos,3)),n.setAttribute("aSize",new Zt(this.size,1)),n.setAttribute("aAlpha",new Zt(this.alpha,1)),this.mat=new Ne({uniforms:{map:{value:ta()},color:{value:new yt("#ffffff")},scale:{value:300}},vertexShader:Fg,fragmentShader:Bg,transparent:!0,depthWrite:!1}),this.pts=new Zi(n,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=5,t.add(this.pts)}setScale(t){this.mat.uniforms.scale.value=t*.9}setColor(t){this.mat.uniforms.color.value.set(t)}emit(t,e,n,s,r,o,a,l,c,h){for(let u=0;u<h;u++){let d=this.i;this.i=(this.i+1)%this.n,this.pos[d*3]=t+(Math.random()-.5)*.3,this.pos[d*3+1]=e+Math.random()*.1,this.pos[d*3+2]=n+(Math.random()-.5)*.3,this.vel[d*3]=s+(Math.random()-.5)*a,this.vel[d*3+1]=r+Math.random()*a*.7,this.vel[d*3+2]=o+(Math.random()-.5)*a,this.max[d]=this.life[d]=c*(.6+Math.random()*.6),this.base[d]=l*(.6+Math.random()*.8)}}update(t){for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.alpha[n]=0;continue}this.life[n]-=t;let s=1-this.life[n]/this.max[n];this.vel[n*3+1]-=6*t;let r=1-Math.min(1,t*2.2);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.pos[n*3]+=this.vel[n*3]*t,this.pos[n*3+1]+=this.vel[n*3+1]*t,this.pos[n*3+2]+=this.vel[n*3+2]*t,this.size[n]=this.base[n]*(.6+s*1.6),this.alpha[n]=Math.max(0,(1-s)*.85)}let e=this.pts.geometry;e.attributes.position.needsUpdate=!0,e.attributes.aSize.needsUpdate=!0,e.attributes.aAlpha.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}},sa=class{constructor(t,e=700){this.n=e,this.i=0,this.last=null,this.pos=new Float32Array(e*4*3);let n=new Uint32Array(e*6);for(let r=0;r<e;r++){let o=r*4;n.set([o,o+1,o+2,o+1,o+3,o+2],r*6)}let s=new Kt;s.setAttribute("position",new Zt(this.pos,3)),s.setIndex(new Zt(n,1)),this.mesh=new rt(s,new ge({color:"#9fb2d6",transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh)}add(t,e,n,s,r,o){if(!o){this.last=null;return}let a=Math.cos(s),l=-Math.sin(s),c=.05+r*.05,h=.14,u=[];for(let d of[-h,h])u.push([t+a*(d-c),e+.03,n+l*(d-c),t+a*(d+c),e+.03,n+l*(d+c)]);if(!(this.last&&Math.hypot(t-this.last.x,n-this.last.z)<.6)){if(this.last){for(let d=0;d<2;d++){let f=this.i;this.i=(this.i+1)%this.n;let g=this.last.p[d],_=u[d],m=f*12;this.pos.set([g[0],g[1],g[2],g[3],g[4],g[5],_[0],_[1],_[2],_[3],_[4],_[5]],m)}this.mesh.geometry.attributes.position.needsUpdate=!0}this.last={x:t,z:n,p:u}}}clear(){this.pos.fill(0),this.last=null,this.mesh.geometry.attributes.position.needsUpdate=!0}},ra=class{constructor(t,e=400){this.n=e;let n=new ee(.09,.14),s=new ge({side:Me,vertexColors:!1});this.mesh=new Ae(n,s,e),this.mesh.frustumCulled=!1;let r=["#f3b521","#e03131","#1c6ef2","#16a34a","#ffffff","#ff4fa3"];this.p=[];let o=new yt;for(let a=0;a<e;a++)this.p.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,r:Math.random()*6,s:1+Math.random()*4}),o.set(r[a%r.length]),this.mesh.setColorAt(a,o);this.d=new te,t.add(this.mesh),this.on=!1}burst(t,e,n){for(let s of this.p)s.x=t+(Math.random()-.5)*3,s.y=e+Math.random()*2,s.z=n+(Math.random()-.5)*3,s.vx=(Math.random()-.5)*5,s.vy=4+Math.random()*6,s.vz=(Math.random()-.5)*5;this.on=!0}update(t){if(!this.on)return;let e=0;for(let n of this.p)n.vy-=3.5*t,n.vy=Math.max(n.vy,-1.4),n.vx*=.99,n.vz*=.99,n.x+=n.vx*t+Math.sin(n.r*3)*t*.4,n.y+=n.vy*t,n.z+=n.vz*t,n.r+=n.s*t,this.d.position.set(n.x,n.y,n.z),this.d.rotation.set(n.r,n.r*.7,n.r*.3),this.d.updateMatrix(),this.mesh.setMatrixAt(e++,this.d.matrix);this.mesh.instanceMatrix.needsUpdate=!0}};function aa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Kt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=tu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=tu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function tu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Zt(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function oa(i,t){let e=i.length,n=new $t;if(!e)return n;let s=[],r=[],o=[[1.7,2.2,1.4],[1.35,2,2.6],[1,1.8,3.7],[.62,1.5,4.7]];for(let[x,S,R]of o){let C=new Ki(x,S,7,1);C.translate(0,R,0),s.push(C);let y=new Ki(x*.82,S*.5,7,1);y.translate(0,R+S*.27,0),r.push(y)}let a=aa(s),l=aa(r),c=new Ge(.16,.24,1.4,5);c.translate(0,.5,0);let h=new Gt({color:"#ffffff",roughness:.9,flatShading:!0}),u=new Gt({color:"#f4f8ff",roughness:.8,flatShading:!0}),d=new Gt({color:"#4a3324",roughness:1}),f=new Ae(a,h,e),g=new Ae(l,u,e),_=new Ae(c,d,e),m=new te,p=new yt,b=he(e*7+3);for(let x=0;x<e;x++){let S=i[x];m.position.set(S[0],S[1]-.2,S[2]),m.rotation.set((b()-.5)*.06,b()*6.28,(b()-.5)*.06);let R=S[3];m.scale.set(R*(.85+b()*.3),R,R*(.85+b()*.3)),m.updateMatrix(),f.setMatrixAt(x,m.matrix),g.setMatrixAt(x,m.matrix),_.setMatrixAt(x,m.matrix),p.setHSL(.36+b()*.06,.35+b()*.2,.13+b()*.08),f.setColorAt(x,p)}for(let x of[f,g,_])x.castShadow=t,x.receiveShadow=!1,x.computeBoundingSphere(),n.add(x);return n}function Ps(i,t=he(99)){let e=i.length,n=new $t;if(!e)return{group:n,update(){}};let s=new Ye(.22,.55,3,6);s.translate(0,.55,0);let r=new un(.15,6,5);r.translate(0,1.18,0);let o=new Ki(.15,.22,6);o.translate(0,1.36,0);let a=aa([s,r,o]),l=new Gt({color:"#ffffff",roughness:.8}),c=new Ae(a,l,e),h=["#e03131","#1c6ef2","#f3b521","#16a34a","#ffffff","#ff7a1a","#6b3fc4","#111318","#0c9aa6","#ff4fa3"],u=new yt,d=new te,f=new Float32Array(e);for(let R=0;R<e;R++)u.set(h[t()*h.length|0]),c.setColorAt(R,u),f[R]=t()*6.28;c.castShadow=!1,c.receiveShadow=!1,n.add(c);let g=Math.max(1,Math.round(e/9)),_=new ee(.9,.55);_.translate(.45,0,0);let m=new Gt({color:"#ffffff",side:Me,roughness:.7}),p=new Ae(_,m,g),b=["#d8262e","#2346c8","#1f8f4e","#ffd23f","#ffffff","#ff7a1a","#0c9aa6","#6b3fc4"];for(let R=0;R<g;R++)u.set(b[R%b.length]),p.setColorAt(R,u);n.add(p);let x=0,S=(R,C=0)=>{x+=(C-x)*.05;for(let y=0;y<e;y++){let T=i[y],N=Math.max(0,Math.sin(R*(5+x*4)+f[y]))*(.06+x*.3);d.position.set(T[0],T[1]+N,T[2]),d.rotation.set(0,T[3]+Math.sin(R+f[y])*.2,0),d.scale.setScalar(.92+f[y]%.3),d.updateMatrix(),c.setMatrixAt(y,d.matrix)}for(let y=0;y<g;y++){let T=i[(y*9+4)%e];d.position.set(T[0],T[1]+1.75,T[2]),d.rotation.set(0,T[3]+Math.PI/2+Math.sin(R*3+y)*.5,Math.sin(R*6+y)*.15),d.scale.setScalar(1),d.updateMatrix(),p.setMatrixAt(y,d.matrix)}c.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0};return S(0),c.computeBoundingSphere(),p.computeBoundingSphere(),{group:n,update:S}}function es(i,t,e,n,s,r,o,a){let l=new $t,c=new Gt({color:"#3b4658",roughness:.8}),h=new Gt({color:"#0f2456",roughness:.6});l.position.set(i,t,e),l.rotation.y=n;for(let f=0;f<r;f++){let g=new rt(new Jt(s,.5+f*.6,.9),c);g.position.set(0,(.5+f*.6)/2,-f*.9),g.castShadow=!0,g.receiveShadow=!0,l.add(g);for(let _=0;_<s/.75;_++){if(a()<.12)continue;let m=-s/2+.4+_*.75+(a()-.5)*.15,p=.5+f*.6,b=-f*.9,x=Math.cos(n),S=Math.sin(n);o.push([i+m*x+b*S,t+p,e-m*S+b*x,n])}}let u=new rt(new Jt(s+1,.3,r*.9+1.2),h);u.position.set(0,r*.6+3.2,-(r-1)*.45),u.castShadow=!0,l.add(u);for(let f of[-1,1]){let g=new rt(new Jt(.3,r*.6+3.2,.3),c);g.position.set(f*s/2,(r*.6+3.2)/2,-(r-1)*.9),l.add(g)}let d=new rt(new ee(s,.9),new ge({map:Qi(["SNOWCROWN","WINTER GAMES","MT. HALVARD"],"#0f2456","#ffffff","#7fd3ff")}));return d.position.set(0,r*.6+2.6,.75),l.add(d),l}function eu(i,t,e,n,s="FINISH"){let r=new $t;r.position.set(i,t,e);let o=new Gt({color:"#1c3f8f",roughness:.5,metalness:.2}),a=6.5;for(let f of[-1,1]){let g=new rt(new Jt(1.1,a,1.1),o);g.position.set(f*n/2,a/2,0),g.castShadow=!0,r.add(g)}let l=new rt(new Jt(n+1.1,1.8,1.1),o);l.position.y=a+.6,l.castShadow=!0,r.add(l);let c=ts(s,1024,128,"#0f2456","#ffffff",100);c.wrapS=zn,c.repeat.x=Math.max(1,Math.round(n*.62/9)),c.needsUpdate=!0;let h=new rt(new ee(n*.62,1.5),new ge({map:c}));h.position.set(0,a+.6,-.63),h.rotation.y=Math.PI,r.add(h);let u=h.clone();u.position.z=.63,u.rotation.set(0,0,0),r.add(u);for(let f of[-1,1]){let g=new rt(new ee(1.5,1.5),new ge({map:Qr()}));g.position.set(f*(n/2-.2),a+.6,-.65),g.rotation.y=Math.PI,r.add(g)}let d=new rt(new ee(n,.35),new ge({color:"#d8262e",polygonOffset:!0,polygonOffsetFactor:-3}));return d.rotation.x=-Math.PI/2,d.position.y=.06,r.add(d),r}function nu(i,t,e){let n=new $t;n.position.set(i,t,e);let s=new Gt({color:"#7a4b2a",roughness:.9}),r=new Gt({color:"#c8102e",roughness:.6}),o=new rt(new Jt(4.4,3.2,.3),s);o.position.set(0,1.6,-2.2),o.castShadow=!0,n.add(o);for(let h of[-1,1]){let u=new rt(new Jt(.3,3.2,4.4),s);u.position.set(h*2.2,1.6,0),u.castShadow=!0,n.add(u)}let a=new rt(new Jt(5.2,.35,5.2),r);a.position.set(0,3.35,0),a.castShadow=!0,n.add(a);let l=new rt(new ee(3.6,.8),new ge({map:ts("START",512,112,"#c8102e","#ffffff",84)}));l.position.set(0,2.8,2.25),n.add(l);let c=new rt(new Ge(.03,.03,1.6,6),new Gt({color:"#f3b521"}));return c.rotation.z=Math.PI/2,c.position.set(0,.55,1.6),n.add(c),n.userData.wand=c,n}function Is(i,t,e,n){let s=new $t;s.position.set(i,t,e),s.rotation.y=n;let r=new Gt({color:"#555c68",roughness:.6,metalness:.5}),o=new rt(new Ge(.15,.22,14,6),r);o.position.y=7,s.add(o);let a=new rt(new Jt(2.4,.6,.4),new Gt({color:"#fff8e0",emissive:"#fff4d0",emissiveIntensity:2.2}));a.position.set(0,14,.2),a.rotation.x=.5,s.add(a);let l=new Br(new Ms({map:Kh(),color:"#fff2d2",transparent:!0,depthWrite:!1,blending:pr,fog:!1}));return l.position.set(0,14,.4),l.scale.set(9,9,1),s.add(l),s}function ns(i,t,e,n=14,s=!1){let r=l=>{let c=[],h=[],u=[],d=0;for(let g=0;g<i.length;g++){g&&(d+=Math.hypot(i[g][0]-i[g-1][0],i[g][2]-i[g-1][2]));let[_,m,p]=i[g],b=l*d/n;if(c.push(_,m,p,_,m+t,p),h.push(b,0,b,1),g){let x=(g-1)*2;u.push(x,x+2,x+1,x+1,x+2,x+3)}}let f=new Kt;return f.setAttribute("position",new Ht(c,3)),f.setAttribute("uv",new Ht(h,2)),f.setIndex(u),f.computeVertexNormals(),f},o=l=>new Gt({map:e,side:l,roughness:.7,transparent:e&&e.__alpha,alphaTest:e&&e.__alpha?.3:0});if(!s)return new rt(r(1),o(Me));let a=new $t;return a.add(new rt(r(1),o(cn)),new rt(r(-1),o(Se))),a}var ul=null,iu=null,la=null;function Ls(i="#ffffff"){return ul||(ul=$h(),iu=Yh()),new Gt({map:ul,normalMap:iu,normalScale:new dt(.35,.35),roughness:.62,metalness:0,vertexColors:!0,color:i})}function su(i,t,e={}){let n=new $t,s=t.q,r=!!(t.look&&t.look.night),o=he(i.P.seed+5),a=[],l=i.half;for(let $=-l-150;$<-l-40;$+=12)a.push($);for(let $=-l-40;$<-l-6;$+=4)a.push($);for(let $=-l-6;$<=l+6;$+=2)a.push($);for(let $=l+10;$<=l+40;$+=4)a.push($);for(let $=l+52;$<=l+150;$+=12)a.push($);let c=[];for(let $=i.z0-40;$<=i.z1+60;$+=2.5)c.push($);let h=a.length,u=c.length,d=new Float32Array(h*u*3),f=new Float32Array(h*u*3),g=new Float32Array(h*u*2),_=new yt("#eef3fc"),m=new yt("#d6e0f0"),p=new yt("#f4f7fd"),b=new yt("#b9c8e0"),x=new yt;for(let $=0;$<u;$++){let K=c[$],ct=i.cx(K);for(let mt=0;mt<h;mt++){let L=a[mt],Tt=ct+L,gt=i.H(Tt,K),vt=$*h+mt;d[vt*3]=Tt,d[vt*3+1]=gt,d[vt*3+2]=K,g[vt*2]=L/7,g[vt*2+1]=K/7;let _t=Math.abs(L);_t<l-1?x.copy(_).lerp(m,Math.pow(_t/l,3)*.6):_t<l+2?x.copy(m):x.copy(p).lerp(b,Math.min(1,(_t-l)/120)*.5+(Math.sin(Tt*.05+K*.03)*.5+.5)*.15),f[vt*3]=x.r,f[vt*3+1]=x.g,f[vt*3+2]=x.b}}let S=new Uint32Array((h-1)*(u-1)*6),R=0;for(let $=0;$<u-1;$++)for(let K=0;K<h-1;K++){let ct=$*h+K,mt=ct+1,L=ct+h,Tt=L+1;S[R++]=ct,S[R++]=L,S[R++]=mt,S[R++]=mt,S[R++]=L,S[R++]=Tt}let C=new Kt;C.setAttribute("position",new Zt(d,3)),C.setAttribute("color",new Zt(f,3)),C.setAttribute("uv",new Zt(g,2)),C.setIndex(new Zt(S,1)),C.computeVertexNormals();let y=new rt(C,Ls(t.look?t.look.snowTint:"#fff"));y.receiveShadow=!0,n.add(y);let T=[],N=Math.round((i.z1-i.z0)*1.35*s.trees);for(let $=0;$<N*3&&T.length<N;$++){let K=i.z0-30+o()*(i.z1-i.z0+80),ct=o()<.5?-1:1,mt=ct*(l+5+Math.pow(o(),.7)*120);if(K>i.len-30&&Math.abs(mt)<l+40||Math.sin(K*.03+ct*2)*Math.sin(mt*.05)>.45&&o()<.7)continue;let L=i.cx(K)+mt;T.push([L,i.H(L,K),K,.8+o()*.9])}n.add(oa(T,s.shadow>0)),la||(la=Zh());let v=new Gt({map:la,transparent:!0,alphaTest:.25,side:Me,roughness:.8}),A=new Ge(.05,.05,1.8,5);A.translate(0,.9,0);let q=[];for(let $ of[-1,1]){let K=[];for(let L=0;L<=i.len+10;L+=4){let Tt=i.cx(L)+$*(l+.2);K.push([Tt,i.H(Tt,L)-.1,L]),L%8===0&&q.push(K[K.length-1])}let ct=ns(K,1.6,la,6);ct.material=v,n.add(ct);let mt=Qi(["SNOWCROWN","MT. HALVARD","WINTER GAMES","No. 9"],"#0f2456","#ffffff","#f3b521");for(let[L,Tt]of[[0,90],[i.len-140,i.len+8]]){let gt=[];for(let vt=L;vt<=Tt;vt+=4){let _t=i.cx(vt)+$*(l-.05);gt.push([_t,i.H(_t,vt)+.05,vt])}n.add(ns(gt,.85,mt,22,!0))}}let F=new Ae(A,new Gt({color:"#d0d4dc",roughness:.5}),q.length),w=new te;q.forEach(($,K)=>{w.position.set($[0],$[1],$[2]),w.updateMatrix(),F.setMatrixAt(K,w.matrix)}),F.computeBoundingSphere(),n.add(F),n.add(zg(i,r));let D=[],O=new Gt({color:"#e0242c",emissive:"#7a0d12",roughness:.45}),X=new Gt({color:"#1f4fe0",emissive:"#0b2066",roughness:.45}),k=new Ge(.035,.035,1.85,6);k.translate(0,.92,0);let Z=new ee(.75,.55);Z.translate(0,1.2,0);for(let $ of i.gates){let K=$.color==="red"?O:X,ct={g:$,poles:[]};for(let mt of[-1,1]){let L=$.x+mt*$.w/2,Tt=mt===-$.side,gt=new $t;if(gt.position.set(L,i.H(L,$.z),$.z),i.P.panels){for(let Xt of[-.38,.38]){let It=new rt(k,K);It.position.x=Xt,It.castShadow=!0,gt.add(It)}let vt=new rt(Z,K);vt.material=K.clone(),vt.material.side=Me,vt.castShadow=!0,gt.add(vt);let _t=mt*.38;gt.position.x+=_t}else{let vt=new rt(k,K);vt.castShadow=!0,gt.add(vt);let _t=new rt(new ee(.28,.2),K);_t.position.set(.14,1.7,0),_t.material=K.clone(),_t.material.side=Me,gt.add(_t)}n.add(gt),ct.poles.push({set:gt,inner:Tt,bend:0,bv:0,dir:0})}D.push(ct)}let tt=i.cx(-6),nt=nu(tt,i.H(tt,-6)-.05,-7.5);n.add(nt);let ht=i.len,wt=i.cx(ht);n.add(eu(wt,i.H(wt,ht),ht,i.half*2-2));let V=[];for(let $ of[-1,1]){for(let K=0;K<3;K++){let ct=ht+22+K*30,mt=i.cx(ct)+$*(l+7),L=i.H(i.cx(ct),ct)-.3,Tt=$<0?Math.PI/2:-Math.PI/2;n.add(es(mt,L,ct,Tt,24,7,V,o))}for(let K=ht-120;K<ht-6;K+=1.6)if(!(o()<.35))for(let ct=0;ct<2;ct++){let mt=$*(l+1.6+ct*1.1+o()*.4),L=i.cx(K)+mt;V.push([L,i.H(L,K)-.05,K+(o()-.5)*.6,$<0?Math.PI/2:-Math.PI/2])}}let j=Math.round(V.length*s.crowd),it=Ps(V.slice(0,j),o);if(n.add(it.group),r)for(let $=20;$<i.len+rl;$+=70)for(let K of[-1,1]){let ct=i.cx($)+K*(l+6);n.add(Is(ct,i.H(ct,$),$,K<0?Math.PI/2:-Math.PI/2))}return t.scene.add(n),{group:n,gates:D,crowd:it,startHouse:nt,update($,K,ct,mt){it.update($,mt);for(let L of D)for(let Tt of L.poles){if(ct&&!i.P.panels&&Math.abs(ct.z-L.g.z)<1&&Tt.bend===0&&Tt.bv===0){let gt=ct.x-Tt.set.position.x;Math.abs(gt)<.75&&(Tt.dir=Math.sign(gt)||1,Tt.bv=Tt.dir*Math.min(9,ct.s*.6))}(Tt.bv!==0||Tt.bend!==0)&&(Tt.bv+=(-Tt.bend*60-Tt.bv*6)*K,Tt.bend+=Tt.bv*K,Math.abs(Tt.bend)<.002&&Math.abs(Tt.bv)<.02&&(Tt.bend=0,Tt.bv=0),Tt.set.rotation.z=Math.max(-1.2,Math.min(1.2,Tt.bend)))}},dispose(){t.scene.remove(n),n.traverse($=>{$.geometry&&$.geometry.dispose()})}}}var dl=null;function zg(i,t){let e=new $t,n=new ws({color:"#1d4fd8",transparent:!0,opacity:t?.5:.62,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),s=[],r=[],o=(y,T,N,v,A)=>{let q=N-y,F=v-T,w=Math.hypot(q,F)||1,D=-F/w*A/2,O=q/w*A/2,X=s.length/3;for(let[k,Z]of[[y-D,T-O],[y+D,T+O],[N-D,v-O],[N+D,v+O]])s.push(k,i.H(k,Z)+.09,Z);r.push(X,X+2,X+1,X+1,X+2,X+3)};for(let y of[-1,1])for(let T=-4;T<i.len+6;T+=7)for(let N=0;N<4;N++){let v=T+N*1.125,A=v+1.125;o(i.cx(v)+y*(i.half-1.4),v,i.cx(A)+y*(i.half-1.4),A,.32)}{let y=i.len;for(let T=-i.half;T<i.half;T+=2)o(i.cx(y)+T,y,i.cx(y)+T+2,y,.5)}let a=new Kt;a.setAttribute("position",new Ht(s,3)),a.setIndex(r),a.computeVertexNormals(),e.add(new rt(a,n)),dl||(dl=jh());let l=new ws({color:"#2457e6",alphaMap:dl,transparent:!0,opacity:t?.55:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),c=new ee(1,1);c.rotateX(-Math.PI/2);let h=[];for(let y of i.gates)for(let T of[-1,1])h.push([y.x+T*y.w/2,y.z,1.6+(y.w>6?.6:0)]);let u=new Ae(c,l,h.length),d=new te,f=new I(0,1,0),g=new I;h.forEach(([y,T,N],v)=>{g.set(i.H(y-.5,T)-i.H(y+.5,T),1,i.H(y,T-.5)-i.H(y,T+.5)).normalize(),d.position.set(y,i.H(y,T)+.04,T),d.quaternion.setFromUnitVectors(f,g),d.rotateY(v*2.1),d.scale.set(N,1,N*1.3),d.updateMatrix(),u.setMatrixAt(v,d.matrix)}),u.renderOrder=1,e.add(u);let _=new Gt({color:"#b9c8e2",roughness:.25,metalness:0,transparent:!0,opacity:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),m=[[i.cx(-2),-2]];for(let y of i.gates)m.push([y.x-y.side*(y.w/2+.6),y.z]);m.push([i.cx(i.len),i.len]);let p=[],b=[],x=y=>{let T=m.length-1,N=Math.min(T-1e-6,Math.max(0,y)),v=Math.floor(N),A=N-v,q=m[Math.max(0,v-1)],F=m[v],w=m[v+1],D=m[Math.min(T,v+2)],O=(X,k,Z,tt)=>.5*(2*k+(-X+Z)*A+(2*X-5*k+4*Z-tt)*A*A+(-X+3*k-3*Z+tt)*A*A*A);return[O(q[0],F[0],w[0],D[0]),O(q[1],F[1],w[1],D[1])]},S=(m.length-1)*8,R=x(0);for(let y=1;y<=S;y++){let T=x(y/8),N=T[0]-R[0],v=T[1]-R[1],A=Math.hypot(N,v)||1,q=-v/A*.7,F=N/A*.7,w=p.length/3;for(let[D,O]of[[R[0]-q,R[1]-F],[R[0]+q,R[1]+F],[T[0]-q,T[1]-F],[T[0]+q,T[1]+F]])p.push(D,i.H(D,O)+.03,O);b.push(w,w+2,w+1,w+1,w+2,w+3),R=T}let C=new Kt;return C.setAttribute("position",new Ht(p,3)),C.setIndex(b),C.computeVertexNormals(),e.add(new rt(C,_)),e}function fl(i,t,e,n,s,r,o,a,l){let c=[-1,-.8,-.6,-.45,-.3,-.15,0,.15,.3,.45,.6,.8,1],h=[];for(let x=t;x<=e+.01;x+=n)h.push(x);let u=c.length+8,d=[],f=[],g=[],_=[],m=new yt;for(let x=0;x<h.length;x++){let S=h[x],R=i(S),C=s(S),y=[];for(let T of[-4,-3,-2,-1])y.push([-C-r*Math.pow(-T/4,1.4)*1,-T/4]);for(let T of c)y.push([T*C,0]);for(let T of[1,2,3,4])y.push([C+r*Math.pow(T/4,1.4),T/4]);for(let[T,N]of y){let v=R+o(S)*N*N+(N>0?Math.sin(T*.07+S*.05)*1.5*N:0);d.push(T,v,S),g.push(T/7,S/7),l(m,T,S,N),f.push(m.r,m.g,m.b)}if(x)for(let T=0;T<u-1;T++){let N=(x-1)*u+T,v=N+1,A=N+u,q=A+1;_.push(N,A,v,v,A,q)}}let p=new Kt;p.setAttribute("position",new Ht(d,3)),p.setAttribute("color",new Ht(f,3)),p.setAttribute("uv",new Ht(g,2)),p.setIndex(_),p.computeVertexNormals();let b=new rt(p,Ls(a));return b.receiveShadow=!0,b}function kg(i,t,e,n){n>0?i.setRGB(.9,.93,.98):i.setRGB(.97,.98,1)}function ru(i,t,e,n,s,r,o,a,l){let c=[];for(let h=0;h<l;h++){let u=t()<.5?-1:1,d=u*(o+Math.pow(t(),.8)*(a-o)),f=s+t()*(r-s);c.push([d,n(d,f),f,.9+t()*.9])}i.add(oa(c,e.shadow>0))}function au(i,t){let e=new $t,n=he(4242),s=t.q,r=!!(t.look&&t.look.night),o=t.look?t.look.snowTint:"#fff",a=w=>14+Math.min(w,120)*.08,l=w=>24+Math.max(0,40-w)*.2,c=(w,D,O,X)=>{if(X>0){w.setRGB(.9,.93,.98);return}w.setRGB(.98,.99,1);let k=i.dist(O);Math.abs(D)>a(O)*.92&&O>2&&O<200&&w.setRGB(.18,.36,.22),Math.abs(k-i.K)<.5?w.setRGB(.85,.1,.14):Math.abs(k-i.HS)<.5&&w.setRGB(.15,.3,.85)};e.add(fl(i.land,0,300,1,a,60,l,o,c));let h=w=>i.inrun(w)-6-Math.max(0,-w-10)*.12;e.add(fl(h,i.start-30,0,2,()=>10,80,()=>55,o,kg));for(let w=50;w<=150;w+=10){let D=i.zAtDist(w),O=i.land(D),X=a(D),k=new rt(new ee(X*1.8,.18),new ge({color:w===i.K?"#d01020":"#3a6fd8",transparent:!0,opacity:.7,polygonOffset:!0,polygonOffsetFactor:-2}));k.position.set(0,O+.05,D),k.rotation.x=-Math.PI/2+Math.atan(-(i.land(D+.5)-i.land(D-.5))),e.add(k);for(let Z of[-1,1]){let tt=new rt(new ee(1.6,.8),new ge({map:Jh(w,w===i.K?"#d01020":"#1c3f9e"),transparent:!0}));tt.position.set(Z*(X+1.2),O+.9,D),tt.rotation.y=-Z*.9,e.add(tt)}}let u=[];for(let w=i.start;w<=.01;w+=1.5)u.push(w);let d=new Gt({color:"#8a6038",roughness:.85}),f=new Gt({color:"#9aa3b2",roughness:.45,metalness:.15});{let w=[],D=[],O=[];u.forEach((it,Mt)=>{let $=i.inrun(it);for(let[K,ct]of[[-1.4,.95],[-.35,.95],[-.3,.55],[-.2,.55],[-.15,.95],[.15,.95],[.2,.55],[.3,.55],[.35,.95],[1.4,.95]])w.push(K,$+.02,it),O.push(ct,ct+.02,ct+.05);if(Mt)for(let K=0;K<9;K++){let ct=(Mt-1)*10+K;D.push(ct,ct+10,ct+1,ct+1,ct+10,ct+11)}});let k=new Kt;k.setAttribute("position",new Ht(w,3)),k.setAttribute("color",new Ht(O,3)),k.setIndex(D),k.computeVertexNormals();let Z=new rt(k,new Gt({vertexColors:!0,roughness:.35,metalness:.05}));Z.receiveShadow=!0,e.add(Z);for(let it of[-1,1]){let Mt=ns(u.map($=>[it*1.5,i.inrun($),$]),.9,null);Mt.material=d,e.add(Mt)}let tt=new Jt(.35,1,.35),nt=[];for(let it=i.start+2;it<-2;it+=6)for(let Mt of[-1.3,1.3])nt.push([Mt,it]);let ht=new Ae(tt,f,nt.length),wt=new te;nt.forEach(([it,Mt],$)=>{let K=i.inrun(Mt),ct=h(Mt)-1;wt.position.set(it,(K+ct)/2,Mt),wt.scale.set(1,Math.max(.5,K-ct),1),wt.updateMatrix(),ht.setMatrixAt($,wt.matrix)}),ht.castShadow=!0,ht.computeBoundingSphere(),e.add(ht);let V=new Jt(3,.4,1.6),j=new Ae(V,d,u.length);u.forEach((it,Mt)=>{let $=i.inPitch(it);wt.position.set(0,i.inrun(it)-.22,it),wt.rotation.set($,0,0),wt.scale.set(1,1,1),wt.updateMatrix(),j.setMatrixAt(Mt,wt.matrix)}),j.castShadow=!0,j.receiveShadow=!0,j.computeBoundingSphere(),e.add(j)}let g=i.inrun(i.start),_=new rt(new Jt(6,5,5),new Gt({color:"#dfe5ee",roughness:.6}));_.position.set(0,g+1.6,i.start-4.2),_.castShadow=!0,e.add(_);let m=new rt(new Jt(7,.5,6),new Gt({color:"#0f2456"}));m.position.set(0,g+4.4,i.start-4.2),e.add(m);let p=new rt(new ee(3,3),new ge({map:Qr()}));p.position.set(0,g+2,i.start-1.69),e.add(p);let b=92,x=-42,S=new $t;S.position.set(x,i.land(b)+14,b);let R=new rt(new Jt(6,9,8),new Gt({color:"#e8ecf2",roughness:.5}));R.castShadow=!0,S.add(R);let C=new rt(new ee(7.5,2.4),new Gt({color:"#203050",roughness:.1,metalness:.8}));C.position.set(3.01,2.5,0),C.rotation.y=Math.PI/2,S.add(C);let y=new rt(new Jt(2,30,2),f);y.position.y=-18,S.add(y),e.add(S);let T=[],N=230,v=i.land(N);for(let w of[-1,1])for(let D=0;D<2;D++){let O=N-25+D*32;e.add(es(w*34,i.land(O)+3,O,w<0?Math.PI/2:-Math.PI/2,28,8,T,n))}for(let w=175;w<290;w+=1.4)for(let D of[-1,1])for(let O=0;O<3;O++){if(n()<.3)continue;let X=D*(a(w)+2+O*1.2+n()*.5);T.push([X,i.land(w)+0+O*.25+l(w)*Math.pow(Math.max(0,(Math.abs(X)-a(w))/60),2),w,D<0?Math.PI/2:-Math.PI/2])}let A=new rt(new ee(16,5),new ge({map:ts("SNOWCROWN  SKI JUMP",1024,256,"#0f2456","#ffffff",96)}));A.position.set(0,v+12,305),A.rotation.y=Math.PI,e.add(A);for(let w of[-6,6]){let D=new rt(new Jt(.6,12,.6),f);D.position.set(w,v+4.5,305.4),e.add(D)}let q=Ps(T.slice(0,Math.round(T.length*s.crowd)),n);e.add(q.group);let F=(w,D)=>{if(D<0)return h(D)+55*Math.pow(Math.min(1,Math.max(0,(Math.abs(w)-10)/80)),2);let O=a(D);return i.land(D)+l(D)*Math.pow(Math.min(1,Math.max(0,(Math.abs(w)-O)/60)),2)};if(ru(e,n,s,F,i.start-20,300,22,80,Math.round(900*s.trees)),r)for(let w=-40;w<260;w+=55)for(let D of[-1,1]){let O=D*(a(Math.max(0,w))+8);e.add(Is(O,F(O,w),w,D<0?Math.PI/2:-Math.PI/2))}return t.scene.add(e),{group:e,crowd:q,update(w,D,O){q.update(w,O)},dispose(){t.scene.remove(e),e.traverse(w=>{w.geometry&&w.geometry.dispose()})}}}function ou(i,t){let e=new $t,n=he(5151),s=t.q,r=!!(t.look&&t.look.night),o=t.look?t.look.snowTint:"#fff",a=i.land(130)-.2,l=F=>F<0?5:7+Math.min(14,F*.2),c=[],h=[],u=[],d=[];for(let F=i.start;F<=.001;F+=1)d.push(F);d.forEach((F,w)=>{let D=i.inrun(F),O=l(F);for(let X of[-O,-O*.5,0,O*.5,O])c.push(X,D,F),u.push(.98,.99,1);if(w)for(let X=0;X<4;X++){let k=(w-1)*5+X;h.push(k,k+5,k+1,k+1,k+5,k+6)}});let f=new Kt;f.setAttribute("position",new Ht(c,3)),f.setAttribute("color",new Ht(u,3)),f.setAttribute("uv",new Ht(c.filter((F,w)=>w%3!==1).map(F=>F/7),2)),f.setIndex(h),f.computeVertexNormals();let g=new rt(f,Ls(o));g.receiveShadow=!0,g.castShadow=!0,e.add(g);let _=Qi(["BIG AIR","SNOWCROWN","MT. HALVARD","SEND IT"],"#11131a","#ffffff","#ff4fa3");for(let F of[-1,1]){let w=d.map(D=>[F*l(D),i.inrun(D)-1.2,D]);e.add(ns(w,1.6,_,18,!0))}let m=new Gt({color:"#8e97a6",roughness:.45,metalness:.15}),p=new Jt(.25,1,.25),b=[];for(let F=i.start+1;F<-1;F+=4)for(let w of[-4.5,-1.5,1.5,4.5])b.push([w,F]);let x=new Ae(p,m,b.length*2),S=new te,R=0;for(let[F,w]of b){let D=i.inrun(w)-.3,O=Math.max(.5,D-a);S.position.set(F,a+O/2,w),S.rotation.set(0,0,0),S.scale.set(1,O,1),S.updateMatrix(),x.setMatrixAt(R++,S.matrix),S.position.set(F,a+O*.45,w+2),S.rotation.set(.75,0,0),S.scale.set(.6,Math.min(O,5.5),.6),S.updateMatrix(),x.setMatrixAt(R++,S.matrix)}x.count=R,x.castShadow=!0,x.computeBoundingSphere(),e.add(x);let C=(F,w,D,O)=>{O>0?F.setRGB(.88,.91,.97):F.setRGB(.98,.99,1),Math.abs(D-10)<.35&&O===0&&F.setRGB(.15,.35,.9)};e.add(fl(F=>Math.max(i.land(F),a+0),0,150,1,l,10,F=>-Math.max(0,i.land(F)-a)-.5,o,C));let y=new rt(new ee(700,700),Ls(o));y.rotation.x=-Math.PI/2,y.position.set(0,a-.3,60);let T=y.geometry,N=new Float32Array(T.attributes.position.count*3).fill(.93);T.setAttribute("color",new Zt(N,3)),T.attributes.uv.array.forEach((F,w)=>{T.attributes.uv.array[w]=F*90}),y.receiveShadow=!0,e.add(y);let v=[];for(let F of[-1,1])for(let w=0;w<4;w++){let D=20+w*30;e.add(es(F*38,a,D,F<0?Math.PI/2:-Math.PI/2,26,10,v,n))}for(let F=0;F<3;F++)e.add(es(-36+F*36,a,168,Math.PI,30,10,v,n));for(let F=0;F<260;F++){let w=(n()-.5)*50,D=125+n()*30;Math.abs(w)<6&&D<140||v.push([w,a,D,Math.PI])}let A=Ps(v.slice(0,Math.round(v.length*s.crowd)),n);e.add(A.group);let q=new rt(new ee(18,8),new ge({map:ts("BIG AIR",1024,448,"#11131a","#ff4fa3",220)}));if(q.position.set(-30,a+22,150),q.rotation.y=Math.PI*.85,e.add(q),ru(e,n,s,()=>a,-150,260,60,200,Math.round(700*s.trees)),r)for(let[F,w]of[[-24,-40],[24,-40],[-26,30],[26,30],[-26,100],[26,100]])e.add(Is(F,a,w,F<0?Math.PI/2:-Math.PI/2));return t.scene.add(e),{group:e,crowd:A,update(F,w,D){A.update(F,D)},dispose(){t.scene.remove(e),e.traverse(F=>{F.geometry&&F.geometry.dispose()})}}}var Us=["a","b","c","pause"],ca=class{constructor(t){this.el=t,this.pad={id:-1,bx:0,by:0,x:0,y:0,hx:0,hy:0,on:!1},this.btn={};for(let e of Us)this.btn[e]={x:0,y:0,r:30,id:-1,down:!1,flash:0,show:e!=="b"&&e!=="c",label:""};this.keys=new Set,this.pulse={},this.W=1,this.H=1,this.S={swap:!1,steer:"touch",sens:1},this.R=70,this.active=!1,this.onPause=null,this.vib=null,this.padPrev={},this.gp=null,this.tiltWeb=null,this.tiltZero=0,this.bind()}setLabels(t,e,n){this.btn.a.label=t||"",this.btn.b.label=e||"",this.btn.c.label=n||"",this.btn.b.show=!!e,this.btn.c.show=!!n}layout(t,e,n,s={t:0,b:0,l:0,r:0}){this.W=t,this.H=e,this.S=n;let r=e>t,o=Math.min(t,e)<420,a=this.R=o?64:74,l=!!n.swap,c=e-s.b-a*(r?1.9:1.35),h=l?t-s.r-a*1.6:s.l+a*1.6;this.pad.hx=h,this.pad.hy=c,this.pad.on||Object.assign(this.pad,{bx:h,by:c,x:h,y:c});let u=Math.max(46,a*.72),d=Math.max(32,a*.48),f=l?s.l+u+24:t-s.r-u-24,g=e-s.b-u-(r?40:20);Object.assign(this.btn.a,{x:f,y:g,r:u});let _=l?1:-1,m=u+d+16;Object.assign(this.btn.b,{x:f+_*m*.92,y:g-m*.42,r:d}),Object.assign(this.btn.c,{x:f+_*m*.1,y:g-m*1.02,r:d}),Object.assign(this.btn.pause,{x:l?s.l+30:t-s.r-30,y:s.t+30,r:23})}hitBtn(t,e){let n=null,s=1e9;for(let r of Us){let o=this.btn[r];if(!o.show)continue;let a=Math.hypot(t-o.x,e-o.y),l=o.r+(r==="pause"?10:14);a<l&&a<s&&(s=a,n=r)}return n}press(t){let e=this.btn[t];if(e.flash=.18,t==="pause"){this.onPause&&this.onPause();return}this.pulse[t]=!0,this.vib&&this.vib(10)}isLeft(t){return this.S.swap?t>this.W*.5:t<this.W*.5}down(t,e,n){let s=this.hitBtn(e,n);if(!s&&!this.isLeft(e)&&n>this.H*.18&&(s="a"),s){this.btn[s].id=t,this.btn[s].down=!0,this.press(s);return}if(this.isLeft(e)&&this.pad.id<0&&n>this.H*.18){let r=this.pad;r.id=t,r.on=!0,r.bx=e,r.by=n,r.x=e,r.y=n}}moveEv(t,e,n){let s=this.pad;if(s.id!==t)return;s.x=e,s.y=n;let r=e-s.bx,o=this.R*1.15;Math.abs(r)>o&&(s.bx=e-Math.sign(r)*o)}up(t){let e=this.pad;e.id===t&&(e.id=-1,e.on=!1,e.bx=e.hx,e.by=e.hy,e.x=e.hx,e.y=e.hy);for(let n of Us)this.btn[n].id===t&&(this.btn[n].id=-1,this.btn[n].down=!1)}bind(){let t=this.el,e=s=>{let r=t.getBoundingClientRect();return{x:s.clientX-r.left,y:s.clientY-r.top}};t.addEventListener("pointerdown",s=>{if(!this.active)return;let r=e(s);try{t.setPointerCapture(s.pointerId)}catch{}this.down(s.pointerId,r.x,r.y),s.preventDefault()},{passive:!1}),t.addEventListener("pointermove",s=>{if(!this.active)return;let r=e(s);this.moveEv(s.pointerId,r.x,r.y),s.preventDefault()},{passive:!1});let n=s=>this.up(s.pointerId);t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),window.addEventListener("keydown",s=>{let r=s.key.toLowerCase(),o=this.keys.has(r);if(this.keys.add(r),!this.active||o)return;let a={" ":"a",w:"a",arrowup:"a",j:"b",k:"c",escape:"pause",p:"pause"};a[r]&&(this.press(a[r]),s.preventDefault())}),window.addEventListener("keyup",s=>this.keys.delete(s.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear()),window.addEventListener("deviceorientation",s=>{if(s.gamma==null)return;let r=screen.orientation&&screen.orientation.angle||window.orientation||0,o=r===90?s.beta:r===-90||r===270?-s.beta:s.gamma;this.tiltWeb=Math.sin((o||0)*Math.PI/180)*9.81})}hasTilt(){try{if(window.SnowNative&&window.SnowNative.hasTilt())return!0}catch{}return this.tiltWeb!=null}tilt(){try{if(window.SnowNative&&window.SnowNative.hasTilt())return+window.SnowNative.tilt()||0}catch{}return this.tiltWeb||0}zeroTilt(){this.tiltZero=this.tilt()}reset(){this.keys.clear(),this.pulse={},this.up(this.pad.id);for(let t of Us)this.btn[t].id=-1,this.btn[t].down=!1}pollPad(){let t=navigator.getGamepads&&navigator.getGamepads()||[],e=Array.from(t).find(a=>a&&a.connected);if(this.gp=e||null,!e)return null;let n=a=>!!(e.buttons[a]&&e.buttons[a].pressed),s={0:"a",2:"b",1:"c",9:"pause"},r={};for(let[a,l]of Object.entries(s)){let c=n(+a);r[l]=c,c&&!this.padPrev[a]&&this.active&&this.press(l),this.padPrev[a]=c}let o=e.axes[0]||0;return n(14)&&(o=-1),n(15)&&(o=1),{x:Math.abs(o)>.12?o:0,held:r}}read(){let t=0,e=this.pad,n=this.S.sens||1;if(this.S.steer==="tilt"&&this.hasTilt()){let c=(this.tilt()-this.tiltZero)*n,h=.35;t=Math.abs(c)<h?0:Math.sign(c)*Math.min(1,(Math.abs(c)-h)/4.2)}if(e.on){let c=e.x-e.bx,h=this.R*.08;Math.abs(c)>h&&(t=Math.sign(c)*Math.min(1,(Math.abs(c)-h)/(this.R*.85)*n))}let s=this.keys,r=(s.has("d")||s.has("arrowright")?1:0)-(s.has("a")||s.has("arrowleft")?1:0);r&&(t=r);let o=this.pollPad();o&&o.x&&(t=Math.max(-1,Math.min(1,o.x)));let a=(c,h)=>this.btn[c].down||h.some(u=>s.has(u))||!!(o&&o.held[c]),l={steer:t,a:a("a",[" ","w","arrowup"]),b:a("b",["j"]),c:a("c",["k"]),aTap:!!this.pulse.a,bTap:!!this.pulse.b,cTap:!!this.pulse.c};return this.pulse={},l}tick(t){for(let e of Us)this.btn[e].flash>0&&(this.btn[e].flash-=t)}};var fn=(i,t)=>i*Math.pow(2,t/12),Hg={root:196,scale:[0,2,4,7,9,12,14,16],beat:.24,mel:[4,-1,5,4,2,-1,1,-1,2,-1,4,-1,0,-1,-1,-1,4,-1,5,7,6,-1,5,-1,4,2,1,-1,2,-1,-1,-1],bl:[0,0,5,5,3,3,4,4]},ha=class{constructor(){this.ac=null,this.on=!0,this.cool={},this.step=0,this.nextBeat=0,this.music=!1,this.wind=null}kick(){try{let t=this.ac,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,22050),e.connect(t.destination),e.start(0),t.state!=="running"&&t.resume()}catch{}}unlock(){if(this.ac){if(this.ac.state!=="running"){try{this.ac.resume()}catch{}this.kick()}return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ac=new t;this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-12,this.comp.ratio.value=4,this.comp.connect(e.destination),this.master=e.createGain(),this.master.gain.value=this.on?.9:0,this.master.connect(this.comp),this.out=e.createGain(),this.out.gain.value=1,this.out.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=.2,this.mus.connect(this.master);let n=e.sampleRate*2,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0),o=0;for(let a=0;a<n;a++){let l=Math.random()*2-1;o=o*.6+l*.4,r[a]=a%2?l:o}this.noise=s,this.nextBeat=e.currentTime+.2,this.makeBeds(),this.kick()}catch{this.ac=null}}makeBeds(){let t=this.ac,e=(n,s,r)=>{let o=t.createBufferSource();o.buffer=this.noise,o.loop=!0;let a=t.createBiquadFilter();a.type=n,a.frequency.value=s,a.Q.value=r;let l=t.createGain();return l.gain.value=0,o.connect(a),a.connect(l),l.connect(this.out),o.start(),{f:a,g:l}};this.wind=e("lowpass",400,.7),this.carve=e("bandpass",2600,1.4),this.crowd=e("bandpass",900,.6)}setOn(t){this.on=t,this.master&&(this.master.gain.value=t?.9:0)}pause(){this.ac&&this.ac.state==="running"&&this.ac.suspend()}resume(){this.ac&&this.ac.state==="suspended"&&this.ac.resume()}ok(t,e){if(!this.ac)return!1;let n=this.ac.currentTime;return(this.cool[t]||0)>n?!1:(this.cool[t]=n+e,!0)}tone(t,e,n,s,r=.3,o=0,a){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,o),c=this.ac.createOscillator(),h=this.ac.createGain();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+s),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),l+Math.min(.012,s*.2)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h),h.connect(a||this.out),c.start(l),c.stop(l+s+.03)}hiss(t,e,n=2e3,s="bandpass",r=0,o=1.2){if(!this.ac)return;let a=this.ac.currentTime+Math.max(0,r),l=this.ac.createBufferSource(),c=this.ac.createBiquadFilter(),h=this.ac.createGain();l.buffer=this.noise,c.type=s,c.frequency.value=n,c.Q.value=o,h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(1e-4,a+t),l.connect(c),c.connect(h),h.connect(this.out),l.start(a,Math.random()),l.stop(a+t+.03)}bed(t,e,n,s){if(!this.ac||!this.wind)return;let r=this.ac.currentTime,o=Math.min(1,t/32);this.wind.g.gain.setTargetAtTime(.02+o*o*.42,r,.08),this.wind.f.frequency.setTargetAtTime(250+o*1500+(n?500:0),r,.1),this.carve.g.gain.setTargetAtTime(n?0:Math.min(.32,e*.28*Math.min(1,t/8)+Math.min(1,t/25)*.03),r,.05),this.carve.f.frequency.setTargetAtTime(1800+e*1800,r,.05),this.crowd.g.gain.setTargetAtTime(s*.35,r,.3)}quiet(){if(!this.ac||!this.wind)return;let t=this.ac.currentTime;for(let e of[this.wind,this.carve,this.crowd])e.g.gain.setTargetAtTime(0,t,.15)}beep(t){this.tone("square",t?1320:880,t?1320:880,t?.5:.16,.12)}event(t){if(!(!this.ac||!this.on))switch(t){case"gate":this.ok("gate",.05)&&this.tone("triangle",1500,1700,.05,.05);break;case"pole":this.ok("pole",.06)&&(this.tone("square",520,260,.07,.14),this.hiss(.08,.2,1800,"bandpass",0,3));break;case"miss":this.tone("sawtooth",300,150,.35,.12);break;case"net":this.ok("net",.3)&&(this.hiss(.3,.35,700,"lowpass"),this.tone("sine",140,70,.3,.2));break;case"takeoff":this.hiss(.18,.18,3200,"highpass");break;case"land":this.tone("sine",150,60,.22,.4),this.hiss(.25,.4,1200,"lowpass");break;case"rough":this.tone("sine",120,50,.3,.5),this.hiss(.35,.5,900,"lowpass");break;case"crash":this.tone("sine",110,40,.5,.5);for(let e=0;e<5;e++)this.hiss(.16,.4,600+e*300,"lowpass",e*.13);break;case"split":this.tone("sine",1760,1760,.12,.08),this.tone("sine",2349,2349,.12,.06,.1);break;case"finish":this.tone("square",988,988,.12,.1),this.tone("square",1319,1319,.3,.1,.12),this.roar(1);break;case"tele":this.tone("triangle",784,1175,.18,.12);break;case"pop":this.tone("sine",220,440,.12,.18),this.hiss(.15,.2,2500,"highpass");break;case"grab":this.ok("grab",.3)&&this.tone("triangle",660,880,.08,.08);break;case"rotate":this.ok("rot",.11)&&this.hiss(.06,.08,5200,"highpass");break;case"click":this.tone("triangle",900,1200,.05,.1);break;case"back":this.tone("triangle",700,500,.06,.08);break}}roar(t=1){if(this.ac){for(let[e,n]of[[700,.35],[1600,.2]]){let s=this.ac.currentTime,r=this.ac.createBufferSource(),o=this.ac.createBiquadFilter(),a=this.ac.createGain();r.buffer=this.noise,r.loop=!0,o.type="bandpass",o.frequency.value=e,o.Q.value=.8,a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(n*t,s+.4),a.gain.exponentialRampToValueAtTime(1e-4,s+3.2),r.connect(o),o.connect(a),a.connect(this.out),r.start(s),r.stop(s+3.3)}for(let e=0;e<3;e++){let n=1800+Math.random()*900;this.tone("sine",n,n*1.3,.25,.04*t,.3+e*.4+Math.random()*.2)}}}fanfare(t){if(!this.ac)return;({1:[0,4,7,12,7,12,16],2:[0,4,7,9,7,12],3:[0,3,7,10,12]}[t]||[0,2,4,2,0]).forEach((s,r)=>{this.tone("square",fn(523,s),fn(523,s),.22,.07,r*.14),this.tone("triangle",fn(262,s),fn(262,s),.3,.1,r*.14)}),t&&t<=3&&this.roar(1.1)}setMusic(t){this.music=t,t&&(this.step=0)}tick(){if(!this.ac||this.ac.state!=="running"||!this.music||!this.on)return;let t=Hg,e=t.beat,n=this.ac;for(this.nextBeat<n.currentTime-.3&&(this.nextBeat=n.currentTime+.05);this.nextBeat<n.currentTime+.25;){let s=this.nextBeat,r=this.step%t.mel.length,o=t.mel[r],a=s-n.currentTime;if(o>=0&&this.tone("triangle",fn(t.root*2,t.scale[o]),fn(t.root*2,t.scale[o]),e*1.8,.07,a,this.mus),r%4===0){let l=t.bl[r/4%t.bl.length];this.tone("sine",fn(t.root/2,t.scale[l]),fn(t.root/2,t.scale[l]),e*3.6,.16,a,this.mus)}r%8===4&&this.tone("sine",fn(t.root*8,t.scale[(r>>3)%5]),fn(t.root*8,t.scale[(r>>3)%5]),.6,.02,a,this.mus),this.nextBeat+=e,this.step++}}};var Gg='"Trebuchet MS", "Segoe UI", system-ui, sans-serif';function Jn(i){if(!isFinite(i))return"--";let t=Math.floor(i/60),e=i-t*60;return t?`${t}:${e.toFixed(2).padStart(5,"0")}`:e.toFixed(2)}var ua=class{constructor(t){this.c=t,this.g=t.getContext("2d"),this.W=1,this.H=1,this.dpr=1,this.msgs=[],this.big=null,this.safe={t:0,b:0,l:0,r:0}}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.c.width=Math.round(t*n),this.c.height=Math.round(e*n)}clear(){let t=this.g;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.c.width,this.c.height)}msg(t,e="#fff",n=1.6,s=26){this.msgs.push({text:t,color:e,t:n,t0:n,size:s}),this.msgs.length>4&&this.msgs.shift()}bigText(t,e="#fff",n=.9){this.big={text:t,color:e,t:n,t0:n}}tick(t){for(let e of this.msgs)e.t-=t;this.msgs=this.msgs.filter(e=>e.t>0),this.big&&(this.big.t-=t,this.big.t<=0&&(this.big=null))}text(t,e,n,s,r="#fff",o="left",a=900,l=!0){let c=this.g;c.font=`${a} ${s}px ${Gg}`,c.textAlign=o,c.textBaseline="middle",l&&(c.lineWidth=Math.max(3,s*.16),c.strokeStyle="rgba(8,12,28,0.75)",c.lineJoin="round",c.strokeText(t,e,n)),c.fillStyle=r,c.fillText(t,e,n)}panel(t,e,n,s,r=12,o=.45){let a=this.g;a.fillStyle=`rgba(8,14,34,${o})`,a.beginPath(),a.roundRect?a.roundRect(t,e,n,s,r):a.rect(t,e,n,s),a.fill()}draw(t,e,n){let s=this.g;this.clear(),s.setTransform(this.dpr,0,0,this.dpr,0,0);let r=this.W,o=this.H,a=this.safe,l=Math.min(r,o)<430;if(t){let h=a.t+12;if(t.kind==="race"){if(this.panel(r/2-96,h,192,58,14),this.text(t.title,r/2,h+14,12,"#bcd2ff","center",800,!1),this.text(Jn(t.time),r/2,h+38,28,t.penalty?"#ffd27a":"#fff","center"),t.penalty&&this.text(`+${t.penalty.toFixed(0)} s`,r/2+100,h+38,16,"#ff8a6a","left"),this.panel(a.l+10,h,104,58,14),this.text(`${Math.round(t.speed*3.6)}`,a.l+62,h+26,26,"#fff","center"),this.text("km/h",a.l+62,h+47,11,"#bcd2ff","center",800,!1),t.gates&&(this.panel(a.l+10,h+66,104,30,10),this.text(`Gate ${Math.min(t.gate+1,t.gates)}/${t.gates}`,a.l+62,h+81,13,"#fff","center",800,!1)),t.split){let u=t.split,d=Math.min(1,u.t/.3),f=h+70;s.globalAlpha=Math.min(1,u.t),this.panel(r/2-100,f,200,36,12,.55*d);let g=u.delta<=0;this.text(`${u.label}  ${g?"\u2212":"+"}${Math.abs(u.delta).toFixed(2)}`,r/2,f+18,18,g?"#7dffa8":"#ff8a8a","center"),s.globalAlpha=1}if(t.progress!=null){let u=r-a.r-18,d=h+60,f=Math.min(o*.55,d+220);s.strokeStyle="rgba(255,255,255,0.5)",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(u,d),s.lineTo(u,f),s.stroke(),t.ghost!=null&&(s.fillStyle="rgba(140,200,255,0.9)",s.beginPath(),s.arc(u,d+(f-d)*t.ghost,5,0,7),s.fill()),s.fillStyle=t.color||"#f3b521",s.beginPath(),s.arc(u,d+(f-d)*t.progress,7,0,7),s.fill(),s.strokeStyle="#111",s.lineWidth=2,s.stroke()}}else if(t.kind==="jump")this.panel(r/2-110,h,220,58,14),this.text(t.title,r/2,h+14,12,"#bcd2ff","center",800,!1),t.phase==="flight"||t.phase==="outrun"?this.text(`${t.dist.toFixed(1)} m`,r/2,h+38,28,"#fff","center"):this.text(`${Math.round(t.speed*3.6)} km/h`,r/2,h+38,26,"#fff","center"),this.text(`K ${t.K}   HS ${t.HS}   to lead ${t.lead.toFixed(1)} m`,r/2,h+72,13,"#fff","center",800),t.wind!=null&&this.text(`Wind ${t.wind>0?"\u2192":"\u2190"} ${Math.abs(t.wind).toFixed(1)}`,a.l+16,h+22,14,"#bcd2ff","left",800),t.phase==="flight"&&this.balance(t.bal,r/2,o*.3);else if(t.kind==="air"&&(this.panel(r/2-110,h,220,58,14),this.text(t.title,r/2,h+14,12,"#bcd2ff","center",800,!1),t.phase==="air"?this.text(t.trick,r/2,h+38,l?20:24,"#fff","center"):this.text(`${Math.round(t.speed*3.6)} km/h`,r/2,h+38,26,"#fff","center"),t.toBeat!=null&&this.text(`To lead: ${t.toBeat.toFixed(1)}`,r/2,h+72,13,"#fff","center",800),t.phase==="air")){let u=r/2,d=o*.28,f=30;s.lineWidth=6,s.strokeStyle="rgba(255,255,255,0.25)",s.beginPath(),s.arc(u-44,d,f,0,7),s.stroke(),s.beginPath(),s.arc(u+44,d,f,0,7),s.stroke();let g=t.spin,_=t.flip;s.strokeStyle=t.spinOk?"#7dffa8":"#ffd27a",s.beginPath(),s.arc(u-44,d,f,-Math.PI/2,-Math.PI/2+Math.abs(g)%(Math.PI*2)*Math.sign(g||1),g<0),s.stroke(),s.strokeStyle=t.flipOk?"#7dffa8":"#ffd27a",s.beginPath(),s.arc(u+44,d,f,-Math.PI/2,-Math.PI/2+_%(Math.PI*2)),s.stroke(),this.text(`${Math.round(Math.abs(g)*180/Math.PI)}\xB0`,u-44,d,13,"#fff","center",800),this.text(`${Math.round(_*180/Math.PI)}\xB0`,u+44,d,13,"#fff","center",800),this.text("SPIN",u-44,d+f+14,11,"#bcd2ff","center",800,!1),this.text("FLIP",u+44,d+f+14,11,"#bcd2ff","center",800,!1)}if(t.hint){let u=o*(o>r?.62:.7);this.panel(r/2-Math.min(r*.45,190),u-20,Math.min(r*.9,380),40,14,.5),this.text(t.hint,r/2,u,l?14:16,"#fff","center",800,!1)}}let c=o*.42;for(let h of this.msgs){let u=h.t/h.t0,d=(1-u)*24;s.globalAlpha=Math.min(1,u*3),this.text(h.text,r/2,c-d,h.size,h.color,"center"),c+=h.size+10}if(s.globalAlpha=1,this.big){let h=this.big.t/this.big.t0,u=1+(1-h)*.4;s.globalAlpha=Math.min(1,h*2.5),this.text(this.big.text,r/2,o*.36,Math.min(r*.22,110)*u,this.big.color,"center"),s.globalAlpha=1}n&&e&&this.controls(e)}balance(t,e,n){let s=this.g,r=180,o=14;this.panel(e-r/2-10,n-26,r+20,52,12,.4);let a=s.createLinearGradient(e-r/2,0,e+r/2,0);a.addColorStop(0,"#ff5a5a"),a.addColorStop(.3,"#ffd27a"),a.addColorStop(.5,"#7dffa8"),a.addColorStop(.7,"#ffd27a"),a.addColorStop(1,"#ff5a5a"),s.fillStyle=a,s.fillRect(e-r/2,n-o/2,r,o);let l=e+Math.max(-1,Math.min(1,t/1.25))*r/2;s.fillStyle="#fff",s.beginPath(),s.moveTo(l,n-12),s.lineTo(l-8,n-22),s.lineTo(l+8,n-22),s.fill(),s.fillRect(l-2,n-10,4,20),this.text("BALANCE",e,n+18,11,"#fff","center",800,!1)}controls(t){let e=this.g,n=t.pad,s=t.R,r=n.bx,o=n.by;e.globalAlpha=n.on?.9:.5,e.fillStyle="rgba(10,18,40,0.35)",e.strokeStyle="rgba(255,255,255,0.7)",e.lineWidth=3,e.beginPath(),e.roundRect?e.roundRect(r-s*1.05,o-s*.34,s*2.1,s*.68,s*.34):e.rect(r-s,o-s*.3,s*2,s*.6),e.fill(),e.stroke();let a=r+Math.max(-s*.95,Math.min(s*.95,n.x-r));e.fillStyle="rgba(255,255,255,0.92)",e.beginPath(),e.arc(a,o,s*.3,0,7),e.fill(),this.text("\u2039  STEER  \u203A",r,o+s*.58,12,"#fff","center",800),e.globalAlpha=1;for(let c of["a","b","c"]){let h=t.btn[c];if(!h.show||!h.label)continue;let u=h.down||h.flash>0;e.fillStyle=u?"rgba(255,210,80,0.9)":c==="a"?"rgba(255,255,255,0.28)":"rgba(255,255,255,0.22)",e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=3,e.beginPath(),e.arc(h.x,h.y,h.r,0,7),e.fill(),e.stroke(),this.text(h.label,h.x,h.y,c==="a"?Math.min(20,h.r*.42):13,u?"#1b1b1b":"#fff","center",900,!u)}let l=t.btn.pause;e.fillStyle="rgba(10,18,40,0.45)",e.beginPath(),e.arc(l.x,l.y,l.r,0,7),e.fill(),e.fillStyle="#fff",e.fillRect(l.x-7,l.y-9,5,18),e.fillRect(l.x+2,l.y-9,5,18)}};var sn=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Tn=["\u{1F947}","\u{1F948}","\u{1F949}"],Ds={dh:"\u26F7\uFE0F",sg:"\u{1F3D4}\uFE0F",gs:"\u{1F6A9}",sl:"\u{1F38C}",sj:"\u{1FA82}",ba:"\u{1F300}"},pl=i=>i+["th","st","nd","rd"][i%100>10&&i%100<14?0:i%10<4?i%10:0],da=class{constructor(t){this.g=t,this.el=document.getElementById("ui"),this.visible=!1,this.screen=null,this.stack=[],this.el.addEventListener("click",e=>{let n=e.target.closest("[data-act]");n&&(this.g.sound.unlock(),this.g.sound.event("click"),this.act(n.dataset.act,n.dataset.v,n))}),this.el.addEventListener("input",e=>{if(e.target.id==="nm"&&(this.g.S.name=e.target.value.slice(0,14)||"Racer",this.g.applySettings()),e.target.id==="sens"){this.g.S.sens=+e.target.value,this.g.applySettings();let n=document.getElementById("sensv");n&&(n.textContent=(+e.target.value).toFixed(1)+"\xD7")}})}show(t){this.screen=t,this.visible=!0;let e=this[t]?this[t]():"";this.el.className="menu"+(t==="pause"||t==="results"?" dim":""),this.el.innerHTML=e,this.el.scrollTop=0}hide(){this.visible=!1,this.screen=null,this.el.className="",this.el.innerHTML=""}back(){let t=this.screen;if(t==="pause")return this.g.resume();if(t==="results")return this.act("menu");if(t!=="title"){if(t==="settings"&&this.g.paused)return this.show("pause");this.show("title")}}act(t,e){let n=this.g;switch(t){case"events":this.show("events");break;case"champ":this.show("champ");break;case"newchamp":n.newChamp(),this.show("champ");break;case"champgo":{let s=n.nextChampEvent();s&&n.startEvent(s.id,"champ");break}case"play":n.startEvent(e,"single");break;case"records":this.show("records");break;case"settings":this.show("settings");break;case"help":this.show("help");break;case"title":this.show("title");break;case"resume":n.resume();break;case"restart":n.restart();break;case"quit":n.quit();break;case"retry":n.restart();break;case"menu":n.quit();break;case"set":{let[s,r]=e.split(":");n.S[s]=r==="true"?!0:r==="false"?!1:r,n.applySettings(),this.show("settings");break}case"abandon":(!window.confirm||window.confirm("Start over? This championship will be lost."))&&(n.champ=null,n.saveP(),this.show("champ"));break;case"reset":(!window.confirm||window.confirm("Clear all records, ghosts and medals?"))&&(n.P.best={},n.P.ghosts={},n.P.bestSplits={},n.P.medals={gold:0,silver:0,bronze:0},n.P.champs=0,n.P.runs=0,n.P.bestDist=0,n.saveP(),this.show("records"));break}}title(){let t=this.g.P,e=t.medals,n=this.g.champ;return`<div class="title">
      <div class="logo"><span>SNOWCROWN</span><small>Winter Alpine Games</small></div>
      <div class="col">
        <button class="big gold" data-act="champ">\u{1F3C6} Championship${n&&!n.finished&&n.done.length?` <em>\xB7 ${n.done.length}/6</em>`:""}</button>
        <button class="big" data-act="events">\u26F7\uFE0F Single Event</button>
        <div class="row"><button data-act="records">Records</button><button data-act="settings">Settings</button><button data-act="help">How to play</button></div>
        <div class="foot">${Tn[0]} ${e.gold}  ${Tn[1]} ${e.silver}  ${Tn[2]} ${e.bronze}${t.champs?`  \xB7  \u{1F3C6} ${t.champs}`:""}  \xB7  ${sn(this.g.S.name)} #9  \xB7  v${"1.0"}</div>
      </div></div>`}events(){let t=this.g.P,e=Xn.map(n=>{let s=t.best[n.id],r=s==null?"No record yet":n.kind==="race"?`Best ${Jn(s)}`:`Best ${s.toFixed(1)} pts`;return`<button class="ev" data-act="play" data-v="${n.id}"><i>${Ds[n.id]}</i><span><b>${n.name}</b><small>${sn(n.blurb)}</small><em>${r}</em></span></button>`}).join("");return`<div class="page"><button class="small back" data-act="title">\u2039 Back</button><h2>Single Event</h2>
      <p class="sub">Race the clock against seven rivals. Difficulty: <b>${qn[this.g.S.difficulty].name}</b> (change it in Settings).</p>${e}</div>`}champ(){let t=this.g,e=t.champ;if(!e)return`<div class="page"><button class="small back" data-act="title">\u2039 Back</button><h2>Championship</h2>
        <p class="sub">All six events in a row against seven rivals. Points for every place (25, 18, 15, 12, 10, 8, 6, 5). Most points after Big Air takes the Snowcrown.</p>
        <div class="tip">Difficulty: <b>${qn[t.S.difficulty].name}</b>. Rookie gives you room to learn; Legend rivals are flawless.</div>
        <button class="big gold" data-act="newchamp">Start the championship</button>
        ${this.rivalList()}</div>`;let n=t.champTable(),s=t.nextChampEvent(),r=Xn.map(a=>{let l=e.results[a.id];return`<div class="evr${l?" done":""}${s&&s.id===a.id?" next":""}"><i>${Ds[a.id]}</i><b>${a.name}</b><span>${l?(l.place<=3?Tn[l.place-1]+" ":"")+pl(l.place):s&&s.id===a.id?"Next":""}</span></div>`}).join(""),o="";if(e.finished){let a=n[0].you,l=n.findIndex(c=>c.you)+1;o=`<div class="podium">${a?"<b>\u{1F451} You won the Snowcrown!</b>":`<b>You finished ${pl(l)} overall</b>`}<small>${sn(n[0].you?"Champion of the mountain.":n[0].name+" took the crown.")}</small></div>`}return`<div class="page"><button class="small back" data-act="title">\u2039 Back</button><h2>Championship</h2>${o}
      <div class="evs">${r}</div>
      ${s?`<button class="big gold" data-act="champgo">${Ds[s.id]} Go to ${s.name}</button>`:'<button class="big gold" data-act="newchamp">Start a new championship</button>'}
      <h3>Standings</h3>${this.table(n)}
      ${s?'<button class="small" data-act="abandon">Start over</button>':""}</div>`}table(t){return`<div class="tbl">${t.map((e,n)=>`<div class="tr${e.you?" me":""}"><span class="pl">${n+1}</span>${this.flag(e)}<span class="nm">${sn(e.name)}</span><span class="md">${e.medals[0]?"\u{1F947}"+e.medals[0]:""}${e.medals[1]?" \u{1F948}"+e.medals[1]:""}${e.medals[2]?" \u{1F949}"+e.medals[2]:""}</span><b>${e.pts}</b></div>`).join("")}</div>`}flag(t){if(t.you){let n=mi.find(s=>s.id===this.g.S.color)||mi[0];return`<i class="fl" style="background:linear-gradient(90deg,${n.c1} 50%,${n.c2} 50%)"></i>`}let e=Kr[t.team];return e?`<i class="fl" style="background:linear-gradient(90deg,${e.c1} 50%,${e.c2} 50%)" title="${sn(e.name)}"></i>`:'<i class="fl"></i>'}rivalList(){return`<h3>Your rivals</h3><div class="tbl">${Rs.map(t=>`<div class="tr">${this.flag(t)}<span class="nm">${sn(t.name)}</span><span class="md">${sn(Kr[t.team].name)}</span></div>`).join("")}</div>`}results(){let t=this.g,e=t.run,n=e.list,s=n.find(f=>f.you),r=e.ev,o=s.place<=3?`<div class="medal m${s.place}">${Tn[s.place-1]}</div>`:"",a="",l="";if(e.kind==="race"){a=Jn(s.time);let f=e.R,g=[];f.missed&&g.push(`${f.missed} missed gate${f.missed>1?"s":""} (+${f.penalty} s)`),f.gateHits&&g.push(`${f.gateHits} pole${f.gateHits>1?"s":""} clipped`),l=g.join(" \xB7 ")||"Clean run, every gate made"}else if(e.kind==="jump"){let f=e.score;a=`${f.total.toFixed(1)} pts`,l=`${e.J.dist.toFixed(1)} m \xB7 style ${f.marks.join(" / ")}${e.J.tele&&!e.J.fell?" \xB7 telemark":""}${e.J.fell?" \xB7 fall":""}`}else{let f=e.score;a=`${f.total.toFixed(1)} pts`,l=`${sn(f.name)}${f.crash?" \xB7 crashed":""} \xB7 judges ${f.judges.map(g=>g.toFixed(1)).join(" / ")}`}let c=n.map(f=>{let g=e.kind==="race"?f.dnf?"DNF":Jn(f.time):e.kind==="jump"?`${f.score.toFixed(1)} <small>${f.dist.toFixed(1)} m</small>`:`${f.score.toFixed(1)} <small>${sn(f.trick||"")}</small>`,_=e.kind==="race"&&f.place>1&&isFinite(f.time)?`<small>+${(f.time-n[0].time).toFixed(2)}</small>`:"";return`<div class="tr${f.you?" me":""}"><span class="pl">${f.place<=3?Tn[f.place-1]:f.place}</span>${this.flag(f)}<span class="nm">${sn(f.name)}</span><span class="val">${g} ${_}</span></div>`}).join(""),h=t.mode==="champ"&&t.champ,u=h?t.nextChampEvent():null,d=h?`${u?`<button class="big gold" data-act="champgo">${Ds[u.id]} Next: ${u.name}</button>`:'<button class="big gold" data-act="champ">\u{1F3C6} Final standings</button>'}
         <div class="row"><button data-act="champ">Standings</button><button data-act="menu">Menu</button></div>`:'<button class="big gold" data-act="retry">\u21BB Try again</button><div class="row"><button data-act="events">Other events</button><button data-act="menu">Menu</button></div>';return`<div class="page results">${o}<h2>${r.name}</h2>
      <div class="score">${a}</div><div class="rank">${pl(s.place)} place${e.pb?' \xB7 <span class="nb">New personal best!</span>':""}</div>
      <p class="sub">${l}</p>
      <div class="tbl">${c}</div>
      ${h?`<p class="sub">+${s.pts} championship points</p>`:""}
      ${d}</div>`}pause(){return`<div class="pause"><h2>Paused</h2>
      <button class="big" data-act="resume">Resume</button>
      <button data-act="restart">Restart run</button>
      <button data-act="settings">Settings</button>
      <button data-act="quit">Quit to menu</button></div>`}records(){let t=this.g.P,e=t.medals,n=Xn.map(s=>{let r=t.best[s.id];return`<div class="tr"><span class="pl">${Ds[s.id]}</span><span class="nm">${s.name}</span><span class="val">${r==null?"\u2014":s.kind==="race"?Jn(r):r.toFixed(1)+" pts"}</span></div>`}).join("");return`<div class="page"><button class="small back" data-act="title">\u2039 Back</button><h2>Records</h2>
      <div class="grid"><div><b>${Tn[0]} ${e.gold}</b><small>Gold</small></div><div><b>${Tn[1]} ${e.silver}</b><small>Silver</small></div><div><b>${Tn[2]} ${e.bronze}</b><small>Bronze</small></div><div><b>\u{1F3C6} ${t.champs||0}</b><small>Crowns</small></div></div>
      <div class="tbl">${n}</div>
      <p class="sub">Longest ski jump: ${t.bestDist?t.bestDist.toFixed(1)+" m":"\u2014"} \xB7 Runs: ${t.runs||0}</p>
      <p class="sub">Your best race runs come back as a blue ghost to chase (turn it off in Settings).</p>
      <button class="small" data-act="reset">Clear records</button></div>`}seg(t,e){let n=this.g.S;return`<div class="seg">${e.map(([s,r])=>`<button class="${String(n[t])===String(s)?"on":""}" data-act="set" data-v="${t}:${s}">${r}</button>`).join("")}</div>`}settings(){let t=this.g.S,e=this.g.paused,n=this.g.input.hasTilt();return`<div class="page"><button class="small back" data-act="${e?"resume":"title"}">\u2039 ${e?"Back to the run":"Back"}</button><h2>Settings</h2>
      <div class="set"><span>Your name</span><input id="nm" maxlength="14" value="${sn(t.name)}"></div>
      <div class="set"><span>Suit colour</span><div class="seg">${mi.map(s=>`<button class="sw${t.color===s.id?" on":""}" data-act="set" data-v="color:${s.id}"><i style="background:linear-gradient(135deg,${s.c1} 55%,${s.c2} 55%)"></i></button>`).join("")}</div></div>
      <div class="set"><span>Difficulty</span>${this.seg("difficulty",[["rookie","Rookie"],["pro","Pro"],["legend","Legend"]])}</div>
      <div class="set"><span>Camera</span>${this.seg("camera",[["iso","High 3/4 view"],["chase","Behind"]])}</div>
      <div class="set"><span>Steering</span>${this.seg("steer",[["touch","Thumb pad"],["tilt","Tilt phone"]])}${t.steer==="tilt"&&!n?'<p class="sub">No tilt sensor found yet; the thumb pad still works.</p>':""}</div>
      <div class="set"><span>Steering strength <b id="sensv">${(+t.sens).toFixed(1)}\xD7</b></span><input id="sens" type="range" min="0.6" max="1.8" step="0.1" value="${t.sens}"></div>
      <div class="set"><span>Tuck in races</span>${this.seg("tuck",[["hold","Hold the button"],["auto","Automatic"]])}</div>
      <div class="set"><span>Time of day</span>${this.seg("time",[["random","Mix"],...Object.entries(Sh).map(([s,r])=>[s,r.name])])}</div>
      <div class="set"><span>Weather</span>${this.seg("weather",[["random","Mix"],...Object.entries(Eh).map(([s,r])=>[s,r.name])])}</div>
      <div class="set"><span>Graphics</span>${this.seg("quality",[["low","Fast"],["medium","Balanced"],["high","Best"]])}<p class="sub">Shadows change the next time the app starts.</p></div>
      <div class="set"><span>Controls side</span>${this.seg("swap",[[!1,"Steer left"],[!0,"Steer right"]])}</div>
      <div class="set"><span>Best-run ghost</span>${this.seg("ghost",[[!0,"On"],[!1,"Off"]])}</div>
      <div class="set"><span>Sound</span>${this.seg("sound",[[!0,"On"],[!1,"Off"]])}</div>
      <div class="set"><span>Vibration</span>${this.seg("vibe",[[!0,"On"],[!1,"Off"]])}</div>
    </div>`}help(){return`<div class="page help"><button class="small back" data-act="title">\u2039 Back</button><h2>How to play</h2>
      <h3>\u26F7\uFE0F Downhill, Super-G, Giant Slalom, Slalom</h3>
      <p>Put your left thumb anywhere on the left half and slide it left or right to steer. Hold <b>TUCK</b> (or anywhere on the right half) to cut through the air. You go faster, but your turns get wider.</p>
      <p>Pass every gate on the side of its turning pole. A missed gate costs 3 seconds. Hard steering skids and scrubs speed, so carve with light, early turns. Land jumps straight, and don't steer hard in the air.</p>
      <h3>\u{1FA82} Ski Jump</h3>
      <p>Ride the in-run, then tap <b>JUMP</b> right at the edge of the table. Too early or too late and you lose spring. In the air, steer against the wobble to keep the balance bar green. Tap <b>LAND</b> just before you touch down for a telemark and better style marks.</p>
      <p>K is the 120 m line; every metre past it is worth 1.8 points. Past 146 m without a telemark is a fall.</p>
      <h3>\u{1F300} Big Air</h3>
      <p>Tap <b>POP</b> at the lip. In the air, steer to spin, hold <b>FLIP</b> to flip, hold <b>GRAB</b> to grab. Let go in time so the spin finishes on a half turn and the flip on a full turn, or you crash. Land on the steep part, not the knuckle.</p>
      <h3>\u{1F3C6} Championship</h3>
      <p>All six events against seven rivals. Points for every place; most points wins the Snowcrown.</p>
      <p class="sub">Keyboard: A/D or arrows steer, Space = big button, J = flip, K = grab, Esc = pause. Game controllers work too.</p></div>`}};var is=1/60,Xg=9.81,qg=[25,18,15,12,10,8,6,5],Ns=new I,lu=new I,fe=(i,t,e)=>i+(t-i)*e,Os=(i,t,e)=>Math.max(t,Math.min(e,i));function xi(i){try{window.SnowNative?window.SnowNative.vibrate(i):navigator.vibrate&&navigator.vibrate(i)}catch{}}var ml=class{constructor(){this.S=Ph(),this.P=Lh(),this.sceneEl=document.getElementById("scene"),this.hudEl=document.getElementById("hud"),this.env=new na(this.sceneEl,this.S),this.hud=new ua(this.hudEl),this.input=new ca(this.hudEl),this.input.onPause=()=>this.pause(),this.input.vib=e=>{this.S.vibe&&xi(e)},this.sound=new ha,this.sound.setOn(this.S.sound),this.spray=new ia(this.env.scene,Math.round(1400*(this.env.q.spray||1))),this.tracks=new sa(this.env.scene,900),this.confetti=new ra(this.env.scene,400),this.player=new Cs(this.colors(),{}),this.player.setBib(Qh(9)),this.ghost=new Cs({c1:"#9fd4ff",c2:"#dff2ff"}),this.ghost.root.traverse(e=>{e.material&&(e.material=e.material.clone(),e.material.transparent=!0,e.material.opacity=.35,e.material.depthWrite=!1,e.castShadow=!1)}),this.env.scene.add(this.player.root),this.env.scene.add(this.ghost.root),this.ghost.root.visible=!1,this.courses={},this.pars={},this.world=null,this.worldKey=null,this.state="menu",this.run=null,this.t=0,this.acc=0,this.last=0,this.paused=!1,this.camPos=new I(0,30,-40),this.camLook=new I,this.shake=0,this.champ=this.P.champ||null,this.ui=new da(this),this.resize(),window.addEventListener("resize",()=>this.resize()),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>this.resize());let t=()=>this.sound.unlock();window.addEventListener("pointerdown",t,!0),window.addEventListener("keydown",t,!0),window.__snowNativePause=()=>{(this.state==="run"||this.state==="intro"||this.state==="count")&&this.pause(),this.sound.pause()},window.__snowNativeResume=()=>{this.sound.resume(),this.last=performance.now()},window.__snowBack=()=>this.back(),document.addEventListener("visibilitychange",()=>{document.hidden?window.__snowNativePause():window.__snowNativeResume()}),this.menuScene(),this.ui.show("title"),this.sound.setMusic(!0),requestAnimationFrame(e=>this.frame(e))}colors(){let t=mi.find(e=>e.id===this.S.color)||mi[0];return{c1:t.c1,c2:t.c2}}applySettings(){Ih(this.S),this.sound.setOn(this.S.sound);let t=this.colors();this.player.setColors(t.c1,t.c2),this.env.setQuality(this.S),this.resize()}saveP(){this.P.champ=this.champ,Uh(this.P)}resize(){let t=window.innerWidth,e=window.innerHeight,n=Math.min(2,window.devicePixelRatio||1);this.W=t,this.H=e,this.env.resize(t,e),this.hud.resize(t,e,n);let s=document.getElementById("safeprobe");s||(s=document.createElement("div"),s.id="safeprobe",s.style.cssText="position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",document.body.appendChild(s));let r=getComputedStyle(s),o=l=>parseFloat(r[l])||0,a={t:o("paddingTop"),b:o("paddingBottom"),l:o("paddingLeft"),r:o("paddingRight")};this.hud.safe=a,this.input.layout(t,e,this.S,a),this.spray.setScale(e*Math.min(this.env.q.px,window.devicePixelRatio||1))}course(t){return this.courses[t]||(this.courses[t]=Dh(t))}par(t){if(!this.pars[t]){let e=zh(this.course(t));this.pars[t]=isFinite(e.time)?e.time:60}return this.pars[t]}pickLook(){let t=this.S.time,e=this.S.weather,n=Math.random;if(t==="random"){let s=n();t=s<.25?"morning":s<.6?"midday":s<.82?"golden":"night"}return e==="random"&&(e=n()<.25?"snow":"clear"),{time:t,weather:e}}buildVenue(t,e){let n=`${t}|${e.time}|${e.weather}|${this.S.quality}`;if(this.env.setLook(e.time,e.weather),this.worldKey===n&&this.world)return;this.world&&(this.world.dispose(),this.world=null);let s=As[t];s.kind==="race"?this.world=su(this.course(t),this.env):s.kind==="jump"?(this.hill=this.hill||kh(),this.world=au(this.hill,this.env)):(this.kicker=this.kicker||Wh(),this.world=ou(this.kicker,this.env)),this.worldKey=n,this.look=e}menuScene(){this.buildVenue("dh",this.look||{time:"golden",weather:"clear"});let t=this.course("dh");this.player.root.visible=!0,this.ghost.root.visible=!1;let e=46;this.player.root.position.set(t.cx(e),t.H(t.cx(e),e),e),this.player.root.rotation.set(0,0,0),this.player.body.rotation.set(0,0,0),this.player.spinG.rotation.set(0,0,0),this.player.setPose({crouch:.5,tuck:.9,lean:0,plant:0,vee:0,tele:0,grab:0,armsUp:0,wob:0},1),this.state="menu",this.run=null,this.menuT=0,this.input.active=!1,this.spray.clear(),this.tracks.clear(),this.sound.quiet()}startEvent(t,e="single"){let n=As[t];this.mode=e,this.eventId=t;let s=this.pickLook();this.buildVenue(t,s),this.spray.clear(),this.tracks.clear(),this.hud.msgs=[],this.hud.big=null,this.player.root.visible=!0,this.player.root.rotation.set(0,0,0),this.player.body.rotation.set(0,0,0),this.player.spinG.rotation.set(0,0,0),this.player.setPose({crouch:.3,tuck:0,lean:0,plant:0,vee:0,tele:0,grab:0,armsUp:0,wob:0},1),this.ghost.root.visible=!1;let r={id:t,ev:n,kind:n.kind,t:0,phase:"intro",introT:0,countT:0,steps:0,rec:[],ended:!1,endT:0,excite:.2};if(n.kind==="race"){r.C=this.course(t),r.R=al(r.C),r.par=this.par(t);let o=this.P.ghosts[t];r.ghost=this.S.ghost&&o&&o.length?o:null,r.ghostTime=this.P.best[t],r.ghostSplits=this.P.bestSplits&&this.P.bestSplits[t],this.input.setLabels("TUCK")}else n.kind==="jump"?(r.H=this.hill,r.J=Hh(r.H,Math.random()*1e6|0),this.input.setLabels("JUMP")):(r.K=this.kicker,r.F=Xh(Math.random()*1e6|0),r.F.y=r.K.inrun(r.K.start),this.input.setLabels("POP"));r.rivals=this.rivalResults(t),this.run=r,this.state="intro",this.input.active=!0,this.input.reset(),this.input.zeroTilt(),this.sound.setMusic(!1),this.paused=!1,this.ui.hide(),this.placeActors(0),this.snapCamera()}rivalResults(t){let e=As[t],n=qn[this.S.difficulty]||qn.pro,s=(Date.now()/1e3|0)+t.charCodeAt(0)*31,r=he(s),o=[];for(let a of Rs){let l={name:a.name,team:a.team,skill:a.skill};if(e.kind==="race"){let c=r()<.04;l.time=c?1/0:this.par(t)*n.ai*(1+(1-a.skill)*.9)*(1+(r()-.45)*.022),l.dnf=c}else if(e.kind==="jump"){let c=141*n.aiScore*(.88+.12*a.skill)+(r()-.5)*7,h=Math.min(58.5,52.5+a.skill*4+(r()-.5)*2);l.dist=Math.round((120+(c-h-60)/1.8)*2)/2,l.style=Math.round(h*2)/2,l.score=Math.round((60+(l.dist-120)*1.8+l.style)*10)/10}else{let c=92*n.aiScore*(.86+.14*a.skill)+(r()-.5)*6;l.score=Math.round(Math.min(97,c)*10)/10;let h=[[90,"Double Cork 1080"],[84,"Double Cork 1260"],[78,"Cork 900"],[72,"Back Flip 720"],[66,"720"],[0,"540"]];l.trick=h.find(u=>l.score>=u[0])[1]+(r()<.6?" with a grab":"")}o.push(l)}return o}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Math.min(.05,Math.max(0,(t-(this.last||t))/1e3));this.last=t,this.update(e)}update(t){this.t+=t,this.sound.tick();let e=this.input.read();this.input.tick(t),this.hud.tick(t),this.state==="menu"?this.updateMenu(t):this.run&&!this.paused&&this.updateRun(t,e),this.spray.update(this.paused?0:t),this.confetti.update(this.paused?0:t),this.world&&this.world.update(this.t,t,this.run&&this.run.R,this.run?this.run.excite:.2);let n=this.player.root.position;this.env.follow(n,t),this.env.render();let s=this.run&&!this.paused&&(this.state==="run"||this.state==="count")&&this.uiHidden();this.hud.draw(this.run&&this.state!=="results"&&this.uiHidden()?this.hudInfo():null,this.input,s)}uiHidden(){return!this.ui.visible}updateMenu(t){this.menuT+=t;let e=this.course("dh"),n=this.player.root.position,s=Math.sin(this.menuT*.16),r=n.z-7.5;Ns.set(n.x+s*3,0,r+Math.abs(s)*1.2),Ns.y=Math.max(n.y+3.4+Math.sin(this.menuT*.23)*.5,e.H(Ns.x,Ns.z)+2);let o=n.z+34,a=(e.cx(o)+n.x)/2;this.env.camera.position.copy(Ns),this.env.camera.lookAt(a-s*1.5,e.H(a,o)+1,o),this.player.root.rotation.y=Math.atan2(e.cx(n.z+6)-e.cx(n.z-6),12)*.8-s*.1,this.player.setPose({crouch:.5+Math.sin(this.menuT*1.3)*.04,tuck:.9},.2)}updateRun(t,e){let n=this.run;if(this.state==="intro"){n.introT+=t,(e.aTap||e.bTap||n.introT>3.2)&&(this.state="count",n.countT=0,n.beeps=0,this.snapCamera()),this.introCamera(t),this.placeActors(t);return}if(this.state==="count"){let s=n.countT;n.countT+=t;for(let r of[.4,1.2,2,2.8])if(s<r&&n.countT>=r){let o=r===2.8;this.sound.beep(o),this.hud.bigText(o?"GO!":String(3-Math.round((r-.4)/.8)),o?"#7dffa8":"#fff",o?.8:.7)}n.countT>=2.8&&(this.state="run",this.go()),this.placeActors(t),this.runCamera(t,!0);return}for(this.acc=Math.min(this.acc+t,is*5);this.acc>=is;)this.acc-=is,this.step(e),e.aTap=e.bTap=e.cTap=!1;this.placeActors(t),this.effects(t),this.state==="run"?this.runCamera(t,!1):this.state==="done"&&(n.endT+=t,this.finishCamera(t),n.endT>3&&!n.shown&&(n.shown=!0,this.showResults()))}go(){let t=this.run;t.excite=.4,t.kind==="race"?(t.R.started=!0,t.R.s=3):t.kind==="jump"?t.J.phase="inrun":t.F.phase="inrun",xi(this.S.vibe?20:0)}step(t){let e=this.run;e.steps++;let n=qn[this.S.difficulty]||qn.pro;if(e.kind==="race"){let s=e.R,r=this.S.tuck==="auto"?Math.abs(t.steer)<.15&&s.s>8:t.a,o=ol(s,e.C,{steer:-t.steer,tuck:r},is,{assist:n.assist});e.steps%6===0&&!s.finished&&e.rec.push([+s.x.toFixed(2),+s.y.toFixed(2),+s.z.toFixed(2),+s.th.toFixed(3)]);for(let a of o)this.raceEvent(a);this.state}else if(e.kind==="jump"){let s=e.J,r=Gh(s,e.H,{steer:-t.steer,tap:t.aTap},is,{sens:1});for(let o of r)this.jumpEvent(o);s.phase==="flight"?this.input.setLabels("LAND"):s.phase==="outrun"&&this.input.setLabels(""),s.phase==="outrun"&&!e.ended&&(s.done||s.z>200)&&this.endJump()}else{let s=e.F,r=qh(s,e.K,{steer:-t.steer,flip:t.b,grab:t.a,tap:t.aTap},is);for(let o of r)this.airEvent(o);if(s.phase==="air"){this.input.setLabels("GRAB","FLIP");let o=Math.floor(Math.abs(s.spin)/(Math.PI/2));o!==e.lastQ&&(e.lastQ=o,this.sound.event("rotate")),s.grab&&!e.grabbed&&(e.grabbed=!0,this.sound.event("grab"))}else s.phase==="ride"&&this.input.setLabels("");s.phase==="ride"&&!e.ended&&(s.done||s.z>95)&&this.endAir()}}raceEvent(t){let e=this.run,n=e.R,s=this.hud,r=this.sound;switch(t){case"gate":r.event("gate");break;case"pole":r.event("pole"),xi(this.S.vibe?15:0),this.world.gates&&this.world.hitPole&&this.world.hitPole(n.lastGate,n);break;case"miss":r.event("miss"),s.msg("Missed gate  +3 s","#ff8a6a",1.6),xi(this.S.vibe?60:0);break;case"net":r.event("net"),this.shake=.5,xi(this.S.vibe?40:0);break;case"takeoff":r.event("takeoff"),e.airStart=n.z;break;case"land":r.event("land"),this.burst(n.x,n.y,n.z,22),n.jumpLen>18&&s.msg(`${n.jumpLen.toFixed(0)} m jump`,"#bcd2ff",1.2,20);break;case"rough":r.event("rough"),this.burst(n.x,n.y,n.z,40),s.msg("Rough landing","#ffd27a",1.2,20),this.shake=.6,xi(this.S.vibe?50:0);break;case"crash":r.event("crash"),this.burst(n.x,n.y,n.z,70),s.msg("Wipeout!","#ff6a6a",1.8,30),this.shake=1,xi(this.S.vibe?120:0);break;case"up":s.msg("Back on your feet","#fff",1,18);break;case"split":{let o=n.split-1,a=n.splitT[o],l=e.ghostSplits&&e.ghostSplits[o]!=null?e.ghostSplits[o]:this.leaderSplit(o);e.splitShow={label:`Split ${o+1}`,delta:a-l,t:2.6},r.event("split");break}case"finish":{r.event("finish"),e.excite=1,this.state="done",e.endT=0,e.ended=!0,this.input.active=!1;let o=n.finishT,a=e.rivals.filter(l=>l.time<o).length;s.bigText(Jn(o),a===0?"#ffd23f":"#fff",2.4),a===0?s.msg("Fastest time!","#ffd23f",2.4,26):s.msg(`${a+1}${["st","nd","rd"][a]||"th"} place`,"#fff",2.4,24),this.recordRace();break}}}leaderSplit(t){let e=this.run,n=Math.min(...e.rivals.map(r=>r.time)),s=e.C.splits[t]/e.C.len;return n*(.06+.94*s)}recordRace(){let t=this.run,e=t.R,n=t.id;this.P.runs=(this.P.runs||0)+1;let s=this.P.best[n];t.pb=!s||e.finishT<s,t.pb&&(this.P.best[n]=+e.finishT.toFixed(2),this.P.ghosts[n]=t.rec,this.P.bestSplits=this.P.bestSplits||{},this.P.bestSplits[n]=e.splitT.slice()),this.saveP()}jumpEvent(t){let e=this.run,n=e.J,s=this.hud,r=this.sound;switch(t){case"takeoff":{r.event("takeoff");let o=n.quality;n.tapE==null?s.msg("Late! No spring","#ff8a6a",1.4,22):o>.85?s.msg("Perfect takeoff!","#7dffa8",1.4,24):o>.55?s.msg("Good takeoff","#fff",1.2,22):s.msg(n.tapE>.6?"A bit early":"A bit late","#ffd27a",1.2,22);break}case"wobble":s.msg("Wobble!","#ffd27a",.9,20);break;case"land":r.event("land"),this.burst(0,n.y,n.z,40),e.excite=1,r.roar(Os((n.dist-90)/40,.3,1.1)),s.bigText(`${n.dist.toFixed(1)} m`,n.dist>=e.H.K?"#ffd23f":"#fff",2);break;case"tele":r.event("tele"),s.msg("Telemark!","#7dffa8",1.6,24);break;case"fall":r.event("crash"),this.burst(0,n.y,n.z,80),s.bigText(`${n.dist.toFixed(1)} m`,"#fff",2),s.msg("Fall","#ff6a6a",1.8,26),this.shake=1;break}}endJump(){let t=this.run;t.ended=!0,this.state="done",t.endT=.8,this.input.active=!1,t.score=Vh(t.J,t.H);let e=t.id,n=this.P.best[e];t.pb=!n||t.score.total>n,t.pb&&(this.P.best[e]=+t.score.total.toFixed(1)),(!this.P.bestDist||t.J.dist>this.P.bestDist)&&(t.J.fell||(this.P.bestDist=+t.J.dist.toFixed(1))),this.P.runs=(this.P.runs||0)+1,this.saveP()}airEvent(t){let e=this.run,n=e.F,s=this.hud,r=this.sound;switch(t){case"takeoff":r.event("pop"),n.popQ>.8?s.msg("Big pop!","#7dffa8",1,22):n.pop==null&&s.msg("No pop","#ffd27a",1,20);break;case"land":{r.event("land"),this.burst(0,n.y,n.z,40),e.excite=1;let o=n.result;r.roar(Os(o.total/80,.4,1.2)),s.bigText(o.total.toFixed(1),o.total>=85?"#ffd23f":"#fff",2.2),s.msg(o.name,"#fff",2.4,22),o.knuckle?s.msg("Knuckled it","#ffd27a",1.6,18):o.flat&&s.msg("Overshot to flat","#ffd27a",1.6,18);break}case"crash":r.event("crash"),this.burst(0,n.y,n.z,80),s.bigText(n.result.total.toFixed(1),"#ff8a8a",2),s.msg("Crash!","#ff6a6a",1.8,28),this.shake=1;break}}endAir(){let t=this.run;t.ended=!0,this.state="done",t.endT=.8,this.input.active=!1,t.score=t.F.result;let e=t.id,n=this.P.best[e];t.pb=!n||t.score.total>n,t.pb&&(this.P.best[e]=t.score.total),this.P.runs=(this.P.runs||0)+1,this.saveP()}standings(){let t=this.run,e={name:this.S.name||"You",team:null,you:!0},n;return t.kind==="race"?(e.time=t.R.finishT,n=[...t.rivals.map(s=>({...s})),e].sort((s,r)=>s.time-r.time)):t.kind==="jump"?(e.score=t.score.total,e.dist=t.J.dist,e.style=t.score.style,e.fell=t.J.fell,n=[...t.rivals.map(s=>({...s})),e].sort((s,r)=>r.score-s.score)):(e.score=t.score.total,e.trick=t.score.name,e.crash=t.score.crash,n=[...t.rivals.map(s=>({...s})),e].sort((s,r)=>r.score-s.score)),n.forEach((s,r)=>{s.place=r+1,s.pts=qg[r]||0}),n}showResults(){let t=this.run,e=this.standings(),n=e.find(s=>s.you);if(t.list=e,t.place=n.place,n.place<=3&&(this.P.medals[["gold","silver","bronze"][n.place-1]]++,this.confetti.burst(this.player.root.position.x,this.player.root.position.y+2,this.player.root.position.z)),this.sound.fanfare(n.place),this.mode==="champ"&&this.champ){let s=this.champ;if(!s.done.includes(t.id)){s.done.push(t.id);for(let r of e){let o=r.you?"you":r.name;s.pts[o]=(s.pts[o]||0)+r.pts,r.place<=3&&(s.medals[o]=s.medals[o]||[0,0,0],s.medals[o][r.place-1]++)}s.results[t.id]={place:n.place,score:t.kind==="race"?n.time:n.score}}s.done.length>=Xn.length&&!s.finished&&(s.finished=!0,this.champTable()[0].you&&(this.P.champs=(this.P.champs||0)+1))}this.saveP(),this.state="results",this.input.active=!1,this.sound.quiet(),this.ui.show("results")}newChamp(){this.champ={done:[],pts:{},medals:{},results:{},started:Date.now(),difficulty:this.S.difficulty},this.saveP()}champTable(){let t=this.champ;if(!t)return[];let e=[{key:"you",name:this.S.name||"You",you:!0},...Rs.map(n=>({key:n.name,name:n.name,team:n.team}))];for(let n of e)n.pts=t.pts[n.key]||0,n.medals=t.medals[n.key]||[0,0,0];return e.sort((n,s)=>s.pts-n.pts||s.medals[0]-n.medals[0]||s.medals[1]-n.medals[1]),e}nextChampEvent(){let t=this.champ;return t?Xn.find(e=>!t.done.includes(e.id)):null}pause(){!this.run||this.paused||this.state==="results"||(this.paused=!0,this.input.reset(),this.sound.quiet(),this.ui.show("pause"))}resume(){this.paused=!1,this.ui.hide(),this.input.active=this.state==="run"||this.state==="count"||this.state==="intro",this.last=performance.now()}restart(){let t=this.run.id;this.paused=!1,this.startEvent(t,this.mode)}quit(){this.paused=!1,this.run=null,this.menuScene(),this.sound.setMusic(!0),this.ui.show(this.mode==="champ"?"champ":"title")}back(){if(this.ui.visible)return this.ui.back();this.run&&this.pause()}placeActors(t){let e=this.run;if(!e)return;let n=this.player,s=n.root,r=Math.min(1,t*10);if(e.kind==="race"){let o=e.R,a=e.C;s.position.set(o.x,o.y,o.z);let l=e.prevTh==null||t===0?0:(o.th-e.prevTh)/Math.max(t,.001);e.prevTh=o.th,e.w=fe(e.w||0,l,Math.min(1,t*8));let c=Os(Math.atan(o.s*e.w/Xg),-.95,.95)*(o.air?.3:1);s.rotation.set(0,o.th,0);let h=a.H(o.x+Math.sin(o.th),o.z+Math.cos(o.th))-a.H(o.x,o.z),u=o.air?-Math.atan2(o.vy,Math.max(1,o.s))*.6:-Math.atan(h);if(o.crashT>0)e.tumble=(e.tumble||0)+t*(2+o.s*.4),n.body.rotation.set(u+Math.sin(e.tumble*2)*1.2+1.2,0,Math.sin(e.tumble*3)*1.4),n.body.position.y=-.3,n.setPose({crouch:.6,tuck:0,lean:0,plant:0,armsUp:.3,wob:0},r);else{e.tumble=0,n.body.position.y=0,n.body.rotation.set(u,0,-c);let d=o.finished&&o.s<6;n.setPose({crouch:o.air?.55:.3+Math.min(.25,o.s/80),tuck:o.tuck,lean:-o.steer*.6,plant:Math.abs(o.steer)>.55&&o.s<22?-Math.sign(o.steer):0,armsUp:d&&e.place==null&&e.rivals.filter(f=>f.time<o.finishT).length<3?1:0,wob:0},r)}if(e.ghost&&this.state!=="intro"){let d=this.state==="count"?0:o.t,f=d/.1,g=Math.floor(f),_=f-g,m=e.ghost;if(g<m.length-1){let p=m[g],b=m[g+1];this.ghost.root.visible=!0,this.ghost.root.position.set(fe(p[0],b[0],_),fe(p[1],b[1],_),fe(p[2],b[2],_)),this.ghost.root.rotation.set(0,fe(p[3],b[3],_),0),this.ghost.setPose({crouch:.4,tuck:.6},r),e.ghostZ=this.ghost.root.position.z}else this.ghost.root.visible=!1,e.ghostZ=null}}else if(e.kind==="jump"){let o=e.J,a=e.H,l=o.phase==="flight"||o.phase==="outrun"?o.bal*.6:0;if(s.position.set(l,o.y,o.z),s.rotation.set(0,0,0),o.phase==="gate"||o.phase==="inrun")n.body.rotation.set(o.pitch,0,0),n.setPose({crouch:1,tuck:.9,vee:0,tele:0,lean:0,plant:0,wob:0},r);else if(o.phase==="flight"){let c=Math.atan2(-o.vy,o.vz);n.body.rotation.set(c*.5+.25,0,o.bal*.5),n.setPose({crouch:0,tuck:0,vee:1,tele:0,wob:o.bal},Math.min(1,t*6))}else o.fell?(e.tumble=(e.tumble||0)+t*Math.max(0,o.v)*.25,n.body.rotation.set(a.landPitch(o.z)+1.3+Math.sin(e.tumble*3)*.6,0,Math.sin(e.tumble*2)*1.2),n.body.position.y=-.3):(n.body.position.y=0,n.body.rotation.set(a.landPitch(o.z),0,0),n.setPose({crouch:o.v>8?.55:.2,vee:0,tele:o.tele&&o.v>14?1:0,wob:0,armsUp:o.v<10&&o.dist>=a.K?1:0},r))}else{let o=e.F,a=e.K;s.position.set(0,o.y,o.z),s.rotation.set(0,0,0),o.phase==="air"?(n.body.rotation.set(.15,o.spin,0),n.spinG.rotation.set(-o.flip,0,0),n.setPose({crouch:o.grab?.9:.55,tuck:0,grab:o.grab?1:0,vee:0,tele:0},Math.min(1,t*12))):o.phase==="ride"?(n.spinG.rotation.set(0,0,0),o.result&&o.result.crash?(e.tumble=(e.tumble||0)+t*o.v*.3,n.body.rotation.set(a.landPitch(o.z)+1.3+Math.sin(e.tumble*3)*.5,o.spin,Math.sin(e.tumble*2)),n.body.position.y=-.3):(n.body.position.y=0,n.body.rotation.set(a.landPitch(o.z),o.result&&o.result.switchLand?Math.PI:0,0),n.setPose({crouch:o.v>8?.5:.2,grab:0,armsUp:o.v<8&&o.result.total>70?1:0},r))):(n.body.rotation.set(o.pitch,0,0),n.spinG.rotation.set(0,0,0),n.setPose({crouch:o.z>-12?.8:.5,tuck:o.z<-20?.6:0,grab:0},r))}}burst(t,e,n,s){this.spray.emit(t,e+.1,n,0,2.5,0,6,1.4,1.2,Math.round(s*(this.env.q.spray||1)))}effects(t){let e=this.run,n=this.env.q.spray||1;if(e.kind==="race"){let s=e.R,r=Math.sin(s.th),o=Math.cos(s.th),a=-o,l=r,c=Math.abs(s.steer)*Math.min(1,s.s/10);if(this.tracks.add(s.x,s.y,s.z,s.th,c,!s.air&&s.crashT<=0),!s.air&&s.s>4){let h=Math.sign(e.w||s.steer||1),u=(c*9+s.s*.05)*n*t*60;Math.random()<u%1&&this.spray.emit(s.x,s.y+.05,s.z,a*h*(2+s.s*.18)+r*s.s*.35,1.6+c*2.5,l*h*(2+s.s*.18)+o*s.s*.35,1.5+c,.5+c*.7,.7,1);for(let d=0;d<Math.floor(u);d++)this.spray.emit(s.x,s.y+.05,s.z,a*h*(2+s.s*.18)+r*s.s*.35,1.6+c*2.5,l*h*(2+s.s*.18)+o*s.s*.35,1.5+c,.5+c*.7,.7,1)}s.finished&&s.s>3&&!s.air&&this.spray.emit(s.x,s.y,s.z,-o*7,2.2,r*7,2.5,1.1,.8,Math.round(3*n)),this.sound.bed(s.s,c,s.air,e.excite*(s.z>e.C.len-160?1:.3)),e.excite=Math.max(.25,e.excite-t*.15),e.splitShow&&(e.splitShow.t-=t,e.splitShow.t<=0&&(e.splitShow=null))}else if(e.kind==="jump"){let s=e.J,r=s.phase==="flight"?Math.hypot(s.vz,s.vy):s.v;s.phase==="outrun"&&s.v>3&&(this.tracks.add(0,s.y,s.z,0,.6,!0),s.v>6&&this.spray.emit(0,s.y,s.z,(Math.random()-.5)*3,1.5,s.v*.3,1.5,.8,.6,Math.round(2*n))),this.sound.bed(r,s.phase==="outrun"?.3:.05,s.phase==="flight",e.excite),e.excite=Math.max(.25,e.excite-t*.1)}else{let s=e.F,r=s.phase==="air"?Math.hypot(s.vz,s.vy):s.v;s.phase!=="air"&&s.v>3&&this.tracks.add(0,s.y,s.z,(s.phase==="ride"&&s.result&&s.result.switchLand,0),.3,!0),this.sound.bed(r,s.phase==="ride"?.4:.1,s.phase==="air",e.excite),e.excite=Math.max(.25,e.excite-t*.1)}}camTarget(){let t=this.run,e=this.player.root.position,n=this.H>this.W,s={pos:new I,look:new I,fov:36,k:4};if(t.kind==="race"){let r=t.R,o=t.C,a=Math.min(14,r.s*.45),l=Math.sin(r.th)*.35,c=lu.set(e.x+l*a,0,e.z+a);if(c.y=o.H(c.x,c.z),this.S.camera==="chase"){let h=7.5+r.s*.05,u=r.th*.6;s.pos.set(e.x-Math.sin(u)*h,0,e.z-Math.cos(u)*h),s.pos.y=Math.max(e.y+3,o.H(s.pos.x,s.pos.z)+2.2),s.look.set(c.x,c.y+1,c.z+4),s.fov=52+Math.min(14,r.s*.3),s.k=6}else{let h=fe(e.x,o.cx(e.z+a+10),.3),u=e.z+a*.5,d=o.H(h,u),f=n?21+r.s*.08:20+r.s*.1,g=n?.16:.42,_=n?.62:.52;s.pos.set(h+Math.sin(g)*Math.cos(_)*f,d+Math.sin(_)*f,u-Math.cos(g)*Math.cos(_)*f),s.look.set(h,d+.5,u+(n?9:4)),s.fov=n?56:38,s.k=3.5}}else if(t.kind==="jump"){let r=t.J;if(r.phase==="gate"||r.phase==="inrun"){let o=t.H,a=Math.min(0,r.z+16);s.pos.set(4.5,Math.max(e.y+3.5,o.inrun(Math.max(o.start,r.z-9))+3.5),r.z-9),s.look.set(0,o.inrun(a)+.5,a),s.fov=52,s.k=6,r.z>-14&&(s.pos.set(9,e.y+3,e.z-7),s.look.set(0,e.y-3,e.z+16))}else s.pos.set(n?24:22,e.y+4,e.z-6),s.look.set(0,e.y-2.5,e.z+(n?5:10)),s.fov=n?50:42,s.k=3,r.phase==="outrun"&&(s.pos.set(22,e.y+6,e.z-18),s.look.copy(e),s.look.y+=1)}else{let r=t.F;r.phase==="gate"||r.phase==="inrun"?(s.pos.set(e.x+4,e.y+5,e.z-12),s.look.set(e.x,e.y,e.z+8),s.fov=50,s.k=5,r.z>-14&&(s.pos.set(-12,e.y+3,e.z-4),s.look.set(0,e.y+2,e.z+10))):(s.pos.set(n?-26:-21,e.y+3,e.z-2),s.look.set(0,e.y+.5,e.z+3),s.fov=44,s.k=4)}return s}applyCam(t,e,n){let s=this.env.camera,r=n?1:1-Math.exp(-t.k*e);if(this.camPos.lerp(t.pos,r),this.camLook.lerp(t.look,n?1:1-Math.exp(-t.k*1.6*e)),s.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-e*2);let o=this.shake*.25;s.position.x+=(Math.random()-.5)*o,s.position.y+=(Math.random()-.5)*o}s.lookAt(this.camLook),Math.abs(s.fov-t.fov)>.05&&(s.fov=n?t.fov:fe(s.fov,t.fov,Math.min(1,e*2)),s.updateProjectionMatrix())}snapCamera(){this.run&&this.applyCam(this.camTarget(),0,!0)}runCamera(t){this.applyCam(this.camTarget(),t,!1)}introCamera(t){let e=this.run,n=Math.min(1,e.introT/3.2),s=n*n*(3-2*n),r=this.env.camera;if(e.kind==="race"){let o=e.C;if(e.introZ==null){let u=1e9;e.introZ=120;for(let d=90;d<420;d+=10){let f=Math.abs(o.cx(d+60)-o.cx(d))+Math.abs(o.cx(d+30)-o.cx(d));f<u&&(u=f,e.introZ=d)}}let a=fe(e.introZ,-14,s),l=o.cx(a);r.position.set(l+fe(2,1,s),o.H(l,a)+fe(11,5.5,s),a);let c=fe(a+60,8,s),h=o.cx(c);r.lookAt(fe(h,this.player.root.position.x,s),o.H(h,c)+fe(0,.5,s),c)}else if(e.kind==="jump"){let o=e.H,a=fe(150,e.H.start+6,s);r.position.set(fe(-60,12,s),(a>0?o.land(a):o.inrun(a))+fe(40,8,s),a+fe(40,-14,s)),r.lookAt(0,a>0?o.land(a+20):o.inrun(Math.min(0,a+20)),a+20)}else{let o=fe(2.6,.4,s),a=e.K,l=a.inrun(a.start);r.position.set(Math.sin(o)*60,l+fe(10,6,s),-10+Math.cos(o)*60*(1-s)-s*66),r.lookAt(0,l-fe(18,2,s),fe(30,a.start+6,s))}this.camPos.copy(r.position)}finishCamera(t){let e=this.run,n=this.player.root.position,s={pos:new I,look:new I,fov:38,k:1.6};if(e.kind==="race"){let r=e.C;if(!e.finCam){let o=r.len+38,a=r.cx(o)+13;e.finCam=new I(a,r.H(a,o)+5,o),this.camPos.copy(e.finCam),this.camLook.set(n.x,n.y+1,n.z)}s.pos.copy(e.finCam).lerp(lu.set(n.x+5,n.y+2.2,n.z+7),Math.min(.75,e.endT*.25)),s.look.set(n.x,n.y+1.1,n.z),s.k=2.5}else{let r=1.6+e.endT*.2;s.pos.set(n.x+Math.sin(r)*12,n.y+3,n.z+Math.cos(r)*12),s.look.set(n.x,n.y+1.2,n.z)}this.applyCam(s,t,!1)}hudInfo(){let t=this.run,e=t.ev,n=this.state==="intro"?"Tap to skip":null;if(t.kind==="race"){let c=t.R,h=t.C,u=n;return this.state==="count"&&(u=this.S.steer==="tilt"&&this.input.hasTilt()?"Tilt to steer \xB7 hold TUCK for speed":"Slide your thumb to steer \xB7 hold TUCK for speed"),{kind:"race",title:e.name.toUpperCase(),time:c.started?c.finished?c.finishT:c.t+c.penalty:0,penalty:c.penalty,speed:c.s,gate:c.gate,gates:h.gates.length,split:t.splitShow,progress:Os(c.z/h.len,0,1),ghost:t.ghostZ!=null?Os(t.ghostZ/h.len,0,1):null,color:this.colors().c1,hint:u}}if(t.kind==="jump"){let c=t.J,u=120+(Math.max(...t.rivals.map(f=>f.score))-54-60)/1.8,d=n;return this.state==="count"?d="Tap JUMP right at the edge of the table":this.state==="run"&&(c.phase==="inrun"&&c.z>-30?d=c.z>-14?"Tap JUMP now!":"Get ready to tap at the edge\u2026":c.phase==="flight"&&c.flightT<1.6?d="Steer to stay balanced":c.phase==="flight"&&c.height<6&&(d="Tap LAND for a telemark")),{kind:"jump",title:e.name.toUpperCase(),phase:c.phase,speed:c.phase==="flight"?Math.hypot(c.vz,c.vy):c.v,dist:c.phase==="flight"?t.H.dist(c.z):c.dist,K:t.H.K,HS:t.H.HS,lead:u,bal:c.bal,wind:c.phase==="flight"?c.gust*2.5:null,hint:d}}let s=t.F,r=Math.max(...t.rivals.map(c=>c.score)),o=n;this.state==="count"?o="Tap POP at the lip, then spin, flip and grab":this.state==="run"&&(s.phase==="inrun"&&s.z>-22?o=s.z>-9?"POP!":"Get ready to POP at the lip\u2026":s.phase==="air"&&s.flightT<1.2?o="Steer = spin \xB7 hold FLIP \xB7 hold GRAB":s.phase==="air"&&s.height<7&&(o="Let go to land straight!"));let a=Math.round(Math.abs(s.spin)/Math.PI),l=Math.round(Math.abs(s.flip)/(2*Math.PI));return{kind:"air",title:e.name.toUpperCase(),phase:s.phase,speed:s.phase==="air"?Math.hypot(s.vz,s.vy):s.v,trick:cl(a,l),spin:s.spin,flip:s.flip,spinOk:Math.abs(Math.abs(s.spin)-a*Math.PI)<.5,flipOk:Math.abs(s.flip-l*2*Math.PI)<.7,toBeat:r,hint:o}}};function cu(){try{let i=new ml;window.__snow=i}catch(i){let t=document.getElementById("ui");t.className="menu",t.innerHTML=`<div class="page"><h2>Snowcrown could not start</h2><p class="sub">${String(i&&i.message||i)}</p></div>`,window.__snowError=i}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",cu):cu();})();
