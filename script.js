function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString('pt-BR');
}
setInterval(updateClock, 1000);
updateClock();

const slides = document.querySelectorAll('.slide');
let current = 0;
setInterval(() => {
  slides[current].style.opacity = 0;
  current = (current + 1) % slides.length;
  slides[current].style.opacity = 1;
}, 8000);

async function fetchWeather() {
  try {
    const loc = await fetch('https://ipapi.co/json/');
    const locData = await loc.json();
    const lat = locData.latitude;
    const lon = locData.longitude;
    const city = locData.city;
    const weatherResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const weatherData = await weatherResp.json();
    const w = weatherData.current_weather;
    const temp = w.temperature;
    const code = w.weathercode;

    let icon = '☀️';
    if ([45,48].includes(code)) icon = '🌫️';
    else if ([51,53,55,56,57].includes(code)) icon = '🌦️';
    else if ([61,63,65,66,67].includes(code)) icon = '🌧️';
    else if ([71,73,75,77].includes(code)) icon = '❄️';
    else if ([95,96,99].includes(code)) icon = '⛈️';
    else if (code >= 1 && code <= 3) icon = '⛅';

    document.getElementById('weatherInfo').innerHTML = `${icon} ${city}: ${temp}°C`;
  } catch {
    document.getElementById('weatherInfo').textContent = "Erro ao carregar clima.";
  }
}
fetchWeather();
setInterval(fetchWeather, 10 * 60 * 1000);

async function fetchQuotes() {
  try {
    const url = 'https://api.allorigins.win/raw?url=' + encodeURIComponent('https://brapi.dev/api/quote/PETR4,VALE3,ITUB4,USDBRL,EURBRL');
    const resp = await fetch(url);
    const data = await resp.json();
    const quotes = data.results.map(q => {
      const price = q.regularMarketPrice?.toFixed(2);
      const change = q.regularMarketChangePercent?.toFixed(2);
      const up = change >= 0;
      const cor = up ? 'lime' : 'red';
      const icon = up ? '▲' : '▼';
      return `<span>${q.symbol}: <strong style="color:${cor}">${price} (${icon} ${change}%)</strong></span>`;
    });
    document.getElementById('financeTicker').innerHTML =
      `<div class="rss-content">${quotes.join('<span style="margin:0 40px; color:#888;">•</span>')}</div>`;
  } catch {
    document.getElementById('financeTicker').textContent = "Erro ao carregar cotações.";
  }
}
fetchQuotes();
setInterval(fetchQuotes, 60 * 1000);

const RSS_URL = 'https://rss.uol.com.br/feed/noticias.xml';
async function fetchRSS() {
  try {
    const resp = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${RSS_URL}`);
    const data = await resp.json();
    const items = data.items.slice(0, 6);
    const html = items.map(item => `<span>${item.title}</span>`).join('<span style="margin:0 40px; color:#888;">•</span>');
    document.getElementById('rssFeed').innerHTML = `<div class="rss-content">${html}</div>`;
  } catch {
    document.getElementById('rssFeed').textContent = "Erro ao carregar notícias.";
  }
}
fetchRSS();
setInterval(fetchRSS, 5 * 60 * 1000);