// Ждем, пока загрузится вся страница
document.addEventListener("DOMContentLoaded", function() {
    
    // Находим элементы на странице
    const globe = document.getElementById("clickableGlobe");
    const text = document.getElementById("clickableText");
    const demo = document.getElementById("demo");

    // Функция, которая срабатывает при клике на глобус
    globe.addEventListener("click", function() {
        // Меняем текст и добавляем класс для плавного появления
        demo.innerHTML = "Happy New Year! 🎉";
        demo.classList.add("show");
        
        // Воспроизводим звук (если файла нет, браузер просто проигнорирует)
        // var audio = new Audio('song.mp3'); 
        // audio.play().catch(e => console.log("Нет файла музыки"));
    });

    // Функция для клика по заголовку
    text.addEventListener("click", function() {
        text.style.color = text.style.color === "red" ? "white" : "red";
    });
});
