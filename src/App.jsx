import { Helmet } from 'react-helmet-async'
import Loader        from './components/Loader'
import Navbar        from './components/Navbar'
import Cursor        from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import ScrollToTop   from './components/ScrollToTop'
import Home          from './pages/Home'
import { useTheme }  from './hooks/useTheme'

export default function App() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <>
      <Helmet>
        <title>Yusuf Moshood | Full Stack Developer</title>
        <meta name="description" content="Full Stack Developer Building Scalable Digital Solutions. Expert in Vue.js, PHP, Laravel, React, and modern web technologies." />
        <meta name="keywords" content="Full Stack Developer, Vue.js, PHP, Laravel, React, Web Developer, Yusuf Moshood" />
        <meta property="og:title" content="Yusuf Moshood | Full Stack Developer" />
        <meta property="og:description" content="Building Scalable Digital Solutions with Modern Web Technologies" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://yusufmoshood.dev" />
      </Helmet>

      {/* Skip-to-content for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[99999] focus:top-4 focus:left-4 btn-primary"
        aria-label="Skip to main content"
      >
        Skip to content
      </a>

      <Loader />
      <Cursor />
      <ScrollProgress />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <Home />
      <ScrollToTop />
    </>
  )
}
