import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Pricing from "../components/Pricing/Pricing";
import { Arrow, signup } from "../components/Common";
import stage from "../img/trial.webp";
import teacher from "../img/teacher.webp";
import studio from "../img/studio1.webp";
import sign from "../img/studio2.webp";
import "./Service.scss";

const photos = {
    studio: [studio, "Сцена и микрофон в студии Romani"],
    sign: [sign, "Вывеска Romani в студии"],
    teacher: [teacher, "Галина за фортепиано"],
    stage: [stage, "Галина с микрофоном на сцене"]
};

export default function Service({ page }) {
    const rental = page.plan === undefined;
    const [image, alt] = photos[page.image];
    return <>
        <Header />
        <main className="service" id="top">
            <section className="service-intro">
                <div className="wrap split">
                    <div>
                        <a className="label" href="/">Romani · Главная</a>
                        <h1>{page.title} <em>в Варшаве</em></h1>
                        <p>{page.intro}</p>
                        {rental ? <>
                            <p><strong>Стоимость по договорённости.</strong></p>
                            <a className="action" href="https://t.me/romanistudio_art" target="_blank" rel="noreferrer">
                                Написать в Telegram <Arrow angle={-45}/>
                            </a>
                        </> : <a className="action" href="#BlockToScrollPrice">Стоимость занятий <Arrow angle={90}/></a>}
                    </div>
                    <img src={image} alt={alt}/>
                </div>
            </section>
            <section className="wrap space service-info">
                <div>
                    <h2>Частые <em>вопросы</em></h2>
                    <a className="inline" href="/#BlockToScrollMap">Postępu 11, 1-й этаж, lokal 2 <Arrow angle={-45}/></a>
                </div>
                <div>
                    {page.faq.map(([q,a]) => <article key={q}><h3>{q}</h3><p>{a}</p></article>)}
                    {!rental && <a className="inline" href={page.plan === 2 ? "https://t.me/romanistudio_art" : signup}>
                        {page.plan === 2 ? "Обсудить занятия DUO в Telegram" : "Записаться на пробное занятие"} <Arrow angle={-45}/>
                    </a>}
                </div>
            </section>
            {!rental && <Pricing initialPlan={page.plan}/>}
        </main>
        <Footer />
    </>;
}
