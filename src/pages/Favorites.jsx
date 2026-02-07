import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import PostCard from '../components/PostCard';
import { favoritesAPI } from '../services/api';
import { toast } from 'react-toastify';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await favoritesAPI.getAll();
      // Transformamos los datos para que funcionen con PostCard
      const favoritePosts = response.data.data.favorites.map(fav => ({
        id: fav.post_id,
        titulo: fav.titulo,
        precio: fav.precio,
        categoria: fav.categoria,
        imagen_principal: fav.imagen_principal,
        user_nombre: fav.seller_nombre
      }));
      setFavorites(favoritePosts);
    } catch (error) {
      toast.error('Error al cargar favoritos');
    } finally {
      setLoading(false);
    }
  };

  // Callback para cuando se remueve un favorito
  const handleFavoriteChange = (postId, isFavorite) => {
    if (!isFavorite) {
      // Si se removió, quitamos de la lista
      setFavorites(favorites.filter(fav => fav.id !== postId));
    }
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
      <h2 className="mb-4">Mis Favoritos</h2>

      {favorites.length === 0 ? (
        <div className="text-center my-5">
          <p className="text-muted">No tienes publicaciones guardadas</p>
        </div>
      ) : (
        <Row>
          {favorites.map(post => (
            <Col key={post.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <PostCard 
                post={post} 
                isFavorite={true}
                onFavoriteChange={handleFavoriteChange}
              />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default Favorites;
