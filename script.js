document.addEventListener('DOMContentLoaded', function () {
    updateTotal();

    let cards = document.querySelectorAll('.card');

    cards.forEach(function (card) {
        let plusBtn = card.querySelector('.fa-plus-circle');
        let minusBtn = card.querySelector('.fa-minus-circle');
        let quantityEl = card.querySelector('.quantity');
        let unitPriceEl = card.querySelector('.unit-price');
        let trashBtn = card.querySelector('.fa-trash-alt');
        let heartBtn = card.querySelector('.fa-heart');

        let unitPrice = parseFloat(unitPriceEl.textContent);

        plusBtn.addEventListener('click', function () {
            quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
            updateTotal();
        });

        minusBtn.addEventListener('click', function () {
            let currentQty = parseInt(quantityEl.textContent);
            if (currentQty > 0) {
                quantityEl.textContent = currentQty - 1;
                updateTotal();
            }
        });

        trashBtn.addEventListener('click', function () {
            card.closest('.card-body').remove();
            updateTotal();
        });

        heartBtn.addEventListener('click', function () {
            heartBtn.classList.toggle('liked');
            if (heartBtn.classList.contains('liked')) {
                heartBtn.style.color = 'red';
            } else {
                heartBtn.style.color = 'black';
            }
        });
    });
});


function updateTotal() {
    let cards = document.querySelectorAll('.card');
    let total = 0;

    cards.forEach(function (card) {
        let unitPriceEl = card.querySelector('.unit-price');
        let quantityEl = card.querySelector('.quantity');
        let price = parseFloat(unitPriceEl.textContent);
        let qty = parseInt(quantityEl.textContent);
        total += price * qty;
    });

    document.querySelector('.total').textContent = total + ' $';
}
