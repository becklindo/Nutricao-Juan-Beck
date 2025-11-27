var tituloPagina = document.getElementById('titulo-pagina');
tituloPagina.textContent = "juan nutrição";

var pacientes = document.querySelectorAll(".paciente");
console.log(pacientes);

for(var contador = 0; contador <= 4; contador++) {

 var tdPeso = pacientes[contador].querySelector(".info-peso ");
  var peso = tdPeso.textContent;
  console.log(peso);

  var tdAltura = pacientes[contador].querySelector(".info-altura");
  var altura = tdAltura.textContent;

  var tdGorduraCorporal = pacientes[contador].querySelector(".info-gordura");
  var gordura = tdGorduraCorporal.textContent

  var tdImc = pacientes[contador].querySelector(".info-imc");
  var imc = tdImc.textContent

  var pesoEhValido = true;
  var alturaEhValida = true;

  if (peso < 0){
    tdPeso.textContent = "peso inválido";
  }

  if (altura < 0){
    tdAltura.textContent = "altura inválida"
  }
}

function calculaImc(peso, altura) {

  imc = peso / (altura * altura);

  return imc.toFixed(2);

}

//var nome = document.getElementById('nome');

//nome.textContent= "ippo";

//var celulaAltura = document.getElementById('altura');
//var altura = celulaAltura.textContent;

//if(altura < 0 ) {
 //celulaAltura.textContent = "altura inválida"
//}

//var celulaPeso = document.getElementById('peso');
//var peso =  celulaPeso.textContent;

//if(peso < 0 ) {
 //celulaPeso.textContent = "peso inválido";
//}

 //var celulaGorduracorporal = document.getElementById('gorduraCorporal');
 //var gorduraCorporal= celulaGorduracorporal.textcontent;

  //if(gorduraCorporal < 0 ) {
 //celulaGorduracorporal.textContent = "gorduraCorporal inválida";

//}