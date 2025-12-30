let box = document.querySelector('#container')
let h2 = document.createElement('h2')
h2.textContent='Added with append child'
box.innerHTML=`<h1>hi</h1>`
box.appendChild(h2)