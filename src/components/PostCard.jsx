import { Link } from 'react-router-dom';
import { Card, Badge } from 'react-bootstrap';
import { FaHeart, FaRegHeart, FaMapMarkerAlt } from 'react-icons/fa';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { favoritesAPI } from '../services/api';
import { toast } from 'react-toastify';

// Componente reutilizable para mostrar una publicación
const PostCard = ({ post, isFavorite = false, onFavoriteChange }) => {
  const { isAuthenticated } = useAuth();
  const [favorite, setFavorite] = useState(isFavorite);
  const [loading, setLoading] = useState(false);

  // Manejador para agregar/quitar de favoritos
  const handleFavoriteToggle = async (e) => {
    e.preventDefault(); // Evitamos que se active el Link
    
    if (!isAuthenticated()) {
      toast.info('Debes iniciar sesión para guardar favoritos');
      return;
    }

    setLoading(true);
    try {
      if (favorite) {
        await favoritesAPI.remove(post.id);
        toast.success('Eliminado de favoritos');
      } else {
        await favoritesAPI.add(post.id);
        toast.success('Agregado a favoritos');
      }
      
      setFavorite(!favorite);
      
      // Si pasamos una función callback, la ejecutamos
      if (onFavoriteChange) {
        onFavoriteChange(post.id, !favorite);
      }
    } catch (error) {
      toast.error('Error al actualizar favoritos');
    } finally {
      setLoading(false);
    }
  };

  // Formateamos el precio en pesos chilenos
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP'
    }).format(price);
  };

  return (
    <Card className="h-100 shadow-sm product-card">
      {/* Imagen de la publicación */}
      <Link to={`/publicacion/${post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <Card.Img 
          variant="top" 
          src={post.imagen_principal || post.imagen_url || 'https://via.placeholder.com/300x200?text=Sin+Imagen'}
          alt={post.titulo}
          style={{ height: '200px', objectFit: 'cover' }}
        />
      </Link>
      
      <Card.Body className="d-flex flex-column">
        {/* Título y botón de favorito */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h6 mb-0">
            <Link 
              to={`/publicacion/${post.id}`} 
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {post.titulo}
            </Link>
          </Card.Title>
          
          <button
            className="btn btn-sm btn-link p-0"
            onClick={handleFavoriteToggle}
            disabled={loading}
            style={{ textDecoration: 'none' }}
          >
            {favorite ? (
              <FaHeart className="text-danger" size={20} />
            ) : (
              <FaRegHeart size={20} />
            )}
          </button>
        </div>

        {/* Precio */}
        <h5 className="text-primary mb-2">
          {formatPrice(post.precio)}
        </h5>

        {/* Descripción corta */}
        <Card.Text className="text-muted small mb-2">
          {post.descripcion?.substring(0, 80)}
          {post.descripcion?.length > 80 && '...'}
        </Card.Text>

        {/* Footer con ubicación y categoría */}
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              <FaMapMarkerAlt className="me-1" />
              {post.ubicacion || 'No especificado'}
            </small>
            <Badge bg="secondary">{post.categoria}</Badge>
          </div>
          
          {/* Nombre del vendedor si está disponible */}
          {post.user_nombre && (
            <small className="text-muted d-block mt-2">
              Por: {post.user_nombre}
            </small>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default PostCard;
