class ApiResponse {
  constructor(statusCode, data = null, message = 'Success', meta = null) {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    if (meta) this.meta = meta;
    this.timestamp = new Date().toISOString();
  }

  static success(data = null, message = 'Success', statusCode = 200, meta = null) {
    return new ApiResponse(statusCode, data, message, meta);
  }

  static created(data = null, message = 'Created successfully', meta = null) {
    return new ApiResponse(201, data, message, meta);
  }

  static noContent(message = 'No content') {
    return new ApiResponse(204, null, message);
  }
}

export default ApiResponse;