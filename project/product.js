const product = document.querySelector(".products")


// const getProducts = async () => {
//     return await fetch("https://dummyjson.com/products")
//         .then((res) => {
//             return res.json()
//         }).then((data) => {
//             console.log(data)
//             return data
//         })
//     return productData
//     console.log(productData)
// }

const products = [
    { id: 1, brand: 'Rolex', name: 'Submariner Date', price: 899000, c1: '#0b3d2e', c2: '#d4af37', desc: 'Iconic diver watch, 300m water resistant.' },
    { id: 2, brand: 'Rolex', name: 'Datejust 36', price: 749000, c1: '#1a237e', c2: '#c0c0c0', desc: 'Classic everyday luxury with fluted bezel.' },
    { id: 3, brand: 'Omega', name: 'Seamaster 300M', price: 549000, c1: '#0d47a1', c2: '#e0e0e0', desc: 'Famous diver with wave dial.' },
    { id: 4, brand: 'Omega', name: 'Speedmaster Moonwatch', price: 629000, c1: '#111111', c2: '#bdbdbd', desc: 'The watch that went to the Moon.' },
    { id: 5, brand: 'Tag Heuer', name: 'Carrera Chronograph', price: 389000, c1: '#212121', c2: '#c62828', desc: 'Racing heritage, sporty chronograph.' },
    { id: 6, brand: 'Seiko', name: 'Presage Cocktail', price: 38500, c1: '#4a148c', c2: '#e1bee7', desc: 'Automatic with gradient dial.' },
    { id: 7, brand: 'Casio', name: 'G-Shock GA-2100', price: 9995, c1: '#000000', c2: '#76ff03', desc: 'Tough, slim carbon core guard.' },
    { id: 8, brand: 'Titan', name: 'Edge Ceramic', price: 24995, c1: '#37474f', c2: '#ffd54f', desc: 'Ultra slim ceramic beauty.' },
    { id: 9, brand: 'Fossil', name: 'Grant Chronograph', price: 12995, c1: '#3e2723', c2: '#d7ccc8', desc: 'Vintage-style leather strap.' },
    { id: 10, brand: 'Titan', name: 'Raga Women', price: 8995, c1: '#880e4f', c2: '#f8bbd0', desc: 'Elegant rose-gold watch for women.' }
];
  


for (let i=1; i<=10 ;i+=1){
  console.log(i)

  if(i%2==0){

  console.log("evennumber")

}else{
    console.log("addnumber")
}
}


// console.log(getProducts())

// let html = `
//    <div class="grid">
//         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKl6BBakPC5FkhWiFkUEV47JR0sgR6uKxqn3a2wXGIUw&s=10" width="198PX" height="150PX">
//         <p>
//           $18,91,0000<BR>
//           ROLEX WATCHES<BR>
//           5.0 RATING <BR>
//         </p>
//     </div>

// `

// for (let i=1;i<=10;i=i+1){
// console.log(html)
//     product.innerHTML+=html
// }

let html = '';

products.forEach((product) => {
html+= `
    <div class="grid">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKl6BBakPC5FkhWiFkUEV47JR0sgR6uKxqn3a2wXGIUw&s=10" width="198PX" height="150PX">
            <p>
            ${product.price}<BR>
            ${product.name}<BR>
            ${product.brand} <BR>
            </p>
        </div>
`
})

 product.innerHTML+=html

products.forEach((id) =>{
  if(id.id%2==1){
    console.log(id)
  }
 
})

//  let a = [2,3,4,5,6,7,8]


//  const b = a.map((v) => {
//     return v*10;
//  })
//  console.log("map", b)
 
//  const cf = a.map((v) => {
//     return v*10;
//  })
//  console.log("foreach", cf)




// console.log(products)




const d = {
    name: "web",
    brand: "spider",
    rating: 9.9
}

console.log(d)

const see = new Set([2,3,5,4,6,5,7,8,4,4,454,7,64,5])
see.add(5)
see.add
console.log(see)

const f = new Map([
  ['name', "web"],
  ['brand', 'spider'],
  ['rating', 9.9]

])




console.log(f)
