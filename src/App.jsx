import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AutomataSolver from './pages/AutomataSolver'
import DiagramChallenge from './pages/DiagramChallenge'
import QuizArena from './pages/QuizArena'
import ReverseAutomataLab from './pages/ReverseAutomataLab'
import ProgressDashboard from './pages/ProgressDashboard'

const PAGES = {
  home: Home,
  automata: AutomataSolver,
  diagram: DiagramChallenge,
  quiz: QuizArena,
  reverse: ReverseAutomataLab,
  progress: ProgressDashboard,
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const navigate = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const PageComponent = PAGES[currentPage] || Home

  return (
    <div className="app-root">
      <Navbar currentPage={currentPage} navigate={navigate} />

      <main className="app-main">
        <PageComponent navigate={navigate} />
      </main>

      {/* Consistent Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">TOC</span>
            <div className="footer-brand-text">
              <span className="footer-title">TOC Smart Lab</span>
              <p className="footer-subtitle">Interactive Theory of Computation Learning Platform</p>
            </div>
          </div>

          <div className="footer-nav">
            <button onClick={() => navigate('home')} className="footer-link">Home</button>
            <span className="footer-sep">|</span>
            <button onClick={() => navigate('automata')} className="footer-link">Solver</button>
            <span className="footer-sep">|</span>
            <button onClick={() => navigate('diagram')} className="footer-link">Challenge</button>
            <span className="footer-sep">|</span>
            <button onClick={() => navigate('quiz')} className="footer-link">Quiz</button>
            <span className="footer-sep">|</span>
            <button onClick={() => navigate('reverse')} className="footer-link">Reverse Lab</button>
            <span className="footer-sep">|</span>
            <button onClick={() => navigate('progress')} className="footer-link">Progress</button>
          </div>

          <div className="footer-copy">
            Designed for Computer Science & Engineering Students · Interactive SVG & Pure Web Standards
          </div>
        </div>
      </footer>
    </div>
  )
}
