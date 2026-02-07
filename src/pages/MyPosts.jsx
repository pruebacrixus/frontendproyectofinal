import { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { postsAPI } from '../services/api';
import { toast } from 'react-toastify';

const MyPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const response = await postsAPI.getMyPosts();
      setPosts(response.data.data.posts);
    } catch (error) {
      toast.error('Error al cargar tus publicaciones');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta publicación?')) {
      return;
    }

    try {
      await postsAPI.delete(id);
      toast.success('Publicación eliminada');
      setPosts(posts.filter(post => post.id !== id));
    } catch (error) {
      toast.error('Error al eliminar la publicación');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(price);
  };

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <div className="spinner-border text-primary" role="status" />
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Mis Publicaciones</h2>
        <Button as={Link} to="/crear-publicacion" variant="primary">
          <FaPlus /> Nueva Publicación
        </Button>
      </div>

      {posts.length === 0 ? (
        <div className="text-center my-5">
          <p className="text-muted">No tienes publicaciones aún</p>
          <Button as={Link} to="/crear-publicacion" variant="primary">
            Crear tu primera publicación
          </Button>
        </div>
      ) : (
        <Row>
          {posts.map(post => (
            <Col key={post.id} md={6} lg={4} className="mb-4">
              <Card>
                <Card.Img 
                  variant="top" 
                  src={post.imagen_principal || 'https://via.placeholder.com/300'}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="h6">{post.titulo}</Card.Title>
                    <Badge bg={post.activo ? 'success' : 'secondary'}>
                      {post.activo ? 'Activa' : 'Inactiva'}
                    </Badge>
                  </div>
                  
                  <Card.Text className="text-primary h5">
                    {formatPrice(post.precio)}
                  </Card.Text>

                  <Card.Text className="text-muted small">
                    Publicado: {new Date(post.created_at).toLocaleDateString('es-CL')}
                  </Card.Text>

                  <div className="d-flex gap-2">
                    <Button 
                      as={Link} 
                      to={`/publicacion/${post.id}`}
                      variant="outline-primary" 
                      size="sm"
                    >
                      Ver
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleDelete(post.id)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default MyPosts;
