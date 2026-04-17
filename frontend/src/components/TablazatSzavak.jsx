import { SzoContext } from "../contexts/SzoContext";
import SorSzo from "./SorSzo";
import { useContext } from "react";

function TablazatSzavak() {
    const {szoLista, szavakFilter} = useContext(SzoContext);
    const szurtSzavak = szoLista.filter(sz =>
        szavakFilter === "" || sz.szo_id == szavakFilter);
    return (
        <table className = "table table-striped">

            <thead>

                <tr>Név</tr>
                <tr>Téma</tr>

            </thead>

            <tbody>

                <tr>
                    {szurtSzavak.map(sz =>(
                    <SorSzo key={sz.id} szo= {sz} />
                ))}
                </tr>



            </tbody>

        </table>
    )
}

export default TablazatSzavak;