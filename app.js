let price = 50;

let cart = [];

let totalAmount = 0;

let menuList = ["Samosa","Roll", "Burger"];

function showMenu(){

    let listElement = document.getElementById("lists");
    listElement.innerHTML = "";

    menuList.forEach((item,index)=>{
        listElement.innerHTML +=`<li> ${item} - RS ${price} <button onclick = "addItem ('${item}')"> Add to Cart </button> </li>`;

    });
}

function addItem(itemName){
cart.push (itemName);
totalAmount +=price;
renderCart();

}
function deleteItem(index){
cart.splice(index, 1);
totalAmount -=price;

renderCart();


}

function renderCart(){
let cart1 = document.getElementById("itemshow");
let total = document.getElementById("totalPrice");

cart1.innerHTML="";
cart.forEach((item, index)=>{
    cart1.innerHTML += `<p>${index} <button onclick = "deleteItem  (${index})">Delete </button> </p> `;
});

total.innerText = totalAmount;

}