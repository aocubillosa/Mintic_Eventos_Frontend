import { useState } from "react";
import axios from 'axios'
import Swal from 'sweetalert2'

const UseCambiarPassword = (initialData, onValidate) => {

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
                password: form.password,
                confirmPassword: form.confirmPassword
            }
            const user = JSON.parse(window.localStorage.getItem('usuario'))
            const token = JSON.parse(window.localStorage.getItem('token'))
            axios.put('http://localhost:3001/users/change-pass/' + user._id, usuario, {headers: {'x-access-token': token}}).then(res => {
                Swal.fire({
                    title: 'Cambiar Contraseña',
                    text: 'Contraseña cambiada exitosamente',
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

export default UseCambiarPassword