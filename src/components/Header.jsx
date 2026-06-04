import { Link } from 'react-router-dom'
import '../styles/App.css'

function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/">
        CountryPeek
      </Link>
      <nav className="header__nav">
        <Link to="/">Home</Link>
        <Link to="/favourites">Favourites</Link>
      </nav>
    </header>
  )
}

export default Header
