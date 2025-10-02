/**
 * Practical TypeScript Project Example
 * 
 * This file demonstrates all major TypeScript concepts in a real-world scenario:
 * A Task Management System with Users, Tasks, and Projects
 */

// ===============================
// 1. ENUMS - Status and Priority
// ===============================

enum TaskStatus {
    TODO = "todo",
    IN_PROGRESS = "in_progress",
    REVIEW = "review",
    DONE = "done"
}

enum TaskPriority {
    LOW = "low",
    MEDIUM = "medium",
    HIGH = "high",
    URGENT = "urgent"
}

enum UserRole {
    ADMIN = "admin",
    PROJECT_MANAGER = "project_manager",
    DEVELOPER = "developer",
    VIEWER = "viewer"
}

// ===============================
// 2. INTERFACES - Data Structures
// ===============================

interface User {
    readonly id: number;
    name: string;
    email: string;
    role: UserRole;
    isActive: boolean;
    joinedAt: Date;
    avatar?: string; // Optional property
}

interface Task {
    readonly id: number;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    assignedTo?: User;
    createdBy: User;
    projectId: number;
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
    tags: string[];
}

interface Project {
    readonly id: number;
    name: string;
    description: string;
    owner: User;
    members: User[];
    tasks: Task[];
    createdAt: Date;
    deadline?: Date;
}

// ===============================
// 3. TYPE ALIASES - Utility Types
// ===============================

type TaskId = number;
type UserId = number;
type ProjectId = number;

// Union types for API responses
type ApiResponse<T> = {
    success: true;
    data: T;
} | {
    success: false;
    error: string;
    code: number;
};

// Task creation payload (omit readonly fields)
type CreateTaskPayload = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;

// Task update payload (partial of main fields)
type UpdateTaskPayload = Partial<Pick<Task, 'title' | 'description' | 'status' | 'priority' | 'assignedTo' | 'dueDate'>>;

// ===============================
// 4. CLASSES - Business Logic
// ===============================

class TaskManager {
    private tasks: Task[] = [];
    private nextId: number = 1;

    // Generic method with constraints
    createTask<T extends CreateTaskPayload>(payload: T): Task {
        const task: Task = {
            id: this.nextId++,
            ...payload,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        this.tasks.push(task);
        return task;
    }

    // Method with union types and type guards
    updateTask(id: TaskId, updates: UpdateTaskPayload): ApiResponse<Task> {
        const taskIndex = this.tasks.findIndex(task => task.id === id);

        if (taskIndex === -1) {
            return {
                success: false,
                error: "Task not found",
                code: 404
            };
        }

        const task = this.tasks[taskIndex];
        const updatedTask: Task = {
            ...task,
            ...updates,
            updatedAt: new Date()
        };

        this.tasks[taskIndex] = updatedTask;

        return {
            success: true,
            data: updatedTask
        };
    }

    // Method with type narrowing
    getTasksByStatus(status: TaskStatus): Task[] {
        return this.tasks.filter(task => task.status === status);
    }

    // Method with optional parameters and default values
    getTasksByPriority(priority: TaskPriority, includeCompleted: boolean = false): Task[] {
        return this.tasks.filter(task => {
            const matchesPriority = task.priority === priority;
            const isCompleted = task.status === TaskStatus.DONE;

            return matchesPriority && (includeCompleted || !isCompleted);
        });
    }

    // Method with array methods and type safety
    getTaskStatistics(): Record<TaskStatus, number> {
        return this.tasks.reduce((stats, task) => {
            stats[task.status] = (stats[task.status] || 0) + 1;
            return stats;
        }, {} as Record<TaskStatus, number>);
    }
}

// ===============================
// 5. UTILITY FUNCTIONS
// ===============================

// Function with type guards
function isUser(obj: unknown): obj is User {
    return (
        typeof obj === 'object' &&
        obj !== null &&
        typeof (obj as User).id === 'number' &&
        typeof (obj as User).name === 'string' &&
        typeof (obj as User).email === 'string' &&
        Object.values(UserRole).includes((obj as User).role)
    );
}

// Function with generics and constraints
function createApiResponse<T>(data: T): ApiResponse<T> {
    return {
        success: true,
        data
    };
}

// Function with overloads
function formatDate(date: Date): string;
function formatDate(date: Date, format: 'short' | 'long'): string;
function formatDate(date: Date, format: 'short' | 'long' = 'short'): string {
    if (format === 'long') {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    return date.toLocaleDateString();
}

// Higher-order function with types
function withPermissionCheck<T extends any[], R>(
    requiredRole: UserRole,
    fn: (...args: T) => R
): (user: User, ...args: T) => R | never {
    return (user: User, ...args: T): R | never => {
        if (!hasPermission(user, requiredRole)) {
            throw new Error('Insufficient permissions');
        }
        return fn(...args);
    };
}

// ===============================
// 6. ADVANCED PATTERNS
// ===============================

// Mapped types
type TaskStatusMap = {
    [K in TaskStatus]: string;
};

const statusLabels: TaskStatusMap = {
    [TaskStatus.TODO]: 'To Do',
    [TaskStatus.IN_PROGRESS]: 'In Progress',
    [TaskStatus.REVIEW]: 'Under Review',
    [TaskStatus.DONE]: 'Completed'
};

// Conditional types
type TaskWithAssignee<T> = T extends { assignedTo: infer U }
    ? U extends User
    ? T
    : never
    : never;

// Template literal types
type TaskEventType = `task:${TaskStatus}`;
type UserEventType = `user:${'login' | 'logout' | 'register'}`;
type EventType = TaskEventType | UserEventType;

// ===============================
// 7. HELPER FUNCTIONS
// ===============================

function hasPermission(user: User, requiredRole: UserRole): boolean {
    const roleHierarchy: Record<UserRole, number> = {
        [UserRole.VIEWER]: 0,
        [UserRole.DEVELOPER]: 1,
        [UserRole.PROJECT_MANAGER]: 2,
        [UserRole.ADMIN]: 3
    };

    return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
}

function calculateTaskProgress(tasks: Task[]): number {
    if (tasks.length === 0) return 0;

    const completedTasks = tasks.filter(task => task.status === TaskStatus.DONE).length;
    return Math.round((completedTasks / tasks.length) * 100);
}

// Function with error handling
function safeParseUser(data: unknown): User | null {
    try {
        if (isUser(data)) {
            return data;
        }
        return null;
    } catch (error) {
        console.error('Failed to parse user:', error);
        return null;
    }
}

// ===============================
// 8. USAGE EXAMPLES
// ===============================

// Create some sample users
const admin: User = {
    id: 1,
    name: "Admin User",
    email: "admin@example.com",
    role: UserRole.ADMIN,
    isActive: true,
    joinedAt: new Date('2023-01-01')
};

const developer: User = {
    id: 2,
    name: "John Developer",
    email: "john@example.com",
    role: UserRole.DEVELOPER,
    isActive: true,
    joinedAt: new Date('2023-02-01')
};

// Initialize task manager
const taskManager = new TaskManager();

// Create tasks
const task1 = taskManager.createTask({
    title: "Implement user authentication",
    description: "Add JWT-based authentication system",
    status: TaskStatus.TODO,
    priority: TaskPriority.HIGH,
    assignedTo: developer,
    createdBy: admin,
    projectId: 1,
    dueDate: new Date('2024-02-15'),
    tags: ['backend', 'security']
});

const task2 = taskManager.createTask({
    title: "Design landing page",
    description: "Create responsive landing page design",
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.MEDIUM,
    assignedTo: developer,
    createdBy: admin,
    projectId: 1,
    tags: ['frontend', 'design']
});

// Update task
const updateResult = taskManager.updateTask(task1.id, {
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.URGENT
});

if (updateResult.success) {
    console.log('Task updated:', updateResult.data);
} else {
    console.error('Update failed:', updateResult.error);
}

// Get tasks by status
const todoTasks = taskManager.getTasksByStatus(TaskStatus.TODO);
const inProgressTasks = taskManager.getTasksByStatus(TaskStatus.IN_PROGRESS);

// Get task statistics
const stats = taskManager.getTaskStatistics();
console.log('Task statistics:', stats);

// Permission-protected function
const protectedCreateTask = withPermissionCheck(
    UserRole.PROJECT_MANAGER,
    (payload: CreateTaskPayload) => taskManager.createTask(payload)
);

try {
    const newTask = protectedCreateTask(admin, {
        title: "Review code",
        description: "Review pull request #123",
        status: TaskStatus.TODO,
        priority: TaskPriority.LOW,
        createdBy: admin,
        projectId: 1,
        tags: ['review']
    });
    console.log('Protected task created:', newTask);
} catch (error) {
    console.error('Permission denied:', error);
}

// Format dates
console.log('Short date:', formatDate(new Date()));
console.log('Long date:', formatDate(new Date(), 'long'));

// Safe parsing
const userData = { id: 1, name: "Test", email: "test@example.com", role: UserRole.DEVELOPER };
const parsedUser = safeParseUser(userData);
console.log('Parsed user:', parsedUser);

// ===============================
// 9. EXPORT FOR MODULE USAGE
// ===============================

export {
    TaskStatus,
    TaskPriority,
    UserRole,
    TaskManager,
    type User,
    type Task,
    type Project,
    type ApiResponse,
    type CreateTaskPayload,
    type UpdateTaskPayload,
    isUser,
    hasPermission,
    calculateTaskProgress,
    formatDate
};

// ===============================
// 10. DEMONSTRATION SUMMARY
// ===============================

/*
This example demonstrates:

✅ Enums - TaskStatus, TaskPriority, UserRole
✅ Interfaces - User, Task, Project
✅ Type Aliases - TaskId, ApiResponse, CreateTaskPayload
✅ Classes - TaskManager with methods
✅ Generics - createTask<T>, ApiResponse<T>
✅ Union Types - ApiResponse success/error
✅ Utility Types - Omit, Partial, Pick, Record
✅ Type Guards - isUser function
✅ Function Overloads - formatDate
✅ Optional Properties - avatar?, dueDate?
✅ Readonly Properties - id fields
✅ Array Methods - filter, reduce, find
✅ Type Narrowing - in conditional statements
✅ Higher-order Functions - withPermissionCheck
✅ Template Literal Types - EventType
✅ Mapped Types - TaskStatusMap
✅ Error Handling - try/catch with types
✅ Module Exports - for reusability

Best practices shown:
- Consistent naming conventions
- Type safety throughout
- Proper error handling
- Separation of concerns
- Documentation comments
- Real-world usage patterns
*/ 