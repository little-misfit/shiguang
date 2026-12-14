import*as e from"./assets/three.js";function Pe({caption:l,date:f},i,B,g){let u=document.createElement("canvas"),p=i*.1525;u.width=Math.ceil(i*B),u.height=Math.ceil(p*B);let o=u.getContext("2d");o.scale(u.width/i,u.height/p),o.textAlign="center",o.textBaseline="middle";let n=Math.min(i*.062,32),d=(V,G,U)=>{o.font=G+"px "+V,o.letterSpacing=G*U+"px"};function r(V,G,U,N){o.save(),o.translate(G,p*.5),o.rotate(-Math.PI/60),o.fillStyle=N,o.fillText(V,0,0,U),o.restore()}d("Sketch,cursive",n*.85,.04);let C=Math.min(o.measureText(f).width,i*.4);r(f,i*.94-C/2,C,"#595653"),d("Wen,serif",n,.035);let P=Math.min(o.measureText(l).width,i*.88-C-n*1.94);return r(l,.06*i+P/2,P,"#202535"),o.translate(.06*i+P+n*.97,p*.5),o.rotate(-Math.PI/20),o.scale(n*1.24/32,n*1.24/32),o.translate(-16,-16),o.strokeStyle="#ba4844",o.lineWidth=1.75,o.lineCap=o.lineJoin="round",o.stroke(g),u}function Fe(l){let f=matchMedia("(prefers-reduced-motion: reduce)").matches,i=document.createElement("canvas"),B=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!B)return;let g=new e.WebGLRenderer({canvas:i,context:B,alpha:!0,antialias:!0});g.setPixelRatio(Math.min(devicePixelRatio*1.45,2.5)),g.setClearColor(0,0);let u=new e.Scene,p=new e.PerspectiveCamera(24,1,.1,120);p.position.z=29.6;let o=new e.Group,n=new e.Group;u.add(o),o.add(n);function d(t,a,c,w=0,y=0,z=0){let L=new e.Mesh(a,c);return t.add(L),L.position.set(w,y,z),L}function r(t,a,c,w,y=.045,z=.022){let L=new e.ExtrudeGeometry(a,{depth:y,bevelThickness:z,bevelSize:z,bevelSegments:4,curveSegments:28});return d(t,L,c,0,0,w)}function C(t){let a=new e.Shape(t.map(c=>new e.Vector2(...c)));return a.closePath(),a}function P(t,a,c,w=.016){let y=new e.CurvePath;for(let z=1;z<a.length;z++)y.add(new e.LineCurve3(new e.Vector3(...a[z-1]),new e.Vector3(...a[z])));return d(t,new e.TubeGeometry(y,50,w,5,!1),c)}let V=document.createElement("canvas");V.width=V.height=256;let G=V.getContext("2d"),U=1946,N=()=>(U=U*16807%2147483647)/2147483647,ie=G.createImageData(256,256);for(let t=0;t<ie.data.length;t+=4){let a=Math.floor(216+39*N());ie.data.set([a,a,a,255],t)}G.putImageData(ie,0,0);for(let t=0;t<2200;t++){let a=N()*256,c=N()*256;G.strokeStyle="rgba(140,115,90,.14)",G.beginPath(),G.moveTo(a,c),G.lineTo(a+N()*6-3,c+N()*2-1),G.stroke()}let O=new e.CanvasTexture(V);O.wrapS=O.wrapT=e.RepeatWrapping,O.repeat.set(.28,.28);let X=t=>new e.MeshPhongMaterial({color:t,map:O,bumpMap:O,bumpScale:.038,specular:2366486,shininess:18}),q=new e.MeshPhongMaterial({color:11633987,specular:16772533,shininess:44}),Y=new e.MeshPhongMaterial({color:16764530,specular:16777215,shininess:92,emissive:4924933}),m=6.28,T=3.86,Z=C([[-m,-T],[m,-T],[m,T],[-m,T]]);r(n,Z,X(11567180),-.26,.13,.056),r(n,Z,X(8732731),-.105,.032);let re=X(9395769);for(let t of[-1,1]){let a=C([[t*m,T],[t*m,-T],[-.74*t,-.39]]);r(n,a,X(t<0?16771526:15979174),.05,.026)}let ge=C([[-m,-T],[-.38,.49],[.38,.49],[m,-T]]);r(n,ge,re,.06,.035),r(n,ge,X(16773846),.11);for(let t of[-1,1])P(n,[[t*(m-.16),-T+.17,.189],[t*.7,.18,.189]],q,.019),P(n,[[t*(m-.24),-T+.36,.187],[t*(m-.24),-T+.95,.187]],q,.012);P(n,[[-m+.28,-T+.17,.19],[m-.28,-T+.17,.19]],q,.015);let R=new e.Group;n.add(R),R.position.y=T;let K=new e.Shape;K.moveTo(-m,0),K.lineTo(m,0),K.lineTo(.45,-4.66),K.quadraticCurveTo(0,-4.96,-.45,-4.66),K.closePath();let Re=r(R,K,X(8799032),.17,.044);Re.position.y=-.079,r(R,K,X(16774879),.225,.055);for(let t of[0,.115]){for(let a of[-1,1])P(R,[[a*(m-.47-t*2),-.16-t,.319],[a*.65,-4.16+t*.8,.319]],q,t?.008:.018);P(R,[[-m+.47+t*2,-.16-t,.32],[m-.47-t*2,-.16-t,.32]],q,t?.008:.018)}for(let t of[-1,1])P(R,[[t*(m-.55),-.24,.116],[0,-4.53,.116]],q,.024);P(R,[[-m+.55,-.24,.116],[m-.55,-.24,.116]],q,.024);let h=C([[0,.77],[.11,.12],[.59,0],[.11,-.12],[0,-.77],[-.11,-.12],[-.59,0],[-.11,.12]]);r(R,h,Y,.084,.018,.01).position.y=-2.15,d(R,new e.TorusGeometry(1.12,.016,6,64),q,0,-2.15,.124);for(let t of[-1,1])P(R,[[t*1.36,-2.15,.116],[t*2.54,-2.15,.116]],Y,.014),d(R,new e.SphereGeometry(.06,8,6),Y,t*1.6,-2.15,.116);let x=new e.Group;x.position.set(0,-4.22,.38),R.add(x);let M=document.createElement("canvas");M.width=M.height=128;let W=M.getContext("2d"),E=W.createRadialGradient(64,64,0,64,64,64);E.addColorStop(0,"rgba(54,15,2,.92)"),E.addColorStop(.68,"rgba(55,14,3,.77)"),E.addColorStop(.84,"rgba(78,30,5,.24)"),E.addColorStop(1,"rgba(78,32,6,0)"),W.fillStyle=E,W.fillRect(0,0,128,128);let k=new e.CanvasTexture(M);d(x,new e.PlaneGeometry(3.68,3.68),new e.MeshBasicMaterial({map:k,transparent:!0,depthWrite:!1}),.13,-.2,-.046);let J=new e.MeshPhongMaterial({color:8720935,specular:16356480,shininess:38,bumpMap:O,bumpScale:.003}),v=[[.001,-.05],[1.18,-.05],[1.34,.018],[1.4,.11],[1.38,.18],[1.31,.286],[1.24,.335],[1.17,.31],[1.14,.23],[1.1,.19],[1.05,.18],[1,.205],[.97,.185],[.94,.12],[.01,.12]],H=[],be=[],Me=[],Q=144;v.forEach(([t,a],c)=>{for(let w=0;w<=Q;w++){let y=w*Math.PI*2/Q,z=Math.sin(5*y)+.55*Math.cos(3*y+1.8)+.42*Math.sin(11*y)+.2*Math.cos(15*y),L=e.MathUtils.smoothstep(t,1,1.37),de=t+.069*z*L,ne=de*Math.cos(y),F=de*Math.sin(y);if(H.push(ne,F,a+L*Math.sin(4*y+.7)*.042),Me.push(ne,F),c&&w){let b=c*(Q+1)+w;be.push(b-Q-2,b,b-1,b-Q-2,b-Q-1,b)}}});let se=new e.BufferGeometry;se.setAttribute("position",new e.Float32BufferAttribute(H,3)),se.setAttribute("uv",new e.Float32BufferAttribute(Me,2)),se.setIndex(be),se.computeVertexNormals(),d(x,se,J),d(x,new e.TorusGeometry(.927,.018,7,96),q,0,0,.166);let $=new e.Shape;$.moveTo(0,-.584),$.bezierCurveTo(-.23,-.32,-.71,-.06,-.62,.33),$.bezierCurveTo(-.55,.63,-.19,.65,0,.35),$.bezierCurveTo(.23,.65,.56,.64,.62,.33),$.bezierCurveTo(.72,-.07,.24,-.34,0,-.584),r(x,$,new e.MeshPhongMaterial({color:11806507,shininess:36,specular:16745823}),.143,.058,.045);let ee=$.getPoints(80).map(t=>new e.Vector3(t.x,t.y,.252));d(x,new e.TubeGeometry(new e.CatmullRomCurve3(ee,!0),120,.022,6,!0),Y);for(let t=0;t<32;t++){let a=t*Math.PI/16;d(x,new e.SphereGeometry(t%4?.02:.035,6,5),Y,.835*Math.cos(a),.835*Math.sin(a),.145)}let te=new e.Group;u.add(te),te.rotation.z=.255;let Te=new e.MeshBasicMaterial({color:15976328,transparent:!0,opacity:.58}),ke=new e.CatmullRomCurve3(Array.from({length:140},(t,a)=>{let c=a/140*Math.PI*2;return new e.Vector3(11.45*Math.cos(c),2.57*Math.sin(c),-1.2-Math.sin(c)*2.1)}),!0);d(te,new e.TubeGeometry(ke,160,.015,5,!0),Te);let I=new e.DirectionalLight(16774109,2.1);I.position.set(-11,10,9);let S=new e.DirectionalLight(16764293,1.35);S.position.set(10,-5,1);let Ee=new e.PointLight(16775404,48,24,2);u.add(I,S,Ee,new e.HemisphereLight(16775407,8424362,1.16));let ue=new AbortController,D={signal:ue.signal,passive:!0},ve=0,ce=0,le=0,fe=0,pe,A=0,_;function He(){if(_){_.finish();return}let t=l.clientWidth,a=l.clientHeight;!t||!a||(g.setSize(t,a,!1),p.aspect=t/a,p.updateProjectionMatrix(),f&&Ge(performance.now()))}window.addEventListener("resize",He,D);let Le=new ResizeObserver(He);Le.observe(l),document.addEventListener("pointermove",t=>{ve=t.clientX/innerWidth-.5,ce=t.clientY/innerHeight-.5},D);function Se(){ue.signal.aborted||(_?.finish(),ue.abort(),Le.disconnect(),cancelAnimationFrame(pe),u.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),_?.texture.dispose(),O.dispose(),k.dispose(),g.dispose(),i.remove(),l.classList.remove("ready","opening"))}function Ae(t){let{start:a,finish:c,card:w,scale:y,x:z,y:L,cover:de,unit:ne,vw:F,vh:b}=_,he=Math.max(0,(t-a)/1160),ae=(ye,me)=>e.MathUtils.smootherstep(he,ye,me),xe=ae(.02,.4),oe=ae(.3,.68),j=ae(.54,1),ze=ae(0,.74);p.setViewOffset(F,b,F/2-(z+(de.x-z)*ze),b/2-(L+(de.y-L)*ze),F,b),Te.opacity=.58*(1-ae(0,.34)),R.rotation.x=-xe*3.28,o.rotation.x*=1-oe,o.rotation.y*=1-oe,o.rotation.z*=1-oe,o.position.y*=1-oe,n.position.y=-oe*7.8-j*(b*.59/ne+5),n.rotation.set(-j*.46,j*.26,-j*.2);let we=ae(.58,1);w.position.y=oe*(1-j)*1.55,w.rotation.z=we*.03316,w.rotation.x=.12*Math.sin(Math.PI*we),w.scale.setScalar(1+(y-1)*we),he>=1&&c()}function Ge(t){if(f||(pe=requestAnimationFrame(Ge)),t-A<32&&A&&!_&&!f)return;A=t;let a=f?0:t/1e3;le+=(ve-le)*.1,fe+=(ce-fe)*.1,o.rotation.set(-.09+fe*.36+Math.cos(a*.83)*.064,-.25+le*.76+Math.sin(a*.76)*.21,.12+.035*Math.sin(a*.79)),o.position.y=.18*Math.sin(a*1.21),te.rotation.z=.265+.06*Math.sin(a*.64),Ee.position.set(5*Math.sin(a*.9)+le*7,4+Math.cos(a)*1.4,6),_&&Ae(t),g.render(u,p)}async function Ve(t){if(f||document.hidden||!l.clientHeight){Se();return}try{let ae=function(){t.img.complete&&t.img.naturalWidth>L.naturalWidth&&(b.drawImage(t.img,y,y,c*.925,z),he.needsUpdate=!0)},{photo:a,W:c,H:w,edge:y,imgH:z}=t,L=new Image;if(L.src=a.thumb,await L.decode(),ue.signal.aborted)return;let de=new Path2D(document.querySelector(".inscription path").getAttribute("d")),ne=document.createElement("canvas"),F=Math.min(2,1100/c);ne.width=Math.round(c*F),ne.height=Math.round(w*F);let b=ne.getContext("2d");b.scale(F,F),b.fillStyle="#faf5eb",b.fillRect(0,0,c,w),b.strokeStyle="#c79a5b",b.strokeRect(2,2,c-4,w-4),b.drawImage(L,y,y,c*.925,z),b.drawImage(Pe(a,c,F,de),0,w-c*.1525,c,c*.1525);let he=new e.CanvasTexture(ne);he.colorSpace=e.SRGBColorSpace,t.img.addEventListener("load",ae,D),ae();let xe=Math.min(11.3,7.13*c/w),oe=d(o,new e.PlaneGeometry(xe,xe*w/c),new e.MeshBasicMaterial({map:he}),0,0,.002),j=l.getBoundingClientRect(),ze=j.x+j.width/2,we=j.y+j.height/2,ye=document.body.clientWidth,me=document.body.clientHeight,qe=j.height/(2*p.position.z*Math.tan(Math.PI/15)),We=c/(qe*xe);p.fov=360/Math.PI*Math.atan(me/(2*qe*p.position.z)),g.setPixelRatio(Math.min(devicePixelRatio,1.75,Math.sqrt(31e5/(ye*me)))),g.setSize(ye,me,!1),Le.disconnect(),l.classList.add("opening"),i.className="unfold",document.body.append(i),await new Promise(Ie=>{let De=setTimeout(Ie,1350),Ce=()=>{clearTimeout(De),Ie()};_={start:performance.now(),finish:Ce,card:oe,texture:he,scale:We,x:ze,y:we,cover:t,unit:qe,vw:ye,vh:me},i.addEventListener("pointerdown",Ce,D),document.addEventListener("keydown",Ce,D),document.addEventListener("visibilitychange",Ce,D)})}catch{}finally{Se()}}return i.addEventListener("webglcontextlost",Se,D),He(),f||Ge(performance.now()),l.appendChild(i),l.classList.add("ready"),{dispose:Se,open:Ve}}import*as s from"./assets/three.js";function Be(){let l=[],f=[],i=[],u=(n,d,r)=>(l.push(n/36-.5,d/20-.5,r),l.length/3-1);for(let n=0;n<=20;n++)for(let d=0;d<=36;d++){let r=u(d,n,0);d&&n&&f.push(r-36-2,r-36-1,r,r-36-2,r,r-1)}for(let n=0;n<36;n++)i.push([n,0]);for(let n=0;n<20;n++)i.push([36,n]);for(let n=36;n>0;n--)i.push([n,20]);for(let n=20;n>0;n--)i.push([0,n]);let p=l.length/3;for(let[n,d]of i){let r=u(n,d,1),C=r+2===p+i.length*2?p:r+2;u(n,d,2),f.push(r,r+1,C+1,r,C+1,C)}let o=new s.BufferGeometry;return o.setAttribute("position",new s.Float32BufferAttribute(l,3)),o.setIndex(f),o}var Ue=`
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
`,Oe=`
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
`,_e=`
  uniform sampler2D photo, ink, grain;
  uniform vec2 size;
  uniform float alpha, brightness, gloss, detail;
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
          rgb = mix(rgb,mark.rgb,mark.a);
        }
        if (cover > 0.) rgb = mix(rgb,texture2D(photo,printUV).rgb,cover);
      }
    }
    gl_FragColor = vec4(rgb*brightness,alpha*mix(1.,cover,detail));
  }
`;function je(){let l=new Uint8Array(65536);for(let i=0;i<l.length;i++)l[i]=Math.random()*256;let f=new s.DataTexture(l,256,256,s.RedFormat);return f.wrapS=f.wrapT=s.RepeatWrapping,f.minFilter=s.LinearMipmapLinearFilter,f.magFilter=s.LinearFilter,f.generateMipmaps=f.needsUpdate=!0,f}function Ne(l,f){let i=l.naturalWidth,B=l.naturalHeight,g=Math.min(1,f/Math.max(i,B)),u=document.createElement("canvas");u.width=Math.max(1,Math.round(i*g)),u.height=Math.max(1,Math.round(B*g));let p=u.getContext("2d");return p.imageSmoothingQuality="high",p.drawImage(l,0,0,u.width,u.height),new s.CanvasTexture(u)}function Xe(l,f,i,B){let g=document.createElement("canvas");g.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",g.setAttribute("aria-hidden","true"),g.hidden=!0;let u=new s.Scene,p=new s.PerspectiveCamera,o=new Map,n=new Map,d,r,C,P,V,G,U=!1,N=!1,ie,O,X,q,Y=!1;function m(){g.hidden=!0;for(let[h,x]of n)h.style.opacity=x;n.clear()}function T(h){u.remove(h.face,h.shadow),h.face.material.dispose(),h.shadow.material.dispose(),h.u.photo.value?.dispose(),h.u.ink.value?.dispose()}function Z(){if(!U){U=!0,m(),l.removeEventListener("load",re,!0),l.removeEventListener("error",re,!0),document.fonts?.removeEventListener("loadingdone",ge),g.removeEventListener("webglcontextlost",Z);for(let h of o.values())T(h);o.clear(),C?.dispose(),P?.dispose(),V?.dispose(),d?.dispose(),g.remove()}}function re(h){!U&&(!h||h.target.tagName==="IMG")&&B()}function ge(){for(let h of o.values())h.labelWidth=0;re()}function R(){let h={size:{value:new s.Vector2},center:{value:new s.Vector2},photo:{value:null},ink:{value:null},grain:{value:V},brightness:{value:1},alpha:{value:1},turn:{value:0},curl:{value:0},margin:{value:0},gloss:{value:1},detail:{value:0}};function x(M,W,E){let k=new s.ShaderMaterial({uniforms:h,vertexShader:Ue,fragmentShader:W,defines:E,transparent:!0,depthWrite:!1,depthTest:!1}),J=new s.Mesh(M,k);return J.frustumCulled=!1,u.add(J),J}return{u:h,face:x(C,_e,{}),shadow:x(P,Oe,{SHADOW:1})}}function K(h,x){let{i:M,x:W,y:E,W:k,H:J,scale:v,depth:H,spin:be,pitch:Me,yaw:Q,opacity:se,brightness:$}=h,{img:ee,bitmap:te,fit:Te,full:ke}=i[M],I=o.get(M);I||(I=R(),o.set(M,I));let{u:S,face:Ee,shadow:ue}=I,D=ee.src,ve=D===f[M].thumb,ce=Math.min(d.capabilities.maxTextureSize,h.zoomed&&!ve?ke:Te);if(I.src!==D||I.limit<ce){let A=!ve&&te&&Math.max(te.width,te.height)===ce;if(A||ee.complete&&ee.naturalWidth&&ee.naturalHeight&&(!ee.currentSrc||ee.currentSrc===D)){let _=A?new s.Texture(te):Ne(ee,ce);A&&(_.needsUpdate=!0),S.photo.value?.dispose(),S.photo.value=_,I.src=D,I.limit=ce,Y=!0}}if(!S.photo.value)return!1;(I.labelWidth!==k||I.ratio!==q)&&(S.ink.value?.dispose(),S.ink.value=new s.CanvasTexture(Pe(f[M],k,Math.max(2,q*1.4),G)),I.labelWidth=k,I.ratio=q,Y=!0);let le=Math.min(1,Math.abs(Q)/30),fe=Math.max(0,Math.min(1,(1.4-v)*2.5));S.size.value.set(k,J),S.center.value.set(2*W/ie-1,1-2*E/O),S.alpha.value=se,S.detail.value=h.detail??0,S.brightness.value=$,S.turn.value=Q/30,S.curl.value=fe*Math.min(k,J)*(.012+.032*le),S.margin.value=Math.min(74,Math.max(28,k*.13)),S.gloss.value=fe*(.28+le);let pe=Math.PI/180;for(let A of[ue,Ee])A.visible=!0,A.position.z=H,A.rotation.set(-Me*pe,Q*pe,-be*pe,"ZYX"),A.scale.setScalar(v),A.renderOrder=x++;return!0}function Re(h,x,M,W){if(!U)try{if(!x||!M||!h.length){m();return}let E=h[0].F;(ie!==x||O!==M||q!==W||E!==X)&&(ie=x,O=M,q=W,X=E,d.setSize(Math.round(x*W),Math.round(M*W),!1),p.fov=2*Math.atan(M/(2*E))*180/Math.PI,p.aspect=x/M,p.position.z=E,p.far=E+5e3,p.updateProjectionMatrix());let k=h.filter(v=>v.opacity>0&&Math.abs(v.x-x/2)<x/2+(.65*v.W+.24*v.H+95)*v.scale*E/(E-v.depth));k.sort((v,H)=>Math.abs(H.d)-Math.abs(v.d)||v.i-H.i);let J=new Set(k.map(v=>v.i));for(let[v,H]of o)J.has(v)||(T(H),o.delete(v));if(!k.length||!k.every((v,H)=>K(v,H*2))){m();return}if(d.render(u,p),N||r.isContextLost()||Y&&r.getError()!==r.NO_ERROR){Z();return}Y=!1;for(let v of h){let H=i[v.i].card.querySelector(".paper")||i[v.i].card;n.has(H)||(n.set(H,H.style.opacity),H.style.opacity="0")}g.hidden=!1}catch{Z()}}try{if(r=g.getContext("webgl2",{alpha:!0,antialias:!0,depth:!1,stencil:!1}),!r)return{draw(){},dispose(){}};d=new s.WebGLRenderer({canvas:g,context:r,alpha:!0,antialias:!0}),d.debug.onShaderError=()=>{N=!0},C=Be(),P=new s.PlaneGeometry(1,1,16,8),V=je(),G=new Path2D(i[0].card.querySelector(".inscription path")?.getAttribute("d")||"M15 27C11 23-2 10 5 6c4-3 10 4 11 8C19 3 31 0 28 10c-1 5-7 11-15 17m1-2C7 15 2 13 4 8"),l.append(g),l.addEventListener("load",re,!0),l.addEventListener("error",re,!0),document.fonts?.addEventListener("loadingdone",ge),g.addEventListener("webglcontextlost",Z)}catch{Z()}return{draw:Re,dispose:Z,suspend:m}}export{Xe as createPrints,Fe as makeLetter};
