import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Admin/Login'
import Dashboard from './pages/Admin/Dashboard'
import Articles from './pages/Admin/Articles'
import CreateArticle from './pages/Admin/CreateArticle'
import EditArticle from './pages/Admin/EditArticle'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/articles" 
          element={
            <ProtectedRoute>
              <Articles />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/articles/create" 
          element={
            <ProtectedRoute>
              <CreateArticle />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/articles/edit/:id" 
          element={
            <ProtectedRoute>
              <EditArticle />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  )
}

export default App
