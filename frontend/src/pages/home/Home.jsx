import TaskList from "../../components/tasklist/TaskList";
import { useDarkMode } from "../../context/DarkModeContext";
import "./Home.css";

function Home() {
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={`home-wrapper ${darkMode ? "dark-mode" : ""}`}>
      <button className="darkModeToggle" onClick={toggleDarkMode}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <TaskList />
    </div>
  );
}

export default Home;
