import { Link } from 'react-router-dom'
import UseLoginUsuario from '../hooks/UseLoginUsuario'

const LoginUsuario = () => {

    const initialData = {
        username: '',
        password: ''
    }

    const onValidate = (form) => {
        let errors = {}
        if (!form.username.trim()){
            errors.username = 'El campo "Usuario" es obligatorio.'
        }
        if (!form.password.trim()){
            errors.password = 'El campo "Contraseña" es obligatorio.'
        }
        return errors
    }

    const{form, errors, loading, handleChange, handleSubmit} = UseLoginUsuario(initialData, onValidate)

    return (
        <div className='container'>
            <div className='row text-center'>
                <h2 className='titulo mt-3'><i>INICIAR SESIÓN</i></h2>
            </div>
            <div className='row'>
                <div className='col-sm-6 offset-3'>
                    <form onSubmit={handleSubmit}>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='username'><b>Usuario</b></label>
                            <input className='form-control' type='text' name='username' value={form.username} onChange={handleChange} placeholder='Usuario'></input>
                            {errors.username && <div className='alert alert-danger p-1'>{errors.username}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='password'><b>Contraseña</b></label>
                            <input className='form-control' type='password' name='password' value={form.password} onChange={handleChange} placeholder='Contraseña'></input>
                            {errors.password && <div className='alert alert-danger p-1'>{errors.password}</div>}
                        </div>
                        <div className='mt-3 text-center'>
                            <button type='submit' className='btn btn-success mx-3' disabled={loading}>Ingresar</button>
                            <Link to='/' className='btn btn-danger'>Cancelar</Link>
                        </div>
                    </form>
                </div> 
            </div>
        </div>
    )
}

export default LoginUsuario