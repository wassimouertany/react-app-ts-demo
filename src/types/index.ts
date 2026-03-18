export type TaskAddType = {
    title: string;
    duration: number;
}
export type TaskType =  TaskAddType & {
    _id: string;
}