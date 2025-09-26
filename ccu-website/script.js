// 表單送出事件處理
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = '請完整填寫所有欄位。';
        formMessage.style.color = 'red';
        return;
    }
    formMessage.textContent = '感謝您的聯絡，我們會盡快回覆您！';
    formMessage.style.color = 'green';
    form.reset();
});