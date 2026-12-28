// Local-only Visit Japan Web screenshot. Never send the image to a server,
// cache it in the service worker, or include it in guide exports.
const $=id=>document.getElementById(id);
const panel=$('entry-qr'), input=$('entry-qr-file'), image=$('entry-qr-image');
const status=$('entry-qr-status'), picker=$('entry-qr-import'), remove=$('entry-qr-remove');
let dbPromise, displayedURL=null, busy=false;
function database(){
  if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
    if(!window.indexedDB){reject(new Error('Device storage unavailable'));return}
    const req=indexedDB.open('japan2027-entry-qr',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('images');
    req.onsuccess=()=>resolve(req.result);
    req.onerror=()=>reject(req.error||new Error('Device storage unavailable'));
    req.onblocked=()=>reject(new Error('Device storage blocked'));
  }).catch(error=>{dbPromise=null;throw error});
  return dbPromise;
}
async function transact(mode,operation){
  const db=await database();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('images',mode), req=operation(tx.objectStore('images'));
    tx.oncomplete=()=>resolve(req.result);
    tx.onabort=tx.onerror=()=>reject(tx.error||req.error||new Error('Device storage failed'));
  });
}
const loadImage=()=>transact('readonly',s=>s.get('immigration-customs'));
const saveImage=blob=>transact('readwrite',s=>s.put(blob,'immigration-customs'));
const deleteImage=()=>transact('readwrite',s=>s.delete('immigration-customs'));
function verifyImage(blob){
  return new Promise((resolve,reject)=>{
    const probe=new Image(), url=URL.createObjectURL(blob);
    const finish=ok=>{URL.revokeObjectURL(url);ok?resolve():reject(new Error('Cannot display this image. Select a PNG or JPEG screenshot.'))};
    probe.onload=()=>finish(probe.naturalWidth>0&&probe.naturalHeight>0);
    probe.onerror=()=>finish(false);
    probe.src=url;
  });
}
function setBusy(v){busy=v;picker.disabled=v;remove.disabled=v}
function show(blob){
  if(displayedURL){URL.revokeObjectURL(displayedURL);displayedURL=null}
  image.removeAttribute('src');
  image.hidden=!blob;
  remove.hidden=!blob;
  picker.textContent=blob?'Replace QR Code':'Import QR Code';
  if(blob){
    displayedURL=URL.createObjectURL(blob);
    image.src=displayedURL;
    status.textContent='Saved on this device · available offline.';
  }else status.textContent='Import your Visit Japan Web screenshot from Photos.';
}
image.onerror=()=>{status.textContent='Could not display the saved screenshot. Replace it or use your original in Photos.'};
async function refresh(){
  if(busy)return;
  try{show(await loadImage())}
  catch{status.textContent='Device storage unavailable. Keep your original screenshot in Photos.'}
}
picker.onclick=()=>{if(!busy)input.click()};
input.onchange=async()=>{
  const f=input.files?.[0];input.value='';
  if(!f||busy)return;
  setBusy(true);
  try{
    if(f.type&&!f.type.startsWith('image/'))throw new Error('Select an image from Photos.');
    if(f.size>25*1024*1024)throw new Error('Image is too large. Select the original screenshot (under 25 MB).');
    await verifyImage(f);
    await saveImage(f);
    show(f);
  }catch(e){status.textContent=e?.message||'Could not save the screenshot.'}
  finally{setBusy(false)}
};
remove.onclick=async()=>{
  if(busy||!confirm('Remove the QR screenshot from this app? Your original photo will not be deleted.'))return;
  setBusy(true);
  try{await deleteImage();show(null)}
  catch{status.textContent='Could not remove the screenshot.'}
  finally{setBusy(false)}
};
panel.addEventListener('toggle',()=>{if(panel.open)refresh()});
// The image remains a byte-for-byte original blob, with no resizing or recoding.
// Copy Link avoids navigating the standalone iPhone web app to another site.
$('vjw-copy').onclick=async()=>{
  const address=$('vjw-copy-url'), fallback=$('vjw-copy-fallback'), feedback=$('vjw-copy-status');
  feedback.hidden=false;
  try{
    if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(address.value);
    fallback.hidden=true;
    feedback.textContent='Link copied. Paste it into Safari.';
  }catch{
    fallback.hidden=false;
    address.focus();address.select();
    feedback.textContent='Touch and hold the selected address to copy it into Safari.';
  }
};
