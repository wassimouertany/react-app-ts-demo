import type { TaskType, TaskAddType } from "../types/index"

let tasks: TaskType[] = [
    {
        _id: "1",
        title: "Learn html",
        duration: 60,
    },
    {
        _id: "2",
        title: "Learn react",
        duration: 30,
    },
    {
        _id: "3",
        title: "Learn node",
        duration: 50,
    },
]




function delay(ms:number) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

export const fetchTasks = async () => {
    await delay(3000)
    // throw new Error("No tasks")
    return tasks
}
export const fetchTasksByFilter = async (searchValue:string) => {
    await delay(1000)
    return tasks.filter((task) => task.title.includes(searchValue))
}

export const fetchTaskById = async (id:string) => {
    await delay(1000)
    const task = tasks.find((task) => task._id === id)
    return task
}

export const addTask = async (task:TaskAddType) => {
    await delay(1000)
    const newTask: TaskType = {
        _id: Math.random().toString(),
        title: task.title,
        duration: task.duration,
    }

    tasks = tasks.concat(newTask)
    return newTask
}

export const deleteTask = async (id:string) => {
    await delay(1000)
    tasks = tasks.filter((task) => task._id !== id)
}

export const updateTask = async (id:string, taskToUpdate:Partial<TaskAddType>) => {
    await delay(1000)
    let updatedTask :TaskType | undefined ;
    tasks = tasks.map((task) => {
        if (task._id === id) {
            updatedTask = { ...task, ...taskToUpdate }
            return updatedTask
        }
        return task
    })

    return updatedTask
}