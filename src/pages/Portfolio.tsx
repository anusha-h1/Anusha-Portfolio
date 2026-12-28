import {type ReactNode} from 'react'
import {motion,MotionConfig} from 'framer-motion'
import {ArrowDown,ArrowUp,ArrowUpRight,Download,Database,Braces,Layers3,PanelsTopLeft,Server,GitBranch,Award,MapPinned,Mail} from 'lucide-react'
import {Navigation,Social} from '../components/Navigation'
import Wave from '../assets/Wave'
import Projects from '../sections/Projects'
import d from '../data/profile.json'

function Section({name,title,children}:{name:string,title:string,children:ReactNode}){
 return <section id={name.toLowerCase()}><motion.div className="wrap" initial={{opacity:.35,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.05}} transition={{duration:.45}}>
 <small className="label">{name}</small><h2>{title}</h2>{children}</motion.div></section>
}
export default function Portfolio(){
 const e=d.experience
 return <MotionConfig reducedMotion="user"><a className="skip" href="#home">Skip to content</a>
 <Navigation/><main>
 <section id="home"><Wave/><div className="wrap hero">
 <div className="copy"><div className="status"><i/>Open to opportunities</div>
 <h1>Anusha <span>Halakeri</span></h1>
 <div className="role">Java Full Stack Developer <b>|</b> Software Engineer</div>
 <p>{d.intro}</p>
 <div className="actions flex flex-wrap gap-3"><a className="btn primary" href="#projects">View projects <ArrowUpRight/></a>
 <a className="btn" href="/Anusha-Halakeri.pdf" download>Download résumé <Download/></a></div>
 <Social/></div>
 <a href="#about" className="scroll"><ArrowDown size={15}/> Scroll to explore</a>
 </div></section>
 <Section name="About" title="How I build software">
 <div className="grid md:grid-cols-2 gap-6 md:gap-16 prose"><p>I’m a 2026 Computer Science and Engineering graduate. My favorite part of full-stack work is tracing a request from a React form through a Spring controller to the row it changes in MySQL.</p>
 <p>During my internship, I tested REST APIs and debugged data across application layers. Contributing to SQLBuddy gave me a different problem to solve — how to make a generated query easier to check and understand.</p></div></Section>
 <Section name="Skills" title="My engineering toolkit">
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{Object.entries(d.skills).map(([k,v],i)=>{
 const Icon=[Braces,Server,PanelsTopLeft,Database,Layers3,GitBranch][i]
 return <article className="card" key={k}><Icon/><h3>{k}</h3><p>{v}</p></article>
 })}</div></Section>
 <Section name="Experience" title="Internship">
 <div className="timeline"><article><time>{e.dates}</time><div><h3>{e.title}</h3><strong>{e.org}</strong>
 <ul>{e.tasks.map(t=><li key={t}>{t}</li>)}</ul></div></article></div></Section>
 <Section name="Projects" title="Selected work"><Projects/></Section>
 <Section name="Achievements" title="Open source & hackathons">
 <div className="grid md:grid-cols-2 gap-5">{d.awards.map(([title,org,detail],i)=>{
 const Icon=i?MapPinned:Award
 return <article className="card award" key={title}><Icon/><h3>{title}</h3><strong>{org}</strong><p>{detail}</p></article>
 })}</div>
 <h3 className="mt-10">Certifications</h3><ul>{d.certifications.map(c=><li key={c}>{c}</li>)}</ul></Section>
 <Section name="Education" title="Academic background">
 <div className="timeline">{d.education.map(([date,degree,school,grade])=><article key={degree}><time>{date}</time><div><h3>{degree}</h3><p>{school}</p><strong>{grade}</strong></div></article>)}</div></Section>
 <Section name="Contact" title="Let's Build Something Meaningful.">
 <p>Have a Java or full-stack opportunity in mind? I’d love to hear from you.</p>
 <a className="btn primary my-8" href={'mailto:'+d.email}><Mail/>{d.email}</a><Social/></Section>
 </main>
 <footer><div className="wrap flex flex-wrap items-center justify-between gap-6"><div>© {new Date().getFullYear()} {d.name}<br/>Java Full Stack Developer</div>
 <Social/><a href="#home">Back to top <ArrowUp size={16}/></a><span>Designed and built with React</span></div></footer></MotionConfig>
}