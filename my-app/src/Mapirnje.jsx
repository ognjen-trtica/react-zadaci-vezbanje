// export default function Parent14(){
//     const niz= [1,2,3,4,5]
//     const newNiz = [niz.map(broj=>broj*2)]

//     console.log(niz);
//     console.log(newNiz);  
// }

// export default function Parent15(){
//     const niz=[1,2,3,4,5,6,]
//     const noviNiz =[...niz,7]
//     const newNiz=noviNiz.map(broj=>broj+6)
//     const newNiz2 = newNiz.map(broj=>broj-6)

//     console.log(noviNiz);
    
//     console.log(newNiz);
//     console.log(newNiz2); 
// }

// export default function Parent16(){
//     const fruits=["apple","orange","peach"]

//     return<ul>{fruits.map(i=>(<li>{i}</li>))}</ul>

// }


//OBRATI PAZNJU
 ///OVO JE POGRESNO ZATO STO FRUITS NIJE NIZ VEC OBJEKAT FALE [] PRE {}
// export default function Parent17(){
//     const fruits = {    
//         name:"apple", color:"red"}

//         return<ul>{fruits.map(i=>(<li>{i.name}-{i.color}</li>))}</ul>
// }

//ISPRAVNO
// export default function Parent17(){
//     const fruits = [{
//         name:"apple", color:"red"}]

//         return<ul>{fruits.map(i=>(<li>{i.name}-{i.color}</li>))}</ul>
// }

// export default function Parent18(){
//     const fruits = ["apple","Orange","peach"]

//     return<FruitsList fruits={fruits}/>
// }

// function FruitsList({fruits}){
//     return<ul>{fruits.map(fruit=>(<li key={fruit}>{fruit}</li>))}</ul>
// }

// Napravi komponentu <User> koja prima user kao prop i prikazuje ime u <h3>.
// Napravi <UserList> koja prolazi kroz users i renderuje <User> za svaki element.
// Ne zaboravi key.



///Pitanje za ova dva slucaja sta je pravilnije

//slucaj 1
// export default function Parent19(){
//     const user = [
//         {id:1, name:"Petar", age:24},
//         {id:2, name:"Marko", age:25},
//         {id:3, name:"Ivan", age:26}
//     ];
// return(
//     <>
//     <User user={user.map(i=>(
//         <h3 key={i.id}>{i.name}</h3>
//     ))}/>
//     </>
// )
// }

// function User({user}){
//     return(
//     <ul>{user}</ul>
//     )
// }



//slucaj2

// export default function Parent19(){
//     const users = [
//         {id:1, name:"Petar", age:24},
//         {id:2, name:"Marko", age:25},
//         {id:3, name:"Ivan", age:26}
//     ];
// return(
//     <>  

//     <UserList users={users}/>
//     </>
// )
// }

// function User({user}){
//     return <h3>{user.name}</h3>
// }
// function UserList({users}){
//     return(
//         <>
//         <ul>{users.map(user =>(<li key={user.id}>
//             <User user={user} />
//         </li>))}</ul>
//         </>
//     )
// }


//Zadatak1

// Parent čuva niz products
// ProductList:
// prima products kao prop
// koristi map
// renderuje <Product /> za svaki element
// Product:
// prima jedan product
// ispisuje:
// Telefon - 500€
// 📌 Fokus: props + map + key

// export default function Parent20(){
//     const products=[
//         {id:1, title:"Telefon", price:500},
//         {id:2, title:"Laptop", price:1200},
//         {id:3, title:"Tablet", price:100}
//     ]

//     return<ProductList products={products} />
// }
// function ProductList({products}){
    
//     return(
// <ul>{products.map((product,index)=>
// //ovo znaci da mi hvata objekat na nultoj poziciji u niz tj ako je index na nultoj poziciji da ispise
// // index predstavlja redni broj elementa tj u ovom slucaju objekta u nizu
// // product predstavlja jedan objekat tj trenutni objekat
// index === 0 ? (<li key={product.id}><Product product={product} /></li>) 
// :null //moze i ovako :index!==0
// )}</ul>
//     )
// }
// function Product({product}){
// return <p>{product.title}-{product.price}</p>
// }



// Zadtak 2
// Napravi UserList koja prolazi kroz users
// Renderuj samo korisnike koji su online
// Svaki User komponenta prikazuje:
// Ana (online)
// Jelena (online)


// export default function Parent21(){
//     const users = [
//         {id:1, name:"Ana", online:true},
//         {id:2, name:"Milan", online:false},
//         {id:3, name:"Jelena", online:true}
//     ]

//     return(
//     <UserList users={users} />
// )}
// function UserList({users}){
//     return( 
//    <ul>{users.map((user)=>
//     user.online ?(<li key={user.id}><User user ={user} /></li>)
// :null
// )}
//  </ul>   
// )}

// function User({user}){
//     //ternarni operati
// // ovo se koristi da bi se ispisalo jer je true i false boolean i necve se ispisati
// // return <p>{user.name} - {user.online ? "true" : "false" }</p>


// //toString()
// //pretvara boolean u string
// return <p>{user.name} - {user.online.toString() }</p>


// }

//Zadatak3
// Napravi ProductList koja prikazuje samo proizvode skuplje od 500
// Svaki Product prikazuje:
// Laptop - 1200€
// Key koristi product.id
// 📌 Fokus: map + props

// export default function Parent22(){
//     const products = [
//         {id:1, title:"Telefon",price:500},
//         {id:2, title:"Laptop", price:1200},
//         {id:3, title:"Tablet", price:100}
//     ]
//     return<ProductList products={products} />
// }

// function ProductList({products}){
// return(
//     <>
//     <div>{products.map((product)=>
//        product.price>1000 ? (<Product product={product} />)//voditi racuna ne moze paragrafu u paragrafu
//     :null
//     )}</div>
//     </>
// )
// }
// function Product({product}){
//     return <p>{product.price}</p>

// }

//Zadataak 4

// Napraviti 2 funkcionalne komponente:
// App
// Task (prikazuje jedan zadatak)
// U App komponenti:
// koristi map() da prikažeš listu Task komponenti
// u App komponenti napravi funkciju toggleTask(id)
// prosledi je kao callback u Task komponentu
// klikom na dugme u Task komponenti menja se done status
// sve komponente moraju biti function components
// callback (toggleTask) je takođe funkcija

// function App(){
// const tasks = [
//   { id: 1, text: "Učiti React", done: false },
//   { id: 2, text: "Raditi map()", done: true },
//   { id: 3, text: "Razumeti callback", done: false },
// ];

// function toggleTask(id){

// }
// return <ul>{tasks.map((task,index)=><li key={index.id}>{task}</li>)}</ul>

// }

// function Task(){
    
// }
