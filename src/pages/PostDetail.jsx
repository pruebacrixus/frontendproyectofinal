import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Carousel } from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaHeart, FaRegHeart, FaArrowLeft, FaPhone, FaEnvelope } from 'react-icons/fa';
import { postsAPI, favoritesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await postsAPI.getById(id);
      setPost(response.data.data);
    } catch (error) {
      toast.error('Error al cargar la publicación');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated()) {
      toast.info('Debes iniciar sesión para guardar favoritos');
      navigate('/login');
      return;
    }

    try {
      if (isFavorite) {
        await favoritesAPI.remove(post.id);
        toast.success('Eliminado de favoritos');
      } else {
        await favoritesAPI.add(post.id);
        toast.success('Agregado a favoritos');
      }
      setIsFavorite(!isFavorite);
    } catch (error) {
      toast.error('Error al actualizar favoritos');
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

  if (!post) {
    return (
      <Container className="mt-5 text-center">
        <h3>Publicación no encontrada</h3>
        <Button onClick={() => navigate('/')}>Volver al inicio</Button>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Button variant="link" onClick={() => navigate(-1)} className="mb-3">
        <FaArrowLeft /> Volver
      </Button>

      <Row>
        <Col md={6}>
          {/* Carrusel de imágenes */}
          {post.imagenes && post.imagenes.length > 0 ? (
            <Carousel>
              {post.imagenes.map((imagen, index) => (
                <Carousel.Item key={index}>
                  <img
                    className="d-block w-100"
                    src={imagen.image_url}
                    alt={`${post.titulo} - Imagen ${index + 1}`}
                    style={{ maxHeight: '500px', objectFit: 'contain' }}
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          ) : (
            <img
              src={post.imagen_url || 'https://via.placeholder.com/500'}
              alt={post.titulo}
              className="img-fluid rounded"
            />
          )}
        </Col>

        <Col md={6}>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <h2>{post.titulo}</h2>
            <Button variant="link" onClick={handleFavoriteToggle}>
              {isFavorite ? (
                <FaHeart size={24} className="text-danger" />
              ) : (
                <FaRegHeart size={24} />
              )}
            </Button>
          </div>

          <h3 className="text-primary mb-4">{formatPrice(post.precio)}</h3>

          <div className="mb-3">
            <Badge bg="secondary" className="me-2">{post.categoria}</Badge>
            <Badge bg={post.estado === 'nuevo' ? 'success' : 'info'}>{post.estado}</Badge>
          </div>

          <div className="mb-3">
            <FaMapMarkerAlt className="me-2" />
            {post.ubicacion || 'Ubicación no especificada'}
          </div>

          <Card className="mb-4">
            <Card.Header>Descripción</Card.Header>
            <Card.Body>
              <p style={{ whiteSpace: 'pre-wrap' }}>{post.descripcion}</p>
            </Card.Body>
          </Card>

          {/* Info del vendedor */}
          {post.user && (
            <Card>
              <Card.Header>Vendedor</Card.Header>
              <Card.Body>
                <h6>{post.user.nombre}</h6>
                {post.user.telefono && (
                  <p className="mb-1">
                    <FaPhone className="me-2" />
                    {post.user.telefono}
                  </p>
                )}
                <Button variant="primary" className="mt-2">
                  <FaEnvelope className="me-2" />
                  Contactar Vendedor
                </Button>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default PostDetail;
