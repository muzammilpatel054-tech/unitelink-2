function addEvent(){

let name =
document.getElementById("eventName").value;

let date =
document.getElementById("eventDate").value;

if(name==="" || date===""){
alert("Fill all fields");
return;
}

let div =
document.createElement("div");

div.classList.add("event");

div.innerHTML=
"<h3>"+name+"</h3><p>"+date+"</p>";

document.getElementById("eventList")
.appendChild(div);

}