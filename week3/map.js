/* 
const newArray = originalArray.map((currentValue, index, array) => {
    // 1. เขียนคำสั่งเพื่อแปลงค่า currentValue ตามต้องการ
    // 2. ต้องมี return เสมอ เพื่อส่งค่าใหม่ไปเก็บใน newArray
    return  ค่าใหม่ ;
});
*/

// map()  การสร้าง Array ใหม่  จาก Array เดิม
const numbers = [1, 2, 3];

// const double = numbers.map( (num) => { return num*2 }  )
const double = numbers.map((num) => num * 2);

console.log(double); // [ 2, 4, 6]
console.log(numbers); // [1, 2, 3]


// filter()

const computers = [
  { ram: 4, hdd: 100 },     //computer
  { ram: 8, hdd: 200 },     //computer
  { ram: 16, hdd: 300 },    //computer
  { ram: 32, hdd: 400 },    //computer
];
const iHaveCpu = computers.filter( (computer) => computer.ram === 32 )
console.log(iHaveCpu);  //[ { ram: 32, hdd: 400  } ]


const newCom = computers.filter(
  (com) => com.ram > 16, // 
);


