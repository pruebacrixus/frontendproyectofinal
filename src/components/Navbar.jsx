import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { FaUser, FaHeart, FaPlus, FaList } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada exitosamente');
    navigate('/');
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        {/* Logo y nombre de la app */}
        <BootstrapNavbar.Brand as={Link} to="/">
          🛍️ Marketplace
        </BootstrapNavbar.Brand>

        {/* Botón hamburguesa para móviles */}
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />

        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          {/* Enlaces del lado izquierdo */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">
              Inicio
            </Nav.Link>
          </Nav>

          {/* Enlaces del lado derecho */}
          <Nav>
            {isAuthenticated() ? (
              // Si está logueado, mostramos el menú de usuario
              <>
                <Nav.Link as={Link} to="/crear-publicacion">
                  <FaPlus /> Publicar
                </Nav.Link>
                
                <NavDropdown 
                  title={
                    <>
                      <FaUser /> {user?.nombre || 'Usuario'}
                    </>
                  } 
                  id="user-dropdown"
                  align="end"
                >
                  <NavDropdown.Item as={Link} to="/perfil">
                    <FaUser /> Mi Perfil
                  </NavDropdown.Item>
                  
                  <NavDropdown.Item as={Link} to="/mis-publicaciones">
                    <FaList /> Mis Publicaciones
                  </NavDropdown.Item>
                  
                  <NavDropdown.Item as={Link} to="/favoritos">
                    <FaHeart /> Favoritos
                  </NavDropdown.Item>
                  
                  <NavDropdown.Divider />
                  
                  <NavDropdown.Item onClick={handleLogout}>
                    Cerrar Sesión
                  </NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              // Si no está logueado, mostramos login y registro
              <>
                <Nav.Link as={Link} to="/login">
                  Ingresar
                </Nav.Link>
                <Nav.Link as={Link} to="/registro">
                  Registrarse
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
