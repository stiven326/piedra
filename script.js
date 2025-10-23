alert("vamos a jugar piedra papel o tijera 🪨📄✂️")
let jugador = prompt("¿cual elijes? 🪨, 📄 o ✂️")
let jugador2 = prompt("¿cual elijes? 🪨, 📄 o ✂️")

if (jugador === "🪨" || jugador === "📄" || jugador === "✂️") {

    if (jugador2 === "🪨" || jugador2 === "📄" || jugador2 === "✂️") {
        
        if (jugador === "🪨" && jugador2 === "✂️") {
            alert("Gana el jugador 1 ")
        } else if (jugador === "📄" && jugador2 === "🪨") {
            alert("Gana el jugador 1 ")
        } else if (jugador === "✂️" && jugador2 === "📄") {
            alert("Gana el jugador 1 ")
        } else if (jugador === jugador2) {
            alert("Empate ")
        } else {
            alert("Gana el jugador 2 ")
        }

} else {
    alert("Escogiste una opción inválida 👨‍🦽")
}
}