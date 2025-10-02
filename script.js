const btnDiscount = document.querySelector('.discount__close-btn');
const blockDiscount = document.querySelector('.discount');

btnDiscount.addEventListener('click', () => {
    if (!blockDiscount) return;
    blockDiscount.style.display = 'none';
    btnDiscount.removeEventListener('click', () => { });
})