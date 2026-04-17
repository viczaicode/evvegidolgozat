import { myAxios } from "../api/axios";
import { createContext, useState, useEffect } from "react";

export const SzoContext = createContext();

export function SzoProvider({ children }) {
  const [loading, setLoading] = useState(true);
  const [szoLista, setSzoLista] = useState([]);
  const [temak, setTemak] = useState([]);
  const [temaFilter, setTemaFilter] = useState("");

  useEffect(() => {
    getSzavak();
    getTemak();
  }, []);


  function getSzavak() {
    myAxios
    .get("http://127.0.0.1:8000/api/szavak")
      .then((response) => {
        setSzoLista(response.data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function getTemak() {
    myAxios
    .get("http://127.0.0.1:8000/api/temak")
      .then((response) => {
        setTemak(response.data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <SzoContext.Provider
      value={{
        szoLista,
        temak,
        loading,
        setTemaFilter,
        temaFilter,
        getSzavak,
        getTemak
      }}
    >
      {children}
    </SzoContext.Provider>
  );


}