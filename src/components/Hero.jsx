import img from "../assets/hero2.png"
import './hero.css'

export default function Hero() {
    return (
        <section>
            <img src={img} alt="Hero" />
        </section>
    )
}