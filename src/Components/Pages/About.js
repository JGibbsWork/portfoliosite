
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="ABOUT">
      <div className="pageContainer">
        <Link
          to="/"
          style={{ textDecoration: "none" }}
          className="link"
          aria-label="Back to home"
        >
          <FaArrowAltCircleLeft className="back" size="1.5rem" />
        </Link>

        <h2 className="aboutTitle">HEY, I'M JAMES</h2>

        <div className="aboutMe">
          <h4 className="aboutPullQuote">
            I love making complex things feel personal.
          </h4>

          <p className="aboutMe">
            Hotels, casinos, developer tools, playlists, recommendation
            engines. Different mediums, same instinct. If there's a
            medium, there's an opportunity to delight.
          </p>

          <p className="aboutMe">
            I cut my teeth at Hard Rock designing experiences that
            brought music, technology, and hospitality together.
            From curated playlists and scent profiling to audiovisual
            automation, custom video content, and light shows spanning
            entire gaming floors, my job was to make spaces feel alive.
          </p>

          <p className="aboutMe">
            I also pitched and launched WAX, a vinyl lending experience
            developed in partnership with Crosley. What began as a pilot
            in San Diego grew into a program introduced across Hard
            Rock's hotel portfolio.
          </p>

          <p className="aboutMe">
            Software was the next medium. I've spent more than five
            years at JPMorgan Chase building internal software products,
            developer tooling, and release automation. I'm particularly
            drawn to problems that require technical judgment, an
            understanding of the people using the technology, and
            ownership from idea through delivery.
          </p>

          <p className="aboutMe">
            That curiosity extends well beyond my day job. I build
            software to discover music through local venues, explore
            cities through neighborhood-first travel recommendations,
            and automate the little things that make everyday life
            more interesting.
          </p>

          <p className="aboutMe">
            Explore some of my personal software projects:{" "}
            <Link
              to="/work"
              style={{ textDecoration: "none" }}
              className="link"
            >
              <span>CODE</span>
            </Link>
          </p>

          <p className="aboutMe">
            I also coordinate volunteers for PRIDEChicago, where I've
            helped grow our volunteer program from around 40 people
            to more than 200. Building the structures that give
            community members real ownership of the parade has been
            one of my most rewarding experiences.
          </p>

          <p className="aboutMe">
            Not everything I make starts with a line of code.
            Sometimes it's a projection-mapped museum exhibition,
            a musical experience, or a new way to bring people
            together. I love experimenting with different mediums
            and seeing what happens when they intersect.
          </p>

          <p className="aboutMe">
            Explore the more creative side of my work:{" "}
            <Link
              to="/creative"
              style={{ textDecoration: "none" }}
              className="link"
            >
              <span>CRAFT</span>
            </Link>
          </p>

          <h3>
            Based in Chicago. Always in the middle of something.
            Let's see what we can make together:{" "}
            <a
              href="https://drive.google.com/file/d/15tzjZrHNQt0R46ju4GwFC72qdCtGytv-/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              RESUME
            </a>
          </h3>
        </div>
      </div>
    </div>
  );
}
