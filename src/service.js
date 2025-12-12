import Cookies from "js-cookie";

export const getDataCookie = () => {
    let data = Cookies.get("Tasks");
    return data ? JSON.parse(data) : [];
}

export {Cookies};