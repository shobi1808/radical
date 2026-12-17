const API_URL = "http://localhost:5000/graphql";

export const graphqlRequest = async (query, variables = {}) => {

  console.log("API URL:", API_URL);

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const responseText = await response.text();

  console.log("Response Status:", response.status);
  console.log("Backend Response:", responseText);

  if (!responseText.trim()) {
    throw new Error("Backend returned an empty response");
  }

  let result;

  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error("Backend returned invalid JSON");
  }

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  if (!response.ok) {
    throw new Error("API request failed");
  }

  return result.data;
};