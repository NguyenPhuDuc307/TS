# Kiểu dữ liệu và cấu trúc cơ bản trong TypeScript

## 1. Các kiểu dữ liệu cơ bản

### Kiểu dữ liệu nguyên thủy (Primitive Types)

```typescript
// Number - Số
let age: number = 25;
let price: number = 99.99;
let temperature: number = -10;

// String - Chuỗi
let name: string = "Alice";
let message: string = 'Hello World';
let template: string = `My name is ${name}`;

// Boolean - Logic
let isActive: boolean = true;
let isCompleted: boolean = false;

// Undefined - Chưa được gán giá trị
let undefinedValue: undefined = undefined;

// Null - Giá trị rỗng
let nullValue: null = null;

console.log("Age:", age);
console.log("Name:", name);
console.log("Is Active:", isActive);
```

### Kiểu dữ liệu Any và Unknown

```typescript
// Any - Có thể là bất kỳ kiểu nào (không nên dùng nhiều)
let anyValue: any = 42;
anyValue = "Hello";
anyValue = true;

// Unknown - An toàn hơn any
let unknownValue: unknown = 42;
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}
```

## 2. Mảng (Arrays)

### Khai báo và sử dụng mảng

```typescript
// Cách 1: Type[]
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: string[] = ["apple", "banana", "orange"];
let flags: boolean[] = [true, false, true];

// Cách 2: Array<Type>
let scores: Array<number> = [80, 90, 85, 95];
let names: Array<string> = ["Alice", "Bob", "Charlie"];

// Mảng trống
let emptyNumbers: number[] = [];
let emptyStrings: string[] = [];

console.log("Numbers:", numbers);
console.log("Fruits:", fruits);
```

### Thao tác với mảng

```typescript
let students: string[] = ["Alice", "Bob", "Charlie"];

// Truy cập phần tử
console.log("First student:", students[0]);        // Alice
console.log("Last student:", students[students.length - 1]); // Charlie

// Thêm phần tử
students.push("David");                            // Thêm cuối
students.unshift("Eve");                           // Thêm đầu
console.log("After adding:", students);            // [Eve, Alice, Bob, Charlie, David]

// Xóa phần tử
let lastStudent = students.pop();                  // Xóa cuối
let firstStudent = students.shift();               // Xóa đầu
console.log("Removed:", lastStudent, firstStudent);

// Tìm kiếm
let index = students.indexOf("Bob");               // Tìm vị trí
let exists = students.includes("Alice");           // Kiểm tra tồn tại
console.log("Bob at index:", index);
console.log("Alice exists:", exists);

// Độ dài mảng
console.log("Array length:", students.length);
```

### Duyệt mảng

```typescript
let grades: number[] = [85, 92, 78, 96, 88];

// Cách 1: For loop truyền thống
console.log("Using for loop:");
for (let i = 0; i < grades.length; i++) {
    console.log(`Grade ${i + 1}: ${grades[i]}`);
}

// Cách 2: For...of loop
console.log("Using for...of:");
for (let grade of grades) {
    console.log(`Grade: ${grade}`);
}

// Cách 3: forEach method
console.log("Using forEach:");
grades.forEach((grade, index) => {
    console.log(`Grade ${index + 1}: ${grade}`);
});

// Cách 4: For...in loop (lấy index)
console.log("Using for...in:");
for (let index in grades) {
    console.log(`Index ${index}: ${grades[index]}`);
}
```

### Methods hữu ích của mảng

```typescript
let numbers: number[] = [1, 2, 3, 4, 5];

// Map - Biến đổi từng phần tử
let doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled);                  // [2, 4, 6, 8, 10]

// Filter - Lọc phần tử
let evens = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evens);               // [2, 4]

// Find - Tìm phần tử đầu tiên thỏa mãn
let found = numbers.find(num => num > 3);
console.log("First number > 3:", found);          // 4

// Reduce - Gộp thành một giá trị
let sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);                          // 15

// Some - Kiểm tra có ít nhất một phần tử thỏa mãn
let hasEven = numbers.some(num => num % 2 === 0);
console.log("Has even number:", hasEven);          // true

// Every - Kiểm tra tất cả phần tử thỏa mãn
let allPositive = numbers.every(num => num > 0);
console.log("All positive:", allPositive);         // true

// Sort - Sắp xếp
let unsorted = [3, 1, 4, 1, 5, 9];
let sorted = [...unsorted].sort((a, b) => a - b);
console.log("Sorted:", sorted);                    // [1, 1, 3, 4, 5, 9]
```

## 3. Objects (Đối tượng)

### Khai báo và sử dụng objects

```typescript
// Object literal
let person = {
    name: "Alice",
    age: 30,
    city: "Ha Noi",
    isStudent: false
};

console.log("Person:", person);
console.log("Name:", person.name);
console.log("Age:", person.age);

// Thêm thuộc tính mới
person.email = "alice@example.com";

// Xóa thuộc tính
delete person.isStudent;

console.log("Updated person:", person);
```

### Object với type annotation

```typescript
// Định nghĩa type cho object
let student: {
    id: number;
    name: string;
    grades: number[];
    isActive: boolean;
} = {
    id: 1,
    name: "Bob",
    grades: [85, 90, 92],
    isActive: true
};

console.log("Student:", student);
console.log("Average grade:", student.grades.reduce((a, b) => a + b) / student.grades.length);
```

### Duyệt object

```typescript
let car = {
    brand: "Toyota",
    model: "Camry", 
    year: 2022,
    color: "blue"
};

// Duyệt keys
console.log("Car keys:");
for (let key in car) {
    console.log(key);
}

// Duyệt key-value pairs
console.log("Car properties:");
for (let key in car) {
    console.log(`${key}: ${car[key]}`);
}

// Sử dụng Object methods
console.log("Keys:", Object.keys(car));
console.log("Values:", Object.values(car));
console.log("Entries:", Object.entries(car));
```

## 4. Cấu trúc điều khiển

### If-Else statements

```typescript
let score: number = 85;

// If-else cơ bản
if (score >= 90) {
    console.log("Grade A");
} else if (score >= 80) {
    console.log("Grade B");
} else if (score >= 70) {
    console.log("Grade C");
} else {
    console.log("Grade F");
}

// Ternary operator
let result = score >= 80 ? "Pass" : "Fail";
console.log("Result:", result);

// Logical operators
let age: number = 25;
let hasLicense: boolean = true;

if (age >= 18 && hasLicense) {
    console.log("Can drive");
} else {
    console.log("Cannot drive");
}

// Nullish coalescing
let username: string | null = null;
let displayName = username ?? "Guest";
console.log("Display name:", displayName);
```

### Switch statements

```typescript
let dayOfWeek: number = 3;
let dayName: string;

switch (dayOfWeek) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
    case 7:
        dayName = "Weekend";
        break;
    default:
        dayName = "Invalid day";
}

console.log("Day name:", dayName);

// Switch với strings
let grade: string = "B";

switch (grade) {
    case "A":
        console.log("Excellent!");
        break;
    case "B":
        console.log("Good job!");
        break;
    case "C":
        console.log("Not bad!");
        break;
    default:
        console.log("Keep trying!");
}
```

### Loops (Vòng lặp)

#### For loops

```typescript
// For loop cơ bản
console.log("Counting from 1 to 5:");
for (let i = 1; i <= 5; i++) {
    console.log(`Count: ${i}`);
}

// For loop với mảng
let colors: string[] = ["red", "green", "blue"];

console.log("Using for loop with array:");
for (let i = 0; i < colors.length; i++) {
    console.log(`Color ${i + 1}: ${colors[i]}`);
}

// For...of loop (duyệt values)
console.log("Using for...of:");
for (let color of colors) {
    console.log(`Color: ${color}`);
}

// For...in loop (duyệt indexes)
console.log("Using for...in:");
for (let index in colors) {
    console.log(`Index ${index}: ${colors[index]}`);
}
```

#### While loops

```typescript
// While loop
let count: number = 0;
console.log("While loop:");
while (count < 3) {
    console.log(`Count: ${count}`);
    count++;
}

// Do-while loop
let num: number = 0;
console.log("Do-while loop:");
do {
    console.log(`Number: ${num}`);
    num++;
} while (num < 3);
```

#### Break và Continue

```typescript
// Break - Thoát khỏi vòng lặp
console.log("Using break:");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        break; // Thoát khi i = 5
    }
    console.log(i);
}

// Continue - Bỏ qua iteration hiện tại
console.log("Using continue:");
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue; // Bỏ qua khi i = 3
    }
    console.log(i);
}

// Nested loops với labels
console.log("Nested loops with labels:");
outer: for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (i === 2 && j === 2) {
            break outer; // Thoát khỏi cả hai vòng lặp
        }
        console.log(`i: ${i}, j: ${j}`);
    }
}
```

## 5. Functions với cấu trúc điều khiển

### Functions cơ bản

```typescript
// Function declaration
function greet(name: string): string {
    return `Hello, ${name}!`;
}

// Function expression
const add = function(a: number, b: number): number {
    return a + b;
};

// Arrow function
const multiply = (a: number, b: number): number => {
    return a * b;
};

// Arrow function rút gọn
const square = (x: number): number => x * x;

console.log(greet("Alice"));
console.log(add(5, 3));
console.log(multiply(4, 6));
console.log(square(7));
```

### Functions với điều khiển logic

```typescript
// Function kiểm tra số chẵn/lẻ
function isEven(num: number): boolean {
    return num % 2 === 0;
}

// Function tìm số lớn nhất trong mảng
function findMax(numbers: number[]): number {
    if (numbers.length === 0) {
        throw new Error("Array is empty");
    }
    
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}

// Function đếm số từ trong chuỗi
function countWords(text: string): number {
    if (text.trim() === "") {
        return 0;
    }
    return text.trim().split(/\s+/).length;
}

// Function kiểm tra năm nhuận
function isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Test functions
console.log("Is 4 even?", isEven(4));
console.log("Max of [3,7,2,9,1]:", findMax([3, 7, 2, 9, 1]));
console.log("Word count in 'Hello World':", countWords("Hello World"));
console.log("Is 2024 leap year?", isLeapYear(2024));
```

### Functions với optional và default parameters

```typescript
// Optional parameters
function createUser(name: string, age?: number): object {
    const user = {
        name: name,
        age: age || 0
    };
    return user;
}

// Default parameters
function calculateArea(length: number, width: number = 1): number {
    return length * width;
}

// Rest parameters
function sum(...numbers: number[]): number {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

console.log("User 1:", createUser("Alice"));
console.log("User 2:", createUser("Bob", 25));
console.log("Square area:", calculateArea(5));
console.log("Rectangle area:", calculateArea(5, 3));
console.log("Sum of 1,2,3,4:", sum(1, 2, 3, 4));
```

## 6. Bài tập thực hành

### Bài tập 1: Quản lý danh sách học sinh

```typescript
// TODO: Tạo mảng học sinh và thực hiện các thao tác:
// 1. Thêm học sinh mới
// 2. Tìm học sinh theo tên
// 3. Tính điểm trung bình của lớp
// 4. Tìm học sinh có điểm cao nhất

let students: {name: string, score: number}[] = [];

function addStudent(name: string, score: number): void {
    // Implement here
}

function findStudentByName(name: string): {name: string, score: number} | undefined {
    // Implement here
}

function calculateClassAverage(): number {
    // Implement here
}

function findTopStudent(): {name: string, score: number} | undefined {
    // Implement here
}
```

### Bài tập 2: Máy tính đơn giản

```typescript
// TODO: Tạo máy tính với các phép toán cơ bản
function calculator(operation: string, a: number, b: number): number {
    // Implement using switch statement
    switch (operation) {
        case "add":
            // Add logic here
        case "subtract":
            // Subtract logic here  
        case "multiply":
            // Multiply logic here
        case "divide":
            // Divide logic here (check for division by zero)
        default:
            // Handle invalid operation
    }
}
```

### Bài tập 3: Phân tích chuỗi text

```typescript
// TODO: Tạo các function phân tích text:
// 1. Đếm số ký tự
// 2. Đếm số từ
// 3. Đếm số câu
// 4. Tìm từ xuất hiện nhiều nhất

function analyzeText(text: string): {
    characters: number;
    words: number;
    sentences: number;
    mostFrequentWord: string;
} {
    // Implement here
}
```

## Tài liệu tham khảo

### TypeScript Official
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Tài liệu chính thức
- [TypeScript Playground](https://www.typescriptlang.org/play) - Thử nghiệm online

### Thực hành
- [freeCodeCamp](https://www.freecodecamp.org/) - JavaScript và TypeScript
- [LeetCode](https://leetcode.com/) - Bài tập lập trình
- [Codewars](https://www.codewars.com/) - Thách thức lập trình

---

🎯 **Lời khuyên**: Hãy thực hành với những ví dụ đơn giản trước, sau đó dần dần giải quyết các bài tập phức tạp hơn. Hiểu rõ cách sử dụng mảng và cấu trúc điều khiển là nền tảng quan trọng để học lập trình! 🚀
