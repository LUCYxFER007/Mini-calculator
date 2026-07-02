let date = document.getElementById("date");
let day= document.getElementById("day");
let month =document.getElementById("month");
let year= document.getElementById("year");
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];


function updateDate(){

let time= new Date();
let dayIndex= time.getDay();
let monthIndex=time.getMonth();
date.innerText=time.getDate();
year.innerText=time.getFullYear();
day.innerText=days[dayIndex];
month.innerText=months[monthIndex];

};
updateDate();

setInterval(updateDate,60000);
