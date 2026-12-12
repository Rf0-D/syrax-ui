import { ColdDragon } from "../icons";

import type {
  PlaygroundPage,
} from "../navigation";

interface SidebarProps {
  currentPage: PlaygroundPage;
  onNavigate: (page: PlaygroundPage) => void;
}

const gettingStartedItems = [
  { id: "introduction", label: "Introduction" },
  { id: "installation", label: "Installation" },
  { id: "theming", label: "Theming" },
] as const;

const componentItems: ReadonlyArray<{
  id: PlaygroundPage;
  label: string;
  available: boolean;
}> = [
    { id: "button", label: "Button", available: true },
    { id: "input", label: "Input", available: true },
    { id: "card", label: "Card", available: true },
    { id: "dialog", label: "Dialog", available: true },
    {
      id: "dropdownMenu",
      label: "DropdownMenu",
      available: true,
    },
  ];


export default function Sidebar({
  currentPage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <a href="#/" className="brand">
        <ColdDragon
          size={36}
          className="brand-logo"
          aria-hidden="true"
          focusable="false"
        />

        <h2>Syrax UI</h2>

        <span>v0.1.0</span>
      </a>

      <p className="brand-description">
        Native Component Library
      </p>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <p className="nav-title">
            GETTING STARTED
          </p>

          <div className="nav-list">
            {gettingStartedItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={
                  currentPage === item.id
                    ? "nav-item active"
                    : "nav-item"
                }
                aria-current={
                  currentPage === item.id
                    ? "page"
                    : undefined
                }
                onClick={() => onNavigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="nav-group">
          <p className="nav-title">
            COMPONENTS
          </p>

          <div className="nav-list">
            {componentItems.map((item) => {
              if (!item.available) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="nav-item"
                    disabled
                  >
                    <span>{item.label}</span>

                    <span className="coming-soon">
                      Soon
                    </span>
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  className={
                    currentPage === item.id
                      ? "nav-item active"
                      : "nav-item"
                  }
                  aria-current={
                    currentPage === item.id
                      ? "page"
                      : undefined
                  }
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <div className="sidebar-separator" />

      <footer className="sidebar-footer">
        @cold/syrax-ui
      </footer>
    </aside>
  );
}
