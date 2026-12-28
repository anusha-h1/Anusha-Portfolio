export default function Wave(){
 return <svg className="wave" viewBox="0 0 1440 320" preserveAspectRatio="none" fill="none" aria-hidden="true">
  <defs><linearGradient id="ink"><stop stopColor="#9578fb"/><stop offset=".49" stopColor="#9276f7" stopOpacity=".12"/><stop offset="1" stopColor="#569cfb"/></linearGradient></defs>
  <g stroke="url(#ink)" strokeWidth=".85">
   {Array.from({length:32},(_,i)=>
    <path key={i} d={`M-50 ${42+i*7} C255 ${95-i*4},335 ${350+i},720 ${226+i*3} S1200 ${30+i*11},1490 ${126-i*3}`}/>
   )}
  </g>
 </svg>
}
