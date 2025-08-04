import instance from "./http";

export function getWather(params) {
  return instance({
    // url: "/api/query/o2",
    url: "/free/v2030",
    method: "get",
    headers: {
      'Content-Type': 'application/json'
    },
    params,
  });
}
export function getToken(data) {
  return instance({
    url: "/api/token",
    method: "post",
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    data
  });
}
export function getjyglList(params) {
  return instance({
    url: "/pam/screen/jydt/jygl",
    method: "get",    
    headers: {
      'Content-Type': 'application/json'
    },
    baseURL: "https://m1.apifoxmock.com/m1/6840655-6554825-default",
    params
  });
}
