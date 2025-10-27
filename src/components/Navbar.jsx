import { NavLink } from "react-router-dom";
import Button from '@mui/material/Button';

import './Navbar.css';

const Navbar = () => {
    return (
        <nav>
            <NavLink to="/"><Button>Home</Button></NavLink>
            <NavLink to="/jogos"><Button>Jogos</Button></NavLink>
        </nav>
    );
};

export default Navbar;