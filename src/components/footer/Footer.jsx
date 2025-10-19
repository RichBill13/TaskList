 //here is the footer of the app
 import styles from './Footer.module.css';

 export const Footer = ({completedTasks}) => {
   if (completedTasks) {
       return (
       <footer>
          <code className={styles.footer}>
            with TaskList you've kill<span className="important"> {completedTasks} </span>  task
            {completedTasks > 1 ? "s" : ""} !
          </code>
       </footer>
    );
   }
   
    return <></>   
 };