import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/config/navigation";
import { useActiveSection } from "@/hooks/use-active-section";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { trapDialogFocus } from "@/lib/dialog";

export function Header() {
  const active = useActiveSection();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const previousOverflow = useRef("");

  function closeMenu() {
    dialog.current?.close();
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#home"
          className="wordmark"
          aria-label="mk. Manish Kamalwa home"
        >
          <span className="wordmark-name">Manish Kamalwa</span>
        </a>
        <nav aria-label="Main navigation" className="desktop-nav">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
            onClick={() => {
              previousOverflow.current = document.body.style.overflow;
              document.body.style.overflow = "hidden";
              dialog.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu size={21} />
          </Button>
        </div>
        <dialog
          id="mobile-navigation"
          ref={dialog}
          className="mobile-dialog"
          aria-labelledby="mobile-menu-title"
          aria-modal="true"
          onKeyDown={trapDialogFocus}
          onClose={() => {
            setOpen(false);
            document.body.style.overflow = previousOverflow.current;
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMenu();
          }}
        >
          <div className="mobile-dialog-heading">
            <span id="mobile-menu-title" className="eyebrow">
              Navigation
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Close navigation"
              onClick={closeMenu}
            >
              <X size={22} />
            </Button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                onClick={closeMenu}
              >
                {item.label}
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </dialog>
      </div>
    </header>
  );
}
