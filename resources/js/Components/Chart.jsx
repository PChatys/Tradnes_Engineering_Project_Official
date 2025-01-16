import React from "react";
import { Line } from "react-chartjs-2";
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

const Chart = ({ data, label, isOrderChart }) => {
    const chartData = {
        labels: data.map(
            (item) => item.day || item.week || item.month || item.year
        ), // Labels based on the data provided (day, week, month, or year)
        datasets: [
            {
                label: label,
                data: data.map((item) => {
                    // Parsowanie wartości na liczby całkowite tylko dla zamówień
                    return isOrderChart
                        ? parseInt(item.daily_orders) ||
                              parseInt(item.weekly_orders) ||
                              parseInt(item.monthly_orders) ||
                              parseInt(item.yearly_orders)
                        : parseFloat(item.daily_revenue) ||
                              parseFloat(item.weekly_revenue) ||
                              parseFloat(item.monthly_revenue) ||
                              parseFloat(item.yearly_revenue);
                }),
                backgroundColor: "rgba(75, 192, 192, 0.2)",
                borderColor: "rgba(255, 179, 0, 0.529)", // Kolor linii
                pointBackgroundColor: "#eeeeee", // Kolor punktów
                pointBorderColor: "#eeeeee", // Kolor obramowania punktów
                fill: false,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        scales: {
            x: {
                ticks: {
                    color: "#eeeeee", // Kolor tekstu osi X
                },
                grid: {
                    color: "rgba(255, 255, 255, 0.2)", // Kolor siatki na osi X
                },
            },
            y: {
                ticks: {
                    color: "#eeeeee",
                    callback: function (value) {
                        return isOrderChart
                            ? Math.floor(value).toLocaleString("pl-PL")
                            : value.toLocaleString("pl-PL", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                              });
                    },
                    stepSize: 1,
                },
            },
        },
        plugins: {
            legend: {
                labels: {
                    color: "#eeeeee", // Kolor tekstu w legendzie
                    font: {
                        size: 16,
                    },
                },
            },
        },
    };

    return (
        <div className="chart-container">
            {/* <h3>{title}</h3> */}
            <Line data={chartData} options={chartOptions} />
        </div>
    );
};

export default Chart;
