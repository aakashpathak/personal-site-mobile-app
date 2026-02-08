import "./Skills.css";

interface SkillCategory {
  name: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "HTML/CSS", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Python", "Express", "REST APIs", "GraphQL", "PostgreSQL"],
  },
  {
    name: "Tools & DevOps",
    skills: ["Git", "Docker", "Linux", "CI/CD", "AWS", "Vite"],
  },
  {
    name: "Other",
    skills: ["Figma", "Agile", "Testing", "Performance", "Accessibility", "Mobile"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <p className="section-label">// skills</p>
      <h2 className="section-title">Technologies I work with</h2>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.name} className="skill-category">
            <h3 className="skill-category-name">{category.name}</h3>
            <div className="skill-list">
              {category.skills.map((skill) => (
                <span key={skill} className="skill-item">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
