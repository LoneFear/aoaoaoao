
function addToCart(name,price){

let cart = JSON.parse(localStorage.getItem("cart") || "[]")

cart.push({name,price})

localStorage.setItem("cart",JSON.stringify(cart))

alert("Товар добавлен в корзину")

}

if(document.getElementById("cart")){

let cart = JSON.parse(localStorage.getItem("cart") || "[]")

let html = ""

let total = 0

cart.forEach(p=>{
html += "<p>"+p.name+" - "+p.price+"€</p>"
total += p.price
})

html += "<h3>Итого: "+total+"€</h3>"

document.getElementById("cart").innerHTML = html

}
