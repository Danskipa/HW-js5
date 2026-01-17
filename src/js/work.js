// 1 Завдання
// Створіть змінну, що симулює вибір варіанта зі списку.
// Виводьте повідомлення залежно від обраного варіанта: "Кава", "Чай" або "Сік". Використайте switch
// const option = "Чай";

// switch (option) {
//   case "Кава":
//     console.log("Ви обрали каву");
//     break;
//   case "Чай":
//     console.log("Ви обрали чай");
//     break;
//   case "Сік":
//     console.log("Ви обрали сік");
//     break;
//   default:
//     console.log("Ви нічого не обрали");
// }

// 2 Завдання
// Створіть змінну для зберігання введеного рядка, який може бути днем тижня.
// Якщо це робочий день — виведіть повідомлення про робочий день, якщо вихідний — про вихідний.
// const day = prompt("Напишіть день тижня. Приклад: Понеділок");

// switch (day) {
//   case "Понеділок":
//   case "Вівторок":
//   case "Середа":
//   case "Четвер":
//   case "П'ятниця":
//     console.log("Це робочий день");
//     break;

//   case "Субота":
//   case "Неділя":
//     console.log("Це вихідний день");
//     break;

//   default:
//     console.log("Ви нічого не обрали");
// }

// 3 Завдання
// Створіть змінну для зберігання номера місяця.
// За номером місяця визначайте пору року і виводьте відповідне повідомлення.
// const month = 8;

// switch (month) {
//   case 12:
//   case 1:
//   case 2:
//     console.log("Зима");
//     break;
//   case 3:
//   case 4:
//   case 5:
//     console.log("Весна");
//     break;
//   case 6:
//   case 7:
//   case 8:
//     console.log("Літо");
//     break;
//   case 9:
//   case 10:
//   case 11:
//     console.log("Осінь");
//     break;

//   default:
//     console.log("Ви нічого не обрали");
// }

// 4 Завдання
// Створіть змінну для зберігання назви кольору.
// Виводьте повідомлення відповідно до вибраного кольору: якщо "червоний" — "стоп", "зелений" — "йти", "жовтий" — "чекати".
// const color = "зелений";

// switch (color) {
//   case "червоний":
//     console.log("стоп");
//     break;
//   case "зелений":
//     console.log("йти");
//     break;
//   case "жовтий":
//     console.log("чекати");
//     break;

//   default:
//     console.log("Ви нічого не обрали");
// }

// 5 Завдання
// Створіть змінні для зберігання двох чисел та оператора (як у списку select).
// Виконайте відповідну операцію та виведіть результат. У випадку ділення на нуль — виведіть попередження.
const firstNum = 2;
const secondNum = 4;
const operator = "*";
let result;

switch (operator) {
  case "+":
    result = firstNum + secondNum;
    console.log("Результат: " + result);
    break;
  case "-":
    result = firstNum - secondNum;
    console.log("Результат: " + result);
    break;

  case "*":
    result = firstNum * secondNum;
    console.log("Результат: " + result);
    break;

  case "/":
    if (secondNum === 0) {
      console.log("Помилка: ділення на нуль");
    } else {
      result = firstNum / secondNum;
      console.log("Результат: " + result);
    }
    break;

  default:
    console.log("Невірний оператор");
}
