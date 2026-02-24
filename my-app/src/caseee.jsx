import { use, useState } from "react";

// export default function Main23(){
//     const[rezultat,setRezultat]=useState()
//     const[num1,setNum1]=useState()
//     const[num2,setNum2]=useState()
//     const[list,setList]=useState([])

//     function Saberi(){
//         setList(prev=>[...prev,rezultat])
//         setRezultat(Number(num1)+Number(num2))
//     }
    
//     function Oduzmi(){
//         setList(prev=>[...prev,rezultat])
//         setRezultat(Number(num1)-Number(num2))
//     }

//     function Podeli(){
//         setList(prev=>[...prev,rezultat])
//         setRezultat(Number(num1)/Number(num2))
//     }

//     function Pomnozi(){
//         setList(prev=>[...prev,rezultat])
//         setRezultat(Number(num1)*Number(num2))

//     }
//     return(
//         <> 
//         <input
//          type="number"
//          placeholder="unesi broj"
//          value={num1}
//          onChange={(e)=>setNum1(e.target.value)}
//          />
//          <input
//           type="number"
//           placeholder="unesi broj"
//           value={num2}
//           onChange={(e)=>setNum2(e.target.value)}
//           /><br/>
//         <button onClick={Saberi}>+</button>
//         <button onClick={Oduzmi}>-</button><br />
//         <button onClick={Pomnozi}>*</button>
//         <button onClick={Podeli}>/</button>
//         <ul>{list.map((item,index)=><li key={index}>{item}</li>)}</ul>
//         </>
//     )
// }

export default function Main24(){
    const[num1,setNum1]=useState()
    const[num2,setNum2]=useState()
    const[rezultat,setRezultat]=useState()
    const[list,setList]=useState([])
    const[error,setError]=useState("")
    const[operacija,setOperacija]=useState()

    function Izracunaj(){
        if(num1==="" ||  num2===""){
            setError("Niste uneli oba broja")
            setRezultat(null)
            return
        }
        const a = Number(num1)
        const b = Number(num2)
        let rez;

        switch(operacija){
            case "+":
                rez = a + b
                break;
            case "-":
                rez = a-b
                break;
            case "*":
                rez = a*b
                break;
            case "/":
                if(b===0){
                    setError("NE MOZES DELITI SA NULA")
                    setRezultat(null)
                    return
                }
                rez = a/b
                break;

                default:
                    setError("nepoznata operacija")
                        return
        }
        setRezultat(rez)
        setError("")
        setList(prev=>[...prev,rez])
        
    }
    return(
        <>
        <div>
        <select
        title="unesi"
        value={operacija}
        onChange={(e)=>setOperacija(e.target.value)}
        >
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
        </select>
         </div>

         <div>
        <Input1
        value={num1}
        setValue={setNum1}
        input1ID="Input1"
        />
        <br />
        <Input2
        value={num2}
        setValue={setNum2}
        input2ID="Input2"
        />
        </div>
        <div>
        <button onClick={Izracunaj}>Izracunaj</button>
        <ul>{list.map((item,index)=>(<li key={index}>{item}</li>))}</ul>
        {error && <p style={{color:"red"}}>{error}</p>}
        </div>
        </>
        
    )

}

function Input1({value,setValue,input1ID}){
    return(
        <>
    <label htmlFor={input1ID}>broj1</label>
    <input
     type="number"
     id={input1ID}
     placeholder="broj1"
     value={value}
     onChange={(e)=>setValue(e.target.value)} />
    </>
    )
}

function Input2({value,setValue,input2ID}){
    return(
        <>
        <label htmlFor={input2ID}>broj2</label>
        <input 
        type="number"
        id={input2ID}
        placeholder="broj2"
        value={value}
        onChange={(e)=>setValue(e.target.value)}
        />
        </>
    )
}

