//this component will handle the input of new tasks
import { useState } from "react";
import styles from './TaskInput.module.css';

export const TaskInput = ({addTask}) => {

    const [taskTitle, setTaskTitle] = useState("");

    const handleInputChange = (event) => {
        setTaskTitle(event.target.value);
    };

    const handleAddTask = (event) => {
        event.preventDefault();
        if (taskTitle.trim()){
             addTask(taskTitle);
             setTaskTitle("");
        }
    };

    return (
        <div className={`box ${styles.element}`}>
            <h2 className={styles.title}>Add your first task!</h2>
            <form className={styles.container} onSubmit={handleAddTask}>
                <input
                    type="text"
                    className={styles.input}
                    placeholder="give a title to yout task"
                    onChange={handleInputChange}
                    value={taskTitle}
                />
                <button className="button-primary" type="submit">
                    Add 
                </button>

            </form>
        </div>
    );
};