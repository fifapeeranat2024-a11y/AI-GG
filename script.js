// By DISHUB

const API_KEY = "AIzaSyBiwMncnSGtXJ7urZXFWebD35z4SWopQuo";

async function sendMessage(){

const input = document.getElementById("userInput");
const chat = document.getElementById("chat-container");
const loading = document.getElementById("loading");

let message = input.value;

if(!message) return;

chat.innerHTML += `<div class="user">${message}</div>`;

input.value="";

loading.classList.remove("hidden");

const res = await fetch(

"https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key="+API_KEY,

{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

contents:[
{
parts:[
{text:message}
]
}
]

})

}

);

const data = await res.json();

loading.classList.add("hidden");

let ai = data.candidates[0].content.parts[0].text;

typeMessage(ai);

}

function typeMessage(text){

const chat = document.getElementById("chat-container");

let div = document.createElement("div");

div.className="ai";

chat.appendChild(div);

let i=0;

let speed=20;

function typing(){

if(i < text.length){

div.innerHTML += text.charAt(i);

i++;

setTimeout(typing,speed);

}

}

typing();

}