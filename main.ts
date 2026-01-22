input.onButtonPressed(Button.A, function () {
    if (grove.readTemperatureHumidity(dht11, false)) {
        Temp = grove.getTemperatureCelsius(dht11)
        Hum = grove.getHumidity(dht11)
        I2C_LCD1602.ShowString("Temp:" + Temp, 0, 0)
        I2C_LCD1602.ShowString("Hum:" + Hum, 0, 1)
        basic.pause(2000)
        I2C_LCD1602.clear()
    }
})
let Hum = 0
let Temp = 0
let dht11: grove.sensors.DHT11Helper = null
I2C_LCD1602.LcdInit(0)
pins.servoWritePin(AnalogPin.P9, 0)
dht11 = grove.connectToDHT11(DigitalPin.P2, false)
let Humo = pins.map(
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
