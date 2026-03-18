import Task from "../task/Task";
import type { TaskType } from "../../types/index";

type TasksListProps = {
    myTasks: TaskType[];
    deleteTask: (id: string) => void;
    updateTask: (id: string, title: string, duration: number) => void;
};
function TasksList(props: TasksListProps) {

    return (
        <div className="tasksList">
            {props.myTasks.map((task) => (
                <Task key={task._id} _id={task._id} title={task.title} duration={task.duration} deleteTask={props.deleteTask} updateTask={props.updateTask} />
            ))}

        </div>

    )




}
export default TasksList;