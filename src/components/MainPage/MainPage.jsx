import portrait from "../../img/galina.jpg";
import { Arrow, signup } from "../Common";

export default function MainPage() {
    return <section className="hero" id="top">
        <img src={portrait} alt="Галина, преподаватель вокала Romani" width="853" height="1280"/>
        <div className="wrap hero-copy">
            <h1>Вокальная студия<br/><em>в Варшаве</em></h1>
            <p className="lead">Учитесь петь любимые песни, слышать свой голос и уверенно выступать. Для взрослых и детей от 5 лет.</p>
            <a className="action" href={signup}>Записаться на пробное занятие <Arrow angle={-45}/></a>
        </div>
        <a className="down" href="#BlockToScrollAboutStudio" aria-label="Перейти к разделу о студии"><Arrow angle={90}/></a>
    </section>;
}
