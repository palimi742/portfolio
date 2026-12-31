const skills = [
  ["Languages", "Python, JavaScript, C++, C, SQL, HTML & CSS"],
  ["Frameworks & libraries", "React, Node.js, Express.js, D3, OpenCV, NumPy"],
  [
    "Tools & platforms",
    "Git, GitHub, PostgreSQL, Firebase, MySQL, Linux, Vercel, Netlify",
  ],
];

export default function Toolkit() {
  return (
    <section className="page-section toolkit" aria-labelledby="toolkit-title">
      <div className="section-heading">
        <h2 id="toolkit-title" data-reveal="heading">
          Toolkit
        </h2>
      </div>
      <dl className="skill-list">
        {skills.map(([label, items]) => (
          <div key={label} data-reveal="item">
            <dt>{label}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
