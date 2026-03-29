// material-ui
import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';

// types
import { ThemeMode } from 'types/config';

// ==============================|| PROFILE MENU - UPGRADE PLAN CARD ||============================== //

const UpgradePlanCard = () => {
    const theme = useTheme();

    const cardSX = {
        content: '""',
        position: 'absolute',
        width: 200,
        height: 200,
        borderColor: 'warning.main'
    };

    return (
        <Card
            sx={{
                bgcolor: theme.palette.mode === ThemeMode.DARK ? 'dark.800' : 'warning.light',
                my: 2,
                overflow: 'hidden',
                position: 'relative',
                '&:after': {
                    border: '19px solid ',
                    borderRadius: '50%',
                    top: '65px',
                    right: '-150px',
                    ...cardSX
                },
                '&:before': {
                    border: '3px solid ',
                    borderRadius: '50%',
                    top: '145px',
                    right: '-70px',
                    ...cardSX
                }
            }}
        ></Card>
    );
};

export default UpgradePlanCard;
