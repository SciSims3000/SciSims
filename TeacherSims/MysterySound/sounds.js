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
    "mp3": null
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
    "mp3": null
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
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b8/Geiger_counter.ogg/Geiger_counter.ogg.mp3"
  },
  {
    "id": 4,
    "pack": "life",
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
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/72/HROgg.ogg/HROgg.ogg.mp3"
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
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/71/Crinia_signifera_july08.ogg/Crinia_signifera_july08.ogg.mp3"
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
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Cicada_sound.ogg/Cicada_sound.ogg.mp3"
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
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3d/Rain.ogg/Rain.ogg.mp3"
  },
  {
    "id": 8,
    "pack": "weather",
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
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Water_drops_dripping.ogg/Water_drops_dripping.ogg.mp3"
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
    "mp3": null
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
    "mp3": null
  }
];
