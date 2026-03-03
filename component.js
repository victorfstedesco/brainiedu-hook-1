import { useState } from "react";

function d1() {
    const [curtidas, setCurtidas] = useState(0);
    function handleClick(acao) {
        if (acao === 'incrementar') {
            setCurtidas(curtidas + 1);
        } else if (acao === 'decrementar') {
            if (curtidas == 0) {
                console.log("Não é possível ter curtidas negativas");
                return;
            } 
                setCurtidas(curtidas - 1);
        }
    }

    return (
        <>
            <h1>{curtidas}</h1>
            <div className="flex gap-4">
                <button className="p-6 bg-green-500 cursor-pointer" onClick={() => handleClick('incrementar')}>Curtir</button>
                <button className="p-6 bg-red-500 cursor-pointer" onClick={() => handleClick('decrementar')}>Descurtir</button>
            </div>
        </>
    );
}

export default d1;
