const blockDiscount = document.querySelector('.discount');
const btnDiscount = document.querySelector('.discount__close-btn');

function handleClickBtn () {
    if (!blockDiscount && !btnDiscount) return;
    blockDiscount.style.display = 'none';
    btnDiscount.removeEventListener('click', handleClickBtn);
}

btnDiscount.addEventListener('click', handleClickBtn);