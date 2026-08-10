import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import { useState } from "react";

function App() {
  // =========================
  // LOGIN
  // =========================

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    if (
      username.trim() === "admin" &&
      password === "admin@123"
    ) {
      localStorage.setItem("isLoggedIn", "true");
      setIsLoggedIn(true);
      setLoginError("");
      setUsername("");
      setPassword("");
    } else {
      setLoginError("Invalid username or password.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setLoginError("");
    setUsername("");
    setPassword("");
  };

  // =========================
  // LEARNING STATE
  // =========================

  const [progress, setProgress] = useState(() => {
    return Number(localStorage.getItem("progress")) || 25;
  });

  const [streak, setStreak] = useState(() => {
    return Number(localStorage.getItem("streak")) || 0;
  });

  const [projects, setProjects] = useState(() => {
    return Number(localStorage.getItem("projects")) || 0;
  });

  const [skills, setSkills] = useState(() => {
    return Number(localStorage.getItem("skills")) || 0;
  });

  // =========================
  // TASKS
  // =========================

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            id: 1,
            title: "Learn React basics",
            priority: "High",
            completed: false,
          },
          {
            id: 2,
            title: "Practice JavaScript",
            priority: "Medium",
            completed: false,
          },
          {
            id: 3,
            title: "Build a mini project",
            priority: "Low",
            completed: false,
          },
        ];
  });

  // =========================
  // ACTIVITIES
  // =========================

  const [activities, setActivities] = useState(() => {
    const savedActivities =
      localStorage.getItem("activities");

    return savedActivities
      ? JSON.parse(savedActivities)
      : [];
  });

  const [newTask, setNewTask] = useState("");
  const [newPriority, setNewPriority] =
    useState("Medium");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("Newest");

  // =========================
  // ACTIVITY FUNCTION
  // =========================

  const addActivity = (icon, text) => {
    const activity = {
      id: Date.now(),
      icon,
      text,
      time: new Date().toLocaleTimeString(
        "en-IN",
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      ),
    };

    setActivities((current) => {
      const updated = [
        activity,
        ...current,
      ].slice(0, 8);

      localStorage.setItem(
        "activities",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  // =========================
  // LEARNING
  // =========================

  const startLearning = () => {
    setProgress((current) => {
      const updated = Math.min(
        current + 10,
        100
      );

      localStorage.setItem(
        "progress",
        updated
      );

      return updated;
    });

    setStreak((current) => {
      const updated = current + 1;

      localStorage.setItem(
        "streak",
        updated
      );

      return updated;
    });

    addActivity(
      "📚",
      "Started a learning session"
    );
  };

  // =========================
  // PROJECT
  // =========================

  const addProject = () => {
    setProjects((current) => {
      const updated = current + 1;

      localStorage.setItem(
        "projects",
        updated
      );

      return updated;
    });

    addActivity(
      "💻",
      "Added a new project"
    );
  };

  // =========================
  // SKILL
  // =========================

  const addSkill = () => {
    setSkills((current) => {
      const updated = current + 1;

      localStorage.setItem(
        "skills",
        updated
      );

      return updated;
    });

    addActivity(
      "🧠",
      "Added a new skill"
    );
  };

  // =========================
  // ADD TASK
  // =========================

  const addTask = () => {
    if (!newTask.trim()) {
      return;
    }

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      priority: newPriority,
      completed: false,
    };

    const updated = [
      ...tasks,
      task,
    ];

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );

    addActivity(
      "📝",
      `Added task "${task.title}"`
    );

    setNewTask("");
    setNewPriority("Medium");
  };

  // =========================
  // TOGGLE TASK
  // =========================

  const toggleTask = (id) => {
    const selected = tasks.find(
      (task) => task.id === id
    );

    if (!selected) {
      return;
    }

    const updated = tasks.map(
      (task) =>
        task.id === id
          ? {
              ...task,
              completed:
                !task.completed,
            }
          : task
    );

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );

    addActivity(
      selected.completed
        ? "↩️"
        : "✅",
      selected.completed
        ? `Marked "${selected.title}" as pending`
        : `Completed "${selected.title}"`
    );
  };

  // =========================
  // DELETE TASK
  // =========================

  const deleteTask = (id) => {
    const selected = tasks.find(
      (task) => task.id === id
    );

    if (!selected) {
      return;
    }

    const updated = tasks.filter(
      (task) => task.id !== id
    );

    setTasks(updated);

    localStorage.setItem(
      "tasks",
      JSON.stringify(updated)
    );

    addActivity(
      "🗑️",
      `Deleted "${selected.title}"`
    );
  };

  // =========================
  // RESET DASHBOARD
  // =========================

  const resetDashboard = () => {
    const defaultTasks = [
      {
        id: 1,
        title: "Learn React basics",
        priority: "High",
        completed: false,
      },
      {
        id: 2,
        title: "Practice JavaScript",
        priority: "Medium",
        completed: false,
      },
      {
        id: 3,
        title: "Build a mini project",
        priority: "Low",
        completed: false,
      },
    ];

    localStorage.removeItem("progress");
    localStorage.removeItem("streak");
    localStorage.removeItem("projects");
    localStorage.removeItem("skills");
    localStorage.removeItem("tasks");
    localStorage.removeItem("activities");

    setProgress(25);
    setStreak(0);
    setProjects(0);
    setSkills(0);
    setTasks(defaultTasks);
    setActivities([]);
    setSearchTerm("");
    setFilter("All");
    setSortBy("Newest");
  };

  // =========================
  // TASK STATS
  // =========================

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks =
    totalTasks - completedTasks;

  const taskPercentage =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks /
            totalTasks) *
            100
        );

  // =========================
  // FILTER
  // =========================

  const filteredTasks = tasks.filter(
    (task) => {
      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      let matchesFilter = true;

      if (filter === "Pending") {
        matchesFilter =
          !task.completed;
      }

      if (filter === "Completed") {
        matchesFilter =
          task.completed;
      }

      if (filter === "High") {
        matchesFilter =
          task.priority === "High";
      }

      if (filter === "Medium") {
        matchesFilter =
          task.priority === "Medium";
      }

      if (filter === "Low") {
        matchesFilter =
          task.priority === "Low";
      }

      return (
        matchesSearch &&
        matchesFilter
      );
    }
  );

  // =========================
  // SORT
  // =========================

  const sortedTasks = [
    ...filteredTasks,
  ].sort((a, b) => {
    if (sortBy === "Newest") {
      return b.id - a.id;
    }

    if (sortBy === "Oldest") {
      return a.id - b.id;
    }

    const priority = {
      High: 3,
      Medium: 2,
      Low: 1,
    };

    if (
      sortBy === "High" ||
      sortBy === "Medium"
    ) {
      return (
        priority[b.priority] -
        priority[a.priority]
      );
    }

    if (sortBy === "Low") {
      return (
        priority[a.priority] -
        priority[b.priority]
      );
    }

    if (sortBy === "A-Z") {
      return a.title.localeCompare(
        b.title
      );
    }

    return 0;
  });

  // =========================
  // LOGIN UI
  // =========================

  if (!isLoggedIn) {
    return (
      <div className="login-page">

        <div className="login-card">

          <div className="login-logo">
            AI
          </div>

          <h1>
            Welcome to AI-PLOS
          </h1>

          <p>
            Login to access your
            learning dashboard.
          </p>

          <form onSubmit={handleLogin}>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(event) =>
                setUsername(
                  event.target.value
                )
              }
              autoComplete="username"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event) =>
                setPassword(
                  event.target.value
                )
              }
              autoComplete="current-password"
            />

            {loginError && (
              <p className="login-error">
                {loginError}
              </p>
            )}

            <button type="submit">
              🔐 Login
            </button>

          </form>

        </div>

      </div>
    );
  }

  // =========================
  // MAIN UI
  // =========================

  return (
    <div className="app">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN AREA */}
      <div className="app-content">

        {/* HEADER */}
        <Header onLogout={handleLogout} />

        <main>

          {/* =========================
              WELCOME
          ========================= */}

          <section
            className="welcome-card"
            id="dashboard"
          >
            <h2>
              Welcome to AI-PLOS 👋
            </h2>

            <p>
              Your Personal Learning
              Operating System. Track your
              learning, manage tasks, build
              projects and improve your
              technical skills consistently.
            </p>
          </section>

          {/* =========================
              QUICK STATS
          ========================= */}

          <section className="quick-stats">

            <div className="quick-stat-card">

              <div className="quick-stat-icon blue">
                📚
              </div>

              <div>
                <span>
                  Learning Progress
                </span>

                <strong>
                  {progress}%
                </strong>
              </div>

            </div>

            <div className="quick-stat-card">

              <div className="quick-stat-icon purple">
                📝
              </div>

              <div>
                <span>
                  Total Tasks
                </span>

                <strong>
                  {totalTasks}
                </strong>
              </div>

            </div>

            <div className="quick-stat-card">

              <div className="quick-stat-icon green">
                ✅
              </div>

              <div>
                <span>
                  Completed Tasks
                </span>

                <strong>
                  {completedTasks}
                </strong>
              </div>

            </div>

            <div className="quick-stat-card">

              <div className="quick-stat-icon orange">
                🔥
              </div>

              <div>
                <span>
                  Daily Streak
                </span>

                <strong>
                  {streak} Days
                </strong>
              </div>

            </div>

          </section>

          {/* =========================
              DASHBOARD GRID
          ========================= */}

          <div className="dashboard-grid">

            {/* LEARNING */}

            <section
              className="dashboard-card"
              id="learning"
            >

              <h3>
                📚 Learning Progress
              </h3>

              <p>
                Track your overall learning
                progress.
              </p>

              <div className="progress-bar">

                <div
                  className="progress-fill"
                  style={{
                    width:
                      `${progress}%`,
                  }}
                />

              </div>

              <strong>
                {progress}% Completed
              </strong>

              <br />

              <button
                onClick={startLearning}
              >
                Start Learning
              </button>

            </section>

            {/* PROJECTS */}

            <section
              className="dashboard-card"
              id="projects"
            >

              <h3>
                💻 Projects
              </h3>

              <p>
                Build practical projects
                and improve your portfolio.
              </p>

              <h2>
                {projects}
              </h2>

              <button
                onClick={addProject}
              >
                + Add Project
              </button>

            </section>

            {/* SKILLS */}

            <section
              className="dashboard-card"
              id="skills"
            >

              <h3>
                🧠 Skills
              </h3>

              <p>
                Develop technical and
                problem-solving skills.
              </p>

              <h2>
                {skills}
              </h2>

              <button
                onClick={addSkill}
              >
                + Add Skill
              </button>

            </section>

            {/* STREAK */}

            <section className="dashboard-card">

              <h3>
                🔥 Daily Streak
              </h3>

              <p>
                Keep learning every day.
              </p>

              <h2>
                {streak} Days
              </h2>

              <button
                onClick={startLearning}
              >
                Start Learning
              </button>

            </section>

          </div>

          {/* =========================
              ANALYTICS
          ========================= */}

          <section
            className="analytics-section"
            id="analytics"
          >

            <div className="analytics-header">

              <div>

                <h2>
                  📊 Progress Overview
                </h2>

                <p>
                  Track your overall
                  learning performance.
                </p>

              </div>

            </div>

            <div className="analytics-grid">

              {/* LEARNING */}

              <div className="analytics-card">

                <div className="analytics-card-top">

                  <span className="analytics-icon blue">
                    📚
                  </span>

                  <span>
                    Learning
                  </span>

                </div>

                <strong>
                  {progress}%
                </strong>

                <div className="analytics-progress">

                  <div
                    className="analytics-progress-fill blue-fill"
                    style={{
                      width:
                        `${progress}%`,
                    }}
                  />

                </div>

                <small>
                  Overall learning progress
                </small>

              </div>

              {/* TASKS */}

              <div className="analytics-card">

                <div className="analytics-card-top">

                  <span className="analytics-icon green">
                    ✅
                  </span>

                  <span>
                    Tasks
                  </span>

                </div>

                <strong>
                  {taskPercentage}%
                </strong>

                <div className="analytics-progress">

                  <div
                    className="analytics-progress-fill green-fill"
                    style={{
                      width:
                        `${taskPercentage}%`,
                    }}
                  />

                </div>

                <small>
                  {completedTasks} of{" "}
                  {totalTasks} completed
                </small>

              </div>

              {/* PROJECTS */}

              <div className="analytics-card">

                <div className="analytics-card-top">

                  <span className="analytics-icon purple">
                    💻
                  </span>

                  <span>
                    Projects
                  </span>

                </div>

                <strong>
                  {projects}
                </strong>

                <div className="analytics-number-bar">

                  <div
                    className="analytics-number-fill purple-fill"
                    style={{
                      width:
                        `${Math.min(
                          projects * 10,
                          100
                        )}%`,
                    }}
                  />

                </div>

                <small>
                  Projects completed
                </small>

              </div>

              {/* SKILLS */}

              <div className="analytics-card">

                <div className="analytics-card-top">

                  <span className="analytics-icon orange">
                    🧠
                  </span>

                  <span>
                    Skills
                  </span>

                </div>

                <strong>
                  {skills}
                </strong>

                <div className="analytics-number-bar">

                  <div
                    className="analytics-number-fill orange-fill"
                    style={{
                      width:
                        `${Math.min(
                          skills * 10,
                          100
                        )}%`,
                    }}
                  />

                </div>

                <small>
                  Skills developed
                </small>

              </div>

              {/* STREAK */}

              <div className="analytics-card">

                <div className="analytics-card-top">

                  <span className="analytics-icon red">
                    🔥
                  </span>

                  <span>
                    Daily Streak
                  </span>

                </div>

                <strong>
                  {streak} Days
                </strong>

                <div className="analytics-number-bar">

                  <div
                    className="analytics-number-fill red-fill"
                    style={{
                      width:
                        `${Math.min(
                          streak * 5,
                          100
                        )}%`,
                    }}
                  />

                </div>

                <small>
                  Keep your learning streak
                  alive
                </small>

              </div>

            </div>

          </section>

          {/* =========================
              RECENT ACTIVITY
          ========================= */}

          <section className="activity-section">

            <div className="activity-header">

              <div>

                <h2>
                  ⚡ Recent Activity
                </h2>

                <p>
                  Your latest learning
                  activities
                </p>

              </div>

            </div>

            {activities.length === 0 ? (

              <div className="no-activity">

                <span>
                  🚀
                </span>

                <p>
                  Start learning to see
                  your activity here.
                </p>

              </div>

            ) : (

              <div className="activity-list">

                {activities.map(
                  (activity) => (

                    <div
                      className="activity-item"
                      key={activity.id}
                    >

                      <div className="activity-icon">
                        {activity.icon}
                      </div>

                      <div className="activity-content">

                        <strong>
                          {activity.text}
                        </strong>

                        <span>
                          {activity.time}
                        </span>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}

          </section>

          {/* =========================
              TASKS
          ========================= */}

          <section
            className="tasks-section"
            id="tasks"
          >

            <h2>
              📝 Learning Tasks
            </h2>

            <p>
              Manage, search, filter and
              sort your learning tasks.
            </p>

            {/* TASK STATS */}

            <div className="task-stats">

              <div>

                <strong>
                  {totalTasks}
                </strong>

                <span>
                  Total Tasks
                </span>

              </div>

              <div>

                <strong>
                  {completedTasks}
                </strong>

                <span>
                  Completed
                </span>

              </div>

              <div>

                <strong>
                  {pendingTasks}
                </strong>

                <span>
                  Pending
                </span>

              </div>

            </div>

            {/* TASK PROGRESS */}

            <div className="task-progress">

              <div
                className="task-progress-fill"
                style={{
                  width:
                    `${taskPercentage}%`,
                }}
              />

            </div>

            <p className="task-progress-text">
              {completedTasks} of{" "}
              {totalTasks} tasks completed
              ({taskPercentage}%)
            </p>

            {/* ADD TASK */}

            <div className="task-input">

              <input
                type="text"
                placeholder="Enter a learning task..."
                value={newTask}
                onChange={(event) =>
                  setNewTask(
                    event.target.value
                  )
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter"
                  ) {
                    addTask();
                  }
                }}
              />

              <select
                value={newPriority}
                onChange={(event) =>
                  setNewPriority(
                    event.target.value
                  )
                }
              >

                <option value="Low">
                  🟢 Low
                </option>

                <option value="Medium">
                  🟡 Medium
                </option>

                <option value="High">
                  🔴 High
                </option>

              </select>

              <button
                onClick={addTask}
              >
                + Add Task
              </button>

            </div>

            {/* TASK SEARCH */}

            <div className="task-search">

              <input
                type="text"
                placeholder="🔍 Search tasks..."
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(
                    event.target.value
                  )
                }
              />

            </div>

            {/* FILTER */}

            <div className="task-filters">

              {[
                "All",
                "Pending",
                "Completed",
                "High",
                "Medium",
                "Low",
              ].map((item) => (

                <button
                  key={item}
                  className={
                    filter === item
                      ? "filter-active"
                      : ""
                  }
                  onClick={() =>
                    setFilter(item)
                  }
                >
                  {item}
                </button>

              ))}

            </div>

            {/* SORT */}

            <div className="task-sort">

              <label htmlFor="sortTasks">
                Sort Tasks:
              </label>

              <select
                id="sortTasks"
                value={sortBy}
                onChange={(event) =>
                  setSortBy(
                    event.target.value
                  )
                }
              >

                <option value="Newest">
                  Newest
                </option>

                <option value="Oldest">
                  Oldest
                </option>

                <option value="High">
                  High Priority
                </option>

                <option value="Medium">
                  Medium Priority
                </option>

                <option value="Low">
                  Low Priority
                </option>

                <option value="A-Z">
                  A-Z
                </option>

              </select>

            </div>

            {/* TASK LIST */}

            <div className="task-list">

              {sortedTasks.length === 0 ? (

                <div className="no-tasks">

                  <p>
                    No tasks found.
                  </p>

                </div>

              ) : (

                sortedTasks.map(
                  (task) => (

                    <div
                      className="task-item"
                      key={task.id}
                    >

                      <div className="task-left">

                        <input
                          type="checkbox"
                          checked={
                            task.completed
                          }
                          onChange={() =>
                            toggleTask(
                              task.id
                            )
                          }
                        />

                        <span
                          className={
                            task.completed
                              ? "task-completed"
                              : ""
                          }
                        >
                          {task.title}
                        </span>

                        <span
                          className={
                            `priority-badge priority-${task.priority.toLowerCase()}`
                          }
                        >
                          {task.priority}
                        </span>

                      </div>

                      <button
                        className="delete-button"
                        onClick={() =>
                          deleteTask(
                            task.id
                          )
                        }
                      >
                        🗑️
                      </button>

                    </div>

                  )
                )

              )}

            </div>

          </section>

          {/* =========================
              DEVELOPER
          ========================= */}

          <section
            className="developer-section"
            id="developer"
          >

            <div className="developer-header">

              <span className="developer-label">
                👨‍💻 ABOUT THE DEVELOPER
              </span>

              <h2>
                Building AI-PLOS with Purpose 🚀
              </h2>

              <p>
                AI-PLOS is designed and
                developed as a personal
                learning and productivity
                system for continuous
                technical growth.
              </p>

            </div>

            <div className="developer-content">

              {/* PROFILE */}

              <div className="developer-profile">

                <div className="developer-avatar">
                  AK
                </div>

                <div>

                  <h3>
                    Md Amir Khan
                  </h3>

                  <p>
                    B.Tech — Computer Science
                    & Engineering
                  </p>

                  <span>
                    Shobhit Deemed to be
                    University
                  </span>

                </div>

              </div>

              {/* TECHNICAL SKILLS */}

              <div className="developer-block">

                <h3>
                  💻 Technical Skills
                </h3>

                <div className="skill-tags">

                  <span>C</span>
                  <span>C++</span>
                  <span>Java</span>
                  <span>Python</span>
                  <span>SQL</span>
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>Git & GitHub</span>

                </div>

              </div>

              {/* AI */}

              <div className="developer-block">

                <h3>
                  🤖 AI & Development
                </h3>

                <p>
                  Interested in Artificial
                  Intelligence, Machine
                  Learning, Generative AI,
                  RAG systems and practical
                  software development.
                </p>

              </div>

              {/* PROJECTS */}

              <div className="developer-block">

                <h3>
                  🚀 Featured Projects
                </h3>

                <div className="developer-projects">

                  <span>
                    AI-PLOS
                  </span>

                  <span>
                    AI Resume Analyzer
                  </span>

                  <span>
                    AI Study Assistant
                  </span>

                  <span>
                    Human Following Robot
                  </span>

                </div>

              </div>

            </div>

            {/* SOCIAL LINKS */}

            <div className="developer-links">

              <a
                href="https://github.com/Amirkhan786-coder"
                target="_blank"
                rel="noreferrer"
              >
                🐙 GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/md-amir-khan-91amir35khan/"
                target="_blank"
                rel="noreferrer"
              >
                💼 LinkedIn
              </a>

            </div>

          </section>

          {/* =========================
              RESET
          ========================= */}

          <section className="reset-section">

            <button
              className="reset-button"
              onClick={resetDashboard}
            >
              🔄 Reset Dashboard
            </button>

          </section>

        </main>

      </div>

    </div>
  );
}

export default App;
