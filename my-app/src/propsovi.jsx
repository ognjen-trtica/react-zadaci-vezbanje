//Znam da si rekao da ne stavljam sve u jedan fajl
//Tako cu sutra da uradim par primera
//Ovako sam radi samo da bi mi proslo kroz prste i utvrdio da mi je jasno


//Zadatak1
// Napravi komponentu Child koja prima jedan prop name i prikazuje ga u <h1>.
// Primer očekivanog rezultata:
// <Ovo će prikazati na ekranu>
// Ognjen

import { useState } from "react"

//export default function Roditelj(){
// return(
//     <>
//     <Child name="Ognjen" age={24} />
//     </>
// )
// }

// function Child({name,age}){
//     return<h1>{name+"ima"+age}</h1>

//}


// ZADATAK 1 – najlakši
// Parent šalje ime detetu
// Parent ima string name
// Child ga ispisuje
// 📌 Fokus: čitanje props

// export default function Parent1(){
//     return(
//     <Child1 name = "Nemanja"/>
//     )
// }
// function Child1({name}){
//     return<h1>{name}</h1>
// }


// ZADATAK 2 – Više props
// Opis:
// Napravi Child komponentu koja prima dva props-a:
// name (string)
// age (broj)
// Child treba da prikaže u <h1> ovako:
// Ognjen ima 24 godine  

// export default function Parent2(){
//     return(
//         <>
//         <Child2 name="Ognjen" surname="Trtica" age={24} />
//         </>
//     )
// }
// function Child2({name,surname,age}){
//     return <p>{name+surname+"ima"+age}</p>
// }


// ZADATAK 3 – Props + callback
// Opis:
// Parent ima state count:
// const [count, setCount] = useState(0);
// Child dobija props:
// count → prikazuje trenutni broj
// onIncrement → funkcija koja povećava count
// Klik na dugme u Child-u menja Parent state
// Parent h1 i Child h1 se ažuriraju istovremeno

// export default function Parent3(){
//     const[count,setCount]=useState(0);

//     function onIncrement(){
//         return setCount(count+1)
//     }
//     return(
//         <>
//         <h1>Ispisi {count}</h1>
//         <Child3 naKlik={onIncrement}/>
//         </>
//     )
// }

// function Child3({naKlik}){
// return(
// <button onClick={naKlik}>klik</button>
// )
// }




// Primer 1 – Toggle boolean (da/ne)
// Opis:
// Parent drži boolean isOn
// Child dobija props:
// isOn → trenutno stanje
// toggle → funkcija koja menja stanje
// Klik na dugme menja Parent state

// export default function Parent3_1(){
// const[isOn,setIsOn]=useState(true)

// function toggle(){
//    setIsOn(!isOn)
// }

//     return(
//         <>
//     <Child3_1 naKlik = {toggle} />
//     {console.log(isOn)}
//         </>
//     )

// }

// function Child3_1({naKlik}){
// return(
//     <button onClick={naKlik}>Klik</button>
// )
// }

// Primer 2 – Parent broj + Child dugmad (+ i -)
// Opis:
// Parent drži state count
// Parent šalje Child-u:
// count → trenutno stanje
// increment → funkcija koja povećava count
// decrement → funkcija koja smanjuje count
// Child prikazuje broj i ima dva dugmeta: + i -
// Klik na dugme menja Parent state, i Parent i Child se rerenderuju

// export default function Parent3_2(){
//     const[count,setCount]=useState(0);
//     function increment(){
//         setCount(count+1)
//     }
//     function decrement(){
//         setCount(count-1)
//     }
//     return(
//         <>
//         <Child3_2 povecaj={increment} smanji={decrement} trenutno = {count}/>
//         </>
//     )
// }
// function Child3_2({povecaj,smanji,trenutno}){
//     return(
//         <>
//         <h1>{trenutno}</h1>
//         <button onClick={povecaj}>povecaj{povecaj}</button>
//         <button onClick={smanji}>smanji{trenutno}</button>
//         </>
//     )
// }


// Primer 3 – Child menja Parent string (poruku)
// Opis:
// Parent drži state message
// Child ima input i dugme
// Kada korisnik upiše tekst i klikne dugme, Child prosleđuje tekst Parent-u preko callback-a

// export default function Parent3_3(){ // ovde sam zabo zbunjuje me kako da povucem iz inputa, nisam hteo cednog da pitam imam neku ideju ali ne znma kako da je implementiram pa cu te pitati kad se budemo culi
//     const[message,setMessage]=useState("Pozdrav")

//     function newMessage(){
//         setMessage()
//     }

//     return(
//         <>
//         <h1>{message}</h1>
//         <Child3_3 noviText={newMessage} promena={newMessage} />
//         </>
//     )
// }

// function Child3_3(){
//     const[input,setInput]=useState("")
//     return(
//         <>
//     <input type="text" 
//     id="change"/>
//     <button onClick={noviText} id="change">Promeni text</button>
//     </>
//     )
// }


// export default function Parent4(){
//     return<Child4 name="Ognjen" />
// }
//primer sa props
// function Child4(props){
//     return<p>{props.name}</p>
// }
//primer2
// function Child4({name}){
//     return<h1>{name}</h1>
// }

// export default function Parent5(){
//     return(
//         <>
//     <Child5 name="Ognjen" age={29}/>,
//     <Child5_1 name ="Stefan" age={30} />
//     </>
// )
// }
// //primer sa propsom
// function Child5(props){
//     return<p>{props.name +"ima"+props.age}</p>
// }
// //primer destruktione
// function Child5_1({name,age}){
//     //return <p>{name} ima {age}</p> //primer 1
//     return<p>{`${name} ima ${age}`}</p> //primer 2

// }

// export default function Parent6(){
//     const[count,setCount]=useState(0)

//     function increment(){
//         setCount(count+1)
//     }
//     return(
//         <>
//         <Child6 changeClick={increment} count={count} />
//         </>
//     )
// }

// function Child6({count,changeClick}){
//     return(
//     <div>
//     <button onClick={changeClick}>Kliknom povecaj</button><br />
//     <label>{count}</label>
//     </div>
//     )
    
// }
//primer2
// function Child6(props){
// return(
//     <div>
// <button onClick={props.changeClick}>Povecaj</button>
// <label>{props.count}</label>
// </div>
// )
// }




            ///OBJEKTI///


// export default function Parent7(){
//     const user = {
//         email:"ognjen@gmail.com",
//         age: "24"
//     }
//     return(
//         <>
//         <Child7 email={user.email} age={user.age} />
//         </>
//     )
// }

// function Child7({email, age}){
//     return <p>Ispisi {email} a korisnik ima {age}</p>
// }

// export default function Parent8(){
//     const user = {
//         name:"Ognjen",
//         surname:"Trtica",
//         age:24,
//         email:"ognjentrtica@gmail.com"
//     }
    
//     return<Child8 name={user.name}  surname={user.surname} age={user.age} email={user.email} />

// }

// function Child8(props){
//     return<h1> To je {props.name} {props.surname} ima {props.age} njegov email je {props.email}</h1>
     
// }

// export default function Parent9() {
//   const todos = [
//     { text: "Uči React", done: false },
//     { text: "Vežbaj props", done: true }
//   ];

//   return (
//     <>
//       {todos.map((todo, i) => (
//         <Child todo={todo.text} key={i} />
//       ))}
//     </>
//   );
// }

// function Child({todo}){
//   return <h3>{todo}</h3>;
// }




            ///.../// kopira niz,objekat..

// export default function Parent10(){
//     const user={
//         name:"Nemanja",
//         age:31
//     }
//     const newUser = {
//         ...user
//     }

//     return <h1>{newUser.age}</h1>
// }

// export default function Parent11(){
//     const todo ={
//         age:32,
//         done:false
//     }
//     const newTodo={
//         ...todo,
//         done:true
//     }
//     console.log(newTodo);
    
// }

// export default function Parent12(){
//     const niz = [1,2,3]
//     const newNiz =[...niz,4,5,6] 
//     const niz2 =[0,...newNiz,7]

//     console.log(newNiz),
//     console.log(niz2)

    
// }

// export default function Parent13(){
//      const todo =[
//      {id:1, text:"React",  done:false},
//      {id:2, text:"Props",  done:true}
//      ]
//      const newTodo=[{
//         ...todo
     
// }]
//     console.log(todo);
    
//      console.log(newTodo);
     
// }


// export default function Pozdrav(){
//     console.log("Zdravo");
    

// return Pozdrav()
// }//ovo ispisuje beskonacno zdravo

// export default function App1(){
//     function IspisiNaKlik(){
//         console.log("Zdravo");
        
//     }
//     return <button onClick={IspisiNaKlik}>Klikni</button>
// }  

// export default function App2(){
//     function ispisiIme(){
//         return<button>klik</button>
//     }
//     function ispisiPrezime(){
//         return<button>klik2</button>
//     }
    
//     return (
//         <>
//     {ispisiIme()}
//     {ispisiPrezime()}
//     </>
    
// )
// }

// export default function App3(){
//     return <button onClick={()=>alert("Zdravo")}> klik</button>
// }

//  function App4(){
//      const[staro, setStaro]=useState(1)
//     function Ispis({handleClick}){
//         return( <>
            
//              <button onClick={handleClick}>i12</button>
            
//             <button onClick={()=>setStaro(staro+5)}>i13</button>

//              <h1>{staro}</h1>
//              <h2>{staro}</h2>
//              </>
//     )}
//     return(
//     <>
//     <Ispis handleClick={()=>setStaro(prev=>prev-1)} />///ovo objasniti
    
//    </>
//     )
// }

// export default function App5(){
//     return (
// <App4 />
// )
// }

// function Calculator(){
//     const[count,setCount]=useState(0)

//     return(
//         <>
//         <button onClick={()=>setCount(prev=>prev+1)} >+</button>///zasto prev je safe
//         <button onClick={()=>setCount(prev=>prev-1)}>-</button>
//         <h1>{count}</h1>
//         </>
//     )
// }
// export default function App5(){
//     return <Calculator />
// }

// function Calculator(){
//     const[count,setCount]=useState(0)

//     function sabiranje(){
//         return setCount(count+1)
//     }
//     function oduzimanje(){
//         return setCount(count-1)
//     }

//     return(
//         <>
//         <h1>{count}</h1>
//         <button onClick={sabiranje} >+</button>
//         <button onClick={oduzimanje}>-</button>
//         </>
//     )
// }

// export default function App6(){
//     return<Calculator/>
// }

// function Main(){ ///pogledaj jos jednom

//     const[count,setCount]=useState(false)
//     function handleClick(){
//     setCount(prev=>!prev)
//     }
    
// return(
//     <>
//     <h1>{ count ? "Nopravdani" : "opravdani"}</h1>
//     <button onClick={handleClick}>{count}</button>
//     </>
// )
// }

// export default function App7(){
//     return <Main/>
// }

// export default function Parent(){
//     const[count,setCount]=useState(0)

//     function povecajZa5(){
//         setCount(prev=>prev+5)
//     }

//     return(
//         <>
//         <h1>{count}</h1>
//         <Child handleClick={povecajZa5} />
//         </>
//     ) 
// }

// function Child({handleClick}){
//     return <button onClick={handleClick}>klik</button>
// }


// 🟢 ZADATAK 1 – BROJAČ (osnovni)
// Napravi komponentu sa state-om count
// Početna vrednost: 0
// Dva dugmeta: +1 i −1
// Klik menja vrednost
// Prikaži vrednost na ekranu
// MORAŠ koristiti prev

// export default function Parent23(){
//     const[count,setCount]=useState(0)

//     function dodaj(){
//         setCount(prev=>prev+1)
//     }

//     function oduzmi(){
//         setCount(prev=>prev-1)
//     }

//     return(
//         <>
//         <h1>{count}</h1>
//         <button onClick={dodaj}>+{count}</button>
//         <button onClick={oduzmi}>-{count}</button>
//         <Child podeli = {()=>setCount(prev=>prev-5)}/>
//         </>
//     )
// }

// function Child(props){
//     return(
//         <>
//          <button onClick={props.podeli}>/2</button>
//          </>
//          )
// }


//zadatak2

// export default function SuperCounter() {
//   const [count, setCount] = useState(0);
//   const [history, setHistory] = useState([]);

//   // lista svih akcija
//   const actions = ["+1", "-1", "+5", "-5", "/2", "*2"];

//   // funkcija koja vraća novu vrednost na osnovu akcije
//   function calculate(prev, action) {
//     switch (action) {
//       case "+1": return prev + 1;
//       case "-1": return prev - 1;
//       case "+5": return prev + 5;
//       case "-5": return prev - 5;
//       case "/2": return prev / 2;
//       case "*2": return prev * 2;
//       default: return prev;
//     }
//   }

//   // handle click dugmeta
//   function handleAction(action) {
//     setCount(prev => {
//       const newCount = calculate(prev, action);
//       setHistory(prevHistory => [...prevHistory, newCount]);
//       return newCount;
//     });
//   }

//   return (
//     <div>
//       <h1>Count: {count}</h1>

//       <div style={{ marginBottom: "20px" }}>
//         {actions.map(action => (
//           <button
//             key={action}
//             onClick={() => handleAction(action)}
//             style={{ marginRight: "5px" }}
//           >
//             {action}
//           </button>
//         ))}
//       </div>

//       <h2>History:</h2>
//       <ol>
//         {history.map((val, idx) => (
//           <li key={idx}>{val}</li>
//         ))}
//       </ol>
//     </div>
//   );
// }

//Zadatk 3
// apravi komponentu Counter
// Prikaži broj (početna vrednost: 0)
// Dugme + povećava broj za 1
// Dugme - smanjuje broj za 1
// Dugme Reset vraća broj na 0
// 👉 Bonus:
// Onemogući dugme - kada je broj 0

//  export default function Counter(){
//     const[count,setCount]=useState(0)

//     function povecaj(){
//         setCount(prev=>prev+1)
//     }
//     function smanji(){
//         if(count>0){
//         setCount(prev=>prev-1 )
//         }
//     }
//     function reset(){
//         setCount(0)
//     }

//     return(
//         <>
//         <h1>{count}</h1>
//         <button onClick={povecaj}>+</button>
//         <button onClick={smanji}>-</button>
//         <button onClick={reset}>Reset</button>
//         </>
//     )
// }

//zadatak4
// Napravi komponentu Toggle
// U state-u čuvaj isOn (true / false)
// Dugme menja stanje (ON ↔ OFF)
// Prikaži tekst:
// "Uključeno" kada je true
// "Isključeno" kada je false
// 👉 Bonus:
// Promeni boju teksta u zavisnosti od stanja

// export default function Toggle(){
//     const[count,setCount]=useState(false)

//     function isOn(){
//         setCount(prev=>!prev)
//     }

//     return(
//         <>
//         <h1 style={{
//             color: count? "green" : "red"
//         }
            
//         }
//         >{count? "Iskljucen" : "Ukljucen"}</h1>
//         <button onClick={isOn}>ispis</button>
//         </>
//     )
// }

//Zadatak 5

// Napravi komponentu TodoApp
// U state-u čuvaj niz stringova (npr. ["Učiti React", "Piti vodu"])
// Prikaži sve todo stavke pomoću map
// Dodaj dugme Dodaj koje ubacuje novu stavku u niz
// 👉 Bonus:
// Input za unos nove stavke
// Dugme za brisanje pojedinačne stavke

export default function TodoApp(){
    const[todos,setTodos]=useState(["Uciti React","Piti vodu"])
    function Dodaj(){
        setTodos(prev=>[...prev,"New"])
    }
    
    return(
        <>
        <ul>{todos.map((todo,index)=><li key={index}>{todo}</li>)}</ul>
        <input type="text"/>
    <button onClick={Dodaj}>Dodaj</button>
    </>
    )
    
}