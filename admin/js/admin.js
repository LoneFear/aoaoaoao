
function login(){

let l=document.getElementById("login").value
let p=document.getElementById("pass").value

if(l=="admin" && p=="admin"){
location="dashboard.html"
}else{
alert("Неверный логин")
}

}

function addProduct(){

let name=document.getElementById("name").value
let price=document.getElementById("price").value

let list=document.getElementById("list")

list.innerHTML += "<p>"+name+" - "+price+"€</p>"

}
