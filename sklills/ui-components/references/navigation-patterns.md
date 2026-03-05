# Navigation Patterns

## Responsive Sidebar

```tsx
"use client";
import { useState } from "react";

interface NavItem { label: string; href: string; icon: React.ReactNode; children?: NavItem[]; }

export function Sidebar({ items, currentPath }: { items: NavItem[]; currentPath: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />}

      {/* Mobile toggle */}
      <button className="sidebar-toggle-mobile" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
        ☰
      </button>

      <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
        <button onClick={() => setCollapsed(!collapsed)} className="collapse-btn" aria-label="Collapse sidebar">
          {collapsed ? "→" : "←"}
        </button>
        <nav>
          <ul role="navigation" aria-label="Main navigation">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={currentPath === item.href ? "active" : ""} aria-current={currentPath === item.href ? "page" : undefined}>
                  <span className="nav-icon">{item.icon}</span>
                  {!collapsed && <span className="nav-label">{item.label}</span>}
                </a>
                {item.children && !collapsed && (
                  <ul className="nav-children">
                    {item.children.map((child) => (
                      <li key={child.href}><a href={child.href}>{child.label}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
```

## Navbar

```tsx
export function Navbar({ logo, items, actions }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <a href="/">{logo}</a>
      </div>
      <nav className="navbar-links">
        <ul role="navigation">
          {items.map((item) => (
            <li key={item.href}><a href={item.href}>{item.label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="navbar-actions">{actions}</div>
    </header>
  );
}
```

## Breadcrumbs

```tsx
interface Crumb { label: string; href?: string; }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumbs">
        {items.map((item, i) => (
          <li key={i} aria-current={i === items.length - 1 ? "page" : undefined}>
            {item.href && i < items.length - 1 ? (
              <a href={item.href}>{item.label}</a>
            ) : (
              <span>{item.label}</span>
            )}
            {i < items.length - 1 && <span className="separator" aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

## Tabs

```tsx
"use client";
import { useState } from "react";

interface Tab { id: string; label: string; content: React.ReactNode; }

export function Tabs({ tabs, defaultTab }: { tabs: Tab[]; defaultTab?: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  return (
    <div>
      <div role="tablist" aria-label="Tabs">
        {tabs.map((tab) => (
          <button key={tab.id} role="tab" id={`tab-${tab.id}`}
                  aria-selected={activeTab === tab.id} aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)} className={activeTab === tab.id ? "active" : ""}>
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab) => (
        <div key={tab.id} role="tabpanel" id={`panel-${tab.id}`}
             aria-labelledby={`tab-${tab.id}`} hidden={activeTab !== tab.id}>
          {tab.content}
        </div>
      ))}
    </div>
  );
}
```

## Command Palette (Cmd+K)

```tsx
"use client";
import { useState, useEffect, useRef } from "react";

interface Command { id: string; label: string; shortcut?: string; action: () => void; }

export function CommandPalette({ commands }: { commands: Command[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => { if (isOpen) inputRef.current?.focus(); }, [isOpen]);

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  if (!isOpen) return null;

  return (
    <div className="command-palette-overlay" onClick={() => setIsOpen(false)}>
      <div className="command-palette" onClick={(e) => e.stopPropagation()} role="combobox">
        <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)}
               placeholder="Type a command..." aria-label="Search commands" />
        <ul role="listbox">
          {filtered.map((cmd) => (
            <li key={cmd.id} role="option" onClick={() => { cmd.action(); setIsOpen(false); setQuery(""); }}>
              <span>{cmd.label}</span>
              {cmd.shortcut && <kbd>{cmd.shortcut}</kbd>}
            </li>
          ))}
          {filtered.length === 0 && <li className="empty">No commands found</li>}
        </ul>
      </div>
    </div>
  );
}
```
