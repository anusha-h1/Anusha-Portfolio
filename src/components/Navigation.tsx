import {Sun,Moon,Menu,X, Github,Linkedin,CodeXml} from 'lucide-react'
import {links,useNavigation} from '../hooks/useNavigation'
import data from '../data/profile.json'
export function Navigation(){
 const {active,light,setLight,menu,setMenu}=useNavigation()
 return <header><div className="wrap flex items-center justify-between">
 <a className="brand" href="#home" aria-label="Anusha Halakeri home" onClick={()=>setMenu(false)}>{data.name}</a>
 <nav id="navigation" className={menu?'show':''}>{links.map(l=><a onClick={()=>setMenu(false)} key={l} href={'#'+l.toLowerCase()} aria-current={l===active?'location':undefined}>{l}</a>)}</nav>
 <div className="flex gap-2"><button className="icon" aria-label="Toggle color theme" onClick={()=>setLight(!light)}>{light?<Moon/>:<Sun/>}</button>
 <button className="icon menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
}
export function Social(){
 return <div className="social flex flex-wrap items-center gap-5">{Object.entries(data.social).map(([name,url],i)=>{
 const Icon=[Github,Linkedin,CodeXml][i]
 return <a key={name} href={url} target="_blank" rel="noreferrer"><Icon size={18}/>{name}</a>
 })}</div>
}