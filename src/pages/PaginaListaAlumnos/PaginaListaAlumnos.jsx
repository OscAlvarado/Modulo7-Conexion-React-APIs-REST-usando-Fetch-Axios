import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ListaAlumnos } from '../../components/ListaAlumnos/ListaAlumnos';
import styles from './PaginaListaAlumnos.module.css';

export const PaginaListaAlumnos = () => {
  const [recargar] = useState(0);

  return (
    <div className={styles.pagina}>
      <div className={styles.barraAcciones}>
        <div>
          <span className={styles.seccion}>Administración académica</span>
          <h2>Panel de alumnos</h2>
          <p>Consulta y administra los registros estudiantiles.</p>
        </div>

        <Link className={styles.botonNuevo} to={'/alumnos/nuevo'}>
          <span aria-hidden='true'>+</span> Registrar alumno
        </Link>
      </div>

      <ListaAlumnos recargar={recargar} />
    </div>
  );
};
