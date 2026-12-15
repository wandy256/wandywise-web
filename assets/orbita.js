/* La órbita comparte el reloj, las capturas y los puntos de clic del recorrido. */
class WiseOrbit {
  // Cada ventana enlaza una acción y su resultado. Solo se especifica
  // el punto de clic cuando el recorrido largo muestra otra interacción.
  static scenes = {
    all:[
      ['Kids','kids-portada','kids-doctora'],['Kids','kids-inicio','kids-nutricion'],
      ['GynCare','gyn-portada','gyn-centros'],['GynCare','gyn-embarazo','gyn-presion'],
      ['PneumoCare','pneumo-portada','pneumo-tablero'],['PneumoCare','pneumo-historial','pneumo-espirometria']
    ],
    kids:[
      ['Inicio','kids-portada','kids-doctora'],
      ['Neurología','kids-ver-neurologia','kids-diario_cefalea'],
      ['Gastroenterología','kids-diario_digestivo','kids-metodo-gastroenterologia'],
      ['Cardiología','kids-ver-cardiologia','kids-ecg'],
      ['Cirugía','kids-balance_quirurgico','kids-metodo-cirugia'],
      ['Neumología','kids-ver-calculos','kids-espiro']
    ],
    gyn:[
      ['Acceso','gyn-portada','gyn-centros'],
      ['Sedes','gyn-centros','gyn-embarazo'],
      ['Embarazo','gyn-embarazo','gyn-presion',[60.85,62.2]],
      ['Presión arterial','gyn-presion','gyn-visita'],
      ['Mediciones','gyn-visita','gyn-resumen',[51.94,48.9]],
      ['Recetario','gyn-receta','gyn-vertical']
    ],
    pneumo:[
      ['Acceso','pneumo-portada','pneumo-tablero'],
      ['Actividad','pneumo-tablero','pneumo-resumen'],
      ['Expediente','pneumo-resumen','pneumo-historial'],
      ['Espirometría','pneumo-historial','pneumo-espirometria'],
      ['Sueño','pneumo-sueno','pneumo-respuesta'],
      ['Marcha','pneumo-pm6m','pneumo-marcha']
    ],
    app:[
      ['Inicio','app-inicio','app-pacientes'],
      ['Pacientes','app-pacientes','app-citas'],
      ['Citas','app-citas','app-mas'],
      ['Más','app-mas','app-sala'],
      ['Sala de espera','app-sala','app-cobros'],
      ['Cobros','app-cobros','app-inicio']
    ]
  };
  static intro=1150;
  static step=3400;
  static duration(system){
    return this.intro+this.scenes[system].length*this.step+900;
  }

  constructor(el,frames,src,cursor){
    this.el=el;
    const system=el.dataset.system;
    this.phone=system==='app';
    this.duration=WiseOrbit.duration(system);
    const library=new Map(frames.map(frame=>[frame[0],frame]));
    el.append(document.getElementById('ww-monograma').content.cloneNode(true));
    this.mark=el.querySelector('.ww-mark');
    this.pointer=cursor.cloneNode(true);
    this.pointer.classList.add('ww-orbit-pointer');
    this.ripple=document.createElement('span');
    this.ripple.className='ww-ripple';
    el.append(this.pointer,this.ripple);

    this.windows=WiseOrbit.scenes[system].map(([label,first,next,click])=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='ww-window';
      button.dataset.scene=first;
      const action=library.get(first)[1].split(' · ').at(-1);
      button.setAttribute('aria-label','Ver '+label+' · '+action);
      const bar=document.createElement('span');
      bar.className='ww-window-bar';
      bar.textContent=label;
      button.append(bar);
      const shots=[first,next].map(key=>{
        const img=new Image();
        img.alt='';
        img.decoding='async';
        img.draggable=false;
        img.src=src(key);
        button.append(img);
        return {img,point:key===first && click?click:library.get(key)[2].target};
      });
      el.append(button);
      return {button,shots};
    });
    this.resize=new ResizeObserver(()=>this.measure());
    this.resize.observe(el);
    this.tick=()=>{
      this.draw();
      this.raf=requestAnimationFrame(this.tick);
    };
  }

  get time(){
    const elapsed=this.clock?.currentTime || 0;
    return this.loop?elapsed%this.duration:Math.min(elapsed,this.duration);
  }

  start(clock,time,play,loop){
    this.clock=clock;
    this.loop=loop;
    // Para la vista estática, presentar la órbita ya desplegada.
    clock.currentTime=time ?? (play?0:WiseOrbit.intro);
    this.measure();
  }

  measure(){
    this.w=this.el.clientWidth;
    this.h=Math.min(this.el.clientHeight,this.w*1.32);
    this.cy=(this.el.clientHeight-this.h)/2+this.h*(this.phone ? .444 : .457);
    this.base=this.phone?Math.min(this.w*.18,this.h*.12):Math.min(this.w*.277,this.h*.36);
    // Renderizar al tamaño de primer plano mantiene nítida la ventana al acercarse.
    this.el.style.setProperty('--window',this.base*1.6+'px');
    this.el.style.setProperty('--center',this.cy+'px');
    this.el.style.setProperty('--mark',Math.min(this.h*(this.phone ? .328 : .386),this.w*.37)+'px');
    this.el.style.setProperty('--mouse',Math.min(this.h*(this.phone ? .048 : .078),this.w*.081)+'px');
    this.draw();
  }

  run(on){
    if(on && !this.raf)this.raf=requestAnimationFrame(this.tick);
    if(!on && this.raf){
      cancelAnimationFrame(this.raf);
      this.raf=null;
    }
  }

  draw(){
    if(!this.w || !this.h || !this.clock)return;
    const {step,intro}=WiseOrbit;
    const {w,h,base,duration}=this;
    const time=this.time;
    const n=this.windows.length;
    const clamp=t=>Math.min(1,Math.max(0,t));
    const ease=t=>clamp(t)**2*(3-2*clamp(t));
    const mix=(a,b,t)=>a+(b-a)*t;
    const progress=(time-intro)/step;
    const index=Math.min(n-1,Math.max(0,Math.floor(progress)));
    const beat=clamp(progress-index);
    const open=ease(time/intro);
    const end=ease((time-intro-n*step)/(duration-intro-n*step));
    // Vista ligeramente elevada. Las ventanas siguen la misma elipse y
    // se inclinan hacia el centro, conservando la lectura de cada captura.
    const phase=index-.5+beat+.056*Math.sin(beat*2*Math.PI)-.9*(1-open)+.5*end;
    const rx=this.phone?Math.min(w*.375,h*.59):Math.min(w*.5-base*.57,h*.715);
    const ry=h*(this.phone ? .322 : .33);
    const cx=w/2, cy=this.cy;
    const close=this.loop?ease((time-intro-n*step)/820):0;
    let from=[cx,cy], to=from, result=from;
    this.windows.forEach((item,j)=>{
      const {button,shots}=item;
      const angle=(j-phase)*Math.PI*2/n;
      const side=Math.sin(angle),depth=Math.cos(angle);
      const spread=ease((time-j*45)/880)*(1-close);
      const lift=j===index?ease(beat/.31)*ease((1-beat)/.24):0;
      const scale=(.965+.155*depth+.48*lift)*(.22+.78*spread);
      const x=cx+rx*side*spread;
      const y=cy+ry*depth*spread;
      const turn=side*(1-lift);
      const clicked=progress-j>=.59 && progress-j<3.45;
      if(item.clicked!==clicked){
        button.classList.toggle('ww-result',clicked);
        item.clicked=clicked;
      }
      button.style.zIndex=String(Math.round(12+depth*10)-(spread<.73?11:0));
      button.style.opacity=String(spread*(.92+.08*depth));
      button.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) perspective('+
        4*base+'px) rotateZ('+(-6*turn)+'deg) rotateY('+(-17*turn)+'deg) scale('+(scale/1.6)+')';

      // El teléfono conserva la captura vertical completa. En escritorio
      // se descuenta la barra de título y se compensa object-fit: cover.
      const target=({img,point})=>{
        const ratio=img.naturalWidth/img.naturalHeight || 5/3;
        const width=base*scale;
        if(this.phone)return [x+(point[0]/100-.5)*width,y+(point[1]/100-.5)*width*860/410];
        return [
          x+(point[0]/100-.5)*width*Math.max(1,.6*ratio),
          y+(.05+(point[1]/100-.5)*Math.max(.6,1/ratio))*width
        ];
      };
      if(j===index){
        to=target(shots[0]);
        result=target(shots[1]);
      }else if(j===index-1) from=target(shots[1]);
    });

    // Una trayectoria continua enlaza el resultado anterior con el nuevo
    // control. El clic precede la segunda captura de la misma aplicación.
    const move=ease((beat-.045)/.39);
    const inspect=ease((beat-.595)/.31);
    const arc=4*move*(1-move);
    const exit=ease((time-intro-n*step)/600);
    const x=mix(mix(mix(from[0],to[0],move),result[0],inspect),cx,exit);
    const y=mix(mix(mix(from[1],to[1],move)-arc*.123*h,result[1],inspect),cy,exit);
    const press=1-ease(Math.abs(beat-.536)/.045);
    const size=(1-.31*press+.14*arc)*ease(progress*6)*(1-exit);
    this.pointer.style.opacity=String(clamp(size*2));
    this.pointer.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-10%,-10%) rotate('+
      arc*66+'deg) scale('+size+')';
    const flash=clamp((beat-.528)/.115);
    this.ripple.style.opacity=String(4*flash*(1-flash));
    this.ripple.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) scale('+flash+')';
    const pop=.73+.27*(ease(time/530)-close)+.065*Math.sin(Math.PI*ease((time-350)/430));
    this.mark.style.transform='translate(-50%,-50%) scale('+pop+')';
  }

  enter(stage,key){
    const origin=this.windows.find(item=>item.button.dataset.scene===key)?.button || this.mark;
    const a=origin.getBoundingClientRect(), b=stage.getBoundingClientRect();
    if(!a.width || !b.width)return;
    const dx=a.left+a.width/2-b.left-b.width/2;
    const dy=a.top+a.height/2-b.top-b.height/2;
    stage.animate([
      {transform:'translate('+dx+'px,'+dy+'px) scale('+a.width/b.width+')'},
      {transform:'none'}
    ],{duration:720,easing:'cubic-bezier(.18,.78,.2,1)'});
  }

  dispose(){
    this.run(false);
    this.resize.disconnect();
  }
}
