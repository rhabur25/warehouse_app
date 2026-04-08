const table     = document.getElementById("inventoryTable");
const tbody     = document.getElementById("tableBody");
const statusMsg = document.getElementById("statusMsg");
const statusBar = document.getElementById("statusBar");
const rowCount  = document.getElementById("rowCount");
const btnRefresh = document.getElementById("btnRefresh");

async function loadInventory() {
  statusMsg.textContent = "Loading…";
  statusMsg.classList.remove("hidden");
  table.classList.add("hidden");
  statusBar.textContent = "Fetching data…";
  rowCount.textContent  = "— rows";

  const t0 = performance.now();

  try {
    const res = await fetch("/inventory");
    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
    const data = await res.json();
    const elapsed = (performance.now() - t0).toFixed(0);

    renderTable(data);

    rowCount.textContent = `${data.length} row${data.length !== 1 ? "s" : ""}`;
    statusBar.textContent =
      `${data.length} rows fetched from products — query time: ${elapsed} ms`;
  } catch (err) {
    statusMsg.textContent = `Error: ${err.message}`;
    statusBar.textContent = "Connection failed.";
  }
}

function renderTable(rows) {
  tbody.innerHTML = "";

  if (rows.length === 0) {
    statusMsg.textContent = "No rows found.";
    return;
  }

  const fragment = document.createDocumentFragment();

  rows.forEach(p => {
    const tr = document.createElement("tr");

    const qtyClass = p.quantity <= p.reorder_lvl ? "col-qty low" : "col-qty ok";

    tr.innerHTML = `
      <td class="col-id">${p.id}</td>
      <td>${escHtml(p.name)}</td>
      <td>${escHtml(p.category)}</td>
      <td class="col-sku">${escHtml(p.sku)}</td>
      <td class="col-price">$${p.price.toFixed(2)}</td>
      <td class="${qtyClass}">${p.quantity}</td>
      <td class="col-reorder">${p.reorder_lvl}</td>
    `;

    fragment.appendChild(tr);
  });

  tbody.appendChild(fragment);
  statusMsg.classList.add("hidden");
  table.classList.remove("hidden");
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

btnRefresh.addEventListener("click", loadInventory);

loadInventory();
