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
  }
};
