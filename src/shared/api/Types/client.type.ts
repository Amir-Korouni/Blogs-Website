import { apiError } from "../Error/client.error";

export type ClientType<T extends object> =
  | {
      isOk: true;
      data: T;
    }
  | {
      isOk: false;
      error: apiError;
    };
