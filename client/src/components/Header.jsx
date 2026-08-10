import { useEffect, useState } from "react";

function Header({ onLogout }) {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] =
    useState(false);
  const [showProfile, setShowProfile] =
    useState(false);

  const menuItems = [
    {
      id: "dashboard",
      icon: "🏠",
      label: "Dashboard",
    },
    {
      id: "learning",
      icon: "📚",
      label: "Learning",
    },
    {
      id: "tasks",
      icon: "📝",
      label: "Tasks",
    },
    {
      id: "analytics",
      icon: "📊",
      label: "Analytics",
    },
    {
      id: "projects",
      icon: "💻",
      label: "Projects",
    },
    {
      id: "skills",
      icon: "🧠",
      label: "Skills",
    },
    {
      id: "developer",
      icon: "👨‍💻",
      label: "Developer",
    },
  ];

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    localStorage.setItem(
      "darkMode",
      darkMode
    );
  }, [darkMode]);

  const scrollToSection = (id) => {
    const section =
      document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setSearch("");
    setShowProfile(false);
  };

  const filteredItems = menuItems.filter(
    (item) =>
      item.label
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  const handleSearchKeyDown = (event) => {
    if (event.key === "Enter") {
      if (filteredItems.length > 0) {
        scrollToSection(
          filteredItems[0].id
        );
      }
    }

    if (event.key === "Escape") {
      setSearch("");
    }
  };

  return (
    <header>

      {/* =========================
          LOGO
      ========================= */}

      <div
        className="header-logo"
        onClick={() =>
          scrollToSection("dashboard")
        }
      >
        <div className="logo-icon">
          AI
        </div>

        <div>
          <h1>AI-PLOS</h1>

          <span>
            Personal Learning OS
          </span>
        </div>
      </div>

      {/* =========================
          SEARCH
      ========================= */}

      <div className="header-search">

        <span className="header-search-icon">
          🔍
        </span>

        <input
          type="text"
          value={search}
          placeholder="Search sections..."
          onChange={(event) =>
            setSearch(event.target.value)
          }
          onKeyDown={handleSearchKeyDown}
        />

        {search && (
          <button
            className="header-search-clear"
            onClick={() => setSearch("")}
            type="button"
          >
            ✕
          </button>
        )}

        <kbd>Enter</kbd>

        {search.trim() !== "" && (
          <div className="header-search-results">

            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item.id}
                  className="header-search-result"
                  onClick={() =>
                    scrollToSection(item.id)
                  }
                  type="button"
                >
                  <span>
                    {item.icon}
                  </span>

                  <span>
                    {item.label}
                  </span>
                </button>
              ))
            ) : (
              <div className="header-no-results">
                No section found
              </div>
            )}

          </div>
        )}

      </div>

      {/* =========================
          NAVIGATION
      ========================= */}

      <nav className="header-nav">

        <button
          onClick={() =>
            scrollToSection("dashboard")
          }
        >
          🏠 Dashboard
        </button>

        <button
          onClick={() =>
            scrollToSection("learning")
          }
        >
          📚 Learning
        </button>

        <button
          onClick={() =>
            scrollToSection("tasks")
          }
        >
          📝 Tasks
        </button>

        <button
          onClick={() =>
            scrollToSection("analytics")
          }
        >
          📊 Analytics
        </button>

        <button
          onClick={() =>
            scrollToSection("projects")
          }
        >
          💻 Projects
        </button>

        <button
          onClick={() =>
            scrollToSection("skills")
          }
        >
          🧠 Skills
        </button>

        <button
          onClick={() =>
            scrollToSection("developer")
          }
        >
          👨‍💻 Developer
        </button>

      </nav>

      {/* =========================
          HEADER ACTIONS
      ========================= */}

      <div className="header-actions">

        {/* NOTIFICATIONS */}

        <div className="header-action-wrapper">

          <button
            className="header-action-button"
            onClick={() =>
              setShowNotifications(
                (current) => !current
              )
            }
            title="Notifications"
            type="button"
          >
            🔔

            <span className="notification-badge">
              3
            </span>
          </button>

          {showNotifications && (
            <div className="notification-dropdown">

              <div className="dropdown-header">

                <div>
                  <strong>
                    Notifications
                  </strong>

                  <span>
                    3 new updates
                  </span>
                </div>

                <span className="notification-dot">
                  ●
                </span>

              </div>

              <div className="notification-item">

                <div className="notification-icon blue">
                  📚
                </div>

                <div>

                  <strong>
                    Learning Session
                  </strong>

                  <p>
                    Keep improving your
                    learning progress.
                  </p>

                  <small>
                    Just now
                  </small>

                </div>

              </div>

              <div className="notification-item">

                <div className="notification-icon green">
                  ✅
                </div>

                <div>

                  <strong>
                    Task Progress
                  </strong>

                  <p>
                    Your tasks are waiting
                    for you.
                  </p>

                  <small>
                    Today
                  </small>

                </div>

              </div>

              <div className="notification-item">

                <div className="notification-icon purple">
                  🚀
                </div>

                <div>

                  <strong>
                    Keep Growing!
                  </strong>

                  <p>
                    Small progress every day.
                  </p>

                  <small>
                    Today
                  </small>

                </div>

              </div>

            </div>
          )}

        </div>

        {/* PROFILE */}

        <div className="header-action-wrapper">

          <button
            className="profile-button"
            onClick={() =>
              setShowProfile(
                (current) => !current
              )
            }
            title="Developer Profile"
            type="button"
          >
            <span className="profile-avatar">
              AK
            </span>

            <span className="profile-name">
              Amir
            </span>

            <span className="profile-arrow">
              ▾
            </span>
          </button>

          {showProfile && (
            <div className="profile-dropdown">

              <div className="profile-dropdown-top">

                <div className="profile-large-avatar">
                  AK
                </div>

                <div>
                  <strong>
                    Md Amir Khan
                  </strong>

                  <span>
                    B.Tech CSE
                  </span>
                </div>

              </div>

              <div className="profile-divider" />

              <button
                className="profile-menu-item"
                onClick={() =>
                  scrollToSection(
                    "developer"
                  )
                }
                type="button"
              >
                <span>
                  👨‍💻
                </span>

                <span>
                  Developer Profile
                </span>
              </button>

              <a
                className="profile-menu-item"
                href="https://github.com/Amirkhan786-coder"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  🐙
                </span>

                <span>
                  GitHub
                </span>
              </a>

              <a
                className="profile-menu-item"
                href="https://www.linkedin.com/in/md-amir-khan-91amir35khan/"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  💼
                </span>

                <span>
                  LinkedIn
                </span>
              </a>

              {/* LOGOUT */}

              <div className="profile-divider" />

              <button
                className="profile-menu-item logout-menu-item"
                onClick={() => {
                  setShowProfile(false);

                  if (onLogout) {
                    onLogout();
                  }
                }}
                type="button"
              >
                <span>
                  🚪
                </span>

                <span>
                  Logout
                </span>
              </button>

            </div>
          )}

        </div>

        {/* DARK MODE */}

        <button
          className="theme-toggle"
          onClick={() =>
            setDarkMode(
              (current) => !current
            )
          }
          title={
            darkMode
              ? "Switch to Light Mode"
              : "Switch to Dark Mode"
          }
          type="button"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>

    </header>
  );
}

export default Header;

