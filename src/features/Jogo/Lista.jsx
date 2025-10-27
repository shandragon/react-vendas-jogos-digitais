import { useEffect, useState } from 'react'
import {Paper, Grid, Typography} from '@mui/material';
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow} from '@mui/material';

import api from '../../services/api';
import { grey } from '@mui/material/colors';

const Lista = () => {
    const [jogos, setJogos] = useState([]);

    useEffect(() => {
        api.get('/public/jogos')
            .then(response => {
                console.log('API Response:', response.data);
                setJogos(response.data);
            })
            .catch(error => {
                console.error('API Error:', error);
            });
    }, []);

    return (
        <Grid container sx={{ bgcolor: 'primary.main', borderRadius: 2, p: 2}}>
            <Typography variant='h2' sx={{ width: '100%', textAlign: 'center', mb: 4, color: 'white' }}>
                Lista de Jogos
            </Typography>

            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: grey[500] }}>
                            <TableCell>Nome</TableCell>
                            <TableCell align="right">Ano</TableCell>
                            <TableCell align="right">Categoria</TableCell>
                            <TableCell align="right">Empresa</TableCell>
                            <TableCell align="right">Preço</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {jogos.map((jogo) => (
                            <TableRow
                                key={jogo.nome}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {jogo.nome}
                                </TableCell>
                                <TableCell align="right">{jogo.ano}</TableCell>
                                <TableCell align="right">{jogo.categoria}</TableCell>
                                <TableCell align="right">{jogo.empresa_nome}</TableCell>
                                <TableCell align="right">{jogo.preco}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Grid>
    );
};

export default Lista;