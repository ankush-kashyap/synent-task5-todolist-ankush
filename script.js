const textinput = document.getElementById("textinput");
const listcontainer = document.getElementById("list-container");
const datecontainer = document.getElementById("dateinput");

textinput.addEventListener('keydown',function(e){
    if(e.key === 'Enter'){
        e.preventDefault();
        addTask();
    }
});

function addTask() {
    if (textinput.value === '') {
        alert("You must write something!");
    }
     else {
        let li = document.createElement("li");
        li.innerHTML = textinput.value;
        listcontainer.appendChild(li); 
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    textinput.value = ""; 
    savedata();
}
listcontainer.addEventListener("click",function(e){

    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        savedata();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        savedata();
    }
},false);

function savedata(){
    localStorage.setItem("data",listcontainer.innerHTML);
} 

function showdata(){
    listcontainer.innerHTML = localStorage.getItem("data");
}

function savedate(){
    localStorage.setItem("date",datecontainer.innerHTML);
}

function showdate(){
    datecontainer.innerHTML = localStorage.getItem("date");
}
showdata();
showdate();