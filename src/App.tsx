import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { Journey } from './pages/Journey'

/* The Journey is the landing page and ships in the main chunk; every
   other page is its own chunk, fetched the first time it is visited. */
const page = <T extends Record<string, React.ComponentType>>(load: () => Promise<T>, name: keyof T) =>
  lazy(() => load().then(m => ({ default: m[name] as React.ComponentType })))

const Dashboard = page(() => import('./pages/Dashboard'), 'Dashboard')
const KnowledgeTree = page(() => import('./pages/KnowledgeTree'), 'KnowledgeTree')
const SchoolPage = page(() => import('./pages/SchoolPage'), 'SchoolPage')
const LessonPage = page(() => import('./pages/LessonPage'), 'LessonPage')
const Timeline = page(() => import('./pages/Timeline'), 'Timeline')
const MathsTrack = page(() => import('./pages/MathsTrack'), 'MathsTrack')
const Missions = page(() => import('./pages/Missions'), 'Missions')
const Trials = page(() => import('./pages/Trials'), 'Trials')
const About = page(() => import('./pages/About'), 'About')
const Daily = page(() => import('./pages/Daily'), 'Daily')
const Arena = page(() => import('./pages/Arena'), 'Arena')
const Trophies = page(() => import('./pages/Trophies'), 'Trophies')

const Loading = () => <div className="page-loading" aria-busy="true"><div className="skel" style={{ width: '40%' }} /></div>

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<Journey />} />
        <Route path="/dashboard" element={<Suspense fallback={<Loading />}><Dashboard /></Suspense>} />
        <Route path="/tree" element={<Suspense fallback={<Loading />}><KnowledgeTree /></Suspense>} />
        <Route path="/history" element={<Suspense fallback={<Loading />}><Timeline /></Suspense>} />
        <Route path="/mathematics" element={<Suspense fallback={<Loading />}><MathsTrack /></Suspense>} />
        <Route path="/trials" element={<Suspense fallback={<Loading />}><Trials /></Suspense>} />
        <Route path="/missions" element={<Suspense fallback={<Loading />}><Missions /></Suspense>} />
        <Route path="/daily" element={<Suspense fallback={<Loading />}><Daily /></Suspense>} />
        <Route path="/arena" element={<Suspense fallback={<Loading />}><Arena /></Suspense>} />
        <Route path="/arena/:school" element={<Suspense fallback={<Loading />}><Arena /></Suspense>} />
        <Route path="/trophies" element={<Suspense fallback={<Loading />}><Trophies /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<Loading />}><About /></Suspense>} />
        <Route path="/school/:id" element={<Suspense fallback={<Loading />}><SchoolPage /></Suspense>} />
        <Route path="/lesson/:id" element={<Suspense fallback={<Loading />}><LessonPage /></Suspense>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
