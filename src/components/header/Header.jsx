//this is for the header of the app
import styles from './Header.module.css'
import reactLogo from '../../assets/task2.png'

export const Header = ({darkMode, toggleDarkMode}) => {
    return (
        <div className={styles.container}>
            <div className={styles.titleContainer}>
                <img src={reactLogo} alt="logo" width={50} height={50}/>
                <h1>TaskList</h1>
                <div className="color-gray">
                    <code>Step after step, follow the flux.</code>
                </div>
            </div>
            <code className="color-primary">
                v.1.0
            </code>
        </div>
    );
};

