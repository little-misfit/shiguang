import*as d from"./assets/three.js";function Ge({caption:r,date:n},i,y,a){let l=document.createElement("canvas"),p=i*.1525;l.width=Math.ceil(i*y),l.height=Math.ceil(p*y);let t=l.getContext("2d");t.scale(l.width/i,l.height/p),t.textAlign="center",t.textBaseline="middle";let e=Math.min(i*.062,32),c=(h,g,M)=>{t.font=g+"px "+h,t.letterSpacing=g*M+"px"};function o(h,g,M,m){t.save(),t.translate(g,p*.5),t.rotate(-Math.PI/60),t.fillStyle=m,t.fillText(h,0,0,M),t.restore()}c("Sketch,cursive",e*.85,.04);let s=Math.min(t.measureText(n).width,i*.4);o(n,i*.94-s/2,s,"#595653"),c("Wen,serif",e,.035);let f=Math.min(t.measureText(r).width,i*.88-s-e*1.94);return o(r,.06*i+f/2,f,"#202535"),t.translate(.06*i+f+e*.97,p*.5),t.rotate(-Math.PI/20),t.scale(e*1.24/32,e*1.24/32),t.translate(-16,-16),t.strokeStyle="#ba4844",t.lineWidth=1.75,t.lineCap=t.lineJoin="round",t.stroke(a),l}function ft(r){let n=matchMedia("(prefers-reduced-motion: reduce)").matches,i=document.createElement("canvas"),y=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!y)return;let a=new d.WebGLRenderer({canvas:i,context:y,alpha:!0,antialias:!0});a.setPixelRatio(Math.min(devicePixelRatio*1.45,2.5)),a.setClearColor(0,0);let l=new d.Scene,p=new d.PerspectiveCamera(24,1,.1,120);p.position.z=29.6;let t=new d.Group,e=new d.Group;l.add(t),t.add(e);function c(u,z,V,W=0,Y=0,oe=0){let ne=new d.Mesh(z,V);return u.add(ne),ne.position.set(W,Y,oe),ne}function o(u,z,V,W,Y=.045,oe=.022){let ne=new d.ExtrudeGeometry(z,{depth:Y,bevelThickness:oe,bevelSize:oe,bevelSegments:4,curveSegments:28});return c(u,ne,V,0,0,W)}function s(u){let z=new d.Shape(u.map(V=>new d.Vector2(...V)));return z.closePath(),z}function f(u,z,V,W=.016){let Y=new d.CurvePath;for(let oe=1;oe<z.length;oe++)Y.add(new d.LineCurve3(new d.Vector3(...z[oe-1]),new d.Vector3(...z[oe])));return c(u,new d.TubeGeometry(Y,50,W,5,!1),V)}let h=document.createElement("canvas");h.width=h.height=256;let g=h.getContext("2d"),M=1946,m=()=>(M=M*16807%2147483647)/2147483647,E=g.createImageData(256,256);for(let u=0;u<E.data.length;u+=4){let z=Math.floor(216+39*m());E.data.set([z,z,z,255],u)}g.putImageData(E,0,0);for(let u=0;u<2200;u++){let z=m()*256,V=m()*256;g.strokeStyle="rgba(140,115,90,.14)",g.beginPath(),g.moveTo(z,V),g.lineTo(z+m()*6-3,V+m()*2-1),g.stroke()}let v=new d.CanvasTexture(h);v.wrapS=v.wrapT=d.RepeatWrapping,v.repeat.set(.28,.28);let x=u=>new d.MeshPhongMaterial({color:u,map:v,bumpMap:v,bumpScale:.038,specular:2366486,shininess:18}),w=new d.MeshPhongMaterial({color:11633987,specular:16772533,shininess:44}),F=new d.MeshPhongMaterial({color:16764530,specular:16777215,shininess:92,emissive:4924933}),b=6.28,T=3.86,R=s([[-b,-T],[b,-T],[b,T],[-b,T]]);o(e,R,x(11567180),-.26,.13,.056),o(e,R,x(8732731),-.105,.032);let q=x(9395769);for(let u of[-1,1]){let z=s([[u*b,T],[u*b,-T],[-.74*u,-.39]]);o(e,z,x(u<0?16771526:15979174),.05,.026)}let Q=s([[-b,-T],[-.38,.49],[.38,.49],[b,-T]]);o(e,Q,q,.06,.035),o(e,Q,x(16773846),.11);for(let u of[-1,1])f(e,[[u*(b-.16),-T+.17,.189],[u*.7,.18,.189]],w,.019),f(e,[[u*(b-.24),-T+.36,.187],[u*(b-.24),-T+.95,.187]],w,.012);f(e,[[-b+.28,-T+.17,.19],[b-.28,-T+.17,.19]],w,.015);let _=new d.Group;e.add(_),_.position.y=T;let fe=new d.Shape;fe.moveTo(-b,0),fe.lineTo(b,0),fe.lineTo(.45,-4.66),fe.quadraticCurveTo(0,-4.96,-.45,-4.66),fe.closePath();let de=o(_,fe,x(8799032),.17,.044);de.position.y=-.079,o(_,fe,x(16774879),.225,.055);for(let u of[0,.115]){for(let z of[-1,1])f(_,[[z*(b-.47-u*2),-.16-u,.319],[z*.65,-4.16+u*.8,.319]],w,u?.008:.018);f(_,[[-b+.47+u*2,-.16-u,.32],[b-.47-u*2,-.16-u,.32]],w,u?.008:.018)}for(let u of[-1,1])f(_,[[u*(b-.55),-.24,.116],[0,-4.53,.116]],w,.024);f(_,[[-b+.55,-.24,.116],[b-.55,-.24,.116]],w,.024);let H=s([[0,.77],[.11,.12],[.59,0],[.11,-.12],[0,-.77],[-.11,-.12],[-.59,0],[-.11,.12]]);o(_,H,F,.084,.018,.01).position.y=-2.15,c(_,new d.TorusGeometry(1.12,.016,6,64),w,0,-2.15,.124);for(let u of[-1,1])f(_,[[u*1.36,-2.15,.116],[u*2.54,-2.15,.116]],F,.014),c(_,new d.SphereGeometry(.06,8,6),F,u*1.6,-2.15,.116);let L=new d.Group;L.position.set(0,-4.22,.38),_.add(L);let U=document.createElement("canvas");U.width=U.height=128;let se=U.getContext("2d"),K=se.createRadialGradient(64,64,0,64,64,64);K.addColorStop(0,"rgba(54,15,2,.92)"),K.addColorStop(.68,"rgba(55,14,3,.77)"),K.addColorStop(.84,"rgba(78,30,5,.24)"),K.addColorStop(1,"rgba(78,32,6,0)"),se.fillStyle=K,se.fillRect(0,0,128,128);let J=new d.CanvasTexture(U);c(L,new d.PlaneGeometry(3.68,3.68),new d.MeshBasicMaterial({map:J,transparent:!0,depthWrite:!1}),.13,-.2,-.046);let S=new d.MeshPhongMaterial({color:8720935,specular:16356480,shininess:38,bumpMap:v,bumpScale:.003}),A=[[.001,-.05],[1.18,-.05],[1.34,.018],[1.4,.11],[1.38,.18],[1.31,.286],[1.24,.335],[1.17,.31],[1.14,.23],[1.1,.19],[1.05,.18],[1,.205],[.97,.185],[.94,.12],[.01,.12]],B=[],re=[],le=[],ae=144;A.forEach(([u,z],V)=>{for(let W=0;W<=ae;W++){let Y=W*Math.PI*2/ae,oe=Math.sin(5*Y)+.55*Math.cos(3*Y+1.8)+.42*Math.sin(11*Y)+.2*Math.cos(15*Y),ne=d.MathUtils.smoothstep(u,1,1.37),ze=u+.069*oe*ne,ye=ze*Math.cos(Y),ve=ze*Math.sin(Y);if(B.push(ye,ve,z+ne*Math.sin(4*Y+.7)*.042),le.push(ye,ve),V&&W){let $=V*(ae+1)+W;re.push($-ae-2,$,$-1,$-ae-2,$-ae-1,$)}}});let pe=new d.BufferGeometry;pe.setAttribute("position",new d.Float32BufferAttribute(B,3)),pe.setAttribute("uv",new d.Float32BufferAttribute(le,2)),pe.setIndex(re),pe.computeVertexNormals(),c(L,pe,S),c(L,new d.TorusGeometry(.927,.018,7,96),w,0,0,.166);let ee=new d.Shape;ee.moveTo(0,-.584),ee.bezierCurveTo(-.23,-.32,-.71,-.06,-.62,.33),ee.bezierCurveTo(-.55,.63,-.19,.65,0,.35),ee.bezierCurveTo(.23,.65,.56,.64,.62,.33),ee.bezierCurveTo(.72,-.07,.24,-.34,0,-.584),o(L,ee,new d.MeshPhongMaterial({color:11806507,shininess:36,specular:16745823}),.143,.058,.045);let te=ee.getPoints(80).map(u=>new d.Vector3(u.x,u.y,.252));c(L,new d.TubeGeometry(new d.CatmullRomCurve3(te,!0),120,.022,6,!0),F);for(let u=0;u<32;u++){let z=u*Math.PI/16;c(L,new d.SphereGeometry(u%4?.02:.035,6,5),F,.835*Math.cos(z),.835*Math.sin(z),.145)}let C=new d.Group;l.add(C),C.rotation.z=.255;let N=new d.MeshBasicMaterial({color:15976328,transparent:!0,opacity:.58}),me=new d.CatmullRomCurve3(Array.from({length:140},(u,z)=>{let V=z/140*Math.PI*2;return new d.Vector3(11.45*Math.cos(V),2.57*Math.sin(V),-1.2-Math.sin(V)*2.1)}),!0);c(C,new d.TubeGeometry(me,160,.015,5,!0),N);let O=new d.DirectionalLight(16774109,2.1);O.position.set(-11,10,9);let X=new d.DirectionalLight(16764293,1.35);X.position.set(10,-5,1);let Ee=new d.PointLight(16775404,48,24,2);l.add(O,X,Ee,new d.HemisphereLight(16775407,8424362,1.16));let Se=new AbortController,ue={signal:Se.signal,passive:!0},Ae=0,Me=0,Te=0,He=0,Ce,he=0,ge;function je(){if(ge){ge.finish();return}let u=r.clientWidth,z=r.clientHeight;!u||!z||(a.setSize(u,z,!1),p.aspect=u/z,p.updateProjectionMatrix(),n&&Oe(performance.now()))}window.addEventListener("resize",je,ue);let Le=new ResizeObserver(je);Le.observe(r),document.addEventListener("pointermove",u=>{Ae=u.clientX/innerWidth-.5,Me=u.clientY/innerHeight-.5},ue);function _e(){Se.signal.aborted||(ge?.finish(),Se.abort(),Le.disconnect(),cancelAnimationFrame(Ce),l.traverse(u=>{u.geometry?.dispose(),u.material?.dispose()}),ge?.texture.dispose(),v.dispose(),J.dispose(),a.dispose(),i.remove(),r.classList.remove("ready","opening"))}function st(u){let{start:z,finish:V,card:W,scale:Y,x:oe,y:ne,cover:ze,unit:ye,vw:ve,vh:$}=ge,ke=Math.max(0,(u-z)/1160),we=(qe,Pe)=>d.MathUtils.smootherstep(ke,qe,Pe),Ve=we(.02,.4),be=we(.3,.68),xe=we(.54,1),De=we(0,.74);p.setViewOffset(ve,$,ve/2-(oe+(ze.x-oe)*De),$/2-(ne+(ze.y-ne)*De),ve,$),N.opacity=.58*(1-we(0,.34)),_.rotation.x=-Ve*3.28,t.rotation.x*=1-be,t.rotation.y*=1-be,t.rotation.z*=1-be,t.position.y*=1-be,e.position.y=-be*7.8-xe*($*.59/ye+5),e.rotation.set(-xe*.46,xe*.26,-xe*.2);let Ie=we(.58,1);W.position.y=be*(1-xe)*1.55,W.rotation.z=Ie*.03316,W.rotation.x=.12*Math.sin(Math.PI*Ie),W.scale.setScalar(1+(Y-1)*Ie),ke>=1&&V()}function Oe(u){if(n||(Ce=requestAnimationFrame(Oe)),u-he<32&&he&&!ge&&!n)return;he=u;let z=n?0:u/1e3;Te+=(Ae-Te)*.1,He+=(Me-He)*.1,t.rotation.set(-.09+He*.36+Math.cos(z*.83)*.064,-.25+Te*.76+Math.sin(z*.76)*.21,.12+.035*Math.sin(z*.79)),t.position.y=.18*Math.sin(z*1.21),C.rotation.z=.265+.06*Math.sin(z*.64),Ee.position.set(5*Math.sin(z*.9)+Te*7,4+Math.cos(z)*1.4,6),ge&&st(u),a.render(l,p)}async function rt(u){if(n||document.hidden||!r.clientHeight){_e();return}try{let we=function(){u.img.complete&&u.img.naturalWidth>ne.naturalWidth&&($.drawImage(u.img,Y,Y,V*.925,oe),ke.needsUpdate=!0)},{photo:z,W:V,H:W,edge:Y,imgH:oe}=u,ne=new Image;if(ne.src=z.thumb,await ne.decode(),Se.signal.aborted)return;let ze=new Path2D(document.querySelector(".inscription path").getAttribute("d")),ye=document.createElement("canvas"),ve=Math.min(2,1100/V);ye.width=Math.round(V*ve),ye.height=Math.round(W*ve);let $=ye.getContext("2d");$.scale(ve,ve),$.fillStyle="#faf5eb",$.fillRect(0,0,V,W),$.strokeStyle="#c79a5b",$.strokeRect(2,2,V-4,W-4),$.drawImage(ne,Y,Y,V*.925,oe),$.drawImage(Ge(z,V,ve,ze),0,W-V*.1525,V,V*.1525);let ke=new d.CanvasTexture(ye);ke.colorSpace=d.SRGBColorSpace,u.img.addEventListener("load",we,ue),we();let Ve=Math.min(11.3,7.13*V/W),be=c(t,new d.PlaneGeometry(Ve,Ve*W/V),new d.MeshBasicMaterial({map:ke}),0,0,.002),xe=r.getBoundingClientRect(),De=xe.x+xe.width/2,Ie=xe.y+xe.height/2,qe=document.body.clientWidth,Pe=document.body.clientHeight,We=xe.height/(2*p.position.z*Math.tan(Math.PI/15)),lt=V/(We*Ve);p.fov=360/Math.PI*Math.atan(Pe/(2*We*p.position.z)),a.setPixelRatio(Math.min(devicePixelRatio,1.75,Math.sqrt(31e5/(qe*Pe)))),a.setSize(qe,Pe,!1),Le.disconnect(),r.classList.add("opening"),i.className="unfold",document.body.append(i),await new Promise(Qe=>{let ct=setTimeout(Qe,1350),Be=()=>{clearTimeout(ct),Qe()};ge={start:performance.now(),finish:Be,card:be,texture:ke,scale:lt,x:De,y:Ie,cover:u,unit:We,vw:qe,vh:Pe},i.addEventListener("pointerdown",Be,ue),document.addEventListener("keydown",Be,ue),document.addEventListener("visibilitychange",Be,ue)})}catch{}finally{_e()}}return i.addEventListener("webglcontextlost",_e,ue),je(),n||Oe(performance.now()),r.appendChild(i),r.classList.add("ready"),{dispose:_e,open:rt}}import*as P from"./assets/three.js";function pt(){let r=[],n=[],i=[],l=(e,c,o)=>(r.push(e/36-.5,c/20-.5,o),r.length/3-1);for(let e=0;e<=20;e++)for(let c=0;c<=36;c++){let o=l(c,e,0);c&&e&&n.push(o-36-2,o-36-1,o,o-36-2,o,o-1)}for(let e=0;e<36;e++)i.push([e,0]);for(let e=0;e<20;e++)i.push([36,e]);for(let e=36;e>0;e--)i.push([e,20]);for(let e=20;e>0;e--)i.push([0,e]);let p=r.length/3;for(let[e,c]of i){let o=l(e,c,1),s=o+2===p+i.length*2?p:o+2;l(e,c,2),n.push(o,o+1,s+1,o,s+1,s)}let t=new P.BufferGeometry;return t.setAttribute("position",new P.Float32BufferAttribute(r,3)),t.setIndex(n),t}var ht=`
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
`,dt=`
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
`,mt=`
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
`;function ut(){let r=new Uint8Array(65536);for(let i=0;i<r.length;i++)r[i]=Math.random()*256;let n=new P.DataTexture(r,256,256,P.RedFormat);return n.wrapS=n.wrapT=P.RepeatWrapping,n.minFilter=P.LinearMipmapLinearFilter,n.magFilter=P.LinearFilter,n.generateMipmaps=n.needsUpdate=!0,n}function vt(r,n){let i=r.naturalWidth,y=r.naturalHeight,a=Math.min(1,n/Math.max(i,y)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(i*a)),l.height=Math.max(1,Math.round(y*a));let p=l.getContext("2d");return p.imageSmoothingQuality="high",p.drawImage(r,0,0,l.width,l.height),new P.CanvasTexture(l)}function gt(r,n,i,y){let a=document.createElement("canvas");a.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",a.setAttribute("aria-hidden","true"),a.hidden=!0;let l=new P.Scene,p=new P.PerspectiveCamera,t=new Map,e=new Map,c,o,s,f,h,g,M=!1,m=!1,E,v,x,w,F=!1;function b(){a.hidden=!0;for(let[H,L]of e)H.style.opacity=L;e.clear()}function T(H){l.remove(H.face,H.shadow),H.face.material.dispose(),H.shadow.material.dispose(),H.u.photo.value?.dispose(),H.u.ink.value?.dispose()}function R(){if(!M){M=!0,b(),r.removeEventListener("load",q,!0),r.removeEventListener("error",q,!0),document.fonts?.removeEventListener("loadingdone",Q),a.removeEventListener("webglcontextlost",R);for(let H of t.values())T(H);t.clear(),s?.dispose(),f?.dispose(),h?.dispose(),c?.dispose(),a.remove()}}function q(H){!M&&(!H||H.target.tagName==="IMG")&&y()}function Q(){for(let H of t.values())H.labelWidth=0;q()}function _(){let H={size:{value:new P.Vector2},center:{value:new P.Vector2},photo:{value:null},ink:{value:null},grain:{value:h},brightness:{value:1},alpha:{value:1},turn:{value:0},curl:{value:0},margin:{value:0},gloss:{value:1},detail:{value:0},lettering:{value:1}};function L(U,se,K){let J=new P.ShaderMaterial({uniforms:H,vertexShader:ht,fragmentShader:se,defines:K,transparent:!0,depthWrite:!1,depthTest:!1}),S=new P.Mesh(U,J);return S.frustumCulled=!1,l.add(S),S}return{u:H,face:L(s,mt,{}),shadow:L(f,dt,{SHADOW:1})}}function fe(H,L){let{i:U,x:se,y:K,W:J,H:S,scale:A,depth:B,spin:re,pitch:le,yaw:ae,opacity:pe,brightness:ee}=H,{img:te,bitmap:C,fit:N,full:me}=i[U],O=t.get(U);O||(O=_(),t.set(U,O));let{u:X,face:Ee,shadow:Se}=O,ue=te.src,Ae=ue===n[U].thumb,Me=Math.min(c.capabilities.maxTextureSize,H.zoomed&&!Ae?me:N);if(O.src!==ue||O.limit<Me){let he=!Ae&&C&&Math.max(C.width,C.height)===Me;if(he||te.complete&&te.naturalWidth&&te.naturalHeight&&(!te.currentSrc||te.currentSrc===ue)){let ge=he?new P.Texture(C):vt(te,Me);he&&(ge.needsUpdate=!0),X.photo.value?.dispose(),X.photo.value=ge,O.src=ue,O.limit=Me,F=!0}}if(!X.photo.value)return!1;(O.labelWidth!==J||O.ratio!==w)&&(X.ink.value?.dispose(),X.ink.value=new P.CanvasTexture(Ge(n[U],J,Math.max(2,w*1.4),g)),O.labelWidth=J,O.ratio=w,F=!0);let Te=Math.min(1,Math.abs(ae)/30),He=Math.max(0,Math.min(1,(1.4-A)*2.5));X.size.value.set(J,S),X.center.value.set(2*se/E-1,1-2*K/v),X.alpha.value=pe,X.detail.value=H.detail??0,X.lettering.value=Math.max(0,1-Math.abs(H.d)*1.28),X.brightness.value=ee,X.turn.value=ae/30,X.curl.value=He*Math.min(J,S)*(.012+.032*Te),X.margin.value=Math.min(74,Math.max(28,J*.13)),X.gloss.value=He*(.28+Te);let Ce=Math.PI/180;for(let he of[Se,Ee])he.visible=!0,he.position.z=B,he.rotation.set(-le*Ce,ae*Ce,-re*Ce,"ZYX"),he.scale.setScalar(A),he.renderOrder=L++;return!0}function de(H,L,U,se){if(!M)try{if(!L||!U||!H.length){b();return}let K=H[0].F;(E!==L||v!==U||w!==se||K!==x)&&(E=L,v=U,w=se,x=K,c.setSize(Math.round(L*se),Math.round(U*se),!1),p.fov=2*Math.atan(U/(2*K))*180/Math.PI,p.aspect=L/U,p.position.z=K,p.far=K+5e3,p.updateProjectionMatrix());let J=H.filter(A=>A.opacity>0&&Math.abs(A.x-L/2)<L/2+(.65*A.W+.24*A.H+95)*A.scale*K/(K-A.depth));J.sort((A,B)=>Math.abs(B.d)-Math.abs(A.d)||A.i-B.i);let S=new Set(J.map(A=>A.i));for(let[A,B]of t)S.has(A)||(T(B),t.delete(A));if(!J.length||!J.every((A,B)=>fe(A,B*2))){b();return}if(c.render(l,p),m||o.isContextLost()||F&&o.getError()!==o.NO_ERROR){R();return}F=!1;for(let A of H){let B=i[A.i].card.querySelector(".paper")||i[A.i].card;e.has(B)||(e.set(B,B.style.opacity),B.style.opacity="0")}a.hidden=!1}catch{R()}}try{if(o=a.getContext("webgl2",{alpha:!0,antialias:!0,depth:!1,stencil:!1}),!o)return{draw(){},dispose(){}};c=new P.WebGLRenderer({canvas:a,context:o,alpha:!0,antialias:!0}),c.debug.onShaderError=()=>{m=!0},s=pt(),f=new P.PlaneGeometry(1,1,16,8),h=ut(),g=new Path2D(i[0].card.querySelector(".inscription path")?.getAttribute("d")||"M15 27C11 23-2 10 5 6c4-3 10 4 11 8C19 3 31 0 28 10c-1 5-7 11-15 17m1-2C7 15 2 13 4 8"),r.append(a),r.addEventListener("load",q,!0),r.addEventListener("error",q,!0),document.fonts?.addEventListener("loadingdone",Q),a.addEventListener("webglcontextlost",R)}catch{R()}return{draw:de,dispose:R,suspend:b}}import*as I from"./assets/three.js";var ce=Math.sqrt(3.3264000000000005);var xt=[[0,0,.737],[-.437,-.018,.598],[.369,-.481,.503],[.598,.495,-.251],[-.075,-.53,.466],[.145,-.611,-.424],[-.491,.543,.363],[-.513,-.6,.209],[.086,-.795,-.059],[.792,-.059,.177],[.155,.531,.602],[-.779,.083,.213],[.465,-.354,.136],[-.378,.722,.065],[.659,.142,.46],[.423,.579,.027],[.198,.351,-.71],[-.305,-.61,-.444],[-.039,.494,-.415],[-.699,.267,-.299],[.435,-.193,-.323],[-.628,-.499,-.158],[-.42,.223,-.544],[-.092,-.385,-.707],[.152,.432,-.135],[-.43,-.152,-.677],[-.804,-.037,-.136],[-.593,.407,.026],[-.062,-.489,-.191],[.332,-.373,-.646],[.73,.209,-.129],[.638,-.259,.439],[-.533,-.217,.343],[-.159,.376,-.708],[.676,-.441,-.126],[-.163,.76,-.234],[.238,-.611,.22],[.143,.514,.214],[.434,.023,-.691],[.403,-.105,.637],[-.304,-.665,-.053],[-.29,-.308,.67],[.308,.199,.526],[.712,.362,.164],[.309,-.466,-.145],[.641,.135,-.448],[.379,.526,-.496],[-.319,.39,-.244],[-.523,-.189,-.334],[-.17,.682,.417],[.5,.507,.399],[-.135,-.769,.241],[-.208,-.284,.252],[-.263,.37,.67],[-.616,.247,.48],[-.756,-.291,.098],[.082,-.257,.418],[.793,-.119,-.161],[-.005,.813,.075],[-.023,.002,-.792]],Wt=[...xt.slice(0,-1),[.16,-.088,-.513],[-.065,.369,.415],[.336,-.036,.302],[-.342,.011,.221],[.489,.087,.045],[-.335,-.124,-.071],[-.069,.301,.081],[.338,.199,-.333],[-.206,-.24,-.424],[.491,-.531,-.405],[.501,-.659,.041],[-.138,.084,-.456]];var yt=[.008,.012,.008],Ut=Math.hypot(...yt);import*as G from"./assets/three.js";var Re=`
  uniform vec4 printCircle;
  float clearance(vec3 centre){
    float gap=distance(centre.xy/(-centre.z),printCircle.xy)-printCircle.z;
    return mix(1.,smoothstep(.018,.10,gap),printCircle.w);
  }
`;function $e({stars:r,lights:n}){let i=document.createElement("canvas");i.width=64*n.length,i.height=64;let y=i.getContext("2d");n.forEach((s,f)=>y.drawImage(s,64*f,0));let a=new G.CanvasTexture(i),l=[],p=[];for(let s of r)l.push(s.x,s.height,s.z),p.push(s.phase,s.speed,s.size,s.kind);let t=new G.BufferGeometry;t.setAttribute("position",new G.Float32BufferAttribute(l,3)),t.setAttribute("traits",new G.Float32BufferAttribute(p,4));let e=new G.ShaderMaterial({transparent:!0,depthWrite:!1,blending:G.AdditiveBlending,uniforms:{sprites:{value:a},clock:{value:0},scale:{value:1}},vertexShader:`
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
    `}),c=new G.Points(t,e);c.frustumCulled=!1,c.renderOrder=2;function o(s,f,h){t.setDrawRange(0,f<230?275:r.length),e.uniforms.clock.value=s,e.uniforms.scale.value=ce*h*Math.max(.68,f/308)}return{mesh:c,tex:a,update:o}}function Ke(){let r=new G.Mesh(new G.SphereGeometry(1,96,56),new G.ShaderMaterial({transparent:!0,depthWrite:!1,blending:G.AdditiveBlending,defines:{SEASON:0},uniforms:{sway:{value:new G.Vector2},season:{value:0},clock:{value:0},spin:{value:0}},vertexShader:`
      varying vec3 eye, norm;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        eye=-v.xyz;
        norm=normalMatrix*normal;
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      uniform vec2 sway;
      uniform float clock, spin;
      varying vec3 eye, norm;

      // Three crossing wave trains. The refracted rays bunch up where
      // the determinant of their displacement map approaches zero.
      float caustic(vec2 q,float t){
        vec3 w=1.24*sin(vec3(q.x,1.18*q.y+.68*q.x,.72*q.y-.416*q.x)
                         +vec3(.84,-.57,.46)*t);
        float det=1.+w.x+w.y+w.z+.75*dot(w,w.yzx);
        float width=.082+.4*fwidth(det);
        float d=det/width;
        return (.082/width)/(1.+d*d);
      }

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
        float light=power+.10*glint+.14*ribbon+.11*line*smoothstep(.91,.99,upper)+.16*gild;
        gl_FragColor=vec4(c,light);

        #if SEASON > 0
        float edge=smoothstep(.20,.54,angle);
        float pixel=fwidth(angle);
        float turn=.29*sway.x+.17*spin;
        float speed=abs(spin);
        vec3 tint;
        float shine;
        #if SEASON == 1
          // Optical path through nacre varies with incidence and film thickness.
          if(edge==0.) return;
          float drift=.34*clock+2.*turn;
          float wave=sin(dot(azimuth,vec2(3.1,2.4))+drift)+.5*sin(5.*r.y-.62*drift);
          float path=58.*sqrt(1.-.53*angle*(2.-angle))-1.1*wave+2.*azimuth.y;
          vec3 film=.5+.5*cos(path*vec3(.82,1.,1.21));
          float moon=.5+.5*dot(azimuth,vec2(cos(drift),sin(drift)));
          float band=angle-.54-.103*wave-.055*sway.y;
          float lip=1.-smoothstep(0.,.019+.42*pixel,abs(band-.094));
          float pearl=1.-smoothstep(0.,.19,abs(band));
          tint=vec3(.56,.34,.62)+film*vec3(.44,.59,.38);
          shine=(.035+.151*pearl+.179*lip)*(.19+.96*moon*moon+.25*speed);
          c=mix(c,vec3(1.,.75,.92),.76*edge);
        #elif SEASON == 2
          // Keep both depths in uniform control flow for fwidth(det).
          // Share the wave distortion along the refracted ray.
          vec3 ray=refract(-v,n,.75);
          vec2 p=n.xy+.24*ray.xy+vec2(0.,.23*n.z);
          p+=vec2(.22*turn,.035*sway.y);
          vec2 q=p*29.;
          vec2 bend=1.24*sin(q.yx*vec2(.51,.43)+vec2(.52,-.37)*clock)
                   +.73*sin(vec2(q.x+q.y,q.y-q.x)*.32+vec2(-.41,.63)*clock);
          float nearWave=caustic(q+bend,clock);
          float farWave=caustic((p+.46*ray.xy)*43.+bend,.74*clock);
          float sun=.59+.41*dot(azimuth,normalize(vec2(-.48+turn,1.)));
          tint=mix(vec3(.14,.91,.87),vec3(.82,1.,.97),nearWave);
          shine=(.017+(.46*nearWave+.19*farWave)*(1.-smoothstep(.68,.94,angle)))
               *(.37+.78*sun+.21*speed);
          c=mix(c,vec3(.42,.95,1.),.82*edge);
        #else
          // Tapered amber threads and short glints off the facets of the foil.
          if(edge==0.) return;
          float a=atan(azimuth.y,azimuth.x)-turn-.11*clock;
          float sweep=.5+.5*cos(2.*a-.76+.94*sin(a));
          float arc=angle-.59+.12*cos(2.*a+.72)-.075*sin(3.*a)-.05*sway.y;
          float k=a+.074*sin(8.*a)+.021*sin(16.*a+.52*clock);
          float facet=sin(57.*k+.72*clock+37.*arc)*sin(24.*a-.44*clock-9.*arc);
          float foil=smoothstep(.03,.88,facet);
          float thread=1.-smoothstep(0.,.016+.58*pixel,abs(arc));
          float hair=1.-smoothstep(0.,.009+.56*pixel,abs(arc+.08+.09*cos(3.*a+.22*clock)));
          float bloom=1.-smoothstep(0.,.097,abs(arc));
          tint=mix(vec3(1.,.53,.14),vec3(1.,.94,.62),.39*thread+.61*foil);
          shine=sweep*sweep*(thread*(.156+.34*foil)+.139*hair+bloom*(.075+.067*foil))*(1.+.48*speed);
          c=mix(c,vec3(1.,.71,.32),.82*edge);
        #endif
        // Add the two reflections in one SRC_ALPHA, ONE blend.
        float glow=edge*shine;
        gl_FragColor=vec4(mix(c,tint,glow/max(.001,light+glow)),light+glow);
        #endif
      }
    `}));return r.material.onBeforeRender=function(){let n=Math.round(this.uniforms.season.value);this.defines.SEASON!==n&&(this.defines.SEASON=n,this.needsUpdate=!0)},r.renderOrder=3,r}function Je(){let r=new G.Mesh(new G.PlaneGeometry(1,1),new G.ShaderMaterial({transparent:!0,depthWrite:!1,blending:G.AdditiveBlending,uniforms:{size:{value:new G.Vector2},light:{value:0}},vertexShader:`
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
    `}));return r.visible=!1,r.renderOrder=1,r}import*as Z from"./assets/three.js";var{sin:j,cos:ie,PI:Ne}=Math,Xe=2*Ne;function wt(r){let n=[],i=[],y=[],a=(f,h,g,M,m,E=0)=>{n.push(f,h,g),i.push(M,m,E)};function l(f,h,g,M){y.push(f,h,M,h,g,M)}let p=[[.019,0,0],[.107,.143,.132],[.216,.299,.277],[.312,.449,.432],[.38,.58,.592],[.392,.673,.742],[.362,.742,.849]],t=r?[0,1,2,3,4,5,6,7]:[0,2,4,5,6,7],e=r?[.819,.947,.994,.979,.926]:[.807,.965,.992,.926],c=e.length-1,o=2*c+1;for(let f=0;f<(r?5:1);f++){let h=Xe*f/5+.034*j(f*7.8),g=ie(h),M=j(h),m=1+.035*j(f*4.2),E=n.length/3;for(let v=0;v<t.length;v++){let[x,w,F]=p[t[v]]||[],b=t[v]/p.length;for(let T=-c;T<=c;T++){let R=T/c,q=Math.abs(R),Q=(x?x*R:.328*j(R*1.28))+.042*b*b,_=(x?w+(F-w)*R*R:e[Math.abs(T)])*m,fe=.44*_*_-.328*_**5+(.141*R*R+.045*q)*j(Ne*_*.95)+Q*(.22+.092*j(f*2))+.047*j(f*5)*b;a(g*Q-M*_,M*Q+g*_-(r?0:.51),fe-(r?0:.12),R,b);let de=E+o*v+T+c;T>-c&&v&&l(de-o-1,de-o,de,de-1)}}}if(r){for(let h=0;h<13;h++){let g=h*2.4,M=h===0?0:.21+.13*(.5+.5*ie(h*3.6)),m=ie(g)*M,E=j(g)*M,v=.3-.42*M+.028*j(h),x=n.length/3;for(let w=0;w<5;w++){let F=Xe*w/5,b=ie(F),T=j(F);a(.11*m+.022*b,.11*E+.022*T,.01,0,.11,1),a(m+.017*b,E+.017*T,v,0,1,1),a(m+.055*b,E+.055*T,v,0,1,2);let R=x+3*w,q=x+3*((w+1)%5);l(R,q,q+1,R+1),y.push(x+15,q+2,R+2,x+16,R+2,q+2)}a(m,E,v-.045,0,1,2),a(m,E,v+.047,0,1,2)}let f=n.length/3;a(0,0,-.108,0,0,3);for(let h=0;h<10;h++){let g=h*Ne/5,M=h%2?.128:.35;a(-M*j(g),M*ie(g),h%2?-.04:.021,0,1,3),y.push(f,f+1+(h+1)%10,f+1+h)}}let s=new Z.BufferGeometry;return s.setAttribute("position",new Z.Float32BufferAttribute(n,3)),s.setAttribute("silk",new Z.Float32BufferAttribute(i,3)),s.setIndex(y),s.computeVertexNormals(),s}function bt(r){return new Z.ShaderMaterial({transparent:!0,depthTest:!0,depthWrite:!1,side:Z.DoubleSide,forceSinglePass:!0,uniforms:{focus:{value:ce},printCircle:{value:r}},vertexShader:`
      ${Re}
      uniform float focus;
      attribute vec3 silk;
      varying vec3 surface, norm, eye;
      varying vec3 tint;
      void main(){
        mat4 pose=modelViewMatrix*instanceMatrix;
        vec4 p=pose*vec4(position,1.);
        vec3 center=pose[3].xyz;
        // One visibility value per instance keeps the silhouette intact.
        float radius=focus*length(center.xy)/(-center.z);
        float front=dot(normalize(pose[2].xyz),normalize(-center));
        float haze=smoothstep(1.48,2.76,-center.z);
        float opacity=smoothstep(.31,.69,radius)*(1.-.63*haze)*clearance(center);
        if(silk.z>2.5)opacity*=smoothstep(.0,.25,-front);
        else if(silk.z>.5)opacity*=smoothstep(-.08,.16,front);
        tint=vec3(opacity,haze,fract(float(gl_InstanceID)*.618+.26));
        surface=silk;
        norm=mat3(pose)*normal;
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying vec3 surface, norm, eye, tint;
      void main(){
        vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
        vec3 v=normalize(eye);
        vec3 key=normalize(vec3(-.48,.76,.46));
        float shine=max(0.,dot(n,normalize(v+key)));
        float rim=1.-abs(dot(n,v));
        float u=surface.x,t=surface.y;
        vec3 color;
        float alpha;
        if(surface.z<.5){
          // Transmitted blush near the throat, fine radial veins, and
          // a cool pearl reflection that travels over the fold as it rolls.
          float edge=max(smoothstep(.74,1.,abs(u)),smoothstep(.84,1.,t));
          float ray=(u+.09*sin(4.*t+u))*21.;
          float vein=pow(.5+.5*cos(ray),6.)*(1.-smoothstep(1.,4.,fwidth(ray)));
          float bloom=smoothstep(.06,.83,t-.096*vein+.06*abs(u));
          vec3 base=mix(vec3(.97,.24,.45),vec3(1.,.66,.78),tint.z);
          vec3 pearl=mix(vec3(1.,.821,.87),vec3(1.,.98,.98),tint.z);
          color=mix(base,pearl,bloom);
          float diffuse=.82+.15*dot(n,key)+.048*rim;
          color*=vec3(.15,.046,.078)+diffuse;
          vec3 reflection=reflect(-v,n);
          float band=abs(reflection.x+.64*reflection.y+.32);
          float silk=1.-smoothstep(.0,.29,band);
          color+=vec3(.16,.27,.32)*pow(shine,19.);
          color+=vec3(.20,.17,.19)*rim*rim+edge*vec3(.12,.059,.084);
          color+=mix(vec3(.055,.09,.137),vec3(.17,.095,.04),rim)*silk;
          alpha=.81+.09*rim+.08*edge+.02*silk;
        }else if(surface.z>2.5){
          color=mix(vec3(.99,.749,.42),vec3(.73,.156,.33),smoothstep(0.,.56,t));
          color+=vec3(.26,.12,.24)*max(0.,dot(n,key));
          alpha=.96-.4*t;
        }else{
          float lit=.5+.5*dot(n,key);
          color=mix(vec3(.85,.34,.10),vec3(1.,.92,.52),lit);
          color=mix(vec3(.87,.345,.195),color,smoothstep(.08,.7,t));
          color+=vec3(.33,.31,.32)*(pow(shine,6.)+.3*step(1.5,surface.z));
          alpha=1.;
        }
        color=mix(color,vec3(.44,.29,.54),.35*tint.y);
        gl_FragColor=vec4(color,tint.x*alpha);
      }
    `})}var Ue=[[-.91,.83,.092,-.48,.4],[-.51,1.06,.054,.04,.4],[1.02,.58,.073,-.24,.2],[.915,-.52,.089,.46,-.6],[-1.48,-.29,.065,3.23,.6],[-.64,-.76,.066,-.78,-.6],[2.23,.61,.085,2.7,.6],[-2.43,1.04,.077,4.39,.2],[-1.92,.134,.073,2.82,-.8],[-2.45,-.84,.083,-1.31,0],[2.37,-.49,.079,1.2,-.2]];function et(r=new Z.Vector4(0,0,0,0)){let n=new Z.Group,i=bt(r);function y(o,s){let f=new Z.InstancedMesh(wt(o),i,s);return f.instanceMatrix.setUsage(Z.DynamicDrawUsage),f.frustumCulled=!1,f.renderOrder=2,n.add(f),f}let a=y(!1,108),l=y(!0,Ue.length),p=new Z.Object3D;function t(o,s,f,h,g,M,m,E,v){let x=g*ie(h);p.position.set(x*j(f),g*j(h),x*ie(f)),p.rotation.set(m,E,v,"YXZ"),p.scale.setScalar(M),p.updateMatrix(),o.setMatrixAt(s,p.matrix)}function e(o,s,f,h=0){let g=1+.12*Z.MathUtils.clamp((470-s*f)/300,0,1),M=o*.036;for(let m=0;m<Ue.length;m++){let[E,v,x,w,F]=Ue[m],b=o*.49+m*4.1,T=x*g;t(l,m,E+M+.072*j(b)-.036*h,v+.076*j(b*.72)+.03*h*ie(E),.942-T*1.08+.018*j(b*.57),T,F+.39*j(b*.67),w+M+.32*ie(b*.8)-.18*h,m*1.7+o*(.18+.06*j(m))+.28*j(b))}l.instanceMatrix.needsUpdate=!0;for(let m=0;m<a.count;m++){let E=m%3-1,v=m*2.4,x=o*(.87+.25*j(m*7.4))+v,w=m*Xe/a.count+.2*j(v)+o*(.113+.023*ie(v)),F=w+.091*ie(x)-.08*h,b=.72*E+.39*j(2*w+E*1.39+.8)+.13*ie(m*7.7)+.127*j(x)+.048*h*ie(w),T=(.051+.018*ie(m*4.2)+.009*j(v))*g,R=(m%6?.877:.727)+.021*ie(m*5.4)+.019*j(x*.71);t(a,m,F,b,R,T,v+.92*j(x)+.28*h,w+x*.82+.42*j(x*1.44),v+x*.61+.68*ie(x)-.36*h)}a.instanceMatrix.needsUpdate=!0}function c(){for(let o of[a,l])o.geometry.dispose(),o.dispose();i.dispose(),n.clear()}return{root:n,update:e,dispose:c}}import*as k from"./assets/three.js";function Et(){let r=[],n=[],i=[];function y(t,e,c,o){let s=r.length/3;for(let f=0;f<=e;f++)for(let h=0;h<=c;h++){let g=f/e,M=h/c;if(r.push(...o(g,M)),n.push(g,M,t),f===e||h===c)continue;let m=s+f*(c+1)+h,E=m+c+1;i.push(m,E,m+1,m+1,E,E+1),t&&i.push(m,m+1,E,m+1,E+1,E)}}let a=[[.44,-.009,.002,.002],[.42,.002,.04,.026],[.376,.015,.077,.044],[.315,.018,.11,.061],[.235,.015,.138,.072],[.135,.008,.151,.077],[.035,.001,.142,.07],[-.05,0,.115,.056],[-.125,0,.079,.038],[-.19,.003,.046,.025],[-.242,.006,.027,.017],[-.286,.007,.019,.009]];y(1,16,3,(t,e)=>{let c=2*t-1,o=Math.abs(c),s=-.25-.271*o**1.92,f=-.39-.209*o**2.6;return[s+(f-s)*e,.007+c*(.197+.028*e),.014*Math.sin(5*c)*e]});let l=[[.247,.108],[.185,.16],[.076,.212],[-.073,.279],[-.155,.303],[-.102,.245],[-.084,.196],[-.09,.149],[-.134,.099],[-.213,.058],[-.259,.018]];for(let t of[1,-1])y(t>0?2:3,l.length-1,2,(e,c)=>{let[o,s]=l[Math.round(e*(l.length-1))],f=.245-.478*e;return[f+(o-f)*c,t*((.097-.08*e)*(1-c)+s*c*(t>0?1:.77)),.006*c*Math.sin(7*e)]});y(0,a.length-1,12,(t,e)=>{let[c,o,s,f]=a[Math.round(t*(a.length-1))];return[c,o+s*Math.cos(e*2*Math.PI),f*Math.sin(e*2*Math.PI)]});let p=new k.BufferGeometry;return p.setAttribute("position",new k.Float32BufferAttribute(r,3)),p.setAttribute("surface",new k.Float32BufferAttribute(n,3)),p.setIndex(i),p.computeVertexNormals(),p}var Mt=`
  ${Re}
  uniform float time, spin;
  attribute vec3 surface;
  attribute vec3 traits;
  varying vec3 skin, local, norm, view;
  varying float gilt, opacity;
  void main(){
    // A travelling wave with a quiet head, a flexible spine and a late,
    // broad tail stroke. Rotate each section around the bent centreline.
    float t=time*traits.x+traits.y;
    float x=position.x;
    float s=max(.0,.34-x);
    float phase=t-4.9*s+.48*sin(t*.47);
    float amp=.195+.038*sin(t*.31)+.065*abs(spin);
    float bend=amp*s*s*sin(phase);
    float slope=amp*s*(4.9*s*cos(phase)-2.*sin(phase));
    vec3 p=position;
    float fold=sin(phase+.64);
    p.x+=(.02+.075*fold*fold)*s*s*s-slope*p.z;
    p.y+=.025*s*s*cos(phase);
    p.z+=bend+.021*sin(t+1.)*x;
    vec3 n=normal;
    n.x-=slope*n.z;
    mat4 pose=modelViewMatrix*instanceMatrix;
    view=(pose*vec4(p,1.)).xyz;
    norm=mat3(pose)*n;
    local=position;
    skin=surface;
    gilt=traits.z;
    // Let the cover breathe even when a drag takes the shoal across it.
    float radius=length(pose[3].xy)/(-pose[3].z);
    opacity=smoothstep(.145,.29,radius)*clearance(pose[3].xyz);
    gl_Position=projectionMatrix*vec4(view,1.);
  }
`,Tt=`
  uniform float time;
  varying vec3 skin, local, norm, view;
  varying float gilt, opacity;
  float line(float x,float w,float aa){
    return 1.-smoothstep(w-aa,w+aa,abs(x));
  }
  void main(){
    float x=local.x,y=local.y;
    float aa=clamp(.50*fwidth(y),.003,.035);
    vec3 ice=vec3(.82,1.,.98), gold=vec3(1.,.75,.32);
    vec3 jade=mix(vec3(.018,.66,.71),vec3(.98,.49,.08),gilt);
    vec3 ink=vec3(.008,.105,.17);
    vec3 color;
    float alpha=1.;
    // Caustic bands travel continuously across neighbouring fish.
    vec2 water=view.xy*vec2(23.,34.)+view.z*9.;
    float wave=sin(water.x+time*1.6+sin(water.y*.54))+.73*sin(water.y-time*1.2+sin(water.x*.74));
    float caustic=1.-smoothstep(.0,.31,abs(wave));
    if(skin.z<.5){
      vec3 n=normalize(norm),v=normalize(-view),r=reflect(-v,n);
      float side=clamp(dot(n,v),0.,1.);
      float rim=(1.-side)*(1.-side);
      float stripe=y-.013+.27*(x-.13)*(x-.13);
      // Countershading and a narrow lateral line of blue-green iridescence.
      color=mix(vec3(.35,.62,.67),ice,smoothstep(-.14,-.023,y));
      color=mix(color,jade,smoothstep(-.05,.035,stripe));
      color=mix(color,ink,.83*smoothstep(.031,.115,stripe));
      float flank=smoothstep(-.06,.014,y)*(1.-smoothstep(.18,.26,x));
      float bar=sin(x*53.+y*7.+2.8*stripe);
      color=mix(color,ink,.35*flank*smoothstep(.32,.98,bar));
      color=mix(color,ice,.76*line(stripe-.011,.009,aa));
      color=mix(color,gold,.94*line(stripe-.057,.005,aa));
      float glint=r.x*.48+r.y;
      float sheen=1.-smoothstep(0.,.49,abs(glint-.24));
      color*=.77+.24*n.y+.22*side;
      color+=ice*(.26*sheen+.42*pow(sheen,9.)+.43*rim+.24*caustic);
      // Overlapping scales catch the strip light at grazing angles.
      vec2 scales=local.xy*vec2(29.,38.);
      scales.x+=.5*floor(scales.y);
      float facet=.5-length(fract(scales)-vec2(.27,.69));
      float detail=1.-smoothstep(.005,.016,aa);
      color+=ice*flank*detail*(.084+.24*sheen)*smoothstep(.16,.45,facet);
      // The translucent pectoral fin sweeps back along the belly.
      float fin=(.199-x)*5.6;
      float span=clamp(fin,0.,1.);
      float rib=y+.025+(.06+.021*sin(time*6.+x*8.+view.x*11.))*span;
      float web=line(rib,.028*sin(span*3.14159),aa)*step(.0,fin)*step(fin,1.);
      color=mix(color,jade,.55*web);
      color+=gold*web*line(rib-.015,.005,aa);
      // Swept operculum, gold iris and a dark pupil under a catchlight.
      float gill=x-.231-3.*(y-.019)*(y-.019);
      color=mix(color,ink,.51*line(gill,.004,aa));
      color+=gold*.41*line(gill+.012,.005,aa);
      float lip=y+.006+.11*(x-.44);
      color=mix(color,ink,.68*line(lip,.003,aa)*smoothstep(.389,.432,x));
      vec2 eye=vec2(x-.335,y-.036);
      float d=length(eye);
      color=mix(color,gold*(.87+eye.y*7.),1.-smoothstep(.038-aa,.038+aa,d));
      color=mix(color,ink*.44,1.-smoothstep(.030-aa,.030+aa,d));
      color+=ice*(1.-smoothstep(.004,.013+aa,length(eye-vec2(.009,.011))));
    }else{
      float u=skin.x,v=skin.y;
      float tip=abs(u*2.-1.);
      float ray=skin.z<1.5?(y-.007)/(.31-x):u;
      float ribs=.5+.5*cos(ray*(skin.z<1.5?126.:63.));
      float edge=smoothstep(.74,1.,v);
      color=mix(jade,ice,.07+.33*ribs+.39*caustic);
      color=mix(color,gold,skin.z<1.5?smoothstep(.31,.93,tip):edge*.72);
      color+=edge*.36;
      alpha=.39+.21*ribs+.31*edge+(skin.z<1.5?.19:0.);
    }
    float haze=smoothstep(1.55,3.03,-view.z);
    color=mix(color,vec3(.025,.36,.45),.71*haze);
    gl_FragColor=vec4(color,opacity*alpha);
  }
`;function zt(r){let n=Et(),i=[],y=[[0,-.093,.239],[.207,.148,.181],[.339,-.058,.198],[.62,.072,.153]],a=[[0,-.135,.219],[.313,.108,.161],[.487,-.106,.178]];for(let[m,E]of[[-.33,y],[.124,a],[1.72,a],[2.96,y],[4.24,a]]){let v=E===a?1:-1;for(let[x,w,F]of E){let b=i.length*2.41;i.push({azimuth:m+x,sign:v,lane:w,size:F,phase:b,gold:v>0&&w>0?1:0,pose:new k.Matrix4,depth:0})}}let l=new k.InstancedBufferAttribute(new Float32Array(i.length*3),3);l.setUsage(k.DynamicDrawUsage),n.setAttribute("traits",l);let p=new k.InstancedMesh(n,new k.ShaderMaterial({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:Mt,fragmentShader:Tt}),i.length);p.instanceMatrix.setUsage(k.DynamicDrawUsage);let t=new k.Vector3,e=new k.Vector3,c=new k.Vector3,o=new k.Vector3,s=new k.Vector3,f=new k.Vector3(0,1,0);function h(m,E,v,x){let{azimuth:w,sign:F,lane:b,phase:T}=E,R=w-.29*v+.057*Math.sin(v*1.18+F)+.027*Math.sin(v*1.68+T)-.064*x,q=F*(.656+b+.157*Math.sin(2*R+.56*F)+.029*Math.sin(v*1.4+T)),Q=.861+.013*Math.sin(T+v*.94);return m.set(Q*Math.cos(q)*Math.sin(R),Q*Math.sin(q),Q*Math.cos(q)*Math.cos(R))}let g=(m,E)=>m.depth-E.depth||m.phase-E.phase;function M(m,E){p.updateWorldMatrix(!0,!1);let v=p.matrixWorld.elements;for(let x=0;x<i.length;x++){let w=i[x];h(t,w,m,E),h(e,w,m+.045,E).sub(t).normalize(),s.crossVectors(e,f).normalize(),s.applyAxisAngle(e,.22*Math.sin(m*1.34+w.phase)+.27*E),o.crossVectors(s,e),w.pose.makeBasis(e,o,s).scale(c.setScalar(w.size)).setPosition(t),w.depth=v[2]*t.x+v[6]*t.y+v[10]*t.z}i.sort(g);for(let x=0;x<i.length;x++){let w=i[x];p.setMatrixAt(x,w.pose),l.setXYZ(x,2.18/w.size,w.phase,w.gold)}l.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0}return{mesh:p,update:M}}function kt(r){let n=[],i=[],y=[[-.67,.43],[-.48,-.43],[.64,.48],[.75,-.17],[.32,-.65],[-.28,.59]],a=[.052,.016,.027,.012,.036,.014,.018,.029,.011];y.forEach(([p,t],e)=>{let c=Math.sqrt(.753424-p*p-t*t);for(let o=0;o<a.length;o++){let s=e*17.5+o*8.96+e*o*1.27,f=a[o];n.push(p+.028*Math.sin(s),c,t+.028*Math.cos(s)),i.push(s,.051+.95*f,.113*o+.31*e+.041*Math.sin(s),f)}});let l=new k.BufferGeometry;return l.setAttribute("position",new k.Float32BufferAttribute(n,3)),l.setAttribute("traits",new k.Float32BufferAttribute(i,4)),new k.Points(l,new k.ShaderMaterial({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      ${Re}
      uniform float time,scale,spin;
      attribute vec4 traits;
      varying float alpha,aa,tilt;
      void main(){
        float life=fract(traits.z+traits.y*time/(2.*position.y));
        float a=traits.x+time*2.65;
        vec3 p=vec3(position.x+.021*sin(a)-spin*.032*life,
          (life*2.-1.)*position.y,position.z+.012*cos(a*.81));
        vec4 v=modelViewMatrix*vec4(p,1.);
        float diameter=1.11*scale*traits.w/(-v.z);
        tilt=.27*sin(a*.64)-.21*spin;
        alpha=clearance(v.xyz)*smoothstep(.0,.12,min(life,1.-life))*
          smoothstep(.11,.30,length(v.xy)/(-v.z))*(.92-.38*smoothstep(1.6,2.8,-v.z));
        gl_PointSize=max(3.,diameter);
        aa=1./gl_PointSize;
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      varying float alpha,aa,tilt;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        p+=vec2(-tilt*p.y,tilt*p.x);
        p.y*=1.035+.09*tilt;
        float r=length(p);
        if(r>1.)discard;
        float fresnel=smoothstep(.78-aa,.98,r);
        float crown=1.-smoothstep(.03,.18+aa,length(p+vec2(.36,.49)));
        float sky=1.-smoothstep(.0,.105+aa,abs(r-.79));
        float pool=smoothstep(.38,.74,p.y-.28*p.x)*(1.-smoothstep(.74,.96,r));
        float spark=1.-smoothstep(.0,.10+aa,length(p-vec2(.68,.29)));
        vec3 c=mix(vec3(.0,.10,.16),vec3(.38,.93,.94),fresnel);
        c+=vec3(.62,1.,.89)*pool+vec3(.76,.94,1.)*sky*smoothstep(.1,.74,-p.y);
        c+=crown+spark*vec3(1.,.91,.65);
        float a=.065+.36*smoothstep(.44,.74,r)+.45*fresnel+.5*sky+.59*pool+crown+spark;
        gl_FragColor=vec4(c,alpha*min(1.,a)*(1.-smoothstep(1.-2.*aa,1.,r)));
      }
    `}))}function Rt(r){let n=[],i=[],y=[];for(let l=0;l<10;l++){let p=.106*(l-5)+.043*Math.sin(l*8.12),t=.4*Math.sin(4.9*l)+.11,e=Math.sqrt(.82-p*p-t*t),c=l%3===0?.12:.034+.025*Math.cos(l*3.42),o=n.length/3;for(let s of[0,1])for(let f of[-1,1])n.push(p+(p*.25+.135)*s+f*c*(.55+.82*s),e-s*(.83+.18*Math.sin(l)),t-.13*s),i.push(f,s,l);y.push(o,o+1,o+2,o+1,o+3,o+2)}let a=new k.BufferGeometry;return a.setAttribute("position",new k.Float32BufferAttribute(n,3)),a.setAttribute("ray",new k.Float32BufferAttribute(i,3)),a.setIndex(y),new k.Mesh(a,new k.ShaderMaterial({uniforms:r,transparent:!0,depthWrite:!1,side:k.DoubleSide,forceSinglePass:!0,blending:k.AdditiveBlending,vertexShader:`
      uniform float time,spin;
      attribute vec3 ray;
      varying vec3 beam,p;
      void main(){
        float a=time*.83+ray.z*3.6;
        p=position;
        p.x+=(.014*sin(a)+spin*.045)*(.4+ray.y);
        beam=vec3(ray.xy,.125+.052*sin(a));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec3 beam,p;
      void main(){
        float light=(1.-smoothstep(0.,1.,abs(beam.x)))*(1.-beam.y)*(1.-beam.y);
        light*=smoothstep(.0,.12,beam.y)*(1.-smoothstep(.66,.92,dot(p,p)));
        gl_FragColor=vec4(.47,1.,.93,beam.z*light);
      }
    `}))}function tt(r=new k.Vector4(0,0,0,0)){let n=new k.Group,i={time:{value:0},spin:{value:0},scale:{value:1},printCircle:{value:r}},y=zt(i),a=Rt(i),l=kt(i);a.renderOrder=1,y.mesh.renderOrder=2,l.renderOrder=3;for(let e of[a,y.mesh,l])e.frustumCulled=!1,n.add(e);function p(e,c,o,s=0){i.time.value=e,i.spin.value=s,i.scale.value=ce*o*Math.max(158,c),y.update(e,s)}function t(){for(let e of n.children)e.geometry.dispose(),e.material.dispose();y.mesh.dispose(),n.clear()}return{root:n,update:p,dispose:t}}import*as D from"./assets/three.js";function St(){let r=[],n=[],i=[];for(let t=0;t<=40;t++){let e=2*t/40-1,c=Math.abs(e),o=.35*Math.exp(-c*16),s=.031*Math.sin(23*e)+.019*Math.cos(39*e),f=1.01+.09*Math.sin(4*c)-o+s;for(let h=0;h<=4;h++){let g=h/4,M=g*f,m=e*(1.04+.3*g)+.05*g,E=.043*Math.sin(16*e+.6*g)+.015*Math.sin(32*e),v=.22*e*e+.11*Math.sin(5*e)-.26*g*g*(e+.32);if(r.push(M*Math.sin(m),M*Math.cos(m)-.16,M*(E+v)),n.push(e,g),t&&h){let x=t*5+h;h>1&&i.push(x-4-2,x-1,x),i.push(x-4-2,x,x-4-1)}}}let l=r.length/3;for(let t=0;t<=6;t++){let e=t/6,c=.047-.016*e;for(let o=0;o<5;o++){let s=o*2*Math.PI/5;if(r.push(-.18*e*e+c*Math.cos(s),-.13-.81*e,.1*e*e+c*Math.sin(s)),n.push(0,-.01-e),t){let f=l+t*5+o,h=l+t*5+(o+1)%5;i.push(f-5,f,h,h,h-5,f-5)}}}let p=new D.BufferGeometry;return p.setAttribute("position",new D.Float32BufferAttribute(r,3)),p.setAttribute("uv",new D.Float32BufferAttribute(n,2)),p.setIndex(i),p.computeVertexNormals(),p}function Ht(r,n){let i=new D.ShaderMaterial({transparent:!0,depthWrite:!1,side:D.DoubleSide,forceSinglePass:!0,uniforms:{focal:{value:ce},time:{value:0},printCircle:{value:n}},vertexShader:`
      ${Re}
      uniform float focal,time;
      varying vec2 fan;
      varying vec3 n,eye;
      varying float light,opacity;
      void main(){
        mat4 mv=modelViewMatrix*instanceMatrix;
        // Flex the two wings in the wind and tilt the normal by the
        // derivative of that bend so the strip of sunlight follows it.
        float bend=.145*sin(1.36*time+float(gl_InstanceID)*4.2);
        vec3 pos=position;
        pos.z+=bend*pos.x*pos.x;
        vec3 norm=normal;
        norm.x-=2.*bend*pos.x*norm.z;
        vec4 p=mv*vec4(pos,1.);
        vec3 centre=mv[3].xyz;
        float radius=focal*length(centre.xy)/(-centre.z);
        float z=(modelMatrix*instanceMatrix[3]).z;
        opacity=smoothstep(.31,.52,radius)*mix(.44,.98,smoothstep(-.68,.32,z))*clearance(centre);
        light=fract(.733*float(gl_InstanceID)+.5);
        fan=uv;
        n=mat3(mv)*norm;
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying vec2 fan;
      varying vec3 n,eye;
      varying float light,opacity;

      // Filter the ribs as the leaf rolls edge on.
      float rib(float phase){
        float w=max(.01,fwidth(phase));
        return (1.-smoothstep(.0,.065+.44*w,abs(fract(phase+.5)-.5)))
               *(1.-smoothstep(.32,.92,w));
      }
      void main(){
        float u=fan.x,v=fan.y;
        vec3 N=normalize(n),V=normalize(eye);
        vec3 sun=normalize(vec3(-.84,.45,.34));
        vec3 R=reflect(-V,N);
        float side=abs(dot(sun,N));
        float edge=1.-abs(dot(N,V));
        float stripe=dot(R,normalize(vec3(.58,.82,-.08)))+.17;
        float foil=exp(-32.*stripe*stripe);
        float glint=pow(max(0.,dot(R,sun)),16.);
        float gold=clamp(.42*light+.48*v+.35*side+.085*sin(8.*u)-.11,0.,1.);
        vec3 color=mix(vec3(.58,.14,.018),vec3(1.12,.86,.19),gold);

        // Ginkgo veins divide in pairs as they approach the scallops.
        float phase=6.*u+.14*sin(5.*u+v);
        float fork=.26*smoothstep(.3,.92,v);
        float veins=max(rib(phase-fork),rib(phase+fork));
        float rim=smoothstep(.88,1.,v)+smoothstep(.93,1.,abs(u));
        color+=vec3(.30,.26,.14)*(.74*veins+.64*rim+.45*edge);
        if(v<0.) color=vec3(.96,.64,.21);
        float flash=.42*foil+.49*pow(foil,6.)+1.24*glint;
        color+=vec3(.51,.50,.42)*flash;
        gl_FragColor=vec4(color,opacity);
      }
    `}),y=new D.InstancedMesh(St(),i,r);return y.instanceMatrix.setUsage(D.DynamicDrawUsage),y.frustumCulled=!1,y.renderOrder=2,y}function Ct(){let r=[];function n(p,t){for(let e=0;e<4;e++)for(let c=0;c<p;c++)r.push(e,c/p,t+(c*.618034+e*.317)%1)}n(48,0);let i=r.length/3;n(104,1),n(300,2);let y=new D.BufferGeometry;y.setAttribute("position",new D.Float32BufferAttribute(r,3));let a=new D.ShaderMaterial({transparent:!0,depthWrite:!1,blending:D.AdditiveBlending,uniforms:{time:{value:0},spin:{value:0},scale:{value:1},focal:{value:ce}},vertexShader:`
      uniform float time,spin,scale,focal;
      varying float glow;
      void main(){
        float lane=position.x,seed=fract(position.z);
        float drift=1.-step(1.,position.z),filament=step(2.,position.z);
        float speed=abs(spin),dir=sign(spin);
        float t=fract(position.y+time*mix(.17,.024,drift));
        float side=mod(lane,2.)*2.-1.;
        float a=floor(lane*.5)*3.14159+side*.67+.21*time*mix(dir,1.,drift)
                +mix(dir*2.19,2.72,drift)*(t-.5);
        float spread=mix(.019+.061*(1.-t),.36,drift);
        spread=mix(spread,.002+.012*(1.-t)*(1.-t),filament);
        float lat=side*.62+.13*sin(1.6*a+.3*time)+spread*sin(111.*seed);
        vec3 pos=vec3(sin(a)*cos(lat),sin(lat),cos(a)*cos(lat));
        pos*=.903+spread*.16*cos(59.*seed);
        vec4 p=modelViewMatrix*vec4(pos,1.);
        float clear=smoothstep(.26,.54,focal*length(p.xy)/(-p.z));
        float pulse=.5+.5*cos(3.4*time+seed*62.);
        float tail=smoothstep(.0,.77,t)*(1.-smoothstep(.90,1.,t));
        glow=clear*tail*mix(speed, .68+.17*speed, drift)*(.39+.61*pulse);
        glow*=mix(1.,.55,filament);
        float size=mix(3.9+2.4*seed+4.4*pulse,5.,filament);
        gl_PointSize=max(2.,scale*size/(-p.z));
        gl_Position=projectionMatrix*p;
      }
    `,fragmentShader:`
      varying float glow;
      void main(){
        vec2 d=2.*gl_PointCoord-1.;
        float r=dot(d,d);
        float halo=exp(-4.*r)*.21+exp(-23.*r);
        gl_FragColor=vec4(1.,.69,.27,glow*halo);
      }
    `}),l=new D.Points(y,a);return l.frustumCulled=!1,l.renderOrder=3,{dust:l,idle:i}}function ot(r=new D.Vector4(0,0,0,0)){let n=new D.Group,i=.348,y=32,a=Ht(y,r),{dust:l,idle:p}=Ct();n.rotation.z=i,n.add(a,l);let t=new D.Object3D;function e(o,s,f,h=0){let{sin:g,cos:M}=Math,m=D.MathUtils.clamp(1.16-(s-170)*.001,1,1.16);for(let v=0;v<y;v++){let x=v*2.399963,w=o*(.53+.04*g(v*8))+x+.66*M(v*3.7),F=g(w)+.32*g(2*w)+.08*g(3*w),b=Math.asin(1-2*(v+.5)/y)+.18*F,T=x+.11*o+.17*g(w)+.08*h+.27,R=(.046+.045*((v*.722+.71)%1))*m,q=.96-1.035*R-.012*(1+M(x+o*.52)),Q=q*M(b);t.position.set(Q*g(T),q*g(b),Q*M(T)),t.rotation.set(.63*g(v*5.4+o*.72),v*1.75+.7+.5*w+.36*g(w),x-i+.54*g(o*.87+v)-.24*h,"ZXY"),t.scale.setScalar(R),t.updateMatrix(),a.setMatrixAt(v,t.matrix)}a.instanceMatrix.needsUpdate=!0,a.material.uniforms.time.value=o,l.geometry.setDrawRange(0,Math.abs(h)<.005?p:1/0);let E=l.material.uniforms;E.time.value=o,E.spin.value=h,E.scale.value=ce*f*Math.max(.68,s/288)}function c(){n.removeFromParent();for(let o of[a,l])o.geometry.dispose(),o.material.dispose();a.dispose(),n.clear()}return{root:n,update:e,dispose:c}}var Ze=1.05,Fe=Math.PI/180,Pt={winter:{index:0,haze:[.065,.107,.183]},spring:{index:1,haze:[.19,.088,.168],make:et},summer:{index:2,haze:[.012,.158,.194],make:tt},autumn:{index:3,haze:[.206,.102,.055],make:ot}};function At(r,n){let y=new I.BoxGeometry(r,n,.008,14,10,2),a=y.getAttribute("position"),l=y.getAttribute("normal"),p=[];for(let t=0;t<a.count;t++){let e=a.getX(t),c=a.getY(t),o=a.getZ(t),s=2*e/r,f=2*c/n,h=.008*(s*s-.24*f*f-.18*s*f),g=Math.abs(o)>.001?.0014:0,M=m=>Math.abs(m)>.999?Math.sign(m)*g:0;a.setXYZ(t,e-M(s),c-M(f),o+h),p.push(s*.5+.5,f*.5+.5,l.getZ(t),o/.008+.5)}return y.setAttribute("paper",new I.Float32BufferAttribute(p,4)),y.computeVertexNormals(),y.computeBoundingSphere(),y}function Vt({img:r,width:n,height:i,video:y},a){let l=new I.Texture(r);return l.needsUpdate=!0,new I.ShaderMaterial({defines:y===!0?{VIDEO_PRINT:1}:{},uniforms:{photo:{value:l},size:{value:new I.Vector2(n,i)},light:{value:0},mist:{value:a}},vertexShader:`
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
      uniform vec3 mist;
      uniform vec2 size;
      varying vec4 stock;
      varying vec3 toEye, norm;
      varying float depth;
      #ifdef VIDEO_PRINT
      vec3 playMark(vec3 image,vec2 st){
        // Work in paper units so the disc stays round on portrait and landscape prints.
        float radius=min(.136*max(size.x,size.y),.213*min(size.x,size.y));
        vec2 p=(st-vec2(1.,0.))*size/radius+vec2(1.34,-1.34);
        vec2 pixel=fwidth(p);
        float aa=max(.001,.5*max(pixel.x,pixel.y));
        float disc=1.-smoothstep(1.-aa,1.+aa,length(p));
        // Three half planes, with the tip nudged right for optical centering.
        float edge=max(-p.x-.31,.5*p.x+.8660254*abs(p.y)-.36);
        float play=1.-smoothstep(-aa,aa,edge);
        vec3 ink=mix(image,vec3(.034,.043,.063),.82);
        ink+=vec3(.67,.59,.44)*smoothstep(.77-aa,.92+aa,length(p));
        return mix(image,mix(ink,vec3(1.,.95,.82),play),disc);
      }
      #endif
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
          #ifdef VIDEO_PRINT
          if(stock.z>.5)image=playMark(image,st);
          #endif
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
        color=mix(color,mist,fog);
        gl_FragColor=vec4(color,1.);
      }
    `})}function It(){let r=new I.PerspectiveCamera(2*Math.atan(Ze/ce)/Fe,1,.5,4);return r.position.z=2.08,r.updateMatrixWorld(),r}var at=new I.Matrix4,nt=new I.Quaternion;function qt(r,n,i,y){at.set(n[0],-n[1],n[2],0,-n[3],n[4],-n[5],0,n[6],-n[7],n[8],0,0,0,0,1),r.quaternion.setFromRotationMatrix(at),nt.copy(r.quaternion).invert();for(let a of y){let{i:l,local:p,angle:t,pitch:e,yaw:c,magnification:o}=a,s=i[l];s.position.set(p[0],-p[1],p[2]),s.rotation.set(e*Fe,c*Fe,-t*Fe,"ZYX"),s.quaternion.premultiply(nt),s.scale.setScalar(o)}}var Ft=[[-1,-1],[1,-1],[1,1],[-1,1]],Ye=new I.Vector3;function _t(r,n,i,y,a,l,p){let t,e,c=1/0;for(let o=0;o<=4;o++){let[s,f]=Ft[o%4];Ye.set(s*l/2,f*p/2,.009).applyMatrix4(i.matrixWorld).project(y);let h=Ye.x*a-r,g=-Ye.y*a-n;if(o){let M=h-t,m=g-e,E=Math.min(1,Math.max(0,-(t*M+e*m)/(M*M+m*m||1)));c=Math.min(c,Math.hypot(t+M*E,e+m*E))}t=h,e=g}return c}function Dt(r,n,i,y){let a=document.createElement("canvas");a.id="crystal",a.setAttribute("aria-hidden","true");let l=a.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,stencil:!1});if(!l)return;let p=new I.Scene,t=new I.Group,e=It(),c=new I.Raycaster,o=new I.Vector2,s=[],f=[],h=new I.Vector3,g=new Map,M=new I.Vector4(0,0,0,0),m=new I.Vector3,E=new Set,v,x,w,F=!1,b,T,R,q,Q=!1,_=!1,fe=!0,de=0,H=0;function L(){_||y()}function U(S){S.onBeforeRender=()=>{w=S},S.onAfterRender=()=>{w=null}}function se(){if(!_){_=!0,a.removeEventListener("webglcontextlost",L),a.remove();for(let S of g.values())S.dispose();g.clear();for(let S of[...s,q,R,T?.mesh])S&&(S.geometry.dispose(),S.material.uniforms.photo?.value.dispose(),S.material.dispose());T?.tex.dispose(),p.clear(),b?.dispose(),l.isContextLost()||b?.forceContextLoss(),a.width=a.height=1}}try{b=new I.WebGLRenderer({canvas:a,context:l,alpha:!0,antialias:!0}),b.debug.onShaderError=()=>{if(!w||v==="winter"||w===R&&E.has(v)){Q=!0;return}w===R?E.add(v):w.visible=!1,F=!0};for(let S of n){let{i:A,width:B,height:re}=S,le=new I.Mesh(At(B,re),Vt(S,h));le.userData.id=A,s.push(le),t.add(le)}T=$e(i),R=Ke(),U(R),q=Je(),t.add(T.mesh,q),p.add(t,R),a.addEventListener("webglcontextlost",L),r.insertBefore(a,r.querySelector("#flurry"))}catch{se();return}function K(S,A,B,re,le,ae=0){if(_)return!1;try{let pe=Math.min(devicePixelRatio||1,2,1440/(S*2*Ze));if(de!==S||H!==pe){de=S,H=pe;let C=r.getBoundingClientRect(),N=devicePixelRatio||1,me=2*Math.ceil(S*Ze*N)/N,O=Ee=>Math.round(Ee*N)/N-Ee;a.style.marginLeft=O(C.left+C.width/2)+"px",a.style.marginTop=O(C.top+C.height/2)+"px",e.fov=2*Math.atan(me/(2*S*ce))/Fe,e.updateProjectionMatrix();let X=Math.round(me*pe);b.setSize(X,X,!1),a.style.width=a.style.height=me+"px"}qt(t,A,s,n);for(let{i:C,light:N}of n)s[C].material.uniforms.light.value=C===le?Math.max(.18,N):N;let ee=re>=0?re:le;if(q.visible=ee>=0,q.visible){let C=s[ee];q.position.copy(C.position),q.quaternion.copy(C.quaternion),q.scale.copy(C.scale);let{width:N,height:me,light:O}=n[ee];q.material.uniforms.size.value.set(N,me),q.material.uniforms.light.value=re>=0?O:.2}let te=R.material.uniforms;if(v!==i.season){x&&(x.root.visible=!1),v=i.season;let C=Pt[v];if(te.season.value=E.has(v)?0:C.index,h.set(...C.haze),T.mesh.visible=v==="winter",C.make&&!g.has(v)){let N=C.make(M);N.root.children.forEach(U),g.set(v,N),t.add(N.root)}x=g.get(v),x&&(x.root.visible=!0)}if(x){if(re>=0){m.copy(s[re].position).applyQuaternion(t.quaternion);let C=2.08-m.z,{w:N,h:me,light:O}=n[re];M.set(m.x/C,m.y/C,Math.hypot(N,me)/2/(S*ce),O)}else M.w=0;x.update(B,S,H,ae)}else T.update(B,S,H);if(te.clock.value=B,te.spin.value=ae,te.sway.value.set(.83*A[2]+.17*Math.sin(B*.51),.8*A[5]+.2*Math.cos(B*.39)),b.render(p,e),F&&!Q&&!l.isContextLost()){F=!1;let C=l.getError();if(C!==l.NO_ERROR&&C!==l.INVALID_OPERATION)return!1;E.has(v)&&(te.season.value=0),b.render(p,e)}return Q||l.isContextLost()||fe&&l.getError()!==l.NO_ERROR?!1:(fe=!1,!0)}catch{return!1}}function J(S,A,B=0,re=-1){let le=de*ce/e.projectionMatrix.elements[5];if(o.set(S/le,-A/le),c.setFromCamera(o,e),f.length=0,c.intersectObjects(s,!1,f),f.length)return f[0].object.userData.id;if(!B)return-1;let ae=-1,pe=1/0;for(let{i:ee,width:te,height:C,z:N}of n){let O=_t(S,A,s[ee],e,le,te,C)-(ee===re?5:0)-N*.5;O<=B&&O<pe&&(pe=O,ae=ee)}return ae}return{draw:K,pick:J,dispose:se}}export{Dt as createCrystal,gt as createPrints,ft as makeLetter};
