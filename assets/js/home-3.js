
  document.querySelectorAll('#contact [data-copy]').forEach(btn=>btn.addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(btn.dataset.copy);btn.textContent='Copied';}
    catch(e){btn.textContent='Failed';}
    setTimeout(()=>{btn.textContent='Copy'},1800);
  }));
  