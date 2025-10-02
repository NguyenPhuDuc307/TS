# TypeScript Introduction

## TypeScript là gì?

TypeScript là một ngôn ngữ lập trình được phát triển bởi Microsoft, mở rộng JavaScript bằng cách thêm định nghĩa kiểu tĩnh. TypeScript được compile thành JavaScript thuần, có thể chạy trên bất kỳ môi trường nào hỗ trợ JavaScript.

## Đặc điểm chính của TypeScript

### 1. Static Type Checking
```typescript
// JavaScript - Không có type checking
function greet(name) {
    return "Hello, " + name;
}

// TypeScript - Có type checking
function greet(name: string): string {
    return "Hello, " + name;
}
```

### 2. Enhanced IDE Support
- **IntelliSense**: Gợi ý code thông minh
- **Auto-completion**: Tự động hoàn thành code
- **Refactoring**: Đổi tên biến, function an toàn
- **Navigation**: Nhảy đến definition dễ dàng

### 3. Modern JavaScript Features
TypeScript hỗ trợ các tính năng ES6+ và có thể compile xuống các phiên bản JavaScript cũ hơn.

```typescript
// ES6+ Features
const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 }
];

// Arrow functions
const getNames = () => users.map(user => user.name);

// Destructuring
const [firstUser, secondUser] = users;

// Template literals
const message = `Hello ${firstUser.name}!`;
```

## Tại sao nên học TypeScript?

### 1. Phát hiện lỗi sớm
```typescript
// Lỗi sẽ được phát hiện tại compile time
function calculateArea(width: number, height: number): number {
    return width * height;
}

// Error: Argument of type 'string' is not assignable to parameter of type 'number'
// calculateArea("10", "20");
```

### 2. Code dễ đọc và maintain
```typescript
interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function updateUser(user: User): User {
    // Code trở nên rõ ràng hơn về input và output
    return { ...user, isActive: true };
}
```

### 3. Tăng năng suất lập trình
- Refactoring an toàn
- Documentation tự động
- Tìm kiếm và thay thế chính xác
- Ít bug hơn trong production

### 4. Hỗ trợ team work tốt hơn
```typescript
// Interface giúp team hiểu rõ structure của data
interface APIResponse<T> {
    data: T;
    status: number;
    message: string;
}

// Function signature rõ ràng
function fetchUserData(userId: number): Promise<APIResponse<User>> {
    // Implementation
}
```

## Khi nào nên sử dụng TypeScript?

### ✅ Nên sử dụng khi:
- Dự án lớn với nhiều developer
- Cần maintain code lâu dài
- Làm việc với API phức tạp
- Muốn giảm thiểu runtime errors
- Team có kinh nghiệm với typed languages

### ❌ Có thể không cần khi:
- Prototype nhanh
- Dự án nhỏ, đơn giản
- Team chưa có kinh nghiệm
- Deadline gấp

## So sánh TypeScript vs JavaScript

| Tiêu chí        | JavaScript | TypeScript              |
| --------------- | ---------- | ----------------------- |
| Type checking   | Runtime    | Compile time            |
| Learning curve  | Dễ học     | Cần học thêm về types   |
| IDE support     | Cơ bản     | Rất tốt                 |
| Error detection | Runtime    | Compile time            |
| Code size       | Nhỏ hơn    | Lớn hơn (trước compile) |
| Browser support | Native     | Cần compile             |

## Ecosystem TypeScript

### Frameworks hỗ trợ TypeScript
- **Angular**: TypeScript by default
- **React**: Hỗ trợ tốt với TypeScript
- **Vue.js**: Hỗ trợ TypeScript từ v3
- **Node.js**: Chạy được với ts-node
- **Express**: Có @types/express

### Tools và Libraries
- **Compiler**: `tsc` (TypeScript Compiler)
- **Linters**: ESLint với TypeScript rules
- **Testing**: Jest, Mocha với TypeScript
- **Bundlers**: Webpack, Vite, esbuild

## Ví dụ thực tế

### Trước khi dùng TypeScript
```javascript
// user.js
function createUser(name, email, age) {
    return {
        name: name,
        email: email,
        age: age,
        isActive: true
    };
}

function validateUser(user) {
    if (!user.name || !user.email) {
        throw new Error("Invalid user");
    }
    // Không biết chính xác user có những field gì
}
```

### Sau khi dùng TypeScript
```typescript
// user.ts
interface User {
    name: string;
    email: string;
    age: number;
    isActive: boolean;
}

function createUser(name: string, email: string, age: number): User {
    return {
        name,
        email,
        age,
        isActive: true
    };
}

function validateUser(user: User): void {
    if (!user.name || !user.email) {
        throw new Error("Invalid user");
    }
    // Biết chính xác user có những field gì
    // IDE sẽ gợi ý tất cả properties
}
```

## Roadmap học TypeScript

1. **Cơ bản**: Types, Interfaces, Classes
2. **Trung bình**: Generics, Utility Types, Advanced Types
3. **Nâng cao**: Decorators, Mapped Types, Conditional Types
4. **Thực tế**: Xây dựng project với TypeScript

## Tài liệu tham khảo
- [TypeScript Official Website](https://www.typescriptlang.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [TypeScript Playground](https://www.typescriptlang.org/play) 