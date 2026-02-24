export default function UserName({NameId,value,setValue}){
    return(
        <>
    <label htmlFor={NameId}>Name</label>
    <input
     type="text"
     placeholder="username"
     id={NameId}
     value={value}
     onChange={(e)=>setValue(e.target.value)}
     />
     </>
     )
}