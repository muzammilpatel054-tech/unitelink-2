function uploadFile(){

let input =
document.getElementById("fileInput");

if(input.files.length===0){
alert("Select File");
return;
}

let li =
document.createElement("li");

li.innerText =
input.files[0].name;

document.getElementById("fileList")
.appendChild(li);

}