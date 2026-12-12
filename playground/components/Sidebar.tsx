import { ColdDragon } from "../icons";
interface SidebarProps {
  currentPage:
  | "introduction"
  | "installation"
  | "theming"
  | "button";
  onNavigate: (
    page:
      | "introduction"
      | "installation"
      | "theming"
      | "button"
  ) => void;
}

const gettingStartedItems = [
  { id: "introduction", label: "Introduction" },
  { id: "installation", label: "Installation" },
  { id: "theming", label: "Theming" },
] as const;

const componentItems = [
  { id: "button", label: "Button", available: true },
  { id: "input", label: "Input", available: false },
  { id: "card", label: "Card", available: false },
  { id: "dialog", label: "Dialog", available: false },
] as const;

export default function Sidebar({
  currentPage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <ColdDragon
          size={36}
          aria-hidden="true"
          focusable="false"
          className="brand-logo"
        />
        <h2>UIX</h2>
        <span>v0.1.0</span>
      </div>

      <p className="brand-description">
        Native Component Library
      </p>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <p className="nav-title">GETTING STARTED</p>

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
          <p className="nav-title">COMPONENTS</p>

          <div className="nav-list">
            {componentItems.map((item) => {
              if (!item.available) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled
                    className="nav-item"
                  >
                    <span>{item.label}</span>
                    <span className="coming-soon">Soon</span>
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

      <footer className="sidebar-footer">@cold/uix</footer>
    </aside>
  );
}