import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faPencil, faTrash } from '@fortawesome/free-solid-svg-icons'
import Swal from 'sweetalert2'

const ListaEventosUsuario = () => {

    const[eventos, setEventos] = useState([])
    const[loading, setLoading] = useState(false)
    
    useEffect(() => {
        const token = JSON.parse(window.localStorage.getItem('token'))
        axios.get('http://localhost:3001/events', {headers: {'x-access-token': token}}).then(res => {
            setEventos(res.data.events)
        })
    }, [])

    window.localStorage.setItem('eventos', JSON.stringify(eventos))

    const DeleteEvent = (id) => {
        setLoading(true)
        Swal.fire({
            title: 'Eliminar Evento',
            text: '¿Confirma que desea eliminar el evento?',
            icon: 'error',
            showCancelButton: true,
            confirmButtonText: "Confirmar",
            cancelButtonText: "Cancelar",
            confirmButtonColor: '#3C763D',
            cancelButtonColor: '#A94442'
        }).then((result) => {
            if (result.value) {
                const token = JSON.parse(window.localStorage.getItem('token'))
                axios.delete('http://localhost:3001/events/' + id, {headers: {'x-access-token': token}}).then(res => {
                    window.location.replace('/events-by-user')
                }).then(err => {console.log(err)})
            }
            setLoading(false)
        });
    }
    
    return (
        <div className='container'>
            <div className='row mt-3'>
                <div className='col-sm-8 offset-2'>
                    <h2 className='titulo'><i>MIS EVENTOS</i></h2>
                </div>
                <div className='col-sm-2' align='right'>
                    <Link to='/add-event' className='btn btn-success'><FontAwesomeIcon icon={faPlus}/> Nuevo Evento</Link>
                </div>
            </div>
            <div className='row text-center mt-3'>
                <table className='table table-bordered'>
                    <thead>
                        <tr className='head'>
                            <th width='15%'>FECHA</th>
                            <th width='15%'>DEPORTE</th>
                            <th width='15%'>EQUIPO</th>
                            <th width='15%'>MARCADOR</th>
                            <th width='15%'>MARCADOR</th>
                            <th width='15%'>EQUIPO</th>
                            <th width='10%'>OPCIONES</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            eventos.length === 0 ? <tr><th colSpan='7'>No tienes eventos registrados.</th></tr> : eventos.map((evento, index) => {
                                return (
                                    <tr key={index} className='body'>
                                        <td>{evento.fechaCorta}</td>
                                        <td>{evento.deporte}</td>
                                        <td>{evento.equipo1}</td>
                                        <td>{evento.marcador1}</td>
                                        <td>{evento.marcador2}</td>
                                        <td>{evento.equipo2}</td>
                                        <td>
                                            <Link to={`/edit-event/${evento._id}`} className='btn btn-warning btn-sm mx-2'><FontAwesomeIcon icon={faPencil}/></Link>
                                            <button onClick={() => DeleteEvent(evento._id)} className='btn btn-danger btn-sm' disabled={loading}><FontAwesomeIcon icon={faTrash}/></button>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ListaEventosUsuario