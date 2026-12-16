import React, { useState } from "react";
import { Arrow, signup } from "../Common";
import styles from "./Pricing.module.scss";

const plans = [
    { label: "Взрослые", trial: 90, trialTime: "45", minutes: 50, single: 140, packs: [500, 690, 840] },
    { label: "Дети", trial: 80, trialTime: "30–45", minutes: 45, single: 120, packs: [420, 600, 760] },
    { label: "Вокал DUO", minutes: 50, single: 90, packs: [340, 480, 600], duo: true },
];

export default function Pricing({ initialPlan = 0 }) {
    const [plan, setPlan] = useState(plans[initialPlan]);
    return (
        <section className={styles.price} id="BlockToScrollPrice">
            <div className="g-container">

                <div className={styles.panel}>
                    <p className="label">Форматы занятий</p>
                    <h2>Стоимость <em>уроков</em></h2>
                    <div className={styles.switcher} role="group" aria-label="Формат занятий">
                        {plans.map(item => (
                            <button key={item.label} aria-pressed={plan === item} onClick={() => setPlan(item)}>
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <div className={styles.content} aria-live="polite">
                        {plan.duo && <p className={styles.note}>Вокал вдвоём · Все цены за человека</p>}
                        {plan.trial && (
                            <div className={styles.row}>
                                <span>Пробное занятие<small>{plan.trialTime} минут</small></span>
                                <strong>{plan.trial} zł</strong>
                            </div>
                        )}
                        <div className={styles.row}>
                            <span>Разовое занятие<small>{plan.minutes} минут</small></span>
                            <strong>{plan.single} zł</strong>
                        </div>
                        <h3>Абонементы <span>по {plan.minutes} минут</span></h3>
                        {plan.packs.map((total, index) => {
                            const count = [4, 6, 8][index];
                            return (
                                <div className={styles.row} key={count}>
                                    <span>{count} {count === 4 ? "занятия" : "занятий"}
                                        <small>Срок действия — {count === 8 ? "1,5 месяца" : "1 месяц"}</small>
                                    </span>
                                    <span className={styles.amount}>
                                        <strong>{total} zł</strong>
                                        <small>{total / count} zł за занятие</small>
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                    <a className="action" href={signup}>Записаться на занятие <Arrow angle={-45}/></a>
                </div>
            </div>
        </section>
    );
}

