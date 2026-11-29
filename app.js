const STORAGE_KEY = 'upnext.collection.v1';
const starterItems = [
  {id:'sample-ec10',name:'Ecoroad EC10',price:369.99,category:'Mobility',image:'https://eu.ecoroad.com/cdn/shop/files/EC10.png?v=1790671687&width=2000',url:'https://eu.ecoroad.com/nl/products/ec10-elektrische-scooter',description:'A considered ride. 750W power, up to 56 km range and dual suspension.',status:'wanted',saved:0,featured:true},
  {id:'sample-headphones',name:'Studio headphones',price:249,category:'Technology',image:'',url:'',description:'A quieter way to get lost in the details.',status:'saving',saved:85,featured:true},
  {id:'sample-watch',name:'Everyday timepiece',price:590,category:'Design',image:'',url:'',description:'Something considered, made to last.',status:'wanted',saved:0,featured:true}
];
let items = loadItems();
let currentFilter = 'all';
const $ = id => document.getElementById(id);
const money = value => new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR'}).format(Number(value)||0);
function loadItems(){try{const stored=localStorage.getItem(STORAGE_KEY);const list=stored?JSON.parse(stored):starterItems.map(x=>({...x}));return list.map(item=>item.id==='sample-ec10'&&!item.image?{...item,image:'https://eu.ecoroad.com/cdn/shop/files/EC10.png?v=1790671687&width=2000',url:'https://eu.ecoroad.com/nl/products/ec10-elektrische-scooter'}:item);}catch{return starterItems.map(x=>({...x}));}}
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}
function escapeHTML(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function statusLabel(status){return status==='saving'?'Saving':status==='owned'?'Owned':'On my list';}
function render(){
  const filtered=items.filter(item=>currentFilter==='all'||item.status===currentFilter);
  const sort=$('sortSelect').value;
  if(sort==='name')filtered.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort==='price-low')filtered.sort((a,b)=>a.price-b.price);
  if(sort==='price-high')filtered.sort((a,b)=>b.price-a.price);
  $('itemCount').textContent=String(filtered.length).padStart(2,'0');
  $('allCount').textContent=String(items.length).padStart(2,'0');
  $('emptyState').classList.toggle('hidden',filtered.length!==0);
  $('productList').innerHTML=filtered.map((item,index)=>{
    const progress=item.price>0?Math.min(100,Math.round((Number(item.saved||0)/Number(item.price))*100)):0;
    const image=item.image?`<img class="product-image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" loading="lazy" onerror="this.outerHTML='<div class=\'image-placeholder\'>${escapeHTML(item.category)}</div>'">`:`<div class="image-placeholder">${escapeHTML(item.category)}</div>`;
    return `<article class="product-card" style="animation-delay:${index*70}ms"><div class="product-image-wrap">${image}<span class="image-index">${String(index+1).padStart(2,'0')} / ${escapeHTML(item.category.toUpperCase())}</span></div><div class="product-info"><div class="product-meta"><span>THE NEXT ACQUISITION</span><span class="status-pill ${item.status}">${statusLabel(item.status)}</span></div><h3>${escapeHTML(item.name)}</h3><p class="product-description">${escapeHTML(item.description||'A future addition to your collection.')}</p><div class="product-bottom"><div><div class="price-label">TARGET PRICE</div><div class="product-price">${money(item.price)}</div>${item.status==='saving'?`<div class="progress-wrap"><div class="progress-label"><span>${money(item.saved||0)} saved</span><span>${progress}%</span></div><div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div></div>`:''}</div><div class="product-actions">${item.url?`<a class="product-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener">VIEW ITEM ↗</a>`:''}<button class="product-action" data-edit="${escapeHTML(item.id)}">Edit</button><button class="product-action delete" data-delete="${escapeHTML(item.id)}" aria-label="Delete ${escapeHTML(item.name)}">Remove</button></div></div></div></article>`;
  }).join('');
}
function openModal(item){$('productForm').reset();$('productId').value=item?.id||'';$('productName').value=item?.name||'';$('productPrice').value=item?.price??'';$('productCategory').value=item?.category||'Mobility';$('productImage').value=item?.image||'';$('productUrl').value=item?.url||'';$('productDescription').value=item?.description||'';$('productStatus').value=item?.status||'wanted';$('productSaved').value=item?.saved??0;$('modalTitle').innerHTML=(item?'Edit item':'Add an item')+'<span class="period">.</span>';$('saveButton').innerHTML=(item?'Save changes':'Save to collection')+' <span>↗</span>';$('modalBackdrop').classList.remove('hidden');document.body.style.overflow='hidden';setTimeout(()=>$('productName').focus(),80);}
function closeModal(){$('modalBackdrop').classList.add('hidden');document.body.style.overflow='';}
function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').classList.remove('show'),2300);}
['addTop','addMain','emptyAdd'].forEach(id=>$(id).addEventListener('click',()=>openModal()));
$('closeModal').addEventListener('click',closeModal);$('cancelModal').addEventListener('click',closeModal);
$('modalBackdrop').addEventListener('click',e=>{if(e.target===$('modalBackdrop'))closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
$('productForm').addEventListener('submit',e=>{e.preventDefault();const id=$('productId').value||`item-${Date.now()}`;const existing=items.find(x=>x.id===id);const price=Number($('productPrice').value);const saved=Math.max(0,Number($('productSaved').value)||0);const item={id,name:$('productName').value.trim(),price,category:$('productCategory').value,image:$('productImage').value.trim(),url:$('productUrl').value.trim(),description:$('productDescription').value.trim(),status:$('productStatus').value,saved:Math.min(saved,price),featured:existing?.featured||false};if(existing)items=items.map(x=>x.id===id?item:x);else items.unshift(item);persist();render();closeModal();toast(existing?'Changes saved':'Added to your collection');});
$('productList').addEventListener('click',e=>{const edit=e.target.closest('[data-edit]');const del=e.target.closest('[data-delete]');if(edit){const item=items.find(x=>x.id===edit.dataset.edit);if(item)openModal(item);}if(del){const item=items.find(x=>x.id===del.dataset.delete);if(item&&confirm(`Remove “${item.name}” from your collection?`)){items=items.filter(x=>x.id!==item.id);persist();render();toast('Item removed');}}});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{currentFilter=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b===button));render();}));
$('sortSelect').addEventListener('change',render);
render();


// Installable app experience (Chrome / Android; iOS uses Share → Add to Home Screen).
let deferredInstallPrompt = null;
const installButton = document.getElementById('installButton');
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});
installButton?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) {
    toast(isIOSDevice ? 'Tap Share, then choose “Add to Home Screen”.' : 'Open your browser menu and choose “Install app” or “Add to Home screen”.');
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});
window.addEventListener('appinstalled', () => {
  installButton.hidden = true;
  toast('UPNEXT is installed. Welcome in.');
});
const isIOSDevice = /iphone|ipad|ipod/i.test(navigator.userAgent);
if (isIOSDevice && installButton) installButton.hidden = false;
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
