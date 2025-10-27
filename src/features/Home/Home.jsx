import { useEffect, useState } from 'react'
import '../../App.css'

import api from '../../services/api';
import { Grid, Button, Card, CardActions, CardContent, Typography } from '@mui/material';

function Home() {
  const [count, setCount] = useState(0);
  const [checkApi, setCheckApi] = useState('');
  const [countLoop, setCountLoop] = useState(0);

  useEffect(() => {
    api.get('/')
      .then(response => {
        setCheckApi(response.data);
      })
      .catch(error => {
        console.error('API Error:', error);
      });
  }, []);

  useEffect(() => {
    setCountLoop((prevCountLoop) => prevCountLoop + 1);
  }, [count]);

  return (
    <Grid container sx={{ bgcolor: 'primary.main', borderRadius: 2, p: 2}}>
      <Typography variant='h2' sx={{ width: '100%', textAlign: 'center', mb: 4, color: 'white' }}>
        Fundamentos Básico do React
      </Typography>
      <Card sx={{ minWidth: 275, margin: '20px' }}>
        <CardContent>
          <Typography variant='h4'>
            useState
          </Typography>
          <Typography variant='body2'>
            Apresentando o useState
            <br />
            Contador: {count}
          </Typography>
        </CardContent>
        <CardActions>
          <Button variant='contained' size='small' onClick={() => setCount((count) => count + 1)}>Click Aqui!</Button>
          <Button variant='contained' size='small' onClick={() => setCount(0)}>Reset</Button>
        </CardActions>
      </Card>
      <Card sx={{ minWidth: 275, margin: '20px' }}>
        <CardContent>
          <Typography variant='h4'>
            useEffect
          </Typography>
          <Typography variant='body2'>
            UseEffect one-shot para checar API
            <br />
            Mensagem do servidor: {checkApi}
          </Typography>
        </CardContent>
      </Card>
      <Card sx={{ minWidth: 275, margin: '20px' }}>
        <CardContent>
          <Typography variant='h4'>
            useEffect
          </Typography>
          <Typography variant='body2'>
            UseEffect
            <br />
            Houveram {countLoop} interações do countor
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  )
}

export default Home
