(()=>{var gu=0,Il=1,yu=2;var fh=1,vu=2,Rn=3,$n=0,De=1,_e=2,Wn=0,Xn=1,Es=2,Ll=3,kl=4,xu=5,mi=100,_u=101,bu=102,Dl=103,Ul=104,Mu=200,Su=201,wu=202,Eu=203,oo=204,lo=205,Tu=206,Au=207,Ru=208,Cu=209,Pu=210,Iu=211,Lu=212,ku=213,Du=214,Uu=0,Nu=1,Fu=2,mr=3,Ou=4,zu=5,Bu=6,Hu=7,el=0,Vu=1,Gu=2,qn=0,Wu=1,Xu=2,qu=3,nl=4,Yu=5,$u=6,Zu=7;var ph=300,ji=301,Qi=302,co=303,ho=304,qr=306,Ts=1e3,cn=1001,uo=1002,Re=1003,Nl=1004;var fs=1005;var Xe=1006,Sa=1007;var yi=1008;var Yn=1009,Ju=1010,Ku=1011,il=1012,mh=1013,Gn=1014,yn=1015,As=1016,gh=1017,yh=1018,vi=1020,ju=1021,hn=1023,Qu=1024,td=1025,xi=1026,ts=1027,vh=1028,xh=1029,ed=1030,_h=1031,bh=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Fl=35840,Ol=35841,zl=35842,Bl=35843,Mh=36196,Hl=37492,Vl=37496,Gl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,$l=37813,Zl=37814,Jl=37815,Kl=37816,jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,Ra=36492,ic=36494,sc=36495,nd=36283,rc=36284,ac=36285,oc=36286;var gr=2300,yr=2301,Ca=2302,lc=2400,cc=2401,hc=2402;var id=3200,sd=3201,sl=0,rd=1,Vn="",qe="srgb",Qn="srgb-linear",rl="display-p3",Yr="display-p3-linear",vr="linear",ae="srgb",xr="rec709",_r="p3";var Ci=7680;var uc=519,ad=512,od=513,ld=514,Sh=515,cd=516,hd=517,ud=518,dd=519,dc=35044,ti=35048;var fc="300 es",fo=1035,Pn=2e3,br=2001,Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,po=180/Math.PI;function as(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[s&255]+Le[s>>8&255]+Le[s>>16&255]+Le[s>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Ce(s,t,e){return Math.max(t,Math.min(e,s))}function fd(s,t){return(s%t+t)%t}function Ia(s,t,e){return(1-e)*s+e*t}function pc(s){return(s&s-1)===0&&s!==0}function mo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ps(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function We(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var rt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=i[0],p=i[3],m=i[6],_=i[1],v=i[4],w=i[7],T=i[2],b=i[5],E=i[8];return r[0]=a*y+o*_+l*T,r[3]=a*p+o*v+l*b,r[6]=a*m+o*w+l*E,r[1]=c*y+h*_+d*T,r[4]=c*p+h*v+d*b,r[7]=c*m+h*w+d*E,r[2]=u*y+f*_+g*T,r[5]=u*p+f*v+g*b,r[8]=u*m+f*w+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(i*c-h*n)*y,t[2]=(o*n-i*a)*y,t[3]=u*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new Xt;function wh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pd(){let s=Mr("canvas");return s.style.display="block",s}var mc={};function md(s){s in mc||(mc[s]=!0,console.warn(s))}var gc=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yc=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vs={[Qn]:{transfer:vr,primaries:xr,toReference:s=>s,fromReference:s=>s},[qe]:{transfer:ae,primaries:xr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Yr]:{transfer:vr,primaries:_r,toReference:s=>s.applyMatrix3(yc),fromReference:s=>s.applyMatrix3(gc)},[rl]:{transfer:ae,primaries:_r,toReference:s=>s.convertSRGBToLinear().applyMatrix3(yc),fromReference:s=>s.applyMatrix3(gc).convertLinearToSRGB()}},gd=new Set([Qn,Yr]),ne={enabled:!0,_workingColorSpace:Qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!gd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Vs[t].toReference,i=Vs[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Vs[s].primaries},getTransfer:function(s){return s===Vn?vr:Vs[s].transfer}};function Ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ka(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pi,Sr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pi===void 0&&(Pi=Mr("canvas")),Pi.width=t.width,Pi.height=t.height;let n=Pi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yd=0,wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Da(i[a].image)):r.push(Da(i[a]))}else r=Da(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vd=0,Ye=class s extends Zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=cn,i=cn,r=Xe,a=yi,o=hn,l=Yn,c=s.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=as(),this.name="",this.source=new wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ph;Ye.DEFAULT_ANISOTROPY=1;var Te=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,w=(f+1)/2,T=(m+1)/2,b=(h+u)/4,E=(d+y)/4,I=(g+p)/4;return v>w&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=E/n):w>T?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=b/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=I/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends Zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Er=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Re,this.minFilter=Re,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let p=1-o,m=l*u+c*f+h*g+d*y,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),b=Math.atan2(T,m*_);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T}let w=o*_;if(l=l*p+u*w,c=c*p+f*w,h=h*p+g*w,d=d*p+y*w,p===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new C,vc=new ve,Ln=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),Ws.subVectors(this.max,ms),Ii.subVectors(t.a,ms),Li.subVectors(t.b,ms),ki.subVectors(t.c,ms),Nn.subVectors(Li,Ii),Fn.subVectors(ki,Li),li.subVectors(Ii,ki);let e=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-li.z,li.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,li.z,0,-li.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-li.y,li.x,0];return!Na(e,Ii,Li,ki,Ws)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,Ii,Li,ki,Ws))?!1:(Xs.crossVectors(Nn,Fn),e=[Xs.x,Xs.y,Xs.z],Na(e,Ii,Li,ki,Ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Sn=[new C,new C,new C,new C,new C,new C,new C,new C],an=new C,Gs=new Ln,Ii=new C,Li=new C,ki=new C,Nn=new C,Fn=new C,li=new C,ms=new C,Ws=new C,Xs=new C,ci=new C;function Na(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ci.fromArray(s,r);let o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xd=new Ln,gs=new C,Fa=new C,Jn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);let e=gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(Fa)),this.expandByPoint(gs.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new C,Oa=new C,qs=new C,On=new C,za=new C,Ys=new C,Ba=new C,Tr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Oa.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Oa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qs),o=On.dot(this.direction),l=-On.dot(qs),c=On.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Oa).addScaledVector(qs,u),f}intersectSphere(t,e){wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),i=wn.dot(wn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,i,r){za.subVectors(e,t),Ys.subVectors(n,t),Ba.crossVectors(za,Ys);let a=this.direction.dot(Ba),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);let l=o*this.direction.dot(Ys.crossVectors(On,Ys));if(l<0)return null;let c=o*this.direction.dot(za.cross(On));if(c<0||l+c>a)return null;let h=-o*On.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class s{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,g,y,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,y,p)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Di.setFromMatrixColumn(t,0).length(),r=1/Di.setFromMatrixColumn(t,1).length(),a=1/Di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,bd)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),zn.crossVectors(n,Je),zn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),zn.crossVectors(n,Je)),zn.normalize(),$s.crossVectors(Je,zn),i[0]=zn.x,i[4]=$s.x,i[8]=Je.x,i[1]=zn.y,i[5]=$s.y,i[9]=Je.y,i[2]=zn.z,i[6]=$s.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],v=n[7],w=n[11],T=n[15],b=i[0],E=i[4],I=i[8],z=i[12],S=i[1],R=i[5],K=i[9],j=i[13],k=i[2],G=i[6],V=i[10],Y=i[14],Z=i[3],J=i[7],nt=i[11],ot=i[15];return r[0]=a*b+o*S+l*k+c*Z,r[4]=a*E+o*R+l*G+c*J,r[8]=a*I+o*K+l*V+c*nt,r[12]=a*z+o*j+l*Y+c*ot,r[1]=h*b+d*S+u*k+f*Z,r[5]=h*E+d*R+u*G+f*J,r[9]=h*I+d*K+u*V+f*nt,r[13]=h*z+d*j+u*Y+f*ot,r[2]=g*b+y*S+p*k+m*Z,r[6]=g*E+y*R+p*G+m*J,r[10]=g*I+y*K+p*V+m*nt,r[14]=g*z+y*j+p*Y+m*ot,r[3]=_*b+v*S+w*k+T*Z,r[7]=_*E+v*R+w*G+T*J,r[11]=_*I+v*K+w*V+T*nt,r[15]=_*z+v*j+w*Y+T*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],y=t[7],p=t[11],m=t[15];return g*(+r*l*d-i*c*d-r*o*u+n*c*u+i*o*f-n*l*f)+y*(+e*l*f-e*c*u+r*a*u-i*a*f+i*c*h-r*l*h)+p*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-e*l*d+e*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],y=t[13],p=t[14],m=t[15],_=d*p*c-y*u*c+y*l*f-o*p*f-d*l*m+o*u*m,v=g*u*c-h*p*c-g*l*f+a*p*f+h*l*m-a*u*m,w=h*y*c-g*d*c+g*o*f-a*y*f-h*o*m+a*d*m,T=g*d*l-h*y*l-g*o*u+a*y*u+h*o*p-a*d*p,b=e*_+n*v+i*w+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=_*E,t[1]=(y*u*r-d*p*r-y*i*f+n*p*f+d*i*m-n*u*m)*E,t[2]=(o*p*r-y*l*r+y*i*c-n*p*c-o*i*m+n*l*m)*E,t[3]=(d*l*r-o*u*r-d*i*c+n*u*c+o*i*f-n*l*f)*E,t[4]=v*E,t[5]=(h*p*r-g*u*r+g*i*f-e*p*f-h*i*m+e*u*m)*E,t[6]=(g*l*r-a*p*r-g*i*c+e*p*c+a*i*m-e*l*m)*E,t[7]=(a*u*r-h*l*r+h*i*c-e*u*c-a*i*f+e*l*f)*E,t[8]=w*E,t[9]=(g*d*r-h*y*r-g*n*f+e*y*f+h*n*m-e*d*m)*E,t[10]=(a*y*r-g*o*r+g*n*c-e*y*c-a*n*m+e*o*m)*E,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*E,t[12]=T*E,t[13]=(h*y*i-g*d*i+g*n*u-e*y*u-h*n*p+e*d*p)*E,t[14]=(g*o*i-a*y*i-g*n*l+e*y*l+a*n*p-e*o*p)*E,t[15]=(a*d*i-h*o*i+h*n*l-e*d*l-a*n*u+e*o*u)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,p=a*d,m=o*d,_=l*c,v=l*h,w=l*d,T=n.x,b=n.y,E=n.z;return i[0]=(1-(y+m))*T,i[1]=(f+w)*T,i[2]=(g-v)*T,i[3]=0,i[4]=(f-w)*b,i[5]=(1-(u+m))*b,i[6]=(p+_)*b,i[7]=0,i[8]=(g+v)*E,i[9]=(p-_)*E,i[10]=(1-(u+y))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Di.set(i[0],i[1],i[2]).length(),a=Di.set(i[4],i[5],i[6]).length(),o=Di.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],on.copy(this);let c=1/r,h=1/a,d=1/o;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=d,on.elements[9]*=d,on.elements[10]*=d,e.setFromRotationMatrix(on),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Pn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,g;if(o===Pn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===br)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-r),u=(e+t)*c,f=(n+i)*h,g,y;if(o===Pn)g=(a+r)*d,y=-2*d;else if(o===br)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Di=new C,on=new Kt,_d=new C(0,0,0),bd=new C(1,1,1),zn=new C,$s=new C,Je=new C,xc=new Kt,_c=new ve,Pe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pe.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Md=0,bc=new C,Ui=new ve,En=new Kt,Zs=new C,ys=new C,Sd=new C,wd=new ve,Mc=new C(1,0,0),Sc=new C(0,1,0),wc=new C(0,0,1),Ed={type:"added"},Td={type:"removed"},Ha={type:"childadded",child:null},Va={type:"childremoved",child:null},Ue=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Pe,n=new ve,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Xt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ys,Zs,this.up):En.lookAt(Zs,ys,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(En),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ue.DEFAULT_UP=new C(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=new C,Tn=new C,Ga=new C,An=new C,Ni=new C,Fi=new C,Ec=new C,Wa=new C,Xa=new C,qa=new C,qi=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ln.subVectors(t,e),i.cross(ln);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ln.subVectors(i,e),Tn.subVectors(n,e),Ga.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(Tn),l=ln.dot(Ga),c=Tn.dot(Tn),h=Tn.dot(Ga),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static isFrontFacing(t,e,n,i){return ln.subVectors(n,e),Tn.subVectors(t,e),ln.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),ln.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ni.subVectors(i,n),Fi.subVectors(r,n),Wa.subVectors(t,n);let l=Ni.dot(Wa),c=Fi.dot(Wa);if(l<=0&&c<=0)return e.copy(n);Xa.subVectors(t,i);let h=Ni.dot(Xa),d=Fi.dot(Xa);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ni,a);qa.subVectors(t,r);let f=Ni.dot(qa),g=Fi.dot(qa);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Fi,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Ec.subVectors(r,i),o=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(Ec,o);let m=1/(p+y+u);return a=y*m,o=u*m,e.copy(n).addScaledVector(Ni,a).addScaledVector(Fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Ya(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=fd(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ya(a,r,t+1/3),this.g=Ya(a,r,t),this.b=Ya(a,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=ka(t.r),this.g=ka(t.g),this.b=ka(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ne.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ce(ke.r*255,0,255))*65536+Math.round(Ce(ke.g*255,0,255))*256+Math.round(Ce(ke.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(ke.copy(this),e);let n=ke.r,i=ke.g,r=ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=qe){ne.fromWorkingColorSpace(ke.copy(this),t);let e=ke.r,n=ke.g,i=ke.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Js);let n=Ia(Bn.h,Js.h,e),i=Ia(Bn.s,Js.s,e),r=Ia(Bn.l,Js.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ke=new Lt;Lt.NAMES=Eh;var Ad=0,kn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Xn,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xn&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ne=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new C,Ks=new rt,pe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return md("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),i=We(i,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}};var Rr=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cr=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rd=0,nn=new Kt,$a=new Ue,Oi=new C,Ke=new Ln,vs=new Ln,Ee=new C,te=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Cr:Rr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Vt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ke.min,vs.min),Ke.expandByPoint(Ee),Ee.addVectors(Ke.max,vs.max),Ke.expandByPoint(Ee)):(Ke.expandByPoint(vs.min),Ke.expandByPoint(vs.max))}Ke.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(t,c),Ee.add(Oi)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new C,l[I]=new C;let c=new C,h=new C,d=new C,u=new rt,f=new rt,g=new rt,y=new C,p=new C;function m(I,z,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,z),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[I].add(y),o[z].add(y),o[S].add(y),l[I].add(p),l[z].add(p),l[S].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,z=_.length;I<z;++I){let S=_[I],R=S.start,K=S.count;for(let j=R,k=R+K;j<k;j+=3)m(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let v=new C,w=new C,T=new C,b=new C;function E(I){T.fromBufferAttribute(i,I),b.copy(T);let z=o[I];v.copy(z),v.sub(T.multiplyScalar(T.dot(z))).normalize(),w.crossVectors(b,z);let R=w.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,R)}for(let I=0,z=_.length;I<z;++I){let S=_[I],R=S.start,K=S.count;for(let j=R,k=R+K;j<k;j+=3)E(t.getX(j+0)),E(t.getX(j+1)),E(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new pe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=new Kt,hi=new Tr,js=new Jn,Ac=new C,zi=new C,Bi=new C,Hi=new C,Za=new C,Qs=new C,tr=new rt,er=new rt,nr=new rt,Rc=new C,Cc=new C,Pc=new C,ir=new C,sr=new C,ct=class extends Ue{constructor(t=new te,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Za.fromBufferAttribute(d,t),a?Qs.addScaledVector(Za,h):Qs.addScaledVector(Za.sub(e),h))}e.add(Qs)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(js.containsPoint(hi.origin)===!1&&(hi.intersectSphere(js,Ac)===null||hi.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Tc.copy(r).invert(),hi.copy(t.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=_,T=v;w<T;w+=3){let b=o.getX(w),E=o.getX(w+1),I=o.getX(w+2);i=rr(this,m,t,n,c,h,d,b,E,I),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=o.getX(p),v=o.getX(p+1),w=o.getX(p+2);i=rr(this,a,t,n,c,h,d,_,v,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=_,T=v;w<T;w+=3){let b=w,E=w+1,I=w+2;i=rr(this,m,t,n,c,h,d,b,E,I),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let _=p,v=p+1,w=p+2;i=rr(this,a,t,n,c,h,d,_,v,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Cd(s,t,e,n,i,r,a,o){let l;if(t.side===De?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===$n,o),l===null)return null;sr.copy(o),sr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(sr);return c<e.near||c>e.far?null:{distance:c,point:sr.clone(),object:s}}function rr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,zi),s.getVertexPosition(l,Bi),s.getVertexPosition(c,Hi);let h=Cd(s,t,e,n,zi,Bi,Hi,ir);if(h){i&&(tr.fromBufferAttribute(i,o),er.fromBufferAttribute(i,l),nr.fromBufferAttribute(i,c),h.uv=qi.getInterpolation(ir,zi,Bi,Hi,tr,er,nr,new rt)),r&&(tr.fromBufferAttribute(r,o),er.fromBufferAttribute(r,l),nr.fromBufferAttribute(r,c),h.uv1=qi.getInterpolation(ir,zi,Bi,Hi,tr,er,nr,new rt)),a&&(Rc.fromBufferAttribute(a,o),Cc.fromBufferAttribute(a,l),Pc.fromBufferAttribute(a,c),h.normal=qi.getInterpolation(ir,zi,Bi,Hi,Rc,Cc,Pc,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};qi.getNormal(zi,Bi,Hi,d.normal),h.face=d}return h}var oe=class s extends te{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function g(y,p,m,_,v,w,T,b,E,I,z){let S=w/E,R=T/I,K=w/2,j=T/2,k=b/2,G=E+1,V=I+1,Y=0,Z=0,J=new C;for(let nt=0;nt<V;nt++){let ot=nt*R-j;for(let _t=0;_t<G;_t++){let Ut=_t*S-K;J[y]=Ut*_,J[p]=ot*v,J[m]=k,c.push(J.x,J.y,J.z),J[y]=0,J[p]=0,J[m]=b>0?1:-1,h.push(J.x,J.y,J.z),d.push(_t/E),d.push(1-nt/I),Y+=1}}for(let nt=0;nt<I;nt++)for(let ot=0;ot<E;ot++){let _t=u+ot+G*nt,Ut=u+ot+G*(nt+1),$=u+(ot+1)+G*(nt+1),st=u+(ot+1)+G*nt;l.push(_t,Ut,st),l.push(Ut,$,st),Z+=6}o.addGroup(f,Z,z),f+=Z,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(s){let t={};for(let e=0;e<s.length;e++){let n=es(s[e]);for(let i in n)t[i]=n[i]}return t}function Pd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Th(s){return s.getRenderTarget()===null?s.outputColorSpace:ne.workingColorSpace}var Id={clone:es,merge:ze},Ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ld,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pr=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new C,Ic=new rt,Lc=new rt,Be=class extends Pr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Lc),e.subVectors(Lc,Ic)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vi=-90,Gi=1,vo=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Be(Vi,Gi,t,e);i.layers=this.layers,this.add(i);let r=new Be(Vi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new Be(Vi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new Be(Vi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new Be(Vi,Gi,t,e);l.layers=this.layers,this.add(l);let c=new Be(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ir=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xo=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ir(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new oe(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:Wn});r.uniforms.tEquirect.value=e;let a=new ct(i,r),o=e.minFilter;return e.minFilter===yi&&(e.minFilter=Xe),new vo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ja=new C,Dd=new C,Ud=new Xt,Cn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ja.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ja),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),i=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new Jn,ar=new C,Rs=class{constructor(t=new Cn,e=new Cn,n=new Cn,i=new Cn,r=new Cn,a=new Cn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],y=i[10],p=i[11],m=i[12],_=i[13],v=i[14],w=i[15];if(n[0].setComponents(l-r,u-c,p-f,w-m).normalize(),n[1].setComponents(l+r,u+c,p+f,w+m).normalize(),n[2].setComponents(l+a,u+h,p+g,w+_).normalize(),n[3].setComponents(l-a,u-h,p-g,w-_).normalize(),n[4].setComponents(l-o,u-d,p-y,w-v).normalize(),e===Pn)n[5].setComponents(l+o,u+d,p+y,w+v).normalize();else if(e===br)n[5].setComponents(o,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ar.x=i.normal.x>0?t.max.x:t.min.x,ar.y=i.normal.y>0?t.max.y:t.min.y,ar.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ah(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nd(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,d,u),c.onUploadCallback();let y;if(d instanceof Float32Array)y=s.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=s.SHORT;else if(d instanceof Uint32Array)y=s.UNSIGNED_INT;else if(d instanceof Int32Array)y=s.INT;else if(d instanceof Int8Array)y=s.BYTE;else if(d instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(d,c),f.count===-1&&g.length===0&&s.bufferSubData(d,0,u),g.length!==0){for(let y=0,p=g.length;y<p;y++){let m=g[y];e?s.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):s.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=n.get(c);(!u||u.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,i(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var $e=class s extends te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let _=m*u-a;for(let v=0;v<c;v++){let w=v*d-r;g.push(w,-_,0),y.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,w=_+c*(m+1),T=_+1+c*(m+1),b=_+1+c*m;f.push(v,w,b),f.push(w,T,b)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`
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
}`,gf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pf=`uniform bool receiveShadow;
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
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,Ff=`struct PhysicalMaterial {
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
}`,Of=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$f=`#if defined( USE_POINTS_UV )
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
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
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
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zp=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Xp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,nm=`#define MATCAP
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
}`,im=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:zd,alphamap_pars_fragment:Bd,alphatest_fragment:Hd,alphatest_pars_fragment:Vd,aomap_fragment:Gd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:$d,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Qd,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:sf,color_pars_vertex:rf,color_vertex:af,common:of,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:yf,envmap_pars_fragment:vf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:If,envmap_vertex:_f,fog_vertex:bf,fog_pars_vertex:Mf,fog_fragment:Sf,fog_pars_fragment:wf,gradientmap_pars_fragment:Ef,lightmap_fragment:Tf,lightmap_pars_fragment:Af,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Cf,lights_pars_begin:Pf,lights_toon_fragment:Lf,lights_toon_pars_fragment:kf,lights_phong_fragment:Df,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:zf,lights_fragment_end:Bf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Vf,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:Wf,map_fragment:Xf,map_pars_fragment:qf,map_particle_fragment:Yf,map_particle_pars_fragment:$f,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Kf,morphcolor_vertex:jf,morphnormal_vertex:Qf,morphtarget_pars_vertex:tp,morphtarget_vertex:ep,normal_fragment_begin:np,normal_fragment_maps:ip,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:yp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:bp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:wp,skinning_pars_vertex:Ep,skinning_vertex:Tp,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Pp,tonemapping_pars_fragment:Ip,transmission_fragment:Lp,transmission_pars_fragment:kp,uv_pars_fragment:Dp,uv_pars_vertex:Up,uv_vertex:Np,worldpos_vertex:Fp,background_vert:Op,background_frag:zp,backgroundCube_vert:Bp,backgroundCube_frag:Hp,cube_vert:Vp,cube_frag:Gp,depth_vert:Wp,depth_frag:Xp,distanceRGBA_vert:qp,distanceRGBA_frag:Yp,equirect_vert:$p,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:Kp,meshbasic_vert:jp,meshbasic_frag:Qp,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:nm,meshmatcap_frag:im,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:ym},ft={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},gn={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};gn.physical={uniforms:ze([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var or={r:0,b:0,g:0},di=new Pe,vm=new Kt;function xm(s,t,e,n,i,r,a){let o=new Lt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(p,m){let _=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?e:t).get(v)),v===null?y(o,l):v&&v.isColor&&(y(v,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===qr)?(h===void 0&&(h=new ct(new oe(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:es(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),di.copy(m.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vm.makeRotationFromEuler(di)),h.material.toneMapped=ne.getTransfer(v.colorSpace)!==ae,(d!==v||u!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ct(new $e(2,2),new je({name:"BackgroundMaterial",uniforms:es(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function y(p,m){p.getRGB(or,Th(s)),n.buffers.color.setClear(or.r,or.g,or.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,y(o,l)},render:g}}function _m(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=p(null),c=l,h=!1;function d(k,G,V,Y,Z){let J=!1;if(a){let nt=y(Y,V,G);c!==nt&&(c=nt,f(c.object)),J=m(k,Y,V,Z),J&&_(k,Y,V,Z)}else{let nt=G.wireframe===!0;(c.geometry!==Y.id||c.program!==V.id||c.wireframe!==nt)&&(c.geometry=Y.id,c.program=V.id,c.wireframe=nt,J=!0)}Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,I(k,G,V,Y),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(k){return n.isWebGL2?s.bindVertexArray(k):r.bindVertexArrayOES(k)}function g(k){return n.isWebGL2?s.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function y(k,G,V){let Y=V.wireframe===!0,Z=o[k.id];Z===void 0&&(Z={},o[k.id]=Z);let J=Z[G.id];J===void 0&&(J={},Z[G.id]=J);let nt=J[Y];return nt===void 0&&(nt=p(u()),J[Y]=nt),nt}function p(k){let G=[],V=[],Y=[];for(let Z=0;Z<i;Z++)G[Z]=0,V[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:V,attributeDivisors:Y,object:k,attributes:{},index:null}}function m(k,G,V,Y){let Z=c.attributes,J=G.attributes,nt=0,ot=V.getAttributes();for(let _t in ot)if(ot[_t].location>=0){let $=Z[_t],st=J[_t];if(st===void 0&&(_t==="instanceMatrix"&&k.instanceMatrix&&(st=k.instanceMatrix),_t==="instanceColor"&&k.instanceColor&&(st=k.instanceColor)),$===void 0||$.attribute!==st||st&&$.data!==st.data)return!0;nt++}return c.attributesNum!==nt||c.index!==Y}function _(k,G,V,Y){let Z={},J=G.attributes,nt=0,ot=V.getAttributes();for(let _t in ot)if(ot[_t].location>=0){let $=J[_t];$===void 0&&(_t==="instanceMatrix"&&k.instanceMatrix&&($=k.instanceMatrix),_t==="instanceColor"&&k.instanceColor&&($=k.instanceColor));let st={};st.attribute=$,$&&$.data&&(st.data=$.data),Z[_t]=st,nt++}c.attributes=Z,c.attributesNum=nt,c.index=Y}function v(){let k=c.newAttributes;for(let G=0,V=k.length;G<V;G++)k[G]=0}function w(k){T(k,0)}function T(k,G){let V=c.newAttributes,Y=c.enabledAttributes,Z=c.attributeDivisors;V[k]=1,Y[k]===0&&(s.enableVertexAttribArray(k),Y[k]=1),Z[k]!==G&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,G),Z[k]=G)}function b(){let k=c.newAttributes,G=c.enabledAttributes;for(let V=0,Y=G.length;V<Y;V++)G[V]!==k[V]&&(s.disableVertexAttribArray(V),G[V]=0)}function E(k,G,V,Y,Z,J,nt){nt===!0?s.vertexAttribIPointer(k,G,V,Z,J):s.vertexAttribPointer(k,G,V,Y,Z,J)}function I(k,G,V,Y){if(n.isWebGL2===!1&&(k.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let Z=Y.attributes,J=V.getAttributes(),nt=G.defaultAttributeValues;for(let ot in J){let _t=J[ot];if(_t.location>=0){let Ut=Z[ot];if(Ut===void 0&&(ot==="instanceMatrix"&&k.instanceMatrix&&(Ut=k.instanceMatrix),ot==="instanceColor"&&k.instanceColor&&(Ut=k.instanceColor)),Ut!==void 0){let $=Ut.normalized,st=Ut.itemSize,vt=e.get(Ut);if(vt===void 0)continue;let Ct=vt.buffer,Et=vt.type,pt=vt.bytesPerElement,Nt=n.isWebGL2===!0&&(Et===s.INT||Et===s.UNSIGNED_INT||Ut.gpuType===mh);if(Ut.isInterleavedBufferAttribute){let gt=Ut.data,P=gt.stride,ht=Ut.offset;if(gt.isInstancedInterleavedBuffer){for(let Q=0;Q<_t.locationSize;Q++)T(_t.location+Q,gt.meshPerAttribute);k.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Q=0;Q<_t.locationSize;Q++)w(_t.location+Q);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Q=0;Q<_t.locationSize;Q++)E(_t.location+Q,st/_t.locationSize,Et,$,P*pt,(ht+st/_t.locationSize*Q)*pt,Nt)}else{if(Ut.isInstancedBufferAttribute){for(let gt=0;gt<_t.locationSize;gt++)T(_t.location+gt,Ut.meshPerAttribute);k.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let gt=0;gt<_t.locationSize;gt++)w(_t.location+gt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let gt=0;gt<_t.locationSize;gt++)E(_t.location+gt,st/_t.locationSize,Et,$,st*pt,st/_t.locationSize*gt*pt,Nt)}}else if(nt!==void 0){let $=nt[ot];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(_t.location,$);break;case 3:s.vertexAttrib3fv(_t.location,$);break;case 4:s.vertexAttrib4fv(_t.location,$);break;default:s.vertexAttrib1fv(_t.location,$)}}}}b()}function z(){K();for(let k in o){let G=o[k];for(let V in G){let Y=G[V];for(let Z in Y)g(Y[Z].object),delete Y[Z];delete G[V]}delete o[k]}}function S(k){if(o[k.id]===void 0)return;let G=o[k.id];for(let V in G){let Y=G[V];for(let Z in Y)g(Y[Z].object),delete Y[Z];delete G[V]}delete o[k.id]}function R(k){for(let G in o){let V=o[G];if(V[k.id]===void 0)continue;let Y=V[k.id];for(let Z in Y)g(Y[Z].object),delete Y[Z];delete V[k.id]}}function K(){j(),h=!0,c!==l&&(c=l,f(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:K,resetDefaultState:j,dispose:z,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:w,disableUnusedAttributes:b}}function bm(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,d){s.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),e.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Mm(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),m=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,w=a||t.has("OES_texture_float"),T=v&&w,b=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:w,floatVertexTextures:T,maxSamples:b}}function Sm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Cn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,v=_*4,w=m.clippingState||null;l.value=w,w=h(g,u,v,f);for(let T=0;T!==v;++T)w[T]=e[T];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,w=f;v!==y;++v,w+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function wm(s){let t=new WeakMap;function e(a,o){return o===co?a.mapping=ji:o===ho&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===co||o===ho)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xo(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=class extends Pr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,kc=[.125,.215,.35,.446,.526,.582],gi=20,Ka=new Lr,Dc=new Lt,ja=null,Qa=0,to=0,pi=(1+Math.sqrt(5))/2,Wi=1/pi,Uc=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,pi,Wi),new C(0,pi,-Wi),new C(Wi,0,pi),new C(-Wi,0,pi),new C(pi,Wi,0),new C(-pi,Wi,0)],ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Qa,to),t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:As,format:hn,colorSpace:Qn,depthBuffer:!1},i=Nc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Em(r)),this._blurMaterial=Tm(r,t,e)}return i}_compileMaterial(t){let e=new ct(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,i){let o=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Dc),h.toneMapping=qn,h.autoClear=!1;let f=new Ne({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new ct(new oe,f),y=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,y=!0):(f.color.copy(Dc),y=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;lr(i,_*v,m>2?v:0,v,v),h.setRenderTarget(i),y&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ji||t.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Uc[(i-1)%Uc.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ct(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gi-1),y=r/g,p=isFinite(r)?1+Math.floor(h*y):gi;p>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${gi}`);let m=[],_=0;for(let E=0;E<gi;++E){let I=E/y,z=Math.exp(-I*I/2);m.push(z),E===0?_+=z:E<p&&(_+=2*z)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let w=this._sizeLods[i],T=3*w*(i>v-Yi?i-v+Yi:0),b=4*(this._cubeSize-w);lr(e,T,b,3*w,2*w),l.setRenderTarget(e),l.render(d,Ka)}};function Em(s){let t=[],e=[],n=[],i=s,r=s-Yi+1+kc.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Yi?l=kc[a-s+Yi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,p=2,m=1,_=new Float32Array(y*g*f),v=new Float32Array(p*g*f),w=new Float32Array(m*g*f);for(let b=0;b<f;b++){let E=b%3*2/3-1,I=b>2?0:-1,z=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];_.set(z,y*g*b),v.set(u,p*g*b);let S=[b,b,b,b,b,b];w.set(S,m*g*b)}let T=new te;T.setAttribute("position",new pe(_,y)),T.setAttribute("uv",new pe(v,p)),T.setAttribute("faceIndex",new pe(w,m)),t.push(T),i>Yi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nc(s,t,e){let n=new In(s,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Tm(s,t,e){let n=new Float32Array(gi),i=new C(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:al(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Fc(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Oc(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function al(){return`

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
	`}function Am(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===co||l===ho,h=l===ji||l===Qi;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new ns(s)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new ns(s));let u=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Rm(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Cm(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)t.remove(y[p])}u.removeEventListener("dispose",a),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let p=0,m=y.length;p<m;p++)t.update(y[p],s.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let _=f.array;y=f.version;for(let v=0,w=_.length;v<w;v+=3){let T=_[v+0],b=_[v+1],E=_[v+2];u.push(T,b,b,E,E,T)}}else if(g!==void 0){let _=g.array;y=g.version;for(let v=0,w=_.length/3-1;v<w;v+=3){let T=v+0,b=v+1,E=v+2;u.push(T,b,b,E,E,T)}}else return;let p=new(wh(u)?Cr:Rr)(u,1);p.version=y;let m=r.get(d);m&&t.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Pm(s,t,e,n){let i=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){s.drawElements(r,g,o,f*l),e.update(g,r,1)}function d(f,g,y){if(y===0)return;let p,m;if(i)p=s,m="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,f*l,y),e.update(g,r,y)}function u(f,g,y){if(y===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<y;m++)this.render(f[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,f,0,y);let m=0;for(let _=0;_<y;_++)m+=g[_];e.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Im(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lm(s,t){return s[0]-t[0]}function km(s,t){return Math.abs(t[1])-Math.abs(s[1])}function Dm(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Te,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let K=function(){S.dispose(),r.delete(h),h.removeEventListener("dispose",K)};y!==void 0&&y.texture.dispose();let p=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,_=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],b=0;p===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let E=h.attributes.position.count*b,I=1;E>t.maxTextureSize&&(I=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let z=new Float32Array(E*I*4*g),S=new Er(z,E,I,g);S.type=yn,S.needsUpdate=!0;let R=b*4;for(let j=0;j<g;j++){let k=v[j],G=w[j],V=T[j],Y=E*I*4*j;for(let Z=0;Z<k.count;Z++){let J=Z*R;p===!0&&(a.fromBufferAttribute(k,Z),z[Y+J+0]=a.x,z[Y+J+1]=a.y,z[Y+J+2]=a.z,z[Y+J+3]=0),m===!0&&(a.fromBufferAttribute(G,Z),z[Y+J+4]=a.x,z[Y+J+5]=a.y,z[Y+J+6]=a.z,z[Y+J+7]=0),_===!0&&(a.fromBufferAttribute(V,Z),z[Y+J+8]=a.x,z[Y+J+9]=a.y,z[Y+J+10]=a.z,z[Y+J+11]=V.itemSize===4?a.w:1)}}y={count:g,texture:S,size:new rt(E,I)},r.set(h,y),h.addEventListener("dispose",K)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let m=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(s,"morphTargetBaseInfluence",m),d.getUniforms().setValue(s,"morphTargetInfluences",u)}d.getUniforms().setValue(s,"morphTargetsTexture",y.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}else{let f=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){let w=g[v];w[0]=v,w[1]=u[v]}g.sort(km);for(let v=0;v<8;v++)v<f&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Lm);let y=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let w=o[v],T=w[0],b=w[1];T!==Number.MAX_SAFE_INTEGER&&b?(y&&h.getAttribute("morphTarget"+v)!==y[T]&&h.setAttribute("morphTarget"+v,y[T]),p&&h.getAttribute("morphNormal"+v)!==p[T]&&h.setAttribute("morphNormal"+v,p[T]),i[v]=b,m+=b):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let _=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",_),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Um(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var kr=class extends Ye{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:xi,h!==xi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xi&&(n=Gn),n===void 0&&h===ts&&(n=vi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Re,this.minFilter=l!==void 0?l:Re,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rh=new Ye,Ch=new kr(1,1);Ch.compareFunction=Sh;var Ph=new Er,Ih=new yo,Lh=new Ir,zc=[],Bc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Gc=new Float32Array(4);function os(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=zc[i];if(r===void 0&&(r=new Float32Array(i),zc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Me(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $r(s,t){let e=Bc[t];e===void 0&&(e=new Int32Array(t),Bc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Nm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Me(e,t)}}function Om(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Me(e,t)}}function zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Me(e,t)}}function Bm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(be(e,n))return;Gc.set(n),s.uniformMatrix2fv(this.addr,!1,Gc),Me(e,n)}}function Hm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(be(e,n))return;Vc.set(n),s.uniformMatrix3fv(this.addr,!1,Vc),Me(e,n)}}function Vm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(be(e,n))return;Hc.set(n),s.uniformMatrix4fv(this.addr,!1,Hc),Me(e,n)}}function Gm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Me(e,t)}}function Xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Me(e,t)}}function qm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Me(e,t)}}function Ym(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function $m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Me(e,t)}}function Zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Me(e,t)}}function Jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Me(e,t)}}function Km(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Ch:Rh;e.setTexture2D(t||r,i)}function jm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ih,i)}function Qm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Lh,i)}function t0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ph,i)}function e0(s){switch(s){case 5126:return Nm;case 35664:return Fm;case 35665:return Om;case 35666:return zm;case 35674:return Bm;case 35675:return Hm;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return $m;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t0}}function n0(s,t){s.uniform1fv(this.addr,t)}function i0(s,t){let e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function s0(s,t){let e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function r0(s,t){let e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function a0(s,t){let e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function o0(s,t){let e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function l0(s,t){let e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function c0(s,t){s.uniform1iv(this.addr,t)}function h0(s,t){s.uniform2iv(this.addr,t)}function u0(s,t){s.uniform3iv(this.addr,t)}function d0(s,t){s.uniform4iv(this.addr,t)}function f0(s,t){s.uniform1uiv(this.addr,t)}function p0(s,t){s.uniform2uiv(this.addr,t)}function m0(s,t){s.uniform3uiv(this.addr,t)}function g0(s,t){s.uniform4uiv(this.addr,t)}function y0(s,t,e){let n=this.cache,i=t.length,r=$r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Rh,r[a])}function v0(s,t,e){let n=this.cache,i=t.length,r=$r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ih,r[a])}function x0(s,t,e){let n=this.cache,i=t.length,r=$r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Lh,r[a])}function _0(s,t,e){let n=this.cache,i=t.length,r=$r(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ph,r[a])}function b0(s){switch(s){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return a0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return _0}}var _o=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e0(e.type)}},bo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b0(e.type)}},Mo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},eo=/(\w+)(\])?(\[|\.)?/g;function Wc(s,t){s.seq.push(t),s.map[t.id]=t}function M0(s,t,e){let n=s.name,i=n.length;for(eo.lastIndex=0;;){let r=eo.exec(n),a=eo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Wc(e,c===void 0?new _o(o,s,t):new bo(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Mo(o),Wc(e,d)),e=d}}}var Ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);M0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Xc(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var S0=37297,w0=0;function E0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function T0(s){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(s),n;switch(t===e?n="":t===_r&&e===xr?n="LinearDisplayP3ToLinearSRGB":t===xr&&e===_r&&(n="LinearSRGBToLinearDisplayP3"),s){case Qn:case Yr:return[n,"LinearTransferOETF"];case qe:case rl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function qc(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+E0(s.getShaderSource(t),a)}else return i}function A0(s,t){let e=T0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function R0(s,t){let e;switch(t){case Wu:e="Linear";break;case Xu:e="Reinhard";break;case qu:e="OptimizedCineon";break;case nl:e="ACESFilmic";break;case $u:e="AgX";break;case Zu:e="Neutral";break;case Yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function C0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($i).join(`
`)}function P0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($i).join(`
`)}function I0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $i(s){return s!==""}function Yc(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $c(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var k0=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(s){return s.replace(k0,U0)}var D0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function U0(s,t){let e=Wt[t];if(e===void 0){let n=D0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return So(e)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(s){return s.replace(N0,F0)}function F0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(t+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===fh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function z0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function H0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case el:t="ENVMAP_BLENDING_MULTIPLY";break;case Vu:t="ENVMAP_BLENDING_MIX";break;case Gu:t="ENVMAP_BLENDING_ADD";break}return t}function V0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function G0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=O0(e),c=z0(e),h=B0(e),d=H0(e),u=V0(e),f=e.isWebGL2?"":C0(e),g=P0(e),y=I0(r),p=i.createProgram(),m,_,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter($i).join(`
`),m.length>0&&(m+=`
`),_=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter($i).join(`
`),_.length>0&&(_+=`
`)):(m=[Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($i).join(`
`),_=[f,Jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==qn?R0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,A0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($i).join(`
`)),a=So(a),a=Yc(a,e),a=$c(a,e),o=So(o),o=Yc(o,e),o=$c(o,e),a=Zc(a),o=Zc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let w=v+m+a,T=v+_+o,b=Xc(i,i.VERTEX_SHADER,w),E=Xc(i,i.FRAGMENT_SHADER,T);i.attachShader(p,b),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function I(K){if(s.debug.checkShaderErrors){let j=i.getProgramInfoLog(p).trim(),k=i.getShaderInfoLog(b).trim(),G=i.getShaderInfoLog(E).trim(),V=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,b,E);else{let Z=qc(i,b,"vertex"),J=qc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+K.name+`
Material Type: `+K.type+`

Program Info Log: `+j+`
`+Z+`
`+J)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(k===""||G==="")&&(Y=!1);Y&&(K.diagnostics={runnable:V,programLog:j,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:_}})}i.deleteShader(b),i.deleteShader(E),z=new Ki(i,p),S=L0(i,p)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,S0)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var W0=0,wo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eo(t),e.set(t,n)),n}},Eo=class{constructor(t){this.id=W0++,this.code=t,this.usedTimes=0}};function X0(s,t,e,n,i,r,a){let o=new Ar,l=new wo,c=new Set,h=[],d=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,g=i.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,R,K,j,k){let G=j.fog,V=k.geometry,Y=S.isMeshStandardMaterial?j.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),J=Z&&Z.mapping===qr?Z.image.height:null,nt=y[S.type];S.precision!==null&&(g=i.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=ot!==void 0?ot.length:0,Ut=0;V.morphAttributes.position!==void 0&&(Ut=1),V.morphAttributes.normal!==void 0&&(Ut=2),V.morphAttributes.color!==void 0&&(Ut=3);let $,st,vt,Ct;if(nt){let se=gn[nt];$=se.vertexShader,st=se.fragmentShader}else $=S.vertexShader,st=S.fragmentShader,l.update(S),vt=l.getVertexShaderID(S),Ct=l.getFragmentShaderID(S);let Et=s.getRenderTarget(),pt=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,gt=!!S.map,P=!!S.matcap,ht=!!Z,Q=!!S.aoMap,ut=!!S.lightMap,tt=!!S.bumpMap,bt=!!S.normalMap,mt=!!S.displacementMap,Tt=!!S.emissiveMap,L=!!S.metalnessMap,M=!!S.roughnessMap,x=S.anisotropy>0,D=S.clearcoat>0,U=S.iridescence>0,F=S.sheen>0,B=S.transmission>0,at=x&&!!S.anisotropyMap,Mt=D&&!!S.clearcoatMap,et=D&&!!S.clearcoatNormalMap,lt=D&&!!S.clearcoatRoughnessMap,At=U&&!!S.iridescenceMap,it=U&&!!S.iridescenceThicknessMap,ee=F&&!!S.sheenColorMap,kt=F&&!!S.sheenRoughnessMap,It=!!S.specularMap,Rt=!!S.specularColorMap,wt=!!S.specularIntensityMap,$t=B&&!!S.transmissionMap,Ft=B&&!!S.thicknessMap,le=!!S.gradientMap,N=!!S.alphaMap,yt=S.alphaTest>0,W=!!S.alphaHash,dt=!!S.extensions,xt=qn;S.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(xt=s.toneMapping);let Zt={isWebGL2:d,shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:st,defines:S.defines,customVertexShaderID:vt,customFragmentShaderID:Ct,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:Nt,instancing:pt,instancingColor:pt&&k.instanceColor!==null,instancingMorph:pt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Qn,alphaToCoverage:!!S.alphaToCoverage,map:gt,matcap:P,envMap:ht,envMapMode:ht&&Z.mapping,envMapCubeUVHeight:J,aoMap:Q,lightMap:ut,bumpMap:tt,normalMap:bt,displacementMap:f&&mt,emissiveMap:Tt,normalMapObjectSpace:bt&&S.normalMapType===rd,normalMapTangentSpace:bt&&S.normalMapType===sl,metalnessMap:L,roughnessMap:M,anisotropy:x,anisotropyMap:at,clearcoat:D,clearcoatMap:Mt,clearcoatNormalMap:et,clearcoatRoughnessMap:lt,iridescence:U,iridescenceMap:At,iridescenceThicknessMap:it,sheen:F,sheenColorMap:ee,sheenRoughnessMap:kt,specularMap:It,specularColorMap:Rt,specularIntensityMap:wt,transmission:B,transmissionMap:$t,thicknessMap:Ft,gradientMap:le,opaque:S.transparent===!1&&S.blending===Xn&&S.alphaToCoverage===!1,alphaMap:N,alphaTest:yt,alphaHash:W,combine:S.combine,mapUv:gt&&p(S.map.channel),aoMapUv:Q&&p(S.aoMap.channel),lightMapUv:ut&&p(S.lightMap.channel),bumpMapUv:tt&&p(S.bumpMap.channel),normalMapUv:bt&&p(S.normalMap.channel),displacementMapUv:mt&&p(S.displacementMap.channel),emissiveMapUv:Tt&&p(S.emissiveMap.channel),metalnessMapUv:L&&p(S.metalnessMap.channel),roughnessMapUv:M&&p(S.roughnessMap.channel),anisotropyMapUv:at&&p(S.anisotropyMap.channel),clearcoatMapUv:Mt&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:et&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&p(S.sheenRoughnessMap.channel),specularMapUv:It&&p(S.specularMap.channel),specularColorMapUv:Rt&&p(S.specularColorMap.channel),specularIntensityMapUv:wt&&p(S.specularIntensityMap.channel),transmissionMapUv:$t&&p(S.transmissionMap.channel),thicknessMapUv:Ft&&p(S.thicknessMap.channel),alphaMapUv:N&&p(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(gt||N),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ut,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&K.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:gt&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_e,flipSided:S.side===De,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:dt&&S.extensions.derivatives===!0,extensionFragDepth:dt&&S.extensions.fragDepth===!0,extensionDrawBuffers:dt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:dt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:dt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:dt&&S.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function _(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let K in S.defines)R.push(K),R.push(S.defines[K]);return S.isRawShaderMaterial===!1&&(v(R,S),w(R,S),R.push(s.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function v(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function w(S,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.instancingMorph&&o.enable(4),R.matcap&&o.enable(5),R.envMap&&o.enable(6),R.normalMapObjectSpace&&o.enable(7),R.normalMapTangentSpace&&o.enable(8),R.clearcoat&&o.enable(9),R.iridescence&&o.enable(10),R.alphaTest&&o.enable(11),R.vertexColors&&o.enable(12),R.vertexAlphas&&o.enable(13),R.vertexUv1s&&o.enable(14),R.vertexUv2s&&o.enable(15),R.vertexUv3s&&o.enable(16),R.vertexTangents&&o.enable(17),R.anisotropy&&o.enable(18),R.alphaHash&&o.enable(19),R.batching&&o.enable(20),S.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.alphaToCoverage&&o.enable(20),S.push(o.mask)}function T(S){let R=y[S.type],K;if(R){let j=gn[R];K=Id.clone(j.uniforms)}else K=S.uniforms;return K}function b(S,R){let K;for(let j=0,k=h.length;j<k;j++){let G=h[j];if(G.cacheKey===R){K=G,++K.usedTimes;break}}return K===void 0&&(K=new G0(s,R,S,r),h.push(K)),K}function E(S){if(--S.usedTimes===0){let R=h.indexOf(S);h[R]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function z(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:T,acquireProgram:b,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:z}}function q0(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Kc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jc(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,f,g,y,p){let m=s[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:p},s[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=y,m.group=p),t++,m}function o(d,u,f,g,y,p){let m=a(d,u,f,g,y,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(d,u,f,g,y,p){let m=a(d,u,f,g,y,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,u){e.length>1&&e.sort(d||Y0),n.length>1&&n.sort(u||Kc),i.length>1&&i.sort(u||Kc)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function $0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new jc,s.set(n,[a])):i>=r.length?(a=new jc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Z0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function J0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var K0=0;function j0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Q0(s,t){let e=new Z0,n=J0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,a=new Kt,o=new Kt;function l(h,d){let u=0,f=0,g=0;for(let K=0;K<9;K++)i.probe[K].set(0,0,0);let y=0,p=0,m=0,_=0,v=0,w=0,T=0,b=0,E=0,I=0,z=0;h.sort(j0);let S=d===!0?Math.PI:1;for(let K=0,j=h.length;K<j;K++){let k=h[K],G=k.color,V=k.intensity,Y=k.distance,Z=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=G.r*V*S,f+=G.g*V*S,g+=G.b*V*S;else if(k.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(k.sh.coefficients[J],V);z++}else if(k.isDirectionalLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity*S),k.castShadow){let nt=k.shadow,ot=n.get(k);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.directionalShadow[y]=ot,i.directionalShadowMap[y]=Z,i.directionalShadowMatrix[y]=k.shadow.matrix,w++}i.directional[y]=J,y++}else if(k.isSpotLight){let J=e.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(G).multiplyScalar(V*S),J.distance=Y,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,i.spot[m]=J;let nt=k.shadow;if(k.map&&(i.spotLightMap[E]=k.map,E++,nt.updateMatrices(k),k.castShadow&&I++),i.spotLightMatrix[m]=nt.matrix,k.castShadow){let ot=n.get(k);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.spotShadow[m]=ot,i.spotShadowMap[m]=Z,b++}m++}else if(k.isRectAreaLight){let J=e.get(k);J.color.copy(G).multiplyScalar(V),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),i.rectArea[_]=J,_++}else if(k.isPointLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity*S),J.distance=k.distance,J.decay=k.decay,k.castShadow){let nt=k.shadow,ot=n.get(k);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,i.pointShadow[p]=ot,i.pointShadowMap[p]=Z,i.pointShadowMatrix[p]=k.shadow.matrix,T++}i.point[p]=J,p++}else if(k.isHemisphereLight){let J=e.get(k);J.skyColor.copy(k.color).multiplyScalar(V*S),J.groundColor.copy(k.groundColor).multiplyScalar(V*S),i.hemi[v]=J,v++}}_>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let R=i.hash;(R.directionalLength!==y||R.pointLength!==p||R.spotLength!==m||R.rectAreaLength!==_||R.hemiLength!==v||R.numDirectionalShadows!==w||R.numPointShadows!==T||R.numSpotShadows!==b||R.numSpotMaps!==E||R.numLightProbes!==z)&&(i.directional.length=y,i.spot.length=m,i.rectArea.length=_,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=b+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=z,R.directionalLength=y,R.pointLength=p,R.spotLength=m,R.rectAreaLength=_,R.hemiLength=v,R.numDirectionalShadows=w,R.numPointShadows=T,R.numSpotShadows=b,R.numSpotMaps=E,R.numLightProbes=z,i.version=K0++)}function c(h,d){let u=0,f=0,g=0,y=0,p=0,m=d.matrixWorldInverse;for(let _=0,v=h.length;_<v;_++){let w=h[_];if(w.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),u++}else if(w.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),o.identity(),a.copy(w.matrixWorld),a.premultiply(m),o.extractRotation(a),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:i}}function Qc(s,t){let e=new Q0(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(d){n.push(d)}function o(d){i.push(d)}function l(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function tg(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Qc(s,t),e.set(r,[l])):a>=o.length?(l=new Qc(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var To=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`;function ig(s,t,e){let n=new Rs,i=new rt,r=new rt,a=new Te,o=new To({depthPacking:sd}),l=new Ao,c={},h=e.maxTextureSize,d={[$n]:De,[De]:$n,[_e]:_e},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:eg,fragmentShader:ng}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new te;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let m=this.type;this.render=function(b,E,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let z=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),K=s.state;K.setBlending(Wn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let j=m!==Rn&&this.type===Rn,k=m===Rn&&this.type!==Rn;for(let G=0,V=b.length;G<V;G++){let Y=b[G],Z=Y.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let J=Z.getFrameExtents();if(i.multiply(J),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,Z.mapSize.y=r.y)),Z.map===null||j===!0||k===!0){let ot=this.type!==Rn?{minFilter:Re,magFilter:Re}:{};Z.map!==null&&Z.map.dispose(),Z.map=new In(i.x,i.y,ot),Z.map.texture.name=Y.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();let nt=Z.getViewportCount();for(let ot=0;ot<nt;ot++){let _t=Z.getViewport(ot);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),K.viewport(a),Z.updateMatrices(Y,ot),n=Z.getFrustum(),w(E,I,Z.camera,Y,this.type)}Z.isPointLightShadow!==!0&&this.type===Rn&&_(Z,I),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(z,S,R)};function _(b,E){let I=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new In(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,I,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,I,f,y,null)}function v(b,E,I,z){let S=null,R=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=I.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let K=S.uuid,j=E.uuid,k=c[K];k===void 0&&(k={},c[K]=k);let G=k[j];G===void 0&&(G=S.clone(),k[j]=G,E.addEventListener("dispose",T)),S=G}if(S.visible=E.visible,S.wireframe=E.wireframe,z===Rn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:d[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let K=s.properties.get(S);K.light=I}return S}function w(b,E,I,z,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Rn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let j=t.update(b),k=b.material;if(Array.isArray(k)){let G=j.groups;for(let V=0,Y=G.length;V<Y;V++){let Z=G[V],J=k[Z.materialIndex];if(J&&J.visible){let nt=v(b,J,z,S);b.onBeforeShadow(s,b,E,I,j,nt,Z),s.renderBufferDirect(I,null,j,nt,b,Z),b.onAfterShadow(s,b,E,I,j,nt,Z)}}}else if(k.visible){let G=v(b,k,z,S);b.onBeforeShadow(s,b,E,I,j,G,null),s.renderBufferDirect(I,null,j,G,b,null),b.onAfterShadow(s,b,E,I,j,G,null)}}let K=b.children;for(let j=0,k=K.length;j<k;j++)w(K[j],E,I,z,S)}function T(b){b.target.removeEventListener("dispose",T);for(let I in c){let z=c[I],S=b.target.uuid;S in z&&(z[S].dispose(),delete z[S])}}}function sg(s,t,e){let n=e.isWebGL2;function i(){let N=!1,yt=new Te,W=null,dt=new Te(0,0,0,0);return{setMask:function(xt){W!==xt&&!N&&(s.colorMask(xt,xt,xt,xt),W=xt)},setLocked:function(xt){N=xt},setClear:function(xt,Zt,se,Ae,tn){tn===!0&&(xt*=Ae,Zt*=Ae,se*=Ae),yt.set(xt,Zt,se,Ae),dt.equals(yt)===!1&&(s.clearColor(xt,Zt,se,Ae),dt.copy(yt))},reset:function(){N=!1,W=null,dt.set(-1,0,0,0)}}}function r(){let N=!1,yt=null,W=null,dt=null;return{setTest:function(xt){xt?pt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(xt){yt!==xt&&!N&&(s.depthMask(xt),yt=xt)},setFunc:function(xt){if(W!==xt){switch(xt){case Uu:s.depthFunc(s.NEVER);break;case Nu:s.depthFunc(s.ALWAYS);break;case Fu:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case Ou:s.depthFunc(s.EQUAL);break;case zu:s.depthFunc(s.GEQUAL);break;case Bu:s.depthFunc(s.GREATER);break;case Hu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}W=xt}},setLocked:function(xt){N=xt},setClear:function(xt){dt!==xt&&(s.clearDepth(xt),dt=xt)},reset:function(){N=!1,yt=null,W=null,dt=null}}}function a(){let N=!1,yt=null,W=null,dt=null,xt=null,Zt=null,se=null,Ae=null,tn=null;return{setTest:function(re){N||(re?pt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(re){yt!==re&&!N&&(s.stencilMask(re),yt=re)},setFunc:function(re,Oe,mn){(W!==re||dt!==Oe||xt!==mn)&&(s.stencilFunc(re,Oe,mn),W=re,dt=Oe,xt=mn)},setOp:function(re,Oe,mn){(Zt!==re||se!==Oe||Ae!==mn)&&(s.stencilOp(re,Oe,mn),Zt=re,se=Oe,Ae=mn)},setLocked:function(re){N=re},setClear:function(re){tn!==re&&(s.clearStencil(re),tn=re)},reset:function(){N=!1,yt=null,W=null,dt=null,xt=null,Zt=null,se=null,Ae=null,tn=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,y=[],p=null,m=!1,_=null,v=null,w=null,T=null,b=null,E=null,I=null,z=new Lt(0,0,0),S=0,R=!1,K=null,j=null,k=null,G=null,V=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,J=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Z=J>=1):nt.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Z=J>=2);let ot=null,_t={},Ut=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),st=new Te().fromArray(Ut),vt=new Te().fromArray($);function Ct(N,yt,W,dt){let xt=new Uint8Array(4),Zt=s.createTexture();s.bindTexture(N,Zt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let se=0;se<W;se++)n&&(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)?s.texImage3D(yt,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(yt+se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return Zt}let Et={};Et[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Et[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),pt(s.DEPTH_TEST),l.setFunc(mr),mt(!1),Tt(Il),pt(s.CULL_FACE),tt(Wn);function pt(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function Nt(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function gt(N,yt){return f[N]!==yt?(s.bindFramebuffer(N,yt),f[N]=yt,n&&(N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=yt),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=yt)),!0):!1}function P(N,yt){let W=y,dt=!1;if(N){W=g.get(yt),W===void 0&&(W=[],g.set(yt,W));let xt=N.textures;if(W.length!==xt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let Zt=0,se=xt.length;Zt<se;Zt++)W[Zt]=s.COLOR_ATTACHMENT0+Zt;W.length=xt.length,dt=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,dt=!0);if(dt)if(e.isWebGL2)s.drawBuffers(W);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(W);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ht(N){return p!==N?(s.useProgram(N),p=N,!0):!1}let Q={[mi]:s.FUNC_ADD,[_u]:s.FUNC_SUBTRACT,[bu]:s.FUNC_REVERSE_SUBTRACT};if(n)Q[Dl]=s.MIN,Q[Ul]=s.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Q[Dl]=N.MIN_EXT,Q[Ul]=N.MAX_EXT)}let ut={[Mu]:s.ZERO,[Su]:s.ONE,[wu]:s.SRC_COLOR,[oo]:s.SRC_ALPHA,[Pu]:s.SRC_ALPHA_SATURATE,[Ru]:s.DST_COLOR,[Tu]:s.DST_ALPHA,[Eu]:s.ONE_MINUS_SRC_COLOR,[lo]:s.ONE_MINUS_SRC_ALPHA,[Cu]:s.ONE_MINUS_DST_COLOR,[Au]:s.ONE_MINUS_DST_ALPHA,[Iu]:s.CONSTANT_COLOR,[Lu]:s.ONE_MINUS_CONSTANT_COLOR,[ku]:s.CONSTANT_ALPHA,[Du]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(N,yt,W,dt,xt,Zt,se,Ae,tn,re){if(N===Wn){m===!0&&(Nt(s.BLEND),m=!1);return}if(m===!1&&(pt(s.BLEND),m=!0),N!==xu){if(N!==_||re!==R){if((v!==mi||b!==mi)&&(s.blendEquation(s.FUNC_ADD),v=mi,b=mi),re)switch(N){case Xn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.ONE,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Xn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Es:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,T=null,E=null,I=null,z.set(0,0,0),S=0,_=N,R=re}return}xt=xt||yt,Zt=Zt||W,se=se||dt,(yt!==v||xt!==b)&&(s.blendEquationSeparate(Q[yt],Q[xt]),v=yt,b=xt),(W!==w||dt!==T||Zt!==E||se!==I)&&(s.blendFuncSeparate(ut[W],ut[dt],ut[Zt],ut[se]),w=W,T=dt,E=Zt,I=se),(Ae.equals(z)===!1||tn!==S)&&(s.blendColor(Ae.r,Ae.g,Ae.b,tn),z.copy(Ae),S=tn),_=N,R=!1}function bt(N,yt){N.side===_e?Nt(s.CULL_FACE):pt(s.CULL_FACE);let W=N.side===De;yt&&(W=!W),mt(W),N.blending===Xn&&N.transparent===!1?tt(Wn):tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),o.setMask(N.colorWrite);let dt=N.stencilWrite;c.setTest(dt),dt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),M(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){K!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),K=N)}function Tt(N){N!==gu?(pt(s.CULL_FACE),N!==j&&(N===Il?s.cullFace(s.BACK):N===yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),j=N}function L(N){N!==k&&(Z&&s.lineWidth(N),k=N)}function M(N,yt,W){N?(pt(s.POLYGON_OFFSET_FILL),(G!==yt||V!==W)&&(s.polygonOffset(yt,W),G=yt,V=W)):Nt(s.POLYGON_OFFSET_FILL)}function x(N){N?pt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function D(N){N===void 0&&(N=s.TEXTURE0+Y-1),ot!==N&&(s.activeTexture(N),ot=N)}function U(N,yt,W){W===void 0&&(ot===null?W=s.TEXTURE0+Y-1:W=ot);let dt=_t[W];dt===void 0&&(dt={type:void 0,texture:void 0},_t[W]=dt),(dt.type!==N||dt.texture!==yt)&&(ot!==W&&(s.activeTexture(W),ot=W),s.bindTexture(N,yt||Et[N]),dt.type=N,dt.texture=yt)}function F(){let N=_t[ot];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function B(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function At(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(N){st.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),st.copy(N))}function wt(N){vt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function $t(N,yt){let W=d.get(yt);W===void 0&&(W=new WeakMap,d.set(yt,W));let dt=W.get(N);dt===void 0&&(dt=s.getUniformBlockIndex(yt,N.name),W.set(N,dt))}function Ft(N,yt){let dt=d.get(yt).get(N);h.get(yt)!==dt&&(s.uniformBlockBinding(yt,dt,N.__bindingPointIndex),h.set(yt,dt))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ot=null,_t={},f={},g=new WeakMap,y=[],p=null,m=!1,_=null,v=null,w=null,T=null,b=null,E=null,I=null,z=new Lt(0,0,0),S=0,R=!1,K=null,j=null,k=null,G=null,V=null,st.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:pt,disable:Nt,bindFramebuffer:gt,drawBuffers:P,useProgram:ht,setBlending:tt,setMaterial:bt,setFlipSided:mt,setCullFace:Tt,setLineWidth:L,setPolygonOffset:M,setScissorTest:x,activeTexture:D,bindTexture:U,unbindTexture:F,compressedTexImage2D:B,compressedTexImage3D:at,texImage2D:kt,texImage3D:It,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:it,texStorage3D:ee,texSubImage2D:Mt,texSubImage3D:et,compressedTexSubImage2D:lt,compressedTexSubImage3D:At,scissor:Rt,viewport:wt,reset:le}}function rg(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new rt,d=new WeakMap,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(M,x){return g?new OffscreenCanvas(M,x):Mr("canvas")}function p(M,x,D,U){let F=1,B=L(M);if((B.width>U||B.height>U)&&(F=U/Math.max(B.width,B.height)),F<1||x===!0)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let at=x?mo:Math.floor,Mt=at(F*B.width),et=at(F*B.height);u===void 0&&(u=y(Mt,et));let lt=D?y(Mt,et):u;return lt.width=Mt,lt.height=et,lt.getContext("2d").drawImage(M,0,0,Mt,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Mt+"x"+et+")."),lt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),M;return M}function m(M){let x=L(M);return pc(x.width)&&pc(x.height)}function _(M){return o?!1:M.wrapS!==cn||M.wrapT!==cn||M.minFilter!==Re&&M.minFilter!==Xe}function v(M,x){return M.generateMipmaps&&x&&M.minFilter!==Re&&M.minFilter!==Xe}function w(M){s.generateMipmap(M)}function T(M,x,D,U,F=!1){if(o===!1)return x;if(M!==null){if(s[M]!==void 0)return s[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let B=x;if(x===s.RED&&(D===s.FLOAT&&(B=s.R32F),D===s.HALF_FLOAT&&(B=s.R16F),D===s.UNSIGNED_BYTE&&(B=s.R8)),x===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(B=s.R8UI),D===s.UNSIGNED_SHORT&&(B=s.R16UI),D===s.UNSIGNED_INT&&(B=s.R32UI),D===s.BYTE&&(B=s.R8I),D===s.SHORT&&(B=s.R16I),D===s.INT&&(B=s.R32I)),x===s.RG&&(D===s.FLOAT&&(B=s.RG32F),D===s.HALF_FLOAT&&(B=s.RG16F),D===s.UNSIGNED_BYTE&&(B=s.RG8)),x===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(B=s.RG8UI),D===s.UNSIGNED_SHORT&&(B=s.RG16UI),D===s.UNSIGNED_INT&&(B=s.RG32UI),D===s.BYTE&&(B=s.RG8I),D===s.SHORT&&(B=s.RG16I),D===s.INT&&(B=s.RG32I)),x===s.RGBA){let at=F?vr:ne.getTransfer(U);D===s.FLOAT&&(B=s.RGBA32F),D===s.HALF_FLOAT&&(B=s.RGBA16F),D===s.UNSIGNED_BYTE&&(B=at===ae?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT_4_4_4_4&&(B=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(B=s.RGB5_A1)}return(B===s.R16F||B===s.R32F||B===s.RG16F||B===s.RG32F||B===s.RGBA16F||B===s.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function b(M,x,D){return v(M,D)===!0||M.isFramebufferTexture&&M.minFilter!==Re&&M.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function E(M){return M===Re||M===Nl||M===fs?s.NEAREST:s.LINEAR}function I(M){let x=M.target;x.removeEventListener("dispose",I),S(x),x.isVideoTexture&&d.delete(x)}function z(M){let x=M.target;x.removeEventListener("dispose",z),K(x)}function S(M){let x=n.get(M);if(x.__webglInit===void 0)return;let D=M.source,U=f.get(D);if(U){let F=U[x.__cacheKey];F.usedTimes--,F.usedTimes===0&&R(M),Object.keys(U).length===0&&f.delete(D)}n.remove(M)}function R(M){let x=n.get(M);s.deleteTexture(x.__webglTexture);let D=M.source,U=f.get(D);delete U[x.__cacheKey],a.memory.textures--}function K(M){let x=n.get(M);if(M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(x.__webglFramebuffer[U]))for(let F=0;F<x.__webglFramebuffer[U].length;F++)s.deleteFramebuffer(x.__webglFramebuffer[U][F]);else s.deleteFramebuffer(x.__webglFramebuffer[U]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[U])}else{if(Array.isArray(x.__webglFramebuffer))for(let U=0;U<x.__webglFramebuffer.length;U++)s.deleteFramebuffer(x.__webglFramebuffer[U]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let U=0;U<x.__webglColorRenderbuffer.length;U++)x.__webglColorRenderbuffer[U]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[U]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=M.textures;for(let U=0,F=D.length;U<F;U++){let B=n.get(D[U]);B.__webglTexture&&(s.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(D[U])}n.remove(M)}let j=0;function k(){j=0}function G(){let M=j;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),j+=1,M}function V(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function Y(M,x){let D=n.get(M);if(M.isVideoTexture&&mt(M),M.isRenderTargetTexture===!1&&M.version>0&&D.__version!==M.version){let U=M.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{vt(D,M,x);return}}e.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+x)}function Z(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){vt(D,M,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+x)}function J(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){vt(D,M,x);return}e.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+x)}function nt(M,x){let D=n.get(M);if(M.version>0&&D.__version!==M.version){Ct(D,M,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+x)}let ot={[Ts]:s.REPEAT,[cn]:s.CLAMP_TO_EDGE,[uo]:s.MIRRORED_REPEAT},_t={[Re]:s.NEAREST,[Nl]:s.NEAREST_MIPMAP_NEAREST,[fs]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[Sa]:s.LINEAR_MIPMAP_NEAREST,[yi]:s.LINEAR_MIPMAP_LINEAR},Ut={[ad]:s.NEVER,[dd]:s.ALWAYS,[od]:s.LESS,[Sh]:s.LEQUAL,[ld]:s.EQUAL,[ud]:s.GEQUAL,[cd]:s.GREATER,[hd]:s.NOTEQUAL};function $(M,x,D){if(x.type===yn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Xe||x.magFilter===Sa||x.magFilter===fs||x.magFilter===yi||x.minFilter===Xe||x.minFilter===Sa||x.minFilter===fs||x.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),D?(s.texParameteri(M,s.TEXTURE_WRAP_S,ot[x.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,ot[x.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,ot[x.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,_t[x.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,_t[x.minFilter])):(s.texParameteri(M,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(M,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(x.wrapS!==cn||x.wrapT!==cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(M,s.TEXTURE_MAG_FILTER,E(x.magFilter)),s.texParameteri(M,s.TEXTURE_MIN_FILTER,E(x.minFilter)),x.minFilter!==Re&&x.minFilter!==Xe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,Ut[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Re||x.minFilter!==fs&&x.minFilter!==yi||x.type===yn&&t.has("OES_texture_float_linear")===!1||o===!1&&x.type===As&&t.has("OES_texture_half_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");s.texParameterf(M,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function st(M,x){let D=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",I));let U=x.source,F=f.get(U);F===void 0&&(F={},f.set(U,F));let B=V(x);if(B!==M.__cacheKey){F[B]===void 0&&(F[B]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,D=!0),F[B].usedTimes++;let at=F[M.__cacheKey];at!==void 0&&(F[M.__cacheKey].usedTimes--,at.usedTimes===0&&R(x)),M.__cacheKey=B,M.__webglTexture=F[B].texture}return D}function vt(M,x,D){let U=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(U=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(U=s.TEXTURE_3D);let F=st(M,x),B=x.source;e.bindTexture(U,M.__webglTexture,s.TEXTURE0+D);let at=n.get(B);if(B.version!==at.__version||F===!0){e.activeTexture(s.TEXTURE0+D);let Mt=ne.getPrimaries(ne.workingColorSpace),et=x.colorSpace===Vn?null:ne.getPrimaries(x.colorSpace),lt=x.colorSpace===Vn||Mt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let At=_(x)&&m(x.image)===!1,it=p(x.image,At,!1,i.maxTextureSize);it=Tt(x,it);let ee=m(it)||o,kt=r.convert(x.format,x.colorSpace),It=r.convert(x.type),Rt=T(x.internalFormat,kt,It,x.colorSpace,x.isVideoTexture);$(U,x,ee);let wt,$t=x.mipmaps,Ft=o&&x.isVideoTexture!==!0&&Rt!==Mh,le=at.__version===void 0||F===!0,N=B.dataReady,yt=b(x,it,ee);if(x.isDepthTexture)Rt=s.DEPTH_COMPONENT,o?x.type===yn?Rt=s.DEPTH_COMPONENT32F:x.type===Gn?Rt=s.DEPTH_COMPONENT24:x.type===vi?Rt=s.DEPTH24_STENCIL8:Rt=s.DEPTH_COMPONENT16:x.type===yn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===xi&&Rt===s.DEPTH_COMPONENT&&x.type!==il&&x.type!==Gn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=Gn,It=r.convert(x.type)),x.format===ts&&Rt===s.DEPTH_COMPONENT&&(Rt=s.DEPTH_STENCIL,x.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=vi,It=r.convert(x.type))),le&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Rt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Rt,it.width,it.height,0,kt,It,null));else if(x.isDataTexture)if($t.length>0&&ee){Ft&&le&&e.texStorage2D(s.TEXTURE_2D,yt,Rt,$t[0].width,$t[0].height);for(let W=0,dt=$t.length;W<dt;W++)wt=$t[W],Ft?N&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,wt.width,wt.height,kt,It,wt.data):e.texImage2D(s.TEXTURE_2D,W,Rt,wt.width,wt.height,0,kt,It,wt.data);x.generateMipmaps=!1}else Ft?(le&&e.texStorage2D(s.TEXTURE_2D,yt,Rt,it.width,it.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,kt,It,it.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,it.width,it.height,0,kt,It,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ft&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Rt,$t[0].width,$t[0].height,it.depth);for(let W=0,dt=$t.length;W<dt;W++)wt=$t[W],x.format!==hn?kt!==null?Ft?N&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,wt.width,wt.height,it.depth,kt,wt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Rt,wt.width,wt.height,it.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,wt.width,wt.height,it.depth,kt,It,wt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Rt,wt.width,wt.height,it.depth,0,kt,It,wt.data)}else{Ft&&le&&e.texStorage2D(s.TEXTURE_2D,yt,Rt,$t[0].width,$t[0].height);for(let W=0,dt=$t.length;W<dt;W++)wt=$t[W],x.format!==hn?kt!==null?Ft?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,wt.width,wt.height,kt,wt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Rt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?N&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,wt.width,wt.height,kt,It,wt.data):e.texImage2D(s.TEXTURE_2D,W,Rt,wt.width,wt.height,0,kt,It,wt.data)}else if(x.isDataArrayTexture)Ft?(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Rt,it.width,it.height,it.depth),N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,kt,It,it.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,it.width,it.height,it.depth,0,kt,It,it.data);else if(x.isData3DTexture)Ft?(le&&e.texStorage3D(s.TEXTURE_3D,yt,Rt,it.width,it.height,it.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,kt,It,it.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,it.width,it.height,it.depth,0,kt,It,it.data);else if(x.isFramebufferTexture){if(le)if(Ft)e.texStorage2D(s.TEXTURE_2D,yt,Rt,it.width,it.height);else{let W=it.width,dt=it.height;for(let xt=0;xt<yt;xt++)e.texImage2D(s.TEXTURE_2D,xt,Rt,W,dt,0,kt,It,null),W>>=1,dt>>=1}}else if($t.length>0&&ee){if(Ft&&le){let W=L($t[0]);e.texStorage2D(s.TEXTURE_2D,yt,Rt,W.width,W.height)}for(let W=0,dt=$t.length;W<dt;W++)wt=$t[W],Ft?N&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,kt,It,wt):e.texImage2D(s.TEXTURE_2D,W,Rt,kt,It,wt);x.generateMipmaps=!1}else if(Ft){if(le){let W=L(it);e.texStorage2D(s.TEXTURE_2D,yt,Rt,W.width,W.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,kt,It,it)}else e.texImage2D(s.TEXTURE_2D,0,Rt,kt,It,it);v(x,ee)&&w(U),at.__version=B.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Ct(M,x,D){if(x.image.length!==6)return;let U=st(M,x),F=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+D);let B=n.get(F);if(F.version!==B.__version||U===!0){e.activeTexture(s.TEXTURE0+D);let at=ne.getPrimaries(ne.workingColorSpace),Mt=x.colorSpace===Vn?null:ne.getPrimaries(x.colorSpace),et=x.colorSpace===Vn||at===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let lt=x.isCompressedTexture||x.image[0].isCompressedTexture,At=x.image[0]&&x.image[0].isDataTexture,it=[];for(let W=0;W<6;W++)!lt&&!At?it[W]=p(x.image[W],!1,!0,i.maxCubemapSize):it[W]=At?x.image[W].image:x.image[W],it[W]=Tt(x,it[W]);let ee=it[0],kt=m(ee)||o,It=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),wt=T(x.internalFormat,It,Rt,x.colorSpace),$t=o&&x.isVideoTexture!==!0,Ft=B.__version===void 0||U===!0,le=F.dataReady,N=b(x,ee,kt);$(s.TEXTURE_CUBE_MAP,x,kt);let yt;if(lt){$t&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,N,wt,ee.width,ee.height);for(let W=0;W<6;W++){yt=it[W].mipmaps;for(let dt=0;dt<yt.length;dt++){let xt=yt[dt];x.format!==hn?It!==null?$t?le&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,0,0,xt.width,xt.height,It,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,0,0,xt.width,xt.height,It,Rt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt,wt,xt.width,xt.height,0,It,Rt,xt.data)}}}else{if(yt=x.mipmaps,$t&&Ft){yt.length>0&&N++;let W=L(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,N,wt,W.width,W.height)}for(let W=0;W<6;W++)if(At){$t?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,it[W].width,it[W].height,It,Rt,it[W].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,wt,it[W].width,it[W].height,0,It,Rt,it[W].data);for(let dt=0;dt<yt.length;dt++){let Zt=yt[dt].image[W].image;$t?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,0,0,Zt.width,Zt.height,It,Rt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,wt,Zt.width,Zt.height,0,It,Rt,Zt.data)}}else{$t?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,It,Rt,it[W]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,wt,It,Rt,it[W]);for(let dt=0;dt<yt.length;dt++){let xt=yt[dt];$t?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,0,0,It,Rt,xt.image[W]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,dt+1,wt,It,Rt,xt.image[W])}}}v(x,kt)&&w(s.TEXTURE_CUBE_MAP),B.__version=F.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Et(M,x,D,U,F,B){let at=r.convert(D.format,D.colorSpace),Mt=r.convert(D.type),et=T(D.internalFormat,at,Mt,D.colorSpace);if(!n.get(x).__hasExternalTextures){let At=Math.max(1,x.width>>B),it=Math.max(1,x.height>>B);F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?e.texImage3D(F,B,et,At,it,x.depth,0,at,Mt,null):e.texImage2D(F,B,et,At,it,0,at,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),bt(x)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,U,F,n.get(D).__webglTexture,0,tt(x)):(F===s.TEXTURE_2D||F>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,U,F,n.get(D).__webglTexture,B),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pt(M,x,D){if(s.bindRenderbuffer(s.RENDERBUFFER,M),x.depthBuffer&&!x.stencilBuffer){let U=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(D||bt(x)){let F=x.depthTexture;F&&F.isDepthTexture&&(F.type===yn?U=s.DEPTH_COMPONENT32F:F.type===Gn&&(U=s.DEPTH_COMPONENT24));let B=tt(x);bt(x)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,B,U,x.width,x.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,B,U,x.width,x.height)}else s.renderbufferStorage(s.RENDERBUFFER,U,x.width,x.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,M)}else if(x.depthBuffer&&x.stencilBuffer){let U=tt(x);D&&bt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,U,s.DEPTH24_STENCIL8,x.width,x.height):bt(x)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,U,s.DEPTH24_STENCIL8,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,M)}else{let U=x.textures;for(let F=0;F<U.length;F++){let B=U[F],at=r.convert(B.format,B.colorSpace),Mt=r.convert(B.type),et=T(B.internalFormat,at,Mt,B.colorSpace),lt=tt(x);D&&bt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,et,x.width,x.height):bt(x)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,et,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,et,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let U=n.get(x.depthTexture).__webglTexture,F=tt(x);if(x.depthTexture.format===xi)bt(x)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,U,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,U,0);else if(x.depthTexture.format===ts)bt(x)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,U,0,F):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function gt(M){let x=n.get(M),D=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Nt(x.__webglFramebuffer,M)}else if(D){x.__webglDepthbuffer=[];for(let U=0;U<6;U++)e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[U]),x.__webglDepthbuffer[U]=s.createRenderbuffer(),pt(x.__webglDepthbuffer[U],M,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=s.createRenderbuffer(),pt(x.__webglDepthbuffer,M,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function P(M,x,D){let U=n.get(M);x!==void 0&&Et(U.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&gt(M)}function ht(M){let x=M.texture,D=n.get(M),U=n.get(x);M.addEventListener("dispose",z);let F=M.textures,B=M.isWebGLCubeRenderTarget===!0,at=F.length>1,Mt=m(M)||o;if(at||(U.__webglTexture===void 0&&(U.__webglTexture=s.createTexture()),U.__version=x.version,a.memory.textures++),B){D.__webglFramebuffer=[];for(let et=0;et<6;et++)if(o&&x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[et]=[];for(let lt=0;lt<x.mipmaps.length;lt++)D.__webglFramebuffer[et][lt]=s.createFramebuffer()}else D.__webglFramebuffer[et]=s.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let et=0;et<x.mipmaps.length;et++)D.__webglFramebuffer[et]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(at)if(i.drawBuffers)for(let et=0,lt=F.length;et<lt;et++){let At=n.get(F[et]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&M.samples>0&&bt(M)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let et=0;et<F.length;et++){let lt=F[et];D.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[et]);let At=r.convert(lt.format,lt.colorSpace),it=r.convert(lt.type),ee=T(lt.internalFormat,At,it,lt.colorSpace,M.isXRRenderTarget===!0),kt=tt(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,ee,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,D.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),pt(D.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(B){e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture),$(s.TEXTURE_CUBE_MAP,x,Mt);for(let et=0;et<6;et++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let lt=0;lt<x.mipmaps.length;lt++)Et(D.__webglFramebuffer[et][lt],M,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,lt);else Et(D.__webglFramebuffer[et],M,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(x,Mt)&&w(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let et=0,lt=F.length;et<lt;et++){let At=F[et],it=n.get(At);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),$(s.TEXTURE_2D,At,Mt),Et(D.__webglFramebuffer,M,At,s.COLOR_ATTACHMENT0+et,s.TEXTURE_2D,0),v(At,Mt)&&w(s.TEXTURE_2D)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(o?et=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(et,U.__webglTexture),$(et,x,Mt),o&&x.mipmaps&&x.mipmaps.length>0)for(let lt=0;lt<x.mipmaps.length;lt++)Et(D.__webglFramebuffer[lt],M,x,s.COLOR_ATTACHMENT0,et,lt);else Et(D.__webglFramebuffer,M,x,s.COLOR_ATTACHMENT0,et,0);v(x,Mt)&&w(et),e.unbindTexture()}M.depthBuffer&&gt(M)}function Q(M){let x=m(M)||o,D=M.textures;for(let U=0,F=D.length;U<F;U++){let B=D[U];if(v(B,x)){let at=M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Mt=n.get(B).__webglTexture;e.bindTexture(at,Mt),w(at),e.unbindTexture()}}}function ut(M){if(o&&M.samples>0&&bt(M)===!1){let x=M.textures,D=M.width,U=M.height,F=s.COLOR_BUFFER_BIT,B=[],at=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(M),et=x.length>1;if(et)for(let lt=0;lt<x.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let lt=0;lt<x.length;lt++){B.push(s.COLOR_ATTACHMENT0+lt),M.depthBuffer&&B.push(at);let At=Mt.__ignoreDepthValues!==void 0?Mt.__ignoreDepthValues:!1;if(At===!1&&(M.depthBuffer&&(F|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&(F|=s.STENCIL_BUFFER_BIT)),et&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[lt]),At===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[at]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[at])),et){let it=n.get(x[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,D,U,0,0,D,U,F,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,B)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let lt=0;lt<x.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[lt]);let At=n.get(x[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}}function tt(M){return Math.min(i.maxSamples,M.samples)}function bt(M){let x=n.get(M);return o&&M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function mt(M){let x=a.render.frame;d.get(M)!==x&&(d.set(M,x),M.update())}function Tt(M,x){let D=M.colorSpace,U=M.format,F=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===fo||D!==Qn&&D!==Vn&&(ne.getTransfer(D)===ae?o===!1?t.has("EXT_sRGB")===!0&&U===hn?(M.format=fo,M.minFilter=Xe,M.generateMipmaps=!1):x=Sr.sRGBToLinear(x):(U!==hn||F!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function L(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(h.width=M.naturalWidth||M.width,h.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(h.width=M.displayWidth,h.height=M.displayHeight):(h.width=M.width,h.height=M.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=Y,this.setTexture2DArray=Z,this.setTexture3D=J,this.setTextureCube=nt,this.rebindTextures=P,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=bt}function ag(s,t,e){let n=e.isWebGL2;function i(r,a=Vn){let o,l=ne.getTransfer(a);if(r===Yn)return s.UNSIGNED_BYTE;if(r===gh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===yh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ju)return s.BYTE;if(r===Ku)return s.SHORT;if(r===il)return s.UNSIGNED_SHORT;if(r===mh)return s.INT;if(r===Gn)return s.UNSIGNED_INT;if(r===yn)return s.FLOAT;if(r===As)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ju)return s.ALPHA;if(r===hn)return s.RGBA;if(r===Qu)return s.LUMINANCE;if(r===td)return s.LUMINANCE_ALPHA;if(r===xi)return s.DEPTH_COMPONENT;if(r===ts)return s.DEPTH_STENCIL;if(r===fo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===vh)return s.RED;if(r===xh)return s.RED_INTEGER;if(r===ed)return s.RG;if(r===_h)return s.RG_INTEGER;if(r===bh)return s.RGBA_INTEGER;if(r===wa||r===Ea||r===Ta||r===Aa)if(l===ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ta)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Aa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fl||r===Ol||r===zl||r===Bl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Fl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ol)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===zl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Mh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hl||r===Vl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Hl)return l===ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Vl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===$l||r===Zl||r===Jl||r===Kl||r===jl||r===Ql||r===tc||r===ec||r===nc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Gl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Xl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ql)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$l)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Zl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Kl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jl)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ql)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===tc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ec)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===nc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ra||r===ic||r===sc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ra)return l===ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ic)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nd||r===rc||r===ac||r===oc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ra)return o.COMPRESSED_RED_RGTC1_EXT;if(r===rc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ac)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===oc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vi?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Ro=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Yt=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},og={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cg=`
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

}`,Co=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ye,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new je({extensions:{fragDepth:!0},vertexShader:lg,fragmentShader:cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ct(new $e(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Po=class extends Zn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=new Co,p=e.getContextAttributes(),m=null,_=null,v=[],w=[],T=new rt,b=null,E=new Be;E.layers.enable(1),E.viewport=new Te;let I=new Be;I.layers.enable(2),I.viewport=new Te;let z=[E,I],S=new Ro;S.layers.enable(1),S.layers.enable(2);let R=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=v[$];return st===void 0&&(st=new bs,v[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=v[$];return st===void 0&&(st=new bs,v[$]=st),st.getGripSpace()},this.getHand=function($){let st=v[$];return st===void 0&&(st=new bs,v[$]=st),st.getHandSpace()};function j($){let st=w.indexOf($.inputSource);if(st===-1)return;let vt=v[st];vt!==void 0&&(vt.update($.inputSource,$.frame,c||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",G);for(let $=0;$<v.length;$++){let st=w[$];st!==null&&(w[$]=null,v[$].disconnect(st))}R=null,K=null,y.reset(),t.setRenderTarget(m),f=null,u=null,d=null,i=null,_=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",k),i.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new In(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,vt=null,Ct=null;p.depth&&(Ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?ts:xi,vt=p.stencil?vi:Gn);let Et={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Et),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new In(u.textureWidth,u.textureHeight,{format:hn,type:Yn,depthTexture:new kr(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let pt=t.properties.get(_);pt.__ignoreDepthValues=u.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function G($){for(let st=0;st<$.removed.length;st++){let vt=$.removed[st],Ct=w.indexOf(vt);Ct>=0&&(w[Ct]=null,v[Ct].disconnect(vt))}for(let st=0;st<$.added.length;st++){let vt=$.added[st],Ct=w.indexOf(vt);if(Ct===-1){for(let pt=0;pt<v.length;pt++)if(pt>=w.length){w.push(vt),Ct=pt;break}else if(w[pt]===null){w[pt]=vt,Ct=pt;break}if(Ct===-1)break}let Et=v[Ct];Et&&Et.connect(vt)}}let V=new C,Y=new C;function Z($,st,vt){V.setFromMatrixPosition(st.matrixWorld),Y.setFromMatrixPosition(vt.matrixWorld);let Ct=V.distanceTo(Y),Et=st.projectionMatrix.elements,pt=vt.projectionMatrix.elements,Nt=Et[14]/(Et[10]-1),gt=Et[14]/(Et[10]+1),P=(Et[9]+1)/Et[5],ht=(Et[9]-1)/Et[5],Q=(Et[8]-1)/Et[0],ut=(pt[8]+1)/pt[0],tt=Nt*Q,bt=Nt*ut,mt=Ct/(-Q+ut),Tt=mt*-Q;st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Tt),$.translateZ(mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let L=Nt+mt,M=gt+mt,x=tt-Tt,D=bt+(Ct-Tt),U=P*gt/M*L,F=ht*gt/M*L;$.projectionMatrix.makePerspective(x,D,U,F,L,M),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function J($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;y.texture!==null&&($.near=y.depthNear,$.far=y.depthFar),S.near=I.near=E.near=$.near,S.far=I.far=E.far=$.far,(R!==S.near||K!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,K=S.far,E.near=R,E.far=K,I.near=R,I.far=K,E.updateProjectionMatrix(),I.updateProjectionMatrix(),$.updateProjectionMatrix());let st=$.parent,vt=S.cameras;J(S,st);for(let Ct=0;Ct<vt.length;Ct++)J(vt[Ct],st);vt.length===2?Z(S,E,I):S.projectionMatrix.copy(E.projectionMatrix),nt($,S,st)};function nt($,st,vt){vt===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=po*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null};let ot=null;function _t($,st){if(h=st.getViewerPose(c||a),g=st,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ct=!1;vt.length!==S.cameras.length&&(S.cameras.length=0,Ct=!0);for(let pt=0;pt<vt.length;pt++){let Nt=vt[pt],gt=null;if(f!==null)gt=f.getViewport(Nt);else{let ht=d.getViewSubImage(u,Nt);gt=ht.viewport,pt===0&&(t.setRenderTargetTextures(_,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(_))}let P=z[pt];P===void 0&&(P=new Be,P.layers.enable(pt),P.viewport=new Te,z[pt]=P),P.matrix.fromArray(Nt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Nt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(gt.x,gt.y,gt.width,gt.height),pt===0&&(S.matrix.copy(P.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ct===!0&&S.cameras.push(P)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let pt=d.getDepthInformation(vt[0]);pt&&pt.isValid&&pt.texture&&y.init(t,pt,i.renderState)}}for(let vt=0;vt<v.length;vt++){let Ct=w[vt],Et=v[vt];Ct!==null&&Et!==void 0&&Et.update(Ct,st,c||a)}y.render(t,S),ot&&ot($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Ut=new Ah;Ut.setAnimationLoop(_t),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},fi=new Pe,hg=new Kt;function ug(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Th(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,v,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===De&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===De&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,w=_.envMapRotation;if(v&&(p.envMap.value=v,fi.copy(w),fi.x*=-1,fi.y*=-1,fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),p.envMapRotation.value.setFromMatrix4(hg.makeRotationFromEuler(fi)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let T=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*T,e(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),t.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===De&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dg(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let w=v.program;n.uniformBlockBinding(_,w)}function c(_,v){let w=i[_.id];w===void 0&&(g(_),w=h(_),i[_.id]=w,_.addEventListener("dispose",p));let T=v.program;n.updateUBOMapping(_,T);let b=t.render.frame;r[_.id]!==b&&(u(_),r[_.id]=b)}function h(_){let v=d();_.__bindingPointIndex=v;let w=s.createBuffer(),T=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,w),w}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=i[_.id],w=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,E=w.length;b<E;b++){let I=Array.isArray(w[b])?w[b]:[w[b]];for(let z=0,S=I.length;z<S;z++){let R=I[z];if(f(R,b,z,T)===!0){let K=R.__offset,j=Array.isArray(R.value)?R.value:[R.value],k=0;for(let G=0;G<j.length;G++){let V=j[G],Y=y(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,K+k,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,k),k+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,K,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,w,T){let b=_.value,E=v+"_"+w;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{let I=T[E];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return T[E]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(_){let v=_.uniforms,w=0,T=16;for(let E=0,I=v.length;E<I;E++){let z=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,R=z.length;S<R;S++){let K=z[S],j=Array.isArray(K.value)?K.value:[K.value];for(let k=0,G=j.length;k<G;k++){let V=j[k],Y=y(V),Z=w%T;Z!==0&&T-Z<Y.boundary&&(w+=T-Z),K.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=w,w+=Y.storage}}}let b=w%T;return b>0&&(w+=T-b),_.__size=w,_.__cache={},this}function y(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let w=a.indexOf(v.__bindingPointIndex);a.splice(w,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Cs=class{constructor(t={}){let{canvas:e=pd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;let f=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this._useLegacyLights=!1,this.toneMapping=qn,this.toneMappingExposure=1;let v=this,w=!1,T=0,b=0,E=null,I=-1,z=null,S=new Te,R=new Te,K=null,j=new Lt(0),k=0,G=e.width,V=e.height,Y=1,Z=null,J=null,nt=new Te(0,0,G,V),ot=new Te(0,0,G,V),_t=!1,Ut=new Rs,$=!1,st=!1,vt=null,Ct=new Kt,Et=new rt,pt=new C,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function gt(){return E===null?Y:1}let P=n;function ht(A,O){for(let X=0;X<A.length;X++){let q=A[X],H=e.getContext(q,O);if(H!==null)return H}return null}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",yt,!1),P===null){let O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),P=ht(O,A),P===null)throw ht(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,ut,tt,bt,mt,Tt,L,M,x,D,U,F,B,at,Mt,et,lt,At,it,ee,kt,It,Rt,wt;function $t(){Q=new Rm(P),ut=new Mm(P,Q,t),Q.init(ut),It=new ag(P,Q,ut),tt=new sg(P,Q,ut),bt=new Im(P),mt=new q0,Tt=new rg(P,Q,tt,mt,ut,It,bt),L=new wm(v),M=new Am(v),x=new Nd(P,ut),Rt=new _m(P,Q,x,ut),D=new Cm(P,x,bt,Rt),U=new Um(P,D,x,bt),it=new Dm(P,ut,Tt),et=new Sm(mt),F=new X0(v,L,M,Q,ut,Rt,et),B=new ug(v,mt),at=new $0,Mt=new tg(Q,ut),At=new xm(v,L,M,tt,U,u,l),lt=new ig(v,U,ut),wt=new dg(P,bt,ut,tt),ee=new bm(P,Q,bt,ut),kt=new Pm(P,Q,bt,ut),bt.programs=F.programs,v.capabilities=ut,v.extensions=Q,v.properties=mt,v.renderLists=at,v.shadowMap=lt,v.state=tt,v.info=bt}$t();let Ft=new Po(v,P);this.xr=Ft,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(A){A!==void 0&&(Y=A,this.setSize(G,V,!1))},this.getSize=function(A){return A.set(G,V)},this.setSize=function(A,O,X=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,V=O,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),X===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(G*Y,V*Y).floor()},this.setDrawingBufferSize=function(A,O,X){G=A,V=O,Y=X,e.width=Math.floor(A*X),e.height=Math.floor(O*X),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(S)},this.getViewport=function(A){return A.copy(nt)},this.setViewport=function(A,O,X,q){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,O,X,q),tt.viewport(S.copy(nt).multiplyScalar(Y).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,O,X,q){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,O,X,q),tt.scissor(R.copy(ot).multiplyScalar(Y).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){tt.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(A=!0,O=!0,X=!0){let q=0;if(A){let H=!1;if(E!==null){let St=E.texture.format;H=St===bh||St===_h||St===xh}if(H){let St=E.texture.type,Pt=St===Yn||St===Gn||St===il||St===vi||St===gh||St===yh,Dt=At.getClearColor(),zt=At.getClearAlpha(),qt=Dt.r,Bt=Dt.g,Ht=Dt.b;Pt?(f[0]=qt,f[1]=Bt,f[2]=Ht,f[3]=zt,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=qt,g[1]=Bt,g[2]=Ht,g[3]=zt,P.clearBufferiv(P.COLOR,0,g))}else q|=P.COLOR_BUFFER_BIT}O&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),at.dispose(),Mt.dispose(),mt.dispose(),L.dispose(),M.dispose(),U.dispose(),Rt.dispose(),wt.dispose(),F.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",tn),Ft.removeEventListener("sessionend",re),vt&&(vt.dispose(),vt=null),Oe.stop()};function le(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=bt.autoReset,O=lt.enabled,X=lt.autoUpdate,q=lt.needsUpdate,H=lt.type;$t(),bt.autoReset=A,lt.enabled=O,lt.autoUpdate=X,lt.needsUpdate=q,lt.type=H}function yt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function W(A){let O=A.target;O.removeEventListener("dispose",W),dt(O)}function dt(A){xt(A),mt.remove(A)}function xt(A){let O=mt.get(A).programs;O!==void 0&&(O.forEach(function(X){F.releaseProgram(X)}),A.isShaderMaterial&&F.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,X,q,H,St){O===null&&(O=Nt);let Pt=H.isMesh&&H.matrixWorld.determinant()<0,Dt=du(A,O,X,q,H);tt.setMaterial(q,Pt);let zt=X.index,qt=1;if(q.wireframe===!0){if(zt=D.getWireframeAttribute(X),zt===void 0)return;qt=2}let Bt=X.drawRange,Ht=X.attributes.position,ye=Bt.start*qt,Ze=(Bt.start+Bt.count)*qt;St!==null&&(ye=Math.max(ye,St.start*qt),Ze=Math.min(Ze,(St.start+St.count)*qt)),zt!==null?(ye=Math.max(ye,0),Ze=Math.min(Ze,zt.count)):Ht!=null&&(ye=Math.max(ye,0),Ze=Math.min(Ze,Ht.count));let we=Ze-ye;if(we<0||we===1/0)return;Rt.setup(H,q,Dt,X,zt);let Mn,de=ee;if(zt!==null&&(Mn=x.get(zt),de=kt,de.setIndex(Mn)),H.isMesh)q.wireframe===!0?(tt.setLineWidth(q.wireframeLinewidth*gt()),de.setMode(P.LINES)):de.setMode(P.TRIANGLES);else if(H.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),tt.setLineWidth(Gt*gt()),H.isLineSegments?de.setMode(P.LINES):H.isLineLoop?de.setMode(P.LINE_LOOP):de.setMode(P.LINE_STRIP)}else H.isPoints?de.setMode(P.POINTS):H.isSprite&&de.setMode(P.TRIANGLES);if(H.isBatchedMesh)de.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)de.renderInstances(ye,we,H.count);else if(X.isInstancedBufferGeometry){let Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,xa=Math.min(X.instanceCount,Gt);de.renderInstances(ye,we,xa)}else de.render(ye,we)};function Zt(A,O,X){A.transparent===!0&&A.side===_e&&A.forceSinglePass===!1?(A.side=De,A.needsUpdate=!0,Hs(A,O,X),A.side=$n,A.needsUpdate=!0,Hs(A,O,X),A.side=_e):Hs(A,O,X)}this.compile=function(A,O,X=null){X===null&&(X=A),p=Mt.get(X),p.init(),_.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights(v._useLegacyLights);let q=new Set;return A.traverse(function(H){let St=H.material;if(St)if(Array.isArray(St))for(let Pt=0;Pt<St.length;Pt++){let Dt=St[Pt];Zt(Dt,X,H),q.add(Dt)}else Zt(St,X,H),q.add(St)}),_.pop(),p=null,q},this.compileAsync=function(A,O,X=null){let q=this.compile(A,O,X);return new Promise(H=>{function St(){if(q.forEach(function(Pt){mt.get(Pt).currentProgram.isReady()&&q.delete(Pt)}),q.size===0){H(A);return}setTimeout(St,10)}Q.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let se=null;function Ae(A){se&&se(A)}function tn(){Oe.stop()}function re(){Oe.start()}let Oe=new Ah;Oe.setAnimationLoop(Ae),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(A){se=A,Ft.setAnimationLoop(A),A===null?Oe.stop():Oe.start()},Ft.addEventListener("sessionstart",tn),Ft.addEventListener("sessionend",re),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(O),O=Ft.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,E),p=Mt.get(A,_.length),p.init(),_.push(p),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ut.setFromProjectionMatrix(Ct),st=this.localClippingEnabled,$=et.init(this.clippingPlanes,st),y=at.get(A,m.length),y.init(),m.push(y),mn(A,O,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(Z,J),this.info.render.frame++,$===!0&&et.beginShadows();let X=p.state.shadowsArray;if(lt.render(X,A,O),$===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1)&&At.render(y,A),p.setupLights(v._useLegacyLights),O.isArrayCamera){let q=O.cameras;for(let H=0,St=q.length;H<St;H++){let Pt=q[H];El(y,A,Pt,Pt.viewport)}}else El(y,A,O);E!==null&&(Tt.updateMultisampleRenderTarget(E),Tt.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(v,A,O),Rt.resetDefaultState(),I=-1,z=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function mn(A,O,X,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ut.intersectsSprite(A)){q&&pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);let Pt=U.update(A),Dt=A.material;Dt.visible&&y.push(A,Pt,Dt,X,pt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ut.intersectsObject(A))){let Pt=U.update(A),Dt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pt.copy(A.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),pt.copy(Pt.boundingSphere.center)),pt.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(Dt)){let zt=Pt.groups;for(let qt=0,Bt=zt.length;qt<Bt;qt++){let Ht=zt[qt],ye=Dt[Ht.materialIndex];ye&&ye.visible&&y.push(A,Pt,ye,X,pt.z,Ht)}}else Dt.visible&&y.push(A,Pt,Dt,X,pt.z,null)}}let St=A.children;for(let Pt=0,Dt=St.length;Pt<Dt;Pt++)mn(St[Pt],O,X,q)}function El(A,O,X,q){let H=A.opaque,St=A.transmissive,Pt=A.transparent;p.setupLightsView(X),$===!0&&et.setGlobalState(v.clippingPlanes,X),St.length>0&&uu(H,St,O,X),q&&tt.viewport(S.copy(q)),H.length>0&&Bs(H,O,X),St.length>0&&Bs(St,O,X),Pt.length>0&&Bs(Pt,O,X),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function uu(A,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let St=ut.isWebGL2;vt===null&&(vt=new In(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?As:Yn,minFilter:yi,samples:St?4:0})),v.getDrawingBufferSize(Et),St?vt.setSize(Et.x,Et.y):vt.setSize(mo(Et.x),mo(Et.y));let Pt=v.getRenderTarget();v.setRenderTarget(vt),v.getClearColor(j),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear();let Dt=v.toneMapping;v.toneMapping=qn,Bs(A,X,q),Tt.updateMultisampleRenderTarget(vt),Tt.updateRenderTargetMipmap(vt);let zt=!1;for(let qt=0,Bt=O.length;qt<Bt;qt++){let Ht=O[qt],ye=Ht.object,Ze=Ht.geometry,we=Ht.material,Mn=Ht.group;if(we.side===_e&&ye.layers.test(q.layers)){let de=we.side;we.side=De,we.needsUpdate=!0,Tl(ye,X,q,Ze,we,Mn),we.side=de,we.needsUpdate=!0,zt=!0}}zt===!0&&(Tt.updateMultisampleRenderTarget(vt),Tt.updateRenderTargetMipmap(vt)),v.setRenderTarget(Pt),v.setClearColor(j,k),v.toneMapping=Dt}function Bs(A,O,X){let q=O.isScene===!0?O.overrideMaterial:null;for(let H=0,St=A.length;H<St;H++){let Pt=A[H],Dt=Pt.object,zt=Pt.geometry,qt=q===null?Pt.material:q,Bt=Pt.group;Dt.layers.test(X.layers)&&Tl(Dt,O,X,zt,qt,Bt)}}function Tl(A,O,X,q,H,St){A.onBeforeRender(v,O,X,q,H,St),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(v,O,X,q,A,St),H.transparent===!0&&H.side===_e&&H.forceSinglePass===!1?(H.side=De,H.needsUpdate=!0,v.renderBufferDirect(X,O,q,H,A,St),H.side=$n,H.needsUpdate=!0,v.renderBufferDirect(X,O,q,H,A,St),H.side=_e):v.renderBufferDirect(X,O,q,H,A,St),A.onAfterRender(v,O,X,q,H,St)}function Hs(A,O,X){O.isScene!==!0&&(O=Nt);let q=mt.get(A),H=p.state.lights,St=p.state.shadowsArray,Pt=H.state.version,Dt=F.getParameters(A,H.state,St,O,X),zt=F.getProgramCacheKey(Dt),qt=q.programs;q.environment=A.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(A.isMeshStandardMaterial?M:L).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",W),qt=new Map,q.programs=qt);let Bt=qt.get(zt);if(Bt!==void 0){if(q.currentProgram===Bt&&q.lightsStateVersion===Pt)return Rl(A,Dt),Bt}else Dt.uniforms=F.getUniforms(A),A.onBuild(X,Dt,v),A.onBeforeCompile(Dt,v),Bt=F.acquireProgram(Dt,zt),qt.set(zt,Bt),q.uniforms=Dt.uniforms;let Ht=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=et.uniform),Rl(A,Dt),q.needsLights=pu(A),q.lightsStateVersion=Pt,q.needsLights&&(Ht.ambientLightColor.value=H.state.ambient,Ht.lightProbe.value=H.state.probe,Ht.directionalLights.value=H.state.directional,Ht.directionalLightShadows.value=H.state.directionalShadow,Ht.spotLights.value=H.state.spot,Ht.spotLightShadows.value=H.state.spotShadow,Ht.rectAreaLights.value=H.state.rectArea,Ht.ltc_1.value=H.state.rectAreaLTC1,Ht.ltc_2.value=H.state.rectAreaLTC2,Ht.pointLights.value=H.state.point,Ht.pointLightShadows.value=H.state.pointShadow,Ht.hemisphereLights.value=H.state.hemi,Ht.directionalShadowMap.value=H.state.directionalShadowMap,Ht.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ht.spotShadowMap.value=H.state.spotShadowMap,Ht.spotLightMatrix.value=H.state.spotLightMatrix,Ht.spotLightMap.value=H.state.spotLightMap,Ht.pointShadowMap.value=H.state.pointShadowMap,Ht.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Bt,q.uniformsList=null,Bt}function Al(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ki.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Rl(A,O){let X=mt.get(A);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function du(A,O,X,q,H){O.isScene!==!0&&(O=Nt),Tt.resetTextureUnits();let St=O.fog,Pt=q.isMeshStandardMaterial?O.environment:null,Dt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Qn,zt=(q.isMeshStandardMaterial?M:L).get(q.envMap||Pt),qt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Bt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!X.morphAttributes.position,ye=!!X.morphAttributes.normal,Ze=!!X.morphAttributes.color,we=qn;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(we=v.toneMapping);let Mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=Mn!==void 0?Mn.length:0,Gt=mt.get(q),xa=p.state.lights;if($===!0&&(st===!0||A!==z)){let en=A===z&&q.id===I;et.setState(q,A,en)}let ce=!1;q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==xa.state.version||Gt.outputColorSpace!==Dt||H.isBatchedMesh&&Gt.batching===!1||!H.isBatchedMesh&&Gt.batching===!0||H.isInstancedMesh&&Gt.instancing===!1||!H.isInstancedMesh&&Gt.instancing===!0||H.isSkinnedMesh&&Gt.skinning===!1||!H.isSkinnedMesh&&Gt.skinning===!0||H.isInstancedMesh&&Gt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Gt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Gt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Gt.instancingMorph===!1&&H.morphTexture!==null||Gt.envMap!==zt||q.fog===!0&&Gt.fog!==St||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==et.numPlanes||Gt.numIntersection!==et.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==Bt||Gt.morphTargets!==Ht||Gt.morphNormals!==ye||Gt.morphColors!==Ze||Gt.toneMapping!==we||ut.isWebGL2===!0&&Gt.morphTargetsCount!==de)&&(ce=!0):(ce=!0,Gt.__version=q.version);let ai=Gt.currentProgram;ce===!0&&(ai=Hs(q,O,H));let Cl=!1,ds=!1,_a=!1,Ie=ai.getUniforms(),oi=Gt.uniforms;if(tt.useProgram(ai.program)&&(Cl=!0,ds=!0,_a=!0),q.id!==I&&(I=q.id,ds=!0),Cl||z!==A){Ie.setValue(P,"projectionMatrix",A.projectionMatrix),Ie.setValue(P,"viewMatrix",A.matrixWorldInverse);let en=Ie.map.cameraPosition;en!==void 0&&en.setValue(P,pt.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&Ie.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ie.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,ds=!0,_a=!0)}if(H.isSkinnedMesh){Ie.setOptional(P,H,"bindMatrix"),Ie.setOptional(P,H,"bindMatrixInverse");let en=H.skeleton;en&&(ut.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),Ie.setValue(P,"boneTexture",en.boneTexture,Tt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(Ie.setOptional(P,H,"batchingTexture"),Ie.setValue(P,"batchingTexture",H._matricesTexture,Tt));let ba=X.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0&&ut.isWebGL2===!0)&&it.update(H,X,ai),(ds||Gt.receiveShadow!==H.receiveShadow)&&(Gt.receiveShadow=H.receiveShadow,Ie.setValue(P,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(oi.envMap.value=zt,oi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ds&&(Ie.setValue(P,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&fu(oi,_a),St&&q.fog===!0&&B.refreshFogUniforms(oi,St),B.refreshMaterialUniforms(oi,q,Y,V,vt),Ki.upload(P,Al(Gt),oi,Tt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ki.upload(P,Al(Gt),oi,Tt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ie.setValue(P,"center",H.center),Ie.setValue(P,"modelViewMatrix",H.modelViewMatrix),Ie.setValue(P,"normalMatrix",H.normalMatrix),Ie.setValue(P,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let en=q.uniformsGroups;for(let Ma=0,mu=en.length;Ma<mu;Ma++)if(ut.isWebGL2){let Pl=en[Ma];wt.update(Pl,ai),wt.bind(Pl,ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ai}function fu(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function pu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,O,X){mt.get(A.texture).__webglTexture=O,mt.get(A.depthTexture).__webglTexture=X;let q=mt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let X=mt.get(A);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,X=0){E=A,T=O,b=X;let q=!0,H=null,St=!1,Pt=!1;if(A){let zt=mt.get(A);zt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(P.FRAMEBUFFER,null),q=!1):zt.__webglFramebuffer===void 0?Tt.setupRenderTarget(A):zt.__hasExternalTextures&&Tt.rebindTextures(A,mt.get(A.texture).__webglTexture,mt.get(A.depthTexture).__webglTexture);let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Pt=!0);let Bt=mt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[O])?H=Bt[O][X]:H=Bt[O],St=!0):ut.isWebGL2&&A.samples>0&&Tt.useMultisampledRTT(A)===!1?H=mt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[X]:H=Bt,S.copy(A.viewport),R.copy(A.scissor),K=A.scissorTest}else S.copy(nt).multiplyScalar(Y).floor(),R.copy(ot).multiplyScalar(Y).floor(),K=_t;if(tt.bindFramebuffer(P.FRAMEBUFFER,H)&&ut.drawBuffers&&q&&tt.drawBuffers(A,H),tt.viewport(S),tt.scissor(R),tt.setScissorTest(K),St){let zt=mt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,zt.__webglTexture,X)}else if(Pt){let zt=mt.get(A.texture),qt=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,zt.__webglTexture,X||0,qt)}I=-1},this.readRenderTargetPixels=function(A,O,X,q,H,St,Pt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=mt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(Dt=Dt[Pt]),Dt){tt.bindFramebuffer(P.FRAMEBUFFER,Dt);try{let zt=A.texture,qt=zt.format,Bt=zt.type;if(qt!==hn&&It.convert(qt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Bt===As&&(Q.has("EXT_color_buffer_half_float")||ut.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Bt!==Yn&&It.convert(Bt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Bt===yn&&(ut.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&X>=0&&X<=A.height-H&&P.readPixels(O,X,q,H,It.convert(qt),It.convert(Bt),St)}finally{let zt=E!==null?mt.get(E).__webglFramebuffer:null;tt.bindFramebuffer(P.FRAMEBUFFER,zt)}}},this.copyFramebufferToTexture=function(A,O,X=0){let q=Math.pow(2,-X),H=Math.floor(O.image.width*q),St=Math.floor(O.image.height*q);Tt.setTexture2D(O,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,A.x,A.y,H,St),tt.unbindTexture()},this.copyTextureToTexture=function(A,O,X,q=0){let H=O.image.width,St=O.image.height,Pt=It.convert(X.format),Dt=It.convert(X.type);Tt.setTexture2D(X,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment),O.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,q,A.x,A.y,H,St,Pt,Dt,O.image.data):O.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,q,A.x,A.y,O.mipmaps[0].width,O.mipmaps[0].height,Pt,O.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,q,A.x,A.y,Pt,Dt,O.image),q===0&&X.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,X,q,H=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let St=Math.round(A.max.x-A.min.x),Pt=Math.round(A.max.y-A.min.y),Dt=A.max.z-A.min.z+1,zt=It.convert(q.format),qt=It.convert(q.type),Bt;if(q.isData3DTexture)Tt.setTexture3D(q,0),Bt=P.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)Tt.setTexture2DArray(q,0),Bt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let Ht=P.getParameter(P.UNPACK_ROW_LENGTH),ye=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ze=P.getParameter(P.UNPACK_SKIP_PIXELS),we=P.getParameter(P.UNPACK_SKIP_ROWS),Mn=P.getParameter(P.UNPACK_SKIP_IMAGES),de=X.isCompressedTexture?X.mipmaps[H]:X.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,de.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,de.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,A.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,A.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,A.min.z),X.isDataTexture||X.isData3DTexture?P.texSubImage3D(Bt,H,O.x,O.y,O.z,St,Pt,Dt,zt,qt,de.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(Bt,H,O.x,O.y,O.z,St,Pt,Dt,zt,de.data):P.texSubImage3D(Bt,H,O.x,O.y,O.z,St,Pt,Dt,zt,qt,de),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ht),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,we),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Mn),H===0&&q.generateMipmaps&&P.generateMipmap(Bt),tt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?Tt.setTextureCube(A,0):A.isData3DTexture?Tt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Tt.setTexture2DArray(A,0):Tt.setTexture2D(A,0),tt.unbindTexture()},this.resetState=function(){T=0,b=0,E=null,tt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===rl?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===Yr?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Io=class extends Cs{};Io.prototype.isWebGL1Renderer=!0;var Dr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pe,this.environmentRotation=new Pe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lo=class extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Re,h=Re,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends pe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xi=new Kt,th=new Kt,cr=[],eh=new Ln,fg=new Kt,xs=new ct,_s=new Jn,Ur=class extends ct{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),eh.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),_s.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(_s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(n),t.ray.intersectsSphere(_s)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Xi),th.multiplyMatrices(n,Xi),xs.matrixWorld=th,xs.raycast(t,cr);for(let a=0,o=cr.length;a<o;a++){let l=cr[a];l.instanceId=r,l.object=this,e.push(l)}cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(i*this.count),i,this.count,vh,yn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Dn=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nh=new C,ih=new C,sh=new Kt,no=new Tr,hr=new Jn,ko=class extends Ue{constructor(t=new te,e=new Dn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)nh.fromBufferAttribute(e,i-1),ih.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=nh.distanceTo(ih);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=r,t.ray.intersectsSphere(hr)===!1)return;sh.copy(i).invert(),no.copy(t.ray).applyMatrix4(sh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new C,h=new C,d=new C,u=new C,f=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let m=Math.max(0,a.start),_=Math.min(g.count,a.start+a.count);for(let v=m,w=_-1;v<w;v+=f){let T=g.getX(v),b=g.getX(v+1);if(c.fromBufferAttribute(p,T),h.fromBufferAttribute(p,b),no.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let I=t.ray.origin.distanceTo(u);I<t.near||I>t.far||e.push({distance:I,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let v=m,w=_-1;v<w;v+=f){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),no.distanceSqToSegment(c,h,u,d)>l)continue;u.applyMatrix4(this.matrixWorld);let b=t.ray.origin.distanceTo(u);b<t.near||b>t.far||e.push({distance:b,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},rh=new C,ah=new C,jn=class extends ko{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)rh.fromBufferAttribute(e,i),ah.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rh.distanceTo(ah);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nr=class extends Ye{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(a-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new rt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],r=[],a=[],o=new C,l=new Kt;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ce(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ps=class extends sn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends Ps{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ol(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,i(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var ur=new C,io=new ol,so=new ol,ro=new ol,Uo=class extends sn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ur.subVectors(i[0],i[1]).add(i[0]),c=ur);let d=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ur.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ur),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),io.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),so.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),ro.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(io.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),so.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ro.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(io.calc(l),so.calc(l),ro.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function oh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function pg(s,t){let e=1-s;return e*e*t}function mg(s,t){return 2*(1-s)*s*t}function gg(s,t){return s*s*t}function Ms(s,t,e,n){return pg(s,t)+mg(s,e)+gg(s,n)}function yg(s,t){let e=1-s;return e*e*e*t}function vg(s,t){let e=1-s;return 3*e*e*s*t}function xg(s,t){return 3*(1-s)*s*s*t}function _g(s,t){return s*s*s*t}function Ss(s,t,e,n,i){return yg(s,t)+vg(s,e)+xg(s,n)+_g(s,i)}var Fr=class extends sn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,i.x,r.x,a.x,o.x),Ss(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends sn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ss(t,i.x,r.x,a.x,o.x),Ss(t,i.y,r.y,a.y,o.y),Ss(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Or=class extends sn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends sn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends sn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,i.x,r.x,a.x),Ms(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends sn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ms(t,i.x,r.x,a.x),Ms(t,i.y,r.y,a.y),Ms(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Br=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(oh(o,l.x,c.x,h.x,d.x),oh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},zo=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:Uo,CubicBezierCurve:Fr,CubicBezierCurve3:No,EllipseCurve:Ps,LineCurve:Or,LineCurve3:Fo,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Oo,SplineCurve:Br}),Bo=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new zo[i.type]().fromJSON(i))}return this}},Hr=class extends Bo{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Or(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new zr(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Fr(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Br(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new Ps(t,e,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class s extends te{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ce(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new C,u=new rt,f=new C,g=new C,y=new C,p=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:p=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let _=0;_<=e;_++){let v=n+_*h*i,w=Math.sin(v),T=Math.cos(v);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*w,d.y=t[b].y,d.z=t[b].x*T,a.push(d.x,d.y,d.z),u.x=_/e,u.y=b/(t.length-1),o.push(u.x,u.y);let E=l[3*b+0]*w,I=l[3*b+1],z=l[3*b+0]*T;c.push(E,I,z)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let w=v+_*t.length,T=w,b=w+t.length,E=w+t.length+1,I=w+1;r.push(T,b,I),r.push(E,I,b)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(o,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var vn=class s extends te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class s extends te{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function _(){let w=new C,T=new C,b=0,E=(e-t)/n;for(let I=0;I<=r;I++){let z=[],S=I/r,R=S*(e-t)+t;for(let K=0;K<=i;K++){let j=K/i,k=j*l+o,G=Math.sin(k),V=Math.cos(k);T.x=R*G,T.y=-S*n+p,T.z=R*V,d.push(T.x,T.y,T.z),w.set(G,E,V).normalize(),u.push(w.x,w.y,w.z),f.push(j,1-S),z.push(g++)}y.push(z)}for(let I=0;I<i;I++)for(let z=0;z<r;z++){let S=y[z][I],R=y[z+1][I],K=y[z+1][I+1],j=y[z][I+1];h.push(S,R,j),h.push(R,K,j),b+=6}c.addGroup(m,b,0),m+=b}function v(w){let T=g,b=new rt,E=new C,I=0,z=w===!0?t:e,S=w===!0?1:-1;for(let K=1;K<=i;K++)d.push(0,p*S,0),u.push(0,S,0),f.push(.5,.5),g++;let R=g;for(let K=0;K<=i;K++){let k=K/i*l+o,G=Math.cos(k),V=Math.sin(k);E.x=z*V,E.y=p*S,E.z=z*G,d.push(E.x,E.y,E.z),u.push(0,S,0),b.x=G*.5+.5,b.y=V*.5*S+.5,f.push(b.x,b.y),g++}for(let K=0;K<i;K++){let j=T+K,k=R+K;w===!0?h.push(k,k+1,j):h.push(k+1,k,j),I+=3}c.addGroup(m,I,w===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _i=class extends Hr{constructor(t){super(t),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Hr().fromJSON(i))}return this}},bg={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=kh(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(n&&(r=Tg(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)d=s[g],u=s[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Is(r,a,e,o,l,f,0),a}};function kh(s,t,e,n,i){let r,a;if(i===Fg(s,t,e,n)>0)for(r=t;r<e;r+=n)a=lh(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=lh(r,s[r],s[r+1],a);return a&&Zr(a,a.next)&&(ks(a),a=a.next),a}function bi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||fe(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Is(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Ig(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Sg(s,n,i,r):Mg(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),ks(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=wg(bi(s),t,e),Is(s,t,e,n,i,r,2)):a===2&&Eg(s,t,e,n,i,r):Is(bi(s),t,e,n,i,r,1);break}}}function Mg(s){let t=s.prev,e=s,n=s.next;if(fe(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=i>r?i>a?i:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Zi(i,o,r,l,a,c,g.x,g.y)&&fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sg(s,t,e,n){let i=s.prev,r=s,a=s.next;if(fe(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=o>l?o>c?o:c:l>c?l:c,p=h>d?h>u?h:u:d>u?d:u,m=Ho(f,g,t,e,n),_=Ho(y,p,t,e,n),v=s.prevZ,w=s.nextZ;for(;v&&v.z>=m&&w&&w.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==i&&v!==a&&Zi(o,h,l,d,c,u,v.x,v.y)&&fe(v.prev,v,v.next)>=0||(v=v.prevZ,w.x>=f&&w.x<=y&&w.y>=g&&w.y<=p&&w!==i&&w!==a&&Zi(o,h,l,d,c,u,w.x,w.y)&&fe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=y&&v.y>=g&&v.y<=p&&v!==i&&v!==a&&Zi(o,h,l,d,c,u,v.x,v.y)&&fe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;w&&w.z<=_;){if(w.x>=f&&w.x<=y&&w.y>=g&&w.y<=p&&w!==i&&w!==a&&Zi(o,h,l,d,c,u,w.x,w.y)&&fe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function wg(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Zr(i,r)&&Dh(i,n,n.next,r)&&Ls(i,r)&&Ls(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=s=r),n=n.next}while(n!==s);return bi(n)}function Eg(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dg(a,o)){let l=Uh(a,o);a=bi(a,a.next),l=bi(l,l.next),Is(a,t,e,n,i,r,0),Is(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Tg(s,t,e,n){let i=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=kh(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(kg(c));for(i.sort(Ag),r=0;r<i.length;r++)e=Rg(i[r],e);return e}function Ag(s,t){return s.x-t.x}function Rg(s,t){let e=Cg(s,t);if(!e)return t;let n=Uh(e,s);return bi(n,n.next),bi(e,e.next)}function Cg(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,l=i.x,c=i.y,h=1/0,d;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Zi(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Ls(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&Pg(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function Pg(s,t){return fe(s.prev,s,t.prev)<0&&fe(t.next,s,s.next)<0}function Ig(s,t,e,n){let i=s;do i.z===0&&(i.z=Ho(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Lg(i)}function Lg(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function Ho(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function kg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Zi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Dg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ug(s,t)&&(Ls(s,t)&&Ls(t,s)&&Ng(s,t)&&(fe(s.prev,s,t.prev)||fe(s,t.prev,t))||Zr(s,t)&&fe(s.prev,s,s.next)>0&&fe(t.prev,t,t.next)>0)}function fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zr(s,t){return s.x===t.x&&s.y===t.y}function Dh(s,t,e,n){let i=fr(fe(s,t,e)),r=fr(fe(s,t,n)),a=fr(fe(e,n,s)),o=fr(fe(e,n,t));return!!(i!==r&&a!==o||i===0&&dr(s,e,t)||r===0&&dr(s,n,t)||a===0&&dr(e,s,n)||o===0&&dr(e,t,n))}function dr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function fr(s){return s>0?1:s<0?-1:0}function Ug(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Dh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ls(s,t){return fe(s.prev,s,s.next)<0?fe(s,t,s.next)>=0&&fe(s,s.prev,t)>=0:fe(s,t,s.prev)<0||fe(s,s.next,t)<0}function Ng(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Uh(s,t){let e=new Vo(s.i,s.x,s.y),n=new Vo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lh(s,t,e,n){let i=new Vo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ks(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fg(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var ws=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ch(t),hh(n,t);let a=t.length;e.forEach(ch);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,hh(n,e[l]);let o=bg.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ch(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ss=class s extends te{constructor(t=new _i([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Og,v,w=!1,T,b,E,I;m&&(v=m.getSpacedPoints(h),w=!0,u=!1,T=m.computeFrenetFrames(h,!1),b=new C,E=new C,I=new C),u||(p=0,f=0,g=0,y=0);let z=o.extractPoints(c),S=z.shape,R=z.holes;if(!ws.isClockWise(S)){S=S.reverse();for(let P=0,ht=R.length;P<ht;P++){let Q=R[P];ws.isClockWise(Q)&&(R[P]=Q.reverse())}}let j=ws.triangulateShape(S,R),k=S;for(let P=0,ht=R.length;P<ht;P++){let Q=R[P];S=S.concat(Q)}function G(P,ht,Q){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ht,Q)}let V=S.length,Y=j.length;function Z(P,ht,Q){let ut,tt,bt,mt=P.x-ht.x,Tt=P.y-ht.y,L=Q.x-P.x,M=Q.y-P.y,x=mt*mt+Tt*Tt,D=mt*M-Tt*L;if(Math.abs(D)>Number.EPSILON){let U=Math.sqrt(x),F=Math.sqrt(L*L+M*M),B=ht.x-Tt/U,at=ht.y+mt/U,Mt=Q.x-M/F,et=Q.y+L/F,lt=((Mt-B)*M-(et-at)*L)/(mt*M-Tt*L);ut=B+mt*lt-P.x,tt=at+Tt*lt-P.y;let At=ut*ut+tt*tt;if(At<=2)return new rt(ut,tt);bt=Math.sqrt(At/2)}else{let U=!1;mt>Number.EPSILON?L>Number.EPSILON&&(U=!0):mt<-Number.EPSILON?L<-Number.EPSILON&&(U=!0):Math.sign(Tt)===Math.sign(M)&&(U=!0),U?(ut=-Tt,tt=mt,bt=Math.sqrt(x)):(ut=mt,tt=Tt,bt=Math.sqrt(x/2))}return new rt(ut/bt,tt/bt)}let J=[];for(let P=0,ht=k.length,Q=ht-1,ut=P+1;P<ht;P++,Q++,ut++)Q===ht&&(Q=0),ut===ht&&(ut=0),J[P]=Z(k[P],k[Q],k[ut]);let nt=[],ot,_t=J.concat();for(let P=0,ht=R.length;P<ht;P++){let Q=R[P];ot=[];for(let ut=0,tt=Q.length,bt=tt-1,mt=ut+1;ut<tt;ut++,bt++,mt++)bt===tt&&(bt=0),mt===tt&&(mt=0),ot[ut]=Z(Q[ut],Q[bt],Q[mt]);nt.push(ot),_t=_t.concat(ot)}for(let P=0;P<p;P++){let ht=P/p,Q=f*Math.cos(ht*Math.PI/2),ut=g*Math.sin(ht*Math.PI/2)+y;for(let tt=0,bt=k.length;tt<bt;tt++){let mt=G(k[tt],J[tt],ut);Ct(mt.x,mt.y,-Q)}for(let tt=0,bt=R.length;tt<bt;tt++){let mt=R[tt];ot=nt[tt];for(let Tt=0,L=mt.length;Tt<L;Tt++){let M=G(mt[Tt],ot[Tt],ut);Ct(M.x,M.y,-Q)}}}let Ut=g+y;for(let P=0;P<V;P++){let ht=u?G(S[P],_t[P],Ut):S[P];w?(E.copy(T.normals[0]).multiplyScalar(ht.x),b.copy(T.binormals[0]).multiplyScalar(ht.y),I.copy(v[0]).add(E).add(b),Ct(I.x,I.y,I.z)):Ct(ht.x,ht.y,0)}for(let P=1;P<=h;P++)for(let ht=0;ht<V;ht++){let Q=u?G(S[ht],_t[ht],Ut):S[ht];w?(E.copy(T.normals[P]).multiplyScalar(Q.x),b.copy(T.binormals[P]).multiplyScalar(Q.y),I.copy(v[P]).add(E).add(b),Ct(I.x,I.y,I.z)):Ct(Q.x,Q.y,d/h*P)}for(let P=p-1;P>=0;P--){let ht=P/p,Q=f*Math.cos(ht*Math.PI/2),ut=g*Math.sin(ht*Math.PI/2)+y;for(let tt=0,bt=k.length;tt<bt;tt++){let mt=G(k[tt],J[tt],ut);Ct(mt.x,mt.y,d+Q)}for(let tt=0,bt=R.length;tt<bt;tt++){let mt=R[tt];ot=nt[tt];for(let Tt=0,L=mt.length;Tt<L;Tt++){let M=G(mt[Tt],ot[Tt],ut);w?Ct(M.x,M.y+v[h-1].y,v[h-1].x+Q):Ct(M.x,M.y,d+Q)}}}$(),st();function $(){let P=i.length/3;if(u){let ht=0,Q=V*ht;for(let ut=0;ut<Y;ut++){let tt=j[ut];Et(tt[2]+Q,tt[1]+Q,tt[0]+Q)}ht=h+p*2,Q=V*ht;for(let ut=0;ut<Y;ut++){let tt=j[ut];Et(tt[0]+Q,tt[1]+Q,tt[2]+Q)}}else{for(let ht=0;ht<Y;ht++){let Q=j[ht];Et(Q[2],Q[1],Q[0])}for(let ht=0;ht<Y;ht++){let Q=j[ht];Et(Q[0]+V*h,Q[1]+V*h,Q[2]+V*h)}}n.addGroup(P,i.length/3-P,0)}function st(){let P=i.length/3,ht=0;vt(k,ht),ht+=k.length;for(let Q=0,ut=R.length;Q<ut;Q++){let tt=R[Q];vt(tt,ht),ht+=tt.length}n.addGroup(P,i.length/3-P,1)}function vt(P,ht){let Q=P.length;for(;--Q>=0;){let ut=Q,tt=Q-1;tt<0&&(tt=P.length-1);for(let bt=0,mt=h+p*2;bt<mt;bt++){let Tt=V*bt,L=V*(bt+1),M=ht+ut+Tt,x=ht+tt+Tt,D=ht+tt+L,U=ht+ut+L;pt(M,x,D,U)}}}function Ct(P,ht,Q){l.push(P),l.push(ht),l.push(Q)}function Et(P,ht,Q){Nt(P),Nt(ht),Nt(Q);let ut=i.length/3,tt=_.generateTopUV(n,i,ut-3,ut-2,ut-1);gt(tt[0]),gt(tt[1]),gt(tt[2])}function pt(P,ht,Q,ut){Nt(P),Nt(ht),Nt(ut),Nt(ht),Nt(Q),Nt(ut);let tt=i.length/3,bt=_.generateSideWallUV(n,i,tt-6,tt-3,tt-2,tt-1);gt(bt[0]),gt(bt[1]),gt(bt[3]),gt(bt[1]),gt(bt[2]),gt(bt[3])}function Nt(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function gt(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new zo[i.type]().fromJSON(i)),new s(n,t.options)}},Og={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-g),new rt(y,1-m)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-g),new rt(p,1-m)]}};function zg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var He=class s extends te{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new C,u=new C,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let _=[],v=m/n,w=0;m===0&&a===0?w=.5/e:m===n&&l===Math.PI&&(w=-.5/e);for(let T=0;T<=e;T++){let b=T/e;d.x=-t*Math.cos(i+b*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(i+b*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(b+w,1-v),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],w=h[m][_],T=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&f.push(v,w,b),(m!==n-1||l<Math.PI)&&f.push(w,T,b)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ve=class s extends te{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,d=new C,u=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let y=g/i*r,p=f/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),o.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let y=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,_=(i+1)*f+g;a.push(y,p,_),a.push(p,m,_)}this.setIndex(a),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fe=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ds=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function pr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Go=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=t,o=2*e-n;break;case hc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=t,l=2*n-e;break;case hc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,_=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,v=(-1-f)*p+(1.5+f)*y+.5*g,w=f*p-f*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+v*a[l+T]+w*a[d+T];return r}},Wo=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Xo=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case yr:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Bg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=yr;var Mi=class extends dn{};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=gr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends dn{};qo.prototype.ValueTypeName="color";var Yo=class extends dn{};Yo.prototype.ValueTypeName="number";var $o=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},Us=class extends dn{InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.DefaultInterpolation=yr;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends dn{};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=gr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends dn{};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Hg=new Jo,Ko=class{constructor(t){this.manager=t!==void 0?t:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Gr=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ao=new Kt,uh=new C,dh=new C,jo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(uh),dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dh),e.updateMatrixWorld(),ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qo=class extends jo{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Qo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xr=class extends te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ll="\\[\\]\\.:\\/",Vg=new RegExp("["+ll+"]","g"),cl="[^"+ll+"]",Gg="[^"+ll.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",cl),Xg=/(WCOD+)?/.source.replace("WCOD",Gg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),$g=new RegExp("^"+Wg+Xg+qg+Yg+"$"),Zg=["material","materials","bones","map"],tl=class{constructor(t,e,n){let i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=tl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Jr=class{constructor(t){this.el=t,this.W=1,this.H=1,this.stick=null,this.state={x:0,y:0,rud:0,fire:!1,throttle:.85,rocketTap:!1,look:!1},this.invertY=!1,this.sens=1,this.rudderButtons=!1,this.hasRockets=!1,this.enabled=!1,this.buttons={},this.touches=new Map,this.keys={},this.taps=[];let e={passive:!1};t.addEventListener("pointerdown",n=>this.down(n),e),t.addEventListener("pointermove",n=>this.move(n),e),t.addEventListener("pointerup",n=>this.up(n),e),t.addEventListener("pointercancel",n=>this.up(n),e),addEventListener("keydown",n=>{this.keys[n.code]=!0,n.code==="KeyR"&&(this.state.rocketTap=!0),n.code==="KeyV"&&this.taps.push("view"),(n.code==="Escape"||n.code==="KeyP")&&this.taps.push("pause")}),addEventListener("keyup",n=>{this.keys[n.code]=!1})}layout(t,e){this.W=t,this.H=e;let n=Math.min(t,e),i=n*.13;this.buttons={fire:{x:t-i*1.35,y:e-i*1.35,r:i,label:"FIRE"},rocket:{x:t-i*3.3,y:e-i*1,r:i*.55,label:"ROCKETS"},look:{x:t-i*3,y:e-i*2.55,r:i*.5,label:"LOOK"},view:{x:t-n*.07,y:n*.07,r:n*.05,label:"VIEW"},pause:{x:n*.07,y:n*.07,r:n*.05,label:"II"},rudL:{x:t*.5-n*.15,y:e-n*.09,r:n*.065,label:"\u25C0"},rudR:{x:t*.5+n*.15,y:e-n*.09,r:n*.065,label:"\u25B6"}},this.throttleBar={x:t-n*.07,y0:n*.2,y1:e*.52,w:n*.075},this.stickR=n*.15}hitButton(t,e){for(let[i,r]of Object.entries(this.buttons))if(!((i==="rudL"||i==="rudR")&&!this.rudderButtons)&&!(i==="rocket"&&!this.hasRockets)&&Math.hypot(t-r.x,e-r.y)<r.r*1.15)return i;let n=this.throttleBar;return t>n.x-n.w*1.1&&t<n.x+n.w*1.1&&e>n.y0-20&&e<n.y1+20?"throttle":null}xy(t){let e=this.el.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}down(t){if(!this.enabled)return;t.preventDefault&&t.preventDefault();let[e,n]=this.xy(t),i=t.pointerId==null?1:t.pointerId,r=this.hitButton(e,n);if(r){this.touches.set(i,{kind:r,x:e,y:n}),r==="throttle"&&this.setThrottle(n),r==="rocket"&&(this.state.rocketTap=!0),(r==="view"||r==="pause")&&this.taps.push(r);return}e<this.W*.5&&!this.stick?(this.stick={id:i,ox:e,oy:n,x:e,y:n},this.touches.set(i,{kind:"stick"})):e>=this.W*.5&&this.touches.set(i,{kind:"fireZone",x:e,y:n})}move(t){let e=t.pointerId==null?1:t.pointerId,n=this.touches.get(e);if(!n)return;t.preventDefault&&t.preventDefault();let[i,r]=this.xy(t);if(n.kind==="stick"&&this.stick){this.stick.x=i,this.stick.y=r;let a=this.stickR,o=i-this.stick.ox,l=r-this.stick.oy,c=Math.hypot(o,l);c>a*1.4&&(this.stick.ox=i-o/c*a*1.4,this.stick.oy=r-l/c*a*1.4)}n.kind==="throttle"&&this.setThrottle(r)}up(t){let e=t.pointerId==null?1:t.pointerId,n=this.touches.get(e);n&&n.kind==="stick"&&(this.stick=null),this.touches.delete(e)}setThrottle(t){let e=this.throttleBar;this.state.throttle=Math.max(0,Math.min(1,1-(t-e.y0)/(e.y1-e.y0)))}read(){let t=this.state,e=this.keys,n=0,i=0;if(this.stick){let l=this.stickR,c=(this.stick.x-this.stick.ox)/l,h=(this.stick.y-this.stick.oy)/l,d=u=>Math.sign(u)*Math.min(1,Math.pow(Math.min(1.2,Math.abs(u)),1.35)*this.sens);n=d(c),i=d(h)*(this.invertY?-1:1)}if(this.tilt&&window.SkyNative&&window.SkyNative.hasTilt&&window.SkyNative.hasTilt()){let l=window.SkyNative.tilt()-(this.tiltZero||0),c=Math.max(-1,Math.min(1,l/4.5));Math.abs(c)>.06&&(n=Math.max(-1,Math.min(1,n+c)))}(e.ArrowLeft||e.KeyA)&&(n=-1),(e.ArrowRight||e.KeyD)&&(n=1),(e.ArrowDown||e.KeyS)&&(i=1),(e.ArrowUp||e.KeyW)&&(i=-1),t.x=n,t.y=i;let r=0,a=!1,o=!1;for(let l of this.touches.values())l.kind==="fire"&&(a=!0),l.kind==="rudL"&&(r-=1),l.kind==="rudR"&&(r+=1),l.kind==="look"&&(o=!0);return e.Space&&(a=!0),e.KeyQ&&(r-=1),e.KeyE&&(r+=1),e.KeyL&&(o=!0),(e.ShiftLeft||e.Equal)&&(t.throttle=Math.min(1,t.throttle+.02)),(e.ControlLeft||e.Minus)&&(t.throttle=Math.max(0,t.throttle-.02)),t.rud=r,t.fire=a,t.look=o,t}reset(){this.touches.clear(),this.stick=null,this.state.fire=!1,this.taps=[]}};var _n=.2777777777777778,Se={camel:{id:"camel",name:"Sopwith Camel",short:"Camel",variant:"F.1",side:"allied",nation:"gb",maker:"Sopwith Aviation, Kingston upon Thames",year:1917,crew:1,built:"about 5,490",engine:{kind:"rotary",name:"Clerget 9B rotary",hp:130,cyl:9},guns:"Two synchronised .303 Vickers",mass:660,wingArea:21.5,vmax:182*_n,ceilingM:5800,roll:3.4,pitch:1.55,yaw:.9,stallAoA:.27,clMax:1.25,torque:.45,gunsCount:2,rof:9,bulletSpeed:750,ammo:500,hp:100,stats:{speed:3,turn:5,climb:3,guns:4,tough:3},fus:[[-1.55,.8,.94,.02,2.2,4],[-1.05,.8,1.06,.07,2.3,5],[-.35,.78,1.02,.05,2.5,5],[.25,.76,.92,0,2.6,5],[1,.62,.78,-.03,3,5],[2,.42,.58,-.02,3,5],[3,.2,.38,.02,3,4],[3.6,.05,.2,.04,3,3]],cockpit:{z:.3,w:.52,l:.78},hump:{z0:-1.5,z1:-.35,h:.2,w:.5},nose:{kind:"rotary",z:-2.15,r:.5,len:.6,openBottom:.35,prop:2.6,blades:2},wings:[{span:8.53,chord:1.37,y:1,z:-.95,dih:0,t:.07,tip:"round",tipR:.55,cut:.4,ail:[.47,.98],top:!0},{span:8.53,chord:1.37,y:-.5,z:-.5,dih:.087,t:.07,tip:"round",tipR:.55,root:.36,ail:[.47,.98]}],struts:{bays:[.6],kind:"pair",cabane:"pair"},tail:{z:2.95,y:.06,span:2.9,chord:.95,shape:"round",fin:"camel",elev:.42,finH:.65},gear:{y:-1.38,track:1.5,r:.34,z:-.75},gunPos:[[-.13,.5,-1.25],[.13,.5,-1.25]],gunType:"vickers",pilot:{z:.3,y:.38},livery:{top:"#5b5a37",under:"#d9cfae",metal:"#9aa0a6",cowl:"#a8adb2",ply:"#8a6a44",marking:"gb",fuselageRoundel:!0,rudder:"gb",serial:"B6309"},history:["The Camel reached the Western Front in mid-1917 and became the most successful Allied fighter of the war: its pilots were credited with about 1,294 enemy aircraft, more than any other Allied type.","Its name came from the hump of metal over the two Vickers guns. The heavy rotary engine, the guns, the fuel and the pilot sat in the first seven feet of the aircraft, which made it twitchy and quick.","The spinning engine pulled it into right turns so fast that pilots said it could turn right faster than it could turn left. In inexperienced hands that same torque threw it into spins, and many trainees died learning it.","In August 1918 a Camel flown off a barge towed behind a destroyer climbed to about 19,000 feet and shot down the Zeppelin L 53 over the North Sea."]},se5a:{id:"se5a",name:"Royal Aircraft Factory S.E.5a",short:"S.E.5a",variant:"S.E.5a",side:"allied",nation:"gb",maker:"Royal Aircraft Factory, Farnborough, and contractors",year:1917,crew:1,built:"about 5,200",engine:{kind:"inline",name:"Hispano-Suiza / Wolseley Viper V8",hp:200,cyl:8},guns:"One synchronised Vickers, one Lewis on a Foster mount",mass:880,wingArea:22.8,vmax:222*_n,ceilingM:5900,roll:2.5,pitch:1.35,yaw:.8,stallAoA:.27,clMax:1.2,torque:0,gunsCount:2,rof:8,bulletSpeed:760,ammo:500,hp:115,stats:{speed:5,turn:3,climb:4,guns:3,tough:4},fus:[[-2.05,.78,.92,.04,6,6],[-1.5,.8,.98,.05,3,6],[-.6,.8,1,.06,2.6,6],[.3,.76,.94,.04,2.6,6],[1.3,.6,.78,0,3,6],[2.5,.38,.56,.02,3,6],[3.6,.18,.36,.05,3,5],[4.25,.05,.22,.07,3,4]],cockpit:{z:.4,w:.52,l:.8},nose:{kind:"radiator",shape:"square",z:-2.12,w:.74,h:.86,prop:2.5,blades:4,exhaust:"side"},wings:[{span:8.11,chord:1.52,y:1.02,z:-.85,dih:.087,t:.06,tip:"rake",tipR:.6,ail:[.5,.99],top:!0},{span:8.11,chord:1.52,y:-.42,z:-.55,dih:.087,t:.06,tip:"rake",tipR:.6,root:.36,ail:[.5,.99]}],struts:{bays:[.6],kind:"pair",cabane:"pair"},tail:{z:3.45,y:.1,span:3.2,chord:1,shape:"round",fin:"se5",elev:.42,finH:.85},gear:{y:-1.32,track:1.6,r:.36,z:-.8},gunPos:[[-.16,.45,-1.4]],gunType:"vickers",lewis:{y:1.12,z:-.3},windscreen:"box",pilot:{z:.4,y:.4},livery:{top:"#56553a",under:"#d9cfae",metal:"#8e949a",cowl:"#5b5a3e",ply:"#8a6a44",marking:"gb",fuselageRoundel:!0,rudder:"gb",serial:"D3511"},history:["The S.E.5a was fast, strong and steady. Where the Camel was a handful, the S.E.5a was a gun platform that let a good shot hold his aim.","It carried a Vickers on the cowling and a Lewis gun on a curved Foster rail over the top wing, which the pilot could slide down to change drums or fire upward into the belly of an enemy.","Several of the top British and Empire aces flew it, among them Edward Mannock, James McCudden and Billy Bishop.","Its geared Hispano-Suiza engine was troublesome at first, and many later machines used the Wolseley Viper."]},spad:{id:"spad",name:"SPAD S.XIII",short:"SPAD XIII",variant:"S.XIII",side:"allied",nation:"fr",maker:"Soci\xE9t\xE9 Pour L'Aviation et ses D\xE9riv\xE9s, Paris, and contractors",year:1917,crew:1,built:"about 8,470",engine:{kind:"inline",name:"Hispano-Suiza 8B V8",hp:220,cyl:8},guns:"Two synchronised Vickers",mass:845,wingArea:21.1,vmax:218*_n,ceilingM:6650,roll:2.4,pitch:1.25,yaw:.75,stallAoA:.25,clMax:1.1,torque:0,gunsCount:2,rof:9,bulletSpeed:760,ammo:500,hp:125,stats:{speed:5,turn:2,climb:4,guns:4,tough:5},fus:[[-2.05,.78,.86,.02,2,2.2],[-1.6,.8,.94,.04,2.2,3],[-.8,.8,.98,.05,2.4,5],[.2,.76,.94,.03,2.6,6],[1.2,.6,.78,0,3,6],[2.4,.38,.56,.02,3,6],[3.5,.17,.34,.05,3,5],[4.1,.05,.2,.07,3,4]],cockpit:{z:.3,w:.52,l:.78},nose:{kind:"radiator",shape:"round",z:-2.12,r:.42,prop:2.5,blades:2,exhaust:"side"},wings:[{span:8.25,chord:1.2,y:.98,z:-.8,dih:.04,t:.06,tip:"square",tipR:.2,ail:[.6,.99],top:!0},{span:7.8,chord:1.2,y:-.48,z:-.5,dih:.04,t:.06,tip:"square",tipR:.2,root:.36}],struts:{bays:[.72],kind:"pair",mid:.4,cabane:"pair"},tail:{z:3.35,y:.1,span:3,chord:.9,shape:"round",fin:"spad",elev:.4,finH:.8},gear:{y:-1.3,track:1.55,r:.34,z:-.8},gunPos:[[-.14,.46,-1.35],[.14,.46,-1.35]],gunType:"vickers",windscreen:"small",pilot:{z:.3,y:.38},livery:{top:"#6a6a44",top2:"#8a6a44",top3:"#3a4a2e",top4:"#c2b48a",under:"#cfc6a6",metal:"#9aa0a6",cowl:"#a7acb1",ply:"#8a6a44",marking:"fr",camo:!0,rudder:"fr",serial:"S.7714"},history:["The SPAD XIII was built for speed and strength rather than tight turns. Pilots dived on their targets, fired and climbed away.","About 8,470 were built, and it equipped almost every French fighter squadron by 1918, along with Italian, Belgian and American units.","Ren\xE9 Fonck, the top Allied ace with 75 confirmed victories, flew SPADs, and so did the American Eddie Rickenbacker of the 94th Aero Squadron.","Its two-bay look was partly an illusion: the middle struts only held the bracing wires steady."]},nieuport:{id:"nieuport",name:"Nieuport 17",short:"Nieuport 17",variant:"17 C.1",side:"allied",nation:"fr",maker:"Soci\xE9t\xE9 Anonyme des \xC9tablissements Nieuport, Issy-les-Moulineaux",year:1916,crew:1,built:"about 2,000+",engine:{kind:"rotary",name:"Le Rh\xF4ne 9J rotary",hp:110,cyl:9},guns:"One Vickers (French) or a Lewis on the top wing (British); Le Prieur rockets for balloons",mass:560,wingArea:14.75,vmax:170*_n,ceilingM:5300,roll:3.1,pitch:1.45,yaw:.85,stallAoA:.26,clMax:1.25,torque:.3,gunsCount:1,rof:8,bulletSpeed:750,ammo:400,hp:85,rockets:8,stats:{speed:2,turn:4,climb:4,guns:2,tough:2},fus:[[-1.55,.78,.86,0,2,2.2],[-1,.76,.9,.02,2.2,3],[-.3,.74,.9,.02,2.4,4],[.35,.7,.84,0,2.5,4],[1.2,.54,.68,-.02,2.6,4],[2.2,.32,.46,0,2.6,4],[3.1,.14,.28,.03,2.6,3],[3.6,.05,.16,.05,2.6,3]],cockpit:{z:.35,w:.5,l:.76},nose:{kind:"rotary",z:-2,r:.46,len:.5,openBottom:.12,prop:2.45,blades:2},wings:[{span:8.16,chord:1.2,y:.92,z:-.85,dih:.03,t:.06,tip:"round",tipR:.6,ail:[.6,.99],top:!0},{span:7.8,chord:.75,y:-.45,z:-.45,dih:.03,t:.05,tip:"round",tipR:.4,root:.34}],struts:{bays:[.63],kind:"V",cabane:"pair"},tail:{z:2.95,y:.05,span:2.6,chord:.9,shape:"round",fin:"comma",elev:.42,finH:.8},gear:{y:-1.3,track:1.5,r:.32,z:-.7},gunPos:[[0,.46,-1.2]],gunType:"vickers",windscreen:"small",pilot:{z:.35,y:.36},livery:{top:"#c9cbc4",under:"#c9cbc4",metal:"#aeb3b8",cowl:"#b5babe",ply:"#8a6a44",marking:"fr",rudder:"fr",serial:"N.1895",silver:!0},history:['The little Nieuport 17 ended the "Fokker Scourge" in 1916. It could out-climb and out-turn the Eindecker, and its narrow lower wing gave the pilot a good view down.',"That narrow lower wing hung on V-shaped struts. It was the type's weak point and could twist and fail in a hard dive.","It served with the French, British, Belgian, Italian and Russian air services, and with the American volunteers of the Escadrille Lafayette.","For attacks on observation balloons, Nieuports carried Le Prieur rockets on their struts, fired electrically in a salvo at close range."]},eindecker:{id:"eindecker",name:"Fokker E.III Eindecker",short:"Eindecker",variant:"E.III",side:"central",nation:"de",maker:"Fokker Flugzeugwerke, Schwerin",year:1915,crew:1,built:"about 250",engine:{kind:"rotary",name:"Oberursel U.I rotary",hp:100,cyl:9},guns:'One synchronised LMG 08/15 "Spandau"',mass:610,wingArea:16,vmax:140*_n,ceilingM:3600,roll:1.7,pitch:1.3,yaw:.8,stallAoA:.24,clMax:1.15,torque:.3,gunsCount:1,rof:8,bulletSpeed:780,ammo:500,hp:80,warp:!0,stats:{speed:1,turn:2,climb:1,guns:2,tough:2},fus:[[-1.65,.72,.82,0,2.4,3],[-1.1,.72,.84,0,4,4],[-.3,.7,.82,0,5,5],[.45,.64,.76,-.02,6,6],[1.5,.46,.58,-.02,6,6],[2.7,.24,.36,.02,6,6],[3.9,.08,.18,.05,6,6],[4.3,.03,.1,.06,6,6]],cockpit:{z:.4,w:.48,l:.7},nose:{kind:"rotary",z:-2.1,r:.44,len:.5,openBottom:.32,prop:2.6,blades:2},wings:[{span:9.52,chord:1.8,y:.34,z:-.95,dih:0,t:.05,tip:"round",tipR:.6,root:.34,top:!0,mono:!0}],struts:{kind:"pylon"},tail:{z:3.55,y:.05,span:3,chord:.85,shape:"morane",fin:"eindecker",elev:1,finH:.85},gear:{y:-1.3,track:1.7,r:.34,z:-.9},gunPos:[[0,.46,-1.3]],gunType:"spandau",pilot:{z:.4,y:.34},livery:{top:"#d7ccaa",under:"#d7ccaa",metal:"#b0b4b6",cowl:"#a8adb1",ply:"#8a6a44",marking:"de-pattee",rudder:"de",serial:"E.210/15"},history:["The Eindecker was the first fighter with a machine gun synchronised to fire through the propeller, so the pilot simply aimed his aeroplane at the enemy.",'From mid-1915 into early 1916 it gave Germany a short spell of air superiority that the British press called the "Fokker Scourge". Allied two-seaters were nicknamed "Fokker fodder".',"Max Immelmann and Oswald Boelcke made their names in it. Boelcke went on to write the first rules of air fighting, the Dicta Boelcke.","It had no ailerons: the pilot twisted the whole wing with wires to roll, which made it slow to bank."]},albatros:{id:"albatros",name:"Albatros D.V",short:"Albatros",variant:"D.V",side:"central",nation:"de",maker:"Albatros Flugzeugwerke, Johannisthal",year:1917,crew:1,built:"about 2,500 (with the D.Va)",engine:{kind:"inline",name:"Mercedes D.IIIa six",hp:180,cyl:6},guns:'Two synchronised LMG 08/15 "Spandau"',mass:937,wingArea:21.2,vmax:186*_n,ceilingM:5700,roll:2.3,pitch:1.3,yaw:.8,stallAoA:.26,clMax:1.2,torque:0,gunsCount:2,rof:8.5,bulletSpeed:780,ammo:500,hp:110,stats:{speed:3,turn:3,climb:3,guns:4,tough:3},fus:[[-2.3,.4,.4,.06,2,2],[-2.05,.74,.86,.04,2,2.2],[-1.4,.84,1,.04,2,2.2],[-.4,.84,1.04,.02,2,2.2],[.5,.78,.98,0,2,2.2],[1.6,.6,.8,.02,2,2.1],[2.8,.38,.6,.06,2,2],[3.9,.18,.38,.1,2,2],[4.5,.06,.2,.12,2,2]],cockpit:{z:.45,w:.5,l:.78},nose:{kind:"spinner",z:-2.3,r:.36,prop:2.75,blades:2,cylinders:6,exhaust:"right"},wings:[{span:9.05,chord:1.7,y:1.05,z:-1.15,dih:0,t:.055,tip:"rake",tipR:.8,ail:[.55,.99],top:!0,radiator:!0},{span:8.7,chord:1,y:-.38,z:-.6,dih:.03,t:.05,tip:"rake",tipR:.5,root:.4}],struts:{bays:[.62],kind:"V",cabane:"N"},tail:{z:3.75,y:.12,span:3.2,chord:1,shape:"albatros",fin:"albatros",elev:.45,finH:1,ventral:!0},gear:{y:-1.38,track:1.75,r:.36,z:-1.05},gunPos:[[-.14,.48,-1.55],[.14,.48,-1.55]],gunType:"spandau",pilot:{z:.45,y:.42},livery:{top:"#6b5a3a",top2:"#4e5a34",under:"#9fb3c4",metal:"#a6abaf",cowl:"#7a6a4e",ply:"#b4834a",marking:"de-pattee",rudder:"de",serial:"D.2075/17",plywood:!0,camo:!0},history:['The Albatros fighters dominated the spring of 1917. In "Bloody April" the Royal Flying Corps lost about 245 aircraft during the battle of Arras, many of them to Albatros-equipped Jagdstaffeln.',"Its streamlined fuselage was a shell of thin plywood over formers, which gave it its smooth, fish-like shape and its varnished wood colour.","The D.V copied the Nieuport's narrow lower wing on V-struts, and inherited its weakness: lower wings could twist and break in a hard dive.","Jasta pilots painted their Albatroses in bright personal colours: red noses, striped tails, yellow and black, emblems on the fuselage."]},dr1:{id:"dr1",name:"Fokker Dr.I Dreidecker",short:"Dr.I",variant:"Dr.I",side:"central",nation:"de",maker:"Fokker Flugzeugwerke, Schwerin",year:1917,crew:1,built:"320",engine:{kind:"rotary",name:"Oberursel Ur.II rotary",hp:110,cyl:9},guns:'Two synchronised LMG 08/15 "Spandau"',mass:586,wingArea:18.7,vmax:165*_n,ceilingM:6100,roll:3.5,pitch:1.75,yaw:1,stallAoA:.32,clMax:1.45,torque:.35,gunsCount:2,rof:8.5,bulletSpeed:780,ammo:500,hp:95,stats:{speed:1,turn:5,climb:5,guns:4,tough:2},fus:[[-1.5,.8,.86,0,2.2,3],[-1,.8,.9,.02,4,6],[-.3,.78,.9,.02,5,6],[.4,.72,.84,0,6,6],[1.3,.54,.66,0,6,6],[2.4,.32,.44,.03,6,6],[3.4,.12,.24,.06,6,6],[3.8,.04,.12,.07,6,6]],cockpit:{z:.45,w:.5,l:.7},nose:{kind:"rotary",z:-2.05,r:.47,len:.5,openBottom:.32,prop:2.62,blades:2},wings:[{span:7.19,chord:1,y:1.2,z:-.85,dih:0,t:.12,tip:"round",tipR:.35,ail:[.68,.99],top:!0},{span:6.23,chord:1,y:.42,z:-.65,dih:0,t:.12,tip:"round",tipR:.35,root:0,mid:!0},{span:5.7,chord:1,y:-.38,z:-.5,dih:0,t:.12,tip:"round",tipR:.35,root:.36}],struts:{bays:[.78],kind:"I",cabane:"pair"},tail:{z:3.1,y:.05,span:2,chord:.85,shape:"tri",fin:"comma",elev:.5,finH:.8},gear:{y:-1.34,track:1.5,r:.33,z:-.85,axleWing:!0},gunPos:[[-.13,.46,-1.25],[.13,.46,-1.25]],gunType:"spandau",pilot:{z:.45,y:.38},livery:{top:"#4d5a30",streak:!0,under:"#7d9ab2",metal:"#9aa0a5",cowl:"#a8adb1",ply:"#8a6a44",marking:"de-pattee",rudder:"de-white",serial:"152/17"},history:["Fokker's triplane was a reply to the British Sopwith Triplane. Its three short, thick cantilever wings gave it a startling climb and the tightest turn on the front.","It was slow, and only 320 were built, but it became the most famous fighter of the war because of the men who flew it.",'Werner Voss fought seven S.E.5s alone in a triplane prototype on 23 September 1917 before he was shot down. Manfred von Richthofen, the "Red Baron", was killed in a red Dr.I over the Somme on 21 April 1918.',"Early triplanes suffered top-wing failures from poor workmanship, and the type was grounded for weeks in late 1917 while the wings were strengthened."]},d7:{id:"d7",name:"Fokker D.VII",short:"D.VII",variant:"D.VII",side:"central",nation:"de",maker:"Fokker, Albatros and OAW",year:1918,crew:1,built:"about 3,300",engine:{kind:"inline",name:"BMW IIIa six",hp:185,cyl:6},guns:'Two synchronised LMG 08/15 "Spandau"',mass:880,wingArea:20.5,vmax:200*_n,ceilingM:7e3,roll:2.6,pitch:1.5,yaw:.85,stallAoA:.32,clMax:1.4,torque:0,gunsCount:2,rof:8.5,bulletSpeed:780,ammo:500,hp:120,stats:{speed:4,turn:4,climb:5,guns:4,tough:4},fus:[[-2.15,.7,.84,.04,6,6],[-1.6,.78,.98,.04,6,6],[-.6,.8,1.02,.02,5,7],[.4,.74,.96,0,5,7],[1.5,.56,.78,.02,6,7],[2.7,.36,.54,.05,6,7],[3.9,.14,.3,.08,6,6],[4.4,.04,.14,.1,6,6]],cockpit:{z:.4,w:.5,l:.76},nose:{kind:"radiator",shape:"car",z:-2.2,w:.66,h:.82,prop:2.8,blades:2,exhaust:"right"},wings:[{span:8.9,chord:1.6,y:1,z:-1,dih:0,t:.11,tip:"round",tipR:.45,ail:[.68,.99],top:!0},{span:7,chord:1.4,y:-.5,z:-.6,dih:0,t:.11,tip:"round",tipR:.4,root:.38}],struts:{bays:[.72],kind:"N",cabane:"N"},tail:{z:3.6,y:.1,span:2.9,chord:1,shape:"round",fin:"d7",elev:.45,finH:.85},gear:{y:-1.4,track:1.6,r:.36,z:-1,axleWing:!0},gunPos:[[-.13,.5,-1.5],[.13,.5,-1.5]],gunType:"spandau",pilot:{z:.4,y:.42},livery:{top:"lozenge",under:"lozenge-light",metal:"#7d8a5a",cowl:"#6b7a4a",ply:"#8a6a44",marking:"de-balken",rudder:"de-white",serial:"D.4253/18",lozenge:!0},history:["The D.VII won the German fighter competition of January 1918 and was the best German fighter of the war. It held its height and kept control where other machines stalled and fell.","Average pilots could fight well in it. Allied airmen learned to respect the square nose and the N-shaped struts.",'The armistice of November 1918 ordered Germany to hand over its aircraft and named this one in particular: "especially all machines of the D.VII type".','Many were covered in printed "lozenge" fabric, a camouflage of four or five coloured polygons printed straight onto the linen.']},be2:{id:"be2",name:"Royal Aircraft Factory B.E.2c",short:"B.E.2c",variant:"B.E.2c",side:"allied",nation:"gb",maker:"Royal Aircraft Factory and contractors",year:1915,crew:2,built:"about 3,500 (all B.E.2s)",engine:{kind:"inline",name:"RAF 1a air-cooled V8",hp:90,cyl:8},guns:"One or two Lewis guns for the observer",mass:970,wingArea:33,vmax:116*_n,ceilingM:3e3,roll:1.1,pitch:.8,yaw:.5,stallAoA:.25,clMax:1.2,torque:0,gunsCount:0,rof:7,bulletSpeed:740,ammo:400,hp:120,twoSeater:!0,aiOnly:!0,stats:{speed:1,turn:1,climb:1,guns:1,tough:3},fus:[[-2.6,.74,.86,.06,4,5],[-2,.8,.95,.04,4,6],[-.8,.82,1,.02,4,6],[.4,.8,.96,0,4,6],[1.6,.62,.78,0,5,6],[3,.38,.54,.04,5,6],[4.3,.16,.3,.08,5,6],[4.9,.05,.14,.1,5,6]],cockpit:{z:.7,w:.52,l:.7},cockpit2:{z:-.7,w:.52,l:.7},nose:{kind:"airv8",z:-2.6,r:.36,prop:2.9,blades:4,exhaust:"stack"},wings:[{span:11.3,chord:1.67,y:1.15,z:-1.2,dih:.06,t:.055,tip:"rake",tipR:.8,ail:[.6,.99],top:!0},{span:10.6,chord:1.67,y:-.45,z:-.75,dih:.06,t:.055,tip:"rake",tipR:.8,root:.38,ail:[.6,.99]}],struts:{bays:[.38,.8],kind:"pair",cabane:"pair"},tail:{z:4.1,y:.12,span:3.6,chord:1.1,shape:"round",fin:"be2",elev:.45,finH:.9},gear:{y:-1.45,track:1.75,r:.38,z:-1.3},gunPos:[],gunType:"lewis",rearGun:{z:-.7,y:.65,arc:"top"},pilot:{z:.7,y:.38},observer:{z:-.7,y:.38},livery:{top:"#cbbf98",under:"#ddd3b4",metal:"#9aa0a6",cowl:"#9aa0a6",ply:"#8a6a44",marking:"gb",fuselageRoundel:!0,rudder:"gb",serial:"2693"},history:["The B.E.2c was designed to be stable, so that its crew could take photographs and draw maps without touching the controls. That same stability made it slow to dodge.","Against the Eindecker and later the Albatros it suffered badly, and it became the type the German pilots called easy prey.","The observer sat in front, surrounded by wires and struts, which made it hard to aim his Lewis gun.","It found a second career at night. On 2-3 September 1916 Lieutenant William Leefe Robinson brought down the airship SL 11 from a B.E.2c, the first enemy airship destroyed over Britain."]},gotha:{id:"gotha",name:"Gotha G.V",short:"Gotha",variant:"G.V",side:"central",nation:"de",maker:"Gothaer Waggonfabrik",year:1917,crew:3,built:"about 200",engine:{kind:"inline",name:"Two Mercedes D.IVa sixes (pushers)",hp:260,cyl:6,twin:!0},guns:"Two or three Parabellum MG 14 for nose and rear gunners",mass:3975,wingArea:89.5,vmax:140*_n,ceilingM:6500,roll:.6,pitch:.45,yaw:.3,stallAoA:.24,clMax:1.2,torque:0,gunsCount:0,rof:7,bulletSpeed:760,ammo:1e3,hp:420,twoSeater:!0,bomber:!0,aiOnly:!0,stats:{speed:1,turn:0,climb:1,guns:2,tough:5},fus:[[-6.2,.5,.6,0,2.2,3],[-5.6,1,1.15,0,3,4],[-4.2,1.15,1.35,0,4,5],[-2.2,1.15,1.35,0,4,6],[0,1.05,1.25,0,4,6],[2,.8,1,.05,4,6],[4,.52,.7,.1,4,6],[5.4,.22,.4,.15,4,6],[5.9,.08,.2,.18,4,6]],cockpit:{z:-3.6,w:.7,l:.9},cockpit2:{z:-5.3,w:.7,l:.7},cockpit3:{z:.3,w:.75,l:.9},nose:{kind:"none",z:-6.2},nacelles:{x:2.9,y:-.2,z:-1.4,len:3.2,r:.55,prop:3.1,blades:2,pusher:!0},wings:[{span:23.7,chord:2.5,y:1.75,z:-2.6,dih:0,t:.06,tip:"rake",tipR:1.4,ail:[.72,.99],top:!0},{span:21.8,chord:2.5,y:-.6,z:-2.3,dih:.03,t:.06,tip:"rake",tipR:1.4,root:.58}],struts:{bays:[.25,.5,.75],kind:"pair",cabane:"pair"},tail:{z:4.7,y:.25,span:6,chord:1.5,shape:"round",fin:"gotha",elev:.4,finH:1.5},gear:{y:-2.1,track:2.2,r:.55,z:-2.4,double:!0},gunPos:[],gunType:"parabellum",noseGun:{z:-5.3,y:.75},rearGun:{z:.3,y:.75,arc:"tunnel"},pilot:{z:-3.6,y:.5},observer:{z:-5.3,y:.5},gunner:{z:.3,y:.5},scale:1,livery:{top:"lozenge",under:"lozenge-light",metal:"#8a8f94",cowl:"#6a7050",ply:"#8a6a44",marking:"de-pattee",rudder:"de-white",serial:"G.906/16",lozenge:!0,night:!0},history:["The Gotha bombers took over the bombing of England from the Zeppelins in 1917. On 13 June 1917 a daylight raid by fourteen Gothas on London killed 162 people, the deadliest single raid on Britain of the war.","The public outcry led to the creation of the London Air Defence Area and, in 1918, to the Royal Air Force itself, the world's first independent air force.",'Its "Gotha tunnel" let the rear gunner fire down and back through the fuselage at fighters attacking from below.',"The raids moved to night-time after the defences grew, and more Gothas were lost to crashes on landing than to the fighters."]}},Kr=["camel","se5a","spad","nieuport","eindecker","albatros","dr1","d7"];var Nh={gb:"Royal Flying Corps / RAF",fr:"A\xE9ronautique Militaire",us:"U.S. Air Service",de:"Luftstreitkr\xE4fte"},hl={id:"leviathan",name:"The Leviathan",short:"Leviathan",history:["There was never anything like the Leviathan. It is a fantasy of this game: a sky fortress twice the length of the largest real Zeppelin, armoured in riveted steel plate, driven by four great steam engines and bristling with steam-driven gatling turrets.","Its armoured hull shrugs off rifle-calibre bullets. To bring it down you have to take it apart: the engine pods first, then the hangar that launches its fighters and the lightning mast, and last of all the armoured bridge.","The real airships that inspired it were the German Zeppelins, which bombed Britain from 1915. They flew high, climbed faster than early fighters by dropping water ballast, and could only be destroyed once fighters carried explosive and incendiary bullets that set the hydrogen alight.","The first airship brought down over Britain fell on 3 September 1916. The last, L 70, was shot down on 5 August 1918 with Peter Strasser, the chief of the naval airship service, on board."]};function jr(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new te,c=0;for(let h=0;h<s.length;++h){let d=s[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<s.length;++u){let f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Fh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let g=Fh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Fh(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new pe(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){let y=h.getComponent(u,g);o.setComponent(u+d,g,y)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function rn(s){let t=s*2654435761>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function me(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ge(s,{repeat:t=!1,srgb:e=!0,aniso:n=4}={}){let i=new Nr(s);return e&&(i.colorSpace=qe),i.anisotropy=n,t&&(i.wrapS=i.wrapT=Ts),i.needsUpdate=!0,i}function Qr(s,t,e,n,i){let r=i==="fr"?["#c8262d","#f1ede2","#21418a"]:i==="us"?["#c8262d","#21418a","#f1ede2"]:["#21418a","#f1ede2","#c8262d"],a=i==="us"?[1,.68,.36]:[1,.66,.33];for(let o=0;o<3;o++)s.fillStyle=r[o],s.beginPath(),s.arc(t,e,n*a[o],0,Math.PI*2),s.fill()}function Ns(s,t,e,n,i){if(s.save(),s.translate(t,e),i==="de-balken"){let r=n*.5,a=n*.12,o=n*.05;s.fillStyle="#f2efe6",s.fillRect(-r-o,-a-o,2*(r+o),2*(a+o)),s.fillRect(-a-o,-r-o,2*(a+o),2*(r+o)),s.fillStyle="#111",s.fillRect(-r,-a,2*r,2*a),s.fillRect(-a,-r,2*a,2*r)}else{i!=="de-nofield"&&(s.fillStyle="#f2efe6",s.fillRect(-n*.56,-n*.56,n*1.12,n*1.12)),s.fillStyle="#111";for(let r=0;r<4;r++)s.save(),s.rotate(r*Math.PI/2),s.beginPath(),s.moveTo(-n*.1,0),s.lineTo(-n*.13,-n*.38),s.quadraticCurveTo(0,-n*.33,n*.13,-n*.38),s.lineTo(n*.1,0),s.closePath(),s.fill(),s.beginPath(),s.moveTo(-n*.15,-n*.5),s.lineTo(n*.15,-n*.5),s.lineTo(n*.11,-n*.36),s.lineTo(-n*.11,-n*.36),s.fill(),s.restore();s.fillRect(-n*.1,-n*.1,n*.2,n*.2)}s.restore()}function dl(s,t,e,n,i){i==="gb"||i==="fr"||i==="us"?Qr(s,t,e,n,i):Ns(s,t,e,n*2,i)}function Oh(s,t,e,n,i="#f3e4b0",r="#1b1b22"){s.save(),s.translate(t,e),s.fillStyle=r,s.beginPath(),s.arc(0,0,n,0,Math.PI*2),s.fill(),s.strokeStyle=i,s.lineWidth=n*.1,s.beginPath(),s.arc(0,0,n*.86,0,Math.PI*2),s.stroke(),s.fillStyle=i;for(let a of[-1,1]){s.save(),s.scale(a,1);for(let o=0;o<4;o++)s.beginPath(),s.ellipse(n*(.42+o*.1),-n*(.05+o*.09),n*.3,n*.06,-.4-o*.15,0,Math.PI*2),s.fill();s.restore()}s.font=`900 ${n*1.2}px Georgia, serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("9",0,n*.08),s.restore()}var Jg=["#3d3858","#5b6b42","#2e3d5c","#a08452","#6d4c5a"],Kg=["#b99aa8","#a7b6c8","#c9b88f","#8fa0b8","#bfa1a0"],ul={};function jg(s){let t=s?"l":"d";if(ul[t])return ul[t];let e=256,n=me(e,e),i=n.getContext("2d"),r=rn(s?7:3),a=s?Kg:Jg,o=6,l=6,c=e/o,h=e/l,d=[];for(let g=0;g<=l;g++)for(let y=0;y<=o;y++)d.push([y*c+(y%o?(r()-.5)*c*.5:0),g*h+(g%l?(r()-.5)*h*.4:0)]);let u=(g,y)=>d[y%(l+1)*(o+1)+g%(o+1)],f=[];for(let g=0;g<l;g++)for(let y=0;y<o;y++){let p;do p=Math.floor(r()*a.length);while(y&&f[g*o+y-1]===p||g&&f[(g-1)*o+y]===p);f.push(p)}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let p=u(y,g),m=u(y+1,g),_=u(y+1,g+1),v=u(y,g+1);i.fillStyle=a[f[g*o+y]],i.beginPath(),i.moveTo(p[0],p[1]),i.lineTo((p[0]+m[0])/2,p[1]-h*.18),i.lineTo(m[0],m[1]),i.lineTo(_[0],_[1]),i.lineTo((_[0]+v[0])/2,_[1]+h*.18>e?_[1]:_[1]-h*.18+h*.36),i.lineTo(v[0],v[1]),i.closePath(),i.fill()}return ul[t]=n,n}function Qg(s,t,e,n,i=1){let r=s.createPattern(n,"repeat");s.save(),s.scale(i,i),s.fillStyle=r,s.fillRect(0,0,t/i,e/i),s.restore()}function Fs(s,t,e,n,i={}){let r=rn(i.seed||11);if(n==="lozenge"||n==="lozenge-light"?Qg(s,t,e,jg(n==="lozenge-light"),i.lozScale||.7):(s.fillStyle=n,s.fillRect(0,0,t,e)),i.camo){let o=[i.camo[0],i.camo[1],i.camo[2],i.camo[3]].filter(Boolean);for(let l=0;l<46;l++){s.fillStyle=o[l%o.length],s.beginPath();let c=r()*t,h=r()*e,d=(.08+r()*.12)*Math.max(t,e)*.35;for(let u=0;u<=12;u++){let f=u/12*Math.PI*2,g=d*(.6+r()*.5);s.lineTo(c+Math.cos(f)*g*1.6,h+Math.sin(f)*g*.8)}s.fill()}}if(i.streak){s.globalAlpha=.55;for(let o=0;o<260;o++){s.strokeStyle=r()<.5?"#3f4a26":"#56602e",s.lineWidth=2+r()*5;let l=r()*t*1.2-t*.1,c=r()*e,h=30+r()*60;s.beginPath(),s.moveTo(l,c),s.lineTo(l+h*.5,c+h*.85),s.stroke()}s.globalAlpha=1}let a=Math.round(t*e/90);for(let o=0;o<a;o++)s.fillStyle=r()<.5?"rgba(0,0,0,0.05)":"rgba(255,255,255,0.045)",s.fillRect(r()*t,r()*e,1+r()*3,1);for(let o=0;o<22;o++){let l=s.createRadialGradient(r()*t,r()*e,1,r()*t,r()*e,40+r()*90);l.addColorStop(0,`rgba(${r()<.5?"0,0,0":"255,250,230"},0.05)`),l.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=l,s.fillRect(0,0,t,e)}}function fl(s,t,e,n="#b4834a",i=3){let r=rn(i);s.fillStyle=n,s.fillRect(0,0,t,e);for(let o=0;o<160;o++){let l=r()*e;s.strokeStyle=`rgba(${r()<.5?"70,40,15":"230,180,110"},${.08+r()*.14})`,s.lineWidth=.5+r()*1.6,s.beginPath(),s.moveTo(0,l);for(let c=0;c<=t;c+=24)s.lineTo(c,l+Math.sin(c*.013+o)*3+(r()-.5)*1.5);s.stroke()}let a=s.createLinearGradient(0,0,t,0);a.addColorStop(0,"rgba(255,220,160,0.10)"),a.addColorStop(.5,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(255,220,160,0.08)"),s.fillStyle=a,s.fillRect(0,0,t,e)}function pl(s,t=2){let e=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,e,n).data,r=me(e,n),a=r.getContext("2d"),o=a.createImageData(e,n),l=o.data,c=(h,d)=>i[((d+n)%n*e+(h+e)%e)*4]/255;for(let h=0;h<n;h++)for(let d=0;d<e;d++){let u=(c(d+1,h)-c(d-1,h))*t,f=(c(d,h+1)-c(d,h-1))*t,g=Math.hypot(u,f,1),y=(h*e+d)*4;l[y]=(-u/g*.5+.5)*255,l[y+1]=(f/g*.5+.5)*255,l[y+2]=(1/g*.5+.5)*255,l[y+3]=255}return a.putImageData(o,0,0),r}function zh(s,t,e,{pinked:n=!0,spar:i=null}={}){let r=me(s,t),a=r.getContext("2d");a.fillStyle="rgb(150,150,150)",a.fillRect(0,0,s,t);for(let o=e/2;o<s+e;o+=e){let l=a.createLinearGradient(o-e/2,0,o+e/2,0);l.addColorStop(0,"rgb(205,205,205)"),l.addColorStop(.5,"rgb(118,118,118)"),l.addColorStop(1,"rgb(205,205,205)"),a.fillStyle=l,a.fillRect(o-e/2,0,e,t)}a.fillStyle="rgb(250,250,250)";for(let o=0;o<s+e;o+=e)if(a.fillRect(o-3,0,6,t),n)for(let l=0;l<t;l+=8)a.fillRect(o-5,l,2,3),a.fillRect(o+3,l+4,2,3);if(i)for(let o of i)a.fillStyle="rgb(225,225,225)",a.fillRect(0,o*t-2,s,4);return r}function ml(s,t,e,n,i="rgba(255,255,240,0.13)"){s.fillStyle=i;for(let a=0;a<t+n;a+=n)s.fillRect(a-3,0,6,e);s.fillStyle="rgba(0,0,0,0.06)";for(let a=n/2;a<t+n;a+=n)s.fillRect(a-n*.28,0,n*.56,e);let r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"rgba(0,0,0,0.10)"),r.addColorStop(.06,"rgba(0,0,0,0)"),r.addColorStop(.94,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,0.16)"),s.fillStyle=r,s.fillRect(0,0,t,e)}function Bh(){let s=me(64,512),t=s.getContext("2d"),e=["#8a5a2e","#c08a52","#6e4422","#b47c44","#9a6534","#cf9a5e"];for(let i=0;i<64;i++)t.fillStyle=e[Math.floor(i/6)%e.length],t.fillRect(i,0,1,512);for(let i=0;i<512;i+=3)t.fillStyle=`rgba(0,0,0,${.03+Math.random()*.05})`,t.fillRect(0,i,64,1);for(let i of[0,462]){let r=t.createLinearGradient(0,0,64,0);r.addColorStop(0,"#9b7a2a"),r.addColorStop(.5,"#f1d27a"),r.addColorStop(1,"#8c6c22"),t.fillStyle=r,t.fillRect(0,i,64,50),t.fillStyle="rgba(60,40,0,0.5)";for(let a=0;a<64;a+=8)t.fillRect(a,i===0?48:i,2,2)}let n=t.createLinearGradient(0,0,64,0);return n.addColorStop(0,"rgba(0,0,0,0.25)"),n.addColorStop(.3,"rgba(255,240,210,0.15)"),n.addColorStop(1,"rgba(0,0,0,0.3)"),t.fillStyle=n,t.fillRect(0,0,64,512),ge(s)}function Hh(){let t=me(256,256),e=t.getContext("2d"),n=e.createRadialGradient(256/2,256/2,256*.08,256/2,256/2,256/2);return n.addColorStop(0,"rgba(70,45,20,0.55)"),n.addColorStop(.55,"rgba(90,60,30,0.28)"),n.addColorStop(.86,"rgba(110,80,40,0.22)"),n.addColorStop(.9,"rgba(240,210,120,0.35)"),n.addColorStop(.97,"rgba(240,210,120,0.18)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.beginPath(),e.arc(256/2,256/2,256/2,0,Math.PI*2),e.fill(),ge(t)}function gl(s="#a8adb2",t=!1,e=5){let i=me(256,256),r=i.getContext("2d"),a=rn(e);if(r.fillStyle=s,r.fillRect(0,0,256,256),t)for(let o=0;o<256;o+=14)for(let l=o/14%2*7;l<256;l+=14){let c=r.createRadialGradient(l,o,0,l,o,9);c.addColorStop(0,"rgba(255,255,255,0.35)"),c.addColorStop(.7,"rgba(255,255,255,0.05)"),c.addColorStop(1,"rgba(0,0,0,0.12)"),r.fillStyle=c,r.beginPath(),r.arc(l,o,9,0,Math.PI*2),r.fill()}for(let o=0;o<900;o++)r.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},0.06)`,r.fillRect(a()*256,a()*256,1+a()*8,1);for(let o=0;o<18;o++){r.strokeStyle=`rgba(40,30,10,${.08+a()*.12})`,r.lineWidth=1+a()*4;let l=a()*256;r.beginPath(),r.moveTo(l,256*.4+a()*256*.6),r.lineTo(l+(a()-.5)*10,256),r.stroke()}return ge(i,{repeat:!0})}function Vh(){let t=me(128,128),e=t.getContext("2d");e.fillStyle="#2a2b2c",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=4)e.fillStyle="#6d7072",e.fillRect(n,0,2,128);for(let n=0;n<128;n+=3)e.fillStyle="rgba(0,0,0,0.35)",e.fillRect(0,n,128,1);return ge(t,{repeat:!0})}function Gh(){let s=me(64,256),t=s.getContext("2d");t.fillStyle="#2c2d2f",t.fillRect(0,0,64,256);for(let n=10;n<246;n+=16)for(let i=4;i<64;i+=16)t.fillStyle="#0b0b0c",t.beginPath(),t.ellipse(i+4,n,4,6,0,0,Math.PI*2),t.fill();let e=t.createLinearGradient(0,0,64,0);return e.addColorStop(0,"rgba(255,255,255,0.0)"),e.addColorStop(.35,"rgba(255,255,255,0.18)"),e.addColorStop(.6,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,64,256),ge(s,{repeat:!0})}function Wh(s="rgba(255,255,255,1)",t="rgba(255,255,255,0)",e=64){let n=me(e,e),i=n.getContext("2d"),r=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return r.addColorStop(0,s),r.addColorStop(1,t),i.fillStyle=r,i.fillRect(0,0,e,e),ge(n)}function Xh(){let t=me(128,128),e=t.getContext("2d"),n=rn(21);for(let i=0;i<26;i++){let r=64+(n()-.5)*128*.45,a=128/2+(n()-.5)*128*.45,o=128*(.14+n()*.2),l=e.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(255,255,255,0.35)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)}return ge(t)}function qh(){let t=me(256,256),e=t.getContext("2d"),n=rn(77);for(let a=0;a<70;a++){let o=n()*Math.PI*2,l=n()*256*.26,c=256/2+Math.cos(o)*l,h=256/2+Math.sin(o)*l*.8,d=256*(.08+n()*.16),u=e.createRadialGradient(c,h,0,c,h,d);u.addColorStop(0,"rgba(255,255,255,0.32)"),u.addColorStop(.6,"rgba(255,255,255,0.15)"),u.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=u,e.fillRect(0,0,256,256)}let i=e.getImageData(0,0,256,256),r=i.data;for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=Math.hypot(o-128,a-128)/128,c=(a*256+o)*4;r[c+3]=r[c+3]*Math.max(0,Math.min(1,(1-l)*2.2)),r[c]=r[c+1]=r[c+2]=255}return e.putImageData(i,0,0),ge(t)}function Yh(){let t=me(512,512),e=t.getContext("2d"),n=rn(91);e.clearRect(0,0,512,512);for(let i=0;i<260;i++){let r=n()*512,a=n()*512,o=10+n()*46;for(let[l,c]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]]){let h=e.createRadialGradient(r+l,a+c,0,r+l,a+c,o);h.addColorStop(0,"rgba(255,255,255,0.5)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.fillRect(r+l-o,a+c-o,o*2,o*2)}}return ge(t,{repeat:!0,aniso:8})}function $h(s){let e=me(1024,1024),n=e.getContext("2d"),i=rn(5);if(n.fillStyle="#6f7c58",n.fillRect(0,0,1024,1024),s)return ge(e,{repeat:!0,aniso:8});let r=["#7d8a5a","#8e9460","#a39a62","#5f6e46","#99a070","#b7a874","#6b7a4c","#86865a"];for(let l=0;l<520;l++){let c=30+i()*90,h=20+i()*70,d=i()*1024,u=i()*1024,f=(i()-.5)*.6;if(n.save(),n.translate(d,u),n.rotate(f),n.fillStyle=r[Math.floor(i()*r.length)],n.fillRect(-c/2,-h/2,c,h),i()<.4){n.strokeStyle="rgba(0,0,0,0.08)",n.lineWidth=1;for(let g=-c/2;g<c/2;g+=4)n.beginPath(),n.moveTo(g,-h/2),n.lineTo(g,h/2),n.stroke()}n.restore()}for(let l=0;l<40;l++){n.fillStyle="rgba(40,58,30,0.75)",n.beginPath();let c=i()*1024,h=i()*1024;for(let d=0;d<14;d++){let u=d/14*Math.PI*2,f=18+i()*30;n.lineTo(c+Math.cos(u)*f,h+Math.sin(u)*f)}n.fill()}n.strokeStyle="rgba(205,195,165,0.7)",n.lineWidth=2;for(let l=0;l<9;l++){n.beginPath();let c=i()*1024,h=0;for(n.moveTo(c,h);h<1024;)c+=(i()-.5)*60,h+=40,n.lineTo(c,h);n.stroke()}n.strokeStyle="rgba(90,110,130,0.8)",n.lineWidth=4,n.beginPath();let a=0,o=i()*1024;for(n.moveTo(a,o);a<1024;)a+=30,o+=(i()-.5)*50,n.lineTo(a,o);n.stroke();for(let l=0;l<26;l++){let c=i()*1024,h=i()*1024;for(let d=0;d<12;d++)n.fillStyle=i()<.5?"#a2735a":"#8e8576",n.fillRect(c+(i()-.5)*30,h+(i()-.5)*30,4,4)}return ge(e,{repeat:!0,aniso:8})}var Ot=(s,t,e)=>new C(s,t,e),ty=Ot(0,1,0),Zh=new Map,ea=null;function ey(){if(ea)return ea;let s=t=>new Fe(Object.assign({roughness:.6,metalness:0,side:_e},t));return ea={wood:s({color:8016434,roughness:.55}),strutPaint:null,dark:s({color:1842206,roughness:.5,metalness:.4}),gun:s({map:Gh(),color:16777215,roughness:.45,metalness:.6}),steel:s({color:5922144,roughness:.35,metalness:.8}),brass:s({color:13214794,roughness:.3,metalness:.9}),leather:s({color:5124638,roughness:.7}),coat:s({color:5916210,roughness:.9}),skin:s({color:14264456,roughness:.8}),scarf:s({color:15921126,roughness:.9}),tire:s({color:2368548,roughness:.85}),glass:new Ne({color:15266552,transparent:!0,opacity:.1,side:_e,depthWrite:!1}),prop:s({map:Bh(),roughness:.35}),disc:new Ne({map:Hh(),transparent:!0,depthWrite:!1,side:_e,opacity:.9}),radiator:s({map:Vh(),roughness:.5,metalness:.5}),wire:new Dn({color:2763306,transparent:!0,opacity:.85}),cylinder:s({color:6974574,roughness:.4,metalness:.7})},ea}function ny(s,t,e,n,i){let r=i*i,a=r*i;return .5*(2*t+(-s+e)*i+(2*s-5*t+4*e-n)*r+(-s+3*t-3*e+n)*a)}function ri(s,t){if(t<=s[0][0])return s[0];let e=s.length;if(t>=s[e-1][0])return s[e-1];let n=0;for(;n<e-2&&s[n+1][0]<t;)n++;let i=(t-s[n][0])/(s[n+1][0]-s[n][0]),r=s[Math.max(0,n-1)],a=s[n],o=s[n+1],l=s[Math.min(e-1,n+2)],c=[t];for(let h=1;h<6;h++)c.push(h>=4?a[h]+(o[h]-a[h])*i:ny(r[h],a[h],o[h],l[h],i));return c}var Jh=(s,t)=>Math.sign(s)*Math.pow(Math.abs(s),2/t);function ia(s,t){let e=Jh(Math.sin(t),Math.cos(t)>0?s[4]:s[5])*s[1]/2,n=s[3]+Jh(Math.cos(t),Math.cos(t)>0?s[4]:s[5])*s[2]/2;return[e,n]}function Ge(s,t){let e=ri(s.fus,t);return e[3]+e[2]/2}function ei(s,t){let e=ri(s.fus,t);return e[3]-e[2]/2}function ni(s,t){return ri(s.fus,t)[1]/2}function na(s){let t=0,e=ia(s,0);for(let n=1;n<=32;n++){let i=ia(s,n/32*Math.PI*2);t+=Math.hypot(i[0]-e[0],i[1]-e[1]),e=i}return t}function iy(s){let t=s.fus,e=t[0][0],n=t[t.length-1][0],i=44,r=28,a=[],o=[],l=[];for(let h=0;h<=i;h++){let d=e+(n-e)*h/i,u=ri(t,d),f=[],g=0,y=[0];for(let p=0;p<=r;p++){let m=p/r*Math.PI*2,_=ia(u,m);if(p){let w=0,T=f[p-1];for(let b=1;b<=8;b++){let E=ia(u,(p-1+b/8)/r*Math.PI*2);w+=Math.hypot(E[0]-T[0],E[1]-T[1]),T=E}g+=w,y.push(g)}f.push(_)}for(let p=0;p<=r;p++)a.push(f[p][0],f[p][1],d),o.push(y[p]/g,1-h/i)}for(let h=0;h<i;h++)for(let d=0;d<r;d++){let u=h*(r+1)+d,f=u+r+1;l.push(u,f,u+1,f,f+1,u+1)}let c=new te;return c.setAttribute("position",new Vt(a,3)),c.setAttribute("uv",new Vt(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function sy(s,t){let e=s.span/2,n=e-Math.abs(t),i=s.tipR||.4,r=s.chord,a=0;if(n<i){let o=(i-n)/i,l=s.tip==="square"?Math.sqrt(Math.max(9e-4,1-Math.pow(o,4))):Math.sqrt(Math.max(9e-4,1-o*o));r=Math.max(.03,s.chord*l),a=(s.chord-r)*(s.tip==="rake"?.88:.5)}return{le:s.z+a,ce:r,y:s.y+Math.abs(t)*Math.tan(s.dih||0)}}function ry(s,t){let e=s.t,n=e>.09?.03:.045,i=.35,r=5*e*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t*t*t-.1036*t*t*t*t);return[t<i?n/(i*i)*(2*i*t-t*t):n/((1-i)*(1-i))*(1-2*i+2*i*t-t*t),r]}function ue(s,t,e,n){let i=sy(s,t),[r,a]=ry(s,e);return Ot(t,i.y+(r+(n?a:-a))*i.ce,i.le+e*i.ce)}function ay(s,t,e,n,i){let r=s.span/2,a=[],o=Math.max(3,Math.ceil(Math.abs(e-t)/.22));for(let b=0;b<=o;b++){let E=b/o;a.push(t+(e-t)*E)}let l=s.tipR||.4,c=Math.sign(e||t)*r;if(Math.abs(Math.abs(e)-r)<1e-6||Math.abs(Math.abs(t)-r)<1e-6)for(let b=1;b<8;b++){let E=l*(1-Math.cos(b/8*Math.PI/2)),I=c-Math.sign(c)*E;(I-t)*(I-e)<0&&a.push(I)}a.sort((b,E)=>b-E);let h=12,d=[];for(let b=0;b<=h;b++)d.push(n+(i-n)*(.5-.5*Math.cos(b/h*Math.PI)));let u={pos:[],uv:[],idx:[]},f={pos:[],uv:[],idx:[]},g=b=>(b+r)/(2*r);for(let b of a)for(let E of d){let I=ue(s,b,E,!0),z=ue(s,b,E,!1);u.pos.push(I.x,I.y,I.z),u.uv.push(g(b),1-E),f.pos.push(z.x,z.y,z.z),f.uv.push(g(b),1-E)}let y=a.length,p=d.length;for(let b=0;b<y-1;b++)for(let E=0;E<p-1;E++){let I=b*p+E,z=I+p;u.idx.push(I,I+1,z,z,I+1,z+1),f.idx.push(I,z,I+1,z,z+1,I+1)}let m=f.pos.length/3,_=(b,E,I)=>(f.pos.push(b[0],b[1],b[2]),f.uv.push(E,I),f.pos.length/3-1),v=(b,E)=>[b.pos[E*3],b.pos[E*3+1],b.pos[E*3+2]],w=b=>{for(let E=0;E<y-1;E++){let I=_(v(u,E*p+b),g(a[E]),1-d[b]),z=_(v(f,E*p+b),g(a[E]),1-d[b]),S=_(v(u,(E+1)*p+b),g(a[E+1]),1-d[b]),R=_(v(f,(E+1)*p+b),g(a[E+1]),1-d[b]);f.idx.push(I,z,S,z,R,S)}};n>.001&&w(0),i<.999&&w(p-1);for(let b of[0,y-1]){let E=[];for(let R=0;R<p;R++)E.push(v(u,b*p+R));for(let R=p-1;R>=0;R--)E.push(v(f,b*p+R));let I=E.reduce((R,K)=>[R[0]+K[0]/E.length,R[1]+K[1]/E.length,R[2]+K[2]/E.length],[0,0,0]),z=_(I,g(a[b]),.5),S=f.pos.length/3;E.forEach(R=>_(R,g(a[b]),.5));for(let R=0;R<E.length;R++)f.idx.push(z,S+R,S+(R+1)%E.length)}let T=b=>{let E=new te;return E.setAttribute("position",new Vt(b.pos,3)),E.setAttribute("uv",new Vt(b.uv,2)),E.setIndex(b.idx),E.computeVertexNormals(),E};return{upper:T(u),lower:T(f)}}function eu(s,t,e){let n=e.clone().sub(t),i=n.length(),r=new Kt().compose(t.clone().add(e).multiplyScalar(.5),new ve().setFromUnitVectors(ty,n.normalize()),Ot(1,i,1));return s.applyMatrix4(r)}function ii(s,t,e=.1,n=.035){let i=new Qt(1,1,1,10,1);return i.scale(n/2,1,e/2),eu(i,s,t)}function fn(s,t,e=.012,n=6){return eu(new Qt(e,e,1,n,1),s,t)}function si(s,t,e,n,i=0,r=0,a=0,o=null){let l=new Kt().compose(Ot(t,e,n),new ve().setFromEuler(new Pe(i,r,a)),o||Ot(1,1,1));return s.applyMatrix4(l)}function ls(s,t,e,n){let i=s.attributes.position,r=[];for(let a=0;a<i.count;a++){let o=[i.getX(a),i.getY(a),i.getZ(a)];r.push((o[t]-n.u0)/(n.u1-n.u0),(o[e]-n.v0)/(n.v1-n.v0))}return s.setAttribute("uv",new Vt(r,2)),s}function Kh(s,t){let e=new _i;s.forEach((i,r)=>r?e.lineTo(i[0],i[1]):e.moveTo(i[0],i[1]));let n=new ss(e,{depth:t,bevelEnabled:!0,bevelThickness:t*.6,bevelSize:t*.6,bevelSegments:2,curveSegments:8});return n.translate(0,0,-t/2),n}function Qe(s,t,e,n,i,r,a=10){let o=[];for(let l=0;l<=a;l++){let c=i+(r-i)*l/a;o.push([s+Math.cos(c)*e,t+Math.sin(c)*n])}return o}function oy(s,t,e){let n=t*e;switch(s){case"comma":return{fin:null,rudder:[[0,-n*.25],[0,n*.55],...Qe(.22*e,n*.5,.25*e,n*.38,Math.PI*.9,0,6).slice(1),[.5*e,n*.2],...Qe(.3*e,-n*.05,.25*e,n*.3,.1,-Math.PI*.8,6)]};case"eindecker":return{fin:null,rudder:[[0,-n*.3],[0,n*.6],...Qe(.3*e,n*.35,.35*e,n*.35,Math.PI*.85,-Math.PI*.55,12)]};case"albatros":return{fin:[[0,0],[0,n*.62],[-.25*e,n*.58],[-.6*e,n*.3],[-.85*e,.05]],rudder:[[0,-n*.3],[0,n*.62],...Qe(.15*e,n*.45,.25*e,n*.25,Math.PI*.7,-.1,6),[.42*e,-n*.05],[.35*e,-n*.25]]};case"d7":return{fin:[[0,0],[0,n*.62],[-.65*e,.04]],rudder:[[0,-n*.15],[0,n*.68],[.18*e,n*.7],[.4*e,n*.45],[.42*e,0],[.3*e,-n*.15]]};case"gotha":return{fin:[[0,0],[0,n*.7],[-.4*e,n*.65],[-1*e,.05]],rudder:[[0,-n*.1],[0,n*.72],...Qe(.2*e,n*.42,.45*e,n*.32,Math.PI*.75,-.4,8),[.3*e,-n*.1]]};default:{let i=s==="camel"?.55:s==="se5"?.75:s==="be2"?.6:.7;return{fin:[[0,0],[0,n*.6],...Qe(-.02*e,n*.05,i*e,n*.55,Math.PI*.5,Math.PI*.98,6).slice(1),[-i*e,.02]],rudder:[[0,-n*.25],[0,n*.62],...Qe(.02*e,n*.18,.42*e,n*.44,Math.PI*.5,-Math.PI*.45,10)]}}}}function ly(s,t,e,n){let i=e*Math.min(.95,n),r=e-i;return s==="morane"?{stab:null,elev:[[0,-e*.1],...Qe(t*.55,0,t*.45,e*.55,Math.PI*.95,0,8),...Qe(t*.6,.2*e,t*.4,e*.45,0,-Math.PI*.6,6).slice(1),[0,e*.45]]}:s==="tri"?{stab:[[0,-r-.05],[t*.92,-.02],[.02,0]],elev:[[.02,0],[t,0],[t*.9,i*.7],[t*.5,i],[.05,i*.95]]}:s==="albatros"?{stab:[[0,-r],...Qe(t*.15,-r*.2,t*.85,r*.8,Math.PI*1.5,Math.PI*2,8),[t*.98,0],[0,0]],elev:[[.05,0],[t,0],...Qe(t*.62,.02,t*.38,i,0,Math.PI*.5,6),[.05,i]]}:{stab:[[0,-r],...Qe(0,-r*.05,t*.95,r*.95,Math.PI*1.5,Math.PI*2,9),[t*.95,0],[0,0]],elev:[[.05,0],[t*.95,0],...Qe(t*.6,0,t*.35,i,0,Math.PI*.5,6),[.05,i]]}}var yl=new Map,cs=new Map;function jh(s,t,e,n,i){let r=[s.id,i,e,n.top,n.under,n.camo,n.streak,n.marking,n.silver,n.top2].join("|");if(yl.has(r))return yl.get(r);let a=1024,o=256,l=me(a,o),c=l.getContext("2d"),h=e?n.top:n.under,d={seed:31+i*7+(e?0:3)};e&&n.camo&&(d.camo=[n.top2,n.top3,n.top4,n.top].filter(Boolean)),e&&n.streak&&(d.streak=!0),Fs(c,a,o,h,d);let u=Math.max(10,a/(t.span/.3));if(ml(c,a,o,u,e&&!n.silver?"rgba(255,255,230,0.07)":"rgba(255,255,240,0.16)"),e&&t.radiator){c.fillStyle="#2a2b2d",c.fillRect(a*.46,o*.12,a*.08,o*.4),c.fillStyle="rgba(255,255,255,0.1)";for(let m=0;m<12;m++)c.fillRect(a*.46+m*a*.0067,o*.12,1,o*.4)}if(e&&t.cut){let m=a*(.55/t.span);c.fillStyle="#2d2a24",c.beginPath(),c.ellipse(a/2,o,m,o*t.cut,0,Math.PI,0),c.fill()}if(e&&t.top||!e&&(t.lowest||t.mono)){let m=a/t.span,_=o/t.chord,v=Math.min(t.chord*.42,.8);for(let w of[-1,1]){let T=a/2+w*(t.span/2-Math.max(.9,t.span*.17))*m;c.save(),c.translate(T,o*.52),c.scale(m,_),n.marking.startsWith("de")?Ns(c,0,0,v*1.7,n.marking==="de-balken"?"de-balken":(n.lozenge||n.streak,"de-pattee")):Qr(c,0,0,v,n.marking),c.restore()}}!e&&t.lowest&&n.number&&s.side;let g=ge(l),y=s.id+"|"+i;cs.has(y)||cs.set(y,ge(pl(zh(512,128,u/2,{spar:[.25,.65]}),1.6),{srgb:!1}));let p={map:g,normal:cs.get(y)};return yl.set(r,p),p}function cy(s,t){let i=me(1024,512),r=i.getContext("2d"),a=s.fus,o=a[0][0],l=a[a.length-1][0],c=l-o,h=T=>(T-o)/c*512;if(t.plywood)fl(r,1024,512,t.ply);else{if(Fs(r,1024,512,t.top,{seed:9,camo:t.camo?[t.top2,t.top3,t.top4,t.top].filter(Boolean):null,streak:t.streak,lozScale:.55}),!t.lozenge){let T=r.createLinearGradient(0,0,1024,0),b=t.under;T.addColorStop(0,"rgba(0,0,0,0)"),T.addColorStop(.36,"rgba(0,0,0,0)"),T.addColorStop(.4,b),T.addColorStop(.6,b),T.addColorStop(.64,"rgba(0,0,0,0)"),T.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=T,r.fillRect(0,0,1024,512)}r.strokeStyle="rgba(0,0,0,0.08)",r.lineWidth=3;for(let T of[.12,.38,.62,.88])r.beginPath(),r.moveTo(T*1024,0),r.lineTo(T*1024,512),r.stroke();r.fillStyle="rgba(255,255,240,0.05)";for(let T=Math.ceil(o);T<l;T+=.5)r.fillRect(0,h(T)-2,1024,4)}let d=s.cockpit.z-(s.engine.kind==="rotary"?1.1:1.2);if(!t.plywood){r.fillStyle=t.cowl||t.metal,r.fillRect(0,0,1024,h(d)),r.strokeStyle="rgba(0,0,0,0.25)",r.lineWidth=2;for(let T=0;T<1024;T+=1024/8)r.beginPath(),r.moveTo(T,0),r.lineTo(T,h(d)),r.stroke();r.fillStyle="rgba(0,0,0,0.35)";for(let T=4;T<1024;T+=18)r.fillRect(T,h(d)-4,3,3);for(let T=0;T<6;T++)r.fillStyle="rgba(40,30,10,0.18)",r.fillRect(1024*(.18+T*.12),0,6,h(d)*(.6+Math.random()*.4))}let u=[s.cockpit,s.cockpit2,s.cockpit3].filter(Boolean);for(let T of u){let b=ri(a,T.z),E=na(b),I=1024/E,z=512/c;for(let S of[0,1024])r.save(),r.translate(S,h(T.z)),r.scale(I,z),r.fillStyle="#16120e",r.beginPath(),r.ellipse(0,0,T.w/2,T.l/2,0,0,Math.PI*2),r.fill(),r.restore()}if(t.noseColor&&(r.fillStyle=t.noseColor,r.fillRect(0,0,1024,h(d+.3))),t.tailColor&&(r.fillStyle=t.tailColor,r.fillRect(0,h(l-c*.32),1024,512)),t.bands)for(let T=0;T<3;T++)r.fillStyle=t.bands[T%t.bands.length],r.fillRect(0,h(l-c*.5+T*.25),1024,h(o+.13));let f=o+c*.66,g=ri(a,f),y=na(g),p=1024/y,m=512/c,_=Math.min(.32,g[2]*.36);for(let T of[1,-1]){let b=T>0?.25:.75;(t.fuselageRoundel||t.marking.startsWith("de"))&&(r.save(),r.translate(b*1024,h(f)),r.scale(p,m),t.marking.startsWith("de")?Ns(r,0,0,_*2,t.marking):Qr(r,0,0,_,t.marking),r.restore());let E=s.cockpit.z-.85;if(t.number){let I=ri(a,E),z=1024/na(I),S=I[2]*.32;r.save(),r.translate(b*1024,h(E+(t.player?.1:0))),r.scale(z,m),r.rotate(T>0?-Math.PI/2:Math.PI/2),t.player?Oh(r,0,0,S*1.2,t.badgeColor||"#f3e4b0",t.badgeInk||"#1b1b22"):(r.font=`900 ${S*2}px Georgia, serif`,r.textAlign="center",r.textBaseline="middle",r.lineWidth=S*.18,r.strokeStyle=t.numberStroke||"#111",r.strokeText(t.number,0,0),r.fillStyle=t.numberColor||"#f2efe6",r.fillText(t.number,0,0)),r.restore()}if(t.serial){let I=l-c*.12,z=ri(a,I);r.save(),r.translate((T>0?.25:.75)*1024,h(I)),r.scale(1024/na(z),m),r.rotate(T>0?-Math.PI/2:Math.PI/2),r.font="700 0.09px Georgia, serif",r.textAlign="center",r.fillStyle=t.marking.startsWith("de")?"#111":"#f2efe6",r.fillText(t.serial,0,0),r.restore()}}let v=ge(i),w="fus|"+s.id+"|"+!!t.plywood;if(!cs.has(w)){let T=me(512,256),b=T.getContext("2d");if(b.fillStyle="#888",b.fillRect(0,0,512,256),!t.plywood){b.fillStyle="#aaa";for(let E of[.12,.38,.62,.88])b.fillRect(E*512-3,0,6,256);b.fillStyle="#9a9a9a";for(let E=Math.ceil(o);E<l;E+=.5)b.fillRect(0,(E-o)/c*256-1,512,2)}cs.set(w,ge(pl(T,1.2),{srgb:!1}))}return{map:v,normal:cs.get(w)}}function Qh(s,t,e){let i=me(256,256),r=i.getContext("2d");if(e){t.plywood?fl(r,256,256,t.ply,9):Fs(r,256,256,t.top,{seed:4,streak:t.streak,camo:t.camo?[t.top2,t.top3,t.top4,t.top].filter(Boolean):null}),t.tailColor&&(r.fillStyle=t.tailColor,r.fillRect(0,0,256,256));let a=t._hingeU||.5;if(t.rudder==="gb"||t.rudder==="fr"||t.rudder==="us"){let o=t.rudder==="us"?["#21418a","#f1ede2","#c8262d"]:["#21418a","#f1ede2","#c8262d"],l=(1-a)/3;o.forEach((c,h)=>{r.fillStyle=c,r.fillRect((a+h*l)*256,0,l*256+1,256)})}else if(t.rudder==="de-white"||t.rudder==="de"){t.rudder==="de-white"&&(r.fillStyle="#f2efe6",r.fillRect(a*256,0,(1-a)*256,256));let o=t._crossU!=null?t._crossU:a+(1-a)*.45;r.save(),r.translate(o*256,256*(1-(t._crossV||.55))),r.scale(1,t._aspect||1),Ns(r,0,0,256*(t._crossS||.42),t.marking==="de-balken"?"de-balken":t.rudder==="de-white"?"de-nofield":"de-pattee"),r.restore()}}else t.plywood||t.top.startsWith("#"),Fs(r,256,256,t.top,{seed:6,streak:t.streak,camo:t.camo?[t.top2,t.top3].filter(Boolean):null}),t.tailColor&&(r.fillStyle=t.tailColor,r.fillRect(0,0,256,256)),ml(r,256,256,22,"rgba(255,255,240,0.1)");return ge(i)}function Os(s,t={}){let e=Object.assign({},s.livery,t),n=ey(),i=L=>new Fe(Object.assign({roughness:.82,metalness:0,side:_e},L)),r=s.id+JSON.stringify(t),a=Zh.get(r);if(!a){a={mats:{}};let L=cy(s,e);a.mats.fus=i({map:L.map,normalMap:L.normal,normalScale:new rt(.6,.6),roughness:e.plywood?.45:.8}),s.wings.forEach((M,x)=>{let D=x===s.wings.length-1,U=Object.assign({},M,{lowest:D}),F=jh(s,U,!0,e,x),B=jh(s,U,!1,e,x);a.mats["wu"+x]=i({map:F.map,normalMap:F.normal,normalScale:new rt(.55,.55),roughness:e.silver?.55:.8,metalness:e.silver?.15:0}),a.mats["wl"+x]=i({map:B.map,normalMap:B.normal,normalScale:new rt(.55,.55),roughness:e.silver?.55:.8,metalness:e.silver?.15:0})}),a.mats.metal=i({map:gl(e.cowl||e.metal,s.id==="nieuport"||s.id==="eindecker",s.id.length),roughness:.32,metalness:.75}),a.mats.paint=i({color:new Lt(e.lozenge?"#5a5f48":e.top.startsWith("#")?e.top:"#5a5a40"),roughness:.7}),a.mats.strut=e.plywood||e.lozenge?i({color:new Lt(e.lozenge?"#4a5038":"#8a6038"),roughness:.55}):n.wood,a.mats.wheel=i({color:new Lt(e.wheel||(s.side==="allied"?"#cfc6a6":"#6a6f58")),roughness:.75}),a.mats.cowl=i({map:gl(e.cowlPaint||e.cowl||e.metal,s.id==="nieuport"||s.id==="eindecker",3),roughness:e.cowlPaint?.6:.28,metalness:e.cowlPaint?.2:.8}),a.tails={},Zh.set(r,a)}let o=a.mats,l={},c=(L,M)=>{(l[L]=l[L]||[]).push(M)},h=[],d=new Yt;d.name=s.id;let u={ailerons:[],spin:[],guns:[],muzzles:[],exhausts:[],hit:[],crew:[],detail:[]};c("fus",iy(s));let f=s.fus,g=f[0][0];s.wings.forEach((L,M)=>{let x=L.span/2,D=L.ail,U=L.root||0,F=.74,B=[];if(L.top&&!U)if(D){let at=D[0]*x;B.push([-x,-at,0,F],[-x,-at,F,1,"L"],[-at,at,0,1],[at,x,0,F],[at,x,F,1,"R"])}else B.push([-x,x,0,1]);else for(let at of[-1,1]){let Mt=Math.max(U,1e-4);if(D){let et=Math.max(Mt+.1,D[0]*x);B.push([at*Mt,at*et,0,1],[at*et,at*x,0,F],[at*et,at*x,F,1,at<0?"L":"R"])}else B.push([at*Mt,at*x,0,1])}for(let[at,Mt,et,lt,At]of B){let it=Math.min(at,Mt),ee=Math.max(at,Mt),kt=ay(L,it,ee,et,lt);if(At){let It=ue(L,it,et,!0).add(ue(L,it,et,!1)).multiplyScalar(.5),Rt=ue(L,ee,et,!0).add(ue(L,ee,et,!1)).multiplyScalar(.5),wt=It.clone().add(Rt).multiplyScalar(.5),$t=Rt.clone().sub(It).normalize();kt.upper.translate(-wt.x,-wt.y,-wt.z),kt.lower.translate(-wt.x,-wt.y,-wt.z);let Ft=new Yt;Ft.position.copy(wt),Ft.add(new ct(kt.upper,o["wu"+M]),new ct(kt.lower,o["wl"+M])),d.add(Ft),u.ailerons.push({obj:Ft,axis:$t,side:At==="L"?-1:1,warp:!1})}else c("wu"+M,kt.upper),c("wl"+M,kt.lower)}if(L.radiator){let at=new oe(.26,.05,.5);c("radiator",si(at,0,L.y+.02,L.z+.45))}});let y=s.wings[0],p=s.wings[s.wings.length-1],m=s.struts;if(m.kind!=="pylon"){for(let M of[-1,1])for(let x of m.bays||[]){let D=M*x*y.span/2,U=M*Math.min(x*y.span/2,p.span/2-.25),F=at=>ue(y,D,at,!1),B=at=>ue(p,U,at,!0);if(m.kind==="pair"||m.kind==="N"){c("strut",ii(F(.12),B(.12),.1,.035)),c("strut",ii(F(.7),B(.7),.1,.035)),m.kind==="N"&&c("strut",ii(F(.12),B(.7),.08,.03));let et=M*Math.max(.42,p.root||.35);if(h.push(ue(p,et,.15,!0),F(.16),ue(p,et,.6,!0),F(.66),ue(y,M*.42,.15,!1),B(.16)),m.mid){let lt=M*m.mid*y.span/2;h.push(ue(y,lt,.15,!1),ue(p,lt,.15,!0))}}else if(m.kind==="V"){let at=B(.42);c("strut",ii(F(.1),at,.09,.035)),c("strut",ii(F(.72),at,.09,.035));let Mt=M*Math.max(.42,p.root||.35);h.push(ue(p,Mt,.3,!0),F(.14),ue(y,M*.42,.2,!1),at)}else if(m.kind==="I"){let at=F(.42),Mt=B(.42);c("strut",ii(at,Mt,.34,.045))}}let L=[y.z+.15,y.z+y.chord*.7];for(let M of[-1,1]){let x=L.map(U=>Ot(M*ni(s,U)*.7,Ge(s,U)-.05,U)),D=L.map(U=>ue(y,M*.35,(U-y.z)/y.chord,!1));(s.wings.length===3||y.y-Ge(s,L[0])>.15)&&(c("strut",fn(x[0],D[0],.022)),c("strut",fn(x[1],D[1],.022)),m.cabane==="N"&&c("strut",fn(x[0],D[1],.02)),h.push(x[0],ue(y,-M*.35,.3,!1)))}}else{let L=s.cockpit.z-.6,M=Ot(0,Ge(s,L)+.85,L),x=Ot(0,ei(s,L)-.55,L);for(let D of[-1,1]){c("strut",fn(Ot(D*.3,Ge(s,L-.3)-.02,L-.3),M,.02)),c("strut",fn(Ot(D*.3,Ge(s,L+.3)-.02,L+.3),M,.02)),c("strut",fn(Ot(D*.3,ei(s,L),L),x,.02));for(let U of[.45,.75])h.push(M,ue(y,D*U*y.span/2,.15,!0),M,ue(y,D*U*y.span/2,.7,!0),x,ue(y,D*U*y.span/2,.15,!1),x,ue(y,D*U*y.span/2,.7,!1))}}let _=s.nose,v=new Yt,w=(_.prop||2.6)/2,T=_.z;if(_.kind==="rotary"){let L=_.r,M=_.len,x=[];for(let At=0;At<=10;At++){let it=At/10;x.push(new rt(L*(.62+.38*Math.sin(Math.min(1,it*2.2)*Math.PI/2)),M*it))}x.push(new rt(L*.96,M+.02));let D=(_.openBottom||0)*Math.PI,U=new un(x,30,Math.PI/2+D,Math.PI*2-2*D);U.rotateX(-Math.PI/2),U.translate(0,.02,_.z+M),c("cowl",U);let F=new Yt;F.position.set(0,.02,_.z+M*.55);let B=new ct(new Qt(L*.32,L*.32,.18,16),n.steel);B.rotation.x=Math.PI/2,F.add(B);let at=[],Mt=[];for(let At=0;At<(s.engine.cyl||9);At++){let it=At/s.engine.cyl*Math.PI*2,ee=new Qt(L*.13,L*.11,L*.55,10,4);ee.translate(0,L*.55,0),ee.rotateZ(it),at.push(ee);let kt=new Qt(.012,.012,L*.6,4);kt.translate(0,L*.55,-.07),kt.rotateZ(it),Mt.push(kt)}F.add(new ct(jr(at),n.cylinder),new ct(jr(Mt),n.brass)),d.add(F),u.spin.push(F),u.rotary=F,u.detail.push(F),T=_.z-.08;let et=new ct(new Qt(.09,.11,.16,12),n.steel);et.rotation.x=Math.PI/2,et.position.z=.02,v.add(et);let lt=new vn(L*.62,24);lt.translate(0,.02,_.z+.005),c("dark",lt)}else if(_.kind==="radiator"){if(_.shape==="round"){let M=new Ve(_.r,.05,8,28);M.translate(0,.02,_.z),c("cowl",M);let x=new vn(_.r,28);x.translate(0,.02,_.z+.02),c("radiator",x);let D=new Qt(_.r+.02,.4,.5,28,1,!0);D.rotateX(Math.PI/2),D.translate(0,.02,_.z+.25),c("cowl",D);for(let U=-3;U<=3;U++)c("dark",si(new oe(_.r*1.7,.025,.02),0,.02+U*.1,_.z-.01))}else{let M=_.w,x=_.h,D=new oe(M+.06,x+.06,.1);c("cowl",si(D,0,.04,_.z+.05));let U=new $e(M,x);if(U.translate(0,.04,_.z-.004),c("radiator",U),_.shape==="car"&&c("steel",si(new Qt(.05,.05,.08,10),0,.04+x/2+.05,_.z+.06)),_.shape==="square")for(let F=-4;F<=4;F++)c("dark",si(new oe(.02,x,.02),F*M/9,.04,_.z-.012))}T=_.z-.1;let L=new ct(new Qt(.08,.1,.18,12),n.steel);L.rotation.x=Math.PI/2,v.add(L)}else if(_.kind==="spinner"||_.kind==="airv8"){let L=[];for(let F=0;F<=12;F++){let B=F/12;L.push(new rt(_.r*Math.sin(B*Math.PI/2),-.45*Math.cos(B*Math.PI/2)))}let M=new un(L,24);M.rotateX(-Math.PI/2),M.rotateX(Math.PI);let x=new ct(M,_.kind==="spinner"?o.cowl:n.steel);v.add(x),x.position.z=.02,x.scale.set(1,1,_.kind==="airv8"?.3:1),T=_.z+.05;let D=_.cylinders||6,U=_.z+.4;for(let F=0;F<D;F++)c("cylinder",si(new Qt(.075,.075,.24,10),.03,Ge(s,U+F*.15)+.05,U+F*.15));if(_.kind==="airv8")for(let F of[-1,1]){let B=Ot(F*.14,Ge(s,_.z+.4),_.z+.4);c("steel",fn(B,B.clone().add(Ot(F*.05,1.35,.25)),.045,8)),u.exhausts.push(B.clone().add(Ot(F*.05,1.35,.25)))}}if(_.exhaust==="side"||_.exhaust==="right"||_.kind==="spinner")for(let L of _.exhaust==="side"?[-1,1]:[1]){let M=_.z+.35,x=s.cockpit.z-.9,D=ni(s,M)+.06,U=Ge(s,M)-.18;c("steel",fn(Ot(L*D,U,M),Ot(L*(ni(s,x)+.06),U-.05,x),.04,8)),u.exhausts.push(Ot(L*(ni(s,x)+.06),U-.05,x))}if(_.kind==="rotary"&&u.exhausts.push(Ot(0,-_.r*.8,_.z+_.len*.7)),_.kind!=="none"){let L=tu(w,_.blades||2,n.prop);v.add(L),v.position.set(0,_.kind==="rotary"?.02:.04,T);let M=new ct(new vn(w,40),n.disc.clone());M.renderOrder=5,v.add(M),u.blades=L,u.disc=M,d.add(v),u.prop=v}if(s.nacelles){let L=s.nacelles;u.nacelles=[];for(let M of[-1,1]){let x=[];for(let B=0;B<=12;B++){let at=B/12;x.push(new rt(L.r*Math.sin(Math.PI*Math.min(1,.15+at*.85))*(at<.85?1:1-(at-.85)*3),L.len*at))}let D=new un(x,20);D.rotateX(Math.PI/2),D.translate(M*L.x,L.y,L.z-L.len/2),c("paint",D),c("radiator",si(new oe(.5,.6,.06),M*L.x,L.y+.35,L.z-L.len/2+.2));let U=new Yt;U.add(tu(L.prop/2,L.blades,n.prop));let F=new ct(new vn(L.prop/2,40),n.disc.clone());U.add(F),U.position.set(M*L.x,L.y,L.z+L.len/2+.1),d.add(U),u.nacelles.push({prop:U,disc:F,blades:U.children[0]});for(let B of[-1,1])c("strut",fn(Ot(M*L.x+B*.25,L.y+.4,L.z),ue(y,M*L.x+B*.25,.4,!1),.03));u.exhausts.push(Ot(M*L.x,L.y+.5,L.z))}}let b=s.tail,E=b.z+b.chord*(1-Math.min(.95,b.elev)),I=b.span/2,z=ly(b.shape,I,b.chord,b.elev),S=Qh(s,e,!1),R=i({map:S}),K={u0:-I,u1:I,v0:b.z-.05,v1:b.z+b.chord+.05},j=(L,M)=>{let x=Kh(L.map(D=>[M?-D[0]:D[0],D[1]]),.035);return x.rotateX(Math.PI/2),x};if(z.stab)for(let L of[!1,!0]){let M=j(z.stab,L);M.translate(0,b.y,E),ls(M,0,2,K),c("stab",M),a.mats.stab=a.mats.stab||R}let k=new Yt;k.position.set(0,b.y,E);for(let L of[!1,!0]){let M=j(z.elev,L);ls(M.clone(),0,2,K),M.translate(0,0,0);let x=M.clone();x.translate(0,b.y,E),ls(x,0,2,K),M.setAttribute("uv",x.attributes.uv),k.add(new ct(M,a.mats.stab||R))}d.add(k),u.elevator=k;let G=oy(b.fin,b.finH,Math.max(.8,b.chord/.95)),V=b.z+b.chord*.92,Y=b.y,Z=[...G.fin||[],...G.rudder],J=Math.min(...Z.map(L=>L[0])),nt=Math.max(...Z.map(L=>L[0])),ot=Math.min(...Z.map(L=>L[1])),_t=Math.max(...Z.map(L=>L[1])),Ut={u0:V+J,u1:V+nt,v0:Y+ot,v1:Y+_t},$=Object.assign({},e,{_hingeU:(0-J)/(nt-J),_aspect:(nt-J)/(_t-ot)});G.fin||($._crossU=.45,$._crossS=.5),a.tails[b.fin]||(a.tails[b.fin]=i({map:Qh(s,$,!0)}));let st=a.tails[b.fin],vt=L=>{let M=Kh(L,.03);return M.rotateY(Math.PI/2),M},Ct=L=>L.map(M=>[-M[0],M[1]]);if(G.fin){let L=vt(Ct(G.fin));L.translate(0,Y,V),ls(L,2,1,Ut),c("fin",L),a.mats.fin=st}let Et=new Yt;Et.position.set(0,Y,V);{let L=vt(Ct(G.rudder)),M=L.clone();M.translate(0,Y,V),ls(M,2,1,Ut),L.setAttribute("uv",M.attributes.uv),Et.add(new ct(L,st))}if(b.ventral){let L=vt(Ct([[0,0],[0,-.3],[-.6,-.05]]));L.translate(0,Y-.12,V),ls(L,2,1,Ut),c("fin",L)}d.add(Et),u.rudder=Et,c("steel",fn(Ot(0,ei(s,b.z),b.z+.2),Ot(0,ei(s,b.z)-.25,b.z+.45),.02));let pt=s.gear,Nt=pt.y,gt=pt.z;for(let L of[-1,1]){let M=Ot(L*pt.track/2,Nt,gt),x=Ot(L*ni(s,gt-.45)*.8,ei(s,gt-.45)+.05,gt-.45),D=Ot(L*ni(s,gt+.45)*.8,ei(s,gt+.45)+.05,gt+.45),U=Ot(L*(pt.track/2-.12),Nt,gt);c("strut",ii(x,U,.07,.03)),c("strut",ii(D,U,.07,.03));let F=new Ve(pt.r-.04,.05,8,24);F.rotateY(Math.PI/2),F.translate(M.x,M.y,M.z),c("tire",F);let B=new Qt(pt.r-.05,pt.r-.05,.07,24);if(B.rotateZ(Math.PI/2),B.translate(M.x,M.y,M.z),c("wheel",B),pt.double){let at=F.clone();at.translate(-L*.25,0,0),c("tire",at)}}if(c("steel",fn(Ot(-pt.track/2+.1,Nt,gt),Ot(pt.track/2-.1,Nt,gt),.025)),pt.axleWing){let L=new oe(pt.track-.2,.09,.42);c("paint",si(L,0,Nt+.02,gt))}h.push(Ot(-pt.track/2+.15,Nt,gt),Ot(ni(s,gt)*.8,ei(s,gt),gt),Ot(pt.track/2-.15,Nt,gt),Ot(-ni(s,gt)*.8,ei(s,gt),gt));let P=L=>{let M=new Yt,x=L==="lewis"?1:1.08,D=new ct(new Qt(.045,.045,x*.62,12),n.gun);D.rotation.x=Math.PI/2,D.position.z=-x*.3,M.add(D);let U=new ct(new oe(.1,.12,x*.38),n.dark);U.position.z=x*.16,M.add(U);let F=new ct(new Qt(.02,.035,.08,8),n.dark);if(F.rotation.x=Math.PI/2,F.position.z=-x*.64,M.add(F),L==="lewis"){let B=new ct(new Qt(.14,.14,.06,20),n.dark);B.position.set(0,.08,x*.12),M.add(B)}return M.userData.muzzle=Ot(0,0,-x*.66),M};for(let L of s.gunPos){let M=P(s.gunType),x=Ge(s,L[2])+.06;M.position.set(L[0],Math.max(L[1],x),L[2]),d.add(M),u.guns.push(M),u.detail.push(M),u.muzzles.push(M.position.clone().add(M.userData.muzzle))}if(s.lewis){let L=P("lewis");L.position.set(0,y.y+.18,s.lewis.z),d.add(L),u.muzzles.push(L.position.clone().add(L.userData.muzzle));let M=new Ve(.5,.012,4,12,Math.PI/2);M.rotateY(Math.PI/2),M.translate(0,y.y-.35,s.lewis.z+.45),c("steel",M)}u.muzzles.length||u.muzzles.push(Ot(0,Ge(s,g+1),g-.3));let ht=s.cockpit;s.windscreen;{let L=new $e(s.windscreen==="box"?.42:.3,.2);L.rotateX(-.35),L.translate(0,Ge(s,ht.z-ht.l/2-.05)+.1,ht.z-ht.l/2-.05),c("glass",L)}for(let L of[s.cockpit,s.cockpit2,s.cockpit3].filter(Boolean)){let M=new Ve(1,.045,6,28);M.rotateX(Math.PI/2),M.scale(L.w/2,1,L.l/2),M.translate(0,Ge(s,L.z)+.005,L.z),c("leather",M)}let Q=(L,M)=>{let x=new Yt,D=Ge(s,L),U=new ct(new He(.2,12,8,0,Math.PI*2,0,Math.PI/2),n.coat);U.scale.set(1.15,.6,.8),U.position.y=-.02,x.add(U);let F=new Yt;F.position.y=.2,x.add(F);let B=new ct(new He(.115,16,12),n.leather);B.scale.set(1,1.08,1.05),F.add(B);let at=new ct(new He(.085,12,8),n.skin);at.position.set(0,-.03,-.05),F.add(at);for(let lt of[-1,1]){let At=new ct(new Ve(.032,.012,6,12),n.brass);At.position.set(lt*.045,.02,-.11),F.add(At);let it=new ct(new vn(.03,10),n.glass);it.position.set(lt*.045,.02,-.115),it.rotation.y=Math.PI,F.add(it)}let Mt=new ct(new Ve(.115,.01,4,20),n.leather);Mt.position.y=.02,Mt.rotation.x=Math.PI/2,F.add(Mt);let et=new ct(new $e(.1,.5,1,6),n.scarf);if(et.geometry.translate(0,-.25,0),et.rotation.x=Math.PI/2-.2,et.position.set(.08,.1,.08),x.add(et),x.position.set(0,D+.02,L),M){let lt=new Ve(.42,.025,6,24);lt.rotateX(Math.PI/2),lt.translate(0,D+.05,L),c("steel",lt);let At=P("lewis");At.position.set(0,.45,0),x.add(At),x.userData.gun=At}return d.add(x),u.detail.push(x),{obj:x,head:F,scarf:et}},ut=Q(s.pilot.z,!1);if(u.pilot=ut,u.crew.push(ut),s.observer){let L=Q(s.observer.z,!!(s.rearGun||s.noseGun));u.crew.push(L),u.observer=L}if(s.gunner){let L=Q(s.gunner.z,!0);u.crew.push(L),u.gunner=L}if(u.eye=Ot(0,Ge(s,s.pilot.z)+.4,s.pilot.z+.05),s.rockets){let L=new Yt;for(let M of[-1,1])for(let x=0;x<4;x++){let D=ue(y,M*.63*y.span/2,.2,!1).lerp(ue(p,M*Math.min(.63*y.span/2,p.span/2-.3),.42,!0),.25+x*.17),U=new ct(new Qt(.03,.03,.8,8),n.steel);U.rotation.x=Math.PI/2-.2,U.position.copy(D).add(Ot(M*.06,0,-.1));let F=new ct(new Qt(.008,.008,1,4),n.wood);F.rotation.x=Math.PI/2-.2,F.position.copy(U.position).add(Ot(0,.1,.7)),L.add(U,F)}L.visible=!1,d.add(L),u.rockets=L}let tt={fus:o.fus,cowl:o.cowl,dark:n.dark,steel:n.steel,strut:o.strut,radiator:n.radiator,tire:n.tire,wheel:o.wheel,glass:n.glass,leather:n.leather,cylinder:n.cylinder,paint:o.paint,stab:a.mats.stab,fin:a.mats.fin};for(let[L,M]of Object.entries(l)){let x=M.map(F=>{let B=F.index?F.toNonIndexed():F;B.attributes.normal||B.computeVertexNormals(),B.attributes.uv||B.setAttribute("uv",new Vt(new Float32Array(B.attributes.position.count*2),2));for(let at of Object.keys(B.attributes))["position","normal","uv"].includes(at)||B.deleteAttribute(at);return B}),D=jr(x,!1);if(!D)continue;let U=new ct(D,tt[L]||o[L]);U.name=L,d.add(U),L==="glass"&&(U.renderOrder=4)}if(h.length){let L=new te().setFromPoints(h),M=new jn(L,n.wire);d.add(M),u.detail.push(M)}let bt=f[f.length-1][0]-g,mt=y.span;u.hit.push({name:"engine",p:Ot(0,0,g+.4),r:.6},{name:"fuel",p:Ot(0,.1,s.cockpit.z-.7),r:.45},{name:"pilot",p:Ot(0,Ge(s,s.pilot.z)+.1,s.pilot.z),r:.35},{name:"wingL",p:Ot(-mt*.3,(y.y+p.y)/2,y.z+y.chord*.5),r:mt*.2},{name:"wingR",p:Ot(mt*.3,(y.y+p.y)/2,y.z+y.chord*.5),r:mt*.2},{name:"tail",p:Ot(0,b.y+.2,b.z+.4),r:Math.max(.8,b.span*.3)},{name:"body",p:Ot(0,0,g+bt*.55),r:.7}),s.nacelles&&u.hit.push({name:"engineL",p:Ot(-s.nacelles.x,s.nacelles.y,s.nacelles.z),r:1},{name:"engineR",p:Ot(s.nacelles.x,s.nacelles.y,s.nacelles.z),r:1});let Tt=Math.max(mt/2,bt/2)+.3;return d.traverse(L=>{L.isMesh&&(L.castShadow=!0,L.receiveShadow=!0)}),{root:d,parts:u,radius:Tt,length:bt,span:mt}}function tu(s,t,e){let n=new Yt,i=14,r=[],a=[],o=[];for(let c=0;c<=i;c++){let h=c/i,d=.1+(s-.1)*h,u=(.07+.11*Math.sin(Math.min(1,h*1.25)*Math.PI*.85))*(s/1.3)*(h>.92?1-(h-.92)*6:1),f=.95-.7*h,g=.035*(1-h*.6)*(s/1.3);for(let y=0;y<6;y++){let p=y/6*Math.PI*2,m=Math.cos(p)*u/2,_=Math.sin(p)*g/2,v=m*Math.cos(f)-_*Math.sin(f),w=m*Math.sin(f)+_*Math.cos(f);r.push(v,d,w),a.push(y/6,h)}}for(let c=0;c<i;c++)for(let h=0;h<6;h++){let d=c*6+h,u=d+6,f=c*6+(h+1)%6,g=f+6;o.push(d,u,f,u,g,f)}let l=new te;l.setAttribute("position",new Vt(r,3)),l.setAttribute("uv",new Vt(a,2)),l.setIndex(o),l.computeVertexNormals();for(let c=0;c<t;c++){let h=new ct(l,e);h.rotation.z=c/t*Math.PI*2,n.add(h)}return n}function sa(s,t,e,n={}){let i=s.parts;if(n.dist!=null){let l=n.dist<420;if(i.detailOn!==l){i.detailOn=l;for(let c of i.detail)c.visible=l}if(!l){i.prop&&(i.prop.rotation.z+=e*2);return}}for(let l of i.ailerons){let c=-t.roll*.35*l.side;l.obj.quaternion.setFromAxisAngle(l.axis,c)}i.elevator&&(i.elevator.rotation.x=-t.pitch*.4),i.rudder&&(i.rudder.rotation.y=-t.yaw*.45);let r=(t.rpm||0)*75,a=(t.rpm||0)>.25;i.prop&&(i.prop.rotation.z+=(a?1.7:r)*e*1,i.blades&&(i.blades.visible=!a||n.close),i.disc&&(i.disc.visible=a,i.disc.material.opacity=Math.min(.9,(t.rpm-.2)*2)),a&&n.close&&(i.blades.rotation.z+=.9));for(let l of i.spin)l.rotation.z=i.prop?i.prop.rotation.z:0;if(i.nacelles)for(let l of i.nacelles)l.prop.rotation.z+=(a?1.5:r)*e,l.blades.visible=!a,l.disc.visible=a;let o=n.time||0;for(let l of i.crew)l.scarf.rotation.z=Math.sin(o*13+l.obj.position.z)*.25,l.scarf.rotation.x=Math.PI/2-.15+Math.sin(o*17)*.08}var vl=9.81,ra=new C,wi=new C,hy=new C,xl=new C,nu=new C,aa=new ve,iu=new C,oa=class{constructor(t){this.spec=t,this.m=t.mass,this.S=t.wingArea,this.span=t.wings[0].span,this.Peff=t.engine.hp*745.7*.72*(t.engine.twin?2:1);let e=1.225*Math.exp(-1e3/8500),n=t.vmax,i=this.m*vl/(.5*e*n*n*this.S);this.k=1/(Math.PI*.75*Math.max(4.5,this.span*this.span/this.S*(t.wings.length>1?1.3:1))),this.Cd0=Math.max(.02,this.Peff*this.pf(1e3)/(.5*e*n*n*n*this.S)-this.k*i*i),this.Tstatic=this.Peff/11,this.pos=new C,this.vel=new C(0,0,-n*.8),this.q=new ve,this.w=new C,this.throttle=.85,this.rpm=.85,this.alpha=0,this.beta=0,this.speed=n*.8,this.stalled=0,this.g=1,this.dmg={engine:0,wingL:0,wingR:0,tail:0,pilot:0},this.engineOut=!1,this.dead=!1,this.ctl={x:0,y:0,rud:0},this.spinDir=0}pf(t){return Math.max(.25,Math.exp(-Math.max(0,t)/9500))}place(t,e,n,i){this.pos.copy(t),i!=null&&(this.pos.y=i),this.q.setFromEuler(new Pe(0,e,0,"YXZ")),this.vel.set(0,0,-n).applyQuaternion(this.q),this.w.set(0,0,0),this.speed=n}forward(t=new C){return t.set(0,0,-1).applyQuaternion(this.q)}up(t=new C){return t.set(0,1,0).applyQuaternion(this.q)}right(t=new C){return t.set(1,0,0).applyQuaternion(this.q)}bank(){let t=this.right(nu);return Math.asin(Math.max(-1,Math.min(1,-t.y)))}pitchAngle(){let t=this.forward(xl);return Math.asin(Math.max(-1,Math.min(1,t.y)))}heading(){let t=this.forward(xl);return Math.atan2(-t.x,-t.z)}step(t,e,n=1){let i=this.spec,r=this.pos.y,a=1.225*Math.exp(-Math.max(0,r)/8500),o=this.vel.length();this.speed=o,ra.copy(this.vel).applyQuaternion(aa.copy(this.q).invert());let l=Math.max(-ra.z,1),c=Math.atan2(-ra.y,l),h=Math.atan2(ra.x,l);this.alpha=c,this.beta=h;let d=.5*a*o*o,u=Math.max(0,1-(this.dmg.wingL+this.dmg.wingR)*.35),f=i.stallAoA,g=i.clMax*u,y=4.4*(c+.04),p=0;c>f?(p=Math.min(1,(c-f)*5),y=g*(1-.45*p)):c<-f*.8?(p=Math.min(1,(-f*.8-c)*5),y=-g*.7*(1-.45*p)):y=Math.max(-g*.75,Math.min(g,y)),this.stalled=p;let m=this.up(hy),_=this.forward(xl),v=this.right(nu),w=o>.1?this.vel.clone().divideScalar(o):_.clone();wi.set(0,0,0);let T=m.clone().addScaledVector(w,-m.dot(w));T.lengthSq()>1e-6&&T.normalize(),wi.addScaledVector(T,y*d*this.S);let b=this.Cd0*(1+(this.dmg.wingL+this.dmg.wingR)*.25)+this.k*y*y+p*.25+Math.abs(h)*.25;wi.addScaledVector(w,-b*d*this.S),wi.addScaledVector(v,-h*d*this.S*.35);let E=this.engineOut?0:Math.max(.15,1-this.dmg.engine*.8);this.rpm+=((this.engineOut?.08:this.throttle*E)-this.rpm)*Math.min(1,t*2.5);let I=Math.min(this.Tstatic,this.Peff*this.pf(r)/Math.max(o,10))*this.rpm;wi.addScaledVector(_,I),wi.y-=this.m*vl,this.g=T.dot(m)*y*d*this.S/(this.m*vl),this.vel.addScaledVector(wi,t/this.m),this.pos.addScaledVector(this.vel,t);let z=i.vmax*.62,S=Math.max(.1,Math.min(1.25,d/(.5*1.225*z*z))),R=1-this.dmg.tail*.6,K=e.x,j=e.y,k=e.rud||0;(this.dmg.pilot>=1||this.dead)&&(K=.6,j=-.1,k=.5),n>=2&&j>0&&(j*=Math.max(.15,Math.min(1,(f-c)/.08))),n>=1&&j>0&&(j*=Math.max(.35,Math.min(1,(f+.04-c)/.06)));let G=i.torque||0,V=i.roll*(i.warp?.85:1)*(K>0?1+G*.5:1-G*.25),Y=new C(j*i.pitch*S*R,-k*i.yaw*S*R,-K*V*S);if(Y.x+=-(c-.06)*1.8*Math.min(1,S+.3)-p*.9,Y.y+=-h*2.2*Math.min(1.2,S+.3),n>=1?Y.y+=-h*4:Y.y+=K*.18*S,G&&n<1&&(Y.y+=G*.12*this.rpm),G&&(Y.x+=-G*.35*Math.max(0,-this.w.y)*.5),Y.z+=(this.dmg.wingL-this.dmg.wingR)*.9*Math.min(1,S),n>=2&&Math.abs(K)<.08){let nt=this.bank();Y.z+=nt*.9}if(p>.3&&n<2){this.spinDir||(this.spinDir=Math.sign(this.w.y||Math.random()-.5)||1);let nt=n<1?1:.4;Y.z+=this.spinDir*2.4*p*nt,Y.y+=this.spinDir*1.1*p*nt}else p<.05&&(this.spinDir=0);(this.dead||this.dmg.pilot>=1)&&(Y.z=1.4,Y.y=.5);let Z=[5,3.5,7];this.w.x+=(Y.x-this.w.x)*Math.min(1,t*Z[0]),this.w.y+=(Y.y-this.w.y)*Math.min(1,t*Z[1]),this.w.z+=(Y.z-this.w.z)*Math.min(1,t*Z[2]);let J=this.w.length()*t;if(J>1e-7&&(iu.copy(this.w).normalize(),aa.setFromAxisAngle(iu,J),this.q.multiply(aa).normalize()),o>5){let nt=_.clone().multiplyScalar(o);this.vel.lerp(nt,Math.min(1,t*.25*S))}}};function Un(s,t,e,n={}){let i=t.clone().sub(s.pos).applyQuaternion(aa.copy(s.q).invert()),r=i.length();if(r<.01)return e.x=0,e.y=0,e.rud=0,0;i.divideScalar(r);let a=Math.acos(Math.max(-1,Math.min(1,-i.z)));if(a<.18)e.y=Math.max(-1,Math.min(1,i.y*9)),e.x=Math.max(-1,Math.min(1,i.x*6+s.bank()*.4)),e.rud=Math.max(-1,Math.min(1,i.x*8));else{let o=Math.atan2(i.x,i.y);e.x=Math.max(-1,Math.min(1,o*(n.rollGain||2.4))),e.y=Math.abs(o)<1.3?Math.max(-.3,Math.min(1,a*2.2*(n.pull||1))):.25,e.rud=0}return a}var pn=new C,su=new C,Iy=new ve,la=class{constructor(t,e=.5,n="fighter"){this.p=t,this.skill=e,this.role=n,this.mode="hunt",this.modeT=0,this.target=null,this.retarget=0,this.burst=0,this.breakDir=1,this.slot=null,this.path=null,this.pathI=0,this.err=new C,this.errT=0,this.weave=Math.random()*10}pickTarget(t){let e=this.p,n=null,i=1e9;for(let r of t.planes){if(!r.alive||r.side===e.side||r.falling)continue;let a=r.F.pos.distanceTo(e.F.pos);r.isPlayer&&(a*=.7-this.skill*.15),(r.role==="escortee"||r.role==="bomber")&&(a*=t.mission&&t.mission.obj&&t.mission.obj.kind==="escort"?.65:1.1),r.attackers>1&&!r.isPlayer&&(a*=1.4),a<i&&(i=a,n=r)}this.target&&this.target!==n&&(this.target.attackers=Math.max(0,(this.target.attackers||0)-1)),n&&n!==this.target&&(n.attackers=(n.attackers||0)+1),this.target=n}threat(t){let e=this.p,n=e.F.forward(pn);for(let i of t.planes){if(!i.alive||i.side===e.side||i.falling)continue;let r=su.copy(e.F.pos).sub(i.F.pos),a=r.length();if(a>320||a<1)continue;r.divideScalar(a);let o=i.F.forward(new C).dot(r),l=n.dot(r);if(o>.93&&l>.3)return i}return null}update(t,e){let n=this.p,i=n.F,r=n.ctl;n.firing=!1,r.rud=0,i.throttle=1;let a=i.pos.y;if(this.errT-=t,this.errT<=0){this.errT=.6+Math.random();let y=(1-this.skill)*16+2;this.err.set((Math.random()-.5)*y,(Math.random()-.5)*y,(Math.random()-.5)*y)}if(a<350||a<700&&i.vel.y<-25){let y=i.pos.clone().add(i.forward(pn).setY(0).normalize().multiplyScalar(200));y.y=a+260,Un(i,y,r);return}if(this.role==="escortee"||this.role==="bomber")return this.cruise(t,e);if(this.retarget-=t,(this.retarget<=0||!this.target||!this.target.alive||this.target.falling)&&(this.pickTarget(e),this.retarget=2+Math.random()*2),this.role==="wing"&&this.mode!=="break"){let y=e.player,p=this.target&&y&&this.target.F.pos.distanceTo(y.F.pos)<1800;if(y&&y.alive&&!p)return this.formate(t,y)}if(this.modeT-=t,this.mode!=="break"&&this.threat(e)&&Math.random()<t*(.25+this.skill*1.5)&&(this.mode="break",this.modeT=1.2+Math.random()*1.6,this.breakDir=Math.random()<.5?-1:1,this.breakKind=Math.random()<.25+this.skill*.2?"climb":Math.random()<.5?"turn":"dive"),this.mode==="break")if(this.modeT<=0)this.mode="hunt";else{let y=i.bank();if(r.x=Math.max(-1,Math.min(1,(this.breakDir*1.25-y)*2.5)),r.y=this.breakKind==="dive"?-.2:1,this.breakKind==="climb"&&(r.x*=.5,r.y=.9),this.breakKind==="dive"){let p=i.pos.clone().add(i.forward(pn).multiplyScalar(200));p.y-=160,Un(i,p,r)}return}let o=this.target;if(!o){let y=i.pos.clone().add(i.forward(pn).applyAxisAngle(new C(0,1,0),.3).multiplyScalar(300));y.y=Math.max(900,Math.min(2500,a)),Un(i,y,r);return}let l=o.F.pos,c=l.distanceTo(i.pos);if(this.mode==="extend")if(this.modeT<=0||c>500)this.mode="hunt";else{let y=i.pos.clone().add(i.forward(pn).multiplyScalar(300));y.y+=60,Un(i,y,r);return}let h=n.spec.bulletSpeed,d=c/h,u=su.copy(l).addScaledVector(o.F.vel,d*(.6+this.skill*.4)).addScaledVector(i.vel,-d*0).add(this.err);i.speed<n.spec.vmax*.5&&u.y>i.pos.y&&(u.y=i.pos.y-30);let f=Un(i,u,r,{pull:.85+this.skill*.3,rollGain:1.8+this.skill*1.2});c<45+(1-this.skill)*30&&(this.mode="extend",this.modeT=2+Math.random()*1.5);let g=.035+(1-this.skill)*.05;this.burst>0?(this.burst-=t,n.firing=c<520):f<g&&c<380+this.skill*80&&Math.random()<t*(2+this.skill*4)&&(this.burst=.4+Math.random()*(.4+this.skill*.6),n.firing=!0),n.spec.gunsCount===0&&(n.firing=!1)}formate(t,e){let n=this.p.F,i=this.p.ctl,a=(this.slot||new C(30,0,25)).clone().applyQuaternion(e.F.q).add(e.F.pos),o=a.clone().addScaledVector(e.F.forward(pn),120);Un(n,o,i);let l=a.clone().sub(n.pos).dot(e.F.forward(pn));n.throttle=Math.max(.35,Math.min(1,.8+l*.02)),this.p.firing=!1}cruise(t,e){let n=this.p.F,i=this.p.ctl;if(this.weave+=t,this.path&&this.path.length){let r=this.path[this.pathI%this.path.length];n.pos.distanceTo(r)<250&&this.pathI++;let a=r.clone();a.y+=Math.sin(this.weave*.4)*20;let o=new C().crossVectors(n.forward(pn),new C(0,1,0)).normalize();a.addScaledVector(o,Math.sin(this.weave*.3)*60),Un(n,a,i,{pull:.6,rollGain:1.2})}else{let r=n.pos.clone().add(n.forward(pn).setY(0).normalize().multiplyScalar(300));Un(n,r,i)}n.throttle=this.role==="bomber"?.95:.85,this.p.firing=!1}};function ca(s,t,e,n,i,r,a){let o=null,l=i;for(let u of s.planes){if(!u.alive||u.side===t.side||u.falling)continue;let f=u.F.pos.distanceTo(e);f>l||(pn.copy(u.F.pos).sub(e).normalize(),!(n&&!n(pn))&&(l=f,o=u))}if(!o)return null;let c=l/a,h=o.F.pos.clone().addScaledVector(o.F.vel,c*(.5+r*.5)).sub(e);t.F&&h.addScaledVector(t.F.vel,-c);let d=(1-r)*.06+.012;return h.normalize().add(new C((Math.random()-.5)*d,(Math.random()-.5)*d,(Math.random()-.5)*d)).normalize(),{dir:h,target:o,dist:l}}var ru={morning:{zen:"#3f6ea8",hor:"#d9c9b0",sun:"#ffe2b8",sunDir:[-.55,.32,-.77],amb:.95,sunI:2.3,fog:"#c9c4b8",cloudLit:"#fff8ee",cloudShade:"#a6adc0",ground:"#6f7c58"},noon:{zen:"#2f63b0",hor:"#b8cfe4",sun:"#fff8ea",sunDir:[.3,.8,-.5],amb:1.1,sunI:2.6,fog:"#b4c8dc",cloudLit:"#ffffff",cloudShade:"#aab6c8",ground:"#6f7c58"},afternoon:{zen:"#3366a8",hor:"#c9d2d8",sun:"#fff0d6",sunDir:[.6,.45,.65],amb:1,sunI:2.4,fog:"#c2cad2",cloudLit:"#fffaf2",cloudShade:"#a4acbc",ground:"#6f7c58"},dusk:{zen:"#34507e",hor:"#e0bfa8",sun:"#ffd4a8",sunDir:[.75,.17,-.65],amb:.95,sunI:2.5,fog:"#b8aca8",cloudLit:"#ffe6cc",cloudShade:"#8e88a0",ground:"#5f6650"},storm:{zen:"#4a5462",hor:"#9aa2a8",sun:"#e8e8e8",sunDir:[.2,.7,.6],amb:.95,sunI:1.3,fog:"#9aa2aa",cloudLit:"#dfe2e6",cloudShade:"#6a7280",ground:"#5d664c"}},ha=class{constructor(t,e=1,n=null){this.scene=t,this.quality=e,this.renderer=n,this.group=new Yt,t.add(this.group),this.domeMat=new je({uniforms:{zen:{value:new Lt},hor:{value:new Lt},sunCol:{value:new Lt},sunDir:{value:new C(0,1,0)},below:{value:new Lt}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.9999; }",fragmentShader:`uniform vec3 zen, hor, sunCol, sunDir, below; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); float h = d.y;
          vec3 c = mix(hor, zen, pow(clamp(h, 0.0, 1.0), 0.42));
          c = mix(c, below, smoothstep(0.0, -0.08, h));
          float s = max(dot(d, normalize(sunDir)), 0.0);
          c += sunCol * (pow(s, 6.0) * 0.18 + pow(s, 90.0) * 0.35) + sunCol * smoothstep(0.99955, 0.9998, s) * 1.6;
          c += hor * 0.12 * (1.0 - abs(h)) * (1.0 - abs(h));
          gl_FragColor = vec4(c, 1.0); }`,side:De,depthWrite:!1,fog:!1}),this.dome=new ct(new He(2e4,32,16),this.domeMat),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,this.group.add(this.dome),this.hemi=new Gr(13624319,6974032,1),t.add(this.hemi),this.sun=new Wr(16777215,2.4),t.add(this.sun),t.add(this.sun.target),this.groundTex=$h(!1),this.groundTex.repeat.set(30,30),this.groundMat=new Ds({map:this.groundTex,color:16777215}),this.ground=new ct(new $e(6e4,6e4),this.groundMat),this.ground.rotation.x=-Math.PI/2,this.ground.renderOrder=-5,this.group.add(this.ground),this.deckTex=Yh(),this.deckTex.repeat.set(12,12),this.deckMat=new Ds({map:this.deckTex,transparent:!0,depthWrite:!1,opacity:.85,color:16777215}),this.deck=new ct(new $e(4e4,4e4),this.deckMat),this.deck.rotation.x=-Math.PI/2,this.deck.position.y=650,this.deck.renderOrder=-4,this.group.add(this.deck),this.buildClouds(),this.time=null,this.set("morning")}set(t,e=1){let n=ru[t]||ru.morning;this.time=n,this.timeName=t;let i=this.domeMat.uniforms;if(i.zen.value.set(n.zen),i.hor.value.set(n.hor),i.sunCol.value.set(n.sun),i.below.value.set(n.fog),this.sunDir=new C(...n.sunDir).normalize(),i.sunDir.value.copy(this.sunDir),this.sun.color.set(n.sun),this.sun.intensity=n.sunI,this.hemi.color.set(n.zen).lerp(new Lt("#ffffff"),.55),this.hemi.groundColor.set(n.ground).lerp(new Lt(n.fog),.3),this.hemi.intensity=n.amb,this.scene.fog=new Dr(n.fog,1500,14e3),this.groundMat.color.set("#ffffff").lerp(new Lt(n.fog),.15),this.deckMat.color.set(n.cloudLit),this.cloudMat.uniforms.lit.value.set(n.cloudLit),this.cloudMat.uniforms.shade.value.set(n.cloudShade),this.cloudMat.uniforms.fogCol.value.set(n.fog),this.cloudMat.uniforms.sunDir.value.copy(this.sunDir),this.density=e,this.envOk=!1,this.renderer&&this.useEnv)try{this.envRT&&this.envRT.dispose();let r=new ns(this.renderer),a=new is;a.add(new ct(new He(100,32,16),this.domeMat)),this.envRT=r.fromScene(a,0,.1,1e3),this.scene.environment=this.envRT.texture,r.dispose(),this.envOk=!0,this.hemi.intensity=n.amb*.45}catch{this.scene.environment=null}this.deck.visible=e>.3,this.scatter(0,0)}setGroundPlain(t){this.groundMat.map=t?null:this.groundTex,this.groundMat.color.set(t?this.time.ground:"#ffffff"),this.groundMat.needsUpdate=!0}buildClouds(){let t=this.quality===0?700:this.quality===1?1100:1600;this.nPuffs=t;let e=new Xr;e.setAttribute("position",new Vt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setAttribute("uv",new Vt([0,0,1,0,1,1,0,1],2)),e.setIndex([0,1,2,0,2,3]),this.aOff=new Kn(new Float32Array(t*3),3),this.aOff.setUsage(ti),this.aDat=new Kn(new Float32Array(t*3),3),this.aDat.setUsage(ti),e.setAttribute("offset",this.aOff),e.setAttribute("dat",this.aDat),e.instanceCount=t,this.cloudMat=new je({uniforms:{map:{value:qh()},lit:{value:new Lt},shade:{value:new Lt},fogCol:{value:new Lt},sunDir:{value:new C(0,1,0)},camPos:{value:new C}},vertexShader:`attribute vec3 offset; attribute vec3 dat; uniform vec3 camPos; varying vec2 vUv; varying float vShade; varying float vFog; varying float vNear; varying float vSun;
        void main(){ vUv = uv; vec4 mv = viewMatrix * vec4(offset, 1.0); float c = cos(dat.z), s = sin(dat.z); vec2 p = mat2(c, -s, s, c) * position.xy * dat.x; mv.xy += p;
          vShade = dat.y; float d = length(offset - camPos); vFog = smoothstep(2500.0, 14000.0, d); vNear = smoothstep(dat.x * 0.15, dat.x * 0.7, d);
          vSun = 0.0; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D map; uniform vec3 lit, shade, fogCol; varying vec2 vUv; varying float vShade; varying float vFog; varying float vNear;
        void main(){ vec4 t = texture2D(map, vUv); float k = clamp(vShade + (vUv.y - 0.5) * 0.5, 0.0, 1.0); vec3 c = mix(shade, lit, k);
          c = mix(c, fogCol, vFog * 0.85); float a = t.a * vNear; if (a < 0.01) discard; gl_FragColor = vec4(c, a); }`,transparent:!0,depthWrite:!1,fog:!1}),this.clouds=new ct(e,this.cloudMat),this.clouds.frustumCulled=!1,this.clouds.renderOrder=2,this.group.add(this.clouds),this.puffs=[],this.clusters=[]}scatter(t,e){let n=this.nPuffs,i=rn(42);this.puffs=[],this.clusters=[];let r=Math.round(n/25*Math.max(.2,this.density));for(let a=0;a<r;a++){let o=i()<.65?1150+i()*250:2300+i()*500,l=220+i()*380,c={x:t+(i()-.5)*22e3,z:e+(i()-.5)*22e3,y:o,size:l,puffs:[]},h=16+Math.floor(i()*18);for(let d=0;d<h;d++){let u=i()*Math.PI*2,f=Math.pow(i(),.7)*l,g=i()*.9*l*.75*(1-f/l*.6),y={cl:c,ox:Math.cos(u)*f*1.2,oy:g,oz:Math.sin(u)*f*.9,s:l*(.55+i()*.6),shade:.55+g/(l*.75)*.45,rot:i()*6.28};if(c.puffs.push(y),this.puffs.push(y),this.puffs.length>=n)break}if(this.clusters.push(c),this.puffs.length>=n)break}this.cloudT=0}insideCloud(t){let e=0;for(let n of this.clusters){let i=t.x-n.x,r=t.z-n.z;if(!(Math.abs(i)>n.size*1.6||Math.abs(r)>n.size*1.6))for(let a of n.puffs){let o=Math.hypot(t.x-n.x-a.ox,t.y-n.y-a.oy,t.z-n.z-a.oz);o<a.s*.42&&(e=Math.max(e,1-o/(a.s*.42)))}}return e}update(t,e){let n=t.position;this.dome.position.copy(n);let i=6e4/30;this.ground.position.set(Math.round(n.x/i)*i,0,Math.round(n.z/i)*i);let r=4e4/12;this.deck.position.x=Math.round(n.x/r)*r,this.deck.position.z=Math.round(n.z/r)*r,this.sun.position.copy(n).addScaledVector(this.sunDir,3e3),this.sun.target.position.copy(n),this.cloudMat.uniforms.camPos.value.copy(n),this.cloudT-=e;for(let a of this.clusters)a.x+=3*e,a.x-n.x>11e3?a.x-=22e3:a.x-n.x<-11e3&&(a.x+=22e3),a.z-n.z>11e3?a.z-=22e3:a.z-n.z<-11e3&&(a.z+=22e3);if(this.cloudT<=0){this.cloudT=.12;let a=this.puffs.map(c=>{let h=c.cl.x+c.ox,d=c.cl.y+c.oy,u=c.cl.z+c.oz;return[h,d,u,(h-n.x)**2+(d-n.y)**2+(u-n.z)**2,c]});a.sort((c,h)=>h[3]-c[3]);let o=this.aOff.array,l=this.aDat.array;for(let c=0;c<a.length;c++){let[h,d,u,,f]=a[c];o[c*3]=h,o[c*3+1]=d,o[c*3+2]=u,l[c*3]=f.s,l[c*3+1]=f.shade,l[c*3+2]=f.rot}this.clouds.geometry.instanceCount=a.length,this.aOff.needsUpdate=!0,this.aDat.needsUpdate=!0}else{let a=this.aOff.array}}};var ua=class{constructor(t,e,n,i,r){this.max=e,this.n=0,this.list=[];let a=new te;this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4),this.uv=new Float32Array(e*4*2);let o=new Uint32Array(e*6);for(let l=0;l<e;l++)o.set([l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3],l*6);for(let l=0;l<e;l++)this.uv.set([0,0,1,0,1,1,0,1],l*8);a.setAttribute("position",new pe(this.pos,3).setUsage(ti)),a.setAttribute("color",new pe(this.col,4).setUsage(ti)),a.setAttribute("uv",new pe(this.uv,2)),a.setIndex(new pe(o,1)),this.mat=new Ne({map:n,vertexColors:!0,transparent:!0,depthWrite:!1,blending:i?Es:Xn,fog:!i,side:_e}),this.mesh=new ct(a,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=r,t.add(this.mesh),this.geo=a}add(t){return this.list.length>=this.max&&this.list.shift(),this.list.push(t),t}update(t,e){let n=new C().setFromMatrixColumn(e.matrixWorld,0),i=new C().setFromMatrixColumn(e.matrixWorld,1),r=0,a=[];for(let o of this.list){if(o.t+=t,o.t>=o.life)continue;a.push(o),o.vel.multiplyScalar(Math.max(0,1-o.drag*t)),o.vel.y+=o.rise*t,o.pos.addScaledVector(o.vel,t);let l=o.t/o.life,c=o.s0+(o.s1-o.s0)*Math.sqrt(l),h=o.a*(o.fadeIn?Math.min(1,l*8):1)*(1-l)*(1-l*.3),d=Math.cos(o.rot+o.spin*o.t)*c/2,u=Math.sin(o.rot+o.spin*o.t)*c/2,f=n.x*d+i.x*u,g=n.y*d+i.y*u,y=n.z*d+i.z*u,p=-n.x*u+i.x*d,m=-n.y*u+i.y*d,_=-n.z*u+i.z*d,v=r*12,w=this.pos,T=o.pos.x,b=o.pos.y,E=o.pos.z;w[v]=T-f-p,w[v+1]=b-g-m,w[v+2]=E-y-_,w[v+3]=T+f-p,w[v+4]=b+g-m,w[v+5]=E+y-_,w[v+6]=T+f+p,w[v+7]=b+g+m,w[v+8]=E+y+_,w[v+9]=T-f+p,w[v+10]=b-g+m,w[v+11]=E-y+_;let I=o.c0[0]+(o.c1[0]-o.c0[0])*l,z=o.c0[1]+(o.c1[1]-o.c0[1])*l,S=o.c0[2]+(o.c1[2]-o.c0[2])*l;for(let R=0;R<4;R++)this.col.set([I,z,S,h],r*16+R*4);r++}this.list=a,this.n=r,this.geo.setDrawRange(0,r*6),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},da=class{constructor(t,e=1){this.scene=t;let n=[.6,1,1.4][e]||1;this.smoke=new ua(t,Math.round(1400*n),Xh(),!1,6),this.glow=new ua(t,Math.round(700*n),Wh("rgba(255,255,255,1)","rgba(255,255,255,0)"),!0,7);let i=500;this.tmax=i;let r=new te;this.tpos=new Float32Array(i*4*3),this.tcol=new Float32Array(i*4*4);let a=new Uint32Array(i*6);for(let o=0;o<i;o++)a.set([o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3],o*6);r.setAttribute("position",new pe(this.tpos,3).setUsage(ti)),r.setAttribute("color",new pe(this.tcol,4).setUsage(ti)),r.setIndex(new pe(a,1)),this.tmesh=new ct(r,new Ne({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Es,side:_e,fog:!1})),this.tmesh.frustumCulled=!1,this.tmesh.renderOrder=8,t.add(this.tmesh),this.tgeo=r,this.flashes=[]}p(t,e){return t.add({pos:e.pos.clone(),vel:(e.vel||new C).clone(),t:0,life:e.life||1,s0:e.s0||1,s1:e.s1||3,a:e.a==null?1:e.a,c0:e.c0||[1,1,1],c1:e.c1||e.c0||[1,1,1],drag:e.drag==null?.5:e.drag,rise:e.rise||0,rot:Math.random()*6.28,spin:e.spin==null?(Math.random()-.5)*.8:e.spin,fadeIn:e.fadeIn})}engineSmoke(t,e,n,i){let r=e.clone().multiplyScalar(.2).add(new C((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2));i?(this.p(this.glow,{pos:t,vel:r,life:.35,s0:1.6,s1:3.2,a:.9,c0:[1,.7,.25],c1:[.9,.25,.05],drag:1}),this.p(this.smoke,{pos:t,vel:r,life:5+Math.random()*2,s0:2,s1:14,a:.75,c0:[.08,.07,.06],c1:[.25,.24,.23],drag:.8,rise:1,fadeIn:!0})):this.p(this.smoke,{pos:t,vel:r,life:2.5+n*2,s0:1,s1:5+n*6,a:.25+n*.4,c0:[.35,.35,.36],c1:[.6,.6,.62],drag:.8,rise:.5,fadeIn:!0})}exhaust(t,e,n){this.p(this.smoke,{pos:t,vel:e.clone().multiplyScalar(.1),life:.9,s0:.4,s1:1.8,a:n?.18:.08,c0:[.55,.52,.45],c1:[.8,.8,.8],drag:1})}muzzle(t,e,n){this.p(this.glow,{pos:t.clone().addScaledVector(n,.2),vel:e,life:.05,s0:.5,s1:.9,a:1,c0:[1,.85,.5],drag:0})}sparks(t,e=6,n=[1,.8,.4]){for(let i=0;i<e;i++)this.p(this.glow,{pos:t,vel:new C((Math.random()-.5)*30,(Math.random()-.3)*30,(Math.random()-.5)*30),life:.25+Math.random()*.2,s0:.35,s1:.1,a:1,c0:n,c1:[1,.3,.05],drag:2,rise:-9})}fabric(t,e,n=[.8,.75,.6]){for(let i=0;i<3;i++)this.p(this.smoke,{pos:t,vel:e.clone().multiplyScalar(.6).add(new C((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),life:1.2,s0:.25,s1:.2,a:.95,c0:n,drag:.6,rise:-6,spin:8})}puff(t,e=4,n=[.85,.85,.86],i=2){this.p(this.smoke,{pos:t,vel:new C(0,.5,0),life:i,s0:e*.5,s1:e,a:.6,c0:n,drag:.5,fadeIn:!0})}explosion(t,e=1,n=new C){for(let i=0;i<14*e;i++)this.p(this.glow,{pos:t,vel:n.clone().multiplyScalar(.5).add(new C(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(30*e)),life:.6+Math.random()*.5,s0:4*e,s1:9*e,a:.9,c0:[1,.75,.3],c1:[.8,.2,.05],drag:2.5});for(let i=0;i<12*e;i++)this.p(this.smoke,{pos:t.clone().add(new C((Math.random()-.5)*6*e,(Math.random()-.5)*6*e,(Math.random()-.5)*6*e)),vel:n.clone().multiplyScalar(.4).add(new C(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(14*e)),life:4+Math.random()*3,s0:5*e,s1:22*e,a:.8,c0:[.1,.09,.08],c1:[.32,.31,.3],drag:1.2,rise:1,fadeIn:!0});this.flashes.push({pos:t.clone(),t:0,life:.25,size:60*e}),this.sparks(t,14*e)}flak(t){this.p(this.glow,{pos:t,life:.18,s0:8,s1:14,a:1,c0:[1,.8,.4],c1:[1,.4,.1],drag:0});for(let e=0;e<6;e++)this.p(this.smoke,{pos:t.clone().add(new C((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),vel:new C((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6),life:6,s0:8,s1:24,a:.85,c0:[.06,.06,.06],c1:[.2,.2,.2],drag:.8,fadeIn:!0})}steam(t,e,n=6){this.p(this.smoke,{pos:t,vel:e,life:3,s0:n*.4,s1:n*1.6,a:.55,c0:[.95,.95,.95],c1:[.85,.86,.9],drag:.6,rise:2,fadeIn:!0})}water(t){this.p(this.smoke,{pos:t,vel:new C((Math.random()-.5)*3,-12-Math.random()*5,(Math.random()-.5)*3),life:3,s0:3,s1:10,a:.5,c0:[.85,.9,.95],drag:.2,rise:-3,fadeIn:!0})}spark(t,e=[.6,.8,1],n=2){this.p(this.glow,{pos:t,life:.12,s0:n,s1:n*.5,a:1,c0:e,drag:0})}update(t,e,n){this.smoke.update(t,e),this.glow.update(t,e);let i=new C,r=e.position,a=new C,o=new C,l=new C,c=0;for(let h of n){if(!h.tracer||c>=this.tmax)continue;l.copy(h.pos).addScaledVector(h.vel,-.035),a.copy(h.vel).normalize(),i.copy(h.pos).sub(r),o.crossVectors(a,i).normalize();let d=i.length(),u=Math.max(.09,d*.0022);o.multiplyScalar(u);let f=this.tpos,g=c*12;f[g]=h.pos.x-o.x,f[g+1]=h.pos.y-o.y,f[g+2]=h.pos.z-o.z,f[g+3]=h.pos.x+o.x,f[g+4]=h.pos.y+o.y,f[g+5]=h.pos.z+o.z,f[g+6]=l.x+o.x,f[g+7]=l.y+o.y,f[g+8]=l.z+o.z,f[g+9]=l.x-o.x,f[g+10]=l.y-o.y,f[g+11]=l.z-o.z;let y=h.color||[1,.8,.35],p=Math.min(1,(h.life-h.t)*3)*Math.min(1,1600/(d+200));this.tcol.set([y[0],y[1],y[2],p,y[0],y[1],y[2],p,y[0]*.6,y[1]*.3,y[2]*.1,0,y[0]*.6,y[1]*.3,y[2]*.1,0],c*16),c++}this.tgeo.setDrawRange(0,c*6),this.tgeo.attributes.position.needsUpdate=!0,this.tgeo.attributes.color.needsUpdate=!0;for(let h of this.flashes)h.t+=t;this.flashes=this.flashes.filter(h=>h.t<h.life)}clear(){this.smoke.list=[],this.glow.list=[],this.flashes=[]}};var Jt=(s,t,e)=>new C(s,t,e);function uy(){let e=me(1024,512),n=e.getContext("2d"),i=rn(13);n.fillStyle="#5d656c",n.fillRect(0,0,1024,512);let r=128,a=64;for(let l=0;l<512/a;l++)for(let c=0;c<1024/r;c++){let h=l%2*r/2,d=c*r+h,u=l*a,f=i();n.fillStyle=`rgb(${92+f*26},${100+f*24},${106+f*22})`,n.fillRect(d,u,r,a),n.fillRect(d-1024,u,r,a),n.strokeStyle="rgba(0,0,0,0.5)",n.lineWidth=2,n.strokeRect(d+1,u+1,r-2,a-2),n.strokeRect(d+1-1024,u+1,r-2,a-2),n.fillStyle="rgba(205,165,80,0.75)";for(let g=6;g<r-4;g+=10)n.fillRect(d+g,u+4,2,2),n.fillRect(d+g,u+a-6,2,2),n.fillRect(d+g-1024,u+4,2,2),n.fillRect(d+g-1024,u+a-6,2,2)}for(let l=0;l<70;l++){let c=i()*1024,h=i()*512,d=n.createLinearGradient(c,h,c,h+60);d.addColorStop(0,"rgba(120,60,20,0.35)"),d.addColorStop(1,"rgba(120,60,20,0)"),n.fillStyle=d,n.fillRect(c,h,3+i()*5,60)}for(let l=0;l<30;l++){let c=n.createRadialGradient(i()*1024,i()*512,2,i()*1024,i()*512,60);c.addColorStop(0,"rgba(0,0,0,0.18)"),c.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=c,n.fillRect(0,0,1024,512)}let o=ge(e,{repeat:!0});return o.repeat.set(6,10),o}function dy(s){let t=me(1024,128),e=t.getContext("2d");return e.font="900 96px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=8,e.strokeStyle="#3a2a10",e.strokeText(s,512,68),e.fillStyle="#d8b25a",e.fillText(s,512,68),ge(t)}function fy(s){let t=me(256,256),e=t.getContext("2d");return dl(e,128,128,110,s),ge(t)}var hs=class{constructor(t,e,n=1){this.game=t,this.side=e,this.alive=!0,this.dying=0,this.phase=1,this.root=new Yt,t.scene.add(this.root),this.parts=[],this.fires=[],this.speed=20,this.climb=0,this.angle=0,this.radius=2600,this.center=Jt(0,0,-1800),this.baseAlt=1900,this.launchT=12,this.escorts=0,this.zapT=4,this.zapCharge=0,this.build(n)}build(){let n={hull:new Fe({map:uy(),roughness:.55,metalness:.2,color:14738664,emissive:2764339,emissiveMap:null}),iron:new Fe({color:4870230,roughness:.5,metalness:.4,emissive:1842978}),brass:new Fe({color:13937240,roughness:.35,metalness:.55,emissive:3811856}),copper:new Fe({color:13137994,roughness:.35,metalness:.55}),glow:new Ne({color:16762976}),coil:new Ne({color:8378623}),char:new Fe({color:1315344,roughness:.9}),prop:new Fe({color:13937240,roughness:.35,metalness:.55})};this.M=n,this.R=24,this.L=260;let i=[];for(let f=0;f<=48;f++){let g=f/48,y;g<.16?y=24*Math.sqrt(1-Math.pow((.16-g)/.16,2)):g<.6?y=24:y=24*(1-.9*Math.pow((g-.6)/.4,1.7)),i.push(new rt(Math.max(.3,y),-260/2+g*260))}let r=new un(i,48);r.rotateX(-Math.PI/2),r.rotateX(Math.PI),this.hull=new ct(r,n.hull),this.root.add(this.hull),this.hullR=f=>{let g=(f+130)/260;return g<0||g>1?0:g<.16?24*Math.sqrt(Math.max(0,1-Math.pow((.16-g)/.16,2))):g<.6?24:24*(1-.9*Math.pow((g-.6)/.4,1.7))};for(let f=-100;f<=90;f+=19){let g=this.hullR(f),y=new ct(new Ve(g+.35,.5,6,48),n.brass);y.position.z=f,this.root.add(y)}let a=new ct(new oe(2.2,2.4,200),n.iron);a.position.set(0,24+.8,-10),this.root.add(a);let o=new ct(new oe(4,3,190),n.iron);o.position.set(0,-24-.5,-10),this.root.add(o);let l=new Ne({map:dy(this.side==="allied"?"H.M.A. LEVIATHAN":"LEVIATHAN"),transparent:!0,fog:!0});for(let f of[-1,1]){let g=new Qt(24.2,24.2,70,24,1,!0,f>0?Math.PI*.42:Math.PI*1.42,Math.PI*.16);g.rotateX(Math.PI/2);let y=new ct(g,l);y.position.z=-30,f<0&&(y.scale.z=-1),this.root.add(y)}{let g=new Ur(new vn(.9,10),n.glow,56),y=new Kt,p=0;for(let m of[-1,1])for(let _ of[.18,-.12])for(let v=0;v<14;v++){let w=-95+v*11,T=this.hullR(w)+.1,b=_;y.compose(Jt(m*Math.cos(b)*T,Math.sin(b)*T,w),new ve().setFromEuler(new Pe(0,m*Math.PI/2,0)),Jt(1,1,1)),g.setMatrixAt(p++,y)}this.root.add(g)}this.stacks=[];for(let f=0;f<3;f++){let g=new ct(new Qt(1.6,2,12,16),n.iron);g.position.set((f-1)*6,29,40+f*3),this.root.add(g);let y=new ct(new Ve(1.7,.3,6,16),n.brass);y.rotation.x=Math.PI/2,y.position.set((f-1)*6,34,40+f*3),this.root.add(y),this.stacks.push(Jt((f-1)*6,24+11.5,40+f*3))}let c=new Ne({map:fy(this.side==="allied"?"gb":"de-balken"),transparent:!0,fog:!0});for(let f=0;f<4;f++){let g=new Yt;g.rotation.z=f*Math.PI/2+Math.PI/4;let y=[[0,0],[0,32],[50,0]],p=new _i;y.forEach((b,E)=>E?p.lineTo(b[0],b[1]):p.moveTo(b[0],b[1]));let m=new ss(p,{depth:1.4,bevelEnabled:!1});m.translate(0,0,-.7),m.rotateY(Math.PI/2);let _=new ct(m,n.hull);_.position.set(0,2,126),g.add(_);let v=new ct(new oe(1.2,30,8),n.iron);v.position.set(0,18,130),g.add(v);let w=new ct(new $e(15,15),c);w.position.set(.8,15,113),w.rotation.y=Math.PI/2,g.add(w);let T=w.clone();T.position.x=-.8,T.rotation.y=-Math.PI/2,g.add(T),this.root.add(g)}let h=[];for(let f=0;f<=14;f++){let g=f/14;h.push(new rt(6.4*Math.sin(Math.PI*Math.min(1,.08+g*.92))*(g>.85?1-(g-.85)*2.5:1)+.3,-14+g*28))}let d=new un(h,20);d.rotateX(Math.PI/2);for(let[f,g]of[[-1,-25],[1,-25],[-1,45],[1,45]]){let y=new Yt;y.position.set(f*43,-5,g),this.root.add(y);let p=new ct(d,n.hull);y.add(p);for(let E=0;E<4;E++){let I=new ct(new Ve(6.5,.45,6,24),n.brass);I.position.z=-9+E*6,y.add(I)}let m=new ct(new Qt(1.1,1.1,22,8),n.iron);m.rotation.z=Math.PI/2,m.position.set(-f*12,3,-4),y.add(m);let _=m.clone();_.position.z=5,_.rotation.y=.3*f,y.add(_);let v=new ct(new Qt(1,1.3,8,10),n.iron);v.position.set(0,8,-4),y.add(v);let w=v.clone();w.position.z=2,y.add(w);let T=new Yt;T.position.z=15.5,y.add(T);for(let E=0;E<4;E++){let I=new ct(new oe(2.2,12,.5),n.prop);I.position.y=6;let z=new Yt;z.rotation.z=E*Math.PI/2,I.rotation.y=.4,z.add(I),T.add(z)}let b=new ct(new He(2,12,8),n.brass);T.add(b),this.parts.push({id:"engine",name:"Engine pod",kind:"engine",phase:1,req:!0,obj:y,pos:y.position.clone(),r:12,hp:150,max:150,prop:T,stack:Jt(0,12.5,-4)})}let u=(f,g,y)=>{let p=new Yt;p.position.copy(f),g<0&&(p.rotation.z=Math.PI),this.root.add(p);let m=new ct(new Qt(3.4,3.8,1.6,16),n.iron);p.add(m);let _=new Yt;_.position.y=1,p.add(_);let v=new ct(new He(2.8,16,10,0,Math.PI*2,0,Math.PI/2),n.brass);_.add(v);let w=new Yt;w.position.y=1.2,_.add(w);let T=new Yt;T.position.z=-3.2,w.add(T);for(let b=0;b<6;b++){let E=new ct(new Qt(.18,.18,5,6),n.iron);E.rotation.x=Math.PI/2;let I=b/6*Math.PI*2;E.position.set(Math.cos(I)*.5,Math.sin(I)*.5,0),T.add(E)}this.parts.push({id:"turret",name:"Gatling turret",kind:"turret",phase:1,req:!1,obj:p,pos:f.clone(),r:4.5,hp:55,max:55,up:g,yaw:_,pitch:w,barrels:T,cool:Math.random()*2,burst:0})};u(Jt(0,24+1.2,-60),1),u(Jt(0,24+1.2,75),1),u(Jt(0,-24-1.2,-45),-1),u(Jt(0,-24-1.2,65),-1);{let f=Jt(16.799999999999997,17.28,10),g=Jt(-24*.7,24*.72,10);u(f,1),u(g,1)}for(let f of[-9,9]){let g=new Yt;g.position.set(f,24+1.5,15),this.root.add(g);let y=new ct(new Qt(2.4,2.8,1.4,12),n.iron);g.add(y);let p=new ct(new Qt(.5,.65,9,10),n.iron);p.position.y=3.6,p.rotation.x=-.6,g.add(p);let m=new ct(new oe(4,2.6,.4),n.brass);m.position.set(0,1.8,-1.5),g.add(m),this.parts.push({id:"flak",name:"Flak gun",kind:"flak",phase:1,req:!1,obj:g,pos:g.position.clone(),r:4,hp:70,max:70,cool:3+Math.random()*3})}{let f=new Yt;f.position.set(0,-24-4.5,15),this.root.add(f);let g=new ct(new oe(18,8,36),n.hull);f.add(g),this.doors=[];for(let p of[-1,1]){let m=new ct(new oe(9,.6,34),n.iron);m.position.set(p*4.5,-4.2,0),f.add(m),this.doors.push({m,s:p})}let y=new ct(new oe(16,.3,1),n.glow);y.position.set(0,-3.9,-17.5),f.add(y),this.parts.push({id:"hangar",name:"Fighter hangar",kind:"hangar",phase:2,req:!0,obj:f,pos:f.position.clone(),r:13,hp:220,max:220})}{let f=new Yt;f.position.set(0,25,-25),f.scale.setScalar(1.5),this.root.add(f);for(let y=0;y<4;y++){let p=y/4*Math.PI*2+Math.PI/4,m=new ct(new Qt(.35,.5,20,6),n.iron);m.position.set(Math.cos(p)*2.2,10,Math.sin(p)*2.2),m.rotation.set(Math.sin(p)*.12,0,-Math.cos(p)*.12),f.add(m)}for(let y=0;y<7;y++){let p=new ct(new Ve(2.6-y*.2,.45,6,18),n.copper);p.rotation.x=Math.PI/2,p.position.y=11+y*1.3,f.add(p)}let g=new ct(new He(2.4,18,12),n.coil);g.position.y=22,f.add(g),this.orb=g,this.parts.push({id:"mast",name:"Lightning mast",kind:"mast",phase:2,req:!0,obj:f,pos:Jt(0,46,-25),r:10,hp:170,max:170})}{let f=new Yt;f.position.set(0,-31,-78),this.root.add(f);let g=[];for(let m=0;m<=12;m++){let _=m/12;g.push(new rt(5.4*Math.sin(Math.PI*Math.min(1,.1+_*.9))+.4,-16+_*32))}let y=new un(g,20);y.rotateX(Math.PI/2),f.add(new ct(y,n.hull));let p=new ct(new Qt(5.6,5.6,18,20,1,!0),n.glow);p.rotation.x=Math.PI/2,p.scale.set(1,1,1),p.position.y=.6,p.scale.y=1,f.add(p),this.shutters=[];for(let m=0;m<8;m++){let _=m/8*Math.PI*2,v=new ct(new oe(4.6,.5,19),n.iron);v.position.set(Math.cos(_)*6.2,Math.sin(_)*6.2+.6,0),v.rotation.z=_+Math.PI/2,f.add(v),this.shutters.push({m:v,a:_})}for(let m of[-8,8])for(let _ of[-3,3]){let v=new ct(new Qt(.5,.5,6,6),n.iron);v.position.set(_,6,m),f.add(v)}this.parts.push({id:"bridge",name:"Armoured bridge",kind:"bridge",phase:3,req:!0,obj:f,pos:f.position.clone(),r:11,hp:280,max:280})}this.root.traverse(f=>{f.isMesh&&(f.frustumCulled=!0)})}place(t){this.baseAlt=t,this.root.position.set(this.center.x+this.radius,t,this.center.z)}targetable(t){return t.hp>0&&t.phase<=this.phase}worldPos(t,e=new C){return e.copy(t.pos).applyMatrix4(this.root.matrixWorld)}hit(t,e,n,i){if(!this.alive||this.dying)return null;let r=this.root.matrixWorld.clone().invert(),a=t.clone().applyMatrix4(r),l=e.clone().applyMatrix4(r).clone().sub(a),c=l.length();l.divideScalar(c||1);let h=null,d=1e9;for(let f of this.parts){if(f.hp<=0)continue;let g=a.clone().sub(f.pos),y=g.dot(l),p=g.lengthSq()-f.r*f.r,m=y*y-p;if(m<0)continue;let _=-y-Math.sqrt(m);_<0||_>c||_>d||(d=_,h=f)}let u=1e9;for(let f=0;f<=6;f++){let g=c*f/6,y=a.clone().addScaledVector(l,g),p=this.hullR(y.z);if(p>0&&y.x*y.x+y.y*y.y<p*p){u=g;break}}if(h&&d<=u+2){let f=a.clone().addScaledVector(l,d).applyMatrix4(this.root.matrixWorld);return this.targetable(h)?(h.hp-=n,h.flash=.1,h.hp<=0&&this.destroyPart(h,i),{pos:f,part:h}):{pos:f,armour:!0}}return u<1e9?{pos:a.clone().addScaledVector(l,u).applyMatrix4(this.root.matrixWorld),armour:!0}:null}destroyPart(t,e){let n=this.game,i=this.worldPos(t);n.fx.explosion(i,t.kind==="turret"||t.kind==="flak"?.8:1.6),n.sound("boom",i),t.obj.traverse(a=>{a.isMesh&&(a.material=this.M.char)}),t.prop&&(t.prop.visible=!1),t.kind==="mast"&&(this.orb.visible=!1),this.fires.push({part:t,t:0}),n.message(`${t.name} destroyed`,"good"),e&&n.stats.parts++,this.climb=120,this.ballastT=4,this.parts.filter(a=>a.req&&a.phase===this.phase&&a.hp>0).length||(this.phase<3?(this.phase++,n.message(this.phase===2?"Engines out! The hangar and the lightning mast are exposed":"The bridge shutters are open: hit the bridge!","big"),n.sound("horn",i)):this.die())}die(){this.dying=.001,this.game.message("The Leviathan is going down!","big"),this.game.sound("horn",this.root.position)}partsLeft(){return this.parts.filter(t=>t.req&&t.hp>0).length}update(t){let e=this.game;if(this.dying){this.dying+=t,this.root.rotation.x=Math.max(-.5,this.root.rotation.x-t*.03),this.root.position.y-=t*(4+this.dying*2.2),this.root.rotation.z+=t*.01;for(let u=0;u<3;u++){let f=Jt((Math.random()-.5)*30,(Math.random()-.2)*30,(Math.random()-.5)*240).applyMatrix4(this.root.matrixWorld);e.fx.engineSmoke(f,Jt(0,-5,0),1,!0)}if(Math.random()<t*2){let u=Jt((Math.random()-.5)*40,(Math.random()-.5)*30,(Math.random()-.5)*220).applyMatrix4(this.root.matrixWorld);e.fx.explosion(u,2.2),e.sound("boom",u)}(this.dying>14||this.root.position.y<700)&&(this.alive=!1,this.root.visible=!1),this.root.updateMatrixWorld();return}let n=this.parts.filter(u=>u.kind==="engine"&&u.hp>0).length;this.speed=6+4*n,this.angle+=this.speed/this.radius*t;let i=this.root.position.y;if(this.climb>0){let u=Math.min(this.climb,t*9);this.climb-=u,this.root.position.y+=u}this.root.position.x=this.center.x+Math.cos(this.angle)*this.radius,this.root.position.z=this.center.z+Math.sin(this.angle)*this.radius,this.root.rotation.set(0,-this.angle,0),this.vel=Jt(-Math.sin(this.angle),0,Math.cos(this.angle)).multiplyScalar(this.speed*this.radius/this.radius),this.vel.y=(this.root.position.y-i)/Math.max(t,1e-4);let r=Jt(-Math.sin(this.angle),0,Math.cos(this.angle));this.root.quaternion.setFromUnitVectors(Jt(0,0,-1),r),this.root.updateMatrixWorld();let a=e.time;if(this.ballastT>0){this.ballastT-=t;for(let u=0;u<2;u++)e.fx.water(Jt((Math.random()-.5)*16,-this.R-2,(Math.random()-.5)*120).applyMatrix4(this.root.matrixWorld))}if(Math.random()<t*6){let u=this.stacks[Math.floor(Math.random()*3)].clone().applyMatrix4(this.root.matrixWorld);e.fx.steam(u,Jt(0,4,0).add(this.vel.clone().multiplyScalar(.3)),7)}for(let u of this.parts)u.flash>0&&(u.flash-=t),!(u.hp<=0)&&(u.prop&&(u.prop.rotation.z+=t*9,Math.random()<t*3&&e.fx.steam(u.stack.clone().applyMatrix4(u.obj.matrixWorld),Jt(0,3,0),4)),u.kind==="turret"&&this.turret(u,t),u.kind==="flak"&&this.flakGun(u,t));let o=this.root.matrixWorld.clone().invert();for(let u of e.planes){if(!u.alive||u.F.pos.distanceTo(this.root.position)>170)continue;let f=u.F.pos.clone().applyMatrix4(o),g=this.hullR(f.z);g>0&&f.x*f.x+f.y*f.y<(g+1.5)*(g+1.5)&&(e.fx.explosion(u.F.pos,1.2,u.F.vel),e.sound("boom",u.F.pos),u.falling||e.kill(u,null,"crash"),u.alive=!1,u.model.root.visible=!1,u.isPlayer&&e.message("You flew into the Leviathan","bad"))}for(let u of this.fires)if(u.t+=t,Math.random()<t*14){let f=this.worldPos(u.part);e.fx.engineSmoke(f.add(Jt((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)),this.vel,1,!0)}let l=this.phase>=3?1:0;for(let u of this.shutters){let f=l;u.m.position.set(Math.cos(u.a)*(6.2+f*2.2),Math.sin(u.a)*(6.2+f*2.2)+.6,f*3)}let c=this.parts.find(u=>u.kind==="hangar"),h=c.hp>0&&this.launchT<3;for(let u of this.doors)u.m.rotation.z+=((h?u.s*.9:0)-u.m.rotation.z)*Math.min(1,t*2);if(c.hp>0&&(this.launchT-=t,this.launchT<=0&&(this.launchT=this.phase===1?40:32,e.countSide(this.side)<3&&(this.phase>1||(this.launched=(this.launched||0)+1)<=3)))){let u=this.worldPos(c).add(Jt(0,-8,0));e.spawnEscort(u,this.vel)}let d=this.parts.find(u=>u.kind==="mast");if(d.hp>0&&this.phase>=2){let u=this.worldPos(d).add(Jt(0,11,0));this.orb.scale.setScalar(1+Math.sin(a*9)*.08+this.zapCharge*.5);let f=null,g=340;for(let y of e.planes){if(!y.alive||y.side===this.side||y.falling)continue;let p=y.F.pos.distanceTo(u);p<g&&(g=p,f=y)}Math.random()<t*2&&e.fx.spark(u.clone().add(Jt((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8)),[.6,.85,1],3),this.zapT-=t,f&&this.zapT<1.2?(this.zapCharge=Math.min(1,this.zapCharge+t),this.zapT>1.1&&e.sound("charge",u)):this.zapCharge=Math.max(0,this.zapCharge-t),this.zapT<=0&&(this.zapT=3.2,f&&(e.lightning(u,f.F.pos.clone()),e.damagePlane(f,10,f.F.pos.clone(),null,"zap")))}this.root.updateMatrixWorld()}turret(t,e){let n=this.game,i=this.worldPos(t),r=Jt(0,t.up,0).applyQuaternion(this.root.quaternion);t.cool-=e;let a=ca(n,{side:this.side,F:{vel:this.vel}},i,c=>c.dot(r)>-.05,520,.3+.12*(n.settings.difficulty||0),520);if(!a){t.barrels.rotation.z+=e*1;return}let o=new ve().copy(this.root.quaternion).invert(),l=a.dir.clone().applyQuaternion(o);t.up<0&&(l.y=-l.y,l.x=-l.x),t.yaw.rotation.y=Math.atan2(-l.x,-l.z),t.pitch.rotation.x=Math.asin(Math.max(-1,Math.min(1,l.y))),t.burst>0?(t.burst-=e,t.barrels.rotation.z+=e*30,t.fireT=(t.fireT||0)-e,t.fireT<=0&&(t.fireT=1/9,n.spawnBullet(i.clone().addScaledVector(a.dir,7),a.dir.clone().multiplyScalar(520).add(this.vel),this.side,null,1.2,[1,.55,.3]),n.sound("turret",i))):t.cool<=0&&(t.cool=2.8+Math.random()*2,t.burst=1)}flakGun(t,e){let n=this.game;if(t.cool-=e,t.cool>0)return;t.cool=3.2+Math.random()*2;let i=this.worldPos(t),r=null,a=1600;for(let h of n.planes){if(!h.alive||h.side===this.side||h.falling)continue;let d=h.F.pos.distanceTo(i);d<a&&d>120&&(a=d,r=h)}if(!r)return;let o=a/450,l=30+a*.05,c=r.F.pos.clone().addScaledVector(r.F.vel,o).add(Jt((Math.random()-.5)*l,(Math.random()-.5)*l,(Math.random()-.5)*l));n.flakBurst(c,o),n.sound("flakgun",i)}dispose(){this.game.scene.remove(this.root)}},fa=class{constructor(t,e,n){this.game=t,this.side=n,this.alive=!0,this.burning=0,this.hp=40,this.root=new Yt,this.root.position.copy(e),t.scene.add(this.root);let i=new Fe({color:n==="central"?11051146:12104866,roughness:.85,side:_e}),r=[];for(let d=0;d<=20;d++){let u=d/20;r.push(new rt(Math.max(.2,8*Math.sin(Math.PI*Math.pow(u,.8))*(1-u*.3)),-14+u*30))}let a=new un(r,24);a.rotateX(Math.PI/2),this.env=new ct(a,i),this.root.add(this.env);for(let d=0;d<3;d++){let u=new ct(new He(3.2,12,8),i);u.scale.set(1,1,2.2);let f=d/3*Math.PI*2+Math.PI/2;u.position.set(Math.cos(f)*6.5,Math.sin(f)*6.5,12),this.root.add(u)}let o=me(128,128);dl(o.getContext("2d"),64,64,56,n==="central"?"de-pattee":"fr");let l=new ct(new $e(6,6),new Ne({map:ge(o),transparent:!0}));l.position.set(8.2,0,0),l.rotation.y=Math.PI/2,this.root.add(l);let c=new ct(new oe(1.6,1.2,1.6),new Fe({color:6965802}));c.position.set(0,-14,0),this.root.add(c);let h=[];for(let[d,u]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])h.push(Jt(d,-13.4,u),Jt(d*6,-5,u*8));h.push(Jt(0,-14.6,0),Jt(0,-e.y+0,60)),this.root.add(new jn(new te().setFromPoints(h),new Dn({color:3355443}))),this.root.rotation.y=Math.random()*Math.PI,this.flakT=2+Math.random()*3,this.chutes=[]}hit(t,e,n,i,r){if(!this.alive||this.burning)return null;let a=this.root.position,o=e.clone().sub(t),l=o.length();o.divideScalar(l||1);let c=t.clone().sub(a),h=c.dot(o),d=r?22:12,u=h*h-(c.lengthSq()-d*d);if(u<0)return null;let f=-h-Math.sqrt(u);return f<0||f>l?null:(this.hp-=n,(r||this.hp<=0||Math.random()<.06*n)&&this.ignite(),{pos:t.clone().addScaledVector(o,Math.max(0,f))})}ignite(){let t=this.game;this.burning=.001,t.sound("whoomph",this.root.position),t.message("Balloon flamed!","good"),t.stats.balloons++;for(let e=0;e<2;e++)this.chutes.push({pos:this.root.position.clone().add(Jt(e*2-1,-14,0)),vel:Jt((Math.random()-.5)*3,-18,(Math.random()-.5)*3),t:0,mesh:null})}update(t){let e=this.game,n=this.root.position;if(this.root.rotation.z=Math.sin(e.time*.4+n.x)*.03,this.burning){this.burning+=t;for(let i=0;i<3;i++)e.fx.engineSmoke(n.clone().add(Jt((Math.random()-.5)*14,(Math.random()-.5)*10+4,(Math.random()-.5)*24)),Jt(0,4,0),1,!0);this.env.scale.setScalar(Math.max(.1,1-this.burning*.18)),this.root.position.y-=t*(6+this.burning*6),this.burning>6&&(this.alive=!1,this.root.visible=!1)}else if(this.flakT-=t,this.flakT<=0&&e.mission&&e.mission.flak){this.flakT=1.6+Math.random()*1.6;for(let i of e.planes){if(!i.alive||i.side===this.side)continue;let r=i.F.pos.distanceTo(n);if(r<1500){let a=25+r*.035,o=i.F.pos.clone().addScaledVector(i.F.vel,.6+Math.random()*.6).add(Jt((Math.random()-.5)*a,(Math.random()-.5)*a,(Math.random()-.5)*a));e.flakBurst(o,.5);break}}}for(let i of this.chutes){if(i.t+=t,!i.mesh){i.mesh=new Yt;let a=new ct(new He(3,12,6,0,Math.PI*2,0,Math.PI/2),new Fe({color:15789280,side:_e}));a.position.y=5,i.mesh.add(a);let o=new ct(new oe(.5,1.6,.4),new Fe({color:4866096}));i.mesh.add(o),e.scene.add(i.mesh)}let r=i.t>1.2;i.vel.y+=((r?-5:-30)-i.vel.y)*Math.min(1,t*(r?1.5:.5)),i.pos.addScaledVector(i.vel,t),i.mesh.position.copy(i.pos),i.mesh.children[0].scale.setScalar(r?Math.min(1,(i.t-1.2)*2):.05)}}dispose(){this.game.scene.remove(this.root);for(let t of this.chutes)t.mesh&&this.game.scene.remove(t.mesh)}};var ie=(s,t,e)=>new C(s,t,e),Ei=new C,zs=new C,au=new Kt,ou=[{noseColor:"#b3221c"},{tailColor:"#e7c23a"},{noseColor:"#f2efe6",tailColor:"#111111"},{bands:["#111","#f2efe6"]},{noseColor:"#2b4a8a"},{tailColor:"#b3221c",noseColor:"#b3221c"}],pa=["A","B","C","D","E","F","K","M","R","S"],py=1,_l=class{constructor(t,e,n,i={}){this.id=py++,this.game=t,this.type=e,this.spec=Se[e],this.side=n,this.isPlayer=!!i.player,this.role=i.role||"fighter";let r=Object.assign({},i.livery||{});this.isPlayer?(r.number="9",r.player=!0):r.number||(r.number=n==="central"?String(1+Math.floor(Math.random()*8)):pa[Math.floor(Math.random()*pa.length)]),this.model=Os(this.spec,r),t.scene.add(this.model.root),this.F=new oa(this.spec),this.ctl={x:0,y:0,rud:0},this.hpMax=this.spec.hp,this.hp=this.hpMax,this.alive=!0,this.falling=!1,this.burning=0,this.fallT=0,this.gunT=0,this.gunI=0,this.ammo=this.spec.ammo*Math.max(1,this.spec.gunsCount),this.firing=!1,this.rockets=0,this.kills=0,this.lastHitBy=null,this.smokeT=0,this.hitFlash=0,this.ai=this.isPlayer?null:new la(this,i.skill==null?.5:i.skill,this.role),this.gunners=[],this.spec.rearGun&&this.gunners.push({at:this.model.parts.observer||this.model.parts.gunner,spec:this.spec.rearGun,t:0,burst:0}),this.spec.noseGun&&this.gunners.push({at:this.model.parts.observer,spec:this.spec.noseGun,t:0,burst:0,nose:!0}),this.spec.id==="gotha"&&this.model.parts.gunner&&(this.gunners[0].at=this.model.parts.gunner),this.label=this.spec.short}sync(t,e,n){let i=this.model.root;i.position.copy(this.F.pos),i.quaternion.copy(this.F.q),sa(this.model,{roll:this.ctl.x,pitch:this.ctl.y,yaw:this.ctl.rud+this.F.w.y*-.3,rpm:this.F.rpm},t,{time:e,close:n,dist:this.isPlayer?0:this.F.pos.distanceTo(this.game.cam.position)})}remove(){this.game.scene.remove(this.model.root)}},ma=class{constructor(t,e,n){this.renderer=t,this.settings=e,this.audio=n,this.scene=new is,this.cam=new Be(62,16/9,.25,3e4),this.sky=new ha(this.scene,e.quality,t),this.fx=new da(this.scene,e.quality),this.planes=[],this.bullets=[],this.rockets=[],this.balloons=[],this.boss=null,this.bolts=[],this.flakShells=[],this.warm=new Set,this.messages=[],this.time=0,this.state=null,this.camMode="chase",this.look=!1,this.camPos=new C,this.camQ=new ve,this.shake=0,this.input={x:0,y:0,rud:0,fire:!1,throttle:.85,rocket:!1},this.boltMat=new Dn({color:12577023,transparent:!0,opacity:1,fog:!1})}clear(){for(let t of this.planes)t.remove();this.planes=[];for(let t of this.balloons)t.dispose();this.balloons=[],this.boss&&this.boss.dispose(),this.boss=null;for(let t of this.bolts)this.scene.remove(t.line);this.bolts=[],this.bullets=[],this.rockets=[],this.flakShells=[],this.fx.clear(),this.messages=[]}addPlane(t,e,n,i,r={}){let a=new _l(this,t,e,r);return a.F.place(n,i,a.spec.vmax*(r.speedK||.82)),a.sync(0,0),this.planes.push(a),a}countSide(t){return this.planes.filter(e=>e.alive&&!e.falling&&e.side===t).length}start(t){this.clear(),this.def=t,this.mission=t,this.time=0,this.over=null,this.overT=0,this.stats={kills:0,shots:0,hits:0,parts:0,balloons:0,through:0,damageTaken:0},this.side=t.side,this.enemySide=t.side==="allied"?"central":"allied",this.sky.set(t.time||"morning",t.clouds==null?1:t.clouds),this.sky.setGroundPlain(this.settings.ground==="plain");let e=t.alt||1600,n=t.obj||{kind:"destroy"},i=this.addPlane(t.plane,this.side,ie(0,e,0),0,{player:!0,livery:t.livery,speedK:.85});this.player=i,i.F.throttle=.85,this.input.throttle=.85,(n.kind==="boss"||n.kind==="intercept")&&(i.ammo*=3),t.rockets&&i.spec.rockets&&(i.rockets=i.spec.rockets,i.model.parts.rockets.visible=!0);let r=0;for(let o of t.friends||[])for(let l=0;l<o.n;l++){let c=r++,h=c%2?-1:1,d=Math.floor(c/2)+1,u=ie(h*32*d,-4*d,28*d),f=this.addPlane(o.type,this.side,u.clone().add(ie(0,e,0)),0,{role:"wing",skill:o.skill,livery:Object.assign({},this.friendLivery(o.type),o.livery||{})});f.ai.slot=u,f.wingman=!0}let a=t.obj||{kind:"destroy"};this.obj=a,this.waveI=0,this.waveT=0,this.waves=(t.waves||[]).map(o=>Object.assign({spawned:!1},o));for(let o of this.waves){o.livs=[];for(let l of o.enemies)for(let c=0;c<l.n;c++)o.livs.push(Object.assign({},this.enemyLivery(l.type),l.livery||{},l.red?{top:"#9b1b18",under:"#9b1b18",streak:!1}:{},{number:this.side==="allied"?String(1+Math.floor(Math.random()*8)):pa[Math.floor(Math.random()*pa.length)]}))}for(let o of this.waves){let l=0;for(let c of o.enemies)for(let h=0;h<c.n;h++){let d=o.livs[l++],u=c.type+JSON.stringify(d);this.warm.has(u)||(this.warm.add(u),Os(Se[c.type],d))}}if(a.kind==="escort"){this.escortees=[];for(let o=0;o<a.n;o++){let l=this.addPlane(a.type,this.side,ie(-60+o*120,e-60,-350),0,{role:"escortee",skill:.4,livery:this.friendLivery(a.type)});l.ai.path=[ie(-400,e-60,-2400),ie(1600,e-60,-2600),ie(1800,e-60,-600),ie(-200,e-60,-400)],this.escortees.push(l)}}if(a.kind==="intercept"){this.bombers=[],this.londonDir=ie(0,0,1);for(let o=0;o<a.n;o++){let l=this.addPlane(a.type,this.enemySide,ie(-500+o*260,e+150-o*40,-3200-o*150),Math.PI,{role:"bomber",skill:.5,livery:this.enemyLivery(a.type)});l.ai.path=[ie(-500+o*260,e+150,12e3)],this.bombers.push(l)}this.londonZ=3600}if(a.kind==="balloons"){let o=a.enemy==="central"?"central":"allied";for(let l=0;l<a.n;l++)this.balloons.push(new fa(this,ie(-1400+l*900+(Math.random()-.5)*200,700+Math.random()*120,-2600-l%2*500),o))}if(a.kind==="boss"){this.boss=new hs(this,t.bossSide||this.enemySide,this.settings.quality),this.boss.center.set(0,0,-3600),this.boss.radius=2600,this.boss.angle=Math.PI*.5,this.boss.place(e+150);for(let o=0;o<2;o++)this.spawnEscort(ie(-200+o*400,e+250,-1800),ie(0,0,0),!0)}this.timer=a.time||a.limit||0,this.camPos.copy(i.F.pos).add(ie(0,4,16)),this.camQ.copy(i.F.q),this.message(t.goal||"Shoot down the enemy","goal"),this.state="play"}friendLivery(t){let e=Se[t];return this.side!==e.side?{marking:this.side==="allied"?"gb":"de-pattee",rudder:this.side==="allied"?"gb":"de"}:{}}enemyLivery(t){let e=Se[t],n={};return e.side==="central"&&!e.bomber&&(n=Object.assign({},ou[Math.floor(Math.random()*ou.length)])),e.side!==this.enemySide&&(n=Object.assign(n,{marking:this.enemySide==="allied"?"gb":"de-pattee",rudder:this.enemySide==="allied"?"gb":"de",fuselageRoundel:this.enemySide==="allied"})),n}spawnWave(t){let e=this.player,n=e?e.F.pos:ie(0,1600,0),i=e?e.F.forward(Ei).setY(0).normalize():ie(0,0,-1),r=Math.atan2(-i.x,-i.z)+(Math.random()-.5)*1.4,a=1700+Math.random()*700,o=ie(-Math.sin(r)*a,0,-Math.cos(r)*a).add(n);o.y=Math.max(900,n.y+(Math.random()-.3)*300);let l=0;for(let c of t.enemies)for(let h=0;h<c.n;h++){let d=ie((l%2?-1:1)*40*Math.ceil(l/2),(Math.random()-.5)*40,30*l),u=t.livs&&t.livs[l]||Object.assign({},this.enemyLivery(c.type),c.livery||{}),f=this.addPlane(c.type,this.enemySide,o.clone().add(d),r+Math.PI,{role:c.bomber?"bomber":"fighter",skill:(c.skill||.5)*(this.settings.difficulty===0?.7:this.settings.difficulty===2?1.2:1),livery:u});c.bomber&&(f.ai.path=[ie(o.x+200,o.y,o.z+4e3),ie(o.x-2500,o.y,o.z+2e3),ie(o.x,o.y,o.z-1e3)]),l++}this.message(t.enemies.map(c=>`${c.n} ${Se[c.type].short}${c.n>1?"s":""}`).join(" and ")+" sighted","warn"),this.sound("whistle")}spawnEscort(t,e,n){let r=(this.boss&&this.boss.side==="allied"?["camel","se5a"]:["d7","dr1"])[Math.floor(Math.random()*2)],a=this.addPlane(r,this.boss?this.boss.side:this.enemySide,t,Math.random()*6.28,{role:"fighter",skill:.42*(this.settings.difficulty===0?.7:this.settings.difficulty===2?1.2:1),livery:this.enemyLivery(r),speedK:.9});a.F.vel.add(e),a.escort=!0,n||this.message("The hangar launched a fighter","warn")}message(t,e="info"){this.messages.push({text:t,kind:e,t:0}),this.messages.length>5&&this.messages.shift()}sound(t,e){if(!this.audio)return;let n=0;e&&this.cam&&(n=e.distanceTo(this.cam.position)),this.audio.play(t,n)}spawnBullet(t,e,n,i,r,a,o=!0){this.bullets.push({pos:t.clone(),prev:t.clone(),vel:e,side:n,owner:i,dmg:r,t:0,life:1.7,tracer:o,color:a})}fireGuns(t,e){let n=t.spec;if(!n.gunsCount||(t.gunT-=e,!t.firing||t.isPlayer&&t.ammo<=0))return;let i=1/(n.rof*n.gunsCount);for(;t.gunT<=0;){t.gunT+=i;let r=t.model.parts.muzzles[t.gunI%t.model.parts.muzzles.length];t.gunI++;let a=r.clone().applyMatrix4(t.model.root.matrixWorld),o=t.F.forward(new C),l=t.isPlayer?.0045:.012+(1-t.ai.skill)*.02,c=t.F.pos.clone().addScaledVector(o,150).sub(a).normalize();c.x+=(Math.random()-.5)*l,c.y+=(Math.random()-.5)*l,c.z+=(Math.random()-.5)*l;let h=c.normalize().multiplyScalar(n.bulletSpeed).add(t.F.vel),d=t.isPlayer?t.gunI%2===0:t.gunI%3===0;this.spawnBullet(a,h,t.side,t,t.isPlayer?1.6:1.3,t.side==="allied"?[1,.78,.35]:[1,.62,.3],d),t.isPlayer&&(this.settings.unlimitedAmmo||t.ammo--,this.stats.shots++,this.shake=Math.max(this.shake,.12)),t.gunI%2===0&&this.fx.muzzle(a,t.F.vel,o),(t.isPlayer||t.gunI%2===0)&&this.sound(t.isPlayer?"gun":"gunfar",a),t.gunT>.5&&(t.gunT=0)}}fireRockets(t){if(!(t.rockets<=0)){for(let e=0;e<2&&t.rockets>0;e++){t.rockets--;let n=t.rockets%2?-1:1,i=ie(n*2.3,0,-.5).applyMatrix4(t.model.root.matrixWorld),r=t.F.forward(new C),a=r.clone().add(t.F.up(new C).multiplyScalar(.03)).normalize();this.rockets.push({pos:i,vel:a.multiplyScalar(130).add(t.F.vel),t:0,side:t.side,owner:t})}this.sound("rocket",t.F.pos),t.rockets<=0&&t.model.parts.rockets&&(t.model.parts.rockets.visible=!1)}}flakBurst(t,e){this.flakShells.push({at:t,t:e})}lightning(t,e){let n=[];for(let o=0;o<=10;o++){let l=t.clone().lerp(e,o/10);o&&o<10&&l.add(ie((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12)),n.push(l)}let r=[];for(let o=0;o<10;o++)r.push(n[o],n[o+1]);let a=new jn(new te().setFromPoints(r),this.boltMat.clone());a.renderOrder=9,this.scene.add(a),this.bolts.push({line:a,t:0});for(let o of n)this.fx.spark(o,[.7,.9,1],6);this.sound("zap",e)}damagePlane(t,e,n,i,r){if(!t.alive||t.falling){t.alive&&t.falling&&(t.hp-=e);return}t.isPlayer&&(e*=[.35,.6,1][this.settings.difficulty==null?1:this.settings.difficulty],this.stats.damageTaken+=e,this.shake=Math.max(this.shake,.35),t.hitFlash=.25,this.sound("hit",n)),t.hp-=e,t.lastHitBy=i||t.lastHitBy;let a=n.clone().applyMatrix4(au.copy(t.model.root.matrixWorld).invert()),o=null,l=1e9;for(let u of t.model.parts.hit){let f=a.distanceTo(u.p)-u.r;f<l&&(l=f,o=u)}let c=t.F.dmg,h=e/(t.hpMax*.4),d=o?o.name:"body";d.startsWith("engine")?(c.engine=Math.min(1.2,c.engine+h*1.3),c.engine>=1&&!t.F.engineOut&&(t.F.engineOut=!0,t.isPlayer&&this.message("Engine hit! It's seized","bad")),Math.random()<.04*e&&this.ignite(t,i)):d==="fuel"?Math.random()<.07*e&&this.ignite(t,i):d==="pilot"?(c.pilot+=h*.9,c.pilot>=1&&!t.isPlayer&&this.kill(t,i,"pilot")):d==="wingL"||d==="wingR"?(c[d]=Math.min(1,c[d]+h*.8),this.fx.fabric(n,t.F.vel)):d==="tail"&&(c.tail=Math.min(1,c.tail+h),this.fx.fabric(n,t.F.vel)),i&&i.isPlayer&&(this.stats.hits++,this.hitMarker=.12),t.hp<=0&&this.kill(t,i,Math.random()<.4?"fire":"break")}ignite(t,e){if(!(t.burning||t.falling)){if(t.isPlayer&&(this.settings.difficulty||0)<2){t.onFire||(t.onFire=7,this.message("Fire! Dive hard to blow it out","bad"),this.sound("alarm"));return}t.burning=.001,this.kill(t,e,"fire")}}kill(t,e,n){if(t.falling||!t.alive)return;t.falling=!0,t.fallT=0,t.firing=!1,n==="crash"&&(t.crashed=!0),n==="fire"&&(t.burning=t.burning||.001),n==="break"&&Math.random()<.5&&(t.F.dmg.wingL=1,this.fx.explosion(t.F.pos,.5,t.F.vel)),n==="pilot"&&(t.F.dmg.pilot=1),t.F.dead=!0;let i=e||t.lastHitBy;i&&i.side!==t.side&&(i.kills++,i.isPlayer?(this.stats.kills++,this.message(`${t.spec.short} shot down!`,"good"),this.sound("kill")):i.wingman&&this.message(["Wingman: got one!","Wingman: he's going down!","Wingman: that's one for Flight Nine!"][Math.floor(Math.random()*3)],"info")),t.isPlayer?(this.message(n==="fire"?"You're on fire!":"You're going down!","bad"),this.sound("alarm")):t.side===this.side&&this.message(`${t.wingman?"Wingman":t.spec.short} down`,"bad"),this.obj.kind==="intercept"&&t.role==="bomber"&&this.message(`Gotha down! ${this.bombers.filter(r=>r.alive&&!r.falling).length} left`,"good")}update(t,e){if(this.state!=="play"&&this.state!=="end")return;this.time+=t;let n=t>1/45?2:1,i=t/n,r=this.player;r&&r.alive&&!r.falling&&(r.ctl.x=e.x,r.ctl.y=e.y,r.ctl.rud=e.rud,r.F.throttle=e.throttle,r.firing=e.fire,e.rocketTap&&(this.fireRockets(r),e.rocketTap=!1));for(let a of this.planes)a.ai&&a.alive&&!a.falling&&a.ai.update(t,this);for(let a=0;a<n;a++)for(let o of this.planes)o.alive&&o.F.step(i,o.ctl,o.isPlayer?this.settings.assist:1);for(let a of this.planes)if(a.alive){if(a.sync(t,this.time,a.isPlayer&&this.camMode==="cockpit"),a.model.root.updateMatrixWorld(),a.falling||(this.fireGuns(a,t),this.gunnersUpdate(a,t)),a.onFire>0&&!a.falling){let o=a.F.speed>a.spec.vmax*.95||Math.abs(a.F.beta)>.14;if(a.onFire-=t*(o?2.2:.6),a.hp-=t*2.5,Math.random()<t*30){let l=a.model.parts.exhausts[0].clone().applyMatrix4(a.model.root.matrixWorld);this.fx.engineSmoke(l,a.F.vel,1,!0)}a.hp<=0?(a.burning=.001,this.kill(a,a.lastHitBy,"fire")):a.onFire<=0&&(a.onFire=0,this.message("The fire is out!","good"))}this.planeFx(a,t),a.F.pos.y<30&&(a.falling||this.kill(a,null,"crash"),this.fx.explosion(a.F.pos,1),a.alive=!1,a.model.root.visible=!1),a.falling&&(a.fallT+=t,(a.fallT>30||a.F.pos.y<120)&&a.alive&&a.F.pos.y>30&&(a.alive=!1,a.model.root.visible=!1))}this.updateBullets(t),this.updateRockets(t);for(let a of this.flakShells)if(a.t-=t,a.t<=0){this.fx.flak(a.at),this.sound("flak",a.at);for(let o of this.planes)if(o.alive&&!o.falling&&o.F.pos.distanceTo(a.at)<24){let l=o.F.pos.distanceTo(a.at);this.damagePlane(o,(24-l)*.55,o.F.pos.clone(),null,"flak")}}this.flakShells=this.flakShells.filter(a=>a.t>0);for(let a of this.balloons)a.update(t);this.boss&&this.boss.update(t);for(let a of this.bolts)a.t+=t,a.line.material.opacity=Math.max(0,1-a.t*4);this.bolts=this.bolts.filter(a=>a.t>.3?(this.scene.remove(a.line),!1):!0),this.missionUpdate(t);for(let a of this.messages)a.t+=t;this.messages=this.messages.filter(a=>a.t<(a.kind==="goal"?6:4.5)),this.hitMarker>0&&(this.hitMarker-=t),r&&r.hitFlash>0&&(r.hitFlash-=t),this.updateCamera(t),this.sky.update(this.cam,t),this.fx.update(t,this.cam,this.bullets),this.cloudIn=this.sky.insideCloud(this.cam.position),this.audio&&this.audio.update(t,this)}gunnersUpdate(t,e){for(let n of t.gunners){if(!n.at)continue;let i=n.at.obj.getWorldPosition(new C).add(ie(0,.4,0)),r=t.F.forward(new C),a=t.F.up(new C),o=n.nose?c=>c.dot(r)>.1:n.spec.arc==="tunnel"?c=>c.dot(r)<.2:c=>c.dot(a)>-.2&&c.dot(r)<.94;n.t-=e;let l=ca(this,t,i,o,420,t.ai?.45+t.ai.skill*.3:.5,740);if(!l){n.burst=0;continue}if(n.at.obj.userData.gun){let c=l.dir.clone().applyQuaternion(t.F.q.clone().invert());n.at.obj.userData.gun.rotation.set(Math.asin(Math.max(-1,Math.min(1,c.y))),Math.atan2(-c.x,-c.z),0),n.at.head.rotation.y=Math.atan2(-c.x,-c.z)*.6}n.burst>0?(n.burst-=e,n.t<=0&&(n.t=1/9,this.spawnBullet(i.clone().addScaledVector(l.dir,1.2),l.dir.clone().multiplyScalar(740).add(t.F.vel),t.side,t,1.1,[1,.7,.35],Math.random()<.4),Math.random()<.5&&this.sound("gunfar",i))):Math.random()<e*.9&&(n.burst=.6+Math.random()*.8)}}planeFx(t,e){let n=t.F;t.smokeT-=e;let i=t.model.parts.exhausts;if(!i.length)return;let r=this.cam.position.distanceTo(n.pos);if(!(r>2500)&&t.smokeT<=0){t.smokeT=t.burning?.03:.07+r*8e-5;let a=i[Math.floor(Math.random()*i.length)].clone().applyMatrix4(t.model.root.matrixWorld);t.burning?(this.fx.engineSmoke(a,n.vel,1,!0),t.burning+=e):n.dmg.engine>.25||n.engineOut?this.fx.engineSmoke(a,n.vel,Math.min(1,n.dmg.engine),!1):n.rpm>.4&&r<400&&this.fx.exhaust(a,n.vel,t.spec.engine.kind==="rotary")}}updateBullets(t){let e=[];for(let n of this.bullets){if(n.t+=t,n.t>n.life)continue;n.prev.copy(n.pos),n.vel.y-=9.81*t*.5,n.pos.addScaledVector(n.vel,t);let i=!1;for(let r of this.planes){if(!r.alive||r.side===n.side||r===n.owner)continue;let a=r.model.radius*1.3;Ei.copy(n.prev).sub(r.F.pos),zs.copy(n.pos).sub(n.prev);let o=zs.length();zs.divideScalar(o||1);let l=-Ei.dot(zs),c=Math.max(0,Math.min(o,l));if(Ei.addScaledVector(zs,c).length()>a)continue;let d=au.copy(r.model.root.matrixWorld).invert(),u=n.prev.clone().applyMatrix4(d),g=n.pos.clone().applyMatrix4(d).clone().sub(u),y=g.length();g.divideScalar(y||1);let p=1e9,m=n.owner&&n.owner.isPlayer?this.settings.assist>=2?1.6:1.3:.9;for(let v of r.model.parts.hit){let w=v.r*m,T=u.clone().sub(v.p),b=T.dot(g),E=b*b-(T.lengthSq()-w*w);if(E<0)continue;let I=-b-Math.sqrt(E);I>=-.5&&I<=y&&I<p&&(p=I)}if(p===1e9)continue;let _=u.addScaledVector(g,Math.max(0,p)).applyMatrix4(r.model.root.matrixWorld);this.damagePlane(r,n.dmg,_,n.owner),this.fx.sparks(_,3),i=!0;break}if(!i)for(let r of this.balloons){let a=r.hit(n.prev,n.pos,n.dmg,!0,!1);if(a){this.fx.sparks(a.pos,2,[1,.6,.3]),i=!0,n.owner&&n.owner.isPlayer&&this.stats.hits++;break}}if(!i&&this.boss&&n.side!==this.boss.side){let r=this.boss.hit(n.prev,n.pos,n.dmg,n.owner&&n.owner.isPlayer);r&&(i=!0,r.armour?(this.fx.sparks(r.pos,2,[1,.9,.6]),n.owner&&n.owner.isPlayer&&Math.random()<.3&&this.sound("ricochet",r.pos)):(this.fx.sparks(r.pos,4),n.owner&&n.owner.isPlayer&&(this.stats.hits++,this.hitMarker=.12)))}i||e.push(n)}this.bullets=e}updateRockets(t){let e=[];for(let n of this.rockets){n.t+=t;let i=n.pos.clone();n.vel.y-=9.81*t*.3,n.pos.addScaledVector(n.vel,t),Math.random()<.8&&this.fx.puff(n.pos,2.2,[.8,.8,.8],1.6),this.fx.spark(n.pos,[1,.7,.3],1.2);let r=n.t>2.8;for(let a of this.balloons)if(a.hit(i,n.pos,50,!0,!0)){r=!0;break}if(!r){for(let a of this.planes)if(a.alive&&!a.falling&&a.side!==n.side&&a.F.pos.distanceTo(n.pos)<9){this.damagePlane(a,60,n.pos.clone(),n.owner),r=!0;break}}!r&&this.boss&&this.boss.side!==n.side&&this.boss.hit(i,n.pos,40,!0)&&(r=!0),r?(this.fx.explosion(n.pos,.5),this.sound("boom",n.pos)):e.push(n)}this.rockets=e}missionUpdate(t){if(this.over){this.overT+=t;return}let e=this.obj,n=this.player;for(let a=0;a<this.waves.length;a++){let o=this.waves[a];if(o.spawned)continue;let l=a===0||this.waves[a-1].spawned&&this.countSide(this.enemySide)===0&&this.waveDelay(t);(o.at!=null&&this.time>=o.at&&(a===0||this.waves[a-1].spawned)||o.after&&l)&&(o.spawned=!0,this.spawnWave(o));break}if(n&&(!n.alive||n.falling)){this.lose(n.crashed?"You crashed.":n.burning?"You went down in flames.":"You were shot down.");return}for(let a of this.planes)!a.alive||a.falling||a.side!==this.enemySide||a.role==="bomber"||(a.F.pos.distanceTo(n.F.pos)>3200?(a.farT=(a.farT||0)+t,a.farT>15&&(a.alive=!1,a.model.root.visible=!1,this.message(`A ${a.spec.short} turned for home`,"info"))):a.farT=0);let i=this.waves.every(a=>a.spawned),r=this.countSide(this.enemySide);if(e.kind==="destroy"&&i&&r===0&&this.time>6&&this.win(),e.kind==="escort"){this.timer=Math.max(0,e.time-this.time);let a=this.escortees.filter(o=>o.alive&&!o.falling).length;a?this.timer<=0&&this.win(`${a} of ${e.n} reconnaissance machines got home with their photographs.`):this.lose("The reconnaissance machines were shot down.")}if(e.kind==="intercept"){this.timer=Math.max(0,e.limit-this.time);for(let o of this.bombers)o.alive&&!o.falling&&!o.through&&o.F.pos.z>this.londonZ&&(o.through=!0,this.stats.through++,this.message("A Gotha got through to London","bad"));let a=this.bombers.filter(o=>o.alive&&!o.falling&&!o.through).length;this.stats.through>e.maxThrough?this.lose("Too many Gothas reached London."):a?this.timer<=0&&this.lose("The raid reached London."):this.win(this.stats.through?`${this.stats.through} Gotha got through, but the raid was broken.`:"Not one Gotha reached London.")}e.kind==="balloons"&&this.balloons.every(a=>a.burning||!a.alive)&&this.win(),e.kind==="kills"&&(this.planes.filter(o=>o.type===e.type&&o.falling&&o.side===this.enemySide).length>=e.n?this.win():r===0&&i&&this.time>8&&this.lose("They got away.")),e.kind==="survive"&&(this.timer=Math.max(0,e.time-this.time),this.timer<=0?this.stats.kills>=(e.kills||0)?this.win("You made it home. Voss did not."):this.lose("You survived, but scored no victory."):r===0&&i&&this.stats.kills>=(e.kills||0)&&this.win("You beat the whole flight.")),e.kind==="boss"&&this.boss&&!this.boss.alive&&this.win("The Leviathan went down in flames.")}waveDelay(t){return this.waveT+=t,this.waveT>4?(this.waveT=0,!0):!1}win(t){this.over||(this.over={win:!0,text:t||this.def.after||"Mission complete."},this.message("Mission complete!","big"),this.sound("win"))}lose(t){this.over||(this.over={win:!1,text:t},this.sound("lose"))}updateCamera(t){let e=this.player;if(!e)return;let n=e.F,i=this.cam,r=this.camMode==="cockpit"?74:62+Math.max(0,n.speed-40)*.12;Math.abs(i.fov-r)>.1&&(i.fov+=(r-i.fov)*Math.min(1,t*3),i.updateProjectionMatrix());let a=e.model.parts.pilot&&e.model.parts.pilot.obj,o=this.look?this.lookTarget():null;if(this.camMode==="cockpit"&&e.alive){a&&(a.visible=!1);let l=e.model.parts.eye.clone().applyMatrix4(e.model.root.matrixWorld);i.position.copy(l),o?(i.up.copy(n.up(Ei)),i.lookAt(o.F?o.F.pos:o)):i.quaternion.copy(n.q)}else{a&&(a.visible=!0);let l=this.camMode==="far"?34:15,c=this.camMode==="far"?7:3.6;this.camQ.slerp(n.q,Math.min(1,t*(e.falling?1.5:4.5)));let h;if(o){let d=o.F?o.F.pos:o,u=d.clone().sub(n.pos).normalize();h=n.pos.clone().addScaledVector(u,-l*1.1).addScaledVector(n.up(Ei),c),i.position.lerp(h,Math.min(1,t*6)),i.up.copy(n.up(Ei)).lerp(ie(0,1,0),.3),i.lookAt(d.clone().lerp(n.pos,.3))}else{h=ie(0,c,l).applyQuaternion(this.camQ).add(n.pos),i.position.copy(h);let d=ie(0,1.2,-30).applyQuaternion(this.camQ).add(n.pos);i.up.set(0,1,0).applyQuaternion(this.camQ),i.lookAt(d)}}if(this.shake>0){this.shake=Math.max(0,this.shake-t);let l=this.shake*.06;i.rotateX((Math.random()-.5)*l),i.rotateY((Math.random()-.5)*l)}i.updateMatrixWorld()}lookTarget(){let t=this.player,e=null,n=1e9;for(let i of this.planes){if(!i.alive||i.falling||i.side===t.side)continue;let r=i.F.pos.distanceTo(t.F.pos);r<n&&(n=r,e=i)}if(this.boss&&this.boss.alive){let i=this.boss.parts.find(r=>this.boss.targetable(r));if(i){let r=this.boss.worldPos(i),a=r.distanceTo(t.F.pos);a<n&&(n=a,e=r)}}if(!e){for(let i of this.balloons)if(i.alive&&!i.burning){let r=i.root.position.distanceTo(t.F.pos);r<n&&(n=r,e=i.root.position)}}return e}markers(){let t=[],e=this.player;for(let n of this.planes){if(n.isPlayer||!n.alive||n.falling)continue;let i=n.side!==e.side;t.push({pos:n.F.pos,kind:i?n.role==="bomber"?"target":"enemy":n.role==="escortee"?"escort":"friend",label:n.spec.short,obj:n,vel:n.F.vel,hp:n.hp/n.hpMax})}for(let n of this.balloons)n.alive&&!n.burning&&t.push({pos:n.root.position,kind:"target",label:"Balloon",hp:n.hp/40});if(this.boss&&this.boss.alive&&!this.boss.dying){for(let n of this.boss.parts)n.hp>0&&this.boss.targetable(n)&&(n.req||this.boss.phase===1)&&t.push({pos:this.boss.worldPos(n),kind:n.req?"boss":"bossopt",label:n.name,hp:n.hp/n.max,part:n});t.push({pos:this.boss.root.position.clone(),kind:"bosshull",label:"Leviathan"})}return t}};var Ti=new C,lu={enemy:"#ff5a46",target:"#ffc23a",boss:"#ffc23a",bossopt:"#ff8a5a",bosshull:"#ffe9b0",friend:"#7fb8ff",escort:"#9be27a"},ga=class{constructor(t,e){this.cv=t,this.x=t.getContext("2d"),this.input=e,this.W=1,this.H=1,this.dpr=1}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n),this.cv.style.width=t+"px",this.cv.style.height=e+"px"}project(t,e){return Ti.copy(e).project(t),{x:(Ti.x*.5+.5)*this.W,y:(-Ti.y*.5+.5)*this.H,z:Ti.z,behind:Ti.z>1}}draw(t,e,n){let i=this.x,r=this.W,a=this.H,o=Math.min(r,a);if(i.setTransform(this.dpr,0,0,this.dpr,0,0),i.clearRect(0,0,r,a),!t||!t.player)return;let l=t.player,c=t.cam,h=l.F;if(t.cloudIn>.02&&(i.fillStyle=`rgba(236,238,242,${Math.min(.92,t.cloudIn*1.3)})`,i.fillRect(0,0,r,a)),l.hitFlash>0&&(i.fillStyle=`rgba(160,20,10,${l.hitFlash})`,i.fillRect(0,0,r,a)),l.falling){let m=Math.min(.5,l.fallT*.12);i.fillStyle=`rgba(30,0,0,${m})`,i.fillRect(0,0,r,a)}i.textAlign="center",i.textBaseline="middle";let d=t.markers(),u=null,f=1e9,g=h.forward(new C),y=d.filter(m=>m.kind!=="bosshull").map(m=>[m,m.pos.distanceTo(h.pos)]).sort((m,_)=>m[1]-_[1]).slice(0,4).map(m=>m[0]);for(let m of d){let _=m.pos.distanceTo(h.pos),v=this.project(c,m.pos),w=lu[m.kind]||"#fff";if(!v.behind&&v.x>20&&v.x<r-20&&v.y>20&&v.y<a-20){if(m.kind==="bosshull")continue;let b=Math.max(9,Math.min(34,1800/Math.max(_,1)));i.strokeStyle=w,i.lineWidth=2;let E=b*.45;for(let[I,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.beginPath(),i.moveTo(v.x+I*b,v.y+z*(b-E)),i.lineTo(v.x+I*b,v.y+z*b),i.lineTo(v.x+I*(b-E),v.y+z*b),i.stroke();_<2200&&y.includes(m)&&m.kind!=="bossopt"&&(i.font=`700 ${Math.round(o*.026)}px "Trebuchet MS", sans-serif`,i.fillStyle=w,i.fillText(`${m.label}  ${this.dist(_,e)}`,v.x,v.y+b+o*.025)),m.hp!=null&&m.hp<1&&(m.kind==="boss"||m.kind==="bossopt"||_<900)&&(i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(v.x-b,v.y-b-9,b*2,5),i.fillStyle=w,i.fillRect(v.x-b,v.y-b-9,b*2*Math.max(0,m.hp),5))}else if(m.kind!=="friend"||_<1500){let b=v.x-r/2,E=v.y-a/2;v.behind&&(b=-b,E=-E),Math.abs(b)<1&&Math.abs(E)<1&&(E=1);let I=r/2-o*.12,z=a/2-o*.12,S=Math.min(I/Math.abs(b||1e-6),z/Math.abs(E||1e-6)),R=r/2+b*S,K=a/2+E*S,j=Math.atan2(E,b),k=m.kind==="friend"||m.kind==="escort"?.75:1;i.save(),i.translate(R,K),i.rotate(j),i.fillStyle=w,i.strokeStyle="rgba(0,0,0,0.6)",i.lineWidth=2;let G=o*.03*k;i.beginPath(),i.moveTo(G,0),i.lineTo(-G*.7,-G*.75),i.lineTo(-G*.35,0),i.lineTo(-G*.7,G*.75),i.closePath(),i.stroke(),i.fill(),i.restore(),m.kind!=="friend"&&(i.font=`700 ${Math.round(o*.022)}px "Trebuchet MS", sans-serif`,i.fillStyle=w,i.fillText(this.dist(_,e),R-Math.cos(j)*o*.05,K-Math.sin(j)*o*.045))}(m.kind==="enemy"||m.kind==="target"||m.kind==="boss"||m.kind==="bossopt")&&_<700&&(Ti.copy(m.pos).sub(h.pos),Ti.dot(g)/_>.85&&_<f&&(f=_,u=m))}let p=this.project(c,h.pos.clone().addScaledVector(g,220));if(!my(p)&&!l.falling){let m=o*.075;i.strokeStyle="rgba(255,240,200,0.85)",i.lineWidth=2,i.beginPath(),i.arc(p.x,p.y,m,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(p.x,p.y,m*.45,0,Math.PI*2),i.stroke(),i.beginPath();for(let[_,v]of[[-1,0],[1,0],[0,-1],[0,1]])i.moveTo(p.x+_*m*.45,p.y+v*m*.45),i.lineTo(p.x+_*m,p.y+v*m);if(i.stroke(),i.fillStyle="rgba(255,240,200,0.95)",i.beginPath(),i.arc(p.x,p.y,2.5,0,Math.PI*2),i.fill(),t.hitMarker>0){i.strokeStyle="#ffffff",i.lineWidth=3;for(let[_,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.beginPath(),i.moveTo(p.x+_*m*.2,p.y+v*m*.2),i.lineTo(p.x+_*m*.38,p.y+v*m*.38),i.stroke()}if(u&&e.aimHelp!==!1){let _=f/l.spec.bulletSpeed,v=u.vel||(u.part?t.boss.vel:null),w=u.pos.clone();v&&w.addScaledVector(v,_),w.addScaledVector(h.vel,-_),w.y+=9.81*.25*_*_;let T=this.project(c,w);T.behind||(i.strokeStyle=lu[u.kind],i.lineWidth=2,i.beginPath(),i.moveTo(T.x,T.y-9),i.lineTo(T.x+9,T.y),i.lineTo(T.x,T.y+9),i.lineTo(T.x-9,T.y),i.closePath(),i.stroke())}}t.bolts&&t.bolts.length&&(i.fillStyle=`rgba(190,230,255,${Math.max(0,.35-t.bolts[0].t)})`,i.fillRect(0,0,r,a)),this.instruments(t,e),this.topBar(t,e),this.messages(t),this.controls(t)}dist(t,e){if(e.units==="imperial"){let n=t*1.0936;return n<1e3?`${Math.round(n/10)*10} yd`:`${(t/1609).toFixed(1)} mi`}return t<1e3?`${Math.round(t/10)*10} m`:`${(t/1e3).toFixed(1)} km`}instruments(t,e){let n=this.x,i=this.W,r=this.H,a=Math.min(i,r),o=t.player.F,l=t.player,c=e.units==="imperial"||e.units==="period"&&l.side==="allied",h=c?`${Math.round(o.speed*2.237)} mph`:`${Math.round(o.speed*3.6)} km/h`,d=c?`${Math.round(o.pos.y*3.281/10)*10} ft`:`${Math.round(o.pos.y/5)*5} m`,u=[["SPEED",h],["HEIGHT",d],["ENGINE",o.engineOut?"DEAD":`${Math.round(o.rpm*1e3+300)} rpm`],["GUNS",e.unlimitedAmmo?"\u221E":String(Math.max(0,l.ammo))]];l.rockets>0&&u.push(["ROCKETS",String(l.rockets)]);let f=a*.15,g=a*.085,y=a*.012,p=u.length*f+(u.length-1)*y,m=i/2-p/2,_=r-g-a*.02-(this.input.rudderButtons?a*.16:0);u.forEach(([I,z],S)=>{let R=m+S*(f+y);n.fillStyle="rgba(24,18,10,0.62)",us(n,R,_,f,g,8),n.fill(),n.strokeStyle="rgba(214,184,110,0.7)",n.lineWidth=1.5,us(n,R,_,f,g,8),n.stroke(),n.fillStyle="#d6b86e",n.font=`700 ${Math.round(a*.019)}px "Trebuchet MS", sans-serif`,n.fillText(I,R+f/2,_+g*.28);let K=I==="ENGINE"&&o.engineOut||I==="GUNS"&&l.ammo<60&&!e.unlimitedAmmo;n.fillStyle=K?"#ff6a4a":"#f4ecd6",n.font=`800 ${Math.round(a*.032)}px "Trebuchet MS", sans-serif`,n.fillText(z,R+f/2,_+g*.66)}),o.stalled>.25&&!l.falling&&(n.fillStyle="rgba(255,90,60,0.9)",n.font=`900 ${Math.round(a*.045)}px "Trebuchet MS", sans-serif`,n.fillText("STALL",i/2,r*.62));let v=o.dmg,w=a*.09,T=a*.2,b=a*.06,E=I=>I>=1?"#d23a2a":I>.5?"#f08a3a":I>.15?"#f2d24a":"rgba(240,232,210,0.8)";n.lineCap="round",n.strokeStyle=E(v.wingL),n.lineWidth=b*.28,n.beginPath(),n.moveTo(w-b*1.1,T),n.lineTo(w-b*.12,T),n.stroke(),n.strokeStyle=E(v.wingR),n.beginPath(),n.moveTo(w+b*.12,T),n.lineTo(w+b*1.1,T),n.stroke(),n.strokeStyle=E(v.engine),n.lineWidth=b*.3,n.beginPath(),n.moveTo(w,T-b*.55),n.lineTo(w,T-b*.25),n.stroke(),n.strokeStyle=E(Math.max(0,1-l.hp/l.hpMax)),n.lineWidth=b*.18,n.beginPath(),n.moveTo(w,T-b*.2),n.lineTo(w,T+b*.75),n.stroke(),n.strokeStyle=E(v.tail),n.lineWidth=b*.16,n.beginPath(),n.moveTo(w-b*.38,T+b*.8),n.lineTo(w+b*.38,T+b*.8),n.stroke(),(l.burning||l.onFire>0)&&(n.fillStyle="#ff6a2a",n.font=`800 ${Math.round(a*.022)}px "Trebuchet MS", sans-serif`,n.fillText("FIRE",w,T+b*1.25)),n.lineCap="butt"}topBar(t,e){let n=this.x,i=this.W,r=Math.min(i,this.H),a=(-t.player.F.heading()*180/Math.PI%360+360)%360,o=r*.5,l=i/2,c=r*.045;n.save(),n.beginPath(),n.rect(l-o/2,c-r*.03,o,r*.06),n.clip(),n.fillStyle="rgba(24,18,10,0.5)",n.fillRect(l-o/2,c-r*.03,o,r*.06),n.fillStyle="#f4ecd6",n.strokeStyle="#f4ecd6",n.font=`700 ${Math.round(r*.022)}px "Trebuchet MS", sans-serif`;for(let d=-90;d<=90;d+=15){let u=Math.round((a+d)/15)*15,f=l+(u-a)/90*o/2,g=(u%360+360)%360,y={0:"N",90:"E",180:"S",270:"W"}[g];n.lineWidth=1.5,n.beginPath(),n.moveTo(f,c+r*.018),n.lineTo(f,c+(y?r*0:r*.008)),n.stroke(),y?n.fillText(y,f,c-r*.008):g%45===0&&n.fillText(String(g),f,c-r*.008)}n.restore(),n.fillStyle="#ffc23a",n.beginPath(),n.moveTo(l,c+r*.03),n.lineTo(l-6,c+r*.04),n.lineTo(l+6,c+r*.04),n.fill();let h=t.def&&t.def.goal?t.def.goal:"";if(t.timer>0&&!t.over){let d=Math.ceil(t.timer);h+=`   ${Math.floor(d/60)}:${String(d%60).padStart(2,"0")}`}if(n.font=`700 ${Math.round(r*.024)}px "Trebuchet MS", sans-serif`,n.fillStyle="rgba(244,236,214,0.92)",n.fillText(h,i/2,c+r*.065),t.boss&&t.boss.alive&&!t.boss.dying){let d=t.boss,u=r*.6,f=c+r*.1;n.fillStyle="rgba(24,18,10,0.6)",us(n,i/2-u/2,f,u,r*.05,8),n.fill(),n.fillStyle="#ffe9b0",n.font=`800 ${Math.round(r*.022)}px "Trebuchet MS", sans-serif`;let g=["","Engine pods","Hangar and lightning mast","Armoured bridge"][d.phase];n.fillText(`LEVIATHAN  \xB7  ${g}`,i/2,f+r*.016);let y=d.parts.filter(m=>m.req&&m.phase===d.phase),p=u*.8/Math.max(1,y.length);y.forEach((m,_)=>{let v=i/2-u*.4+_*p;n.fillStyle="rgba(255,255,255,0.15)",n.fillRect(v+3,f+r*.03,p-6,r*.012),n.fillStyle="#ffc23a",n.fillRect(v+3,f+r*.03,(p-6)*Math.max(0,m.hp/m.max),r*.012)})}}messages(t){let e=this.x,n=this.W,i=this.H,r=Math.min(n,i),a=i*.36;for(let o of t.messages){let l=Math.min(1,o.t*4)*Math.min(1,(4.5-o.t)*2),c=o.kind==="big"||o.kind==="goal";e.font=`800 ${Math.round(r*(c?.038:.03))}px "Trebuchet MS", sans-serif`;let h={good:"#ffd56a",bad:"#ff7a5a",warn:"#ffb07a",big:"#fff2c8",goal:"#fff2c8",info:"#f4ecd6"}[o.kind]||"#fff";e.lineWidth=4,e.strokeStyle=`rgba(20,14,6,${.75*l})`,e.strokeText(o.text,n/2,a),e.globalAlpha=Math.max(0,l),e.fillStyle=h,e.fillText(o.text,n/2,a),e.globalAlpha=1,a+=r*(c?.055:.045)}}controls(t){let e=this.x,n=this.input,i=Math.min(this.W,this.H),r=(h,d,u,f="255,240,210")=>{e.fillStyle=`rgba(${f},${u?.45:.16})`,e.strokeStyle=`rgba(${f},0.7)`,e.lineWidth=2,e.beginPath(),e.arc(h.x,h.y,h.r,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="rgba(255,248,232,0.95)",e.font=`800 ${Math.round(Math.min(h.r*.42,i*.03))}px "Trebuchet MS", sans-serif`,e.fillText(d,h.x,h.y)},a=n.state,o=n.buttons;r(o.fire,"FIRE",a.fire,"255,120,90"),r(o.look,"LOOK",a.look),r(o.view,t.camMode==="cockpit"?"COCKPIT":t.camMode==="far"?"FAR":"CHASE",!1),r(o.pause,"II",!1),n.hasRockets&&t.player.rockets>0&&r(o.rocket,"ROCKETS",!1,"255,200,90"),n.rudderButtons&&(r(o.rudL,"\u25C0 RUDDER",a.rud<0),r(o.rudR,"RUDDER \u25B6",a.rud>0));let l=n.throttleBar;e.fillStyle="rgba(24,18,10,0.45)",us(e,l.x-l.w/2,l.y0,l.w,l.y1-l.y0,l.w/2),e.fill(),e.strokeStyle="rgba(214,184,110,0.7)",e.lineWidth=1.5,us(e,l.x-l.w/2,l.y0,l.w,l.y1-l.y0,l.w/2),e.stroke();let c=l.y1-(l.y1-l.y0)*a.throttle;if(e.fillStyle="rgba(214,184,110,0.35)",us(e,l.x-l.w/2,c,l.w,l.y1-c,l.w/2),e.fill(),e.fillStyle="#f4ecd6",e.beginPath(),e.arc(l.x,c,l.w*.55,0,Math.PI*2),e.fill(),e.fillStyle="#2a1e10",e.font=`800 ${Math.round(i*.02)}px "Trebuchet MS", sans-serif`,e.fillText(`${Math.round(a.throttle*100)}`,l.x,c),e.fillStyle="rgba(244,236,214,0.8)",e.fillText("THROTTLE",l.x-l.w*.2,l.y1+i*.03),n.stick){let h=n.stick;e.strokeStyle="rgba(255,240,210,0.5)",e.lineWidth=3,e.beginPath(),e.arc(h.ox,h.oy,n.stickR,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255,240,210,0.45)",e.beginPath(),e.arc(h.x,h.y,n.stickR*.38,0,Math.PI*2),e.fill()}else t.time<12&&(e.fillStyle="rgba(255,240,210,0.6)",e.font=`700 ${Math.round(i*.026)}px "Trebuchet MS", sans-serif`,e.fillText("Left thumb: fly",this.W*.2,this.H*.72))}};function my(s){return s.behind}function us(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}var Ai={allied:{title:"Allied Campaign",sub:"Royal Flying Corps, A\xE9ronautique Militaire and U.S. Air Service, 1916-1918",pilot:"Lt. Jack Halloway",missions:[{id:"a1",title:"Ending the Scourge",place:"The Somme",date:"August 1916",plane:"nieuport",livery:{marking:"gb",rudder:"gb",fuselageRoundel:!0},time:"morning",clouds:1,alt:1500,brief:["For a year the Fokker Eindecker, the first fighter to fire through its propeller, has hunted the slow British two-seaters. The newspapers call it the Fokker Scourge.","The new Nieuports can out-climb and out-turn it. Two B.E.2c machines are photographing the German lines this morning. Stay with them until the cameras are done."],goal:"Protect the two B.E.2c until their photographs are taken",obj:{kind:"escort",type:"be2",n:2,time:150},waves:[{at:8,enemies:[{type:"eindecker",n:2,skill:.25}]},{at:60,enemies:[{type:"eindecker",n:3,skill:.35}]}],after:"By the summer of 1916 the Nieuport and the D.H.2 had ended the Fokker Scourge. The Germans answered within weeks with a new fighter: the Albatros."},{id:"a2",title:"Rockets at Verdun",place:"Verdun",date:"22 May 1916",plane:"nieuport",livery:{},rockets:!0,time:"afternoon",clouds:.8,alt:1100,brief:["Before a French attack on Fort Douaumont, the German observation balloons that watch every gun must come down.","Your Nieuport carries eight Le Prieur rockets on its struts. Fire them in a salvo from close range, and follow up with your gun. Mind the anti-aircraft fire around the balloons."],goal:"Destroy the four observation balloons",obj:{kind:"balloons",n:4,enemy:"central"},flak:!0,waves:[{at:40,enemies:[{type:"eindecker",n:2,skill:.35}]}],after:"On 22 May 1916 eight French Nieuports armed with Le Prieur rockets attacked the German balloon line at Verdun and destroyed six balloons."},{id:"a3",title:"Bloody April",place:"Arras",date:"April 1917",plane:"se5a",livery:{},time:"noon",clouds:1.2,alt:1800,brief:["The battle of Arras has become a slaughter in the air. The Albatros scouts of the German Jagdstaffeln, painted in their pilots' bright colours, outgun everything the Royal Flying Corps has.","The first S.E.5s have just reached the front. Take your flight up and break up the Albatros patrols over the lines."],goal:"Destroy both Albatros patrols",obj:{kind:"destroy"},friends:[{type:"se5a",n:2,skill:.45}],waves:[{at:5,enemies:[{type:"albatros",n:3,skill:.45}]},{after:!0,enemies:[{type:"albatros",n:4,skill:.55}]}],after:'In April 1917 the Royal Flying Corps lost about 245 aircraft. It remembered the month as "Bloody April". The S.E.5 and the Camel would turn the balance that summer.'},{id:"a4",title:"Gothas over Essex",place:"Essex, England",date:"28 January 1918",plane:"camel",livery:{},time:"dusk",clouds:.7,alt:2200,brief:["The giant Gotha bombers have been raiding London since June 1917. Since the autumn they come at night.",`No. 44 Squadron's Camels are up to meet them. Four Gothas are crossing the coast. Bring them down before they reach London, and keep out of the rear gunner's "Gotha tunnel".`],goal:"Shoot down the Gothas before they reach London",obj:{kind:"intercept",type:"gotha",n:4,limit:260,maxThrough:1},waves:[{at:50,enemies:[{type:"albatros",n:2,skill:.4}]}],after:"On the night of 28 January 1918, Camel pilots George Hackwill and Charles Banks of No. 44 Squadron shot down a Gotha over Essex: the first Gotha brought down at night by fighters."},{id:"a5",title:"The Triplanes",place:"Picardy",date:"March 1918",plane:"camel",livery:{},time:"morning",clouds:1.1,alt:1600,brief:['On 21 March Germany launched its great Spring Offensive. Overhead fly the Fokker triplanes of Jagdgeschwader I, the "Flying Circus".',"A triplane climbs and turns like nothing else. Don't let it draw you into a slow turning fight. Use the Camel's right-hand turn."],goal:"Defeat the triplanes",obj:{kind:"destroy"},friends:[{type:"camel",n:2,skill:.5}],waves:[{at:5,enemies:[{type:"dr1",n:3,skill:.55}]},{after:!0,enemies:[{type:"dr1",n:3,skill:.65,red:!0}]}],after:"The offensive drove the Allies back forty miles before it stalled. On 21 April 1918 the most famous triplane pilot of all, Manfred von Richthofen, was shot down and killed near the Somme."},{id:"a6",title:"Saint-Mihiel",place:"Saint-Mihiel salient",date:"12 September 1918",plane:"spad",livery:{marking:"us",rudder:"us",camo:!1,top:"#6a6a44",serial:"S.15155"},time:"noon",clouds:1.3,alt:2e3,brief:["The American First Army attacks today with the largest air force ever assembled: nearly 1,500 Allied aircraft under Colonel William Mitchell.","Your SPADs fly cover over the salient. The enemy flies the Fokker D.VII, the best fighter of the war. Dive, fire, climb away."],goal:"Clear the sky of the Fokker D.VIIs",obj:{kind:"destroy"},friends:[{type:"spad",n:3,skill:.55,livery:{marking:"us",rudder:"us",camo:!1}}],waves:[{at:5,enemies:[{type:"d7",n:4,skill:.6}]},{after:!0,enemies:[{type:"d7",n:4,skill:.7}]}],after:"The Saint-Mihiel offensive removed the salient in four days. Two months later, on 11 November 1918, the guns fell silent."},{id:"a7",title:"The Leviathan",place:"Over the Channel",date:"Autumn 1918 (fantasy)",plane:"camel",livery:{},boss:!0,time:"dusk",clouds:1,alt:2400,brief:["This one never happened. Imagine the war had one more secret: a riveted steel sky fortress twice the length of any Zeppelin, driven by steam, guarded by gatling turrets and a swarm of fighters.","Bullets bounce off its armour. Take it apart: the engine pods first, then the hangar and the lightning mast, and last the armoured bridge."],goal:"Bring down the Leviathan",obj:{kind:"boss"},friends:[{type:"se5a",n:2,skill:.5}],waves:[],after:"There was never a Leviathan. The real airship war ended on 5 August 1918, when the Zeppelin L 70 fell in flames off Norfolk with Peter Strasser, chief of the German naval airships, on board."}]},central:{title:"Central Powers Campaign",sub:"Die Fliegertruppe and Luftstreitkr\xE4fte, 1915-1918",pilot:"Lt. Konrad Brandt",missions:[{id:"c1",title:"Through the Propeller",place:"Douai",date:"1 August 1915",plane:"eindecker",livery:{},time:"morning",clouds:.9,alt:1300,brief:["British B.E.2c machines are bombing the airfield at Douai. You fly the new Fokker monoplane, whose gun fires straight through the propeller.","The two-seaters have an observer with a Lewis gun up front, so attack from behind and below. Watch your gun: the Eindecker carries only one."],goal:"Drive off the raiders: shoot down two B.E.2c",obj:{kind:"kills",type:"be2",n:2},waves:[{at:4,enemies:[{type:"be2",n:3,skill:.3,bomber:!0}]}],after:'On 1 August 1915 Max Immelmann attacked British raiders over Douai and forced one down. It was the first victory of the "Fokker Scourge".'},{id:"c2",title:"Bloody April",place:"Arras",date:"April 1917",plane:"albatros",livery:{noseColor:"#b3221c"},time:"afternoon",clouds:1,alt:1700,brief:["The Jagdstaffeln have their new Albatros scouts, with two machine guns and a streamlined plywood body. The British are attacking at Arras with old two-seaters and a few Nieuports.","A reconnaissance flight is crossing the lines with an escort. Get the escort first."],goal:"Destroy the patrol",obj:{kind:"destroy"},friends:[{type:"albatros",n:2,skill:.5,livery:{noseColor:"#b3221c"}}],waves:[{at:4,enemies:[{type:"nieuport",n:3,skill:.4,livery:{marking:"gb",rudder:"gb",fuselageRoundel:!0}},{type:"be2",n:2,skill:.3,bomber:!0}]}],after:"Manfred von Richthofen's Jasta 11 alone claimed 89 victories in April 1917."},{id:"c3",title:"Balloon Busting",place:"Ypres",date:"October 1917",plane:"albatros",livery:{tailColor:"#e7c23a"},time:"noon",clouds:1.1,alt:1100,brief:["Three Caquot observation balloons are directing the British guns at Passchendaele.","Balloons are full of hydrogen and burn well, but they are ringed with anti-aircraft guns and the observers have parachutes. Go in fast, burn them, and get out."],goal:"Burn the three observation balloons",obj:{kind:"balloons",n:3,enemy:"allied"},flak:!0,waves:[{at:35,enemies:[{type:"se5a",n:2,skill:.45}]}],after:"Balloon observers were the only airmen of the war who routinely carried parachutes. Attacking a balloon was among the most dangerous jobs in the air."},{id:"c4",title:"Voss's Last Fight",place:"Poelcappelle",date:"23 September 1917",plane:"dr1",livery:{top:"#9cb8c8",streak:!1,noseColor:"#e7c23a"},time:"dusk",clouds:.8,alt:1500,brief:["Werner Voss, flying a triplane prototype alone, was jumped by the seven S.E.5s of B Flight, No. 56 Squadron, the best pilots the Royal Flying Corps had.","For ten minutes he fought them all, and hit every one of their machines. Then he was shot down. History says he fell. Can you get home?"],goal:"Survive three minutes and shoot down one S.E.5a",obj:{kind:"survive",time:180,kills:1},waves:[{at:3,enemies:[{type:"se5a",n:5,skill:.6}]}],after:"Voss was 20 years old and had 48 victories. James McCudden, who fought him that evening, called him the bravest German airman he had ever seen fight."},{id:"c5",title:"The Flying Circus",place:"Picardy",date:"March 1918",plane:"dr1",livery:{top:"#9b1b18",streak:!1,under:"#9b1b18"},time:"morning",clouds:1,alt:1500,brief:["The Spring Offensive has begun. Jagdgeschwader I moves from airfield to airfield behind the advance, which is why the Allies call it the Flying Circus.","Sopwith Camels are strafing the advancing infantry. Go and meet them."],goal:"Defeat the Camels",obj:{kind:"destroy"},friends:[{type:"dr1",n:2,skill:.55,livery:{noseColor:"#9b1b18"}}],waves:[{at:5,enemies:[{type:"camel",n:3,skill:.5}]},{after:!0,enemies:[{type:"camel",n:3,skill:.6}]}],after:"A Dr.I in an all-red finish is the most famous aeroplane of the war: Manfred von Richthofen's last machine, in which he died on 21 April 1918."},{id:"c6",title:"Summer of the D.VII",place:"Champagne",date:"July 1918",plane:"d7",livery:{noseColor:"#f2efe6"},time:"afternoon",clouds:1.2,alt:2e3,brief:["The new Fokker D.VII arrived in May and Allied pilots learned quickly to fear it. It climbs and holds its height where others fall.","The French and Americans are attacking with SPADs and Camels. You are outnumbered: use the D.VII's climb."],goal:"Destroy the Allied patrols",obj:{kind:"destroy"},friends:[{type:"d7",n:2,skill:.55,livery:{noseColor:"#f2efe6"}}],waves:[{at:5,enemies:[{type:"spad",n:3,skill:.55},{type:"camel",n:1,skill:.5}]},{after:!0,enemies:[{type:"spad",n:4,skill:.65,livery:{marking:"us",rudder:"us",camo:!1}}]}],after:"The armistice ordered Germany to hand over its aircraft and named the D.VII in particular, the only aircraft so honoured."},{id:"c7",title:"The Leviathan",place:"Over the Channel",date:"Autumn 1918 (fantasy)",plane:"d7",livery:{},boss:!0,bossSide:"allied",time:"dusk",clouds:1,alt:2400,brief:["This one never happened. Imagine the Allies had built one more secret: a riveted steel sky fortress driven by steam, guarded by gatling turrets and its own fighters.","Bullets bounce off its armour. Take it apart: the engine pods first, then the hangar and the lightning mast, and last the armoured bridge."],goal:"Bring down the Leviathan",obj:{kind:"boss"},friends:[{type:"d7",n:2,skill:.5}],waves:[],after:'There was never a Leviathan. The real giants of 1918 were the airships and the Zeppelin-Staaken "Giant" bombers, bombers with nearly the wingspan of a B-29.'}]}};var jt=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),cu=s=>"\u2605".repeat(s)+"\u2606".repeat(3-s),bl=s=>s==="allied"?'<i class="rd"></i>':'<i class="cr"></i>',ya=class{constructor(t,e){this.el=t,this.app=e,this.stack=[],t.addEventListener("click",n=>{let i=n.target.closest("[data-act]");i&&(e.audio.init(),e.audio.resume(),e.audio.play("click"),this.act(i.dataset.act,i.dataset.v,i))}),t.addEventListener("input",n=>{let i=n.target;i.dataset&&i.dataset.set&&(this.app.settings[i.dataset.set]=+i.value,this.app.saveSettings())}),this.quick={plane:"camel",enemy:"albatros",n:3,wings:1,skill:.5,time:"morning"}}show(t,e="menu"){this.el.className=e,this.el.innerHTML=t,this.el.scrollTop=0}hide(){this.el.className="",this.el.innerHTML=""}back(){let t=this.view;return t==="title"?!1:t==="pause"?(this.act("resume"),!0):t==="play"?(this.pause(),!0):t==="settings"&&this.settingsFrom==="pause"?(this.pause(),!0):this.app.running?(this.app.toTitle(),!0):t==="brief"?(this.campaign(this.side),!0):t==="hangarPlane"?(this.hangar(),!0):(this.title(),!0)}title(){this.view="title",this.app.showroom("title"),this.show(`<div class="title"><div class="logo"><span>LINEN SKY</span><small>Wire, canvas and courage \xB7 1915-1918</small></div>
      <div class="col">
        <button class="big gold" data-act="campaigns">Campaigns</button>
        <div class="row"><button data-act="quickmenu">Quick Dogfight</button><button data-act="bossmenu">The Leviathan</button></div>
        <div class="row"><button data-act="hangar">Hangar &amp; History</button><button data-act="help">How to Fly</button></div>
        <button class="small" data-act="settings">Settings</button>
        <div class="foot">Real aircraft of the Great War. Flight Nine and its pilots are invented; so is the Leviathan.</div>
      </div></div>`,"menu")}campaigns(){this.view="campaigns",this.app.showroom("title");let t=this.app.progress,e=n=>{let i=Ai[n],r=i.missions.filter(a=>(t.stars[a.id]||0)>0).length;return`<button class="camp ${n}" data-act="campaign" data-v="${n}"><b>${bl(n)} ${jt(i.title)}</b><small>${jt(i.sub)}</small><em>${r} of ${i.missions.length} missions flown</em></button>`};this.show(`<div class="page"><button class="back" data-act="title">\u2039 Back</button><h2>Campaigns</h2><p class="sub">Fly for either side. Each mission is set in a real place and month of the war.</p>${e("allied")}${e("central")}</div>`)}campaign(t){this.view="campaign",this.side=t;let e=Ai[t],n=this.app.progress,i=`<div class="page"><button class="back" data-act="campaigns">\u2039 Back</button><h2>${bl(t)} ${jt(e.title)}</h2><p class="sub">You fly as ${jt(e.pilot)} of Flight Nine (invented), aircraft number 9.</p>`;e.missions.forEach((r,a)=>{let o=a===0||(n.stars[e.missions[a-1].id]||0)>0||this.app.settings.allOpen;i+=`<button class="mis ${o?"":"locked"}" ${o?`data-act="brief" data-v="${r.id}"`:""}><span class="n">${a+1}</span><span class="t"><b>${jt(r.title)}</b><small>${jt(r.place)} \xB7 ${jt(r.date)} \xB7 ${jt(Se[r.plane].short)}</small></span><span class="s">${o?cu(n.stars[r.id]||0):"\u{1F512}"}</span></button>`}),i+='<p class="sub">Finish a mission to open the next. Settings has a switch that opens them all.</p></div>',this.show(i)}brief(t){let e=this.side,n=Ai[e].missions.find(r=>r.id===t);this.view="brief",this.missionId=t,this.app.showroom("plane",n.plane,Object.assign({number:"9",player:!0},n.livery));let i=Se[n.plane];this.show(`<div class="page brief"><button class="back" data-act="campaign" data-v="${e}">\u2039 Back</button>
      <div class="when">${jt(n.place)} \xB7 ${jt(n.date)}</div><h2>${jt(n.title)}</h2>
      ${n.brief.map(r=>`<p>${jt(r)}</p>`).join("")}
      <div class="goal"><b>Your orders</b>${jt(n.goal)}</div>
      <div class="tip">You fly the <b>${jt(i.name)}</b>: ${jt(i.engine.name)}, ${jt(i.guns.toLowerCase())}.${n.rockets?" Le Prieur rockets fitted.":""}</div>
      <button class="big gold" data-act="fly" data-v="${t}">Take off</button>
      <button class="small" data-act="hangarPlane" data-v="${n.plane}">About the ${jt(i.short)}</button></div>`,"menu side")}quickmenu(){this.view="quick";let t=this.quick;this.app.showroom("plane",t.plane,{number:"9",player:!0});let e=(i,r,a)=>`<div class="seg">${r.map(([o,l])=>`<button class="${String(t[i])===String(o)?"on":""}" data-act="q" data-v="${i}:${o}">${l}</button>`).join("")}</div>`,n=Kr.map(i=>[i,Se[i].short]);this.show(`<div class="page side"><button class="back" data-act="title">\u2039 Back</button><h2>Quick Dogfight</h2>
      <div class="set"><span>Your aircraft</span>${e("plane",n)}</div>
      <div class="set"><span>Enemy aircraft</span>${e("enemy",[...Kr.map(i=>[i,Se[i].short]),["gotha","Gotha"],["be2","B.E.2c"]])}</div>
      <div class="set"><span>How many enemies</span>${e("n",[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[6,"6"]])}</div>
      <div class="set"><span>Wingmen</span>${e("wings",[[0,"None"],[1,"1"],[2,"2"],[3,"3"]])}</div>
      <div class="set"><span>Enemy skill</span>${e("skill",[[.3,"Novice"],[.5,"Veteran"],[.75,"Ace"]])}</div>
      <div class="set"><span>Time of day</span>${e("time",[["morning","Morning"],["noon","Noon"],["afternoon","Afternoon"],["dusk","Dusk"],["storm","Grey"]])}</div>
      <button class="big gold" data-act="quickgo">Take off</button></div>`,"menu side")}bossmenu(){this.view="boss";let t=this.quick;this.app.showroom("leviathan");let e=Kr.map(n=>[n,Se[n].short]);this.show(`<div class="page side"><button class="back" data-act="title">\u2039 Back</button><h2>The Leviathan</h2>
      <p class="sub">A fantasy boss: a steam-driven armoured sky fortress. Bullets bounce off its hull, so you take it apart in three phases.</p>
      <div class="tip"><b>1.</b> Shoot the four engine pods (gold markers). Its gatling turrets and flak guns can be knocked out too.<br><b>2.</b> Then the fighter hangar underneath and the lightning mast on top. Don't loiter near the mast.<br><b>3.</b> Last, the bridge shutters open. Rake the armoured bridge until it burns.</div>
      <div class="set"><span>Your aircraft</span><div class="seg">${e.map(([n,i])=>`<button class="${t.plane===n?"on":""}" data-act="q2" data-v="${n}">${i}</button>`).join("")}</div></div>
      <button class="big gold" data-act="bossgo">Take off</button></div>`,"menu side")}hangar(){this.view="hangar",this.app.showroom("title");let t=e=>{let n=Se[e];return`<button class="ev" data-act="hangarPlane" data-v="${e}">${bl(n.side)}<span><b>${jt(n.name)}</b><small>${n.year} \xB7 ${jt(Nh[n.nation])}</small></span></button>`};this.show(`<div class="page"><button class="back" data-act="title">\u2039 Back</button><h2>Hangar &amp; History</h2><p class="sub">Every aircraft in the game, with its story. Drag the aircraft to turn it.</p>
      <h3>Allied</h3>${["nieuport","camel","se5a","spad","be2"].map(t).join("")}
      <h3>Central Powers</h3>${["eindecker","albatros","dr1","d7","gotha"].map(t).join("")}
      <h3>Fantasy</h3><button class="ev" data-act="hangarLev"><i class="lv"></i><span><b>The Leviathan</b><small>Invented for this game</small></span></button></div>`)}hangarPlane(t){this.view="hangarPlane";let e=Se[t];this.app.showroom("plane",t,{});let n=(i,r)=>`<div class="stat"><span>${i}</span><i style="width:${r*20}%"></i></div>`;this.show(`<div class="page side"><button class="back" data-act="hangar">\u2039 Hangar</button><h2>${jt(e.name)}</h2>
      <div class="facts"><div><small>In service</small><b>${e.year}</b></div><div><small>Engine</small><b>${jt(e.engine.name)}, ${e.engine.hp} hp</b></div><div><small>Top speed</small><b>${Math.round(e.vmax*3.6)} km/h \xB7 ${Math.round(e.vmax*2.237)} mph</b></div><div><small>Built</small><b>${jt(e.built)}</b></div><div><small>Armament</small><b>${jt(e.guns)}</b></div><div><small>Maker</small><b>${jt(e.maker)}</b></div></div>
      ${e.aiOnly?"":`<div class="stats">${n("Speed",e.stats.speed)}${n("Turn",e.stats.turn)}${n("Climb",e.stats.climb)}${n("Guns",e.stats.guns)}${n("Toughness",e.stats.tough)}</div>`}
      ${e.history.map(i=>`<p>${jt(i)}</p>`).join("")}
      <p class="sub">Figures are rounded period figures; sources and variants differ.</p></div>`,"menu side")}hangarLev(){this.view="hangarPlane",this.app.showroom("leviathan"),this.show(`<div class="page side"><button class="back" data-act="hangar">\u2039 Hangar</button><h2>${jt(hl.name)}</h2>${hl.history.map(t=>`<p>${jt(t)}</p>`).join("")}</div>`,"menu side")}help(){this.view="help",this.app.showroom("title"),this.show(`<div class="page help"><button class="back" data-act="title">\u2039 Back</button><h2>How to Fly</h2>
      <p><b>Left thumb</b> anywhere on the left half is your stick. Push sideways to roll, pull down to bring the nose up, push up to dive. Biplanes turn by banking and pulling.</p>
      <p><b>FIRE</b> (bottom right) fires the guns along the nose. Aim with the ring sight. When an enemy is close ahead, a small diamond shows where to aim so your bullets meet him.</p>
      <p><b>Arrows</b> at the screen edge point to enemies (red), targets (gold) and friends (blue), with their distance.</p>
      <p><b>Throttle</b> is the bar on the right edge. Slow down to turn tighter behind a slow enemy; speed up to catch him.</p>
      <p><b>LOOK</b> (hold) swings the camera to the nearest enemy so you can see where he went. <b>VIEW</b> switches between the chase, far chase and cockpit views.</p>
      <p><b>Rudder</b> is automatic on Easy and Normal. On Expert you get rudder pedals, a rotary engine's torque, and spins. To leave a spin: centre the stick, opposite rudder, then pull out of the dive.</p>
      <p><b>Stalls:</b> pull too hard when slow and the wing stalls and the nose drops. Ease off the stick and let the speed build.</p>
      <p><b>Tactics of 1916</b> (Oswald Boelcke): attack from above and from the sun. Fire only at close range. Attack from behind. If he dives on you, turn to meet him.</p>
      <p><b>Damage</b> shows in the little aircraft at top left. Engine hits cost power; wing hits pull you into a roll; a hit in the fuel tank can set you on fire.</p></div>`)}settings(t){this.view="settings",this.settingsFrom=t||this.view;let e=this.app.settings,n=(i,r)=>`<div class="seg">${r.map(([a,o])=>`<button class="${String(e[i])===String(a)?"on":""}" data-act="set" data-v="${i}:${a}">${o}</button>`).join("")}</div>`;this.show(`<div class="page"><button class="back" data-act="${t==="pause"?"pauseback":"title"}">\u2039 Back</button><h2>Settings</h2>
      <div class="set"><span>Flying</span>${n("assist",[[2,"Easy"],[1,"Normal"],[0,"Expert"]])}<p class="sub">Easy: auto-rudder, stall guard, wings level themselves. Normal: auto-rudder. Expert: rudder pedals, engine torque and spins.</p></div>
      <div class="set"><span>Enemies</span>${n("difficulty",[[0,"Recruit"],[1,"Pilot"],[2,"Ace"]])}</div>
      <div class="set"><span>Stick</span>${n("invert",[[0,"Pull down = climb"],[1,"Pull down = dive"]])}</div>
      <div class="set"><span>Stick sensitivity</span><input type="range" min="0.6" max="1.6" step="0.05" value="${e.sens}" data-set="sens"></div>
      <div class="set"><span>Roll by tilting the phone</span>${n("tilt",[[0,"Off"],[1,"On"]])}<p class="sub">Tilt left and right to roll; the stick still works and still pulls the nose up.</p></div>
      <div class="set"><span>Rudder pedals</span>${n("rudder",[[0,"Automatic"],[1,"Show pedals"]])}</div>
      <div class="set"><span>Aim help (lead marker)</span>${n("aimHelp",[[1,"On"],[0,"Off"]])}</div>
      <div class="set"><span>Ammunition</span>${n("unlimitedAmmo",[[0,"Real"],[1,"Unlimited"]])}</div>
      <div class="set"><span>Units</span>${n("units",[["period","Period (mph for Allies, km/h for Germans)"],["metric","Metric"],["imperial","Imperial"]])}</div>
      <div class="set"><span>Graphics</span>${n("quality",[[0,"Light"],[1,"Medium"],[2,"High"]])}<p class="sub">Light runs best on older phones. Clouds and smoothing change fully after the game is restarted.</p></div>
      <div class="set"><span>Ground below</span>${n("ground",[["fields","Fields"],["plain","Plain colour"]])}</div>
      <div class="set"><span>Sound</span><input type="range" min="0" max="1" step="0.05" value="${e.vol}" data-set="vol"></div>
      <div class="set"><span>All missions open</span>${n("allOpen",[[0,"No"],[1,"Yes"]])}</div>
      <p class="sub">Linen Sky 1.0 \xB7 Original game. Made with three.js.</p></div>`)}pause(){if(!this.app.game||!this.app.running)return;this.app.paused=!0,this.view="pause",this.app.input.reset(),this.app.audio.silence();let t=this.app.game,e=t.def;this.show(`<div class="pause"><h2>Paused</h2><p class="sub">${jt(e.title||"Dogfight")}${e.goal?" \xB7 "+jt(e.goal):""}</p>
      <button class="gold" data-act="resume">Resume</button><button data-act="restart">Restart</button><button data-act="settings" data-v="pause">Settings</button><button data-act="quit">Quit to menu</button></div>`,"menu dim")}results(){let t=this.app.game,e=t.over,n=t.def,i=t.stats;this.view="results";let r=i.shots?Math.round(i.hits/i.shots*100):0,a=Math.max(0,t.player.hp/t.player.hpMax),o=0;if(e.win&&(o=1,a>.5&&o++,(i.kills>=3||r>=15||i.balloons>=3||i.parts>=6)&&o++),n.id&&e.win){let d=this.app.progress;d.stars[n.id]=Math.max(d.stars[n.id]||0,o),this.app.saveProgress()}let l=n.side&&Ai[n.side]?Ai[n.side].missions:null,c=l?l.findIndex(d=>d.id===n.id):-1,h=c>=0&&l[c+1];this.show(`<div class="page results"><div class="medal">${e.win?"\u{1F396}":"\u271D"}</div><h2>${e.win?"Mission complete":"Mission failed"}</h2>
      <p class="rank">${jt(e.text)}</p>${e.win?`<div class="score">${cu(o)}</div>`:""}
      <div class="grid"><div><b>${i.kills}</b><small>victories</small></div><div><b>${r}%</b><small>hits</small></div><div><b>${Math.round(a*100)}%</b><small>aircraft left</small></div>${i.parts?`<div><b>${i.parts}</b><small>parts</small></div>`:""}${i.balloons?`<div><b>${i.balloons}</b><small>balloons</small></div>`:""}</div>
      ${e.win&&n.after?`<div class="tip"><b>History</b><br>${jt(n.after)}</div>`:""}
      ${e.win&&h?`<button class="big gold" data-act="nextmis" data-v="${h.id}">Next: ${jt(h.title)}</button>`:""}
      <button class="${e.win&&h?"":"gold"}" data-act="restart">${e.win?"Fly it again":"Try again"}</button>
      <button data-act="quit">Menu</button></div>`,"menu dim")}act(t,e){let n=this.app,i=n.settings;switch(t){case"title":this.title();break;case"campaigns":this.campaigns();break;case"campaign":this.campaign(e);break;case"brief":this.brief(e);break;case"fly":{let r=Ai[this.side].missions.find(a=>a.id===e);n.begin(Object.assign({side:this.side},r));break}case"nextmis":this.missionId=e,this.brief(e);break;case"quickmenu":this.quickmenu();break;case"q":{let[r,a]=e.split(":");this.quick[r]=isNaN(+a)?a:+a,this.quickmenu();break}case"q2":this.quick.plane=e,this.bossmenu();break;case"quickgo":{let r=this.quick,a=Se[r.plane].side,o=a==="allied"?"central":"allied",l=r.enemy;Se[l].side===a&&["gotha","be2"].includes(l);let c=l==="gotha"||l==="be2";n.begin({side:a,title:"Quick Dogfight",plane:r.plane,livery:{},time:r.time,clouds:1,alt:1700,goal:"Shoot them all down",obj:{kind:"destroy"},friends:r.wings?[{type:r.plane,n:r.wings,skill:.5}]:[],waves:[{at:4,enemies:[{type:l,n:r.n,skill:r.skill,bomber:c}]}],quick:!0,enemySideOverride:o});break}case"bossgo":{let r=Se[this.quick.plane].side;n.begin({side:r,title:"The Leviathan",plane:this.quick.plane,livery:{},time:"dusk",clouds:1,alt:2400,boss:!0,bossSide:r==="allied"?"central":"allied",goal:"Bring down the Leviathan",obj:{kind:"boss"},friends:[{type:this.quick.plane,n:2,skill:.5}],waves:[]});break}case"bossmenu":this.bossmenu();break;case"hangar":this.hangar();break;case"hangarPlane":this.hangarPlane(e);break;case"hangarLev":this.hangarLev();break;case"help":this.help();break;case"settings":this.settings(e);break;case"set":{let[r,a]=e.split(":");i[r]=isNaN(+a)?a:+a,n.saveSettings(),n.applySettings(r==="quality"||r==="ground"),this.settings(this.settingsFrom);break}case"pauseback":this.pause();break;case"resume":n.paused=!1,this.view="play",this.hide(),n.input.reset();break;case"restart":n.begin(n.game.def);break;case"quit":n.toTitle();break;default:break}}};var Ml=class{constructor(){this.ctx=null,this.vol=.8,this.musicVol=.5,this.last={}}init(){if(this.ctx)return;try{this.ctx=new(window.AudioContext||window.webkitAudioContext)}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.vol;let e=t.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,this.master.connect(e),e.connect(t.destination),this.sfx=t.createGain(),this.sfx.connect(this.master),this.mus=t.createGain(),this.mus.gain.value=this.musicVol*.5,this.mus.connect(this.master);let n=t.sampleRate*2,i=t.createBuffer(1,n,t.sampleRate),r=i.getChannelData(0);for(let o=0;o<n;o++)r[o]=Math.random()*2-1;this.noise=i;let a=t.createBufferSource();a.buffer=i,a.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=600,this.windF.Q.value=.6,this.windG=t.createGain(),this.windG.gain.value=0,a.connect(this.windF),this.windF.connect(this.windG),this.windG.connect(this.sfx),a.start(),this.eng=this.engineVoice(0),this.other=this.engineVoice(0),this.started=!0}engineVoice(t){let e=this.ctx,n=e.createOscillator();n.type="sawtooth";let i=e.createOscillator();i.type="square";let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600,r.Q.value=2;let a=e.createGain();a.gain.value=.6;let o=e.createOscillator();o.type="square",o.frequency.value=12;let l=e.createGain();l.gain.value=.35,o.connect(l),l.connect(a.gain);let c=e.createBufferSource();c.buffer=this.noise,c.loop=!0;let h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=220,h.Q.value=1.2;let d=e.createGain();d.gain.value=.35,c.connect(h),h.connect(d),d.connect(a);let u=e.createGain();return u.gain.value=t,n.connect(r),i.connect(r),r.connect(a),a.connect(u),u.connect(this.sfx),n.start(),i.start(),o.start(),c.start(),{o1:n,o2:i,f:r,lfo:o,g:u,nf:h}}resume(){this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}suspend(){this.ctx&&this.ctx.suspend()}setVol(t,e){this.vol=t,this.musicVol=e,this.master&&(this.master.gain.value=t,this.mus.gain.value=e*.5)}t(){return this.ctx.currentTime}env(t,e,n,i,r=this.t()){t.gain.setValueAtTime(1e-4,r),t.gain.linearRampToValueAtTime(Math.max(2e-4,n),r+e),t.gain.exponentialRampToValueAtTime(1e-4,r+e+i)}burst({f:t=800,q:e=1,type:n="bandpass",dur:i=.15,vol:r=.3,rate:a=1,sweep:o=0,delay:l=0,dest:c=null}={}){if(!this.ctx)return;let h=this.ctx,d=this.t()+l,u=h.createBufferSource();u.buffer=this.noise,u.playbackRate.value=a;let f=h.createBiquadFilter();f.type=n,f.frequency.setValueAtTime(t,d),f.Q.value=e,o&&f.frequency.exponentialRampToValueAtTime(Math.max(40,t*o),d+i);let g=h.createGain();this.env(g,.005,r,i,d),u.connect(f),f.connect(g),g.connect(c||this.sfx),u.start(d,Math.random()),u.stop(d+i+.05)}tone({f:t=440,type:e="sine",dur:n=.2,vol:i=.2,to:r=0,delay:a=0,a:o=.01,dest:l=null}={}){if(!this.ctx)return;let c=this.ctx,h=this.t()+a,d=c.createOscillator();d.type=e,d.frequency.setValueAtTime(t,h),r&&d.frequency.exponentialRampToValueAtTime(r,h+n);let u=c.createGain();this.env(u,o,i,n,h),d.connect(u),u.connect(l||this.sfx),d.start(h),d.stop(h+o+n+.05)}play(t,e=0){if(!this.ctx)return;let n=this.t(),i={gun:.05,gunfar:.07,turret:.08,hit:.06,ricochet:.12,flak:.1,boom:.15}[t]||0;if(i&&this.last[t]&&n-this.last[t]<i)return;this.last[t]=n;let r=1/(1+e/250);switch(t){case"gun":this.burst({f:1400,q:.8,dur:.05,vol:.32,type:"bandpass"}),this.tone({f:120,type:"square",dur:.03,vol:.12,to:60});break;case"gunfar":this.burst({f:1100,q:1.2,dur:.04,vol:.18*r});break;case"turret":this.burst({f:900,q:1,dur:.05,vol:.2*r});break;case"hit":this.burst({f:500,q:.6,dur:.08,vol:.4,type:"lowpass"}),this.burst({f:3200,q:2,dur:.04,vol:.2});break;case"ricochet":this.tone({f:2400+Math.random()*1200,type:"sine",dur:.18,vol:.06,to:900});break;case"boom":this.burst({f:180,q:.5,dur:1.2,vol:.7*r,type:"lowpass",sweep:.4}),this.tone({f:60,type:"sine",dur:.8,vol:.4*r,to:30});break;case"flak":this.burst({f:260,q:.5,dur:.7,vol:.55*r,type:"lowpass",sweep:.5}),this.burst({f:1800,q:1,dur:.08,vol:.2*r});break;case"flakgun":this.burst({f:120,q:.5,dur:.4,vol:.3*r,type:"lowpass"});break;case"whoomph":this.burst({f:300,q:.4,dur:1.6,vol:.6*r,type:"lowpass",sweep:2.5});break;case"rocket":for(let a=0;a<2;a++)this.burst({f:2200,q:.6,dur:.7,vol:.25,sweep:.3,delay:a*.06});break;case"zap":this.burst({f:4e3,q:.5,dur:.35,vol:.5*r,type:"highpass"}),this.tone({f:90,type:"sawtooth",dur:.3,vol:.25*r,to:40});break;case"charge":this.tone({f:200,type:"sawtooth",dur:.12,vol:.06*r,to:900});break;case"horn":this.tone({f:98,type:"sawtooth",dur:1.6,vol:.22*r+.08,a:.2}),this.tone({f:123,type:"sawtooth",dur:1.6,vol:.18*r+.06,a:.2});break;case"kill":this.tone({f:660,type:"triangle",dur:.12,vol:.12}),this.tone({f:880,type:"triangle",dur:.2,vol:.12,delay:.1});break;case"whistle":this.tone({f:1900,type:"sine",dur:.25,vol:.08}),this.tone({f:2100,type:"sine",dur:.25,vol:.08,delay:.28});break;case"alarm":for(let a=0;a<4;a++)this.tone({f:a%2?700:900,type:"square",dur:.12,vol:.05,delay:a*.14});break;case"win":this.bugle([0,5,9,12,9,12],.16);break;case"lose":this.bugle([12,9,5,0],.32);break;case"click":this.tone({f:900,type:"triangle",dur:.04,vol:.06});break;default:break}}bugle(t,e){t.forEach((n,i)=>{let r=392*Math.pow(2,n/12);this.tone({f:r,type:"square",dur:e*.95,vol:.05,delay:i*e,dest:this.mus}),this.tone({f:r,type:"triangle",dur:e*.95,vol:.1,delay:i*e,dest:this.mus})})}update(t,e){if(!this.ctx||!e.player)return;let n=this.t(),i=e.player,r=i.F,a=i.alive&&!i.falling,o=i.spec.engine.kind==="rotary",l=e.camMode==="cockpit",c=r.rpm,h=o?55+c*70:40+c*55,d=this.eng;d.o1.frequency.setTargetAtTime(h,n,.08),d.o2.frequency.setTargetAtTime(h*.5,n,.08),d.lfo.frequency.setTargetAtTime(o?h/4.5:h/3,n,.1),d.f.frequency.setTargetAtTime((o?500:380)+c*(l?900:600),n,.1),d.nf.frequency.setTargetAtTime(h*3,n,.1),d.g.gain.setTargetAtTime(a&&!r.engineOut?(.06+c*.1)*(l?1.3:1):0,n,.15);let u=Math.min(1,r.speed/70);this.windG.gain.setTargetAtTime(.03+u*u*.25+(r.engineOut?.08:0),n,.2),this.windF.frequency.setTargetAtTime(400+u*1500,n,.2);let f=null,g=600;for(let p of e.planes){if(p===i||!p.alive)continue;let m=p.F.pos.distanceTo(r.pos);m<g&&(g=m,f=p)}let y=this.other;if(f){let p=f.F.pos.clone().sub(r.pos).normalize(),m=f.F.vel.clone().sub(r.vel).dot(p)*-1,_=1+Math.max(-.3,Math.min(.3,m/340)),v=(f.spec.engine.kind==="rotary"?60:44)*(.6+f.F.rpm*.6)*_;y.o1.frequency.setTargetAtTime(v,n,.1),y.o2.frequency.setTargetAtTime(v*.5,n,.1),y.lfo.frequency.setTargetAtTime(v/4,n,.1),y.g.gain.setTargetAtTime(.11*Math.pow(1-g/600,2),n,.1)}else y.g.gain.setTargetAtTime(0,n,.3)}silence(){if(!this.ctx)return;let t=this.t();this.eng.g.gain.setTargetAtTime(0,t,.1),this.other.g.gain.setTargetAtTime(0,t,.1),this.windG.gain.setTargetAtTime(0,t,.1)}},bn=new Ml;var Ri=()=>window.SkyNative;function Sl(s,t){let e=JSON.stringify(t);try{Ri()?Ri().save(s,e):localStorage.setItem(s,e)}catch{try{localStorage.setItem(s,e)}catch{}}}function va(s,t=null){try{let e=Ri()?Ri().load(s):localStorage.getItem(s);if(e)return JSON.parse(e)}catch{}return t}function hu(s){try{Ri()&&Ri().vibrate?Ri().vibrate(s):navigator.vibrate&&navigator.vibrate(s)}catch{}}var gy={quality:1,assist:1,difficulty:1,invert:0,sens:1,rudder:0,tilt:0,aimHelp:1,unlimitedAmmo:0,units:"period",ground:"fields",vol:.8,music:.4,allOpen:0},wl=class{constructor(){this.settings=Object.assign({},gy,va("linensky.settings",{})),this.progress=Object.assign({stars:{}},va("linensky.progress",{}));let t=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;va("linensky.settings")===null&&t&&(this.settings.quality=0),this.canvas=document.getElementById("scene"),this.hudCv=document.getElementById("hud"),this.renderer=new Cs({canvas:this.canvas,antialias:this.settings.quality>0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=qe,this.renderer.toneMapping=nl,this.renderer.toneMappingExposure=1.05,this.input=new Jr(this.hudCv),this.audio=bn,this.game=new ma(this.renderer,this.settings,bn),this.hud=new ga(this.hudCv,this.input),this.menus=new ya(document.getElementById("ui"),this),this.running=!1,this.paused=!1,this.resize(),addEventListener("resize",()=>this.resize()),window.__skyBack=()=>this.menus.back(),window.__skyPause=()=>{this.running&&!this.paused&&this.menus.pause(),bn.suspend()},window.__skyResume=()=>{bn.resume()},document.addEventListener("visibilitychange",()=>{document.hidden&&window.__skyPause()}),this.drag=null,this.spin=.6,this.hudCv.addEventListener("pointerdown",e=>{this.running||(this.drag=e.clientX)}),addEventListener("pointermove",e=>{this.drag!=null&&!this.running&&(this.spin+=(e.clientX-this.drag)*.01,this.drag=e.clientX)}),addEventListener("pointerup",()=>{this.drag=null}),document.addEventListener("pointerdown",()=>{bn.init(),bn.resume()},{once:!1}),this.last=performance.now(),this.menus.title(),this.applySettings(!1),requestAnimationFrame(e=>this.frame(e))}saveSettings(){Sl("linensky.settings",this.settings),this.applySettings(!1)}saveProgress(){Sl("linensky.progress",this.progress)}applySettings(t){let e=this.settings;this.input.invertY=!!e.invert,this.input.sens=e.sens,this.input.tilt=!!e.tilt,this.input.rudderButtons=e.assist===0||!!e.rudder,bn.setVol(e.vol,e.music),t&&this.game.sky.setGroundPlain(e.ground==="plain"),this.resize()}showroom(t,e,n){let i=this.game;if(this.show&&this.show.obj&&i.scene.remove(this.show.obj),this.show&&this.show.lev&&this.show.lev.dispose(),this.running)return;i.clear(),i.state="show";let r={kind:t,t:0};if((!i.sky.timeName||t==="title")&&i.sky.set(t==="title"?"dusk":"afternoon",1),t==="leviathan"){let a=new hs(i,"central",this.settings.quality);a.place(1800),a.root.position.set(0,1800,0),a.root.updateMatrixWorld(),r.lev=a,i.sky.set("dusk",1)}else{let o=Os(Se[t==="title"?"camel":e],n||{number:"9",player:!0});o.root.position.set(0,1800,0),i.scene.add(o.root),r.obj=o.root,r.model=o,t!=="title"&&i.sky.set("afternoon",1)}this.show=r}begin(t){this.show&&this.show.obj&&this.game.scene.remove(this.show.obj),this.show&&this.show.lev&&this.show.lev.dispose(),this.show=null,this.menus.show('<div class="loading"><div class="logo"><span>LINEN SKY</span><small>warming the engine\u2026</small></div></div>',"menu"),setTimeout(()=>{try{this.game.start(t),this.input.hasRockets=this.game.player.rockets>0,this.input.reset(),this.input.enabled=!0,this.input.state.throttle=.85,this.running=!0,this.paused=!1,this.menus.view="play",this.menus.hide(),this.endShown=!1}catch(e){console.error(e&&e.stack),this.menus.show('<div class="page"><h2>Something went wrong</h2><p class="sub">'+String(e&&e.message)+'</p><button data-act="title">Back</button></div>')}},30)}toTitle(){this.running=!1,this.paused=!1,this.input.enabled=!1,bn.silence(),this.game.clear(),this.menus.title()}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,[1,1.5,2.2][this.settings.quality]);this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.input.layout(t,e),this.hud.resize(t,e,Math.min(devicePixelRatio||1,2)),this.game.cam.aspect=t/e,this.game.cam.updateProjectionMatrix()}frame(t){requestAnimationFrame(i=>this.frame(i));let e=Math.min(.05,(t-this.last)/1e3);this.last=t,e>0||(e=1/60);let n=this.game;if(this.running){for(let i of this.input.taps)i==="pause"&&this.menus.pause(),i==="view"&&!this.paused&&(n.camMode=n.camMode==="chase"?"far":n.camMode==="far"?"cockpit":"chase");if(this.input.taps=[],!this.paused){let i=this.input.read();n.look=i.look;let r=n.player?n.player.hp:0;n.update(e,i),n.player&&n.player.hp<r-2&&hu(30),n.over&&n.overT>3.5&&!this.endShown&&(this.endShown=!0,this.paused=!0,this.input.enabled=!1,bn.silence(),this.menus.results())}this.renderer.render(n.scene,n.cam),this.endShown?this.hud.x.clearRect(0,0,this.hudCv.width,this.hudCv.height):this.hud.draw(n,this.settings,e)}else if(this.show){let i=this.show;i.t+=e;let r=n.cam;if(i.obj){let a=i.model;a.root.position.z-=e*0,sa(a,{roll:Math.sin(i.t*.7)*.4,pitch:Math.sin(i.t*.5)*.3,yaw:0,rpm:.85},e,{time:i.t,close:!0}),a.root.rotation.set(Math.sin(i.t*.4)*.04,0,Math.sin(i.t*.3)*.08);let o=innerWidth<innerHeight*1.2,l=a.radius*(i.kind==="title"?3:2.7),c=i.kind==="title"?i.t*.12+.6:this.spin,h=.18+Math.sin(i.t*.2)*.05,d=i.kind==="title"||o?0:-a.radius*.9;r.position.set(Math.sin(c)*Math.cos(h)*l+d*Math.cos(c),1800+Math.sin(h)*l,-Math.cos(c)*Math.cos(h)*l+d*Math.sin(c)),r.up.set(0,1,0),r.lookAt(d*Math.cos(c),1800,d*Math.sin(c)),r.fov!==40&&(r.fov=40,r.updateProjectionMatrix())}else if(i.lev){let a=i.t*.05+this.spin*.3+1.2,o=310;r.position.set(Math.sin(a)*o,1790,-Math.cos(a)*o),r.up.set(0,1,0),r.lookAt(0,1800,0),r.fov!==45&&(r.fov=45,r.updateProjectionMatrix());for(let l of i.lev.parts)l.prop&&(l.prop.rotation.z+=e*6)}r.updateMatrixWorld(),n.sky.update(r,e),n.fx.update(e,r,[]),this.renderer.render(n.scene,r),this.hud.x.setTransform(1,0,0,1,0,0),this.hud.x.clearRect(0,0,this.hudCv.width,this.hudCv.height)}}};window.addEventListener("error",s=>{window.__skyError=s.message});try{window.__sky=new wl}catch(s){window.__skyError=String(s&&s.stack),document.body.innerHTML='<p style="color:#fff;padding:20px">Linen Sky could not start: '+s.message+"</p>"}})();
