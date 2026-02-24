// 🔹 Zadatak 1 – Lista sa brisanjem

import { use, useState } from "react";

// Napraviti formu koja:

// ima input za ime

// dugme Dodaj

// prikazuje listu imena

// svako ime ima dugme Obriši

// 👉 Kada klikneš „Obriši“, briše se samo taj element iz liste.

// 💡 Hint:
// Koristi filter() za brisanje.

// 🔹 Zadatak 2 – Brojač sa + i −

// Napraviti komponentu koja ima:

// dugme ➖

// prikaz broja

// dugme ➕

// Broj:

// ne sme ići ispod 0

// ako pređe 10, prikaži poruku: "Previše!"

// Bonus:
// Ako je broj paran – prikaži tekst "Paran broj".

// 🔹 Zadatak 3 – Mini ToDo aplikacija

// Napraviti:

// input za unos zadatka

// dugme „Dodaj“

// listu zadataka

// klikom na zadatak menja se stil (npr. precrtano)

// 💡 Hint:
// U listi čuvaj objekte:

// { text: "Učiti React", done: false }
// 🔹 Zadatak 4 – Forma sa validacijom

// Napraviti formu sa:

// ime

// prezime

// godine

// Pravila:

// nijedno polje ne sme biti prazno

// godine moraju biti broj

// ako ima greška → prikaži poruku ispod forme

// Bonus:
// Ako je osoba mlađa od 18 → prikaži "Maloletan korisnik".

//Zadatak1

// export default function Main20(){

//     const[name,setName]=useState("")
//     const[list,setList]=useState([])

//     function Dodaj(){
//         setList(prev=>[...prev,users])

//         const users={
//             name:name,
//             id: Date.now()
//         }

//         setName("")
        
//     }

//     return(
//         <>
//         <Ime
//         value={name}
//         setValue={setName}
//         Nameid="ime" />
//         <button onClick={Dodaj}>Dodaj</button>
//         <ul>{list.map((user,index)=><li key={user.id}>{index+1} {user.name} {user.id}{<button
//          onClick={()=>setList(list.filter(item=>(user.id!==item.id)))}>Obrisi</button>}</li>)}</ul>
//         </>
//     )
// }

// function Ime({value,setValue,Nameid}){
//     return(
//         <>
//     <label htmlFor={Nameid}></label>
//     <input
//      type="text"
//      placeholder="ime"
//      value={value}
//      id={Nameid}
//      onChange={(e)=>setValue(e.target.value)}
//      />
//      </>
//      )
// }

// Zadatak 1.2
// Uputstvo:

// Input za unos zadatka (tekst)

// Dugme “Dodaj”

// Lista (<ul> ili <ol>) koja prikazuje zadatke

// Dugme “Obriši” pored svakog zadatka

// Validacija: ne dozvoli dodavanje praznog zadatka

// Bonus: označi zadatak kao urađen kad klikneš na njega (promeni boju ili liniju kroz tekst)

// export default function Main21(){
//     const[text,setText]=useState("")
//     const[list,setList]=useState([])
//     const[error,setError]=useState("")
//     const[success,setSuccess]=useState("")

//     function Dodaj(){
        
//         if(!text.trim())
//         {setError("Lose uneto")
//          setSuccess("")
//             return //prekida funkciju
//         }
//         const users={
//             id: Date.now(),
//             text: text
//         }
//         setList(prev=>[...prev,users])
//         setText("")
//         setError("")
//         setSuccess("Uspesno uneto")
//         setTimeout(()=>setSuccess(""),3000)
        

//     }
//     function Obrisi(id){
//         setList(prev=>prev.filter(user=>user.id!==id))
//     }

//     return(
//         <>
//         <Text
//         value={text}
//         setValue={setText}
//         textID="tekst"
//         />
//         <button onClick={()=>Dodaj()}>Dodaj</button><br />
//         {error && <p style={{color:"red"}}>{error}</p>}
//         {success && <p style={{color:"green"}}>{success}</p>}
//         <ul>{list.map(user=><li key={user.id} style={{color:"green"}}>{user.text}{<button onClick={()=>Obrisi(user.id)}>Obrisi</button>}</li>)}</ul>
//         </>
//     )
    
// }

// function Text({value,setValue,textID}){ 
//     return(
//         <>
//     <label htmlFor={textID}>ime</label>
//     <input
//      type="text"
//      value={value}
//      id={textID}
//      onChange={(e)=>setValue(e.target.value)}
//     />
//     </>
//     )
// }


// 🔹 Zadatak 2 – Brojač sa + i −

// Napraviti komponentu koja ima:

// dugme ➖

// prikaz broja

// dugme ➕

// Broj:

// ne sme ići ispod 0

// ako pređe 10, prikaži poruku: "Previše!"

// Bonus:
// Ako je broj paran – prikaži tekst "Paran broj".


export default function Main22(){
    const[broj,setBroj]=useState(0)
    const[error,setError]=useState("")

    
    function Dodaj(){
       if (broj>=10) {
        setError("Previse")
        return
       }
       setBroj(prev=>prev+1)
       setError("")
    }

    function Oduzmi(){
        if (broj<=0){
            setError("ideispod nule")
            return
        }
        setBroj(prev=>prev-1)
        setError("")
    }
            
    

    return(
        <>
        <button onClick={Dodaj}>+</button>
        <button onClick={Oduzmi}>-</button>
        <p>{broj}</p>
        {error && <p style={{color:"red"}} >{error}</p>}
        {broj%2===0 && <p style={{color:"green"}}>Paran broj</p>}
        
        </>
    )
}


   