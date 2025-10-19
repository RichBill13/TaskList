 // this component is use to display the list of tasks
 import styles from './TaskList.module.css'
 import { TaskItem } from '../taskItem/TaskItem.jsx'


 export const TaskList = ({taskList,incompletedTasks, editTask, deleteTask,}) => {

    const tasList = taskList.map((task) => (
        <TaskItem key={task.id} task={task} editTask={editTask} deleteTask={deleteTask}/>
    ));

    if (taskList && taskList.length > 0) {
         return (
        <div className="box">
            <h2 className={styles.title}>
            {incompletedTasks > 0 && (
                
                    <>It's remaining <span className="important">{incompletedTasks}</span>  tasks to handle !</>
               
            )}
            {incompletedTasks === 0 &&(
                <>Nice, you have accomplish all your taks !</>
            )}
             </h2> 

            {TaskList && TaskList.length > 0  &&( 
                <ul className={styles.container}>
                    {tasList}
                </ul>
            )}

            
        </div>
    );
    }
    return (
        <div className="box">
            <h2 className={styles.emptystate}>
                hello, you have nothing to do ! enjoy your free time.
            </h2>
        </div>
    );
 };