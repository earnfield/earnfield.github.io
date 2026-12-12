document.querySelectorAll('[data-calc]').forEach(function(c){var a=c.querySelector('[data-a]'),b=c.querySelector('[data-b]'),p=c.querySelector('[data-c]'),o=c.querySelector('output');
function u(){var v=(+a.value||0)*(+b.value||0);if(p){v=v*((+p.value||0)/100)*4.33}o.textContent='$'+Math.round(v).toLocaleString()}c.addEventListener('input',u);u()});
var f=document.getElementById('fitform');if(f){f.addEventListener('submit',function(e){e.preventDefault();var n=document.getElementById('need'),s=+document.getElementById('stage').value,
t=n.options[n.selectedIndex].text,r=document.getElementById('result'),msg=s>=4?'Good timing. ':'No rush. ';
r.innerHTML='<p>'+msg+'Based on <em>"'+t+'"</em>, start here:</p><p><a class="btn" href="'+n.value+'.html">See the recommended tool</a></p>'})}