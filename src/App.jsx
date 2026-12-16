import HomeScreen from './screen/HomeScreen';
import Service from './screen/Service';
import services from './services.json';
import './App.scss';

const page = services.find(item => "/" + item.slug === window.location.pathname.replace(/\/$/, ""));
if (page) {
    const url = "https://romanistudio.art/" + page.slug + "/";
    document.title = page.title + " в Варшаве — Romani Music Studio";
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[name="description"]').content = page.description;
    for (const [key, value] of Object.entries({title: document.title, description: page.description, url})) {
        document.querySelector('meta[property="og:' + key + '"]').content = value;
    }
}

export default function App() {
    return page ? <Service page={page}/> : <HomeScreen />;
}
