document.addEventListener("DOMContentLoaded", () => {

  let mode = "daily";
  let pieChart, barChart;

  const sampleData = {
    daily: { productive: 3200, neutral: 900, unproductive: 600 },
    weekly: { productive: 18000, neutral: 7200, unproductive: 4200 }
  };

  function formatTime(seconds) {
    if (seconds < 60) return seconds + " sec";
    if (seconds < 3600) return Math.floor(seconds / 60) + " min";
    return (seconds / 3600).toFixed(1) + " hrs";
  }

  function render(data) {
    document.getElementById("p").textContent = formatTime(data.productive);
    document.getElementById("n").textContent = formatTime(data.neutral);
    document.getElementById("u").textContent = formatTime(data.unproductive);

    const total = data.productive + data.neutral + data.unproductive;
const score = total === 0 ? 0 : Math.round((data.productive / total) * 100);
document.getElementById("score").textContent = score + "%";

    if (pieChart) pieChart.destroy();
    if (barChart) barChart.destroy();

    pieChart = new Chart(timeChart, {
      type: "pie",
      data: {
        labels: ["Productive", "Neutral", "Unproductive"],
        datasets: [{
          data: [data.productive, data.neutral, data.unproductive],
          backgroundColor: [
            "#22c55e",
            "#38bdf8",
            "#f43f5e"
          ]
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: "white" } }
        }
      }
    });

    barChart = new Chart(barChartEl, {
      type: "bar",
      data: {
        labels: ["Productive", "Neutral", "Unproductive"],
        datasets: [{
          label: "Time (seconds)",
          data: [data.productive, data.neutral, data.unproductive],
          backgroundColor: [
            "#22c55e",
            "#38bdf8",
            "#f43f5e"
          ],
          borderRadius: 10
        }]
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          x: { ticks: { color: "white" } },
          y: { ticks: { color: "white" }, beginAtZero: true }
        },
        plugins: {
          legend: { labels: { color: "white" } }
        }
      }
    });
  }

  const timeChart = document.getElementById("timeChart");
  const barChartEl = document.getElementById("barChart");

  document.getElementById("dailyBtn").onclick = () => {
    mode = "daily";
    dailyBtn.classList.add("active");
    weeklyBtn.classList.remove("active");
    render(sampleData.daily);
  };

  document.getElementById("weeklyBtn").onclick = () => {
    mode = "weekly";
    weeklyBtn.classList.add("active");
    dailyBtn.classList.remove("active");
    render(sampleData.weekly);
  };

  render(sampleData.daily);
});
