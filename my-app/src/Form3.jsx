import { useState } from "react";
import UserName from "./UserName";
import LastName from "./LastName";

//primer bez objekta
// export default function Form3(){
//     const[name,setName]=useState("")
//     const[surname,setSurname]=useState("")
//     const[list,setList]=useState([])

//     function Dodaj(){
//         setList(prev=>[...prev,`${name} ${surname}`])
//     }

//     function Obrisi(){
//         setName("")
//         setSurname("")
//     }

//     return(
//         <>
//         <UserName 
//         value={name}
//         setValue={setName}
//         NameId="NameOfClient"
//         /> <br />
//         <LastName
//         value1={surname}
//         setValue1={setSurname}
//         lastNameId="LastNameOfClient" /> 
//         <button onClick={Obrisi}>Obrisi</button>
//         <br />
//         <button onClick={()=>Dodaj()}>Dodaj</button>
//         <ol>{list.map((el,i)=><li key={i}>{el}</li>)}</ol>
//         </>
//     )
// }

//primer 2.2
// export default function Form3(){
//     const[name,setName]=useState("")
//     const[surname,setSurname]=useState("")
//     const[list,setList]=useState([])

//     function Dodaj(){

//     if(!name.trim() || !surname.trim()) return;

//     const user={
        
//         id: Date.now(),
//         name:name,
//         surname:surname

//     }

//     setList(prev=>[...prev,user])

//     setName("")
//     setSurname("")
//     }

//     return(
//         <>
//         <UserName 
//         value={name}
//         setValue={setName}
//         NameId="NameOfClient"
//         /> <br />
//         <LastName
//         value1={surname}
//         setValue1={setSurname}
//         lastNameId="LastNameOfClient" /> 
//         <br />
//         <button onClick={()=>Dodaj()}>Dodaj</button>
//         <ol>{list.map(user=><li key={user.id}>{user.name} {user.surname}
//             <button onClick={()=>setList(list.filter(item=>user.id!==item.id))}>Obrisi</button>
//         </li>)}</ol>
//         </>
//     )
// }

//  export default function Form3(){
//    const[name,setName]=useState("")
//    const[surname,setSurname]=useState("")
//    const[list,setList]=useState([])
 
//     function Dodaj(){
//         if(!name.trim() || !surname.trim()) return;

//         const user={

//             id: Date.now(),
//             name:name,
//             surname:surname
//         }
//         setList(prev=>[...prev,user])

//         setName("")
//         setSurname("")
    
//     }

//     return(
//         <>
//          <UserName 
//         value={name}
//         setValue={setName}
//         NameId="NameOfClient"
//         /> <br />
//         <LastName
//         value1={surname}
//         setValue1={setSurname}
//         lastNameId="LastNameOfClient" /> 
//         <br />
//         <button onClick={Dodaj}>Dodaj</button>
//         <ol>{list.map(item=><li key={item.id} style={{color:"blue"}}>{!item.name ? "" : item.name } {item.surname}
//              <button onClick={()=>setList(prev=>prev.filter(el=>(item.id!==el.id)  ))}>Obrisi</button>
//         </li>)}</ol>
        
//         </>
//     )
// }

export default function Form3() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [list, setList] = useState([]);
  const [error, setError] = useState(""); // za poruku validacije

  function Dodaj() {
    // VALIDACIJA: ako je ime ili prezime prazno → ne dodaj
    if (!name.trim() || !surname.trim()) {
      setError("Popuni sva polja!"); // postavi poruku
      return;
    }

    const user = {
      id: Date.now(),
      name,
      surname
    };

    setList(prev => [...prev, user]);

    // očisti inpute i grešku
    setName("");
    setSurname("");
    setError("");
  }

  function Obrisi(userId) {
    setList(prev => prev.filter(item => item.id !== userId));
  }

  return (
    <>
      <UserName value={name} setValue={setName} NameId="NameOfClient" />
      <br />
      <LastName value1={surname} setValue1={setSurname} lastNameId="LastNameOfClient" />
      <br />
      
      <button onClick={Dodaj}>Dodaj</button>
      {error && <p style={{ color: "red" }}>{error}</p>} {/* prikaz poruke ako postoji */}
      
      <ol>
        {list.map((user, index) => (
          <li key={user.id}>
            {index + 1}. <span style={{ color: "green" }}>{user.name}</span>{" "}
            <span style={{ color: "purple" }}>{user.surname}</span>
            <button 
              style={{ marginLeft: "10px" }} 
              onClick={() => Obrisi(user.id)}
            >
              Obrisi
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}