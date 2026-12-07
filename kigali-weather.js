
async function getKigaliWeather() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=-1.9441&longitude=30.0619&current=temperature_2m";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const data = await response.json();
    const temperature = data.current.temperature_2m;
    const unit = data.current_units.temperature_2m;

    console.log("===== KIGALI WEATHER =====");
    console.log(`Current Temperature: ${temperature}${unit}`);
  } catch (error) {
    console.error("Unable to fetch Kigali weather.");
    console.error(`Reason: ${error.message}`);
    process.exitCode = 1;
  }
}

await getKigaliWeather();
