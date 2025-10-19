//the main component who display all tasks
import { useEffect, useState } from "react";
import { Header } from "./header/Header.jsx"
import { TaskInput } from "./taskInput/TaskInput.jsx"
import { TaskList } from "./taskList/TaskList.jsx"
import {Footer} from "./footer/Footer.jsx"

export const TaskContainer = () => {

    const [taskList, setTasksList] = useState(() => {
        try {
            const saved = localStorage.getItem("tasks");
            return saved ?  JSON.parse(saved) : [];
        } catch (error) {
            console.error("erreur lors du parsing localstorage", error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(taskList));
    }, [taskList]);

    const addTask = (title) => {
        const newTask = {
            id: taskList.length ? taskList[taskList.length - 1].id + 1 : 1,
            title: title,
            completed: false,
        };
        setTasksList([...taskList, newTask]);
    };

    const editTask = (id, completedValue) => {
        setTasksList( 
            taskList.map((task) => 
                task.id === id ? { ...task, completed: completedValue} : task
            )
        )
    };

    const deleteTask = (id) => {
        setTasksList(taskList.filter((task) => task.id !== id));
    };

    const getTaskcounts = () => {
        const completedTasks = taskList.filter((task) => task.completed).length;
        const incompletedTasks = taskList.length - completedTasks;
            return {
                completedTasks,
                incompletedTasks,
            }
    }

    const { completedTasks, incompletedTasks } = getTaskcounts();
    console.log(completedTasks, incompletedTasks);

    return (

        <main>
            <Header/>
            <TaskInput addTask={addTask}/>
            <TaskList  taskList={taskList} deleteTask={deleteTask} editTask={editTask} incompletedTasks={incompletedTasks}/>
            <Footer completedTasks={completedTasks}/>
        </main>
    )
};