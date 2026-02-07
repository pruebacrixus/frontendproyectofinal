import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaUser, FaEnvelope, FaPhone, FaCalendar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Cargamos los datos completos del perfil
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await usersAPI.getProfile();
        setProfileData(response.data.data);
      } catch (error) {
        toast.error('Error al cargar el perfil');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Container className="mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row>
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body className="text-center">
              {/* Avatar del usuario */}
              <div 
                className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{ width: '120px', height: '120px', fontSize: '48px' }}
              >
                <FaUser />
              </div>
              
              <h4>{user?.nombre}</h4>
              <p className="text-muted">{user?.email}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Header as="h5">Información del Perfil</Card.Header>
            <Card.Body>
              <div className="mb-3">
                <FaUser className="me-2" />
                <strong>Nombre:</strong> {profileData?.nombre}
              </div>
              
              <div className="mb-3">
                <FaEnvelope className="me-2" />
                <strong>Email:</strong> {profileData?.email}
              </div>
              
              <div className="mb-3">
                <FaPhone className="me-2" />
                <strong>Teléfono:</strong> {profileData?.telefono || 'No especificado'}
              </div>
              
              <div className="mb-3">
                <FaCalendar className="me-2" />
                <strong>Miembro desde:</strong> {new Date(profileData?.created_at).toLocaleDateString('es-CL')}
              </div>

              {/* Estadísticas */}
              {profileData?.estadisticas && (
                <div className="mt-4">
                  <h6>Estadísticas</h6>
                  <Row className="text-center">
                    <Col>
                      <div className="p-3 bg-light rounded">
                        <h3 className="text-primary">{profileData.estadisticas.publicaciones_activas}</h3>
                        <small className="text-muted">Publicaciones Activas</small>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 bg-light rounded">
                        <h3 className="text-primary">{profileData.estadisticas.total_publicaciones}</h3>
                        <small className="text-muted">Total Publicaciones</small>
                      </div>
                    </Col>
                    <Col>
                      <div className="p-3 bg-light rounded">
                        <h3 className="text-primary">{profileData.estadisticas.favoritos}</h3>
                        <small className="text-muted">Favoritos</small>
                      </div>
                    </Col>
                  </Row>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;
