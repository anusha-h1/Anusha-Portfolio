import {useRef,useState} from 'react'
import {ArrowUpRight,X,Github,ExternalLink,Users,ShoppingBag,TerminalSquare,Map} from 'lucide-react'
import d from '../data/profile.json'
type Project=typeof d.projects[number]
function Tags({p}:{p:Project}){return <div className="tags">{p.stack.split(', ').map(t=><span key={t}>{t}</span>)}</div>}
export default function Projects(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [project,setProject]=useState(d.projects[0])
 return <><div className="grid md:grid-cols-2 gap-5">{d.projects.map((p,i)=>{
 const Icon=[Users,ShoppingBag,TerminalSquare,Map][i%4]
 return <article className="card project" key={p.title}>
 <div className="flex items-center gap-4"><Icon className="tile"/><small>{p.category}</small></div>
 <h3><button onClick={()=>{setProject(p);dialog.current?.showModal()}}>{p.title}<ArrowUpRight/></button></h3>
 <p>{p.summary}</p><Tags p={p}/></article>
 })}</div>
 <dialog ref={dialog} aria-labelledby="project-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
 <div className="dialogBody"><button autoFocus className="icon absolute right-5 top-5" aria-label="Close details" onClick={()=>dialog.current?.close()}><X/></button>
 <small>{project.category}</small><h3 id="project-title">{project.title}</h3><p>{project.summary}</p>
 <ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul>
 <h4>Engineering challenge</h4><p>{project.challenge}</p><Tags p={project}/>
 <div className="flex flex-wrap gap-3 mt-6">{project.repo?<a className="btn" href={d.social.GitHub+'/'+project.repo} target="_blank" rel="noreferrer"><Github/>{project.title==='SQLBuddy'?'Contribution repository':'Source code'}</a>:<p>Private repository</p>}
 {project.demo&&<a className="btn primary" href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink/></a>}</div></div></dialog></>
}