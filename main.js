let gameState = {}

function preload() {
    // load in background and characters
    this.load.image('Liotro', 'img/liotro.jpg');
    this.load.image('Za Rosa', 'img/zarosa.png');
    this.load.image('Brigantony', 'img/brigantony.png');
    this.load.image('Paolino', 'img/paolino.png');
    this.load.image('Skeleton', 'img/skeleton.png');
    this.load.image('Niko', 'img/niko.png');


}

function create() {
    gameState.background = this.add.image(0, 0, 'Liotro');
    gameState.background.setOrigin(0, 0);
    gameState.background.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
    //renderCharacter(this, 'Za Rosa');
    initializePage(this);
    const firstPage = fetchPage(1);
    displayPage(this, firstPage);
}

function renderCharacter(scene, key) {
    if(gameState.character){
        gameState.character.destroy();
    } //se c'è già un personaggio, lo distruggo
    gameState.character = scene.add.image(scene.cameras.main.centerX,248, key);
 
    gameState.character.setOrigin(0.5, 0.5);
}

function initializePage(scene) {
    // create options list and background
    // and saves them into gameState

    if (!gameState.options) {
        // create options list
        // if it doesn't exist
        gameState.options = [];
    }

    if (!gameState.narrative_background) {
        // create narrative background
        // if it doesn't exist
        gameState.narrative_background = scene.add.rectangle(10, 360, 430, 170, 0x000);    
        gameState.narrative_background.setOrigin(0, 0);
    }
}

function destroyPage() {
    // wipe out narrative text and options

    if (gameState.narrative) {
        // destroy narrative if it exists
        gameState.narrative.destroy();
    }

    for (let option of gameState.options) {
        // destroy options if they exist
        option.optionBox.destroy();
        option.optionText.destroy();
    }
}

function displayPage(scene, page) {
    const narrativeStyle = {
        fill: '#ffffff',
        fontStyle: 'italic',
        align: 'center',
        wordWrap: {
            width: 340
        },
        lineSpacing: 8
    };

    // display general page character
    renderCharacter(scene, page.character);
    // & narrative here:
    gameState.narrative = scene.add.text(65, 380, page.narrative, narrativeStyle);

    // for-loop creates different options
    // need the index i for spacing the boxes
    for (let i = 0; i < page.options.length; i++) {
        let option = page.options[i];

        // color in the option box
        const optionBox = scene.add.rectangle(40 + i * 130, 460, 110, 60, 0xb39c0e, 0)
        optionBox.strokeColor = 0xb39c0e;
        optionBox.strokeWeight = 2;
        optionBox.strokeAlpha = 1;
        optionBox.isStroked = true;
        optionBox.setOrigin(0, 0)

        // add in the option text
        const baseX = 40 + i * 130;
        const optionText = scene.add.text(baseX, 480, option.option, {
            fontSize: 14,
            fill: '#b39c0e',
            align: 'center',
            wordWrap: {
                width: 110
            }
        });
        const optionTextBounds = optionText.getBounds()

        // centering each option text
        optionText.setX(optionTextBounds.x + 55 - (optionTextBounds.width / 2));
        optionText.setY(optionTextBounds.y + 10 - (optionTextBounds.height / 2));

        // add in gameplay functionality
        // for options here
        optionBox.setInteractive();
        optionBox.on('pointerup', function () {
            const newPage = this.option.nextPage;

            if (newPage != undefined) {
                destroyPage();
                displayPage(scene, fetchPage(newPage));
            }

        }, {
            option
        });

        optionBox.on('pointerover', function () {
            this.optionBox.setStrokeStyle(2, 0xffe014, 1);
            this.optionText.setColor('#ffe014');
        }, {optionBox, optionText});

        optionBox.on('pointerout', function () {
            this.optionBox.setStrokeStyle(1, 0xb38c03, 1);
            this.optionText.setColor('#b39c0e');
        }, {optionBox, optionText});

        gameState.options.push({
            optionBox,
            optionText
        })
    }
}

const config = {
    type: Phaser.WEBGL,
    parent: 'phaser-game',
    backgroundColor: 0xfea0fd,
    width: 450,
    height: 550,
    scene: {
        preload,
        create,
    }
};

const game = new Phaser.Game(config);

function fetchPage(page) {


    const pages = [
        {
            character: 'Za Rosa',
            page: 1,
            narrative: 'Za Rosa: Come lo vuoi il panino?',
            options: [
                { option: 'Doppia pocchetta', nextPage: 2 },
                { option: 'Doppio fommaggio', nextPage: 3 },
                { option: 'Biuste', nextPage: 4 },
            ]
        },

{
            character: 'Za Rosa',
            page: 2,
            narrative: 'Za Rosa: Affio un panino con la doppia pocchetta!',
            options: [
                { option: 'Grazie', nextPage: 6 },
                { option: "C'è assai da aspettare?", nextPage: 5  },
                { option: "Ne frattempo melo spacchi gniuste?", nextPage: 6 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 3,
            narrative: 'Za Rosa: Affio un panino co doppio fommaggio!',
            options: [
                { option: 'Grazie', nextPage: 6 },
                { option: "C'è assai da aspettare?", nextPage: 5 },
                { option: "Ne frattempo melo spacchi gniuste?", nextPage: 6},
            ]
        },
        {
            character: 'Za Rosa',
            page: 4,
            narrative: 'Za Rosa: Affio un panino co biuste!',
            options: [
                { option: 'Grazie', nextPage: 6 },
                { option: "C'è assai da aspettare?", nextPage: 5 },
                { option: "Ne frattempo melo spacchi gniuste?", nextPage: 6 },
            ]
        },
{
            character: 'Za Rosa',
            page: 5,
            narrative: 'Za Rosa: E il tempo che ci vuole ci vuole',
            options: [
                { option: 'OK', nextPage: 6 },
                

            ]
        },

       {
            character: 'Paolino',
            page: 6,
            narrative: 'Paolino: Ciao!',
            options: [
                { option: 'Ciao Paolino', nextPage: 7 },
                { option: 'Cu spacchiu è chistu?', nextPage: 7 },

            ]
        },

               {
            character: 'Paolino',
            page: 7,
            narrative: 'Paolino: Ti vojo bene!',
            options: [
                { option: 'Anche io te ne voglio, Paolino', nextPage: 8 },
                { option: 'Chi spacchiu voli chistu?', nextPage: 8 },
                { option: 'O caca scemu', nextPage: 8 },


            ]
        },

        {
            character: 'Za Rosa',
            page: 8,
            narrative: 'Za Rosa: Avanti cosa mettiamo?',
            options: [
                { option: 'Insalata capricciosa', nextPage: 9 },
                { option: 'Poppa di granchio', nextPage: 9 },
                { option: 'Pipi ca muddica', nextPage: 9 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 9,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Funci co biuste', nextPage: 10 },
                { option: 'Funci piccanti', nextPage: 10 },
                { option: 'Mulinciane fritte', nextPage: 10 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 10,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Insalata russa', nextPage: 11 },
                { option: 'Crocchette di patate', nextPage: 11 },
                { option: 'Funci co pesto', nextPage: 11 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 11,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Patatine', nextPage: 12 },
                { option: 'Tomato', nextPage: 12 },
                { option: 'Maionese', nextPage: 12 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 12,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Sassa babbechiu', nextPage: 13 },
                { option: 'Ricotta salata', nextPage: 13 },
                { option: 'Fommaggio fuso', nextPage: 13 },

            ]
        },
                {
            character: 'Za Rosa',
            page: 13,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Sasizza cunsata', nextPage: 14 },
                { option: 'Scacciata ca tuma', nextPage: 14 },
                { option: 'Crispeddi cu lanciova', nextPage: 14 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 14,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Bastaddi affucati', nextPage: 15 },
                { option: 'Stocco alla messinese', nextPage: 15 },
                { option: 'Salvo La Rosa', nextPage: 15 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 15,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Lazzi re scappi', nextPage: 17 },
                { option: 'Alivi cunsati', nextPage: 16},
                { option: 'Rame di Napoli', nextPage: 17 },

            ]
        },
         {
            character: 'Brigantony',
            page: 16,
            narrative: 'Brigantony: Alivi ci levi',
            options: [
                { option: 'I funci ne voi', nextPage: 17 },
                { option: 'Cu spacchiu è chistu?', nextPage: 17},
                { option: 'Quello sganghiri era potente', nextPage: 17 },

            ]
        },
        {
            character: 'Za Rosa',
            page: 17,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Cattocciata ca mulinciana', nextPage: 18 },
                { option: 'Arancino co sugu', nextPage: 18},
                { option: 'Un caffè grazie', nextPage: 18 },

            ]
        },
             {
            character: 'Za Rosa',
            page: 18,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Un decespugliatore', nextPage: 19 },
                { option: 'Un Nintendo 64', nextPage: 19},
                { option: 'Un iPhone pro MAX', nextPage: 19 },

            ]
        },
                    {
            character: 'Skeleton',
            page: 19,
            narrative: 'Za Rosa: Poi?',
            options: [
                { option: 'Il Sacro Romano Impero', nextPage: 20 },
                { option: 'La vedo stanca', nextPage: 20},
                { option: 'Cu spacchiu è chista?', nextPage: 20 },

            ]
        },
        {
            character: 'Skeleton',
            page: 20,
            narrative: 'Za Rosa: Avi di stamatina ca si cca',
            options: [
                { option: 'Avevo fame.', nextPage: 21 },
            ]
        }, 
        {
            character: 'Skeleton',
            page: 21,
            narrative: 'Za Rosa: Capisco.',
            options: [
                { option: 'Sono contento', nextPage: 22 },
            ]
        },
        {
            character: 'Skeleton',
            page: 22,
            narrative: 'Za Rosa: E qundi che vogliamo fare?',
            options: [
                { option: 'Direi che può andar bene così', nextPage: 23 },
            ]
        },
        {
            character: 'Za Rosa',
            page: 23,
            narrative: 'Za Rosa: Aringraziamu u signuruzzu. Ora mancia e leviti!',
            options: [
                { option: 'Grazie', nextPage: 24 },
            ]
        },
        {
            character: 'Brigantony',
            page: 24,
            narrative: 'Brigantony: MA CU LIU LIU LAU!',
            options: [
                { option: 'Bonu va!', nextPage: 27 },
                { option: 'Ma cu è ca ti puttau!', nextPage: 27 },
                { option: 'Mi stuppai na Fanta!', nextPage: 25 },

            ]
        },
        {
            character: 'Niko',
            page: 25,
            narrative: 'Niko Pandetta: Ma quali Fanta! Acqua acqua! A Fanta a stura ti fa vunchiari i stomichi!',
            options: [
                { option: 'Cu spakkiu è chistu?', nextPage: 34 },
                { option: 'Ma lei non era in carcere?', nextPage: 36 },
                { option: 'Viremu su pozzu manciari stasira', nextPage: 26 },

            ]
        },
        {
            character: 'Niko',
            page: 36,
            narrative: 'Niko Pandetta: Pistone nelle Fendi maresciallo non ci prendi!',
            options: [
                { option: 'Ma alla fine vi ha presi ', nextPage: 34 },

            ]
        },
        {
            character: 'Niko',
            page: 37,
            narrative: 'Niko Pandetta: Beh sì, alla fine mi hanno preso.',
            options: [
                { option: 'E si è fatto il carcere a Milano', nextPage: 38 },

            ]
        },
        {
            character: 'Niko',
            page: 38,
            narrative: 'Niko Pandetta: Se vogliamo metterla così.',
            options: [
                { option: 'Non si preoccupi, non sono qui per giudicarla', nextPage: 39 },

            ]
        },
{
            character: 'Niko',
            page: 39,
            narrative: 'Niko Pandetta: Avrebbe due minuti per parlare di nostro Signore Gesù Cristo?.',
            options: [
                { option: 'Bonu va...Io vorrei mangiare', nextPage: 26 },

            ]
        },
         {
            character: 'Niko',
            page: 26,
            narrative: 'Niko Pandetta: Chiedo venia. Le auguro buon appetito',
            options: [
                { option: 'Gentilissimo', nextPage: 101 },
     
            ]
        },
        {
            character: 'Niko',
            page: 101,
            narrative: 'THE END',
            options: [
                { option: 'Ricomincia', nextPage: 1 },
     
            ]
        },
        {
            character: 'Niko',
            page: 34,
            narrative: 'Niko Pandetta: Mi chiamo Niko Pandetta, molto lieto',
            options: [
                { option: 'Alfio Spitali, piacere', nextPage: 35 },
     
            ]
        },
        {
            character: 'Niko',
            page: 35,
            narrative: 'Niko Pandetta: Di cosa si occupa nella vita?',
            options: [
                { option: 'In questo momento vorrei occuparmi del mio panino', nextPage: 26 },
     
            ]
        },
        {
            character: 'Brigantony',
            page: 27,
            narrative: 'Tu ci stoni a testa!',
            options: [
                { option: 'Iu ti fazzu a festa!', nextPage: 28 },
                { option: 'Se mai lei ci stona a testa, Brigantony.', nextPage: 31 },

            ]
        },
        {
            character: 'Brigantony',
            page: 28,
            narrative: 'SUGNU SIDDIATU',
            options: [
                { option: 'De tassi ca haiu pavatu', nextPage: 29 },
                { option: 'Mi staiu siddiannu iu ora', nextPage: 28 },

            ]
        },
         {
            character: 'Brigantony',
            page: 29,
            narrative: 'TU SI MAMMALUCCU',
            options: [
                { option: 'Iu non sugnu tuccu', nextPage: 30 },
                { option: 'Deve andare avanti per molto?', nextPage: 31 },

            ]
        },
        {
            character: 'Brigantony',
            page: 30,
            narrative: 'MI STUPPAI NA FANTAAAAA',
            options: [
                { option: 'Signor Brigantony, io vorrei cenare stasera', nextPage: 31 },
            ]
        },
        {
            character: 'Brigantony',
            page: 31,
            narrative: 'Mi ero lasciato prendere la mano.',
            options: [
                { option: 'Capisco.', nextPage: 32 },
            ]
        },
        {
            character: 'Brigantony',
            page: 32,
            narrative: 'La lascio al suo panino, sennò si raffredda.',
            options: [
                { option: 'Addivintau comu u ghiacciu ormai', nextPage: 100 },
                { option: 'Grazie per le canzoni che scrive, in un certo senso.', nextPage: 100 },

            ]
        },
        {
            character: 'Brigantony',
            page: 33,
            narrative: 'Lei non conosce le mie canzoni?',
            options: [
                { option: 'Io vorrei solo mangiare, se possibile.', nextPage: 32 },
                { option: 'Lei non conosce le mie tumpulate?', nextPage: 32 },

            ]
        },
            {
            character: 'Brigantony',
            page: 100,
            narrative: 'THE END (e buona cena)',
            options: [
                { option: 'Ricomincia', nextPage: 1 },
     
            ]
        },
        ]

    return pages.find(function (e) { if (e.page == page) return e });
}