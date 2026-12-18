import { REACT_BACKEND_URL } from "@/constants/utils";
import { IAccount, IBackendRes } from "@/types/backend";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Mutex } from "async-mutex";
import axiosClient from "axios";
import { authEvents } from "./auth-events";

const instance = axiosClient.create({
  baseURL: REACT_BACKEND_URL,
});

const mutex = new Mutex();
const NO_RETRY_HEADER = "x-no-retry";

export const handleRefreshToken = async (): Promise<string | null> => {
  const refreshToken = await AsyncStorage.getItem("refreshToken");
  if (!refreshToken) {
    return null;
  }
  return await mutex.runExclusive(async () => {
    const res = await instance.post<IBackendRes<IAccount>>(
      "/api/auth/refresh-token",
      { refreshToken }
    );
    if (res?.result) {
      await AsyncStorage.setItem("accessToken", res.result.accessToken);
      return res.result.accessToken;
    } else return null;
  });
};

instance.interceptors.request.use(async function (config) {
  const accessToken = await AsyncStorage.getItem("accessToken");
  if (accessToken) {
    config.headers.Authorization = "Bearer " + accessToken;
  }
  if (!config.headers.Accept && config.headers["Content-Type"]) {
    config.headers.Accept = "application/json";
    config.headers["Content-Type"] = "application/json; charset=utf-8";
  }
  return config;
});

instance.interceptors.response.use(
  (res) => res.data,
  async (error) => {
    const originalRequest = error.config;
    if (!originalRequest || !error.response) {
      return error?.response?.data;
    }
    const status = Number(error.response.status);
    const isLoginRequest = originalRequest.url === "/api/auth/login";
    const isRefreshRequest = originalRequest.url === "/api/auth/refresh-token";
    const alreadyRetried = originalRequest.headers?.[NO_RETRY_HEADER];
    if (status === 401 && isRefreshRequest) {
      authEvents.emit("refresh-failed");
      return error?.response?.data;
    }
    if (
      status === 401 &&
      !isLoginRequest &&
      !isRefreshRequest &&
      !alreadyRetried
    ) {
      const accessToken = await handleRefreshToken();
      if (accessToken) {
        originalRequest.headers[NO_RETRY_HEADER] = "true";
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return instance.request(originalRequest);
      }
      authEvents.emit("refresh-failed");
      return error?.response?.data;
    }
    return error?.response?.data;
  }
);

export default instance;
