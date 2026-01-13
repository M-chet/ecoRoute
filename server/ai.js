import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});


// const tripData = {
//     "departure" : "New York, NY",
//     "arrival" : "Los Angeles, CA",
//     "mode" : "driving",
//     "distanceKm" : 4500,
//     "TimeHr" : 10,
//     "layovers" : null,
//     "timelayovers" : null,
//     "seatClass" : null,
//     "personalweightKg" : 75,
//     "airline" : null,
//     "carType" : "Sedan"
// };

export async function carbonFootprint(survey) {
  const prompt = Data(survey);
  const solution = await client.chat.completions.create(
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.6,
    });
  let text = "";
  if (solution && solution.choices) {
    if (solution.choices.length > 0) {
      const intitial = solution.choices[0];
      if (intitial.message ) {
        if (intitial.message.content) {
          text = intitial.message.content;
        }
      }
    }
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse JSON:", e);
    data = { error: "Failed to parse response" };
  }
  return data;
}

function Data(survey){
  const tripJsonText = JSON.stringify(survey);
  return `Calculate the carbon footprint. You are an emisions expert. Return only valid JSON   trip data : ${tripJsonText} 
  The JSON should be with keys and values only. No extra text. The JSON should have the following structure:

  {
  " EstimatedCarbonFootprintKgCO2e": number,
  " Breakdown": {
    " Transport": number,
    " PersonalFactors": number
   }
  " range_low_kg": number,
  " range_high_kg": number
  "assumptions": string[]
  "main factors": string[]
  "recommendationsindepth_personalized": string[]
  "summary": string
  }`;
}
