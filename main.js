var plusBtns=Array.from(document.querySelectorAll('.fa-plus-circle'));
var minusBtns=Array.from(document.querySelectorAll('.fa-minus-circle'));
var favs=Array.from(document.querySelectorAll('.fa-heart'));
var deleteBtns=Array.from(document.querySelectorAll('.fa-trash-alt'));
var cards=Array.from(document.querySelectorAll('.card'));

for(let i in deleteBtns){
    deleteBtns[i].addEventListener('click',function(){
        cards[i].remove();
        total();
    })
}

for (let fav of favs) {
    fav.addEventListener('click', function() {
        if (fav.style.color === 'red') {
            fav.style.color = 'black';
        } else {
            fav.style.color = 'red';
        }
    })
}

for (let plusBtn of plusBtns) {
    plusBtn.addEventListener('click', function() {
        plusBtn.nextElementSibling.innerHTML++;
        total();
    })  
}

for (let minusBtn of minusBtns) {
    minusBtn.addEventListener('click', function() {
        if (minusBtn.previousElementSibling.innerHTML > 0) {
            minusBtn.previousElementSibling.innerHTML--;
            total();
        }
    })  
}

function total() {
    let totalPrice = 0;
    for (let card of cards) {
        let quantity = parseInt(card.querySelector('.qute').innerHTML);
        let unitPrice = parseInt(card.querySelector('.unitt-price').innerHTML);
        totalPrice += quantity * unitPrice;
    }
    document.getElementById('total-price').innerHTML = totalPrice;
}