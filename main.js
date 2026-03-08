const jokeEl = document.getElementById('joke');
const btnEl = document.getElementById('btn');
const box = document.getElementById('box')

const API_URL = ` https://v2.jokeapi.dev/joke/Any?type=single`;

async function getJoke() {
    const res = await fetch(API_URL);
    const data = await res.json();
    jokeEl.textContent = data.joke;
   
     // Glow effect
     box.classList.add("glow");

     setTimeout(() => {
         box.classList.remove("glow");
     }, 1000);
}
getJoke();

btnEl.addEventListener('click' , getJoke)


function copy(){
    navigator.clipboard.writeText(jokeEl.innerHTML);
    toastr.success("Now you can use it!!", "Copied to clipboard",{time:3000});
}