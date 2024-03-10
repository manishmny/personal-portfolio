import { constants } from "../constants.js";

export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;

  if (statusCode !== 200) {
    switch (statusCode) {
      case constants.VALIDATION_ERROR:
        res.json({ title: "Validation Error", message: err.message });
        break;
      case constants.UNAUTHORIZED:
        res.json({ title: "Un-Authorized", message: err.message });
        break;
      case constants.NOT_FOUND:
        res.json({ title: "Not Found", message: err.message });
        break;
      case constants.FORBIDDEN:
        res.json({ title: "Forbidden", message: err.message });
        break;
      case constants.SERVER_ERROR:
        res.json({ title: "Server Error", message: err.message });
        break;

      default:
        console.log("All Good!");
        break;
    }
    res.json({ message: err.message });
  }
};
