/* Fossil Bay: maths, distance field sculpting and the shared hide texture */
const PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},rnd=(a=1,b=0)=>b+Math.random()*(a-b),V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const add3=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z],mixA=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const hash=(x,y,s)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967295};
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
/* ---- distance field ---- */
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
function pd(p,x,y,z){if(p.mir&&z<0)z=-z;const ax=p.a[0],ay=p.a[1],az=p.a[2];let X=x-ax,Y=y-ay,Z=(z-az)/p.sz;const h=p.l2?clamp((X*p.bx+Y*p.by+Z*p.bz)/p.l2,0,1):0;X-=p.bx*h;Y-=p.by*h;Z-=p.bz*h;return Math.sqrt(X*X+Y*Y+Z*Z)-(p.ra+(p.rb-p.ra)*h)}
function field(ps){return(x,y,z)=>{let d=9;for(let i=0;i<ps.length;i++){const p=ps[i],e=pd(p,x,y,z);if(p.cut)d=-smin(-d,e,p.k);else if(e<d+p.k)d=smin(d,e,p.k)}return d}}
function nets(F,mn,mx,c){const nx=Math.ceil((mx[0]-mn[0])/c)+1,ny=Math.ceil((mx[1]-mn[1])/c)+1,hz=Math.ceil(mx[2]/c),nz=hz*2+1,B=4,N=nx*ny*nz,f=new Float32Array(N).fill(1),id=(i,j,k)=>i+nx*(j+ny*k),z0=-hz*c;
 const set=(i,j,k,v)=>{f[id(i,j,k)]=v;f[id(i,j,nz-1-k)]=v};
 for(let k=hz;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){const m=c*B/2,v=F(mn[0]+i*c+m,mn[1]+j*c+m,z0+k*c+m);
  if(Math.abs(v)>c*B*1.05+.05){if(v<0)for(let K=k;K<Math.min(k+B,nz);K++)for(let J=j;J<Math.min(j+B,ny);J++)for(let I=i;I<Math.min(i+B,nx);I++)set(I,J,K,-1);continue}
  for(let K=k;K<Math.min(k+B,nz);K++)for(let J=j;J<Math.min(j+B,ny);J++)for(let I=i;I<Math.min(i+B,nx);I++)set(I,J,K,F(mn[0]+I*c,mn[1]+J*c,z0+K*c))}
 const vi=new Int32Array(N).fill(-1),P=[],T=[];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;const g=[];for(let q=0;q<8;q++){const v=f[id(i+(q&1),j+(q>>1&1),k+(q>>2))];g.push(v);if(v<0)m|=1<<q}if(!m||m===255)continue;
  let x=0,y=0,z=0,n=0;for(let a=0;a<8;a++)for(let b=0;b<3;b++){const e=a|1<<b;if(e===a||(m>>a&1)===(m>>e&1))continue;const t=g[a]/(g[a]-g[e]);x+=(a&1)+(b===0?t:0);y+=(a>>1&1)+(b===1?t:0);z+=(a>>2)+(b===2?t:0);n++}
  vi[id(i,j,k)]=P.length/3;P.push(mn[0]+(i+x/n)*c,mn[1]+(j+y/n)*c,z0+(k+z/n)*c)}
 const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?T.push(a,c,b,a,d,c):T.push(a,b,c,a,c,d)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=f[id(i,j,k)]<0;
  if(s!==f[id(i+1,j,k)]<0)quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],!s);
  if(s!==f[id(i,j+1,k)]<0)quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],!s);
  if(s!==f[id(i,j,k+1)]<0)quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],!s)}
 return{P,T}}
const SKIN=(()=>{const n=512,D=new Uint8Array(n*n*4),val=(x,y,F,s)=>{const u=x*F/n,v=y*F/n,i=u|0,j=v|0,a=u-i,b=v-j,p=a*a*(3-2*a),q=b*b*(3-2*b),h=(I,J)=>hash(I%F,J%F,s);return lerp(lerp(h(i,j),h(i+1,j),p),lerp(h(i,j+1),h(i+1,j+1),p),q)};
 const cell=(x,y,g,s)=>{const w=.2,u=(x/n)*g+(val(x,y,8,s)-.5)*w*3,v=(y/n)*g+(val(x,y,8,s+5)-.5)*w*3,cx=Math.floor(u),cy=Math.floor(v);let a=9,b=9,id=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const X=cx+p,Y=cy+q,mx=(X+g)%g,my=(Y+g)%g,dx=X+.12+.76*hash(mx,my,s)-u,dy=Y+.12+.76*hash(mx,my,s+9)-v,d=Math.sqrt(dx*dx+dy*dy);if(d<a){b=a;a=d;id=hash(mx,my,s+17)}else if(d<b)b=d}const e=clamp((b-a)*2.6,0,1),gr=e*e*(3-2*e);return gr*(.5+.3*(1-Math.min(1,a*1.25))+.2*id)};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,wx=(val(x,y,6,61)-.5)*46,f1=1-Math.abs(2*val((x+wx+n)%n,(y+n)%n,7,62)-1),f2=1-Math.abs(2*val((x+wx*.6+n)%n,y,19,64)-1);D[i]=(val(x,y,4,1)*.46+val(x,y,8,2)*.27+val(x,y,20,3)*.16+val(x,y,48,4)*.11)*255;D[i+1]=(cell(x,y,11,20)*.62+cell(x,y,27,30)*.38)*255;D[i+2]=(val(x,y,32,7)*.4+val(x,y,85,8)*.32+val(x,y,190,9)*.28)*255;D[i+3]=(1-Math.pow(f1,7)*.6-Math.pow(f2,9)*.4)*255}
 const t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t})();

/* ---- close up skin: real slopes, so light rolls over each scale. RG slope, B height, A tone of each scale ---- */
const slopeTex=(n,H,k,A)=>{const D=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,l=H[y*n+(x+n-1)%n],r=H[y*n+(x+1)%n],u=H[((y+n-1)%n)*n+x],d=H[((y+1)%n)*n+x];D[i*4]=clamp(127.5+(r-l)*k,0,255);D[i*4+1]=clamp(127.5+(d-u)*k,0,255);D[i*4+2]=H[i]*255;D[i*4+3]=A?A[i]*255:255}const t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t};
const SCALES=(()=>{const n=512,H=new Float32Array(n*n),A=new Float32Array(n*n),g=26,PX=new Float32Array(g*g*3);for(let j=0;j<g;j++)for(let i=0;i<g;i++){PX[(j*g+i)*3]=.14+.72*hash(i,j,31);PX[(j*g+i)*3+1]=.14+.72*hash(i,j,32);PX[(j*g+i)*3+2]=hash(i,j,33)}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*g,v=y/n*g,I=u|0,J=v|0;let a=9,b=9,id=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=(((J+q+g)%g)*g+(I+p+g)%g)*3,dx=I+p+PX[k]-u,dy=J+q+PX[k+1]-v,d=Math.sqrt(dx*dx+dy*dy);if(d<a){b=a;a=d;id=PX[k+2]}else if(d<b)b=d}const e=clamp((b-a)*2.4,0,1),s=e*e*(3-2*e);H[y*n+x]=s*(.62+.38*(1-Math.min(1,a*a*1.7)))*(.8+.2*id);A[y*n+x]=id}return slopeTex(n,H,430,A)})();
const FOLDS=(()=>{const n=512,H=new Float32Array(n*n),val=(x,y,F,G,s)=>{const u=x*F/n,v=y*G/n,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,p=a*a*(3-2*a),q=b*b*(3-2*b),h=(I,J)=>hash((I%F+F)%F,(J%G+G)%G,s);return lerp(lerp(h(i,j),h(i+1,j),p),lerp(h(i,j+1),h(i+1,j+1),p),q)};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const w=(val(x,y,5,5,41)-.5)*60+(val(x,y,13,13,42)-.5)*18,X=x+w,r=(F,G,s,k)=>{const q=1-Math.abs(2*val(X,y+w*.4,F,G,s)-1);return Math.pow(q,k)};H[y*n+x]=clamp(1-r(9,3,43,9)*.5-r(21,6,44,7)*.34-r(47,15,45,5)*.2,0,1)}return slopeTex(n,H,520)})();
