
const appName = "Task Tracker";
const appVersion = "1.0.0";

const taskTitle = "Learn TypeScript";
const taskDescription = "Practice variables and conditions";

const priority: number = 3;
const estimatedMinutes = 60;

let spentMinutes = 20;
let isCompleted = false;

const remainingMinutes = estimatedMinutes - spentMinutes;
const remainingPercent = (spentMinutes/estimatedMinutes * 100);
const status = isCompleted ? "Completed" : "Not completed";

let priorityLabel: string;

switch(priority) {
    case 1:
        priorityLabel = "Low";
        break;
    case 2:
        priorityLabel = "Medium";
        break;
    case 3:
        priorityLabel = "High";
        break;
    default:
        priorityLabel = "Unknown";
}

console.log(`
${appName} - Version ${appVersion}
--------------------------------

Task: ${taskTitle || "Untitled task"}
Description: ${taskDescription || "No description provided"}

Priority: ${priorityLabel}
Status: ${status}

Estimated time: ${estimatedMinutes}
Spent time: ${spentMinutes}
Remaining time: ${remainingMinutes < 0 ? 0 : remainingMinutes}
Exceeded time: ${remainingMinutes < 0 ? Math.abs(remainingMinutes) : 0}
Remaining percent: ${100 - Math.round(remainingPercent)}%
`);

if (priority === 3 && !isCompleted) {
    console.log("Warning: This task has high Priority!");
}
if (isCompleted) {
    console.log("Great job! This task is completed.");
}else if (remainingMinutes < 0) {
    console.log("Warning: Estimated time exceeded!");
} else if (remainingMinutes === 0) {
    console.log("Warning: No estimated time remaining!");
}






const tasks: string[] = [
    "Learn TypeScript",
    "Practice CSS"
]

function addTask(title: string): void {
    if (taskExists(title)) {
        console.log("Task already exists");
        return;
    }

    tasks.push(title);
    console.log(`Task added: ${title}`);
}

function removeTask(title: string): void {
    const index = tasks.indexOf(title);

    if (index === -1) {
        console.log("Task not found");
        return;
    }

    tasks.splice(index, 1);
    console.log(`Task removed: ${title}`);
}

function taskExists(title: string): boolean {
    return tasks.includes(title);
}

function displayTasks(): void {
    console.log(`
********************
    TASK TRACKER
********************
`);

    if (tasks.length === 0) {
        console.log("No tasks available");
    } else {
        tasks.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }
}

addTask("Learn React");
removeTask("Learn React");
addTask("Learn React");
console.log(taskExists("Learn React"));
displayTasks();