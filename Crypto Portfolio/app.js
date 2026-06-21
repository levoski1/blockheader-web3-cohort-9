const STORAGE_KEY = "crypto-portfolio-holdings";

const form = document.getElementById("asset-form");
const nameInput = document.getElementById("coin-name");
const priceInput = document.getElementById("coin-price");
const amountInput = document.getElementById("coin-amount");
const tbody = document.getElementById("holdings-body");
const grandTotalEl = document.getElementById("grand-total");
const emptyState = document.getElementById("empty-state");
const chartCanvas = document.getElementById("portfolio-chart");

let holdings = [];
let chart = null;

function loadHoldings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      holdings = JSON.parse(stored);
    }
  } catch {
    holdings = [];
  }
}

function saveHoldings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings));
}

function addHolding(coinName, currentPrice, amountOwned) {
  holdings.push({ coinName, currentPrice, amountOwned });
  saveHoldings();
  render();
}

function deleteHolding(index) {
  holdings.splice(index, 1);
  saveHoldings();
  render();
}

function calculateTotal(holding) {
  return holding.currentPrice * holding.amountOwned;
}

function grandTotal() {
  return holdings.reduce((sum, h) => sum + calculateTotal(h), 0);
}

function formatCurrency(value) {
  return "$" + value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function renderTable() {
  if (holdings.length === 0) {
    tbody.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  tbody.innerHTML = holdings
    .map(
      (h, i) => `
    <tr>
      <td>${escapeHtml(h.coinName)}</td>
      <td class="price-col">${formatCurrency(h.currentPrice)}</td>
      <td>${h.amountOwned}</td>
      <td class="total-col">${formatCurrency(calculateTotal(h))}</td>
      <td><button class="delete-btn" data-index="${i}">Delete</button></td>
    </tr>
  `
    )
    .join("");

  tbody.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      deleteHolding(Number(btn.dataset.index));
    });
  });
}

function renderGrandTotal() {
  grandTotalEl.textContent = formatCurrency(grandTotal());
}

function renderChart() {
  if (chart) {
    chart.destroy();
    chart = null;
  }

  if (holdings.length === 0) {
    return;
  }

  const labels = holdings.map((h) => h.coinName);
  const data = holdings.map((h) => calculateTotal(h));

  chart = new Chart(chartCanvas, {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: [
            "#f7931a",
            "#627eea",
            "#26a17b",
            "#627eea",
            "#f0b90b",
            "#e84142",
            "#2775ca",
            "#1a1a1a",
          ],
          borderColor: "#1a1d2e",
          borderWidth: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          labels: {
            color: "#c8cce5",
            font: { size: 13 },
            padding: 16,
          },
        },
      },
    },
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function render() {
  renderTable();
  renderGrandTotal();
  renderChart();
}

function handleSubmit(e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const price = parseFloat(priceInput.value);
  const amount = parseFloat(amountInput.value);

  if (!name || isNaN(price) || isNaN(amount) || price < 0 || amount < 0) {
    return;
  }

  addHolding(name, price, amount);

  form.reset();
  nameInput.focus();
}

form.addEventListener("submit", handleSubmit);

loadHoldings();
render();
