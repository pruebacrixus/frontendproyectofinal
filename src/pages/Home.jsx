import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Spinner } from 'react-bootstrap';
import PostCard from '../components/PostCard';
import { postsAPI } from '../services/api';
import { toast } from 'react-toastify';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    categoria: '',
    precio_max: ''
  });

  // Cargamos las publicaciones al montar el componente
  useEffect(() => {
    fetchPosts();
  }, []);

  // Función para obtener las publicaciones
  const fetchPosts = async (filterParams = {}) => {
    setLoading(true);
    try {
      const response = await postsAPI.getAll(filterParams);
      setPosts(response.data.data.posts);
    } catch (error) {
      toast.error('Error al cargar las publicaciones');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Manejador para cambios en los filtros
  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  // Aplicar filtros
  const handleApplyFilters = (e) => {
    e.preventDefault();
    const filterParams = {};
    
    if (filters.categoria) {
      filterParams.categoria = filters.categoria;
    }
    if (filters.precio_max) {
      filterParams.precio_max = filters.precio_max;
    }
    
    fetchPosts(filterParams);
  };

  // Limpiar filtros
  const handleClearFilters = () => {
    setFilters({
      categoria: '',
      precio_max: ''
    });
    fetchPosts();
  };

  return (
    <Container>
      {/* Hero section */}
      <div className="text-center my-5">
        <h1 className="display-4">🛍️ Marketplace</h1>
        <p className="lead">Compra y vende productos de forma fácil y segura</p>
      </div>

      {/* Filtros */}
      <Row className="mb-4">
        <Col md={12}>
          <div className="bg-light p-3 rounded">
            <Form onSubmit={handleApplyFilters}>
              <Row>
                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Categoría</Form.Label>
                    <Form.Select 
                      name="categoria"
                      value={filters.categoria}
                      onChange={handleFilterChange}
                    >
                      <option value="">Todas las categorías</option>
                      <option value="Electrónica">Electrónica</option>
                      <option value="Ropa">Ropa</option>
                      <option value="Hogar">Hogar</option>
                      <option value="Deportes">Deportes</option>
                      <option value="Libros">Libros</option>
                      <option value="Otros">Otros</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={4}>
                  <Form.Group>
                    <Form.Label>Precio máximo</Form.Label>
                    <Form.Control 
                      type="number"
                      name="precio_max"
                      placeholder="Ej: 50000"
                      value={filters.precio_max}
                      onChange={handleFilterChange}
                    />
                  </Form.Group>
                </Col>

                <Col md={4} className="d-flex align-items-end">
                  <Button type="submit" variant="primary" className="me-2">
                    Aplicar Filtros
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline-secondary"
                    onClick={handleClearFilters}
                  >
                    Limpiar
                  </Button>
                </Col>
              </Row>
            </Form>
          </div>
        </Col>
      </Row>

      {/* Lista de productos */}
      {loading ? (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Cargando publicaciones...</p>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center my-5">
          <p className="text-muted">No se encontraron publicaciones</p>
        </div>
      ) : (
        <Row>
          {posts.map(post => (
            <Col key={post.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <PostCard post={post} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Home;
