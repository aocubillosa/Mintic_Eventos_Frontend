import { useState } from "react";
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Swal from 'sweetalert2'

const UseEditarEvento = (initialData, onValidate, fecha) => {

    const params = useParams()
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
            var evento = {
                fechaCorta: fecha.toLocaleDateString('es-CO', {year: 'numeric', month: '2-digit', day: '2-digit'}),
                deporte: form.deporte,
                equipo1: form.equipo1,
                marcador1: form.marcador1,
                equipo2: form.equipo2,
                marcador2: form.marcador2,
                fechaLarga: fecha
            }
            const token = JSON.parse(window.localStorage.getItem('token'))
            axios.put('http://localhost:3001/events/' + params.id, evento, {headers: {'x-access-token': token}}).then(res => {
                Swal.fire({
                    title: 'Editar Evento',
                    text: 'Evento editado exitosamente',
                    icon: 'success',
                    confirmButtonText: 'Ok'
                }).then(function() {
                    window.location.replace('/events-by-user')
                    setLoading(false)
                })
            }).then(err => {console.log(err)})
        }
    }

    return {form, errors, loading, handleChange, handleSubmit}
}

export default UseEditarEvento