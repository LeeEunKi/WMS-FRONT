import axios from "axios";

axios.defaults.withCredentials = true;

const instance = axios.create({
  // baseURL: '/',
  timeout: 0,
  withCredentials: true,
  // headers: {},
});
instance.interceptors.response.use(
  function (response) {
    // 2xx 범위에 있는 상태 코드는 이 함수를 트리거 합니다.
    // 응답 데이터가 있는 작업 수행

    return response;
  },
  function (error) {
    // 2xx 외의 범위에 있는 상태 코드는 이 함수를 트리거 합니다.
    // 응답 오류가 있는 작업 수행
    if (error?.response?.status === 401) {
      location.replace("/login");
    }
    return Promise.reject(error);
  }
);
const source = axios.CancelToken.source();

const host = "https://etc.plakor.co.kr";

export default {
  get: async (url, params) => {
    return await instance.get(host + url, params);
  },
  post: async (url, data, option) => {
    return await instance.post(host + url, data, option);
  },
  request: async (options) => {
    return await instance.request(options);
  },
  aget: (url, params) => {
    return instance.get(host + url, params);
  },
  patch: async (url, data, option) => {
    return await instance.patch(host + url, data, option);
  },
  put: async (url, data, option) => {
    return await instance.put(host + url, data, option);
  },
  cancel: (msg) => {
    source.cancel(msg ?? "");
  },
  abortController: new AbortController(),
};
