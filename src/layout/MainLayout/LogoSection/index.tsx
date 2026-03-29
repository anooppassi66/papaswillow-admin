import { Link as RouterLink } from 'react-router-dom';

// material-ui
import Link from '@mui/material/Link';

// project imports
import { DASHBOARD_PATH } from 'config';
import Logo from 'ui-component/Logo';
import Roulette from 'assets/images/admin-logo-papaswillow.png';

// ==============================|| MAIN LOGO ||============================== //

const LogoSection = () => (
    <Link
        component={RouterLink}
        to={DASHBOARD_PATH}
        aria-label="theme-logo"
        sx={{ color: '#fff', textDecoration: 'none', fontSize: '20px', fontWeight: 700, lineHeight: '34px' }}
    >
        <img className="cover 333" src={Roulette} alt="" style={{ borderRadius: '0px', height:'60px' }} />
    </Link>
);

export default LogoSection;
