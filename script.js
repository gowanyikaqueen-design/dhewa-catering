const MY_NUMBER = "26377XXXXXXX";
const menus = {
food: [
{img:"https://images.unsplash.com/photo-1555244162-803834f70033?w=500",title:"Full Buffet",desc:"Sadza, rice, chicken, beef, muriwo, salad",price:"From $10 / person"},
{img:"https://images.unsplash.com/photo-1544025162-d76694265947?w=500",title:"Braai Package",desc:"Braai meat, wors, pap, chakalaka + cooler box",price:"From $12 / person"}
],
tents: [
{img:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500",title:"Tent + 50 Chairs",desc:"Tent, tables, chairs, delivery & setup",price:"From $150"},
{img:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500",title:"Full Hire",desc:"Tent, chairs, tables, plates, cooler boxes, braai stand",price:"From $250"}
],
cakes: [
{img:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=500",title:"Birthday Cake",desc:"Beautiful, tasty cake for birthdays",price:"From $50"},
{img:"https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=500",title:"Wedding Cake + Decor",desc:"Elegant cake + decor for your big day",price:"From $150"}
]
};
function showMenu(type, btn){
document.querySelectorAll('.tab').forEach(b=>b.classList.remove('active'));
if(btn) btn.classList.add('active');
let html = "";
menus[type].forEach(item=>{
html += `<div class="card"><img src="${item.img}"><div><h3>${item.title}</h3><p>${item.desc}</p><p class="price">${item.price}</p><button class="btn" style="margin-top:8px;width:100%" onclick="bookNow('${item.title}')">Book This</button></div></div>`;
});
document.getElementById('menuArea').innerHTML = html;
}
showMenu('food', null);
function calcPrice(){
let g = document.getElementById('guests').value || 0;
let p = document.getElementById('service').value;
let total = g * p;
document.getElementById('total').innerText = "Total: $" + total + " for " + g + " guests";
}
function changePic(el, src){
document.getElementById('mainImg').src = src;
document.querySelectorAll('.gallery img').forEach(i=>i.classList.remove('active'));
el.classList.add('active');
}
let reviews = [
{txt:'⭐⭐⭐⭐⭐ "Best food at our wedding! Everyone asked who cooked!"',name:'- Mai Chipo, Harare'},
{txt:'⭐⭐⭐⭐⭐ "Tent, chairs and braai were perfect. On time!"',name:'- Tatenda, Chitungwiza'},
{txt:'⭐⭐⭐⭐⭐ "Cake was beautiful and so tasty!"',name:'- Nyasha, Borrowdale'}
];
let r = 0;
function nextReview(){
r = (r+1) % reviews.length;
document.getElementById('reviewText').innerText = reviews[r].txt;
document.getElementById('reviewName').innerText = reviews[r].name;
}
function bookNow(item){
let guests = document.getElementById('guests') ? document.getElementById('guests').value : "";
let msg = "Hi DHEWA! I want to book for my event. " + (item ? "I want: " + item + ". " : "") + (guests ? "Guests: " + guests + ". " : "") + "Please send me a quote!";
window.open("https://wa.me/" + MY_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
}
calcPrice();
