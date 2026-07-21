import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Components/Layout/Layout'

const Home = lazy(() => import('./Pages/Home/Home'))

const App = () => {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
