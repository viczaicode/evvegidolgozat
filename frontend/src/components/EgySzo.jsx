import { SzoContext } from "../contexts/SzoContext";
import { useContext } from "react";

function EgySzo() {
    const {kivalasztott} = useContext(SzoContext);

    if(!kivalasztott) {
        return <p>Kattints egy szóra a részletekhez!</p>
    }

    return (
        <div className = "card mt-4">

            <div className="card-body">

                <h2>{kivalasztott.magyar}</h2>



                <p>{kivalasztott.angol}</p>
            </div>

        </div>
    )
}

export default EgySzo;