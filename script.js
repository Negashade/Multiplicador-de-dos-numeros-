function multiplicar() {
  let num1 = document.getElementById("num1").value;
  let num2 = document.getElementById("num2").value;

  num1 = parseFloat(num1);
  num2 = parseFloat(num2);

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("resultado").innerText = "Por favor ingresa números válidos.";
  } else {
    let resultado = num1 * num2;
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
  }
}
