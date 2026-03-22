import { Routes, Route } from 'react-router-dom'
import './App.css'
import { AuthTabs } from './components/AuthTabs/AuthTabs'
import { TimelinePage } from './pages/TimelinePage'

function App() {

  return (
    <Routes>
      <Route path="/" element={<AuthTabs />} />
      <Route path="/timeline" element={<TimelinePage />} />
    </Routes>
  )
}

export default App
