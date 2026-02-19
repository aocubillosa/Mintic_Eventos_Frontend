import React from 'react'
import error404 from '../images/error-404.webp'

const PageNotFound = () => {
    
    return (
        <div className='container-fluid text-center'>
            <img src={error404} alt='error-404' className='error404'/>
        </div>
    )
}

export default PageNotFound