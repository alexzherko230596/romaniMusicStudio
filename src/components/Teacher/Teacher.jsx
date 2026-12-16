import teacher from "../../img/teacher.webp";
import { Arrow, signup } from "../Common";

export default function Teacher() {
    return <section id="BlockToScrollTeacher" className="teacher">
        <div className="wrap split space">
            <div>
                <p className="label">Преподаватель вокала</p>
                <h2>Галина</h2>
                <p>Галина поёт на сцене больше 18 лет и побеждала на международных конкурсах. На занятиях она помогает ученикам найти свой тембр и подготовиться к выступлениям.</p>
                <p>Начать можно с одной песни. Вместе вы подберёте тональность, разберёте сложные места и попробуете разные варианты исполнения.</p>
                <div className="stats"><span><b>18+</b> лет на сцене</span><span><b>10+</b> лет преподавания</span></div>
                <a href={signup} className="inline">Записаться к Галине <Arrow angle={-45}/></a>
            </div>
            <img src={teacher} alt="Галина за фортепиано" loading="lazy"/>
        </div>
    </section>;
}
