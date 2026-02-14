import Hero from '@/components/Hero';
import Carousel from '@/components/Carousel';
import Link from 'next/link';
import { HiArrowNarrowRight } from 'react-icons/hi';

async function getData() {
  try {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

    // Fetch data in parallel
    const [projectsRes] = await Promise.all([
      fetch(`${apiBase}/projects?featured=true`, { cache: 'no-store' }),
    ]);

    const projectsData = await projectsRes.json();

    return {
      projects: projectsData.projects || [],
    };
  } catch (error) {
    console.error('Failed to fetch home data:', error);
    return {
      projects: [],
    };
  }
}

export default async function Home() {
  const data = await getData();

  return (
    <main className="min-h-screen">
      <Hero />

      {/* Featured Projects */}
      <section id="projects" className="py-24 w-full relative bg-[#1a1c16]">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-[family-name:var(--font-poppins)] text-[#dde1d1]">
              Featured Projects
            </h2>
            <div className="h-1 w-20 bg-[#b1c73a] mt-2 rounded-full" />
          </div>
          <Link href="/projects" className="hidden md:flex items-center gap-2 text-[#b1c73a] hover:underline font-mono">
            View All <HiArrowNarrowRight />
          </Link>
        </div>

        <div className="w-full relative">
          <Carousel
            fullWidth={true}
            autoplay={true}
            autoplayDelay={4000}
            pauseOnHover={true}
            loop={true}
            round={false}
            items={data.projects.map((project: any, index: number) => ({
              id: index,
              title: project.title,
              description: project.description,
              image: project.image.startsWith('http') ? project.image : `${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}${project.image}`,
              url: project.liveLink || project.githubLink
            }))}
          />
        </div>

        <div className="mt-8 flex justify-center md:hidden px-6">
          <Link href="/projects" className="flex items-center gap-2 text-[#b1c73a] hover:underline font-mono">
            View All Projects <HiArrowNarrowRight />
          </Link>
        </div>
      </section>



      {/* Contact CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-poppins)] text-[#dde1d1] mb-6">
          Have a project in mind?
        </h2>
        <p className="text-[#dde1d1]/70 max-w-2xl mx-auto mb-10 text-lg">
          I'm currently available for freelance work. If you have a project that needs some creative touch, let's get in touch!
        </p>
        <Link
          href="/contact"
          className="px-10 py-4 bg-[#b1c73a] text-[#282c20] text-lg font-bold rounded-md hover:bg-[#9aa835] transition-transform hover:-translate-y-1 inline-block shadow-[0_4px_14px_0_rgba(177,199,58,0.39)]"
        >
          Say Hello
        </Link>
      </section>


    </main>
  );
}
