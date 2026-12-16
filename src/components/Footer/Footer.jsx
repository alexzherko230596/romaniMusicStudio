import { ServiceLinks, Brand, Arrow, links } from "../Common";

export default function Footer() {
    return <footer>
        <div className="wrap">
            <Brand />
            <nav aria-label="Разделы сайта">
                {links.map(([id,text]) => <a key={id} href={'/#BlockToScroll'+id}>{text}</a>)}
            </nav>
            <a className="inline" href="#top">Наверх <Arrow angle={-90}/></a>
        </div>
        <div className="wrap"><ServiceLinks /></div>
        <small className="wrap">© {new Date().getFullYear()} Romani Music Studio · Warszawa</small>
    </footer>;
}

