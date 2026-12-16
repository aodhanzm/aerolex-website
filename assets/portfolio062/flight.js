(()=>{ // Adapt the original Archipelago’s airship, mooring and letter trail to the three public links.
 const stage=document.querySelector('main#main'),ports=[...stage.querySelectorAll('.atlas-island')];if(ports.length!==3)return; // No map means no cursor changes.
 const still=matchMedia('(prefers-reduced-motion:reduce), (forced-colors:active)'),fine=matchMedia('(any-hover:hover) and (any-pointer:fine)'); // Respect the current accessibility settings and actual input type.
 const part=name=>{const el=document.createElement('span');el.setAttribute('aria-hidden','true');el.className=name;stage.append(el);return el}; // Decorative items never participate in focus or clicks.
 const ship=part('flight62'),point=part('dot62'),wing=new Image();point.hidden=true;ship.hidden=true;wing.alt='';wing.src='/assets/brand/aerolex-airship-b.webp';ship.append(wing); // Reuse the public logo that already appears in the header.
 let active=false,scheduled=0,stamp=0,origin,width,face=1,heading=1,x,y,wantedX,wantedY,port=-1,lastSheet=0; // Store only the transient flight state and the latest pointer position.
 const letters=new Set(); // Limit the number of simultaneous paper scraps.
 const sound=document.getElementById('sound64'),es=document.documentElement.lang.startsWith('es'); // Audio is a choice on each visit.
 let context,air,motor,lastSound=0; // No audio context exists before the reader presses the switch.
 function hush(){if(context){const old=context;context=undefined;void old.close().catch(()=>{})}sound?.setAttribute('aria-pressed','false');if(sound)sound.textContent=es?'Sin sonido':'Sound off'} // Stop even a suspended context on tab hide.
 function softNoise(ctx,frequency,level){const source=ctx.createBufferSource(),data=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),samples=data.getChannelData(0); // Keep the entire optional sample on the device.
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;source.buffer=data;source.loop=true; // Generate air movement without a recording.
  const tone=ctx.createBiquadFilter();tone.type='lowpass';tone.frequency.value=frequency;const gain=ctx.createGain();gain.gain.value=level;source.connect(tone).connect(gain).connect(ctx.destination);source.start();return gain.gain // Keep the breeze below dialogue level.
 } // Finish the local sound layer.
 if(sound&&window.AudioContext)sound.addEventListener('click',async()=>{if(context){hush();return} // Require an explicit button press, including after returning to the site.
  try{const ctx=context=new AudioContext();await ctx.resume();if(context!==ctx)return;air=softNoise(ctx,490,.014);motor=softNoise(ctx,130,.001); // A light breeze and lower moving propeller texture.
   const pulse=ctx.createOscillator(),shape=ctx.createGain();pulse.frequency.value=10;shape.gain.value=.002;pulse.connect(shape).connect(motor);pulse.start(); // Keep a subtle moving pulse out of the initial entrance.
   sound.setAttribute('aria-pressed','true');sound.textContent=es?'Con sonido':'Sound on'; // Announce the actual playback state.
  }catch{hush()} // Leave navigation available even when playback is denied.
 });else if(sound)sound.hidden=true; // Hide unsupported controls.
 function coast(speed){if(!context||context.state!=='running')return;const t=context.currentTime;motor.cancelScheduledValues(t);motor.setTargetAtTime(.001+Math.min(.075,speed*.00011),t,.095);motor.setTargetAtTime(.001,t+.11,.13)} // Fade the propeller even after animation stops.
 function rustle(){if(!context||context.state!=='running'||performance.now()-lastSound<800)return;lastSound=performance.now();const t=context.currentTime;air.cancelScheduledValues(t);air.setTargetAtTime(.085,t,.012);air.setTargetAtTime(.014,t+.06,.045)} // One soft paper sound on an intentional inspection.
 for(const island of ports){island.addEventListener('focus',rustle);island.addEventListener('pointerenter',rustle)} // No chime as the pointer crosses each child of an island.
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});window.addEventListener('pagehide',hush); // Never follow the visitor to another page.
 function paper(now){ // Drop at most ten short notes per second, only when moving.
  if(now-lastSheet<100||letters.size>=12||!Element.prototype.animate)return;lastSheet=now; // Older browsers keep the flight without a trail.
  const sheet=part('paper62'),spin=30+Math.random()*65,drift=heading*(18+Math.random()*32),fall=35+Math.random()*28;letters.add(sheet); // Vary the paper’s spin, fall and breeze.
  const at=(u,turn)=>'translate3d('+(x-5-drift*u)+'px,'+(y+width*.1+fall*u*u)+'px,0) rotate('+turn+'deg)'; // Paper falls away from the little gondola beneath the envelope.
  const anim=sheet.animate([{transform:at(0,spin),opacity:.98},{transform:at(.5,spin*2)+' scaleY(.55)',opacity:.91},{transform:at(1,spin*3),opacity:0}],{duration:940,easing:'ease-out'}); // Each sheet flutters instead of following in lockstep.
  anim.onfinish=anim.oncancel=()=>{letters.delete(sheet);sheet.remove()}; // Remove the node completely at the end of the animation.
 } // No timer runs after the ship settles.
 function tick(now){ // Drive the same damped pursuit and turning behavior as the older airship.
  scheduled=0;if(!active)return;const dt=Math.min(.05,Math.max(.001,(now-stamp)/1000));stamp=now; // Stop long background intervals causing a sudden jump.
  const k=1-Math.exp(-dt*(port<0?5.2:4.2)),dx=(wantedX-x)*k,dy=(wantedY-y)*k; // Ease into a mooring and follow a moving pointer a little faster.
  x+=dx;y+=dy;face+=(heading-face)*(1-Math.exp(-dt*9)); // Turn toward the destination with a gentle change of heading.
  const distance=Math.hypot(wantedX-x,wantedY-y),near=distance<.28&&Math.abs(face-heading)<.015; // Stop requesting frames once the flight has ended.
  if(Math.hypot(dx,dy)/dt>85)paper(now); // Suppress a letter trail during idle bobbing or minor corrections.
  coast(Math.hypot(dx,dy)/dt); // Follow visible flight speed only while opted in.
  const tilt=Math.max(-10,Math.min(10,dy/dt*.019))*Math.sign(face||1),scale=port<0?1:.86; // Pitch the nose with the direction of travel.
  ship.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+tilt+'deg) scale('+(scale*face)+','+scale+')'; // Keep the pivot on the painted airship’s center.
  if(near){if(port>=0)ship.dataset.docked=String(port);return} // The CSS idle bob only starts once tied up.
  scheduled=requestAnimationFrame(tick); // One frame at a time, independent of how fast the mouse moves.
 } // No pointer events are synthesized.
 function aim(nx,ny,dir){ // Keep the airship in the visible area, even when the mouse is at an edge.
  heading=dir;wantedX=Math.max(width*.5,Math.min(origin.width-width*.5,nx));wantedY=Math.max(width*.19,Math.min(origin.height-width*.19,ny)); // Preserve the click point even at the edge.
  if(!Number.isFinite(x)){x=wantedX;y=wantedY;face=dir} // Start moored without flying across the page on load.
  delete ship.dataset.docked;if(!scheduled){stamp=performance.now();scheduled=requestAnimationFrame(tick)} // Never start multiple animation loops.
 } // End the target selection.
 function dock(i){ // Each airship approaches the open side of its island instead of covering the plaque or postcard.
  port=i;const r=ports[i].getBoundingClientRect(),[u,v,dir]=[[.84,.25,-1],[.22,.31,1],[.14,.24,1]][i]; // The smaller phone landmarks use the same local coordinates.
  aim(r.left-origin.left+u*r.width,r.top-origin.top+v*r.height,dir); // Tie up near the cottage, dome or palm trees.
 } // Keep real links responsible for navigation.
 function reset(){ // Restore the ordinary cursor whenever the user moves to other controls.
  point.hidden=true;stage.classList.remove('has-flight62');port=-1;delete ship.dataset.docked; // Keep the ship where the visitor left it, even over the menu.
 } // The menu and privacy links keep their own cursors.
 function arrange(){ // Only show the replacement pointer after its artwork has loaded correctly.
  active=!still.matches&&fine.matches&&wing.naturalWidth>0;ship.hidden=!active;point.hidden=true;stage.classList.remove('has-flight62'); // A coarse device gets the original single-tap map.
  if(!active){cancelAnimationFrame(scheduled);scheduled=0;x=y=undefined;for(const letter of letters)letter.remove();letters.clear();return} // Also stop motion if the system preference changes while flying.
  origin=stage.getBoundingClientRect();width=ship.offsetWidth;port=-1;aim(Number.isFinite(x)?x:origin.width*.36,Number.isFinite(y)?y:origin.height*.72,heading); // Begin over open water and preserve position on resize.
 } // All coordinates are local to the visible map.
 stage.addEventListener('pointermove',ev=>{ // Do not change any default pointer handling, clicks or swipe gestures.
  if(!active||ev.pointerType!=='mouse'||ev.target.closest('.atlas-privacy')){reset();return} // Never hide a touch pointer or intercept the cookie controls.
  const px=ev.clientX-origin.left,py=ev.clientY-origin.top;point.hidden=false;point.style.transform='translate3d('+px+'px,'+py+'px,0)';stage.classList.add('has-flight62'); // The dot follows the pointer directly and is never delayed by the motion.
  // Let the pointer fly across every island without magnetism. Keyboard focus can still dock the ship.
  port=-1;const dir=px<width? -1 :px>origin.width-width?1:Math.abs(ev.movementX)>1?Math.sign(ev.movementX):heading; // Reorient near the edges so the cabin stays in view.
  aim(px-dir*width*.51,py-width*.18,dir); // The dot sits just ahead of the ship’s nose.
 },{passive:true}); // Preserve ordinary mouse behavior.
 stage.addEventListener('pointerleave',reset);stage.addEventListener('pointercancel',reset);window.addEventListener('blur',reset); // Never strand a custom cursor on another page.
 stage.addEventListener('focusin',ev=>{const i=ports.indexOf(ev.target.closest('.atlas-island'));if(active&&i>=0&&ev.target.matches(':focus-visible')){reset();dock(i)}}); // Tab navigation gets the same docking behavior without any custom keyboard shortcuts.
 window.addEventListener('keydown',ev=>{if(ev.key==='Tab')reset()});window.addEventListener('pageshow',arrange); // Start cleanly when navigating back to the map.
 if('ResizeObserver'in window)new ResizeObserver(arrange).observe(stage);else window.addEventListener('resize',arrange); // Keep the landing locations aligned with the responsive map.
 wing.addEventListener('load',arrange);still.addEventListener('change',arrange);fine.addEventListener('change',arrange);arrange(); // Start only once the real artwork and input capabilities are known.
})(); // Keep this effect isolated from account and project scripts.
