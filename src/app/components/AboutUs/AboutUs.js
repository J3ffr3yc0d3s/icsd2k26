
import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-heading">
          <h2>
            Where Ideas Meet
            <br />
            <span>Innovation.</span>
          </h2>

          <p>
            ICSD is a community of passionate minds
            driven by technology, creativity and
            collaboration. We create opportunities
            to learn, experiment and transform
            innovative ideas into meaningful impact.
          </p>
        </div>

        <div className="about-image">
          <div className="image-placeholder">
            <span>OUR PEOPLE. OUR PURPOSE.</span>
            <p>ICSD Core Team Photograph</p>
          </div>
        </div>

        <div className="about-bottom">
          <span>01 — INNOVATION</span>
          <span>02 — COLLABORATION</span>
          <span>03 — CREATIVITY</span>
        </div>

      </div>
    </section>
  );
}
