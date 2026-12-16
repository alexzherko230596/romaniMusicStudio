import services from "../services.json";
import brand from '../img/romani-brand.svg';

export function ServiceLinks() {
    return <nav className="service-links" aria-label="Услуги студии">
        {services.map(item => <a href={"/" + item.slug + "/"} key={item.slug}>{item.name} ↗</a>)}
    </nav>;
}

export const email = "romanistudio2022@gmail.com";
export const signup = "/#BlockToScrollMakeAnAppoitment";
export const links = [
    ["AboutStudio", "О студии"], ["Teacher", "Преподаватель"],
    ["Price", "Цены"], ["Rental", "Аренда"], ["Feedbacks", "Отзывы"], ["Map", "Контакты"]
];

export function Arrow({ angle = 0 }) {
    return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        style={{transform: 'rotate(' + angle + 'deg)'}}>
        <path d="M4 12h16m-7-7 7 7-7 7"/>
    </svg>;
}

export function Brand() {
    return <a className="brand" href="/#top" aria-label="Romani Music Studio — на главную">
        <img src={brand} width="48" height="48" alt="" />
        <span>Romani</span>
    </a>;
}

export function Socials() {
    return <div className="socials">
        <a href="https://t.me/romanistudio_art" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" fill="#229ED9"/>
                <path fill="white" d="M6 15.4 24 8c1-.4 1.5.2 1.3 1.3l-3.1 14.3c-.2 1.1-.9 1.3-1.8.7l-6-4.5q-1-.7 0-1.6l6.5-6q.6-.7-.4-.3l-9.2 5.8q-.6.4-1.4.1L6 16.7q-1.6-.6 0-1.3"/>
            </svg>Telegram
        </a>
        <a href="https://www.instagram.com/romanistudio.art/" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <defs><linearGradient id="insta" x1="0" y1="1" x2=".8" y2="0">
                    <stop stopColor="#ffcf50"/><stop offset=".35" stopColor="#ff543e"/>
                    <stop offset=".65" stopColor="#d6249f"/><stop offset="1" stopColor="#6143d6"/>
                </linearGradient></defs>
                <rect width="32" height="32" rx="9" fill="url(#insta)"/>
                <g stroke="white" strokeWidth="2.1" fill="none">
                    <rect x="6" y="6" width="20" height="20" rx="6"/>
                    <circle cx="16" cy="16" r="5"/>
                </g>
                <circle cx="22" cy="10" r="1.4" fill="white"/>
            </svg>Instagram
        </a>
        <a href="https://www.facebook.com/profile.php?id=100077656080031" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="16" fill="#0866ff"/>
                <path fill="white" d="M18.5 32V20h4l.7-5h-4.7v-3c0-1.7.7-2.6 2.8-2.6h2.1V5a29 29 0 0 0-3.7-.3C15.5 4.7 13 7.3 13 12v3H9v5h4v12Z"/>
            </svg>Facebook
        </a>
    </div>;
}

