let a = 0
basic.forever(function () {
    basic.showNumber(input.temperature())
    basic.showLeds(`
        # . # # .
        . # . . .
        . # . . .
        . # . . .
        . . # # .
        `)
    a = input.temperature()
    if (a <= 30) {
        pins.digitalWritePin(DigitalPin.P0, 1)
        pins.digitalWritePin(DigitalPin.P1, 0)
    } else {
        pins.digitalWritePin(DigitalPin.P1, 0)
        pins.digitalWritePin(DigitalPin.P0, 1)
    }
})
