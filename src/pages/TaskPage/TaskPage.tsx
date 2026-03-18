import TaskForm from "../../components/taskForm/TaskForm.jsx";
import Task from "../../components/task/Task.jsx";
import TasksList from "../../components/tasksList/TasksList.jsx";
import { useState } from "react";
import * as api from "../../services/tasks.service";
import { useEffect } from "react";

function TaskPage() {

    const steps = ["Entrer a title", "Click on add button"];

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);

    const [tasks, setTasks] = useState([]);

    // 2éme forme
    useEffect(() => {
        async function fetchTasks() {
            setLoading(true);
            try {
                const tasks = await api.fetchTasks();
                setTasks(tasks);
                setLoading(false);
                setError(false);
            } catch (error) {
                setError(true);
                setLoading(false);
            }
        }
        fetchTasks();
    }, []);


    const [searchValue, setSearchValue] = useState("")

    //3ème forme de useEffect
    // useEffect(() => {
    //   const fetchData = async () => {
    //     setLoading(true)
    //     if (searchValue.length === 0) {
    //       console.log("tasks empty")
    //       setTasks([])
    //       setLoading(false)
    //     } else {
    //       const result = await api.fetchTasksByFilter(searchValue)
    //       console.log("tasks form api : " + searchValue)
    //       setTasks(result)
    //       setLoading(false)
    //     }
    //   }
    //   console.log("searchValue", searchValue)
    //   fetchData()
    // }, [searchValue])

    // // 4ème forme de useEffect
    // useEffect(() => {
    //   let didCancel = false
    //   const fetchData = async () => {
    //     setLoading(true)
    //     if (!searchValue) {
    //       setTasks([])
    //       setLoading(false)
    //     } else {
    //       const result = await api.fetchTasksByFilter(searchValue)
    //       if (!didCancel) {
    //         console.log("result: ", searchValue)

    //         setTasks(result)
    //         setLoading(false)
    //       }
    //     }
    //   }
    // //   console.log("useEffect:", searchValue)
    //   fetchData()

    //   return () => {
    //     console.log("cleanup: ", searchValue)
    //     didCancel = true
    //   }
    // }, [searchValue])

    async function addTask(title, duration) {
        const newTask = await api.addTask({title, duration});


        const newTasks = [...tasks, newTask];
        setTasks(newTasks);

    }


    async function updateTask(id, title, duration) {
        const updatedTask = await api.updateTask(id, title, duration);

        const newTasks = tasks.map((task) => {
            if (task._id === id) {
                return updatedTask;
            }
            return task;
        });
        setTasks(newTasks);
    }

    async function deleteTask(id) {
        await api.deleteTask(id);
        const newTasks = tasks.filter((tasks) =>
            tasks._id !== id
        );
        setTasks(newTasks);
    }

    const [isVisible, setIsVisible] = useState(true);
    function toggleVisibility(e) {
        console.log(e);
        setIsVisible(!isVisible);
    }

    return (
        <div className="taskPage">
            <ul>
                {steps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ul>
            <button onClick={toggleVisibility}>Toggle Visibility</button>
            <button onClick={(e) => toggleVisibility(e)}>Toggle Visibility</button>
            <TaskForm addTask={addTask} />
            <input
                type="text"
                name="title"
                value={searchValue}
                onChange={(e) => {
                    setSearchValue(e.target.value)
                }}
            />
            
            {error && <div> Error...</div>}
            {loading && <div> loading...</div>}
            {!loading && isVisible &&
                <TasksList myTasks={tasks} deleteTask={deleteTask} updateTask={updateTask} />


            }
        </div>
    );
}

export default TaskPage;