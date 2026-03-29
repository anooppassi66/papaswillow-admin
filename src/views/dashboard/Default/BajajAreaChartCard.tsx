import React, { useEffect } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// third-party
import ApexCharts from 'apexcharts';
import Chart from 'react-apexcharts';

// project imports
import useConfig from 'hooks/useConfig';
import chartData from './chart-data/bajaj-area-chart';

//utils
import { capitalizeFirstLetter } from '../../../utils/stringUtils';
import { formatCurrency } from '../../../utils/currencyUtils'; // Import the currency formatting utility

// ===========================|| DASHBOARD DEFAULT - BAJAJ AREA CHART CARD ||=========================== //

interface PopularCardTopGamesProps {
    topGames: any;
    gameType: any;
}

interface PopularCard {
    bet_amount: number;
    game_name: string;
    month_number: number;
    platform_name: string;
}

const BajajAreaChartCard = ({ topGames, gameType }: PopularCardTopGamesProps) => {
    const theme = useTheme();
    const { mode } = useConfig();
    const [popularData, setPopularData] = React.useState<PopularCard[]>([]);

    useEffect(() => {
        if (topGames && gameType) {
            if (gameType === 'egames') setPopularData(topGames.topegames);
            else setPopularData(topGames.topsports);
        }
    }, [topGames, gameType]);

    useEffect(() => {
        // Check if chartData.options exists before accessing xaxis
        if (chartData.options && topGames) {
            const chartmapData = JSON.parse(JSON.stringify(chartData));
            const betAmounts = popularData.map((item) => item.bet_amount);
            // Sort the betAmounts array in ascending order
            betAmounts.sort((a, b) => b - a);
            if (chartData && chartData.series && Array.isArray(chartData.series) && chartData.series.length > 0) {
                chartmapData.series[0].data = betAmounts;
            }
            ApexCharts.exec(`support-chart`, 'updateOptions', chartmapData);
        }
    }, [popularData, topGames]);

    const orangeDark = theme.palette.secondary[800];

    React.useEffect(() => {
        const newSupportChart = {
            ...chartData.options,
            colors: [orangeDark],
            tooltip: { theme: mode }
        };
        ApexCharts.exec(`support-chart`, 'updateOptions', newSupportChart);
    }, [mode, orangeDark]);

    return (
        <Card sx={{ bgcolor: 'secondary.light', minHeight:'400px' }}>
            <Grid container sx={{ p: 2, pb: 0, color: '#fff' }}>
                <Grid item xs={12}>
                    <Grid container alignItems="center" justifyContent="space-between">
                        <Grid item>
                            <Typography variant="subtitle1" sx={{ color: 'secondary.dark' }}>
                                {/* {popularData.length > 0 && popularData[0]?.game_name.toUpperCase()} */}
                            </Typography>
                        </Grid>
                        <Grid item>
                            <Typography variant="h4" sx={{ color: 'grey.800' }}>
                                {popularData.length > 0 && formatCurrency(popularData[0]?.bet_amount)}
                            </Typography>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
            <Chart {...chartData} />
        </Card>
    );
};

export default BajajAreaChartCard;
