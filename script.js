document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const token = "7158887428:AAH7j-uUFJKV2xqGci6hUaMm3ycznVQ6Q1I";
    const chatId = "6338092457";
    const name = this.name.value;
    const phone = this.phone.value;
    const address = this.address.value;

    const message = `Нове замовлення!%0AІм'я: ${name}%0AТелефон: ${phone}%0AАдреса: ${address}%0AТовар: Кефір — 99 грн`;
    const url = `https://api.telegram.org/bot${token}/sendMessage?chat_id=${chatId}&text=${message}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.ok) {
                document.getElementById("status").innerText = "Замовлення надіслано!";
                document.getElementById("orderForm").reset();
            } else {
                document.getElementById("status").innerText = "Помилка при надсиланні.";
            }
        })
        .catch(err => document.getElementById("status").innerText = "Помилка мережі.");
});
