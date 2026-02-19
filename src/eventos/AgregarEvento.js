import { useState } from "react";
import { Link } from 'react-router-dom'
import UseAgregarEvento from '../hooks/UseAgregarEvento'
import DatePicker, {registerLocale} from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import es from 'date-fns/locale/es'

registerLocale('es', es)

const AgregarEvento = () => {

    const[fecha, setFecha] = useState(new Date())
    
    const initialData = {
        deporte: '',
        equipo1: '',
        marcador1: '',
        equipo2: '',
        marcador2: ''
    }

    const onValidate = (form) => {
        let errors = {}
        if (!form.deporte.trim()){
            errors.deporte = 'El campo "Deporte" es obligatorio.'
        }
        if (!form.equipo1.trim()){
            errors.equipo1 = 'El campo "Equipo 1" es obligatorio.'
        }
        if (!form.marcador1.toString().trim()){
            errors.marcador1 = 'El campo "Marcador Equipo 1" es obligatorio.'
        }
        if (!form.equipo2.trim()){
            errors.equipo2 = 'El campo "Equipo 2" es obligatorio.'
        }
        if (!form.marcador2.toString().trim()){
            errors.marcador2 = 'El campo "Marcador Equipo 2" es obligatorio.'
        }
        return errors
    }

    const{form, errors, loading, handleChange, handleSubmit} = UseAgregarEvento(initialData, onValidate, fecha)

    return (
        <div className='container'>
            <div className='row text-center'>
                <h2 className='titulo mt-3'><i>AGREGAR EVENTO</i></h2>
            </div>
            <div className='row'>
                <div className='col-sm-6 offset-3'>
                    <form onSubmit={handleSubmit}>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='fecha'><b>Fecha: *</b></label>
                            <DatePicker
                                className='form-control'
                                selected={fecha}
                                onChange={date => setFecha(date)}
                                dateFormat='dd/MM/yyyy'
                                maxDate={new Date()}
                                peekNextMonth
                                showMonthDropdown
                                showYearDropdown
                                dropdownMode='select'
                                onFocus={(e) => e.target.readOnly = true}
                                locale='es'
                            />
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='deporte'><b>Deporte *</b></label>
                            <select className='form-control' name='deporte' value={form.deporte} onChange={handleChange}>
                                <option value=''>Seleccione...</option>
                                <option value='Baloncesto'>Baloncesto</option>
                                <option value='Balonmano'>Balonmano</option>
                                <option value='Béisbol'>Béisbol</option>
                                <option value='Críquet'>Críquet</option>
                                <option value='Fútbol'>Fútbol</option>
                                <option value='Fútbol Americano'>Fútbol Americano</option>
                                <option value='Fútbol Playa'>Fútbol Playa</option>
                                <option value='Fútbol Sala'>Fútbol Sala</option>
                                <option value='Golf'>Golf</option>
                                <option value='Hockey'>Hockey</option>
                                <option value='Lacrosse'>Lacrosse</option>
                                <option value='Rugby'>Rugby</option>
                                <option value='Tenis'>Tenis</option>
                                <option value='Tenis de Mesa'>Tenis de Mesa</option>
                                <option value='Squash'>Squash</option>
                                <option value='Voleibol'>Voleibol</option>
                                <option value='Voleibol de Playa'>Voleibol de Playa</option>
                                <option value='Waterpolo'>Waterpolo</option>
                            </select>
                            {errors.deporte && <div className='alert alert-danger p-1'>{errors.deporte}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='equipo1'><b>Equipo 1 *</b></label>
                            <input className='form-control' type='text' name='equipo1' value={form.equipo1} onChange={handleChange} placeholder='Equipo 1'></input>
                            {errors.equipo1 && <div className='alert alert-danger p-1'>{errors.equipo1}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='marcador1'><b>Marcador Equipo 1 *</b></label>
                            <input className='form-control' type='number' name='marcador1' value={form.marcador1} onChange={handleChange} placeholder='Marcador Equipo 1'></input>
                            {errors.marcador1 && <div className='alert alert-danger p-1'>{errors.marcador1}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='equipo2'><b>Equipo 2 *</b></label>
                            <input className='form-control' type='text' name='equipo2' value={form.equipo2} onChange={handleChange} placeholder='Equipo 2'></input>
                            {errors.equipo2 && <div className='alert alert-danger p-1'>{errors.equipo2}</div>}
                        </div>
                        <div className='mt-3'>
                            <label className='form-label' htmlFor='marcador2'><b>Marcador Equipo 2 *</b></label>
                            <input className='form-control' type='number' name='marcador2' value={form.marcador2} onChange={handleChange} placeholder='Marcador Equipo 2'></input>
                            {errors.marcador2 && <div className='alert alert-danger p-1'>{errors.marcador2}</div>}
                        </div>
                        <div className='mt-3 text-center'>
                            <button type='submit' className='btn btn-success mx-3' disabled={loading}>Guardar</button>
                            <Link to='/events-by-user' className='btn btn-danger'>Cancelar</Link>
                        </div>
                    </form>
                </div> 
            </div>
        </div>
    )
}

export default AgregarEvento