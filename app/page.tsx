import { Hero, About, Experience, Project, Video, Contact, SocialLink } from "@/types";

export default async function Home() {
  // Ambil semua data dari endpoint /all
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/portfolio/all`, {
    cache: 'no-store'
  });

  const response = await res.json();
  const { hero, about, experiences, projects, videos, contact, social_links } = response.data;

  return (
    <main className="max-w-6xl mx-auto p-8 space-y-20">

      {/* SECTION HERO */}
      <section className="text-center py-20">
        <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-medium">
          {hero.badge}
        </span>
        <h1 className="text-6xl font-bold mt-6 text-dark">{hero.headline}</h1>
        <p className="text-gray-500 mt-4 text-xl">{hero.subheadline}</p>

        {/* Modifikasi src di bawah ini */}
        <img
          src={`http://admin-dasboard.test/storage/${hero.image_url}`}
          alt="Hero"
          className="mt-10 w-full max-w-2xl mx-auto rounded-2xl shadow-lg"
        />
      </section>
      {/* SECTION ABOUT */}
      <section className="grid md:grid-cols-2 gap-10 border-t pt-20">
        <div>
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-gray-600 leading-relaxed">{about.description}</p>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="font-bold mb-2">Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {about.expertises.map((ex: any) => (
                <span key={ex.id} className="bg-gray-100 px-3 py-1 rounded-md text-sm">{ex.name}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-2">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {about.tools.map((tool: any) => (
                <span key={tool.id} className="bg-gray-100 px-3 py-1 rounded-md text-sm">{tool.name}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION EXPERIENCE */}
      <section className="border-t pt-20">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-dark sticky top-10">Experience</h2>
          </div>
          <div className="md:col-span-2 space-y-12">
            {experiences.map((exp: Experience) => (
              <div key={exp.id} className="relative pl-8 border-l-2 border-gray-100 hover:border-primary transition-colors group">
                {/* Dot Indicator */}
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-gray-200 group-hover:border-primary transition-colors" />

                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-dark">{exp.position}</h3>
                    <p className="text-primary font-medium">{exp.company_name}</p>
                  </div>
                  <div className="text-sm font-bold text-gray-400 mt-1 md:mt-0 uppercase tracking-widest">
                    {exp.start_year} — {exp.is_current ? 'Present' : exp.end_year}
                  </div>
                </div>

                <p className="text-gray-500 leading-relaxed max-w-2xl">
                  {exp.description}
                </p>

                <div className="mt-2 text-xs font-bold text-gray-400 uppercase tracking-tighter">
                  {exp.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION PROJECTS */}
      <section className="border-t pt-20">
        <h2 className="text-3xl font-bold mb-10 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project: Project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="overflow-hidden rounded-xl bg-gray-100 aspect-video mb-4">
                <img
                  src={`http://admin-dasboard.test/storage/${project.thumbnail}`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-gray-500">{project.category} • {project.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION VIDEOS */}
      <section className="border-t pt-20 pb-20">
        <h2 className="text-3xl font-bold mb-10 text-center">Video Reels</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {videos.map((video: Video) => (
            <div key={video.id} className="rounded-xl overflow-hidden shadow-md">
              {/* Modifikasi src di bawah ini */}
              <video
                src={`http://admin-dasboard.test/storage/${video.video_url}`}
                controls
                className="w-full aspect-video object-cover"
              />
              <div className="p-4 bg-white">
                <p className="font-medium">{video.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION FOOTER / CONTACT */}
      <footer className="border-t pt-20 pb-10 text-center space-y-12">
        <div className="space-y-4">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Get In Touch</span>
          <h2 className="text-5xl md:text-7xl font-bold text-dark">
            Let's create something <br />
            <span className="text-primary italic">extraordinary</span> together.
          </h2>
        </div>

        <div className="py-10">
          <a
            href={`mailto:${contact.email}`}
            className="text-3xl md:text-5xl font-medium hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-2"
          >
            {contact.email}
          </a>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-20 border-t border-gray-100 gap-6">
          <div className="flex gap-6 font-bold">
            {social_links.map((link: SocialLink) => (
              <a key={link.id} href={link.url} target="_blank" className="hover:text-primary uppercase tracking-wider text-sm">
                {link.platform} : {link.url.split('/').pop()}
              </a>
            ))}
          </div>

          <div className="text-gray-400 text-sm uppercase tracking-widest">
            © {new Date().getFullYear()} THE CURATED PROFESSIONAL
          </div>
        </div>
      </footer>
    </main>
  );
}