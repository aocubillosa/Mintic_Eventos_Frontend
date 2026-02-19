import { Link } from 'react-router-dom'
import UseCambiarPassword from '../hooks/UseCambiarPassword'

const CambiarPassword = () => {

    const initialData = {
        password: '',
        confirmPassword: ''
    }

    const onValidate = (form) => {
        let errors = {}
        if (!form.password.trim()){
            errors.password = 'El campo "Contraseña" es obligatorio.'
        }
        if (!form.confirmPassword.trim()){
            errors.confirmPassword = 'El campo "Confirmar Contraseña" es obligatorio.'
        } else if (form.password !== form.confirmPassword){
            errors.confirmPassword = 'Las contraseñas no coinciden.'
        }
        return errors
    }

    const{form, errors, loading, handleChange, handleSubmit} = UseCambiarPassword(initialData, onValidate)

    return (
        <div className='container'>
            <div className='row text-center'>
                <h2 className='titulo mt-3'><i>CAMBIAR CONTRASEÑA</i></h2>
            </div>
            <div className='row'>
                <div className='col-sm-6 offset-3'>
                    <form onSubmit={handleSubmit}>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='password'><b>Contraseña *</b></label>
                            <input className='form-control' type='password' name='password' value={form.password} onChange={handleChange} placeholder='Contraseña'></input>
                            {errors.password && <div className='alert alert-danger p-1'>{errors.password}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='confirmPassword'><b>Confirmar Contraseña *</b></label>
                            <input className='form-control' type='password' name='confirmPassword' value={form.confirmPassword} onChange={handleChange} placeholder='Confirmar Contraseña'></input>
                            {errors.confirmPassword && <div className='alert alert-danger p-1'>{errors.confirmPassword}</div>}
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

export default CambiarPassword