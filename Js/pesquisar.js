import Tabela from "./tabela.js";

class Pesquisar{

    static #getText(){
        return document.getElementById("entrada").value;
    }

    static #getInput(){
        return document.getElementById("entrada-input").value;
    }
    
    static consultaCodigoServico(){
        const text = this.#getText();
        const table = new Tabela(text);

        let cnae = table.constructorTableCnae();

        let service = table.constructorTableService();

        let html = `<div class="container"> ${service} </div>
                    <br>
                    <br>
                    <div class="container"> ${cnae} </div>`
        
        document.getElementById("resultado").innerHTML=html;

    }
    
    static consultaCodigoCnae(){
        const text = this.#getInput();
        const table = new Tabela(text);

        let cnae = table.constructorTableServiceCnae();
        let service = table.constructorTableService();

        let html = `<div class="container"> ${service} </div>
                    <br>
                    <br>
                    <div class="container"> ${cnae} </div>
                `
        document.getElementById("resultado").innerHTML=html;
    }

}

try {
    document.getElementById("consultar-button")
        .addEventListener("click", () => Pesquisar.consultaCodigoServico());
} catch (error) {};
    
try {
    document.getElementById("consultar-button-cnae")
        .addEventListener("click", () => Pesquisar.consultaCodigoCnae());
} catch (error) {};

try {
    document.getElementById("entrada-input")
        .addEventListener("keydown", function(e){
                if (e.key === 'Enter') {
                    e.preventDefault(); // Evita comportamento padrão se necessário
                    Pesquisar.consultaCodigoCnae();         // Submete o formulário -->
                }
            });
    
} catch (error) {};

export default Pesquisar;
