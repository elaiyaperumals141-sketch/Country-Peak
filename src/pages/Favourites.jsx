import { Link } from 'react-router-dom'
import { useFavourites } from '../context/FavouritesContext'
import CountryCard from '../components/CountryCard'

function Favourites() {
  const { favourites } = useFavourites()

  if (favourites.length === 0) {
    return (
      <main className="home">
        <div className="placeholder-page">
          <h2>No saved countries yet</h2>
          <p className="home__status">
            You haven't added any favourites. Explore countries and save a few to view them here.
          </p>
          <Link className="back-btn" to="/">
            Back to Home
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="home">
      <div className="placeholder-page">
        <h2>Your Favourites</h2>
      </div>
      <div className="cards-grid">
        {favourites.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>
    </main>
  )
}

export default Favourites
