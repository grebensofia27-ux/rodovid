const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight * 0.8;

    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if (top < trigger) {
            card.classList.add("show");
        }
    });
});

const links = document.querySelectorAll("a");

links.forEach(link => {
    link.addEventListener("click", function(e) {
        const href = this.getAttribute("href");

        if (href && !href.startsWith("#")) {
            e.preventDefault();
            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location.href = href;
            }, 400);
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {

    // ПОРАДА ДНЯ
    const tips = [
        "Почни з опитування родичів",
        "Зберігай старі фотографії",
        "Перевіряй інформацію в архівах",
        "Записуй усі дати та імена",
        "Створи родинне дерево"
    ];

    const tipElement = document.getElementById("tip");

    if (tipElement) {
        tipElement.textContent =
        tips[Math.floor(Math.random() * tips.length)];
    }

    // КНОПКА НАВЕРХ
    const topBtn = document.getElementById("backToTop");

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});