input.onButtonPressed(Button.A, function () {
    if (input.temperature() < 25) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
basic.forever(function () {
    basic.pause(5000)
    basic.showNumber(input.temperature())
})
