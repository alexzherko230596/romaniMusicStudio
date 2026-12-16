import { useState } from "react";
import emailjs from "emailjs-com";
import { email, Arrow } from "../Common";

const service = process.env.REACT_APP_MAIL_TEMPLATE;
const template = process.env.REACT_APP_MESSAGE_TEMPLATE;
const key = process.env.REACT_APP_USER_NAME;
const configured = !!(service && template && key);

export default function FirstLesson() {
    const [status, setStatus] = useState("ready");
    async function submit(event) {
        event.preventDefault();
        if (status === "sending") return;
        const form = event.currentTarget;
        if (!configured) {
            const data = new FormData(form);
            const body = "Хочу записаться на пробное занятие. Меня зовут " + data.get("name") + ". Мой телефон: " + data.get("number");
            window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Пробное занятие") + "&body=" + encodeURIComponent(body);
            setStatus("draft");
            return;
        }
        setStatus("sending");
        try {
            await emailjs.sendForm(service, template, form, key);
            setStatus("sent");
        } catch {
            setStatus("error");
        }
    }

    return <section className="booking" id="BlockToScrollMakeAnAppoitment">
        <div className="wrap space">
            <div>
                <p className="label">Пробное занятие</p>
                <h2>Записаться на <em>пробное занятие</em></h2>
                {status === "sent" ? <p role="status">Спасибо! Мы получили заявку и свяжемся с вами, чтобы выбрать время.</p> :
                    <form onSubmit={submit}>
                        <p>Оставьте контакты, чтобы согласовать время урока.</p>
                        <label>Ваше имя<input autoComplete="name" name="name" placeholder="Имя" maxLength={60} required pattern=".*\S.*"/></label>
                        <label>Ваш телефон<input autoComplete="tel" type="tel" name="number" placeholder="+48 000 000 000"
                            maxLength={25} required pattern="\+?(?:[ \(\)\-]*[0-9]){7,15}" title="Укажите номер с кодом страны"/></label>
                        <button className="action" disabled={status === "sending"}>
                            {!configured ? "Подготовить письмо" : status === "sending" ? "Отправляем…" : "Отправить заявку"} <Arrow angle={-45}/>
                        </button>
                        {status === "draft" && <p role="status">Отправьте письмо в почтовом приложении. Если оно не открылось, напишите нам по адресу ниже.</p>}
                        {status === "error" && <p role="alert">Заявка не отправлена. Попробуйте ещё раз или напишите нам на почту.</p>}
                    </form>}
            </div>
        </div>
    </section>;
}
