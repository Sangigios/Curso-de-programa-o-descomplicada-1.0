/*let nome = "Otavio";
let idade = 67;


function cumprimentar(parametro1, parametro2) {

    if (parametro2 >= 18) {
            alert("Olá, " + nome + " você tem " + idade + " anos.");
            alert("Bem vindo ao nosso site, Clique OK");

        } else {
            alert("Você é menor  de idade.")
            alert("Entrada proibida")
        }
}
cumprimentar(nome,idade);*/
// Tudo acima foi só treino

const h1 = document.querySelector("#titulo");
const p = document.querySelector("#texto");
const img = document.querySelector("#imagem");
const button = document.querySelector("#btn");
const btnTrocar = document.querySelector("#btn-trocar");

const tituloCocaCola = "Refresque-se com Coca cola!";
const textoCocaCola = "Descubra o sabor icônico da bebida que conquistou o mundo.";
const imagemCocaCola = "imagens/coca_cola.jpg";
const textoBtnCocaCola = "Quero uma coca";

const tituloPepsi = "Sinta o pode da Pepsi!";
const textoPepsi = "Moderna, ousada e com um sabor que não passa despercebido.";
const imagemPepsi = "imagens/pepsi.jpg";
const textoBtnPepsi = "Quero uma Pepsi";

btnTrocar.addEventListener("click", () => {

if (h1.textContent.includes(tituloCocaCola)) {

    h1.textContent = tituloPepsi
    h1.textContent = tituloPepsi
    h1.style.color = "#15FAA0"
    p.textContent = textoPepsi
    img.src = imagemPepsi
    button.textContent = textoBtnPepsi
    button.style.backgroundColor = "#15FAA0";
    
}else{
    h1.textContent = tituloCocaCola
    h1.textContent = tituloCocaCola
    h1.style.color = "#e41B17"
    p.textContent = textoCocaCola
    img.src = imagemCocaCola
    button.textContent = textoBtnCocaCola
    button.style.backgroundColor = "#e41B17";    
    }
    
});