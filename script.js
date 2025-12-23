const text = "Вітаю! Зі святом 🎉";
/*************************************************
 * 1. Самодрукуючий текст привітання при завантаженні
 *************************************************/

const greetingText = "Вітаю! Зі святом 🎉 Бажаю гарного дня!";
let textIndex = 0;

function typeGreeting() {
    if (textIndex < greetingText.length) {
        document.getElementById("greeting").textContent += greetingText[textIndex];
        textIndex++;
        setTimeout(typeGreeting, 100);
    }
}

window.addEventListener("load", typeGreeting);


/*************************************************
 * 2. Пошук і фільтрація елементів сторінки
 *************************************************/

const searchInput = document.getElementById("search");
const searchableItems = document.querySelectorAll(".item");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    searchableItems.forEach(function (item) {
        const itemText = item.textContent.toLowerCase();

        if (itemText.includes(searchValue)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
});


/*************************************************
 * 3. Зміна фону та рамки при наведенні на поля форми
 *************************************************/

const formFields = document.querySelectorAll("input, textarea");

formFields.forEach(function (field) {

    field.addEventListener("mouseenter", function () {
        field.classList.add("highlight");
    });

    field.addEventListener("mouseleave", function () {
        field.classList.remove("highlight");
    });

});
