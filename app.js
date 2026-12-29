const $ = (id) => document.getElementById(id);
let allCases = [];

async function loadDashboard() {
  $("refresh").textContent = "↻ Loading…";
  try {
    const [summaryRes, casesRes] = await Promise.all([
      fetch("/api/dashboard"), fetch("/api/cases")
    ]);
    if (!summaryRes.ok || !casesRes.ok) throw new Error("API request failed");
    const summary = await summaryRes.json();
    allCases = await casesRes.json();
    $("total").textContent = summary.total_meters;
    $("high").textContent = summary.high_risk;
    $("medium").textContent = summary.medium_risk;
    $("low").textContent = summary.low_risk;
    renderCases(allCases);
  } catch (err) {
    $("caseRows").innerHTML = `<tr><td colspan="7">Could not load data. Refresh the page or check the server.</td></tr>`;
    toast("Could not connect to the server");
  } finally {
    $("refresh").textContent = "↻ Refresh data";
  }
}

function renderCases(rows) {
  $("count").textContent = `Showing ${rows.length} of ${allCases.length} cases`;
  if (!rows.length) {
    $("caseRows").innerHTML = `<tr><td colspan="7">No matching meters found.</td></tr>`;
    return;
  }
  $("caseRows").innerHTML = rows.map(c => `
    <tr>
      <td>${escapeHtml(c.meter_id)}<small>${escapeHtml(c.customer)}</small></td>
      <td>${escapeHtml(c.area)}</td>
      <td>${Number(c.usage).toLocaleString()} units</td>
      <td class="risk">${c.risk}/100</td>
      <td><span class="pill ${c.status.toLowerCase()}">${c.status}</span></td>
      <td class="reason">${escapeHtml(c.reason)}</td>
      <td><button class="verify" data-meter="${escapeHtml(c.meter_id)}">Verify</button></td>
    </tr>`).join("");
  document.querySelectorAll(".verify").forEach(btn => btn.addEventListener("click", () => verifyCase(btn.dataset.meter)));
}

async function verifyCase(meterId) {
  const choice = prompt(`Verification for ${meterId}\nType: confirmed, false_alarm, or needs_review`, "needs_review");
  if (!choice) return;
  const outcome = choice.trim().toLowerCase();
  if (!["confirmed", "false_alarm", "needs_review"].includes(outcome)) {
    toast("Please enter one of the three listed outcomes");
    return;
  }
  try {
    const res = await fetch("/api/verify", {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({meter_id: meterId, outcome, note: ""})
    });
    if (!res.ok) throw new Error("Could not save");
    toast("Verification saved");
  } catch {
    toast("Could not save verification");
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
let toastTimer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2600);
}
$("refresh").addEventListener("click", loadDashboard);
$("search").addEventListener("input", e => {
  const q = e.target.value.toLowerCase();
  renderCases(allCases.filter(c => [c.meter_id, c.customer, c.area].some(v => v.toLowerCase().includes(q))));
});
loadDashboard();
