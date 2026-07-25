import { useState, useEffect } from 'react';
import { obtenerAlumnoPorId } from '../../services/alumnosService.js';
import styles from './DetalleAlumno.module.css';

export const DetalleAlumno = ({ idAlumno, onCerrar }) => {
  const [alumno, setAlumno] = useState(null);

  useEffect(() => {
    const fetchAlumnoPorId = async () => {
      try {
        const res = await obtenerAlumnoPorId(idAlumno);

        setAlumno(res);
      } catch (error) {
        console.error('Error al obtener un alumno por su id: ', error);
      }
    };

    fetchAlumnoPorId();
  }, [idAlumno]);

  return (
    <section className={styles.contenedor}>
      <div className={styles.encabezadoDetalle}>
        <span className={styles.avatar} aria-hidden='true'>
          {alumno?.nombre?.charAt(0)?.toUpperCase() ?? 'A'}
        </span>
        <div>
          <span className={styles.etiqueta}>Expediente académico</span>
          <h2>Detalle del alumno</h2>
        </div>
      </div>

      <dl className={styles.datos}>
        <div>
          <dt>Nombre completo</dt>
          <dd>{alumno?.nombre} {alumno?.apellido}</dd>
        </div>

        <div>
          <dt>Grado</dt>
          <dd>{alumno?.grado}</dd>
        </div>

        <div>
          <dt>Sección</dt>
          <dd>{alumno?.seccion}</dd>
        </div>
      </dl>

      <button className={styles.botonVolver} onClick={onCerrar}>Volver al listado</button>
    </section>
  );
};
