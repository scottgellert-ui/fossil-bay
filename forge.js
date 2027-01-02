/* ---- bodies are sculpted on another thread, so the picture never waits for one ---- */
if(typeof document==='undefined'){/* this half runs on that other thread */
 onmessage=e=>{const m=e.data;if(m.src){try{importScripts(...m.src);postMessage({up:1})}catch(x){postMessage({bad:String(x)})}return}
  try{const s=sculpt(m.g,m.c,m.f),G=s.g,A={},tr=[];for(const k in G.attributes){const a=G.attributes[k];A[k]=[a.array,a.itemSize,a.normalized];tr.push(a.array.buffer)}const ix=G.index.array;tr.push(ix.buffer);delete s.g;const r=JSON.parse(JSON.stringify(s));postMessage({k:m.k,A,ix,r},[...new Set(tr)])}catch(x){postMessage({k:m.k,bad:String(x)})}}
}else self.Forge={w:null,up:0,Q:new Map,
 start(){if(self.HOLD&&!self.FORGE||typeof Worker==='undefined')return;try{const u=n=>new URL(n,document.baseURI).href,t=[...document.scripts].map(s=>s.src).find(s=>/three(\.min)?\.js/.test(s));if(!t)return;const w=new Worker(u('forge.js'));w.onmessage=e=>this.got(e.data);w.onerror=()=>this.stop();w.postMessage({src:[t,u('base.js'),u('dino.js')]});this.w=w;this.t0=performance.now()}catch(x){this.stop()}},
 /* if it can't run here, bodies are made the old way */
 stop(){if(this.w)try{this.w.terminate()}catch(x){}this.w=null;this.up=0;this.Q.clear()},
 got(m){if(m.up){this.up=1;return}if(m.bad&&!m.k)return this.stop();const q=this.Q.get(m.k);this.Q.delete(m.k);if(!q)return;if(m.bad){this.no=this.no||new Set;this.no.add(m.k);return}if(shapes.has(m.k))return;const g=new THREE.BufferGeometry;for(const k in m.A){const a=m.A[k];g.setAttribute(k,new THREE.BufferAttribute(a[0],a[1],a[2]))}g.setIndex(new THREE.BufferAttribute(m.ix,1));g.computeBoundingSphere();keepShape(m.k,{...m.r,g})},
 /* true when this body is ready, or when it will have to be made on the spot. otherwise it is ordered */
 has(g,key,c,f=1){if(!this.up){if(this.w&&performance.now()-this.t0>15000)this.stop();return!this.w}const k=key+'@'+c;if(shapes.has(k)||f&&FINE[key]||this.no&&this.no.has(k))return true;const q=this.Q.get(k);if(q)return performance.now()-q.t>9000;this.Q.set(k,{t:performance.now()});this.w.postMessage({g:{...g},k,c,f});return false},
 /* everything one animal needs at this age */
 dino(sp,age){const s=spec(sp);if(!s)return true;const q=stats(s),c=q.size>9?.058:.072,b=age<.42;let r=this.has(s.g,sp,.125,0);if(b){const g=babyG(s.g);r=this.has(g,sp+'~b',c)&r;r=this.has(g,sp+'~b',.125,0)&r}else r=this.has(s.g,sp,c)&r;return!!r},
 /* once a second: order what is about to be needed */
 plan(){if(!this.up||this.Q.size>6)return;for(const a of A)if(a.by&&a.d.age>.3)this.dino(a.d.sp,1);for(const x of G.eggs)if(x.t<25)this.dino(x.sp,0)}};
if(self.Forge)Forge.start();
