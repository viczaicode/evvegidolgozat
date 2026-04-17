import React from 'react'
import { SzoContext } from '../contexts/SzoContext'
import { useContext } from "react";

function TemaSelect() {
    const {temak, setTemaFilter} = useContext(SzoContext);

    return(

        <select 
            className = "form-select mb-3"
            onChange = {(e) => setTemaFilter(e.target.value)}
        >
            <option value="">Összes téma</option>
            {temak.map(k=>(
                <option key={k.id} value={k.id}>{k.temanev}</option>
            ))}

        </select>

    );
}

export default TemaSelect;
