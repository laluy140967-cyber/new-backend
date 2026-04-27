export const sendResponse = (res, options) => {
  const { statusCode = 200, message = "", data = null } = options;

  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};



export const sendError = (res, message, statusCode = 500, error = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};