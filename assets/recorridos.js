/* Recorridos del sitio. Todos los puntos de interés son porcentajes de la captura. */
(() => {
  const one = (root, selector) => root.querySelector(selector);
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector('.ww-menu');
  const nav = document.querySelector('.ww-nav');
  function menuState(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu?.addEventListener('click', () => menuState(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (menu && nav.classList.contains('open') && !menu.contains(e.target)) menuState(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav?.classList.contains('open')) {
      menuState(false);
      menu.focus();
    }
  });

  const names = {kids:'Wise Medical Kids',gyn:'Wise Medical GynCare',pneumo:'Wise Medical PneumoCare',app:'Wanyi Asist · Kids'};
  const pages = {kids:'wise-medical-kids',gyn:'wise-medical-gyncare',pneumo:'wise-medical-pneumocare',app:'wanyi-asist'};
  const selected = new URLSearchParams(location.search).get('sistema');
  const check = all(document,'#f-demo input[name=interes]').find(el=>el.value===names[selected]);
  if (check) check.checked = true;

  // Cintas luminosas del fondo. Se dibujan una vez y se desplazan con CSS.
  function waves(canvas) {
    const ctx=canvas.getContext('2d');
    if (!ctx) return;
    canvas.width=2050; canvas.height=1040;
    ctx.scale(2.05,2.08);
    for (let layer=0;layer<3;layer++) {
      for(let i=0;i<150;i++) {
        const t=i/150;
        const g=ctx.createLinearGradient(80,0,1000,0);
        const a=(1-t)**2;
        g.addColorStop(0,'transparent');
        g.addColorStop(.4,'rgba(47,139,255,'+a*.26+')');
        g.addColorStop(.75,'rgba(126,244,255,'+a*.6+')');
        g.addColorStop(1,'rgba(216,248,255,'+a*.9+')');
        ctx.strokeStyle=g;
        ctx.lineWidth=i===0?1.4:i%6===0?.55:.24;
        ctx.beginPath();
        if (layer===0) {
          ctx.moveTo(-50,465+t*65);
          ctx.bezierCurveTo(480,540-t*540,430,-22+t*620,1100,45-t*320);
        } else if(layer===1) {
          ctx.moveTo(-50,365+t*205);
          ctx.bezierCurveTo(400,695-t*400,650,20+t*590,1110,320-t*290);
        } else {
          ctx.moveTo(190,-160+t*120);
          ctx.bezierCurveTo(560,410-t*480,720,-240+t*620,1100,140+t*380);
        }
        ctx.stroke();
      }
    }
  }
  document.querySelectorAll('.ww-sky canvas').forEach(waves);

  // Guion de portada. Cada acción apunta al control de la captura sin recortar.
  // La cámara se describe con el centro (x, y) en % y el aumento.
  // Los dos últimos valores del destino son el ancho y alto del control.
  // Cuando solo hay una posición, el cursor recorre un resultado sin hacer clic.
  const film = [
    ['kids-portada','Personalizar la bienvenida', {
      ms:3100, from:[50,41,1], to:[78,26,1.28], target:[89.28,16,5.84,4.24]
    }],
    ['kids-doctora','Entrar al consultorio', {
      ms:2250, from:[78,26,1.28], to:[79,47,1.22], target:[86,57.3,20.57,6.24]
    }],
    ['kids-inicio','Abrir la consulta de Mateo', {
      ms:3050, from:[56,39,1], to:[78,55,1.56], target:[78.3,59.64,38.84,3.76], double:true
    }],
    ['kids-nutricion','Evolución del peso', {
      ms:3100, from:[28,51,1], to:[76,47,1.18], target:[86.2,36], via:[47,70]
    }],
    ['kids-neurologia','Neurología pediátrica', {
      ms:2800, from:[34,37,1], to:[15,77,1.56], target:[9.05,87.15,16.3,4.55], cut:true
    }],
    ['kids-diario_cefalea','Diario de cefaleas', {
      ms:2850, from:[15,77,1.56], to:[77,46,1.31], target:[83.4,49]
    }],
    ['gyn-portada','Iniciar sesión', {
      ms:2600, from:[47,47,1], to:[35,59,1.32], target:[35.55,70.2,19.6,7.2]
    }],
    ['gyn-centros','Elegir el centro médico', {
      ms:2400, from:[50,48,1], to:[50,47,1.28], target:[50,70,29.4,9.4]
    }],
    ['gyn-embarazo','Seguimiento del embarazo', {
      ms:3200, from:[36,33,1], to:[53,61,1.42], target:[60.85,62.2,8.85,4.6], via:[32,49.5]
    }],
    ['gyn-presion','Presión arterial por visita', {
      ms:2500, from:[53,61,1.42], to:[31,72,1.45], target:[29.76,86.02,7.91,7.61]
    }],
    ['gyn-visita','Comparar mediciones', {
      ms:2600, from:[31,72,1.45], to:[32,67,1.43], target:[29.8,64]
    }],
    ['pneumo-portada','Entrar al consultorio', {
      ms:2650, from:[53,44,1], to:[78,48,1.31], target:[78,51.6,28.8,6.25]
    }],
    ['pneumo-tablero','Abrir el expediente de Carlos', {
      ms:2700, from:[49,39,1], to:[78,35,1.47], target:[78.15,35.41,39.26,6.12]
    }],
    ['pneumo-resumen','Consultar la función pulmonar', {
      ms:2850, from:[39,40,1], to:[15,29,1.53], target:[7.28,20.94,12.62,4.22]
    }],
    ['pneumo-historial','Elegir una espirometría', {
      ms:2850, from:[15,29,1.53], to:[81,42,1.49], target:[80.95,37.74,33.85,6.72]
    }],
    ['pneumo-espirometria','Resultados de la prueba', {
      ms:2850, fromWidth:33.85, from:[81,42,1.49], to:[78,47,1.29], target:[87,57.4]
    }]
  ];

  // El rectángulo de la captura y el extremo del puntero comparten coordenadas.
  // El visor conserva toda la imagen. En móvil, la cámara acompaña cada acción.
  function filmMotion(tour, shot, image, start, swap) {
    const {stage, pic, pointer, motion, dialog} = tour;
    const w=tour.layer.clientWidth, h=tour.layer.clientHeight;
    const {ms,from,to,target,via,double}=shot;
    const click=target.length===4;
    const cap=(v,max)=>Math.max(0,Math.min(max,v));
    const mix=(a,b,t)=>a+(b-a)*t;
    const smooth=t=>t*t*(3-2*t);
    pic.style.setProperty('--shot-width',image.naturalWidth+'px');
    pic.style.setProperty('--shot-height',image.naturalHeight+'px');
    const camera=([x,y,factor],controlWidth=0)=>{
      const fitW=w/image.naturalWidth, fitH=h/image.naturalHeight;
      // En vertical, deja un margen incluso alrededor de las filas largas.
      const cover=Math.max(fitW,fitH);
      const limit=controlWidth?(w-28)/(image.naturalWidth*controlWidth/100):Infinity;
      const scale=dialog?Math.min(fitW,fitH):Math.max(cover,Math.min(cover*factor,limit));
      const width=scale*image.naturalWidth, height=scale*image.naturalHeight;
      return {
        x:dialog?(w-width)/2:-cap(width*x/100-w/2,width-w),
        y:dialog?(h-height)/2:-cap(height*y/100-h/2,height-h),
        width,height
      };
    };
    const a=camera(from,shot.fromWidth), b=camera(to,target[2]);
    const point=(box,[x,y])=>[box.x+box.width*x/100,box.y+box.height*y/100];
    const [endX,endY]=point(b,target);
    const [sx,sy]=start?[start[0]*w,start[1]*h]:[w*.14,h*.8];
    const dx=endX-sx, dy=endY-sy;
    const midBox={x:(a.x+b.x)/2,y:(a.y+b.y)/2,width:(a.width+b.width)/2,height:(a.height+b.height)/2};
    const [midX,midY]=via?point(midBox,via):[
      mix(sx,endX,.53)+dy*.16, mix(sy,endY,.45)-dx*.16
    ];
    // El puntero se inclina hacia su trayectoria y vuelve a su orientación
    // normal al aproximarse al control.
    const heading=Math.atan2(dy,dx)*180/Math.PI+134;
    const turn=(heading>180?heading-360:heading)*Math.min(1,Math.hypot(dx,dy)/150);
    const duration={duration:ms,fill:'both'};
    const path=[], views=[], trail=[];
    const arrive=click?ms-(double?680:510):ms-650;
    const press=ms-(double?410:220);
    const clicks=double?[press,ms-220]:[press];
    const flyIn=swap||!start;
    const zoomStart=flyIn?850:260;
    const cursorSize=pointer.offsetWidth;
    const times=new Set([0,ms,arrive]);
    // Curva cuadrática con una breve pausa antes del clic y rebote al soltar.
    for(let t=0;t<ms;t+=40)times.add(t);
    if(click)for(const t of clicks)for(const d of [-90,0,85,160])times.add(t+d);
    for(const time of [...times].sort((u,v)=>u-v)){
      const offset=time/ms;
      const t=smooth(cap((time-120)/(arrive-120),1));
      const v=smooth(cap((time-zoomStart)/(arrive-zoomStart),1));
      const arc=4*t*(1-t);
      const x=cap(mix(sx,endX,t)+arc*(midX-(sx+endX)/2),w);
      const y=cap(mix(sy,endY,t)+arc*(midY-(sy+endY)/2),h);
      const tx=mix(a.x,b.x,v), ty=mix(a.y,b.y,v);
      const scale=mix(a.width,b.width,v)/image.naturalWidth;
      views.push({offset,transform:'translate3d('+tx+'px,'+ty+'px,0) scale('+scale+')'});
      const angle=arc*turn*.88;
      const compression=click?Math.max(...clicks.map(c=>1-cap(Math.abs(time-c)/90,1))):0;
      const lift=flyIn?1.05*(1-smooth(cap(time/1050,1))):0;
      const size=1+lift+arc*.14-compression*.3;
      const px=x-cursorSize*.1, py=y-cursorSize*.1;
      const opacity=!start?cap(time/240,1):1;
      path.push({offset,opacity,transform:'translate3d('+px+'px,'+py+'px,0) rotate('+angle+'deg) scale('+size+')'});
      trail.push({offset,opacity:arc*.32,transform:'translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)'});
    }
    motion.push(pic.animate(views,duration),pointer.animate(path,duration));
    if(!dialog){
      for(let j=1;j<=6;j++){
        let glow=one(stage,'.trail-'+j);
        if(!glow){
          glow=document.createElement('span');
          glow.className='ww-trail trail-'+j;
          glow.setAttribute('aria-hidden','true');
          stage.append(glow);
        }
        motion.push(glow.animate(trail,{...duration,delay:j*34}));
      }
    }
    if(click){
      const focus=one(stage,'.ww-focus');
      const width=b.width*target[2]/100, height=b.height*target[3]/100;
      Object.assign(focus.style,{
        left:(endX-width/2)+'px',top:(endY-height/2)+'px',
        width:width+'px',height:height+'px'
      });
      motion.push(focus.animate([
        {opacity:0,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)',offset:.28},
        {opacity:1,backgroundColor:'#419cff38',offset:.8},{opacity:0}
      ],{duration:ms-arrive+80,delay:arrive-80,fill:'both'}));
      for(const time of clicks)motion.push(pointer.animate([
        {opacity:1,transform:'translate(-50%,-50%) scale(.18)'},
        {opacity:0,transform:'translate(-50%,-50%) scale(1.18)'}
      ],{duration:double?184:230,delay:time-16,pseudoElement:'::after'}));
    }
    if(!click && !dialog && !shot.hold){
      motion.push(tour.layer.animate([
        {transform:'none',opacity:1},
        {transform:'translateY(-3%) scale(.93)',opacity:.05}
      ],{delay:ms-400,duration:400,fill:'forwards',easing:'cubic-bezier(.52,0,.98,.72)'}));
    }
    if(swap || shot.cut || !start){
      motion.push(tour.layer.animate([
        {transform:'perspective(1400px) translate3d(0,5%,0) rotateX(6deg) scale(.85)',opacity:.14},
        {transform:'perspective(1400px) translate3d(0,0,0) rotateX(0deg) scale(1)',opacity:1}
      ],{duration:740,easing:curve}));
    }
    return [endX/w,endY/h];
  }


  // Las escenas comunes usan exactamente los mismos movimientos que la portada.
  // Cada capítulo comienza en una captura y se puede volver a reproducir desde allí.
  const library = new Map(film.map(frame=>[frame[0],frame]));
  const chapters = (...sections) => sections.flatMap((items,chapter)=>items.map(item=>{
    const [key,caption,shot]=typeof item==='string'?library.get(item):item;
    return [key,caption,shot,chapter];
  }));

  // En Kids las tarjetas abren la última evaluación guardada. Después, el
  // enlace «Cómo se calcula» abre el detalle del indicador en esa misma vista.
  function specialty(id,title,cardX,result,caption,linkY,detail) {
    const focus=[80,linkY-5,1.47];
    return [
      ['kids-ver-'+id,title,{
        ms:3050,from:[39,36,1],to:[cardX,50,1.6],target:[cardX,52.43,25.69,10.59],cut:true
      }],
      ['kids-'+result,caption,{
        ms:3400,from:[42,40,1.02],to:focus,target:[87.39,linkY,17.04,2.82],via:[56,43]
      }],
      ['kids-metodo-'+id,detail,{
        ms:2900,from:focus,to:[83,linkY,1.75],target:[85,linkY+6.2]
      }]
    ];
  }
  const specialties = [
    specialty('neurologia','Neurología · Diario de cefaleas',59.07,'diario_cefalea','Revisar los días registrados',60.69,'Días con cefalea'),
    specialty('gastroenterologia','Gastroenterología · Diario digestivo',59.07,'diario_digestivo','Revisar los síntomas del período',58.4,'Días con dolor abdominal'),
    specialty('cardiologia','Cardiología · Consultar el ECG',32.49,'ecg','Electrocardiograma y ritmo',62.99,'Intervalo QT corregido'),
    specialty('cirugia','Cirugía · Revisar el balance',59.07,'balance_quirurgico','Diuresis y balance de líquidos',63.24,'Balance del período'),
    [
      ['kids-ver-neumologia','Neumología · Abrir la prueba',{
        ms:2950,from:[40,34,1],to:[59,50,1.56],target:[59.07,52.43,25.69,10.59],cut:true
      }],
      ['kids-ver-calculos','Función pulmonar',{
        ms:3400,from:[52,41,1.03],to:[16,70,1.48],target:[9.04,76.47,16.3,6.82],via:[41,42]
      }],
      ['kids-espiro','Cálculos de la evaluación',{
        ms:3100,from:[16,70,1.48],to:[69,54,1.39],target:[66,55]
      }]
    ]
  ];
  const pediatrics = chapters(['kids-portada','kids-doctora'],['kids-inicio','kids-nutricion'],specialties.flat());
  const gyn = [
    ['gyn-portada'],['gyn-centros'],
    [['gyn-embarazo','Revisar el embarazo actual',{
      ms:2800,from:[46,40,1],to:[33,48,1.29],target:[34.2,49.6],via:[22,43],hold:true
    }]],
    [['gyn-resumen','Comparar las mediciones',{
      ms:2900,from:[34,54,1.2],to:[53,48,1.4],target:[60.85,39.28,8.85,4.6]
    }]],
    ['gyn-presion','gyn-visita'],
    [
      ['gyn-receta','Cambiar la orientación',{
        ms:2950,from:[52,34,1],to:[32,22,1.46],target:[28.56,14.08,8.68,4.25],cut:true
      }],
      ['gyn-vertical','Recetario vertical',{
        ms:3050,from:[32,22,1.46],to:[50,43,1.43],target:[51,44.5]
      }]
    ]
  ];
  const respiratory = [
    ['pneumo-portada'],['pneumo-tablero'],['pneumo-resumen'],
    ['pneumo-historial',
      ['pneumo-espirometria','Resultados de la prueba',{
        ms:3650,fromWidth:33.85,from:[81,42,1.49],to:[16,37,1.53],target:[7.28,29.83,12.62,4.22],via:[62,55]
      }]
    ],
    [
      ['pneumo-sueno','Cuestionario de sueño',{
        ms:3000,from:[16,37,1.53],to:[50,43,1.68],target:[55.05,38.38,2.21,3.33]
      }],
      ['pneumo-respuesta','Abrir la prueba de marcha',{
        ms:2550,from:[50,43,1.68],to:[16,37,1.53],target:[7.28,34.27,12.62,4.22]
      }]
    ],
    [
      ['pneumo-pm6m','Registrar la distancia',{
        ms:2450,from:[16,37,1.53],to:[30,42,1.49],target:[27.96,36.83,19.5,3.78]
      }],
      ['pneumo-marcha','Marcha de seis minutos',{
        ms:3000,from:[30,42,1.49],to:[73,36,1.45],target:[69,25.5]
      }]
    ]
  ];
  const app = chapters(
    [['app-inicio','Inicio de secretaría',{
      ms:2750,from:[50,50,1],to:[37,86,1.18],target:[30.49,95.58,16,5.1],cut:true
    }]],
    [['app-pacientes','Buscar pacientes',{
      ms:3050,from:[50,50,1],to:[50,86,1.13],via:[42,35],target:[50,95.58,16,5.1]
    }]],
    [['app-citas','Revisar la agenda',{
      ms:2900,from:[50,50,1],to:[80,86,1.13],via:[70,52],target:[89.02,95.58,16,5.1]
    }]],
    [
      ['app-mas','Abrir la sala de espera',{
        ms:2500,from:[50,50,1],to:[50,45,1],target:[50,43.66,92.2,9.19]
      }],
      ['app-sala','Llegadas y orden de atención',{
        ms:2900,from:[50,50,1],to:[61,47,1.22],target:[78,53]
      }]
    ]
  );
  const lists = {
    all:film, kids:pediatrics, special:chapters(...specialties), app,
    gyn:chapters(gyn.slice(0,2).flat(),gyn.slice(2,5).flat(),gyn[5]),
    pneumo:chapters(respiratory.slice(0,2).flat(),respiratory.slice(2,4).flat(),respiratory.slice(4).flat()),
    'gyn-list':chapters(...gyn),'pneumo-list':chapters(...respiratory)
  };

  const src = id => '/img/recorridos/'+id+'.webp';
  const group = item => item[0].split('-')[0];
  // La app de secretaría tiene un capítulo adicional en su propia página.
  // La demostración compacta de Kids conserva su secuencia de cinco vistas.
  const secretary=[
    ...app.slice(0,-1),
    ['app-sala','Llegadas y orden de atención',{
      ms:3000,from:[50,50,1],to:[68,88,1.15],target:[69.51,95.58,16,5.1],via:[78,53]
    },3],
    ['app-cobros','Gestión de cobros',{
      ms:3300,from:[50,50,1],to:[21,87,1.15],target:[10.98,95.58,16,5.1],via:[44,49]
    },4]
  ];
  const controllers = new Set();
  let viewer = null;
  const curve='cubic-bezier(.22,.78,.18,1)';
  class Tour {
    constructor(el,frames,start=0,auto=true,orbitTime) {
      this.el = el;
      this.frames = frames;
      this.dialog = el.matches('dialog');
      this.stage = one(el,'.ww-stage');
      this.layer = one(el,'.ww-layer');
      this.pointer = one(el,'.ww-pointer');
      this.pic = one(el,'.ww-picture');

      this.resize = new ResizeObserver(()=>this.fitFilm());
      this.resize.observe(this.stage);
      this.toggle = one(el,'[data-toggle]');
      this.tabs = all(el,'[data-product]');
      this.jumps = all(el,'[data-jump]');
      this.detail=one(el,'.ww-explain');
      this.heading=one(el,'.ww-topic');
      this.primary=el.id==='portada' || el.id==='secretaria';
      const orbit=one(el,'.ww-orbit');
      if(orbit && typeof WiseOrbit!=='undefined') {
        this.orbit=new WiseOrbit(orbit,frames,src,this.pointer);
        this.repeatOrbit=location.hash==='#orbita';
      }
      this.active = auto && !reduced.matches;
      this.visible = this.dialog;
      this.motion=[];
      this.i = start;
      this.show(start,true,orbitTime);
      el.addEventListener('click',e=>this.click(e));
      el.addEventListener('keydown',e=>{
        if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.ctrlKey || this.zoomed) return;
        e.preventDefault();
        this.go(this.i+(e.key==='ArrowRight'?1:-1));
      });
      const surface=this.orbit?el:this.stage;
      surface.addEventListener('touchstart',e=>{this.touch=e.touches.length===1?e.touches[0]:null},{passive:true});
      surface.addEventListener('touchend',e=>{
        if (!this.touch || this.zoomed) return;
        const dx=e.changedTouches[0].clientX-this.touch.clientX;
        if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-this.touch.clientY)*1.5) this.go(this.i+Math.sign(-dx));
      },{passive:true});
      controllers.add(this);
      if(!this.dialog){
        this.observer = new IntersectionObserver(([e])=>{
          this.visible=e.isIntersecting && e.intersectionRatio>=.12;
          this.sync();
        },{threshold:[0,.12]});
        this.observer.observe(this.stage);
      }
    }
    click(e) {
      const btn=e.target.closest('button');
      if(!btn) return;
      const a=btn.dataset;
      if('toggle' in a) {
        if(this.zoomed) this.zoom(false);
        this.active=!this.active;
        if(this.active && !this.shot && !reduced.matches)this.show(this.i,true);
        else this.sync();
      }
      if('prev' in a) this.go(this.i-1);
      if('next' in a) this.go(this.i+1);
      if('scene' in a) {
        this.active=!reduced.matches;
        this.show(this.frames.findIndex(f=>f[0]===a.scene),true);
      }
      if('product' in a) {
        this.repeatOrbit=a.product==='orbit';
        this.active=!reduced.matches;
        this.show(this.frames.findIndex(f=>group(f)===a.product));
      }
      if('jump' in a) {
        this.repeatOrbit=a.jump==='-1';
        const target=this.frames.findIndex(f=>f[3]===Number(a.jump));
        if(target!==-1){
          this.active=!reduced.matches;
          this.show(target,true);
        }
      }
      if('watch' in a || 'expand' in a) {
        if(this.dialog) this.zoom(!this.zoomed);
        else openViewer(this,'watch' in a);
      }
    }
    go(i){
      this.active=false;
      if(this.zoomed)this.zoom(false);
      this.show(i);
    }
    zoom(on){
      this.zoomed=on;
      this.active=false;
      this.sync();
      const area=one(this.el,'.viewer-area');
      area.classList.toggle('zoomed',on);
      area.scrollTop=0;area.scrollLeft=0;
      one(this.el,'.viewer-zoom').setAttribute('aria-pressed',String(on));
      this.stage.setAttribute('aria-label',on?'Ajustar a la pantalla':'Acercar imagen');
    }
    sync(){
      const running=this.active && this.visible && !document.hidden && (!viewer||this.dialog);
      this.toggle.classList.toggle('paused',!this.active);
      const label=this.active?'Pausar recorrido':'Reproducir recorrido';
      this.toggle.setAttribute('aria-label',label);
      this.toggle.title=label;
      if(this.jumps.length){
        one(this.el,'.ww-caption').setAttribute('aria-live',this.active?'off':'polite');
      }
      this.el.toggleAttribute('data-stopped',!running);
      this.orbit?.run(running && this.el.dataset.tone==='orbit');
      for(const animation of this.motion) {
        if(animation.playState==='finished')continue;
        if(running) animation.play(); else animation.pause();
      }
    }
    fitFilm(){
      if(!this.shot || this.shot.orbit || this.zoomed || this.dead || !this.motion.length || !this.layer.clientWidth)return;
      const {key,shot,image,start,swap}=this.shot;
      if(key!==this.frames[this.i][0])return;
      const time=this.motion[0].currentTime || 0;
      this.motion.splice(1).forEach(a=>a.cancel());
      this.stop=filmMotion(this,shot,image,start,swap);
      this.motion.slice(1).forEach(a=>{a.currentTime=time});
      this.sync();
    }
    show(index,initial=false,orbitTime){
      const frames=this.frames;
      const before=group(frames[this.i]);
      const i=this.i=(index+frames.length)%frames.length;
      const f=frames[i], [key,caption,shot,chapter]=f;
      const product=group(f);
      const request=this.request=Symbol();
      const duration=shot.ms;
      const overview=product==='orbit';
      const image=one(this.pic,'img');
      const url=overview?null:src(key);
      const update=(loaded=image)=>{
        if(this.request!==request || this.dead)return;
        this.el.dataset.tone=product;
        if(this.orbit){
          const selectedWindow=this.orbit.el.contains(document.activeElement);
          this.stage.inert=overview;
          this.orbit.el.inert=!overview;
          if(!overview && selectedWindow)this.stage.focus({preventScroll:true});
          if(this.dialog)one(this.el,'.viewer-zoom').disabled=overview;
          if(before==='orbit' && !overview && this.active && !reduced.matches){
            this.orbit.enter(this.stage,key);
          }
        }
        if(!overview){
          if(image.getAttribute('src')!==url)image.src=url;
          image.alt=names[product]+' · '+caption;
        }
        one(this.el,'.ww-caption').textContent=this.heading?caption.split(' · ').at(-1):caption;
        const productLink=this.tabs.length && one(this.el,'.ww-subtitle');
        if (productLink) {
          const title=one(productLink,'strong');
          if(title)title.firstChild.textContent=names[product]+' ';
          productLink.href='/'+pages[product]+'/';
          productLink.setAttribute('aria-label','Conocer '+names[product]+' · '+caption);
        }
        const count=one(this.el,'.ww-count');
        if(count)count.textContent=String(i+1).padStart(2,'0')+' / '+frames.length;
        if(this.dialog){
          one(this.el,'.viewer-title').textContent=names[product];
          one(this.el,'a').href='/'+pages[product]+'/';
        }
        this.jumps.forEach(btn=>{
          const on=Number(btn.dataset.jump)===chapter;
          btn.setAttribute('aria-pressed',String(on));
          if(on){
            if(this.detail)this.detail.textContent=btn.dataset.description;
            if(this.heading)this.heading.textContent=btn.dataset.title || btn.firstChild.textContent;
            const row=btn.parentElement;
            if(row.scrollWidth>row.clientWidth)row.scrollTo({
              left:btn.offsetLeft-(row.clientWidth-btn.clientWidth)/2,
              behavior:reduced.matches?'instant':'smooth'
            });
          }
        });
        this.tabs.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.product===product)));
        this.motion.forEach(a=>a.cancel());
        this.motion=[];
        const sameChapter=t=>this.jumps.length?t[3]===chapter:group(t)===product;
        const from=frames.findIndex(sameChapter);
        const size=frames.filter(sameChapter).length;
        const bar=one(this.el,'[aria-pressed=true] i');
        const productIndex=i-from;
        const iterations=overview && this.repeatOrbit?Infinity:1;
        const timer=bar?bar.animate(
          [{transform:'scaleX('+productIndex/size+')'},{transform:'scaleX('+(productIndex+1)/size+')'}],
          {duration,iterations,fill:'both',pseudoElement:'::before'}
        ):this.stage.animate([{},{}],{duration,iterations});
        this.motion.push(timer);
        timer.onfinish=()=>{if(!this.dead&&this.active&&this.i===i)this.show(i+1)};
        const play=this.active && !reduced.matches;
        this.stage.classList.toggle('is-playing',play && !overview);
        if(!overview)this.pic.style.setProperty('--still',shot.to[0]+'% '+shot.to[1]+'%');
        this.shot=null;
        if(overview){
          this.stop=null;
          this.shot={orbit:true};
          this.orbit.start(timer,orbitTime,play,this.repeatOrbit);
        }else if(play){
          const start=initial || before==='orbit'?null:this.stop;
          this.shot={key,shot,image:loaded,start,swap:before!==product || i===0};
          this.fitFilm();
        }else this.stop=null;
        this.sync();
        const next=frames[(i+1)%frames.length][0];
        if (next!=='orbit' && this.active && (this.visible || this.primary)) new Image().src=src(next);
      };
      if(overview || (image.getAttribute('src')===url && image.naturalWidth))update();
      else {
        // Conserva la última imagen y su encuadre hasta que esté lista la siguiente.
        this.motion.forEach(a=>{a.onfinish=null;if(a.playState!=='finished')a.pause()});
        const preload=new Image();
        preload.onload=()=>update(preload);
        preload.onerror=()=>{if(!this.dead&&this.request===request){this.active=false;this.sync();one(this.el,'.ww-caption').textContent='No se pudo cargar la imagen. Avanza a la siguiente pantalla.'}};
        preload.src=url;
      }
    }
    dispose(){
      this.dead=true;
      this.orbit?.dispose();
      this.resize?.disconnect();
      this.motion.forEach(a=>a.cancel());
      controllers.delete(this);
    }
  }

  function openViewer(origin,play){
    const dialog=document.createElement('dialog');
    dialog.className='ww-dialog';
    dialog.setAttribute('aria-label','Recorrido ampliado');
    const stage=origin.stage.cloneNode(true);
    all(stage,'.ww-trail').forEach(node=>node.remove());
    stage.removeAttribute('aria-haspopup');
    stage.setAttribute('aria-label','Acercar imagen');
    if(group(origin.frames.find(frame=>frame[0]!=='orbit'))==='app')stage.classList.add('portrait');
    dialog.innerHTML=`
      <div class="viewer-bar"><div><strong class="viewer-title"></strong><small>Demostración con datos ficticios</small></div>
        <button class="viewer-zoom" aria-label="Acercar o ajustar" data-expand aria-pressed="false"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg></button>
        <button class="viewer-close" aria-label="Cerrar" autofocus><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
      <div class="viewer-area"></div>
      <div class="viewer-bar"><div class="ww-live"><span class="ww-count"></span><span class="ww-caption"></span></div>
      ${one(origin.el,'.ww-controls').outerHTML}<a>Ver sistema ↗</a></div>`;
    one(dialog,'.viewer-area').append(stage);
    if(origin.orbit)one(dialog,'.viewer-area').append(origin.orbit.el.cloneNode(false));
    document.body.append(dialog);
    dialog.showModal();
    const orbitOpen=origin.el.dataset.tone==='orbit' && !play;
    viewer=new Tour(dialog,origin.frames,play && origin.orbit?1:play?0:origin.i,
      play || (orbitOpen && origin.active),orbitOpen?origin.orbit.time:undefined);
    controllers.forEach(t=>t.sync());
    one(dialog,'.viewer-close').onclick=()=>dialog.close();
    dialog.addEventListener('close',()=>{
      const index=viewer.i;
      const orbitTime=viewer.el.dataset.tone==='orbit'?viewer.orbit.time:undefined;
      if(orbitTime!==undefined)origin.active=viewer.active;
      viewer.dispose();
      viewer=null;
      dialog.remove();
      origin.show(index,true,orbitTime);
      controllers.forEach(t=>t.sync());
    },{once:true});
  }
  document.addEventListener('visibilitychange',()=>controllers.forEach(t=>t.sync()));
  reduced.addEventListener('change',()=>controllers.forEach(t=>{t.active=false;t.show(t.i,true)}));
  for(const section of all(document,'[data-tour]')){
    const key=section.dataset.tour;
    const orbit=one(section,'.ww-orbit');
    let frames=lists[key];
    if(orbit && typeof WiseOrbit!=='undefined'){
      names.orbit=names[key] || 'Sistemas médicos';
      pages.orbit=pages[key] || 'sistemas';
      const first=['orbit','Elige una ventana',{ms:WiseOrbit.duration(key)},-1];
      frames=[first,...(key==='app'?secretary:frames)];
    }
    const tour=new Tour(section,frames);
    if(tour.primary)one(document,'[data-play-film]')?.addEventListener('click',()=>openViewer(tour,true));
  }
})();
