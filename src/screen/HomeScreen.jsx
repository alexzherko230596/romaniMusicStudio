import Rental from "../components/Rental";
import Header from "../components/Header/Header";
import MainPage from "../components/MainPage/MainPage";
import AboutStudio from "../components/AboutStudio/AboutStudio";
import Teacher from "../components/Teacher/Teacher";
import Pricing from "../components/Pricing/Pricing";
import Feedback from "../components/Feedback/Feedback";
import FirstLesson from "../components/FirstLesson/FirstLesson";
import Map from "../components/Map/Map";
import Footer from "../components/Footer/Footer";

export default function HomeScreen() {
    return <>
        <Header />
        <main>
            <MainPage />
            <AboutStudio />
            <Teacher />
            <Pricing />
            <Rental />
            <Feedback />
            <FirstLesson />
            <Map />
        </main>
        <Footer />
    </>;
}
