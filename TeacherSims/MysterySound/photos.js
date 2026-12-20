// Representative photographs from Wikimedia Commons; displayed only once the answer is revealed.
const REVEAL_PHOTOS = {
  "1": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Bird_%2828612216731%29.jpg/960px-Bird_%2828612216731%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ABird_%2828612216731%29.jpg",
    "title": "Bird (28612216731).jpg",
    "author": "Susanne Nilsson",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "alt": "Laughing kookaburra perched on a branch"
  },
  "2": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Lightning_with_Shelf_Cloud.jpg/960px-Lightning_with_Shelf_Cloud.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ALightning_with_Shelf_Cloud.jpg",
    "title": "Lightning with Shelf Cloud.jpg",
    "author": "Rollingskyphoto",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "Lightning bolts beneath a thundercloud"
  },
  "3": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Geiger_counter_dosimeter_measuring_radiation_-_This_photo_has_been_released_into_the_public_domain._There_are_no_copyrights_you_can_use_and_modify_this_photo_without_asking%2C_and_without_attribution.JPG/960px-thumbnail.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AGeiger_counter_dosimeter_measuring_radiation_-_This_photo_has_been_released_into_the_public_domain._There_are_no_copyrights_you_can_use_and_modify_this_photo_without_asking%2C_and_without_attribution.JPG",
    "title": "Geiger counter dosimeter measuring radiation - This photo has been released into the public domain. There are no copyrights you can use and modify this photo without asking, and without attribution.JPG",
    "author": "Kiwiev",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "Handheld Geiger counter and dosimeter"
  },
  "4": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Heart_Anatomy_Model_%2850692889753%29.jpg/500px-Heart_Anatomy_Model_%2850692889753%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AHeart_Anatomy_Model_%2850692889753%29.jpg",
    "title": "Heart Anatomy Model (50692889753).jpg",
    "author": "YVC Biology Department",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "An anatomical model of a human heart"
  },
  "5": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Common_Froglet_%28Crinia_signifera%29_%289041134272%29.jpg/960px-Common_Froglet_%28Crinia_signifera%29_%289041134272%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ACommon_Froglet_%28Crinia_signifera%29_%289041134272%29.jpg",
    "title": "Common Froglet (Crinia signifera) (9041134272).jpg",
    "author": "Matt from Melbourne, Australia",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Common eastern froglet, Crinia signifera"
  },
  "6": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Cicada_orni_dorsal_Ateret_072015_01.jpg/960px-Cicada_orni_dorsal_Ateret_072015_01.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ACicada_orni_dorsal_Ateret_072015_01.jpg",
    "title": "Cicada orni dorsal Ateret 072015 01.jpg",
    "author": "Sir Shurf",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Cicada on tree bark"
  },
  "7": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Raindrops_on_road.jpg/960px-Raindrops_on_road.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ARaindrops_on_road.jpg",
    "title": "Raindrops on road.jpg",
    "author": "Kenneth Jorgensen",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Rain falling on a road"
  },
  "8": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Water_drops_in_bowl.jpg/960px-Water_drops_in_bowl.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AWater_drops_in_bowl.jpg",
    "title": "Water drops in bowl.jpg",
    "author": "The High Fin Sperm Whale",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "A droplet splashing into a bowl of water"
  },
  "9": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/60103_Flying_Scotsman_Smokin%27.jpg/960px-60103_Flying_Scotsman_Smokin%27.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3A60103_Flying_Scotsman_Smokin%27.jpg",
    "title": "60103 Flying Scotsman Smokin'.jpg",
    "author": "ARG_Flickr",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "A steam locomotive moving with steam and smoke"
  },
  "10": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Czajnik.z.gwizdkiem.na.kuchni.gazowej.JPG/500px-Czajnik.z.gwizdkiem.na.kuchni.gazowej.JPG",
    "page": "https://commons.wikimedia.org/wiki/File%3ACzajnik.z.gwizdkiem.na.kuchni.gazowej.JPG",
    "title": "Czajnik.z.gwizdkiem.na.kuchni.gazowej.JPG",
    "author": "Julo",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "Whistling stovetop kettle on a gas cooker"
  },
  "11": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Eastern_whipbird_%28Psophodes_olivaceus_lateralis%29_Atherton.jpg/960px-Eastern_whipbird_%28Psophodes_olivaceus_lateralis%29_Atherton.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AEastern_whipbird_%28Psophodes_olivaceus_lateralis%29_Atherton.jpg",
    "title": "Eastern whipbird (Psophodes olivaceus lateralis) Atherton.jpg",
    "author": "Charles J. Sharp",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Eastern whipbird"
  },
  "12": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Yellow_Tailed_Black_Cockatoo_01.jpg/960px-Yellow_Tailed_Black_Cockatoo_01.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AYellow_Tailed_Black_Cockatoo_01.jpg",
    "title": "Yellow Tailed Black Cockatoo 01.jpg",
    "author": "KenKnM",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Yellow-tailed black cockatoo"
  },
  "13": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Australian_Magpie.jpg/960px-Australian_Magpie.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AAustralian_Magpie.jpg",
    "title": "Australian Magpie.jpg",
    "author": "Toby Hudson",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Australian magpie"
  },
  "14": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Barnardius_zonarius_-Twenty_Eight_Parrot.jpg/960px-Barnardius_zonarius_-Twenty_Eight_Parrot.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ABarnardius_zonarius_-Twenty_Eight_Parrot.jpg",
    "title": "Barnardius zonarius -Twenty Eight Parrot.jpg",
    "author": "Stephen Barnett",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Australian ringneck parrot"
  },
  "15": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Woman_coughing.png/960px-Woman_coughing.png",
    "page": "https://commons.wikimedia.org/wiki/File%3AWoman_coughing.png",
    "title": "Woman coughing.png",
    "author": "MelConfidentiel",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "A woman coughing into her elbow"
  },
  "16": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/f/f2/BrunetteSneeze.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:BrunetteSneeze.jpg",
    "title": "BrunetteSneeze.jpg",
    "author": "Vera Kratochvil",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "A woman holding a tissue to her nose"
  },
  "17": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Person_Sleeping.JPG/960px-Person_Sleeping.JPG",
    "page": "https://commons.wikimedia.org/wiki/File%3APerson_Sleeping.JPG",
    "title": "Person Sleeping.JPG",
    "author": "Panduh562",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "A person sleeping"
  },
  "18": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Wind_bent_trees_-_panoramio.jpg/960px-Wind_bent_trees_-_panoramio.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AWind_bent_trees_-_panoramio.jpg",
    "title": "Wind bent trees - panoramio.jpg",
    "author": "DB Thats-Me",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Trees bent by wind"
  },
  "19": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Waves_breaking_against_the_seawall_and_rocky_shore_below_Shortland_Esplanade_in_Newcastle%2C_New_South_Wales%2C_Australia.jpg/960px-Waves_breaking_against_the_seawall_and_rocky_shore_below_Shortland_Esplanade_in_Newcastle%2C_New_South_Wales%2C_Australia.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AWaves_breaking_against_the_seawall_and_rocky_shore_below_Shortland_Esplanade_in_Newcastle%2C_New_South_Wales%2C_Australia.jpg",
    "title": "Waves breaking against the seawall and rocky shore below Shortland Esplanade in Newcastle, New South Wales, Australia.jpg",
    "author": "KeepActive Australia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Waves breaking on rocks at Newcastle, NSW"
  },
  "20": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/This_campfire_burns.jpg/960px-This_campfire_burns.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AThis_campfire_burns.jpg",
    "title": "This campfire burns.jpg",
    "author": "Narek Avetisyan (Narek75)",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Campfire with flames and burning wood"
  },
  "21": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/A440_Tuning_Fork.jpg/960px-A440_Tuning_Fork.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AA440_Tuning_Fork.jpg",
    "title": "A440 Tuning Fork.jpg",
    "author": "Zephyris",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "A 440 Hz tuning fork"
  },
  "22": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Cordless_electric_%28screw%29_drill.jpg/500px-Cordless_electric_%28screw%29_drill.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ACordless_electric_%28screw%29_drill.jpg",
    "title": "Cordless electric (screw) drill.jpg",
    "author": "Fructibus",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "Cordless electric screw drill"
  },
  "23": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Mechanical_Stop_Clock.jpg/960px-Mechanical_Stop_Clock.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3AMechanical_Stop_Clock.jpg",
    "title": "Mechanical Stop Clock.jpg",
    "author": "Jeremyida002",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Mechanical stop clock"
  },
  "24": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Panasonic_KX-E508_electric_typewriter.jpg/960px-Panasonic_KX-E508_electric_typewriter.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3APanasonic_KX-E508_electric_typewriter.jpg",
    "title": "Panasonic KX-E508 electric typewriter.jpg",
    "author": "Ross Griff",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Electric typewriter"
  },
  "25": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Bicycle_handle_bars_with_Fietsbel.jpg/960px-Bicycle_handle_bars_with_Fietsbel.jpg",
    "page": "https://commons.wikimedia.org/wiki/File%3ABicycle_handle_bars_with_Fietsbel.jpg",
    "title": "Bicycle handle bars with Fietsbel.jpg",
    "author": "Arjanvanderboon",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Bicycle handlebars with a bell"
  },
  "26": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/A_Beagle_looking_incredulous_with_mouth_open.jpg/500px-A_Beagle_looking_incredulous_with_mouth_open.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:A_Beagle_looking_incredulous_with_mouth_open.jpg",
    "title": "A Beagle looking incredulous with mouth open.jpg",
    "author": "Slyronit",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Beagle with its mouth open"
  },
  "27": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Domestic_cat_resting_indoors.jpg/500px-Domestic_cat_resting_indoors.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Domestic_cat_resting_indoors.jpg",
    "title": "Domestic cat resting indoors.jpg",
    "author": "Confidence24",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Domestic cat resting indoors"
  },
  "28": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Cob_normand_hennissant.jpg/960px-Cob_normand_hennissant.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Cob_normand_hennissant.jpg",
    "title": "Cob normand hennissant.jpg",
    "author": "Amélie Tsaag Valren",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Horse neighing"
  },
  "29": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/9/92/Mudchute_farm_cow.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Mudchute_farm_cow.jpg",
    "title": "Mudchute farm cow.jpg",
    "author": "Caroline Ford",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Cow at Mudchute farm"
  },
  "30": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Sheep_farm.jpg/500px-Sheep_farm.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Sheep_farm.jpg",
    "title": "Sheep farm.jpg",
    "author": "Lady01v",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Sheep on a farm"
  },
  "31": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Rooster_crowing_nsw.jpg/500px-Rooster_crowing_nsw.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Rooster_crowing_nsw.jpg",
    "title": "Rooster crowing nsw.jpg",
    "author": "Steev Selby",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "alt": "Rooster crowing in New South Wales"
  },
  "32": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Hands-Clapping.jpg/960px-Hands-Clapping.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Hands-Clapping.jpg",
    "title": "Hands-Clapping.jpg",
    "author": "Evan-Amos",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Hands positioned to clap"
  },
  "33": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Finger_schnippen.jpg/960px-Finger_schnippen.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Finger_schnippen.jpg",
    "title": "Finger schnippen.jpg",
    "author": "Zauberkiste",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Hand demonstrating finger snapping"
  },
  "34": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Queens_Community_Art_Center-_I._36-76_Roosevelt_Avenue%2C_Queens_%28NYPL_b13668355-482625%29.jpg/960px-Queens_Community_Art_Center-_I._36-76_Roosevelt_Avenue%2C_Queens_%28NYPL_b13668355-482625%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Queens_Community_Art_Center-_I._36-76_Roosevelt_Avenue%2C_Queens_(NYPL_b13668355-482625).jpg",
    "title": "Queens Community Art Center- I. 36-76 Roosevelt Avenue, Queens (NYPL b13668355-482625).jpg",
    "author": "Berenice Abbott",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "Boy with lips pursed as if whistling"
  },
  "35": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Cracking_knuckles.jpg/960px-Cracking_knuckles.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Cracking_knuckles.jpg",
    "title": "Cracking knuckles.jpg",
    "author": "Jaysin Trevino",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Hands demonstrating knuckle cracking"
  },
  "36": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Whitewater_falls_1.jpg/500px-Whitewater_falls_1.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Whitewater_falls_1.jpg",
    "title": "Whitewater falls 1.jpg",
    "author": "Drmies",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Water cascading down a waterfall"
  },
  "37": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/5/52/3.5cm_hail.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:3.5cm_hail.jpg",
    "title": "3.5cm hail.jpg",
    "author": "Bidgee",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Hailstone photographed in Wagga Wagga"
  },
  "38": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Bickley_Brook%2C_Western_Australia%2C_November_2024_03.jpg/960px-Bickley_Brook%2C_Western_Australia%2C_November_2024_03.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Bickley_Brook%2C_Western_Australia%2C_November_2024_03.jpg",
    "title": "Bickley Brook, Western Australia, November 2024 03.jpg",
    "author": "Calistemon",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Bickley Brook in Western Australia"
  },
  "39": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/%D0%A2%D1%80%D0%B5%D1%89%D0%B8%D0%BD%D0%B0_%D0%BD%D0%B0_%D0%BB%D1%8C%D0%B4%D1%83_%D0%91%D0%B0%D0%B9%D0%BA%D0%B0%D0%BB%D0%B0.jpg/960px-%D0%A2%D1%80%D0%B5%D1%89%D0%B8%D0%BD%D0%B0_%D0%BD%D0%B0_%D0%BB%D1%8C%D0%B4%D1%83_%D0%91%D0%B0%D0%B9%D0%BA%D0%B0%D0%BB%D0%B0.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%80%D0%B5%D1%89%D0%B8%D0%BD%D0%B0_%D0%BD%D0%B0_%D0%BB%D1%8C%D0%B4%D1%83_%D0%91%D0%B0%D0%B9%D0%BA%D0%B0%D0%BB%D0%B0.jpg",
    "title": "Трещина на льду Байкала.jpg",
    "author": "Ted.ns",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "alt": "Crack in frozen Lake Baikal"
  },
  "40": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/CH-47_Chinook.jpg/960px-CH-47_Chinook.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:CH-47_Chinook.jpg",
    "title": "CH-47 Chinook.jpg",
    "author": "DiverAndy1",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "Chinook helicopter"
  },
  "41": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/External_33.6k_serial_dial-up_modem.jpg/960px-External_33.6k_serial_dial-up_modem.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:External_33.6k_serial_dial-up_modem.jpg",
    "title": "External 33.6k serial dial-up modem.jpg",
    "author": "Frunze103",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "External dial-up modem"
  },
  "42": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Chainsaw_resting_on_a_gravel_surface_after_cutting_wood_in_a_backyard.jpg/960px-Chainsaw_resting_on_a_gravel_surface_after_cutting_wood_in_a_backyard.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Chainsaw_resting_on_a_gravel_surface_after_cutting_wood_in_a_backyard.jpg",
    "title": "Chainsaw resting on a gravel surface after cutting wood in a backyard.jpg",
    "author": "Shixart1985",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Chainsaw resting on gravel"
  },
  "43": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Canon_T50_with_28mm_lens.jpg/960px-Canon_T50_with_28mm_lens.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Canon_T50_with_28mm_lens.jpg",
    "title": "Canon T50 with 28mm lens.jpg",
    "author": "Lewis Collard",
    "license": "Attribution",
    "licenseUrl": "https://commons.wikimedia.org/wiki/File:Canon_T50_with_28mm_lens.jpg",
    "alt": "Canon T50 film camera"
  },
  "44": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/WE500dialphone.jpg/960px-WE500dialphone.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:WE500dialphone.jpg",
    "title": "WE500dialphone.jpg",
    "author": "ProhibitOnions",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "Western Electric Model 500 telephone"
  },
  "45": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Plain_door_knocker_in_Chapel_Hill.jpg/500px-Plain_door_knocker_in_Chapel_Hill.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Plain_door_knocker_in_Chapel_Hill.jpg",
    "title": "Plain door knocker in Chapel Hill.jpg",
    "author": "Mx. Granger",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "alt": "Metal door knocker"
  },
  "46": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Early_Imperial_Australian_Coins.jpg/960px-Early_Imperial_Australian_Coins.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Early_Imperial_Australian_Coins.jpg",
    "title": "Early Imperial Australian Coins.jpg",
    "author": "Designguy84",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "alt": "Historical Australian coins"
  },
  "47": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Person_turning_a_page_in_an_open_book_while_seated_indoors.jpg/960px-Person_turning_a_page_in_an_open_book_while_seated_indoors.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Person_turning_a_page_in_an_open_book_while_seated_indoors.jpg",
    "title": "Person turning a page in an open book while seated indoors.jpg",
    "author": "Shixart1985",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "alt": "Person turning the page of a book"
  },
  "48": {
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Waschmaschine-Toplader.jpg/330px-Waschmaschine-Toplader.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Waschmaschine-Toplader.jpg",
    "title": "Waschmaschine-Toplader.jpg",
    "author": "Gmhofmann",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "alt": "Top-loading washing machine"
  },
  "49": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Scissor-for-paper.jpg/960px-Scissor-for-paper.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Scissor-for-paper.jpg",
    "title": "Scissor-for-paper.jpg",
    "author": "Pavel Krok",
    "license": "CC BY-SA 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5/",
    "alt": "Scissors designed for paper"
  },
  "50": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Flush_toilet_bowl.jpg/500px-Flush_toilet_bowl.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Flush_toilet_bowl.jpg",
    "title": "Flush toilet bowl.jpg",
    "author": "Dee.lite",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "alt": "Toilet bowl"
  }
};
