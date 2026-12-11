const techStack = [
  { name: "HTML", image: "/images/html5.svg" },
  { name: "CSS", image: "/images/css.svg" },
  { name: "JavaScript", image: "/images/javascript.webp" },
  { name: "React.js", image: "/images/react2.webp" },
  { name: "Node.js", image: "/images/node2.webp" },
  { name: "MongoDB", image: "/images/mongo.webp" },
  { name: "n8n", image: "/images/n8n.svg" },
  { name: "Figma", image: "/images/figma.svg" },
];

const TechStack = () => {
  return (
    <section className="techstack" aria-labelledby="techstack-heading">
      <h2 id="techstack-heading">My Tech Stack</h2>
      <div className="techstack-grid">
        {techStack.map((tech) => (
          <article className="techstack-card" key={tech.name}>
            <div className="techstack-logo">
              <img src={tech.image} alt="" />
            </div>
            <h3>{tech.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
