function _limparCNAE(cnae){
    //     / ... /	Indica uma expressão regular
    // \D	Qualquer caractere que não seja um dígito
    // g	Procura todas as ocorrências, não apenas a primeira

    return cnae.replace(/\D/g,'');
}

function _limparTexto(texto){
    return texto.split("\n")    // Quebra o texto em linhas
        .map(l=>l.trim())       // Remove espaços em branco do início e do fim de cada linha
        .filter(l=>l.length);   // Remove linhas vazias

}

function _procurarCNAE(linha){
    // procura os formatos de Cnae possiveis

    let match=linha.match(/\d{2}\.\d{2}-\d-\d{2}/); //45.11-1-01
    let match2=linha.match(/\d{4}\-\d\/\d{2}/);     //4511-1/01
    let match3=linha.match(/\d{4}\-\d{3}/);         //4511-101
    
    return match || match2 || match3;
}

function _DoTableService(listaService){

    listaOrdenada = listaService.sort()
    console.log(listaOrdenada);

    let tableServico = `
    <table>
        <tr>
            <th>Código de Serviço do Município</th>
        </tr>
    `;

    listaService.forEach(itemLista =>{

        if(!servicos[itemLista]){
            return;
        }

        tableServico+=`
                <tr>
                    <td>${itemLista} - ${servicos[itemLista].Descricao}</td>
                </tr>`;

    })

    tableServico+="</table>";

    return tableServico;

}


function _doTableCnae(linhas){

    let tableCnae=`
    <table>
        <tr>
            <th>CNAE</th>
            <th>Descrição</th>
            <th>Serviço</th>
            <th>Status</th>
        </tr>
    `;

    const listaCodigosEncontrados = []

    linhas.forEach(linha=>{

        const match= _procurarCNAE(linha);

        if(!match)
            return;

        const cnaeOriginal=match[0];
        const chave=_limparCNAE(cnaeOriginal);

        const registro=cnaeIndex[chave];
    
        if(registro){

            tableCnae+=`
            <tr>
                <td>${cnaeOriginal}</td>
                <td>${registro.Descricao}</td>
                <td>${registro.Item}</td>
                <td><img src="Icon/Check.svg"></td>
            </tr>`;

            // add codigo encontrado na lista
            if (!(listaCodigosEncontrados.indexOf(registro.Item) +1)){
                listaCodigosEncontrados.push(registro.Item);
            }

        }
        else{

            tableCnae+=`
            <tr>
                <td>${cnaeOriginal}</td>
                <td>-</td>
                <td>-</td>
                <td><img src="Icon/Close.svg"></td>
            </tr>`;
        }

    });
    tableCnae+="</table>";

    // Tabelas de servicos
    tableServico = _DoTableService(listaCodigosEncontrados);


    let html =`
        <div class="container"> ${tableServico} </div>
        <br>
        <br>
        <div class="container"> ${tableCnae} </div>
    `;
    
    return  html;
}


function _DoTableServiceCnae(ServiceCode){

    // limita o formado 00.00
    if (ServiceCode.length != "5" || ServiceCode.indexOf(".") != "2"){
        return "<div class='container'> Não encontrado <div> ";
    }

    console.log('depois do if ' + ServiceCode)

    let servico = _DoTableService([ServiceCode])


    console.log(servico)

    if(!servico){
        return "<div class='container'> Não encontrado <div> ";;
    }


    let tableCnae = `
    <table>
        <tr>
            <th>Código Cnae para o Serviço ${ServiceCode}</th>
        </tr>
    `;

    if (!servicoCnae[ServiceCode]){
        return "<div class='container'> Não encontrado <div> ";
    }

    servicoCnae[ServiceCode].forEach(itemLista =>{

        tableCnae+=`
                <tr>
                    <td>${itemLista.CNAE} - ${itemLista.Descricao}</td>
                </tr>`;

    })

    tableCnae+="</table>";

    let html =`
        <div class="container"> ${servico} </div>
        <br>
        <br>
        <div class="container"> ${tableCnae} </div>
    `;

    return html;

}

// -------------------Function Main--------------------------
function teste(){
    console.log("Teste de função");
}

function consultar(){
    const texto=document.getElementById("entrada").value;

    const linhas=_limparTexto(texto);

    const html=_doTableCnae(linhas);


    // document.getElementById("resultado").className="container";
    document.getElementById("resultado").innerHTML=html;

}


consultarCNAE

function consultarCNAE(){
    // alert("Teste");
    
    const texto=document.getElementById("entrada-input").value;
    const item=_limparTexto(texto);
    const html=_DoTableServiceCnae(item[0]);

    if (!html){
        html = "Não encontrado!"
    }
    document.getElementById("resultado").innerHTML=html;

}