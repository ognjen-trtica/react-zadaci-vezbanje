export default Kalkulator(){

}

function Input({value,setValue,id}){
    <input 
    type="number"
    placeholder="unesite broj"
    value={value}
    onChange={(e)=>setValue(e.target.value)} />
}