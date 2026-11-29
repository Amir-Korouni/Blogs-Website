import { AxiosError, isAxiosError } from "axios";

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly displayMessage: string;

  private readonly errorPayload: {
    message: string;
    statusCode: string;
    url: string;
    method: string;
    causedAt: string;
  };

  constructor(error: Error | AxiosError) {
    super(error.message);

    this.name = "ApiError";

    this.statusCode = isAxiosError(error) ? (error.response?.status ?? 0) : 0;

    this.displayMessage = isAxiosError(error)
      ? (error.response?.data?.message ?? error.message)
      : error.message;

    this.errorPayload = {
      message: this.displayMessage,
      statusCode: String(this.statusCode),
      url: isAxiosError(error) ? (error.config?.url ?? "") : "",
      method: isAxiosError(error) ? (error.config?.method ?? "") : "",
      causedAt: new Date().toISOString(),
    };
  }

  public get payload() {
    return this.errorPayload;
  }
}
