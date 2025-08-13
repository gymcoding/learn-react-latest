import { NavLink } from 'react-router-dom'

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <span>📚 React Router</span>
        </div>
        
        <ul className="nav-links">
          <li>
            <NavLink 
              to="/"
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "active" : ""
              }
            >
              홈
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about"
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "active" : ""
              }
            >
              소개
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contact"
              className={({ isActive, isPending }) =>
                isPending ? "pending" : isActive ? "active" : ""
              }
            >
              연락하기
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation