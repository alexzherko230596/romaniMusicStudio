import { useState } from "react";
import reviews from "../ItemFeedback/dataFeedback";
import { Arrow } from "../Common";

export default function Feedback() {
    const [index, setIndex] = useState(0);
    const review = reviews[index];
    const move = step => setIndex(i => (i + step + reviews.length) % reviews.length);
    return <section id="BlockToScrollFeedbacks" className="reviews">
        <div className="wrap space">
            <p className="label">Отзывы учеников</p>
            <h2>О занятиях <em>в Romani</em></h2>
            <figure aria-live="polite">
                <blockquote>{review.text}</blockquote>
                <figcaption>
                    <a href={review.instagram || review.facebook} target="_blank" rel="noreferrer">
                        <img src={review.image} alt="" loading="lazy"/>{review.name} ↗
                    </a>
                    <div className="pager">
                        <button aria-label="Предыдущий отзыв" onClick={() => move(-1)}><Arrow angle={180}/></button>
                        <span>{index + 1} / {reviews.length}</span>
                        <button aria-label="Следующий отзыв" onClick={() => move(1)}><Arrow/></button>
                    </div>
                </figcaption>
            </figure>
        </div>
    </section>;
}
