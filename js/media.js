/* Wikimedia Commons görsel kaynakları — otomatik üretildi */
const MEDIA = {
  "harpy_eagle": {
    "src": "assets/harpy_eagle.jpg",
    "author": "birdphotos.com",
    "license": "CC BY 3.0",
    "licurl": "https://creativecommons.org/licenses/by/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Harpia_harpyja_001_800.jpg"
  },
  "scarlet_macaw": {
    "src": "assets/scarlet_macaw.jpg",
    "author": "Charles J. Sharp",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Scarlet_macaw_(Ara_macao_cyanopterus)_Copan.jpg"
  },
  "blue_morpho": {
    "src": "assets/blue_morpho.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Morpho_menelaus_huebneri_MHNT_Male_Dos.jpg"
  },
  "toco_toucan": {
    "src": "assets/toco_toucan.jpg",
    "author": "Giles Laurent",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:006_Toco_toucan_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg"
  },
  "sloth": {
    "src": "assets/sloth.jpg",
    "author": "Stefan Laube ( Tauchgurke )",
    "license": "Public domain",
    "licurl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Bradypus.jpg"
  },
  "howler_monkey": {
    "src": "assets/howler_monkey.jpg",
    "author": "Rhododendrites",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Mantled_howler_monkey_and_baby_(81337)2.jpg"
  },
  "bromeliad": {
    "src": "assets/bromeliad.jpg",
    "author": "Paul & Aline Burland",
    "license": "CC BY-SA 2.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Aechmea_fasciata2.jpg"
  },
  "kinkajou": {
    "src": "assets/kinkajou.jpg",
    "author": "Dick Culbert from Gibsons, B.C., Canada",
    "license": "CC BY 2.0",
    "licurl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Potos_flavus_(8973438737).jpg"
  },
  "red_eyed_tree_frog": {
    "src": "assets/red_eyed_tree_frog.png",
    "author": "Geoff Gallice (derivative: B kimmel)",
    "license": "CC BY 2.0",
    "licurl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Red-eyed_Tree_Frog_(Agalychnis_callidryas)_1.png"
  },
  "green_iguana": {
    "src": "assets/green_iguana.jpg",
    "author": "Hans Hillewaert",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Iguana_iguana_(male_resting).jpg"
  },
  "emerald_boa": {
    "src": "assets/emerald_boa.jpg",
    "author": "Edeag3",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Emerald_Tree_Boa_Head.jpg"
  },
  "katydid": {
    "src": "assets/katydid.jpg",
    "author": "Quartl",
    "license": "CC BY-SA 3.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Tettigonia_viridissima_qtl2.jpg"
  },
  "jaguar": {
    "src": "assets/jaguar.jpg",
    "author": "USFWS",
    "license": "Public domain",
    "licurl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Standing_jaguar.jpg"
  },
  "golden_dart_frog": {
    "src": "assets/golden_dart_frog.jpg",
    "author": "Wilfried Berns",
    "license": "CC BY-SA 2.0 de",
    "licurl": "https://creativecommons.org/licenses/by-sa/2.0/de/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Schrecklicherpfeilgiftfrosch-01.jpg"
  },
  "leafcutter_ant": {
    "src": "assets/leafcutter_ant.jpg",
    "author": "Pjt56",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Atta_cephalotes-pjt.jpg"
  },
  "tapir": {
    "src": "assets/tapir.jpg",
    "author": "Charles J. Sharp",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:South_American_tapir_(Tapirus_terrestris).JPG"
  },
  "fly_agaric": {
    "src": "assets/fly_agaric.jpg",
    "author": "Onderwijsgek",
    "license": "CC BY-SA 3.0 nl",
    "licurl": "https://creativecommons.org/licenses/by-sa/3.0/nl/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Amanita_muscaria_3_vliegenzwammen_op_rij.jpg"
  },
  "rhino_beetle": {
    "src": "assets/rhino_beetle.jpg",
    "author": "Didier Descouens",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dynastes_hercules_ecuatorianus_MHNT.jpg"
  },
  "earthworm": {
    "src": "assets/earthworm.jpg",
    "author": "Rob Hille",
    "license": "CC BY-SA 3.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Eisenia_foetida_R.H._(8).JPG"
  },
  "glow_fungus": {
    "src": "assets/glow_fungus.jpg",
    "author": "Wikimedia Commons",
    "license": "CC BY-SA 3.0",
    "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Mycena_chlorophos.jpg"
  },
  "quetzal": {
    "src": "assets/quetzal.jpg",
    "author": "lwolfartist",
    "license": "CC BY 2.0",
    "licurl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Resplendent_quetzal_san_gerardo_de_dota_3.31.24_DSC_3989-topaz-denoiseraw.jpg"
  },
  "king_vulture": {
    "src": "assets/king_vulture.jpg",
    "author": "Renato Augusto Martins",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Urubu_rei_-_Sarcoramphus_papa.jpg"
  },
  "hummingbird": {
    "src": "assets/hummingbird.jpg",
    "author": "Charles J. Sharp",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Violet_sabrewing_(Campylopterus_hemileucurus_mellitus)_male_in_flight.jpg"
  },
  "spider_monkey": {
    "src": "assets/spider_monkey.jpg",
    "author": "Petruss",
    "license": "CC BY-SA 3.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Ateles_fusciceps_Colombia.JPG"
  },
  "orchid": {
    "src": "assets/orchid.jpg",
    "author": "Rohit Naniwadekar",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Plant_Orchid_Cymbidium_aloifolium_P1110661_05_-_cropped.jpg"
  },
  "glass_frog": {
    "src": "assets/glass_frog.jpg",
    "author": "Mauricio Rivera Correa",
    "license": "CC BY-SA 2.5",
    "licurl": "https://creativecommons.org/licenses/by-sa/2.5",
    "source": "https://commons.wikimedia.org/wiki/File:Cochranella_susatamai03.jpg"
  },
  "green_anaconda": {
    "src": "assets/green_anaconda.jpg",
    "author": "MKAMPIS",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sucuri_verde.jpg"
  },
  "capybara": {
    "src": "assets/capybara.jpg",
    "author": "Giles Laurent",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Capybaracropped.jpg"
  },
  "giant_anteater": {
    "src": "assets/giant_anteater.jpg",
    "author": "Malene Thyssen",
    "license": "CC BY-SA 3.0",
    "licurl": "http://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Myresluger2.jpg"
  },
  "goliath_tarantula": {
    "src": "assets/goliath_tarantula.jpg",
    "author": "JR Ferrer-Paris",
    "license": "CC BY 4.0",
    "licurl": "https://creativecommons.org/licenses/by/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Theraphosa_apophysis_(Goliath_Pinkfoot_Tarantula).jpg"
  },
  "ocelot": {
    "src": "assets/ocelot.jpg",
    "author": "Giles Laurent",
    "license": "CC BY-SA 4.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:016_Ocelot_in_Encontro_das_%C3%81guas_State_Park_Photo_by_Giles_Laurent.jpg"
  },
  "termite": {
    "src": "assets/termite.jpg",
    "author": "Photo by Scott Bauer.",
    "license": "Public domain",
    "licurl": "",
    "source": "https://commons.wikimedia.org/wiki/File:Coptotermes_formosanus_shiraki_USGov_k8204-7.jpg"
  },
  "millipede": {
    "src": "assets/millipede.jpg",
    "author": "Totodu74",
    "license": "CC BY-SA 3.0",
    "licurl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Anadenobolus_monilicornis_01.JPG"
  }
};
