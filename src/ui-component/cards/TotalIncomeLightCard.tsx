import { ReactNode } from 'react';

// material-ui
import { alpha, useTheme, styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import TotalIncomeCard from 'ui-component/cards/Skeleton/TotalIncomeCard';

// types
import { ThemeMode } from 'types/config';

// styles
const CardWrapper = styled(MainCard)(({ theme }) => ({
    backgroundColor: 'rgba(255,255,255,0.25)',
    color: theme.palette.primary.light,
    overflow: 'hidden',
    position: 'relative',
    '&:after': {
        content: '""',
        position: 'absolute',
        width: 210,
        height: 210,
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '50%',
        top: -30,
        right: -180
    },
    '&:before': {
        content: '""',
        position: 'absolute',
        width: 210,
        height: 210,
        background: 'rgba(255,255,255,0.15)',
        borderRadius: '50%',
        top: -160,
        right: -130
    }
}));

// ==============================|| DASHBOARD - TOTAL INCOME LIGHT CARD ||============================== //

interface TotalIncomeLightCardProps {
    isLoading: boolean;
    icon: ReactNode;
    label: string;
    total: null | string;
    gameType: any;
}

const TotalIncomeLightCard = ({ isLoading, total, icon, label, gameType }: TotalIncomeLightCardProps) => {
    const theme = useTheme();

    return (
        <>
            {isLoading ? (
                <TotalIncomeCard />
            ) : (
                <CardWrapper border={false} content={false}>
                    <Box sx={{ p: 2 }}>
                        <List sx={{ py: 0 }}>
                            <ListItem alignItems="center" disableGutters sx={{ py: 0 }}>
                                <ListItemAvatar>
                                    <Avatar
                                        variant="rounded"
                                        sx={{
                                            ...theme.typography.commonAvatar,
                                            ...theme.typography.largeAvatar,
                                            bgcolor: 'rgba(255,255,255,0.25)',
                                            color: '#fff'
                                        }}
                                    >
                                        {icon}
                                    </Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    sx={{ py: 0, mt: 0.45, mb: 0.45 }}
                                    primary={<Typography variant="h4" color="#fff">{total}</Typography>}
                                    secondary={
                                        <Typography variant="subtitle2" sx={{ color: '#fff', mt: 0.5 }}>
                                            {label}
                                        </Typography>
                                    }
                                />
                            </ListItem>
                        </List>
                    </Box>
                </CardWrapper>
            )}
        </>
    );
};

export default TotalIncomeLightCard;
