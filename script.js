function f1() {
    const currentYear = 2025;

    // Считываем возраст из input и переводим в число
    let age = parseInt(document.getElementById('inp1').value);

    // Считаем год рождения
    let sum = currentYear - age;

    document.getElementById('res').innerHTML = 'Вы родились в ' + sum + ' году';
}