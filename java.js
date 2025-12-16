const body=document.getElementsByTagName("body")[0];

function setcolor(name)
{
    body.style.background=name;
}
function randomcolor()
{
    const red=Math.round(Math.random()*255);
    const green=Math.round(Math.random()*255);
    const blue=Math.round(Math.random()*255);
    

    const color=`rgb(${red},${green},${blue})`;     
     body.style.background=color;
}   