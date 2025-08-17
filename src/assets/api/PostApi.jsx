import axios from "axios";

const api = axios.create({
  baseURL: "https://v6.exchangerate-api.com/v6/a99b7345fad116a7b45abcee",
});

// we need to create a get request

export const currencyConverter = async (fromCurrency, toCurrency, amount) => {
  try {
    const response = await api.get(
      `/pair/${fromCurrency}/${toCurrency}/${amount}`
    );
    return response.data;
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
    throw error;
  }
};
