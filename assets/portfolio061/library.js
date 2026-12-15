(()=>{ // Isolate library selectors from the original portfolio navigation script.
 const root=document.querySelector('.library61'),spanish=document.documentElement.lang.startsWith('es');if(!root)return; // Only the two headquarters pages include film controls.
 const t=(a,b)=>spanish?b:a; // Follow the current page language.
 const source=window.BRAZALETE_VIDEOS??{episodes:[],process:[]}; // Reuse public titles without requesting a third-party player.
 const episodeNames=['El muro de la gramática','Saber no es lo mismo que usar','Cómo tomó forma','Por qué la rueda tiene seis secciones']; // Match the existing development log.
 const episodeCopy=['Por qué la gramática del español puede frenar el aprendizaje y cómo nació esta herramienta.','¿Qué hace falta para usar lo aprendido al hablar?','Cómo un diagrama se convirtió en una pulsera que puedes girar.','Cada persona gramatical ocupa un lugar en la rueda.']; // Keep the sample descriptions aligned with the actual public catalog.
 const illustrations=['workspace','dark','before','after']; // Real development stills from the existing public design story.
 const entries={'The Conjugator':{log:source.episodes.map((v,i)=>({...v,title:spanish&&episodeNames[i]?episodeNames[i]:v.title.replace(/^Episode \d+ · /,''),note:spanish&&episodeCopy[i]?episodeCopy[i]:v.note,art:illustrations[i]??'workspace'})),design:source.process.map((v,i)=>({...v,title:spanish&&i===0?'Sesiones de diseño':v.title,note:spanish&&i===0?'Bocetos, pruebas y sesiones de trabajo.':v.note,art:'concept'})),marketing:[]},Witchful:{},'La Laguna':{},AeroLex:{}}; // Never invent a film or duration for an empty collection. // Keep the new public name and the original practice address.
 const projects=[...root.querySelectorAll('[data-project]')],types=[...root.querySelectorAll('[data-type]')],list=root.querySelector('#video-results'),story=root.querySelector('#library-story'),heading=root.querySelector('#active-project'); // Bind controls to the two sides of the shelf.
 let project=projects.find(b=>b.dataset.project==='The Conjugator')??projects[0],format=types.find(b=>b.dataset.type==='log')??types[0]; // Start with the one existing episode catalog. // Keep the new public name and the original practice address.
 const create=(tag,css,text)=>{const n=document.createElement(tag);if(css)n.className=css;if(text)n.textContent=text;return n}; // Treat titles and notes as ordinary text.
 function still(item){const img=create('img');img.src='/assets/stories/brazalete/'+item.art+'.webp';img.alt='';return img} // These are illustrative stills, not an invented video thumbnail or play button.
 function update(){ // Change only this shelf and keep the selected project and format visible.
  projects.forEach(b=>b.setAttribute('aria-pressed',String(project===b)));types.forEach(b=>b.setAttribute('aria-pressed',String(format===b))); // Announce the selected controls.
  const name=project.dataset.project,items=entries[name]?.[format.dataset.type]??[];heading.textContent=name;story.href=project.dataset.story; // Offer its actual design story alongside the clips.
  story.textContent=spanish?(name==='The Conjugator'?'Leer la historia en inglés →':'Leer la historia →'):'Read the story →'; // Indicate the one English-only story. // Keep the new public name and the original practice address.
  if(!items.length){const empty=create('div','empty61');empty.append(create('p','',t('No videos in this category yet.','Todavía no hay videos en esta categoría.')));list.replaceChildren(empty);return} // The design article stays available even without a clip.
  const strip=create('ol','strip61'),preview=create('article','still61'),frames=[];preview.id='film-preview';strip.setAttribute('aria-label',t('Choose a video preview','Elige la vista previa de un video')); // Use real buttons for touch and keyboard selection.
  function choose(index){ // The selected frame opens the published clip link or its honest development preview.
   const item=items[index],ready=typeof item.youtube==='string'&&/^[\w-]{11}$/.test(item.youtube),copy=create('div'); // A link requires a real YouTube identifier.
   frames.forEach((frame,i)=>frame.setAttribute('aria-pressed',String(i===index))); // Give each selection a visible inlay and a spoken state.
   copy.append(create('small','',ready?t('Available to watch','Disponible'):t('Preview – Video unreleased','Vista previa – Video por publicar')),create('h4','',item.title),create('p','',item.note)); // The preview comes from the actual episode description. // Keep the new public name and the original practice address.
   if(ready){const link=create('a','watch61',t('Watch on YouTube ↗','Ver en YouTube ↗'));link.href='https://www.youtube.com/watch?v='+item.youtube;copy.append(link)} // Third-party video access needs a separate deliberate click.
   preview.replaceChildren(still(item),copy); // Keep the still and copy synchronized.
  } // End the active preview.
  items.forEach((item,index)=>{ // The whole photographic frame is a single button.
   const row=create('li'),button=create('button'),number=String(index+1).padStart(2,'0');button.type='button';button.setAttribute('aria-controls',preview.id);button.setAttribute('aria-label',number+' – '+item.title);button.title=item.title; // A pointer and screen reader can identify every title before opening it. // Keep the new public name and the original practice address.
   button.append(still(item),create('span','',number));row.append(button);strip.append(row);frames.push(button); // Native scrolling keeps long strips reachable.
   button.addEventListener('click',()=>choose(index)); // Mouse, touch, Enter and Space work without sending a request.
   button.addEventListener('keydown',e=>{const target=({ArrowRight:index+1,ArrowLeft:index-1,Home:0,End:items.length-1})[e.key];if(target===undefined)return;e.preventDefault();const n=(target+items.length)%items.length;frames[n].focus();choose(n)}); // Arrow keys and both ends also advance the selected frame.
  }); // All frames appear in the same order as the series.
  list.replaceChildren(strip,preview);choose(0); // Select the first preview without contacting a video host.
 } // End the local catalog render.
 for(const b of projects)b.addEventListener('click',()=>{project=b;update()}); // Allow deliberate switching with mouse, touch or keyboard.
 for(const b of types)b.addEventListener('click',()=>{format=b;update()}); // Keep both control groups independent.
 update(); // Load the existing video entries on first render.
})(); // Header and carousel variables remain independent.
