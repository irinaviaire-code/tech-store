let count = 0;
const buttons = document.querySelectorAll('.add-to-cart');
const cart = document.getElementById('cart');
buttons.forEach(function (button) {
        button.addEventListener('click', () => {
            if (button.textContent === 'Добавить в корзину') {
                button.textContent = 'Добавлено в корзину';
                button.style.backgroundColor = '#F5EECD';
                count++;
            } else {
                button.style.backgroundColor = '#654D3E';
                button.textContent = 'Добавить в корзину';
                count--;
            }cart.textContent = `Корзина: ${count}`;
        });
});

