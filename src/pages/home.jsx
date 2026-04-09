import About from "../components/about";
import CallToAction from "../components/callToAction";
import Departments from "../components/departments";
import HeroSlider from "../components/heroSlider";
import ShowDoctors from "../components/ShowDoctors";
import State from "../components/state";

export default function Home(){
return(
<>
    <HeroSlider />
    <CallToAction />
    <About />
    <State />
    <Departments />
    <ShowDoctors />
</>
)
}