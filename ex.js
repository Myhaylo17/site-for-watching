document.getElementById("Filmbut").addEventListener("click", function() {
    var newFile = document.createElement('a');
    newFile.setAttribute('href', 'films.html'); // Тут вкажи шлях до файлу, який хочеш відкрити
    newFile.setAttribute('download', 'films.html'); // Це дозволить завантажити файл при натисканні
    newFile.click(); // Симулюємо клік на створений посилання
});

document.getElementById("Serialbut").addEventListener("click", function() {
    var newFile = document.createElement('a');
    newFile.setAttribute('href', 'serials.html'); // Тут вкажи шлях до файлу, який хочеш відкрити
    newFile.setAttribute('download', 'serials.html'); // Це дозволить завантажити файл при натисканні
    newFile.click(); // Симулюємо клік на створений посилання
});

