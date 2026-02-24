export default function LastName({lastNameId,value1,setValue1}){
    return(
        <>
    <label htmlFor={lastNameId}>surname</label>
    <input 
    type="text"
    placeholder="lastname"
    id={lastNameId}
    value={value1}
    onChange={(e)=>setValue1(e.target.value)}
     />
     </>
    )
}