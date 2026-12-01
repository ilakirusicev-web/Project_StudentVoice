const form = document.getElementById('reviewForm');
const category = document.getElementById('review_category_select');
const stars = document.querySelectorAll('.form_rating_star');
const text = document.getElementById('review_text_area');

const categoryError = document.getElementById('categoryError');
const ratingError = document.getElementById('ratingError');
const textError = document.getElementById('textError');

let rating = 0;

stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        rating = index + 1;

        stars.forEach((s, i) => {
            if (i < rating) {
                s.textContent = '★';
                s.classList.add('active');
            } else {
                s.textContent = '☆';
                s.classList.remove('active');
            }
        });

        ratingError.textContent = '';
    });
});

category.addEventListener('change', () => {
    category.classList.remove('error');
    categoryError.textContent = '';
});

text.addEventListener('input', () => {
    text.classList.remove('error');
    textError.textContent = '';
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (category.value === '') {
        category.classList.add('error');
        categoryError.textContent = 'Выберите категорию';
        isValid = false;
    }

    if (rating === 0) {
        ratingError.textContent = 'Поставьте оценку';
        isValid = false;
    }

    if (text.value.trim() === '') {
        text.classList.add('error');
        textError.textContent = 'Напишите отзыв';
        isValid = false;
    } else if (text.value.trim().length < 35) {
        text.classList.add('error');
        textError.textContent = 'Минимум 35 символов';
        isValid = false;
    }

    if (isValid) {
        alert('Спасибо! Ваш отзыв отправлен.');

        form.reset();
        rating = 0;
        stars.forEach((star) => {
            star.textContent = '☆';
            star.classList.remove('active');
        });
    }
});
