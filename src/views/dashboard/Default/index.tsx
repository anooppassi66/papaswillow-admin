import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';

// project imports
import EarningCard from './EarningCard';
import PopularCard from './PopularCard';
import TotalOrderLineChartCard from './TotalOrderLineChartCard';
import TotalIncomeDarkCard from '../../../ui-component/cards/TotalIncomeDarkCard';
import TotalIncomeLightCard from '../../../ui-component/cards/TotalIncomeLightCard';
import TotalGrowthBarChart from './TotalGrowthBarChart';

import { gridSpacing } from 'store/constant';

// assets
import StorefrontTwoToneIcon from '@mui/icons-material/StorefrontTwoTone';
import { getDashbordStatistics } from 'api/products';
import React from 'react';
import { Select, SelectChangeEvent, Typography } from '@mui/material';

// ==============================|| DEFAULT DASHBOARD ||============================== //

const Dashboard = () => {
    const [isLoading, setLoading] = useState(true);
    const [customChartData, setCustomChartData] = React.useState('');
    const [gameType, setGameType] = React.useState('egames');
    const [ggrPer, setGgrPer] = React.useState(null);

    const handleChange = async (event: SelectChangeEvent) => {
        setGameType(event.target.value);
    };

    useEffect(() => {
        setLoading(false);
    }, []);

    // useEffect(() => {
    //     (async () => {
    //         await getDashbordStatistics().then((response) => {
    //             setCustomChartData(response.data.data);
    //             // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    //             `${gameType === 'egames' ? setGgrPer(response.data.data.betStatistics?.egames.ggrPercentage) : setGgrPer(response.data.data.betStatistics?.sportsbet.ggrPercentage)}`;
    //         });
    //     })();
    // }, [gameType, isLoading]);

    useEffect(() => {
        // Define fetchData function to fetch dashboard statistics
        const fetchData = async () => {
            try {
                const response = await getDashbordStatistics();
                setCustomChartData(response.data.data);

                // Determine ggrPercentage based on gameType
                const ggrPercentage =
                    gameType === 'egames'
                        ? response.data.data.betStatistics?.egames.ggrPercentage
                        : response.data.data.betStatistics?.sportsbet.ggrPercentage;

                setGgrPer(ggrPercentage);
            } catch (error) {
                // Handle any errors here
                console.error('Error fetching dashboard statistics:', error);
            }
        };

        // Check isLoading and gameType conditions
        if (isLoading || gameType === '') {
            // If isLoading is true or gameType is empty, do not initiate polling
            return;
        }

        // Initial fetch of data when component mounts
        fetchData();

        // Set up polling with setInterval
        const intervalId = setInterval(() => {
            fetchData(); // Call fetchData function at specified interval
        }, 5000); // Interval in milliseconds (e.g., fetch data every 5 seconds)

        // Clear the interval when component unmounts or conditions change
        return () => clearInterval(intervalId);

        // useEffect dependencies
    }, [gameType, isLoading]); // Re-run effect when gameType or isLoading changes

    return (
        <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
                <Typography sx={{color:'#fff', fontSize:'20px', fontWeight:'600'}}>Welcome to PAPAS WILLOW</Typography>
               
            </Grid>
            
            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <EarningCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                    
                </Grid>
            </Grid>
            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <EarningCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                    
                </Grid>
            </Grid>
            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    {/* <Grid item xs={12} md={8}>
                        <TotalGrowthBarChart isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid> */}
                    <Grid item xs={12} md={12}>
                        <PopularCard isLoading={isLoading} customChartData={customChartData} gameType={gameType} />
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default Dashboard;
