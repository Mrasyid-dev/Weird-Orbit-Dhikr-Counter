# Overlay Patterns

## Modal / Dialog

```tsx
"use client";
import { useEffect, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    isOpen ? dialog.showModal() : dialog.close();
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby="modal-title">
      <div className="modal-content">
        <header>
          <h2 id="modal-title">{title}</h2>
          <button onClick={onClose} aria-label="Close">✕</button>
        </header>
        <div className="modal-body">{children}</div>
      </div>
    </dialog>
  );
}
```

## Drawer / Slide Panel

```tsx
export function Drawer({ isOpen, onClose, side = "right", title, children }) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && <div className="backdrop" onClick={onClose} aria-hidden="true" />}

      {/* Panel */}
      <div
        role="dialog"
        aria-label={title}
        className={`drawer drawer-${side} ${isOpen ? "open" : ""}`}
      >
        <header>
          <h2>{title}</h2>
          <button onClick={onClose} aria-label="Close">✕</button>
        </header>
        <div className="drawer-body">{children}</div>
      </div>
    </>
  );
}
```

```css
.drawer {
  position: fixed; top: 0; bottom: 0;
  width: min(400px, 90vw);
  background: var(--bg); box-shadow: var(--shadow-lg);
  transform: translateX(100%); transition: transform 0.3s ease;
  z-index: 50;
}
.drawer-right { right: 0; }
.drawer-left { left: 0; transform: translateX(-100%); }
.drawer.open { transform: translateX(0); }
.backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 40; }
```

## Dropdown Menu

```tsx
"use client";
import { useState, useRef, useEffect } from "react";

export function Dropdown({ trigger, items }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="dropdown">
      <button onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-haspopup="true">
        {trigger}
      </button>
      {isOpen && (
        <ul role="menu" className="dropdown-menu">
          {items.map((item, i) => (
            <li key={i} role="menuitem">
              <button onClick={() => { item.onClick(); setIsOpen(false); }}>
                {item.icon} {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

## Toast Notifications

```tsx
"use client";
import { createContext, useContext, useState, useCallback } from "react";

type Toast = { id: string; message: string; type: "success" | "error" | "info" };

const ToastContext = createContext<{ addToast: (message: string, type?: Toast["type"]) => void }>({ addToast: () => {} });

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: Toast["type"] = "info") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 5000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`} role="alert">
            {t.message}
            <button onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))} aria-label="Dismiss">✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
```

## Tooltip

```tsx
export function Tooltip({ content, children }) {
  return (
    <span className="tooltip-wrapper">
      {children}
      <span role="tooltip" className="tooltip-content">{content}</span>
    </span>
  );
}
```

```css
.tooltip-wrapper { position: relative; display: inline-block; }
.tooltip-content {
  visibility: hidden; opacity: 0;
  position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%);
  background: var(--gray-900); color: white; padding: 4px 8px; border-radius: 4px;
  font-size: 0.75rem; white-space: nowrap; transition: opacity 0.2s;
}
.tooltip-wrapper:hover .tooltip-content { visibility: visible; opacity: 1; }
```
