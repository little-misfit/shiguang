import*as e from"./assets/three.js";function Ee({caption:l,date:m},r,x,z){let u=document.createElement("canvas"),f=r*.1525;u.width=Math.ceil(r*x),u.height=Math.ceil(f*x);let o=u.getContext("2d");o.scale(u.width/r,u.height/f),o.textAlign="center",o.textBaseline="middle";let n=Math.min(r*.062,32),d=(D,S,B)=>{o.font=S+"px "+D,o.letterSpacing=S*B+"px"};function h(D,S,B,I){o.save(),o.translate(S,f*.5),o.rotate(-Math.PI/60),o.fillStyle=I,o.fillText(D,0,0,B),o.restore()}d("Sketch,cursive",n*.85,.04);let R=Math.min(o.measureText(m).width,r*.4);h(m,r*.94-R/2,R,"#595653"),d("Wen,serif",n,.035);let k=Math.min(o.measureText(l).width,r*.88-R-n*1.94);return h(l,.06*r+k/2,k,"#202535"),o.translate(.06*r+k+n*.97,f*.5),o.rotate(-Math.PI/20),o.scale(n*1.24/32,n*1.24/32),o.translate(-16,-16),o.strokeStyle="#ba4844",o.lineWidth=1.75,o.lineCap=o.lineJoin="round",o.stroke(z),u}function De(l){let m=matchMedia("(prefers-reduced-motion: reduce)").matches,r=document.createElement("canvas"),x=r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!x)return;let z=new e.WebGLRenderer({canvas:r,context:x,alpha:!0,antialias:!0});z.setPixelRatio(Math.min(devicePixelRatio*1.45,2.5)),z.setClearColor(0,0);let u=new e.Scene,f=new e.PerspectiveCamera(24,1,.1,120);f.position.z=29.6;let o=new e.Group,n=new e.Group;u.add(o),o.add(n);function d(t,a,i,v=0,y=0,P=0){let L=new e.Mesh(a,i);return t.add(L),L.position.set(v,y,P),L}function h(t,a,i,v,y=.045,P=.022){let L=new e.ExtrudeGeometry(a,{depth:y,bevelThickness:P,bevelSize:P,bevelSegments:4,curveSegments:28});return d(t,L,i,0,0,v)}function R(t){let a=new e.Shape(t.map(i=>new e.Vector2(...i)));return a.closePath(),a}function k(t,a,i,v=.016){let y=new e.CurvePath;for(let P=1;P<a.length;P++)y.add(new e.LineCurve3(new e.Vector3(...a[P-1]),new e.Vector3(...a[P])));return d(t,new e.TubeGeometry(y,50,v,5,!1),i)}let D=document.createElement("canvas");D.width=D.height=256;let S=D.getContext("2d"),B=1946,I=()=>(B=B*16807%2147483647)/2147483647,le=S.createImageData(256,256);for(let t=0;t<le.data.length;t+=4){let a=Math.floor(216+39*I());le.data.set([a,a,a,255],t)}S.putImageData(le,0,0);for(let t=0;t<2200;t++){let a=I()*256,i=I()*256;S.strokeStyle="rgba(140,115,90,.14)",S.beginPath(),S.moveTo(a,i),S.lineTo(a+I()*6-3,i+I()*2-1),S.stroke()}let Y=new e.CanvasTexture(D);Y.wrapS=Y.wrapT=e.RepeatWrapping,Y.repeat.set(.28,.28);let U=t=>new e.MeshPhongMaterial({color:t,map:Y,bumpMap:Y,bumpScale:.038,specular:2366486,shininess:18}),q=new e.MeshPhongMaterial({color:11633987,specular:16772533,shininess:44}),te=new e.MeshPhongMaterial({color:16764530,specular:16777215,shininess:92,emissive:4924933}),p=6.28,E=3.86,de=R([[-p,-E],[p,-E],[p,E],[-p,E]]);h(n,de,U(11567180),-.26,.13,.056),h(n,de,U(8732731),-.105,.032);let xe=U(9395769);for(let t of[-1,1]){let a=R([[t*p,E],[t*p,-E],[-.74*t,-.39]]);h(n,a,U(t<0?16771526:15979174),.05,.026)}let K=R([[-p,-E],[-.38,.49],[.38,.49],[p,-E]]);h(n,K,xe,.06,.035),h(n,K,U(16773846),.11);for(let t of[-1,1])k(n,[[t*(p-.16),-E+.17,.189],[t*.7,.18,.189]],q,.019),k(n,[[t*(p-.24),-E+.36,.187],[t*(p-.24),-E+.95,.187]],q,.012);k(n,[[-p+.28,-E+.17,.19],[p-.28,-E+.17,.19]],q,.015);let b=new e.Group;n.add(b),b.position.y=E;let J=new e.Shape;J.moveTo(-p,0),J.lineTo(p,0),J.lineTo(.45,-4.66),J.quadraticCurveTo(0,-4.96,-.45,-4.66),J.closePath();let Se=h(b,J,U(8799032),.17,.044);Se.position.y=-.079,h(b,J,U(16774879),.225,.055);for(let t of[0,.115]){for(let a of[-1,1])k(b,[[a*(p-.47-t*2),-.16-t,.319],[a*.65,-4.16+t*.8,.319]],q,t?.008:.018);k(b,[[-p+.47+t*2,-.16-t,.32],[p-.47-t*2,-.16-t,.32]],q,t?.008:.018)}for(let t of[-1,1])k(b,[[t*(p-.55),-.24,.116],[0,-4.53,.116]],q,.024);k(b,[[-p+.55,-.24,.116],[p-.55,-.24,.116]],q,.024);let ze=R([[0,.77],[.11,.12],[.59,0],[.11,-.12],[0,-.77],[-.11,-.12],[-.59,0],[-.11,.12]]);h(b,ze,te,.084,.018,.01).position.y=-2.15,d(b,new e.TorusGeometry(1.12,.016,6,64),q,0,-2.15,.124);for(let t of[-1,1])k(b,[[t*1.36,-2.15,.116],[t*2.54,-2.15,.116]],te,.014),d(b,new e.SphereGeometry(.06,8,6),te,t*1.6,-2.15,.116);let O=new e.Group;O.position.set(0,-4.22,.38),b.add(O);let s=document.createElement("canvas");s.width=s.height=128;let M=s.getContext("2d"),w=M.createRadialGradient(64,64,0,64,64,64);w.addColorStop(0,"rgba(54,15,2,.92)"),w.addColorStop(.68,"rgba(55,14,3,.77)"),w.addColorStop(.84,"rgba(78,30,5,.24)"),w.addColorStop(1,"rgba(78,32,6,0)"),M.fillStyle=w,M.fillRect(0,0,128,128);let _=new e.CanvasTexture(s);d(O,new e.PlaneGeometry(3.68,3.68),new e.MeshBasicMaterial({map:_,transparent:!0,depthWrite:!1}),.13,-.2,-.046);let A=new e.MeshPhongMaterial({color:8720935,specular:16356480,shininess:38,bumpMap:Y,bumpScale:.003}),G=[[.001,-.05],[1.18,-.05],[1.34,.018],[1.4,.11],[1.38,.18],[1.31,.286],[1.24,.335],[1.17,.31],[1.14,.23],[1.1,.19],[1.05,.18],[1,.205],[.97,.185],[.94,.12],[.01,.12]],j=[],g=[],H=[],ne=144;G.forEach(([t,a],i)=>{for(let v=0;v<=ne;v++){let y=v*Math.PI*2/ne,P=Math.sin(5*y)+.55*Math.cos(3*y+1.8)+.42*Math.sin(11*y)+.2*Math.cos(15*y),L=e.MathUtils.smoothstep(t,1,1.37),se=t+.069*P*L,$=se*Math.cos(y),W=se*Math.sin(y);if(j.push($,W,a+L*Math.sin(4*y+.7)*.042),H.push($,W),i&&v){let T=i*(ne+1)+v;g.push(T-ne-2,T,T-1,T-ne-2,T-ne-1,T)}}});let re=new e.BufferGeometry;re.setAttribute("position",new e.Float32BufferAttribute(j,3)),re.setAttribute("uv",new e.Float32BufferAttribute(H,2)),re.setIndex(g),re.computeVertexNormals(),d(O,re,A),d(O,new e.TorusGeometry(.927,.018,7,96),q,0,0,.166);let N=new e.Shape;N.moveTo(0,-.584),N.bezierCurveTo(-.23,-.32,-.71,-.06,-.62,.33),N.bezierCurveTo(-.55,.63,-.19,.65,0,.35),N.bezierCurveTo(.23,.65,.56,.64,.62,.33),N.bezierCurveTo(.72,-.07,.24,-.34,0,-.584),h(O,N,new e.MeshPhongMaterial({color:11806507,shininess:36,specular:16745823}),.143,.058,.045);let Ce=N.getPoints(80).map(t=>new e.Vector3(t.x,t.y,.252));d(O,new e.TubeGeometry(new e.CatmullRomCurve3(Ce,!0),120,.022,6,!0),te);for(let t=0;t<32;t++){let a=t*Math.PI/16;d(O,new e.SphereGeometry(t%4?.02:.035,6,5),te,.835*Math.cos(a),.835*Math.sin(a),.145)}let he=new e.Group;u.add(he),he.rotation.z=.255;let V=new e.MeshBasicMaterial({color:15976328,transparent:!0,opacity:.58}),F=new e.CatmullRomCurve3(Array.from({length:140},(t,a)=>{let i=a/140*Math.PI*2;return new e.Vector3(11.45*Math.cos(i),2.57*Math.sin(i),-1.2-Math.sin(i)*2.1)}),!0);d(he,new e.TubeGeometry(F,160,.015,5,!0),V);let C=new e.DirectionalLight(16774109,2.1);C.position.set(-11,10,9);let we=new e.DirectionalLight(16764293,1.35);we.position.set(10,-5,1);let ye=new e.PointLight(16775404,48,24,2);u.add(C,we,ye,new e.HemisphereLight(16775407,8424362,1.16));let ie=new AbortController,Q={signal:ie.signal,passive:!0},ue=0,Z=0,fe=0,Pe=0,qe,Re=0,ae;function ke(){if(ae){ae.finish();return}let t=l.clientWidth,a=l.clientHeight;!t||!a||(z.setSize(t,a,!1),f.aspect=t/a,f.updateProjectionMatrix(),m&&Le(performance.now()))}window.addEventListener("resize",ke,Q);let He=new ResizeObserver(ke);He.observe(l),document.addEventListener("pointermove",t=>{ue=t.clientX/innerWidth-.5,Z=t.clientY/innerHeight-.5},Q);function be(){ie.signal.aborted||(ae?.finish(),ie.abort(),He.disconnect(),cancelAnimationFrame(qe),u.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),ae?.texture.dispose(),Y.dispose(),_.dispose(),z.dispose(),r.remove(),l.classList.remove("ready","opening"))}function Ie(t){let{start:a,finish:i,card:v,scale:y,x:P,y:L,cover:se,unit:$,vw:W,vh:T}=ae,ce=Math.max(0,(t-a)/1160),ee=(ve,pe)=>e.MathUtils.smootherstep(ce,ve,pe),me=ee(.02,.4),oe=ee(.3,.68),X=ee(.54,1),Me=ee(0,.74);f.setViewOffset(W,T,W/2-(P+(se.x-P)*Me),T/2-(L+(se.y-L)*Me),W,T),V.opacity=.58*(1-ee(0,.34)),b.rotation.x=-me*3.28,o.rotation.x*=1-oe,o.rotation.y*=1-oe,o.rotation.z*=1-oe,o.position.y*=1-oe,n.position.y=-oe*7.8-X*(T*.59/$+5),n.rotation.set(-X*.46,X*.26,-X*.2);let ge=ee(.58,1);v.position.y=oe*(1-X)*1.55,v.rotation.z=ge*.03316,v.rotation.x=.12*Math.sin(Math.PI*ge),v.scale.setScalar(1+(y-1)*ge),ce>=1&&i()}function Le(t){if(m||(qe=requestAnimationFrame(Le)),t-Re<32&&Re&&!ae&&!m)return;Re=t;let a=m?0:t/1e3;fe+=(ue-fe)*.1,Pe+=(Z-Pe)*.1,o.rotation.set(-.09+Pe*.36+Math.cos(a*.83)*.064,-.25+fe*.76+Math.sin(a*.76)*.21,.12+.035*Math.sin(a*.79)),o.position.y=.18*Math.sin(a*1.21),he.rotation.z=.265+.06*Math.sin(a*.64),ye.position.set(5*Math.sin(a*.9)+fe*7,4+Math.cos(a)*1.4,6),ae&&Ie(t),z.render(u,f)}async function Ve(t){if(m||document.hidden||!l.clientHeight){be();return}try{let ee=function(){t.img.complete&&t.img.naturalWidth>L.naturalWidth&&(T.drawImage(t.img,y,y,i*.925,P),ce.needsUpdate=!0)},{photo:a,W:i,H:v,edge:y,imgH:P}=t,L=new Image;if(L.src=a.thumb,await L.decode(),ie.signal.aborted)return;let se=new Path2D(document.querySelector(".inscription path").getAttribute("d")),$=document.createElement("canvas"),W=Math.min(2,1100/i);$.width=Math.round(i*W),$.height=Math.round(v*W);let T=$.getContext("2d");T.scale(W,W),T.fillStyle="#faf5eb",T.fillRect(0,0,i,v),T.strokeStyle="#c79a5b",T.strokeRect(2,2,i-4,v-4),T.drawImage(L,y,y,i*.925,P),T.drawImage(Ee(a,i,W,se),0,v-i*.1525,i,i*.1525);let ce=new e.CanvasTexture($);ce.colorSpace=e.SRGBColorSpace,t.img.addEventListener("load",ee,Q),ee();let me=Math.min(11.3,7.13*i/v),oe=d(o,new e.PlaneGeometry(me,me*v/i),new e.MeshBasicMaterial({map:ce}),0,0,.002),X=l.getBoundingClientRect(),Me=X.x+X.width/2,ge=X.y+X.height/2,ve=document.body.clientWidth,pe=document.body.clientHeight,Ge=X.height/(2*f.position.z*Math.tan(Math.PI/15)),Fe=i/(Ge*me);f.fov=360/Math.PI*Math.atan(pe/(2*Ge*f.position.z)),z.setPixelRatio(Math.min(devicePixelRatio,1.75,Math.sqrt(31e5/(ve*pe)))),z.setSize(ve,pe,!1),He.disconnect(),l.classList.add("opening"),r.className="unfold",document.body.append(r),await new Promise(Ae=>{let We=setTimeout(Ae,1350),Te=()=>{clearTimeout(We),Ae()};ae={start:performance.now(),finish:Te,card:oe,texture:ce,scale:Fe,x:Me,y:ge,cover:t,unit:Ge,vw:ve,vh:pe},r.addEventListener("pointerdown",Te,Q),document.addEventListener("keydown",Te,Q),document.addEventListener("visibilitychange",Te,Q)})}catch{}finally{be()}}return r.addEventListener("webglcontextlost",be,Q),ke(),m||Le(performance.now()),l.appendChild(r),l.classList.add("ready"),{dispose:be,open:Ve}}import*as c from"./assets/three.js";function Be(){let l=[],m=[],r=[],u=(n,d,h)=>(l.push(n/36-.5,d/20-.5,h),l.length/3-1);for(let n=0;n<=20;n++)for(let d=0;d<=36;d++){let h=u(d,n,0);d&&n&&m.push(h-36-2,h-36-1,h,h-36-2,h,h-1)}for(let n=0;n<36;n++)r.push([n,0]);for(let n=0;n<20;n++)r.push([36,n]);for(let n=36;n>0;n--)r.push([n,20]);for(let n=20;n>0;n--)r.push([0,n]);let f=l.length/3;for(let[n,d]of r){let h=u(n,d,1),R=h+2===f+r.length*2?f:h+2;u(n,d,2),m.push(h,h+1,R+1,h,R+1,R)}let o=new c.BufferGeometry;return o.setAttribute("position",new c.Float32BufferAttribute(l,3)),o.setIndex(m),o}var Ue=`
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
`;function je(){let l=new Uint8Array(65536);for(let r=0;r<l.length;r++)l[r]=Math.random()*256;let m=new c.DataTexture(l,256,256,c.RedFormat);return m.wrapS=m.wrapT=c.RepeatWrapping,m.minFilter=c.LinearMipmapLinearFilter,m.magFilter=c.LinearFilter,m.generateMipmaps=m.needsUpdate=!0,m}function Ne(l,m){let r=l.naturalWidth,x=l.naturalHeight,z=Math.min(1,m/Math.max(r,x)),u=document.createElement("canvas");u.width=Math.max(1,Math.round(r*z)),u.height=Math.max(1,Math.round(x*z));let f=u.getContext("2d");return f.imageSmoothingQuality="high",f.drawImage(l,0,0,u.width,u.height),new c.CanvasTexture(u)}function Xe(l,m,r){let x=document.createElement("canvas");x.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",x.setAttribute("aria-hidden","true"),x.hidden=!0;let z=new c.Scene,u=new c.PerspectiveCamera,f=new Map,o=new Map,n,d,h,R,k,D,S,B,I=!1,le=!1,Y=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,U,q,te,p,E=!1;function de(){x.hidden=!0;for(let[s,M]of o)s.style.opacity=M;o.clear()}function xe(s){z.remove(s.face,s.shadow),s.face.material.dispose(),s.shadow.material.dispose(),s.u.photo.value?.dispose(),s.u.ink.value?.dispose()}function K(){if(!I){I=!0,de(),l.removeEventListener("load",b,!0),l.removeEventListener("error",b,!0),document.fonts?.removeEventListener("loadingdone",J),x.removeEventListener("webglcontextlost",K),cancelAnimationFrame(B);for(let s of f.values())xe(s);f.clear(),h?.dispose(),R?.dispose(),k?.dispose(),n?.dispose(),x.remove(),S=null}}function b(s){I||!S||B||s&&s.target.tagName!=="IMG"||(B=requestAnimationFrame(()=>{B=0,S&&O(...S)}))}function J(){for(let s of f.values())s.labelWidth=0;b()}function Se(){let s={size:{value:new c.Vector2},center:{value:new c.Vector2},photo:{value:null},ink:{value:null},grain:{value:k},brightness:{value:1},alpha:{value:1},turn:{value:0},curl:{value:0},margin:{value:0},gloss:{value:1},detail:{value:0}};function M(w,_,A){let G=new c.ShaderMaterial({uniforms:s,vertexShader:Ue,fragmentShader:_,defines:A,transparent:!0,depthWrite:!1,depthTest:!1}),j=new c.Mesh(w,G);return j.frustumCulled=!1,z.add(j),j}return{u:s,face:M(h,_e,{}),shadow:M(R,Oe,{SHADOW:1})}}function ze(s,M){let{i:w,x:_,y:A,W:G,H:j,scale:g,depth:H,spin:ne,pitch:re,yaw:N,opacity:Ce,brightness:he}=s,{img:V}=r[w],F=f.get(w);F||(F=Se(),f.set(w,F));let{u:C,face:we,shadow:ye}=F;if(F.src!==V.src&&V.complete&&V.naturalWidth&&V.naturalHeight&&(!V.currentSrc||V.currentSrc===V.src)){let Z=Math.min(n.capabilities.maxTextureSize,Y?1920:2560),fe=Ne(V,Z);C.photo.value?.dispose(),C.photo.value=fe,F.src=V.src,E=!0}if(!C.photo.value)return!1;(F.labelWidth!==G||F.ratio!==p)&&(C.ink.value?.dispose(),C.ink.value=new c.CanvasTexture(Ee(m[w],G,Math.max(2,p*1.4),D)),F.labelWidth=G,F.ratio=p,E=!0);let ie=Math.min(1,Math.abs(N)/30),Q=Math.max(0,Math.min(1,(1.4-g)*2.5));C.size.value.set(G,j),C.center.value.set(2*_/U-1,1-2*A/q),C.alpha.value=Ce,C.detail.value=s.detail??0,C.brightness.value=he,C.turn.value=N/30,C.curl.value=Q*Math.min(G,j)*(.012+.032*ie),C.margin.value=Math.min(74,Math.max(28,G*.13)),C.gloss.value=Q*(.28+ie);let ue=Math.PI/180;for(let Z of[ye,we])Z.visible=!0,Z.position.z=H,Z.rotation.set(-re*ue,N*ue,-ne*ue,"ZYX"),Z.scale.setScalar(g),Z.renderOrder=M++;return!0}function O(s,M,w){if(!I)try{if(S=[s,M,w],!M||!w||!s.length){de();return}let _=Math.min(window.devicePixelRatio||1,Y?1.5:2,Math.sqrt(6e6/(M*w))),A=s[0].F;(U!==M||q!==w||p!==_||A!==te)&&(U=M,q=w,p=_,te=A,n.setSize(Math.round(M*_),Math.round(w*_),!1),u.fov=2*Math.atan(w/(2*A))*180/Math.PI,u.aspect=M/w,u.position.z=A,u.far=A+5e3,u.updateProjectionMatrix());let G=s.filter(g=>g.opacity>0&&Math.abs(g.x-M/2)<M/2+(.65*g.W+.24*g.H+95)*g.scale*A/(A-g.depth));G.sort((g,H)=>Math.abs(H.d)-Math.abs(g.d)||g.i-H.i);let j=new Set(G.map(g=>g.i));for(let[g,H]of f)j.has(g)||(xe(H),f.delete(g));if(!G.length||!G.every((g,H)=>ze(g,H*2))){de();return}if(n.render(z,u),le||d.isContextLost()||E&&d.getError()!==d.NO_ERROR){K();return}E=!1;for(let g of s){let H=r[g.i].card.querySelector(".paper")||r[g.i].card;o.has(H)||(o.set(H,H.style.opacity),H.style.opacity="0")}x.hidden=!1}catch{K()}}try{if(d=x.getContext("webgl2",{alpha:!0,antialias:!0,depth:!1,stencil:!1}),!d)return{draw(){},dispose(){}};n=new c.WebGLRenderer({canvas:x,context:d,alpha:!0,antialias:!0}),n.debug.onShaderError=()=>{le=!0},h=Be(),R=new c.PlaneGeometry(1,1,16,8),k=je(),D=new Path2D(r[0].card.querySelector(".inscription path")?.getAttribute("d")||"M15 27C11 23-2 10 5 6c4-3 10 4 11 8C19 3 31 0 28 10c-1 5-7 11-15 17m1-2C7 15 2 13 4 8"),l.append(x),l.addEventListener("load",b,!0),l.addEventListener("error",b,!0),document.fonts?.addEventListener("loadingdone",J),x.addEventListener("webglcontextlost",K)}catch{K()}return{draw:O,dispose:K}}export{Xe as createPrints,De as makeLetter};
