import React from "react";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);
const products = [
  { name: "Wheat", quantity: 120, price: 1200 },
  { name: "Rice", quantity: 80, price: 900 },
  { name: "Corn", quantity: 150, price: 800 },
  { name: "Barley", quantity: 100, price: 700 },
  { name: "Oats", quantity: 140, price: 650 },
  { name: "Soybeans", quantity: 95, price: 1100 },
  { name: "Sugar", quantity: 130, price: 750 },
  { name: "Coffee", quantity: 60, price: 1500 },
];

// Data for charts
const productNames = products.map((p) => p.name);
const productQuantities = products.map((p) => p.quantity);
const productPrices = products.map((p) => p.price);

const totalInventoryValue = products.reduce(
  (sum, cur) => sum + cur.price * cur.quantity,
  0
);

const barData = {
  labels: productNames,
  datasets: [
    {
      label: "Quantity in Stock",
      data: productQuantities,
      backgroundColor: "#2874f0aa",
      borderRadius: 8,
    },
  ],
};

// PIE CHART: Value Distribution
const pieData = {
  labels: productNames,
  datasets: [
    {
      label: "Value % by Product",
      data: products.map((p) => p.quantity * p.price),
      backgroundColor: [
        "#1976d2",
        "#00bcd4",
        "#43a047",
        "#ffa726",
        "#d32f2f",
        "#8e24aa",
        "#789262",
        "#fbc02d",
      ],
      hoverOffset: 10,
    },
  ],
};

// LINE CHART: Product Prices (Trend)
const lineData = {
  labels: productNames,
  datasets: [
    {
      label: "Unit Price Trend",
      data: productPrices,
      fill: true,
      borderColor: "#1976d2",
      backgroundColor: "#b3e5fc80",
      tension: 0.32,
      pointRadius: 4,
      pointBackgroundColor: "#1976d2",
    },
  ],
};

export default function Dashboard() {
  return (
    <div className="dashboard2-container">
      <h2>Manager Dashboard</h2>

      <div className="dash-summary-row">
        <div className="dash-summary-box">
          <h4>Total Products</h4>
          <p>{products.length}</p>
        </div>
        <div className="dash-summary-box">
          <h4>Total Inventory Value</h4>
          <p>₹{totalInventoryValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="dash-charts-grid">
        <div className="chart-panel">
          <h4>Stock by Product</h4>
          <Bar data={barData} height={170} options={{responsive: true, plugins: {legend: {display: false}}}} />
        </div>
        <div className="chart-panel">
          <h4>Inventory Value Distribution</h4>
          <Pie data={pieData} height={170} options={{responsive: true, plugins: {legend: {position: 'bottom'}}}} />
        </div>
        <div className="chart-panel">
          <h4>Price Trend (Per Unit)</h4>
          <Line data={lineData} height={180} options={{responsive: true, plugins: {legend: {display: false}}}} />
        </div>
      </div>
    </div>
  );
}
