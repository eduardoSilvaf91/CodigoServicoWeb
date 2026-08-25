import cnae from "./db/cnae.js";
import servico from "./db/servicos.js";
import servicoCnae from "./db/servicosCnae.js";


class DB{

    static #CNAE = cnae;
    static #SERVICO = servico;
    static #SERVICO_CNAE = servicoCnae;


    static getCnae(cnae){
        return this.#CNAE[cnae];
    }
    static getServico(servico){
        return this.#SERVICO[servico];
    }
    static getServicoCnae(servico){
        return this.#SERVICO_CNAE[servico];
    }

}

export default DB;