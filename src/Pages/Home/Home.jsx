import './Home.css'
import { useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button'
import { useEffect, useState } from 'react'

const Home = () => {

  const navigate = useNavigate()

  const [stats, setStats] = useState({
    characters: 0,
    locations: 0,
    episodes: 0
  })

  const [mainCharacters, setMainCharacters] = useState([])

  useEffect(() => {

    fetch('https://rickandmortyapi.com/api/character')
      .then(res => res.json())
      .then(data => {
        setStats(prev => ({
          ...prev,
          characters: data.info.count
        }))
      })

    fetch('https://rickandmortyapi.com/api/location')
      .then(res => res.json())
      .then(data => {
        setStats(prev => ({
          ...prev,
          locations: data.info.count
        }))
      })

    fetch('https://rickandmortyapi.com/api/episode')
      .then(res => res.json())
      .then(data => {
        setStats(prev => ({
          ...prev,
          episodes: data.info.count
        }))
      })

    fetch('https://rickandmortyapi.com/api/character/1,2,3,4,5')
      .then(res => res.json())
      .then(data => setMainCharacters(data))

  }, [])

  return (

    <div className='homeContainer'>
      <div className='homeHero'>
        <h1>
          Rick and Morty Universe
        </h1>

        <p>
          Explore characters, episodes and locations from the multiverse.
        </p>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/Characters')}
        >
          Explore Characters
        </Button>

      </div>

      <div className='statsContainer'>

        <div className='statCard'>
          <h2>{stats.characters}</h2>
          <p>Characters</p>
        </div>

        <div className='statCard'>
          <h2>{stats.locations}</h2>
          <p>Locations</p>
        </div>

        <div className='statCard'>
          <h2>{stats.episodes}</h2>
          <p>Episodes</p>
        </div>

      </div>

      <div className='mainCharacters'>

        <h2>Main Characters</h2>

        <div className='charactersGrid'>

          {
            mainCharacters.map(character => (

              <div
                key={character.id}
                className='characterCard'
              >

                <img
                  src={character.image}
                  alt={character.name}
                />

                <h3>{character.name}</h3>

                <p>
                  {character.species} - {character.status}
                </p>

              </div>

            ))
          }

        </div>

      </div>

    </div>

  )
}

export default Home