import Site from './ui/Site.jsx'
import Landing from './ui/Landing.jsx'
import Cursor from './ui/Cursor.jsx'
import Loader from './ui/Loader.jsx'
import MotionToggle from './ui/MotionToggle.jsx'

/* The e-commerce care landing page is the cold-email destination and is
   deliberately a different product: light, no dark atmosphere, no custom
   cursor, no loader veil and no site nav. It bypasses the shell entirely. */
const isLanding = () => /\/ecommerce-customer-care\/?$/.test(window.location.pathname)

export default function App() {
  if (isLanding()) return <Landing />

  return (
    <>
      {/* deep-dark atmosphere — blueprint grid + soft wash + grain + vignette */}
      <div className="bgwash" />
      <div className="gridbg" />
      <div className="grain" />
      <div className="vignette" />

      <Site />

      <Cursor />
      <MotionToggle />
      <Loader />
    </>
  )
}
