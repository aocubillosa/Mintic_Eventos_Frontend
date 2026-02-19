import { useState } from "react"
import axios from 'axios'
import Swal from 'sweetalert2'

const UseLoginUsuario = (initialData, onValidate) => {
    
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
        if (Object.keys(err).length === 0 ) {
            setLoading(true)
            var usuario = {
                username: form.username,
                password: form.password
            }
            axios.post('http://localhost:3001/login', usuario).then(res => {
                if (res.data.auth) {
                    window.localStorage.setItem('token', JSON.stringify(res.data.token))
                    window.localStorage.setItem('usuario', JSON.stringify(res.data.user))
                    Swal.fire({
                        title: 'Bienvenido',
                        text: res.data.user.nombres + ' ' + res.data.user.apellidos,
                        icon: 'success',
                        confirmButtonText: 'Ok'
                    }).then(function() {
                        window.location.replace('/all-events')
                        setLoading(false)
                    })
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: 'Usuario o contraseña incorrectos',
                        icon: 'error',
                        confirmButtonText: 'Ok'
                    }).then(function() {
                        window.location.replace('/login')
                        form.username = ''
                        form.password = ''
                        setLoading(false)
                    })
                }
            }).then(err => {console.log(err)})
        }
    }

    return {form, errors, loading, handleChange, handleSubmit}
}

export default UseLoginUsuario