const lostForm = document.getElementById("lostForm");

if(lostForm){

lostForm.addEventListener("submit", function(e){

e.preventDefault();

let item = document.getElementById("item").value;
let location = document.getElementById("location").value;
let description = document.getElementById("description").value;
let contact = document.getElementById("contact").value;

db.collection("lostItems").add({
item:item,
location:location,
description:description,
contact:contact
})
.then(()=>{
alert("Lost item reported!");
});

});
}

const itemsList = document.getElementById("itemsList");

if(itemsList){

db.collection("lostItems").get().then((snapshot)=>{

snapshot.forEach((doc)=>{

let data = doc.data();

itemsList.innerHTML +=
"<div><h3>"+data.item+"</h3>" +
"<p>"+data.location+"</p>" +
"<p>"+data.description+"</p>" +
"<p>"+data.contact+"</p></div>";

});

});

}