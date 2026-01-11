import { useNavigate } from 'react-router-dom'

function NavLink({ to, children }) {
  const navigate = useNavigate()

  const handleClick = (e) => {
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} className="nav-link">
      {children}
    </a>
  )
}

export default NavLink
