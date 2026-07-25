import { Link, useNavigate } from 'react-router-dom';
import styles from './Encabezado.module.css';
 
export const Encabezado = () => {
  const navigate = useNavigate();
  const usuarioGuardado = localStorage.getItem('usuario');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
 
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
 
    navigate('/login');
  };
 
  return (
    <header className={styles.encabezado}>
      <div className={styles.contenido}>
        <div className={styles.marca}>
          <span className={styles.logotipo} aria-hidden='true'>SM</span>
          <div>
            <h1>Colegio San Marcos</h1>
            <p>Sistema de gestión académica</p>
            <nav>
              <Link to='/'>Alumnos</Link>

              {
                usuario?.rol === 'admin' && (
                  <Link to='/usuarios'>Usuarios</Link>
                )
              }

            </nav>
          </div>
        </div>

        <div className={styles.usuario}>
          <span className={styles.avatar} aria-hidden='true'>
            {usuario?.nombre?.charAt(0)?.toUpperCase() ?? 'U'}
          </span>
          <div className={styles.datosUsuario}>
            <span>Sesión activa</span>
            <strong>{usuario?.nombre ?? 'Usuario'}</strong>
          </div>
          <button className={styles.cerrarSesion} onClick={handleLogout}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
};
