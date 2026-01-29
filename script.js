const products=[
 {name:"Logo Design",price:5},
 {name:"Website Design",price:8},
 {name:"Video Editing",price:10},
 {name:"Poster Design",price:5},
 {name:"Brand Package",price:20}
];

let cart=[];
const list=document.getElementById("products");

products.forEach((p,i)=>{
 list.innerHTML+=`
 <div class="card">
   <h3>${p.name}</h3>
   <p>$${p.price}</p>
   <button onclick="addCart(${i})">Add Cart</button>
 </div>`;
});

function addCart(i){
 cart.push(products[i]);
 document.getElementById("cartCount").innerText=cart.length;
 showCart();
}

function toggleCart(){
 const p=document.getElementById("cartPanel");
 p.style.right=p.style.right=="0px"?"-320px":"0px";
 showCart();
}

function showCart(){
 let box=document.getElementById("cartItems");
 let total=0;
 box.innerHTML="";
 cart.forEach(c=>{
   box.innerHTML+=`<p>${c.name} - $${c.price}</p>`;
   total+=c.price;
 });
 document.getElementById("total").innerText="Total: $"+total;
}

function searchProduct(){
 let v=document.getElementById("search").value.toLowerCase();
 document.querySelectorAll(".card").forEach(c=>{
   c.style.display=c.innerText.toLowerCase().includes(v)?"block":"none";
 });
}

function checkout(){
 alert("Order Placed Successfully 🚀");
 cart=[];
 showCart();
 document.getElementById("cartCount").innerText=0;
}

function openAuth(){document.getElementById("authBox").style.display="flex";}
function closeAuth(){document.getElementById("authBox").style.display="none";}

function saveUser(){
 let u=user.value,p=pass.value;
 localStorage.setItem("user",u);
 alert("Welcome "+u);
 closeAuth();
}
function uploadImage(){
 const file=document.getElementById("imgUpload").files[0];
 if(!file) return alert("Select image");

 const reader=new FileReader();
 reader.onload=e=>{
   document.getElementById("preview").innerHTML+=
   `<img src="${e.target.result}">`;
 };
 reader.readAsDataURL(file);
}

