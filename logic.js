let stop=document.getElementById("stop");
let start=document.getElementById("start");
let restart=document.getElementById("restart");
let screen=document.getElementById("screen")
let second=0;
let minute=0;
let hour=0;
let logic=null;
start.addEventListener("click",first);
function first(){
    if(logic===null) {
        logic=setInterval(()=>{
            second++;
            if(second===60){
                second=0;
                minute++;
            }
                if(minute===60){
                    minute=0;
                    hour++;
                }
                 displaying();
        },1000)
    
}
}
stop.addEventListener('click',()=>{
    clearInterval(logic);
    logic=null;
    displaying();
})
restart.addEventListener('click',()=>{
    clearInterval(logic);
   second=0;
   minute=0;
    hour=0;
    displaying();
})

function displaying(){
    const h=hour<10? `0${hour}`:hour;
     const m=minute<10? `0${minute}`:minute;
      const s=second<10? "0"+second:second;
      screen.innerText=`${h}:${m}:${s}`;
}