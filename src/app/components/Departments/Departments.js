
import "./Departments.css";

const departments = [
  {
    number: "01",
    name: "Technical",
    description:
      "Developing technical expertise, building innovative solutions and exploring emerging technologies.",
    icon: "⌘",
  },
  {
    number: "02",
    name: "Design",
    description:
      "Creating engaging visual experiences through creativity, branding and thoughtful design.",
    icon: "✳",
  },
  {
    number: "03",
    name: "Management",
    description:
      "Planning activities, coordinating teams and ensuring the smooth execution of club initiatives.",
    icon: "◈",
  },
  {
    number: "04",
    name: "Marketing",
    description:
      "Building the club's presence, promoting initiatives and connecting with the wider community.",
    icon: "↗",
  },
  {
    number: "05",
    name: "Media",
    description:
      "Capturing events, creating content and sharing the club's stories with the world.",
    icon: "◎",
  },
];

export default function Departments() {
  return (
    <section className="departments-section" id="departments">
      <div className="departments-container">

        <div className="departments-header">
          <span className="departments-tag">
            WHAT WE DO
          </span>

          <h2>
            Meet Our <span>Departments.</span>
          </h2>

          <p>
            Every great idea needs a great team.
            Discover the departments that bring
            creativity, technology and innovation
            together at ICSD.
          </p>
        </div>

        <div className="departments-grid">
          {departments.map((department) => (
            <article
              className="department-card"
              key={department.number}
            >
              <div className="department-top">
                <span className="department-number">
                  {department.number}
                </span>

                <span className="department-icon">
                  {department.icon}
                </span>
              </div>

              <h3>{department.name}</h3>

              <p>{department.description}</p>

              <div className="department-line"></div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
