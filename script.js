document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('myButton');
    const message = document.getElementById('message');

    if (button) {
        button.addEventListener('click', function () {
            message.textContent = 'Кнопка работает! JavaScript подключён правильно.';
        });
    }
});
