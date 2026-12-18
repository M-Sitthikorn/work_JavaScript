// alt ค้าง 96 ปล่อย
// comments
console.log("สวัสดีครับ");

// Template literal  ``  ==> ${ variable }
const name = "tum";
console.log(` I'm ${name}`);
console.log(` I'm ${name} 
    and 400 years old `);

// Arrow function

// function declaration
function addTwo(num1, num2) {
  return num1 + num2;
}

// expression function  เก็บไว้ในตัวแปร
/* 
const plusTwo = function (num1, num2) {
    return num1 + num2
}
*/

// Arrow function  =>  รูปแบบที่ 1
const plusTwo = (num1, num2) => {
  return num1 + num2;
};

// Arrow function  =>  รูปแบบที่ 2  ไม่มี return
const plusTwoVersion2 = (num1, num2) => num1 + num2;

// ขอฟังก์ชันแบบ คูณ  4 รูปแบบ version1 - 4
// Type I
function multiplyVersion1(number1, number2) {
  return number1 * number2;
}
// Type II
const multiplyVersion2 = function (number1, number2) {
  return number1 * number2;
};

// Type III
const multiplyVersion3 = (num1, num2) => {
  return num1 * num2;
};

// Type IV
const multiplyVersion4 = (num1, num2) => num1 * num2;

// Spread Opertors ...กระจาย

let mx = Math.max(2, 4, 6, 8); //8
let mn = Math.min(2, 4, 6, 8);

console.log(mx);
console.log(mn);

const numbers = [100, 200, 400];

console.log(Math.max(numbers)); //Nan
console.log(Math.max(...numbers));

const numOne = [10, 20, 30];
const numTwo = [40, 50, 60];
const total = [...numOne, ...numTwo];
console.log(total);


// Rest parameters  ...รวมเป็น Array 
function user( ...userData ) { 
    console.log(userData);
}

user("tum", "400", "techer", "playing", "watching")

function person( firstName, lastName, ...hobbies ) { 
    console.log(firstName)
    console.log(lastName)
    console.log(hobbies)
}


person( "sitthikorn", "Mangkala",
    "Programming", "football"
)

