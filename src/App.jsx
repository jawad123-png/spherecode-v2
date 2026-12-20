import Home from './pages/Home.jsx'
import Ecommerce from './pages/Ecommerce.jsx'
import Property from './pages/Property.jsx'
import Pilot from './pages/Pilot.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Work from './pages/Work.jsx'
import Software from './pages/Software.jsx'
import { Privacy, Terms } from './pages/Legal.jsx'

/* Static multi-page build: each URL is a real HTML file, so routing here
   only picks which component hydrates into it. */
const ROUTES = [
  [/\/ecommerce\/?$/, Ecommerce],
  [/\/property-management\/?$/, Property],
  [/\/pilot\/?$/, Pilot],
  [/\/about\/?$/, About],
  [/\/contact\/?$/, Contact],
  [/\/work\/?$/, Work],
  [/\/software\/?$/, Software],
  [/\/privacy\/?$/, Privacy],
  [/\/terms\/?$/, Terms],
]

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const hit = ROUTES.find(([re]) => re.test(path))
  const View = hit ? hit[1] : Home
  return <View />
}
