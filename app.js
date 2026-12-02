
console.log("abc");
console.log("xyz");

console.log("abc")

const header = document.getElementById('main-heading');
header.textContent = "Fruit World";
header.style.color = 'orange';
const head = document.getElementById('header');
head.style.backgroundColor = "green";
head.style.borderBottom = "3px solid orange";

const bh = document.getElementById('basket-heading');
bh.style.color = "green";

const thank = document.getElementById('thanks');
thank.textContent = "Please visit us again";

const fruit = document.getElementsByClassName('fruit');
fruit[2].style.backgroundColor = "yellow";

//const f = document.getElementsByClassName('fruits');
fruit[0].style.fontWeight = "bold";
fruit[1].style.fontWeight = "bold";
fruit[2].style.fontWeight = "bold";
fruit[3].style.fontWeight = "bold";

const li = document.getElementsByTagName('li');
li[4].style.color = 'red'

for (let i = 0; i < li.length; i++) { 
    li[i].style.fontStyle = "italic";
}

// Write the code as shown in the video below:
const mainHeading = document.querySelector('#main-heading')
mainHeading.style.textAlign = "center";

const fruits = document.querySelector('.fruits');
fruits.style.backgroundColor = 'grey';
fruits.style.padding = '30px';
fruits.style.margin = '30px';
fruits.style.width = '50%';
fruits.style.borderRadius = '5px';
fruits.style.listStyleType = 'none';
const basketHeading = document.querySelector('h2');
basketHeading.style.marginLeft = '30px';
const fruitItems = document.querySelectorAll('.fruit');
for (let i = 0; i < fruitItems.length; i++) {
    fruitItems[i].style.backgroundColor = 'white';
    fruitItems[i].style.margin = '10px';
    fruitItems[i].style.padding = '10px';
    fruitItems[i].style.borderRadius = '5px';
}
const oddFruitItem = document.querySelectorAll('.fruit:nth-child(odd)')
for (let i = 0; i < oddFruitItem.length; i++) {
    oddFruitItem[i].style.backgroundColor = 'lightgrey'

}
// Write answer to the questions asked below:
const bas = document.querySelector('#basket-heading');
bas.style.color = 'brown';
const evenFruitItem=document.querySelectorAll('.fruit:nth-child(even)')
for (let i = 0; i < evenFruitItem.length; i++) {
    evenFruitItem[i].style.backgroundColor = 'brown';
    evenFruitItem[i].style.color = 'white'; 

}

// Write your code below:
const header = document.getElementById('header');
const subHeading = document.createElement('h3');
subHeading.textContent = "Buy high quality organic fruits online";
subHeading.style.fontStyle = "italic";
header.appendChild(subHeading);

const secondDiv = document.getElementById('basket-heading').parentElement;
const para = document.createElement('p');
para.textContent = "Total fruits:4";
para.id = "fruits-total";
secondDiv.insertBefore(para, secondDiv.querySelector('ul'));

const form = document.querySelector("form");
const fruitInput = document.querySelector("#fruit-to-add");
const fruitList = document.querySelector(".fruits");
const existingFruits = document.querySelectorAll(".fruit");
existingFruits.forEach(function (fruit) { 
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit"
    fruit.appendChild(editBtn);
})
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const fruitName = fruitInput.value;
    if (fruitName.trim() === "") {
        return;
    }
    const newLi = document.createElement("li");
    newLi.className = "fruit";

    newLi.appendChild(document.createTextNode(fruitName));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "x";

    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    newLi.appendChild(deleteBtn);
    newLi.appendChild(editBtn);

    fruitList.appendChild(newLi);
    fruitInput.value = ""
});

fruitList.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-btn")) {
        const fruit = event.target.parentElement;
        fruitList.removeChild(fruit);
    }
});