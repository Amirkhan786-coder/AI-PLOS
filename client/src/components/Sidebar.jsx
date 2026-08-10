import { useEffect, useState } from "react";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeSection, setActiveSection] =
    useState("dashboard");
  const [search, setSearch] = useState("");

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

  const filteredItems = menuItems.filter((item) =>
    item.label
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (!section) {
      return;
    }

    setActiveSection(id);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setSearch("");
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      let currentSection = "dashboard";

      menuItems.forEach((item) => {
        const section = document.getElementById(
          item.id
        );

        if (
          section &&
          section.offsetTop <= scrollPosition
        ) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    const handleKeyboard = (event) => {
      if (
        event.ctrlKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();

        const input =
          document.getElementById(
            "sidebar-search"
          );

        if (input) {
          input.focus();
        }
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, []);

  return (
    <aside
      className={
        collapsed
          ? "sidebar sidebar-collapsed"
          : "sidebar"
      }
    >
      {/* HEADER */}

      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            AI
          </div>

          {!collapsed && (
            <div>
              <h2>AI-PLOS</h2>

              <span>
                Learning OS
              </span>
            </div>
          )}
        </div>

        <button
          className="sidebar-toggle"
          onClick={() =>
            setCollapsed((current) => !current)
          }
          title={
            collapsed
              ? "Expand Sidebar"
              : "Collapse Sidebar"
          }
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* SEARCH */}

      {!collapsed && (
        <div className="sidebar-search">
          <div className="sidebar-search-box">
            <span className="search-icon">
              🔍
            </span>

            <input
              id="sidebar-search"
              type="text"
              value={search}
              placeholder="Search..."
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            <kbd>Ctrl K</kbd>
          </div>

          {search.trim() !== "" && (
            <div className="sidebar-search-results">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <button
                    key={item.id}
                    className="sidebar-search-result"
                    onClick={() =>
                      scrollToSection(item.id)
                    }
                  >
                    <span>{item.icon}</span>

                    <span>
                      {item.label}
                    </span>
                  </button>
                ))
              ) : (
                <div className="sidebar-no-results">
                  No section found
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* NAVIGATION */}

      <nav className="sidebar-menu">
        {!collapsed && (
          <p className="sidebar-title">
            MAIN MENU
          </p>
        )}

        {(search.trim()
          ? filteredItems
          : menuItems
        ).map((item) => {
          const isActive =
            activeSection === item.id;

          return (
            <button
              key={item.id}
              className={
                isActive
                  ? "sidebar-item sidebar-item-active"
                  : "sidebar-item"
              }
              onClick={() =>
                scrollToSection(item.id)
              }
              title={
                collapsed
                  ? item.label
                  : ""
              }
            >
              <span className="sidebar-icon">
                {item.icon}
              </span>

              {!collapsed && (
                <span className="sidebar-label">
                  {item.label}
                </span>
              )}

              {isActive && !collapsed && (
                <span className="sidebar-active-dot">
                  ●
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* BOTTOM TIP */}

      <div className="sidebar-bottom">
        {!collapsed && (
          <div className="sidebar-tip">
            <span>🚀</span>

            <div>
              <strong>
                Keep Growing!
              </strong>

              <p>
                Small progress every day.
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
