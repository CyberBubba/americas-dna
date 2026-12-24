{
  const $=s=>document.querySelector(s), cards=[...document.querySelectorAll('.card')];
  if(cards.length){
    const idx=JSON.parse($('#idx').textContent), q=$('#q'), month=$('#month'), count=$('#count');
    const cats=[...document.querySelectorAll('.cats button')]; let cat='';
    const run=()=>{
      const words=q.value.toLowerCase().replace(/'/g,'’').split(/\s+/).filter(Boolean); let n=0;
      for(const c of cards){
        const hit=(!cat||c.dataset.cat===cat)&&(!month.value||c.dataset.month===month.value)&&words.every(w=>idx[c.dataset.slug].includes(w));
        c.hidden=!hit; n+=hit;
      }
      count.textContent=!(cat||month.value||words.length)?'':n?n+(n===1?' post':' posts')+' found':'No posts match. Try another word or choose All posts.';
    };
    for(const b of cats) b.addEventListener('click',()=>{
      cat=b.dataset.cat; if(!cat){q.value='';month.value='';}
      cats.forEach(x=>x.setAttribute('aria-pressed',x===b)); run();
    });
    q.addEventListener('input',run); month.addEventListener('change',run);
  }
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Link copied'}catch{b.textContent=b.dataset.copy}
  }));
}
