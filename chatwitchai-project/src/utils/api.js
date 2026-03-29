const API_KEY = "YOUR_API_KEY";
const API_URL = "https://api.deepseek.com/v1/chat/completions";

export function askDeepSeek(message) {
  const apiQuarry = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: message }]
    })
  };

  return fetch(API_URL, apiQuarry)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => data.choices[0].message.content)
    .catch(() => {
      return "Не удалось получить ответа от DeepSeek.";
    });
}