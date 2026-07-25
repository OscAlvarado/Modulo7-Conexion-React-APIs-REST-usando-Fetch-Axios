import { useNavigate } from 'react-router-dom';
import styles from './PaginaAccesoDenegado.module.css';
 
export const PaginaAccesoDenegado = () => {
  const navigate = useNavigate();
 
  return (
    <section className={styles.contenedor}>
      <span className={styles.icono} aria-hidden='true'>!</span>
      <span className={styles.etiqueta}>Permisos insuficientes</span>
      <h2>Acceso denegado</h2>
 
      <p>
        No tienes permisos para acceder a esta seccion. Contacta al
        administrador del sistema
      </p>
 
      <button onClick={() => navigate('/')}>Volver al inicio</button>
    </section>
  );
};
