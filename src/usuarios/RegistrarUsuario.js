import { Link } from 'react-router-dom'
import UseRegistrarUsuario from '../hooks/UseRegistrarUsuario'

const RegistrarUsuario = () => {

    const initialData = {
        nombres: '',
        apellidos: '',
        email: '',
        username: '',
        password: ''
    }

    const onValidate = (form) => {
        let errors = {}
        //eslint-disable-next-line
        let regexEmail = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/
        if (!form.nombres.trim()){
            errors.nombres = 'El campo "Nombres" es obligatorio.'
        }
        if (!form.apellidos.trim()){
            errors.apellidos = 'El campo "Apellidos" es obligatorio.'
        }
        if (!form.email.trim()){
            errors.email = 'El campo "Email" es obligatorio.'
        } else if (!regexEmail.test(form.email)) {
            errors.email = 'El campo "Email" contiene un formato no valido.'
        }
        if (!form.username.trim()){
            errors.username = 'El campo "Usuario" es obligatorio.'
        } else if (form.username === form.user) {
            errors.username = 'El usuario ya se encuentra registrado.'
        }
        if (!form.password.trim()){
            errors.password = 'El campo "Contraseña" es obligatorio.'
        }
        return errors
    }

    const{form, errors, loading, handleChange, handleSubmit} = UseRegistrarUsuario(initialData, onValidate)

    return (
        <div className='container'>
            <div className='row text-center'>
                <h2 className='titulo mt-3'><i>REGISTRARSE</i></h2>
            </div>
            <div className='row'>
                <div className='col-sm-6 offset-3'>
                    <form onSubmit={handleSubmit}>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='nombres'><b>Nombres *</b></label>
                            <input className='form-control' type='text' name='nombres' value={form.nombres} onChange={handleChange} placeholder='Nombres'></input>
                            {errors.nombres && <div className='alert alert-danger p-1'>{errors.nombres}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='apellidos'><b>Apellidos *</b></label>
                            <input className='form-control' type='text' name='apellidos' value={form.apellidos} onChange={handleChange} placeholder='Apellidos'></input>
                            {errors.apellidos && <div className='alert alert-danger p-1'>{errors.apellidos}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='email'><b>Email *</b></label>
                            <input className='form-control' type='text' name='email' value={form.email} onChange={handleChange} placeholder='Email'></input>
                            {errors.email && <div className='alert alert-danger p-1'>{errors.email}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='username'><b>Usuario *</b></label>
                            <input className='form-control' type='text' name='username' value={form.username} onChange={handleChange} placeholder='Usuario'></input>
                            {errors.username && <div className='alert alert-danger p-1'>{errors.username}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='password'><b>Contraseña *</b></label>
                            <input className='form-control' type='password' name='password' value={form.password} onChange={handleChange} placeholder='Contraseña'></input>
                            {errors.password && <div className='alert alert-danger p-1'>{errors.password}</div>}
                        </div>
                        <div className='mt-3 text-center'>
                            <button type='submit' className='btn btn-success mx-3' disabled={loading}>Guardar</button>
                            <Link to='/' className='btn btn-danger'>Cancelar</Link>
                        </div>
                    </form>
                </div> 
            </div>
        </div>
    )
}

export default RegistrarUsuario