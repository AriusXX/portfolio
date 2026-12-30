import Nav from "./components/Nav";
import ProjectCard from "./components/ProjectCard";
import { projects } from "./data/projects";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-800">
      <Nav />
      <main className="mx-auto max-w-3xl px-6">
        <section id="home" className="py-24">
          <h1 className="text-4xl font-bold">Billy Rodriguez</h1>
          <p className="mt-3 text-neutral-600">
            Computer Science student at Portland State University.
          </p>
        </section>

        <section id="projects" className="py-24">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="mt-6">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section id="about" className="py-24">
          <h2 className="text-2xl font-semibold">About</h2>
        </section>

        <section id="contact" className="py-24">
          <h2 className="text-2xl font-semibold">Contact</h2>
        </section>
      </main>
    </div>
  );
}