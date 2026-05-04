const input1=document.getElementById("h1")
const input2=document.getElementById("h2")
const input3=document.getElementById("h3")
const input4=document.getElementById("h4")

const boton=document.getElementById("boton")
const div=document.getElementById("caja1")

let arreglo=[]

boton.addEventListener("click", suma)

function suma(){


    let nombre = input1.value
    let edad = input2.value
    let curso = input3.value
    let maestro = input4.value 
    
    const objeto ={
        nombre: nombre,
        edad:edad, 
        curso:curso,
        maestro: maestro

    }
   arreglo.push(objeto)
   console.log(arreglo)

   div.innerHTML = div.innerHTML +
   `<div>
   <p>${objeto.nombre}</p>
   <p>${objeto.edad}</p>
   <p>${objeto.curso}</p>
   <p>${objeto.maestro}</p>
   <hr>
   </div>`
}
