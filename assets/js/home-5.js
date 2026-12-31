(function(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var f=document.querySelector("#process .flow");if(f){f.classList.add("pc-wait");new IntersectionObserver(function(e,o){if(e[0].isIntersecting){f.classList.remove("pc-wait");o.disconnect()}},{threshold:.4}).observe(f)}
})()