(() => { // Keep the original links as a fallback for readers without script.
 const box=document.createElement("dialog"),image=new Image(); // Share a single viewer between all four chapters.
 if(typeof box.showModal!=="function")return; // Preserve links on older devices.
 box.className="zoom66";document.body.append(box); // Use the browser’s native focus handling and Escape key.
 box.addEventListener("click",()=>box.close()); // A second click on the picture or its backdrop returns to the story.
 for(const link of document.querySelectorAll(".story a.capture")){ // Keep each photo independently focusable.
  link.setAttribute("aria-haspopup","dialog"); // Announce what activating the picture will do.
  link.addEventListener("click",event=>{ // Preserve a deliberate new-tab action.
   if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return; // Let the browser open a separate image.
   event.preventDefault();box.replaceChildren(image);image.src=link.href;image.alt=link.querySelector("img").alt; // Reuse the original image with its translated description.
   box.setAttribute("aria-label",image.alt);box.showModal(); // Focus returns to the original link on close.
  }); // End one chapter’s behavior.
 } // End the image links.
})(); // Keep local names out of the rest of the website.
