import { useState, useEffect } from 'react'
import './Characters.css'
import CardCharacter from '../../Components/CardCharacter/CardCharacter'
import { Link } from 'react-router-dom'
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

const Characters = () => {

  const [characters, setCharacters] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [speciesFilter, setSpeciesFilter] = useState('')


  useEffect(() => {

    fetch(`https://rickandmortyapi.com/api/character?page=${page}&species=${speciesFilter}`)
      .then(response => response.json())
      .then(data => {
        setCharacters(data.results)
        setTotalPages(data.info.pages)
      })
      .catch(error => console.error(error))

  }, [page, speciesFilter])

  const nextPage = () => {

    if (page < totalPages) {
      setPage(page + 1)
    }

  }

  const prevPage = () => {

    if (page > 1) {
      setPage(page - 1)
    }

  }

  return (
    <>
      <div className='filterContainer'>

        <FormControl sx={{ minWidth: 200, backgroundColor: 'white', borderRadius:2}}>

          <InputLabel>
            Filter
          </InputLabel>

          <Select
            value={speciesFilter}
            label="Characters"
            onChange={(e) => {
              setSpeciesFilter(e.target.value)
              setPage(1)
            }}
          >

            <MenuItem value=''>
              All
            </MenuItem>

            <MenuItem value='Human'>
              Human
            </MenuItem>

            <MenuItem value='Alien'>
              Alien
            </MenuItem>

            <MenuItem value='Robot'>
              Robot
            </MenuItem>

            <MenuItem value='Mythological Creature'>
              Mythological Creature
            </MenuItem>

            <MenuItem value='Humanoid'>
              Humanoid
            </MenuItem>

            <MenuItem value='unknown'>
              unknown
            </MenuItem>

            <MenuItem value='Poopybutthole'>
              Poopybutthole
            </MenuItem>

            <MenuItem value='Animal'>
              Animal
            </MenuItem>

            <MenuItem value='Cronenberg'>
              Cronenberg
            </MenuItem>

            <MenuItem value='Disease'>
              Disease
            </MenuItem>

          </Select>

        </FormControl>

      </div>

      <div className='containerPage borrar'>

        {
          characters.length === 0 ? (
            <p>Cargando personajes...</p>
          ) : (

           characters

  .filter(character => {

    if(speciesFilter === 'Human'){
      return character.species === 'Human'
    }

    return true

  })

  
              .map(character => (

                <Link
                  key={character.id}
                  to={`/characters/${character.id}`}
                  style={{ textDecoration: 'none' }}
                >

                  <CardCharacter
                    name={character.name}
                    image={character.image}
                    gender={character.gender}
                    race={character.species}

                  />

                </Link>

              ))

          )
        }

      </div>

      <div className='pagination'>

        <button onClick={prevPage}>
          Anterior
        </button>

        <p>
          Página {page} / {totalPages}
        </p>

        <button onClick={nextPage}>
          Siguiente
        </button>

      </div>

    </>
  )
}

export default Characters