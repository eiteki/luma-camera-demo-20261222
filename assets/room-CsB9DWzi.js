import{B as E,V as C,W as H,S as J,P as _,O as K,M as Q,C as X,a as B,N as G,D as Y,b as I,c as Z,d as $,R as ee,e as te}from"./OrbitControls-BaUs3cE2.js";import{f as ne,p as re}from"./index-CsXE-IeM.js";const W=new C;function x(g,t,a,i,p,n){const s=2*Math.PI*p/4,h=Math.max(n-2*p,0),f=Math.PI/4;W.copy(t),W[i]=0,W.normalize();const e=.5*s/(s+h),y=1-W.angleTo(g)/f;return Math.sign(W[a])===1?y*e:h/(s+h)+e+e*(1-y)}class L extends E{constructor(t=1,a=1,i=1,p=2,n=.1){const s=p*2+1;if(n=Math.min(t/2,a/2,i/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:a,depth:i,segments:p,radius:n},s===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const f=new C,e=new C,y=new C(t,a,i).divideScalar(2).subScalar(n),M=this.attributes.position.array,R=this.attributes.normal.array,m=this.attributes.uv.array,j=M.length/6,r=new C,w=.5/s;for(let u=0,c=0;u<M.length;u+=3,c+=2)switch(f.fromArray(M,u),e.copy(f),e.x-=Math.sign(e.x)*w,e.y-=Math.sign(e.y)*w,e.z-=Math.sign(e.z)*w,e.normalize(),M[u+0]=y.x*Math.sign(f.x)+e.x*n,M[u+1]=y.y*Math.sign(f.y)+e.y*n,M[u+2]=y.z*Math.sign(f.z)+e.z*n,R[u+0]=e.x,R[u+1]=e.y,R[u+2]=e.z,Math.floor(u/j)){case 0:r.set(1,0,0),m[c+0]=x(r,e,"z","y",n,i),m[c+1]=1-x(r,e,"y","z",n,a);break;case 1:r.set(-1,0,0),m[c+0]=1-x(r,e,"z","y",n,i),m[c+1]=1-x(r,e,"y","z",n,a);break;case 2:r.set(0,1,0),m[c+0]=1-x(r,e,"x","z",n,t),m[c+1]=x(r,e,"z","x",n,i);break;case 3:r.set(0,-1,0),m[c+0]=1-x(r,e,"x","z",n,t),m[c+1]=1-x(r,e,"z","x",n,i);break;case 4:r.set(0,0,1),m[c+0]=1-x(r,e,"x","y",n,t),m[c+1]=1-x(r,e,"y","x",n,a);break;case 5:r.set(0,0,-1),m[c+0]=x(r,e,"x","y",n,t),m[c+1]=1-x(r,e,"y","x",n,a);break}}static fromJSON(t){return new L(t.width,t.height,t.depth,t.segments,t.radius)}}function se(g){const t=new H({antialias:!0,alpha:!0});g.append(t.domElement),t.setPixelRatio(Math.min(devicePixelRatio,2));const a=new J,i=new _(40,1,.1,50),p=new K(i,t.domElement);p.enablePan=!1,p.minDistance=4,p.maxDistance=15,p.maxPolarAngle=1.52,p.minAzimuthAngle=-1.25,p.maxAzimuthAngle=1.45;function n(){i.position.set(4.3,4.2,7.4),p.target.set(-.45,1.25,-.5),p.update()}n(),new ResizeObserver(()=>{g.clientWidth&&(t.setSize(g.clientWidth,g.clientHeight),i.aspect=g.clientWidth/g.clientHeight,i.fov=i.aspect<1?58:40,i.updateProjectionMatrix())}).observe(g);const s=new _(61,16/9,.1,30);s.position.set(2.8,3.5,4.5),s.lookAt(-.7,1,-.9),s.updateMatrixWorld();const h=new Q().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),f=new X,e=new B(1280,720,{minFilter:G,magFilter:G}),y=new B(1280,720);y.depthTexture=new Y(1280,720);const M={value:0},R={value:0},m={value:0};let j=!0;const r=`
    varying vec3 pos;
    varying vec3 norm;
    void main(){
      pos=(modelMatrix*vec4(position,1.)).xyz;
      norm=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,w=new I({vertexShader:r,uniforms:{time:M,effect:R,target:m,id:{value:0}},fragmentShader:`
    varying vec3 pos;
    uniform float time;
    uniform int effect,target,id;
    void main(){
      if(target!=id){gl_FragColor=vec4(0.,0.,0.,1.);return;}
      float x=pos.x+pos.z;
      float y=pos.y+pos.z*.38;
      float f=sin(2.5*x+time+sin(y*3.))+cos(3.*y-time*.7);
      vec3 c=mix(vec3(.08,.16,.83),vec3(.1,1.,.76),.5+.5*sin(f*1.8));
      if(effect==0){
        float line=pow(.5+.5*cos(32.*y+4.*f),10.);
        c=c*(.53+.47*line)+vec3(.34,.65,.08)*line;
      }else if(effect==1){
        vec3 grid=abs(fract(pos*4.+.5+time*.12)-.5);
        float line=1.-smoothstep(.008,.026,min(grid.x,min(grid.y,grid.z)));
        c=vec3(.11,.16,.21)+vec3(.66,.99,.34)*line;
      }else{
        float r=length(pos-vec3(-.6,1.,-1.));
        c=mix(vec3(.38,.08,.78),vec3(1.,.55,.12),.5+.5*cos(10.*r-time*2.));
      }
      gl_FragColor=vec4(c,1.);
    }`}),u=new I({vertexShader:r,uniforms:{depthMap:{value:y.depthTexture},physical:{value:h},pattern:{value:e.texture},lamp:{value:s.position}},fragmentShader:`
    varying vec3 pos,norm;
    uniform mat4 physical;
    uniform vec3 lamp;
    uniform sampler2D pattern,depthMap;
    void main(){
      vec3 n=normalize(norm);
      vec4 q=physical*vec4(pos,1.);
      vec2 uv=q.xy/q.w*.5+.5;
      vec3 base=vec3(.17,.19,.22)*(.78+.39*dot(n,normalize(vec3(.5,1.,.2))))*(.76+.24*min(1.,pos.y));
      if(q.z/q.w*.5+.5<=texture2D(depthMap,uv).r+.00008 && all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
        base+=texture2D(pattern,uv).rgb*smoothstep(0.,.36,dot(n,normalize(lamp-pos)));
      }
      gl_FragColor=vec4(base,1.);
    }`}),c=[];function d(v,A,S,T,z,k,D,P=.02){const b=new $(new L(z,k,D,3,P),u);b.position.set(A,S,T),b.userData.id=v,b.onBeforeRender=()=>{w.uniforms.id.value=v,w.uniformsNeedUpdate=!0},a.add(b),c.push(b)}d(3,0,-.07,0,6,.14,4.8),d(0,0,1.65,-2.45,6,3.3,.1),d(0,-3.05,1.65,0,.1,3.3,4.8),d(1,1.45,.62,.74,1.24,1.24,1.24),d(2,-.85,.34,-1.14,3.35,.51,1.48,.16),d(2,-.85,1,-1.76,3.35,1.22,.46,.19);for(const v of[-1,1])d(2,-.85+v*1.45,.71,-1.08,.46,.76,1.5,.16),d(2,-.85+v*.6,.69,-.95,1.18,.31,1.13,.11),d(2,-.85+v*.6,1.21,-1.43,1.18,.82,.34,.15);a.updateMatrixWorld(),a.overrideMaterial=new Z,t.setRenderTarget(y),t.render(a,s),t.setRenderTarget(null),a.overrideMaterial=null;function O(){f.projectionMatrix.copy(h),f.projectionMatrix.elements[12]+=.83,f.projectionMatrix.elements[13]-=.62,n()}O();function V(){const v=new ee,A=[],S=[];for(let o=-8;o<=8;o++)for(let l=-14;l<=14;l++){const F=l/15,q=o/9;v.setFromCamera(new te(F,q),s);const N=v.intersectObjects(c)[0];!N||N.object.userData.id===3||(A.push(N.point.toArray()),S.push([640*(1+F)+.35*Math.sin(l*31+o),360*(1+q)+.35*Math.cos(l+o*17)]))}const T=(o,l)=>l%4!==0,z=ne(A.filter(T),S.filter(T));let k=0,D=0;A.forEach((o,l)=>{if(T(o,l))return;const[F,q]=re(z,o);k+=(F-S[l][0])**2+(q-S[l][1])**2,D++});const P=Math.sign(z[11])/Math.hypot(...z.slice(8)),b=f.projectionMatrix;for(let o=0;o<4;o++){const l=z[o+8]*P;b.elements[o*4]=z[o]*P/640-l,b.elements[o*4+1]=z[o+4]*P/360-l,b.elements[o*4+2]=l*1.00669-(o===3?.20067:0),b.elements[o*4+3]=l}return{count:D,error:Math.sqrt(k/D)}}let U=performance.now();return t.setAnimationLoop(v=>{j&&(M.value+=Math.min(.06,(v-U)/1e3)),U=v,g.clientWidth&&(a.overrideMaterial=w,t.setRenderTarget(e),t.render(a,f),a.overrideMaterial=null,t.setRenderTarget(null),t.render(a,i))}),{target:m,effect:R,reset:O,calibrate:V,toggle:()=>j=!j}}export{se as room};
