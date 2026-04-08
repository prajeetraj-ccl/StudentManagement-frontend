// import { useState, useEffect } from "react";
// import API from "../api/axios";

// const useFetch = (url, params = {}) => {
//   const [data, setData] = useState([]);

//   const fetchData = async () => {
//     try {
//       const res = await API.get(url, { params });
//       setData(res.data?.data || res.data || []);
//     } catch (err) {
//       console.error(err);
//       setData([]);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, [url, JSON.stringify(params)]);

//   return { data, refetch: fetchData };
// };

// export default useFetch;