
(()=>{const $=i=>document.getElementById(i),grid=$('grid'),cards=[...grid.children];let max=9;
const draw=()=>{const t=$('q').value.trim().toLowerCase(),c=$('cat').value,s=$('sort').value,all=!t&&!c&&s==='new';
const r=cards.filter(e=>(!c||e.dataset.c===c)&&e.dataset.s.includes(t));
r.sort((a,b)=>s==='short'?a.dataset.m-b.dataset.m:s==='old'?a.dataset.d.localeCompare(b.dataset.d)||b.dataset.i-a.dataset.i:a.dataset.i-b.dataset.i);
const list=all?r.slice(1):r;cards.forEach(e=>e.hidden=true);r.forEach(e=>grid.append(e));list.slice(0,max).forEach(e=>e.hidden=false);
$('feat').hidden=!all;$('load').hidden=list.length<=max;$('none').hidden=r.length>0;$('count').textContent=r.length+(r.length===1?' article':' articles')};
const reset=()=>{max=9;draw()};$('q').oninput=reset;$('cat').onchange=reset;$('sort').onchange=reset;$('load').onclick=()=>{max+=9;draw()};
$('clear').onclick=()=>{$('q').value='';$('cat').value='';$('sort').value='new';reset();$('q').focus()};draw()})();
