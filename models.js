import*as e from"./assets/three.js";function qe({caption:a,date:i},s,w,r){let p=document.createElement("canvas"),u=s*.1525;p.width=Math.ceil(s*w),p.height=Math.ceil(u*w);let o=p.getContext("2d");o.scale(p.width/s,p.height/u),o.textAlign="center",o.textBaseline="middle";let n=Math.min(s*.062,32),h=(S,k,P)=>{o.font=k+"px "+S,o.letterSpacing=k*P+"px"};function c(S,k,P,y){o.save(),o.translate(k,u*.5),o.rotate(-Math.PI/60),o.fillStyle=y,o.fillText(S,0,0,P),o.restore()}h("Sketch,cursive",n*.85,.04);let l=Math.min(o.measureText(i).width,s*.4);c(i,s*.94-l/2,l,"#595653"),h("Wen,serif",n,.035);let m=Math.min(o.measureText(a).width,s*.88-l-n*1.94);return c(a,.06*s+m/2,m,"#202535"),o.translate(.06*s+m+n*.97,u*.5),o.rotate(-Math.PI/20),o.scale(n*1.24/32,n*1.24/32),o.translate(-16,-16),o.strokeStyle="#ba4844",o.lineWidth=1.75,o.lineCap=o.lineJoin="round",o.stroke(r),p}function Je(a){let i=matchMedia("(prefers-reduced-motion: reduce)").matches,s=document.createElement("canvas"),w=s.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!w)return;let r=new e.WebGLRenderer({canvas:s,context:w,alpha:!0,antialias:!0});r.setPixelRatio(Math.min(devicePixelRatio*1.45,2.5)),r.setClearColor(0,0);let p=new e.Scene,u=new e.PerspectiveCamera(24,1,.1,120);u.position.z=29.6;let o=new e.Group,n=new e.Group;p.add(o),o.add(n);function h(t,d,v,A=0,V=0,j=0){let U=new e.Mesh(d,v);return t.add(U),U.position.set(A,V,j),U}function c(t,d,v,A,V=.045,j=.022){let U=new e.ExtrudeGeometry(d,{depth:V,bevelThickness:j,bevelSize:j,bevelSegments:4,curveSegments:28});return h(t,U,v,0,0,A)}function l(t){let d=new e.Shape(t.map(v=>new e.Vector2(...v)));return d.closePath(),d}function m(t,d,v,A=.016){let V=new e.CurvePath;for(let j=1;j<d.length;j++)V.add(new e.LineCurve3(new e.Vector3(...d[j-1]),new e.Vector3(...d[j])));return h(t,new e.TubeGeometry(V,50,A,5,!1),v)}let S=document.createElement("canvas");S.width=S.height=256;let k=S.getContext("2d"),P=1946,y=()=>(P=P*16807%2147483647)/2147483647,Y=k.createImageData(256,256);for(let t=0;t<Y.data.length;t+=4){let d=Math.floor(216+39*y());Y.data.set([d,d,d,255],t)}k.putImageData(Y,0,0);for(let t=0;t<2200;t++){let d=y()*256,v=y()*256;k.strokeStyle="rgba(140,115,90,.14)",k.beginPath(),k.moveTo(d,v),k.lineTo(d+y()*6-3,v+y()*2-1),k.stroke()}let O=new e.CanvasTexture(S);O.wrapS=O.wrapT=e.RepeatWrapping,O.repeat.set(.28,.28);let Z=t=>new e.MeshPhongMaterial({color:t,map:O,bumpMap:O,bumpScale:.038,specular:2366486,shininess:18}),F=new e.MeshPhongMaterial({color:11633987,specular:16772533,shininess:44}),X=new e.MeshPhongMaterial({color:16764530,specular:16777215,shininess:92,emissive:4924933}),M=6.28,I=3.86,$=l([[-M,-I],[M,-I],[M,I],[-M,I]]);c(n,$,Z(11567180),-.26,.13,.056),c(n,$,Z(8732731),-.105,.032);let ae=Z(9395769);for(let t of[-1,1]){let d=l([[t*M,I],[t*M,-I],[-.74*t,-.39]]);c(n,d,Z(t<0?16771526:15979174),.05,.026)}let G=l([[-M,-I],[-.38,.49],[.38,.49],[M,-I]]);c(n,G,ae,.06,.035),c(n,G,Z(16773846),.11);for(let t of[-1,1])m(n,[[t*(M-.16),-I+.17,.189],[t*.7,.18,.189]],F,.019),m(n,[[t*(M-.24),-I+.36,.187],[t*(M-.24),-I+.95,.187]],F,.012);m(n,[[-M+.28,-I+.17,.19],[M-.28,-I+.17,.19]],F,.015);let H=new e.Group;n.add(H),H.position.y=I;let B=new e.Shape;B.moveTo(-M,0),B.lineTo(M,0),B.lineTo(.45,-4.66),B.quadraticCurveTo(0,-4.96,-.45,-4.66),B.closePath();let ee=c(H,B,Z(8799032),.17,.044);ee.position.y=-.079,c(H,B,Z(16774879),.225,.055);for(let t of[0,.115]){for(let d of[-1,1])m(H,[[d*(M-.47-t*2),-.16-t,.319],[d*.65,-4.16+t*.8,.319]],F,t?.008:.018);m(H,[[-M+.47+t*2,-.16-t,.32],[M-.47-t*2,-.16-t,.32]],F,t?.008:.018)}for(let t of[-1,1])m(H,[[t*(M-.55),-.24,.116],[0,-4.53,.116]],F,.024);m(H,[[-M+.55,-.24,.116],[M-.55,-.24,.116]],F,.024);let f=l([[0,.77],[.11,.12],[.59,0],[.11,-.12],[0,-.77],[-.11,-.12],[-.59,0],[-.11,.12]]);c(H,f,X,.084,.018,.01).position.y=-2.15,h(H,new e.TorusGeometry(1.12,.016,6,64),F,0,-2.15,.124);for(let t of[-1,1])m(H,[[t*1.36,-2.15,.116],[t*2.54,-2.15,.116]],X,.014),h(H,new e.SphereGeometry(.06,8,6),X,t*1.6,-2.15,.116);let x=new e.Group;x.position.set(0,-4.22,.38),H.add(x);let C=document.createElement("canvas");C.width=C.height=128;let T=C.getContext("2d"),b=T.createRadialGradient(64,64,0,64,64,64);b.addColorStop(0,"rgba(54,15,2,.92)"),b.addColorStop(.68,"rgba(55,14,3,.77)"),b.addColorStop(.84,"rgba(78,30,5,.24)"),b.addColorStop(1,"rgba(78,32,6,0)"),T.fillStyle=b,T.fillRect(0,0,128,128);let L=new e.CanvasTexture(C);h(x,new e.PlaneGeometry(3.68,3.68),new e.MeshBasicMaterial({map:L,transparent:!0,depthWrite:!1}),.13,-.2,-.046);let _=new e.MeshPhongMaterial({color:8720935,specular:16356480,shininess:38,bumpMap:O,bumpScale:.003}),z=[[.001,-.05],[1.18,-.05],[1.34,.018],[1.4,.11],[1.38,.18],[1.31,.286],[1.24,.335],[1.17,.31],[1.14,.23],[1.1,.19],[1.05,.18],[1,.205],[.97,.185],[.94,.12],[.01,.12]],q=[],Re=[],Se=[],oe=144;z.forEach(([t,d],v)=>{for(let A=0;A<=oe;A++){let V=A*Math.PI*2/oe,j=Math.sin(5*V)+.55*Math.cos(3*V+1.8)+.42*Math.sin(11*V)+.2*Math.cos(15*V),U=e.MathUtils.smoothstep(t,1,1.37),fe=t+.069*j*U,ce=fe*Math.cos(V),K=fe*Math.sin(V);if(q.push(ce,K,d+U*Math.sin(4*V+.7)*.042),Se.push(ce,K),v&&A){let D=v*(oe+1)+A;Re.push(D-oe-2,D,D-1,D-oe-2,D-oe-1,D)}}});let de=new e.BufferGeometry;de.setAttribute("position",new e.Float32BufferAttribute(q,3)),de.setAttribute("uv",new e.Float32BufferAttribute(Se,2)),de.setIndex(Re),de.computeVertexNormals(),h(x,de,_),h(x,new e.TorusGeometry(.927,.018,7,96),F,0,0,.166);let re=new e.Shape;re.moveTo(0,-.584),re.bezierCurveTo(-.23,-.32,-.71,-.06,-.62,.33),re.bezierCurveTo(-.55,.63,-.19,.65,0,.35),re.bezierCurveTo(.23,.65,.56,.64,.62,.33),re.bezierCurveTo(.72,-.07,.24,-.34,0,-.584),c(x,re,new e.MeshPhongMaterial({color:11806507,shininess:36,specular:16745823}),.143,.058,.045);let ie=re.getPoints(80).map(t=>new e.Vector3(t.x,t.y,.252));h(x,new e.TubeGeometry(new e.CatmullRomCurve3(ie,!0),120,.022,6,!0),X);for(let t=0;t<32;t++){let d=t*Math.PI/16;h(x,new e.SphereGeometry(t%4?.02:.035,6,5),X,.835*Math.cos(d),.835*Math.sin(d),.145)}let se=new e.Group;p.add(se),se.rotation.z=.255;let ke=new e.MeshBasicMaterial({color:15976328,transparent:!0,opacity:.58}),Ae=new e.CatmullRomCurve3(Array.from({length:140},(t,d)=>{let v=d/140*Math.PI*2;return new e.Vector3(11.45*Math.cos(v),2.57*Math.sin(v),-1.2-Math.sin(v)*2.1)}),!0);h(se,new e.TubeGeometry(Ae,160,.015,5,!0),ke);let N=new e.DirectionalLight(16774109,2.1);N.position.set(-11,10,9);let W=new e.DirectionalLight(16764293,1.35);W.position.set(10,-5,1);let He=new e.PointLight(16775404,48,24,2);p.add(N,W,He,new e.HemisphereLight(16775407,8424362,1.16));let ge=new AbortController,J={signal:ge.signal,passive:!0},Me=0,pe=0,ue=0,ve=0,xe,Q=0,te;function Ge(){if(te){te.finish();return}let t=a.clientWidth,d=a.clientHeight;!t||!d||(r.setSize(t,d,!1),u.aspect=t/d,u.updateProjectionMatrix(),i&&Ie(performance.now()))}window.addEventListener("resize",Ge,J);let Ve=new ResizeObserver(Ge);Ve.observe(a),document.addEventListener("pointermove",t=>{Me=t.clientX/innerWidth-.5,pe=t.clientY/innerHeight-.5},J);function Ce(){ge.signal.aborted||(te?.finish(),ge.abort(),Ve.disconnect(),cancelAnimationFrame(xe),p.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),te?.texture.dispose(),O.dispose(),L.dispose(),r.dispose(),s.remove(),a.classList.remove("ready","opening"))}function Xe(t){let{start:d,finish:v,card:A,scale:V,x:j,y:U,cover:fe,unit:ce,vw:K,vh:D}=te,me=Math.max(0,(t-d)/1160),le=(Te,we)=>e.MathUtils.smootherstep(me,Te,we),be=le(.02,.4),he=le(.3,.68),ne=le(.54,1),Pe=le(0,.74);u.setViewOffset(K,D,K/2-(j+(fe.x-j)*Pe),D/2-(U+(fe.y-U)*Pe),K,D),ke.opacity=.58*(1-le(0,.34)),H.rotation.x=-be*3.28,o.rotation.x*=1-he,o.rotation.y*=1-he,o.rotation.z*=1-he,o.position.y*=1-he,n.position.y=-he*7.8-ne*(D*.59/ce+5),n.rotation.set(-ne*.46,ne*.26,-ne*.2);let Ee=le(.58,1);A.position.y=he*(1-ne)*1.55,A.rotation.z=Ee*.03316,A.rotation.x=.12*Math.sin(Math.PI*Ee),A.scale.setScalar(1+(V-1)*Ee),me>=1&&v()}function Ie(t){if(i||(xe=requestAnimationFrame(Ie)),t-Q<32&&Q&&!te&&!i)return;Q=t;let d=i?0:t/1e3;ue+=(Me-ue)*.1,ve+=(pe-ve)*.1,o.rotation.set(-.09+ve*.36+Math.cos(d*.83)*.064,-.25+ue*.76+Math.sin(d*.76)*.21,.12+.035*Math.sin(d*.79)),o.position.y=.18*Math.sin(d*1.21),se.rotation.z=.265+.06*Math.sin(d*.64),He.position.set(5*Math.sin(d*.9)+ue*7,4+Math.cos(d)*1.4,6),te&&Xe(t),r.render(p,u)}async function Ye(t){if(i||document.hidden||!a.clientHeight){Ce();return}try{let le=function(){t.img.complete&&t.img.naturalWidth>U.naturalWidth&&(D.drawImage(t.img,V,V,v*.925,j),me.needsUpdate=!0)},{photo:d,W:v,H:A,edge:V,imgH:j}=t,U=new Image;if(U.src=d.thumb,await U.decode(),ge.signal.aborted)return;let fe=new Path2D(document.querySelector(".inscription path").getAttribute("d")),ce=document.createElement("canvas"),K=Math.min(2,1100/v);ce.width=Math.round(v*K),ce.height=Math.round(A*K);let D=ce.getContext("2d");D.scale(K,K),D.fillStyle="#faf5eb",D.fillRect(0,0,v,A),D.strokeStyle="#c79a5b",D.strokeRect(2,2,v-4,A-4),D.drawImage(U,V,V,v*.925,j),D.drawImage(qe(d,v,K,fe),0,A-v*.1525,v,v*.1525);let me=new e.CanvasTexture(ce);me.colorSpace=e.SRGBColorSpace,t.img.addEventListener("load",le,J),le();let be=Math.min(11.3,7.13*v/A),he=h(o,new e.PlaneGeometry(be,be*A/v),new e.MeshBasicMaterial({map:me}),0,0,.002),ne=a.getBoundingClientRect(),Pe=ne.x+ne.width/2,Ee=ne.y+ne.height/2,Te=document.body.clientWidth,we=document.body.clientHeight,De=ne.height/(2*u.position.z*Math.tan(Math.PI/15)),Ze=v/(De*be);u.fov=360/Math.PI*Math.atan(we/(2*De*u.position.z)),r.setPixelRatio(Math.min(devicePixelRatio,1.75,Math.sqrt(31e5/(Te*we)))),r.setSize(Te,we,!1),Ve.disconnect(),a.classList.add("opening"),s.className="unfold",document.body.append(s),await new Promise(We=>{let Qe=setTimeout(We,1350),Le=()=>{clearTimeout(Qe),We()};te={start:performance.now(),finish:Le,card:he,texture:me,scale:Ze,x:Pe,y:Ee,cover:t,unit:De,vw:Te,vh:we},s.addEventListener("pointerdown",Le,J),document.addEventListener("keydown",Le,J),document.addEventListener("visibilitychange",Le,J)})}catch{}finally{Ce()}}return s.addEventListener("webglcontextlost",Ce,J),Ge(),i||Ie(performance.now()),a.appendChild(s),a.classList.add("ready"),{dispose:Ce,open:Ye}}import*as g from"./assets/three.js";function Ke(){let a=[],i=[],s=[],p=(n,h,c)=>(a.push(n/36-.5,h/20-.5,c),a.length/3-1);for(let n=0;n<=20;n++)for(let h=0;h<=36;h++){let c=p(h,n,0);h&&n&&i.push(c-36-2,c-36-1,c,c-36-2,c,c-1)}for(let n=0;n<36;n++)s.push([n,0]);for(let n=0;n<20;n++)s.push([36,n]);for(let n=36;n>0;n--)s.push([n,20]);for(let n=20;n>0;n--)s.push([0,n]);let u=a.length/3;for(let[n,h]of s){let c=p(n,h,1),l=c+2===u+s.length*2?u:c+2;p(n,h,2),i.push(c,c+1,l+1,c,l+1,l)}let o=new g.BufferGeometry;return o.setAttribute("position",new g.Float32BufferAttribute(a,3)),o.setIndex(i),o}var $e=`
  uniform vec2 size, center;
  uniform float curl, turn, margin;
  varying vec2 paper;
  varying float layer;
  varying vec3 normalEye, eye;
  void main(){
    vec2 p = position.xy * size;
    layer = position.z;
    #ifdef SHADOW
      p += position.xy * (2.0 * margin);
    #else
      // Slightly ease the four tips of the cut stock.
      if (abs(position.x) > .499 && abs(position.y) > .499)
        p -= sign(p) * min(1.15, size.x * .003);
    #endif
    paper = p;
    vec2 q = clamp(2.0 * p / size, -1.0, 1.0);
    float bend = curl * (q.x*q.x * (1.0 + turn*q.x*.40) - .16*q.y*q.y - .20*q.x*q.y);
    vec2 slope = curl * vec2(2.0*q.x + 1.2*turn*q.x*q.x - .20*q.y, -.32*q.y - .20*q.x) * 2.0/size;
    normalEye = normalMatrix * vec3(-slope, 1.0);
    float thickness = clamp(size.x*.005, 1.8, 3.4);
    float back = max(0.0, layer-1.0);
    p.y -= back * thickness * .53;
    vec4 view = modelViewMatrix * vec4(p,bend-back*thickness,1.0);
    eye = -view.xyz;
    gl_Position = projectionMatrix * view;
    // CSS perspective() is local to each card, including during pan and zoom.
    gl_Position.xy += center * gl_Position.w;
    #ifdef SHADOW
      gl_Position.xy += vec2(.08, -.42) * margin * projectionMatrix[1][1] * vec2(projectionMatrix[0][0]/projectionMatrix[1][1], 1.);
    #endif
  }
`,et=`
  uniform vec2 size;
  uniform float alpha, margin;
  varying vec2 paper;
  void main(){
    vec2 d = abs(paper)-.5*size;
    float r = length(max(d,0.)) + min(max(d.x,d.y),0.);
    float soft = 1.0-smoothstep(-.75, .95, r/margin);
    vec2 nearEdge = abs(paper + vec2(.06,-.31)*margin)-.5*size;
    float contact = 1.0-smoothstep(-.22,.26,max(nearEdge.x,nearEdge.y)/margin);
    gl_FragColor = vec4(.008,.016,.045,alpha*(.55*soft+.39*contact));
  }
`,tt=`
  uniform sampler2D photo, ink, grain;
  uniform vec2 size;
  uniform float alpha, brightness, gloss, detail, lettering;
  varying vec2 paper;
  varying float layer;
  varying vec3 normalEye, eye;
  void main(){
    vec2 uv = paper / size + .5;
    vec2 px = uv * size;
    float width = size.x;
    vec2 inset = min(px,size-px);
    float edge = min(inset.x,inset.y);
    vec2 windowSize = vec2(.925*width,size.y-.19*width);
    vec2 printUV = (px - vec2(.0375,.1525)*width) / windowSize;
    vec2 border = min(printUV,1.0-printUV)*windowSize;
    float frame = min(border.x,border.y);
    float aa = max(.2,.55*fwidth(frame));
    float cover = smoothstep(-aa,aa,frame);
    vec3 light = reflect(-normalize(eye), normalize(normalEye));
    float band = light.x + light.y*.54;
    float silk = exp(-9.*pow(abs(band+.36),2.));
    vec3 rgb;
    if (frame > aa && layer < .5) {
      rgb = texture2D(photo,printUV).rgb;
      float sheen = gloss*(.022*silk + .038*smoothstep(.40,1.,abs(band)));
      rgb = mix(rgb,vec3(1.,.983,.949),sheen);
    } else {
      float grainValue = texture2D(grain, paper/145.).r - .5;
      float flash = exp(-110.*pow(abs(band+.14),2.));
      float shine = .18 + .36*silk + .78*flash + .19*light.y;
      vec3 gold = mix(vec3(.64,.436,.208),vec3(1.,.939,.749),shine);
      if (layer > .5) {
        float z = layer-1.;
        rgb = gold * (.81+.17*cos(10.*z)) + vec3(.15,.148,.16)*(1.-z);
        rgb += .045*grainValue;
      } else {
        float falloff = .46*uv.x + .54*(1.-uv.y);
        rgb = mix(vec3(.994,.982,.947),vec3(.918,.890,.839),falloff);
        rgb += .024*silk + .029*grainValue + .033*smoothstep(.76,1.,falloff);
        // A fine hot-stamped line just inside the bevel and the recessed image.
        float line = max(.62,.65*fwidth(edge));
        float rule = 1.-smoothstep(.10,line+.42,abs(edge-clamp(width*.006,1.7,3.2)));
        rgb = mix(rgb,gold,.92*rule);
        rgb += vec3(.045,.041,.03)*(1.-smoothstep(.0,1.1,edge));
        rgb *= 1.0-.20*(1.-smoothstep(0.,1.25,abs(frame)));
        if (px.y < width*.1525) {
          vec4 mark = texture2D(ink,vec2(uv.x,px.y/(width*.1525)));
          rgb = mix(rgb,mark.rgb,mark.a*lettering);
        }
        if (cover > 0.) rgb = mix(rgb,texture2D(photo,printUV).rgb,cover);
      }
    }
    gl_FragColor = vec4(rgb*brightness,alpha*mix(1.,cover,detail));
  }
`;function nt(){let a=new Uint8Array(65536);for(let s=0;s<a.length;s++)a[s]=Math.random()*256;let i=new g.DataTexture(a,256,256,g.RedFormat);return i.wrapS=i.wrapT=g.RepeatWrapping,i.minFilter=g.LinearMipmapLinearFilter,i.magFilter=g.LinearFilter,i.generateMipmaps=i.needsUpdate=!0,i}function ot(a,i){let s=a.naturalWidth,w=a.naturalHeight,r=Math.min(1,i/Math.max(s,w)),p=document.createElement("canvas");p.width=Math.max(1,Math.round(s*r)),p.height=Math.max(1,Math.round(w*r));let u=p.getContext("2d");return u.imageSmoothingQuality="high",u.drawImage(a,0,0,p.width,p.height),new g.CanvasTexture(p)}function at(a,i,s,w){let r=document.createElement("canvas");r.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",r.setAttribute("aria-hidden","true"),r.hidden=!0;let p=new g.Scene,u=new g.PerspectiveCamera,o=new Map,n=new Map,h,c,l,m,S,k,P=!1,y=!1,Y,O,Z,F,X=!1;function M(){r.hidden=!0;for(let[f,x]of n)f.style.opacity=x;n.clear()}function I(f){p.remove(f.face,f.shadow),f.face.material.dispose(),f.shadow.material.dispose(),f.u.photo.value?.dispose(),f.u.ink.value?.dispose()}function $(){if(!P){P=!0,M(),a.removeEventListener("load",ae,!0),a.removeEventListener("error",ae,!0),document.fonts?.removeEventListener("loadingdone",G),r.removeEventListener("webglcontextlost",$);for(let f of o.values())I(f);o.clear(),l?.dispose(),m?.dispose(),S?.dispose(),h?.dispose(),r.remove()}}function ae(f){!P&&(!f||f.target.tagName==="IMG")&&w()}function G(){for(let f of o.values())f.labelWidth=0;ae()}function H(){let f={size:{value:new g.Vector2},center:{value:new g.Vector2},photo:{value:null},ink:{value:null},grain:{value:S},brightness:{value:1},alpha:{value:1},turn:{value:0},curl:{value:0},margin:{value:0},gloss:{value:1},detail:{value:0},lettering:{value:1}};function x(C,T,b){let L=new g.ShaderMaterial({uniforms:f,vertexShader:$e,fragmentShader:T,defines:b,transparent:!0,depthWrite:!1,depthTest:!1}),_=new g.Mesh(C,L);return _.frustumCulled=!1,p.add(_),_}return{u:f,face:x(l,tt,{}),shadow:x(m,et,{SHADOW:1})}}function B(f,x){let{i:C,x:T,y:b,W:L,H:_,scale:z,depth:q,spin:Re,pitch:Se,yaw:oe,opacity:de,brightness:re}=f,{img:ie,bitmap:se,fit:ke,full:Ae}=s[C],N=o.get(C);N||(N=H(),o.set(C,N));let{u:W,face:He,shadow:ge}=N,J=ie.src,Me=J===i[C].thumb,pe=Math.min(h.capabilities.maxTextureSize,f.zoomed&&!Me?Ae:ke);if(N.src!==J||N.limit<pe){let Q=!Me&&se&&Math.max(se.width,se.height)===pe;if(Q||ie.complete&&ie.naturalWidth&&ie.naturalHeight&&(!ie.currentSrc||ie.currentSrc===J)){let te=Q?new g.Texture(se):ot(ie,pe);Q&&(te.needsUpdate=!0),W.photo.value?.dispose(),W.photo.value=te,N.src=J,N.limit=pe,X=!0}}if(!W.photo.value)return!1;(N.labelWidth!==L||N.ratio!==F)&&(W.ink.value?.dispose(),W.ink.value=new g.CanvasTexture(qe(i[C],L,Math.max(2,F*1.4),k)),N.labelWidth=L,N.ratio=F,X=!0);let ue=Math.min(1,Math.abs(oe)/30),ve=Math.max(0,Math.min(1,(1.4-z)*2.5));W.size.value.set(L,_),W.center.value.set(2*T/Y-1,1-2*b/O),W.alpha.value=de,W.detail.value=f.detail??0,W.lettering.value=Math.max(0,1-Math.abs(f.d)*1.28),W.brightness.value=re,W.turn.value=oe/30,W.curl.value=ve*Math.min(L,_)*(.012+.032*ue),W.margin.value=Math.min(74,Math.max(28,L*.13)),W.gloss.value=ve*(.28+ue);let xe=Math.PI/180;for(let Q of[ge,He])Q.visible=!0,Q.position.z=q,Q.rotation.set(-Se*xe,oe*xe,-Re*xe,"ZYX"),Q.scale.setScalar(z),Q.renderOrder=x++;return!0}function ee(f,x,C,T){if(!P)try{if(!x||!C||!f.length){M();return}let b=f[0].F;(Y!==x||O!==C||F!==T||b!==Z)&&(Y=x,O=C,F=T,Z=b,h.setSize(Math.round(x*T),Math.round(C*T),!1),u.fov=2*Math.atan(C/(2*b))*180/Math.PI,u.aspect=x/C,u.position.z=b,u.far=b+5e3,u.updateProjectionMatrix());let L=f.filter(z=>z.opacity>0&&Math.abs(z.x-x/2)<x/2+(.65*z.W+.24*z.H+95)*z.scale*b/(b-z.depth));L.sort((z,q)=>Math.abs(q.d)-Math.abs(z.d)||z.i-q.i);let _=new Set(L.map(z=>z.i));for(let[z,q]of o)_.has(z)||(I(q),o.delete(z));if(!L.length||!L.every((z,q)=>B(z,q*2))){M();return}if(h.render(p,u),y||c.isContextLost()||X&&c.getError()!==c.NO_ERROR){$();return}X=!1;for(let z of f){let q=s[z.i].card.querySelector(".paper")||s[z.i].card;n.has(q)||(n.set(q,q.style.opacity),q.style.opacity="0")}r.hidden=!1}catch{$()}}try{if(c=r.getContext("webgl2",{alpha:!0,antialias:!0,depth:!1,stencil:!1}),!c)return{draw(){},dispose(){}};h=new g.WebGLRenderer({canvas:r,context:c,alpha:!0,antialias:!0}),h.debug.onShaderError=()=>{y=!0},l=Ke(),m=new g.PlaneGeometry(1,1,16,8),S=nt(),k=new Path2D(s[0].card.querySelector(".inscription path")?.getAttribute("d")||"M15 27C11 23-2 10 5 6c4-3 10 4 11 8C19 3 31 0 28 10c-1 5-7 11-15 17m1-2C7 15 2 13 4 8"),a.append(r),a.addEventListener("load",ae,!0),a.addEventListener("error",ae,!0),document.fonts?.addEventListener("loadingdone",G),r.addEventListener("webglcontextlost",$)}catch{$()}return{draw:ee,dispose:$,suspend:M}}import*as E from"./assets/three.js";var ye=Math.sqrt(3.3264000000000005);import*as R from"./assets/three.js";function _e({stars:a,lights:i}){let s=document.createElement("canvas");s.width=64*i.length,s.height=64;let w=s.getContext("2d");i.forEach((l,m)=>w.drawImage(l,64*m,0));let r=new R.CanvasTexture(s),p=[],u=[];for(let l of a)p.push(l.x,l.height,l.z),u.push(l.phase,l.speed,l.size,l.kind);let o=new R.BufferGeometry;o.setAttribute("position",new R.Float32BufferAttribute(p,3)),o.setAttribute("traits",new R.Float32BufferAttribute(u,4));let n=new R.ShaderMaterial({transparent:!0,depthWrite:!1,blending:R.AdditiveBlending,uniforms:{sprites:{value:r},clock:{value:0},scale:{value:1}},vertexShader:`
      uniform float clock, scale;
      attribute vec4 traits;
      varying float alpha, kind, angle;
      void main(){
        float t=fract(traits.x+clock*traits.y);
        float a=6.283185*t+float(gl_VertexID);
        vec3 p=vec3(position.x+.017*cos(a),position.y*(1.-2.*t),position.z+.018*sin(a));
        vec4 v=modelViewMatrix*vec4(p,1.);
        float z=(modelMatrix*vec4(p,1.)).z;
        kind=traits.w;
        angle=a+clock*.19;
        float size=kind<2.?(z>.38?11.:8.):kind<4.?17.:14.;
        gl_PointSize=max(2.,scale*traits.z*size/(-v.z));
        alpha=min(1.,min(t,1.-t)*10.)*(.56+.26*cos(a*3.+clock*1.2))*(.84-.17*z);
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      varying float alpha, kind, angle;
      uniform sampler2D sprites;
      void main(){
        vec2 st=gl_PointCoord.xy-.5;
        if(kind>3.5){
          float c=cos(angle),s=sin(angle);
          st=mat2(c,-s,s,c)*st;
        }
        if(dot(st,st)>.25) discard;
        vec4 c=texture2D(sprites,vec2((kind+st.x+.5)/6.,.5-st.y));
        gl_FragColor=vec4(c.rgb,c.a*alpha);
      }
    `}),h=new R.Points(o,n);h.frustumCulled=!1,h.renderOrder=2;function c(l,m,S){o.setDrawRange(0,m<230?275:a.length),n.uniforms.clock.value=l,n.uniforms.scale.value=ye*S*Math.max(.68,m/308)}return{mesh:h,tex:r,update:c}}function je(){let a=new R.Mesh(new R.SphereGeometry(1,96,56),new R.ShaderMaterial({transparent:!0,depthWrite:!1,blending:R.AdditiveBlending,uniforms:{sway:{value:new R.Vector2}},vertexShader:`
      varying vec3 eye, norm;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        eye=-v.xyz;
        norm=normalMatrix*normal;
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      uniform vec2 sway;
      varying vec3 eye, norm;
      void main(){
        vec3 n=normalize(norm),v=normalize(eye),r=reflect(-v,n);
        float angle=1.-clamp(dot(n,v),0.,1.);
        float fresnel=angle*angle*angle;
        float yaw=.135*sway.x;
        vec3 cold=vec3(.68,.85,1.);
        vec3 warm=vec3(1.,.74,.44);
        float strip=dot(r,normalize(vec3(-.62+yaw,.67,-.42)));
        float amber=dot(r,normalize(vec3(.18-yaw,-.73,-.65)));
        float flash=smoothstep(.959,1.,strip);
        vec3 c=mix(warm,cold,smoothstep(-.67,.1,n.y));
        float power=.18*fresnel+.095*flash+.058*smoothstep(.81,1.,amber);
        float glint=smoothstep(.991,1.,dot(r,normalize(vec3(.71,.57+yaw,-.37))));
        vec2 azimuth=n.xy/max(.001,length(n.xy));
        float upper=dot(azimuth,normalize(vec2(-.68,.72)+sway*.26));
        float lower=dot(azimuth,normalize(vec2(.36,-.95)-sway*.31));
        float streak=angle-.607-.074*sway.x+.036*sway.y;
        float ribbon=(1.-smoothstep(.0,.07,abs(streak)))*smoothstep(.89,.995,upper);
        float line=1.-smoothstep(.0,.014,abs(streak+.082));
        float gild=smoothstep(.88,1.,lower)*(1.-smoothstep(.0,.082,abs(angle-.731-.065*sway.y)));
        gl_FragColor=vec4(c,power+.10*glint+.14*ribbon+.11*line*smoothstep(.91,.99,upper)+.16*gild);
      }
    `}));return a.renderOrder=3,a}function Oe(){let a=new R.Mesh(new R.PlaneGeometry(1,1),new R.ShaderMaterial({transparent:!0,depthWrite:!1,blending:R.AdditiveBlending,uniforms:{size:{value:new R.Vector2},light:{value:0}},vertexShader:`
      uniform vec2 size;
      varying vec2 local;
      void main(){
        local=position.xy*(size+.21);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(local,-.009,1.);
      }
    `,fragmentShader:`
      uniform float light;
      uniform vec2 size;
      varying vec2 local;
      void main(){
        vec2 d=max(abs(local)-.5*size,0.);
        float gap=length(d);
        float glow=.71*exp(-gap*164.)+.34*exp(-gap*36.);
        gl_FragColor=vec4(1.,.77,.38,light*glow);
      }
    `}));return a.visible=!1,a.renderOrder=1,a}var Be=1.05,ze=Math.PI/180;function it(a,i){let w=new E.BoxGeometry(a,i,.008,14,10,2),r=w.getAttribute("position"),p=w.getAttribute("normal"),u=[];for(let o=0;o<r.count;o++){let n=r.getX(o),h=r.getY(o),c=r.getZ(o),l=2*n/a,m=2*h/i,S=.008*(l*l-.24*m*m-.18*l*m),k=Math.abs(c)>.001?.0014:0,P=y=>Math.abs(y)>.999?Math.sign(y)*k:0;r.setXYZ(o,n-P(l),h-P(m),c+S),u.push(l*.5+.5,m*.5+.5,p.getZ(o),c/.008+.5)}return w.setAttribute("paper",new E.Float32BufferAttribute(u,4)),w.computeVertexNormals(),w.computeBoundingSphere(),w}function st(a,i,s){let w=new E.Texture(a);return w.needsUpdate=!0,new E.ShaderMaterial({uniforms:{photo:{value:w},size:{value:new E.Vector2(i,s)},light:{value:0}},vertexShader:`
      attribute vec4 paper;
      varying vec4 stock;
      varying vec3 toEye, norm;
      varying float depth;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        stock=paper;
        toEye=-v.xyz;
        norm=normalMatrix*normal;
        depth=(modelMatrix*vec4(position,1.)).z;
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      uniform sampler2D photo;
      uniform float light;
      uniform vec2 size;
      varying vec4 stock;
      varying vec3 toEye, norm;
      varying float depth;
      void main(){
        vec3 n=normalize(norm),v=normalize(toEye),r=reflect(-v,n);
        float band=r.x+r.y*.62;
        float silk=exp(-10.*(band+.35)*(band+.35));
        float gleam=exp(-94.*(band+.42)*(band+.42));
        float shade=clamp(.62+.25*n.y-.16*n.x+.35*silk+.26*gleam,0.,1.);
        vec3 gold=mix(vec3(.61,.37,.183),vec3(1.,.94,.77),shade);
        vec3 color;
        if(abs(stock.z)<.5){
          color=gold*(.86+.14*stock.w)+.10*stock.w;
          color+=light*vec3(.35,.26,.11);
        }else{
          vec2 st=stock.xy;
          if(stock.z<0.) st.x=1.-st.x;
          vec2 inset=min(st,1.-st)*size;
          float edge=min(inset.x,inset.y);
          float aa=max(.0001,.55*fwidth(edge));
          // Keep narrow prints delicate and leave a wider highlight for the selection.
          float margin=min(.0075,.024*max(size.x,size.y))+.0015*light;
          float cover=smoothstep(margin-aa,margin+aa,edge);
          vec2 uv=(st*size-margin)/(size-2.*margin);
          float haze=1.-smoothstep(-.72,.5,depth);
          vec3 image=texture2D(photo,uv,haze*(1.-light)*.86-.42).rgb;
          float angle=1.-max(0.,dot(v,n));
          float coat=.03*silk+.012*gleam+.08*angle*angle;
          image=mix(image,vec3(.94,.96,1.),coat);
          vec3 rim=mix(gold,vec3(1.,.957,.868),.42+.27*silk);
          rim*=1.-.29*(1.-smoothstep(.0,.0027,abs(edge-margin)));
          rim+=light*vec3(.45,.35,.15);
          color=mix(rim,image,cover);
        }
        // Depth haze is opaque, never alpha blended. A rear photo cannot
        // shine through the print in front when the two exchange places.
        float fog=(1.-smoothstep(-.84,.60,depth))*.80*(1.-.94*light);
        color=mix(color,vec3(.065,.107,.183),fog);
        gl_FragColor=vec4(color,1.);
      }
    `})}function ct(){let a=new E.PerspectiveCamera(2*Math.atan(Be/ye)/ze,1,.5,4);return a.position.z=2.08,a.updateMatrixWorld(),a}var Ue=new E.Matrix4,Ne=new E.Quaternion;function lt(a,i,s,w){Ue.set(i[0],-i[1],i[2],0,-i[3],i[4],-i[5],0,i[6],-i[7],i[8],0,0,0,0,1),a.quaternion.setFromRotationMatrix(Ue),Ne.copy(a.quaternion).invert();for(let r of w){let{i:p,local:u,angle:o,pitch:n,yaw:h,magnification:c}=r,l=s[p];l.position.set(u[0],-u[1],u[2]),l.rotation.set(n*ze,h*ze,-o*ze,"ZYX"),l.quaternion.premultiply(Ne),l.scale.setScalar(c)}}var ht=[[-1,-1],[1,-1],[1,1],[-1,1]],Fe=new E.Vector3;function dt(a,i,s,w,r,p,u){let o,n,h=1/0;for(let c=0;c<=4;c++){let[l,m]=ht[c%4];Fe.set(l*p/2,m*u/2,.009).applyMatrix4(s.matrixWorld).project(w);let S=Fe.x*r-a,k=-Fe.y*r-i;if(c){let P=S-o,y=k-n,Y=Math.min(1,Math.max(0,-(o*P+n*y)/(P*P+y*y||1)));h=Math.min(h,Math.hypot(o+P*Y,n+y*Y))}o=S,n=k}return h}function pt(a,i,s,w){let r=document.createElement("canvas");r.id="crystal",r.setAttribute("aria-hidden","true");let p=r.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,stencil:!1});if(!p)return;let u=new E.Scene,o=new E.Group,n=ct(),h=new E.Raycaster,c=new E.Vector2,l=[],m=[],S,k,P,y,Y=!1,O=!1,Z=!0,F=0,X=0;function M(){O||w()}function I(){if(!O){O=!0,r.removeEventListener("webglcontextlost",M),r.remove();for(let G of[...l,y,P,k?.mesh])G&&(G.geometry.dispose(),G.material.uniforms.photo?.value.dispose(),G.material.dispose());k?.tex.dispose(),u.clear(),S?.dispose(),p.isContextLost()||S?.forceContextLoss(),r.width=r.height=1}}try{S=new E.WebGLRenderer({canvas:r,context:p,alpha:!0,antialias:!0}),S.debug.onShaderError=()=>{Y=!0};for(let{i:G,width:H,height:B,img:ee}of i){let f=new E.Mesh(it(H,B),st(ee,H,B));f.userData.id=G,l.push(f),o.add(f)}k=_e(s),P=je(),y=Oe(),o.add(k.mesh,y),u.add(o,P),r.addEventListener("webglcontextlost",M),a.insertBefore(r,a.querySelector("#flurry"))}catch{I();return}function $(G,H,B,ee,f){if(O)return!1;try{let x=Math.min(devicePixelRatio||1,2,1440/(G*2*Be));if(F!==G||X!==x){F=G,X=x;let T=a.getBoundingClientRect(),b=devicePixelRatio||1,L=2*Math.ceil(G*Be*b)/b,_=q=>Math.round(q*b)/b-q;r.style.marginLeft=_(T.left+T.width/2)+"px",r.style.marginTop=_(T.top+T.height/2)+"px",n.fov=2*Math.atan(L/(2*G*ye))/ze,n.updateProjectionMatrix();let z=Math.round(L*x);S.setSize(z,z,!1),r.style.width=r.style.height=L+"px"}lt(o,H,l,i);for(let{i:T,light:b}of i)l[T].material.uniforms.light.value=T===f?Math.max(.18,b):b;let C=ee>=0?ee:f;if(y.visible=C>=0,y.visible){let T=l[C];y.position.copy(T.position),y.quaternion.copy(T.quaternion),y.scale.copy(T.scale);let{width:b,height:L,light:_}=i[C];y.material.uniforms.size.value.set(b,L),y.material.uniforms.light.value=ee>=0?_:.2}return k.update(B,G,X),P.material.uniforms.sway.value.set(.83*H[2]+.17*Math.sin(B*.51),.8*H[5]+.2*Math.cos(B*.39)),S.render(u,n),Y||p.isContextLost()||Z&&p.getError()!==p.NO_ERROR?!1:(Z=!1,!0)}catch{return!1}}function ae(G,H,B=0,ee=-1){let f=F*ye/n.projectionMatrix.elements[5];if(c.set(G/f,-H/f),h.setFromCamera(c,n),m.length=0,h.intersectObjects(l,!1,m),m.length)return m[0].object.userData.id;if(!B)return-1;let x=-1,C=1/0;for(let{i:T,width:b,height:L,z:_}of i){let q=dt(G,H,l[T],n,f,b,L)-(T===ee?5:0)-_*.5;q<=B&&q<C&&(C=q,x=T)}return x}return{draw:$,pick:ae,dispose:I}}export{pt as createCrystal,at as createPrints,Je as makeLetter};
