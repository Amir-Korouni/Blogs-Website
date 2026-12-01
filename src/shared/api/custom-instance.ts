import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./client.service";

export const customInstance = <T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig,
): Promise<T> => {
  return apiClient
    .request({
      ...config,
      ...options,
    })
    .then(({ data }) => data);
};
