import { useState } from 'react';
import { crearAlumno } from '../../services/alumnosService';
import { manejarError } from '../../utils/manejarError';
import { validarCampos } from '../../utils/validarCampos';
import styles from './FormularioCrear.module.css';

const estadoInicial = {
  nombre: '',
  apellido: '',
  grado: '',
  seccion: '',
};

export const FormularioCrear = ({ onGuardado, onCancelar }) => {
  const [campos, setCampos] = useState(estadoInicial);
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCampos((anterior) => ({ ...anterior, [name]: value }));

    if (errores[name]) {
      setErrores((anterior) => ({ ...anterior, [name]: null }));
    }
  };

  const handleGuardar = async () => {
    const erroresEncontrado = validarCampos(campos);

    if (Object.keys(erroresEncontrado).length > 0) {
      setErrores(erroresEncontrado);

      return;
    }

    try {
      await crearAlumno(campos);
      onGuardado();
    } catch (error) {
      console.error('Error al momento de guardar un alumno');
      setErrores({ general: manejarError(error) });
    }
  };

  return (
    <section className={styles.contenedor}>
      <div className={styles.encabezadoFormulario}>
        <span className={styles.etiqueta}>Nuevo registro</span>
        <h2>Registrar alumno</h2>
        <p>Completa la información académica del estudiante.</p>
      </div>

      {errores.general && <p className={styles.alerta} role='alert'>{errores.general}</p>}

      <div className={styles.cuadricula}>
      <div className={styles.campo}>
        <label htmlFor='nombre'>Nombre</label>
        <input
          id='nombre'
          type='text'
          name='nombre'
          value={campos.nombre}
          onChange={handleChange}
          placeholder='Ej: Oscar'
        />

        {errores.nombre && <p className={styles.errorCampo}>{errores.nombre}</p>}
      </div>

      <div className={styles.campo}>
        <label htmlFor='apellido'>Apellido</label>
        <input
          id='apellido'
          type='text'
          name='apellido'
          value={campos.apellido}
          onChange={handleChange}
          placeholder='Ej: Alvarado'
        />

        {errores.apellido && <p className={styles.errorCampo}>{errores.apellido}</p>}
      </div>

      <div className={styles.campo}>
        <label htmlFor='grado'>Grado</label>
        <select id='grado' name='grado' value={campos.grado} onChange={handleChange}>
          <option value='' disabled>Selecciona un grado</option>
          <option value='7to'>7to</option>
          <option value='8to'>8to</option>
          <option value='9to'>9to</option>
        </select>

        {errores.grado && <p className={styles.errorCampo}>{errores.grado}</p>}
      </div>

      <div className={styles.campo}>
        <label htmlFor='seccion'>Sección</label>
        <select id='seccion' name='seccion' value={campos.seccion} onChange={handleChange}>
          <option value='' disabled>Selecciona una sección</option>
          <option value='A'>A</option>
          <option value='B'>B</option>
        </select>

        {errores.seccion && <p className={styles.errorCampo}>{errores.seccion}</p>}
      </div>
      </div>

      <div className={styles.acciones}>
        <button className={styles.botonPrimario} onClick={handleGuardar}>Registrar alumno</button>

        <button className={styles.botonSecundario} onClick={onCancelar}>Cancelar</button>
      </div>
    </section>
  );
};
