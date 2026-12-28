import {useEffect,useState} from 'react'
export const links=['Home','About','Skills','Experience','Projects','Achievements','Education','Contact']
export function useNavigation(){
 const [active,setActive]=useState('Home')
 const [light,setLight]=useState(()=>localStorage.getItem('theme')==='light')
 const [menu,setMenu]=useState(false)
 useEffect(()=>{
 document.documentElement.dataset.theme=light?'light':'dark'
 localStorage.setItem('theme',light?'light':'dark')
 },[light])
 useEffect(()=>{
 const update=()=>setActive(window.innerHeight+scrollY>=document.documentElement.scrollHeight-4?'Contact':
 links.filter(l=>(document.getElementById(l.toLowerCase())?.getBoundingClientRect().top??Infinity)<=150).pop()||'Home')
 function close(e:KeyboardEvent){if(e.key==='Escape')setMenu(false)}
 update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('keydown',close)
 return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('keydown',close)}
 },[])
 return {active,light,setLight,menu,setMenu}
}