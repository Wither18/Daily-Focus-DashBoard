function UpdateClock(){
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = "AM";

    if(hours >= 12){
        ampm = "PM";
    }

    let time = hours  + ":" +  minutes + ":" + seconds + " " + ampm;

    document.getElementById("clock").innerHTML= time;
    
}
setInterval(UpdateClock,1000);

function calender(){
        let now = new Date();

        let days = ["Sunday" , "Monday" , "Tuesday" , "Wednesday" , "Thursday" , "Friday" , "Saturday"];
        let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
 


        let date  = now.getDate();
        let dayName = days[now.getDay()];
        let monthName = months[now.getMonth()];
       let year = now.getFullYear();

       let update = dayName + ", "  + date + " " + monthName + " " + year;

       document.getElementById("date").innerHTML = update;
}
calender();

function dark(){
    document.body.style.background ="#111827";
}
function ligth(){
    document.body.style.background ="#f3f4f6";
}
function blue(){
    document.body.style.background ="#1e3a8a";
}



let adbtn = document.getElementById("adbtn");

adbtn.addEventListener("click", function() {
    let taskInput = document.getElementById("taskInput");
    let li = document.createElement("li");
    
    
    li.innerHTML = `${taskInput.value} <button class="dbtn">Delete</button>`;
    
    document.getElementById("taskList").appendChild(li);

    let dbtn = li.querySelector(".dbtn");
    dbtn.addEventListener("click",function(){
        li.remove();
    });
    
    
    taskInput.value = "";
});

    const quotes = [
  "Focus on being productive instead of busy. — Tim Ferriss",
  "Action is the foundational key to all success. — Pablo Picasso",
  "Done is better than perfect. — Sheryl Sandberg",
  "The secret of getting ahead is getting started. — Mark Twain",
  "Discipline is choosing between what you want now and what you want most. — Abraham Lincoln",
  "It always seems impossible until it's done. — Nelson Mandela",
  "Don't count the days, make the days count. — Muhammad Ali",
  "Small daily improvements over time lead to stunning results. — Robin Sharma",
  "Believe you can and you're halfway there. — Theodore Roosevelt",
  "Your direction is more important than your speed. — Richard L. Evans"
];

let random = Math.floor(Math.random()*quotes.length);
document.getElementById("quote").innerHTML=quotes[random];
console.log(random);
