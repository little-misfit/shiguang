import*as h from"./assets/three.js";function ne(){const o=[],c=[],a=[],r=(e,l,s)=>(o.push(e/36-.5,l/20-.5,s),o.length/3-1);for(let e=0;e<=20;e++)for(let l=0;l<=36;l++){const s=r(l,e,0);l&&e&&c.push(s-36-2,s-36-1,s,s-36-2,s,s-1)}for(let e=0;e<36;e++)a.push([e,0]);for(let e=0;e<20;e++)a.push([36,e]);for(let e=36;e>0;e--)a.push([e,20]);for(let e=20;e>0;e--)a.push([0,e]);const d=o.length/3;for(const[e,l]of a){const s=r(e,l,1),x=s+2===d+a.length*2?d:s+2;r(e,l,2),c.push(s,s+1,x+1,s,x+1,x)}const t=new h.BufferGeometry;return t.setAttribute("position",new h.Float32BufferAttribute(o,3)),t.setIndex(c),t}const re=`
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
`,ie=`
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
`,oe=`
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
`;function se(){const o=new Uint8Array(65536);for(let a=0;a<o.length;a++)o[a]=Math.random()*256;const c=new h.DataTexture(o,256,256,h.RedFormat);return c.wrapS=c.wrapT=h.RepeatWrapping,c.minFilter=h.LinearMipmapLinearFilter,c.magFilter=h.LinearFilter,c.generateMipmaps=c.needsUpdate=!0,c}function le({caption:o,date:c},a,u,M){const r=document.createElement("canvas"),d=a*.1525;r.width=Math.ceil(a*u),r.height=Math.ceil(d*u);const t=r.getContext("2d");t.scale(r.width/a,r.height/d),t.textAlign="center",t.textBaseline="middle";const e=Math.min(a*.062,32),l=(P,b,S)=>{t.font=b+"px "+P,t.letterSpacing=b*S+"px"};function s(P,b,S,L){t.save(),t.translate(b,d*.5),t.rotate(-Math.PI/60),t.fillStyle=L,t.fillText(P,0,0,S),t.restore()}l("Sketch,cursive",e*.85,.04);const x=Math.min(t.measureText(c).width,a*.4);s(c,a*.94-x/2,x,"#595653"),l("Wen,serif",e,.035);const q=Math.min(t.measureText(o).width,a*.88-x-e*1.94);return s(o,.06*a+q/2,q,"#202535"),t.translate(.06*a+q+e*.97,d*.5),t.rotate(-Math.PI/20),t.scale(e*1.24/32,e*1.24/32),t.translate(-16,-16),t.strokeStyle="#ba4844",t.lineWidth=1.75,t.lineCap=t.lineJoin="round",t.stroke(M),new h.CanvasTexture(r)}function ce(o,c){const a=o.naturalWidth,u=o.naturalHeight,M=Math.min(1,c/Math.max(a,u)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(a*M)),r.height=Math.max(1,Math.round(u*M));const d=r.getContext("2d");return d.imageSmoothingQuality="high",d.drawImage(o,0,0,r.width,r.height),new h.CanvasTexture(r)}export function createPrints(o,c,a){const u=document.createElement("canvas");u.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",u.setAttribute("aria-hidden","true"),u.hidden=!0;const M=new h.Scene,r=new h.PerspectiveCamera,d=new Map,t=new Map;let e,l,s,x,q,P,b,S,L=!1,W=!1;const _=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;let D,H,j,F,V=!1;function R(){u.hidden=!0;for(const[n,f]of t)n.style.opacity=f;t.clear()}function G(n){M.remove(n.face,n.shadow),n.face.material.dispose(),n.shadow.material.dispose(),n.u.photo.value?.dispose(),n.u.ink.value?.dispose()}function A(){if(!L){L=!0,R(),o.removeEventListener("load",T,!0),o.removeEventListener("error",T,!0),document.fonts?.removeEventListener("loadingdone",O),u.removeEventListener("webglcontextlost",A),cancelAnimationFrame(S);for(const n of d.values())G(n);d.clear(),s?.dispose(),x?.dispose(),q?.dispose(),e?.dispose(),u.remove(),b=null}}function T(n){L||!b||S||n&&n.target.tagName!=="IMG"||(S=requestAnimationFrame(()=>{S=0,b&&B(...b)}))}function O(){for(const n of d.values())n.labelWidth=0;T()}function Q(){const n={size:{value:new h.Vector2},center:{value:new h.Vector2},photo:{value:null},ink:{value:null},grain:{value:q},brightness:{value:1},alpha:{value:1},turn:{value:0},curl:{value:0},margin:{value:0},gloss:{value:1},detail:{value:0}};function f(p,k,y){const v=new h.ShaderMaterial({uniforms:n,vertexShader:re,fragmentShader:k,defines:y,transparent:!0,depthWrite:!1,depthTest:!1}),E=new h.Mesh(p,v);return E.frustumCulled=!1,M.add(E),E}return{u:n,face:f(s,oe,{}),shadow:f(x,ie,{SHADOW:1})}}function X(n,f){const{i:p,x:k,y,W:v,H:E,scale:i,depth:g,spin:Y,pitch:Z,yaw:I,opacity:K,brightness:$}=n,{img:z}=a[p];let w=d.get(p);w||(w=Q(),d.set(p,w));const{u:m,face:ee,shadow:te}=w;if(w.src!==z.src&&z.complete&&z.naturalWidth&&z.naturalHeight&&(!z.currentSrc||z.currentSrc===z.src)){const C=Math.min(e.capabilities.maxTextureSize,_?1920:2560),ae=ce(z,C);m.photo.value?.dispose(),m.photo.value=ae,w.src=z.src,V=!0}if(!m.photo.value)return!1;(w.labelWidth!==v||w.ratio!==F)&&(m.ink.value?.dispose(),m.ink.value=le(c[p],v,Math.max(2,F*1.4),P),w.labelWidth=v,w.ratio=F,V=!0);const N=Math.min(1,Math.abs(I)/30),J=Math.max(0,Math.min(1,(1.4-i)*2.5));m.size.value.set(v,E),m.center.value.set(2*k/D-1,1-2*y/H),m.alpha.value=K,m.detail.value=n.detail,m.brightness.value=$,m.turn.value=I/30,m.curl.value=J*Math.min(v,E)*(.012+.032*N),m.margin.value=Math.min(74,Math.max(28,v*.13)),m.gloss.value=J*(.28+N);const U=Math.PI/180;for(const C of[te,ee])C.visible=!0,C.position.z=g,C.rotation.set(-Z*U,I*U,-Y*U,"ZYX"),C.scale.setScalar(i),C.renderOrder=f++;return!0}function B(n,f,p){if(!L)try{if(b=[n,f,p],!f||!p||!n.length){R();return}const k=Math.min(window.devicePixelRatio||1,_?1.5:2,Math.sqrt(6e6/(f*p))),y=n[0].F;(D!==f||H!==p||F!==k||y!==j)&&(D=f,H=p,F=k,j=y,e.setSize(Math.round(f*k),Math.round(p*k),!1),r.fov=2*Math.atan(p/(2*y))*180/Math.PI,r.aspect=f/p,r.position.z=y,r.far=y+5e3,r.updateProjectionMatrix());const v=n.filter(i=>i.opacity>0&&Math.abs(i.x-f/2)<f/2+(.65*i.W+.24*i.H+95)*i.scale*y/(y-i.depth));v.sort((i,g)=>Math.abs(g.d)-Math.abs(i.d)||i.i-g.i);const E=new Set(v.map(i=>i.i));for(const[i,g]of d)E.has(i)||(G(g),d.delete(i));if(!v.length||!v.every((i,g)=>X(i,g*2))){R();return}if(e.render(M,r),W||l.isContextLost()||V&&l.getError()!==l.NO_ERROR){A();return}V=!1;for(const i of n){const g=a[i.i].card.querySelector(".paper")||a[i.i].card;t.has(g)||(t.set(g,g.style.opacity),g.style.opacity="0")}u.hidden=!1}catch{A()}}try{if(l=u.getContext("webgl2",{alpha:!0,antialias:!0,depth:!1,stencil:!1}),!l)return{draw(){},dispose(){}};e=new h.WebGLRenderer({canvas:u,context:l,alpha:!0,antialias:!0}),e.debug.onShaderError=()=>{W=!0},s=ne(),x=new h.PlaneGeometry(1,1,16,8),q=se(),P=new Path2D(a[0].card.querySelector(".inscription path")?.getAttribute("d")||"M15 27C11 23-2 10 5 6c4-3 10 4 11 8C19 3 31 0 28 10c-1 5-7 11-15 17m1-2C7 15 2 13 4 8"),o.append(u),o.addEventListener("load",T,!0),o.addEventListener("error",T,!0),document.fonts?.addEventListener("loadingdone",O),u.addEventListener("webglcontextlost",A)}catch{A()}return{draw:B,dispose:A}}
