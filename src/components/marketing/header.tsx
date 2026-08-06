"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Brand } from "@/components/ui/brand";

const nav = [
  ["Como funciona", "/#como-funciona"],
  ["Para quem é", "/#para-quem-e"],
  ["Exemplos", "/#exemplos"],
  ["Planos", "/pricing"],
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className={`site-header ${scrolled || open ? "site-header--solid" : ""}`}>
      <div className="site-header__inner virou-container">
        <Link href="/" aria-label="Virou — início"><Brand /></Link>
        <nav className="site-nav" aria-label="Navegação principal">
          {nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </nav>
        <div className="site-header__actions">
          <a className="header-login" href="/login">Entrar</a>
          <a className="virou-button virou-button--small" href="/app/onboarding">Criar grátis</a>
        </div>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-nav ${open ? "mobile-nav--open" : ""}`}>
        <nav aria-label="Navegação mobile">
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a href="/login" onClick={() => setOpen(false)}>Entrar</a>
          <a className="virou-button" href="/app/onboarding" onClick={() => setOpen(false)}>Criar grátis</a>
        </nav>
      </div>
    </header>
  );
}
