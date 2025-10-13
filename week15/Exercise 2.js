// Exercise 2: Sum of Even Numbers
// ให้เขียน Function ที่ชื่อว่า sumEvenNumbers ซึ่งมีคุณสมบัติดังนี้
// รับ Parameter 1 ตัวคือ numbers มี Value Type เป็น Array ที่บรรจุตัวเลขจำนวนเต็ม
// Function นี้จะ Return ค่าเป็นผลรวมของเลขคู่ทั้งหมดใน Array
// เช่น

function sumEvenNumbers(numbers) {
    let sum = 0; 
    for (let i = 0; i < numbers.length; i++) {
        const currentNumber = numbers[i];
        if (currentNumber % 2 === 0) {
            sum = sum + currentNumber;
        }
    }
    return sum;
}


let result1 = sumEvenNumbers([1, 2, 3, 4]);
console.log(result1); // 6

let result2 = sumEvenNumbers([7, 11, 20, 8]);
console.log(result2); // 28