'use strict';

// Scalable line drawings. All coordinates are local and independent of screen density.
window.PhysicsArt = (() => {
  const {sin,cos,PI,exp} = Math;
  const series = (n,draw) => Array.from({length:n},(_,i) => draw(i,i/(n-1))).join('');
  const path = (d,attrs='') => '<path d="' + d + '" ' + attrs + '/>';
  const curve = (fn,attrs='',n=70) => path('M'+series(n,(_,t) =>
    fn(t).map(x=>+x.toFixed(1)).join(',')+' '),attrs);
  const circle = (x,y,r,attrs='fill="currentColor"') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+attrs+'/>';
  const ellipse = (rx,ry,a) => '<ellipse rx="'+rx+'" ry="'+ry+'" transform="rotate('+a+')"/>';
  const svg = (w,h,body) => '<svg viewBox="0 0 '+w+' '+h+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
  const dash = 'stroke-dasharray="3 5"';
  const axes = path('M-220 0H211m-7 -3 7 3-7 3M0 117V-121m-3 7 3-7 3 7M-158 99 158-99', 'opacity=".55" stroke-width=".8" '+dash);
  function atom() {
    const sphere = '<g transform="rotate(24)" stroke-width=".7">'+circle(0,0,32,'fill="var(--sky)"')+
      series(10,(_,t)=>ellipse(32*t,32,0))+
      series(16,(_,t)=> {
        const y = (t-.5)*63;
        return '<ellipse cy="'+y+'" rx="'+Math.sqrt(1024-y*y)+'" ry="'+(2+3*sin(PI*t))+'"/>';
      })+'</g>';
    return svg(460,260,'<g transform="translate(225 130)">'+axes+
      circle(0,0,103,'stroke-dasharray="2 4" opacity=".6"')+
      circle(0,0,72,'opacity=".22"')+
      path('M-178 -79 160 71M-79 -115 79 115M-140 42V-72H87V91H-140Z','opacity=".35" '+dash)+
      '<g opacity=".58" stroke-width=".7">'+series(5,i=>ellipse(170-i*3,54-i*3,-17))+'</g>'+
      sphere+
      '<g stroke-width="1.3">'+ellipse(164,47,-17)+ellipse(121,46,46)+ellipse(114,43,-59)+'</g>'+
      circle(-140,19,6)+circle(88,78,5)+circle(63,-97,7)+circle(-63,-73,3)+circle(148,-61,3)+
      circle(-140,19,11,'opacity=".45"')+circle(63,-97,12,'opacity=".45"')+
      '<g font-size="16" font-style="italic" font-family="Georgia,serif" fill="currentColor" stroke="none"><text x="-120" y="-55">E = hν</text><text x="111" y="11">r</text><text x="-9" y="-106">z</text></g></g>');
  }
  function surface() {
    function project(u,v) {
      const z = 94*exp(-((u-.26)**2+(v+.16)**2)*4.3) - 44*exp(-((u+.53)**2+(v-.18)**2)*6);
      return [132*u+80*v, 22*u-47*v-z+21+12*sin(4*(u+v))];
    }
    const mesh = series(39,(_,t) => curve(s=>project(2*t-1,2*s-1))+curve(s=>project(2*s-1,2*t-1)));
    return svg(460,260,'<g transform="translate(230 130)">'+
      path('M-212 46 52 90 212-4V-71M52 90V7M-52-48V-109M-212 46V-29','opacity=".5" '+dash)+
      path('M-196 21 124 75m-8-5 8 5-9 2M-185 122 99-44m-9 1 9-1-5 7M-52 94V-114m-4 9 4-9 4 9','opacity=".85"')+
      '<g stroke-width=".75">'+mesh+'</g>'+circle(-52,45,3)+
      '<g stroke="none" fill="currentColor" font-size="17" font-family="Georgia,serif" font-style="italic"><text x="-44" y="-103">z</text><text x="130" y="83">x</text><text x="105" y="-44">y</text><text x="-164" y="-54">ψ (x, y)</text></g></g>');
  }
  const tile = {
    em: () => '<g transform="translate(92 46)">'+
      series(2,i=>'<g transform="scale(1 '+(i?-1:1)+')">'+series(7,(j,t)=>path('M-36 0 C'+(10-t*115)+' '+(-j*12)+' '+(-10+t*115)+' '+(-j*12)+' 36 0'))+
      path('M-36 0Q-64-29-104-30M36 0Q64-29 104-30M-36 0H-98M36 0H98')+'</g>')+
      circle(-36,0,9)+circle(36,0,9)+path('M-40 0h8m-4-4v8M32 0h8','stroke="white" stroke-width="1.6"')+'</g>',
    waves: () => series(11,(_,t)=>curve(u=>[184*u,46+31*sin(u*PI*3.6-1.4*t)*(1-.42*t)])),
    quantum: () => path('M0 46H184M92 6V85',dash)+series(6,(_,t)=>curve(u=>[184*u,46-36*exp(-16*(u-.5)**2)*cos(42*(u-.5)+t)]))+
      curve(u=>[184*u,46-36*exp(-16*(u-.5)**2)],dash),
    mechanics: () => path('M12 77H178M22 83V8M22 77 56 19l-1 10m1-10-8 5')+
      series(3,(_,t)=>curve(u=>[22+(95+t*58)*u,77-(241-91*t)*u*(1-u)],t===0?'':dash))+
      series(7,(_,t)=>circle(22+95*t,77-241*t*(1-t),3)),
    thermo: () => path('M12 78H172M22 84V8M19 13l3-5 3 5M167 75l5 3-5 3')+
      series(6,(_,t)=>curve(u=>[28+137*u,79-(70-39*t)/(1+3*u)]))+
      path('M34 17Q42 45 66 59M90 49Q107 63 146 69','stroke-width="2"'),
    solid: () => series(3,i=>series(4,j=>{
      const x=14+j*37+i*10, y=36+i*22-j*8;
      return path('M'+x+' '+y+(j<3?'l37-8m-37 8':'')+(i<2?'l10 22':''))+circle(x,y,4);
    })),
    math: () => path('M12 46H175M92 6V86')+series(9,(_,t)=>curve(u=>[15+155*u,46+32*sin(PI*(2+t*4)*u)])),
    geo: () => series(5,(_,t)=>curve(u=>[184*u,38+19*t+(4+29*exp(-36*(u-.45)**2))*sin(u*84+t)*cos(u*23)],'',160)),
    comp: () => series(2,i=>'<g transform="translate(92 47) scale('+(i?1:-1)+' 1)">'+
      series(12,(_,t)=>'<g transform="translate(33 0)">'+ellipse(19+23*t,8+17*t,-40)+'</g>')+'</g>'),
    fluids: () => series(9,(_,t)=>curve(x=>[184*x,46+70*(t-.5)*(1-.63*exp(-30*(x-.56)**2))]))+
      path('M48 42l5 4-5 4M112 42l5 4-5 4M153 42l5 4-5 4','stroke-width="2"'),
    astro: () => '<g transform="translate(92 46) rotate(-21)">'+circle(0,0,29,'')+
      series(7,i=>ellipse(48+i*5,9+i*2,0))+series(7,i=>ellipse(i*4,29,0))+circle(65,11,5)+'</g>'
  };
  return {hero:()=>atom()+surface(), tile:id=>svg(184,92,tile[id]())};
})();
