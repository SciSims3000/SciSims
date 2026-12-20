const SOUNDS = [
  {
    "id": 1,
    "pack": "life",
    "title": "Laughing kookaburra",
    "author": "Kuco",
    "license": "PD",
    "clue": "A bird native to eastern Australia, also introduced to other regions.",
    "explanation": "The call is produced by vibrations in the bird’s syrinx. Kookaburras use calls to communicate and defend territory.",
    "question": "Which features of the call distinguish it from other birds?",
    "wrong": [
      "Cicada",
      "Magpie",
      "Frog"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:LaughingKookaburra.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/c/ca/LaughingKookaburra.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ca/LaughingKookaburra.ogg/LaughingKookaburra.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 2,
    "pack": "weather",
    "title": "Thunder",
    "author": "Bidgee",
    "license": "BY3",
    "clue": "A rapidly heated column of air expands.",
    "explanation": "Lightning heats the surrounding air extremely quickly. Rapid expansion creates a pressure wave that we hear as thunder.",
    "question": "Why might you see lightning before you hear thunder?",
    "wrong": [
      "Heavy rain",
      "Breaking waves",
      "Wind"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Thunder.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/9/93/Thunder.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/93/Thunder.ogg/Thunder.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 3,
    "pack": "tech",
    "title": "Geiger counter",
    "author": "jo0ls",
    "license": "BY3",
    "clue": "An instrument detects something invisible.",
    "explanation": "Ionising radiation produces electrical pulses in the detector; the electronics turn detections into audible clicks.",
    "question": "Why are the clicks not necessarily evenly spaced?",
    "wrong": [
      "Mechanical clock",
      "Dripping tap",
      "Electronic metronome"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Geiger_counter.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Geiger_counter.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b8/Geiger_counter.ogg/Geiger_counter.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 4,
    "pack": "body",
    "title": "Human heartbeat",
    "author": "James Heilman, MD",
    "license": "CC0",
    "clue": "A repeating sound from inside a living body.",
    "explanation": "The familiar lub-dub heart sounds arise mainly from valve closure and associated vibrations as blood moves through the heart.",
    "question": "How might the interval between beats change after exercise?",
    "wrong": [
      "Footsteps",
      "Clock ticking",
      "Steam locomotive"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:HROgg.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/7/72/HROgg.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/HROgg.ogg/HROgg.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 5,
    "pack": "life",
    "title": "Common eastern froglet",
    "author": "Aviceda",
    "license": "BYSA3",
    "clue": "A small amphibian makes this call.",
    "explanation": "Frogs produce calls that can help attract mates and communicate. This recording is of the common eastern froglet.",
    "question": "How could researchers identify frog species without seeing them?",
    "wrong": [
      "Cicada",
      "Cricket",
      "Kookaburra"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Crinia_signifera_july08.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/7/71/Crinia_signifera_july08.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/71/Crinia_signifera_july08.ogg/Crinia_signifera_july08.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 6,
    "pack": "life",
    "title": "Cicada",
    "author": "Schwiki",
    "license": "BYSA4",
    "clue": "An insect uses specialised structures to generate sound.",
    "explanation": "Male cicadas in many species vibrate ribbed membranes called tymbals, generating loud calls.",
    "question": "Which properties of the sound suggest rapid repeated vibration?",
    "wrong": [
      "Frog",
      "Wind",
      "Electric motor"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Cicada_sound.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/d/d5/Cicada_sound.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Cicada_sound.ogg/Cicada_sound.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 7,
    "pack": "weather",
    "title": "Rain",
    "author": "ジダネ",
    "license": "PD",
    "clue": "Many small impacts produce this sound.",
    "explanation": "Raindrops transfer energy to surfaces as they strike, making overlapping vibrations and sound waves.",
    "question": "How might rain sound different on metal compared with grass?",
    "wrong": [
      "Steam escaping",
      "Waves",
      "Cicadas"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Rain.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Rain.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3d/Rain.ogg/Rain.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 8,
    "pack": "everyday",
    "title": "Water dripping into a bowl",
    "author": "ZooFari",
    "license": "BYSA3",
    "clue": "Individual impacts produce separate sounds.",
    "explanation": "Each falling drop disturbs the water surface. The impact and vibrations generate sound.",
    "question": "How does this differ from the sound of many raindrops falling together?",
    "wrong": [
      "Clock ticking",
      "Geiger counter",
      "Rain"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Water_drops_dripping.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Water_drops_dripping.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Water_drops_dripping.ogg/Water_drops_dripping.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 9,
    "pack": "tech",
    "title": "Steam locomotive",
    "author": "Work With Sounds / Konrad Gutkowski and Julian Blaschke",
    "license": "BY4",
    "clue": "A machine uses hot water vapour to produce motion.",
    "explanation": "Steam pressure drives pistons, converting thermal energy into mechanical motion. Escaping steam and moving machinery create the recorded sounds.",
    "question": "Identify two different sound sources within the recording.",
    "wrong": [
      "Heartbeat",
      "Electric fan",
      "Water pump"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:WWS_Steamlocomotive.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/2/22/WWS_Steamlocomotive.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/22/WWS_Steamlocomotive.ogg/WWS_Steamlocomotive.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 10,
    "pack": "tech",
    "title": "Whistling kettle",
    "author": "Work With Sounds / Konrad Gutkowski and Annette Hudemann",
    "license": "BY4",
    "clue": "A household device changes liquid water into gas.",
    "explanation": "Water vapour escaping through a whistle generates pressure oscillations, making a sustained sound. The recording may include the kettle heating before the whistle.",
    "question": "Why does the sound change as water approaches boiling?",
    "wrong": [
      "Wind",
      "Steam locomotive",
      "Bird call"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:WWS_Whistlingkettle.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/8/8f/WWS_Whistlingkettle.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8f/WWS_Whistlingkettle.ogg/WWS_Whistlingkettle.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 48
  },
  {
    "id": 11,
    "pack": "life",
    "title": "Eastern whipbird",
    "author": "Wardie44",
    "license": "PD",
    "difficulty": "challenge",
    "clue": "Listen for a sharp whip-like call.",
    "explanation": "This eastern Australian bird produces a distinctive rising call followed by a sharp crack. A responding call can also be heard.",
    "question": "Which parts of the recording might belong to other birds?",
    "wrong": [
      "Magpie",
      "Kookaburra",
      "Cicada"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Eastern_Whipbird.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Eastern_Whipbird.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ef/Eastern_Whipbird.ogg/Eastern_Whipbird.ogg.mp3",
    "previewStart": 7
  },
  {
    "id": 12,
    "pack": "life",
    "title": "Yellow-tailed black cockatoo",
    "author": "Wardie44",
    "license": "PD",
    "difficulty": "challenge",
    "clue": "A large native parrot makes a drawn-out call.",
    "explanation": "Calls allow these cockatoos to communicate across forested areas. A drawn-out call can travel through air as pressure waves.",
    "question": "What could influence how far that call carries?",
    "wrong": [
      "Australian ringneck",
      "Magpie",
      "Eastern whipbird"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Yellow-tailed_Black_Cockatoos.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/4/40/Yellow-tailed_Black_Cockatoos.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Yellow-tailed_Black_Cockatoos.ogg/Yellow-tailed_Black_Cockatoos.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 13,
    "pack": "life",
    "title": "Australian magpie",
    "author": "Meganesia",
    "license": "BYSA4",
    "difficulty": "standard",
    "clue": "A familiar Australian bird often calls in a musical phrase.",
    "explanation": "Magpies use a variety of vocalisations for communication. Multiple changes in pitch give their calls a distinctive character.",
    "question": "Compare this call with a kookaburra: what observations differ?",
    "wrong": [
      "Kookaburra",
      "Froglet",
      "Cockatoo"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Magpiesong.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/1/19/Magpiesong.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/19/Magpiesong.ogg/Magpiesong.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 14,
    "pack": "life",
    "title": "Australian ringneck parrot",
    "author": "Mpadros",
    "license": "BYSA3",
    "difficulty": "challenge",
    "clue": "This is a short call from a native parrot.",
    "explanation": "The ringneck uses calls to communicate. Short clips can be harder to identify when related species make similar calls.",
    "question": "What further evidence would distinguish similar parrot calls?",
    "wrong": [
      "Eastern whipbird",
      "Magpie",
      "Frog"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Australian_Ringneck_Parrot.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/2/28/Australian_Ringneck_Parrot.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/2/28/Australian_Ringneck_Parrot.ogg/Australian_Ringneck_Parrot.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 15,
    "pack": "body",
    "title": "Coughing",
    "author": "stilgar",
    "license": "PD",
    "difficulty": "standard",
    "clue": "A reflex helps clear the airways.",
    "explanation": "A cough forces air out of the respiratory system, helping clear irritants and mucus.",
    "question": "How could a cough differ acoustically from a sneeze?",
    "wrong": [
      "Sneezing",
      "Laughing",
      "Heartbeat"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Man_coughing.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Man_coughing.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/cc/Man_coughing.ogg/Man_coughing.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 16,
    "pack": "body",
    "title": "Sneezing",
    "author": "jc",
    "license": "PD",
    "difficulty": "standard",
    "clue": "A reflex often begins with irritation in the nose.",
    "explanation": "A sneeze briefly expels air through the nose and mouth, producing a burst of sound.",
    "question": "Is a single sound enough to know why someone sneezed?",
    "wrong": [
      "Coughing",
      "Snoring",
      "Footsteps"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Sneezing.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Sneezing.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d0/Sneezing.ogg/Sneezing.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 17,
    "pack": "body",
    "title": "Breathing while asleep",
    "author": "ezwa",
    "license": "PD",
    "difficulty": "challenge",
    "clue": "A regular flow of air moves through the airways.",
    "explanation": "The sound of breathing arises as air moves through the respiratory passages. Breathing can sound different as airway shape and flow change.",
    "question": "How does the rhythm compare with a heartbeat?",
    "wrong": [
      "Wind in trees",
      "Steam",
      "Running water"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Heavy_breathing_3.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Heavy_breathing_3.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Heavy_breathing_3.ogg/Heavy_breathing_3.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 18,
    "pack": "weather",
    "title": "Strong wind in a forest",
    "author": "W.carter",
    "license": "BYSA4",
    "difficulty": "standard",
    "clue": "Air is moving rapidly past branches and needles.",
    "explanation": "Moving air interacts with trees and the microphone, causing vibrations and turbulence that create sound.",
    "question": "Which features might suggest a strong rather than gentle wind?",
    "wrong": [
      "Rain",
      "Lake waves",
      "Steam engine"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Wind_in_Swedish_pine_forest_at_25_mps.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Wind_in_Swedish_pine_forest_at_25_mps.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f3/Wind_in_Swedish_pine_forest_at_25_mps.ogg/Wind_in_Swedish_pine_forest_at_25_mps.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 19,
    "pack": "weather",
    "title": "Waves breaking on rocks",
    "author": "Dsw4",
    "license": "BY3",
    "difficulty": "standard",
    "clue": "Water repeatedly strikes a solid surface.",
    "explanation": "The movement and impact of water against rocks transfers energy and produces overlapping pressure waves in air.",
    "question": "How could you distinguish this pattern from steady rainfall?",
    "wrong": [
      "Rain",
      "Forest wind",
      "Dripping tap"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Water_on_Rocks.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Water_on_Rocks.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8a/Water_on_Rocks.ogg/Water_on_Rocks.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 20,
    "pack": "weather",
    "title": "Campfire crackling",
    "author": "Dma62",
    "license": "CC0",
    "difficulty": "standard",
    "clue": "An exothermic chemical reaction is taking place.",
    "explanation": "Heating and combustion of wood can release gases and fracture material, producing brief crackling sounds.",
    "question": "How could sound help identify a change without confirming the reaction on its own?",
    "wrong": [
      "Geiger counter",
      "Rain",
      "Cicada"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Fire_Crackle.wav",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/3/32/Fire_Crackle.wav",
    "mp3": null,
    "previewStart": 0
  },
  {
    "id": 21,
    "pack": "tech",
    "title": "440 Hz tuning fork",
    "author": "jmuehlhans",
    "license": "CC0",
    "difficulty": "challenge",
    "clue": "A vibrating metal object produces a relatively steady pitch.",
    "explanation": "When struck, a tuning fork vibrates near its natural frequency. This example is approximately 440 Hz.",
    "question": "How might a fork with a higher frequency sound different?",
    "wrong": [
      "Whistling kettle",
      "Bell",
      "Cicada"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Tuning-fork-440Hz.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/7/70/Tuning-fork-440Hz.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/70/Tuning-fork-440Hz.ogg/Tuning-fork-440Hz.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 22,
    "pack": "tech",
    "title": "Cordless screwdriver",
    "author": "Maximilian Schönherr",
    "license": "BYSA4",
    "difficulty": "challenge",
    "clue": "An electric motor changes speed.",
    "explanation": "A motor converts electrical energy into mechanical motion. Rapid rotation and vibrations produce the changing sound.",
    "question": "What sound evidence suggests the motor speed changes?",
    "wrong": [
      "Vacuum cleaner",
      "Steam locomotive",
      "Electric typewriter"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Akkuschrauber_%E2%80%93_Cordless_Screwdriver.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Akkuschrauber_%E2%80%93_Cordless_Screwdriver.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fa/Akkuschrauber_%E2%80%93_Cordless_Screwdriver.ogg/Akkuschrauber_%E2%80%93_Cordless_Screwdriver.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 23,
    "pack": "everyday",
    "title": "Ticking clock",
    "author": "Marble Toast",
    "license": "CC0",
    "difficulty": "standard",
    "clue": "A mechanism marks out regular intervals.",
    "explanation": "Clock mechanisms can produce a repeated sound associated with movement. The regular interval is a useful observable pattern.",
    "question": "Can you estimate the interval by counting ticks over ten seconds?",
    "wrong": [
      "Water drops",
      "Geiger counter",
      "Heartbeat"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Tick2.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Tick2.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fa/Tick2.ogg/Tick2.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 24,
    "pack": "everyday",
    "title": "Electric typewriter",
    "author": "lonemonk",
    "license": "BY3",
    "difficulty": "challenge",
    "clue": "A machine makes separate impacts when keys are pressed.",
    "explanation": "In an electric typewriter, key activation produces mechanical strikes. The sound pattern reflects the irregular rhythm of typing.",
    "question": "How could you distinguish typing from clock ticks?",
    "wrong": [
      "Computer fan",
      "Geiger counter",
      "Dripping tap"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Smith-Corona_Prestige_Auto_12_typing.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Smith-Corona_Prestige_Auto_12_typing.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d7/Smith-Corona_Prestige_Auto_12_typing.ogg/Smith-Corona_Prestige_Auto_12_typing.ogg.mp3",
    "previewStart": 0
  },
  {
    "id": 25,
    "pack": "everyday",
    "title": "Bicycle bell",
    "author": "TeWeBs",
    "license": "BYSA4",
    "difficulty": "standard",
    "clue": "A vibrating metal object alerts nearby people.",
    "explanation": "Striking the bell causes its metal body to vibrate, transferring energy to air as sound waves.",
    "question": "What causes the ringing sound to fade after the strike?",
    "wrong": [
      "Tuning fork",
      "Kettle",
      "Clock"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Ding_Dong_Bicycle_Bell_A.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Ding_Dong_Bicycle_Bell_A.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f7/Ding_Dong_Bicycle_Bell_A.ogg/Ding_Dong_Bicycle_Bell_A.ogg.mp3",
    "previewStart": 0
  }
];
