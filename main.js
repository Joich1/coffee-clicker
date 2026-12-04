let cafes = 0;
let cafesporsegundo = 0;
let segundosOffline = 0;

let poderclique = 1;
let custoUpgradeClique = 1000;

const btnUpgradeClique = document.getElementById('btnupgradeclique');
const custoUpgradeClique2 = document.getElementById('cupgradeclique');

const poderclique2 = document.getElementById('poderclique');
const removercps = document.getElementById('removercps');

const contador = document.getElementById('contador');
const cps = document.getElementById('cps');
const btnCafe = document.getElementById('btncafe');

/* VAI SAIR DEPOIS ISSO AQUI HEIIIIINIININININIINININININI*/
const btnCafe2 = document.getElementById('btncafe2');
const btnReset = document.getElementById('btnprogresso');

const itensLoja = [
    {
        id: 'coador',
        cBase: 15,
        custo: 15,
        producao: 1,
        quantidade: 0,
        btn: document.getElementById('btncoador'),
        custo2: document.getElementById('ccoador'),
        qtd2: document.getElementById('qtdcoador')
    },
    {
        id: 'barista',
        cBase: 250,
        custo: 250,
        producao: 5,
        quantidade: 0,
        btn: document.getElementById('btnbarista'),
        custo2: document.getElementById('cbarista'),
        qtd2: document.getElementById('qtdbarista')
    },
    {
        id: 'expresso',
        cBase: 2500,
        custo: 2500,
        producao: 20,
        quantidade: 0,
        btn: document.getElementById('btnexpresso'),
        custo2: document.getElementById('cexpresso'),
        qtd2: document.getElementById('qtdexpresso')
    },
    {
        id: 'maquina de expresso',
        cBase: 10000,
        custo: 10000,
        producao: 50,
        quantidade: 0,
        btn: document.getElementById('btnmaquinaexpresso'),
        custo2: document.getElementById('cmaquinaexpresso'),
        qtd2: document.getElementById('qtdmaquinaexpresso')
    },
    {
        id: 'carrinho de café na rua',
        cBase: 150000,
        custo: 150000,
        producao: 260,
        quantidade: 0,
        btn: document.getElementById('btncarrinhocafe'),
        custo2: document.getElementById('ccarrinhocafe'),
        qtd2: document.getElementById('qtdcarrinhocafe')
    },
    {
        id: 'banco',
        cBase: 1500000,
        custo: 1500000,
        producao: 1500, // 1,5mil
        quantidade: 0,
        btn: document.getElementById('btnbanco'),
        custo2: document.getElementById('cbanco'),
        qtd2: document.getElementById('qtdbanco')
    },
    {
        id: 'cafeteria',
        cBase: 23000000,
        custo: 23000000,
        producao: 7500, // 7,5mil
        quantidade: 0,
        btn: document.getElementById('btncafeteria'),
        custo2: document.getElementById('ccafeteria'),
        qtd2: document.getElementById('qtdcafeteria')
    },
    {
        id: 'fazenda',
        cBase: 100000000,
        custo: 100000000,
        producao: 44000, // 44mil
        quantidade: 0,
        btn: document.getElementById('btnfazenda'),
        custo2: document.getElementById('cfazenda'),
        qtd2: document.getElementById('qtdfazenda')
    },
    {
        id: 'teste',
        cBase: 1200000000,
        custo: 1200000000,
        producao: 5555000000,
        quantidade: 0,
        btn: document.getElementById('btnteste'),
        custo2: document.getElementById('cteste'),
        qtd2: document.getElementById('qtdteste')
    },
    {
        id: 'Tacaliuras',
        cBase: 1e98,
        custo: 1e98,
        producao: 1e102,
        quantidade: 0,
        btn: document.getElementById('btnteste2'),
        custo2: document.getElementById('cteste2'),
        qtd2: document.getElementById('qtdteste2')
    }
];

function caulcularcps() {
    cafesporsegundo = itensLoja.reduce((total, item) => {
        return total + item.quantidade * item.producao;
    }, 0);
}

function formatarNumero(num) {
    if (num < 1000) return Math.floor(num).toString();
    if (num < 1e6) return (num / 1e3).toFixed(1).replace('.', ',') + 'K';
    if (num < 1e9) return (num / 1e6).toFixed(1).replace('.', ',') + 'M';
    if (num < 1e12) return (num / 1e9).toFixed(1).replace('.', ',') + 'B';
    if (num < 1e15) return (num / 1e12).toFixed(1).replace('.', ',') + 'T';
    if (num < 1e18) return (num / 1e15).toFixed(1).replace('.', ',') + 'Qa';
    if (num < 1e21) return (num / 1e18).toFixed(1).replace('.', ',') + 'Qi';
    if (num < 1e24) return (num / 1e21).toFixed(1).replace('.', ',') + 'Sx';
    if (num < 1e27) return (num / 1e24).toFixed(1).replace('.', ',') + 'Sp';
    if (num < 1e30) return (num / 1e27).toFixed(1).replace('.', ',') + 'Oc';
    if (num < 1e33) return (num / 1e30).toFixed(1).replace('.', ',') + 'No';
    if (num < 1e36) return (num / 1e33).toFixed(1).replace('.', ',') + 'Dc';
    if (num < 1e39) return (num / 1e36).toFixed(1).replace('.', ',') + 'Ud';
    if (num < 1e42) return (num / 1e39).toFixed(1).replace('.', ',') + 'Dd';
    if (num < 1e45) return (num / 1e42).toFixed(1).replace('.', ',') + 'Td';
    if (num < 1e48) return (num / 1e45).toFixed(1).replace('.', ',') + 'QaD';
    if (num < 1e51) return (num / 1e48).toFixed(1).replace('.', ',') + 'QiD';
    if (num < 1e54) return (num / 1e51).toFixed(1).replace('.', ',') + 'SxD';
    if (num < 1e57) return (num / 1e54).toFixed(1).replace('.', ',') + 'SpD';
    if (num < 1e60) return (num / 1e57).toFixed(1).replace('.', ',') + 'OcD';
    if (num < 1e63) return (num / 1e60).toFixed(1).replace('.', ',') + 'NoD';
    if (num < 1e66) return (num / 1e63).toFixed(1).replace('.', ',') + 'Vg';
    if (num < 1e69) return (num / 1e66).toFixed(1).replace('.', ',') + 'UVg';
    if (num < 1e72) return (num / 1e69).toFixed(1).replace('.', ',') + 'DVg';
    if (num < 1e75) return (num / 1e72).toFixed(1).replace('.', ',') + 'TVg';
    if (num < 1e78) return (num / 1e75).toFixed(1).replace('.', ',') + 'QaVg';
    if (num < 1e81) return (num / 1e78).toFixed(1).replace('.', ',') + 'QiVg';
    if (num < 1e84) return (num / 1e81).toFixed(1).replace('.', ',') + 'SxVg';
    if (num < 1e87) return (num / 1e84).toFixed(1).replace('.', ',') + 'SpVg';
    if (num < 1e90) return (num / 1e87).toFixed(1).replace('.', ',') + 'OcVg';
    if (num < 1e93) return (num / 1e90).toFixed(1).replace('.', ',') + 'NoVg';
    if (num < 1e96) return (num / 1e93).toFixed(1).replace('.', ',') + 'Tg';
    if (num < 1e99) return (num / 1e96).toFixed(1).replace('.', ',') + 'UTg';
    if (num < 1e102) return (num / 1e99).toFixed(1).replace('.', ',') + 'DTg';
    if (num < 1e105) return (num / 1e102).toFixed(1).replace('.', ',') + 'TTg';
    if (num < 1e108) return (num / 1e105).toFixed(1).replace('.', ',') + 'QaTg';
    if (num < 1e111) return (num / 1e108).toFixed(1).replace('.', ',') + 'QiTg';
    if (num < 1e114) return (num / 1e111).toFixed(1).replace('.', ',') + 'SxTg';
    if (num < 1e117) return (num / 1e114).toFixed(1).replace('.', ',') + 'SpTg';
    if (num < 1e120) return (num / 1e117).toFixed(1).replace('.', ',') + 'OcTg';
    if (num < 1e123) return (num / 1e120).toFixed(1).replace('.', ',') + 'NoTg';
    if (num < 1e126) return (num / 1e123).toFixed(1).replace('.', ',') + 'Qd';
    if (num < 1e129) return (num / 1e126).toFixed(1).replace('.', ',') + 'UQd';
    if (num < 1e132) return (num / 1e129).toFixed(1).replace('.', ',') + 'DQd';
    if (num < 1e135) return (num / 1e132).toFixed(1).replace('.', ',') + 'TQd';
    if (num < 1e138) return (num / 1e135).toFixed(1).replace('.', ',') + 'QaQd';
    if (num < 1e141) return (num / 1e138).toFixed(1).replace('.', ',') + 'QiQd';
    if (num < 1e144) return (num / 1e141).toFixed(1).replace('.', ',') + 'SxQd';
    if (num < 1e147) return (num / 1e144).toFixed(1).replace('.', ',') + 'SpQd';
    if (num < 1e150) return (num / 1e147).toFixed(1).replace('.', ',') + 'OcQd';
    if (num < 1e153) return (num / 1e150).toFixed(1).replace('.', ',') + 'NoQd';
    if (num < 1e156) return (num / 1e153).toFixed(1).replace('.', ',') + 'Qq';
    if (num < 1e159) return (num / 1e156).toFixed(1).replace('.', ',') + 'UQq';
    if (num < 1e162) return (num / 1e159).toFixed(1).replace('.', ',') + 'DQq';
    if (num < 1e165) return (num / 1e162).toFixed(1).replace('.', ',') + 'TQq';
    if (num < 1e168) return (num / 1e165).toFixed(1).replace('.', ',') + 'QaQq';
    if (num < 1e171) return (num / 1e168).toFixed(1).replace('.', ',') + 'QiQq';
    if (num < 1e174) return (num / 1e171).toFixed(1).replace('.', ',') + 'SxQq';
    if (num < 1e177) return (num / 1e174).toFixed(1).replace('.', ',') + 'SpQq';
    if (num < 1e180) return (num / 1e177).toFixed(1).replace('.', ',') + 'OcQq';
    if (num < 1e183) return (num / 1e180).toFixed(1).replace('.', ',') + 'NoQq';
    return (num / 1e183).toFixed(1).replace('.', ',') + 'SxG';
}   
function attcafe() {
    contador.textContent = formatarNumero(cafes);
    cps.textContent = formatarNumero(cafesporsegundo);
    poderclique2.textContent = formatarNumero(poderclique);
    document.title = `${formatarNumero(cafes)} Cafés - Coffee clicker`;

    custoUpgradeClique2.textContent = formatarNumero(custoUpgradeClique);
    btnUpgradeClique.hidden = !(cafes >= custoUpgradeClique);

    itensLoja.forEach((item) => {
        item.custo2.textContent = formatarNumero(item.custo);
        item.qtd2.textContent = item.quantidade;
    });
}

function comprarItem(item) {
    if (cafes >= item.custo) {
        cafes -= item.custo;
        item.quantidade += 1;
        item.custo = Math.ceil(item.custo * 1.15);
        caulcularcps();
        attcafe();
        salvarjogo();
    }
}

function comprarUpgradeClique() {
    if (cafes >= custoUpgradeClique) {
        cafes -= custoUpgradeClique;
        poderclique = Math.ceil(poderclique * 1.50);
        custoUpgradeClique = Math.ceil(custoUpgradeClique * 1.50);
        attcafe();
        salvarjogo();
    }
}

btnUpgradeClique.addEventListener('click', comprarUpgradeClique);

itensLoja.forEach((item) => {
    item.btn.addEventListener('click', () => comprarItem(item));
});

btnCafe.addEventListener('click', () => {
    cafes += poderclique;
    attcafe();
});

/* teste isso, vcai tirar depois*/
btnCafe2.addEventListener('click', () => {
    cafes += Math.ceil(1000000000000 * poderclique);
    attcafe();
});

removercps.addEventListener('click', () => {
    cafes = 0;
    attcafe();
});

function salvarjogo() {
    const estado = {
        cafes: cafes,
        poderclique: poderclique,
        custoUpgradeClique: custoUpgradeClique,
        ultimoSave: Date.now(),
        itens: itensLoja.map((item) => ({
            id: item.id,
            quantidade: item.quantidade,
            custo: item.custo
        }))
    };

    localStorage.setItem('coffeeClickerSave', JSON.stringify(estado));
}

function carregarJogo() {
    const saveBruto = localStorage.getItem('coffeeClickerSave');
    if (!saveBruto) return;

    try {
        const estado = JSON.parse(saveBruto);

        if (typeof estado.cafes === 'number') {
            cafes = estado.cafes;
        }

        if (typeof estado.poderclique === 'number') {
            poderclique = estado.poderclique;
        }

        if (typeof estado.custoUpgradeClique === 'number') {
            custoUpgradeClique = estado.custoUpgradeClique;
        }

        if (typeof estado.ultimoSave === 'number') {
            const diferencaMS = Date.now() - estado.ultimoSave;
            if (diferencaMS > 0) {
                segundosOffline = Math.floor(diferencaMS / 1000);
            }
        }

        if (Array.isArray(estado.itens)) {
            estado.itens.forEach((itemSalvo) => {
                const itemAtual = itensLoja.find((i) => i.id === itemSalvo.id);
                if (itemAtual) {
                    if (typeof itemSalvo.quantidade === 'number') {
                        itemAtual.quantidade = itemSalvo.quantidade;
                    }
                    if (typeof itemSalvo.custo === 'number') {
                        itemAtual.custo = itemSalvo.custo;
                    }
                }
            });
        }
    } catch (error) {
        console.error('Erro ao carregar o save:', error);
    }
}

/* teste isso, vcai tirar depois*/
function resetarJogo() {
    localStorage.removeItem('coffeeClickerSave');
    cafes = 0;
    cafesporsegundo = 0;
    segundosOffline = 0;
    poderclique = 1;
    custoUpgradeClique = 1000;

    itensLoja.forEach((item) => {
        item.quantidade = 0;
        item.custo = item.cBase;
    });

    attcafe();
}

btnReset.addEventListener('click', resetarJogo);

carregarJogo();
caulcularcps();

if (segundosOffline > 0 && cafesporsegundo > 0) {
    const ganhoOffline = segundosOffline * cafesporsegundo;
    cafes += ganhoOffline;
}

attcafe();

setInterval(() => {
    salvarjogo();
}, 5000);

setInterval(() => {
    cafes += cafesporsegundo;
    attcafe();
}, 1000);
