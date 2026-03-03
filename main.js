const config = {
  type: Phaser.AUTO,
  width: 360,
  height: 640,
  parent: "game",
  backgroundColor: "#1c7d9b",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: {
    create: crear
  }
};

const game = new Phaser.Game(config)

let boton;
let contador = 0;
let textoContador;
let textoEstado;

let colores = [
  0x04ADE2,
  0x04A1BF,
  0x2ADED4,
  0x0485A2,
  0x1A63BB
]

let indiceColor = 0
let juegoTerminado = false;

function crear() {
  boton = this.add.star(180, 300, 5, 50, 100, colores[indiceColor]); 

  boton.setInteractive()

  this.add.text(150, 140, "Haz clic", {
    fontSize: "20px",
    color: "#ffffff"
  })

  textoContador = this.add.text(90, 30, "Clics: 0", {
    fontSize: "36px",
    color: "#ffffff"
  })

  textoEstado = this.add.text(90, 390, "", {
    fontSize: "36px",
    color: "#ff00ea"
  })

  boton.on("pointerdown", cambiarColor, this)
}

function cambiarColor() {
  if (juegoTerminado) return

  this.tweens.add({
    targets: boton,
    scaleX: 1.2,
    scaleY: 1.2,
    duration: 100,
    yoyo: true
  })

  contador++
  textoContador.setText("Clics: " + contador)

  indiceColor++

  if (indiceColor >= colores.length) {
    textoEstado.setText("¡Ganaste!")
    boton.disableInteractive()
    juegoTerminado = true
  } else {
    boton.fillColor = colores[indiceColor]
  }
}