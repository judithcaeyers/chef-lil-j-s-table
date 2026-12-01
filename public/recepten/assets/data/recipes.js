// assets/data/recipes.js
// Centrale databron voor ALLE recepten

window.RECIPES = [
  {
    "slug": "butter-chicken",
    "kicker": "Curry",
    "title": "Butter chicken (Murgh Makhani)",
    "description": "Dubbel gemarineerde, donker gegrilde kip in een fluweelzachte tomaten-cashewsaus met boter en room. Restaurantwaardig, ook zonder kasuri methi.",
    "time": "75–90 min + marineren",
    "prep": 90,
    "servings": 2,
    "level": "Gemiddeld",
    "dieet": [
      "glutenvrij"
    ],
    "ingredientsFilter": [
      "kip",
      "yoghurt",
      "tomaat",
      "cashew",
      "boter",
      "room",
      "gember",
      "look",
      "citroen",
      "garam masala",
      "komijn",
      "koriander",
      "kurkuma",
      "paprika",
      "kardemom",
      "laurier",
      "kaneel",
      "kruidnagel"
    ],
    "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20640%20480%22%3E%3Crect%20width%3D%22640%22%20height%3D%22480%22%20fill%3D%22%23f3e5df%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23c78378%22%20stroke-width%3D%222%22%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22210%22%20rx%3D%22151%22%20ry%3D%2289%22%2F%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22210%22%20rx%3D%22129%22%20ry%3D%2268%22%2F%3E%3Cpath%20d%3D%22M170%20212Q181%20322%20320%20322Q459%20322%20470%20212M210%20197Q250%20157%20290%20199T371%20198T431%20205%22%2F%3E%3Cpath%20d%3D%22M284%20226l19%20-17%2022%2017-20%2021zM351%20186l22%20-13%2021%2021-18%2017z%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22320%22%20y%3D%22395%22%20text-anchor%3D%22middle%22%20fill%3D%22%239b625a%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2224%22%3EButter%20chicken%3C%2Ftext%3E%3C%2Fsvg%3E",
    "ingredients": [
      {
        "type": "divider",
        "label": "Apart — kip (in de frigo)"
      },
      {
        "qty": 400,
        "unit": "g",
        "label": "ontbeende kippendijen"
      },
      {
        "type": "divider",
        "label": "Kommetje 1 — eerste marinade"
      },
      {
        "qty": 0.5,
        "unit": "el",
        "label": "citroensap (eerste marinade)"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "zout"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "zoet paprikapoeder"
      },
      {
        "qty": 1,
        "unit": "snuif",
        "label": "cayennepeper"
      },
      {
        "type": "divider",
        "label": "Kommetje 2 — yoghurt, look, gember & garam masala"
      },
      {
        "qty": 75,
        "unit": "g",
        "label": "volle Griekse yoghurt (tweede marinade)"
      },
      {
        "qty": 0.5,
        "unit": "el",
        "label": "geraspte gember"
      },
      {
        "qty": 0.5,
        "unit": "el",
        "label": "geraspte look"
      },
      {
        "qty": 1,
        "unit": "tl",
        "label": "garam masala"
      },
      {
        "type": "divider",
        "label": "Kommetje 3 — gemalen specerijen voor de kruidenolie"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "komijnpoeder"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "korianderpoeder"
      },
      {
        "qty": 0.25,
        "unit": "tl",
        "label": "kurkuma"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "zoet paprikapoeder"
      },
      {
        "qty": 1,
        "unit": "snuif",
        "label": "cayennepeper"
      },
      {
        "type": "divider",
        "label": "Apart — olie voor de kruidenolie"
      },
      {
        "qty": 0.5,
        "unit": "el",
        "label": "neutrale olie"
      },
      {
        "type": "divider",
        "label": "Apart — boter om de saus te starten"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "ongezouten boter"
      },
      {
        "type": "divider",
        "label": "Kommetje 4 — hele specerijen voor de saus"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "groene kardemompeulen, licht gekneusd"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "kruidnagels"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "komijnzaad"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "laurierblad"
      },
      {
        "type": "divider",
        "label": "Kommetje 5 — geraspte look & gember voor de saus"
      },
      {
        "qty": 3,
        "unit": "st",
        "label": "teentjes look, geraspt"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "verse gember, geraspt"
      },
      {
        "type": "divider",
        "label": "Kommetje 6 — gemalen specerijen voor de saus"
      },
      {
        "qty": 1,
        "unit": "tl",
        "label": "zoet paprikapoeder"
      },
      {
        "qty": 1,
        "unit": "snuif",
        "label": "cayennepeper"
      },
      {
        "qty": 1,
        "unit": "snuif",
        "label": "kaneelpoeder"
      },
      {
        "type": "divider",
        "label": "Kom 7 — tomaten, cashews, water & zout"
      },
      {
        "qty": 400,
        "unit": "g",
        "label": "gepelde tomaten (saus)"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "ongezouten cashewnoten"
      },
      {
        "qty": 50,
        "unit": "ml",
        "label": "water"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Kommetje 8 — romige afwerking (afgedekt in de frigo)"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "ongezouten boter (afwerking)"
      },
      {
        "qty": 75,
        "unit": "ml",
        "label": "volle room"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "garam masala"
      },
      {
        "type": "divider",
        "label": "Apart — suiker & zout, pas toevoegen na proeven"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "suiker (indien nodig, tot 1 tl)"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout naar smaak"
      }
    ],
    "steps": [
      "Zet eerst de ingrediënten klaar volgens de genummerde kommetjes in de ingrediëntenlijst. Hou de apart vermelde ingrediënten gescheiden; gekoelde ingrediënten blijven afgedekt in de frigo. Mise-en-place: rasp alle look (½ el + 3 teentjes) en gember (½ el + 10 g) voor dit recept in één keer. Verdeel elk ingrediënt meteen over marinade en saus. Maak je het volledige Indiase menu voor 2 personen? Rasp dan vóór je de kip aanraakt alle look en gember in één keer, maar hou ze apart. Verdeel de look over 3 porties: ½ el voor de kipmarinade, 3 teentjes voor de saus en 2 teentjes voor de lookboter van de naan. Verdeel de gember over 3 porties: ½ el voor de kipmarinade, 10 g voor de saus en 8 g voor de samosavulling. Bewaar de porties afzonderlijk afgedekt in de frigo tot gebruik; gebruik schone lepels en meng niets terug dat met rauwe kip in contact kwam.",
      "Dep de kip droog, snij in stukken van ongeveer 4 cm en meng met citroensap, zout, paprikapoeder en cayennepeper. Laat 20 min afgedekt marineren in de frigo. Giet eventueel overtollig vocht voorzichtig af, zonder de kip te spoelen.",
      "Verwarm de neutrale olie zachtjes, haal van het vuur en roer het paprikapoeder, komijnpoeder, korianderpoeder, kurkuma en cayennepeper voor de tweede marinade er 10–15 sec door. Laat afkoelen. Meng met de yoghurt, garam masala, gember en look.",
      "Masseer de tweede marinade in de kip en laat afgedekt in de frigo marineren: liefst 4 uur of een nacht, minstens 1 uur als het sneller moet.",
      "Smelt voor de saus 20 g boter op middellaag vuur. Bak kardemom, kruidnagels, komijnzaad en laurier 30–45 sec tot ze geuren. Voeg de gember en look toe en bak 1 min zonder te bruinen.",
      "Zet het vuur lager en roer paprikapoeder, cayennepeper en kaneel er 10 sec door. Voeg onmiddellijk tomaten, cashewnoten, water en zout toe. Plet de tomaten grof.",
      "Laat 35–40 min zachtjes pruttelen met het deksel schuin op de pot. Roer regelmatig en voeg zo nodig een scheut water toe. De tomaten moeten uiteenvallen, de cashews zacht zijn en de rauwe tomatensmaak verdwenen zijn.",
      "Verwijder laurier, kardemom en kruidnagels. Mix 2–3 min tot helemaal glad en duw de saus door een fijne zeef.",
      "Zet de saus op laag vuur en roer de resterende 30 g boter, room en garam masala erdoor. Laat 3–5 min zachtjes verwarmen zonder hard te koken. Proef en breng op smaak met zout en indien nodig suiker.",
      "Verwarm de oven op de hoogste grillstand (ongeveer 250 °C). Verdeel de gemarineerde kip over een licht ingevet rooster met een bakplaat eronder. Laat ruimte tussen de stukken. Gril 12–18 min, draai halverwege en controleer of de kip minstens 74 °C bereikt. Zoek donker geblakerde randjes, niet verbrande kip.",
      "Voeg de gegrilde kip en eventueel volledig doorgegaarde braadsappen toe aan de saus. Laat nog 5 min zachtjes sudderen. Serveer met basmatirijst of jeera rice en verse garlic naan."
    ],
    "notes": "De dubbele marinade, de donkere grillrandjes en het zeven van de saus maken het verschil. Deze versie gebruikt paprikapoeder en cayenne in plaats van Kashmiri chili; laurier en een snuif kaneel in de saus, zonder kasuri methi. Geen kokosmelk. De tomatensmaak moet volledig ontwikkeld zijn vóór de room erbij gaat.",
    "type": [
      "dinner"
    ],
    "miseEnPlace": true,
    "relatedRecipes": [
      {
        "slug": "punjabi-samosas",
        "label": "Punjabi samosa’s"
      },
      {
        "slug": "garlic-naan",
        "label": "Garlic butter naan"
      }
    ],
    "relatedTitle": "Maak ook bij dit Indiase menu"
  },
  {
    "slug": "punjabi-samosas",
    "kicker": "Snack",
    "title": "Punjabi samosa’s",
    "description": "Zes goudbruine, brosse samosa’s met een grove, kruidige vulling van aardappel, erwtjes en geroosterde specerijen.",
    "time": "90–120 min",
    "prep": 120,
    "servings": 2,
    "level": "Gemiddeld",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "bloem",
      "ghee",
      "aardappel",
      "erwtjes",
      "gember",
      "chili",
      "komijn",
      "koriander",
      "venkel",
      "garam masala",
      "kurkuma",
      "citroen"
    ],
    "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20640%20480%22%3E%3Crect%20width%3D%22640%22%20height%3D%22480%22%20fill%3D%22%23f3e5df%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23c78378%22%20stroke-width%3D%222%22%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22269%22%20rx%3D%22168%22%20ry%3D%2258%22%2F%3E%3Cpath%20d%3D%22M180%20268l67-137%2079%20137zM305%20268l65-119%2087%20119zM247%20131l12%20107%2067%2030M370%20149l18%2089%2069%2030%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22320%22%20y%3D%22395%22%20text-anchor%3D%22middle%22%20fill%3D%22%239b625a%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2224%22%3EPunjabi%20samosa%E2%80%99s%3C%2Ftext%3E%3C%2Fsvg%3E",
    "ingredients": [
      {
        "type": "divider",
        "label": "Kom 1 — bloem & zout voor het deeg"
      },
      {
        "qty": 125,
        "unit": "g",
        "label": "tarwebloem (deeg)"
      },
      {
        "qty": 0.25,
        "unit": "tl",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Apart — ghee voor het deeg"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "ghee"
      },
      {
        "type": "divider",
        "label": "Apart — koud water, geleidelijk toevoegen"
      },
      {
        "qty": 40,
        "unit": "ml",
        "label": "koud water (38–45 ml, naar behoefte)"
      },
      {
        "type": "divider",
        "label": "Apart — aardappelen om te koken"
      },
      {
        "qty": 250,
        "unit": "g",
        "label": "kruimige aardappelen, geschild"
      },
      {
        "type": "divider",
        "label": "Apart — ghee voor de vulling"
      },
      {
        "qty": 1,
        "unit": "el",
        "label": "ghee"
      },
      {
        "type": "divider",
        "label": "Kommetje 2 — hele specerijen om te roosteren"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "komijnzaad"
      },
      {
        "qty": 1,
        "unit": "tl",
        "label": "korianderzaad, grof geplet"
      },
      {
        "qty": 0.25,
        "unit": "tl",
        "label": "venkelzaad"
      },
      {
        "type": "divider",
        "label": "Kommetje 3 — gember & groene chili"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "verse gember, geraspt"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "groene chilipeper, fijngesneden"
      },
      {
        "type": "divider",
        "label": "Kommetje 4 — erwtjes"
      },
      {
        "qty": 50,
        "unit": "g",
        "label": "diepvrieserwtjes"
      },
      {
        "type": "divider",
        "label": "Kommetje 5 — gemalen specerijen"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "garam masala"
      },
      {
        "qty": 0.25,
        "unit": "tl",
        "label": "kurkuma"
      },
      {
        "qty": 1,
        "unit": "snuif",
        "label": "cayennepeper"
      },
      {
        "type": "divider",
        "label": "Kommetje 6 — citroensap, koriander & zout voor de afwerking"
      },
      {
        "qty": 1,
        "unit": "tl",
        "label": "citroensap"
      },
      {
        "qty": 2,
        "unit": "el",
        "label": "verse koriander, fijngehakt"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout naar smaak"
      },
      {
        "type": "divider",
        "label": "Apart — frituurolie"
      },
      {
        "qty": null,
        "unit": "",
        "label": "neutrale frituurolie"
      }
    ],
    "steps": [
      "Zet eerst de ingrediënten klaar volgens de genummerde kommetjes in de ingrediëntenlijst. Hou de apart vermelde ingrediënten gescheiden; gekoelde ingrediënten blijven afgedekt in de frigo. Mise-en-place: rasp de 8 g gember voor de vulling alvast. Maak je het volledige Indiase menu voor 2 personen? Rasp dan vóór je de kip aanraakt alle look en gember in één keer, maar hou ze apart. Verdeel de look over 3 porties: ½ el voor de kipmarinade, 3 teentjes voor de saus en 2 teentjes voor de lookboter van de naan. Verdeel de gember over 3 porties: ½ el voor de kipmarinade, 10 g voor de saus en 8 g voor de samosavulling. Bewaar de porties afzonderlijk afgedekt in de frigo tot gebruik; gebruik schone lepels en meng niets terug dat met rauwe kip in contact kwam.",
      "Meng de bloem en het zout. Wrijf de 30 g ghee 3–4 min met de vingertoppen door de bloem tot het mengsel op vochtig zand lijkt. Knijp een handvol samen: het moet een brokje blijven.",
      "Voeg eerst 30 ml koud water toe, daarna telkens een theelepel tot het deeg samenhangt. Kneed maximaal 1–2 min: het moet stevig en niet kleverig zijn. Dek af en laat 40 min rusten op kamertemperatuur; 1–2 uur kan ook.",
      "Kook de geschilde aardappelen in gezouten water tot ze gaar zijn (ongeveer 15 min). Giet af en laat goed uitdampen.",
      "Verhit 1 el ghee op middelhoog vuur. Rooster komijnzaad, geplet korianderzaad en venkelzaad 30–45 sec. Voeg gember en groene chili toe en bak 30 sec.",
      "Bak de erwtjes 2–3 min mee. Zet het vuur lager, voeg garam masala, kurkuma en cayenne toe en roer 15 sec.",
      "Voeg de aardappelen toe, breek ze grof met een houten lepel en bak 3–4 min mee. Zet het vuur uit en meng citroensap, verse koriander en zout erdoor. Proef: de vulling mag uitgesproken kruidig, friszuur en licht pikant zijn. Spreid uit op een bord en laat volledig afkoelen.",
      "Verdeel het deeg in 3 gelijke bolletjes. Rol elk bolletje uit tot een ovaal van ongeveer 18 × 14 cm en 1,5–2 mm dik. Snij dwars doormidden zodat je 6 deeglapjes krijgt.",
      "Bevochtig de rechte rand van elk deeglapje met water, vouw tot een kegeltje en druk de naad dicht. Vul met ongeveer 2 el aardappelmengsel. Laat 1 cm vrij, bevochtig de bovenrand en druk zorgvuldig dicht. Bewaar afgedekt tot het frituren.",
      "Verhit neutrale olie tot 150 °C. Frituur maximaal 3 samosa’s tegelijk gedurende 10–12 min. Verhoog naar 165 °C en frituur nog 3–5 min tot goudbruin en krokant. Laat uitlekken op een rooster.",
      "Serveer warm, eventueel met munt-korianderchutney en tamarinde-dadelchutney."
    ],
    "notes": "Voor 2 personen als voorgerecht (6 stuks). Niet te lang kneden, de vulling droog en grof houden en langzaam frituren op 150 °C: zo krijg je de brosse korst. Citroen vervangt het amchur; ajwain is weggelaten.",
    "type": [
      "voorgerecht",
      "tapas"
    ],
    "miseEnPlace": true,
    "relatedRecipes": [
      {
        "slug": "butter-chicken",
        "label": "Butter chicken (Murgh Makhani)"
      },
      {
        "slug": "garlic-naan",
        "label": "Garlic butter naan"
      }
    ],
    "relatedTitle": "Maak ook bij dit Indiase menu"
  },
  {
    "slug": "garlic-naan",
    "kicker": "Brood",
    "title": "Garlic butter naan",
    "description": "Vier luchtige, zachte naans met grote luchtbellen, geblakerde plekjes, lookboter en verse koriander.",
    "time": "2–2,5 uur incl. rijzen",
    "prep": 150,
    "servings": 2,
    "level": "Gemiddeld",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "bloem",
      "gist",
      "bakpoeder",
      "suiker",
      "yoghurt",
      "melk",
      "olie",
      "boter",
      "look",
      "koriander"
    ],
    "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20640%20480%22%3E%3Crect%20width%3D%22640%22%20height%3D%22480%22%20fill%3D%22%23f3e5df%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%23c78378%22%20stroke-width%3D%222.5%22%20stroke-linejoin%3D%22round%22%3E%3Cellipse%20cx%3D%22320%22%20cy%3D%22251%22%20rx%3D%22177%22%20ry%3D%2278%22%2F%3E%3Cpath%20d%3D%22M183%20245Q201%20207%20270%20175Q334%20141%20406%20157Q448%20172%20442%20203Q423%20245%20358%20276Q275%20313%20222%20293Q182%20281%20183%20245Z%22%20fill%3D%22%23f3e5df%22%2F%3E%3Cpath%20d%3D%22M220%20207Q238%20171%20307%20139Q365%20109%20428%20136Q466%20154%20449%20184Q423%20221%20357%20249Q291%20275%20246%20260Q216%20249%20220%20207Z%22%20fill%3D%22%23f3e5df%22%2F%3E%3Cellipse%20cx%3D%22303%22%20cy%3D%22177%22%20rx%3D%2216%22%20ry%3D%2210%22%2F%3E%3Cellipse%20cx%3D%22378%22%20cy%3D%22157%22%20rx%3D%2211%22%20ry%3D%228%22%2F%3E%3Cellipse%20cx%3D%22339%22%20cy%3D%22219%22%20rx%3D%2217%22%20ry%3D%2211%22%2F%3E%3Cpath%20d%3D%22M259%20222l7%20-6m135%20-31l8%20-5m-57%20-18l7%20-4m-33%2042l-6%207m-39%2034l9%201m111%2024l9%20-5%22%2F%3E%3C%2Fg%3E%3Ctext%20x%3D%22320%22%20y%3D%22395%22%20text-anchor%3D%22middle%22%20fill%3D%22%239b625a%22%20font-family%3D%22Georgia%2Cserif%22%20font-size%3D%2224%22%3EGarlic%20butter%20naan%3C%2Ftext%3E%3C%2Fsvg%3E",
    "ingredients": [
      {
        "type": "divider",
        "label": "Kom 1 — bloem, bakpoeder & zout"
      },
      {
        "qty": 250,
        "unit": "g",
        "label": "tarwebloem (liefst T55 of broodbloem)"
      },
      {
        "qty": 0.5,
        "unit": "tl",
        "label": "bakpoeder"
      },
      {
        "qty": 4.5,
        "unit": "g",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Kommetje 2 — gist & suiker (droog klaarzetten)"
      },
      {
        "qty": 3.5,
        "unit": "g",
        "label": "droge gist"
      },
      {
        "qty": 1,
        "unit": "tl",
        "label": "suiker"
      },
      {
        "type": "divider",
        "label": "Apart — melk (pas opwarmen vlak voor het mengen)"
      },
      {
        "qty": 90,
        "unit": "ml",
        "label": "volle melk (90–100 ml, naar behoefte)"
      },
      {
        "type": "divider",
        "label": "Kommetje 3 — yoghurt & olie"
      },
      {
        "qty": 75,
        "unit": "g",
        "label": "volle Griekse yoghurt"
      },
      {
        "qty": 1,
        "unit": "el",
        "label": "neutrale olie"
      },
      {
        "type": "divider",
        "label": "Kommetje 4 — boter & geraspte look (afgedekt in de frigo)"
      },
      {
        "qty": 40,
        "unit": "g",
        "label": "boter (lookboter)"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "teentjes look, fijn geraspt"
      },
      {
        "type": "divider",
        "label": "Kommetje 5 — verse koriander & zout voor de lookboter"
      },
      {
        "qty": 2,
        "unit": "el",
        "label": "verse koriander, fijngehakt"
      },
      {
        "qty": 1,
        "unit": "snuif",
        "label": "zout"
      }
    ],
    "steps": [
      "Zet eerst de ingrediënten klaar volgens de genummerde kommetjes in de ingrediëntenlijst. Hou de apart vermelde ingrediënten gescheiden; gekoelde ingrediënten blijven afgedekt in de frigo. Mise-en-place: rasp de look voor de lookboter alvast en bewaar afgedekt in de frigo. Maak je het volledige Indiase menu voor 2 personen? Rasp dan vóór je de kip aanraakt alle look en gember in één keer, maar hou ze apart. Verdeel de look over 3 porties: ½ el voor de kipmarinade, 3 teentjes voor de saus en 2 teentjes voor de lookboter van de naan. Verdeel de gember over 3 porties: ½ el voor de kipmarinade, 10 g voor de saus en 8 g voor de samosavulling. Bewaar de porties afzonderlijk afgedekt in de frigo tot gebruik; gebruik schone lepels en meng niets terug dat met rauwe kip in contact kwam.",
      "Verwarm de melk tot ongeveer 35 °C. Meng 90 ml melk met de suiker en droge gist en laat 5–10 min staan.",
      "Meng bloem, bakpoeder en zout. Voeg yoghurt, olie en het melkmengsel toe. Kneed 8–10 min tot het deeg soepel, elastisch, zacht en licht kleverig is. Voeg indien nodig de resterende melk toe. Gebruik niet te snel extra bloem.",
      "Vet een ruime kom licht in met olie en draai de deegbal erin om. Dek af met folie of een vochtige, goed uitgewrongen keukenhanddoek. Laat rijzen tot ongeveer verdubbeld: 90–120 min op kamertemperatuur of ongeveer 60–90 min in een oven die betrouwbaar 30–35 °C aanhoudt. Controleer bij een warme rijs na 45 min. Als je nog niet gaat bakken, zet het verdubbelde deeg afgedekt in de frigo.",
      "Haal het deeg indien nodig uit de frigo, verdeel voorzichtig in 4 gelijke bolletjes zonder alle lucht eruit te drukken en laat afgedekt 20 min rusten op het aanrecht.",
      "Smelt de boter met de apart gehouden geraspte look op laag vuur zonder te bruinen. Zet het vuur uit en voeg koriander en een snuif zout toe.",
      "Rek elk bolletje met je vingers uit tot een langwerpige naan van 18–22 cm en 3–5 mm dik. Laat de randen iets dikker en druk de lucht niet weg. Gebruik enkel indien nodig een beetje bloem.",
      "Verhit een gietijzeren of stalen pan 3–5 min op hoog vuur, zonder olie. Gebruik bij een antiaanbakpan middelhoog tot hoog vuur en voorkom oververhitting.",
      "Bak elke naan 30–60 sec tot grote luchtbellen ontstaan en de onderkant donkerbruine plekjes krijgt. Druk de bellen niet plat. Draai om en bak nog 30–60 sec tot het deeg helemaal gaar is.",
      "Bestrijk onmiddellijk royaal met de lookboter. Stapel onder een schone, droge keukenhanddoek om de naan warm en zacht te houden. Serveer vers bij butter chicken."
    ],
    "notes": "Voor 2 personen (4 naans). Een zacht deeg, voldoende rijs, voorzichtig uitrekken en een hete droge pan zijn de geheimen. Als het deeg zwart wordt zonder bellen, zet het vuur lager. Als de naan bleek en hard blijft, zet het vuur hoger. Voor extra smaak kan het deeg de avond voordien met 1–1,5 g droge gist afgedekt in de frigo rijzen.",
    "type": [
      "brood",
      "bijgerecht"
    ],
    "miseEnPlace": true,
    "relatedRecipes": [
      {
        "slug": "butter-chicken",
        "label": "Butter chicken (Murgh Makhani)"
      },
      {
        "slug": "punjabi-samosas",
        "label": "Punjabi samosa’s"
      }
    ],
    "relatedTitle": "Maak ook bij dit Indiase menu"
  },
  {
    "slug": "pita-falafel-geroosterde-aubergine",
    "kicker": "Dinner",
    "type": [
      "lunch",
      "dinner"
    ],
    "title": "Pita met falafel, geroosterde aubergine & krokante kikkererwten",
    "description": "Warme pita met falafel, hummus, harissa-aubergine, krokante kikkererwten, frisse tzatziki, olijven en veel verse kruiden.",
    "time": "± 45 min",
    "prep": 45,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "pita",
      "falafel",
      "hummus",
      "aubergine",
      "harissa",
      "ras el hanout",
      "kikkererwten",
      "tzatziki",
      "olijven",
      "granaatappel",
      "dille",
      "koriander",
      "peterselie"
    ],
    "ingredients": [
      {
        "qty": 160,
        "unit": "g",
        "label": "pitabrood"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "falafel"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "hummus"
      },
      {
        "qty": 60,
        "unit": "g",
        "label": "olijven"
      },
      {
        "type": "divider",
        "label": "Geroosterde aubergine"
      },
      {
        "qty": 300,
        "unit": "g",
        "label": "aubergine"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "ras el hanout"
      },
      {
        "qty": 15,
        "unit": "g",
        "label": "harissa"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Krokante kikkererwten"
      },
      {
        "qty": 240,
        "unit": "g",
        "label": "kikkererwten, uitgelekt"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "gemalen komijn"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Tzatziki & afwerking"
      },
      {
        "qty": 180,
        "unit": "g",
        "label": "tzatziki met komkommer & lente-ui",
        "linkTo": "tzatziki-komkommer-lenteui"
      },
      {
        "qty": 80,
        "unit": "g",
        "label": "granaatappelpitjes"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "verse dille, fijn gesnipperd"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "verse koriander, fijn gesnipperd"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "platte peterselie, fijn gesnipperd"
      }
    ],
    "steps": [
      "Verwarm de oven voor op 200–210 °C. Meng de aubergine met olijfolie, ras el hanout, harissa en zout en rooster 30–40 minuten, tot hij helemaal zacht en mooi gekaramelliseerd is.",
      "Dep de kikkererwten zo droog mogelijk. Meng met olijfolie, komijn en zout en rooster ze mee in de oven tot ze goudbruin en krokant zijn. Schud ze tussendoor één of twee keer om.",
      "Warm de falafel en pitabroodjes volgens de verpakking op. Snijd de olijven indien nodig in grove stukken.",
      "Smeer de warme pita royaal in met hummus. Vul met geroosterde aubergine, falafel, krokante kikkererwten en olijven.",
      "Lepel er tzatziki over en werk af met granaatappelpitjes en veel fijn gesnipperde dille, koriander en platte peterselie."
    ],
    "notes": "Voor dit recept koop ik de hummus gewoon. Die van Delhaize vind ik hiervoor het beste. De kikkererwten echt goed droogdeppen voor ze de oven ingaan, anders worden ze minder krokant. Geen zin in tzatziki? De lookyoghurt van de Turkish eggs is hier ook heerlijk bij.",
    "relatedRecipes": [
      {
        "slug": "tzatziki-komkommer-lenteui",
        "label": "Tzatziki met komkommer & lente-ui"
      }
    ]
  },
  {
    "slug": "tzatziki-komkommer-lenteui",
    "kicker": "Saus",
    "type": [
      "saus",
      "bijgerecht"
    ],
    "title": "Tzatziki met komkommer & lente-ui",
    "description": "Klassieke, frisse tzatziki met yoghurt, look en gezouten komkommer. Voor de lente-ui versie gaat er gewoon een handje fijngesneden lente-ui bij.",
    "time": "± 15 min",
    "prep": 15,
    "servings": 4,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch",
      "glutenvrij"
    ],
    "ingredientsFilter": [
      "yoghurt",
      "komkommer",
      "lente-ui",
      "look"
    ],
    "ingredients": [
      {
        "qty": 150,
        "unit": "g",
        "label": "Griekse yoghurt"
      },
      {
        "qty": 1,
        "unit": "teentje",
        "label": "look, fijn gesneden"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "komkommer, fijn gesneden"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Lente-ui versie"
      },
      {
        "qty": 1,
        "unit": "handje",
        "label": "lente-ui, fijn gesneden"
      }
    ],
    "steps": [
      "Snijd de komkommer fijn, bestrooi met een snufje zout en laat even liggen zodat het vocht eruit kan trekken.",
      "Dep de komkommer daarna goed droog.",
      "Snijd de look fijn en meng met de yoghurt, de komkommer en een snufje zout. Dit is de klassieke versie.",
      "Voor de lente-ui versie meng je er gewoon een handje fijngesneden lente-ui door."
    ],
    "notes": "Geen dille, citroen of olijfolie nodig. De klassieke versie stopt na yoghurt, look, komkommer en zout; de lente-ui is gewoon een extra variant."
  },
  {
    "slug": "sushirijst",
    "kicker": "Basis",
    "type": [
      "lunch",
      "dinner"
    ],
    "title": "Sushirijst",
    "description": "Klassieke sushirijst: zacht, licht kleverig en op smaak gebracht met rijstazijn, suiker en zout.",
    "time": "± 40 min",
    "prep": 40,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [
      "vegan",
      "vegetarisch",
      "glutenvrij",
      "lactosevrij"
    ],
    "ingredientsFilter": [
      "sushirijst",
      "rijst",
      "rijstazijn",
      "suiker",
      "zout"
    ],
    "ingredients": [
      {
        "qty": 375,
        "unit": "g",
        "label": "sushirijst (kortkorrelig)"
      },
      {
        "qty": 450,
        "unit": "ml",
        "label": "water"
      },
      {
        "qty": 67.5,
        "unit": "ml",
        "label": "rijstazijn"
      },
      {
        "qty": 37.5,
        "unit": "g",
        "label": "suiker"
      },
      {
        "qty": 9,
        "unit": "g",
        "label": "zout"
      }
    ],
    "steps": [
      "Spoel de rijst 3 à 4 keer met koud water tot het water bijna helder is. Laat de rijst daarna ongeveer 10 minuten goed uitlekken.",
      "Doe de rijst samen met het water in een pan met deksel. Breng aan de kook, zet het vuur laag en laat 10 tot 12 minuten zachtjes koken.",
      "Haal de pan van het vuur en laat de rijst nog 10 minuten rusten met het deksel erop.",
      "Verwarm ondertussen de rijstazijn met de suiker en het zout tot alles volledig is opgelost. Laat niet koken.",
      "Spreid de warme rijst uit in een brede schaal. Giet het azijnmengsel erover en snijd en vouw het voorzichtig door de rijst zonder te roeren.",
      "Laat de rijst licht afkoelen tot hij handwarm is. Dan is hij klaar om sushi mee te rollen."
    ],
    "notes": "375 g rijst is mijn standaardhoeveelheid voor 2 personen. Geen sushirijst in huis? Risottorijst kan in nood, maar de textuur is minder ideaal."
  },
  {
    "slug": "turkish-eggs",
    "kicker": "Brunch",
    "type": [
      "ontbijt",
      "brunch"
    ],
    "title": "Turkish eggs met kerstomaatjes & chiliboter",
    "description": "Romige lookyoghurt met zachtgekookte eitjes, warme kerstomaatjes en pittige chiliboter.",
    "time": "± 25 min",
    "prep": 25,
    "servings": 3,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "yoghurt",
      "look",
      "ei",
      "kerstomaat",
      "boter",
      "chili",
      "olijfolie",
      "dille",
      "peterselie"
    ],
    "ingredients": [
      {
        "qty": 500,
        "unit": "g",
        "label": "Griekse yoghurt"
      },
      {
        "qty": 2,
        "unit": "teentjes",
        "label": "look"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "zout"
      },
      {
        "qty": 3,
        "unit": "st",
        "label": "eieren"
      },
      {
        "type": "divider",
        "label": "Tomaten-chiliboter"
      },
      {
        "qty": 250,
        "unit": "g",
        "label": "kerstomaatjes"
      },
      {
        "qty": 90,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 13,
        "unit": "g",
        "label": "chilivlokken"
      },
      {
        "qty": 45,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "type": "divider",
        "label": "Afwerking"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "verse dille"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "platte peterselie"
      }
    ],
    "steps": [
      "Meng de yoghurt met de fijn geraspte of geperste look en zout. Verdeel de yoghurt over een schaal of de borden.",
      "Kook de eieren 6 minuten voor een zachtgekookt eitje met een lopende dooier.",
      "Smelt de boter op middelhoog vuur en voeg de kerstomaatjes toe. Bak tot de tomaatjes zacht worden en beginnen open te barsten.",
      "Voeg de chilivlokken toe aan de boter en tomaatjes en laat kort meebakken zodat de chili zijn smaak afgeeft.",
      "Werk af met een beetje olijfolie, verse dille en platte peterselie."
    ],
    "notes": "De yoghurt mag koel blijven terwijl de tomaatjes en chiliboter warm op het bord gaan.\n\nKook de eieren 6 minuten zodat de dooier nog mooi uitloopt in de yoghurt."
  },
  {
    "slug": "komkommer-edamame",
    "kicker": "Salade",
    "type": [
      "lunch",
      "bijgerecht"
    ],
    "title": "Komkommer–edamame salade",
    "description": "Fris, knapperig en perfect als lichte lunch of bijgerecht.",
    "time": "15 min",
    "prep": 15,
    "servings": 2,
    "level": "Supersimpel",
    "dieet": [
      "vegan",
      "vegetarisch",
      "lactosevrij"
    ],
    "ingredientsFilter": [
      "komkommer",
      "edamame",
      "koriander",
      "pinda",
      "ui",
      "chili",
      "sojasaus",
      "limoen"
    ],
    "image": "assets/images/komkommer_edamame_salade.png",
    "ingredients": [
      {
        "qty": 1,
        "unit": "st",
        "label": "komkommer, in lange staafjes"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "edamame"
      },
      {
        "qty": 1,
        "unit": "handje",
        "label": "koriander"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "pinda’s, lichtjes fijngehakt"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "ui"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "chilivlokken"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 10,
        "unit": "ml",
        "label": "limoensap"
      }
    ],
    "steps": [
      "Snijd de komkommer in lange, dunne staafjes of slierten.",
      "Kook of ontdooi de edamame.",
      "Meng alles samen met de sojasaus, het limoensap en de chilivlokken.",
      "Werk af met de lichtjes fijngehakte pinda’s en koriander."
    ]
  },
  {
    "slug": "schnitzel-rosti-peperroomsaus",
    "kicker": "Comfort",
    "type": [
      "dinner"
    ],
    "title": "Schnitzel met rösti, peperroomsaus & appelmoes",
    "description": "Krokante schnitzel met rösti’s, romige peperroomsaus, appelmoes en een fris slaatje met limoenpeperdressing.",
    "time": "± 40 min",
    "prep": 40,
    "servings": 1,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "schnitzel",
      "aardappel",
      "room",
      "peper",
      "appel",
      "sla",
      "spinazie",
      "tomaat",
      "komkommer",
      "lente-ui",
      "limoen",
      "citroen"
    ],
    "image": "assets/images/schnitzel-rosti.PNG",
    "ingredients": [
      {
        "qty": 1,
        "unit": "st",
        "label": "schnitzel"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "ei"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "bloem"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "panko of paneermeel"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout"
      },
      {
        "qty": null,
        "unit": "",
        "label": "peper"
      },
      {
        "qty": null,
        "unit": "",
        "label": "boter of olie om te bakken"
      },
      {
        "type": "divider",
        "label": "Rösti"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "aardappel"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout"
      },
      {
        "qty": null,
        "unit": "",
        "label": "boter of olie om de rösti’s te bakken"
      },
      {
        "type": "divider",
        "label": "Peperroomsaus"
      },
      {
        "qty": 100,
        "unit": "ml",
        "label": "room"
      },
      {
        "qty": 1,
        "unit": "g",
        "label": "grof gemalen zwarte peper"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "groene peperbolletjes, optioneel"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "mosterd"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Appelmoes"
      },
      {
        "qty": 75,
        "unit": "g",
        "label": "appelmoes"
      },
      {
        "type": "divider",
        "label": "Slaatje"
      },
      {
        "qty": 1,
        "unit": "hand",
        "label": "sla"
      },
      {
        "qty": 1,
        "unit": "hand",
        "label": "verse spinazie"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "tomaat"
      },
      {
        "qty": 0.25,
        "unit": "st",
        "label": "komkommer"
      },
      {
        "qty": 1,
        "unit": "stengel",
        "label": "lente-ui"
      },
      {
        "type": "divider",
        "label": "Vinaigrette"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "mayonaise"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": null,
        "unit": "",
        "label": "limoenpeper"
      },
      {
        "type": "divider",
        "label": "Afwerking"
      },
      {
        "qty": 0.25,
        "unit": "st",
        "label": "citroen, als garnituur"
      }
    ],
    "steps": [
      "Begin met de rösti’s. Rasp de aardappel grof en knijp er zoveel mogelijk vocht uit. Meng met een snuf zout.",
      "Vorm kleine platte rösti’s en bak ze in boter of olie op middelhoog vuur tot ze aan beide kanten goudbruin en krokant zijn.",
      "Kruid de schnitzel met zout en peper.",
      "Haal de schnitzel eerst door de bloem, vervolgens door het losgeklopte ei en ten slotte door de panko of het paneermeel.",
      "Bak de schnitzel in een royale hoeveelheid boter of olie tot de korst goudbruin en krokant is en het vlees gaar is.",
      "Maak de peperroomsaus in dezelfde pan. Verwijder eventueel overtollig bakvet, maar laat de aanbaksels zitten.",
      "Voeg de room, zwarte peper, eventueel groene peperbolletjes en mosterd toe. Laat zachtjes inkoken tot een romige saus. Proef en kruid indien nodig bij met zout.",
      "Maak het slaatje door sla, spinazie, tomaat, komkommer en fijngesneden lente-ui te mengen.",
      "Meng voor de dressing de mayonaise met olijfolie en limoenpeper. Voeg eventueel een klein scheutje water toe als de dressing te dik is.",
      "Meng de dressing vlak voor het serveren door het slaatje.",
      "Serveer de schnitzel met de krokante rösti’s, peperroomsaus, appelmoes en het frisse slaatje. Werk af met een stukje citroen."
    ],
    "notes": "Bak de schnitzel in voldoende vet zodat de korst mooi krokant en luchtig wordt. Serveer de citroen apart zodat je die vlak voor het eten over de schnitzel kan uitknijpen."
  },
  {
    "slug": "beef-tataki",
    "kicker": "Starter",
    "type": [
      "voorgerecht",
      "tapas"
    ],
    "title": "Beef tataki",
    "description": "Kort aangebakken rundvlees met een frisse, zoute dressing van soja, limoen en sesam. Rosé vanbinnen, veel smaak erbuiten.",
    "time": "± 25 min + rusttijd",
    "prep": 25,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "rundvlees",
      "sojasaus",
      "limoen",
      "rijstazijn",
      "sesamolie",
      "look",
      "gember",
      "lente-ui",
      "sesam"
    ],
    "image": "assets/images/beef-tataki.png",
    "ingredients": [
      {
        "qty": 250,
        "unit": "g",
        "label": "rundvlees, bv. ossenhaas of entrecote"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zwarte peper"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "neutrale olie om te bakken"
      },
      {
        "type": "divider",
        "label": "Dressing"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "rijstazijn"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "limoen, sap"
      },
      {
        "qty": 5,
        "unit": "ml",
        "label": "sesamolie"
      },
      {
        "qty": 7,
        "unit": "g",
        "label": "honing"
      },
      {
        "qty": 0.5,
        "unit": "teentje",
        "label": "look, fijn geraspt"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "verse gember, fijn geraspt"
      },
      {
        "type": "divider",
        "label": "Afwerking"
      },
      {
        "qty": 2,
        "unit": "teentjes",
        "label": "look, in dunne schijfjes"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "neutrale olie, om de look te frituren"
      },
      {
        "qty": 1,
        "unit": "stengel",
        "label": "lente-ui"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "sesamzaad"
      },
      {
        "qty": null,
        "unit": "",
        "label": "koriander, optioneel"
      },
      {
        "qty": 0.25,
        "unit": "st",
        "label": "limoen, als garnituur"
      }
    ],
    "steps": [
      "Haal het rundvlees ongeveer 20 minuten voor het bakken uit de koelkast en dep het goed droog.",
      "Kruid rondom met zout en zwarte peper.",
      "Verhit een pan zeer heet met een klein beetje neutrale olie.",
      "Schroei het vlees kort en krachtig aan alle kanten dicht. Reken ongeveer 30–45 seconden per zijde: de buitenkant moet mooi kleuren terwijl de binnenkant vrijwel rauw blijft.",
      "Haal het vlees onmiddellijk uit de pan en laat het volledig afkoelen. Leg het daarna eventueel 10–15 minuten in de koelkast zodat je het makkelijker dun kunt snijden.",
      "Meng ondertussen de sojasaus, rijstazijn, limoensap, sesamolie, honing, look en gember tot een dressing.",
      "Snijd de beef met een scherp mes in zo dun mogelijke plakjes, dwars op de draad.",
      "Snijd de look in dunne schijfjes. Verhit de neutrale olie in een klein pannetje en frituur de look kort tot licht goudbruin en krokant. Laat uitlekken op keukenpapier.",
      "Schik de plakjes beef op een bord en lepel de dressing erover.",
      "Snijd de lente-ui fijn en strooi samen met het sesamzaad en de krokante gefrituurde look over het vlees.",
      "Werk eventueel af met koriander en serveer met een stukje limoen."
    ],
    "notes": "De pan moet echt heet zijn: het doel is een donkere, gekaramelliseerde buitenkant terwijl het midden rood blijft.\n\nLaat het vlees na het bakken goed afkoelen voor je het snijdt.\n\nFrituur de look maar tot licht goudbruin: hij kleurt nog wat verder na zodra hij uit de olie komt."
  },
  {
    "slug": "ceviche-tostada-mango-avocado-jalapeno-mayo",
    "kicker": "Starter",
    "type": [
      "voorgerecht",
      "tapas"
    ],
    "title": "Ceviche tostada met mango–avocado salsa & jalapeño mayo",
    "description": "Krokante tostada met frisse ceviche, zoete mango, romige avocado en pittige jalapeño mayo.",
    "time": "± 30 min",
    "prep": 30,
    "servings": 1,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "wrap",
      "vis",
      "mango",
      "avocado",
      "rode ui",
      "jalapeno",
      "mayonaise",
      "koriander",
      "limoen"
    ],
    "image": "assets/images/ceviche-tostada.PNG",
    "ingredients": [
      {
        "qty": 1,
        "unit": "st",
        "label": "wrap"
      },
      {
        "qty": 10,
        "unit": "ml",
        "label": "maïsolie"
      },
      {
        "type": "divider",
        "label": "Mango-avocadosalsa"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "mango"
      },
      {
        "qty": 0.2,
        "unit": "st",
        "label": "avocado"
      },
      {
        "qty": 0.1,
        "unit": "st",
        "label": "rode ui"
      },
      {
        "qty": 2,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 0.2,
        "unit": "st",
        "label": "limoen (sap)"
      },
      {
        "type": "divider",
        "label": "Jalapeñomayo"
      },
      {
        "qty": 15,
        "unit": "g",
        "label": "mayonaise"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "jalapeño"
      },
      {
        "qty": 1,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "type": "divider",
        "label": "Ceviche"
      },
      {
        "qty": 40,
        "unit": "g",
        "label": "vis"
      },
      {
        "qty": 0.3,
        "unit": "st",
        "label": "limoen (sap)"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "koriander"
      },
      {
        "qty": 0.5,
        "unit": "g",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Afwerking"
      },
      {
        "qty": 1,
        "unit": "g",
        "label": "koriander, voor afwerking"
      },
      {
        "qty": 0.25,
        "unit": "st",
        "label": "limoen, als garnituur"
      }
    ],
    "steps": [
      "Maak eerst de tostada. Snijd of duw de wrap in de gewenste vorm en bak of frituur hem in de maïsolie tot hij goudbruin en krokant is. Laat uitlekken.",
      "Maak de salsa door mango, avocado en rode ui fijn te snijden. Meng met olijfolie en limoensap.",
      "Maak de jalapeño mayo door de jalapeño fijn te hakken of glad te mixen met de mayonaise en olijfolie.",
      "Snijd de vis in kleine blokjes voor de ceviche.",
      "Meng de vis met limoensap, koriander en zout en laat 10–15 minuten marineren in de koelkast.",
      "Lepel wat jalapeño mayo op de tostada.",
      "Verdeel daarover de mango–avocado salsa.",
      "Werk af met de ceviche en serveer meteen.",
      "Werk eventueel af met nog een klein beetje koriander en serveer met een partje limoen."
    ],
    "notes": "Serveer meteen zodat de tostada krokant blijft. Gebruik voor de ceviche verse vis die geschikt is om rauw te eten.\n\nVertrouw je rauwe vis niet helemaal? Gebakken vis is hier ook heel lekker, bijvoorbeeld zalm of kabeljauw. Bak de vis apart en gebruik de limoenmengeling dan als fris sausje in plaats van als marinade."
  },
  {
    "slug": "iberico-croqueta",
    "kicker": "Tapas",
    "type": [
      "tapas",
      "voorgerecht"
    ],
    "title": "Ibérico croqueta",
    "description": "Romige croqueta met Ibérico, Parmezaan en een krokant laagje panko.",
    "time": "± 45 min + opstijven",
    "prep": 45,
    "servings": 1,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "bloem",
      "boter",
      "melk",
      "iberico",
      "panko",
      "parmezaan",
      "ei"
    ],
    "image": "assets/images/croquetta.JPG",
    "ingredients": [
      {
        "qty": 3,
        "unit": "g",
        "label": "bloem"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "melk"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "Ibérico"
      },
      {
        "qty": 2.5,
        "unit": "g",
        "label": "Parmezaan"
      },
      {
        "qty": 0.2,
        "unit": "g",
        "label": "peper"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Panering"
      },
      {
        "qty": 0.3,
        "unit": "st",
        "label": "ei"
      },
      {
        "qty": 4,
        "unit": "g",
        "label": "panko"
      }
    ],
    "steps": [
      "Smelt de boter in een pan en voeg de bloem toe. Laat kort garen terwijl je blijft roeren.",
      "Voeg de melk beetje bij beetje toe en roer tot een dikke, gladde béchamel ontstaat.",
      "Meng de fijngesneden Ibérico en Parmezaan erdoor en kruid met peper en eventueel een beetje zout.",
      "Laat het mengsel volledig afkoelen en opstijven in de koelkast.",
      "Vorm kleine croqueta’s van het stevige mengsel.",
      "Haal ze door het losgeklopte ei en vervolgens door de panko.",
      "Frituur tot de buitenkant goudbruin en krokant is."
    ]
  },
  {
    "slug": "dadeltaart",
    "kicker": "Dessert",
    "title": "Dadeltaart met karamel",
    "description": "Zachte, sticky dadeltaart met warme karamel. Rijk, smeuïg en gevaarlijk makkelijk om nog een stukje van te nemen.",
    "time": "± 45–60 min",
    "prep": 60,
    "servings": 24,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "dadels",
      "bruine suiker",
      "boter",
      "ei",
      "bloem",
      "room",
      "vanille"
    ],
    "image": "assets/images/dadeltaart.jpg",
    "ingredients": [
      {
        "qty": 448,
        "unit": "g",
        "label": "dadels"
      },
      {
        "qty": 1.6,
        "unit": "zakjes",
        "label": "bakpoeder"
      },
      {
        "qty": 400,
        "unit": "ml",
        "label": "kokend water"
      },
      {
        "qty": 64,
        "unit": "g",
        "label": "bruine suiker"
      },
      {
        "qty": 128,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 3.2,
        "unit": "st",
        "label": "eieren"
      },
      {
        "qty": 296,
        "unit": "g",
        "label": "zelfrijzende bloem"
      },
      {
        "type": "divider",
        "label": "Karamel"
      },
      {
        "qty": 88,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 288,
        "unit": "g",
        "label": "bruine suiker"
      },
      {
        "qty": 144,
        "unit": "ml",
        "label": "room"
      },
      {
        "qty": 96,
        "unit": "ml",
        "label": "room"
      },
      {
        "qty": 1.6,
        "unit": "zakjes",
        "label": "vanillesuiker"
      }
    ],
    "steps": [
      "Snijd de dadels fijn en doe ze in een kom met het bakpoeder.",
      "Giet het kokende water over de dadels en laat even weken tot ze zacht zijn.",
      "Klop de boter met de bruine suiker tot een romig mengsel.",
      "Voeg de eieren één voor één toe en meng goed.",
      "Meng de zachte dadels en het weekwater door het beslag.",
      "Spatel de zelfrijzende bloem erdoor tot alles net gemengd is.",
      "Giet het beslag in een ingevette bakvorm en bak tot de taart gaar en mooi goudbruin is.",
      "Maak ondertussen de karamel door boter en bruine suiker samen te verwarmen.",
      "Voeg de room toe en laat zachtjes koken tot een gladde, dikke karamelsaus ontstaat.",
      "Voeg de vanillesuiker toe en roer goed door.",
      "Serveer de dadeltaart warm of lauwwarm met de karamel."
    ]
  },
  {
    "slug": "empanada-gehakt-feta",
    "kicker": "Empanada",
    "title": "Empanada met gehakt, feta & za’atar",
    "description": "Boterig, krokant empanadadeeg gevuld met gekruid gehakt, rode ui, feta en za’atar.",
    "time": "± 60 min + rusttijd",
    "prep": 60,
    "servings": 1,
    "level": "Even werk",
    "dieet": [],
    "ingredientsFilter": [
      "bloem",
      "ei",
      "boter",
      "feta",
      "gehakt",
      "rode ui",
      "za'atar"
    ],
    "image": "assets/images/empanada.png",
    "ingredients": [
      {
        "qty": 41.7,
        "unit": "g",
        "label": "bloem"
      },
      {
        "qty": 0.2,
        "unit": "st",
        "label": "ei"
      },
      {
        "qty": 20.8,
        "unit": "g",
        "label": "koude boter"
      },
      {
        "qty": 9,
        "unit": "g",
        "label": "koud water"
      },
      {
        "qty": 1,
        "unit": "g",
        "label": "zout"
      },
      {
        "qty": 1,
        "unit": "ml",
        "label": "azijn"
      },
      {
        "type": "divider",
        "label": "Vulling"
      },
      {
        "qty": 25,
        "unit": "g",
        "label": "feta"
      },
      {
        "qty": 50,
        "unit": "g",
        "label": "gehakt"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "rode ui"
      },
      {
        "qty": 1.5,
        "unit": "g",
        "label": "za’atar"
      }
    ],
    "steps": [
      "Zorg dat de boter, het water en liefst ook de kom goed koud zijn. Het deeg moet tijdens het hele proces zo koud mogelijk blijven.",
      "Meng de bloem met het zout. Snijd de koude boter in kleine blokjes en werk ze kort door de bloem. Er mogen nog kleine stukjes boter zichtbaar blijven.",
      "Meng het ei, koude water en de azijn en voeg dit beetje bij beetje toe aan de bloem. Meng enkel tot het deeg net samenkomt. Niet lang kneden.",
      "Vorm het deeg tot een platte schijf, wikkel het in en laat minstens 30 minuten rusten in de koelkast.",
      "Maak ondertussen de vulling. Snijd de rode ui fijn en bak samen met het gehakt tot het vlees gaar is en de ui zacht is.",
      "Voeg de za’atar toe en laat de vulling volledig afkoelen. Meng daarna de verkruimelde feta erdoor.",
      "Haal het koude deeg uit de koelkast en rol het op een licht bebloemd werkvlak uit. Draai het deeg tijdens het uitrollen regelmatig een kwartslag. Zo rol je het gelijkmatig uit en voorkom je dat het aan het werkvlak blijft kleven.",
      "Werk snel zodat de boter koud blijft. Voelt het deeg zacht, vettig of plakkerig aan, leg het dan opnieuw 10–15 minuten in de koelkast voordat je verdergaat.",
      "Rol het deeg uit tot ongeveer 2–3 mm dik en steek of snijd er cirkels uit.",
      "Leg de afgekoelde vulling op één helft van iedere deegcirkel. Laat rondom voldoende rand vrij.",
      "Maak de rand eventueel licht vochtig, vouw het deeg dicht en druk de randen stevig aan. Werk de rand af met een vork of plooi hem tot een klassieke empanadarand.",
      "Leg de gevormde empanada’s nog even in de koelkast terwijl de oven voorverwarmt. Koud deeg dat een hete oven ingaat geeft het beste resultaat.",
      "Bestrijk de bovenkant eventueel met losgeklopt ei en bak goudbruin in een hete oven."
    ],
    "notes": "Hou het deeg koud. Draai het tijdens het uitrollen regelmatig een kwartslag en voeg zo weinig mogelijk extra bloem toe. Zodra de boter zacht begint te worden: stop en zet het deeg opnieuw koud."
  },
  {
    "slug": "avocado-mango-salade",
    "kicker": "Salade",
    "type": [
      "lunch",
      "bijgerecht"
    ],
    "title": "Avocado–mango salade",
    "description": "Frisse avocado en mango met limoen, koriander, lente-ui en crunch. Serveren met huisgemaakte chiliolie.",
    "time": "10 min",
    "prep": 10,
    "servings": 1,
    "level": "Supersimpel",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "avocado",
      "mango",
      "limoen",
      "koriander",
      "pinda",
      "lente-ui",
      "chiliolie"
    ],
    "image": "assets/images/avocado-mango-salade.PNG",
    "ingredients": [
      {
        "qty": 0.3,
        "unit": "st",
        "label": "avocado"
      },
      {
        "qty": 40,
        "unit": "g",
        "label": "mango"
      },
      {
        "qty": 0.1,
        "unit": "st",
        "label": "limoen"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "koriander"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "pinda’s"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "fried onions"
      },
      {
        "qty": 0.3,
        "unit": "stengel",
        "label": "lente-ui"
      },
      {
        "type": "divider",
        "label": "Afwerking"
      },
      {
        "qty": 10,
        "unit": "ml",
        "label": "huisgemaakte chiliolie",
        "linkTo": "chiliolie"
      }
    ],
    "steps": [
      "Snijd de avocado en mango in kleine blokjes.",
      "Snijd de lente-ui fijn en hak de koriander grof.",
      "Meng avocado, mango, lente-ui en koriander voorzichtig door elkaar.",
      "Knijp de limoen erover uit.",
      "Werk af met pinda’s en fried onions.",
      "Werk af met de huisgemaakte chiliolie en serveer meteen."
    ],
    "notes": "De chiliolie maakt dit gerecht af: pittig, zout, zuur en licht zoet tegenover de romige avocado en zoete mango."
  },
  {
    "slug": "chiliolie",
    "kicker": "Saus",
    "type": [
      "saus"
    ],
    "title": "Chiliolie",
    "description": "Pittige, hartige chiliolie met sesam, look, soja en een beetje zoet. Goed op zowat alles.",
    "time": "15 min",
    "prep": 15,
    "servings": 1,
    "level": "Supersimpel",
    "dieet": [],
    "ingredientsFilter": [
      "chili",
      "sesam",
      "look",
      "zonnebloemolie",
      "sojasaus",
      "rijstazijn",
      "honing",
      "oestersaus",
      "sesamolie"
    ],
    "image": "assets/images/chilliolie.jpg",
    "ingredients": [
      {
        "qty": 0.4,
        "unit": "g",
        "label": "chiliflakes"
      },
      {
        "qty": 0.3,
        "unit": "g",
        "label": "sesamzaad"
      },
      {
        "qty": 0.1,
        "unit": "teentje",
        "label": "look"
      },
      {
        "qty": 0.4,
        "unit": "g",
        "label": "suiker"
      },
      {
        "qty": 10,
        "unit": "ml",
        "label": "zonnebloemolie"
      },
      {
        "type": "divider",
        "label": "Afwerking"
      },
      {
        "qty": 1.5,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 0.8,
        "unit": "ml",
        "label": "rijstazijn"
      },
      {
        "qty": 0.5,
        "unit": "ml",
        "label": "honing"
      },
      {
        "qty": 0.3,
        "unit": "ml",
        "label": "oestersaus"
      },
      {
        "qty": 0.3,
        "unit": "ml",
        "label": "sesamolie"
      }
    ],
    "steps": [
      "Doe de chiliflakes, het sesamzaad, de fijngesneden of geperste look en de suiker in een hittebestendige kom.",
      "Verwarm de zonnebloemolie tot ze goed heet is, maar niet begint te roken.",
      "Giet de hete olie voorzichtig over het chilimengsel. Het geheel moet onmiddellijk beginnen sissen.",
      "Laat kort afkoelen.",
      "Meng de sojasaus, rijstazijn, honing, oestersaus en sesamolie erdoor.",
      "Proef en stuur indien nodig bij met extra zuur, zout of zoet.",
      "Laat volledig afkoelen en bewaar afgesloten in de koelkast."
    ],
    "notes": "Gebruik als dressing of afwerking bij onder andere de avocado–mango salade."
  },
  {
    "slug": "rode curry-miso noedel bowl",
    "kicker": "Noedels",
    "title": "Ramen bowl",
    "description": "Romige kokos-miso ramen met rode curry, gehakt of tofu en vooral heel veel toppings naar keuze.",
    "time": "25–30 min",
    "prep": 30,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [
      "flexibel"
    ],
    "ingredientsFilter": [
      "noedels",
      "gehakt",
      "tofu",
      "miso",
      "rode curry",
      "kokosmelk",
      "sojasaus",
      "sugarsnaps",
      "paksoi",
      "lente-ui",
      "koriander",
      "limoen",
      "sesam",
      "edamame",
      "komkommer",
      "pinda",
      "chili",
      "ei"
    ],
    "image": "assets/images/ramen-bowl.PNG",
    "ingredients": [
      {
        "qty": null,
        "unit": "",
        "label": "gehakt of tofu"
      },
      {
        "qty": null,
        "unit": "",
        "label": "teriyakisaus"
      },
      {
        "type": "divider",
        "label": "Bouillon"
      },
      {
        "qty": 18,
        "unit": "g",
        "label": "miso"
      },
      {
        "qty": 15,
        "unit": "g",
        "label": "rode currypasta"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": null,
        "unit": "",
        "label": "kokosmelk"
      },
      {
        "qty": null,
        "unit": "",
        "label": "noedels"
      },
      {
        "type": "divider",
        "label": "Groenten & afwerking"
      },
      {
        "qty": null,
        "unit": "",
        "label": "sugarsnaps"
      },
      {
        "qty": null,
        "unit": "",
        "label": "paksoi"
      },
      {
        "qty": null,
        "unit": "",
        "label": "lente-ui"
      },
      {
        "qty": null,
        "unit": "",
        "label": "koriander"
      },
      {
        "qty": null,
        "unit": "",
        "label": "limoen"
      },
      {
        "qty": null,
        "unit": "",
        "label": "sesamzaad"
      },
      {
        "qty": null,
        "unit": "",
        "label": "edamame"
      },
      {
        "qty": null,
        "unit": "",
        "label": "komkommer"
      },
      {
        "qty": null,
        "unit": "",
        "label": "pinda’s"
      },
      {
        "qty": null,
        "unit": "",
        "label": "chilivlokken"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zachtgekookt ei"
      }
    ],
    "steps": [
      "Bak het gehakt of de tofu aan in een hete pan met een beetje teriyakisaus.",
      "Bereid ondertussen de toppings voor. Gebruik wat je in huis hebt: sugarsnaps, paksoi, lente-ui, koriander, limoen, sesamzaad, edamame, komkommer, pinda’s, chilivlokken en/of een zachtgekookt eitje.",
      "Meng de miso, rode currypasta en sojasaus in een kookpot en verwarm kort samen.",
      "Giet de kokosmelk erbij, roer glad en verwarm tot de bouillon zachtjes begint te koken.",
      "Voeg de noedels toe en laat ze rechtstreeks in de kokosbouillon garen.",
      "Verdeel de noedels en bouillon over kommen. Voeg het gehakt of de tofu toe en werk af met zoveel toppings als je zin in hebt."
    ],
    "notes": "Dit is vooral een koelkast-opmaak-ramen: de kokos-miso-currybasis blijft hetzelfde, de toppings zijn volledig vrij."
  },
  {
    "slug": "vietnamese-spring-rolls",
    "kicker": "Street food",
    "type": [
      "lunch",
      "dinner"
    ],
    "title": "Vietnamese spring rolls",
    "description": "Fris, knapperig en licht, met warme vullingen, kruiden en crunch. Zelf rollen, zelf kiezen.",
    "time": "40 min",
    "prep": 40,
    "servings": 2,
    "level": "Sociaal",
    "dieet": [
      "flexibel"
    ],
    "ingredientsFilter": [
      "rijstpapier",
      "scampi",
      "kip",
      "champignon",
      "tofu",
      "vermicelli",
      "komkommer",
      "wortel",
      "avocado",
      "radijs",
      "koriander",
      "lente-ui",
      "fried onions",
      "vissaus",
      "limoen",
      "chili",
      "suiker",
      "water",
      "look",
      "rijstazijn",
      "pinda",
      "edamame",
      "zeewier"
    ],
    "image": "assets/images/vietnamese-spring-rolls.PNG",
    "ingredients": [
      {
        "type": "divider",
        "label": "Basis"
      },
      {
        "qty": 8,
        "unit": "vellen",
        "label": "rijstpapier"
      },
      {
        "qty": 100,
        "unit": "g",
        "label": "vermicelli glasnoedels"
      },
      {
        "type": "divider",
        "label": "Scampi"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "scampi’s"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "sesamolie"
      },
      {
        "qty": 1,
        "unit": "teentje",
        "label": "look, fijngehakt"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "zoete sojasaus"
      },
      {
        "type": "divider",
        "label": "Kip & champignons"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "kip, fijngesneden"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "champignons, fijngesneden"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 5,
        "unit": "ml",
        "label": "sriracha"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "sesamolie"
      },
      {
        "type": "divider",
        "label": "Groenten & kruiden"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "wortels, julienne"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "komkommer, in linten"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "avocado, in plakjes"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "rode ui, fijn gesneden"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "lente-ui, fijn"
      },
      {
        "qty": 1,
        "unit": "hand",
        "label": "verse koriander"
      },
      {
        "qty": 100,
        "unit": "g",
        "label": "edamame, gekookt of ontdooid"
      },
      {
        "qty": 80,
        "unit": "g",
        "label": "zeewiersalade"
      },
      {
        "type": "divider",
        "label": "Crunch"
      },
      {
        "qty": 1,
        "unit": "hand",
        "label": "fried onions"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "pinda’s, grof gehakt"
      },
      {
        "type": "divider",
        "label": "Ingelegde radijs"
      },
      {
        "qty": 6,
        "unit": "st",
        "label": "radijsjes, in dunne plakjes"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "rijstazijn"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "water"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "suiker"
      },
      {
        "qty": 1,
        "unit": "g",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Nước chấm – saus"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "water"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "vissaus"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "vers limoensap"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "suiker"
      },
      {
        "qty": 1,
        "unit": "teentje",
        "label": "look, heel fijn gehakt of geraspt"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "verse chili, heel fijn gesneden"
      },
      {
        "type": "divider",
        "label": "Condiments"
      },
      {
        "qty": null,
        "unit": "",
        "label": "sriracha"
      }
    ],
    "steps": [
      "Marineer de scampi’s met sesamolie, look en zoete sojasaus. Bak kort en heet.",
      "Marineer kip en champignons met sojasaus, sriracha en sesamolie. Bak goudbruin.",
      "Kook de vermicelli volgens de verpakking en spoel koud.",
      "Snijd alle rauwe groenten en zet alles apart klaar op tafel. Kook of ontdooi de edamame en zet ook de zeewiersalade klaar.",
      "Maak de ingelegde radijs: meng 30 ml rijstazijn met 30 ml water, 10 g suiker en 1 g zout. Roer tot suiker en zout grotendeels opgelost zijn, voeg de dun gesneden radijs toe en laat minstens 15–20 minuten trekken.",
      "Maak de nước chấm: roer de suiker eerst los in het water. Voeg vissaus en limoensap toe en meng goed. Roer daarna de heel fijn gehakte look en chili erdoor. Proef: hij moet tegelijk zout, zuur, lichtzoet en pittig zijn.",
      "Week een vel rijstpapier kort in warm water.",
      "Beleg met noedels, groenten, kruiden en een warme vulling naar keuze.",
      "Werk af met koriander en fried onions voor crunch.",
      "Rol strak op en serveer meteen.",
      "Zet de sriracha apart op tafel als extra condiment. Gebruik de fried onions en grof gehakte pinda’s als crunch."
    ],
    "options": [
      "Zoetzure saus als extra dip",
      "Hoisin",
      "Sriracha-mayo",
      "Wasabi-mayo"
    ],
    "variations": [
      "Vervang kip en scampi’s door gebakken tofu voor een vegetarische versie",
      "Extra kruiden: munt of Thaise basilicum"
    ],
    "detailImage": "assets/images/vietnamese-springroll-stappenplan.png",
    "detailImageAlt": "Stappenplan om Vietnamese spring rolls te rollen"
  },
  {
    "slug": "pasta-ragu",
    "kicker": "Pasta",
    "type": [
      "dinner"
    ],
    "title": "Pasta ragù",
    "description": "Traag gegaarde klassieker voor echte comfortmomenten.",
    "time": "2 uur",
    "prep": 120,
    "servings": 4,
    "level": "Comfort",
    "dieet": [],
    "ingredientsFilter": [
      "pasta",
      "rundvlees",
      "tomaat",
      "ui",
      "look",
      "wortel",
      "selder",
      "parmezaan"
    ],
    "image": "assets/images/pasta-ragu.PNG",
    "ingredients": [
      {
        "qty": 400,
        "unit": "g",
        "label": "rundergehakt"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "ui"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "wortel"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "selderstengels"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "lookteentjes"
      },
      {
        "qty": 800,
        "unit": "g",
        "label": "tomaten uit blik"
      }
    ],
    "steps": [
      "Fruit ui, wortel en selder.",
      "Voeg gehakt toe en bak rul.",
      "Doe tomaten erbij en laat zachtjes sudderen.",
      "Serveer met pasta en parmezaan."
    ]
  },
  {
    "slug": "pitta-kip-pindasaus",
    "kicker": "Thai-inspired",
    "type": [
      "dinner",
      "lunch"
    ],
    "title": "Pita met Thaise kip, komkommer & kokos-pindasaus",
    "description": "Hard gegrilde, gemarineerde Thaise kip met frisse komkommer, romige kokos-pindasaus, kruiden en limoen op warme pita.",
    "time": "± 40 min + marineren",
    "prep": 40,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "pita",
      "kip",
      "pinda",
      "kokosmelk",
      "komkommer",
      "limoen",
      "look",
      "gember",
      "sojasaus",
      "sriracha",
      "koriander",
      "lente-ui",
      "rode ui"
    ],
    "image": "assets/images/pitta-kip-pindasaus.PNG",
    "ingredients": [
      {
        "qty": 2,
        "unit": "st",
        "label": "pitabroodjes"
      },
      {
        "type": "divider",
        "label": "Thaise kip"
      },
      {
        "qty": 300,
        "unit": "g",
        "label": "kipdijfilet"
      },
      {
        "qty": 20,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 10,
        "unit": "ml",
        "label": "limoensap"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "honing"
      },
      {
        "qty": 1,
        "unit": "teentje",
        "label": "look, fijn geraspt"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "verse gember, fijn geraspt"
      },
      {
        "qty": 5,
        "unit": "ml",
        "label": "sesamolie"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "sriracha"
      },
      {
        "type": "divider",
        "label": "Kokos-pindasaus"
      },
      {
        "qty": 60,
        "unit": "g",
        "label": "pindakaas"
      },
      {
        "qty": 100,
        "unit": "ml",
        "label": "kokosmelk"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 10,
        "unit": "ml",
        "label": "limoensap"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "honing"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "sriracha (naar smaak)"
      },
      {
        "type": "divider",
        "label": "Komkommer & afwerking"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "komkommer, heel fijn gesneden"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "rode ui, heel fijn gesneden"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "lente-ui, fijn gesneden"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "verse koriander, grof gehakt"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "pinda’s, grof gehakt"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "limoen, in partjes"
      }
    ],
    "steps": [
      "Meng de sojasaus, limoensap, honing, look, gember, sesamolie en sriracha. Meng de kip erdoor en laat bij voorkeur minstens 30 minuten marineren.",
      "Meng voor de kokos-pindasaus de pindakaas met kokosmelk, sojasaus, limoensap, honing en sriracha (naar smaak). Verwarm zachtjes en roer glad. Voeg eventueel een klein scheutje water toe als de saus te dik is.",
      "Snijd de komkommer en rode ui heel fijn en meng met de lente-ui en een deel van de koriander. Hou dit fris en koud.",
      "Verhit een grillpan of gewone pan zeer heet. Bak de kip hard aan zodat ze mooi donker en gekaramelliseerd wordt aan de buitenkant en gaar maar sappig blijft vanbinnen.",
      "Warm of grill de pitabroodjes kort.",
      "Lepel een royale laag kokos-pindasaus op de pita, leg de gegrilde kip erop en verdeel de frisse komkommer erover.",
      "Werk af met grof gehakte pinda’s, de rest van de koriander en een partje limoen."
    ],
    "notes": "Kipdijfilet werkt hier beter dan kipfilet omdat hij sappiger blijft bij hard grillen.\n\nDe komkommer moet echt fris en fijn gesneden blijven: dat contrast met de warme kip en romige pindasaus maakt het gerecht.\n\nDe kip mag behoorlijk donker kleuren aan de buitenkant. Dat gegrilde, licht rokerige karakter is net de bedoeling."
  },
  {
    "slug": "bietello-tonato",
    "kicker": "Vooraf",
    "type": [
      "voorgerecht",
      "lunch"
    ],
    "title": "Bietello tonato",
    "description": "Aards, romig en perfect in balans.",
    "time": "20 min",
    "prep": 20,
    "servings": 2,
    "level": "Supersimpel",
    "dieet": [],
    "ingredientsFilter": [
      "rode biet",
      "tonijn",
      "mayonaise",
      "kappertjes",
      "citroen",
      "olijfolie"
    ],
    "image": "assets/images/bietello-tonato.png",
    "ingredients": [
      {
        "qty": 2,
        "unit": "st",
        "label": "gekookte rode bieten"
      },
      {
        "qty": 1,
        "unit": "blik",
        "label": "tonijn"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "mayonaise"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "kappertjes"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "citroen"
      }
    ],
    "steps": [
      "Snij de bieten in plakken.",
      "Mix tonijn, mayonaise en citroensap.",
      "Serveer de saus over de bieten en werk af met kappertjes."
    ]
  },
  {
    "slug": "miso-champignon-pasta",
    "kicker": "Pasta",
    "type": [
      "dinner"
    ],
    "title": "Miso–champignon pasta",
    "description": "Romig, hartig en diep umami – met miso, spinazie en een snuifje lef.",
    "time": "30 min",
    "prep": 30,
    "servings": 2,
    "level": "Comfort",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "pasta",
      "champignon",
      "miso",
      "spinazie",
      "ui",
      "look",
      "room",
      "sojasaus",
      "pecorino",
      "parmezaan"
    ],
    "image": "assets/images/miso-champignon-pasta.png",
    "ingredients": [
      {
        "qty": 200,
        "unit": "g",
        "label": "pasta"
      },
      {
        "qty": 350,
        "unit": "g",
        "label": "champignons, in plakjes"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "ui, fijngehakt"
      },
      {
        "qty": 1,
        "unit": "teentje",
        "label": "look, fijngehakt"
      },
      {
        "qty": 2,
        "unit": "handen",
        "label": "verse spinazie"
      },
      {
        "qty": 1,
        "unit": "zakje",
        "label": "miso soup (bouillon)"
      },
      {
        "qty": 200,
        "unit": "ml",
        "label": "room"
      },
      {
        "qty": 60,
        "unit": "g",
        "label": "Parmezaan & pecorino (half/half), vers geraspt"
      }
    ],
    "steps": [
      "Snipper de ui fijn en bak glazig in olijfolie.",
      "Voeg de spinazie toe en laat slinken. Doe de look erbij en bak kort mee.",
      "Snijd de champignons in plakjes en bak mee tot ze goudbruin en sappig zijn.",
      "Voeg de room en het zakje miso soup toe en laat zachtjes stoven.",
      "Meng de helft van de geraspte Parmezaan/pecorino door de saus.",
      "Kook de pasta al dente en meng alles goed onder elkaar.",
      "Proef en stuur bij: eventueel extra look, een scheutje sojasaus of een snuifje chili.",
      "Werk af met extra vers geraspte Parmezaan/pecorino en eventueel gebakken spekblokjes."
    ],
    "notes": "Dit gerecht leeft van proeven en bijsturen. Umami is geen exacte wetenschap."
  },
  {
    "slug": "pizza-basisdeeg",
    "kicker": "Pizza",
    "title": "Pizza (luchtig basisdeeg)",
    "description": "Eenvoudig pizzadeeg met veel smaak. Door het deeg regelmatig te overplooien ontstaat een extra luchtige textuur.",
    "time": "± 15 min bakken",
    "prep": 15,
    "servings": 3,
    "level": "Basis",
    "dieet": [
      "vegetarisch",
      "histamine-arm"
    ],
    "ingredientsFilter": [
      "bloem",
      "gist",
      "olijfolie",
      "honing",
      "zout"
    ],
    "image": "assets/images/pizza.png",
    "detailImage": "assets/images/pizza-stappenplan.png",
    "detailImageAlt": "Stappenplan voor het maken van pizzadeeg",
    "ingredients": [
      {
        "qty": 500,
        "unit": "g",
        "label": "bloem"
      },
      {
        "qty": 300,
        "unit": "ml",
        "label": "lauwwarm water"
      },
      {
        "qty": 7,
        "unit": "g",
        "label": "droge gist"
      },
      {
        "qty": 12,
        "unit": "g",
        "label": "zout"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "olijfolie"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "honing"
      }
    ],
    "steps": [
      "Meng alle ingrediënten tot een samenhangend deeg. Het deeg mag wat plakkerig zijn.",
      "Laat het deeg rusten en plooi het elke 30 minuten even over zichzelf om gluten op te bouwen.",
      "Verwarm de oven voor op 275 °C (of zo heet mogelijk).",
      "Vorm pizza’s en beleg naar smaak.",
      "Bak ongeveer 15 minuten en hou goed in de gaten: baktijd hangt sterk af van je oven."
    ]
  },
  {
    "slug": "courgette-habanero-look",
    "kicker": "Groenten",
    "type": [
      "bijgerecht",
      "tapas"
    ],
    "title": "Courgette–Habanero–Look",
    "description": "Zachte, langzaam geroosterde courgette met een warme, huisgemaakte chili–knoflookolie. Intens, sticky en perfect als bijgerecht of topping.",
    "time": "70 min",
    "prep": 70,
    "servings": 4,
    "level": "Supersimpel",
    "dieet": [
      "vegan",
      "vegetarisch",
      "lactosevrij",
      "histamine-arm"
    ],
    "ingredientsFilter": [
      "courgette",
      "habanero",
      "look",
      "olijfolie",
      "zout"
    ],
    "image": "assets/images/courgette-habanero-look.png",
    "ingredients": [
      {
        "qty": 300,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 3,
        "unit": "st",
        "label": "teentjes look"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "habanero’s"
      },
      {
        "type": "divider",
        "label": "Courgette"
      },
      {
        "qty": 3,
        "unit": "st",
        "label": "courgettes"
      },
      {
        "qty": 1,
        "unit": "snuf",
        "label": "grof zout"
      }
    ],
    "steps": [
      "Maak de chili–knoflookolie. Maak de teentjes look schoon en snijd grof. Halveer de habanero’s en voeg samen met de look toe aan een kookpotje. Voeg de olijfolie toe en verwarm 20–25 minuten op een laag vuur. Laat niet frituren, enkel zacht trekken.",
      "Snijd de courgettes in plakken van ongeveer 3–5 mm dik.",
      "Vet een ovenschaal in met de chili–knoflookolie en strooi er een snuf grof zout over.",
      "Leg de courgetteplakken in de ovenschaal en bak in een voorverwarmde oven op 180 °C. Draai ze om na 15–20 minuten en bak nog ongeveer 45 minuten tot ze goudbruin en zacht zijn."
    ]
  },
  {
    "slug": "pad-thai-kip",
    "kicker": "Noedels",
    "title": "Pad Thai",
    "description": "Dit is zo’n gerecht waarvan je denkt: “ik doe dat snel even”, en dat dan toch wat uitloopt. Maar: sticky, zout-zuur-zoet, alles in één pan, en absoluut de moeite.",
    "time": "45–60 min",
    "prep": 60,
    "servings": 3,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "noedels",
      "kip",
      "tamarinde",
      "sojasaus",
      "vissaus",
      "rijstazijn",
      "look",
      "koriander",
      "lente-ui",
      "chili",
      "pinda"
    ],
    "image": "assets/images/pad-thai.PNG",
    "ingredients": [
      {
        "qty": 15,
        "unit": "g",
        "label": "tamarinde"
      },
      {
        "qty": 25,
        "unit": "g",
        "label": "donkerbruine suiker"
      },
      {
        "qty": 50,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "vissaus"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "rijstazijn"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "teentjes look"
      },
      {
        "qty": 1,
        "unit": "handvol",
        "label": "koriander"
      },
      {
        "qty": 1,
        "unit": "handvol",
        "label": "lente-ui"
      },
      {
        "qty": 1,
        "unit": "naar smaak",
        "label": "chili"
      },
      {
        "qty": 50,
        "unit": "ml",
        "label": "water"
      },
      {
        "type": "divider",
        "label": "Pad Thai"
      },
      {
        "qty": null,
        "unit": "",
        "label": "noedels"
      },
      {
        "qty": null,
        "unit": "",
        "label": "kip"
      },
      {
        "qty": null,
        "unit": "",
        "label": "groenten naar keuze (bv. sugarsnaps, ui, lente-ui)"
      }
    ],
    "steps": [
      "Kook de noedels gaar. Giet af maar hou het kookwater bij (dit is belangrijk, echt).",
      "Bak de kip goudbruin in een hete pan en zet even apart.",
      "Meng tamarinde, suiker, sojasaus, vissaus, rijstazijn, look, koriander, lente-ui en chili. Leng aan met water.",
      "Bak de groenten in dezelfde pan tot ze beetgaar zijn.",
      "Voeg de kip opnieuw toe aan de pan.",
      "Voeg een deel van de saus toe, gevolgd door een deel van de noedels.",
      "Voeg de rest van de noedels en saus toe.",
      "Voeg een kletsje noedelwater toe en laat alles samen glanzen en binden.",
      "Werk af met gecrushte pinda’s, fried onions, lente-ui en koriander."
    ]
  },
  {
    "slug": "peertjes-met-halloumi",
    "kicker": "Oven",
    "title": "Peertjes met halloumi",
    "description": "Zachte, gekaramelliseerde peren met honing, rode ui en look, afgewerkt met krokant gebakken halloumi.",
    "time": "± 1u45 of ± 1u",
    "prep": 105,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "peer",
      "halloumi",
      "rode ui",
      "look",
      "honing",
      "olijfolie",
      "chili",
      "paprikapoeder",
      "oregano",
      "boter",
      "bieslook",
      "peterselie",
      "koriander"
    ],
    "image": "assets/images/peertjes-halloumi.png",
    "ingredients": [
      {
        "qty": 500,
        "unit": "g",
        "label": "peren"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "halloumi"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "rode ui"
      },
      {
        "qty": 2,
        "unit": "teentjes",
        "label": "look"
      },
      {
        "qty": 45,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "honing"
      },
      {
        "qty": 1,
        "unit": "g",
        "label": "chilipoeder"
      },
      {
        "qty": 0.5,
        "unit": "g",
        "label": "paprikapoeder"
      },
      {
        "qty": 0.5,
        "unit": "g",
        "label": "oregano"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "zout"
      },
      {
        "type": "divider",
        "label": "Voor de halloumi"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "verse kruiden, bv. bieslook, peterselie of koriander, optioneel"
      }
    ],
    "steps": [
      "Verwarm de oven voor op 165 °C. Neem een ovenschaal en strijk de bodem in met wat olijfolie, zout, chilipoeder en een heel klein beetje oregano en paprikapoeder. Drizzle er een beetje honing over.",
      "Snijd de peren in vier en schik ze in de ovenschaal met voldoende ruimte tussen de stukken.",
      "Snijd de rode ui in halve maantjes en verdeel die wat willekeurig tussen de peren. Voor 500 g peren gebruik je ongeveer 1 rode ui.",
      "Pel de lookteentjes, plet ze met de zijkant van je mes en leg ze tussen de peren. Voor 500 g peren gebruik je 2 teentjes look.",
      "Meng ongeveer 2/3 olijfolie met 1/3 honing en strijk de peren, ui en look nog eens in met dit mengsel.",
      "Bak de peren ongeveer 1,5 uur op 165 °C. Sneller kan ook: ongeveer 45 minuten op 200 °C. Ze zijn klaar wanneer ze zacht en mooi gekaramelliseerd zijn.",
      "Smelt voor de halloumi een beetje boter in een pan en voeg eventueel verse kruiden toe, bijvoorbeeld bieslook, peterselie of koriander. Gedroogde basilicum kan ook, of laat de kruiden gewoon weg.",
      "Laat de pan goed heet worden. Snijd de halloumi zoals je hem wilt serveren en bak kort aan beide kanten tot hij goudbruin en extra krokant is.",
      "Haal de peren uit de oven en dresseer de krokante halloumi erover. Serveer meteen."
    ],
    "type": [
      "dinner",
      "bijgerecht"
    ],
    "notes": "De verhouding voor de peren is ongeveer 500 g peren op 1 rode ui en 2 teentjes look.\n\nVoor de honing-olijfoliemengeling hou je ongeveer 1/3 honing en 2/3 olijfolie aan.\n\nDe lage en trage versie op 165 °C geeft de zachtste, meest gekaramelliseerde peren. De versie op 200 °C is vooral handig als het sneller moet."
  },
  {
    "slug": "focaccia",
    "kicker": "Brood",
    "type": [
      "brood",
      "bakken"
    ],
    "title": "Focaccia",
    "description": "Focaccia voor mensen die niet willen kneden maar wel willen scoren. Tijd doet het werk, olijfolie de rest.",
    "time": "overnight + 20 min",
    "prep": 720,
    "servings": 6,
    "level": "Geduldig",
    "dieet": [
      "vegetarisch",
      "lactosevrij",
      "histamine-arm"
    ],
    "ingredientsFilter": [
      "broodmeel",
      "gist",
      "olijfolie",
      "zout"
    ],
    "image": "assets/images/focaccia.PNG",
    "ingredients": [
      {
        "qty": 470,
        "unit": "g",
        "label": "warm water"
      },
      {
        "qty": 12,
        "unit": "g",
        "label": "zout"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "extra vierge olijfolie (+ extra voor de schaal)"
      },
      {
        "qty": 7,
        "unit": "g",
        "label": "droge gist"
      },
      {
        "qty": 560,
        "unit": "g",
        "label": "broodmeel"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "extra proteïne in de bloem (optioneel)"
      }
    ],
    "steps": [
      "Meng water, gist, zout, olijfolie en bloem tot een nat, plakkerig deeg. Niet kneden.",
      "Vouw het deeg 4 keer, telkens met 30 minuten ertussen.",
      "Dek af en laat het deeg een nacht rusten.",
      "Vet een ovenschotel royaal in met olijfolie. Leg het deeg erin, maak kuiltjes en sprenkel olijfolie over het deeg. Laat nog 1 uur rusten.",
      "Dimpel het deeg opnieuw, voeg een laatste beetje olijfolie toe en bak op 200 °C gedurende ongeveer 20 minuten tot goudbruin."
    ]
  },
  {
    "slug": "wafels",
    "kicker": "Zoet",
    "type": [
      "ontbijt",
      "brunch",
      "dessert"
    ],
    "title": "Brusselse wafels",
    "description": "Luchtige, klassieke wafels die ruiken naar zondag en vakantie. Afwegen is geen detail, het ís het recept.",
    "time": "± 45 min",
    "prep": 45,
    "servings": 12,
    "level": "Klassieker",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "ei",
      "melk",
      "gist",
      "bloem",
      "boter",
      "vanille"
    ],
    "image": "assets/images/brusselse-wafels.png",
    "ingredients": [
      {
        "qty": 3,
        "unit": "st",
        "label": "eieren"
      },
      {
        "qty": 375,
        "unit": "g",
        "label": "melk"
      },
      {
        "qty": 20,
        "unit": "g",
        "label": "verse gist"
      },
      {
        "qty": 375,
        "unit": "g",
        "label": "lauw water"
      },
      {
        "qty": 450,
        "unit": "g",
        "label": "zelfrijzende bloem"
      },
      {
        "qty": 150,
        "unit": "g",
        "label": "boter, gesmolten"
      },
      {
        "qty": 1,
        "unit": "snuf",
        "label": "zout"
      },
      {
        "qty": null,
        "unit": "",
        "label": "vanillesuiker (naar smaak)"
      }
    ],
    "steps": [
      "Weeg alle ingrediënten zorgvuldig af.",
      "Scheid de eieren: dooiers in een grote kom, eiwitten apart.",
      "Klop de dooiers los met een klopper.",
      "Voeg melk en gist toe en klop tot de gist volledig is opgelost.",
      "Schenk het lauwe water erbij en meng rustig.",
      "Zeef de bloem in het beslag en roer tot een glad geheel zonder klonters.",
      "Smelt de boter en meng ze voorzichtig onder het beslag.",
      "Klop de eiwitten stijf in een vetvrije kom.",
      "Spatel de eiwitten voorzichtig onder het beslag om lucht te behouden.",
      "Voeg een snufje zout en wat vanillesuiker toe.",
      "Laat het beslag 20 minuten rusten op een warme, tochtvrije plek.",
      "Bak de wafels in een heet wafelijzer tot goudbruin."
    ]
  },
  {
    "slug": "hawaiiaanse-zalmburger",
    "kicker": "Burger",
    "title": "Hawaïaanse zalmburger",
    "description": "Zoet, zout, fris en een beetje messy. Sappige zalmburger, warme ananas, gesmolten cheddar en twee sauzen waar je te veel van maakt.",
    "time": "35–45 min",
    "prep": 45,
    "servings": 4,
    "level": "Makkelijk",
    "dieet": [
      "lactosevrij"
    ],
    "ingredientsFilter": [
      "zalm",
      "ananas",
      "sojasaus",
      "sriracha",
      "limoen",
      "koriander",
      "avocado",
      "cheddar",
      "mayonaise"
    ],
    "image": "assets/images/zalmburger.png",
    "ingredients": [
      {
        "qty": 500,
        "unit": "g",
        "label": "verse zalmfilet"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "zoete sojasaus"
      },
      {
        "qty": 6,
        "unit": "g",
        "label": "zout"
      },
      {
        "qty": 5,
        "unit": "ml",
        "label": "sriracha"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "limoensap"
      },
      {
        "qty": 4,
        "unit": "g",
        "label": "koriander, fijngehakt"
      },
      {
        "type": "divider",
        "label": "Burger & toppings"
      },
      {
        "qty": 4,
        "unit": "plakjes",
        "label": "ananas"
      },
      {
        "qty": 14,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 4,
        "unit": "st",
        "label": "hamburgerbroodjes"
      },
      {
        "qty": 4,
        "unit": "plakjes",
        "label": "cheddar"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "avocado"
      },
      {
        "qty": null,
        "unit": "",
        "label": "sla"
      },
      {
        "type": "divider",
        "label": "Ananassaus"
      },
      {
        "qty": 120,
        "unit": "g",
        "label": "ananaspuree"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "bieslook, fijngehakt"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "koriander, fijngehakt"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "BBQ-kruiden"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "type": "divider",
        "label": "Bieslookmayo"
      },
      {
        "qty": 120,
        "unit": "g",
        "label": "mayonaise"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "teentje look, fijngehakt"
      },
      {
        "qty": 3,
        "unit": "g",
        "label": "bieslook, fijngehakt"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "olijfolie"
      }
    ],
    "steps": [
      "Snijd de zalm in blokjes en meng met sojasaus, zout, sriracha, limoensap en koriander. Zet even apart.",
      "Maak beide sauzen door alle ingrediënten per saus te blenden tot een glad geheel.",
      "Bak de ananasplakjes in boter tot licht gekaramelliseerd en zet opzij.",
      "Vorm zalmburgers en bak ze in dezelfde pan met wat extra boter. Laat de binnenkant naar wens rosé.",
      "Verwarm de broodjes in de oven en laat de cheddar erop smelten.",
      "Bouw de burger: saus 1 onderaan, saus 2 bovenaan. Voeg sla, zalmburger, avocado en ananas toe.",
      "Serveer warm en geniet."
    ]
  },
  {
    "slug": "filo-soya-kokosmelk",
    "kicker": "Weeknight",
    "type": [
      "tapas",
      "voorgerecht"
    ],
    "title": "Gevulde filopastries met kokosmelk & sojasaus",
    "description": "Krokant filodeeg met een romige, zoute kokosvulling. Snel, crispy en gevaarlijk snackbaar.",
    "time": "25–35 min",
    "prep": 35,
    "servings": 3,
    "level": "Makkelijk",
    "dieet": [
      "vegan",
      "lactosevrij"
    ],
    "ingredientsFilter": [
      "filo",
      "kokosmelk",
      "sojasaus",
      "look",
      "limoen",
      "chili"
    ],
    "image": "assets/images/gevulde-fillo-kokos-soya.png",
    "ingredients": [
      {
        "qty": null,
        "unit": "",
        "label": "filodeeg (vellen)"
      },
      {
        "qty": 200,
        "unit": "ml",
        "label": "kokosmelk"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "sojasaus"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "teentje look"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "limoen (sap)"
      },
      {
        "qty": 1,
        "unit": "snuf",
        "label": "chilivlokken of verse chili"
      },
      {
        "qty": null,
        "unit": "",
        "label": "olie om te bestrijken"
      }
    ],
    "steps": [
      "Verwarm de oven voor op 200 °C.",
      "Meng kokosmelk met sojasaus, geperste look, limoensap en chili.",
      "Leg een vel filodeeg open, bestrijk licht met olie en leg er een tweede vel op (voor extra crunch).",
      "Schep een lepel vulling op het onderste deel en vouw op tot een rolletje of driehoek.",
      "Leg op een bakplaat en bestrijk de buitenkant licht met olie.",
      "Bak 15–20 min tot goudbruin en krokant. Hou het in de gaten: filodeeg gaat snel.",
      "Serveer warm, eventueel met extra limoensap of chili erbovenop."
    ]
  },
  {
    "slug": "scampis-kerstomaten-puntpaprikasaus",
    "kicker": "Pasta / pan",
    "type": [
      "dinner"
    ],
    "title": "Scampi’s in kerstomaten–puntpaprikasaus",
    "description": "Zoet van tomaat, rokerig van puntpaprika, veel look. Scampi’s erin en klaar: één pan, grote voldoening.",
    "time": "25–35 min",
    "prep": 35,
    "servings": 2,
    "level": "Supersimpel",
    "dieet": [
      "lactosevrij",
      "glutenvrij"
    ],
    "ingredientsFilter": [
      "scampi",
      "kerstomaat",
      "puntpaprika",
      "look",
      "olijfolie",
      "citroen"
    ],
    "image": "assets/images/scampis-kerstomaten-puntpaprikasaus.PNG",
    "ingredients": [
      {
        "qty": 300,
        "unit": "g",
        "label": "scampi’s (gepeld)"
      },
      {
        "qty": 250,
        "unit": "g",
        "label": "kerstomaten"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "puntpaprika"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "teentjes look"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "citroen (sap)"
      },
      {
        "qty": 1,
        "unit": "snuf",
        "label": "zout"
      },
      {
        "qty": 1,
        "unit": "snuf",
        "label": "chilivlokken (optioneel)"
      }
    ],
    "steps": [
      "Rooster of bak de puntpaprika’s tot ze zacht zijn (pan/oven). Snij in stukjes.",
      "Verhit olijfolie en bak de look kort (niet bruin laten worden).",
      "Voeg kerstomaten toe en laat ze openbarsten tot een sausachtige basis.",
      "Voeg de puntpaprika toe en laat 5 min meepruttelen.",
      "Doe de scampi’s erbij en laat 2–4 min garen tot ze net roze zijn.",
      "Kruid met zout, citroensap en eventueel chilivlokken.",
      "Serveer zo, of over pasta/rijst met extra citroen."
    ]
  },
  {
    "slug": "tomaat-perzik",
    "kicker": "Salade",
    "type": [
      "lunch",
      "bijgerecht"
    ],
    "title": "Tomaat–perzik salade",
    "description": "Zomer op een bord: sappige tomaat, zoete perzik, basilicum en veel olijfolie. Simpel = sexy.",
    "time": "10–15 min",
    "prep": 15,
    "servings": 2,
    "level": "Supersimpel",
    "dieet": [
      "vegan",
      "lactosevrij",
      "glutenvrij"
    ],
    "ingredientsFilter": [
      "tomaat",
      "perzik",
      "basilicum",
      "olijfolie",
      "ui"
    ],
    "image": "assets/images/tomaat-perzik.png",
    "ingredients": [
      {
        "qty": 2,
        "unit": "st",
        "label": "rijpe tomaten"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "perziken"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "rode ui (optioneel)"
      },
      {
        "qty": 1,
        "unit": "handvol",
        "label": "basilicum"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 1,
        "unit": "snuf",
        "label": "zout"
      }
    ],
    "steps": [
      "Snij tomaten en perzik in partjes.",
      "Snij rode ui in flinterdunne halve maantjes (optioneel).",
      "Meng alles met olijfolie en een goeie snuf zout.",
      "Werk af met basilicum en serveer meteen."
    ]
  },
  {
    "slug": "bladerdeeg-limoen-rode-vruchten",
    "kicker": "Dessert",
    "type": [
      "dessert",
      "bakken"
    ],
    "title": "Bladerdeegtaartje met limoencheesecake & rode vruchten",
    "description": "Knapperig bladerdeeg, frisse limoencheesecake-achtige topping en sappige rode vruchten. Ziet eruit als moeite. Was het niet.",
    "time": "25–35 min",
    "prep": 35,
    "servings": 4,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "bladerdeeg",
      "limoen",
      "roomkaas",
      "suiker",
      "rode vruchten",
      "vanille"
    ],
    "image": "assets/images/bladerdeeg-limoen-rode-vruchten.PNG",
    "overviewImage": "assets/images/bladerdeeg-limoen-rode-vruchten-foto.png",
    "ingredients": [
      {
        "qty": 1,
        "unit": "rol",
        "label": "bladerdeeg"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "roomkaas"
      },
      {
        "qty": 25,
        "unit": "g",
        "label": "suiker"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "limoen (zest + sap)"
      },
      {
        "qty": 5,
        "unit": "g",
        "label": "vanille (suiker/extract)"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "rode vruchten (vers of diepvries)"
      }
    ],
    "steps": [
      "Verwarm de oven voor op 200 °C.",
      "Snij bladerdeeg in vierkantjes of rechthoeken en prik lichtjes in het midden (rand vrijhouden).",
      "Bak 12–15 min tot goudbruin en luchtig. Laat even afkoelen.",
      "Meng roomkaas met suiker, vanille en limoen(zest + sap) tot een frisse crème.",
      "Lepel de crème op het bladerdeeg en werk af met rode vruchten.",
      "Serveer meteen (dan blijft het bladerdeeg het krokantst)."
    ]
  },
  {
    "slug": "chocoladevla-petit-beurre-taart",
    "kicker": "Dessert",
    "type": [
      "dessert"
    ],
    "title": "Chocoladevla / petit-beurretaart met chocolade",
    "description": "Klassieke chocoladetaart met laagjes petit beurre, boter, suiker en cacao. In dialect: chocoladevla.",
    "time": "± 20 min + opstijven",
    "prep": 20,
    "servings": 8,
    "level": "Supersimpel",
    "dieet": [
      "vegetarisch"
    ],
    "ingredientsFilter": [
      "boter",
      "suiker",
      "petit beurre",
      "cacao",
      "ei",
      "chocolade"
    ],
    "ingredients": [
      {
        "qty": 200,
        "unit": "g",
        "label": "boter, zacht"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "suiker"
      },
      {
        "qty": 27.5,
        "unit": "g",
        "label": "cacaopoeder (ongeveer 5–6 lepels)"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "ei"
      },
      {
        "qty": 200,
        "unit": "g",
        "label": "petit beurre koekjes"
      }
    ],
    "steps": [
      "Laat de boter zacht worden en klop ze samen met de suiker tot een glad en romig mengsel.",
      "Meng het ei erdoor.",
      "Voeg het cacaopoeder toe en meng tot je een egaal chocolademengsel hebt.",
      "Maak laagjes van petit beurre koekjes en het chocolademengsel, en herhaal tot alles opgebruikt is.",
      "Laat de taart goed opstijven in de koelkast voor je ze aansnijdt."
    ],
    "notes": "‘Chocoladevla’ is hier dialect voor chocoladetaart; het is dus de naam van de taart, niet van de vulling.\n\nDit wordt ook petit-beurretaart met chocolade genoemd.\n\nDe klassieke verhouding is makkelijk te onthouden: 200 g boter, 200 g suiker en 200 g petit beurre koekjes.\n\nGebruik voor een versie met rauw ei een heel vers ei en bewaar de taart gekoeld."
  },
  {
    "slug": "avocado-appelsien-munt-salade",
    "kicker": "Salade",
    "type": [
      "lunch",
      "bijgerecht"
    ],
    "title": "Avocado–appelsien–muntsalade",
    "description": "Frisse salade met rucola, romige avocado, sappige appelsien, granaatappel, pistache en veel verse munt.",
    "time": "± 15 min",
    "prep": 15,
    "servings": 2,
    "level": "Supersimpel",
    "dieet": [
      "vegetarisch",
      "glutenvrij"
    ],
    "ingredientsFilter": [
      "rucola",
      "appelsien",
      "avocado",
      "granaatappel",
      "pistache",
      "bieslook",
      "munt",
      "mayonaise",
      "olijfolie",
      "honing"
    ],
    "ingredients": [
      {
        "qty": 80,
        "unit": "g",
        "label": "rucola"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "appelsien"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "avocado"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "granaatappelpitjes"
      },
      {
        "qty": 25,
        "unit": "g",
        "label": "pistachenoten, grof gehakt"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "bieslook, fijn gesneden"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "verse munt, grof gescheurd"
      },
      {
        "type": "divider",
        "label": "Dressing"
      },
      {
        "qty": 30,
        "unit": "g",
        "label": "mayonaise"
      },
      {
        "qty": 20,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 30,
        "unit": "ml",
        "label": "vers appelsiensap"
      },
      {
        "qty": 8,
        "unit": "g",
        "label": "honing"
      },
      {
        "qty": 0.5,
        "unit": "g",
        "label": "zwarte peper"
      }
    ],
    "steps": [
      "Verdeel de rucola over een schaal of twee borden.",
      "Pel de appelsien en snijd de partjes in hapklare stukken. Snijd de avocado in plakjes of blokjes.",
      "Verdeel appelsien, avocado en granaatappelpitjes over de rucola.",
      "Meng voor de dressing de mayonaise met olijfolie, appelsiensap, honing en zwarte peper tot een gladde, frisse dressing.",
      "Lepel de dressing over de salade.",
      "Werk af met grof gehakte pistachenoten, bieslook en verse munt. Serveer meteen."
    ],
    "notes": "De dressing mag fris en licht zoet zijn, dus proef even of je nog wat extra appelsiensap of honing wilt.\n\nVoeg de avocado pas vlak voor het serveren toe zodat hij mooi blijft."
  },
  {
    "slug": "pao-de-queijo",
    "kicker": "Brood",
    "type": [
      "brood",
      "tapas"
    ],
    "title": "Pão de Queijo",
    "description": "Braziliaanse kaasbroodjes van tapiocameel, Parmezaan en yoghurt: krokant vanbuiten en zacht en chewy vanbinnen.",
    "time": "± 30 min",
    "prep": 30,
    "servings": 4,
    "level": "Makkelijk",
    "dieet": [
      "vegetarisch",
      "glutenvrij"
    ],
    "ingredientsFilter": [
      "tapiocameel",
      "boter",
      "kaas",
      "parmezaan",
      "yoghurt",
      "ei"
    ],
    "ingredients": [
      {
        "qty": 125,
        "unit": "g",
        "label": "tapiocameel"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "boter"
      },
      {
        "qty": 2,
        "unit": "g",
        "label": "zout, of naar smaak"
      },
      {
        "qty": 70,
        "unit": "g",
        "label": "gemalen kaas, bij voorkeur Parmezaanse kaas"
      },
      {
        "qty": 55,
        "unit": "g",
        "label": "yoghurt"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "ei"
      }
    ],
    "steps": [
      "Verwarm de oven voor op 200 °C.",
      "Doe het tapiocameel in een kom en voeg de boter toe. Meng goed tot de boter zo gelijkmatig mogelijk is opgenomen.",
      "Voeg het zout toe en meng opnieuw.",
      "Voeg de gemalen kaas toe en meng goed door het tapiocameel.",
      "Voeg de yoghurt toe en roer door.",
      "Breek het ei boven de kom en meng alles tot een samenhangend deeg.",
      "Vorm kleine balletjes van het deeg, ongeveer ter grootte van een walnoot.",
      "Leg de balletjes op een met bakpapier beklede bakplaat en laat voldoende ruimte tussen de broodjes.",
      "Bak 10–15 minuten op 200 °C, tot de pão de queijo goudbruin en krokant zijn.",
      "Laat ze enkele minuten afkoelen en serveer ze nog warm."
    ],
    "notes": "Deze hoeveelheid geeft ongeveer 10–12 kleine broodjes, afhankelijk van hoe groot je de balletjes maakt.\n\nZe zijn het lekkerst wanneer ze nog warm zijn: krokant vanbuiten en zacht en chewy vanbinnen."
  },
  {
    "slug": "romige-gnocchi-champignons-spek-witte-wijn",
    "kicker": "Comfort",
    "type": [
      "dinner"
    ],
    "title": "Romige gnocchi met champignons, spek & witte wijn",
    "description": "Romige gnocchi met veel champignons, spek, tomaat, witte wijn en chimichurri-kruiden, met de gnocchi nog even krokant gebakken in de oven.",
    "time": "± 50 min",
    "prep": 50,
    "servings": 8,
    "level": "Makkelijk",
    "dieet": [],
    "ingredientsFilter": [
      "gnocchi",
      "room",
      "ui",
      "champignon",
      "tomaat",
      "tomatenpuree",
      "witte wijn",
      "look",
      "chimichurri",
      "spek",
      "lente-ui",
      "groentebouillon"
    ],
    "ingredients": [
      {
        "qty": 1200,
        "unit": "g",
        "label": "gnocchi"
      },
      {
        "qty": 750,
        "unit": "ml",
        "label": "room"
      },
      {
        "qty": 5,
        "unit": "st",
        "label": "uien, fijn gesneden"
      },
      {
        "qty": 1000,
        "unit": "g",
        "label": "champignons, in plakjes"
      },
      {
        "qty": 400,
        "unit": "g",
        "label": "tomaten, in stukjes"
      },
      {
        "qty": 1,
        "unit": "klein blikje",
        "label": "tomatenpuree"
      },
      {
        "qty": 250,
        "unit": "ml",
        "label": "witte wijn"
      },
      {
        "qty": 6,
        "unit": "teentjes",
        "label": "look, fijn gesneden"
      },
      {
        "qty": null,
        "unit": "",
        "label": "chimichurri-kruiden, naar smaak"
      },
      {
        "qty": 600,
        "unit": "g",
        "label": "spekblokjes"
      },
      {
        "qty": 3,
        "unit": "stengels",
        "label": "lente-ui, fijn gesnipperd"
      },
      {
        "qty": 1,
        "unit": "st",
        "label": "groentebouillonblokje"
      }
    ],
    "steps": [
      "Verwarm de oven voor op 220 °C.",
      "Kook de gnocchi volgens de verpakking. Giet af, verdeel over een bakplaat of ovenschaal en bak nog ongeveer 10–15 minuten in de oven tot de buitenkant wat krokant wordt.",
      "Bak ondertussen de spekblokjes in een grote pan tot ze mooi kleuren. Schep ze eventueel even uit de pan en hou het bakvet bij.",
      "Bak de fijngesneden ui en look in dezelfde pan tot ze zacht worden.",
      "Voeg de champignons toe en bak op vrij hoog vuur tot ze hun vocht grotendeels kwijt zijn en beginnen kleuren.",
      "Voeg de tomatenpuree toe en bak kort mee.",
      "Blus met de witte wijn en laat enkele minuten inkoken.",
      "Voeg de tomaten, room en het verkruimelde groentebouillonblokje toe. Kruid royaal met chimichurri-kruiden en laat zachtjes inkoken tot de saus romig wordt.",
      "Doe de spekblokjes terug bij de saus en proef of er nog extra zout of kruiden nodig zijn.",
      "Serveer de krokante gnocchi met de romige champignonsaus en werk af met fijn gesnipperde lente-ui."
    ],
    "notes": "De gnocchi eerst koken en daarna nog even in een hete oven bakken geeft veel meer textuur dan wanneer je ze rechtstreeks door de saus mengt.\n\nLaat de champignons goed uitbakken voor je de wijn toevoegt; anders wordt de saus snel waterig.\n\nDe chimichurri-kruiden mogen hier vrij royaal zijn. Denk aan paprika, oregano, zout en eventueel wat chili."
  },
  {
    "slug": "komkommer-kiwi",
    "kicker": "Salade",
    "type": [
      "bijgerecht",
      "lunch"
    ],
    "title": "Komkommer–kiwi salade",
    "description": "Frisse komkommer, zoetzure kiwi, citroenzeste en fijngesneden bieslook. Licht en sappig.",
    "time": "10 min",
    "prep": 10,
    "servings": 2,
    "level": "Makkelijk",
    "dieet": [
      "vegan",
      "vegetarisch",
      "glutenvrij",
      "lactosevrij"
    ],
    "ingredientsFilter": [
      "komkommer",
      "kiwi",
      "citroen",
      "bieslook",
      "olijfolie"
    ],
    "image": "assets/images/komkommer-kiwi.png",
    "ingredients": [
      {
        "qty": 1,
        "unit": "st",
        "label": "komkommer"
      },
      {
        "qty": 2,
        "unit": "st",
        "label": "kiwi’s, rijp maar stevig"
      },
      {
        "qty": 0.5,
        "unit": "st",
        "label": "citroen, zeste"
      },
      {
        "qty": 10,
        "unit": "g",
        "label": "bieslook, fijngesneden"
      },
      {
        "type": "divider",
        "label": "Dressing"
      },
      {
        "qty": 15,
        "unit": "ml",
        "label": "olijfolie"
      },
      {
        "qty": 5,
        "unit": "ml",
        "label": "citroensap, naar smaak"
      },
      {
        "qty": null,
        "unit": "",
        "label": "zout en zwarte peper, naar smaak"
      }
    ],
    "steps": [
      "Was de komkommer en snijd in dunne halve maantjes. Schil de kiwi’s en snijd in halve plakjes van ongeveer 5 mm dik.",
      "Was de citroen en rasp alleen het gele deel van de schil. Snijd de bieslook heel fijn.",
      "Meng de olijfolie met het citroensap, een klein snufje zout en zwarte peper. Begin met weinig citroensap: de kiwi brengt al zuur mee.",
      "Meng de komkommer met de dressing. Schep de kiwi, citroenzeste en bieslook er voorzichtig door zodat de kiwi intact blijft.",
      "Proef en voeg indien nodig wat citroensap, zout of peper toe. Serveer meteen, zodat de komkommer knapperig blijft."
    ]
  }
];
