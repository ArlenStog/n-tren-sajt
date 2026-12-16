"use client";

import { useState } from "react";
import { menus } from "@/lib/data";

export default function MenuTabs({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(menus[0].id);
  const menu = menus.find((m) => m.id === active)!;
  const sections = compact ? menu.sections.slice(0, 1) : menu.sections;

  return (
    <div className="menu">
      <div className="menu__tabs" role="tablist">
        {menus.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={m.id === active}
            className={`menu__tab ${m.id === active ? "menu__tab--active" : ""}`}
            onClick={() => setActive(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <p className="menu__intro">{menu.intro}</p>

      <div className="menu__sections" key={menu.id}>
        {sections.map((s) => (
          <section key={s.title} className="menu__section">
            <h3 className="menu__heading">{s.title}</h3>
            <ul>
              {s.items.map((i) => (
                <li key={i.name} className="menu__item">
                  <div className="menu__row">
                    <span className="menu__name">{i.name}</span>
                    <span className="menu__dots" aria-hidden />
                    <span className="menu__price">{i.price} RSD</span>
                  </div>
                  {i.desc && <p className="menu__desc">{i.desc}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
