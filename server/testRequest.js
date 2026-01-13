// testRequest.js MADE WITH AI TO TEST
async function run() {
  const res = await fetch("http://localhost:3000/api/estimate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      departure: "New York",
      arrival: "Los Angeles",
      mode: "driving",
      distanceKm: 4500,
      timeHours: 10,
      carType: "Sedan",
      personalWeightKg: 75
    })
  });

  const data = await res.json();
  console.log("STATUS:", res.status);
  console.log("RESULT:", data);
}

run().catch(console.error);
