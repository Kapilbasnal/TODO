let btn = document.querySelector("button");
let input = document.getElementById("input");
let taskContainer = document.getElementById("task-container");

function addTask(){
    if(input.value === ""){
        alert("You must write something");
    } else{
        //Add Task
        let task = input.value;
        let li = document.createElement("li");
        li.innerText = task;
        taskContainer.append(li);
        console.log(li);

        //Delete Icon
        let span = document.createElement("span");
        span.innerText = "\u00d7";
        li.appendChild(span);
        saveData()
    }
    input.value = "";
}

taskContainer.addEventListener("click", (e)=> {
    if(e.target.tagName == "LI"){
        e.target.classList.toggle("active");
    } else if(e.target.tagName == "SPAN"){
        e.target.parentNode.remove();
    }
    saveData()
})

btn.addEventListener("click", addTask);

function saveData(){
    localStorage.setItem("data", taskContainer.innerHTML);
}

function showData(){
    taskContainer.innerHTML = localStorage.getItem("data");
}

showData();

//Get Current Date
// let newDate = new Date();
// let currDate = newDate.getDate();
// let currMonth = newDate.toLocaleString("default", {month: "long"});
// let currYear = newDate.getFullYear();
// let currDay = newDate.toLocaleString("en-US", {weekday: "long"});

// let finalDate = `${currDate} ${currMonth}, ${currYear} (${currDay})`;

// const date1 = new Date().toISOString().split("T")[0];
// console.log(date1);

const currDate = new Date();
const formattedDate = currDate.toLocaleDateString("en-CA", {
    day:"numeric",
    month:"long",
    year: "numeric"
})

let date = document.getElementById("date");
date.innerHTML = formattedDate;


let todaytask = JSON.stringify;



