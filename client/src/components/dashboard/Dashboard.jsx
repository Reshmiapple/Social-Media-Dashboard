/*import { useEffect, useState } from "react";
import { Grid, Paper } from "@mui/material";
import StatsCard from "./StatsCard";
import { Line } from "react-chartjs-2";
import API from '../../api';

// Import Chart.js components
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [stats, setStats] = useState({
    followers: 0,
    engagement: 0,
    posts: 0,
    reach: 0,
    chartData: [0, 0, 0, 0],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/auth/stats"); // backend endpoint
        setStats(res.data);
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      }
    };

    fetchStats();
  }, []);

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu"],
    datasets: [
      {
        label: "Engagement",
        data: stats.chartData,
        borderColor: "rgba(99,102,241,1)",
        backgroundColor: "rgba(99,102,241,0.2)",
      },
    ],
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <StatsCard title="Followers" value={stats.followers} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard title="Engagement" value={`${stats.engagement}%`} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard title="Posts" value={stats.posts} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard title="Reach" value={stats.reach} />
        </Grid>

        <Grid item xs={12}>
          <Line data={data} />
        </Grid>
      </Grid>
    </Paper>
  );
}


*/
import { useEffect, useState } from "react";
import axios from "axios";
import { Grid, Paper } from "@mui/material";
import StatsCard from "./StatsCard";
import { Line } from "react-chartjs-2";

// Chart.js setup
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const [stats, setStats] = useState({
    followers: 0,
    posts: 0,
    engagement: 0,
    reach: 0,
  });

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/dashboard")
      .then((res) => {
        const {
          totalUsers,
          totalPosts,
          engagement,
          reach,
          labels,
          dataPoints,
        } = res.data;

        setStats({
          followers: totalUsers,
          posts: totalPosts,
          engagement: `${engagement}%`,
          reach: `${reach / 1000}K`,
        });

        setChartData({
          labels,
          datasets: [
            {
              label: "Engagement",
              data: dataPoints,
              borderColor: "rgba(99,102,241,1)",
              backgroundColor: "rgba(99,102,241,0.2)",
              tension: 0.4,
            },
          ],
        });
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <Paper sx={{ p: 3 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <StatsCard title="Followers" value={stats.followers} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard title="Engagement" value={stats.engagement} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard title="Posts" value={stats.posts} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard title="Reach" value={stats.reach} />
        </Grid>

        <Grid item xs={12}>
          <Line data={chartData} />
        </Grid>
      </Grid>
    </Paper>
  );
}
