import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ExercisesPage } from './pages/ExercisesPage'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<ExercisesPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App