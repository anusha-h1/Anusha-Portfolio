import {createRoot} from 'react-dom/client'
import '@fontsource-variable/manrope'
import './styles/site.css'
import Portfolio from './pages/Portfolio'
createRoot(document.getElementById('root')!).render(<Portfolio/>)