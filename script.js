// DOM selection
const input = document.getElementById("inputName");
const btnSearch = document.getElementById("btnSearch");
const loading = document.getElementById("loading");
const msgError = document.getElementById("error");
const msgErrorText = document.getElementById("errorText");
const content = document.getElementById("result");
const flag = document.getElementById("flag");
const nameCountry = document.getElementById("nameCountry");
const currentName = document.getElementById("currentName");
const capital = document.getElementById("capital");
const population = document.getElementById("population");
const region = document.getElementById("region");
const anArea = document.getElementById("anArea");
const currency = document.getElementById("currency");
const language = document.getElementById("language");
const timeZone = document.getElementById("timeZone");

// KONFIGURASI
const ENDPOINT_COUNTRY = " https://restcountries.com/v3.1/name";

// fungsi utility
function setLoading() {
  loading.classList.add("active");
  content.classList.remove("activeCard");
  msgError.classList.remove("activee");
  btnSearch.disabled = true;
}

function hideLoading() {
  loading.classList.remove("active");
  btnSearch.disabled = false;
}

function showError(msg) {
  if (msgErrorText) {
    msgErrorText.innerText = msg;
  }
  msgError.classList.add("activee");
  content.classList.remove("activeCard");
  hideLoading();
}

// Fungsi get country
async function getCountry(countryName) {
  const url = `${ENDPOINT_COUNTRY}/${encodeURIComponent(countryName)}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Negara "${countryName}" tidak ditemukan!`);
    }
    const data = await response.json();
    const result = data[0];
    return {
      flag: result.flags.png,
      nameCountry: result.name.common,
      currentName: result.fifa,
      capital: result.capital,
      population: result.population,
      region: result.region,
      anArea: result.area,
      currency: Object.keys(result.currencies)[0],
      language: Object.values(result.languages)[0],
      timeZone: result.timezones,
    };
  } catch (err) {
    showError(err.message);
  }
}

// fungsi Content
function contentCard(countryData) {
  flag.src = countryData.flag;
  nameCountry.textContent = countryData.nameCountry;
  currentName.textContent = countryData.currentName;
  capital.textContent = countryData.capital;
  population.textContent = countryData.population;
  region.textContent = countryData.region;
  anArea.textContent = countryData.anArea;
  currency.textContent = countryData.currency;
  language.textContent = countryData.language;
  timeZone.textContent = countryData.timeZone;
}

// Fungsi Utama
async function searchCountry(country) {
  if (!country.trim()) {
    showError("Masukkan Nama Negara!");
    return;
  }
  setLoading();
  await new Promise((resolve) => setTimeout(resolve, 2000));
  try {
    const countryData = await getCountry(country);
    if (!countryData) return;
    contentCard(countryData);
    content.classList.add("activeCard");
    msgError.classList.remove("activee");
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoading();
  }
}

// Event Handling
btnSearch.addEventListener("click", () => searchCountry(input.value));
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchCountry(input.value);
});
