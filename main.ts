function Iniciar () {
    I2C_LCD1602.LcdInit(0)
    pins.servoWritePin(AnalogPin.P9, 0)
    RGB = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)
    dht11 = grove.connectToDHT11(DigitalPin.P2, false)
    Humo = pins.map(
    0,
    0,
    1023,
    0,
    10
    )
    if (Humo > 5) {
        pins.servoWritePin(AnalogPin.P9, 90)
        basic.pause(2000)
        pins.servoWritePin(AnalogPin.P9, 0)
    }
    if (pins.digitalReadPin(DigitalPin.P15) == 1) {
        pins.servoWritePin(AnalogPin.P8, 90)
        basic.pause(2000)
        pins.servoWritePin(AnalogPin.P8, 0)
    }
}
function Temperatura () {
    if (grove.readTemperatureHumidity(dht11, false)) {
        Temp = grove.getTemperatureCelsius(dht11)
        Hum = grove.getHumidity(dht11)
        I2C_LCD1602.ShowString("Temp:" + Temp, 0, 0)
        I2C_LCD1602.ShowString("Hum:" + Hum, 0, 1)
        basic.pause(2000)
        I2C_LCD1602.clear()
    }
}
function Encender_RGB () {
    RGB.showColor(neopixel.colors(NeoPixelColors.White))
}
input.onButtonPressed(Button.A, function () {
    Encender_RGB()
    Temperatura()
})
input.onButtonPressed(Button.B, function () {
    Apagar_RGB()
})
function Apagar_RGB () {
    RGB.showColor(neopixel.colors(NeoPixelColors.Black))
}
let Hum = 0
let Temp = 0
let Humo = 0
let dht11: grove.sensors.DHT11Helper = null
let RGB: neopixel.Strip = null
Iniciar()
