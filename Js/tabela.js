import DB from "./db.js";
import ClearText from "./clearText.js";
import Status from "./status.js";
import TypeTable from "./typeTable.js";

class Tabela{

    #input;
    #listService;

    constructor(text){
        this.#input = ClearText.clearText(text);
        this.#listService = [];
    }
    
    #headerTable(typeTable){
        switch (typeTable) {
            case TypeTable.SERVICE:
                return `<table>
                            <tr>
                                <th>Código de Serviço do Município</th>
                            </tr>`;
                
            case TypeTable.CNAE:
                return `<table>
                            <tr>
                                <th>CNAE</th>
                                <th>Descrição</th>
                                <th>Serviço</th>
                                <th>Status</th>
                            </tr>`;
                                
            case TypeTable.SERVICE_CNAE:
                return `<table>
                            <tr>
                                <th>Código Cnae para o Serviço ${this.#listService[0]}</th>
                            </tr>`;
            
        }
    }
    // ---------------------------TABELA-SERVICO---------------------------------------
    #tableService(listService){
        let table = '';
        if (!listService.length){
            return `<tr><td>${Status.SERVICE_NOT_FOUND}</td></tr>`;
        }

        listService.forEach(itemLista =>{

            if(!DB.getServico(itemLista)){
                return;
            }

            table+=`
                    <tr>
                        <td>${itemLista} - ${DB.getServico(itemLista).Descricao}</td>
                    </tr>`;

        })

        if (!table){
            return`<tr><td>${Status.SERVICE_NOT_FOUND}</td></tr>`;
        }

        return table;
    }

    constructorTableService(){
        
        let listOrder = this.#listService.sort() // ordena a lista
        let tableService = this.#headerTable(TypeTable.SERVICE);
        
        tableService += this.#tableService(listOrder);
        
        tableService+="</table>";

        return tableService;

    }

    // ------------------------TABELA-CNAE---------------------------------------
    #addCodeServiceByList(item){
        // add codigo encontrado na lista
        if (!(this.#listService.indexOf(item) +1)){
            this.#listService.push(item);
        } 
    }


    #addtableCnae(cnae,cnaeDb){
        if(cnaeDb){
            // add codigo encontrado na lista
            this.#addCodeServiceByList(cnaeDb.Item);

            return`
                <tr>
                    <td>${cnae}</td>
                    <td>${cnaeDb.Descricao}</td>
                    <td>${cnaeDb.Item}</td>
                    <td><img src="Icon/Check.svg"></td>
                </tr>`;        
        }
        
        return `
            <tr>
                <td>${cnae}</td>
                <td>-</td>
                <td>-</td>
                <td><img src="Icon/Close.svg"></td>
            </tr>`;

    }


    #searchCnae(){
        let table = '';

        if (!this.#input.length){
            return `<tr><td>${Status.CNAE_NOT_FOUND}</td></tr>`;
        }

        this.#input.forEach(linha=>{

            const match= ClearText.scanCNAE(linha);

            if(!match){
                return;
            };

            const cnaeOriginal=match[0];
            const chave=ClearText.clearCNAE(cnaeOriginal);
            const search=DB.getCnae(chave);

            table += this.#addtableCnae(cnaeOriginal,search);

        });

        if (!table){
            return `<tr><td>${Status.CNAE_NOT_FOUND}</td></tr>`;
        }
            
        return table;
    }

    constructorTableCnae(){

        let tableCnae = this.#headerTable(TypeTable.CNAE);

        tableCnae += this.#searchCnae();

        tableCnae += "</table>";

        return  tableCnae;
    }
    
    // ------------------------TABELA-SERVICO-CNAE---------------------------------------
    
    constructorTableServiceCnae(){
        const serviceCode = this.#input[0];
        this.#listService = [];

        if(!serviceCode){
            return `<div> ${Status.CNAE_NOT_FOUND} </div> `;
        }
        
        // limita o formado 00.00
        if (serviceCode.length != "5" || serviceCode.indexOf(".") != "2"){
            return `<div> ${Status.CNAE_NOT_FOUND} </div> `;
        }

        this.#listService.push(serviceCode);

        let table = this.#headerTable(TypeTable.SERVICE_CNAE);

        if (!DB.getServicoCnae(serviceCode)){
            return `<div> ${Status.CNAE_NOT_FOUND} </div>`;
        }

        DB.getServicoCnae(serviceCode).forEach(itemLista =>{

        table+=`
                <tr>
                    <td>${itemLista.CNAE} - ${itemLista.Descricao}</td>
                </tr>`;

        })

        table+="</table>";

        return table

    }
}

export default Tabela;