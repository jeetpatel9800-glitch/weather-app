(async () => {
  const API_KEY = process.env.REACT_APP_API || 'f36e16f1f93ef9045f4cf8b61f3c5a3b';
  const city = 'London';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
  try {
    const res = await fetch(url);
    console.log('HTTP', res.status);
    const json = await res.json();
    console.log(JSON.stringify(json, null, 2));
  } catch (err) {
    console.error('Fetch error:', err);
  }
})();
