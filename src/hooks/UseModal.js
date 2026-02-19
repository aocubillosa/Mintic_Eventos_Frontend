import { useState } from "react"

const UseModal = () => {
    
    const[isOpen, setIsOpen] = useState()
    const open = () => setIsOpen(true)
    const close = () => setIsOpen(false)
    return [isOpen, open, close]
}

export default UseModal