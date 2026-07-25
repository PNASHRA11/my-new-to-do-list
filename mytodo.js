const input=document.querySelector(".input-box input");
const button=document.querySelector(".input-box button");
const todolist=document.querySelector(".todo-list");


// page load task show

window.onload=loadTasks;

// button click

button.addEventListener("click",addTask);

// enter click

input.addEventListener("keypress",function(event){
    if(event.key==="Enter"){
        addTask();
    }
});

// task add function

function addTask(){
    let task=input.value.trim();
    if (task===""){
        alert("Please enter a task.");
        return;

    }
    createTask(task,false);
    saveTasks();
    input.value="";
}

// Task function

function createTask(taskText,completed){
    const li=document.createElement("li")
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=completed;

    const span=document.createElement("span");
    span.innerText=taskText;

    if (completed){
        span.style.textDecoration="line-through";
        span.style.color="gray";
    }

    checkbox.addEventListener("change",function(){
        if(this.checked){
            span.style.textDecoration="line-through";
            span.style.color="gray";
}else{
    span.style.textDecoration="none";
    span.style.color="black";
}
saveTasks();
})
const deleteBtn=document.createElement("button");
deleteBtn.innerText="x";
deleteBtn.style.marginLeft="auto";
deleteBtn.style.border="none";
deleteBtn.style.background="transparent";
deleteBtn.style.cursor="pointer";
deleteBtn.style.fontSize="18px";

deleteBtn.addEventListener("click",function(){
    li.remove();
    saveTasks();
});
li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(deleteBtn);
todolist.appendChild(li);
}

// local storage save

function saveTasks(){
    let tasks=[];

    document.querySelectorAll(".todo-list li").forEach(function(li){
        tasks.push({
            text:li.querySelector("span").innerText,completed:
        li.querySelector("input").checked
        });
    });
    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// local storage load

function loadTasks() {
    let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
    tasks.forEach(function(task){
        createTask(task.text,task.completed);
    });
}