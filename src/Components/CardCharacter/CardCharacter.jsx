import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { useNavigate } from 'react-router-dom'

const CardCharacter = ({ id, name, image, gender, species, currentPage }) => {

  const navigate = useNavigate()

  return (

    <Card
      sx={{
        maxWidth: 345,
        borderRadius: 5,
        boxShadow: 5,
        transition: "0.3s",

        '&:hover': {
          transform: 'scale(1.03)',
          boxShadow: 10
        }
      }}
    >

      <CardActionArea
        onClick={() => navigate(`/characters/${id}`, {
   state: {
      currentPage
   }
})}
      >

        <CardMedia
          component="img"
          image={image}
          alt={name}
          sx={{
            objectFit: "cover",
            height: 250
          }}
        />

        <CardContent>

          <Typography
            gutterBottom
            variant="h5"
            sx={{
              fontWeight: 'bold',
              color: '#222'
            }}
          >
            {name}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary'
            }}
          >
            {gender} | {species}
          </Typography>

        </CardContent>

      </CardActionArea>

    </Card>
  );
}

export default CardCharacter;