window.addEventListener("load",inicio,true);
let kronoSeg=0;
let kronoMin=0;
let interval;

function inicio(){
    document.getElementById("hasitBtn").addEventListener("click", hasiKrono);
    document.getElementById("geldiBtn").addEventListener("click", geldiKrono);
    document.getElementById("resetBtn").addEventListener("click", resetKrono);
    document.getElementById("gordeBtn").addEventListener("click", gordeKrono);
    setInterval(erloju, 1000);
}

function erloju(){
    let date = new Date();
    let orduak = date .getHours();
    let minutuak = date .getMinutes();
    let segunduak = date .getSeconds();
    document.getElementById("erloju").innerHTML= orduak+":"+minutuak+":"+segunduak;
}

function hasiKrono(){
    interval = setInterval(krono, 1000);
}
function geldiKrono(){
    clearInterval(interval);
}
function resetKrono(){
    kronoSeg=0;
    kronoMin=0;
    document.getElementById("krono").innerHTML= kronoMin+":"+kronoSeg;
}
function gordeKrono(){
    document.getElementById("balioak").innerHTML+=kronoMin+":"+kronoSeg+"<br>"
}

function krono(){
    kronoSeg++;
    if(kronoSeg==60){
        kronoMin++
        kronoSeg=0;
    }
    if(kronoMin==60){
        kronoMin=0;
    }
    document.getElementById("krono").innerHTML= kronoMin+":"+kronoSeg;
}