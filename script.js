document.getElementById("btnConvertir").addEventListener("click", function() {

    let valor = document.getElementById("temp").value.trim();

    if (valor === "" || isNaN(valor)) {
        alert("Error: Debes ingresar un número válido.");
        return;
    }

    let celsius = Number(valor);

    let kelvin = celsius + 273.15;
    let fahrenheit = (celsius * 9/5) + 32;

    document.getElementById("kelvin").textContent = "Grados Kelvin: " + kelvin.toFixed(2);
    document.getElementById("fahrenheit").textContent = "Grados Fahrenheit: " + fahrenheit.toFixed(2);

    alert("Conversión exitosa. Revisa los resultados en pantalla.");
});