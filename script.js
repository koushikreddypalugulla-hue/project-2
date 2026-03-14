let cart=[];
let total=0;

function add(item,price){
cart.push({item,price});
total+=price;
show();
}

function show(){
let list=document.getElementById("cart");
list.innerHTML="";

cart.forEach(i=>{
let li=document.createElement("li");
li.textContent=i.item+" - ₹"+i.price;
list.appendChild(li);
});

document.getElementById("total").textContent=total;
}

function order(){
if(cart.length==0){
alert("Cart empty");
return;
}
alert("Order placed ₹"+total);
cart=[];
total=0;
show();
}

function validate(){

let name=document.getElementById("name").value;
let phone=document.getElementById("phone").value;

if(name==""||phone==""){
alert("Fill details");
return false;
}

if(phone.length!=10){
alert("Enter valid phone");
return false;
}

return true;
}