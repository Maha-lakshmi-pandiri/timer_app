var cTime=document.querySelector('#cTime');
var cDate=document.querySelector('#cDate');
var cDay=document.querySelector('#cDay');

cDate.innerHTML=""
cDay.innerHTML=""

setInterval(()=>{
let hrs,min,sec,status
let dateobj=new Date()
hrs=dateobj.getHours()
status=hrs<12?"AM":"PM"
hrs=hrs%12
min=dateobj.getMinutes()
sec=dateobj.getSeconds()
hrs=hrs<10?`0${hrs}`:hrs
min=min<10?`0${min}`:min
sec=sec<10?`0${sec}`:sec
cTime.innerHTML=`${hrs}:${min}:${sec} ${status}`

},1000)
let dateobj=new Date()
cDate.innerHTML=dateobj.toLocaleDateString()
const days={
    0:"sunday",1:"monday",2:"tuesday",3:"wednesday",4:"thursday",5:"friday",6:"saturday"
}
cDay.innerHTML=days[dateobj.getDay()]