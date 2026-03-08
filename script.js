function generateSignal(){

let binary = document.getElementById("binaryInput").value;

let canvas = document.getElementById("signalChart");
let ctx = canvas.getContext("2d");

ctx.clearRect(0,0,canvas.width,canvas.height);

let x = 20;

for(let i=0;i<binary.length;i++){

if(binary[i] == "1")
ctx.fillRect(x,100,40,-60);

else
ctx.fillRect(x,100,40,-20);

x += 50;

}

}