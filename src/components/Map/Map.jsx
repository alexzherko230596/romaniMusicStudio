import { useEffect, useRef, useState } from "react";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { icon } from "leaflet";
import pin from "leaflet/dist/images/marker-icon.png";
import "leaflet/dist/leaflet.css";
import { Arrow, email, Socials } from "../Common";

const position = [52.1779821, 20.9956589];
const marker = icon({iconUrl:pin, iconSize:[25,41], iconAnchor:[12,41]});

export default function Map() {
    const canvas = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        if (window.__PRERENDER__) return;
        if (!window.IntersectionObserver) return setVisible(true);
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
            }
        }, {rootMargin:"400px"});
        observer.observe(canvas.current);
        return () => observer.disconnect();
    }, []);
    return <section className="wrap space split address" id="BlockToScrollMap">
        <div>
            <p className="label">Контакты</p>
            <h2>Как нас <em>найти</em></h2>
            <address>
                <div className="contact-row">
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
                        <circle cx="12" cy="10" r="2.8"/>
                    </svg>
                    <div>
                        <strong>Postępu 11, 1-й этаж, lokal 2</strong>
                        <p>Мокотув · 02-677 Warszawa</p>
                        <a className="route" href="https://goo.gl/maps/sSd9tg1KDwFmuM1U6" target="_blank" rel="noreferrer">
                            Открыть в Google Maps <Arrow angle={-45}/>
                        </a>
                    </div>
                </div>
                <a className="contact-row" href={"mailto:" + email}>
                    <svg aria-hidden="true" viewBox="0 0 24 24">
                        <rect x="2" y="5" width="20" height="14" rx="3"/>
                        <path d="m3 7 9 6 9-6"/>
                    </svg>
                    {email}
                </a>
            </address>
            <Socials />
        </div>
        <div ref={canvas} className="location">
            {visible && <MapContainer center={position} zoom={15} scrollWheelZoom={false}>
                <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={position} icon={marker} alt="Romani Music Studio"/>
            </MapContainer>}
        </div>
    </section>;
}
