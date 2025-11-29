import img from "../assets/hero3.jpg"
import './hero.css'

export default function Hero() {
    return (
        <section>
            <img src={img} alt="Hero" />
        </section>
    )
}