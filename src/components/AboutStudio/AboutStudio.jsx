import studio from "../../img/studio1.webp";
import sign from "../../img/studio2.webp";
import { Arrow } from "../Common";

export default function AboutStudio() {
    return <section id="BlockToScrollAboutStudio" className="wrap space split about">
        <div className="photos">
            <img src={studio} alt="Микрофон на сцене студии Romani" loading="lazy"/>
            <img src={sign} alt="Неоновая вывеска Romani в зале" loading="lazy"/>
        </div>
        <div>
            <p className="label">О студии</p>
            <h2>Пойте <em>по-своему</em></h2>
            <p>В Romani мы начинаем с музыки, которую вы любите. Подбираем песни под ваш диапазон, разбираем их по фразам и работаем над дыханием, дикцией и чистотой интонации.</p>
            <ul className="features">
                <li><b>Вокал для взрослых и детей</b>Индивидуально, в паре или в группе. Принимаем детей с 5 лет.</li>
                <li><b>Аренда студии</b>Зал с профессиональным оборудованием для занятий и репетиций.</li>
                <li><b>Гибкое расписание</b>Подберём удобное время вместе с вами.</li>
            </ul>
            <a className="inline" href="https://t.me/romanistudio_art" target="_blank" rel="noopener noreferrer">Узнать об аренде <Arrow angle={-45}/></a>
        </div>
    </section>;
}

