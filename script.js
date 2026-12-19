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
const modal = document.querySelector(`#order-modal`); 
const closeBtn =document.querySelector( `#close-modal`); 
const modalSummary = document.querySelector(`#modal-summary`);
const orderForm = document.querySelector(`#order-form`);
cart.style.cursor = `pointer`;
cart.addEventListener(`click`, () => {
    if(count>0) { modalSummary.textContent = `К оплате: ${total.toLocaleString()} ₽ (${count}шт.) `
    modal.style.display = `flex`;
}
});   
closeBtn.addEventListener(`click`, () =>{ 
    modal.style.display= `none`;
});
orderForm.addEventListener(`submit`, (e) => {
    e.preventDefault();
    alert(`Спасибо! Заказ принят.`);
    modal.style.display = `none`;
    location.reload();

});
window.addEventListener(`click`, (e) => {
    if(e.target === modal) {
        modal.style.display = `none`;
    }
});
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product');
let currentCategory = 'all';
function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    products.forEach(product => {
        const title = product.querySelector('h2').textContent.toLowerCase();
        const category = product.dataset.category;
        const matchesSearch = title.includes(query);
        const matchesCategory = currentCategory === 'all' || category === currentCategory;
        product.style.display = matchesSearch && matchesCategory ? 'block' : 'none';
    });
}
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentCategory = button.dataset.category;
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        applyFilters();
    });
});
searchInput.addEventListener('input', applyFilters);
