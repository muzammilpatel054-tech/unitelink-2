function signup(){

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

let role =
document.getElementById("role").value;

if(
name === "" ||
email === "" ||
password === "" ||
role === ""
){

alert("Please fill all fields");

return;

}

localStorage.setItem("name",name);
localStorage.setItem("email",email);
localStorage.setItem("role",role);

alert("Account Created Successfully");

window.location.href="login.html";

}