let count = 0;
let total = 0
const buttons = document.querySelectorAll('.add-to-cart');
const cart = document.getElementById('cart');
buttons.forEach(function (button) {
        button.addEventListener('click', () => {
            const price = Number(button.dataset.price)
            if (button.textContent === 'Добавить в корзину') {
                button.textContent = 'Добавлено в корзину';
                button.style.backgroundColor = '#F5EECD';
                count++;
                total+=price;
            } else {
                button.style.backgroundColor = '#654D3E';
                button.textContent = 'Добавить в корзину';
                count--;
                total-=price;
            }cart.textContent = `Корзина: ${count} шт. (${total.toLocaleString()}₽)`
        });
});
