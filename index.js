function convertToCelsius(farenheit) {
    return (farenheit - 32) * (5/9) 
}

function describeTemperature(farenheit){
    const celsius = convertToCelsius(farenheit)

    let description;


    if (celsius < 0){
        description = "Very Cold"
    } else if (celsius < 20){
        description = "Cold"
    } else if (celsius < 30){
        description = "Warm"
    } else if (celsius < 40){
        description = "Hot"
    } else if (celsius >=40){
        description = "Very Hot"
    }

  

    return `${farenheit} degrees farenheit converts to ${celsius} degrees celsius. That will feel ${description}!`


}

const farenheit = prompt("Enter a temperature in degrees farenheit:")
const description = describeTemperature(farenheit)
alert(description)
