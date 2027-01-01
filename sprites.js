const renkaPlayableCanvas = document.createElement("canvas");
(function() {
    const rCtx = renkaPlayableCanvas.getContext("2d");
    const p = {
        '.': null,
        'k': '#000000',
        'h': '#1c1c28',
        'r': '#ef3b2d',
        'd': '#a81c14',
        's': '#ffe0bd',
        'w': '#ffffff',
        'a': '#d0d7de',
        'p': '#8e24aa'
    };

    const sprite = [
        "............kk..................",
        "...........krrk.................",
        "..........krrrrk................",
        ".........krrrrdrkkk.............",
        "........krrrrddrkhhk............",
        "........krrrddrkhhhhk...........",
        ".........krrdrkhhhhhhk..........",
        "..........krrkhhhhhhhk..........",
        ".........krrkhhhhhhhhk..........",
        ".........krkhhhhhhhhhk..........",
        ".........kkkhhhhhhhhhk..........",
        "...........khhkhhhkhhk..........",
        "...........khhkhhhkhhk..........",
        "...........khhkhhhkhhk..........",
        "...........khhkhhhkhhk..........",
        "...........khkkhhhkkhk..........",
        "............kwwkhkwwk...........",
        "............kwwwkwwwk...........",
        "............kwwwwwwwk...........",
        "............kspppppsk...........",
        "............kkpppppkk...........",
        ".............kpppppk............",
        ".............kppkppk............",
        ".............kppkppk............",
        ".............kppkppk............",
        ".............kkkkkkk............",
        ".............khhkhhk............",
        ".............kkkkkkk............"
    ];
    renkaPlayableCanvas.width = Math.max(...sprite.map(row => row.length));
    renkaPlayableCanvas.height = sprite.length;
    sprite.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (p[ch]) {
                rCtx.fillStyle = p[ch];
                rCtx.fillRect(x, y, 1, 1);
            }
        });
    });
})();

const celeshiraCanvas = document.createElement("canvas");
(function() {
    const cCtx = celeshiraCanvas.getContext("2d");
    const p = {
        '.': null,
        'k': '#000000',
        'b': '#1688f0',
        'e': '#1f94ff',
        's': '#ffe0bd',
        'w': '#ffffff',
        'g': '#7c7c7c',
        'h': '#1c1c28'
    };

    const sprite = [
        "............kkkkkkkk............",
        "..kkk.......kbbbbbbk.......kkk..",
        ".kwwwk.....kbbbssbbbk.....kwwwk.",
        "kwwwwwk....kbbssssbbk....kwwwwwk",
        "kwwwwwk....kbeesseebk....kwwwwwk",
        "kwwwwwk....kbeesseebk....kwwwwwk",
        ".kwwwk.....kbssssssbk.....kwwwk.",
        "..kwk......kbbssssbbk......kwk..",
        "..kwk......kbbbssbbbk......kwk..",
        "..kwk......kwwwwwwwwk......kwk..",
        "...k......kwbwwwwwwwk.......k...",
        ".......kkkskbwwwwwwsk...........",
        ".......kgskkbbwwwwbsk...........",
        ".......ksk.kbbwwwwbsk...........",
        ".......kgk.kbbwwwwbsk...........",
        ".....kkkkkkkkwwwwwwsk...........",
        ".....kgggggkwwwwwwwwk............",
        ".....kkkkkkkkkkkkkkk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.ksskkssk............",
        "......kgkgk.kkkkkkkk............",
        ".......kkk..khhkkhhk............",
        "........k...kkkkkkkk............"
    ];
    celeshiraCanvas.width = Math.max(...sprite.map(row => row.length));
    celeshiraCanvas.height = sprite.length;
    sprite.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (p[ch]) {
                cCtx.fillStyle = p[ch];
                cCtx.fillRect(x, y, 1, 1);
            }
        });
    });
})();

const merivellePlayableCanvas = document.createElement("canvas");
(function() {
    const mCtx = merivellePlayableCanvas.getContext("2d");
    const p = {
        '.': null,
        'k': '#000000',
        'm': '#1c1c28',
        'h': '#7b1fa2',
        's': '#ffe0bd',
        'd': '#5e35b1',
        'g': '#43a047',
        'b': '#6d4c41'
    };

            const sprite = [
                "...............kk...............",
                "..............kmmk..............",
                ".............kmmmmk.............",
                "............kmmmmmmk............",
                "...........kmmmmmmmmk.....kkk...",
                "..........kmmmmmmmmmmk...kgggk..",
                ".........kmmmmmmmmmmmmk.kgggggk.",
                ".........kkkkkkkkkkkkkk.kggbggk.",
                "..........khhhhhhhhhhk...kbbgk..",
                "..........khhhhhhhhhhk..kggbk...",
                "..........khhhhhhhhhhk..kggbk...",
                "..........khhhkhhkhhhk...kbk....",
                "..........khhhkhhkhhhk..kbkk....",
                "..........khhhkhhkhhhk..kbggk...",
                "..........khhhkhhkhhhk.kbggk....",
                "...........khkkhhkkhkk.kbkk.....",
                "..........kkdddkkdddkkkbk.......",
                ".........kkdkddddddkdkbkk.......",
                ".........kskkddddddkkskk........",
                ".........kkk.kddddk.kbk.........",
                ".............kddddk.kbk.........",
                "............kddddddk.k..........",
                "...........kddddddddk...........",
                "..........kkkkkkkkkkkk..........",
                "............kmmk.kmmk...........",
                "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk",
                "kbbhhbbhhbbhhbbhhbbhhbbhhbbhhbbk",
                "kbbhhbbhhbbhhbbhhbbhhbbhhbbhhbbk",
                "kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk"
            ];
    merivellePlayableCanvas.width = Math.max(...sprite.map(row => row.length));
    merivellePlayableCanvas.height = sprite.length;
    const offsetY = 5;
    sprite.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (p[ch]) {
                mCtx.fillStyle = p[ch];
                mCtx.fillRect(x, y + offsetY, 1, 1);
            }
        });
    });
})();

const hikuniCanvas = document.createElement("canvas");
(function() {
    const rCtx = hikuniCanvas.getContext("2d");
const p = {
'.': null,
'w': 'rgba(255, 255, 255, 0.9)',
'k': '#000000',
'b': '#3b201c',
'e': '#7a5244',
's': '#ffe0bd',
'y': '#f8e72c'
};

const sprite = [
"............kkkkkkkk............",
"........kkkkwwkkkkwwkkkk........",
"......kkwwwwwkbbbbkwwwwwkk......",
"....kwwwwwwwkbbssbbkwwwwwwwk....",
"...kwwwwwwwkbbssssbbkwwwwwwwk...",
"..kwwwwwwwwkbeesseebkwwwwwwwwk..",
".kwwwwwwwwwkbeesseebkwwwwwwwwwk.",
"kwwwwwwwwwwkbssssssbkwwwwwwwwwwk",
"kwwwwwwwwwwkbbssssbbkwwwwwwwwwwk",
"kwwwwwwwwwwkbbbssbbbkwwwwwwwwwwk",
"kwwwwwwwwwwkyyyyyyyykwwwwwwwwwwk",
"kwwwwwwwwwwkyyyyyyyykwwwwwwwwwwk",
"kwwwwwwwwwwksyyyyyyskwwwwwwwwwwk",
"kwwwwwwwwwwkbsyyyysbkwwwwwwwwwwk",
"kwwwwwwwwwwkbbsyysbbkwwwwwwwwwwk",
"kwwwwwwwwwwkbyyssyybkwwwwwwwwwwk",
"kwwwwwwwwwwkyyyyyyyykwwwwwwwwwwk",
"kwwwwwwwwwwkkkkkkkkkkwwwwwwwwwwk",
"kwwwwwwwwwwwksskksskwwwwwwwwwwwk",
"kwwwwwwwwwwwksskksskwwwwwwwwwwwk",
"kwwwwwwwwwwwksskksskwwwwwwwwwwwk",
"kwwwwwwwwwwwksskksskwwwwwwwwwwwk",
".kwwwwwwwwwwksskksskwwwwwwwwwwk.",
"..kwwwwwwwwwksskksskwwwwwwwwwk..",
"...kwwwwwwwwksskksskwwwwwwwwk...",
"....kwwwwwwwksskksskwwwwwwwk....",
"......kkwwwwkkkkkkkkwwwwkk......",
"........kkkkkkkkkkkkkkkk........"
];
    hikuniCanvas.width = Math.max(...sprite.map(row => row.length));
    hikuniCanvas.height = sprite.length;
    sprite.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (p[ch]) {
                rCtx.fillStyle = p[ch];
                rCtx.fillRect(x, y, 1, 1);
            }
        });
    });
})();

const akumaboshiCanvas = document.createElement("canvas");
(function() {
    const rCtx = akumaboshiCanvas.getContext("2d");
    const p = {
        '.': null,
        'k': '#000000',
        'c': '#0e0e14',
        'b': '#1c1c28',
        'g': '#35354a',
        's': '#ffe0bd'
    };

    const sprite = [
        "...........kkkkkkkkkk...........",
        "...........kcckcckcck...........",
        "...........kcckcckcck...........",
        "...........kcccccccck...........",
        "...........kcccccccck...........",
        "...........kbbssssbbk...........",
        "...........kbkksskkbk...........",
        "...........kbkksskkbk...........",
        "...........kbssssssbk...........",
        "...........kbbssssbbk...........",
        "............kbbssbbk............",
        "...........kbggggggbk...........",
        ".....kkk..kbkbgbbgbkbk..kkk.....",
        ".....ksk.kbkkggbbggkkbk.ksk.....",
        ".....kkbkbkbkggbbggkbkbkbkk.....",
        ".......kbkbbkbgbbgbkbbkbk.......",
        "........kbbbkggbbggkbbbk........",
        ".......kbbbbkggbbggkbbbbk.......",
        ".......kbbbbkbgbbgbkbbbbk.......",
        "......kbbbbbkggggggkbbbbbk......",
        "......kbbbbbkkkkkkkkbbbbbk......",
        ".....kbbbbbbkbbkkbbkbbbbbbk.....",
        ".....kbbbbbbkbbkkbbkbbbbbbk.....",
        "....kbbbbbbbkbbkkbbkbbbbbbbk....",
        "....kbbbbbbbkbbkkbbkbbbbbbbk....",
        "...kbbbbbbbbkbbkkbbkbbbbbbbbk...",
        "...kbbbbbbbbkbbkkbbkbbbbbbbbk...",
        "..kbbbbbbbbbkbbkkbbkbbbbbbbbbk..",
        "..kbbbbbbbbbkbbkkbbkbbbbbbbbbk..",
        ".kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk."
    ];
    akumaboshiCanvas.width = Math.max(...sprite.map(row => row.length));
    akumaboshiCanvas.height = sprite.length;
    sprite.forEach((row, y) => {
        [...row].forEach((ch, x) => {
            if (p[ch]) {
                rCtx.fillStyle = p[ch];
                rCtx.fillRect(x, y, 1, 1);
            }
        });
    });
})();

const imgForest = new Image();
imgForest.src = "https://i.ibb.co/1G4znHFp/image.png";

const imgPractice = new Image();
imgPractice.src = "https://i.ibb.co/7HN3Xcj/image.png";

const imgHeaven = new Image();
imgHeaven.src = "https://i.ibb.co/0p8V1nNH/image.png";

const imgHeavenSanctuary = new Image();
imgHeavenSanctuary.src = "https://i.ibb.co/yFHnnB4d/image.png";

const imgNightForest = new Image();
imgNightForest.src = "https://i.ibb.co/b5w3h6Rg/image.png";

const imgDream = new Image();
imgDream.src = "https://i.ibb.co/qL2zynzw/image.png";

const imgHell = new Image();
imgHell.src = "https://i.ibb.co/7dqLWHhJ/image.png";

const imgMoon = new Image();
imgMoon.src = "https://i.ibb.co/QvxZWtMb/image.png";

const imgSpace = new Image();
imgSpace.src = "https://i.ibb.co/Q3Wsq00D/image.png";

const imgPalace = new Image();
imgPalace.src = "https://i.ibb.co/whphR5f5/image.png";

const imgPalaceThrone = new Image();
imgPalaceThrone.src = "https://i.ibb.co/zhdBNt80/image.png";

const imgLaboratory = new Image();
imgLaboratory.src = "https://i.ibb.co/v6v2gyD1/image.png";

const imgGarden = new Image();
imgGarden.src = "https://i.ibb.co/twXTGtPL/image.png";

const imgSubterraneanPalace = new Image();
imgSubterraneanPalace.src = "https://i.ibb.co/rfFwDGw8/image.png";

const imgHellRiver = new Image();
imgHellRiver.src = "https://i.ibb.co/S7Bfy9gj/image.png";

const imgVirtual = new Image();
imgVirtual.src = "https://i.ibb.co/Q36Zv3cR/image.png";

const imgCity = new Image();
imgCity.src = "https://i.ibb.co/KpSCXcm9/image.png";

const imgSea = new Image();
imgSea.src = "https://i.ibb.co/mCgH6Rqd/image.png";

const imgOldCity = new Image();
imgOldCity.src = "https://i.ibb.co/6RYJmGTN/image.png";

const imgSeaKingdom = new Image();
imgSeaKingdom.src = "https://i.ibb.co/mCfGzCwL/image.png";

const imgMountain = new Image();
imgMountain.src = "https://i.ibb.co/BSfJJfF/image.png";

const imgVillage = new Image();
imgVillage.src = "https://i.ibb.co/Rpdgkg4N/image.png";

const imgLifeForce = new Image();
imgLifeForce.src = "https://i.ibb.co/9knxxSV2/image.png";

const imgTime = new Image();
imgTime.src = "https://i.ibb.co/0VVZRL75/image.png";

const imgDemonWorldDoor = new Image();
imgDemonWorldDoor.src = "https://i.ibb.co/JWYthNsx/image.png";

const imgDemonWorld = new Image();
imgDemonWorld.src = "https://i.ibb.co/TMgxz3G2/image.png";

const imgDemonWorldSoulDoor = new Image();
imgDemonWorldSoulDoor.src = "https://i.ibb.co/YBCSHX8F/image.png";

const imgDemonWorldSoul = new Image();
imgDemonWorldSoul.src = "https://i.ibb.co/pjD8n9g2/image.png";

const imgDemonWorldThrone = new Image();
imgDemonWorldThrone.src = "https://i.ibb.co/wZ59JbBq/image.png";

const imgRenka = new Image();
imgRenka.src = "https://i.ibb.co/gbxLFH33/image.png";

const imgMilipsar = new Image();
imgMilipsar.src = "https://i.ibb.co/rRd95XZD/image.png";

const imgSimimo = new Image();
imgSimimo.src = "https://i.ibb.co/tkQptkM/image.png";

const imgJinrou = new Image();
imgJinrou.src = "https://i.ibb.co/Tq7DG4Pz/image.png";

const imgSeraphel = new Image();
imgSeraphel.src = "https://i.ibb.co/jPRfVj2N/image.png";

const imgSerial = new Image();
imgSerial.src = "https://i.ibb.co/tMd0kpkh/image.png";

const imgMisora = new Image();
imgMisora.src = "https://i.ibb.co/kZ0tnY9/image.png";

const imgRaizen = new Image();
imgRaizen.src = "https://i.ibb.co/RGpjLfTZ/image.png";

const imgMerivelle = new Image();
imgMerivelle.src = "https://i.ibb.co/BmVXxLH/image.png";

const imgNaruya = new Image();
imgNaruya.src = "https://i.ibb.co/0R1p7rXC/image.png";

const imgVelsira = new Image();
imgVelsira.src = "https://i.ibb.co/Zp5m7nM0/image.png";

const imgYoruto = new Image();
imgYoruto.src = "https://i.ibb.co/23vcL6Nt/image.png";

const imgMireika = new Image();
imgMireika.src = "https://i.ibb.co/3yZs7wYZ/image.png";

const imgTsuyume = new Image();
imgTsuyume.src = "https://i.ibb.co/zV4mMT5D/image.png";

const imgKurozen = new Image();
imgKurozen.src = "https://i.ibb.co/vg8KHPy/image.png";

const imgRichiko = new Image();
imgRichiko.src = "https://i.ibb.co/ynJx4vSc/image.png";

const imgElis = new Image();
imgElis.src = "https://i.ibb.co/ksW1pDq7/image.png";

const imgLysette = new Image();
imgLysette.src = "https://i.ibb.co/vxVtwxNX/image.png";

const imgHemorith = new Image();
imgHemorith.src = "https://i.ibb.co/5XQdpYBg/image.png";

const imgRinnie = new Image();
imgRinnie.src = "https://i.ibb.co/h11HmtVt/image.png";

const imgYumei = new Image();
imgYumei.src = "https://i.ibb.co/wNng28r3/image.png";

const imgSoctini = new Image();
imgSoctini.src = "https://i.ibb.co/392bnNB8/image.png";

const imgLunemi = new Image();
imgLunemi.src = "https://i.ibb.co/G3rcfq6Z/image.png";

const imgTsukina = new Image();
imgTsukina.src = "https://i.ibb.co/HfcChXXm/image.png";

const imgSaleko = new Image();
imgSaleko.src = "https://i.ibb.co/23N9NJQX/image.png";

const imgMizuhime = new Image();
imgMizuhime.src = "https://i.ibb.co/kV3np4DV/image.png";

const imgAurehime = new Image();
imgAurehime.src = "https://i.ibb.co/WpFQdq2j/image.png";

const imgHeluneth = new Image();
imgHeluneth.src = "https://i.ibb.co/b58qCmKJ/image.png";

const imgElyzara = new Image();
imgElyzara.src = "https://i.ibb.co/b5xTnCZB/image.png";

const imgYuchia = new Image();
imgYuchia.src = "https://i.ibb.co/HWSmSG1/image.png";

const imgAmi = new Image();
imgAmi.src = "https://i.ibb.co/k2nr3csy/image.png";

const imgOliena = new Image();
imgOliena.src = "https://i.ibb.co/5Xz6cy0x/image.png";

const imgKanette = new Image();
imgKanette.src = "https://i.ibb.co/nsk1MMQ7/image.png";

const imgVenako = new Image();
imgVenako.src = "https://i.ibb.co/mVY64dNx/image.png";

const imgKaleya = new Image();
imgKaleya.src = "https://i.ibb.co/N6r1hL6M/image.png";

const imgSari = new Image();
imgSari.src = "https://i.ibb.co/chHJVMwK/image.png";

const imgLoisyra = new Image();
imgLoisyra.src = "https://i.ibb.co/RpH5dVSJ/image.png";

const imgYunemiko = new Image();
imgYunemiko.src = "https://i.ibb.co/p6GnPCgt/image.png";

const imgSanora = new Image();
imgSanora.src = "https://i.ibb.co/rL7Fw3r/image.png";

const imgSarera = new Image();
imgSarera.src = "https://i.ibb.co/8Dkcs4Hw/image.png";

const imgYukirene = new Image();
imgYukirene.src = "https://i.ibb.co/KxtqrjrV/image.png";

const imgAlveloria = new Image();
imgAlveloria.src = "https://i.ibb.co/WvgfLrL6/image.png";

const imgAlatar = new Image();
imgAlatar.src = "https://i.ibb.co/p6wwKV4M/image.png";

const imgAlvemaria = new Image();
imgAlvemaria.src = "https://i.ibb.co/C5jx8mQT/image.png";

const imgRenka2 = new Image();
imgRenka2.src = "https://i.ibb.co/JW2j2Ppq/image.png";

const imgMerivelle2 = new Image();
imgMerivelle2.src = "https://i.ibb.co/9HZsZYb8/image.png";

const imgAlvemaria2 = new Image();
imgAlvemaria2.src = "https://i.ibb.co/rG9yBxv8/image.png";

const imgRowan = new Image();
imgRowan.src = "https://i.ibb.co/7dHXKpw5/image.png";

const imgFialena = new Image();
imgFialena.src = "https://i.ibb.co/7NrB9ZB7/image.png";

const imgNeruvia = new Image();
imgNeruvia.src = "https://i.ibb.co/KxsgXX74/image.png";

const imgYunsha = new Image();
imgYunsha.src = "https://i.ibb.co/Xf5yPm0p/image.png";

const imgLana = new Image();
imgLana.src = "https://i.ibb.co/XxfSNK5t/image.png";

const imgYulythasa = new Image();
imgYulythasa.src = "https://i.ibb.co/v42JjCrw/image.png";

const imgSearion = new Image();
imgSearion.src = "https://i.ibb.co/m5bZrZpf/image.png";

const imgHokara = new Image();
imgHokara.src = "https://i.ibb.co/XvtGPwW/image.png";

const imgYanaria = new Image();
imgYanaria.src = "https://i.ibb.co/tPXp6CQz/image.png";

const imgZeriku = new Image();
imgZeriku.src = "https://i.ibb.co/cSnvzXpG/image.png";

const imgMiyone = new Image();
imgMiyone.src = "https://i.ibb.co/C580qk4w/image.png";

const imgMiyokusa = new Image();
imgMiyokusa.src = "https://i.ibb.co/20RJ6CrL/image.png";

const imgNamuko = new Image();
imgNamuko.src = "https://i.ibb.co/hRGmJx8r/image.png";

const imgTsumiorei = new Image();
imgTsumiorei.src = "https://i.ibb.co/JwJtPknP/image.png";

const imgSatolia = new Image();
imgSatolia.src = "https://i.ibb.co/Hs1k6D8/image.png";

const imgSatonia = new Image();
imgSatonia.src = "https://i.ibb.co/XxtztKtD/image.png";

const imgOrthelith = new Image();
imgOrthelith.src = "https://i.ibb.co/zTM1p09K/image.png";

const imgNimirei = new Image();
imgNimirei.src = "https://i.ibb.co/4ZM9rMJz/image.png";

const imgFightingRobot = new Image();
imgFightingRobot.src = "https://i.ibb.co/9k1YbGHC/image.png";

const imgYuzelith = new Image();
imgYuzelith.src = "https://i.ibb.co/xtLVs2Np/image.png";

const imgBoyoru = new Image();
imgBoyoru.src = "https://i.ibb.co/N6h2bffY/image.png";

const imgDirina = new Image();
imgDirina.src = "https://i.ibb.co/2Y757Rsg/image.png";

const imgKageroth = new Image();
imgKageroth.src = "https://i.ibb.co/ZRyYR9H1/image.png";

const imgEnuki = new Image();
imgEnuki.src = "https://i.ibb.co/5g55hQWw/image.png";

const imgHisiyomi = new Image();
imgHisiyomi.src = "https://i.ibb.co/h1D7bCC1/image.png";
