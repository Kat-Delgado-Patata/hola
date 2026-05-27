import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Button from '@mui/material/Button';
import './CharactersDetails.css'


const CharactersDetails = () => {
 
    const navigate = useNavigate()

    const { id } = useParams()

    const [character, setCharacter] = useState(null)

    useEffect(() => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then(res => res.json())
            .then(data => setCharacter(data))
    }, [id])

    if (!character) {
        return <h1 >Loading character...</h1>
    }
    

    return (
    <div className='detailsContainer'>


        <div className='detailsCard'>

            <img
                src={character.image}
                alt={character.name}
                className='detailsImage'
            />

            <div className='detailsInfo'>

                <h1>{character.name}</h1>

                <p>
                    <span>Species:</span> {character.species}
                </p>

                <p>
                    <span>Status:</span> {character.status}
                </p>

                <p>
                    <span>Gender:</span> {character.gender}
                </p>

            </div>

        </div>
        <Button
            variant="contained"
            onClick={() => navigate('/Characters')}
            className='backButton'
        >
            Volver
        </Button>

    </div>
)
}

export default CharactersDetails