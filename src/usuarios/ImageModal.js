import axios from 'axios'
import { useState } from 'react'
import { Modal, Form, Button } from 'react-bootstrap'
import Swal from 'sweetalert2'
import preview from '../images/image-preview.jpg'

const ImageModal = ({isOpen, close}) => {

    const[selectedFile, setSelectedFile] = useState(null)
    const[files, setFiles] = useState(null)

    const handleCloseModal = () => {
        setSelectedFile(null)
        close()
    }

    const handleChangeFile = (e) => {
        const [file] = e.target.files
        const maxSize = 5 * 1024 * 1024
        const isValidSize = file.size < maxSize
        const nameImageRegEx = /.(bmp|gif|jpg|jpeg|png|webp)$/i
        const isValidType = nameImageRegEx.test(file.name)
        if (!isValidSize) {
            return (
                Swal.fire({
                    title: 'Error',
                    text: 'El archivo pesa mas de 5MB',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                }).then(function() {
                    close()
                })
            )
        }
        if (!isValidType) {
            return (
                Swal.fire({
                    title: 'Error',
                    text: 'Archivo con extensión no valida',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                }).then(function() {
                    close()
                })
            )
        }
        const reader = new FileReader()
        reader.onloadend = () => {
            setSelectedFile(reader.result)
        }
        reader.readAsDataURL(file)
        setFiles(file)
    }

    const handleUpdateImage = () => {
        if (!selectedFile) {
            return (
                Swal.fire({
                    title: 'Error',
                    text: 'Debe seleccionar un archivo',
                    icon: 'error',
                    confirmButtonText: 'Ok'
                })
            )
        }
        const formData = new FormData()
        formData.append('file', files)
        const token = JSON.parse(window.localStorage.getItem('token'))
        axios.post('http://localhost:3001/users/upload/', formData, {headers: {'x-access-token': token}})
        setSelectedFile(null)
        close()
        window.location.replace('/profile-user')
    }

    return (
        <Modal show={isOpen} onHide={close} backdrop='static' keyboard={false} centered>
            <Modal.Header>
                <Modal.Title>Foto de Perfil</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Control
                        type='file'
                        onChange={handleChangeFile}
                    />
                </Form>
                <div className='alert alert-warning mt-1 p-1'>
                    Tamaño Maximo Permitido: 5MB<br/>
                    Extensiones Validas: bmp - gif - jpg - jpeg - png - webp
                </div>
                <div className='text-center mt-3'>
                    <img
                        className='img-fluid'
                        src={selectedFile ? selectedFile : preview}
                        alt='profile-preview'
                        style={{
                            width: '200px',
                            height: '200px',
                            border: '2px solid white',
                            borderRadius: '50%',
                            objectFit: 'cover'
                        }}
                    />
                </div>
            </Modal.Body>
            <Modal.Footer>
                <div className='text-center mt-3'>
                <Button variant='success' onClick={handleUpdateImage}>Guardar</Button>
                <Button variant='danger' onClick={handleCloseModal}>Cancelar</Button>
                </div>
            </Modal.Footer>
        </Modal>
    )
}

export default ImageModal