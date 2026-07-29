const texts = [
"Software Developer",
"Computer Engineering Student",
"Future AI Engineer",
"Problem Solver"
];

let i = 0;
let j = 0;
let current = "";
let isDeleting = false;

function type(){

current = texts[i];

if(!isDeleting){
j++;
}else{
j--;
}

document.getElementById("typing").textContent =
current.substring(0,j);

if(j === current.length){
isDeleting = true;
setTimeout(type,1500);
return;
}

if(j === 0){
isDeleting = false;
i = (i + 1) % texts.length;
}

setTimeout(type,isDeleting ? 50 : 120);
}

type();

document.addEventListener("mousemove",(e)=>{
const glow=document.querySelector(".cursor-glow");
glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";
});

async function loadRepos(){

const response =
await fetch("https://api.github.com/users/fusedcoder/repos");

const repos = await response.json();

const container =
document.getElementById("repo-container");

repos.sort((a,b)=>b.updated_at.localeCompare(a.updated_at));

repos.forEach(repo=>{

container.innerHTML += `
<div class="repo">
<h3>${repo.name}</h3>
<p>${repo.description || "No description yet"}</p>
<br>
<p>Language: ${repo.language || "N/A"}</p>
<a href="${repo.html_url}" target="_blank">
View Repository
</a>
</div>
`;

});

}

loadRepos();