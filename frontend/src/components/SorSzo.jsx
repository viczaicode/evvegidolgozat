import { SzoContext } from "../contexts/SzoContext";
import { useContext } from "react";

function SorSzo({szo}) {
    const {setKivalasztott} = useContext(SzoContext);

    return (
        <tr 
            style={{cursor: "pointer"}}
            onClick = {() => setKivalasztott(szo)}
        >
            <td>{szo.magyar}</td>
            <td>{szo.angol}</td>


        </tr>

    )
}

export default SorSzo;