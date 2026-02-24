import { use, useState, useSyncExternalStore } from "react"

export default function Main11(){
    const[name,setName]=useState("")
    const[list,setList]=useState([])

    function Dodaj(){
      setList([...list,name])
    }

    return(
        <>
        <Input
        id="Ime"
        value={name}
        setValue={setName}
        />
        <button onClick={Dodaj}>Dodaj</button>
        <ol>
        {list.map((el, i) => (
            <li key={i}>
            {el}
            <button onClick={() =>
                setList(list.filter((_, index) => index !== i))
            }>
                brisi
            </button>
            </li>
        ))}
        </ol>
        </>
    )

}

function Input({id,value,setValue}){
    return(
        <>
    <label htmlFor={id}>Unesi ime</label>
    <input
     type="text"
     placeholder="Unesi tekst"
     id={id}
     value={value}
     onChange={(e)=>setValue(e.target.value)} />
     <button onClick={()=>setValue("")}>Izbrisi</button>
    </>
    )}

