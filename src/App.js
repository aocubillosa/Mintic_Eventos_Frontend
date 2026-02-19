import './styles.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ListaUltimosEventos from './eventos/ListaUltimosEventos'
import RegistrarUsuario from './usuarios/RegistrarUsuario'
import LoginUsuario from './usuarios/LoginUsuario'
import ListaEventos from './eventos/ListaEventos'
import ListaEventosUsuario from './eventos/ListaEventosUsuario'
import AgregarEvento from './eventos/AgregarEvento'
import EditarEvento from './eventos/EditarEvento'
import PerfilUsuario from './usuarios/PerfilUsuario'
import EditarUsuario from './usuarios/EditarUsuario'
import CambiarPassword from './usuarios/CambiarPassword'
import PageNotFound from './usuarios/PageNotFound'
import PrivateRoute from './components/PrivateRoute'
import PublicRoute from './components/PublicRoute'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome, faUser, faUserPlus, faSignIn, faSignOut, faCalendar } from '@fortawesome/free-solid-svg-icons'
import logo from './images/logo.png'

function App() {

    const token = window.localStorage.getItem('token')
    const user = JSON.parse(window.localStorage.getItem('usuario'))

    const handleLogout = () => {
        window.localStorage.removeItem('token')
        window.localStorage.removeItem('usuario')
        window.localStorage.removeItem('eventos')
    }

    return (
        <div className='App'>
            <BrowserRouter>
                <nav className='navbar navbar-expand navbar-dark bg-dark'>
                    <div className='container'>
                        <img src={logo} alt='logo'/>&nbsp;&nbsp;&nbsp;
                        {!token && <Link to='/' className='navbar-brand'><i>Eventos Deportivos</i></Link>}
                        {token && <Link to='/all-events' className='navbar-brand'><i>Eventos Deportivos</i></Link>}
                        <div className='collapse navbar-collapse' id='navbarSupportedContent'>
                            <ul className='navbar-nav'>
                                <li className='nav-item'>
                                    {!token && <Link to='/' className='nav-link'><FontAwesomeIcon icon={faHome}/> Inicio</Link>}
                                    {token && <Link to='/all-events' className='nav-link'><FontAwesomeIcon icon={faCalendar}/> Ver Eventos</Link>}
                                </li>
                            </ul>
                            <ul className='navbar-nav ms-auto'>
                                <li className='nav-item'>
                                    {!token && <Link to='/register' className='nav-link'><FontAwesomeIcon icon={faUserPlus}/> Registrarse</Link>}
                                    {token &&
                                        <ul className='navbar-nav'>
                                            <li className='nav-item dropdown'>
                                                <div className='nav-link dropdown-toggle' data-bs-toggle='dropdown'><FontAwesomeIcon icon={faUser}/> {user.nombres}</div>
                                                <ul className='dropdown-menu dropdown-menu-dark'>
                                                    <li><Link to='/events-by-user' className='dropdown-item'><FontAwesomeIcon icon={faCalendar}/> Mis Eventos</Link></li>
                                                    <li><Link to='/profile-user' className='dropdown-item'><FontAwesomeIcon icon={faUser}/> Ver Perfil</Link></li>
                                                </ul>
                                            </li>
                                        </ul>
                                    }
                                </li>
                                <li className='nav-item'>
                                    {!token && <Link to='/login' className='nav-link'><FontAwesomeIcon icon={faSignIn}/> Login</Link>}
                                    {token && <a href='/' onClick={handleLogout} className='nav-link'><FontAwesomeIcon icon={faSignOut}/> Logout</a>}
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
                <Routes>
                    <Route element={<PublicRoute token={token}/>}>
                        <Route exact path='/' element={<ListaUltimosEventos/>}></Route>
                        <Route exact path='/register' element={<RegistrarUsuario/>}></Route>
                        <Route exact path='/login' element={<LoginUsuario/>}></Route>
                    </Route>
                    <Route element={<PrivateRoute token={token}/>}>
                        <Route exact path='/all-events' element={<ListaEventos/>}></Route>
                        <Route exact path='/events-by-user' element={<ListaEventosUsuario/>}></Route>
                        <Route exact path='/add-event' element={<AgregarEvento/>}></Route>
                        <Route exact path='/edit-event/:id' element={<EditarEvento/>}></Route>
                        <Route exact path='/profile-user' element={<PerfilUsuario/>}></Route>
                        <Route exact path='/edit-user' element={<EditarUsuario/>}></Route>
                        <Route exact path='/change-pass' element={<CambiarPassword/>}></Route>
                    </Route>
                    <Route exact path='*' element={<PageNotFound/>}></Route>
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;