// import { useState } from "react";

import { useState, useSyncExternalStore } from "react";

//  export default function Main(){
//     const[count,setCount]=useState("")

//         return(
//         <>
//         <label htmlFor="firstInput">{"Unesi neki text"}</label>
//         <input
//          id="firstInput"
//          type="text"
//          value={count} 
//          onChange={(e)=>setCount(e.target.value)}/>
//          <button onClick={(()=>setCount(""))}></button>
//          <p>{count}</p>
//          </>
//          )
//     }

// Zadatak 1 — Mini profil
// Cilj: Napravi formu sa 3 inputa: ime, prezime i omiljena boja.
// Kada korisnik klikne dugme, ispiši u paragrafu:
// Ime: [ime], Prezime: [prezime], Omiljena boja: [boja]
// Šta treba da uradiš:
// Napravi 3 state-a za svaki input.
// Napravi jedan state za “prikaz” teksta.
// Dodaj dugme koje kopira vrednosti inputa u prikaz.
// Paragraf prikazuje samo kad se klikne dugme.
// Bonus izazov:
// Dodaj dugme “Obriši” koje briše sve inpute i paragraf.



//primer1
// export default function Main1(){
//     const[show,setShow]=useState(" ")
//     const[name,setName]=useState(" ")
//     // const[surname,setSurname]=useState("")
//     // const[conlor,setColor]=useState("")

//     return(
//         <>
//         <label htmlFor="name">Name</label><br />
//         <input 
//         id="name"
//         type="text" 
//         value={name}
//         onChange={(e)=>setName(console.log(e.target.value))}
//         />
//         <button onClick={()=>setShow(name)}>Unesi</button><br />
//         </>
//     )


// }

//primer2

// export default function Main1(){
//     const[show,setShow]=useState(" ")
//     const[name,setName]=useState(" ")
//     // const[surname,setSurname]=useState("")
//     // const[conlor,setColor]=useState("")

//     return(
//         <>
//         <label htmlFor="name">Name</label><br />
//         <input 
//         id="name"
//         type="text" 
//         value={name}
//         onChange={(e)=>setName(e.target.value)}
//         />
//         <button onClick={()=>setShow(console.log(name)
//         )}>Unesi</button><br />
//         </>
//     )

// }

//primer3 na klik ispisi ispisace svugde isto

// export default function Main1(){
//     const[show,setShow]=useState("")
//     const[name,setName]=useState("")
//     const[surname,setSurname]=useState("")
//     const[color,setColor]=useState("")

//     return(
//         <>
//         <label htmlFor="name">name</label>
//         <input 
//         id="name"
//         type="text" 
//         value={name}
//         onChange={(e)=>setName(e.target.value)}
//         />
//         <button onClick={()=>setShow(name)}>Unesi</button>
//         <button onClick={()=>setShow("")}>Izbrisi</button><br />
//         <p>{show}</p><br />

//         <label htmlFor="surname">surname</label>
//         <input
//          type="text"
//          id="surname"
//          value={surname}
//          onChange={(e)=>setSurname(e.target.value)} />
//         <button onClick={()=>setShow(surname)}>Unesi</button>
//         <button onClick={()=>setShow("")}>Izbisi</button>
//         <p>{show}</p><br />

//         <label htmlFor="color">color</label>
//         <input 
//          type="text"
//          id="color"
//          value={color}
//          onChange={(e)=>setColor(e.target.value)} />
//          <button onClick={()=>setShow(color)}>Unesi</button>
//          <button onClick={()=>setShow("")}>Izbrisi</button>
//          <p>{show}</p>
//         </>
//     )


// }


// export default function Main1(){
//     const[show,setShow]=useState("")
//     const[name,setName]=useState("")
//     const[surname,setSurname]=useState("")
//     const[color,setColor]=useState("")

//     return(
//         <>
//         <label htmlFor="name">name</label>
//         <input 
//         id="name"
//         type="text" 
//         value={name}
//         onChange={(e)=>setName(e.target.value)}/>
//         <button onClick={()=>setShow("")}>Izbrisi</button><br />
//         <br />

//         <label htmlFor="surname">surname</label>
//         <input
//          type="text"
//          id="surname"
//          value={surname}
//          onChange={(e)=>setSurname(e.target.value)} />
//         <button onClick={()=>setShow("")}>Izbisi</button>
//         <br />

//         <label htmlFor="color">color</label>
//         <input 
//          type="text"
//          id="color"
//          value={color}
//          onChange={(e)=>setColor(e.target.value)} />
//          <button onClick={()=>setShow("")}>Izbrisi</button><br />

//          <button onClick={()=>setShow(<li>{`${name} ${surname} ${color}`}</li>)}>Unesi</button>
//          <ul>
//             {show}
//             </ul>       
//           </>
//     )


// }

// Zadatak 2 — Kalkulator bodova
// Cilj: Napravi formu sa dva inputa: “broj poena u igri 1” i “broj poena u igri 2”.
// Kada klikneš dugme “Izračunaj”, ispiši prosečne poene u paragrafu.
// Šta treba da uradiš:
// Napravi 2 state-a za inpute.
// Napravi jedan state za rezultat.
// Dugme računa (poeni1 + poeni2)/2 i stavlja u state.
// Paragraf prikazuje rezultat tek na klik.
// Bonus izazov:
// Ako korisnik unese prazno polje ili ne-broj, prikaži upozorenje.


// stavljam useState kao string jer ga posle pretvaram u number zato sto je input po defaultu string i onda ga numberom menjam u broj
// export default function Main2(){
//     const[firstPoint,setFirstPoint]=useState("")
//     const[secondPoint,setSecondPoint]=useState("")
//     const[result,setResult]=useState("")

//     return(

//         <>
//         <label htmlFor="firstPoint">number1</label>
//         <input 
//          type="number"
//          id="firstPoint"
//          value={firstPoint}
//          onChange={(e)=>setFirstPoint(Number(e.target.value))}
//           />
//         <br />

//         <label htmlFor="secondPonit">number2</label>
//         <input
//          type="number"
//          id="secondPoint"
//          value={secondPoint}
//          onChange={(e)=>setSecondPoint(Number(e.target.value))} />
//         <br />

//         <button onClick={()=>setResult( Number(firstPoint)+Number(secondPoint))}>Result</button><br />
//         <p>{result}</p>
//         </>
//     )
// }


//primer2

// export default function Main3(){
//     const[firstPoint,setFirstPoint]=useState()
//     const[secondPoint,setSecondPoint]=useState()
//     const[result,setResult]=useState()

// function Result(){

//     setResult((Number(firstPoint)+Number(secondPoint))/2)
// }

// function FirstPoint(){
//     return(
//     <>
//     <label htmlFor="firstPoint">number1</label>
//     <input
//      type="number"
//      id="firstPoint"
//      value={firstPoint}
//      onChange={(e)=>setFirstPoint(e.target.value)}
//      />
//     <button onClick={()=>setFirstPoint("")}>Izbrisi</button>
//     </>
//     )
// }

// function SecondPoint(){
//     return(
//     <>
//     <label htmlFor="secondPoint">number2</label>
//     <input
//      type="number"
//      id="secondPoint"
//      value={secondPoint}
//      onChange={(e)=>setSecondPoint(e.target.value)} />
//     <button onClick={()=>setSecondPoint("")}>Delete</button>
//     </>
//     )
// }

// return(
//     <>
//     <FirstPoint/><br />
//     <SecondPoint/>
//     <button onClick={Result}>Result</button>
//     <p>{result}</p>

//     </>
// )
// }


//primer3

// 


//primer4 

// export default function Main5(){
//     const[number,setNumber]=useState("")

//     return(
//         <>
//         <Input
//         label="Unesi broj"
//         value={number}
//         setValue={setNumber}
//         id="nekibroj"
//        />
//         </>
//     )
// }

// function Input({label,value,setValue,id}){
//     return(
// <>
//         <label htmlFor={id}>{label}</label>
//         <input
//         type="number"
//         placeholder="unesi broj"
//         id={id} 
//         value={value}
//         onChange={(e)=>Number(setValue(e.target.value))}
//         />
// </>
//     )
// }





//Zadatak1
// export default function Main6(){
//     const[text,setText]=useState("")

//     return(
//         <>
//         <SomeText 
//         value={text}
//         setValue={setText}
//         id="isitTekst"
//         />
//         </>
//     )
// }

// function SomeText({value,id,setValue}){
//     let message

//     if(value=== ""){
//         message="nema unetog teksta"
//     }

//      else if(value.length>20) {
//         message="Broj karaktera veci od 20"
//     }
//     else{message=value}
//     return(
//         <>
//     <label htmlFor={id}>Unesi tekst</label>
//     <input
//      id={id}
//      type="text"
//      value={value}
//      onChange={(e)=>setValue(e.target.value)}
//      />
//      <br/>
//      <p>{message}</p>
//      <br />
//      <button onClick={()=>setValue("")}>Obrisi tekst</button>
//      </>
//     )
// }


//Zadatak2

// export default function Main7(){
//     const[counter,setCounter]=useState(0)

//     return(
//         <>
//         <Button
//         number={counter}
//         setNumber={setCounter}
//          />
//         </>
//     )
// }
// function Button({number,setNumber}){
//     return(
//         <>
//     <button onClick={()=>setNumber(prev=>prev +1)}
//         disabled={number===10}
//         >+</button>
//         <button onClick={()=>setNumber(prev=>prev +5)}
//         disabled={number===10}
//         >+</button>
//     <button onClick={()=>setNumber(prev=>prev-1)}
//         disabled={number===0}>-</button>
//     <p>{number}</p>

//     {number === 10 && <p>Limit reached</p>}
//     </>
    
//     )
// }

//Zadatak2.1

// export default function Main8(){
//     const[name,setName]=useState(["Ana","Milica","Teodora"])
//     return(
//         <>
//         <ul>{name.map((i,index)=><li key={index}>{i}</li>)}</ul>
//         <button onClick={()=>setName(prev=>[...prev,"Ivan"])}>Dodaj</button>
//         </>
//     )
// }

//Zadatak2.2

// export default function Main9() {
//   const [counter, setCounter] = useState([
//     { id: 1, text: "Učiti React", completed: false },
//     { id: 2, text: "Vežbati map", completed: false }
//   ]);

//   // Toggle za jedan item
//   function toggleItem(id) {
//     setCounter(prev =>
//       prev.map(item =>
//         item.id === id ? { ...item, completed: !item.completed } : item
//       )
//     );
//   }

//   return (
//     <>
//       <ol>
//         {counter.map(item => (
//           <li
//             key={item.id}
//             style={{
//               textDecoration: item.completed ? "line-through" : "none"
//             }}
//           >
//             {item.text} 
//             <button onClick={() => toggleItem(item.id)}>Toggle</button>
//           </li>
//         ))}
//       </ol>
//     </>
//   );
// }

//zadatak2.3

export default function Main10(){
    const[text,setText]=useState([
  { id: 1, task: "Naučiti useState", completed: false },
  { id: 2, task: "Vežbati map", completed: false }, 
  { id: 3, task: "Pročitati React dokumentaciju", completed: false }
])
function Toggle(id){
    setText(prev=>
        prev.map(item=>item.id === id ?{...item,completed:!item.completed}:item)
    )
}
function Delete(id){
    setText(prev=>
        prev.map(item=>item.id ===id ?{completed:!item.completed}: item)
    )
}

return(
    <>
    <ol>
        {text.map(item=><li key={item.id}
        style={{textDecoration: item.completed ? "line-through" : "none",
        color: item.completed ? "green" : "black"}}>{item.task}
        <button onClick={()=>Toggle(item.id)}>Toggle</button>
        <button onClick={()=>Delete(item.id)}>Delete</button>
        </li>)}
        
    </ol>
    
    </>
)
}