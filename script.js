let find =
  document.getElementById("find")

function showResult(data) {
  document.getElementById("result").innerHTML =
    
    `<img id="flag" src="${data[0].flags.png}" alt="bandeira do país">
    <h2 id="name">${data[0].name}</h2>
    <div class="stats-grid">
      <div class="stat-card">
        <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l8-4v18M13 21V11l6 3v7"/></svg>
        <span class="stat-label">Capital</span>
        <span class="stat-value">${data[0].capital}</span>
      </div>
      <div class="stat-card">
        <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        <span class="stat-label">Population</span>
        <span class="stat-value">${data[0].population.toLocaleString('en-US')}</span>
      </div>
      <div class="stat-card">
        <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span class="stat-label">Continent</span>
        <span class="stat-value">${data[0].region}</span>
      </div>
      <div class="stat-card">
        <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM9 5v3M15 5v3"/></svg>
        <span class="stat-label">Language</span>
        <span class="stat-value">${data[0].languages[0].name}</span>
      </div>
      <div class="stat-card stat-full">
        <svg class="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 6v2m0 8v2M9 9a3 3 0 0 1 3-1.5 3 3 0 0 1 0 6 3 3 0 0 0 0 6 3 3 0 0 0 3-1.5"/></svg>
        <span class="stat-label">Currency</span>
        <span class="stat-value">
        ${Object.values(data[0].currencies)[0].name} (${Object.values(data[0].currencies)[0].symbol})</span>
      </div>
    </div>
  `;
}




find.addEventListener("click", async function() {
  
  document.getElementById("result").innerHTML = `<div class="spinner"></div>`;
  
  let country =
    document.getElementById("typ").value.trim()
  console.log(country)
  let url = `https://countries.dev/name/${country}`;
  console.log(url)
  
  try {
    let answer = await fetch(url)
    if (!answer.ok) {
      document.getElementById("result").innerHTML = `<p>Country not found. Please try again.</p>`;
      return;
    }
    
    let data = await answer.json()
    
    localStorage.setItem("countryData", JSON.stringify(data));
    
    showResult(data)
    console.log(data)
    
  } catch (erro) {
    document.getElementById("result").innerHTML = `<p>You're offline, try again</p>`
  }
})

let countryData = localStorage.getItem("countryData");

if (countryData) {
  let data = JSON.parse(countryData);
  showResult(data)
}