let numero = 0

const boton = document.querySelector('.Click')
const h1 = document.querySelector('h1')
const restablecer = document.querySelector('.Restablecer')
const body = document.querySelector('body')

boton.addEventListener('click', () => {
    numero++
    h1.textContent = "Tienes " + numero + " clics"
    body.style.backgroundColor = 'cyan'
    restablecer.style.display = 'block'
})

restablecer.addEventListener('click', () => {
    numero = 0
    h1.textContent = "Se ha restablecido el contador. Tienes " + numero + " clics"
    body.style.backgroundColor = 'white'
    restablecer.style.display = 'none'
    confetti({
        origin: {y:1},
        particleCount: 500,
        spread: 70,
    });
})

h1.addEventListener('click', () => {
    h1.textContent = "Has descubierto un secreto!! :0"  
})

boton.addEventListener('mouseover', () => {
    boton.style.backgroundColor = '#2a91ff'
})

boton.addEventListener('mouseout', () => {
    boton.style.backgroundColor = '#007BFF'
})

restablecer.addEventListener('mouseover', () => {
    restablecer.style.backgroundColor = '#f94a4a'   
})

restablecer.addEventListener('mouseout', () => {
    restablecer.style.backgroundColor = '#FF0000'
})