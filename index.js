let stor = () => {
    let randomNumber = Math.random()*100;
    let intNum = Math.ceil(randomNumber);
    console.log(intNum);
    localStorage.setItem('Number' , intNum);
}
let getItems = () => {
    console.log(localStorage.getItem('Number'));
}

let objToStrin = () => {
    let object = {name: 'ahmedd' , age: 153, expariance: 20}
    let objectModify = JSON.stringify(object);
    localStorage.setItem('Employ' , objectModify)
}

let chekingObject = () => {
    let getEmploy = localStorage.getItem('Employ');
    let getCustomer = JSON.parse(getEmploy);
    console.log(getCustomer);
}

function addItems(){
    let product = document.getElementById('productName');
    let quantity = document.getElementById('quantity');
    let parentUl = document.getElementById('items-list');
    let productName = product.value;
    let li = ``;
    let obj = cardCheck();
    if(obj[product.value] === undefined){
    li = document.createElement('li');
    li.innerText = `${product.value} : ${quantity.value}`
    console.log(li)
        obj[product.value] = parseInt(quantity.value);
    parentUl.appendChild(li);
    }else{
        obj[product.value] += parseInt(quantity.value);
    console.log(li)
        
    }
    let objconvert = JSON.stringify(obj);
    localStorage.setItem('data' , objconvert);
    // parentUl.appendChild(li);
    product.value = '';
    quantity.value = '';
}
let cardCheck =  (changingValue , itemsName) => {
    let card = {};
    let cardJSON = localStorage.getItem('data');
    if(cardJSON){
        card = JSON.parse(cardJSON);
        changingValue.innerText = `${itemsName} : ${card.itemsName}`
    }
    return card;
}