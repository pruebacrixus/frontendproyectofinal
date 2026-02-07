import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Componentes compartidos
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Páginas públicas
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PostDetail from './pages/PostDetail';

// Páginas privadas (requieren login)
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import MyPosts from './pages/MyPosts';
import Favorites from './pages/Favorites';

function App() {
  return (
    // AuthProvider envuelve toda la app para que cualquier componente 
    // pueda acceder al contexto de autenticación
    <AuthProvider>
      {/* BrowserRouter habilita la navegación con rutas */}
      <BrowserRouter>
        <div className="App">
          {/* Navbar aparece en todas las páginas */}
          <Navbar />
          
          <div className="main-content">
            {/* Definimos todas las rutas de la aplicación */}
            <Routes>
              {/* Rutas públicas - cualquiera puede acceder */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registro" element={<Register />} />
              <Route path="/publicacion/:id" element={<PostDetail />} />

              {/* Rutas privadas - solo usuarios logueados */}
              <Route 
                path="/perfil" 
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/crear-publicacion" 
                element={
                  <ProtectedRoute>
                    <CreatePost />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/mis-publicaciones" 
                element={
                  <ProtectedRoute>
                    <MyPosts />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/favoritos" 
                element={
                  <ProtectedRoute>
                    <Favorites />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </div>

          {/* ToastContainer muestra las notificaciones (mensajes de éxito/error) */}
          <ToastContainer 
            position="bottom-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
