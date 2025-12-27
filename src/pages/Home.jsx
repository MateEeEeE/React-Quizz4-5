import { useNavigate } from "react-router-dom";
import hero from "../assets/hero.png";
import "../styles/Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="home__card">
        <p className="home__eyebrow">iPhone 12 and iPhone 12 mini</p>

        <h1 className="home__title">Blast past fast.</h1>

        <p className="home__desc">
          A superpowerful chip. 5G speed. An advanced dual-camera system.
          A Ceramic Shield front that’s tougher than any smartphone glass.
          And a bright, beautiful OLED display.
          iPhone 12 has it all — in two great sizes.
        </p>

        <p className="home__price">
          From $24.95/mo. for 24 mo. or $599 before trade-in*
          <br/>
          <br/>
        </p>

        <button className="home__btn" onClick={() => navigate("/users")}>
          Buy
        </button>

        <div className="home__imageWrap">
          <img className="home__image" src={hero} alt="Hero phone" />
        </div>
      </div>
    </section>
  );
}



