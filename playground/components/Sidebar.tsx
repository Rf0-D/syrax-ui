const components = [
  { name: "Button", available: true },
  { name: "Input", available: false },
  { name: "Card", available: false },
  { name: "Dialog", available: false },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <h2>UIX</h2>
        <span>v0.1.0</span>
      </div>

      <p className="brand-description">
        Native Component Library
      </p>

      <nav>
        <p className="nav-title">COMPONENTS</p>

        {components.map((component) => (
          <button
            key={component.name}
            type="button"
            disabled={!component.available}
            aria-current={
              component.available ? "page" : undefined
            }
            className={
              component.available
                ? "nav-item active"
                : "nav-item"
            }
          >
            {component.name}

            {!component.available && (
              <span className="coming-soon">Soon</span>
            )}
          </button>
        ))}
      </nav>

      <footer className="sidebar-footer">
        @cold/uix
      </footer>
    </aside>
  );
}
