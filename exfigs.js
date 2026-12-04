/* exfigs.js - drawn step figures for every exercise (original SVG, no external assets) */
var EXF=(function(){
var O='#ff8a3d', O2='#c96a2c', RED='#ef4444', BLUE='#7cb7ff', MUT='#8d97a8', GY=162;
var L={thigh:33,shin:32,torso:41,neck:6,head:10,uarm:19,farm:17,foot:11,heel:5};
function sn(a){return Math.sin(a*Math.PI/180)}
function cs(a){return Math.cos(a*Math.PI/180)}
function seg(p,a,l){return [p[0]+l*sn(a),p[1]+l*cs(a)]}
function ln(a,b,w,c,dash){w=(w||5)*1.18;return '<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+'" y2="'+b[1].toFixed(1)+'" stroke="'+(c||O)+'" stroke-width="'+(w||5)+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>'}
function dot(p,r,c){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(r||2.4)+'" fill="'+(c||RED)+'"/>'}

function geo(p){
 var hip=[p.x,0], ta=180-(p.torso||0);
 var sh=seg(hip,ta,L.torso);
 var hd=seg(sh,ta,L.neck+L.head*0.95);
 var legs=(p.legs||[[0,0]]).map(function(l){var k=seg(hip,l[0],L.thigh);var a=seg(k,l[1],L.shin);return {k:k,a:a,t:l[0],s:l[1]}});
 var arms=(p.arms||[[0,0]]).map(function(a){var e=seg(sh,a[0],L.uarm);var h=seg(e,a[1],L.farm);return {e:e,h:h}});
 return {hip:hip,sh:sh,hd:hd,legs:legs,arms:arms,ta:ta};
}

function body(g,p){
 var s='';
 // far limbs (behind)
 for(var i=g.legs.length-1;i>=1;i--){var l=g.legs[i];
   s+=ln(g.hip,l.k,4,O2)+ln(l.k,l.a,4,O2)+foot(l,p.feet?p.feet[i]:0,O2);
   s+=dot(l.k,2.2,O2)+dot(l.a,2,O2);}
 for(var j=g.arms.length-1;j>=1;j--){var a=g.arms[j];s+=ln(g.sh,a.e,3.5,O2)+ln(a.e,a.h,3.5,O2)}
 // torso + head
 s+=ln(g.hip,g.sh,5.5,O);
 var ppx=cs(g.ta), ppy=-sn(g.ta);
 s+=ln([g.sh[0]-9*ppx,g.sh[1]-9*ppy],[g.sh[0]+9*ppx,g.sh[1]+9*ppy],4,O);
 s+=ln([g.hip[0]-6*ppx,g.hip[1]-6*ppy],[g.hip[0]+6*ppx,g.hip[1]+6*ppy],4,O);
 s+='<circle cx="'+g.hd[0].toFixed(1)+'" cy="'+g.hd[1].toFixed(1)+'" r="'+L.head+'" fill="rgba(255,138,61,.16)" stroke="'+O+'" stroke-width="4"/>';
 s+=ln(g.sh,g.hd,3.5,O,3);
 // near limbs
 var l0=g.legs[0];
 s+=ln(g.hip,l0.k,5,O)+ln(l0.k,l0.a,5,O)+foot(l0,p.feet?p.feet[0]:0,O);
 s+=dot(l0.k,2.6,RED)+dot(l0.a,2.3,O)+dot(g.hip,2.8,O);
 var a0=g.arms[0];if(g.arms.length)s+=ln(g.sh,a0.e,4,O)+ln(a0.e,a0.h,4,O);
 return s;
}
function foot(l,f,c){
 var toe=[l.a[0]+L.foot*cs(f),l.a[1]+L.foot*sn(f)], heel=[l.a[0]-L.heel*cs(f),l.a[1]-L.heel*sn(f)];
 return ln(heel,toe,4,c||O);
}

function props(list,g){
 var s='',hx=g.hip[0],hy=g.hip[1];
 (list||[]).forEach(function(o){
  var t=o[0];
  if(t==='wall'){var x=hx+o[1];s+='<rect x="'+x+'" y="26" width="9" height="'+(GY-26)+'" fill="rgba(124,183,255,.16)" stroke="'+BLUE+'" stroke-width="2"/>';}
  else if(t==='chair'){var x=hx+o[1];s+='<rect x="'+x+'" y="118" width="34" height="6" rx="2" fill="rgba(124,183,255,.2)" stroke="'+BLUE+'" stroke-width="2"/>'+'<rect x="'+(x+32)+'" y="92" width="6" height="70" rx="2" fill="rgba(124,183,255,.2)" stroke="'+BLUE+'" stroke-width="2"/>'+'<line x1="'+(x+4)+'" y1="124" x2="'+(x+4)+'" y2="162" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+(x+30)+'" y1="124" x2="'+(x+30)+'" y2="162" stroke="'+BLUE+'" stroke-width="2"/>';}
  else if(t==='box'){var x=hx+o[1],h=o[2]||20;s+='<rect x="'+x+'" y="'+(GY-h)+'" width="46" height="'+h+'" fill="rgba(124,183,255,.16)" stroke="'+BLUE+'" stroke-width="2"/>';}
  else if(t==='cone'){var x=hx+o[1];s+='<polygon points="'+x+','+(GY-16)+' '+(x-7)+','+GY+' '+(x+7)+','+GY+'" fill="'+BLUE+'" opacity=".75"/>';}
  else if(t==='startline'){var x=hx+o[1];s+='<line x1="'+x+'" y1="'+(GY-26)+'" x2="'+x+'" y2="'+GY+'" stroke="'+MUT+'" stroke-width="2" stroke-dasharray="4"/>';}
  else if(t==='sled'){var x=hx+o[1];s+='<rect x="'+x+'" y="'+(GY-34)+'" width="34" height="28" rx="3" fill="rgba(124,183,255,.18)" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+(x+6)+'" y1="'+(GY-6)+'" x2="'+(x+6)+'" y2="'+(GY-2)+'" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+(x+28)+'" y1="'+(GY-6)+'" x2="'+(x+28)+'" y2="'+(GY-2)+'" stroke="'+BLUE+'" stroke-width="2"/>';}
  else if(t==='partner'){var x=hx+o[1];s+='<path d="M'+x+','+(GY-6)+' q6,-22 18,-24" fill="none" stroke="'+MUT+'" stroke-width="4" stroke-linecap="round"/><circle cx="'+(x+18)+'" cy="'+(GY-32)+'" r="6" fill="none" stroke="'+MUT+'" stroke-width="3"/>';}
  else if(t==='pad'){s+='<rect x="'+(hx+o[1])+'" y="'+(GY-7)+'" width="52" height="7" rx="3" fill="rgba(124,183,255,.22)" stroke="'+BLUE+'" stroke-width="1.5"/>';}
  else if(t==='ruler'){var x=hx+o[1],w=o[2]||54;s+='<line x1="'+x+'" y1="'+(GY+8)+'" x2="'+(x+w)+'" y2="'+(GY+8)+'" stroke="'+BLUE+'" stroke-width="2"/>';for(var k=0;k<=4;k++){s+='<line x1="'+(x+k*w/4)+'" y1="'+(GY+8)+'" x2="'+(x+k*w/4)+'" y2="'+(GY+2)+'" stroke="'+BLUE+'" stroke-width="2"/>'}}
  else if(t==='doc'){var x=hx+o[1],y=hy+o[2];s+='<rect x="'+x+'" y="'+y+'" width="30" height="38" rx="3" fill="rgba(124,183,255,.14)" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+(x+6)+'" y1="'+(y+10)+'" x2="'+(x+24)+'" y2="'+(y+10)+'" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+(x+6)+'" y1="'+(y+17)+'" x2="'+(x+24)+'" y2="'+(y+17)+'" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+(x+6)+'" y1="'+(y+24)+'" x2="'+(x+18)+'" y2="'+(y+24)+'" stroke="'+BLUE+'" stroke-width="2"/>';}
  else if(t==='metronome'){var x=hx+o[1],y=hy+o[2];s+='<polygon points="'+x+','+(y+34)+' '+(x-13)+','+(y+34)+' '+(x-3)+','+y+' '+(x+3)+','+y+' '+(x+13)+','+(y+34)+'" fill="rgba(124,183,255,.16)" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+x+'" y1="'+(y+30)+'" x2="'+(x+10)+'" y2="'+(y+4)+'" stroke="'+RED+'" stroke-width="2.5" stroke-linecap="round"/>';}
  else if(t==='clock'){var x=hx+o[1],y=hy+o[2];s+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="rgba(124,183,255,.14)" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y-7)+'" stroke="'+BLUE+'" stroke-width="2"/><line x1="'+x+'" y1="'+y+'" x2="'+(x+5)+'" y2="'+(y+2)+'" stroke="'+BLUE+'" stroke-width="2"/>';}
  else if(t==='num'){var x=hx+o[1],y=hy+o[2];s+='<text x="'+x+'" y="'+y+'" font-size="'+(o[4]||15)+'" font-family="monospace" text-anchor="middle" fill="'+(o[5]||RED)+'">'+o[3]+'</text>';}
  else if(t==='badge'){var x=hx+o[1],y=hy+o[2];s+='<circle cx="'+x+'" cy="'+y+'" r="11" fill="rgba(239,68,68,.16)" stroke="'+RED+'" stroke-width="2"/><text x="'+x+'" y="'+(y+5)+'" font-size="13" font-family="monospace" text-anchor="middle" fill="'+RED+'">'+o[3]+'</text>';}
  else if(t==='hlevel'){var y=hy+o[1];s+='<line x1="'+(hx-34)+'" y1="'+y+'" x2="'+(hx+34)+'" y2="'+y+'" stroke="'+RED+'" stroke-width="1.6" stroke-dasharray="5 4"/>';}
  else if(t==='vline'){var x=hx+o[1];s+='<line x1="'+x+'" y1="'+(hy+o[2])+'" x2="'+x+'" y2="'+(hy+o[3])+'" stroke="'+RED+'" stroke-width="1.6" stroke-dasharray="5 4"/>';}
  else if(t==='arr'){var x1=hx+o[1],y1=hy+o[2],x2=hx+o[3],y2=hy+o[4];s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+RED+'" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ah)"'+(o[5]?' stroke-dasharray="5 4"':'')+'/>';}
  else if(t==='arc'){var x=hx+o[1],y=hy+o[2],r=o[3]||26,a1=o[4]||-60,a2=o[5]||-160;var p1=[x+r*sn(a1),y+r*cs(a1)],p2=[x+r*sn(a2),y+r*cs(a2)];s+='<path d="M'+p1[0].toFixed(1)+','+p1[1].toFixed(1)+' A'+r+','+r+' 0 0 0 '+p2[0].toFixed(1)+','+p2[1].toFixed(1)+'" fill="none" stroke="'+RED+'" stroke-width="2.4" marker-end="url(#ah)"/>';}
  else if(t==='align'){var x=hx+o[1];s+='<line x1="'+x+'" y1="'+(hy+o[2])+'" x2="'+x+'" y2="'+(hy+o[3])+'" stroke="'+RED+'" stroke-width="1.5" stroke-dasharray="4 4"/>';}
 });
 return s;
}

function render(p){
 var g=geo(p),s='';
 // vertical fit
 var ys=[g.hd[1]-L.head,g.hip[1]];
 g.legs.forEach(function(l){ys.push(l.a[1])});g.arms.forEach(function(a){ys.push(a.h[1])});
 var maxY=Math.max.apply(null,ys), dy=(GY-(p.lift||0)-maxY);
 var tr='translate(0,'+dy.toFixed(1)+')';
 g.hip=[g.hip[0],g.hip[1]+dy];g.sh=[g.sh[0],g.sh[1]+dy];g.hd=[g.hd[0],g.hd[1]+dy];
 g.legs.forEach(function(l){l.k=[l.k[0],l.k[1]+dy];l.a=[l.a[0],l.a[1]+dy]});
 g.arms.forEach(function(a){a.e=[a.e[0],a.e[1]+dy];a.h=[a.h[0],a.h[1]+dy]});
 if(p.noground!==true)s+='<line x1="6" y1="'+GY+'" x2="194" y2="'+GY+'" stroke="'+MUT+'" stroke-width="1.6"/>';
 s+=props(p.props,g);
 s+='<g>'+body(g,p)+'</g>';
 s+=props(p.over,g);
 return '<svg viewBox="0 0 200 190" role="img" aria-label=""><defs><marker id="ah" markerWidth="7" markerHeight="7" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="'+RED+'"/></marker></defs>'+s+'</svg>';
}

/* ---------- pose data ---------- */
var P={};
P.e1=[
 {x:100,torso:2,legs:[[0,0],[3,3]],arms:[[18,10],[14,8]],props:[['wall',-34]]},
 {x:100,torso:2,legs:[[40,-70],[0,0]],arms:[[26,12],[20,10]],props:[['wall',-34]]},
 {x:100,torso:2,legs:[[40,-70],[0,0]],arms:[[26,12],[20,10]],props:[['wall',-34],['hlevel',0]],over:[['arr',16,-8,52,-8]]},
 {x:100,torso:2,legs:[[40,-70],[0,0]],arms:[[26,12],[20,10]],props:[['wall',-34],['clock',-58,-42],['num',-58,-72,'30',14]]}
];
P.e2=[
 {x:100,torso:2,legs:[[0,0],[30,-50]],arms:[[22,12],[18,10]]},
 {x:100,torso:8,legs:[[0,0],[52,-8]],arms:[[40,20],[34,16]],props:[['arr',26,22,74,56],['arr',26,22,-58,48,1],['arr',26,22,-52,0,1]]},
 {x:100,torso:4,legs:[[0,0],[20,-34]],arms:[[26,14],[22,10]],over:[['arr',-24,-6,-56,-6]]},
 {x:100,torso:4,legs:[[0,0],[12,-24]],arms:[[24,12],[20,10]],props:[['num',-56,-34,'5×3',14]]}
];
P.e3=[
 {x:100,torso:4,legs:[[4,2],[-4,-2]],arms:[[18,10],[16,8]]},
 {x:100,torso:26,legs:[[52,-24],[48,-22]],arms:[[62,30],[58,28]],props:[['arr',-32,12,-32,56],['num',-62,30,'3',15]]},
 {x:100,torso:22,legs:[[58,-26],[54,-24]],arms:[[60,28],[56,26]],props:[['align',26,-30,30],['align',34,-30,30]]},
 {x:100,torso:12,legs:[[24,-12],[20,-10]],arms:[[30,16],[26,12]],props:[['arr',-28,50,-28,6],['num',-60,30,'2',15]]},
 {x:100,torso:4,legs:[[4,2],[-4,-2]],arms:[[18,10],[16,8]],props:[['num',-58,-24,'8-10',14]]}
];
P.e4=[
 {x:76,torso:2,legs:[[0,0],[-8,-80]],arms:[[18,10],[14,8]],props:[['chair',58]]},
 {x:76,torso:20,legs:[[50,-20],[-6,-78]],arms:[[46,24],[24,12]],props:[['chair',58]]},
 {x:76,torso:24,legs:[[56,-22],[-6,-78]],arms:[[44,26],[26,14]],props:[['chair',58],['arr',-8,14,-8,-26]]},
 {x:76,torso:2,legs:[[0,0],[-8,-80]],arms:[[18,10],[14,8]],props:[['chair',58],['num',-58,-30,'5-8',14]]}
];
P.e5=[
 {x:100,torso:2,legs:[[0,0],[3,3]],arms:[[16,10],[12,8]],props:[['vline',6,-44,36]]},
 {x:100,torso:4,legs:[[88,24],[-2,0]],arms:[[54,28],[-26,-12]],props:[['num',-56,-28,'1',13]]},
 {x:100,torso:4,legs:[[34,-10],[-2,0]],arms:[[30,16],[-18,-8]],props:[['arr',-34,8,-34,38]]},
 {x:100,torso:4,legs:[[46,-6],[-4,0]],arms:[[34,18],[-18,-8]],props:[['arr',-58,-74,46,-74],['num',0,-88,'10',13]]}
];
P.e6=[
 {x:100,torso:6,legs:[[70,-8],[-56,14]],arms:[[70,40],[-56,-30]],props:[['clock',-62,-32],['num',-62,-62,'2',13]]},
 {x:100,torso:6,legs:[[74,-10],[-60,16]],arms:[[74,42],[-60,-32]],props:[['metronome',-66,-8],['num',-66,-64,'+5%',13]]},
 {x:100,torso:6,legs:[[68,-8],[-54,12]],arms:[[68,38],[-54,-28]],props:[['clock',-62,-32],['num',-62,-62,'5',13]]}
];
P.e7=[
 {x:100,torso:32,legs:[[44,-16],[-30,10]],arms:[[-40,-16],[54,28]],props:[['arr',-54,-76,48,-76]]},
 {x:100,torso:36,legs:[[54,-20],[-38,14]],arms:[[-46,-20],[60,30]],props:[['arr',-54,-76,48,-76],['num',0,-88,'10',13]]},
 {x:100,torso:34,legs:[[48,-18],[-34,12]],arms:[[-42,-18],[56,28]],props:[['vline',2,-70,6]]},
 {x:100,torso:10,legs:[[18,-6],[-14,4]],arms:[[24,12],[-20,-8]],props:[['arr',44,-76,-46,-76,1],['num',0,-88,'4-6',13]]}
];
P.e8=[
 {x:100,torso:8,legs:[[44,-12],[-32,6]],arms:[[50,26],[-36,-16]],props:[['arr',-54,-76,44,-76],['num',0,-88,'10',13]]},
 {x:100,torso:18,legs:[[46,-18],[-26,14]],arms:[[48,26],[-30,-10]],props:[['arr',-50,-14,38,-14,1],['num',-58,32,'2',13]]},
 {x:100,torso:14,legs:[[38,-16],[-20,12]],arms:[[34,18],[-24,-8]],props:[['clock',-56,-36],['num',-56,-66,'2',13]]},
 {x:100,torso:6,legs:[[16,-4],[-12,2]],arms:[[20,10],[-16,-6]],props:[['num',-56,-30,'5',14]]}
];
P.e9=[
 {x:100,torso:10,legs:[[10,4],[-8,-2]],arms:[[18,10],[14,8]],props:[['cone',-52],['cone',46]]},
 {x:100,torso:12,legs:[[42,-10],[-30,6]],arms:[[46,24],[-32,-14]],props:[['cone',46],['arr',-54,-76,36,-76]]},
 {x:100,torso:18,legs:[[34,-16],[-26,16]],arms:[[40,22],[-26,-12]],props:[['cone',42],['arr',-54,-76,6,-76],['arr',4,-58,44,-20]]},
 {x:100,torso:8,legs:[[16,-4],[-12,2]],arms:[[20,10],[-16,-6]],props:[['num',-56,-32,'5',14]]}
];
P.e10=[
 {x:100,torso:12,legs:[[34,-14],[-26,10]],arms:[[38,20],[-28,-12]]},
 {x:100,torso:12,legs:[[30,-10],[-20,6]],arms:[[34,18],[-24,-10]],props:[['arr',-58,-76,42,-76],['num',0,-88,'5',13]]},
 {x:100,torso:16,legs:[[38,-16],[-30,12]],arms:[[42,22],[-32,-14]],props:[['clock',-56,-36],['num',-56,-66,'2',13]]},
 {x:100,torso:12,legs:[[30,-10],[-20,6]],arms:[[34,18],[-24,-10]],props:[['arr',46,-76,-54,-76]]}
];
P.e11=[
 {x:100,torso:4,legs:[[6,2],[-6,-2]],arms:[[16,10],[16,10]]},
 {x:100,torso:24,legs:[[54,-22],[50,-20]],arms:[[-40,-24],[-36,-22]],props:[['arr',-32,10,-32,54]]},
 {x:100,torso:26,legs:[[58,-24],[54,-22]],arms:[[50,26],[46,24]],props:[['arr',-56,4,-56,-24]]},
 {x:100,torso:26,legs:[[56,-24],[52,-22]],arms:[[50,26],[46,24]],props:[['clock',-56,-46],['num',-56,-76,'2',13]]},
 {x:100,torso:22,legs:[[50,-22],[46,-20]],arms:[[44,22],[40,20]],props:[['num',-56,-40,'5',14]]}
];
P.e12=[
 {x:104,torso:2,legs:[[0,0],[3,3]],arms:[[18,10],[14,8]],lift:22,props:[['box',-24,22]]},
 {x:112,torso:8,legs:[[26,10],[-16,-6]],arms:[[36,20],[30,16]],lift:12,props:[['box',-58,22],['arr',-66,-40,18,-40,1]]},
 {x:112,torso:22,legs:[[48,-20],[44,-18]],arms:[[44,24],[40,22]]},
 {x:112,torso:20,legs:[[44,-18],[40,-16]],arms:[[40,22],[36,20]],props:[['clock',-56,-46],['num',-56,-76,'5',13]]}
];
P.e13=[
 {x:86,torso:4,legs:[[8,4],[-8,-2]],arms:[[18,10],[14,8]],props:[['startline',-16]]},
 {x:86,torso:16,legs:[[56,-18],[-40,10]],arms:[[-46,-20],[62,34]],lift:20,props:[['startline',-16],['arc',44,-24,40,-140,-20]]},
 {x:124,torso:24,legs:[[50,-22],[46,-20]],arms:[[44,24],[40,22]],props:[['startline',-54]]},
 {x:124,torso:20,legs:[[46,-20],[42,-18]],arms:[[40,22],[36,20]],props:[['num',-56,-44,'3-5',13],['clock',20,-48]]}
];
P.e14=[
 {x:84,torso:6,legs:[[26,-8],[-18,4]],arms:[[54,26],[50,24]],props:[['wall',44]]},
 {x:84,torso:8,legs:[[46,-4],[-16,4]],arms:[[58,30],[54,28]],props:[['wall',44],['arr',8,-18,40,-18]]},
 {x:84,torso:8,legs:[[46,-4],[-16,4]],arms:[[58,30],[54,28]],props:[['wall',44],['ruler',-8,40]]},
 {x:66,torso:8,legs:[[40,-6],[-14,4]],arms:[[52,26],[48,24]],props:[['wall',34],['ruler',-8,24]]},
 {x:140,torso:8,legs:[[52,-4],[-14,4]],arms:[[58,30],[54,28]],props:[['wall',26],['ruler',-8,40]]}
];
P.e15=[
 {x:118,torso:96,legs:[[-135,-17],[-130,-12]],arms:[[62,74],[58,70]]},
 {x:118,torso:120,legs:[[-108,6],[-104,10]],arms:[[62,74],[58,70]],props:[['arr',-36,8,-36,-26],['vline',-48,-8,-48,-32]]},
 {x:118,torso:120,legs:[[-108,6],[-104,10]],arms:[[62,74],[58,70]],props:[['clock',-60,-38],['num',-60,-68,'2',13]]},
 {x:118,torso:120,legs:[[-108,6],[-104,10]],arms:[[62,74],[58,70]],props:[['num',-60,-34,'10-12',12]]}
];
P.e16=[
 {x:96,torso:2,legs:[[2,-88],[-2,-86]],arms:[[34,18],[30,16]],props:[['pad',-28],['partner',28]]},
 {x:96,torso:46,legs:[[14,-84],[10,-82]],arms:[[72,38],[68,36]],props:[['pad',-28],['partner',32]]},
 {x:96,torso:82,legs:[[26,-80],[22,-78]],arms:[[20,10],[16,8]],props:[['pad',-28],['partner',36]]},
 {x:96,torso:2,legs:[[2,-88],[-2,-86]],arms:[[34,18],[30,16]],props:[['pad',-28],['partner',28],['num',-58,-48,'2×4',13]]}
];
P.e17=[
 {x:100,torso:2,legs:[[0,0],[3,3]],arms:[[16,10],[12,8]],props:[['doc',-62,-50]]},
 {x:100,torso:2,legs:[[0,0],[3,3]],arms:[[16,10],[12,8]],props:[['badge',-64,-58,'1'],['badge',-30,-58,'2'],['badge',4,-58,'3']]},
 {x:100,torso:16,legs:[[34,-14],[-24,8]],arms:[[36,20],[-22,-10]],props:[['align',24,-30,26]]},
 {x:100,torso:2,legs:[[0,0],[3,3]],arms:[[16,10],[12,8]],props:[['arr',-58,-76,46,-76],['num',-58,-92,'قبل',11]]}
];
P.e18=[
 {x:96,torso:48,legs:[[34,-8],[-26,16]],arms:[[76,40],[70,36]],props:[['sled',56]]},
 {x:96,torso:48,legs:[[30,-6],[-22,14]],arms:[[74,38],[68,34]],props:[['sled',56],['arr',-58,-76,40,-76],['num',0,-92,'10',13]]},
 {x:96,torso:48,legs:[[30,-6],[-22,14]],arms:[[74,38],[68,34]],props:[['sled',56],['vline',4,-64,58]]}
];

return {P:P,render:render};
})();
function stepFig(id,i){
 var arr=EXF.P[id]||[];var p=arr[Math.min(i,arr.length-1)];
 if(!p)return '';
 return '<figure class="sfig">'+EXF.render(p)+'</figure>';
}

/* verified demo videos: each was checked during the build (public oEmbed + player status OK in a real browser session + title matches the exercise) */
var EXVID={
 e1:{id:"QyPTPzhkxD8",t:"How to do the Single Leg Balance Test",ch:"Melbourne Sports Physiotherapy"},
 e2:{id:"qFVuS-P2FrI",t:"Y-Balance Test",ch:"Physiotutors"},
 e3:{id:"P-yaD24bUE8",t:"Bodyweight Squat Tutorial - Proper Form and Technique",ch:"Runna"},
 e4:{id:"0m9Xuq4q6W4",t:"Single Leg Box Squat",ch:"E3 Rehab Exercise Library"},
 e5:{id:"c8il_EjiBWQ",t:"Running Drill - A March and A Skip",ch:"Dr. Brian Abelson"},
 e6:{id:"6tTcyQiTPXE",t:"Improve Your Running Cadence: Instant Fix",ch:"Taren MōTTIV Method"},
 e7:{id:"3Clsd56tOEo",t:"Sprint Drills: Acceleration Drills 10m Shoulder Push Start",ch:"Trackwired"},
 e8:{id:"HdQBdA7ag6k",t:"2 Step Deceleration",ch:"N1 Motion"},
 e9:{id:"iMdKR3Q3QuA",t:"How To Introduce and Progress Cutting",ch:"Prehab"},
 e10:{id:"iBmvPEWt5og",t:"Agility Exercise for ACL: Lateral Shuffle",ch:"MedStar Health"},
 e11:{id:"09yR5a4u-6A",t:"How To Counter Movement Jump",ch:"Third Space London"},
 e12:{id:"7zqF5bHmRz0",t:"Drop Landing (Bilateral)",ch:"PS Physical Conditioning"},
 e13:{id:"AO57oC3Cw14",t:"Standing long jump technique",ch:"John Gray"},
 e14:{id:"kbzYML05Vac",t:"Knee to Wall Dorsiflexion Lunge Test for the Ankle",ch:"The Physio Channel"},
 e15:{id:"SKOMwg1JLrU",t:"How to do a Glute bridge",ch:"National Academy of Sports Medicine"},
 e16:{id:"_e9vFU9-tkc",t:"How to Set Up, Perform and Program Nordic Hamstring Curls",ch:"E3 Rehab"},
 e17:{id:"X5YyunLZzBc",t:"FIFA 11+ Injury Prevention Program",ch:"E3 Rehab"},
 e18:{id:"QaTrePoCT4g",t:"The ULTIMATE Sled Push Pull Tutorial",ch:"Squat University"}
};
for(var _vk in EXVID){EXVID[_vk].u="https://www.youtube.com/watch?v="+EXVID[_vk].id}
if(typeof EXERCISES!=="undefined"){EXERCISES.forEach(function(e){if(EXVID[e.id])e.video=EXVID[e.id]})}

/* ---------- in-app animation: the drawn figure moves through the movement ---------- */
var EXANIM={
 e1:{f:[[0,900],[1,1300],[0,900]]},
 e2:{f:[[0,700],[1,1300],[2,900],[0,600]]},
 e3:{f:[[0,600],[1,900],[2,900],[3,900],[4,600]]},
 e4:{f:[[0,700],[1,1100],[2,900],[0,700]]},
 e5:{f:[[0,600],[1,900],[2,700],[0,400]]},
 e6:{f:[[0,460],[1,460],[2,460]]},
 e7:{f:[[0,700],[1,900],[2,700],[0,500]]},
 e8:{f:[[0,600],[1,800],[2,900],[0,500]]},
 e9:{f:[[0,600],[1,800],[2,900],[0,500]]},
 e10:{f:[[0,600],[1,700],[2,700],[0,500]]},
 e11:{f:[[0,600],[1,700],[2,800],[3,700],[0,500]]},
 e12:{f:[[0,700],[1,800],[2,800],[0,500]]},
 e13:{f:[[0,600],[1,800],[2,800],[0,500]]},
 e14:{f:[[0,700],[1,1100],[0,700]]},
 e15:{f:[[0,900],[1,900],[2,1000],[0,900]]},
 e16:{f:[[0,800],[1,1000],[2,900],[0,800]]},
 e17:{f:[[0,1200],[2,1200]]},
 e18:{f:[[0,700],[1,700]]}
};
var EXSCENE=['wall','chair','box','cone','startline','sled','pad','partner','ruler','doc','metronome'];
function _lerp(a,b,t){return a+(b-a)*t}
function _mixPose(p,q,t){
 var o={x:_lerp(p.x,q.x,t),torso:_lerp(p.torso||0,q.torso||0,t),lift:_lerp(p.lift||0,q.lift||0,t)};
 o.legs=(p.legs||[]).map(function(l,i){var m=(q.legs||[])[i]||l;return [_lerp(l[0],m[0],t),_lerp(l[1],m[1],t)]});
 o.arms=(p.arms||[]).map(function(a,i){var m=(q.arms||[])[i]||a;return [_lerp(a[0],m[0],t),_lerp(a[1],m[1],t)]});
 o.feet=(p.feet||[]).map(function(f,i){var m=(q.feet||[])[i];return (m==null)?f:_lerp(f,m,t)});
 return o;
}
var EXAnim=(function(){
 var raf=null,el=null,id=null,playing=true,elapsed=0,last=0,prevDraw=-999;
 function scene(exId){
  var p=EXF.P[exId][EXANIM[exId].f[0][0]];
  return (p.props||[]).filter(function(x){return EXSCENE.indexOf(x[0])>=0});
 }
 function draw(){
  var spec=EXANIM[id],fr=spec.f, total=0;
  fr.forEach(function(x){total+=x[1]});
  var pos=elapsed%total,acc=0,i=0;
  while(i<fr.length&&acc+fr[i][1]<=pos){acc+=fr[i][1];i++}
  var cur=fr[i%fr.length], nxt=fr[(i+1)%fr.length];
  var t=Math.min(1,(pos-acc)/cur[1]);
  var e=t<0.5?2*t*t:1-2*(1-t)*(1-t);
  var p=_mixPose(EXF.P[id][cur[0]],EXF.P[id][nxt[0]],e);
  p.props=scene(id);
  el.innerHTML=EXF.render(p);
 }
 function tick(now){
  if(!el||!document.body.contains(el)){raf=null;return}
  if(!last)last=now;
  var dt=now-last;last=now;
  if(playing)elapsed+=dt;
  if(now-prevDraw>33){prevDraw=now;draw()}
  raf=requestAnimationFrame(tick);
 }
 return {
  start:function(cid,exId){
   if(!EXANIM[exId])return;
   el=document.getElementById(cid);id=exId;elapsed=0;last=0;prevDraw=-999;playing=true;
   if(raf)cancelAnimationFrame(raf);
   draw();raf=requestAnimationFrame(tick);
  },
  toggle:function(){playing=!playing;if(el)el.parentNode.classList.toggle('paused',!playing)},
  isPlaying:function(){return playing}
 };
})();
