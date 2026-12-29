import Link from 'next/link';
import Image from 'next/image';
import { projects } from '@/data/projects';
import { Exhibition } from '@/components/practice/Exhibition';
import { FeaturedProject } from '@/components/practice/FeaturedProject';
import { ProjectShelf } from '@/components/practice/ProjectShelf';
import { MusicShelf } from '@/components/practice/MusicShelf';
import { SiteFooter } from '@/components/editorial/SiteFooter';
import a from './practice.module.css';

const selected = ['voculos', 'ecosimulator', 'alimapa', 'puro-suco-indie', 'escola-da-cidade', 'orbita']
  .flatMap(id => projects.filter(project => project.id === id));
const archive = [...projects].sort((a, b) => (b.year ?? '').localeCompare(a.year ?? ''));

function ChapterTitle({ number, children }: { number: string; children: React.ReactNode }) {
  return <header className={a.chapterTitle}><span>/{number}</span><h2>{children}</h2></header>;
}

export default function Home() {
  return (
    <Exhibition>
      <section id="home" data-sheet className={`${a.sheet} ${a.coverSheet}`}>
        <div className={`${a.paper} ${a.coverPaper}`}>
          <div className={a.coverInner}>
            <h1 className={a.identity} aria-label="Lucas Feliciano">
              <span className={a.firstName}>Lucas</span>
              <Image className={a.portrait} src="/practice/portrait.webp" alt="" width={900} height={900} unoptimized preload/>
              <span className={a.lastName}>Feliciano</span>
            </h1>
            <div className={a.coverBottom}>
              <span>São Paulo</span>
              <a href="#sound" className={a.nextPage} aria-label="Some Songs">01 / Some Songs <span>↓</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="sound" data-sheet className={`${a.sheet} ${a.musicSheet}`}>
        <div className={a.paper}>
          <ChapterTitle number="01">Some Songs</ChapterTitle>
          <MusicShelf/>
        </div>
      </section>

      <section id="space" data-sheet className={`${a.sheet} ${a.artSheet}`}>
        <div className={a.paper}>
          <ChapterTitle number="02">Technology<br/>of Art.</ChapterTitle>
          <div className={a.gallery}>
            <figure className={a.galleryLarge} id="body">
              <Image src="/practice/body-art.webp" alt="Blue and turquoise body painting" width={854} height={1000} unoptimized/>
              <figcaption><span>01 / Visual experiments</span><strong>Body as a surface</strong></figcaption>
            </figure>
            <figure>
              <Image src="/projects/upay3food/xray.png" alt="Price X-ray interface" width={700} height={700} unoptimized/>
              <figcaption><span>02 / Interfaces</span><strong>UPAY3FOOD</strong></figcaption>
            </figure>
            <figure>
              <Image src="/practice/electronics.webp" alt="Workbench with electronic components and prototypes" width={753} height={1000} unoptimized/>
              <figcaption><span>03 / Fabrication process</span><strong>Electronics & prototypes</strong></figcaption>
            </figure>
            <figure>
              <Image src="/projects/voculos/build.jpg" alt="Team assembling the VOCULOS prototype" width={1000} height={750} unoptimized/>
              <figcaption><span>04 / Fabrication process</span><strong>Building VOCULOS</strong></figcaption>
            </figure>
            <figure>
              <Image src="/projects/ecosimulator/dashboard.jpg" alt="Driver in a prototype telemetry cockpit" width={1000} height={750} unoptimized/>
              <figcaption><span>05 / Interfaces & objects</span><strong>EcoSimulator</strong></figcaption>
            </figure>
          </div>
          <article className={a.berbela}><span>06 / Architecture · Escola da Cidade · 2026</span><h3>Complexo Berbela</h3><p>Cultural centre study · Paraisópolis · In progress</p></article>
        </div>
      </section>

      <section id="ohtake" data-sheet className={`${a.sheet} ${a.featuredSheet}`}>
        <div className={a.paper}>
          <FeaturedProject
            number="03"
            eyebrow="Featured — Professional work"
            name="ohtake"
            subtitle="Digital archive for the ohtake architecture studio — around 200 works on an interactive map and a timeline by decade. Ruy Ohtake & Rodrigo Ohtake, São Paulo."
            caseHref="/projects/ohtake"
            liveHref="https://ohtake.com.br/"
            covers={[
              { src: '/projects/ohtake/cover.jpg', alt: 'ohtake home page with Hotel Unique at dusk', label: 'Home' },
              { src: '/projects/ohtake/map.jpg', alt: 'Interactive map of ohtake works across Brazil', label: 'Map' },
              { src: '/projects/ohtake/timeline.jpg', alt: 'Timeline of ohtake works by decade', label: 'Timeline' },
            ]}
          />
        </div>
      </section>

      <section id="selected" data-sheet className={`${a.sheet} ${a.techSheet}`}>
        <div className={a.paper}>
          <ChapterTitle number="04">Art of<br/>Technology.</ChapterTitle>
          <div className={a.projectGallery}>
            {selected.map((project, index) => (
              <Link className={a.projectTile} href={project.link} key={project.id}>
                <div className={a.projectVisual}>
                  {project.image ? <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized/> : <span>{project.name}</span>}
                </div>
                <div className={a.projectCaption}><span>{String(index + 1).padStart(2, '0')} / {project.year ?? 'Project'}</span><h3>{project.name} <span>↗</span></h3></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="archive" data-sheet className={`${a.sheet} ${a.archiveSheet}`}>
        <div className={a.paper}>
          <ChapterTitle number="05">Archive</ChapterTitle>
          <ProjectShelf items={archive} blurb="The whole archive, as covers. Toss them around, line them up, open one." />
          <nav className={a.archiveLinks} aria-label="More work">
            <Link href="/about">About ↗</Link><Link href="/logbook">Logbook ↗</Link><Link href="/portfolio">Digital projects ↗</Link><a href="https://www.youtube.com/@Felica-The-Impossible/releases" target="_blank" rel="noreferrer">Music archive ↗</a>
          </nav>
        </div>
      </section>

      <section id="contact" data-sheet className={`${a.sheet} ${a.contactSheet}`}>
        <div className={a.paper}>
          <ChapterTitle number="06">Contact</ChapterTitle>
          <SiteFooter inExhibition/>
        </div>
      </section>
    </Exhibition>
  );
}
