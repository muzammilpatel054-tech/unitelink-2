function sendMessage(){

let input =
document.getElementById("messageInput");

let text = input.value;

if(text.trim() === "") return;

let messages =
document.getElementById("messages");

let div =
document.createElement("div");

div.classList.add("message");
div.classList.add("sent");

div.innerText = text;

messages.appendChild(div);

input.value = "";

messages.scrollTop =
messages.scrollHeight;

}