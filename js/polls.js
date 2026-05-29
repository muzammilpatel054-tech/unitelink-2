function createPoll(){

let question =
document.getElementById("question").value;

let poll =
document.createElement("div");

poll.classList.add("poll");

poll.innerHTML=
`
<h3>${question}</h3>

<button onclick="vote(this)">
Vote
</button>

<span>0 Votes</span>
`;

document.getElementById("pollArea")
.appendChild(poll);

}

function vote(btn){

let span =
btn.nextElementSibling;

let count =
parseInt(span.innerText);

count++;

span.innerText =
count + " Votes";

}