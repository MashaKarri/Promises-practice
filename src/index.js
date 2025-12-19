const respone = prompt("Операція успішна?").toLocaleLowerCase();
const testPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (respone === "так") {
      resolve("Так, операція успішна");
    } else {
      reject("Ні, операція не успішна");
    }
  }, 3000);
});

testPromise
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => console.log("Дякуємо за відповідь!"));


// Напишіть функцію, яка повертає проміс, який
// виконується через певний час (наприклад, 2 секунди) і
// повертає повідомлення "Проміс виконано".
function createPromise() {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      resolve("Проміс виконано");
    }, 2000);
  });

  return promise;
}

createPromise().then((message) => {
  console.log(message);
});


// Напишіть функцію, яка отримує масив чисел і повертає проміс, який виконується,
// якщо всі числа в масиві є парними.
// Якщо ж принаймні одне число непарне, проміс повинен бути відхилено з повідомленням "Є непарні числа".
function checkEvenNumbers(numbers) {
  const promise = new Promise((resolve, reject) => {
    const hasInNum = numbers.some((num) => num % 2 !== 0);

    if (hasInNum) {
      reject("Є непарні числа");
    } else {
      resolve("Всі числа парні");
    }
  });

  return promise;
}

checkEvenNumbers([9, 4, 2])
  .then((message) => console.log(message))
  .catch((error) => console.error(error));

checkEvenNumbers([6, 8, 10])
  .then((message) => console.log(message))
  .catch((error) => console.error(error));


// Напишіть функцію, яка приймає URL зображення і повертає проміс,
// який завантажує це зображення. Якщо завантаження успішне, проміс
// виконується з завантаженим зображенням,
// а в разі помилки - відхиляється з повідомленням про помилку.
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      resolve(img);
    };

    img.onerror = () => {
      reject("Помилка завантаження зображення");
    };

    img.src = url;
  });
}

loadImage(
  "https://i.pinimg.com/1200x/ec/8b/9b/ec8b9bf2e4d381fbcf9c76d4ea95173f.jpg"
)
  .then((image) => {
    document.body.append(image);
  })
  .catch((error) => {
    console.log(error);
  });
