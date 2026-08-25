
class ClearText{

    static clearText(text){
        return text.split("\n")    // Quebra o texto em linhas
            .map(l=>l.trim())       // Remove espaços em branco do início e do fim de cada linha
            .filter(l=>l.length);   // Remove linhas vazias

    }

    static clearCNAE(cnae){
        //     / ... /	Indica uma expressão regular
        // \D	Qualquer caractere que não seja um dígito
        // g	Procura todas as ocorrências, não apenas a primeira

        return cnae.replace(/\D/g,'');
    }

    static scanCNAE(line){
        // procura os formatos de Cnae possiveis

        let match=line.match(/\d{2}\.\d{2}-\d-\d{2}/); //45.11-1-01
        let match2=line.match(/\d{4}\-\d\/\d{2}/);     //4511-1/01
        let match3=line.match(/\d{4}\-\d{3}/);         //4511-101
        
        return match || match2 || match3;
    }

}

export default ClearText;