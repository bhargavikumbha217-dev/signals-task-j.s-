let redElement=document.getElementById("red");
let yellowElement=document.getElementById("yellow");
let greenElement=document.getElementById("green");


function red(){
    redElement.style.backgroundColor="red";
    yellowElement.style.backgroundColor="";
    greenElement.style.backgroundColor="";


}

function yellow(){
    redElement.style.backgroundColor="";
    yellowElement.style.backgroundColor="yellow";
    greenElement.style.backgroundColor="";


}
function green(){
    redElement.style.backgroundColor="";
    yellowElement.style.backgroundColor="";
    greenElement.style.backgroundColor="green";
}

function reset(){
    redElement.style.backgroundColor="";
    yellowElement.style.backgroundColor="";
    greenElement.style.backgroundColor="";


}