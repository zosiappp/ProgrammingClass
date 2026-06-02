//p - paragraf
//padding - margines

//const textObj = document.querySelector("cont");

let idx = 0;

const typewriter = setInterval(() => {
    textObj.textContent += letters[idx];
    idx++;
    if(idx == letters.length) {
        clearInterval(typewriter);
    }
}, 25);