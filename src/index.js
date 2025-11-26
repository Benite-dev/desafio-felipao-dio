const jogadores = [
    {nome: "CozyPixel", xp: 850 },
    {nome: "AstroPeach", xp: 1367},
    {nome: "MatrixHero", xp: 3952},
    {nome: "LunarVex", xp: 6630},
    {nome: "PixelWizard", xp: 7550},
    {nome: "NightSigma", xp: 8790},
    {nome: "VenomStrike", xp: 9475},
    {nome: "ShadowKiller", xp: 10900}
];


jogadores.sort((a, b) => { 
    if (a.xp > b.xp) return -1;
    if (b.xp < a.xp) return 1;
    return 0;
});

for (let i = 0; i < jogadores.length; i++) {
    if (i === 0) {
         jogadores [i].medalha = "radiante";}
         else if (i === 1) {
         jogadores [i].medalha = "imortal";}
         else if (i === 2) {
         jogadores [i].medalha = "ascendente";}
         else if (i === 3) {
         jogadores [i].medalha = "platina";}
        else if (i === 4) {
         jogadores [i].medalha = "ouro";}
         else if (i=== 5) {
         jogadores [i].medalha = "prata";}
         else if (i === 6) {
         jogadores [i].medalha = "bronze";}
         else if (i === 7) {
         jogadores [i]. medalha = "ferro";}
    }

    console.log ("ranking final");
    jogadores.forEach((jogador, posicao) => {
  console.log(
    `${posicao + 1}º lugar - ${jogador.nome} (${jogador.xp} pts) - ${jogador.medalha}`
  );
});

const campeao = jogadores[0];

console.log(
  `O Herói de nome **${campeao.nome}** está no nível de **${campeao.medalha}**`
);