// Simple frontend-only weather app using OpenWeatherMap
// Behavior:
// - User must provide an OpenWeather API key (stored in localStorage)
// - Search by city or use geolocation
// - Displays current temperature, description, humidity and wind

const $ = sel => document.querySelector(sel);

const cityInput = $('#cityInput');
const searchBtn = $('#searchBtn');
const locBtn = $('#locBtn');
const statusEl = $('#status');
const weatherCard = $('#weatherCard');
const weatherIcon = $('#weatherIcon');
const tempVal = $('#tempVal');
const cityName = $('#cityName');
const desc = $('#desc');
const humidity = $('#humidity');
const wind = $('#wind');
const apiKeyInput = $('#apiKeyInput');
const saveKeyBtn = $('#saveKeyBtn');
const clearKeyBtn = $('#clearKeyBtn');

const STORAGE_KEY = 'owm_api_key_v1';

function setStatus(msg, isError = false){
  statusEl.textContent = msg;
  statusEl.style.color = isError ? '#ffb4b4' : '';
}

function saveApiKey(){
  const k = apiKeyInput.value.trim();
  if(!k){ setStatus('API key is empty', true); return; }
  localStorage.setItem(STORAGE_KEY, k);
  setStatus('API key saved. You can now search.');
}

function clearApiKey(){
  localStorage.removeItem(STORAGE_KEY);
  apiKeyInput.value = '';
  setStatus('API key cleared. Enter a new key to proceed.', true);
}

function getApiKey(){
  return localStorage.getItem(STORAGE_KEY) || '';
}

function showLoading(msg='Loading…'){
  setStatus(msg);
  weatherCard.classList.add('hidden');
}
function hideLoading(){
  // no-op
}

async function fetchWeatherByCity(city){
  const key = getApiKey();
  if(!key){ setStatus('No API key set. Paste your OpenWeather API key and press Save.', true); return; }
  showLoading('Fetching weather for ' + city + '…');
  try{
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`;
    const res = await fetch(url);
    if(!res.ok){
      const body = await res.json().catch(()=>({}));
      throw new Error(body.message || 'Failed to fetch');
    }
    const data = await res.json();
    renderWeather(data);
  }catch(err){
    setStatus('Error: ' + err.message, true);
    console.error(err);
  }
}

async function fetchWeatherByCoords(lat, lon){
  const key = getApiKey();
  if(!key){ setStatus('No API key set. Paste your OpenWeather API key and press Save.', true); return; }
  showLoading('Fetching weather for your location…');
  try{
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`;
    const res = await fetch(url);
    if(!res.ok){
      const body = await res.json().catch(()=>({}));
      throw new Error(body.message || 'Failed to fetch');
    }
    const data = await res.json();
    renderWeather(data);
  }catch(err){
    setStatus('Error: ' + err.message, true);
    console.error(err);
  }
}

function renderWeather(d){
  if(!d || !d.main){ setStatus('Invalid response', true); return; }
  const icon = (d.weather && d.weather[0] && d.weather[0].icon) || '';
  const description = (d.weather && d.weather[0] && d.weather[0].description) || '';
  weatherIcon.src = icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : '';
  weatherIcon.alt = description || 'weather';
  tempVal.textContent = Math.round(d.main.temp);
  cityName.textContent = `${d.name}${d.sys && d.sys.country ? ', ' + d.sys.country : ''}`;
  desc.textContent = description;
  humidity.textContent = d.main.humidity;
  wind.textContent = (d.wind && d.wind.speed) || '—';
  weatherCard.classList.remove('hidden');
  setStatus('Updated: ' + new Date().toLocaleTimeString());
}

// Event listeners
searchBtn.addEventListener('click', ()=>{
  const q = cityInput.value.trim();
  if(!q){ setStatus('Please enter a city name', true); return; }
  fetchWeatherByCity(q);
});

cityInput.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') searchBtn.click();
});

locBtn.addEventListener('click', ()=>{
  if(!navigator.geolocation){ setStatus('Geolocation not supported in this browser', true); return; }
  setStatus('Requesting location…');
  navigator.geolocation.getCurrentPosition((pos)=>{
    fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
  }, (err)=>{
    setStatus('Location error: ' + err.message, true);
  }, {timeout:10000});
});

saveKeyBtn.addEventListener('click', saveApiKey);
clearKeyBtn.addEventListener('click', clearApiKey);

// On load, populate apiKey input if present
(function init(){
  const key = getApiKey();
  if(key) apiKeyInput.value = key;
  setStatus(key ? 'API key loaded. Ready.' : 'Enter your OpenWeather API key and press Save.');
})();
