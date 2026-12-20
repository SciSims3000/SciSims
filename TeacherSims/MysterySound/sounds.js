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
  },
  {
    "id": 26,
    "pack": "life",
    "title": "Dog barking",
    "author": "Armartinell",
    "license": "BYSA4",
    "clue": "A familiar domestic animal uses this sound to communicate.",
    "explanation": "A dog produces barks as air moves past vibrating vocal folds. Bark pitch and rhythm can vary with size and behaviour.",
    "question": "How could you distinguish a small dog from a large dog by sound alone?",
    "wrong": [
      "Fox calling",
      "Horse neighing",
      "Duck quacking"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Perro_ladrando.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/1/1c/Perro_ladrando.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/1c/Perro_ladrando.ogg/Perro_ladrando.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 27,
    "pack": "life",
    "title": "Cat purring",
    "author": "Sgerbic",
    "license": "BYSA3",
    "clue": "A domestic animal makes a low, repeating sound.",
    "explanation": "Purring involves rhythmic vibrations in the larynx while a cat breathes. The sound can continue during inhalation and exhalation.",
    "question": "How does this sound differ from breathing while asleep?",
    "wrong": [
      "Human snoring",
      "Small motor",
      "Dog growling"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Cat_Purring.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/3/38/Cat_Purring.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/38/Cat_Purring.ogg/Cat_Purring.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 28,
    "pack": "life",
    "title": "Horse neighing",
    "author": "Hü",
    "license": "PD",
    "clue": "A large animal often found on farms communicates this way.",
    "explanation": "A horse produces calls using its vocal apparatus. Airflow and vibrations create changing pitch and a distinctive call pattern.",
    "question": "Which part of the recording makes the animal recognisable?",
    "wrong": [
      "Cow mooing",
      "Donkey braying",
      "Sheep bleating"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Wiehern.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/d/db/Wiehern.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/db/Wiehern.ogg/Wiehern.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 29,
    "pack": "life",
    "title": "Cow mooing",
    "author": "Secretlondon",
    "license": "BYSA3",
    "clue": "A large grazing animal makes a sustained call.",
    "explanation": "Cattle use vocalisations to communicate. Vibrating vocal folds and the size of the vocal tract influence the pitch and tone.",
    "question": "Why might larger animals often produce deeper sounds?",
    "wrong": [
      "Horse neighing",
      "Dog growling",
      "Sheep bleating"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/4/48/Mudchute_cow_1.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/48/Mudchute_cow_1.ogg/Mudchute_cow_1.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 30,
    "pack": "life",
    "title": "Sheep bleating",
    "author": "earthcalling",
    "license": "PD",
    "clue": "A flock animal uses this call to communicate.",
    "explanation": "A sheep produces a bleat by moving air through its vocal folds. Individuals can vary their calls in pitch and duration.",
    "question": "How could you compare recordings of different sheep?",
    "wrong": [
      "Goat calling",
      "Cow mooing",
      "Dog barking"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Sheep_bleating.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/1/13/Sheep_bleating.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/1/13/Sheep_bleating.ogg/Sheep_bleating.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 31,
    "pack": "life",
    "title": "Rooster crowing",
    "author": "Filo gèn'",
    "license": "BYSA4",
    "clue": "A farm bird is famous for its morning call.",
    "explanation": "A rooster makes its crow using its syrinx, the sound-producing organ in birds. Its call has a characteristic pitch and rhythm.",
    "question": "How does the rooster's call differ from a kookaburra's?",
    "wrong": [
      "Australian magpie",
      "Duck quacking",
      "Laughing kookaburra"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Rooster_crowing.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Rooster_crowing.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c5/Rooster_crowing.ogg/Rooster_crowing.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 32,
    "pack": "body",
    "title": "Hands clapping",
    "author": "WikiGrower1",
    "license": "BY4",
    "clue": "Two parts of the body collide rapidly.",
    "explanation": "When hands strike together they move air abruptly and vibrate, producing a short pressure pulse with many frequencies.",
    "question": "Why does a harder clap sound different from a gentler one?",
    "wrong": [
      "Finger snapping",
      "Door knocking",
      "Book closing"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Clap1.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Clap1.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/f4/Clap1.ogg/Clap1.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 33,
    "pack": "body",
    "title": "Finger snapping",
    "author": "cori",
    "license": "PD",
    "clue": "A small, quick movement makes a sharp sound.",
    "explanation": "During a finger snap, the released finger rapidly strikes part of the hand, creating a brief vibration and pressure pulse.",
    "question": "How does the rhythm help identify this sound?",
    "wrong": [
      "Hands clapping",
      "Knuckle cracking",
      "Clock ticking"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Finger_clicks.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Finger_clicks.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/dd/Finger_clicks.ogg/Finger_clicks.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 34,
    "pack": "body",
    "title": "Human whistling",
    "author": "TwoWings",
    "license": "PD",
    "clue": "Air passes through a small opening in the mouth.",
    "explanation": "A person whistles by shaping the lips and mouth so moving air produces a sustained sound. Changing the shape can alter its pitch.",
    "question": "How is whistling different from speaking or singing?",
    "wrong": [
      "Whistling kettle",
      "Bird call",
      "Tuning fork"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Human_whistling.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/d/d2/Human_whistling.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d2/Human_whistling.ogg/Human_whistling.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 35,
    "pack": "body",
    "title": "Knuckle cracking",
    "author": "pwausc1",
    "license": "CC0",
    "clue": "A joint produces a short popping sound.",
    "explanation": "Rapid pressure changes in joint fluid can produce a cavity and an audible pop. A short recording alone cannot reveal the precise mechanism.",
    "question": "What evidence would help distinguish this pop from a finger snap?",
    "wrong": [
      "Finger snapping",
      "Bubble wrap popping",
      "Breaking a twig"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Knuckle_crack.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/a/a8/Knuckle_crack.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a8/Knuckle_crack.ogg/Knuckle_crack.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 36,
    "pack": "weather",
    "title": "Waterfall",
    "author": "Benzband",
    "license": "BYSA3",
    "clue": "Water falls from a height and strikes the surface below.",
    "explanation": "Falling water transfers energy into splashes, turbulence and air motion, producing a broad mixture of sound frequencies.",
    "question": "How might the sound change during a drought?",
    "wrong": [
      "Heavy rain",
      "Strong wind in a forest",
      "Waves breaking on rocks"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Water_fall.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Water_fall.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5d/Water_fall.ogg/Water_fall.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 37,
    "pack": "weather",
    "title": "Hail falling",
    "author": "Amrithraj",
    "license": "BYSA4",
    "clue": "Frozen precipitation strikes a surface.",
    "explanation": "Hailstones produce separate impacts on roofs, windows or the ground. Their size, speed and the surface affect the resulting sound.",
    "question": "How could you distinguish hail from heavy rain using sound evidence?",
    "wrong": [
      "Heavy rain",
      "Popcorn popping",
      "Gravel falling"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Hail_in_Melbourne_19-June-2023.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/6/66/Hail_in_Melbourne_19-June-2023.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/66/Hail_in_Melbourne_19-June-2023.ogg/Hail_in_Melbourne_19-June-2023.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 38,
    "pack": "weather",
    "title": "Flowing creek",
    "author": "TwoWings",
    "license": "BY3",
    "clue": "Moving water passes over small obstacles.",
    "explanation": "Water flowing over stones creates turbulence and bubbles. Many small disturbances combine to produce the familiar rippling sound.",
    "question": "Why does a smooth pool sound different from a shallow, rocky creek?",
    "wrong": [
      "Waterfall",
      "Rain",
      "Water dripping into a bowl"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Brook_sound.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/9/91/Brook_sound.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Brook_sound.ogg/Brook_sound.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 39,
    "pack": "weather",
    "title": "Cracking lake ice",
    "author": "Amada44",
    "license": "BYSA3",
    "clue": "A solid sheet of frozen water releases stress.",
    "explanation": "Thermal or mechanical stress can cause fractures in ice. The sudden release of energy launches vibrations through the ice and surrounding material.",
    "question": "Why can a sound travel through a solid as well as through air?",
    "wrong": [
      "Campfire crackling",
      "Thunder",
      "Breaking a twig"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Sound_of_cracking_ice.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/8/89/Sound_of_cracking_ice.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/89/Sound_of_cracking_ice.ogg/Sound_of_cracking_ice.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 40,
    "pack": "tech",
    "title": "Helicopter rotor",
    "author": "JoBrodie",
    "license": "CC0",
    "clue": "A flying machine uses rapidly rotating blades.",
    "explanation": "Passing rotor blades repeatedly disturb the air and produce a pulsing sound. Rotor speed and blade arrangement affect the pattern.",
    "question": "Why might the pulse rate and perceived pitch change as the helicopter moves?",
    "wrong": [
      "Propeller plane",
      "Steam locomotive",
      "Large fan"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Chinook_helicopter_flying_over_Greenwich_in_London.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Chinook_helicopter_flying_over_Greenwich_in_London.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/3c/Chinook_helicopter_flying_over_Greenwich_in_London.ogg/Chinook_helicopter_flying_over_Greenwich_in_London.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 41,
    "pack": "tech",
    "title": "Dial-up modem",
    "author": "ezwa",
    "license": "PD",
    "clue": "Older computers sent information through telephone lines.",
    "explanation": "Dial-up modems used changing tones to exchange data and establish a connection over an ordinary telephone network.",
    "question": "How could changes in frequency represent information?",
    "wrong": [
      "Fax machine",
      "Radio tuning",
      "Video game alarm"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Dial_up_connection.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/4/4f/Dial_up_connection.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4f/Dial_up_connection.ogg/Dial_up_connection.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 42,
    "pack": "tech",
    "title": "Chainsaw",
    "author": "Leena Ahonen / Work With Sounds / Werstas",
    "license": "BY4",
    "clue": "A motor drives a rapidly moving cutting chain.",
    "explanation": "The motor, chain and cutting interactions generate vibrations. Changing engine speed and load alters pitch and loudness.",
    "question": "Why might the sound change when a cutting tool encounters resistance?",
    "wrong": [
      "Lawnmower",
      "Cordless screwdriver",
      "Vacuum cleaner"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:WWS_Chainsaw.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/3/30/WWS_Chainsaw.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/30/WWS_Chainsaw.ogg/WWS_Chainsaw.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 43,
    "pack": "tech",
    "title": "Film-camera shutter",
    "author": "Francois C",
    "license": "BYSA3",
    "clue": "An older imaging device briefly exposes light-sensitive film.",
    "explanation": "In a mechanical film camera, the shutter and other moving parts produce short clicks during exposure and film advance.",
    "question": "Why might a phone camera be much quieter than a film camera?",
    "wrong": [
      "Electric typewriter",
      "Stapler",
      "Light switch"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Canon_T50_shutter_noise.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/8/88/Canon_T50_shutter_noise.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/88/Canon_T50_shutter_noise.ogg/Canon_T50_shutter_noise.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 44,
    "pack": "tech",
    "title": "Mechanical telephone ringing",
    "author": "CianMcCann",
    "license": "BYSA3",
    "clue": "An older communication device uses a physical bell.",
    "explanation": "An electrical signal activates a mechanism that repeatedly strikes metal bells. The vibrating bells produce the ring.",
    "question": "What differences would you expect between a mechanical bell and a digital ringtone?",
    "wrong": [
      "Bicycle bell",
      "Alarm clock",
      "School bell"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Model_500_Telephone_British_ring.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Model_500_Telephone_British_ring.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e7/Model_500_Telephone_British_ring.ogg/Model_500_Telephone_British_ring.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 45,
    "pack": "everyday",
    "title": "Door knocker",
    "author": "Mx. Granger",
    "license": "CC0",
    "clue": "A metal object is struck against a hard surface.",
    "explanation": "A door knocker creates a brief impact, sending vibrations through the knocker, door and surrounding air.",
    "question": "Why would the same knock sound different on wood and metal?",
    "wrong": [
      "Hammer striking wood",
      "Hands clapping",
      "Book closing"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Door_knocker_audio.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/7/7c/Door_knocker_audio.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7c/Door_knocker_audio.ogg/Door_knocker_audio.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 46,
    "pack": "everyday",
    "title": "Coins jingling",
    "author": "cori",
    "license": "PD",
    "clue": "Several small metal objects collide.",
    "explanation": "When coins move against each other, they vibrate and produce short metallic sounds at different pitches.",
    "question": "How might the number and material of the coins change the sound?",
    "wrong": [
      "Keys jangling",
      "Glass beads",
      "Bicycle bell"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Bag_of_coins.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Bag_of_coins.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Bag_of_coins.ogg/Bag_of_coins.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 47,
    "pack": "everyday",
    "title": "Turning book pages",
    "author": "stephan",
    "license": "PD",
    "clue": "Thin sheets of material move and rub together.",
    "explanation": "Paper bends, slides and vibrates as pages turn. The sound contains many small irregular pressure changes.",
    "question": "Would thicker paper produce the same sound? How could you test this?",
    "wrong": [
      "Plastic bag rustling",
      "Dry leaves",
      "Scissors cutting paper"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Book_paper_pages_assorted.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/7/79/Book_paper_pages_assorted.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/79/Book_paper_pages_assorted.ogg/Book_paper_pages_assorted.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 48,
    "pack": "everyday",
    "title": "Washing machine",
    "author": "Hippocampuz",
    "license": "BYSA4",
    "clue": "An appliance moves water and clothing repeatedly.",
    "explanation": "The motor and moving water produce recurring vibrations as the machine agitates clothing. The sound changes between stages of a wash.",
    "question": "Which features of the clip suggest repeated motion?",
    "wrong": [
      "Dishwasher",
      "Vacuum cleaner",
      "Flowing creek"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Lavadora_en_acci%C3%B3n.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Lavadora_en_acci%C3%B3n.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6b/Lavadora_en_acci%C3%B3n.ogg/Lavadora_en_acci%C3%B3n.ogg.mp3",
    "difficulty": "challenge",
    "previewStart": 0
  },
  {
    "id": 49,
    "pack": "everyday",
    "title": "Scissors cutting paper",
    "author": "hugh",
    "license": "PD",
    "clue": "Two blades move past one another and shear a thin material.",
    "explanation": "The blades transfer force to the paper, separating its fibres and producing brief vibrations with each cut.",
    "question": "Why might cutting cardboard sound different from cutting paper?",
    "wrong": [
      "Turning book pages",
      "Stapler",
      "Finger snapping"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Rejection_letter_cut_into_pieces.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/a/a6/Rejection_letter_cut_into_pieces.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a6/Rejection_letter_cut_into_pieces.ogg/Rejection_letter_cut_into_pieces.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  },
  {
    "id": 50,
    "pack": "everyday",
    "title": "Toilet flushing",
    "author": "DrTrumpet",
    "license": "BYSA4",
    "clue": "Water moves rapidly through a household plumbing fixture.",
    "explanation": "A flush transfers water through the bowl and drain. Turbulence and moving air create changing sound patterns.",
    "question": "What evidence distinguishes this sound from a running tap?",
    "wrong": [
      "Running tap",
      "Washing machine",
      "Waterfall"
    ],
    "source": "https://commons.wikimedia.org/wiki/File:Toilet-flush.ogg",
    "ogg": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Toilet-flush.ogg",
    "mp3": "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4b/Toilet-flush.ogg/Toilet-flush.ogg.mp3",
    "difficulty": "standard",
    "previewStart": 0
  }
];
