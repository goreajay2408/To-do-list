let list = document.getElementById("taskList")

function addTask(){

let input = document.getElementById("taskInput")

if(input.value === ""){
return
}

let li = document.createElement("li")

li.innerHTML = input.value + 
"<button onclick='deleteTask(this)'>X</button>"

list.appendChild(li)

saveData()

input.value = ""

}

function deleteTask(btn){

btn.parentElement.remove()

saveData()

}

function saveData(){

localStorage.setItem("tasks", list.innerHTML)

}

function showTask(){

list.innerHTML = localStorage.getItem("tasks")

}

showTask()
