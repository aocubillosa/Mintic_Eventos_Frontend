import { Link } from 'react-router-dom'
import UseEditarUsuario from '../hooks/UseEditarUsuario'

const EditarUsuario = () => {

    const user = JSON.parse(window.localStorage.getItem('usuario'))

    const initialData = {
        nombres: user.nombres,
        apellidos: user.apellidos,
        email: user.email,
        username: user.username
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
        return errors
    }

    const{form, errors, loading, handleChange, handleSubmit} = UseEditarUsuario(initialData, onValidate)

    return (
        <div className='container'>
            <div className='row text-center'>
                <h2 className='titulo mt-3'><i>ACTUALIZAR DATOS</i></h2>
            </div>
            <div className='row'>
                <div className='col-sm-6 offset-3'>
                    <form onSubmit={handleSubmit}>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='username'><b>Usuario</b></label>
                            <input className='form-control' value={form.username} disabled></input>
                        </div>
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
                        <div className='mt-3 text-center'>
                            <button type='submit' className='btn btn-success mx-3' disabled={loading}>Guardar</button>
                            <Link to='/profile-user' className='btn btn-danger'>Cancelar</Link>
                        </div>
                    </form>
                </div> 
            </div>
        </div>
    )
}

export default EditarUsuario