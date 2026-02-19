import axios from 'axios'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import UseModal from '../hooks/UseModal'
import profile from '../images/profile-user.jpg'
import ImageModal from './ImageModal'

const PerfilUsuario = () => {

    const user = JSON.parse(window.localStorage.getItem('usuario'))
    const[image, setImage] = useState([])
    const[isOpenImageModal, openImageModal, closeImageModal] = UseModal()

    useEffect(() => {
        const token = JSON.parse(window.localStorage.getItem('token'))
        const user = JSON.parse(window.localStorage.getItem('usuario'))
        axios.get('http://localhost:3001/users/download/' + user._id, {headers: {'x-access-token': token}}).then(res => {
            setImage(res.data.events)
        })
    }, [])

    let url
    if (image) {
        url = image.url
    } else {
        url = profile
    }
    
    return (
        <div className='container'>
            <div className='row text-center'>
                <h2 className='titulo mt-3'><i>PERFIL DE USUARIO</i></h2>
            </div>
            <div className='row'>
                <div className='col-sm-6 offset-3'>
                    <div className='text-center mt-3'>
                        <img
                            src={url}
                            alt='profile'
                            onClick={openImageModal}
                            style={{
                                width: '200px',
                                height: '200px',
                                border: '2px solid white',
                                borderRadius: '50%',
                                objectFit: 'cover',
                                cursor: 'pointer'
                            }}
                        />
                    </div>
                </div>
                <div className='col-sm-4 offset-4'>
                    <div className='row text-center'>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='username'><h4>{user.username}</h4></label>
                        </div>
                        <div>
                            <label className='form-label' htmlFor='nombres'><h5>{user.nombres} {user.apellidos}</h5></label>
                        </div>
                        <div>
                            <label className='form-label' htmlFor='email'><h5>{user.email}</h5></label>
                        </div>
                        <div className='mt-3'>
                            <Link to='/edit-user' className='btn btn-warning'><h6>Actualizar Datos</h6></Link>
                        </div>
                        <div className='mt-3'>
                            <Link to='/change-pass' className='btn btn-success'>Cambiar Contraseña</Link>
                        </div>
                    </div>
                </div>
            </div>
            <ImageModal
                isOpen = {isOpenImageModal}
                close = {closeImageModal}
            />
        </div>
    )
}

export default PerfilUsuario