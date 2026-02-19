import { useState } from "react";
import axios from 'axios'
import Swal from 'sweetalert2'

const UseEditarUsuario = (initialData, onValidate) => {
    
    const[form, setForm] = useState(initialData)
    const[loading, setLoading] = useState(false)
    const[errors, setErrors] = useState({})
    
    const handleChange = (event) => {
        const {name, value} = event.target
        setForm({...form, [name]: value})
    }
    
    const handleSubmit = (event) => {
        event.preventDefault()
        const err = onValidate(form)
        setErrors(err)
        if (Object.keys(err).length === 0) {
            setLoading(true)
            var usuario = {
                nombres: form.nombres,
                apellidos: form.apellidos,
                email: form.email  
            }
            const user = JSON.parse(window.localStorage.getItem('usuario'))
            var session = {
                _id: user._id,
                nombres: form.nombres,
                apellidos: form.apellidos,
                email: form.email,
                username: user.username,
                password: user.password,
                fecha: user.fecha,
                __v: 0
            }
            const token = JSON.parse(window.localStorage.getItem('token'))
            axios.put('http://localhost:3001/users/' + user._id, usuario, {headers: {'x-access-token': token}}).then(res => {
                window.localStorage.setItem('usuario', JSON.stringify(session))
                Swal.fire({
                    title: 'Actualizar Datos',
                    text: 'Datos actualizados exitosamente',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                }).then(function() {
                    window.location.replace('/profile-user')
                    setLoading(false)
                })
            }).then(err => {console.log(err)})
        }
    }

    return {form, errors, loading, handleChange, handleSubmit}
}

export default UseEditarUsuario