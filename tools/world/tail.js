const nb=document.getElementById('nav');[...document.querySelectorAll('section.slide')].forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Slide '+(i+1));b.onclick=e=>{e.stopPropagation();Deck.go(i)};nb.appendChild(b)});
Deck.init({onChange(i){[...nb.children].forEach((b,k)=>{b.classList.toggle('cur',k===i);b.classList.toggle('done',k<i)})}});
