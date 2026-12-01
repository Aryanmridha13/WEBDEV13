let h=document.querySelector('h1')
h.innerHTML="welcome"
h.style.color='red'
h.style.backgroundColor='yellow'
h.style.textTransform ='uppercase'
console.log(h);

h.addEventListener('click',()=>{
    console.log('hello');
    
})
