import axios from 'axios'
import { useState, useEffect } from 'react'

const ListaEventos = () => {
    
    const[eventos, setEventos] = useState([])
    const[eventsUser, setEventsUser] = useState([])

    useEffect(() => {
        const token = JSON.parse(window.localStorage.getItem('token'))
        axios.get('http://localhost:3001/all-events', {headers: {'x-access-token': token}}).then(res => {
            setEventos(res.data.events)
        })
    }, [])

    useEffect(() => {
        const token = JSON.parse(window.localStorage.getItem('token'))
        axios.get('http://localhost:3001/events', {headers: {'x-access-token': token}}).then(res => {
            setEventsUser(res.data.events)
        })
    }, [])

    window.localStorage.setItem('eventos', JSON.stringify(eventsUser))
    
    return (
        <div className='container'>
            <div className='row text-center mt-3'>
                <h2 className='titulo'><i>EVENTOS</i></h2>
            </div>
            <div className='row text-center mt-3'>
                <table className='table table-bordered'>
                    <thead>
                        <tr className='head'>
                            <th width='10%'>FECHA</th>
                            <th width='20%'>DEPORTE</th>
                            <th width='20%'>EQUIPO</th>
                            <th width='15%'>MARCADOR</th>
                            <th width='15%'>MARCADOR</th>
                            <th width='20%'>EQUIPO</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            eventos.length === 0 ? <tr><th colSpan='6'>No existen eventos registrados.</th></tr> : eventos.map((evento, index) => {
                                return (
                                    <tr key={index} className='body'>
                                        <td>{evento.fechaCorta}</td>
                                        <td>{evento.deporte}</td>
                                        <td>{evento.equipo1}</td>
                                        <td>{evento.marcador1}</td>
                                        <td>{evento.marcador2}</td>
                                        <td>{evento.equipo2}</td>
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

export default ListaEventos