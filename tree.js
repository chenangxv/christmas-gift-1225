/* A rotating evergreen drawn in perspective. Coordinates are in tree heights. */
(() => {
'use strict';
const tau=2*Math.PI, {sin,cos,pow,abs,min,max,sqrt}=Math;
const clamp=u=>min(1,max(0,u));
const smooth=(a,b,t)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function halo(c,x,y,r,col,strength=1){
  let grad=c.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,col);grad.addColorStop(1,'transparent');
  c.globalAlpha=strength;c.fillStyle=grad;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=1;
}
function sprite(color,hot=false,star=false) {
  const a=canvas(96,96),g=a.getContext('2d');
  let v=g.createRadialGradient(48,48,0,48,48,48);
  v.addColorStop(0,hot?'#fffcdf':'#ffffff');v.addColorStop(.105,hot?'#fff9ca':color);
  v.addColorStop(.19,color);v.addColorStop(.27,color+'9a');v.addColorStop(.48,color+'36');v.addColorStop(1,color+'00');
  g.fillStyle=v;g.fillRect(0,0,96,96);
  if(star){
    g.fillStyle='#fffdeb';g.translate(48,48);
    for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(-1,-4,0,-46);g.quadraticCurveTo(1,-4,5,0);g.fill()}
  }
  return a;
}
function ornament(red) {
  const a=canvas(128,128),g=a.getContext('2d');
  halo(g,64,64,64,red?'#fa1727':'#ffae23',.65);
  const v=g.createRadialGradient(51,53,1,64,67,30);
  const cols=red?['#ffede1','#ff715b','#f31c27','#880622','#ff5641']:['#fffde1','#fff5ab','#ffbe36','#b55b10','#fff2a4'];
  cols.forEach((s,i)=>v.addColorStop([0,.16,.5,.84,1][i],s));
  g.fillStyle='#f7c366';g.fillRect(59,34,10,9);
  g.fillStyle=v;g.beginPath();g.arc(64,67,29,0,tau);g.fill();
  g.beginPath();g.arc(53,52,4.5,0,tau);g.fillStyle='#fffbd9';g.fill();
  g.beginPath();g.arc(69,67,21,.55,1.23);g.strokeStyle='#fff6ce9c';g.lineWidth=2;g.stroke();
  return a;
}
const glow=sprite('#ffae36',true), ice=sprite('#d6f6ff',true,true),spark=sprite('#ffb332',true,true), orb=[ornament(true),ornament(false)];
const pine=['#008366','#009175','#00c195','#28daa5','#7ff5ce','#bfffe9'].map(v=>sprite(v));
function drawSprite(c,s,x,y,size,opacity=1) {
  if(opacity<.012||size<.05)return;
  c.globalAlpha=min(1,opacity);c.drawImage(s,x-size/2,y-size/2,size,size);
}
function star(c,x,y,r,shine,t){
  c.save();c.translate(x,y);
  c.globalCompositeOperation='lighter';drawSprite(c,glow,0,0,r*(5.2+shine*1.8),.73);
  c.rotate(.045*sin(t*1.7)); c.globalCompositeOperation='source-over';
  const p=Array.from({length:10},(_,i)=>{const a=i*tau/10-.5*Math.PI,k=r*(i%2?.44:1);return [k*cos(a),k*sin(a)]});
  const colors=['#ffd055','#ffef9c','#ffb422','#fff7bf','#ffd267','#f5941c','#ffe17b','#ffbd38','#fff4a6','#fffbdd'];
  for(let i=0;i<10;i++){
    c.beginPath();c.moveTo(0,0);c.lineTo(...p[i]);c.lineTo(...p[(i+1)%10]);c.closePath();
    c.fillStyle=colors[i];c.strokeStyle=colors[i];c.lineWidth=.65;c.fill();c.stroke()
  }
  c.strokeStyle='#fff9d2';c.lineWidth=1.9;c.beginPath();p.forEach(pt=>c.lineTo(...pt));c.closePath();c.stroke();
  c.globalCompositeOperation='lighter';drawSprite(c,spark,0,0,r*3.4,.12+.18*shine);
  drawSprite(c,spark,-r*.14,-r*.55,r*.63,.74);c.restore();
}
class WinterTree{
  constructor(screen){
    this.canvas=screen; this.c=screen.getContext('2d',{alpha:false});
    this.leaves=[];this.bulbs=[];this.balls=[];this.snow=[];this.dust=[];this.glints=[];
    const rnd=random(251225);
    for(let tier=0;tier<15;tier++){
      const q=(tier+1)/15;
      const reach=.43*pow(q,.83);
      const arms=Math.round(9+q*15);
      for(let j=0;j<arms;j++){
        let angle=(j/arms)*tau+tier*2.4+rnd()*.17;
        const len=reach*(.85+.16*rnd()), drop=(.069+.035*q)*(.75+rnd()*.38), end=q+(rnd()-.5)*.025;
        const tips=Math.round(10+q*12);
        for(let f=0;f<tips;f++){
          const s=pow(rnd(),.59), radius=len*s, a=angle+(rnd()-.5)*(.39-.2*s)+.11*sin(s*3.14);
          const pos=end-drop*(1-s*s)+(rnd()-.5)*(.07-.018*s);
          const kind=Math.floor(clamp(s*.39+rnd()*.61)*5.97);
          this.leaves.push([radius,a,pos,kind,6+rnd()*13,rnd()*tau]);
        }
        if(rnd()>.14)this.bulbs.push([len*.98,angle,end,rnd()*tau,17+rnd()*22]);
      }
    }
    for(let i=0;i<92;i++){
      const q=.085+.912*pow((i+.5)/92,.68),a=i*2.4+.23*rnd();
      this.balls.push([.405*pow(q,.83),a,q,i%3===0?1:0,(.55+sqrt(q)*.54)*(37+27*rnd())]);
    }
    for(let i=0;i<180;i++)this.snow.push([rnd(),rnd(),rnd(),rnd()*tau]);
    for(let i=0;i<640;i++)this.dust.push([rnd(),rnd(),rnd(),rnd(),rnd()]);
    for(let i=0;i<120;i++)this.glints.push([rnd(),rnd(),rnd(),rnd()]);
  }
  resize(w,h,dpr,film=false){
    w=Math.round(w*dpr);h=Math.round(h*dpr);
    if(!w||!h)return;
    this.canvas.width=w;this.canvas.height=h;
    this.w=w;this.h=h;this.film=film;
    this.size=min(w*.955,h*(film?.505:.474));
    this.cy=h*(film?.478:.465)-this.size*.5;
    this.floor=this.cy+this.size*1.079;
    this.bg=canvas(w,h);
    const c=this.bg.getContext('2d'),rnd=random(2818);
    let v=c.createLinearGradient(0,0,0,h);
    v.addColorStop(0,'#020b23');v.addColorStop(.33,'#081c46');v.addColorStop(.66,'#153963');v.addColorStop(.83,'#0a2241');v.addColorStop(1,'#020d23');
    c.fillStyle=v;c.fillRect(0,0,w,h);
    c.globalCompositeOperation='lighter';
    halo(c,w*.5,this.floor*.84,min(w*.88,h*.61),'#03495e',.6);
    halo(c,w*.8,h*.35,h*.41,'#1d1749',.39);
    for(let i=0;i<Math.min(w*h/620,1600);i++){
      const x=w*rnd(),y=this.floor*rnd(),r=h*(.00022+.0012*rnd()**3);
      c.globalAlpha=.15+rnd()*.63;c.fillStyle=i%4?'#d3e7ff':'#ffe8ac';c.beginPath();c.arc(x,y,r,0,tau);c.fill();
    }
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    const horizon=this.floor-.085*this.size;
    for(let layer=0;layer<3;layer++){
      const col=['#153b5d','#0a2545','#051a37'][layer];
      for(let x=-.06*h;x<w+.07*h;){
        const u=abs(x/w-.5)*2, y=horizon+(layer-2)*.017*h+(rnd()-.5)*h*.009;
        const high=(.022+.15*pow(u,2.2))*(.34+.73*rnd())*(1+layer*.26)*h;
        c.fillStyle=col;
        c.beginPath();c.moveTo(x,y-high);
        for(let edge of [1,-1]){
          for(let k=0;k<12;k++){
            const q=edge===1?(k+1)/12:1-k/12;
            const len=high*(q*.21+.012)*(.68+.45*rnd());
            if(edge===1){c.lineTo(x+len*.50,y-(1-q+.095)*high);c.lineTo(x+len,y-(1-q)*high)}
            else{c.lineTo(x-len,y-(1-q)*high);c.lineTo(x-len*.5,y-(1-q+.095)*high)}
          }
          if(edge===1)c.lineTo(x,y);
        }
        c.closePath();c.fill();x+=high*(.06+.12*rnd());
      }
      c.fillRect(0,horizon+(layer-2)*.017*h-.008*h,w,h);
    }
    let water=c.createLinearGradient(0,horizon-.008*h,0,h);
    water.addColorStop(0,'#0f2d50');water.addColorStop(.14,'#0a2345');water.addColorStop(.6,'#041635');water.addColorStop(1,'#020c21');
    c.fillStyle=water;c.fillRect(0,horizon-.008*h,w,h);
    c.globalCompositeOperation='lighter';
    for(let i=0;i<1600;i++){
      const x=w*rnd(),y=horizon+pow(rnd(),2)*(h-horizon);
      c.fillStyle= i%12?'#184474':'#785c33';c.globalAlpha=.08*rnd();c.fillRect(x,y,.044*w*rnd(),.0014*h);
    }
    c.save();c.translate(w*.5,this.floor);c.scale(1,.12);halo(c,0,0,.75*this.size,'#108994',.75);c.restore();
    for(let i=0;i<140;i++){
      const x=w*rnd(),y=horizon-h*pow(rnd(),3)*.036-h*.003;
      drawSprite(c,i%5?glow:ice,x,y,(.004+.022*rnd()**3)*h,.24+.66*rnd());
    }
  }
  draw(t,angle=0,burst=99){
    const c=this.c,w=this.w,h=this.h,H=this.size,rand=this.dust;
    if(!H)return;
    c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.drawImage(this.bg,0,0);
    c.globalCompositeOperation='lighter';
    for(const [u,v,k,p] of this.glints){
      const a=pow(.5+.5*sin(t*(1.2+k)+p*112),4);
      drawSprite(c,p>.8?spark:ice,u*w,v*this.floor,h*(.005+.025*k**3)*(.7+.55*a),.09+.73*a)
    }
    const rot=angle+t*.33+.54*(1-Math.exp(-t*1.1)),progress=clamp(t/2.8);
    const flash=expulse(t-2.65)+expulse(burst);
    function expulse(s){return s<0?0:Math.exp(-s*2.4)}
    c.save();c.translate(w*.5,this.cy);c.scale(H/1000,H/1000);
    // Light on the frozen lake.
    for(let j=0;j<3;j++){
      const phase=(t*.24+j/3)%1; c.globalAlpha=.49*(1-phase);
      c.strokeStyle=j===1?'#f9ca79':'#76ffef';c.lineWidth=1.3+.8*(1-phase);
      c.beginPath();c.ellipse(0,1077,345+phase*267,31+phase*50,0,0,tau);c.stroke();
    }
    for(let j=0;j<370;j++){
      const [u,v,k,p,spin]=rand[j];
      const a=v*tau+t*(.18+.16*spin), r=320+u*250;
      drawSprite(c,j%3?glow:ice,r*cos(a),1076+sin(a)*r*.118+13*(p-.5),4+16*k*k,.33+.38*sin(t*2+p*34));
    }
    for(let j=0;j<280;j++){
      const [u,v,k,p,spin]=rand[j];
      const q=1-v, a=u*tau+rot, z=cos(a);
      c.fillStyle=j%8?'#41d7cb':'#ffbe47';c.globalAlpha=.22*pow(q,3)*(.6+.4*sin(2*t+k*15));
      c.fillRect(370*q*sin(a)+9*cos(t*2+p*28),1080+v*820+z*30,spin*26+3,1.3+k*2.2);
    }
    // A little density behind the pine needles keeps the lights legible.
    c.globalAlpha=1;c.globalCompositeOperation='source-over';
    for(let m=0;m<10;m++){
      const q=.12+m*.092,r=405*pow(q,.83),y=q*1000;
      c.beginPath();c.ellipse(0,y-20,r*.94,75+q*35,0,0,tau);
      const g=c.createRadialGradient(0,y,0,0,y,r);g.addColorStop(0,'#01232cf2');g.addColorStop(.68,'#02383eac');g.addColorStop(1,'#00404c00');c.fillStyle=g;c.fill();
    }
    c.globalCompositeOperation='lighter';
    const sweep=1-(t%7.6)/3.1;
    for(const [r,a,q,k,size,ph] of this.leaves){
      const theta=a+rot,z=cos(theta),f=r*z, light=smooth(-.06,.075,progress+q-1);
      const wind=(1-light)*70*(1-q);
      const x=(r*1000+wind)*sin(theta),y=1000*q+f*135+(1-light)*18*sin(ph+t*4);
      const twinkle=.79+.21*sin(2.9*t+ph);
      const band=clamp(1-abs(q-sweep)*14);
      drawSprite(c,pine[k],x,y,size*(.78+.22*z+.18*light+band*.42),(.52+.37*z)*twinkle*(.95+.08*light+band*.5));
    }
    // Spiral of amber bulbs, each with its own depth, lens glow and timing.
    for(let j=0;j<970;j++){
      const p=j/970;
      const lit=.7+.3*smooth(-.05,0,progress-p);
      const q=1-p*.988,r=450*pow(q,.84),a=rot+.7+p*tau*4.85,z=cos(a);
      const x=r*sin(a),y=1000*q+r*.145*z;
      const hot=clamp(1-abs(progress-p)*21)*(progress<1?1:0);
      const fade=lit*(.09+.89*smooth(-.35,.4,z)),scale=.8+.22*z;
      drawSprite(c,glow,x,y,(j%6===1?26:12)*scale+21*hot,fade*(.75+.23*sin(t*3+j)));
      if(j%14===1)drawSprite(c,spark,x,y,(31+sin(t*2+j)*17)*scale,fade*.88);
      if(j%2===0){
        const off=rand[j/2];
        drawSprite(c,glow,x+(off[0]-.5)*50,y+11+off[1]*38,6+12*off[2],fade*off[3]);
      }
    }
    for(const [r,a,q,ph,size] of this.bulbs){
      const z=cos(a+rot),x=1000*r*sin(a+rot),y=q*1000+135*r*z;
      const u=.5+.5*cos(t*2.4+ph*6),fade=(.17+.79*smooth(-.2,.72,z))*(.75+.25*smooth(-.12,.01,progress+q-1));
      drawSprite(c,ph>5.35?ice:glow,x,y,size*(.53+.87*u),fade*.96);
      if(u>.72)drawSprite(c,ph>5.35?ice:spark,x,y,size*(1.4+ph*.07),fade*(u-.72)*2.8);
    }
    c.globalCompositeOperation='source-over';
    for(const [r,a,q,kind,size] of this.balls){
      const z=cos(a+rot);
      if(z<-.12)continue;
      const x=1000*r*sin(a+rot),y=1000*q+135*r*z+8;
      drawSprite(c,orb[kind],x,y,size*(.88+.12*z),smooth(-.12,.25,z)*(.9+.1*smooth(-.1,.04,progress+q-1)));
    }
    c.globalCompositeOperation='lighter';
    if(progress<1){
      const q=1-progress*.988, r=450*pow(q,.84),a=rot+.7+progress*tau*4.85;
      drawSprite(c,spark,r*sin(a),1000*q+r*.145*cos(a),114,.96);
    }
    for(let i=0;i<230;i++){
      const [u,v,k,p,spin]=rand[360+i], q=(u+3-t*.051%1)%1;
      const a=v*tau+rot*.65;
      drawSprite(c,i%4?glow:ice,sin(a)*(460*pow(q,.83)+p*174),q*995+30*cos(a),6+19*k*k,.65*(.4+.55*sin(spin*34+t*1.7)));
    }
    // The topper illuminates as the last loop of the ribbon reaches it.
    const bright=.58+.42*smooth(2.41,2.82,t);
    c.globalAlpha=1;
    star(c,0,0,47+18*bright+3*sin(t*2.1)+flash*13,bright+.28*sin(t*3)+flash*1.3,t);
    for(const dt of [t-2.7,burst]){
      if(dt<0||dt>2.9)continue;
      for(let j=0;j<175;j++){
        const [u,v,k,p,spin]=rand[j], a=u*tau, r=dt*(420*v+80)/(1+.5*dt);
        const x=r*sin(a),y=r*cos(a)*.66+dt*dt*133;
        drawSprite(c,j%4?glow:spark,x,y,8+26*spin,clamp(1-dt/(1+k*1.9))*(.62+.38*sin(t*7+p*12)));
      }
    }
    c.restore();
    for(const [u,v,z,ph] of this.snow){
      const y=((v+t*(.025+.047*z))%1.04-.02)*h,x=u*w+sin(t*.69+ph)*.028*w;
      const size=(.00052+.00225*z*z)*h,fade=.19+.47*pow(z,2);
      if(z>.9)drawSprite(c,ice,x,y,size*5,fade*.55);
      else{c.fillStyle='#ebf8ff';c.globalAlpha=fade;c.beginPath();c.arc(x,y,size,0,tau);c.fill()}
    }
    c.globalAlpha=1;c.globalCompositeOperation='source-over'
  }
}
window.WinterTree=WinterTree;
})();
