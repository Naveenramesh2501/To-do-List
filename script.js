let tasks = [];

// 🔄 Load tasks from backend (MySQL)
function loadTasks(){

fetch("http://localhost:3000/tasks")
.then(res=>res.json())
.then(data=>{

tasks = data;

let list=document.getElementById("taskList");
list.innerHTML="";

let search=document.getElementById("search").value.toLowerCase();
let filter=document.getElementById("filter").value;

let filtered=tasks.filter(task=>{

if(!task.title.toLowerCase().includes(search)) return false;
if(filter!=="All" && task.status!==filter) return false;

return true;

});

if(filtered.length===0){
list.innerHTML='<div class="empty">No Tasks Found</div>';
}

filtered.sort((a,b)=>{
let order={High:1,Medium:2,Low:3};
return order[a.priority]-order[b.priority];
});

filtered.forEach(task=>{

let overdue="";

if(task.dueDate){
let today=new Date().toISOString().split("T")[0];
if(task.dueDate<today && task.status!=="Completed"){
overdue="overdue";
}
}

let li=document.createElement("li");

if(task.status==="Completed"){
li.classList.add("completed");
}

li.innerHTML=`

<div class="task-title">${task.title}</div>

<div class="task-info">${task.description}</div>

<div class="task-info ${overdue}">
Due: ${task.dueDate}
<span class="badge ${task.priority.toLowerCase()}">${task.priority}</span>
</div>

<div class="task-info">
Created: ${task.created}
</div>

<div class="actions">
<button class="complete" onclick="completeTask(${task.id})">✔</button>
<button class="delete" onclick="deleteTask(${task.id})">🗑</button>
</div>

`;

list.appendChild(li);

});

document.getElementById("total").innerText=tasks.length;
document.getElementById("completed").innerText=tasks.filter(t=>t.status==="Completed").length;

});
}

// ➕ ADD TASK (SEND TO MYSQL)
function addTask(){

let title=document.getElementById("title").value;
let description=document.getElementById("description").value;
let priority=document.getElementById("priority").value;
let dueDate=document.getElementById("dueDate").value;

if(title===""){
alert("Enter task title");
return;
}

let task={
id:Date.now(),
title,
description,
priority,
dueDate,
status:"Pending",
created:new Date().toLocaleString()
};

fetch("http://localhost:3000/tasks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(task)
})
.then(res=>res.text())
.then(()=>{
loadTasks(); // 🔄 refresh
});

}

// ❌ DELETE TASK
function deleteTask(id){

fetch(`http://localhost:3000/tasks/${id}`,{
method:"DELETE"
})
.then(()=>{
loadTasks();
});

}

// ✔ COMPLETE TASK
function completeTask(id){

fetch(`http://localhost:3000/tasks/${id}`,{
method:"PUT"
})
.then(()=>{
loadTasks();
});

}

// Initial load
loadTasks();
