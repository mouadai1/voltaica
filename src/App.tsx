import { Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/layout/Shell'
import { Dashboard } from './pages/Dashboard'
import { KnowledgeTree } from './pages/KnowledgeTree'
import { SchoolPage } from './pages/SchoolPage'
import { LessonPage } from './pages/LessonPage'
import { Timeline } from './pages/Timeline'
import { MathsTrack } from './pages/MathsTrack'
import { Missions } from './pages/Missions'
import { Trials } from './pages/Trials'
import { About } from './pages/About'

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tree" element={<KnowledgeTree />} />
        <Route path="/history" element={<Timeline />} />
        <Route path="/mathematics" element={<MathsTrack />} />
        <Route path="/trials" element={<Trials />} />
        <Route path="/missions" element={<Missions />} />
        <Route path="/about" element={<About />} />
        <Route path="/school/:id" element={<SchoolPage />} />
        <Route path="/lesson/:id" element={<LessonPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
