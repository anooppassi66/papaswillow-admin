// material-ui
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
//import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';

// ==============================|| LOADER ||============================== //

const Loader = () => (
    <Box sx={{ position: 'fixed', top: 0, left: 0, zIndex: 1301, width: '100%' }}>
        <Box sx={{position: 'fixed', top: 0, left: 0, zIndex: 1300, width: '100%',height:'100%',backgroundColor:'rgba(0,0,0,0.7)'}}></Box>
        <Stack justifyContent={'center'} alignItems={'center'} 
            sx={{width:'140px',
                height:'120px',
                background:'#fff',
                position:'fixed',
                top:'50%',
                left:'50%',
                transform:'translate(-50%,-50%)',
                borderRadius:'8px',
                zIndex: 1302,
            }}>
            <CircularProgress color="primary" />
            <Typography variant='h4' sx={{fontSize:'18px',mt:2,fontWeight:600}}>Loading...</Typography>
        </Stack>
    </Box>
);

export default Loader;
