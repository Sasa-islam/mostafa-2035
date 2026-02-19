function add(params) {
   let taskvlue= document.getElementById("tasks").value.trim();

    if (taskvlue==="") {
       alert("no valul")
       return;
 }

let li= document.createElement("li");

li.innerText=taskvlue;
 
document.getElementById("ul").appendChild(li);
document.getElementById("tasks").value=""

}