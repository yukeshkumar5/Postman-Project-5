const contentDiv = document.getElementById("content");
const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");
const refreshBtn = document.getElementById("refreshBtn");

const API_URL = "https://baconipsum.com/api/?type=all";

async function fetchBacon() {
  contentDiv.innerHTML = "";
  errorDiv.textContent = "";
  loader.classList.remove("hidden");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    displayBacon(data);
  } catch (error) {
    errorDiv.textContent = "Failed to fetch bacon. Try again later.";
    console.error("Fetch Error:", error);
  } finally {
    loader.classList.add("hidden");
  }
}

function displayBacon(paragraphs) {
  paragraphs.forEach(text => {
    const p = document.createElement("p");
    p.className = "bg-gray-50 p-3 rounded border";
    p.textContent = text;
    contentDiv.appendChild(p);
  });
}

refreshBtn.addEventListener("click", fetchBacon);

// Initial load
fetchBacon();
