import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../services/authService';
import { manejarError } from '../../utils/manejarError';
import { validarCamposLogin } from '../../utils/validarCampos';
import styles from './PaginaLogin.module.css';
 
export const PaginaLogin = () => {
  const navigate = useNavigate();
  const [campos, setCampos] = useState({ email: '', password: '' });
  const [errores, setErrores] = useState({});
 
  const handleChange = (e) => {
    const { name, value } = e.target;
 
    setCampos((anterior) => ({ ...anterior, [name]: value }));
 
    if (errores[name]) {
      setErrores((anterior) => ({ ...anterior, [name]: null }));
    }
  };
 
  const handleLogin = async () => {
    const erroresEncontrados = validarCamposLogin(campos);
 
    if (Object.keys(erroresEncontrados).length > 0) {
      setErrores(erroresEncontrados);
      return;
    }
 
    try {
      const res = await login(campos.email, campos.password);
 
      localStorage.setItem('token', res.token);
      localStorage.setItem('usuario', JSON.stringify(res.usuario));
 
      navigate('/');
    } catch (error) {
      setErrores({ general: manejarError(error) });
    }
  };
 
  return (
    <main className={styles.pagina}>
      <section className={styles.tarjeta}>
        <div className={styles.marca}>
          <span className={styles.logotipo} aria-hidden='true'>SM</span>
          <div>
            <p>Colegio San Marcos</p>
            <span>Gestión académica</span>
          </div>
        </div>

        <div className={styles.introduccion}>
          <h1>Bienvenido</h1>
          <p>Ingresa tus credenciales para acceder al sistema.</p>
        </div>

        {errores.general && <p className={styles.alerta} role='alert'>{errores.general}</p>}

        <div className={styles.campo}>
          <label htmlFor='email'>Correo electrónico</label>
        <input
          id='email'
          type='email'
          name='email'
          value={campos.email}
          onChange={handleChange}
          placeholder='correo@ejemplo.com'
        />
          {errores.email && <p className={styles.errorCampo}>{errores.email}</p>}
        </div>

        <div className={styles.campo}>
          <label htmlFor='password'>Contraseña</label>
        <input
          id='password'
          type='password'
          name='password'
          value={campos.password}
          onChange={handleChange}
          placeholder='Tu contraseña'
        />
          {errores.password && <p className={styles.errorCampo}>{errores.password}</p>}
        </div>

        <button className={styles.botonIngresar} onClick={handleLogin}>
          Ingresar al sistema
        </button>

        <p className={styles.pie}>Acceso exclusivo para personal autorizado</p>
      </section>
    </main>
  );
};
