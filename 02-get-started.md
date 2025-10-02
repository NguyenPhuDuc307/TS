# TypeScript Get Started

## Cài đặt TypeScript

### 1. Cài đặt Node.js
Trước tiên, bạn cần cài đặt Node.js từ [nodejs.org](https://nodejs.org/)

### 2. Cài đặt TypeScript

#### Global Installation
```bash
npm install -g typescript

# Kiểm tra phiên bản
tsc --version
```

#### Local Installation (Khuyến nghị)
```bash
# Tạo project mới
mkdir my-typescript-project
cd my-typescript-project

# Khởi tạo npm
npm init -y

# Cài đặt TypeScript
npm install --save-dev typescript

# Cài đặt Node.js types
npm install --save-dev @types/node
```

## Tạo file TypeScript đầu tiên

### 1. Tạo file hello.ts
```typescript
// hello.ts
function greet(name: string): string {
    return `Hello, ${name}!`;
}

const message = greet("TypeScript");
console.log(message);
```

### 2. Compile TypeScript
```bash
# Compile single file
npx tsc hello.ts

# Sẽ tạo ra file hello.js
```

### 3. Chạy file JavaScript
```bash
node hello.js
```

## Cấu hình TypeScript với tsconfig.json

### 1. Tạo tsconfig.json tự động
```bash
npx tsc --init
```

Lệnh này sẽ tạo file `tsconfig.json` với cấu hình mặc định của TypeScript. File này đã đầy đủ và hoạt động tốt cho hầu hết các project.

### 2. Sử dụng cấu hình mặc định
File `tsconfig.json` được tạo ra sẽ có dạng:

```json
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  }
}
```

### 3. Compile và chạy TypeScript

#### Compile tất cả file .ts
```bash
npx tsc
```

#### Compile file cụ thể
```bash
npx tsc index.ts
```

#### Chạy JavaScript đã compile
```bash
node index.js
```

### 4. Tùy chỉnh đơn giản (tùy chọn)

Nếu muốn tùy chỉnh, chỉ cần thêm vài dòng cơ bản:

```json
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "outDir": "./dist",          // Thư mục output
    "rootDir": "./src",          // Thư mục source
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  }
}
```

**Lưu ý:** Cấu hình mặc định đã tối ưu và phù hợp cho hầu hết trường hợp sử dụng.

## Cấu hình chạy file TypeScript

### 1. Cài đặt ts-node
```bash
npm install --save-dev ts-node
```

`ts-node` cho phép chạy TypeScript trực tiếp mà không cần compile trước.

### 2. Thêm scripts vào package.json
```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "ts-node index.ts",
    "build": "tsc",
    "watch": "tsc --watch"
  }
}
```

### 3. Các cách chạy TypeScript

#### Chạy trực tiếp TypeScript (Khuyến nghị cho development)
```bash
npm run dev
```

#### Compile rồi chạy JavaScript (Cho production)
```bash
npm run build
npm start
```

#### Watch mode (Tự động compile khi có thay đổi)
```bash
npm run watch
```

### 4. Workflow khuyến nghị

1. **Development**: Dùng `npm run dev` - nhanh, không cần compile
2. **Production**: Dùng `npm run build` rồi `npm start` 
3. **Auto-compile**: Dùng `npm run watch` trong terminal riêng

### 5. Chạy file cụ thể
```bash
# Chạy trực tiếp
npx ts-node filename.ts

# Hoặc compile rồi chạy
npx tsc filename.ts
node filename.js
```

## Làm quen với TypeScript cơ bản

### 1. Tạo file TypeScript đơn giản

Tạo file `practice.ts` để thực hành:

```typescript
// practice.ts - Các ví dụ cơ bản

// 1. Khai báo biến với types
let name: string = "TypeScript";
let age: number = 5;
let isAwesome: boolean = true;

console.log(`${name} is ${age} years old and awesome: ${isAwesome}`);

// 2. Functions với type annotations
function add(a: number, b: number): number {
    return a + b;
}

function greet(name: string): string {
    return `Hello, ${name}!`;
}

// 3. Arrays
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: string[] = ["apple", "banana", "orange"];

console.log("Sum:", add(10, 20));
console.log(greet("Developer"));
console.log("Numbers:", numbers);
console.log("Fruits:", fruits);

// 4. Objects
let person = {
    name: "Alice",
    age: 30,
    city: "Ha Noi"
};

console.log("Person:", person);
```

### 2. Chạy file thực hành

```bash
# Chạy trực tiếp
npx ts-node practice.ts

# Hoặc thêm vào package.json scripts
{
  "scripts": {
    "practice": "ts-node practice.ts"
  }
}

# Sau đó chạy
npm run practice
```

### 3. Thử nghiệm các tính năng TypeScript

#### Interface cơ bản
```typescript
// interfaces.ts
interface User {
    name: string;
    email: string;
    age?: number;  // Optional property
}

function createUser(userData: User): User {
    return {
        name: userData.name,
        email: userData.email,
        age: userData.age || 0
    };
}

const user1 = createUser({
    name: "John",
    email: "john@example.com"
});

console.log("Created user:", user1);
```

#### Type checking thực tế
```typescript
// type-checking.ts
function processData(data: string | number): string {
    if (typeof data === "string") {
        return data.toUpperCase();
    } else {
        return data.toString();
    }
}

console.log(processData("hello"));  // "HELLO"
console.log(processData(42));       // "42"
```

### 4. Debugging với console.log

```typescript
// debug.ts
function calculateTotal(prices: number[]): number {
    console.log("Input prices:", prices);
    
    let total = 0;
    for (let price of prices) {
        console.log("Adding price:", price);
        total += price;
    }
    
    console.log("Final total:", total);
    return total;
}

const result = calculateTotal([100, 200, 300]);
console.log("Result:", result);
```

### 5. Xử lý lỗi thường gặp

#### Lỗi Type Error
```typescript
// Sai - TypeScript sẽ báo lỗi
// let message: string = 123;  // Type 'number' is not assignable to type 'string'

// Đúng
let message: string = "Hello TypeScript";

// Sai - Argument of type 'string' is not assignable to parameter of type 'number'
// add("10", "20");

// Đúng  
add(10, 20);
```

### 6. Tips khi học TypeScript

1. **Bắt đầu từ JavaScript**: Đổi file `.js` thành `.ts`
2. **Thêm types từ từ**: Không cần type mọi thứ ngay
3. **Sử dụng IDE**: VS Code có IntelliSense tuyệt vời
4. **Đọc error messages**: TypeScript báo lỗi rất chi tiết
5. **Thực hành thường xuyên**: Tạo nhiều file nhỏ để thử nghiệm

### 7. Bài tập thực hành

Tạo file `exercises.ts`:

```typescript
// Bài tập 1: Tạo function tính BMI
function calculateBMI(weight: number, height: number): number {
    return weight / (height * height);
}

// Bài tập 2: Tạo interface cho Student
interface Student {
    id: number;
    name: string;
    grades: number[];
}

function getAverageGrade(student: Student): number {
    const sum = student.grades.reduce((total, grade) => total + grade, 0);
    return sum / student.grades.length;
}

// Test
const student: Student = {
    id: 1,
    name: "Alice",
    grades: [8, 9, 7, 10]
};

console.log("BMI:", calculateBMI(70, 1.75));
console.log("Average grade:", getAverageGrade(student));
```

## Scripts trong package.json

Với cấu hình đã hướng dẫn ở trên, file `package.json` của bạn sẽ có scripts như sau:

```json
{
  "scripts": {
    "start": "node index.js",
    "dev": "ts-node index.ts", 
    "build": "tsc",
    "watch": "tsc --watch",
    "clean": "rm -rf dist"
  }
}
```

### Giải thích các scripts:

- **`dev`**: Chạy TypeScript trực tiếp (dùng khi phát triển)
- **`build`**: Compile TypeScript thành JavaScript  
- **`start`**: Chạy JavaScript đã compile (dùng cho production)
- **`watch`**: Theo dõi và tự động compile khi file thay đổi
- **`clean`**: Xóa thư mục build để làm sạch project

## Development Tools

### 1. ts-node (Chạy TypeScript trực tiếp)
```bash
npm install --save-dev ts-node

# Chạy TypeScript file trực tiếp
npx ts-node src/index.ts
```

### 2. nodemon (Auto restart)
```bash
npm install --save-dev nodemon

# package.json
{
  "scripts": {
    "dev": "nodemon --exec ts-node src/index.ts"
  }
}
```

### 3. concurrently (Chạy nhiều command)
```bash
npm install --save-dev concurrently

# package.json
{
  "scripts": {
    "dev": "concurrently \"tsc --watch\" \"nodemon dist/index.js\""
  }
}
```

## Debugging TypeScript

### 1. VS Code configuration
```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug TypeScript",
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/src/index.ts",
      "runtimeArgs": ["-r", "ts-node/register"],
      "env": {
        "NODE_ENV": "development"
      }
    }
  ]
}
```

### 2. Source Maps
```json
// tsconfig.json
{
  "compilerOptions": {
    "sourceMap": true,
    "inlineSources": true
  }
}
```

## Công cụ hỗ trợ (Tùy chọn nâng cao)

### 1. ESLint - Kiểm tra lỗi code

ESLint giúp phát hiện lỗi và cải thiện chất lượng code.

#### Cài đặt đơn giản
```bash
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

#### Tạo file cấu hình `.eslintrc.json`
```json
{
  "parser": "@typescript-eslint/parser",
  "extends": ["@typescript-eslint/recommended"],
  "rules": {
    "@typescript-eslint/no-unused-vars": "error"
  }
}
```

#### Thêm script vào package.json
```json
{
  "scripts": {
    "lint": "eslint *.ts",
    "lint:fix": "eslint *.ts --fix"
  }
}
```

### 2. Prettier - Format code đẹp

Prettier tự động format code theo chuẩn.

#### Cài đặt
```bash
npm install --save-dev prettier
```

#### Tạo file `.prettierrc`
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2
}
```

## Debugging TypeScript trong VS Code

### 1. Tạo thư mục `.vscode` và file `launch.json`
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug TypeScript",
      "type": "node",
      "request": "launch",
      "program": "${file}",
      "runtimeArgs": ["-r", "ts-node/register"],
      "console": "integratedTerminal"
    }
  ]
}
```

### 2. Cách sử dụng
1. Mở file TypeScript
2. Đặt breakpoint (click vào số dòng)
3. Nhấn F5 hoặc Run > Start Debugging

## Build cho Production

### 1. Compile TypeScript thành JavaScript
```bash
npm run build
```

### 2. Chạy JavaScript đã compile
```bash
npm start
```

### 3. Tối ưu tsconfig.json cho production
```json
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "outDir": "./dist",
    "removeComments": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "exclude": ["**/*.test.ts"]
}
```

## Testing cơ bản với Jest (Nâng cao)

### 1. Cài đặt Jest
```bash
npm install --save-dev jest @types/jest ts-jest
```

### 2. Tạo file `jest.config.js`
```javascript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node'
};
```

### 3. Viết test đơn giản
```typescript
// math.test.ts
function add(a: number, b: number): number {
  return a + b;
}

test('adds 1 + 2 to equal 3', () => {
  expect(add(1, 2)).toBe(3);
});
```

### 4. Chạy test
```bash
npx jest
```

## Checklist cho người mới bắt đầu

### Bắt buộc
- [ ] ✅ Cài đặt Node.js
- [ ] ✅ Cài đặt TypeScript và @types/node
- [ ] ✅ Tạo tsconfig.json với `npx tsc --init`
- [ ] ✅ Tạo file TypeScript đầu tiên
- [ ] ✅ Setup npm scripts (dev, build, start)
- [ ] ✅ Thực hành với các ví dụ cơ bản

### Tùy chọn nâng cao
- [ ] 🔧 Cài đặt ESLint để kiểm tra lỗi
- [ ] 🎨 Cài đặt Prettier để format code
- [ ] 🐛 Setup debugging trong VS Code
- [ ] 🧪 Học testing với Jest

## Tài nguyên học thêm

### Tài liệu chính thức
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - Tài liệu chính thức
- [TypeScript Playground](https://www.typescriptlang.org/play) - Thử nghiệm online
- [VS Code TypeScript](https://code.visualstudio.com/docs/languages/typescript) - Hướng dẫn VS Code

### Khóa học và Tutorial
- [TypeScript for JavaScript Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [Learn TypeScript in Y Minutes](https://learnxinyminutes.com/docs/typescript/)

### Thực hành
1. **Bắt đầu**: Chuyển đổi JavaScript cũ sang TypeScript
2. **Tiếp theo**: Thử các project nhỏ với TypeScript
3. **Nâng cao**: Tích hợp với framework (React, Express.js)

---

🎉 **Chúc bạn học TypeScript vui vẻ!** Hãy bắt đầu với các ví dụ cơ bản và dần dần nâng cao kỹ năng. 