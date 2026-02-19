import { useState } from "react"
import axios from 'axios'
import Swal from 'sweetalert2'

const UseRegistrarUsuario = (initialData, onValidate) => {
    
    const[form, setForm] = useState(initialData)
    const[loading, setLoading] = useState(false)
    const[errors, setErrors] = useState({})
    
    const handleChange = (event) => {
        const {name, value} = event.target
        setForm({...form, [name]: value})
    }
    
    const handleSubmit = (event) => {
        event.preventDefault()
        var username = {username: form.username}
        axios.post('http://localhost:3001/users', username).then(res => {
            form.user = res.data.event
            const err = onValidate(form)
            setErrors(err)
            if (Object.keys(err).length === 0) {
                setLoading(true)
                var usuario = {
                    nombres: form.nombres,
                    apellidos: form.apellidos,
                    email: form.email,
                    username: form.username,
                    password: form.password
                }
                axios.post('http://localhost:3001/register', usuario).then(res => {
                    Swal.fire({
                        title: 'Registrar Usuario',
                        text: 'Usuario registrado exitosamente',
                        icon: 'success',
                        confirmButtonText: 'Ok'
                    }).then(function() {
                        window.location.replace('/login')
                        setLoading(false)
                    })
                }).then(err => {console.log(err)})
            }
        })
    }

    return {form, errors, loading, handleChange, handleSubmit}
}

export default UseRegistrarUsuario