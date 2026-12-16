import { Arrow } from "./Common";
import "./Rental.scss";

const options = [
    ["День рождения", "Отметьте праздник в студии в кругу близких.",
        "M3 21h26M5 27h22V15H5zM10 15v-5m6 5v-5m6 5v-5M10 6V4m6 2V4m6 2V4"],
    ["Караоке", "Выберите любимые песни и устройте вечер караоке с друзьями.",
        "M13 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0M14 15 3 26l3 3 11-11M15.5 5.5l11 11M6 23l3 3"],
    ["Вокал", "Распойтесь перед выступлением или отрепетируйте дуэт.",
        "M11 8a5 5 0 0 1 10 0v7a5 5 0 0 1-10 0zM6 14v1a10 10 0 0 0 20 0v-1M16 25v4m-5 0h10"],
    ["Музыкальные инструменты", "Студию можно арендовать для занятий на гитаре, фортепиано и других инструментах.",
        "M3 6h26v20H3zM10 6v11h3V6m6 0v11h3V6M11.5 17v9m9-9v9"]
];

export default function Rental() {
    return <section className="rental" id="BlockToScrollRental" aria-labelledby="rental-title">
        <div className="wrap space">
            <h2 id="rental-title">Аренда <em>студии</em></h2>
            <ul>
                {options.map(([title, text, path]) => <li key={title}>
                    <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="currentColor"
                        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={path}/>
                    </svg>
                    <div><h3>{title}</h3><p>{text}</p></div>
                </li>)}
            </ul>
            <div className="rental-contact">
                <p><strong>Стоимость по договорённости.</strong> Дату и время аренды согласуем в Telegram.</p>
                <a className="action" href="https://t.me/romanistudio_art" target="_blank" rel="noreferrer">
                    Написать в Telegram <Arrow angle={-45}/>
                </a>
            </div>
        </div>
    </section>;
}

