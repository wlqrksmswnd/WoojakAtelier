// public 폴더의 파일 주소. 사이트가 하위 주소에 있어도 맞게 붙인다.
export const asset = (path) => import.meta.env.BASE_URL + path
