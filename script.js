function toggleMenu(){

let menu=document.getElementById("menu");

if(menu.style.display==="block"){
menu.style.display="none";
}else{
menu.style.display="block";
}

}

function openPage(id){

let pages=document.querySelectorAll(".page");

pages.forEach(function(page){
page.style.display="none";
});

document.getElementById(id).style.display="block";
document.getElementById("menu").style.display="none";

}

function order(service){

let msg="Hello I want to order "+service;

let url="https://wa.me/48459062294?text="+encodeURIComponent(msg);

window.open(url);

}