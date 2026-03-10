// CLOCK
function updateclock(){

const clock = document.querySelector(".clock");

const now = new Date();

const h = String(now.getHours()).padStart(2,'0');
const m = String(now.getMinutes()).padStart(2,'0');
const s = String(now.getSeconds()).padStart(2,'0');

clock.textContent = `${h}:${m}:${s}`;

}

updateclock();
setInterval(updateclock,1000);


// STOPWATCH

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

function updateDisplay(){

let h = String(hours).padStart(2,'0');
let m = String(minutes).padStart(2,'0');
let s = String(seconds).padStart(2,'0');

document.getElementById("display").textContent = `${h}:${m}:${s}`;

}

function start(){

if(timer !== null) return;

timer = setInterval(()=>{

seconds++;

if(seconds == 60){
seconds = 0;
minutes++;
}

if(minutes == 60){
minutes = 0;
hours++;
}

updateDisplay();

},1000)

}

function stop(){
clearInterval(timer);
timer = null;
}

function reset(){

clearInterval(timer);

seconds = 0;
minutes = 0;
hours = 0;

timer = null;

updateDisplay();

}
