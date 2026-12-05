(function () {
  const input = document.getElementById("numbers-input");
  const calcBtn = document.getElementById("calculate-btn");
  const popBtn = document.getElementById("mode-population");
  const sampleBtn = document.getElementById("mode-sample");
  const errorMsg = document.getElementById("error-msg");
  const results = document.getElementById("results");
  const stepBody = document.getElementById("step-body");
  const recentList = document.getElementById("recent-list");

  let mode = "sample";

  function setMode(newMode) {
    mode = newMode;
    popBtn.classList.toggle("active", mode === "population");
    sampleBtn.classList.toggle("active", mode === "sample");
  }

  popBtn.addEventListener("click", () => setMode("population"));
  sampleBtn.addEventListener("click", () => setMode("sample"));

  function parseNumbers(raw) {
    return raw
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map(Number);
  }

  function formatNum(n) {
    return Number.isFinite(n) ? n.toFixed(4).replace(/\.?0+$/, "") || "0" : "-";
  }

  function loadRecent() {
    try {
      return JSON.parse(localStorage.getItem("recentCalculations") || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveRecent(entry) {
    const list = loadRecent();
    list.unshift(entry);
    localStorage.setItem("recentCalculations", JSON.stringify(list.slice(0, 5)));
    renderRecent();
  }

  function renderRecent() {
    const list = loadRecent();
    recentList.innerHTML = "";
    if (list.length === 0) {
      recentList.innerHTML = '<li class="empty">No calculations yet. Try it above.</li>';
      return;
    }
    list.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `[${item.values}] (${item.mode}) → σ = ${item.stddev}`;
      recentList.appendChild(li);
    });
  }

  function calculate() {
    errorMsg.style.display = "none";
    results.style.display = "none";

    const numbers = parseNumbers(input.value);

    if (numbers.length === 0 || numbers.some((n) => Number.isNaN(n))) {
      errorMsg.textContent = "Enter a list of numbers separated by commas, spaces, or new lines.";
      errorMsg.style.display = "block";
      return;
    }

    if (mode === "sample" && numbers.length < 2) {
      errorMsg.textContent = "Sample standard deviation needs at least 2 values. Try population mode for a single value.";
      errorMsg.style.display = "block";
      return;
    }

    const n = numbers.length;
    const mean = numbers.reduce((a, b) => a + b, 0) / n;
    const divisor = mode === "population" ? n : n - 1;
    const sumSquares = numbers.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0);
    const variance = sumSquares / divisor;
    const stddev = Math.sqrt(variance);

    document.getElementById("stat-mean").textContent = formatNum(mean);
    document.getElementById("stat-variance").textContent = formatNum(variance);
    document.getElementById("stat-stddev").textContent = formatNum(stddev);
    document.getElementById("stat-count").textContent = n;

    stepBody.innerHTML = "";
    numbers.forEach((x) => {
      const row = document.createElement("tr");
      const diff = x - mean;
      row.innerHTML = `<td>${x}</td><td>${formatNum(diff)}</td><td>${formatNum(diff * diff)}</td>`;
      stepBody.appendChild(row);
    });

    results.style.display = "block";

    saveRecent({
      values: numbers.join(", "),
      mode: mode,
      stddev: formatNum(stddev),
    });
  }

  calcBtn.addEventListener("click", calculate);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.ctrlKey) calculate();
  });

  setMode("sample");
  renderRecent();
})();
