// Middleware to check API key
export const validateApiKey = (req, res, next) => {
  // Check if the request contains an API key in the query parameters or headers
  const apiKey = req.query.api_key || req.headers["x-api-key"];

  // Define your static API key
  const staticApiKey = "N1gKP9VKyoVu6BuMkIEj2hZX89uOUqZp8Jm17lJmGF68SsQyCxlDGEUbKBHTGgDz";

  // Check if the API key matches the static API key
  if (!apiKey || apiKey !== staticApiKey) {
    return res.status(401).json({ error: "Invalid API key" });
  }

  // API key is valid, proceed to the next middleware or route handler
  next();
};
