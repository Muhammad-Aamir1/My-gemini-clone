// const GEMINI_API_KEY = "AIzaSyASOoBz3ckPvNtsO1W2jKduTFu3B4h0rBg";
/*
 * Install the Generative AI SDK
 *
 * $ npm install @google/generative-ai
 *
 * See the getting started guide for more information
 * https://ai.google.dev/gemini-api/docs/get-started/node
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
 

const apiKey = "AIzaSyASOoBz3ckPvNtsO1W2jKduTFu3B4h0rBg";
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "text/plain",
};
 
async function run(prompt) {
  const chatSession = model.startChat({
    generationConfig,
    // safetySettings: Adjust safety settings
    // See https://ai.google.dev/gemini-api/docs/safety-settings
    history: [ ],
  });

  const result = await chatSession.sendMessage(prompt);
  console.log(result.response.text());
  const responseText = result.response.text();
  return responseText;
}

export default run;
