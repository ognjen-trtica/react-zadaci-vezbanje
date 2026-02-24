import { useState } from "react";

export default function Parent1_1(){
    const[message,setMessage]=useState("Neki tekst ")

    function changeMessage(){
    setMessage("NoviTekst")
    }
    return<Child changeMessages={changeMessage} firstMessage={message}/>
}

function Child({firstMessage,changeMessages}){
    return(
        <>
        <h1>{firstMessage}</h1>
        <button onClick={changeMessages}>klik</button>
        </>
    )

}