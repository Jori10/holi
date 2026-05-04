const input1=document.getElementById("h1")
const input2=document.getElementById("h2")
const input3=document.getElementById("h3")
const input4=document.getElementById("h4")
const boton=document.getElementById("boton")
const div=document.getElementById("caja")

let arreglo=[]

boton.addEventListener("click", suma)

function suma () {
    let nombre = input1.value
    let raza = input2.value 
    let edad = input3.value 
    let dueño = input4.value 

    const perro= {
     nombre: nombre,
     raza: raza,
     edad: edad,
     dueño:dueño 


    }
   arreglo.push(perro)
   console.log(arreglo)

   div.innerHTML = div.innerHTML +
   `<div>
   <p>${perro.nombre}</p>
   <p>${perro.raza}</p>
   <p>${perro.edad}</p>
   <p>${perro.dueño}</p>
   <hr>
   </div>`

}


