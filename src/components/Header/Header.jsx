import { useState, useRef } from "react";
import { Brand, links, signup, Arrow } from "../Common";

export default function Header() {
    const [open, setOpen] = useState(false);
    const toggle = useRef(null);
    return <header className="mast" onKeyDown={e => {
        if (e.key === "Escape") { setOpen(false); toggle.current.focus(); }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
        onClick={e => { if (e.target.closest("a")) setOpen(false); }}>
        <div className="wrap bar">
            <Brand />
            <button type="button" className="toggle" aria-expanded={open} aria-controls="menu"
                aria-label={open ? "Закрыть меню" : "Открыть меню"} ref={toggle} onClick={() => setOpen(!open)}>
                <svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <path d={open ? "M4 4l16 16M20 4 4 20" : "M2 7h20M2 16h20"}/>
                </svg>
            </button>
            <nav id="menu" data-open={open} aria-label="Навигация">
                {links.map(([id,text]) => <a key={id} href={'/#BlockToScroll'+id}>{text}</a>)}
                <a href="https://admin.romanistudio.art/" target="_blank" rel="noreferrer">Уроки ↗</a>
            </nav>
            <a className="outline" href={signup}>Записаться <Arrow angle={-45}/></a>
        </div>
    </header>;
}

