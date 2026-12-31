const DEFAULT_RAW = [[1,"One","Metallica","...And Justice for All",447,"1988-08-25"],[2,"For Whom The Bell Tolls - Remastered","Metallica","Ride the Lightning",309,"1984-07-27"],[3,"Master Of Puppets","Metallica","Master of Puppets",515,"1986-03-03"],[4,"Sad But True","Metallica","Metallica",323,"1991-08-12"],[5,"Wherever I May Roam","Metallica","Metallica",403,"1991-08-12"],[6,"Enter Sandman","Metallica","Metallica",331,"1991-08-12"],[7,"The Unforgiven","Metallica","Metallica",386,"1991-08-12"],[8,"Battery","Metallica","Master of Puppets",312,"1986-03-03"],[9,"Welcome Home (Sanitarium)","Metallica","Master of Puppets",387,"1986-03-03"],[10,"Fade To Black - Remastered","Metallica","Ride the Lightning",417,"1984-07-27"],[11,"Blackened","Metallica","...And Justice for All",400,"1988-08-25"],[12,"The Shortest Straw","Metallica","...And Justice for All",395,"1988-08-25"],[13,"All Nightmare Long","Metallica","Death Magnetic",477,"2008-01-01"],[14,"Don't Tread On Me","Metallica","Metallica",240,"1991-08-12"],[15,"The Thing That Should Not Be","Metallica","Master of Puppets",396,"1986-03-03"],[16,"Murder One","Metallica","Hardwired... to Self-Destruct",345,"2016-11-18"],[17,"...And Justice For All","Metallica","...And Justice for All",586,"1988-08-25"],[18,"Eye Of The Beholder","Metallica","...And Justice for All",390,"1988-08-25"],[19,"Sarcastrophe","Slipknot",".5: The Gray Chapter",306,"2014-10-15"],[20,"A.V.I.","Slipknot",".5: The Gray Chapter",332,"2014-10-15"],[21,"The Devil in I","Slipknot",".5: The Gray Chapter",342,"2014-10-15"],[22,"Lech","Slipknot",".5: The Gray Chapter",290,"2014-10-15"],[23,"The Negative One","Slipknot",".5: The Gray Chapter",325,"2014-10-15"],[24,"All Out Life","Slipknot","All Out Life",340,"2018-10-31"],[25,"People = Shit","Slipknot","Iowa",215,"2001-01-01"],[26,"Disasterpiece","Slipknot","Iowa",308,"2001-01-01"],[27,"Everything Ends","Slipknot","Iowa",254,"2001-01-01"],[28,"The Heretic Anthem","Slipknot","Iowa",254,"2001-01-01"],[29,"Left Behind","Slipknot","Iowa",241,"2001-01-01"],[30,"Spit It Out - Hyper Version","Slipknot","Antennas to Hell",144,"2009-09-09"],[31,"The Blister Exists","Slipknot","Vol. 3: (The Subliminal Verses)",319,"2004-01-01"],[32,"Three Nil","Slipknot","Vol. 3: (The Subliminal Verses)",288,"2004-01-01"],[33,"Duality","Slipknot","Vol. 3: (The Subliminal Verses)",252,"2004-01-01"],[34,"Before I Forget","Slipknot","Vol. 3: (The Subliminal Verses)",278,"2004-01-01"],[35,"Scream","Slipknot","Vol. 3: (The Subliminal Verses)",271,"2004-01-01"],[36,"Unsainted","Slipknot","We Are Not Your Kind",260,"2019-08-09"],[37,"Birth Of The Cruel","Slipknot","We Are Not Your Kind",275,"2019-08-09"],[38,"Nero Forte","Slipknot","We Are Not Your Kind",315,"2019-08-09"],[39,"Critical Darling","Slipknot","We Are Not Your Kind",385,"2019-08-09"],[40,"Red Flag","Slipknot","We Are Not Your Kind",251,"2019-08-09"],[41,"Orphan","Slipknot","We Are Not Your Kind",361,"2019-08-09"],[42,"Solway Firth","Slipknot","We Are Not Your Kind",355,"2019-08-09"],[43,"B.Y.O.B.","System Of A Down","Mezmerize",255,"2005-05-17"],[44,"I-E-A-I-A-I-O","System Of A Down","Steal This Album!",188,"2002-11-26"],[45,"Sugar","System Of A Down","System Of A Down",153,"1998-01-01"],[46,"Spiders","System Of A Down","System Of A Down",215,"1998-01-01"],[47,"Toxicity","System Of A Down","Toxicity",218,"2001-09-04"],[48,"Aerials","System Of A Down","Toxicity",235,"2001-09-04"],[49,"Walk","Pantera","Vulgar Display of Power",315,"1992-01-01"],[50,"We’ll Be Back","Megadeth","The Sick, the Dying... and the Dead!",269,"2022-09-02"],[51,"The Trooper - 2015 Remaster","Iron Maiden","Piece of Mind",252,"1983-01-01"],[52,"Nightmare","Avenged Sevenfold","Nightmare",374,"2010-07-25"],[53,"Buried Alive","Avenged Sevenfold","Nightmare",404,"2010-07-25"],[54,"Walk","Avenged Sevenfold","Diamonds in the Rough",321,"2007-07-10"],[55,"This Means War","Avenged Sevenfold","Hail to the King",369,"2013-08-20"],[56,"Hail to the King","Avenged Sevenfold","Hail to the King",305,"2013-08-20"],[57,"Roots Bloody Roots","Sepultura","Roots",212,"1996-02-20"],[58,"Refuse / Resist","Sepultura","Chaos A.D.",199,"1993-09-02"],[59,"Ratamahatta","Sepultura","Roots",270,"1996-02-20"],[60,"The Number of the Beast - 2015 Remaster","Iron Maiden","The Number of the Beast",290,"1982-01-01"],[61,"2 Minutes to Midnight - 2015 Remaster","Iron Maiden","Powerslave",363,"1984-01-01"],[62,"Teutonic Terror","Accept","Blood of the Nations",313,"2010-08-20"],[63,"Delusions of Saviour","Slayer","Repentless",115,"2015-09-11"],[64,"Painkiller","Judas Priest","Painkiller",365,"1990-09-26"],[65,"Territory","Sepultura","Chaos A.D.",287,"1993-09-02"],[66,"The Beautiful People","Marilyn Manson","Antichrist Superstar",218,"1996-01-01"],[67,"Just One Fix","Sepultura","Kairos",211,"2011-06-24"],[68,"Breed Apart","Sepultura","Roots",241,"1996-02-20"],[69,"Skeletons Of Society","Slayer","Seasons in the Abyss",280,"1990-10-09"],[70,"Memento Mori","Lamb of God","Omens",348,"2020-06-19"],[71,"Voice of the Soul","Death","The Sound of Perseverance",223,"1998-09-26"],[72,"Suite-Pee","System Of A Down","System Of A Down",151,"1998-01-01"],[73,"Pulse of the Maggots","Slipknot","Vol. 3: (The Subliminal Verses)",259,"2004-01-01"],[74,"Bounce","System Of A Down","Toxicity",114,"2001-09-04"],[75,"Custer","Slipknot",".5: The Gray Chapter",254,"2014-10-15"],[76,"Purity","Slipknot","Slipknot",265,"2009-09-09"],[77,"All Hope Is Gone","Slipknot","All Hope Is Gone",284,"2008-08-22"],[78,"Interloper - Demo","Slipknot","Slipknot (10th Anniversary Edition)",139,"2009-09-09"],[79,"Vermilion","Slipknot","Vol. 3: (The Subliminal Verses)",316,"2004-01-01"],[80,"Hive Mind","Slipknot","The End, So Far",315,"2022-09-30"],[81,"Falling Away from Me","Korn","Issues",270,"1999-11-09"],[82,"Got the Life","Korn","Follow the Leader",225,"1998-08-18"],[83,"Warranty","Slipknot","The End, So Far",231,"2022-09-30"],[84,"Spectrum","Sepultura","Kairos",241,"2011-06-24"],[85,"Orgasmatron","Sepultura","Arise (Remastered)",254,"1991-03-20"],[86,"Arise","Sepultura","Arise",198,"1991-03-20"],[87,"Kairos","Sepultura","Kairos",215,"2011-06-24"],[88,"Born Strong","Sepultura","Kairos",278,"2011-06-24"],[89,"Structure Violence Azzes","Sepultura","Kairos",337,"2011-06-24"],[90,"Machine Messiah","Sepultura","Machine Messiah",354,"2017-01-13"],[91,"Fear of the Dark - 2015 Remaster","Iron Maiden","Fear of the Dark",438,"1992-01-01"],[92,"Spit","Sepultura","Roots",165,"1996-02-20"],[93,"Dictatorshit","Sepultura","Roots",84,"1996-02-20"],[94,"Carry On","Avenged Sevenfold","Black Ops II (Soundtrack)",255,"2012-09-24"],[95,"Diluted","Slipknot","Slipknot",203,"1999-01-01"],[96,"Liberate","Slipknot","Slipknot",184,"1999-01-01"],[97,"Aces High - 2015 Remaster","Iron Maiden","Powerslave",271,"1984-01-01"],[98,"Alexander the Great (356-323 B.C.) - 2015 Remaster","Iron Maiden","Somewhere in Time",517,"1986-01-01"],[99,"Children of the Damned - 2015 Remaster","Iron Maiden","The Number of the Beast",275,"1982-01-01"],[100,"Rime of the Ancient Mariner - 2015 Remaster","Iron Maiden","Powerslave",818,"1984-01-01"],[101,"The Evil That Men Do - 2015 Remaster","Iron Maiden","Seventh Son of a Seventh Son",274,"1988-01-01"],[102,"Opium of the People","Slipknot","Vol. 3: (The Subliminal Verses)",192,"2004-01-01"],[103,"Dusted","Sepultura","Roots",243,"1996-02-20"],[104,"The Clairvoyant - 2015 Remaster","Iron Maiden","Seventh Son of a Seventh Son",267,"1988-01-01"],[105,"Hallowed Be Thy Name - 2015 Remaster","Iron Maiden","The Number of the Beast",431,"1982-01-01"],[106,"Tornado Of Souls - 2004 Remix","Megadeth","Rust in Peace",319,"1990-10-04"],[107,"Silent Scream","Slayer","South of Heaven",186,"1988-01-01"],[108,"Spit Out The Bone","Metallica","Hardwired... to Self-Destruct",429,"2016-11-18"],[109,"Hangar 18 - 2004 Remix","Megadeth","Rust in Peace",311,"1990-10-04"],[110,"Surfacing","Slipknot","Slipknot",218,"1999-01-01"],[111,"No Life","Slipknot","Slipknot",167,"1999-01-01"],[112,"Inherit the Earth","Burn The Priest","Burn the Priest",209,"2018-05-18"],[113,"Honey Bucket","Burn The Priest","Burn the Priest",163,"2018-05-18"],[114,"Jesus Built My Hotrod","Burn The Priest","Burn the Priest",373,"2018-05-18"],[115,"We Gotta Know","Burn The Priest","Burn the Priest",207,"2018-05-18"],[116,"Laid to Rest","Lamb of God","Ashes of the Wake",230,"2004-08-26"],[117,"Kerosene","Burn The Priest","Burn the Priest",372,"2018-05-18"],[118,"Sphinx","Gojira","Fortitude",240,"2021-04-30"],[119,"Filth Upon Filth","Soulfly","Totem",173,"2022-08-05"],[120,"Flying Whales","Gojira","From Mars to Sirius",464,"2005-09-27"],[121,"If You Want Peace... Prepare For War","Children Of Bodom","Are You Dead Yet?",237,"2005-01-01"],[122,"Bastards Of Bodom","Children Of Bodom","Are You Dead Yet?",207,"2005-01-01"],[123,"Needled 24 / 7","Children Of Bodom","Hate Crew Deathroll",248,"2004-01-01"],[124,"Under Grass and Clover","Children Of Bodom","Hexed",213,"2019-03-08"],[125,"The Nameless","Slipknot","Vol. 3: (The Subliminal Verses)",268,"2004-01-01"],[126,"Gematria (The Killing Name)","Slipknot","All Hope Is Gone",361,"2008-08-22"],[127,"Sulfur","Slipknot","All Hope Is Gone",277,"2008-08-22"],[128,"Vendetta","Slipknot","All Hope Is Gone",315,"2008-08-22"],[129,"This Cold Black","Slipknot","All Hope Is Gone",280,"2008-08-22"],[130,"Psychosocial","Slipknot","All Hope Is Gone",283,"2008-08-22"],[131,"Unstable","Adema","Unstable",192,"2003-06-11"],[132,"Hallowed Be Thy Name","Machine Head","The Blackening",447,"2007-03-27"],[133,"Animal I Have Become","Three Days Grace","One-X",231,"2006-06-25"],[134,"Nomad","Sepultura","Chaos A.D.",299,"1993-09-02"],[135,"Freak On a Leash","Korn","Follow the Leader",255,"1998-08-18"],[136,"512","Lamb of God","VII: Sturm und Drang",284,"2015-07-24"],[137,"Altered State","Sepultura","Arise",394,"1991-03-20"],[138,"Harvester Of Sorrow","Metallica","...And Justice for All",345,"1988-08-25"],[139,"Under the Waste Command","Municipal Waste","Slime and Punishment",110,"2017-06-23"],[140,"Thrasher's Abattoir","Carcass","Surgical Steel",110,"2013-09-13"],[141,"Blind","Korn","Korn",258,"1994-10-11"],[142,"Snuff","Slipknot","All Hope Is Gone",276,"2008-08-22"],[143,"Halo","Machine Head","The Blackening",543,"2007-03-27"],[144,"Amazonia","Gojira","Fortitude",300,"2021-04-30"],[145,"1985","Carcass","Surgical Steel",75,"2013-09-13"],[146,"Let Go","Illdisposed","The Prestige",68,"2008-03-28"],[147,"The Heaviest Matter of the Universe","Gojira","From Mars to Sirius",237,"2005-09-27"],[148,"(sic)","Slipknot","Slipknot",199,"1999-01-01"],[149,"Eyeless","Slipknot","Slipknot",236,"1999-01-01"],[150,"Wait and Bleed","Slipknot","Slipknot",147,"1999-01-01"],[151,"Silvera","Gojira","Magma",212,"2016-06-17"],[152,"L'enfant sauvage","Gojira","L'Enfant Sauvage",257,"2012-06-26"],[153,"Born in Winter","Gojira","L'Enfant Sauvage",231,"2012-06-26"],[154,"Another World","Gojira","Another World",264,"2021-04-30"],[155,"Oroborus","Gojira","The Way of All Flesh",321,"2008-10-06"],[156,"Born For One Thing","Gojira","Fortitude",260,"2021-04-30"],[157,"Holy Wars...The Punishment Due - 2004 Remix","Megadeth","Rust in Peace",392,"1990-10-04"],[158,"Not Ready to Die","Avenged Sevenfold","Not Ready to Die",425,"2011-05-02"],[159,"Bloodline","Slayer","God Hates Us All",216,"2001-01-01"],[160,"Born Stubborn","Sepultura","Roots",247,"1996-02-20"],[161,"Losfer Words (Big 'Orra) - 2015 Remaster","Iron Maiden","Powerslave",255,"1984-01-01"],[162,"The Shooting Star","Gojira","Magma",342,"2016-06-17"],[163,"Prison Song","System Of A Down","Toxicity",201,"2001-09-04"],[164,"Cowboys from Hell","Pantera","Cowboys from Hell",243,"1990-07-20"],[165,"Nookie","Limp Bizkit","Significant Other",289,"1999-01-01"],[166,"Vandals Nest","Sepultura","Machine Messiah",167,"2017-01-13"],[167,"Redneck","Lamb of God","Sacrament",220,"2006-08-22"],[168,"Zero Tolerance","Death","Symbolic",288,"1995-03-19"],[169,"Biotech Is Godzilla","Sepultura","Chaos A.D.",112,"1993-09-02"],[170,"This Love","Pantera","Vulgar Display of Power",393,"1992-01-01"],[171,"Sympathy","Pissing Razors","Where Death Lives",203,"1999-04-20"],[172,"Domination","Pantera","Cowboys from Hell",305,"1990-07-20"],[173,"Axis Rot","Burn The Priest","Burn the Priest",184,"2018-05-18"],[174,"Mouth for War","Pantera","Vulgar Display of Power",237,"1992-01-01"],[175,"Sun Doesn't Rise","Mushroomhead","XIII",193,"2003-01-01"],[176,"Straighthate","Sepultura","Roots",321,"1996-02-20"],[177,"The Day That Never Comes","Metallica","Death Magnetic",476,"2008-01-01"],[178,"Shepherd of Fire","Avenged Sevenfold","Hail to the King",323,"2013-08-20"],[179,"Creeping Death - Remastered","Metallica","Ride the Lightning",395,"1984-07-27"],[180,"Dystopia","Megadeth","Dystopia",299,"2016-01-22"],[181,"Down for Life","Testament","The Gathering",203,"1999-06-08"],[182,"Repentless","Slayer","Repentless",199,"2015-09-11"],[183,"Dead Embryonic Cells","Sepultura","Arise",292,"1991-03-20"],[184,"Dig","Mudvayne","L.D. 50",162,"2000-08-13"],[185,"Orion","Metallica","Master of Puppets",507,"1986-03-03"],[186,"Disposable Heroes","Metallica","Master of Puppets",496,"1986-03-03"],[187,"Ride The Lightning - Remastered","Metallica","Ride the Lightning",396,"1984-07-27"],[188,"Welcome","Slipknot","Vol. 3: (The Subliminal Verses)",195,"2004-01-01"],[189,"Slaughtered","Pantera","Far Beyond Driven",237,"1994-01-01"],[190,"Blacklist","Exodus","Tempo of the Damned",376,"2004-02-02"],[191,"I'm Broken","Pantera","Far Beyond Driven",264,"1994-01-01"],[192,"Brotherhood of the Snake","Testament","Brotherhood of the Snake",253,"2016-10-28"],[193,"Get This","Slipknot","Slipknot",123,"2009-09-09"],[194,"Ten Ton Hammer","Machine Head","The More Things Change...",254,"1997-01-01"],[195,"A New Level - 2012 Remaster","Pantera","Vulgar Display of Power",237,"1992-01-01"],[196,"Backbone","Gojira","From Mars to Sirius",258,"2005-09-27"],[197,"Descending","Lamb of God","Sacrament",215,"2006-08-22"],[198,"The Pale King","Testament","Brotherhood of the Snake",291,"2016-10-28"],[199,"Hourglass","Lamb of God","Ashes of the Wake",240,"2004-08-26"],[200,"Bat Country","Avenged Sevenfold","City of Evil",311,"2005-06-06"],[201,"Forget to Remember - From Saw II - Original Soundtrack","Mudvayne","Lost and Found",215,"2005-01-01"],[202,"Strife","Trivium","Vengeance Falls",269,"2013-10-08"],[203,"Caught Somewhere in Time - 2015 Remaster","Iron Maiden","Somewhere in Time",447,"1986-01-01"],[204,"Stranger in a Strange Land - 2015 Remaster","Iron Maiden","Somewhere in Time",346,"1986-01-01"],[205,"Given Up","Linkin Park","Minutes to Midnight",189,"2007-05-14"],[206,"Symbolic","Death","Symbolic",392,"1995-03-19"],[207,"Spirit Crusher","Death","The Sound of Perseverance",407,"1998-09-26"],[208,"Flesh and the Power It Holds","Death","The Sound of Perseverance",506,"1998-09-26"],[209,"Lack of Comprehension","Death","Human",223,"1991-10-22"],[210,"Trapped In A Corner","Death","Individual Thought Patterns",254,"1993-10-26"],[211,"Crystal Mountain","Death","Symbolic",307,"1995-03-19"],[212,"Almost Easy","Avenged Sevenfold","Avenged Sevenfold",234,"2007-10-26"],[213,"Fight Fire With Fire - Remastered","Metallica","Ride the Lightning",284,"1984-07-27"],[214,"Walk with Me In Hell","Lamb of God","Sacrament",311,"2006-08-22"],[215,"Dead Memories","Slipknot","All Hope Is Gone",268,"2008-08-22"],[216,"Only One","Slipknot","Slipknot",144,"2009-09-09"],[217,"5 Minutes Alone","Pantera","Far Beyond Driven",347,"1994-01-01"],[218,"Propaganda","Sepultura","Chaos A.D.",213,"1993-09-02"],[219,"Demonic Refusal","Testament","Demonic",321,"1997-06-09"],[220,"Skeptic","Slipknot",".5: The Gray Chapter",286,"2014-10-15"],[221,"Nomadic","Slipknot",".5: The Gray Chapter",258,"2014-10-15"],[222,"Love","Gojira","Terra Incognita",259,"2001-03-19"],[223,"Remembrance","Gojira","The Link",275,"2003-04-18"],[224,"Mouth of Kala","Gojira","L'Enfant Sauvage",351,"2012-06-26"],[225,"The art of dying","Gojira","The Way of All Flesh",594,"2008-10-13"],[226,"My Own Summer (Shove It)","Deftones","Around the Fur",214,"1997-10-27"],[227,"Grace","Lamb of God","Wrath",236,"2009-02-23"],[228,"Be Still and Know","Machine Head","Unto the Locust",343,"2011-09-21"],[229,"Stranded","Gojira","Magma",269,"2016-06-17"],[230,"Davidian","Machine Head","Burn My Eyes",296,"1994-08-08"],[231,"Set To Fail","Lamb of God","Wrath",226,"2009-02-23"],[232,"Amen","Sepultura","Chaos A.D.",267,"1993-09-02"],[233,"Kaiowas","Sepultura","Chaos A.D.",223,"1993-09-02"],[234,"Manifest","Sepultura","Chaos A.D.",289,"1993-09-02"],[235,"Murder","Sepultura","Arise",206,"1991-03-20"],[236,"Under Siege (Regnum Irae)","Sepultura","Arise",294,"1991-03-20"],[237,"Natural Born Killer","Avenged Sevenfold","Nightmare",315,"2010-07-25"],[238,"Contractor","Lamb of God","Wrath",202,"2009-02-23"],[239,"Deathamphetamine","Exodus","Shovel Headed Kill Machine",511,"2005-10-04"],[240,"Empty Words","Death","Symbolic",382,"1995-03-19"],[241,"Funeral Hymn","Exodus","The Atrocity Exhibition... Exhibit A",517,"2007-10-26"],[242,"Salt the Wound","Exodus","Blood In, Blood Out",264,"2014-10-10"],[243,"Riot Act","Exodus","The Atrocity Exhibition... Exhibit A",217,"2007-10-26"],[244,"Persona Non Grata","Exodus","Persona Non Grata",450,"2021-11-19"],[245,"The Beatings Will Continue (Until Morale Improves)","Exodus","Persona Non Grata",181,"2021-11-19"],[246,"Blood in Blood Out","Exodus","Blood In, Blood Out",222,"2014-10-10"],[247,"Save Me","Avenged Sevenfold","Nightmare",656,"2010-07-25"],[248,"Bedlam 1-2-3","Exodus","The Atrocity Exhibition... Exhibit A",479,"2007-10-26"],[249,"Culling the Herd","Exodus","Tempo of the Damned",367,"2004-02-02"],[250,"Impaler","Exodus","Tempo of the Damned",324,"2004-02-02"],[251,"My Last Nerve","Exodus","Blood In, Blood Out",370,"2014-10-10"],[252,"Forward March","Exodus","Tempo of the Damned",458,"2004-02-02"],[253,"War Is My Shepherd","Exodus","Tempo of the Damned",267,"2004-02-02"],[254,"Esoteric Surgery","Gojira","The Way of All Flesh",344,"2008-10-06"],[255,"Scavenger of Human Sorrow","Death","The Sound of Perseverance",416,"1998-09-26"],[256,"Painkiller","Death","The Sound of Perseverance",362,"1998-09-26"],[257,"Food for the Worms","Exodus","Blood In, Blood Out",382,"2014-10-10"],[258,"Psycho Holiday","Pantera","Cowboys from Hell",319,"1990-07-20"],[259,"In Human Form","Death","Individual Thought Patterns",237,"1993-10-26"],[260,"Wrapped in the Arms of Rage","Exodus","Blood In, Blood Out",270,"2014-10-10"],[261,"Honor Killings","Exodus","Blood In, Blood Out",342,"2014-10-10"],[262,"Clone","Gojira","The Link",297,"2009-01-01"],[263,"March of the Sycophants","Exodus","Exhibit B: The Human Condition",405,"2010-05-07"],[264,"The Cell","Gojira","Magma",197,"2016-06-17"],[265,"Children of a Worthless God","Exodus","The Atrocity Exhibition... Exhibit A",504,"2007-10-26"],[266,"Love?","Strapping Young Lad","Alien",293,"2005-01-01"],[267,"Jealousy","Death","Individual Thought Patterns",221,"1993-10-26"],[268,"44 Magnum Opus","Exodus","Shovel Headed Kill Machine",416,"2005-10-04"],[269,"As It Was, as It Soon Shall Be","Exodus","The Atrocity Exhibition... Exhibit A",315,"2007-10-26"],[270,"Low Lands","Gojira","Magma",363,"2016-06-17"],[271,"Explosia","Gojira","L'Enfant Sauvage",399,"2012-06-26"],[272,"Creeping Death","Stone Sour","Straight Outta Burbank...",395,"2015-04-28"],[273,"Tempo of the Damned","Exodus","Tempo of the Damned",261,"2004-02-02"],[274,"I Am Abomination","Exodus","Shovel Headed Kill Machine",204,"2005-10-04"],[275,"Space Time","Gojira","The Link",320,"2009-01-01"],[276,"Shroud of Urine","Exodus","Tempo of the Damned",291,"2004-02-02"],[277,"Afterlife","Avenged Sevenfold","Avenged Sevenfold",352,"2007-10-26"],[278,"Burn, Hollywood, Burn","Exodus","Exhibit B: The Human Condition",245,"2010-05-07"],[279,"Bite the Pain","Death","The Sound of Perseverance",269,"1998-09-26"],[280,"Ruin","Lamb of God","As the Palaces Burn",234,"2003-05-05"],[281,"Downfall","Exodus","Exhibit B: The Human Condition",381,"2010-05-07"],[282,"Unholy Confessions","Avenged Sevenfold","Waking the Fallen",283,"2003-08-26"],[283,"Beast and the Harlot","Avenged Sevenfold","City of Evil",343,"2005-06-06"],[284,"Burn It Down","Avenged Sevenfold","City of Evil",298,"2005-06-06"],[285,"Blinded in Chains","Avenged Sevenfold","City of Evil",394,"2005-06-06"],[286,"Trashed and Scattered","Avenged Sevenfold","City of Evil",351,"2005-06-06"],[287,"I Won't See You Tonight Part 2","Avenged Sevenfold","Waking the Fallen",284,"2003-08-26"],[288,"Toxic Garbage Island","Gojira","The Way of All Flesh",246,"2008-10-13"],[289,"Vacuity","Gojira","The Way of All Flesh",291,"2008-10-13"],[290,"Lizard Skin","Gojira","Terra Incognita",270,"2001-03-19"],[291,"Imperium","Machine Head","Through the Ashes of Empires",401,"2003-12-16"],[292,"Now You've Got Something to Die For","Lamb of God","Ashes of the Wake",219,"2004-08-26"],[293,"Omertá","Lamb of God","Ashes of the Wake",286,"2004-08-26"],[294,"Nothing Remains","Chimaira","Chimaira",336,"2005-08-01"],[295,"Locust","Machine Head","Unto the Locust",456,"2011-09-21"],[296,"Power Trip","Chimaira","The Impossibility of Reason",166,"2003-05-05"],[297,"11th Hour","Lamb of God","As the Palaces Burn",224,"2003-05-06"],[298,"A Devil In God's Country","Lamb of God","As the Palaces Burn",194,"2003-05-06"],[299,"In Defense Of Our Good Name","Lamb of God","As the Palaces Burn",250,"2003-05-06"],[300,"Vigil","Lamb of God","As the Palaces Burn",283,"2003-05-06"],[301,"The Faded Line","Lamb of God","Ashes of the Wake",278,"2004-08-26"],[302,"Blood Of The Scribe","Lamb of God","Ashes of the Wake",263,"2004-08-26"],[303,"One Gun","Lamb of God","Ashes of the Wake",239,"2004-08-26"],[304,"Break You","Lamb of God","Ashes of the Wake",215,"2004-08-26"],[305,"What I've Become","Lamb of God","Ashes of the Wake",208,"2004-08-26"],[306,"Ashes of the Wake","Lamb of God","Ashes of the Wake",345,"2004-08-26"],[307,"Remorse Is for the Dead","Lamb of God","Ashes of the Wake",340,"2004-08-26"],[308,"Pathetic","Lamb of God","Sacrament",271,"2006-08-22"],[309,"Foot to the Throat","Lamb of God","Sacrament",193,"2006-08-22"],[310,"Blacken the Cursed Sun","Lamb of God","Sacrament",328,"2006-08-22"],[311,"Forgotten (Lost Angels)","Lamb of God","Sacrament",185,"2006-08-22"],[312,"Requiem","Lamb of God","Sacrament",251,"2006-08-22"],[313,"More Time to Kill","Lamb of God","Sacrament",217,"2006-08-22"],[314,"Beating On Death's Door","Lamb of God","Sacrament",307,"2006-08-22"],[315,"The Passing","Lamb of God","Wrath",120,"2009-02-23"],[316,"In Your Words","Lamb of God","Wrath",324,"2009-02-23"],[317,"Without Judgement","Death","Symbolic",328,"1995-03-19"],[318,"The Garden of Bleeding","Exodus","The Atrocity Exhibition... Exhibit A",349,"2007-10-26"],[319,"R.E.M.F.","Exodus","Persona Non Grata",262,"2021-11-19"],[320,"Iconoclasm","Exodus","The Atrocity Exhibition... Exhibit A",474,"2007-10-26"],[321,"Collateral Damage","Exodus","Blood In, Blood Out",327,"2014-10-10"],[322,"Condemn The Hive","Lamb of God","Wrath",221,"2009-02-23"],[323,"Shoulder Of Your God - Bonus Track","Lamb of God","Wrath",355,"2009-02-23"],[324,"We Die Alone - Bonus Track","Lamb of God","Wrath",278,"2009-02-23"],[325,"Reclamation","Lamb of God","Wrath",426,"2009-02-23"],[326,"Choke Sermon","Lamb of God","Wrath",200,"2009-02-23"],[327,"Everything To Nothing","Lamb of God","Wrath",230,"2009-02-23"],[328,"Dead Seeds","Lamb of God","Wrath",221,"2009-02-23"],[329,"Broken Hands","Lamb of God","Wrath",233,"2009-02-23"],[330,"Desolation","Lamb of God","Resolution",234,"2012-01-24"],[331,"Scar Spangled Banner","Exodus","Tempo of the Damned",401,"2004-02-02"],[332,"Liquid Fire","Gojira","L'Enfant Sauvage",257,"2012-06-26"],[333,"Pure Hatred","Chimaira","The Impossibility of Reason",256,"2003-05-05"],[334,"Resurrection","Chimaira","Resurrection",277,"2007-03-02"],[335,"Salvation","Chimaira","Chimaira",320,"2005-08-01"],[336,"Cleansation","Chimaira","The Impossibility of Reason",247,"2003-05-05"],[337,"Sacred Serenity","Death","Symbolic",267,"1995-03-19"],[338,"Fucking Hostile","Pantera","Vulgar Display of Power",168,"1992-01-01"],[339,"Rise","Pantera","Vulgar Display of Power",276,"1992-01-01"],[340,"No Good (Attack the Radical)","Pantera","Vulgar Display of Power",289,"1992-01-01"],[341,"Scene Two: I. Overture 1928","Dream Theater","Metropolis Pt. 2: Scenes from a Memory",217,"1999-01-01"],[342,"Slipping Into Madness","Exodus","Persona Non Grata",333,"2021-11-19"],[343,"Heresy","Pantera","Cowboys from Hell",286,"1990-07-20"],[344,"Critical Acclaim","Avenged Sevenfold","Avenged Sevenfold",315,"2007-10-26"],[345,"Misanthrope","Death","Symbolic",303,"1995-03-19"],[346,"The Mirror","Dream Theater","Awake",405,"1994-10-03"],[347,"Resurrection Man","Lamb of God","Omens",299,"2020-06-19"],[348,"More Than Meets the Eye","Testament","The Formation of Damnation",273,"2008-04-25"],[349,"Death Blooms","Mudvayne","L.D. 50",291,"2000-08-13"],[350,"I Will Be Heard","Hatebreed","Perseverance",178,"2002-01-01"],[351,"Still Echoes","Lamb of God","VII: Sturm und Drang",262,"2015-07-24"],[352,"Ghost Walking","Lamb of God","Resolution",270,"2012-01-24"],[353,"The Killing Floor","Lamb of God","Omens",256,"2026-03-13"],[354,"Ditch","Lamb of God","Omens",217,"2022-10-07"],[355,"Poison Dream","Lamb of God, Jamey Jasta","Omens",297,"2020-06-19"],[356,"Hit The Wall","Lamb of God","Resolution",219,"2012-01-24"],[357,"COLD BLOOD","HEALTH, Lamb of God","DISCO4 :: PART II",326,"2022-04-08"],[358,"Blunt Force Blues","Lamb of God","Omens",251,"2026-03-13"]];
/* ---------------- data layer: the list lives in the browser, so imports/edits survive reloads ---------------- */
const STORE_KEY = "catalogo-musical:v1";
function readStore(){
  let s = null;
  try { s = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) {}
  if (!s){ try { const w = JSON.parse(window.name || "null"); if (w && w.k === STORE_KEY) s = w.v; } catch (e) {} }
  return s && Array.isArray(s.rows) && s.rows.length ? s : null;
}
function writeStore(obj){
  try {
    const _cur = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (_cur && Array.isArray(_cur.rows) && obj && Array.isArray(obj.rows)) {
      // Trava de IDs: se qualquer faixa com ID Spotify sumir sem _allowRemove, bloqueia
      if (!obj._allowRemove) {
        const _newIds = new Set(obj.rows.map(_nr => _nr && _nr[6] && _nr[6].id).filter(Boolean));
        const _missing = _cur.rows.filter(_er => _er && _er[6] && _er[6].id && !_newIds.has(_er[6].id));
        if (_missing.length) {
          console.error('[writeStore] bloqueado: ' + _missing.length + ' faixa(s) com ID Spotify sumiram dos novos dados — escrita cancelada. IDs: ' + _missing.map(_m => _m[6].id).slice(0,5).join(', '));
          return false;
        }
      }
      // Trava de datas/álbuns: nunca sobrescrever data completa com só o ano, nem álbum gravado
      const _exMap = new Map();
      const _exAlbMap = new Map();
      for (const _er of _cur.rows) {
        const _eid = _er && _er[6] && _er[6].id;
        const _ed  = String((_er && _er[5]) || '');
        const _ea  = _er && _er[3] != null ? String(_er[3]) : '';
        if (_eid && _ed.length > 4) _exMap.set(_eid, _ed);
        if (_eid && _ea !== '') _exAlbMap.set(_eid, _ea);
      }
      if (_exMap.size || _exAlbMap.size) {
        for (const _nr of obj.rows) {
          const _nid = _nr && _nr[6] && _nr[6].id;
          if (!_nid) continue;
          const _exDate = _exMap.get(_nid);
          const _newDate = String((_nr && _nr[5]) || '');
          // bloqueia apenas downgrade de precisão (ex: "2009-09-09" → "2009"), não correções manuais
          if (_exDate && _newDate.length > 0 && _newDate.length < _exDate.length)
            _nr[5] = _exDate;
          const _exAlb = _exAlbMap.get(_nid);
          const _newAlb = (_nr[3] != null) ? String(_nr[3]) : '';
          if (_exAlb && _newAlb !== '' && _exAlb !== _newAlb)
            _nr[3] = _exAlb;
        }
      }
    }
  } catch(e) {}
  let ok = false;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(obj)); ok = true; } catch (e) {}
  try { window.name = JSON.stringify({k: STORE_KEY, v: obj}); ok = true; } catch (e) {}
  if (ok) try { window.STORE = readStore(); } catch(e) {}
  return ok;
}
function clearStore(){ try { localStorage.removeItem(STORE_KEY); } catch (e) {} try { window.name = ""; } catch (e) {} }
/* safeReload: única função de recarga automática; bloqueia após 2 recargas em 30 s */
const safeReload = (function(){
  const _SK = STORE_KEY + ':reload-guard';
  const _MAX = 2, _WIN = 30000;
  return function(reason){
    try {
      const _now = Date.now();
      const _ts = JSON.parse(sessionStorage.getItem(_SK) || '[]').filter(t => _now - t < _WIN);
      if (_ts.length >= _MAX){
        console.error('[safeReload] bloqueado (' + (reason || '?') + '): ' + _ts.length + ' recargas automáticas nos últimos 30s — painel continua funcionando');
        return;
      }
      _ts.push(_now); sessionStorage.setItem(_SK, JSON.stringify(_ts));
    } catch(e) {}
    location.reload();
  };
})();
window.safeReload = safeReload;
function setFlash(msg){ try { sessionStorage.setItem(STORE_KEY + ":flash", msg); } catch (e) {} }
function takeFlash(){ try { const m = sessionStorage.getItem(STORE_KEY + ":flash"); sessionStorage.removeItem(STORE_KEY + ":flash"); return m; } catch (e) { return null; } }
const STORE = readStore();
const RAW0 = STORE ? STORE.rows : DEFAULT_RAW;   // linhas como estão salvas
/* "é a mesma banda" (o site não detectou: "Guns N' Roses" x "Guns N Roses"): nome (minúsculo) → nome que fica. Só na visualização:
   o que está salvo na playlist e nos arquivos baixados não muda (t.artistRaw guarda o original) */
const ALIAS_KEY = "catalogo-musical:artist-alias";
const ALIAS = (() => { try { return JSON.parse(localStorage.getItem(ALIAS_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveAlias = () => { try { localStorage.setItem(ALIAS_KEY, JSON.stringify(ALIAS)); } catch (e) {} };
const NI = "Não identificado";
const coll = new Intl.Collator("pt-BR", {sensitivity: "base", numeric: true});
/* numa faixa com vários artistas (feat., parceria) o principal (o primeiro) sempre conta; os outros só contam
   se tiverem pelo menos uma faixa solo (sem feat.) na lista. Sem faixa solo, a faixa vai só pro principal —
   até aparecer uma faixa solo de algum participante, e aí ele passa a contar também nas parcerias.
   splitArtistsAll devolve todos, só pra saber se a faixa é uma parceria */
const ARTIST_SEP = /\s*(?:,|&|\/|\bfeat\.?(?=\s)|\bft\.?(?=\s))\s*/i;
const splitArtistsAll = s => s.split(ARTIST_SEP).map(x => x.trim()).filter(Boolean);
// troca cada artista da faixa pelo nome que a pessoa escolheu (mantém os separadores: "A feat. B")
const aliasArtist = a => Object.keys(ALIAS).length ? a.split(/(\s*(?:,|&|\/|feat\.?(?=\s)|ft\.?(?=\s))\s*)/i).map((x, i) => i % 2 ? x : (ALIAS[x.trim().toLowerCase()] ? x.replace(x.trim(), ALIAS[x.trim().toLowerCase()]) : x)).join("") : a;
const RAW = RAW0.map(r => { const a = String(r[2] || ""), b = aliasArtist(a); return a === b ? r : [r[0], r[1], b, ...r.slice(3)]; });
const SOLO = new Set();   // artistas (minúsculo) com pelo menos uma faixa solo na lista
for (const r of RAW){ const all = splitArtistsAll(String(r[2] || "")); if (all.length === 1) SOLO.add(all[0].toLowerCase()); }
// posições (em splitArtistsAll) dos artistas que contam nessa faixa: o principal e quem tem faixa solo
const countedIdx = all => all.map((a, i) => i).filter(i => i === 0 || SOLO.has(all[i].toLowerCase()));
const splitArtists = s => { const all = splitArtistsAll(s.toLowerCase()); return countedIdx(all).map(i => all[i]); };
const splitArtistsRaw = s => { const all = splitArtistsAll(s); return countedIdx(all).map(i => all[i]); };

/* ---------- álbuns que são o mesmo ("Symbolic" e "Symbolic (Remastered Version)") ----------
   Do mesmo artista principal, o site junta sozinho os álbuns que só mudam na marca de edição (remaster, deluxe, bonus…).
   Quando o nome só se parece (um é o começo do outro, ou a grafia é quase igual), ele fica "em dúvida" e pergunta na tela
   Duplicadas e covers › Álbuns. As respostas ficam salvas. O nome que prevalece num grupo é sempre o MAIS CURTO. */
const ALBMERGE_KEY = "catalogo-musical:album-merges";
const ALBMERGE = (() => { try { const o = JSON.parse(localStorage.getItem(ALBMERGE_KEY) || "null"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } })();
const saveAlbMerge = () => { try { localStorage.setItem(ALBMERGE_KEY, JSON.stringify(ALBMERGE)); } catch (e) {} };
const albTokens = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").split(/[^a-z0-9]+/).filter(Boolean);
const ED_KW = /^(remaster|remastered|remasterizado|remasterizada|remastering|mastered|deluxe|expanded|anniversary|edition|edicao|version|bonus|special|collector|collectors|reissue|remix|remixed|mono|stereo|digital|explicit|clean|international|import|japan|japanese)$/;
const ED_OK = /^(the|of|and|track|tracks|with|from|new|mix|mixed|disc|cd|re|\d{2,4}s?|\d+(st|nd|rd|th))$/;
const editionish = txt => { const t = albTokens(txt); return t.length > 0 && t.some(w => ED_KW.test(w)) && t.every(w => ED_KW.test(w) || ED_OK.test(w)); };
function albCore(name){   // o nome sem a marca de edição, em palavras: "Symbolic (Remastered Version)" -> ["symbolic"]
  let s = String(name);
  s = s.replace(/\s*[(\[]([^)\]]*)[)\]]/g, (m, inner) => editionish(inner) ? "" : m);
  s = s.replace(/\s+[-–—:]\s+([^-–—:]+)$/, (m, rest) => editionish(rest) ? "" : m);
  const t = albTokens(s); return t.length ? t : albTokens(name);
}
function lev(a, b){
  const p = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++){ let prev = p[0]; p[0] = i; for (let j = 1; j <= b.length; j++){ const t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; } }
  return p[b.length];
}
function albRelation(ta, tb){   // "auto" = mesmo álbum (só muda a edição) · "doubt" = parece, mas pergunta · null = outro álbum
  const A = ta.join(" "), B = tb.join(" ");
  if (A === B) return {kind: "auto"};
  const [s, l] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
  if (l.length > s.length && s.every((w, i) => w === l[i])){   // um nome é o começo do outro ("Human" e "Human Live")
    const extra = l.slice(s.length);
    const sequel = extra.every(w => /^(\d+|i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii|vol|volume|part|pt|chapter)$/.test(w));   // "II", "Vol. 2": é outro álbum, não pergunta
    return !sequel && extra.length <= 3 ? {kind: "doubt", why: "um nome é o começo do outro"} : null;
  }
  if (A.length >= 6 && B.length >= 6 && 1 - lev(A, B) / Math.max(A.length, B.length) >= .85) return {kind: "doubt", why: "nomes quase iguais (grafia diferente)"};
  return null;
}
const albArtKey = a => { a = String(a || "").trim(); return a ? (splitArtists(a)[0] || a.toLowerCase()) : ""; };
function _dateBetter(a, b) {
  if (!a) return b; if (!b) return a;
  const ya = a.slice(0, 4), yb = b.slice(0, 4);
  if (ya < yb) return a; if (ya > yb) return b;
  const yo = s => /^\d{4}(-01-01)?$/.test(s);
  if (!yo(a) && yo(b)) return a; if (yo(a) && !yo(b)) return b;
  return a <= b ? a : b;
}
function analyzeAlbums(raw){
  const byArt = new Map(), map = new Map(), dates = new Map(), groups = [], doubts = [], rejected = [];
  for (const r of raw){
    const alb = String(r[3] || "").trim(); if (!alb) continue;
    const key = albArtKey(r[2]), e = byArt.get(key) || byArt.set(key, {name: String(r[2] || "").trim(), albs: new Map(), dmin: new Map()}).get(key);
    e.albs.set(alb, (e.albs.get(alb) || 0) + 1);
    const d = String(r[5] || "").trim();
    if (/^\d{4}/.test(d)){ e.dmin.set(alb, _dateBetter(d, e.dmin.get(alb))); }
  }
  for (const [art, {name: artName, albs, dmin}] of byArt){
    const names = [...albs.keys()]; if (names.length < 2) continue;
    const core = new Map(names.map(n => [n, albCore(n)])), parent = new Map(names.map(n => [n, n]));
    const find = x => { while (parent.get(x) !== x){ parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
    const edges = [];
    for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++){
      const rel = albRelation(core.get(names[i]), core.get(names[j])); if (!rel) continue;
      const [a, b] = names[i] < names[j] ? [names[i], names[j]] : [names[j], names[i]], id = `${art}|${a}|${b}`;
      edges.push({art, artName, a, b, id, rel, dec: ALBMERGE[id], ca: albs.get(a), cb: albs.get(b)});
    }
    const used = [];
    for (const e of edges){
      if (e.dec === "nao"){ rejected.push(e); continue; }
      if (e.rel.kind === "auto" || e.dec === "sim"){ parent.set(find(e.a), find(e.b)); used.push(e); }
    }
    for (const e of edges) if (e.dec !== "nao" && !(e.rel.kind === "auto" || e.dec === "sim") && find(e.a) !== find(e.b)) doubts.push(e);
    const comps = new Map();
    for (const n of names){ const k = find(n); if (!comps.has(k)) comps.set(k, []); comps.get(k).push(n); }
    for (const list of comps.values()){
      if (list.length < 2) continue;
      const canon = [...list].sort((x, y) => x.length - y.length || albs.get(y) - albs.get(x) || x.localeCompare(y))[0];   // o nome mais curto prevalece
      for (const n of list) map.set(art + "|" + n, canon);
      // a data do álbum unificado é a MAIS ANTIGA entre as edições (a original, não a do relançamento)
      const oldest = list.map(n => dmin.get(n)).filter(Boolean).reduce((best, d) => _dateBetter(best, d), "") || "";
      if (oldest) for (const n of list) dates.set(art + "|" + n, oldest);
      const ids = used.filter(e => list.includes(e.a) && list.includes(e.b));
      groups.push({art, artName, canon, oldest, variants: list.map(n => ({name: n, count: albs.get(n)})).sort((x, y) => x.name.length - y.name.length || x.name.localeCompare(y.name)), ids: ids.map(e => e.id), confirmed: ids.some(e => e.rel.kind !== "auto" || e.dec === "sim")});
    }
  }
  return {map, dates, groups, doubts, rejected};
}
const ALBUM_INFO = analyzeAlbums(RAW);
const albumCanon = (artist, album) => {
  const raw = String(album || "").trim(); if (!raw) return NI;
  const mapped = ALBUM_INFO.map.get(albArtKey(artist) + "|" + raw); if (mapped) return mapped;
  let s = raw;
  s = s.replace(/\s*[(\[]([^)\]]*)[)\]]/g, (m, inner) => editionish(inner) ? "" : m);
  s = s.replace(/\s+[-–—:]\s+([^-–—:]+)$/, (m, rest) => editionish(rest) ? "" : m);
  return s.trim() || raw;
};
/* gênero é do artista (não da faixa) no Spotify: um mapa nome-do-artista (minúsculo) → gêneros,
   guardado à parte da playlist porque vale pra qualquer lista. [] = pesquisado e sem gênero */
const GENRE_KEY = "catalogo-musical:genres";
const GENRES = (() => { try { return JSON.parse(localStorage.getItem(GENRE_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveGenres = () => { try { localStorage.setItem(GENRE_KEY, JSON.stringify(GENRES)); } catch (e) {} };
const hasGenre = k => Object.prototype.hasOwnProperty.call(GENRES, k) && Array.isArray(GENRES[k]);
function genresOf(artist){
  if (artist === NI) return [];
  const parts = splitArtists(artist), out = new Set();
  for (const p of parts){ if (!hasGenre(p)) return null; GENRES[p].forEach(g => out.add(g)); }   // null = falta pesquisar algum artista da faixa
  return [...out];
}
/* gênero "de reserva" da Apple (sem login, não gasta o limite do Spotify). Só pra exibir e calcular:
   a música continua "sem gênero" (t.gs) até buscar no Spotify — o gênero de lá é mais detalhado */
const AGENRE_KEY = "catalogo-musical:genres-apple";
const AGENRES = (() => { try { return JSON.parse(localStorage.getItem(AGENRE_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveAGenres = () => { try { localStorage.setItem(AGENRE_KEY, JSON.stringify(AGENRES)); } catch (e) {} };
/* gênero do MusicBrainz (tags de artista, sem login, ~1 req/s): terceira fonte */
const MBGENRE_KEY = "catalogo-musical:genres-mb";
const MBGENRES = (() => { try { return JSON.parse(localStorage.getItem(MBGENRE_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveMBGenres = () => { try { localStorage.setItem(MBGENRE_KEY, JSON.stringify(MBGENRES)); } catch (e) {} };
const mbHasGenre = p => Object.prototype.hasOwnProperty.call(MBGENRES, p);
/* gênero do TheAudioDB (artista, sem login, público): quarta fonte */
const TADB_KEY = "catalogo-musical:genres-tadb";
const TADBGENRES = (() => { try { return JSON.parse(localStorage.getItem(TADB_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveTADBGenres = () => { try { localStorage.setItem(TADB_KEY, JSON.stringify(TADBGENRES)); } catch (e) {} };
const tadbHasGenre = p => Object.prototype.hasOwnProperty.call(TADBGENRES, p);
/* gênero do Deezer (artista, sem login, público): quinta fonte */
const DEEZER_KEY = "catalogo-musical:genres-deezer";
const DEEZERGENRES = (() => { try { return JSON.parse(localStorage.getItem(DEEZER_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveDeezerGenres = () => { try { localStorage.setItem(DEEZER_KEY, JSON.stringify(DEEZERGENRES)); } catch (e) {} };
const deezerHasGenre = p => Object.prototype.hasOwnProperty.call(DEEZERGENRES, p);
const spotifyHas = p => hasGenre(p) && GENRES[p].length > 0;
/* ---- última playlist selecionada (persiste entre recargas) -------------- */
const LAST_PL_KEY = "catalogo-musical:last-playlist";
/* ---- favoritas e etiquetas -------------------------------------------- */
const TAGS_KEY = "catalogo-musical:tags";
const TAGS = (() => { try { const o = JSON.parse(localStorage.getItem(TAGS_KEY) || "null"); const base = (o && o.musicas) ? o : {musicas: {}, bandas: {}}; if (!base.albuns) base.albuns = {}; if (!base.generos) base.generos = {}; return base; } catch (e) { return {musicas: {}, bandas: {}, albuns: {}, generos: {}}; } })();
const saveTags = () => { try { localStorage.setItem(TAGS_KEY, JSON.stringify(TAGS)); } catch (e) {} };
function tagsEntry(t, create) {
  const mk = t.m && t.m.id;
  if (mk) {
    if (TAGS.musicas[mk]) return TAGS.musicas[mk];
    const ok = (t.title || "").trim().toLowerCase() + "|" + (splitArtists(t.artist || "")[0] || "");
    if (TAGS.musicas[ok]) { TAGS.musicas[mk] = TAGS.musicas[ok]; delete TAGS.musicas[ok]; saveTags(); return TAGS.musicas[mk]; }
    if (!create) return null;
    TAGS.musicas[mk] = {}; saveTags(); return TAGS.musicas[mk];
  }
  const ok = (t.title || "").trim().toLowerCase() + "|" + (splitArtists(t.artist || "")[0] || "");
  if (TAGS.musicas[ok]) return TAGS.musicas[ok];
  if (!create) return null;
  TAGS.musicas[ok] = {}; saveTags(); return TAGS.musicas[ok];
}
const isFavTrack = t => { const e = tagsEntry(t); return !!(e && e.f); };
const isFavBand = band => { const e = TAGS.bandas[String(band).toLowerCase()]; return !!(e && e.f); };
const isFavAlbum = album => { const e = TAGS.albuns[String(album).toLowerCase()]; return !!(e && e.f); };
const isFavGenre = genre => { const e = TAGS.generos[String(genre).toLowerCase()]; return !!(e && e.f); };
const isFavT = t => isFavTrack(t) || (t.bands || []).some(isFavBand) || isFavAlbum(t.album) || getTrackGenreNames(t).some(isFavGenre);
const trackTagsOf = t => { const e = tagsEntry(t); return (e && e.t) || []; };
const bandTagsOf = band => { const e = TAGS.bandas[String(band).toLowerCase()]; return (e && e.t) || []; };
const trackHasTagVal = (t, tag) => trackTagsOf(t).includes(tag) || (t.bands || []).some(b => bandTagsOf(b).includes(tag));
function allTagNames() {
  const s = new Set();
  [TAGS.musicas, TAGS.bandas, TAGS.albuns, TAGS.generos].forEach(obj =>
    Object.values(obj || {}).forEach(v => (v.t || []).forEach(x => s.add(x))));
  return [...s].sort((a, b) => a.localeCompare(b, "pt-BR"));
}
function tagColor(tag) {
  let h = 0; for (let i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) & 0x7FFFFFFF; return `hsl(${h % 360}, 55%, 60%)`;
}
function toggleTrackFav(t) {
  const e = tagsEntry(t, true); const wasOff = !e.f; e.f = wasOff ? 1 : 0;
  if (!e.f && !(e.t && e.t.length)) { const mk = t.m && t.m.id; const ok = (t.title||"").trim().toLowerCase()+"|"+(splitArtists(t.artist||"")[0]||""); if (mk) delete TAGS.musicas[mk]; else delete TAGS.musicas[ok]; }
  saveTags(); return wasOff;
}
function toggleBandFav(band) {
  const k = String(band).toLowerCase();
  if (!TAGS.bandas[k]) TAGS.bandas[k] = {};
  const wasOff = !TAGS.bandas[k].f; TAGS.bandas[k].f = wasOff ? 1 : 0;
  if (!TAGS.bandas[k].f && !(TAGS.bandas[k].t && TAGS.bandas[k].t.length)) delete TAGS.bandas[k];
  saveTags(); return wasOff;
}
function toggleAlbumFav(album) {
  const k = String(album).toLowerCase();
  if (!TAGS.albuns[k]) TAGS.albuns[k] = {};
  const wasOff = !TAGS.albuns[k].f; TAGS.albuns[k].f = wasOff ? 1 : 0;
  if (!TAGS.albuns[k].f && !(TAGS.albuns[k].t && TAGS.albuns[k].t.length)) delete TAGS.albuns[k];
  saveTags(); return wasOff;
}
function toggleGenreFav(genre) {
  const k = String(genre).toLowerCase();
  if (!TAGS.generos[k]) TAGS.generos[k] = {};
  const wasOff = !TAGS.generos[k].f; TAGS.generos[k].f = wasOff ? 1 : 0;
  if (!TAGS.generos[k].f && !(TAGS.generos[k].t && TAGS.generos[k].t.length)) delete TAGS.generos[k];
  saveTags(); return wasOff;
}
const albumTagsOf = album => { const e = TAGS.albuns[String(album).toLowerCase()]; return (e && e.t) || []; };
const genreTagsOf = genre => { const e = TAGS.generos[String(genre).toLowerCase()]; return (e && e.t) || []; };
function addTagToAlbum(album, tag) {
  const k = String(album).toLowerCase();
  if (!TAGS.albuns[k]) TAGS.albuns[k] = {};
  if (!TAGS.albuns[k].t) TAGS.albuns[k].t = [];
  if (!TAGS.albuns[k].t.includes(tag) && TAGS.albuns[k].t.length < 30) { TAGS.albuns[k].t.push(tag); saveTags(); return true; } return false;
}
function removeTagFromAlbum(album, tag) {
  const k = String(album).toLowerCase(); if (!TAGS.albuns[k]) return;
  TAGS.albuns[k].t = (TAGS.albuns[k].t || []).filter(x => x !== tag);
  if (!TAGS.albuns[k].f && !TAGS.albuns[k].t.length) delete TAGS.albuns[k];
  saveTags();
}
function addTagToGenre(genre, tag) {
  const k = String(genre).toLowerCase();
  if (!TAGS.generos[k]) TAGS.generos[k] = {};
  if (!TAGS.generos[k].t) TAGS.generos[k].t = [];
  if (!TAGS.generos[k].t.includes(tag) && TAGS.generos[k].t.length < 30) { TAGS.generos[k].t.push(tag); saveTags(); return true; } return false;
}
function removeTagFromGenre(genre, tag) {
  const k = String(genre).toLowerCase(); if (!TAGS.generos[k]) return;
  TAGS.generos[k].t = (TAGS.generos[k].t || []).filter(x => x !== tag);
  if (!TAGS.generos[k].f && !TAGS.generos[k].t.length) delete TAGS.generos[k];
  saveTags();
}
function addTagToTrack(t, tag) {
  const e = tagsEntry(t, true); if (!e.t) e.t = [];
  if (!e.t.includes(tag) && e.t.length < 30) { e.t.push(tag); saveTags(); return true; } return false;
}
function removeTagFromTrack(t, tag) {
  const e = tagsEntry(t); if (!e) return;
  e.t = (e.t || []).filter(x => x !== tag);
  if (!e.f && !e.t.length) { const mk = t.m && t.m.id; const ok = (t.title||"").trim().toLowerCase()+"|"+(splitArtists(t.artist||"")[0]||""); if (mk) delete TAGS.musicas[mk]; else delete TAGS.musicas[ok]; }
  saveTags();
}
function addTagToBand(band, tag) {
  const k = String(band).toLowerCase();
  if (!TAGS.bandas[k]) TAGS.bandas[k] = {};
  if (!TAGS.bandas[k].t) TAGS.bandas[k].t = [];
  if (!TAGS.bandas[k].t.includes(tag) && TAGS.bandas[k].t.length < 30) { TAGS.bandas[k].t.push(tag); saveTags(); return true; } return false;
}
function removeTagFromBand(band, tag) {
  const k = String(band).toLowerCase(); if (!TAGS.bandas[k]) return;
  TAGS.bandas[k].t = (TAGS.bandas[k].t || []).filter(x => x !== tag);
  if (!TAGS.bandas[k].f && !TAGS.bandas[k].t.length) delete TAGS.bandas[k];
  saveTags();
}
// gêneros bloqueados por artista (override manual de metadado errado)
const GENRE_BLOCK = {
  "slipknot": ["alternative rock"],
};
// gêneros forçados por artista (adiciona independente do que a fonte diz)
const GENRE_ADD = {
  "slipknot":            ["nu-metal", "alternative metal", "heavy metal"],
  "lamb of god":         ["groove metal", "thrash metal", "heavy metal"],
  "exodus":              ["thrash metal", "speed metal", "heavy metal"],
  "sepultura":           ["thrash metal", "groove metal", "death metal"],
  "gojira":              ["death metal", "groove metal", "progressive metal"],
  "metallica":           ["thrash metal", "heavy metal", "speed metal"],
  "avenged sevenfold":   ["heavy metal", "metalcore", "hard rock"],
  "death":               ["death metal", "progressive metal"],
  "iron maiden":         ["heavy metal", "nwobhm", "speed metal"],
  "pantera":             ["groove metal", "heavy metal", "thrash metal"],
  "system of a down":    ["alternative metal", "nu-metal", "hard rock"],
  "dream theater":       ["progressive metal", "progressive rock", "heavy metal"],
  "machine head":        ["groove metal", "thrash metal", "heavy metal"],
  "burn the priest":     ["groove metal", "thrash metal"],
  "chimaira":            ["groove metal", "metalcore", "alternative metal"],
  "megadeth":            ["thrash metal", "heavy metal", "speed metal"],
  "mudvayne":            ["nu-metal", "groove metal", "alternative metal"],
  "slayer":              ["thrash metal", "speed metal", "death metal"],
  "testament":           ["thrash metal", "speed metal", "heavy metal"],
  "korn":                ["nu-metal", "alternative metal", "alternative rock"],
  "children of bodom":   ["melodic death metal", "power metal", "speed metal"],
  "accept":              ["heavy metal", "speed metal", "nwobhm"],
  "carcass":             ["death metal", "melodic death metal", "grindcore"],
  "adema":               ["nu-metal", "alternative rock", "hard rock"],
  "deftones":            ["alternative metal", "nu-metal", "alternative rock"],
  "hatebreed":           ["metalcore", "hardcore punk", "heavy metal"],
  "health":              ["industrial rock", "noise rock", "electronic"],
  "illdisposed":         ["death metal", "groove metal"],
  "judas priest":        ["heavy metal", "speed metal", "nwobhm"],
  "limp bizkit":         ["nu-metal", "rap metal", "alternative metal"],
  "linkin park":         ["nu-metal", "alternative rock", "hard rock"],
  "marilyn manson":      ["industrial metal", "alternative metal", "hard rock"],
  "meshuggah":           ["djent", "progressive metal", "groove metal"],
  "municipal waste":     ["thrash metal", "crossover thrash", "speed metal"],
  "mushroomhead":        ["industrial metal", "nu-metal", "alternative metal"],
  "pissing razors":      ["groove metal", "thrash metal"],
  "soulfly":             ["groove metal", "nu-metal", "alternative metal"],
  "stone sour":          ["alternative metal", "hard rock", "heavy metal"],
  "strapping young lad": ["industrial metal", "progressive metal", "groove metal"],
  "three days grace":    ["alternative metal", "hard rock", "post-grunge"],
  "trivium":             ["metalcore", "thrash metal", "heavy metal"],
};
// gênero que aparece: Spotify → MusicBrainz → TheAudioDB → Deezer → Apple
function shownGenres(artist){
  if (artist === NI) return [];
  const out = new Set(); let any = false;
  for (const p of splitArtists(artist)){
    const pk = p.toLowerCase();
    const blocked = GENRE_BLOCK[pk] || [];
    const forced = GENRE_ADD[pk] || [];
    const g = spotifyHas(p) ? GENRES[p]
      : (Array.isArray(MBGENRES[p]) && MBGENRES[p].length ? MBGENRES[p]
      : (Array.isArray(TADBGENRES[p]) && TADBGENRES[p].length ? TADBGENRES[p]
      : (Array.isArray(DEEZERGENRES[p]) && DEEZERGENRES[p].length ? DEEZERGENRES[p]
      : (Array.isArray(AGENRES[p]) ? AGENRES[p] : null))));
    if (g){ any = true; g.filter(x => !blocked.includes(x)).forEach(x => out.add(x)); }
    if (forced.length){ any = true; forced.forEach(x => out.add(x)); }
  }
  return any ? [...out] : null;
}
/* allGenresByCover: coleta todas as fontes disponíveis pra um artista (para divergência) */
function allGenresBySource(p){
  const out = {};
  if (spotifyHas(p)) out.Spotify = GENRES[p];
  if (Array.isArray(MBGENRES[p]) && MBGENRES[p].length) out.MusicBrainz = MBGENRES[p];
  if (Array.isArray(TADBGENRES[p]) && TADBGENRES[p].length) out.TheAudioDB = TADBGENRES[p];
  if (Array.isArray(DEEZERGENRES[p]) && DEEZERGENRES[p].length) out.Deezer = DEEZERGENRES[p];
  if (Array.isArray(AGENRES[p]) && AGENRES[p].length) out.Apple = AGENRES[p];
  return out;
}
/* root genre: agrupa gêneros detalhados num balde simples para comparar fontes */
const GENRE_ROOT_RULES = [
  ["metal",      /\bmetal/],
  ["rock",       /\brock\b/],
  ["hip-hop",    /\bhip.?hop\b|\brap\b/],
  ["jazz",       /\bjazz\b/],
  ["classical",  /\bclassical\b/],
  ["electronic", /\belectronic\b|\bedm\b|\btechno\b|\bhouse\b|\bdrum.?and.?bass\b/],
  ["country",    /\bcountry\b/],
  ["folk",       /\bfolk\b/],
  ["r&b",        /\br.?b\b|\bsoul\b/],
  ["punk",       /\bpunk\b/],
  ["blues",      /\bblues\b/],
  ["pop",        /\bpop\b/],
];
function rootGenre(genres){ const s = (genres||[]).join(" ").toLowerCase(); for (const [r,re] of GENRE_ROOT_RULES) if (re.test(s)) return r; return null; }
function genreToRoot(g){ g = (g||"").toLowerCase(); for (const [r,re] of GENRE_ROOT_RULES) if (re.test(g)) return r; return null; }
/* ---- helpers para gênero por IA (Gemini) -------------------------------- */
function gTitleCase(s){
  return (s||"").replace(/\b\w+/g, w => w.length <= 2 ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}
const _GNORM = {
  "bay area thrash metal":"Thrash Metal","bay area thrash":"Thrash Metal","bay area metal":"Thrash Metal","bay area":"Thrash Metal",
  "nu-metal":"Nu Metal","nu metal":"Nu Metal","numetal":"Nu Metal",
  "nwobhm":"NWOBHM","n.w.o.b.h.m.":"NWOBHM",
  "american metal":"Heavy Metal","american heavy metal":"Heavy Metal",
  "crossover thrash":"Crossover Thrash","progressive metal":"Progressive Metal",
};
function normGenre(g){
  const lo = (g||"").toLowerCase().trim();
  return _GNORM[lo] || gTitleCase(lo);
}
/* [[genre, weight], ...] — IA (gai_pct) > Spotify (t.ge); duplicados mesclados */
function getTrackGenres(t){
  if (t.gai_pct && t.gai_pct.length){
    const total = t.gai_pct.reduce((s,[,p]) => s + (p||0), 0) || 1;
    const m = new Map();
    for (const [g,p] of t.gai_pct){ const n = normGenre(g); m.set(n, (m.get(n)||0) + (p||0)/total); }
    return [...m];
  }
  if (t.ge && t.ge.length){
    const w = 1/t.ge.length, m = new Map();
    for (const g of t.ge) m.set(gTitleCase(g), w);
    return [...m];
  }
  return [];
}
function getTrackGenreNames(t){ return getTrackGenres(t).map(([g]) => g); }
function getTrackGenresPrimary(t){
  if (t.gai_pct && t.gai_pct.length) return [[normGenre(t.gai_pct[0][0]), 1]];
  if (t.ge && t.ge.length) return [[gTitleCase(t.ge[0]), 1]];
  return [];
}
const PRIMARY_THRESHOLD = 40;
/* retorna array de nomes de gênero (strings) para pertencimento — sem pesos */
function getTrackGenreKeys(t, mode) {
  if (!t.gai_pct || !t.gai_pct.length) {
    if (!t.ge || !t.ge.length) return [];
    if (mode === 'all') return t.ge.map(g => gTitleCase(g));
    return [gTitleCase(t.ge[0])];
  }
  if (mode === 'all') {
    return [...new Set(t.gai_pct.map(([g]) => normGenre(g)))];
  }
  const maxPct = t.gai_pct[0][1];
  return [...new Set(
    t.gai_pct
      .filter(([, p]) => p === maxPct || p >= PRIMARY_THRESHOLD)
      .map(([g]) => normGenre(g))
  )];
}
/* coluna 7 (opcional): dados extras que vêm de graça na resposta do Spotify —
   x explícita (0/1) · ty tipo do lançamento (album/single/compilation) · tn nº da faixa no álbum ·
   tt total de faixas do álbum · aid IDs dos artistas */
const TYPE_PT = {album: "Álbum", single: "Single/EP", compilation: "Coletânea"};
// campos planos (pra tabelas e ordenação); null/"" = dado que não existe pra essa música
function extraProps(m, gs){
  const ok = !!(m && m.x !== undefined);
  return {genre: gs && gs.length ? gs.join(", ") : "", ex: ok ? m.x : null,
    ty: ok && m.ty || ""};
}
/* "bandas" de uma faixa = os artistas que contam nela (principal + quem tem faixa solo). Cada uma é uma banda
   nos filtros, nas contagens e nos gráficos; o texto original ("A, B") continua em t.artist só para exibir.
   A grafia é a da primeira vez que o artista aparece, pra "Lamb of God" e "lamb of god" serem a mesma banda. */
const BAND_NAME = new Map();
function bandsOf(artist){
  if (artist === NI) return [NI];
  return splitArtistsRaw(artist).map(n => { const k = n.toLowerCase(); if (!BAND_NAME.has(k)) BAND_NAME.set(k, n); return BAND_NAME.get(k); });
}
const bandsOfRow = r => r.bands || [r.artist];
const hasBand = (r, name) => { const k = String(name).toLowerCase(); return bandsOfRow(r).some(b => b.toLowerCase() === k); };
/* data completa pela Apple (sem login, não gasta o Spotify): o Spotify às vezes só sabe o ano ("1990-01-01").
   "artista principal|álbum" → "AAAA-MM-DD" ("" = a Apple não achou). Só vale pra faixa cuja data ainda é só o ano e se o ano bater;
   a data guardada na playlist e nos arquivos baixados continua intacta */
const ADATE_KEY = "catalogo-musical:apple-dates";
const ADATES = (() => { try { return JSON.parse(localStorage.getItem(ADATE_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveADates = () => { try { localStorage.setItem(ADATE_KEY, JSON.stringify(ADATES)); } catch (e) {} };
const yearOnly = d => /^\d{4}(-01-01)?$/.test(d || "");
const adateKey = (artist, album) => `${(splitArtistsRaw(String(artist || ""))[0] || "").toLowerCase()}|${String(album || "").trim().toLowerCase()}`;
/* reavaliação de datas (álbuns do mesmo artista que saíram "no mesmo dia" por causa da Apple): DFIX[artista|álbum] = {d: data, review: bool}.
   Vale só enquanto a data guardada da faixa ainda é só o ano (se a pessoa editar, a edição manda). review = a pessoa precisa conferir à mão (pesa na nota).
   DREV = álbuns já reavaliados (não pergunta de novo) */
const DFIX_KEY = "catalogo-musical:date-fix", DREV_KEY = "catalogo-musical:date-reviewed";
/* correções hardcoded para álbuns que o Spotify/Relapse retornam data de relançamento em vez da original; force:true garante que sobrescrevem datas completas */
const DEFAULT_DFIX = {
  "death|human":                                                 { d: "1991-10-22", review: false, force: true },
  "death|individual thought patterns":                           { d: "1993-10-26", review: false, force: true },
  "death|the sound of perseverance":                             { d: "1998-09-26", review: false, force: false },
  "death|the sound of perseverance - reissue":                   { d: "1998-09-26", review: false, force: true },
  "megadeth|rust in peace (2004 remix / expanded edition)":      { d: "1990-10-04", review: false, force: true },
};
const DFIX = (() => { try { return {...DEFAULT_DFIX, ...JSON.parse(localStorage.getItem(DFIX_KEY) || "null") || {}}; } catch (e) { return {...DEFAULT_DFIX}; } })();
const DREV = (() => { try { return new Set(JSON.parse(localStorage.getItem(DREV_KEY) || "[]")); } catch (e) { return new Set(); } })();
const saveDFix = () => { try { localStorage.setItem(DFIX_KEY, JSON.stringify(DFIX)); localStorage.setItem(DREV_KEY, JSON.stringify([...DREV])); } catch (e) {} };
const adateFor = (artist, album, base) => { const d = ADATES[adateKey(artist, album)]; if (!d) return base; if (!base) return d; return yearOnly(base) && d.slice(0, 4) === base.slice(0, 4) ? d : base; };
/* faixas que não são de álbum (single/EP, coletânea…) mas talvez sejam: busca na Apple (sem login). "artista principal|título" → {album, tn, tt} ("" = só existe como single).
   É só uma sugestão (não pesa na nota): a pessoa aceita ou recusa na Saúde; recusadas ficam em ASING_IGN */
const ASING_KEY = "catalogo-musical:apple-singles", ASING_IGN_KEY = "catalogo-musical:apple-singles-ignored";
const ASING = (() => { try { return JSON.parse(localStorage.getItem(ASING_KEY) || "null") || {}; } catch (e) { return {}; } })();
const ASING_IGN = (() => { try { return new Set(JSON.parse(localStorage.getItem(ASING_IGN_KEY) || "[]")); } catch (e) { return new Set(); } })();
const saveASing = () => { try { localStorage.setItem(ASING_KEY, JSON.stringify(ASING)); } catch (e) {} };
const saveASingIgn = () => { try { localStorage.setItem(ASING_IGN_KEY, JSON.stringify([...ASING_IGN])); } catch (e) {} };
/* cobertura de álbum: total de faixas do original (sem bônus/deluxe). Semeia do m.tt do Spotify (mínimo entre variantes ≈ edição padrão) ou busca na Apple pelo nome canônico */
const ALBTOT_KEY = "catalogo-musical:album-totals";
const ALBTOTS = (() => { try { return JSON.parse(localStorage.getItem(ALBTOT_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveAlbTots = () => { try { localStorage.setItem(ALBTOT_KEY, JSON.stringify(ALBTOTS)); } catch (e) {} };
const albtotKey = (artist, album) => `${albArtKey(artist)}|${String(album || "").trim().toLowerCase()}`;
const singleKey = t => `${(splitArtistsRaw(t.artist)[0] || "").toLowerCase()}|${normC(cleanTitle(t.title))}`;
/* memo evita recalcular genresOf/shownGenres N vezes para o mesmo artista numa playlist grande */
const _mGS = new Map(), _mGE = new Map();
let T = RAW.map(([n, title, artist, album, sec, date, meta], ri) => {
  const a = (artist || "").trim() || NI, m = meta && typeof meta === "object" ? meta : null;
  if (!_mGS.has(a)) _mGS.set(a, genresOf(a));
  if (!_mGE.has(a)) _mGE.set(a, shownGenres(a));
  const gs = _mGS.get(a), ge = _mGE.get(a);
  const od = ALBUM_INFO.dates.get(albArtKey(artist) + "|" + String(album || "").trim()), dfx = DFIX[adateKey(artist, album)], dateUse = dfx && (yearOnly(date) || dfx.force) ? dfx.d : adateFor(artist, album, od || date || "");   // álbum unificado: vale a data mais antiga
  // gs = gênero do Spotify (null = falta buscar) · ge = gênero exibido/calculado (Spotify ou, na falta, Apple)
  return {n, title, artist: a, dfix: !!(dfx && dfx.review && yearOnly(date)), artistRaw: String(RAW0[ri][2] || "").trim(), bands: bandsOf(a), album: albumCanon(artist, album), albumRaw: (album || "").trim() || NI,
    sec: sec, date: dateUse, dateRaw: date || "", year: dateUse ? +dateUse.slice(0, 4) : NI, m, gs, ge, ...extraProps(m, ge)};
});
let ALL_BANDS = [...new Set(T.flatMap(t => t.bands))].sort(niLast);
let ALL_ALBUMS = [...new Set(T.map(t => t.album))].sort(niLast);
let ALL_YEARS = [...new Set(T.map(t => t.year))].sort((a, b) => a === NI ? 1 : b === NI ? -1 : a - b);
function niLast(a, b){ return a === NI ? 1 : b === NI ? -1 : coll.compare(a, b); }
const bandAlbums = new Map(), albumBands = new Map();
for (const t of T){
  for (const b of t.bands){
    (bandAlbums.get(b) || bandAlbums.set(b, new Set()).get(b)).add(t.album);
    (albumBands.get(t.album) || albumBands.set(t.album, new Set()).get(t.album)).add(b);
  }
}
const state = {bands: new Set(), albums: new Set(), genres: new Set(), years: new Set(), upTo: null, tags: new Set(), playlistIds: null};   // playlistIds: Set de IDs Spotify para filtrar por playlist; null = catálogo completo
let expandedGenreBucket = null;
let tmBusy = false;
let _plFilterName = null;
let _plOrderByAdded = true;
let _savedCatalog = null;
function _recomputeStats(){
  // reconstrói mapas banda↔álbum a partir do T atual
  bandAlbums.clear(); albumBands.clear();
  for (const t of T){ for (const b of t.bands){ (bandAlbums.get(b)||bandAlbums.set(b,new Set()).get(b)).add(t.album); (albumBands.get(t.album)||albumBands.set(t.album,new Set()).get(t.album)).add(b); } }
  TREE_FINAL = null; // invalida cache da treemap
  AVG_ALL = _activeT.length ? sum(_activeT, t => t.sec) / _activeT.length : 0;
  IS = _computeIS();
  IS_TOP = IS.art.length ? IS.art[0].k : "";
  CHI = _computeCHI();
  MT = _activeT.filter(t => t.m && t.m.x !== undefined);
  GT = _activeT.filter(t => getTrackGenres(t).length > 0);
  GCOUNT = (() => { const m = new Map(); for (const t of GT) for (const [g,w] of getTrackGenres(t)) m.set(g,(m.get(g)||0)+w); return [...m].sort((a,b) => b[1]-a[1]); })();
}
function _refreshViews(){
  if (!_savedCatalog) { window.T = T; window.BY_PLAYLIST = BY_PLAYLIST; }
  render();
  try { renderCards(); } catch(e){ console.error("renderCards:", e); }
  try { renderHero(); } catch(e){ console.error("renderHero:", e); }
  try { renderJourney(); } catch(e){ console.error("renderJourney:", e); }
  try { renderDisc(); } catch(e){ console.error("renderDisc:", e); }
  try { drawScatter(); } catch(e){ console.error("drawScatter:", e); }
  if (typeof renderTechBar === "function") try { renderTechBar(); } catch(e){}
}
function _updateSrcLine(){
  $("#srcline").textContent = `${fmtInt(T.length)} faixas · ${ALL_BANDS.length} artistas · ${ALL_ALBUMS.length} álbuns`;
}
function setPlaylistFilter(name, ids, total = ids.size, orderedIds = null){
  // salva catálogo original apenas na primeira ativação (evita sobrescrever ao chamar de novo)
  if (!_savedCatalog) _savedCatalog = { T, ALL_BANDS, ALL_ALBUMS, ALL_YEARS, BY_PLAYLIST, BY_RELEASE };
  state.playlistIds = ids; state.playlistSpId = null; /* será setado em npmAnalyzePlaylistInPanel */
  state.bands.clear(); state.albums.clear(); state.genres.clear(); state.years.clear(); state.tags.clear();
  _plFilterName = name;
  _plOrderByAdded = !orderedIds;
  // substitui T pelo subconjunto filtrado — todo código que usa T passa a ver só a playlist
  T = _savedCatalog.T.filter(t => t.m && ids.has(t.m.id));
  ALL_BANDS   = [...new Set(T.flatMap(t => t.bands))].sort(niLast);
  ALL_ALBUMS  = [...new Set(T.map(t => t.album))].sort(niLast);
  ALL_YEARS   = [...new Set(T.map(t => t.year))].sort((a, b) => a === NI ? 1 : b === NI ? -1 : a - b);
  if (orderedIds) {
    const idxMap = new Map(orderedIds.map((id, i) => [id, i]));
    BY_PLAYLIST = [...T].sort((a, b) => (idxMap.get(a.m && a.m.id) ?? Infinity) - (idxMap.get(b.m && b.m.id) ?? Infinity));
  } else {
    BY_PLAYLIST = [...T].sort((a, b) => a.n - b.n);
  }
  BY_RELEASE  = [...T].sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999") || a.n - b.n);
  T = BY_PLAYLIST; // rows() passa a devolver faixas na ordem escolhida pelo usuário
  _activeT    = T;
  _activeByPl = BY_PLAYLIST;
  _activeByPl.forEach((t, i) => { t._rn = i + 1; });
  NN = _activeByPl.length;
  if (state.upTo != null && state.upTo > NN) state.upTo = null;
  const r = document.getElementById("tm-range");
  if (r){ r.max = NN; r.value = state.upTo ?? NN; }
  if (typeof tmSync === "function") tmSync();
  _recomputeStats();
  _rebuildMS(MS.album, ALL_ALBUMS, "album"); _rebuildMS(MS.band, ALL_BANDS, "band");
  _updateSrcLine();
  const banner = document.getElementById('pl-filter-banner');
  if (banner){
    const matchedIds = new Set(T.filter(t => t.m && t.m.id).map(t => t.m.id));
    const nInCatalog = matchedIds.size;
    banner.innerHTML = `<strong>${name}</strong> · ${nInCatalog >= total ? fmtInt(total) + ' faixas' : fmtInt(nInCatalog) + ' de ' + fmtInt(total) + ' no catálogo'}`;
    banner.hidden = false;
  }
  const _grpPl = document.getElementById('dt-grp-playlist'); if (_grpPl) _grpPl.hidden = true;
  // reset treemap: remove tiles do catálogo inteiro para rebuild só com a playlist
  for (const el of TILES.values()){ clearTimeout(el._rm); el.remove(); }
  TILES.clear(); TREE_STRUCT = null; TREE_PREV = null;
  // reposiciona bars do wave para a nova ordem da playlist e ajusta viewBox
  WAVE = BY_PLAYLIST;
  wave.setAttribute("viewBox", `0 0 ${NN} 100`);
  WAVE.forEach((t, i) => { if (t._w) t._w.setAttribute("x", (i + .18) + ""); });
  _refreshViews();
  window._syncPlFilterName = name;
  try { dispatchEvent(new CustomEvent('pl:filter-change', {detail: {name}})); } catch(e) {}
  try {
    const _prevSp = JSON.parse(localStorage.getItem(LAST_PL_KEY)||'{}').spotifyId || null;
    localStorage.setItem(LAST_PL_KEY, JSON.stringify({name, ids: [...ids], total, orderedIds: orderedIds || null, ...((_prevSp||state.playlistSpId) ? {spotifyId: _prevSp||state.playlistSpId} : {})}));
  } catch(e) {}
}
function clearPlaylistFilter(){
  _plOrderByAdded = true;
  const banner = document.getElementById('pl-filter-banner');
  if (banner) banner.hidden = true;
  if (_savedCatalog){
    T          = _savedCatalog.T;
    ALL_BANDS  = _savedCatalog.ALL_BANDS;
    ALL_ALBUMS = _savedCatalog.ALL_ALBUMS;
    ALL_YEARS  = _savedCatalog.ALL_YEARS;
    BY_PLAYLIST= _savedCatalog.BY_PLAYLIST;
    BY_RELEASE = _savedCatalog.BY_RELEASE;
    _savedCatalog = null;
  }
  state.playlistIds = null; state.playlistSpId = null; window._syncPlFilterName = null;
  try { dispatchEvent(new CustomEvent('pl:filter-change', {detail: {name: null}})); } catch(e) {}
  const _grpPlC = document.getElementById('dt-grp-playlist'); if (_grpPlC) _grpPlC.hidden = false;
  state.bands.clear(); state.albums.clear(); state.genres.clear(); state.years.clear(); state.tags.clear();
  _plFilterName = null;
  _activeT    = T;
  _activeByPl = BY_PLAYLIST;
  BY_PLAYLIST.forEach(t => { delete t._rn; });
  NN = BY_PLAYLIST.length;
  state.upTo = null;
  const r = document.getElementById("tm-range");
  if (r){ r.max = TM_N; r.value = TM_N; }
  _recomputeStats();
  _rebuildMS(MS.album, ALL_ALBUMS, "album"); _rebuildMS(MS.band, ALL_BANDS, "band");
  _updateSrcLine();
  // reset treemap: remove tiles da playlist para rebuild com catálogo completo
  for (const el of TILES.values()){ clearTimeout(el._rm); el.remove(); }
  TILES.clear(); TREE_STRUCT = null; TREE_PREV = null;
  // restaura bars do wave para posições originais do catálogo e ajusta viewBox
  WAVE = BY_PLAYLIST;
  wave.setAttribute("viewBox", `0 0 ${WAVE_W} 100`);
  WAVE.forEach((t, i) => { if (t._w) t._w.setAttribute("x", (i + .18) + ""); });
  _refreshViews();
  try { localStorage.removeItem(LAST_PL_KEY); } catch(e) {}
}
let spotifyUserDisplay = null;  // nome do usuário logado no Spotify (preenchido ao obter token)
const $ = s => document.querySelector(s);
const fmtInt = n => n.toLocaleString("pt-BR");
const pct = (a, b, d = 1) => (b ? (100 * a / b) : 0).toLocaleString("pt-BR", {minimumFractionDigits: d, maximumFractionDigits: d}) + "%";
function fmtDur(s){
  s = Math.round(s);
  const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}`;
}
function fmtLong(s){ const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h ? `${h}h ${String(m).padStart(2, "0")}min` : `${m}min`; }
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
function groupBy(rows, key){
  const m = new Map(), add = (k, r) => (m.get(k) || m.set(k, []).get(k)).push(r);
  for (const r of rows){ if (key === "artist") bandsOfRow(r).forEach(b => add(b, r)); else add(r[key], r); }
  return m;
}
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);

function rows(useBand = true, useAlbum = true, useGenre = true, useTime = true, useYear = true, useTags = true){
  return T.filter(t => (!state.playlistIds || (t.m && state.playlistIds.has(t.m.id))) &&
                       (!useTime || state.upTo == null || (state.playlistIds ? t._rn : t.n) <= state.upTo) &&
                       (!useBand || !state.bands.size || t.bands.some(b => state.bands.has(b))) &&
                       (!useAlbum || !state.albums.size || state.albums.has(t.album)) &&
                       (!useYear || !state.years.size || state.years.has(t.year)) &&
                       (!useGenre || !state.genres.size || getTrackGenreKeys(t, genreCardView).some(g => state.genres.has(g))) &&
                       (!useTags || !state.tags.size || (state.tags.has("♥") && isFavT(t)) || [...state.tags].filter(x => x !== "♥").some(tag => trackHasTagVal(t, tag))));
}
const bandEnabled = () => true;
const albumEnabled = a => !state.bands.size || [...(albumBands.get(a) || [])].some(b => state.bands.has(b));

$("#srcline").textContent = `${fmtInt(T.length)} faixas · ${ALL_BANDS.length} artistas · ${ALL_ALBUMS.length} álbuns`;

/* ---------------- tween numbers ---------------- */
const tweens = new WeakMap();
function tween(el, to, fmt, dur = 900){
  const from = tweens.has(el) ? tweens.get(el) : 0;
  tweens.set(el, to);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || from === to || document.hidden || tmBusy){ tweens.set(el, to); el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = now => {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 4);
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1 && tweens.get(el) === to) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  setTimeout(() => { if (tweens.get(el) === to) el.textContent = fmt(to); }, dur + 400);   // guarantees the final value even if frames are throttled
}

/* ---------------- tooltip ---------------- */
const tip = $("#tip");
function showTip(html, ev){ tip.innerHTML = html; tip.classList.add("on"); moveTip(ev); }
function moveTip(ev){
  const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
  let x = ev.clientX + 16, y = ev.clientY + 16;
  if (x + w > innerWidth - pad) x = ev.clientX - w - 16;
  if (x < pad) x = pad;
  if (y + h > innerHeight - pad) y = ev.clientY - h - 16;
  if (y < pad) y = pad;
  tip.style.transform = ""; tip.style.left = x + "px"; tip.style.top = y + "px";
}
function hideTip(){ tip.classList.remove("on"); }
function bindTip(el, build){
  el.addEventListener("pointerenter", e => showTip(build(), e));
  el.addEventListener("pointermove", moveTip);
  el.addEventListener("pointerleave", hideTip);
}
const sbars = items => items.map(([label, right, frac]) =>
  `<div class="sb"><div class="l"><span>${esc(label)}</span><em>${right}</em></div><div class="bar"><i style="width:${Math.max(3, frac * 100)}%"></i></div></div>`).join("");

/* ---------------- toast ---------------- */
let toastT;
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 3200); }

/* ---------------- multi-select filters ---------------- */
const chev = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function buildMS(root, label, all, kind){
  root.innerHTML = `<button class="ms-btn" aria-haspopup="listbox" aria-expanded="false"><span>${label}</span><span class="cnt"></span>${chev}</button>
    <div class="pop" role="listbox" aria-multiselectable="true" aria-label="${label}">
      <div class="search"><input type="search" placeholder="Buscar ${label.toLowerCase()}…" aria-label="Buscar"></div>
      <div class="opts"></div><span class=\"ms-empty\" hidden style=\"display:block;padding:6px 8px;font-size:var(--fs-sm);color:var(--ink-muted);opacity:.7\">Nada encontrado.</span><div class="foot"><span class="foot-txt"></span><button class="ms-desel" type="button" hidden>Desmarcar todos</button></div></div>`;
  const btn = root.querySelector(".ms-btn"), opts = root.querySelector(".opts"), input = root.querySelector("input");
  const els = new Map();
  for (const v of all){
    const b = document.createElement("button");
    b.className = "opt"; b.type = "button"; b.setAttribute("role", "option");
    b.innerHTML = `<span class="box"></span><span class="nm">${esc(v)}</span><span class="n"></span>`;
    b.addEventListener("click", () => toggle(kind, v));
    opts.appendChild(b); els.set(v, b);
  }
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const open = !root.classList.contains("open");
    document.querySelectorAll(".ms.open").forEach(m => { m.classList.remove("open"); m.querySelector(".ms-btn").setAttribute("aria-expanded", "false"); });
    if (open){ root.classList.add("open"); btn.setAttribute("aria-expanded", "true"); setTimeout(() => input.focus({preventScroll: true}), 60); }
  });
  root.querySelector(".pop").addEventListener("click", e => e.stopPropagation());
  const _msN = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const msEmpty = root.querySelector(".ms-empty");
  input.addEventListener("input", () => {
    const q = _msN(input.value.trim()); let vis = 0;
    for (const [v, b] of els){ const show = !q || _msN(v).includes(q); b.style.display = show ? "" : "none"; if (show) vis++; }
    if (msEmpty) msEmpty.hidden = !q || vis > 0;
    const ft = root.querySelector(".foot-txt"); if(ft){ if(!ft._ftOrig) ft._ftOrig = ft.textContent; if(q) ft.textContent=`${vis} de ${els.size} encontradas`; else ft.textContent = ft._ftOrig; }
  });
  const desel = root.querySelector(".ms-desel");
  desel.addEventListener("click", e => { e.stopPropagation(); (kind === "band" ? state.bands : state.albums).clear(); render(); });
  return {root, btn, els, foot: root.querySelector(".foot"), desel};
}
document.addEventListener("click", () => document.querySelectorAll(".ms.open").forEach(m => { m.classList.remove("open"); m.querySelector(".ms-btn").setAttribute("aria-expanded", "false"); }));
document.addEventListener("keydown", e => { if (e.key === "Escape"){ document.body.click(); hideTip(); } if (e.key === "Backspace" && !modalStack.length && activeFilters()){ const t = e.target; if (!t || (t.tagName !== "INPUT" && t.tagName !== "TEXTAREA" && t.tagName !== "SELECT" && !t.isContentEditable)) { e.preventDefault(); clearFilters(); } } });
const MS = {band: buildMS($("#ms-band"), "Banda/Artista", ALL_BANDS, "band"), album: buildMS($("#ms-album"), "Álbum", ALL_ALBUMS, "album")};
function _rebuildMS(ms, all, kind){
  const opts = ms.root.querySelector(".opts"); opts.innerHTML = ""; ms.els.clear();
  for (const v of all){
    const b = document.createElement("button");
    b.className = "opt"; b.type = "button"; b.setAttribute("role", "option");
    b.innerHTML = `<span class="box"></span><span class="nm">${esc(v)}</span><span class="n"></span>`;
    b.addEventListener("click", () => toggle(kind, v));
    opts.appendChild(b); ms.els.set(v, b);
  }
}

function toggle(kind, v){
  if (tm.playing) tmStop();
  for (const k in CARDS) if (CARDS[k].playing) cardCancel(k);
  if (kind === "tag"){
    if (state.tags.has(v)) state.tags.delete(v); else state.tags.add(v);
    if (!rows().length){ state.tags.delete(v); toast("Nenhuma faixa com essa categoria no recorte atual"); }
    render(); return;
  }
  if (kind === "year"){   // clicar numa coluna da linha do tempo filtra as músicas daquele ano (clicar de novo tira; dá pra somar anos)
    if (state.years.has(v)) state.years.delete(v); else state.years.add(v);
    if (!rows().length){ state.years.delete(v); toast("Nenhuma faixa desse ano no recorte atual"); }
    render(); return;
  }
  if (kind === "genre"){
    if (state.genres.has(v)) state.genres.delete(v); else state.genres.add(v);
    if (!rows().length){ state.genres.delete(v); toast("Nenhuma faixa desse gênero no recorte atual"); }
    render(); return;
  }
  const set = kind === "band" ? state.bands : state.albums;
  const enabled = kind === "band" ? bandEnabled(v) : albumEnabled(v);
  if (set.has(v)) set.delete(v);
  else if (enabled) set.add(v);
  else return;
  // never land on an empty screen: if a removal leaves no tracks, drop the now-orphaned picks of the other filter
  if (!rows().length){
    const other = kind === "band" ? state.albums : state.bands;
    const gone = [...other]; other.clear();
    const what = gone.length <= 2 ? gone.join(" e ") : `${gone.length} ${kind === "band" ? "álbuns" : "artistas"}`;
    toast(`${what} saí${gone.length > 1 ? "ram" : "u"} do filtro: sem faixas no novo recorte`);
  }
  if (!rows().length && state.years.size){ state.years.clear(); toast("O filtro de ano saiu: sem faixas no novo recorte"); }
  if (!rows().length){ set.delete(v); toast(`Sem faixas de ${v} até a #${state.upTo} da máquina do tempo`); }
  render();
}
$("#tree-mode").addEventListener("click", e => {
  const b = e.target.closest("button[data-m]"); if (!b) return;
  treePref = b.dataset.m;
  if (treePref === "bandas") { state.bands.clear(); state.years.clear(); }   // voltar para as bandas: sai do leque (banda/ano escolhidos)
  render();
});
function clearAll(){ state.bands.clear(); state.albums.clear(); state.genres.clear(); state.years.clear(); state.tags.clear(); state.upTo = null; decDrillKey = null; decDrillBand = null; decDrillTab = null; decDrillAlbum = null; tmSync(); render(); }
const activeFilters = () => state.bands.size + state.albums.size + state.genres.size + state.years.size + state.tags.size;
// "Limpar filtros" de cada card: tira banda, álbum, gênero, ano e etiqueta (a máquina do tempo tem o próprio botão de cancelar)
function clearFilters(){ state.bands.clear(); state.albums.clear(); state.genres.clear(); state.years.clear(); state.tags.clear(); decDrillKey = null; decDrillBand = null; decDrillTab = null; decDrillAlbum = null; render(); }
$("#clear").addEventListener("click", clearAll);
$("#empty-clear").addEventListener("click", clearAll);

let _clearInView = false;
const _clearObs = new IntersectionObserver(([e]) => {
  _clearInView = e.isIntersecting && e.target.classList.contains('on');
  const dtClear = document.getElementById('dt-clear');
  if (dtClear) dtClear.hidden = !(activeFilters() > 0) || _clearInView;
}, { threshold: 0.5 });
_clearObs.observe(document.getElementById('clear'));

function renderFilters(){
  const byAlbumOnly = groupBy(rows(false, true), "artist");
  const byBandOnly = groupBy(rows(true, false), "album");
  for (const [kind, ms, set, enabledFn, counts] of [["band", MS.band, state.bands, bandEnabled, byAlbumOnly], ["album", MS.album, state.albums, albumEnabled, byBandOnly]]){
    let avail = 0;
    for (const [v, b] of ms.els){
      const on = set.has(v), en = enabledFn(v);
      b.setAttribute("aria-checked", on); b.disabled = !on && !en;
      b.title = !on && !en ? (kind === "band" ? "Sem faixas nos álbuns escolhidos" : "Sem faixas das bandas escolhidas") : "";
      const c = (counts.get(v) || []).length;
      b.querySelector(".n").textContent = en || on ? c : "";
      b.style.order = en || on ? 1e6 - c : 2e6;
      b.style.display = (!state.playlistIds || en || on) ? "" : "none";
      if (en) avail++;
    }
    ms.desel.hidden = !set.size;
    const cnt = ms.btn.querySelector(".cnt"); cnt.textContent = set.size; cnt.classList.toggle("on", set.size > 0);
    ms.foot.querySelector(".foot-txt").textContent = `${avail} de ${ms.els.size} disponíveis${set.size ? ` · ${set.size} selecionado${set.size > 1 ? "s" : ""}` : ""}`;
  }
  const chips = $("#chips");
  const sig = [["band", state.bands], ["album", state.albums], ["genre", state.genres], ["year", state.years], ["tag", state.tags]].map(([k, s]) => k + ":" + [...s].join("")).join("|");
  if (chips._sig !== sig){   // só reconstrói quando os filtros mudam: a cada quadro da máquina do tempo isso fazia os chips piscarem
    chips._sig = sig;
    const nodes = [];
    for (const [kind, set, lbl] of [["band", state.bands, "Banda"], ["album", state.albums, "Álbum"], ["genre", state.genres, genreCardView === 'primary' ? "Gênero (principal)" : "Gênero (todos)"], ["year", state.years, "Ano"], ["tag", state.tags, "Categoria"]]){
      for (const v of [...set].sort((a, b) => kind === "year" ? (a === NI ? 1 : b === NI ? -1 : a - b) : 0)){
        const c = document.createElement("button");
        c.className = "chip"; c.type = "button"; c.setAttribute("aria-label", `Remover filtro ${v}`);
        const chipLabel = (kind === "tag" && v === "♥") ? "" : `<b>${lbl}</b>`;
        const chipVal = (kind === "tag" && v === "♥") ? "♥ Favoritas" : esc(v);
        c.innerHTML = `${chipLabel}<span>${chipVal}</span><span class="x">×</span>`;
        c.addEventListener("click", () => toggle(kind, v));
        nodes.push(c);
      }
    }
    chips.replaceChildren(...nodes, ROW_TIME);   // o chip do tempo é um elemento fixo: continua aqui, na linha de filtros
  }
  $("#clear").classList.toggle("on", activeFilters() > 0 || state.upTo != null);
  const anyF = activeFilters() > 0;
  document.querySelectorAll(".clr-btn").forEach(b => { b.hidden = !anyF || (b.id === 'dt-clear' && _clearInView); });
}

/* ---------------- text fitting (never break inside a word) ---------------- */
const measurer = document.createElement("div");
measurer.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;word-break:normal;overflow-wrap:normal;hyphens:manual;line-height:1.05";
document.body.appendChild(measurer);
function fitsAt(text, size, font, weight, width, maxLines, ls = "-.03em"){
  measurer.style.font = `${weight} ${size}px ${font}`; measurer.style.width = width + "px"; measurer.style.letterSpacing = ls;
  measurer.textContent = text;
  return measurer.scrollWidth <= width + .5 && measurer.offsetHeight <= size * 1.05 * maxLines + 1;
}
function fitsOneLine(text, size, font, weight, width, ls){
  measurer.style.font = `${weight} ${size}px ${font}`; measurer.style.letterSpacing = ls;
  measurer.style.width = "auto"; measurer.style.whiteSpace = "nowrap";
  measurer.textContent = text;
  const ok = measurer.scrollWidth <= width + .5;
  measurer.style.whiteSpace = "";
  return ok;
}
function fitKpiText(el, text){
  const w = el.clientWidth, cs = getComputedStyle(el);
  const max = parseFloat(getComputedStyle(document.querySelector("#k-art")).fontSize);
  let size = max;
  while (size > 14 && !fitsAt(text, size, cs.fontFamily, cs.fontWeight, w, 2)) size -= 1;
  el.style.fontSize = size + "px"; el.textContent = text;
}

/* ---------------- KPIs ---------------- */
function modeOf(rows, key){
  const g = groupBy(rows.filter(r => r[key] !== NI), key);
  let best = null, max = -1, ties = 0;
  const keys = [...g.keys()].sort((a, b) => typeof a === "number" ? a - b : coll.compare(a, b));
  for (const k of keys){ const c = g.get(k).length; if (c > max){ max = c; best = k; ties = 0; } else if (c === max) ties++; }
  return {best, max, ties};
}
function renderHeroTotal(R){
  const total = R.length, secs = sum(R, r => r.sec);
  tween($("#k-total"), total, v => fmtInt(Math.round(v)));
  $("#k-total-sub").innerHTML = `<strong>${fmtLong(secs)}</strong> de música${state.bands.size + state.albums.size + state.years.size + (state.upTo != null ? 1 : 0) ? ` · ${pct(total, _activeT.length)} do catálogo` : " em sequência"}`;
}
function renderKPIs(R){
  renderHeroTotal(R);
  const total = R.length;
  const arts = new Set(R.filter(r => r.artist !== NI).flatMap(bandsOfRow)).size;
  tween($("#k-art"), arts, v => fmtInt(Math.round(v)));
  const albs = new Set(R.map(r => r.album)).size;
  $("#k-art-sub").textContent = `em ${albs} álbu${albs === 1 ? "m" : "ns"}`;
  const timed = R.filter(r => r.sec > 0);
  tween($("#k-avg"), timed.length ? sum(timed, r => r.sec) / timed.length : 0, fmtDur);
  // dado principal: ano médio de lançamento; a moda (ano com mais músicas) vira a informação secundária
  const y = modeOf(R, "year"), dated = R.filter(r => r.year !== NI), avgY = dated.length ? Math.round(sum(dated, r => r.year) / dated.length) : 0;
  tween($("#k-year"), avgY, v => avgY ? String(Math.round(v)) : "—");
  $("#k-year-sub").innerHTML = y.best ? `Ano com mais músicas: <strong>${y.best}</strong> · ${y.max} faixa${y.max > 1 ? "s" : ""}${y.ties ? ` · empate com +${y.ties}` : ""}` : "";
  const a = modeOf(R, "artist");
  fitKpiText($("#k-top"), a.best || "—");
  $("#k-top-sub").textContent = a.best ? `${a.max} faixa${a.max > 1 ? "s" : ""} · ${pct(a.max, total)} do recorte${a.ties ? ` · empate com +${a.ties}` : ""}` : "";
  const kCov = $("#k-top-cov");
  if (kCov) {
    const artRs = R.filter(r => hasBand(r, a.best));
    const topAlb = topAlbumOf(artRs);
    if (a.best && topAlb) {
      const tile = TILES.get(a.best);
      const covEl = tile ? tile.querySelector(".cov") : null;
      if (covEl && covEl.style.backgroundImage) {
        kCov.style.backgroundImage = covEl.style.backgroundImage;
      } else {
        getCover(a.best, topAlb, url => { if (url) kCov.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
      }
    } else {
      kCov.style.backgroundImage = "";
    }
  }
}

/* ---------------- wave (surprise: every track as a stroke) ---------------- */
const WAVE_TRACKS = T;   // referência fixa ao catálogo completo para iterar todos os bars do SVG
const WAVE_W = T.length; // largura do viewBox original (catálogo completo)
let BY_RELEASE = [...T].sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999") || a.n - b.n);
let BY_PLAYLIST = [...T].sort((a, b) => a.n - b.n);
/* expõe globalmente para gemini.js e outros módulos */
window.T = T;
window.STORE = STORE;
window.BY_PLAYLIST = BY_PLAYLIST;
let WAVE = BY_PLAYLIST, waveMode = "playlist";
const wave = $("#wave");
(function buildWave(){
  const W = T.length, maxS = Math.max(...T.map(t => t.sec));
  wave.setAttribute("viewBox", `0 0 ${W} 100`);
  const ns = "http://www.w3.org/2000/svg";
  WAVE.forEach((t, i) => {
    const r = document.createElementNS(ns, "rect");
    const h = Math.max(6, 100 * t.sec / maxS);
    r.setAttribute("x", i + .18); r.setAttribute("width", .64); r.setAttribute("y", 100 - h); r.setAttribute("height", h); r.setAttribute("rx", .3);
    const ratio = t.sec / maxS;
    r.style.setProperty('--bh', Math.round(5 - 10 * ratio));
    r.style.setProperty('--bl', Math.round(28 + 30 * (1 - ratio)) + '%');
    r.style.transform = "scaleY(0)"; r.style.transitionDelay = (i * 2.2) + "ms";
    wave.appendChild(r); t._w = r;
  });
  requestAnimationFrame(() => requestAnimationFrame(() => WAVE.forEach(t => t._w.style.transform = "")));
  setTimeout(() => WAVE.forEach(t => t._w.style.transitionDelay = ""), 2200);
  const yrs = T.filter(t => t.year !== NI).map(t => t.year);
  const setCaps = () => {
    $("#wave-cap").textContent = waveMode === "playlist" ? "A onda da playlist · cada traço é uma faixa, na ordem em que entrou" : "A onda do catálogo · cada traço é uma faixa, por data de lançamento";
    $("#wave-l").textContent = waveMode === "playlist" ? "#1 · primeira adição" : String(Math.min(...yrs));
    $("#wave-r").textContent = waveMode === "playlist" ? `#${T.length} · mais recente` : String(Math.max(...yrs));
  };
  setCaps();
  document.querySelectorAll(".wave-mode button").forEach(b => b.addEventListener("click", () => {
    waveMode = b.dataset.m;
    document.querySelectorAll(".wave-mode button").forEach(x => x.setAttribute("aria-pressed", x === b));
    WAVE = waveMode === "playlist" ? BY_PLAYLIST : BY_RELEASE;
    WAVE.forEach((t, i) => { t._w.style.x = (i + .18) + "px"; t._w.setAttribute("x", i + .18); });
    setCaps();
  }));
  let hot = null;
  const pick = e => {
    const b = wave.getBoundingClientRect();
    const i = Math.min(W - 1, Math.max(0, Math.floor((e.clientX - b.left) / b.width * W)));
    const t = WAVE[i];
    if (hot !== t){ hot && hot._w.classList.remove("hot"); t._w.classList.add("hot"); hot = t; }
    const mine = _activeT.filter(x => hasBand(x, bandsOfRow(t)[0]));
    showTip(`<div class="eyebrow">#${tPos(t)} na playlist · lançada em ${t.date || NI}</div><div class="t">${esc(t.title)}</div>
      <div class="k"><span>${esc(t.artist)}</span></div><div class="k"><span>${t.ty === "single" ? TYPE_PT.single : esc(t.album)}</span></div><hr>
      <div class="k"><span>Duração</span><b>${fmtDur(t.sec)}</b></div>
      <div class="k"><span>Vs. média do catálogo</span><b>${t.sec >= AVG_ALL ? "+" : "−"}${fmtDur(Math.abs(t.sec - AVG_ALL))}</b></div>
      <div class="k"><span>Faixa do artista na playlist</span><b>${mine.filter(x => tPos(x) <= tPos(t)).length}ª de ${mine.length}</b></div>`, e);
  };
  wave.addEventListener("pointermove", pick);
  wave.addEventListener("pointerleave", () => { hot && hot._w.classList.remove("hot"); hot = null; hideTip(); });
})();
let _activeT = T;
let _activeByPl = BY_PLAYLIST;
const tPos = t => t._rn ?? t.n;
let AVG_ALL = sum(T, t => t.sec) / T.length;
function renderWave(R){
  const inScope = new Set(T);
  const on = new Set(R);
  // em modo playlist, "all" é sempre false para que o check individual de on.has(t) funcione
  const all = !state.playlistIds && state.bands.size + state.albums.size + state.years.size === 0 && state.upTo == null;
  for (const t of WAVE_TRACKS) {
    if (!t._w) continue;
    t._w.classList.toggle("off", !inScope.has(t) || (!all && !on.has(t)));
  }
  const waveR = document.getElementById("wave-r");
  if (waveR && waveMode === "playlist") waveR.textContent = `#${_activeByPl.length} · mais recente`;
}

/* ---------------- chart 1: years ---------------- */
const yearsEl = $("#years");
const YC = new Map();
for (const y of ALL_YEARS){
  const c = document.createElement("div");
  c.className = "yc";
  c.innerHTML = `<span class="v"></span><span class="b"></span><span class="y"></span>`;
  c.querySelector(".y").textContent = y === NI ? "n/i" : "’" + String(y).slice(2);
  bindTip(c, () => yearTip(y));
  c.setAttribute("role", "button"); c.tabIndex = 0;
  c.setAttribute("aria-label", y === NI ? "Filtrar as músicas de ano não identificado" : `Filtrar as músicas de ${y}`);
  const pick = () => { if (!c.classList.contains("zero") || state.years.has(y)) toggle("year", y); };
  c.addEventListener("click", pick);
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); pick(); } });
  yearsEl.appendChild(c); YC.set(y, c);
}
function yearTip(y){
  const R = rows(true, true, true, true, false).filter(r => r.year === y);
  if (!R.length) return `<div class="eyebrow">${y}</div><div class="t">Sem faixas neste recorte</div>`;
  const albs = [...groupBy(R, "album")].map(([a, rs]) => [a, rs.length, rs[0].artist]).sort((a, b) => b[1] - a[1] || coll.compare(a[0], b[0]));
  const top = albs.slice(0, 4);
  const rest = albs.length - top.length;
  return `<div class="eyebrow">${y === NI ? "Ano não identificado" : y}</div><div class="t">${R.length} faixa${R.length > 1 ? "s" : ""} · ${fmtLong(sum(R, r => r.sec))}</div>
    <div class="k"><span>${(na => `${na} artista${na !== 1 ? "s" : ""}`)(new Set(R.flatMap(bandsOfRow)).size)} · ${albs.length} álbu${albs.length !== 1 ? "ns" : "m"}</span></div><hr>
    <div class="eyebrow">Principais álbuns e peso no ano</div>
    ${sbars(top.map(([a, c, art]) => [a + " — " + art, `${c} · ${pct(c, R.length, 0)}`, c / R.length]))}
    ${rest > 0 ? `<div class="k" style="margin-top:8px"><span>+ ${rest} outro${rest > 1 ? "s" : ""} álbu${rest > 1 ? "ns" : "m"}</span></div>` : ""}`;
}
function renderYears(R){
  if (!yearsEl) return; // container não existe no DOM ainda
  const g = groupBy(R, "year");
  const counts = ALL_YEARS.map(y => (g.get(y) || []).length);
  const max = Math.max(1, ...counts);
  const peak = Math.max(...counts);
  const H = Math.max(40, yearsEl.clientHeight - 22 - 46);   // room left for value + year labels
  const activeSet = new Set(ALL_YEARS);
  YC.forEach((c, y) => { c.style.display = activeSet.has(y) ? '' : 'none'; });
  ALL_YEARS.forEach((y, i) => {
    const c = YC.get(y), n = counts[i];
    if (!c) return; // ano não existia no catálogo original (veio de playlist nova)
    c.classList.toggle("zero", !n);
    c.classList.toggle("peak", n === peak && n > 0);
    c.classList.toggle("sel", state.years.has(y));
    c.classList.toggle("dim", state.years.size > 0 && !state.years.has(y));
    c.setAttribute("aria-pressed", String(state.years.has(y)));
    c.querySelector(".v").textContent = n || "";
    c.querySelector(".b").style.height = n ? `${Math.max(3, (n / max) * H)}px` : "";
  });
  layoutYears();
}
function layoutYears(){
  if (!yearsEl) return; // container não existe no DOM ainda
  const colW = yearsEl.clientWidth / Math.max(1, ALL_YEARS.length);
  yearsEl.classList.toggle("tight", colW < 12);
  // greedy: keep a year label only if there is room since the last one shown (labels never overlap)
  const need = Math.ceil(26 / Math.max(colW, 1));
  let last = -Infinity;
  ALL_YEARS.forEach((y, i) => {
    const c = YC.get(y);
    if (!c) return; // ano não está em YC (adicionado por playlist nova após carga)
    const lab = c.querySelector(".y");
    const show = i - last >= need && (i + need <= ALL_YEARS.length - 1 || i === ALL_YEARS.length - 1 || need === 1);
    lab.style.visibility = show ? "visible" : "hidden";
    if (show) last = i;
  });
}

function renderYearsDecades(){
  const el = $("#years-decades"); if (!el) return;
  const R = rows(true, true, true, true, false);
  const withYear = R.filter(t => t.date && String(t.date).length >= 4);
  if (!withYear.length){ el.innerHTML = `<div class="empty-in"><p>Sem datas de lançamento.</p></div>`; return; }
  const decades = new Map();
  for (const t of withYear){
    const y = parseInt(String(t.date).slice(0, 4), 10);
    if (!y || y < 1950 || y > 2030) continue;
    const dec = Math.floor(y / 10) * 10;
    decades.set(dec, (decades.get(dec) || 0) + 1);
  }
  if (decades.size < 2){ el.innerHTML = `<div class="empty-in"><p>Dados insuficientes por década.</p></div>`; return; }
  const sorted = [...decades].sort((a, b) => a[0] - b[0]);
  const decMax = Math.max(...sorted.map(([, n]) => n));
  el.innerHTML = `<div class="pf"><div class="pf-h"><span>Década</span><b>Faixas</b></div>${sorted.map(([d, n]) => { const _dOn=ALL_YEARS.some(y=>y!==NI&&Math.floor(+y/10)*10===d&&state.years.has(y)); return `<div class="hrow dec-yr-row" data-dec="${d}" tabindex="0" role="button" aria-pressed="${_dOn}" style="cursor:pointer"><div class="hl"><span>${d}s</span><b>${n} <em>${pct(n, withYear.length, 0)}</em></b></div><div class="ht"><i style="width:${Math.max(2, n / decMax * 100)}%;background:var(--accent-fill)"></i></div></div>`; }).join("")}</div>`;

  el.onclick = e => { const row = e.target.closest('.dec-yr-row[data-dec]'); if (!row) return; const d = +row.dataset.dec; const dYrs = ALL_YEARS.filter(y => y !== NI && Math.floor(+y/10)*10 === d); const anyOn = dYrs.some(y => state.years.has(y)); dYrs.forEach(y => anyOn ? state.years.delete(y) : state.years.add(y)); if (!rows().length && state.years.size) state.years.clear(); render(); };
  el.onkeydown = e => { if(e.key!=='Enter'&&e.key!==' ') return; e.preventDefault(); const row=e.target.closest('.dec-yr-row[data-dec]'); if(!row) return; const d=+row.dataset.dec; const dYrs=ALL_YEARS.filter(y=>y!==NI&&Math.floor(+y/10)*10===d); const anyOn=dYrs.some(y=>state.years.has(y)); dYrs.forEach(y=>anyOn?state.years.delete(y):state.years.add(y)); if(!rows().length&&state.years.size) state.years.clear(); render(); };
}
(function setupYearsTab(){
  const tabEl = document.getElementById("years-tab"); if (!tabEl) return;
  tabEl.addEventListener("click", e => {
    const btn = e.target.closest("button[data-m]"); if (!btn) return;
    yearsTab = btn.dataset.m;
    tabEl.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === yearsTab)));
    const dec = yearsTab === "decadas";
    yearsEl.style.display = dec ? "none" : "";
    const decEl = document.getElementById("years-decades"); if (decEl) decEl.style.display = dec ? "" : "none";
    const hint = document.getElementById("years-hint"); if (hint) hint.textContent = dec ? "" : "Passe o mouse para ver os álbuns de cada ano · clique para filtrar";
    if (dec) renderYearsDecades();
  });
})();

/* ---------------- chart 2: treemap ---------------- */
const treeEl = $("#tree");
const TILES = new Map();
let TREE_MODE = "artist";   // o gráfico de quadrados mostra bandas; com um ano (linha do tempo) ou uma banda (ranking, filtro, o próprio gráfico) escolhidos ele mostra álbuns ("album")
/* aba do card: Bandas (padrão) ou Álbuns, escolhida à mão; um ano ou uma banda escolhidos também abrem a visão de álbuns (o leque) */
let treePref = "bandas";   // sempre abre em Bandas; a escolha vale só enquanto a página está aberta
const treeByAlbum = () => treePref === "albuns" || state.years.size > 0 || state.bands.size > 0;
/* o squarify clássico decide linha por linha e às vezes estica um bloco grande pra poupar os pequenos.
   Aqui testamos todos os jeitos de montar as 3 primeiras linhas (1 a 6 blocos cada, o resto no clássico)
   e ficamos com o que deixa os MAIORES mais quadrados (peso = área²). 216 tentativas, ~3ms. */
function squarifyAll(items, W, H){
  if (!items.length || !W || !H) return [];
  const asp = d => d.w && d.h ? Math.max(d.w / d.h, d.h / d.w) : 1, out = [];
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++){
    const L = squarifyRows(items, W, H, [a, b, c]);
    out.push({L, k: sum(L, d => d.area * d.area * (asp(d) - 1))});
    if (items.length <= a + b) break;   // as outras combinações dariam o mesmo resultado
  }
  return out;
}
function squarify(items, W, H){
  if (!items.length || !W || !H) return squarifyRows(items, W, H, []);
  let best = null, bc = Infinity;
  for (const c of squarifyAll(items, W, H)) if (c.k < bc){ bc = c.k; best = c.L; }
  return best;
}
function squarifyRows(items, W, H, forced){
  const total = sum(items, d => d.value), out = [];
  if (!total) return out;
  const scale = W * H / total;
  const list = items.map(d => ({...d, area: d.value * scale}));
  let rect = {x: 0, y: 0, w: W, h: H}, row = [], i = 0;
  const struct = [];   // linhas na ordem em que foram montadas (chaves): é o "esqueleto" que o layout estável reaproveita
  const worst = (r, len) => { if (!r.length) return Infinity; const s = sum(r, d => d.area); let mx = 0, mn = Infinity; for (const d of r){ mx = Math.max(mx, d.area); mn = Math.min(mn, d.area); } return Math.max(len * len * mx / (s * s), s * s / (len * len * mn)); };
  const lay = r => {
    struct.push(r.map(d => d.k));
    const s = sum(r, d => d.area);
    if (rect.w >= rect.h){ const cw = s / rect.h; let y = rect.y; for (const d of r){ const h = d.area / cw; out.push({...d, x: rect.x, y, w: cw, h}); y += h; } rect.x += cw; rect.w -= cw; }
    else { const rh = s / rect.w; let x = rect.x; for (const d of r){ const w = d.area / rh; out.push({...d, x, y: rect.y, w, h: rh}); x += w; } rect.y += rh; rect.h -= rh; }
  };
  for (const n of forced){ if (i >= list.length) break; lay(list.slice(i, i + n)); i += n; }
  while (i < list.length){
    const len = Math.min(rect.w, rect.h);
    if (!row.length || worst([...row, list[i]], len) <= worst(row, len)){ row.push(list[i]); i++; }
    else { lay(row); row = []; }
  }
  if (row.length) lay(row);
  out.struct = struct;
  return out;
}
/* Layout ESTÁVEL: refazer o melhor layout do zero a cada mudança fazia vários blocos "pularem" por causa de uma
   música só. Agora, a cada mudança, juntamos os candidatos (as 216 montagens do squarify + o esqueleto da
   montagem anterior, só com os tamanhos novos), mantemos só os que respeitam a TOLERÂNCIA DE FORMATO DE CADA BLOCO
   e, entre eles, escolhemos o que MENOS MEXE nos blocos em relação ao desenho anterior (cantos dos blocos, pesando pela área).

   Tolerância de cada bloco = quanto a proporção (lado maior / lado menor) dele pode passar da que ele teria no melhor layout.
   Ela vem de três taxas, combinadas pela soma de taxas composta (a forma padrão de somar taxas: (1+a)^p · (1+b)^q · (1+c)^r − 1,
   com pesos p+q+r = 1, ou seja, uma média geométrica das taxas compostas):
     • taxa pelo tamanho ATUAL do bloco (peso maior): bloco pequeno tolera mais, o maior quase nada;
     • taxa pelo tamanho ESPERADO, medido pelo tamanho que a banda terá no fim da máquina do tempo: quem vai terminar grande tolera menos
       mesmo enquanto ainda é pequeno;
     • taxa pelo AVANÇO na linha do tempo: larga no começo (poucas bandas, pouco a perder) e baixa no momento atual.
   No momento atual (sem tocar) o tamanho esperado é o próprio tamanho atual e o avanço é 100%. */
let TREE_STRUCT = null, TREE_PREV = null;
/* velocidade da troca dos quadrados acompanha a velocidade da animação: 0,125x ≈ 3,1 s, 0,25x ≈ 2,2 s, 0,5x ≈ 1,5 s, 1x ≈ 1,1 s, 2x ≈ 0,77 s, 4x ≈ 0,54 s (referência: 1,25 s em 0,75x).
   Quando a animação ACABA e o gráfico se ajusta pro melhor layout, essa duração é mantida por mais um tempo (o ajuste é tão lento quanto a animação) */
let tileHold = 0;
const tileDur = () => 1.25 * Math.sqrt(0.75 / (tm.speed || 1));   // 1,25 s é a duração de referência na velocidade 0,75x; as outras seguem a raiz da razão entre as velocidades
function holdTiles(){
  treeEl.style.setProperty("--tile-dur", tileDur().toFixed(2) + "s"); treeEl.classList.add("flow");
  clearTimeout(tileHold);
  tileHold = setTimeout(() => { tileHold = 0; if (!tmBusy){ treeEl.style.removeProperty("--tile-dur"); treeEl.classList.remove("flow"); } }, tileDur() * 1000 + 500);
}
function releaseTiles(){ clearTimeout(tileHold); tileHold = 0; treeEl.style.removeProperty("--tile-dur"); }
const TREE_CFG = {
  tolMax: 2.0, tolMin: 0.05,        // taxa do menor bloco / do maior bloco (0,05 = pode ficar 5% mais esticado que no ideal; 2,0 = até 3x)
  progStart: 3, progEnd: 0.03,    // taxa do avanço: no começo da linha do tempo / no momento atual
  wCur: 0.45, wExp: 0.3, wProg: 0.25   // pesos das três taxas (somam 1); o tamanho atual pesa um pouco mais que o esperado
};
function treeCost(L, W, H){
  const A = (W * H) || 1;
  return sum(L, d => d.area * d.area * ((d.w && d.h ? Math.max(d.w / d.h, d.h / d.w) : 1) - 1)) / (A * A);
}
function layoutFromStruct(struct, items, W, H){
  const val = new Map(items.map(d => [d.k, d.value])), total = sum(items, d => d.value), out = [];
  if (!total || !W || !H) return out;
  const scale = W * H / total;
  let rect = {x: 0, y: 0, w: W, h: H};
  for (const keys of struct){
    const r = keys.map(k => ({k, value: val.get(k), area: val.get(k) * scale}));
    const s = sum(r, d => d.area);
    if (rect.w >= rect.h){ const cw = s / rect.h; let y = rect.y; for (const d of r){ const h = d.area / cw; out.push({...d, x: rect.x, y, w: cw, h}); y += h; } rect.x += cw; rect.w -= cw; }
    else { const rh = s / rect.w; let x = rect.x; for (const d of r){ const w = d.area / rh; out.push({...d, x, y: rect.y, w, h: rh}); x += w; } rect.y += rh; rect.h -= rh; }
  }
  return out;
}
function patchStruct(struct, items){
  const val = new Map(items.map(d => [d.k, d.value]));
  const rowsK = struct.map(r => r.filter(k => val.has(k))).filter(r => r.length);
  const have = new Set(rowsK.flat());
  for (const d of items){
    if (have.has(d.k)) continue;
    if (!rowsK.length){ rowsK.push([d.k]); continue; }
    let idx = rowsK.findIndex(r => { const vs = r.map(k => val.get(k)); return d.value <= Math.max(...vs) && d.value >= Math.min(...vs); });
    if (idx < 0) idx = d.value > Math.max(...rowsK[0].map(k => val.get(k))) ? 0 : rowsK.length - 1;
    rowsK[idx].push(d.k);
  }
  return rowsK;
}
const tileAsp = d => d.w && d.h ? Math.max(d.w / d.h, d.h / d.w) : 1;
// quanto o layout L se afasta do desenho anterior: soma, por bloco que existia nos dois, do deslocamento dos cantos pesado pela área
function treeMove(L, W, H){
  if (!TREE_PREV) return 0;
  let m = 0;
  for (const d of L){
    const p = TREE_PREV.get(d.k); if (!p) continue;
    m += d.area * (Math.abs(d.x / W - p.x0) + Math.abs(d.y / H - p.y0) + Math.abs((d.x + d.w) / W - p.x1) + Math.abs((d.y + d.h) / H - p.y1));
  }
  return m;
}
/* final: Map banda -> faixas no momento atual (null = sem máquina do tempo: o esperado é o próprio tamanho atual). */
const treeRate = rel => TREE_CFG.tolMin + (1 - rel) * (TREE_CFG.tolMax - TREE_CFG.tolMin);   // rel 1 (maior) -> tolMin, rel 0 -> tolMax
function treeSlack(rCur, rExp, rProg){   // soma de taxas composta com pesos
  const {wCur, wExp, wProg} = TREE_CFG;
  return Math.pow(1 + rCur, wCur) * Math.pow(1 + rExp, wExp) * Math.pow(1 + rProg, wProg) - 1;
}
function stableSquarify(items, W, H, now = false, progress = 1, final = null){
  const cands = squarifyAll(items, W, H);
  if (!cands.length){ TREE_STRUCT = TREE_PREV = null; return []; }
  const kBest = Math.min(...cands.map(c => c.k));
  const best = cands.reduce((a, c) => c.k < a.k ? c : a);
  const bestAsp = new Map(best.L.map(d => [d.k, tileAsp(d)]));
  const vmax = Math.max(...items.map(d => d.value)), fmax = final ? Math.max(1, ...final.values()) : vmax;
  const rProg = TREE_CFG.progEnd + (TREE_CFG.progStart - TREE_CFG.progEnd) * (1 - Math.min(1, Math.max(0, now ? 1 : progress)));
  const slack = new Map(items.map(d => {
    const rCur = treeRate(Math.sqrt(d.value / vmax)), rExp = treeRate(Math.sqrt(Math.min(1, (final ? (final.get(d.k) || d.value) : d.value) / fmax)));
    return [d.k, treeSlack(rCur, rExp, rProg)];
  }));
  const A2 = (W * H) * (W * H) || 1, eps = 0.004 * A2;
  let pick = null, pm = Infinity;
  const consider = (L, k, struct) => {
    if (k > kBest * 4 + eps) return;   // trava de segurança no custo global
    if (!L.every(d => tileAsp(d) <= (bestAsp.get(d.k) || 1) * (1 + (slack.get(d.k) || 0)) + 0.02)) return;
    const m = treeMove(L, W, H);
    if (m < pm - 1e-9 || (Math.abs(m - pm) <= 1e-9 && pick && k < pick.k)){ pm = m; pick = {L, k, struct}; }
  };
  for (const c of cands) consider(c.L, c.k, c.L.struct);
  if (TREE_STRUCT){
    const patched = patchStruct(TREE_STRUCT, items), reused = layoutFromStruct(patched, items, W, H);
    if (reused.length === best.L.length) consider(reused, treeCost(reused, W, H) * A2, patched);
  }
  if (!pick) pick = {L: best.L, k: best.k, struct: best.L.struct};
  TREE_STRUCT = pick.struct;
  TREE_PREV = new Map(pick.L.map(d => [d.k, {x0: d.x / W, y0: d.y / H, x1: (d.x + d.w) / W, y1: (d.y + d.h) / H}]));
  return pick.L;
}
let TREE_FINAL = null, TREE_FINAL_KEY = "";
function treeFinal(){   // quantas faixas cada banda (ou álbum) tem no momento atual (sem a máquina do tempo), pra saber quem vai terminar grande
  const byAlbum = treeByAlbum();
  const key = _activeT.length + "|" + byAlbum + "|" + [...state.albums].join(",") + "|" + [...state.bands].join(",") + "|" + [...state.years].join(",");
  if (TREE_FINAL && TREE_FINAL_KEY === key) return TREE_FINAL;
  TREE_FINAL = new Map(); for (const [k, rs] of groupBy(byAlbum ? rows(true, false, true, false) : rows(false, true, true, false), byAlbum ? "album" : "artist")) TREE_FINAL.set(k, rs.length);
  TREE_FINAL_KEY = key; return TREE_FINAL;
}
function tileTip(b){
  const R = rows(false, true).filter(r => hasBand(r, b));
  const all = rows(false, true);
  const albs = [...groupBy(R, "album")].map(([a, rs]) => [a, rs.length]).sort((x, y) => y[1] - x[1]);
  const yrs = R.map(r => r.year).filter(y => y !== NI);
  return `<div class="eyebrow">Banda/artista</div><div class="t">${esc(b)}</div>
    <div class="k"><span>Faixas</span><b>${R.length} · ${pct(R.length, all.length)}</b></div>
    <div class="k"><span>Tempo somado</span><b>${fmtLong(sum(R, r => r.sec))}</b></div>
    <div class="k"><span>Na playlist</span><b>#${Math.min(...R.map(r => tPos(r)))} → #${Math.max(...R.map(r => tPos(r)))}</b></div>
    <div class="k"><span>Período</span><b>${yrs.length ? Math.min(...yrs) + (Math.max(...yrs) !== Math.min(...yrs) ? "–" + Math.max(...yrs) : "") : NI}</b></div><hr>
    <div class="eyebrow">Álbuns que mais contribuem</div>
    ${sbars(albs.slice(0, 3).map(([a, c]) => [a, `${c} faixa${c > 1 ? "s" : ""}`, c / R.length]))}`;
}
/* capas via iTunes Search (público, sem login). A Apple aceita ~20 pedidos/min, então a fila
   vai devagar e tudo fica guardado no navegador — inclusive "sem capa" (null), pra não repetir */
const COVER_KEY = "catalogo-musical:covers:v3";   // v3 descarta as capas da Apple guardadas pelo escolhedor antigo (edição Deluxe ou EP no lugar do álbum); as do Spotify ficam
const COVER_MISS_TTL = 7 * 24 * 3600 * 1000;       // "sem capa" expira: a Apple pode passar a ter o álbum
const COVERS = (() => {
  try { localStorage.removeItem("catalogo-musical:covers"); } catch (e) {}
  let c = {}; try { c = JSON.parse(localStorage.getItem(COVER_KEY) || "null") || {}; } catch (e) {}
  try {   // migra do v2 só as capas do Spotify (a edição exata que a pessoa tem); as da Apple são buscadas de novo, agora com o escolhedor corrigido
    const old = JSON.parse(localStorage.getItem("catalogo-musical:covers:v2") || "null");
    if (old){ for (const k in old) if (!(k in c) && typeof old[k] === "string" && /scdn\.co/.test(old[k])) c[k] = old[k]; localStorage.setItem(COVER_KEY, JSON.stringify(c)); localStorage.removeItem("catalogo-musical:covers:v2"); }
  } catch (e) {}
  for (const k in c) if (c[k] && typeof c[k] === "object" && Date.now() - c[k].miss > COVER_MISS_TTL) delete c[k];
  return c;
})();
const coverOf = k => typeof COVERS[k] === "string" ? COVERS[k] : coverAlias(k);
const saveCovers = () => { try { localStorage.setItem(COVER_KEY, JSON.stringify(COVERS)); } catch (e) {} };
const spotifyCover = imgs => { const u = imgs && imgs[0] && imgs[0].url; return u && /^https:\/\/[^"'()\s]+$/.test(u) ? u : null; };   // [0] é a maior (640px)
/* a capa do Spotify é exatamente a edição que a pessoa tem na playlist (a Apple às vezes só
   tem outra edição, com outra arte) — então ela sempre vence a da Apple */
function rememberSpotifyCovers(rows){
  let changed = false;
  for (const r of rows){
    if (!r.cover) continue;
    const key = ((r.artist || "").trim() || NI) + "|" + ((r.album || "").trim() || NI);
    if (COVERS[key] !== r.cover){ COVERS[key] = r.cover; changed = true; }
  }
  if (changed) saveCovers();
}
const coverQueue = [], coverWaiting = new Map();
let coverBusy = false;
const normC = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s*[([].*?[)\]]/g, "").replace(/\s+-\s+.*$/, "").replace(/[^a-z0-9]+/g, " ").trim();
/* pontos: 5 = nome igual · 4 = mesmo álbum sem marca de edição · 3 = mesmo álbum numa edição (deluxe, remaster…) · 2 = nome parecido.
   Antes o texto entre parênteses era ignorado ("Vol. 3: (The Subliminal Verses)" virava "vol 3" e a edição Deluxe ganhava da padrão) e um
   "Slipknot - EP" valia como o álbum "Slipknot". Só aceita a partir de `min` pontos. */
function pickAlbum(results, artist, album, min = 2){
  const a = normC(artist), alRaw = String(album).toLowerCase().trim(), alCore = albCore(album).join(" "), alN = normC(album);
  const wantsEp = /\b(ep|single)\b/i.test(album), wantsLive = /\b(live|ao vivo)\b/i.test(album);
  const sameArtist = results.filter(r => { const ra = normC(r.artistName || ""); return ra && (ra.includes(a) || a.includes(ra)); });
  const score = r => {
    const name = r.collectionName || "", low = name.toLowerCase().trim();
    if (!wantsEp && /\s-\s(ep|single)$/i.test(name)) return 0;
    if (low === alRaw) return 5;
    const core = albCore(name).join(" "), hasEd = albTokens(name).join(" ") !== core;
    if (core === alCore) return hasEd ? 3 : 4;
    if (!wantsLive && /\b(live|ao vivo)\b/i.test(name)) return 0;
    const c = normC(name);
    return c && alN && (c === alN || c.includes(alN) || alN.includes(c)) ? 2 : 0;
  };
  const best = sameArtist.map(r => [r, score(r)]).filter(x => x[1] >= min).sort((x, y) => y[1] - x[1])[0];
  return best ? best[0] : null;
}
const pickCover = (...args) => artUrl(pickAlbum(...args));
/* álbuns unificados: a capa pode ter sido guardada com o nome de uma das edições ("Symbolic (Remastered Version)") */
function coverAlias(key){
  const i = key.indexOf("|"); if (i < 0) return null;
  const artist = key.slice(0, i), album = key.slice(i + 1), g = ALBUM_INFO.groups.find(x => x.canon === album && x.art === albArtKey(artist));
  if (g) for (const v of g.variants){ const k2 = artist + "|" + v.name; if (typeof COVERS[k2] === "string") return COVERS[k2]; }
  return null;
}
function artUrl(r){
  const url = r && r.artworkUrl100 ? r.artworkUrl100.replace(/\/\d+x\d+bb\./, "/600x600bb.") : null;
  return url && /^https:\/\/[^"'()\s]+$/.test(url) ? url : null;
}
const coverSleep = ms => new Promise(res => setTimeout(res, ms));
async function itunes(path){
  const r = await fetch("https://itunes.apple.com/" + path);
  if (!r.ok) throw new Error("itunes " + r.status);
  return (await r.json()).results || [];
}
/* 1) álbum exato; 2) álbum na discografia do artista (a busca simples não acha alguns álbuns
   que o lookup por artista acha); 3) o álbum mais popular dele — o lookup vem por popularidade,
   e pulamos coletâneas/ao vivo/singles pra cair num disco "de verdade" */
async function fetchCover(artist, album){
  const main = splitArtistsRaw(artist)[0];
  let url = pickCover(await itunes(`search?entity=album&limit=10&term=${encodeURIComponent(main + " " + album)}`), main, album, 3);   // na busca rápida só vale o mesmo álbum; o resto vai pra discografia
  if (url) return url;
  await coverSleep(3200);
  const who = (await itunes(`search?entity=musicArtist&limit=5&term=${encodeURIComponent(main)}`)).find(r => normC(r.artistName || "") === normC(main));
  if (!who) return null;
  await coverSleep(3200);
  const albums = (await itunes(`lookup?id=${who.artistId}&entity=album&limit=50`)).filter(r => r.wrapperType === "collection");
  url = pickCover(albums, main, album);
  if (url) return url;
  const skip = /\b(best of|greatest|hits|collection|anthology|live|ao vivo|essentials?)\b|- (single|ep)$/i;
  return artUrl(albums.find(r => !skip.test(r.collectionName || "")) || albums[0]);
}
function getCover(artist, album, cb){
  const key = artist + "|" + album;
  const alias = typeof COVERS[key] === "string" ? null : coverAlias(key);
  if (alias){ cb(alias); return; }
  if (key in COVERS){ cb(coverOf(key)); return; }
  if (!coverWaiting.has(key)){ coverWaiting.set(key, []); coverQueue.push([key, artist, album]); }
  coverWaiting.get(key).push(cb);
  pumpCovers();
}
/* gênero de reserva: 1 busca na Apple por artista que o Spotify ainda não classificou.
   Entra na mesma fila das capas (a Apple limita as duas juntas), depois delas */
function queueAppleGenres(){
  const need = new Map();
  for (const t of T){
    if (t.artist === NI) continue;
    const raw = splitArtistsRaw(t.artist);
    splitArtists(t.artist).forEach((p, i) => { if (!spotifyHas(p) && !Array.isArray(AGENRES[p]) && !need.has(p)) need.set(p, raw[i] || p); });
  }
  for (const [p, name] of need) coverQueue.push({job: async () => {
    const r = (await itunes(`search?entity=musicArtist&limit=5&term=${encodeURIComponent(name)}`)).find(x => normC(x.artistName || "") === normC(name));
    AGENRES[p] = r && r.primaryGenreName ? [r.primaryGenreName.toLowerCase()] : [];
    saveAGenres(); refreshShownGenres();
  }});
  if (need.size) pumpCovers();
}
/* cobertura de álbum: total de faixas do original (sem bônus de deluxe).
   Fase 1: semeia do m.tt já guardado (mínimo por álbum canônico ≈ edição padrão).
   Fase 2: álbuns sem dado → 1 busca na Apple usando o nome canônico (sem marcas de edição),
   preferindo a edição mais antiga e sem marcas na fila das capas */
function queueAlbumTots(){
  const spMin = new Map();
  for (const t of T){
    if (t.album === NI || !t.m || !(t.m.tt > 0) || t.ty === "single" || t.ty === "compilation") continue;
    const k = albtotKey(t.artist, t.album);
    spMin.set(k, Math.min(spMin.get(k) ?? Infinity, t.m.tt));
  }
  let changed = false;
  for (const [k, tt] of spMin){ if (!(k in ALBTOTS)){ ALBTOTS[k] = {tt, src: "sp"}; changed = true; } }
  if (changed) saveAlbTots();
  // contar faixas por álbum para priorizar os maiores e ignorar álbuns com 1 faixa
  const count = new Map();
  for (const t of T){
    if (t.album === NI || t.ty === "single" || t.ty === "compilation") continue;
    const k = albtotKey(t.artist, t.album);
    count.set(k, (count.get(k) || 0) + 1);
  }
  const need = new Map();
  for (const [k, n] of count){
    if (n < 2 || k in ALBTOTS) continue; // ignorar álbuns com 1 faixa e os já conhecidos
    const t = T.find(x => albtotKey(x.artist, x.album) === k);
    if (t) need.set(k, {artist: splitArtistsRaw(t.artist)[0], album: t.album, n});
  }
  // ordenar do maior para o menor (mais faixas = mais relevante para o usuário)
  const sorted = [...need.entries()].sort((a, b) => b[1].n - a[1].n);
  for (const [k, {artist, album}] of sorted) coverQueue.push({job: async () => {
    const na = normC(artist), core = albCore(album).join(" ");
    const res = await itunes(`search?entity=album&limit=15&term=${encodeURIComponent(artist + " " + album)}`);
    const ok = res.filter(r => {
      const ra = normC(r.artistName || "");
      return ra && (ra === na || ra.includes(na) || na.includes(ra))
        && albCore(r.collectionName || "").join(" ") === core
        && r.collectionType === "Album"
        && !/\s+-\s+(single|ep)$/i.test(r.collectionName || "");
    });
    const ed = r => albTokens(r.collectionName).join(" ") !== albCore(r.collectionName).join(" ") ? 1 : 0;
    ok.sort((a, b) => ed(a) - ed(b) || String(a.releaseDate || "9").localeCompare(String(b.releaseDate || "9")));
    ALBTOTS[k] = {tt: ok[0] ? (ok[0].trackCount || 0) : 0, src: "ap"};
    saveAlbTots();
    if (document.getElementById("insights") && document.getElementById("insights").classList.contains("on")) try { renderCards(); } catch(e) {}
  }});
  if (need.size) pumpCovers();
}
/* data completa: 1 busca na Apple por álbum cuja data (do Spotify) é só o ano. Mesma fila das capas e dos gêneros (depois deles).
   Em silêncio: sem aviso e sem recarregar. O que a Apple achar vale na próxima vez que o site abrir, e a busca segue aos poucos */
/* faixa fora de álbum ou faixa de álbum? 1 busca na Apple por faixa que o Spotify não marca como álbum. Só vale um álbum "de verdade": sem - Single/EP, ao vivo ou coletânea; o mais antigo */
function pickSongAlbum(results, artist, title){
  const a = normC(artist), nt = normC(cleanTitle(title)), skip = /\b(best of|greatest|hits|collection|anthology|essentials?|box set|live|ao vivo)\b/i;
  const variant = /(live|demo|radio edit|acoustic|remix|instrumental|writing in progress|edit)/i, ownVariant = variant.test(title);   // faixa ao vivo/demo/edit só vale se a sua também for
  const ok = results.filter(r => r.kind === "song" && r.collectionName && (ownVariant || !variant.test(r.trackName || "")) && normC(cleanTitle(r.trackName || "")) === nt && (() => { const ra = normC(r.artistName || ""); return ra && (ra.includes(a) || a.includes(ra)); })()
    && !/\s-\s(single|ep)$/i.test(r.collectionName) && !skip.test(r.collectionName));
  const ed = r => albTokens(r.collectionName).join(" ") !== albCore(r.collectionName).join(" ") ? 1 : 0;   // o mais antigo; na mesma data, o álbum sem marca de edição (deluxe, remaster…)
  ok.sort((x, y) => String(x.releaseDate || "9").localeCompare(String(y.releaseDate || "9")) || ed(x) - ed(y));
  const r = ok[0]; return r ? {album: r.collectionName, tn: r.trackNumber || 0, tt: r.trackCount || 0} : null;
}
/* MusicBrainz (grátis, sem login, ~1 pedido por segundo): segunda fonte depois da Apple e antes de qualquer busca no Spotify */
async function mbJSON(path){
  const r = await fetch("https://musicbrainz.org/ws/2/" + path + (path.includes("?") ? "&" : "?") + "fmt=json");
  if (!r.ok) throw new Error("mb " + r.status);
  return r.json();
}
const mbArtistOk = (credits, art) => { const a = normC(art); return (credits || []).some(c => { const n = normC(c.name || (c.artist && c.artist.name) || ""); return n && (n === a || n.includes(a) || a.includes(n)); }); };
// data original (a mais antiga) do álbum: release-group sem tipo secundário (ao vivo, coletânea…); "" se não achar
async function mbAlbumDate(art, album){
  const core = albCore(album).join(" "); if (!core) return "";
  await new Promise(r => setTimeout(r, 1200));
  const j = await mbJSON("release-group/?query=" + encodeURIComponent(`releasegroup:"${core}" AND artist:"${art}" AND primarytype:album`) + "&limit=15");
  const rgs = (j && j["release-groups"]) || [];
  const titleMatch = g => g.title && albTokens(g.title).join(" ") === core && mbArtistOk(g["artist-credit"], art);
  let ok = rgs.filter(g => titleMatch(g) && !(g["secondary-types"] || []).length);
  if (!ok.length) ok = rgs.filter(g => titleMatch(g) && !(g["secondary-types"] || []).some(t => /live|remix/i.test(t)));   // aceita compilação se não houver resultado sem tipo secundário
  ok.sort((x, y) => String(x["first-release-date"] || "9").localeCompare(String(y["first-release-date"] || "9")));
  if (!ok[0]) return "";
  const d = String(ok[0]["first-release-date"] || "");
  if (/^\d{4}-\d{2}$/.test(d)) return d + "-01";   // YYYY-MM → YYYY-MM-01 (mês sem dia = primeiro do mês)
  return d;
}
// data do álbum via Deezer (terceira fonte): API pública sem autenticação, devolve YYYY-MM-DD
async function deezerAlbumDate(art, album){
  const selfTitled = normC(art) === normC(album);
  const term = selfTitled ? art : art + " " + album;
  await new Promise(r => setTimeout(r, 800));
  const res = await fetch(`https://api.deezer.com/search/album?q=${encodeURIComponent(term)}&limit=20`);
  if (!res.ok) return "";
  const j = await res.json();
  const a = normC(art), alC = albCore(album).join(" "), alN = normC(album);
  const ok = ((j && j.data) || []).filter(x => {
    const ra = normC((x.artist && x.artist.name) || "");
    if (!ra || !(ra.includes(a) || a.includes(ra))) return false;
    const rc = albCore(x.title || "").join(" ");
    return rc === alC || normC(x.title || "") === alN;
  });
  ok.sort((x, y) => String(x.release_date || "9").localeCompare(String(y.release_date || "9")));
  const d = ok[0] && ok[0].release_date;
  return d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : "";
}
// data do álbum via TheAudioDB (quarta fonte): devolve o ano aproximado como YYYY-01-01 (último recurso)
async function tadbAlbumDate(art, album){
  await new Promise(r => setTimeout(r, 400));
  const res = await fetch(`https://www.theaudiodb.com/api/v1/json/2/searchalbum.php?s=${encodeURIComponent(art)}&a=${encodeURIComponent(album)}`);
  if (!res.ok) return "";
  const j = await res.json();
  const a = normC(art), alC = albCore(album).join(" ");
  const albs = (j && j.album) || [];
  const ok = albs.filter(x => {
    const ra = normC(x.strArtist || "");
    if (!ra || !(ra.includes(a) || a.includes(ra))) return false;
    return albCore(x.strAlbum || "").join(" ") === alC;
  });
  if (!ok.length) return "";
  const year = ok[0].intYearReleased;
  return year && /^\d{4}$/.test(String(year)) ? String(year) + "-01-01" : "";
}
// a faixa num álbum de verdade: release oficial de um release-group do tipo álbum (sem tipo secundário e sem marca de edição); o mais antigo
async function mbTrackAlbum(art, title){
  const nt = normC(cleanTitle(title));
  await new Promise(r => setTimeout(r, 1200));
  const j = await mbJSON("recording/?query=" + encodeURIComponent(`recording:"${cleanTitle(title)}" AND artist:"${art}"`) + "&limit=15");
  const cands = [];
  for (const rec of (j && j.recordings) || []){
    if (normC(cleanTitle(rec.title || "")) !== nt || !mbArtistOk(rec["artist-credit"], art)) continue;
    for (const rel of rec.releases || []){
      const rg = rel["release-group"] || {};
      if (rg["primary-type"] !== "Album" || (rg["secondary-types"] || []).length || (rel.status && rel.status !== "Official")) continue;
      if (albCore(rel.title || "").join(" ") !== albTokens(rel.title || "").join(" ")) continue;
      cands.push({album: rel.title, date: rel.date || rg["first-release-date"] || "", tn: 0, tt: rel["track-count"] || 0});
    }
  }
  cands.sort((x, y) => String(x.date || "9").localeCompare(String(y.date || "9")));
  return cands[0] ? {album: cands[0].album, tn: 0, tt: 0} : null;   // o nº de faixas do MusicBrainz varia por edição: não usa
}
async function mbArtistTags(name){
  await new Promise(r => setTimeout(r, 1200));
  const j = await mbJSON(`artist/?query=artist:${encodeURIComponent('"' + name + '"')}&limit=5`);
  const best = ((j && j.artists) || []).find(a => normC(a.name || "") === normC(name));
  if (!best || !best.id) return [];
  await new Promise(r => setTimeout(r, 1200));
  const j2 = await mbJSON(`artist/${best.id}?inc=tags`);
  return ((j2 && j2.tags) || []).filter(t => t.count >= 2).sort((a, b) => b.count - a.count).slice(0, 6).map(t => t.name.toLowerCase());
}
function queueMBGenres(){
  const need = new Map();
  for (const t of T){
    if (t.artist === NI) continue;
    const raw = splitArtistsRaw(t.artist);
    splitArtists(t.artist).forEach((p, i) => { if (!spotifyHas(p) && !mbHasGenre(p) && !need.has(p)) need.set(p, raw[i] || p); });
  }
  for (const [p, name] of need) coverQueue.push({job: async () => {
    try { MBGENRES[p] = await mbArtistTags(name); } catch(e){ MBGENRES[p] = []; }
    saveMBGenres(); refreshShownGenres();
  }});
  if (need.size) pumpCovers();
}
async function tadbArtistGenres(name){
  await new Promise(r => setTimeout(r, 400));
  const r = await fetch(`https://www.theaudiodb.com/api/v1/json/2/search.php?s=${encodeURIComponent(name)}`);
  if (!r.ok) return [];
  const j = await r.json();
  const a = j && j.artists && j.artists[0];
  if (!a) return [];
  const found = normC(a.strArtist || "") === normC(name);
  if (!found) return [];
  return [a.strGenre, a.strStyle, a.strMood].filter(Boolean).map(g => g.toLowerCase());
}
function queueTADBGenres(){
  const need = new Map();
  for (const t of T){
    if (t.artist === NI) continue;
    const raw = splitArtistsRaw(t.artist);
    splitArtists(t.artist).forEach((p, i) => { if (!spotifyHas(p) && !tadbHasGenre(p) && !need.has(p)) need.set(p, raw[i] || p); });
  }
  for (const [p, name] of need) coverQueue.push({job: async () => {
    try { TADBGENRES[p] = await tadbArtistGenres(name); } catch(e){ TADBGENRES[p] = []; }
    saveTADBGenres(); refreshShownGenres();
  }});
  if (need.size) pumpCovers();
}
// Nota: Deezer não expõe gênero de artista na API pública; as quatro fontes ativas são Spotify, MusicBrainz, TheAudioDB e Apple
function queueAppleSingles(){
  const need = new Map();
  for (const t of T){
    if (!t.m || !t.m.ty || t.m.ty === "album" || t.artist === NI || !t.title) continue;   // single/EP, coletânea… tudo que não é faixa de álbum
    const k = singleKey(t); if (!(k in ASING) && !need.has(k)) need.set(k, {main: splitArtistsRaw(t.artist)[0], title: t.title});
  }
  for (const [k, x] of need) coverQueue.push({job: async () => {
    let r = pickSongAlbum(await itunes(`search?entity=song&limit=15&term=${encodeURIComponent(x.main + " " + cleanTitle(x.title))}`), x.main, x.title);
    if (!r){ try { r = await mbTrackAlbum(x.main, x.title); } catch (e) {} }   // 2ª fonte grátis: MusicBrainz
    ASING[k] = r || ""; saveASing();
  }});
  if (need.size) pumpCovers();
}
function queueAppleDates(){
  const need = new Map();
  // detecta anos com múltiplos álbuns do mesmo artista (colisão: não dá pra ordenar sem a data completa)
  const yearAlbs = new Map();
  for (const r of RAW){
    const [,, artist, album,, date] = r;
    const a = String(artist || "").trim(), al = String(album || "").trim(); if (!a || !al) continue;
    const yr = String(date || "").slice(0, 4); if (!/^\d{4}$/.test(yr)) continue;
    const yk = splitArtistsRaw(a)[0].toLowerCase() + "\0" + yr;
    if (!yearAlbs.has(yk)) yearAlbs.set(yk, new Set());
    yearAlbs.get(yk).add(adateKey(a, al));
  }
  const collisionKeys = new Set();
  for (const [, albs] of yearAlbs) if (albs.size > 1) for (const k of albs) collisionKeys.add(k);
  for (const r of RAW){
    const [, , artist, album, , date] = r, a = String(artist || "").trim(), al = String(album || "").trim();
    if (!a || !al || (date && !yearOnly(date))) continue;   // pula só se já tem data completa; álbum sem data também entra
    const k = adateKey(a, al);
    const stored = ADATES[k];
    // enfileira se: nunca buscou, ou buscou e não achou, ou está em colisão com data aproximada (só ano)
    const needEnrich = !stored || (collisionKeys.has(k) && stored.endsWith("-01-01"));
    if (needEnrich && !need.has(k)) need.set(k, {main: splitArtistsRaw(a)[0], album: al});
  }
  if (!need.size) return;
  for (const [k, x] of need) coverQueue.push({job: async () => {
    const selfTitled = normC(x.main) === normC(x.album);
    const term = selfTitled ? x.main : x.main + " " + x.album;
    let r = pickAlbum(await itunes(`search?entity=album&limit=25&term=${encodeURIComponent(term)}`), x.main, x.album, 3);
    if (!r){   // fallback: busca só pelo nome do álbum com critério mais rigoroso de artista
      await coverSleep(3200);
      r = pickAlbum(await itunes(`search?entity=album&limit=15&term=${encodeURIComponent(x.album)}`), x.main, x.album, 4);
    }
    let d = r && r.releaseDate ? String(r.releaseDate).slice(0, 10) : "";
    if (!d){ try { const m = await mbAlbumDate(x.main, x.album); if (/^\d{4}-\d{2}-\d{2}$/.test(m)) d = m; } catch (e) {} }     // 2ª fonte: MusicBrainz
    if (!d){ try { const m = await deezerAlbumDate(x.main, x.album); if (/^\d{4}-\d{2}-\d{2}$/.test(m)) d = m; } catch (e) {} }  // 3ª fonte: Deezer
    ADATES[k] = d; saveADates();
  }});
  pumpCovers();
}
// varredura manual forçada: 4 fontes rodam em paralelo, cada uma serial na sua própria fila
// opts.onProgress({k, source, main, album, oldDate, newDate}) — nova data encontrada (ou melhoria)
// opts.onNoDate({k, main, album}) — fonte terminou o álbum sem achar data
// opts.onSourceUpdate({source, main, album, done, total, finished}) — status por fonte
// opts.onDone() — chamado quando todas as 4 fontes terminarem
function startFullRescan(priorityKeys = new Set(), {onProgress, onNoDate, onSourceUpdate, onDone} = {}){
  const seen = new Set();
  const prior = [], rest = [];
  for (const r of RAW){
    const [,, artist, album] = r;
    const a = String(artist || "").trim(), al = String(album || "").trim();
    if (!a || !al) continue;
    const k = adateKey(a, al);
    if (seen.has(k)) continue;
    seen.add(k);
    const main = splitArtistsRaw(a)[0];
    // cleanTitle remove sufixos de remaster/live/remix estilo "- 2011 Remaster" ou "(Remastered)"
    // albCore remove marcas de edição restantes em parênteses/colchetes/após hífen (deluxe, anniversary…)
    const albClean = albCore(cleanTitle(al)).join(" ");
    if (priorityKeys.has(k)) prior.push({k, main, album: al, albClean}); else rest.push({k, main, album: al, albClean});
  }
  const jobs = [...prior, ...rest];
  // salva datas antigas antes de limpar para exibir o que mudou
  const oldDates = new Map();
  for (const x of jobs){ oldDates.set(x.k, ADATES[x.k] || ""); delete ADATES[x.k]; }
  saveADates();
  // cada fonte varre todos os álbuns de forma independente
  // grava apenas se for data melhor: full bate year-only; mesma categoria → mais antiga vence
  const tryUpdate = (x, d, source) => {
    if (!d) return;
    const cur = ADATES[x.k];
    const dFull = isFull(d), curFull = cur && isFull(cur);
    if (!cur || (dFull && !curFull) || (dFull === curFull && d < cur)){
      ADATES[x.k] = d; saveADates();
      const old = oldDates.get(x.k) || "";
      if (onProgress && d !== old) onProgress({k: x.k, source, main: x.main, album: x.album, oldDate: old, newDate: d});
    }
  };
  const loop = async (source, fetchFn, gapMs) => {
    let done = 0;
    for (const x of jobs){
      if (onSourceUpdate) onSourceUpdate({source, main: x.main, album: x.albClean, done, total: jobs.length});
      try { tryUpdate(x, await fetchFn(x), source); } catch(e){}
      // se após essa fonte o álbum ainda não tem data, sinaliza falha
      if (!ADATES[x.k] && onNoDate) onNoDate({k: x.k, main: x.main, album: x.album});
      done++;
      if (gapMs > 0) await coverSleep(gapMs);
    }
    if (onSourceUpdate) onSourceUpdate({source, main: "", album: "", done, total: jobs.length, finished: true});
  };
  const itunesFetch = async x => {
    const selfTitled = normC(x.main) === normC(x.albClean);
    const term = selfTitled ? x.main : x.main + " " + x.albClean;
    let r = pickAlbum(await itunes(`search?entity=album&limit=25&term=${encodeURIComponent(term)}`), x.main, x.album, 3);
    if (!r){ await coverSleep(3200); r = pickAlbum(await itunes(`search?entity=album&limit=15&term=${encodeURIComponent(x.albClean)}`), x.main, x.album, 4); }
    return r && r.releaseDate ? String(r.releaseDate).slice(0, 10) : "";
  };
  const mbFetch    = x => mbAlbumDate(x.main, x.albClean);
  const deezerFetch = x => deezerAlbumDate(x.main, x.albClean);
  // cada fonte tem seu próprio delay entre álbuns (as funções já têm sleep interno)
  Promise.all([
    loop("iTunes",      itunesFetch,  3200),
    loop("MusicBrainz", mbFetch,       200),
    loop("Deezer",      deezerFetch,   200),
  ]).then(() => { if (onDone) onDone(); });
  return jobs.length;
}
let rgT;
function refreshShownGenres(){
  clearTimeout(rgT);
  rgT = setTimeout(() => { const _rc = new Map(); for (const t of T){ if (!_rc.has(t.artist)) _rc.set(t.artist, shownGenres(t.artist)); t.ge = _rc.get(t.artist); t.genre = t.ge && t.ge.length ? t.ge.join(", ") : ""; } render(); }, 1500);
}
async function pumpCovers(){
  if (coverBusy) return;
  coverBusy = true;
  let fails = 0;
  while (coverQueue.length){
    /* capas têm prioridade sobre jobs de fundo (gênero, datas, etc.):
       procura o primeiro item de capa (array) na fila; só cai em job quando não há nenhum */
    const fgIdx = coverQueue.findIndex(x => Array.isArray(x));
    const idx = fgIdx >= 0 ? fgIdx : 0;
    const item = coverQueue[idx];
    if (item.job){
      try { await item.job(); } catch (e){ fails++; await coverSleep(Math.min(120000, 20000 * fails)); continue; }
      fails = 0; coverQueue.splice(idx, 1); await coverSleep(3200); continue;
    }
    const [key, artist, album] = item;
    let url = null;
    try { url = await fetchCover(artist, album); }
    catch (e){
      /* quase sempre é o limite da Apple: não desiste do artista — espera cada vez mais e tenta de novo */
      fails++;
      await coverSleep(Math.min(120000, 20000 * fails));
      continue;
    }
    fails = 0;
    coverQueue.splice(idx, 1);
    if (!coverOf(key)){ COVERS[key] = url || {miss: Date.now()}; saveCovers(); }   // não sobrescreve uma capa do Spotify que chegou enquanto buscava
    (coverWaiting.get(key) || []).forEach(cb => cb(url));
    coverWaiting.delete(key);
    await coverSleep(3200);
  }
  coverBusy = false;
}
/* a foto de uma banda é a capa do álbum com MAIS músicas dela na playlist (álbuns unificados contam juntos; empate: o que entrou primeiro) */
function topAlbumOf(rs){
  const c = new Map();
  for (const t of rs) if (t.album !== NI) c.set(t.album, (c.get(t.album) || 0) + 1);
  return [...c].sort((a, b) => b[1] - a[1])[0]?.[0] || null;
}

function renderTree(){
  const byAlbum = treeByAlbum(), keyName = byAlbum ? "album" : "artist";
  let spawn = null;   // "leque": os álbuns da banda escolhida nascem de dentro do quadrado dela (vale pro clique no gráfico, no ranking ou no filtro)
  if (TREE_MODE !== keyName){   // trocou de bandas para álbuns (ou o contrário): recomeça os quadrados, que mudam de chave e de clique
    if (byAlbum && TREE_MODE === "artist" && state.bands.size){
      const t = TILES.get([...state.bands].pop());
      if (t && !t.classList.contains("leaving") && parseFloat(t.style.width) > 0) spawn = {l: t.style.left, t: t.style.top, w: t.style.width, h: t.style.height};
    }
    TREE_MODE = keyName;
    for (const el of TILES.values()){ clearTimeout(el._rm); el.remove(); }
    TILES.clear(); TREE_STRUCT = null; TREE_PREV = null; TREE_FINAL = null;
  }
  const ttl = $("#tree-title"); if (ttl) ttl.textContent = byAlbum ? "Músicas por álbum" : "Músicas por banda/artista";
  document.querySelectorAll("#tree-mode button").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.m === "albuns") === byAlbum)));
  treeEl.classList.toggle("byalbum", byAlbum);
  const base = byAlbum ? rows(true, false) : rows(false, true);   // o filtro do próprio tipo de quadrado não esconde os outros quadrados
  const g = groupBy(base, keyName);
  const items = [...g].map(([k, rs]) => ({k, value: rs.length})).sort((a, b) => b.value - a.value || coll.compare(a.k, b.k));
  const W = treeEl.clientWidth, H = treeEl.clientHeight;
  const tmMax = state.playlistIds ? NN : TM_N;
  const laid = stableSquarify(items, W, H, state.upTo == null && !tmBusy, state.upTo == null ? 1 : state.upTo / tmMax, state.upTo == null ? null : treeFinal());
  treeEl.classList.toggle("flow", tmBusy || !!tileHold);
  if (tmBusy) treeEl.style.setProperty("--tile-dur", tileDur().toFixed(2) + "s"); else if (!tileHold) treeEl.style.removeProperty("--tile-dur");   // tocando a máquina do tempo: movimento mais curto e contínuo
  const max = items.length ? items[0].value : 1;
  const selSet = byAlbum ? state.albums : state.bands, hasSel = selSet.size > 0;
  const seen = new Set();
  /* a fonte acompanha o tamanho do quadrado (quadrado pequeno = letra pequena, até 7px) e a margem interna também
     encolhe; vale a maior fonte em que o nome inteiro cabe numa linha (0 = só a capa) */
  const FONT_MIN = 11, FONT_MAX = 17;
  const padOf = (w, h) => Math.max(3, Math.min(9, Math.min(w, h) / 9));
  const sizesOf = (w, h) => {
    const cap = Math.min(FONT_MAX, Math.max(FONT_MIN, Math.sqrt(Math.max(0, w) * Math.max(0, h)) / 6.5)), out = [];
    for (let v = Math.floor(cap * 2) / 2; v >= FONT_MIN; v -= .5) out.push(v);
    return out;
  };
  const labelSize = (name, w, h) => {
    const pad = padOf(w, h);
    for (const s of sizesOf(w, h)){
      const roomForLine = h - 2 * pad - Math.max(FONT_MIN, s - 2) * 1.2 - 4 >= s * 1.05;   // one name line above the count
      if (w - 2 * pad <= 0 || !roomForLine) continue;
      if (byAlbum ? fitsAt(name, s, "Sora, sans-serif", 600, w - 2 * pad, 2, "-.01em") : fitsOneLine(name, s, "Sora, sans-serif", 600, w - 2 * pad, "-.01em")) return s;
    }
    return 0;
  };
  const labelSizes = new Map(laid.map(d => [d.k, labelSize(d.k, Math.max(0, d.w - 4), Math.max(0, d.h - 4))]));
  // once a band loses its name, every band with the same or fewer songs loses it too (no labels "skipping" around)
  const hiddenMax = Math.max(0, ...laid.filter(d => !labelSizes.get(d.k)).map(d => d.value));
  // o número tem conta própria: onde o nome não cabe, o número ainda aparece sozinho (no maior tamanho que couber)
  const numSize = (value, w, h) => {
    const pad = padOf(w, h);
    for (const s of sizesOf(w, h)){
      if (w - 2 * pad > 0 && h - 2 * pad >= s * 1.1 && fitsOneLine(String(value), s, "Sora, sans-serif", 700, w - 2 * pad, "0")) return s;
    }
    return 0;
  };
  const numSizes = new Map(laid.map(d => [d.k, numSize(d.value, Math.max(0, d.w - 4), Math.max(0, d.h - 4))]));
  const numHiddenMax = Math.max(0, ...laid.filter(d => !numSizes.get(d.k)).map(d => d.value));   // mesma regra dos nomes: sem "pular" número por aí
  for (const d of laid){
    seen.add(d.k);
    let el = TILES.get(d.k);
    const create = !el;
    let fresh = create;
    if (el && el.classList.contains("leaving")){
      // bloco que estava saindo e voltou: nasce de novo no canto (sem voar de onde estava), igual a um bloco novo
      el.style.transition = "none"; el.style.left = W + "px"; el.style.top = H + "px"; el.style.width = "0px"; el.style.height = "0px"; el.style.opacity = "0";
      void el.offsetWidth; el.style.transition = "";
      fresh = true;
    }
    if (create){
      el = document.createElement("div"); el.className = "tile";
      el.innerHTML = `<i class="cov"></i><div class="lbl"><strong></strong><span></span></div>`;
      el.querySelector("strong").textContent = d.k;
      el.addEventListener("click", () => { if (!treeEl.closest(".tree-big")) toggle(byAlbum ? "album" : "band", d.k); });   // em tela cheia é só pra ver
      bindTip(el, () => byAlbum ? albumTip(d.k) : tileTip(d.k));
      el.style.opacity = "0";
      // blocos novos nascem pequenininhos no canto de baixo à direita do gráfico e crescem até o lugar deles
      if (spawn){ el.style.left = spawn.l; el.style.top = spawn.t; el.style.width = spawn.w; el.style.height = spawn.h; }
      else { el.style.left = W + "px"; el.style.top = H + "px"; el.style.width = "0px"; el.style.height = "0px"; }
      treeEl.appendChild(el); TILES.set(d.k, el);
    }
    el.classList.remove("leaving"); clearTimeout(el._rm);   // voltou antes de sumir de vez
    const g2 = treeEl.classList.contains("flush") ? 0 : 2, x = d.x + g2, y = d.y + g2, w = Math.max(0, d.w - 2 * g2), h = Math.max(0, d.h - 2 * g2);
    const k = Math.sqrt(d.value / max);
    const sel = selSet.has(d.k);
    el.classList.toggle("sel", sel);
    el.classList.toggle("dim", hasSel && !sel);
    el.style.background = sel ? "linear-gradient(150deg,hsla(var(--h),80%,90%,.4),hsla(var(--h),65%,52%,.3))" :
      `linear-gradient(150deg, hsl(var(--h),62%,${16 + 26 * k}%), hsl(var(--h),70%,${10 + 18 * k}%))`;
    const lbl = el.querySelector(".lbl");
    lbl.style.color = "hsl(var(--h),80%,98%)";
    el.querySelector("span").textContent = d.value;
    const album = byAlbum ? (d.k === NI ? null : d.k) : topAlbumOf(g.get(d.k));
    const coverBand = byAlbum ? modeOf(g.get(d.k), "artist").best : d.k;   // álbum: a capa vem da banda que mais aparece nele
    const covKey = album && coverBand ? coverBand + "|" + album : "";
    if (el.dataset.cov !== covKey){ el.dataset.cov = covKey; el.classList.remove("hascov"); }
    if (covKey) getCover(coverBand, album, url => {
      if (el.dataset.cov !== covKey || !url) return;
      el.querySelector(".cov").style.backgroundImage = `url("${url}")`;
      el.classList.add("hascov");
    });
    const size = d.value > hiddenMax ? labelSizes.get(d.k) : 0;
    lbl.style.padding = padOf(Math.max(0, d.w - 4), Math.max(0, d.h - 4)) + "px";
    const nSize = size ? Math.max(FONT_MIN, size - 2) : (d.value > numHiddenMax ? numSizes.get(d.k) : 0);
    lbl.style.opacity = size || nSize ? 1 : 0;
    lbl.style.justifyContent = size ? "" : "flex-end";   // só o número: fica no mesmo cantinho de baixo de sempre
    el.style.borderRadius = Math.max(3, Math.min(10, w / 4, h / 4)) + "px";
    const strongEl = lbl.querySelector("strong");
    strongEl.style.fontSize = size + "px";
    strongEl.style.display = size ? "" : "none";
    lbl.querySelector("span").style.fontSize = (nSize || FONT_MIN) + "px";
    const apply = () => { el.style.opacity = ""; el.style.left = x + "px"; el.style.top = y + "px"; el.style.width = w + "px"; el.style.height = h + "px"; };
    fresh ? requestAnimationFrame(() => requestAnimationFrame(apply)) : apply();
  }
  for (const [k, el] of TILES) if (!seen.has(k)){
    el.classList.add("leaving"); el.style.pointerEvents = "none";
    // depois de sumir (fade) o bloco é removido: se a banda voltar, ela nasce de novo no canto, em vez de voar de onde parou
    if (!el._rm) el._rm = setTimeout(() => { if (el.classList.contains("leaving") && TILES.get(k) === el){ el.remove(); TILES.delete(k); } el._rm = 0; }, 1200);
  }
  for (const [k, el] of TILES) if (seen.has(k)) el.style.pointerEvents = "";
}

/* o mesmo gráfico (não uma cópia) vai pro modal e volta ao fechar: capas, filtro e tooltip continuam valendo */
// ao trocar de lugar os blocos pulam direto pro tamanho novo (sem a transição, que ficava "voando" pela tela)
function moveTree(to){
  treeEl.classList.add("notrans");
  to.appendChild(treeEl);
  setTimeout(() => { renderTree(); setTimeout(() => treeEl.classList.remove("notrans"), 60); }, 30);
}
/* "Tela cheia" = tela cheia do navegador (igual F11) só com o gráfico, sem modal. Esc o próprio navegador trata;
   clicar em qualquer lugar também sai; a barra de espaço pausa/continua a animação */
let treeFull = null;   // {body, home, onKey} enquanto o gráfico está em tela cheia
function openTreeBig(){
  if (treeFull) return;
  const home = treeEl.parentElement;
  const body = document.createElement("div"); body.className = "tree-big tree-full";
  const onKey = e => { if (e.code === "Space"){ e.preventDefault(); const cc = CARDS.tree; cc.playing ? cardPause("tree") : cardStart("tree", cc.n != null ? Math.max(1, cc.n) : 1); } };
  body.addEventListener("click", () => { if (document.fullscreenElement === body) document.exitFullscreen(); });
  document.body.appendChild(body);
  hideTip();
  body.requestFullscreen().then(() => {
    treeFull = {body, home, onKey};
    document.addEventListener("keydown", onKey);
    moveTree(body);
    toast("Espaço pausa/continua a animação · Esc ou um clique sai");
  }).catch(() => { body.remove(); toast("O navegador não deixou entrar em tela cheia."); });
}
document.addEventListener("fullscreenchange", () => {
  if (!treeFull) return;
  if (document.fullscreenElement === treeFull.body){ hideTip(); moveTree(treeFull.body); return; }   // recalcula pro tamanho novo (sem animação)
  const {body, home, onKey} = treeFull; treeFull = null;
  hideTip(); document.removeEventListener("keydown", onKey);
  moveTree(home); body.remove();
});
$("#tree-expand").addEventListener("click", openTreeBig);
// opções do gráfico (nomes, números, bordas, animação): caixa marcada = recurso ligado; valem pro card e pra tela cheia — e ficam salvas (vale depois do F5)
const TREE_OPTS = [
  {opt: "nomes", cls: "nolabels", key: "catalogo-musical:tree-nonames", txt: "Mostrar nomes"},
  {opt: "numeros", cls: "nonums", key: "catalogo-musical:tree-nonums", txt: "Mostrar números"},
  {opt: "bordas", cls: "flush", key: "catalogo-musical:tree-flush", txt: "Bordas redondas"},
  {opt: "semanim", cls: "noanim", key: "catalogo-musical:tree-noanim", txt: "Animar a troca de lugar"}
];
function treeOptsHtml(){
  const boxes = TREE_OPTS.map(o => `<label class="chk"><input type="checkbox" class="tree-opt" data-opt="${o.opt}"${treeEl.classList.contains(o.cls) ? "" : " checked"}><span>${o.txt}</span></label>`).join("");
  return `<span class="sty"><button class="gbtn sty-btn" type="button" aria-haspopup="true" aria-expanded="false" title="Opções de estilo do gráfico">Estilo <svg width="10" height="10" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="sty-pop">${boxes}</div></span>`;
}
$("#tree-style-slot").outerHTML = treeOptsHtml();
const closeStyle = () => document.querySelectorAll(".sty.open").forEach(s => { s.classList.remove("open"); s.querySelector(".sty-btn").setAttribute("aria-expanded", "false"); });
document.addEventListener("click", e => {
  const btn = e.target.closest && e.target.closest(".sty-btn");
  if (btn){
    const s = btn.closest(".sty"), open = !s.classList.contains("open");
    closeStyle();
    if (open){ s.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  } else if (!(e.target.closest && e.target.closest(".sty-pop"))) closeStyle();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") closeStyle(); });
for (const o of TREE_OPTS){
  try { if (localStorage.getItem(o.key) === "1") treeEl.classList.add(o.cls); } catch (e) {}
  document.querySelectorAll(`.tree-opt[data-opt="${o.opt}"]`).forEach(cb => { cb.checked = !treeEl.classList.contains(o.cls); });
}
function setTreeOpt(o, off){   // a caixa marcada = recurso LIGADO; a classe (nolabels, noshadow...) é o estado "desligado"
  try { localStorage.setItem(o.key, off ? "1" : "0"); } catch (e2) {}
  treeEl.classList.toggle(o.cls, off);
  document.querySelectorAll(`.tree-opt[data-opt="${o.opt}"]`).forEach(x => { x.checked = !off; });
}
document.addEventListener("change", e => {
  const cb = e.target, o = cb.classList && cb.classList.contains("tree-opt") && TREE_OPTS.find(x => x.opt === cb.dataset.opt);
  if (!o) return;
  setTreeOpt(o, !cb.checked);
  if (o.opt === "bordas"){ treeEl.classList.add("notrans"); renderTree(); setTimeout(() => treeEl.classList.remove("notrans"), 60); }   // muda o tamanho dos blocos
});

/* ---------------- ranked lists (albums & ranking) with FLIP reordering ---------------- */
function renderList(container, items, opts){
  if (opts.cover) container.classList.add("has-covers");
  const before = new Map();
  for (const el of container.children) before.set(el.dataset.k, el.getBoundingClientRect().top);
  const keep = new Map([...container.children].map(el => [el.dataset.k, el]));
  const frag = document.createDocumentFragment();
  const max = items.length ? Math.max(...items.map(d => d.value)) : 1;
  const hasSel = opts.selected.size > 0;
  items.forEach((d, i) => {
    let el = keep.get(d.k);
    if (!el){
      el = document.createElement("div"); el.className = "row"; el.dataset.k = d.k;
      el.innerHTML = (opts.rank ? `<span class="rk"></span>` : "") +
        (opts.cover ? `<span class="nm"><div class="row-cov"></div><span class="row-nm-txt"></span></span>` : `<span class="nm"></span>`) +
        (opts.heart ? `<button class="hrt-btn" type="button" aria-label="Favoritar" aria-pressed="false">♡</button>` : "") +
        `<span class="vl"></span><div class="tr"><div class="fl"></div></div>`;
      (el.querySelector(".row-nm-txt") || el.querySelector(".nm")).textContent = d.k;
      el.addEventListener("click", e => { if (!e.target.closest(".hrt-btn")) toggle(opts.kind, d.k); });
      if (opts.heart) el.querySelector(".hrt-btn").addEventListener("click", e => { e.stopPropagation(); opts.heart(d.k, e); });
      bindTip(el, () => opts.tip(d.k));
      el._new = true;
    }
    keep.delete(d.k);
    if (opts.rank) el.querySelector(".rk").textContent = String(i + 1).padStart(2, "0");
    el.classList.toggle("top3", i < 3);
    el.querySelector(".vl").innerHTML = opts.label(d);
    if (opts.heart){ const hrt = el.querySelector(".hrt-btn"); const fav = opts.isFav(d.k); hrt.textContent = fav ? "♥" : "♡"; hrt.setAttribute("aria-pressed", String(fav)); hrt.classList.toggle("on", fav); }
    const sel = opts.selected.has(d.k);
    el.classList.toggle("sel", sel); el.classList.toggle("dim", hasSel && !sel);
    el._w = (d.value / max) * 100;
    if (opts.cover) opts.cover(d, el);
    frag.appendChild(el);
  });
  for (const el of keep.values()) { if (el._covObs) { el._covObs.disconnect(); el._covObs = null; } el.remove(); }
  container.appendChild(frag);
  const rm = tmBusy || matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (const el of container.children){
    const fl = el.querySelector(".fl");
    if (el._new){
      el._new = false;
      if (!rm) el.animate([{opacity: 0, transform: "translateY(8px)"}, {opacity: 1, transform: "none"}], {duration: 450, easing: "cubic-bezier(.2,.75,.15,1)"});
      requestAnimationFrame(() => requestAnimationFrame(() => fl.style.width = el._w + "%"));
    } else {
      fl.style.width = el._w + "%";
      const old = before.get(el.dataset.k);
      const dy = old - el.getBoundingClientRect().top;
      if (dy && !rm) el.animate([{transform: `translateY(${dy}px)`}, {transform: "none"}], {duration: 650, easing: "cubic-bezier(.2,.75,.15,1)"});
    }
  }
  if (hasSel){
    const first = [...container.children].find(el => el.classList.contains("sel"));
    if (first && opts.scrollToSel){
      const top = first.offsetTop - 8;
      if (top < container.scrollTop || top > container.scrollTop + container.clientHeight - 60) container.scrollTo({top, behavior: rm ? "auto" : "smooth"});
    }
  }
}
function albumTip(a){
  const R = rows(true, false).filter(r => r.album === a);
  const longest = R.reduce((m, r) => r.sec > m.sec ? r : m, R[0]);
  const arts = [...new Set(R.flatMap(bandsOfRow))];
  const yrs = [...new Set(R.map(r => r.year))].sort();
  return `<div class="eyebrow">Álbum · ${yrs.join(", ")}</div><div class="t">${esc(a)}</div>
    <div class="k"><span>${esc(arts.join(" · "))}</span></div><hr>
    <div class="k"><span>Duração somada</span><b>${fmtDur(sum(R, r => r.sec))}</b></div>
    <div class="k"><span>Faixas no catálogo</span><b>${R.length}</b></div>
    <div class="k"><span>Média por faixa</span><b>${fmtDur(sum(R, r => r.sec) / R.length)}</b></div>
    <div class="k"><span>Entrou na playlist</span><b>${(lo => lo.length > 1 ? `#${lo[0]} a #${lo[lo.length - 1]}` : `#${lo[0]}`)(R.map(r => tPos(r)).sort((x, y) => x - y))}</b></div><hr>
    <div class="eyebrow">Faixa mais longa</div>
    <div class="k"><span style="color:var(--ink)">${esc(longest.title)}</span><b>${fmtDur(longest.sec)}</b></div>`;
}
/* card de álbuns com duas visões ("abas"): por quantidade de faixas (padrão) ou pelo tempo total somado (como era antes) */
const ALB_KEY = "catalogo-musical:albums-mode";
let albMode = (() => { try { const v = localStorage.getItem(ALB_KEY); return v === "duracao" ? "duracao" : v === "faixas" ? "faixas" : "cobertura"; } catch (e) { return "cobertura"; } })();
const GENRE_VIEW_KEY = 'dashbeat:genres-view';
let genreCardView = (() => { try { const v = localStorage.getItem(GENRE_VIEW_KEY); return v === 'all' ? 'all' : 'primary'; } catch(e) { return 'primary'; } })();
function renderAlbumCoverage(){
  if (albMode !== "cobertura") return;
  const el = $("#coverage"); if (!el) return;
  const byAlb = new Map();
  for (const t of rows(true, false)){
    if (t.album === NI || t.ty === "compilation") continue;
    const k = albtotKey(t.artist, t.album);
    if (!byAlb.has(k)) byAlb.set(k, {album: t.album, artist: splitArtistsRaw(t.artist)[0], n: 0, title: t.title, year: t.date ? t.date.slice(0, 4) : ''});
    byAlb.get(k).n++;
  }
  const withPct = [], singles = [];
  for (const [k, {album, artist, n, title, year}] of byAlb){
    if (n === 1){ singles.push({album, artist, title, year}); continue; }
    const data = ALBTOTS[k]; if (!data || !data.tt) continue;
    withPct.push({album, artist, n, tt: data.tt, pctVal: Math.min(1, n / data.tt), year});
  }
  withPct.sort((a, b) => b.pctVal - a.pctVal || b.n - a.n);
  const pending = [...byAlb.keys()].filter(k => byAlb.get(k).n > 1 && !(k in ALBTOTS)).length;
  if (!withPct.length && !singles.length){
    el.innerHTML = `<p class="cov-empty">${pending ? `Buscando ${pending} álbu${pending > 1 ? "ns" : "m"} na Apple Music…` : "Nenhum álbum com dados ainda."}</p>`;
    return;
  }
  // Quando poucos álbuns (≤3) ou apenas singles: mostrar lista detalhada em vez de barras
  const allAlbList = [...withPct.map(x => ({...x, isSingle: false})), ...singles.map(x => ({album: x.album, artist: x.artist, n: 1, tt: (ALBTOTS[albtotKey(x.artist, x.album)] || {}).tt || null, isSingle: true, title: x.title, year: x.year}))];
  document.getElementById('card-albums')?.classList.toggle('cov-has-few', allAlbList.length <= 3 || !withPct.length);
  if (allAlbList.length <= 3 || !withPct.length) {
    el.innerHTML = `<div class="cov-few">${allAlbList.map((x, i) => {
      const pctTxt = x.tt ? `${x.n} de ${x.tt} faixa${x.tt !== 1 ? 's' : ''}` : `${x.n} faixa${x.n !== 1 ? 's' : ''}`;
      const pctNum = x.tt ? Math.round(x.n / x.tt * 100) : null;
      return `<div class="cov-few-row" data-album="${esc(x.album)}" tabindex="0" role="button" aria-pressed="${state.albums.has(x.album)}">
        <div class="cov-few-img" data-covi="${i}"></div>
        <div class="cov-few-info">
          <span class="cov-few-nm">${esc(x.album)}</span>
          <span class="cov-few-art">${esc(x.artist)}${x.year ? ` · ${x.year}` : ''}</span>
          <div class="cov-few-cnt-row">
            <span class="cov-few-cnt">${pctTxt}${pctNum !== null ? ` · ${pctNum}%` : ''}</span>
            ${pctNum !== null ? `<div class="cov-few-bar"><div class="cov-few-fill" style="width:${pctNum}%"></div></div>` : ''}
          </div>
        </div>
      </div>`;
    }).join('')}</div>`;
    el.onclick = e => { const r = e.target.closest('.cov-few-row[data-album]'); if (!r) return; toggle('album', r.dataset.album); };
    el.onkeydown = e => { if(e.key!=='Enter'&&e.key!==' ') return; e.preventDefault(); const r=e.target.closest('.cov-few-row[data-album]'); if(!r) return; toggle('album',r.dataset.album); };
    allAlbList.forEach((x, i) => getCover(x.artist, x.album, url => {
      if (!url) return;
      const img = el.querySelector(`[data-covi="${i}"]`);
      if (img) img.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
    }));
    const covTools = document.querySelector("#card-albums > header > .card-tools");
    const sb = covTools && covTools.querySelector("#cov-singles-btn"); if (sb) sb.hidden = true;
    const hint = $("#alb-hint"); if (hint) hint.textContent = `${allAlbList.length} álbu${allAlbList.length !== 1 ? 'ns' : 'm'} no recorte`;
    return;
  }
  const bars = withPct.map((x, i) => {
    const pctNum = Math.round(x.pctVal * 100);
    const fillPct = Math.max(2, Math.round(x.pctVal * 100));
    const cl = x.pctVal >= 1 ? "cov-bar full" : x.pctVal >= .5 ? "cov-bar mid" : "cov-bar low";
    return `<div class="${cl}" data-album="${esc(x.album)}" tabindex="0" role="button" aria-pressed="${state.albums.has(x.album)}" style="cursor:pointer" title="${esc(x.album)} — ${esc(x.artist)}: ${x.n}/${x.tt} faixas (${pctNum}%)">
      <span class="cov-b-pct">${pctNum}%</span>
      <div class="cov-b-track" data-covi="${i}"><div class="cov-b-bg"></div><div class="cov-b-fill" style="height:${fillPct}%"></div></div>
      <span class="cov-b-nm" title="${esc(x.album)}">${esc(x.album)}</span>
      <span class="cov-b-cnt">${x.n}/${x.tt}</span>
    </div>`;
  }).join("");
  el.innerHTML = bars;
  el.onclick = e => { const bar = e.target.closest('.cov-bar[data-album]'); if (!bar) return; toggle('album', bar.dataset.album); };
  el.onkeydown = e => { if(e.key!=='Enter'&&e.key!==' ') return; e.preventDefault(); const bar=e.target.closest('.cov-bar[data-album]'); if(!bar) return; toggle('album',bar.dataset.album); };
  // botão de singles no card-tools do header (mesma linha que play/cancelar)
  const covTools = document.querySelector("#card-albums > header > .card-tools");
  if (covTools) {
    let sb = covTools.querySelector("#cov-singles-btn");
    if (singles.length) {
      if (!sb) {
        sb = document.createElement("button");
        sb.type = "button"; sb.id = "cov-singles-btn"; sb.className = "gbtn"; sb.style.order = "1";
        covTools.prepend(sb);
      }
      sb.textContent = `${singles.length} álbu${singles.length > 1 ? "ns" : "m"} com 1 faixa`;
      sb.hidden = false;
      sb.onclick = () => {
        const body = `<div class="cov-singles-modal">${singles.map((x, i) => `<div class="cov-single-row"><div class="cov-s-img" data-covi="${i}"></div><div class="cov-s-left"><span class="cov-s-nm">${esc(x.album)}</span><span class="cov-s-sep">·</span><span class="cov-s-track">${esc(x.title)}</span></div><span class="cov-s-art">${esc(x.artist)}</span></div>`).join("")}</div>`;
        const md = openModal({title: `Álbuns com 1 faixa (${singles.length})`, sub: "Estes álbuns aparecem com apenas uma faixa na playlist", body, size: "sm"});
        singles.forEach((x, i) => getCover(x.artist, x.album, url => {
          if (!url) return;
          const img = md.q(`[data-covi="${i}"]`);
          if (img) img.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
        }));
      };
    } else if (sb) {
      sb.hidden = true;
    }
  }
  const hint = $("#alb-hint"); if (hint) hint.textContent = `${withPct.length} álbu${withPct.length !== 1 ? "ns" : "m"} · do mais completo para o menos${singles.length ? ` · ${singles.length} com 1 faixa` : ""}`;
  withPct.forEach((x, i) => {
    getCover(x.artist, x.album, url => {
      if (!url) return;
      const t = el.querySelector(`[data-covi="${i}"]`);
      if (t) t.style.setProperty("--cov", `url("${url.replace(/"/g, '\\"')}")`);
    });
  });
  // animar barras ao entrar
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches){
    el.querySelectorAll(".cov-b-fill").forEach((fill, i) => {
      const finalH = fill.style.height; fill.style.height = "0";
      setTimeout(() => { fill.style.height = finalH; }, 60 + i * 20);
    });
  }
}
function renderAlbums(){
  const covEl = $("#cov-body-inner"), albEl = $("#albums");
  const isCov = albMode === "cobertura";
  if (covEl) covEl.style.display = isCov ? "flex" : "none";
  if (albEl) albEl.style.display = isCov ? "none" : "";
  if (isCov){
    if (albEl) albEl.style.display = "none";
    $("#alb-title").textContent = "Cobertura por álbum";
    $("#alb-mode").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === albMode)));
    renderAlbumCoverage(); return;
  }
  const g = groupBy(rows(true, false), "album"), byDur = albMode === "duracao";
  const items = [...g].map(([k, rs]) => ({k, value: byDur ? sum(rs, r => r.sec) : rs.length, n: rs.length, sec: sum(rs, r => r.sec)}))
    .sort((a, b) => b.value - a.value || (byDur ? b.n - a.n : b.sec - a.sec) || coll.compare(a.k, b.k));
  renderList($("#albums"), items, {kind: "album", selected: state.albums, tip: albumTip, scrollToSel: true,
    cover: (d, el) => {
      const rcov = el.querySelector(".row-cov"); if (!rcov) return;
      const tile = TILES.get(d.k);
      if (tile) {
        const covEl = tile.querySelector(".cov"); if (!covEl) return;
        if (covEl.style.backgroundImage) { rcov.style.backgroundImage = covEl.style.backgroundImage; return; }
        if (!el._covObs) {
          el._covObs = new MutationObserver(() => {
            if (covEl.style.backgroundImage) { rcov.style.backgroundImage = covEl.style.backgroundImage; el._covObs.disconnect(); el._covObs = null; }
          });
          el._covObs.observe(tile, {attributes: true, attributeFilter: ["class"]});
        }
        return;
      }
      // treemap está em modo artista — tile de álbum não existe: usar getCover
      const rs = g.get(d.k) || [], art = modeOf(rs, "artist").best; if (!art) return;
      const covKey = art + "|" + d.k; if (el.dataset.cov === covKey) return;
      el.dataset.cov = covKey;
      getCover(art, d.k, url => { if (el.dataset.cov !== covKey || !url) return; rcov.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
    },
    label: d => byDur ? `${fmtDur(d.sec)}<small>${d.n} faixa${d.n > 1 ? "s" : ""}</small>` : `${d.n}<small>${fmtDur(d.sec)}</small>`,
    heart: (album, e) => { const added = toggleAlbumFav(album); renderAlbums(); if (added && window.openAlbumTagPopover) window.openAlbumTagPopover(album, e, () => renderAlbums()); else if (!added && window.maybySuggestRemoveCategories) window.maybySuggestRemoveCategories({ label: album, getTags: () => albumTagsOf(album), removeAllTags: () => [...albumTagsOf(album)].forEach(t => removeTagFromAlbum(album, t)), onDone: () => renderAlbums() }); },
    isFav: album => isFavAlbum(album)});
  $("#alb-title").textContent = byDur ? "Duração por álbum" : "Músicas por álbum";
  const what = byDur ? "Tempo total somado das faixas" : "Quantidade de faixas de cada álbum";
  $("#alb-hint").textContent = `${what} · ` + (state.bands.size ? `${items.length} álbu${items.length !== 1 ? "ns" : "m"} no recorte` : `${items.length} álbuns`) + " · clique para filtrar";
  $("#alb-mode").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === albMode)));
}
$("#alb-mode").addEventListener("click", e => {
  const b = e.target.closest("button[data-m]"); if (!b || b.dataset.m === albMode) return;
  albMode = b.dataset.m; try { localStorage.setItem(ALB_KEY, albMode); } catch (err) {}
  cardRender("albums");
});
const _decSyncTitle = () => { const t = $("#dec-title"); if (t) t.textContent = decTab === "decades" ? "Artistas por década" : "Artistas por época"; };
$("#dec-mode").addEventListener("click", e => {
  const b = e.target.closest("button[data-m]"); if (!b || b.dataset.m === decTab) return;
  decTab = b.dataset.m; decDrillKey = null; decDrillBand = null; decDrillTab = null; decDrillAlbum = null;
  _decSyncTitle(); cardRender("decades");
});
function rankTip(b){
  const base = rows(false, true);
  const g = [...groupBy(base, "artist")].map(([k, rs]) => [k, rs.length]).sort((x, y) => y[1] - x[1] || coll.compare(x[0], y[0]));
  const i = g.findIndex(([k]) => k === b), n = g[i][1];
  const cum = sum(g.slice(0, i + 1), x => x[1]);
  const R = base.filter(r => hasBand(r, b));
  const by = modeOf(R, "year");
  const next = g[i - 1];
  return `<div class="eyebrow">Posição ${i + 1} de ${g.length}</div><div class="t">${esc(b)}</div>
    <div class="k"><span>Faixas</span><b>${n}</b></div>
    <div class="k"><span>Participação</span><b>${pct(n, base.length)}</b></div>
    <div class="k"><span>Top ${i + 1} somado</span><b>${pct(cum, base.length)}</b></div>
    <div class="k"><span>Ano mais forte</span><b>${by.best ?? NI} (${by.max})</b></div>
    <div class="k"><span>Primeira e última adição</span><b>#${Math.min(...R.map(r => tPos(r)))} · #${Math.max(...R.map(r => tPos(r)))}</b></div>
    ${next ? `<hr><div class="k"><span>Para alcançar ${esc(next[0])}</span><b>+${next[1] - n} faixa${next[1] - n === 1 ? "" : "s"}</b></div>` : `<hr><div class="k"><span>Liderança</span><b>${g[1] ? "+" + (n - g[1][1]) + " sobre o 2º" : "—"}</b></div>`}`;
}
function renderRank(){
  const base = rows(false, true);
  const byArt = groupBy(base, "artist");
  const items = [...byArt].map(([k, rs]) => ({k, value: rs.length})).sort((a, b) => b.value - a.value || coll.compare(a.k, b.k));
  renderList($("#rank"), items, {kind: "band", rank: true, selected: state.bands, tip: rankTip, scrollToSel: true,
    cover: (d, el) => {
      const rcov = el.querySelector(".row-cov"); if (!rcov) return;
      const tile = TILES.get(d.k); if (!tile) return;
      const covEl = tile.querySelector(".cov"); if (!covEl) return;
      if (covEl.style.backgroundImage) { rcov.style.backgroundImage = covEl.style.backgroundImage; return; }
      if (el._covObs) return;
      el._covObs = new MutationObserver(() => {
        if (covEl.style.backgroundImage) { rcov.style.backgroundImage = covEl.style.backgroundImage; el._covObs.disconnect(); el._covObs = null; }
      });
      el._covObs.observe(tile, {attributes: true, attributeFilter: ["class"]});
    },
    label: d => `${d.value}<small>${pct(d.value, base.length)}</small>`,
    heart: (band, e) => { const added = toggleBandFav(band); renderRank(); if (added && window.openBandTagPopover) window.openBandTagPopover(band, e, () => renderRank()); else if (!added && window.maybySuggestRemoveCategories) window.maybySuggestRemoveCategories({ label: band, getTags: () => bandTagsOf(band), removeAllTags: () => [...bandTagsOf(band)].forEach(t => removeTagFromBand(band, t)), onDone: () => renderRank() }); },
    isFav: band => isFavBand(band)});
}

/* ---------------- chart 5: genres · chart 6: track profile ---------------- */
const capFirst = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
function genreTip(g){
  const base = rows(true, true, false);
  const R = base.filter(t => getTrackGenreNames(t).includes(g));
  const withG = base.filter(t => getTrackGenres(t).length > 0).length;
  const W = R.reduce((s, t) => s + (getTrackGenres(t).find(([ng]) => ng === g)?.[1] ?? 0), 0);
  const Wstr = W < 0.5 ? '<1' : Math.round(W);
  const arts = [...groupBy(R, "artist")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1] || coll.compare(a[0], b[0]));
  return `<div class="eyebrow">Gênero</div><div class="t">${esc(capFirst(g))}</div>
    <div class="k"><span>Peso na playlist</span><b>${Wstr} · ${pct(W, withG)}</b></div>
    <div class="k"><span>Faixas com este gênero</span><b>${R.length}</b></div>
    <hr><div class="eyebrow">Artistas · faixas com este gênero</div>
    ${arts.slice(0, 5).map(([a, n]) => `<div class="k"><span>${esc(a)}</span><b>${n}</b></div>`).join("")}${arts.length > 5 ? `<div class="k"><span>+ ${arts.length - 5} artistas</span></div>` : ""}`;
}
function _setCardFilterNote(cardId, text){
  const card = document.getElementById(cardId); if (!card) return;
  let el = card.querySelector('.chart-filter-note');
  if (text && !el){ el = document.createElement('p'); el.className = 'chart-filter-note'; card.querySelector('.body').prepend(el); }
  if (el){ el.textContent = text; el.hidden = !text; }
}
function renderDecades(){
  _setCardFilterNote('card-decades', state.bands.size > 0 ? 'Considera a playlist inteira — ignora o filtro de banda.' : '');
  const allR = rows(false, true, true, true, false, true);
  const box = $("#decades"); if (!box) return;
  if (!allR.length){ box.innerHTML = '<p class="none">Sem dados</p>'; return; }
  if (allR.length < 3 && state.upTo != null){ box.innerHTML = '<p class="none">…</p>'; return; }
  const isDecades = decTab === 'decades';
  const nParts = (IS.journey && CHI && CHI.length) ? CHI.length : (NN < 50 ? 3 : NN < 200 ? 4 : NN < 500 ? 5 : 6);
  const byGroup = new Map();
  const grpTrackN = new Map();
  if (isDecades){
    for (const r of allR){
      if (!r.year || r.year === NI) continue;
      const dec = Math.floor(+r.year / 10) * 10;
      if (!byGroup.has(dec)) byGroup.set(dec, new Map());
      const m = byGroup.get(dec);
      for (const b of bandsOfRow(r)) m.set(b, (m.get(b) || 0) + 1);
      grpTrackN.set(dec, (grpTrackN.get(dec) || 0) + 1);
    }
  } else {
    const sorted = [...allR].sort((a, b) => tPos(a) - tPos(b));
    sorted.forEach(r => {
      const part = Math.min(nParts, Math.floor((tPos(r) - 1) * nParts / NN) + 1);
      if (!byGroup.has(part)) byGroup.set(part, new Map());
      const m = byGroup.get(part);
      for (const b of bandsOfRow(r)) m.set(b, (m.get(b) || 0) + 1);
      grpTrackN.set(part, (grpTrackN.get(part) || 0) + 1);
    });
  }
  const grpTotal = [...grpTrackN.values()].reduce((s, v) => s + v, 0);
  const groupKeys = isDecades
    ? [...byGroup.keys()].sort((a, b) => a - b)
    : Array.from({length: nParts}, (_, i) => i + 1);
  if (!groupKeys.length){ box.innerHTML = '<p class="none">Sem dados</p>'; return; }

  const sortedR = !isDecades ? allR.slice().sort((a, b) => tPos(a) - tPos(b)) : null;
  const blockYears = k => isDecades
    ? ALL_YEARS.filter(y => y !== NI && Math.floor(+y / 10) * 10 === k)
    : [...new Set(sortedR.filter(r => Math.min(nParts, Math.floor((tPos(r) - 1) * nParts / NN) + 1) === k).map(r => r.year).filter(y => y !== NI))];
  const blockLabel = k => isDecades
    ? (k < 1000 ? `${k}s` : `${String(k).slice(-2)}s`)
    : (CHI && CHI[k - 1] ? CHI[k - 1].name : `É${k}`);

  if (decDrillTab !== decTab) { decDrillKey = null; decDrillBand = null; decDrillTab = null; }
  if (decDrillKey !== null && !groupKeys.includes(decDrillKey)) { decDrillKey = null; decDrillBand = null; decDrillTab = null; }
  if (decDrillKey !== null && isDecades && !state.years.size) { decDrillKey = null; decDrillBand = null; }
  if (decDrillBand !== null && !state.bands.size) decDrillBand = null;
  if (decDrillAlbum !== null && !state.albums.size) decDrillAlbum = null;

  const activeDec = isDecades ? (() => {
    if (!state.years.size) return null;
    const decs = new Set([...state.years].filter(y => y !== NI).map(y => Math.floor(+y / 10) * 10));
    return decs.size === 1 ? [...decs][0] : null;
  })() : decDrillKey;
  const activeBand = state.bands.size === 1 ? [...state.bands][0] : null;

  const topByGroup = new Map(groupKeys.map(k => [k,
    [...(byGroup.get(k) || new Map()).entries()].filter(([nm]) => nm && nm !== NI).sort((a, b) => b[1] - a[1]).slice(0, 4)]));
  const DEC_MAX = 18, decStep = 19.5;
  const decSlots = Array.from({length: DEC_MAX}, (_, k) => +(k * decStep).toFixed(2));
  const allBands = [...new Set(groupKeys.flatMap(k => topByGroup.get(k).map(([nm]) => nm)))];
  const conflicts = new Map(allBands.map(b => [b, new Set()]));
  groupKeys.forEach((k, ki) => {
    const top = topByGroup.get(k);
    top.forEach(([a], r) => {
      top.forEach(([b], s) => { if (r !== s){ conflicts.get(a).add(b); conflicts.get(b).add(a); } });
      if (ki > 0){ const prev = topByGroup.get(groupKeys[ki - 1]); if (prev[r]){ const [pb] = prev[r]; conflicts.get(a).add(pb); conflicts.get(pb).add(a); } }
    });
  });
  const bandCount = new Map();
  groupKeys.forEach(k => topByGroup.get(k).forEach(([nm, cnt]) => bandCount.set(nm, (bandCount.get(nm) || 0) + cnt)));
  const bandSlot = new Map();
  [...allBands].sort((a, b) => (bandCount.get(b) || 0) - (bandCount.get(a) || 0)).forEach(band => {
    const conflictForbidden = new Set([...conflicts.get(band)].map(b => bandSlot.get(b)).filter(s => s != null));
    const allUsed = new Set(bandSlot.values());
    const strictForbidden = new Set([...conflictForbidden, ...allUsed]);
    let slot = 0; while (strictForbidden.has(slot) && slot < DEC_MAX) slot++;
    if (slot >= DEC_MAX) slot = DEC_MAX - 1;
    bandSlot.set(band, slot);
  });
  const bandOff = new Map(allBands.map(b => [b, decSlots[bandSlot.get(b) ?? 0]]));
  const modeEl = $("#dec-mode");
  if (modeEl) modeEl.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === decTab)));
  const nCols = groupKeys.length;
  const usePairs = nCols <= 6;
  // calcula colunas por linha p/ drill: maximiza preenchimento da última linha e cabe no max-height do card
  const drillCols = n => {
    if (n <= 1) return 1;
    if (n <= 4) return n;
    const availH = Math.max(200, window.innerHeight * 0.65 - 120); // 65vh - cabeçalhos/padding
    const boxW = box.clientWidth || 900;
    let best = 5, bestScore = -Infinity;
    for (let c = 3; c <= Math.min(12, n); c++) {
      const r = n % c;
      const lastFill = r === 0 ? c : r;
      if (lastFill < Math.max(2, Math.ceil(c / 3))) continue;
      const photoW = (boxW - (c - 1) * 10) / c;
      const rows = Math.ceil(n / c);
      const totalH = rows * (photoW + 44); // foto quadrada + nome + count + padding
      const overflowPenalty = Math.max(0, totalH - availH) / availH * 4;
      const score = lastFill / c - rows * 0.1 - overflowPenalty;
      if (score > bestScore) { bestScore = score; best = c; }
    }
    return best;
  };
  const drillItemW = c => `calc((100% - ${(c - 1) * 10}px) / ${c})`;

  box.onclick = e => {
    if (decDrillKey !== null) {
      const back = e.target.closest('.dec-back');
      const dArt = e.target.closest('.dec-drill-art[data-band]');
      const dAlb = e.target.closest('.dec-drill-alb[data-album]');
      const hrt = e.target.closest('.dec-tl-hrt[data-n]');
      const albSortBtn = e.target.closest('[data-alb-sort]');
      if (albSortBtn) {
        const s = albSortBtn.dataset.albSort;
        decAlbSort = s === 'year' ? (decAlbSort === 'year-asc' ? 'year-desc' : 'year-asc') : s;
        const yearBtn = box.querySelector('[data-alb-sort="year"]');
        if (yearBtn) { yearBtn.classList.toggle('on', decAlbSort.startsWith('year')); yearBtn.classList.toggle('sort-year-desc', decAlbSort === 'year-desc'); }
        setTimeout(() => render(), 300);
        return;
      }
      if (back) {
        if (back.dataset.to === 'albums') { decDrillAlbum = null; state.albums.clear(); }
        else if (back.dataset.to === 'bands') { decDrillBand = null; decDrillAlbum = null; state.bands.clear(); state.albums.clear(); }
        else { decDrillKey = null; decDrillBand = null; decDrillTab = null; decDrillAlbum = null; state.years.clear(); state.bands.clear(); state.albums.clear(); }
        render(); return;
      }
      if (hrt) { const t = BY_PLAYLIST.find(x => x.n === +hrt.dataset.n); if (t) { toggleTrackFav(t); render(); } return; }
      if (dArt) { decDrillBand = dArt.dataset.band; decAlbSort = decTab === 'parts' ? 'count' : 'year-asc'; state.bands.clear(); state.bands.add(decDrillBand); render(); return; }
      if (dAlb) { decDrillAlbum = dAlb.dataset.album; state.albums.clear(); state.albums.add(decDrillAlbum); render(); return; }
      return;
    }
    const lbl = e.target.closest('.dec-label[data-dec]');
    const art = e.target.closest('.dec-art[data-band][data-dec]');
    if (!lbl && !art) return;
    if (lbl) {
      const k = +lbl.dataset.dec;
      const alreadyOn = decDrillKey === k && !decDrillBand;
      state.years.clear(); state.bands.clear(); decDrillKey = null; decDrillBand = null; decDrillTab = null;
      if (!alreadyOn) { blockYears(k).forEach(y => state.years.add(y)); decDrillKey = k; decDrillTab = decTab; }
    } else {
      const k = +art.dataset.dec, nm = art.dataset.band;
      const alreadyOn = decDrillKey === k && decDrillBand === nm;
      state.years.clear(); state.bands.clear(); decDrillKey = null; decDrillBand = null; decDrillTab = null;
      if (!alreadyOn) { blockYears(k).forEach(y => state.years.add(y)); state.bands.add(nm); decDrillKey = k; decDrillBand = nm; decDrillTab = decTab; }
    }
    render();
  };

  if (decDrillKey !== null) {
    const k = decDrillKey;
    const kLabel = blockLabel(k);
    const blockMap = byGroup.get(k) || new Map();
    const blockTotal = [...blockMap.values()].reduce((s, v) => s + v, 0) || 1;
    const drillAvailH = Math.max(150, window.innerHeight * 0.65 - 130);
    const boxW = box.clientWidth || 900;
    // número de colunas: começa no ideal do drillCols e aumenta até tudo caber em drillAvailH
    const fitCols = n => {
      let c = drillCols(n);
      while (true) {
        const photoW = (boxW - (c - 1) * 10) / c;
        if (Math.ceil(n / c) * (photoW + 44 + 10) <= drillAvailH) break;
        if (photoW < 55) break;
        c++;
      }
      return c;
    };
    if (decDrillBand !== null) {
      const nm = decDrillBand;
      const blockTracks = isDecades
        ? allR.filter(r => Math.floor(+r.year / 10) * 10 === k && hasBand(r, nm))
        : sortedR.filter(r => Math.min(nParts, Math.floor((tPos(r) - 1) * nParts / NN) + 1) === k && hasBand(r, nm));
      const albumCounts = new Map();
      for (const r of blockTracks) if (r.album && r.album !== NI && r.ty !== "single" && r.ty !== "compilation" && !/\s*-\s*(single|ep)$/i.test(r.album)) albumCounts.set(r.album, (albumCounts.get(r.album) || 0) + 1);
      const albYearMap = new Map();
      for (const r of blockTracks) if (r.album && !albYearMap.has(r.album) && r.year && r.year !== NI) albYearMap.set(r.album, +r.year);
      const albums = [...albumCounts.entries()].sort((a, b) => {
        if (decAlbSort === 'year-asc') return (albYearMap.get(a[0]) || 0) - (albYearMap.get(b[0]) || 0);
        if (decAlbSort === 'year-desc') return (albYearMap.get(b[0]) || 0) - (albYearMap.get(a[0]) || 0);
        return b[1] - a[1]; // count desc (padrão)
      });
      // pula direto pro interior se só tem um álbum
      if (decDrillAlbum === null && albums.length === 1) {
        decDrillAlbum = albums[0][0]; state.albums.clear(); state.albums.add(decDrillAlbum);
      }
      if (decDrillAlbum !== null) {
        const albName = decDrillAlbum;
        const singleAlbum = albums.length <= 1;
        const allTracks = blockTracks.filter(r => r.album === albName).sort((a, b) => tPos(a) - tPos(b));
        const tCols = 4, tW = drillItemW(tCols);
        const tRowH = 44 + 10;
        const tMaxRows = Math.max(1, Math.floor(drillAvailH / tRowH));
        const tMax = tCols * tMaxRows;
        const visTracks = allTracks.slice(0, tMax), extraT = allTracks.length - visTracks.length;
        const mkTlRow = t => { const fav = isFavTrack(t); return `<div class="dec-tl-row" style="flex:0 0 ${tW};width:${tW}"><div class="dec-tl-cov"></div><div class="dec-tl-info"><span class="dec-tl-nm">${esc(t.title)}</span></div><span class="dec-tl-dur">${fmtDur(t.sec)}</span><button class="hrt-btn dec-tl-hrt${fav ? ' on' : ''}" data-n="${t.n}" aria-pressed="${fav}" aria-label="Favoritar ${esc(t.title)}">${fav ? '♥' : '♡'}</button></div>`; };
        const albTotData = ALBTOTS[albtotKey(nm, albName)];
        const albTt = albTotData && albTotData.tt > 0 ? albTotData.tt : null;
        const albPct = albTt ? Math.round(allTracks.length / albTt * 100) : null;
        const albSub = albTt ? `${allTracks.length}/${albTt} · ${albPct}% salvas` : `${allTracks.length} música${allTracks.length !== 1 ? 's' : ''}`;
        const backTo = singleAlbum ? 'bands' : 'albums', backLbl = singleAlbum ? '← Artistas' : '← Álbuns';
        const heroH = 100;
        const tMaxRowsAdj = Math.max(1, Math.floor((drillAvailH - heroH) / tRowH));
        const visTracks2 = allTracks.slice(0, tCols * tMaxRowsAdj), extraT2 = allTracks.length - visTracks2.length;
        box.innerHTML = `<div class="dec-drill"><div class="dec-drill-hd dec-drill-hd-alb"><div class="dec-alb-hero-cov"></div><div class="dec-alb-hero-info"><button class="dec-back" data-to="${backTo}" type="button">${backLbl}</button><span class="dec-drill-title">${esc(albName)}</span><span class="dec-drill-sub">${esc(nm)} · ${albSub}</span></div></div><div class="dec-tl">${visTracks2.map(t => mkTlRow(t)).join('')}</div>${extraT2 > 0 ? `<p class="dec-drill-more">+${extraT2} faixa${extraT2 > 1 ? 's' : ''}</p>` : ''}</div>`;
        const applyBg = (sel, url) => { if (!url) return; const bg = `url("${url.replace(/"/g, '\\"')}")`; box.querySelectorAll(sel).forEach(el => { el.style.backgroundImage = bg; }); };
        if (IS.artMap && allTracks.length) getCover(nm, albName, url => { applyBg('.dec-tl-cov', url); applyBg('.dec-alb-hero-cov', url); });
        return;
      }
      let aC = drillCols(albums.length || 1);
      while (true) {
        const photoW = (boxW - (aC - 1) * 10) / aC;
        if (Math.ceil((albums.length || 1) / aC) * (photoW + 44 + 10) <= drillAvailH) break;
        if (photoW < 55) break;
        aC++;
      }
      const aW = `calc((100% - ${(aC - 1) * 10}px) / ${aC})`;
      const totalSaved = blockTracks.length;
      const hdSub = `${albums.length} álbu${albums.length !== 1 ? 'ns' : 'm'} · ${totalSaved} música${totalSaved !== 1 ? 's' : ''}`;
      box.innerHTML = `<div class="dec-drill"><div class="dec-drill-hd"><button class="dec-back" data-to="bands" type="button">← Artistas</button><span class="dec-drill-title">${esc(nm)} · ${esc(kLabel)}</span><span class="dec-drill-sub">${hdSub}</span><div class="sort-seg" style="margin-left:auto"><button class="sort-seg-btn${decAlbSort==='count'?' on':''}" data-alb-sort="count" title="Ordenar por faixas salvas">Faixas</button><button class="sort-seg-btn${decAlbSort.startsWith('year')?' on':''}" data-alb-sort="year" title="Ordenar por ano">Ano <span class="sort-arr">↑</span></button></div></div><div class="dec-drill-list" style="justify-content:flex-start">${albums.map(([alb, cnt]) => { const aYear = albYearMap.get(alb); const totD = ALBTOTS[albtotKey(nm, alb)]; const tot = totD && totD.tt > 0 ? totD.tt : null; const cntLbl = tot ? `${cnt} de ${tot}` : `${cnt}`; return `<button class="dec-drill-alb${state.albums.has(alb) ? ' dec-on' : ''}" type="button" data-album="${esc(alb)}" title="${esc(alb)}" style="flex:0 0 ${aW};width:${aW}"><div class="dec-art-cov"></div><span>${esc(alb)}</span><em>${cntLbl}${aYear ? ' · ' + aYear : ''}</em></button>`; }).join('')}</div></div>`;
      if (decAlbSort === 'year-desc') requestAnimationFrame(() => { const b = box.querySelector('[data-alb-sort="year"]'); if (b) b.classList.add('sort-year-desc'); });
      if (IS.artMap) albums.forEach(([alb], i) => {
        const el = box.querySelectorAll('.dec-drill-alb .dec-art-cov')[i];
        if (!el) return;
        getCover(nm, alb, url => { if (url && el) el.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
      });
    } else {
      const allBlockBands = [...blockMap.entries()].filter(([nm]) => nm && nm !== NI).sort((a, b) => b[1] - a[1]);
      const bC = fitCols(allBlockBands.length), bW = drillItemW(bC);
      box.innerHTML = `<div class="dec-drill"><div class="dec-drill-hd"><button class="dec-back" type="button">← Voltar</button><span class="dec-drill-title">Artistas · ${esc(kLabel)}</span></div><div class="dec-drill-list">${allBlockBands.map(([nm, cnt], i) => { const off = bandOff.get(nm) ?? decSlots[i % DEC_MAX]; return `<button class="dec-art dec-drill-art" type="button" title="${esc(nm)}" data-band="${esc(nm)}" data-dec="${k}" style="flex:0 0 ${bW};width:${bW}"><span>${esc(nm)}</span><div class="dec-art-cov" data-nm="${esc(nm)}" data-grp="${k}" style="background-color:hsl(calc(var(--h) + ${off}),62%,38%)"></div><em>${cnt} · ${Math.round(cnt/blockTotal*100)}%</em></button>`; }).join('')}</div></div>`;
      if (IS.artMap) box.querySelectorAll('.dec-art-cov[data-nm][data-grp]').forEach(el => {
        const nm = el.dataset.nm, gk = +el.dataset.grp;
        const groupTracks = isDecades
          ? allR.filter(r => Math.floor(+r.year / 10) * 10 === gk && hasBand(r, nm))
          : sortedR.filter((r, i) => Math.floor(i * nParts / sortedR.length) + 1 === gk && hasBand(r, nm));
        const topAlb = topAlbumOf(groupTracks);
        if (!topAlb) return;
        getCover(nm, topAlb, url => { if (url && el) el.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
      });
    }
    return;
  }

  const nRanks = Math.max(...groupKeys.map(k => (topByGroup.get(k) || []).length));
  const nRows = usePairs ? Math.ceil(nRanks / 2) : nRanks;
  const mkArt = (nm, cnt, pct, off, k, isOn) => {
    const isChipOn = isOn && activeBand === nm;
    return `<button class="dec-art${isChipOn ? ' dec-on' : ''}" type="button" title="${esc(nm)}" data-band="${esc(nm)}" data-dec="${k}"><span data-nm="${esc(nm)}">${esc(nm)}</span><div class="dec-art-cov" data-nm="${esc(nm)}" data-grp="${k}" style="background-color:hsl(calc(var(--h) + ${off}),62%,38%)"></div><em>${cnt} · ${pct}%</em></button>`;
  };
  const decCols = groupKeys.map(k => {
    const isOn = activeDec === k;
    const chapName = !isDecades && CHI && CHI[k - 1] ? CHI[k - 1].name : null;
    const cnt = grpTrackN.get(k) || 0;
    const pct = grpTotal > 0 ? Math.round(cnt / grpTotal * 100) : 0;
    const stat = isDecades && cnt > 0 ? `<span class="dec-lbl-stat">${cnt} · ${pct}%</span>` : '';
    const lbl = `<button class="dec-label${isOn ? ' dec-on' : ''}" type="button" data-dec="${k}"${chapName ? ` title="${esc(chapName)}"` : ''}>${blockLabel(k)}${stat}</button>`;
    const total = [...(byGroup.get(k) || new Map()).values()].reduce((s, v) => s + v, 0);
    const colItems = [];
    for (let ri = 0; ri < nRows; ri++) {
      const idx1 = usePairs ? ri * 2 : ri;
      const idx2 = usePairs ? ri * 2 + 1 : -1;
      if (!usePairs) {
        const entry = (topByGroup.get(k) || [])[idx1];
        if (!entry) { colItems.push(`<div></div>`); continue; }
        const [nm, cnt] = entry;
        colItems.push(mkArt(nm, cnt, Math.round(cnt/total*100), bandOff.get(nm)??0, k, isOn));
      } else {
        const e1 = (topByGroup.get(k) || [])[idx1];
        const e2 = (topByGroup.get(k) || [])[idx2];
        const a1 = e1 ? mkArt(e1[0], e1[1], Math.round(e1[1]/total*100), bandOff.get(e1[0])??0, k, isOn) : '';
        const a2 = e2 ? mkArt(e2[0], e2[1], Math.round(e2[1]/total*100), bandOff.get(e2[0])??0, k, isOn) : '';
        colItems.push(`<div class="dec-pair">${a1}${a2}</div>`);
      }
    }
    return `<div class="dec-col">${lbl}${colItems.join('')}</div>`;
  }).join('');
  box.innerHTML = `<div class="dec-matrix${usePairs ? ' dec-matrix-pairs' : ''}">${decCols}</div>`;
  if (IS.artMap) box.querySelectorAll('.dec-art-cov[data-nm][data-grp]').forEach(el => {
    const nm = el.dataset.nm, k = +el.dataset.grp;
    const groupTracks = isDecades
      ? allR.filter(r => Math.floor(+r.year / 10) * 10 === k && hasBand(r, nm))
      : sortedR.filter(r => Math.min(nParts, Math.floor((tPos(r) - 1) * nParts / NN) + 1) === k && hasBand(r, nm));
    const topAlb = topAlbumOf(groupTracks);
    if (!topAlb) return;
    getCover(nm, topAlb, url => { if (url && el) el.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
  });
}
function renderGenres(){
  const base = rows(true, true, false), el = $("#genres");
  document.querySelectorAll("#genres-view button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.m === genreCardView)));
  const missing = base.filter(t => !t.gai_pct?.length).length;
  const withG = base.filter(t => getTrackGenreKeys(t, genreCardView).length > 0).length;
  // contagens de fonte de gênero para o card
  const bancoCount    = base.filter(t => t.gai && t.gaiFromBank === true).length;
  const iaCount       = base.filter(t => t.gai && t.gaiFromBank === false).length;
  const unknownOrigin = base.filter(t => t.gai && t.gaiFromBank == null).length;
  let _genreStatusSuffix = '';
  if (window._bancoStatus === 'offline' && bancoCount + iaCount + unknownOrigin === 0) {
    _genreStatusSuffix = ' · banco indisponível agora';
  } else if (bancoCount + iaCount + unknownOrigin > 0) {
    const faltamTxt = missing ? `${nf(missing)} sem gênero` : 'completo';
    if (bancoCount + iaCount === 0) {
      _genreStatusSuffix = ` · ${nf(unknownOrigin)} com gênero detalhado · ${faltamTxt}`;
    } else {
      const unknownPart = unknownOrigin > 0 ? ` · ${nf(unknownOrigin)} sem origem` : '';
      _genreStatusSuffix = ` · ${bancoCount} do banco · ${iaCount} da IA${unknownPart} · ${faltamTxt}`;
    }
  }
  /* status da fila de IA */
  if (typeof window.geminiQueueStatus === 'function'){
    const qs = window.geminiQueueStatus();
    if (qs){
      if      (qs.state === 'running') _genreStatusSuffix += ` · Classificando ${qs.done} de ${qs.all}`;
      else if (qs.state === 'lite')    _genreStatusSuffix += ` · Modelo fraco ativo`;
      else if (qs.state === 'daily')   _genreStatusSuffix += ` · Sem cota · volta às ${qs.resetAt}`;
      else if (qs.state === 'paused')  _genreStatusSuffix += ` · Pausado (${qs.done}/${qs.all})`;
      else if (qs.state === 'done')    _genreStatusSuffix += ` · Completo`;
      else if (qs.state === 'blocked') _genreStatusSuffix += ` · IA bloqueada`;
    }
  }
  // Buckets por contagem de músicas: cada faixa conta 1 por gênero ao qual pertence
  const buckets = new Map(); // bucket → { trackNs: Set, weight: float, subs: Map<genre, { trackNs: Set, weight: float }> }
  const orphans = new Map(); // genre → { trackNs: Set, weight: float }
  for (const t of base){
    for (const g of getTrackGenreKeys(t, genreCardView)){
      const root = genreToRoot(g);
      if (root){
        if (!buckets.has(root)) buckets.set(root, { trackNs: new Set(), weight: 0, subs: new Map() });
        const b = buckets.get(root);
        if (!b.trackNs.has(t.n)){ b.trackNs.add(t.n); b.weight += 1; }
        if (!b.subs.has(g)) b.subs.set(g, { trackNs: new Set(), weight: 0 });
        const s = b.subs.get(g);
        if (!s.trackNs.has(t.n)){ s.trackNs.add(t.n); s.weight += 1; }
      } else {
        if (!orphans.has(g)) orphans.set(g, { trackNs: new Set(), weight: 0 });
        const o = orphans.get(g);
        if (!o.trackNs.has(t.n)){ o.trackNs.add(t.n); o.weight += 1; }
      }
    }
  }
  const BUCKET_FALLBACK = {punk: "rock", blues: "rock", folk: "country", classical: null};
  const MIN_BUCKET = Math.max(3, Math.ceil(withG * 0.01));
  for (const [root, data] of [...buckets]){
    if (data.weight >= MIN_BUCKET) continue;
    const fb = Object.prototype.hasOwnProperty.call(BUCKET_FALLBACK, root) ? BUCKET_FALLBACK[root] : null;
    const target = fb && buckets.has(fb) && buckets.get(fb).weight >= MIN_BUCKET ? buckets.get(fb) : null;
    if (target){
      for (const n of data.trackNs) target.trackNs.add(n); target.weight += data.weight;
      for (const [g, sd] of data.subs){
        if (!target.subs.has(g)) target.subs.set(g, { trackNs: new Set(), weight: 0 });
        const ts = target.subs.get(g); for (const n of sd.trackNs) ts.trackNs.add(n); ts.weight += sd.weight;
      }
    } else {
      for (const [g, sd] of data.subs){
        if (!orphans.has(g)) orphans.set(g, { trackNs: new Set(), weight: 0 });
        const to = orphans.get(g); for (const n of sd.trackNs) to.trackNs.add(n); to.weight += sd.weight;
      }
    }
    buckets.delete(root);
  }
  const upd = missing ? ` · <button type="button" class="lnk" data-upd style="padding:0">buscar gênero de ${faixas(missing)}</button>` : "";
  // faixas que só têm gênero genérico (igual ao bucket-raiz, ex.: "metal", "rock")
  const genericOnly = base.filter(t => {
    const gs = getTrackGenres(t);
    if (!gs.length) return false;
    return gs.every(([g]) => { const r = genreToRoot(g); return r && g.trim().toLowerCase() === r; });
  }).length;
  if (!buckets.size && !orphans.size){
    const _hasData = !!(readStore());
    el.innerHTML = `<div class="empty-in"><p>${!_hasData ? "Os gêneros aparecem aqui assim que forem encontrados." : missing ? "Nenhuma música tem gênero ainda." : "O Spotify não informa gênero para os artistas dessa seleção."}</p>${missing && _hasData ? `<button class="pbtn" type="button" data-upd>buscar gênero de ${faixas(missing)}</button><p class="muted">Gasta 1 busca no Spotify por artista, não por música.</p>` : ""}</div>`;
    $("#gen-hint").innerHTML = _genreStatusSuffix.replace(/^ · /, ''); return;
  }
  const hasSel = state.genres.size > 0;
  const sortedBuckets = [...buckets]
    .map(([k, v]) => {
      const tGroups = new Map();
      for (const [g, sd] of v.subs){
        const tKey = [...sd.trackNs].sort((a,b) => a-b).join(",");
        if (!tGroups.has(tKey)) tGroups.set(tKey, []);
        tGroups.get(tKey).push({k: g, value: sd.weight, trackNs: sd.trackNs});
      }
      const subs = [...tGroups.values()].map(group => {
        if (group.length === 1) return group[0];
        const names = group.map(s => s.k).sort((a,b) => a.length - b.length);
        const combined = names.map(capFirst).join(" / ");
        return { k: group[0].k, value: group.reduce((s,x) => s+x.value,0), trackNs: group[0].trackNs,
          label: combined.length <= 36 ? combined : capFirst(names[0]) };
      }).sort((a,b) => b.value - a.value || coll.compare(a.k, b.k));
      return [k, { count: v.weight, trackNs: v.trackNs, subs }];
    })
    .sort((a,b) => b[1].count - a[1].count);
  const orphanGroups = new Map();
  for (const [g, od] of orphans){
    const tKey = [...od.trackNs].sort((a,b) => a-b).join(",");
    if (!orphanGroups.has(tKey)) orphanGroups.set(tKey, []);
    orphanGroups.get(tKey).push({k: g, value: od.weight, trackNs: od.trackNs});
  }
  const sortedOrphans = [...orphanGroups.values()].map(group => {
    if (group.length === 1) return group[0];
    const names = group.map(s => s.k).sort((a,b) => a.length - b.length);
    const combined = names.map(capFirst).join(" / ");
    return { k: group[0].k, value: group.reduce((s,x) => s+x.value,0), label: combined.length <= 36 ? combined : capFirst(names[0]) };
  }).sort((a,b) => b.value - a.value || coll.compare(a.k, b.k));
  const maxCount = Math.max(...sortedBuckets.map(([,d]) => d.count), ...sortedOrphans.map(o => o.value), 1);
  const totalBuckets = sortedBuckets.length + (sortedOrphans.length ? 1 : 0);
  const totalGenres = [...buckets.values()].reduce((n,b) => n + b.subs.size, 0) + orphans.size;
  const gMaxRange = Math.min((totalBuckets - 1) * 20, 150);
  const gStep = totalBuckets > 1 ? gMaxRange / (totalBuckets - 1) : 0;
  const gHue = i => Math.round(-i * gStep);
  const gFlBg = (w) => `width:${w.toFixed(1)}%;background:var(--accent-fill)`;
  let html = "";

  // modo foco: um único bucket aberto ocupa todo o espaço
  const focusKey = expandedGenreBucket;
  if (focusKey !== null){
    let focusCount = 0, focusSubs = [], focusRk = "", focusLabel = "";
    if (focusKey === "__outros__"){
      focusCount = sortedOrphans.reduce((n,o) => n + o.value, 0);
      focusSubs = sortedOrphans;
      focusRk = String(sortedBuckets.length + 1).padStart(2, "0");
      focusLabel = `Outros (${sortedOrphans.length})`;
    } else {
      const idx = sortedBuckets.findIndex(([k]) => k === focusKey);
      if (idx >= 0){
        const [, fd] = sortedBuckets[idx];
        focusCount = fd.count;
        focusSubs = fd.subs.filter(s => s.k.toLowerCase() !== focusKey);
        focusRk = String(idx + 1).padStart(2, "0");
        focusLabel = capFirst(focusKey);
      } else {
        // bucket sumiu após filtro: sai do foco
        expandedGenreBucket = null;
      }
    }
    if (expandedGenreBucket !== null){
      el.classList.add("genres-focus");
      el.classList.toggle("genres-multicol", focusSubs.length > 6);
      const focusIdx = focusKey === "__outros__" ? sortedBuckets.length : Math.max(0, sortedBuckets.findIndex(([k]) => k === focusKey));
      const focusHue = gHue(focusIdx);
      const subHue = focusHue - Math.max(20, Math.round(gStep * 1.2));
      const bucketSel = focusSubs.some(s => state.genres.has(s.k));
      html += `<div class="row genre-bucket${bucketSel ? " sel" : ""}" data-bucket="${esc(focusKey)}">
        <span class="rk">${focusRk}</span><span class="bucket-tog">▾</span>
        <span class="nm">${focusLabel}</span>
        <span class="vl">${focusCount < 0.5 ? '<1' : Math.round(focusCount)}<small>${pct(focusCount, withG)}</small></span>
        <div class="tr"><div class="fl" style="${gFlBg((focusCount/maxCount)*100, focusHue)}"></div></div></div>`;
      const subMax = focusSubs[0]?.value || 1;
      html += `<div class="genre-subs-grid">`;
      focusSubs.forEach(s => {
        const sel = state.genres.has(s.k);
        html += `<div class="row genre-sub${sel ? " sel" : ""}${hasSel && !sel ? " dim" : ""}" data-genre="${esc(s.k)}">
          <span class="nm">${esc(s.label || capFirst(s.k))}</span>
          <span class="vl">${s.value < 0.5 ? '<1' : Math.round(s.value)}<small>${pct(s.value, withG)}</small></span>
          <button class="hrt-btn${isFavGenre(s.k) ? " on" : ""}" type="button" data-fav-genre="${esc(s.k)}" aria-label="Favoritar ${esc(s.label || capFirst(s.k))}">${isFavGenre(s.k) ? "♥" : "♡"}</button>
          <div class="tr"><div class="fl" style="${gFlBg((s.value/subMax)*100, subHue)}"></div></div></div>`;
      });
      html += `</div>`;
      el.innerHTML = html;
      el.querySelectorAll(".genre-sub[data-genre]").forEach(r => bindTip(r, () => genreTip(r.dataset.genre)));
      $("#gen-hint").innerHTML = `${totalBuckets} categorias · ${totalGenres} gêneros · clique na categoria para fechar${upd}${_genreStatusSuffix}`;
      if (genericOnly > 0 && missing > 0) { const _h = $("#gen-hint"); if (_h) { const _p = document.createElement('p'); _p.className = 'genres-generic-note'; _p.innerHTML = `${genericOnly} ${genericOnly===1?'faixa tem':'faixas têm'} só gênero genérico — <button type="button" class="lnk" data-upd style="padding:0">refinar com IA</button>`; _h.appendChild(_p); } }
      return;
    }
  }

  // modo lista: todos os buckets, 1 coluna sempre
  el.classList.remove("genres-focus", "genres-multicol");

  // ≤4 categorias (incluindo Outros): achata direto em subgêneros
  if (totalBuckets <= 4){
    const flatSubs = [];
    sortedBuckets.forEach(([root, data], bi) => {
      const visibleSubs = data.subs.filter(s => s.k.toLowerCase() !== root);
      if (visibleSubs.length >= 2){
        visibleSubs.forEach(s => flatSubs.push({...s, hue: gHue(bi)}));
      } else {
        const s = visibleSubs[0];
        flatSubs.push({ k: s ? s.k : root, label: s ? (s.label || capFirst(s.k)) : capFirst(root), value: data.count, hue: gHue(bi) });
      }
    });
    sortedOrphans.forEach(o => flatSubs.push({...o, hue: gHue(sortedBuckets.length)}));
    flatSubs.sort((a, b) => b.value - a.value);
    flatSubs.forEach((s, i) => {
      const rk = String(i + 1).padStart(2, "0");
      const sel = state.genres.has(s.k);
      const gLabel = s.label || capFirst(s.k);
      html += `<div class="genre-group"><div class="row genre-bucket${sel ? " sel" : ""}${hasSel && !sel ? " dim" : ""}" data-genre="${esc(s.k)}">
        <span class="rk">${rk}</span><span class="bucket-tog"></span>
        <span class="nm">${esc(gLabel)}</span>
        <span class="vl">${s.value < 0.5 ? '<1' : Math.round(s.value)}<small>${pct(s.value, withG)}</small></span>
        <button class="hrt-btn${isFavGenre(s.k) ? " on" : ""}" type="button" data-fav-genre="${esc(s.k)}" aria-label="Favoritar ${esc(gLabel)}">${isFavGenre(s.k) ? "♥" : "♡"}</button>
        <div class="tr"><div class="fl" style="${gFlBg((s.value/maxCount)*100, s.hue)}"></div></div></div></div>`;
    });
    // "Também aparece como": quando filtro de banda/álbum ativo e poucas categorias, mostrar gêneros brutos
    const bandAlbFilter = state.bands.size + state.albums.size > 0;
    if (bandAlbFilter) {
      const rawCounts = new Map();
      for (const t of base) {
        const seen = new Set();
        for (const [g] of getTrackGenres(t)){ if (!seen.has(g)){ seen.add(g); rawCounts.set(g, (rawCounts.get(g) || 0) + 1); } }
      }
      const _norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").trim();
      const knownKeysNorm = new Set([...flatSubs.map(s => _norm(s.k)), ...sortedBuckets.map(([k]) => _norm(k))]);
      const extra = [...rawCounts.entries()].filter(([g]) => !knownKeysNorm.has(_norm(g)) && rawCounts.get(g) > 0).sort((a, b) => b[1] - a[1]);
      if (extra.length) {
        const extraMax = extra.reduce((m,[,n])=>Math.max(m,n), 1);
        html += `<div class="genres-also"><p class="genres-also-hdr">Também aparece como</p>`;
        extra.forEach(([g, n]) => { const w=Math.round(n/extraMax*100); html += `<div class="genres-also-row" data-genre="${esc(g)}"><span class="nm">${esc(capFirst(g))}</span><span class="vl">${n}</span><div class="tr"><div class="fl" style="${gFlBg(w)}"></div></div></div>`; });
        html += `<p class="genres-also-note">Uma faixa pode ter vários gêneros.</p></div>`;
      }
      // "Outras bandas com esse estilo": quando focusKey (bucket expandido) ou band filter ativo
      const _bandRoot = (focusKey && focusKey !== '__outros__') ? focusKey
        : (state.bands.size > 0 && flatSubs.length > 0 ? (genreToRoot(flatSubs[0].k) || flatSubs[0].k.toLowerCase()) : null);
      if (_bandRoot) {
        const isGenericRoot = GENRE_ROOT_RULES.some(([r]) => r === _bandRoot);
        const _allWithG = rows(false, false, false);
        const _otherBandCnt = new Map();
        for (const _t of _allWithG) {
          if (_t.bands.some(b => state.bands.has(b))) continue;
          if (!getTrackGenres(_t).some(([g]) => genreToRoot(g) === _bandRoot)) continue;
          const _b = _t.bands[0]; if (_b) _otherBandCnt.set(_b, (_otherBandCnt.get(_b)||0)+1);
        }
        const _topBands = [..._otherBandCnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5);
        if (_topBands.length) {
          html += `<div class="genres-also genres-other-bands"><p class="genres-also-hdr">Outras bandas com esse estilo</p>`;
          _topBands.forEach(([b,n]) => { html += `<div class="genres-other-row" data-band="${esc(b)}"><span class="nm">${esc(capFirst(b))}</span><span class="vl">${n}</span></div>`; });
          if (isGenericRoot) html += `<p class="genres-also-note">Gênero amplo ("${capFirst(_bandRoot)}") — pode incluir estilos diferentes.</p>`;
          html += `</div>`;
        }
      }
    }
    el.innerHTML = html;
    el.querySelectorAll(".row[data-genre]").forEach(r => bindTip(r, () => genreTip(r.dataset.genre)));
    el.querySelectorAll(".genres-also-row[data-genre]").forEach(r => r.addEventListener("click", () => toggle("genre", r.dataset.genre)));
    el.querySelectorAll(".genres-other-row[data-band]").forEach(r => r.addEventListener("click", () => toggle("band", r.dataset.band)));
    $("#gen-hint").innerHTML = `${flatSubs.length} subgênero${flatSubs.length !== 1 ? 's' : ''}${upd}${_genreStatusSuffix}`;
    if (genericOnly > 0 && missing > 0) { const _h = $("#gen-hint"); if (_h) { const _p = document.createElement('p'); _p.className = 'genres-generic-note'; _p.innerHTML = `${genericOnly} ${genericOnly===1?'faixa tem':'faixas têm'} só gênero genérico — <button type="button" class="lnk" data-upd style="padding:0">refinar com IA</button>`; _h.appendChild(_p); } }
    return;
  }

  sortedBuckets.forEach(([root, data], bi) => {
    const hue = gHue(bi);
    const visibleSubs = data.subs.filter(s => s.k.toLowerCase() !== root);
    const rk = String(bi + 1).padStart(2, "0");
    html += `<div class="genre-group">`;
    if (visibleSubs.length >= 2){
      const bucketSel = data.subs.some(s => state.genres.has(s.k));
      html += `<div class="row genre-bucket${bucketSel ? " sel" : ""}${hasSel && !bucketSel ? " dim" : ""}" data-bucket="${esc(root)}">
        <span class="rk">${rk}</span><span class="bucket-tog">›</span>
        <span class="nm">${capFirst(root)} <small class="sub-ct">(${visibleSubs.length})</small></span>
        <span class="vl">${data.count < 0.5 ? '<1' : Math.round(data.count)}<small>${pct(data.count, withG)}</small></span>
        <div class="tr"><div class="fl" style="${gFlBg((data.count/maxCount)*100, hue)}"></div></div></div>`;
    } else {
      const s = visibleSubs[0];
      const gKey = s ? s.k : root, gLabel = s ? (s.label || capFirst(s.k)) : capFirst(root);
      const sel = state.genres.has(gKey);
      html += `<div class="row genre-bucket${sel ? " sel" : ""}${hasSel && !sel ? " dim" : ""}" data-genre="${esc(gKey)}">
        <span class="rk">${rk}</span><span class="bucket-tog"></span>
        <span class="nm">${esc(gLabel)}</span>
        <span class="vl">${data.count < 0.5 ? '<1' : Math.round(data.count)}<small>${pct(data.count, withG)}</small></span>
        <button class="hrt-btn${isFavGenre(gKey) ? " on" : ""}" type="button" data-fav-genre="${esc(gKey)}" aria-label="Favoritar ${esc(gLabel)}">${isFavGenre(gKey) ? "♥" : "♡"}</button>
        <div class="tr"><div class="fl" style="${gFlBg((data.count/maxCount)*100, hue)}"></div></div></div>`;
    }
    html += `</div>`;
  });
  if (sortedOrphans.length){
    const oBucketSel = sortedOrphans.some(o => state.genres.has(o.k));
    const rk = String(sortedBuckets.length + 1).padStart(2, "0");
    const oHue = gHue(sortedBuckets.length);
    const oW = sortedOrphans.reduce((n,o) => n + o.value, 0);
    html += `<div class="genre-group"><div class="row genre-bucket${oBucketSel ? " sel" : ""}${hasSel && !oBucketSel ? " dim" : ""}" data-bucket="__outros__">
      <span class="rk">${rk}</span><span class="bucket-tog">›</span>
      <span class="nm">Outros (${sortedOrphans.length})</span>
      <span class="vl">${Math.round(oW)}<small>${pct(oW, withG)}</small></span>
      <div class="tr"><div class="fl" style="${gFlBg((oW/maxCount)*100, oHue)}"></div></div></div></div>`;
  }
  // "Outras bandas com esse estilo" quando filtro de banda ativo (sem foco de gênero)
  if (state.bands.size > 0 && sortedBuckets.length > 0) {
    const _topRoot = sortedBuckets[0][0]; // gênero principal da banda filtrada
    const _obCnt = new Map();
    const _allTrk = rows(false, false, false);
    for (const _t of _allTrk) {
      if (_t.bands.some(b => state.bands.has(b))) continue;
      if (!getTrackGenres(_t).some(([g]) => genreToRoot(g) === _topRoot)) continue;
      const _b = _t.bands[0]; if (_b) _obCnt.set(_b, (_obCnt.get(_b)||0)+1);
    }
    const _topOB = [..._obCnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8);
    if (_topOB.length) {
      html += `<div class="genres-also genres-other-bands"><p class="genres-also-hdr">Outras bandas com esse estilo</p>`;
      _topOB.forEach(([b,n]) => { html += `<div class="genres-other-row" data-band="${esc(b)}"><span class="nm">${esc(capFirst(b))}</span><span class="vl">${n}</span></div>`; });
      html += `</div>`;
    }
  }
  el.innerHTML = html;
  el.querySelectorAll(".genres-other-row[data-band]").forEach(r => r.addEventListener("click", () => toggle("band", r.dataset.band)));
  $("#gen-hint").innerHTML = `${totalBuckets} categorias · ${totalGenres} gêneros · clique na categoria para ver os subgêneros${upd}${_genreStatusSuffix}`;
  if (genericOnly > 0 && missing > 0) { const _gh = $("#gen-hint"); if (_gh) { const _p = document.createElement('p'); _p.className = 'genres-generic-note'; _p.innerHTML = `${genericOnly} ${genericOnly === 1 ? 'faixa tem' : 'faixas têm'} só gênero genérico (como "metal" ou "rock") — <button type="button" class="lnk" data-upd style="padding:0">refinar com IA</button>`; _gh.appendChild(_p); } }
}
document.querySelector("#genres")?.addEventListener("click", e => {
  const hrtBtn = e.target.closest(".hrt-btn[data-fav-genre]");
  if (hrtBtn) { const g = hrtBtn.dataset.favGenre; const added = toggleGenreFav(g); renderGenres(); if (added && window.openGenreTagPopover) window.openGenreTagPopover(g, e, () => renderGenres()); else if (!added && window.maybySuggestRemoveCategories) window.maybySuggestRemoveCategories({ label: capFirst(g), getTags: () => genreTagsOf(g), removeAllTags: () => [...genreTagsOf(g)].forEach(t => removeTagFromGenre(g, t)), onDone: () => renderGenres() }); return; }
  const bucketRow = e.target.closest("[data-bucket]"), subRow = e.target.closest("[data-genre]");
  if (bucketRow && !subRow){
    const k = bucketRow.dataset.bucket;
    expandedGenreBucket = (expandedGenreBucket === k) ? null : k;
    renderGenres();
  } else if (subRow){
    toggle("genre", subRow.dataset.genre);
  }
});
document.getElementById("genres-view")?.addEventListener("click", e => {
  const b = e.target.closest("button[data-m]"); if (!b || b.dataset.m === genreCardView) return;
  genreCardView = b.dataset.m; try { localStorage.setItem(GENRE_VIEW_KEY, genreCardView); } catch(err) {}
  renderGenres();
});
/* ---- DNA Musical: radar de 6 dimensões, dividido por metade das épocas ---- */
function _dnaDims(R){
  const N = R.length;
  if (!N) return [0, 0, null, null, 0, 0];
  const artCounts = new Map();
  for (const t of R) artCounts.set(t.bands[0], (artCounts.get(t.bands[0]) || 0) + 1);
  let hhi = 0;
  for (const c of artCounts.values()) hhi += (c / N) ** 2;
  const nArt = artCounts.size;
  const hhiMin = nArt > 1 ? 1 / nArt : 1;
  const conc = nArt > 1 ? Math.max(0, Math.min(1, (hhi - hhiMin) / (1 - hhiMin))) : 1;
  const decSet = new Set(R.filter(t => t.year && t.year !== NI && +t.year > 1900).map(t => Math.floor(+t.year / 10) * 10));
  const deci = Math.min(1, Math.max(0, (decSet.size - 1) / 5));
  const withEx = R.filter(t => t.ex !== null && t.ex !== undefined);
  const expliVal = withEx.length ? withEx.filter(t => t.ex).length / withEx.length : null;
  const withTy = R.filter(t => t.ty);
  const albVal = withTy.length ? withTy.filter(t => t.ty === 'album').length / withTy.length : null;
  const withSec = R.filter(t => t.sec > 0);
  const epicVal = withSec.length ? Math.min(1, (withSec.reduce((s, t) => s + t.sec, 0) / withSec.length) / 480) : 0;
  const W = Math.max(10, Math.round(N * 0.15));
  const topArts = [...artCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).filter(([, c]) => c >= 3);
  let burst = 0;
  if (topArts.length){
    let sum = 0;
    for (const [art] of topArts){
      const pos = R.filter(t => t.bands[0] === art).map(t => t._rn ?? t.n).sort((a, b) => a - b);
      let best = 1, j = 0;
      for (let i = 0; i < pos.length; i++){ while (pos[i] - pos[j] > W) j++; best = Math.max(best, i - j + 1); }
      sum += best / pos.length;
    }
    burst = Math.min(1, sum / topArts.length);
  }
  return [conc, deci, expliVal, albVal, epicVal, burst];
}
function _dnaDecLabel(d){ return d >= 2000 ? String(d) : String(d % 100); }
function _dnaDecName(decSet){
  const s = [...decSet].sort((a, b) => a - b);
  return s.length === 1 ? `Anos ${_dnaDecLabel(s[0])}` : `Anos ${_dnaDecLabel(s[0])}–${_dnaDecLabel(s[s.length - 1])}`;
}
function _dnaSvg(R, h, hChart, title, color = null){
  const vals = _dnaDims(R);
  const labels = ['Foco', 'Épocas', 'Explícita', 'Álbuns', 'Duração', 'Fases'];
  const SVG_N = 6, CX = 115, CY = 104, RADIUS = 56;
  const ang = i => -Math.PI / 2 + (2 * Math.PI / SVG_N) * i;
  const pt  = (v, i) => { const a = ang(i); return [CX + v * RADIUS * Math.cos(a), CY + v * RADIUS * Math.sin(a)]; };
  let rings = '';
  for (const r of [0.25, 0.5, 0.75, 1]){
    const pts = Array.from({length: SVG_N}, (_, i) => pt(r, i)).map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
    rings += `<polygon points="${pts}" fill="${r === 1 ? `hsla(${h},55%,67%,.06)` : 'none'}" stroke="hsla(${h},60%,67%,${r === 1 ? .2 : .09})" stroke-width="${r === 1 ? 1.5 : 1}"/>`;
  }
  const axes = Array.from({length: SVG_N}, (_, i) => { const [x, y] = pt(1, i); return `<line x1="${CX}" y1="${CY}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="hsla(${h},60%,67%,.12)" stroke-width="1"/>`; }).join('');
  const fillPts = vals.map((v, i) => pt(v === null ? 0 : v, i));
  const ptsStr = fillPts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  const fill = color
    ? `<polygon points="${ptsStr}" style="fill:${color};fill-opacity:0.15" stroke="none"/><polygon points="${ptsStr}" fill="none" style="stroke:${color}" stroke-width="2" stroke-linejoin="round"/>`
    : `<polygon points="${ptsStr}" fill="hsla(${hChart},78%,38%,.30)" stroke="hsl(${hChart},72%,55%)" stroke-width="2" stroke-linejoin="round"/>`;
  const nullFill = `hsla(${h},14%,50%,1)`;
  const dots = fillPts.map(([x, y], i) => {
    const f = vals[i] === null ? nullFill : (color ? color : `hsl(${hChart},62%,66%)`);
    const st = color ? `hsla(${h},14%,50%,.4)` : `hsla(${hChart},50%,22%,1)`;
    return color && vals[i] !== null
      ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" style="fill:${color}" stroke="${st}" stroke-width="1.5"/>`
      : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${f}" stroke="${st}" stroke-width="1.5"/>`;
  }).join('');
  const LOFF = 20;
  const lbls = vals.map((v, i) => {
    const a = ang(i);
    const lx = CX + (RADIUS + LOFF) * Math.cos(a), ly = CY + (RADIUS + LOFF) * Math.sin(a);
    const anch = Math.abs(Math.cos(a)) < 0.2 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
    const pct = v === null ? '—' : Math.round(v * 100) + '%';
    const vc = v === null ? nullFill : (color ? color : `hsl(${hChart},62%,66%)`);
    const vcAttr = color && v !== null ? `style="fill:${color}"` : `fill="${vc}"`;
    return `<text x="${lx.toFixed(1)}" y="${(ly - 4).toFixed(1)}" text-anchor="${anch}" font-size="11" fill="hsla(${h},18%,72%,1)" font-family="Manrope,sans-serif" font-weight="600">${labels[i]}</text><text x="${lx.toFixed(1)}" y="${(ly + 7).toFixed(1)}" text-anchor="${anch}" font-size="11" ${vcAttr} font-family="Manrope,sans-serif" font-weight="700">${pct}</text>`;
  }).join('');
  const titleStyle = color ? `style="color:${color}"` : `style="color:hsl(${hChart},65%,68%)"`;
  return `<div class="dna-panel"><div class="dna-title" ${titleStyle}>${esc(title)}</div><svg viewBox="0 0 230 208" xmlns="http://www.w3.org/2000/svg" class="dna-svg" role="img" aria-label="DNA – ${esc(title)}">${rings}${axes}${fill}${dots}${lbls}</svg></div>`;
}
function renderDNA(){
  _setCardFilterNote('card-dna', state.bands.size + state.albums.size + state.genres.size + state.tags.size > 0 ? 'Considera a playlist inteira — ignora filtros de banda, álbum, gênero e etiqueta.' : '');
  const R = rows(false, false, false, true, false, false);
  const el = $('#dna-wrap'); if (!el) return;
  const h = +(getComputedStyle(document.documentElement).getPropertyValue('--h').trim()) || 153;
  const cardEl = document.getElementById('card-dna');
  if (!R.length){ el.innerHTML = ''; if (cardEl) cardEl.classList.remove('dna-single'); return; }
  const withMeta = R.filter(hasMeta).length;
  const dnaNote = withMeta < R.length ? `<p class="muted" style="margin-top:8px;font-size:var(--fs-sm)">— = dado ausente · com base em ${nf(withMeta)} de ${faixas(R.length)}</p>` : "";
  if (!CHI || CHI.length < 2 || R.length < 25){
    if (cardEl) cardEl.classList.add('dna-single');
    el.innerHTML = _dnaSvg(R, h, h, 'Toda a playlist') + dnaNote;
    return;
  }
  if (cardEl) cardEl.classList.remove('dna-single');
  // 2 grupos: primeira metade e segunda metade das épocas
  const half = Math.ceil(CHI.length / 2);
  const groups = [CHI.slice(0, half), CHI.slice(half)];
  const spread = 28;
  const panels = groups.map((chapGroup, idx) => {
    const hc = ((h + (idx === 0 ? -spread / 2 : spread / 2)) % 360 + 360) % 360;
    const firstN = tPos(chapGroup[0].seg[0]);
    const lastSeg = chapGroup[chapGroup.length - 1].seg;
    const lastN = tPos(lastSeg[lastSeg.length - 1]);
    const subset = R.filter(t => tPos(t) >= firstN && tPos(t) <= lastN);
    const name = idx === 0 ? '1ª metade' : '2ª metade';
    return _dnaSvg(subset, h, hc, name, idx === 0 ? 'var(--ink-2)' : 'var(--accent-text)');
  });
  el.innerHTML = `<div class="dna-halves">${panels.join('<div class="dna-sep"></div>')}</div>` + dnaNote;
}
function profStack(title, big, segs, total){
  const on = segs.filter(s => s[0] > 0);
  return `<div class="pf"><div class="pf-h"><span>${title}</span><b>${big}</b></div>
    <div class="stack pf-bar">${on.map(([n, c]) => `<i style="background:${c};flex:${n}"></i>`).join("")}</div>
    <div class="legend">${on.map(([n, c, l]) => `<span><i style="background:${c}"></i>${l} · ${n} (${pct(n, total, 0)})</span>`).join("")}</div></div>`;
}
function renderProfile(R){
  const M = R.filter(hasMeta), el = $("#profile");
  const missing = STORE ? R.filter(t => !t.m).length : 0;
  $("#prof-hint").innerHTML = M.length ? `${M.length === R.length ? (M.length === 1 ? 'a única faixa' : `todas as ${faixas(M.length)}`) : `${nf(M.length)} de ${faixas(R.length)}`} com esses dados${missing ? ` · <button type="button" class="lnk" data-upd style="padding:0">completar ${missing}</button>` : ""}` : "";
  let html = "";

  // --- duração (t.sec sempre disponível) ---
  const withSec = R.filter(t => t.sec > 0);
  if (withSec.length){
    const dur = {short: 0, normal: 0, long: 0, epic: 0};
    for (const t of withSec){
      if (t.sec < 180) dur.short++;
      else if (t.sec < 300) dur.normal++;
      else if (t.sec < 480) dur.long++;
      else dur.epic++;
    }
    const dTotal = withSec.length;
    const domLabel = dur.normal >= dur.short && dur.normal >= dur.long && dur.normal >= dur.epic ? `${pct(dur.normal, dTotal, 0)} são normais` :
                     dur.short  >= dur.normal && dur.short  >= dur.long  && dur.short  >= dur.epic  ? `${pct(dur.short,  dTotal, 0)} são curtas`  :
                     dur.long   >= dur.normal && dur.long   >= dur.short && dur.long   >= dur.epic  ? `${pct(dur.long,   dTotal, 0)} são longas`  :
                     `${pct(dur.epic, dTotal, 0)} são épicas`;
    html += profStack("Duração das faixas", domLabel,
      [[dur.short, "var(--accent-fill)", "Curtas < 3min"], [dur.normal, "color-mix(in srgb,var(--accent-fill) 70%,transparent)", "Normais 3–5min"], [dur.long, "color-mix(in srgb,var(--accent-fill) 45%,transparent)", "Longas 5–8min"], [dur.epic, "color-mix(in srgb,var(--accent-fill) 25%,transparent)", "Épicas > 8min"]], dTotal);
    const longest = [...withSec].sort((a, b) => b.sec - a.sec).slice(0, 4);
    if (longest.length) html += `<div class="pf"><div class="pf-h"><span>Músicas mais longas</span><b>Duração</b></div>
      ${longest.map(t => `<div class="hrow"><div class="hl"><span>${esc(t.title)} <em>${esc(t.artist)}</em></span><b>${durTxt(t.sec)}</b></div><div class="ht"><i style="width:${Math.max(2, t.sec / longest[0].sec * 100)}%;background:var(--accent-fill)"></i></div></div>`).join("")}</div>`;
  }

  // --- artistas mais explícitos (aqui para manter sequência fria→quente com os outros cards de barras) ---
  if (M.length){
    const exA = M.filter(t => t.m.x).length;
    if (exA){
      const artsA = [...groupBy(M, "artist")].map(([k, rs]) => ({k, n: rs.length, e: rs.filter(t => t.m.x).length}))
        .filter(a => a.n >= 3 && a.e).sort((a, b) => b.e / b.n - a.e / a.n || b.e - a.e).slice(0, 4);
      if (artsA.length) html += `<div class="pf"><div class="pf-h"><span>Artistas mais explícitos</span><b>% das faixas</b></div>
        ${artsA.map(a => `<div class="hrow"><div class="hl"><span>${esc(a.k)} <em>${a.e} de ${a.n}</em></span><b>${pct(a.e, a.n, 0)}</b></div><div class="ht"><i style="width:${Math.max(2, a.e / a.n * 100)}%;background:var(--accent-fill)"></i></div></div>`).join("")}</div>`;
    }
  }

  // --- dados do Spotify (apenas quando importado por link) ---
  if (M.length){
    const ex = M.filter(t => t.m.x).length;
    const ty = {album: 0, single: 0, compilation: 0}; M.forEach(t => { if (t.m.ty in ty) ty[t.m.ty]++; });
    const tyN = ty.album + ty.single + ty.compilation;
    html += tyN ? profStack("De onde vêm", pct(ty.album, tyN, 0) + " de álbuns", [[ty.album, "var(--accent-fill)", "Álbum"], [ty.single, "color-mix(in srgb,var(--accent-fill) 70%,transparent)", "Single/EP"], [ty.compilation, "color-mix(in srgb,var(--accent-fill) 45%,transparent)", "Coletânea"]], tyN) : "";
    html += profStack("Explícitas", pct(ex, M.length, 0), [[ex, "var(--accent-fill)", "Explícitas"], [M.length - ex, "color-mix(in srgb,var(--accent-fill) 70%,transparent)", "Sem palavrão"]], M.length);
  } else if (!html){
    html = `<div class="empty-in"><p>Explícitas e singles aparecem aqui para músicas importadas por <strong>link do Spotify</strong>.</p>${missing ? `<button class="pbtn" type="button" data-upd>Atualizar dados</button><p class="muted">Procura as músicas que já estão na playlist: 1 busca por música.</p>` : ""}</div>`;
  }
  el.innerHTML = html;
}
document.addEventListener("click", e => { if (e.target.closest("[data-upd]")) openDataUpdate(); });

/* ---------------- song tables: same columns, by importance, everywhere ---------------- */
const ND = `<span class="nd">—</span>`;
const SONG_COLS = [
  {k: "n", l: "#", num: true, sortVal: t => tPos(t), cell: t => tPos(t) ?? ""},
  {k: "title", l: "Música", cls: "tt", cell: t => esc(t.title)},
  {k: "artist", l: "Artista", cls: "ar", cell: t => esc(t.artist)},
  {k: "album", l: "Álbum", cls: "al", cell: t => t.ty === "single" ? `<em class="ty-lbl">${TYPE_PT.single}</em>` : esc(t.album)},
  {k: "genre", l: "Gênero", cls: "gn", cell: t => t.genre ? esc(t.genre) : ND},
  {k: "date", l: "Lançamento", cls: "dt", cell: t => t.date ? esc(t.date) : ND},
  {k: "sec", l: "Duração", num: true, cell: t => t.sec ? durTxt(t.sec) : ND},
  {k: "ex", l: "Explícita", cls: "xpl", cell: t => t.ex === null ? ND : t.ex ? "Sim" : "Não"},
  {k: "ty", l: "Tipo", cls: "typ", cell: t => TYPE_PT[t.ty] || ND},
  {k: "spid", l: "Link", cls: "slnk", sortVal: t => t.m && t.m.id ? "1" : "0", cell: t => t.m && t.m.id ? `<a href="https://open.spotify.com/track/${t.m.id}" target="_blank" rel="noopener" title="${t.m.id}">↗</a>` : ND}
];
const songHead = (sortable = true) => SONG_COLS.map(c => `<th${sortable ? ` data-k="${c.k}" tabindex="0"` : ""} class="${c.num ? "num" : ""}">${c.l}${sortable ? "<i></i>" : ""}</th>`).join("");
const songCells = (t, first) => SONG_COLS.map((c, i) => `<td class="${[c.num ? "num" : "", c.cls || ""].join(" ").trim()}">${i === 0 && first !== undefined ? first : c.cell(t)}</td>`).join("");
// sem dado vai sempre pro fim, nas duas direções
const cmpSong = (k, dir) => {
  const col = SONG_COLS.find(c => c.k === k);
  return (a, b) => {
    const x = col && col.sortVal ? col.sortVal(a) : a[k];
    const y = col && col.sortVal ? col.sortVal(b) : b[k];
    const mx = x === null || x === undefined || x === "", my = y === null || y === undefined || y === "";
    if (mx || my) return mx === my ? a.n - b.n : mx ? 1 : -1;
    return (typeof x === "number" && typeof y === "number" ? x - y : coll.compare(String(x), String(y))) * dir || a.n - b.n;
  };
};
// linha importada/colada (ainda não está na playlist) no mesmo formato das faixas do painel
const songView = r => { const a = (r.artist || "").trim() || NI; return {n: r.n, title: r.title, artist: a, album: (r.album || "").trim() || NI, sec: r.sec, date: r.date || "", ...extraProps(r.meta, shownGenres(a))}; };
const songTable = list => `<div class="ptab"><table><thead><tr>${songHead(false)}</tr></thead><tbody>${list.map(t => `<tr>${songCells(t)}</tr>`).join("")}</tbody></table></div>`;

/* ---------------- render ---------------- */
let flSort = null; // null | 'asc' | 'desc'
function renderFilteredList(R){
  const card = $("#filtered-list-card");
  const active = state.bands.size + state.albums.size + state.genres.size + state.years.size > 0;
  card.style.display = (active && decDrillAlbum === null) ? "" : "none";
  if (!active || decDrillAlbum !== null) return;
  const tW = 'calc((100% - 30px) / 4)';
  const body = $("#filtered-list-body");
  document.querySelectorAll('#fl-sort-seg .sort-seg-btn').forEach(b => {
    const isYear = b.dataset.flSort === 'year';
    b.classList.toggle('on', isYear ? (flSort === 'asc' || flSort === 'desc') : !flSort);
    if (isYear) b.classList.toggle('sort-year-desc', flSort === 'desc');
  });
  const sortedR = flSort ? [...R].sort((a, b) => {
    const ya = a.year !== NI && a.year ? +a.year : (flSort === 'asc' ? 9999 : -1);
    const yb = b.year !== NI && b.year ? +b.year : (flSort === 'asc' ? 9999 : -1);
    return flSort === 'asc' ? ya - yb : yb - ya;
  }) : R;
  const useLarge = R.length <= 3;
  card.classList.toggle('fl-large', useLarge);
  body.innerHTML = sortedR.map(t => {
    const fav = isFavTrack(t);
    const ge = t.gai || t.ge;
    const genreRow = ge && ge.length
      ? `<div class="fl-genre-row">${t.gai_pct
          ? t.gai_pct.map(([g,p])=>`<span class="fl-genre-chip fl-genre-ai">${esc(g)}${p?`<b> ${p}%</b>`:''}</span>`).join('')
          : ge.map(g=>`<span class="fl-genre-chip">${esc(g)}</span>`).join('')
        }</div>`
      : `<div class="fl-genre-row"><button class="fl-classify-btn" data-n="${t.n}" type="button">✦ Classificar</button></div>`;
    if (useLarge){
      const year = t.date ? t.date.slice(0, 4) : '';
      return `<div class="fl-large-row"><div class="fl-large-cov"></div><div class="fl-large-info"><span class="fl-large-nm">${esc(t.title)}</span><span class="fl-large-sub">${esc(t.artist)}</span><span class="fl-large-alb">${esc(t.album)}${year ? ` · ${year}` : ''}</span>${genreRow}</div><div class="fl-large-right"><span class="fl-large-pos">#${tPos(t)}</span><span class="fl-large-dur">${fmtDur(t.sec)}</span><button class="hrt-btn dec-tl-hrt fv-hrt${fav ? ' on' : ''}" data-n="${t.n}" aria-pressed="${fav}" aria-label="Favoritar ${esc(t.title)}">${fav ? '♥' : '♡'}</button></div></div>`;
    }
    return `<div class="dec-tl-row fl-row" style="flex:0 0 ${tW};width:${tW}"><div class="dec-tl-cov"></div><div class="dec-tl-info"><span class="dec-tl-nm">${esc(t.title)}</span><span class="dec-tl-sub">${esc(t.album)} · ${esc(t.artist)}</span>${genreRow}</div><span class="dec-tl-dur">${fmtDur(t.sec)}</span><button class="hrt-btn dec-tl-hrt fv-hrt${fav ? ' on' : ''}" data-n="${t.n}" aria-pressed="${fav}" aria-label="Favoritar ${esc(t.title)}">${fav ? '♥' : '♡'}</button></div>`;
  }).join('');
  $("#filtered-list-hint").textContent = `${faixas(R.length)} no filtro atual`;
  if (IS.artMap) {
    const covEls = new Map();
    const covSel = useLarge ? '.fl-large-cov' : '.dec-tl-cov';
    body.querySelectorAll(covSel).forEach((el, i) => {
      const t = sortedR[i]; if (!t || !t.album || t.album === NI || t.ty === 'single') return;
      const key = splitArtistsRaw(t.artist)[0] + '|' + t.album;
      if (!covEls.has(key)) covEls.set(key, []);
      covEls.get(key).push(el);
    });
    covEls.forEach((els, key) => {
      const sep = key.indexOf('|'), artist = key.slice(0, sep), album = key.slice(sep + 1);
      getCover(artist, album, url => { if (!url) return; const bg = `url("${url.replace(/"/g, '\\"')}")`; els.forEach(el => { el.style.backgroundImage = bg; }); });
    });
  }
  if (window.tocarOnRender) window.tocarOnRender(card, sortedR);
}

document.getElementById("fl-sort-seg").addEventListener("click", e => {
  const b = e.target.closest(".sort-seg-btn[data-fl-sort]"); if (!b) return;
  if (b.dataset.flSort === 'year') flSort = flSort === 'asc' ? 'desc' : 'asc';
  else flSort = null;
  renderFilteredList(rows());
});
$("#filtered-list-body").addEventListener("click", e => {
  const b = e.target.closest(".fv-hrt"); if (!b) return;
  const n = +b.dataset.n, t = BY_PLAYLIST.find(x => x.n === n);
  if (t){ const added = toggleTrackFav(t); render(); if (added && window.openTagPopover) window.openTagPopover(t, e, () => render()); else if (!added && window.maybySuggestRemoveCategories) window.maybySuggestRemoveCategories({ label: t.title, getTags: () => trackTagsOf(t), removeAllTags: () => [...trackTagsOf(t)].forEach(tag => removeTagFromTrack(t, tag)), onDone: () => render() }); }
});
let decTab = 'decades';
let decAlbSort = 'year-asc';
let decDrillKey = null, decDrillBand = null, decDrillTab = null, decDrillAlbum = null;
let _bootDefer = 0;   // incrementado a cada render() para cancelar renderização progressiva do boot pendente
function _updateJourneyNote(){
  const el = document.getElementById("journey-filter-note"); if (!el) return;
  const on = !!activeFilters(); el.hidden = !on;
  if (on) el.textContent = "Considera a playlist inteira, sem os filtros ativos.";
}
function render(){
  _bootDefer++;
  renderFilters();
  const R = rows();
  const empty = !R.length;
  $("#content").style.display = empty ? "none" : "";
  $("#empty").classList.toggle("on", empty);
  if (empty){ hideTip(); return; }
  renderKPIs(R);
  for (const k of ["wave", "years", "tree", "albums", "rank", "genres", "dna", "decades", "profile"]) cardRender(k);   // cada card com o seu tempo (animação por card)
  // o gráfico de evolução compara bandas/gêneros entre si: com banda, álbum ou gênero filtrado ele não faz sentido, então some (a máquina do tempo não esconde)
  const evoOff = state.bands.size + state.albums.size + state.genres.size + state.years.size > 0;
  $("#evo-card").style.display = evoOff ? "none" : "";
  if (!evoOff) cardRender("evo");
  renderFilteredList(R);
  _updateJourneyNote();
  $("#tm-note").textContent = state.upTo != null ? `Máquina do tempo ligada no Painel (até a #${state.upTo}): os insights usam a playlist inteira.` : "";
}

/* ---------------- máquina do tempo: o painel como a playlist era até a #n (ordem de adição) ---------------- */
const TM_N = BY_PLAYLIST.length;
const tm = {playing: false, paused: false, raf: 0, t0: 0, lastRender: 0, pos: TM_N, speed: 1, shown: TM_N};
const TM_REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TM_ICON = {play: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2 L2 14 L8 8 Z M8 2 L8 14 L14 8 Z" fill="currentColor"/></svg>',
  pause: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3.2" height="11" rx="1" fill="currentColor"/><rect x="9.3" y="2.5" width="3.2" height="11" rx="1" fill="currentColor"/></svg>'};
function tmSync(){
  const max = state.playlistIds ? NN : TM_N;
  const n = state.upTo == null ? max : state.upTo, r = $("#tm-range");
  tm.pos = n; tm.shown = n;
  r.value = n; r.style.setProperty("--p", (max > 1 ? (n - 1) / (max - 1) * 100 : 100) + "%");
  const last = _activeByPl[n - 1];
  timeChip();
  $("#tm-label").innerHTML = `Até a <b>#${n}</b> de ${fmtInt(max)} · ${pct(n, max, 0)} da playlist`;
  $("#tm-last").innerHTML = last ? `Última adicionada neste ponto: <b>#${tPos(last)} ${esc(last.title)}</b> — ${esc(last.artist)}` : "";
  $("#tm-now").style.display = state.upTo == null ? "none" : "";
  // o conteúdo do botão só é trocado quando o estado muda (tmSync roda a cada quadro): reescrever o botão no meio de um clique fazia o clique se perder
  const want = tm.playing ? "pause" : "play";
  if (tm._icon !== want){
    tm._icon = want;
    for (const id of ["#tm-play", "#tb-play"]){   // o do cabeçalho (barra fixa) é o mesmo botão, só que sempre à mão quando a tela desce
      $(id).innerHTML = TM_ICON[want];
      $(id).setAttribute("aria-label", tm.playing ? "Pausar" : "Reproduzir a playlist crescendo");
    }
  }
  tbPlayVis();
}
/* animação POR CARD: cada gráfico tem o seu "Animar" e só ele roda a playlist crescendo (os outros cards ficam como estão).
   O botão da máquina do tempo (barra de cima) anima TODOS os cards. Estados do card: parado ("Animar") → tocando ("Pausar") →
   pausado ("Retomar" + "Cancelar", com o "Até a #n ×" no cabeçalho do site). Usa a velocidade escolhida na barra. Só um card anima por vez.
   Pra desenhar um card com o tempo dele, trocamos state.upTo só durante o desenho dele (rows() já respeita isso). */
const CARD_DEF = {
  wave: () => { const R = rows(); renderHeroTotal(R); renderWave(R); },
  years: () => { renderYears(rows(true, true, true, true, false)); if (typeof yearsTab !== 'undefined' && yearsTab === 'decadas') renderYearsDecades(); }, tree: () => renderTree(), albums: () => renderAlbums(), rank: () => renderRank(),
  genres: () => renderGenres(), dna: () => renderDNA(), decades: () => renderDecades(), profile: () => renderProfile(rows()), evo: () => renderEvolution(rows()), disc: () => renderDisc()
};
const CARDS = {};
for (const k in CARD_DEF) CARDS[k] = {name: k, playing: false, n: null, raf: 0, t0: 0, pos: 1, last: 0, uis: []};   // uis: conjuntos de botões (no card e, no gráfico de quadrados, também na tela cheia)
function cardRender(name){
  const c = CARDS[name];
  if (c.n == null) return CARD_DEF[name]();
  const saved = state.upTo; state.upTo = c.n;
  try { CARD_DEF[name](); } finally { state.upTo = saved; }
}
function cardUI(name){
  const c = CARDS[name], paused = !c.playing && c.n != null;
  for (const u of c.uis){
    // o botão principal nunca muda de lugar: Animar → Pausar → Retomar; o Cancelar aparece ao lado enquanto toca ou pausado
    const html = c.playing ? TM_ICON.pause : TM_ICON.play;
    const lbl = c.playing ? "Pausar a animação deste gráfico" : paused ? "Retomar a animação deste gráfico" : "Animar este gráfico";
    if (u._html !== html){
      u._html = html; u.play.innerHTML = html;
      u.play.setAttribute("aria-label", lbl); u.play.title = lbl;
    }
    u.restart.hidden = !(c.playing || paused);   // "Cancelar" aparece ao lado do botão principal
    if (u.chip){
      u.chip.hidden = c.n == null;
      if (c.n != null){ const tx = `Até a #${c.n} ×`; if (u.chip.textContent !== tx) u.chip.textContent = tx; }
    }
  }
  toolbarChip();
}
/* "Até a #n": em vez de repetir em cada card, aparece UMA vez no cabeçalho do site (a barra fixa que desce junto com a tela) */
const CARD_LABEL = {wave: "Total", years: "Linha do tempo", tree: "Quadrados", albums: "Álbuns", rank: "Ranking", genres: "Gêneros", profile: "Perfil", evo: "Evolução", disc: "Descoberta"};
function toolbarChip(){
  const b = $("#tb-anim"); if (!b) return;
  const c = Object.values(CARDS).find(x => x.n != null);
  if (!c){ b.style.display = "none"; b.dataset.card = ""; return; }
  b.style.display = ""; b.dataset.card = c.name;
  const html = `<b>${CARD_LABEL[c.name]}</b><span>Até a #${c.n}</span><span class="x">×</span>`;
  if (b._html !== html){ b._html = html; b.innerHTML = html; }
}
// cria um conjunto de botões (Animar/Pausar/Retomar, Cancelar, chip) ligado ao card; dispose() tira dele (ex.: ao fechar a tela cheia)
/* VELOCIDADE UNIVERSAL: a da barra de cima, a de cada card e a da tela cheia são a mesma (tm.speed); mexer em uma muda todas */
const SPEEDS = [0.125, 0.25, 0.5, 1, 2, 4], SPEED_SEGS = [];
const speedTxt = s => (s === 0.125 ? "0,12" : String(s).replace(".", ",")) + "x";   // 0,125x aparece como "0,12x" (o valor continua 0,125)
function syncSpeedSegs(){
  for (const seg of SPEED_SEGS){
    seg.querySelectorAll("button[data-s]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.s === tm.speed));
    const t = seg.querySelector(".spd-txt"); if (t) t.textContent = speedTxt(tm.speed);
  }
}
function setSpeed(v){ tm.speed = v; syncSpeedSegs(); }
/* velocidade nos cards: um botão (mesmo tamanho dos outros) que mostra a velocidade atual e abre um mini menu com as opções */
function makeSpeedSeg(){
  const seg = document.createElement("span"); seg.className = "sty spd"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Velocidade da animação (vale para o site todo)");
  seg.innerHTML = `<button class="gbtn sty-btn spd-btn" type="button" aria-haspopup="true" aria-expanded="false" title="Velocidade da animação (vale para o site todo)"><span class="spd-txt">${speedTxt(tm.speed)}</span><svg width="10" height="10" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="sty-pop spd-pop">${SPEEDS.map(s => `<button type="button" data-s="${s}" aria-pressed="${s === tm.speed}">${speedTxt(s)}</button>`).join("")}</div>`;
  seg.addEventListener("click", e => { const b = e.target.closest(".spd-pop button"); if (b){ setSpeed(+b.dataset.s); closeStyle(); } });
  SPEED_SEGS.push(seg);
  return seg;
}
function makeCardControls(name, withChip = false, withSpeed = false, splitPlay = false){
  const mk = (cls, txt) => { const b = document.createElement("button"); b.type = "button"; b.className = "gbtn anim-btn " + cls; if (txt) b.textContent = txt; return b; };
  const grp = document.createElement("span"); grp.className = "anim-grp";
  const u = {play: mk("anim-play"), restart: mk("anim-restart", "Cancelar"), chip: withChip ? mk("anim-chip") : null};
  u.play.title = "Animar este gráfico";
  u.restart.title = "Cancelar a animação e ir direto para o final";
  u.restart.hidden = true;
  if (u.chip){ u.chip.title = "Voltar este gráfico para a playlist inteira"; u.chip.hidden = true; }
  u.play.addEventListener("click", () => { const c = CARDS[name]; if (c.playing) cardPause(name); else cardStart(name, c.n != null ? Math.max(1, c.n) : 1); });
  u.restart.addEventListener("click", () => cardCancel(name));
  if (u.chip) u.chip.addEventListener("click", () => cardReset(name));
  if (!splitPlay) grp.append(u.play);
  grp.append(u.restart); if (u.chip) grp.append(u.chip);
  const speed = withSpeed ? makeSpeedSeg() : null; if (speed) grp.append(speed);
  CARDS[name].uis.push(u); cardUI(name);
  return {play: u.play, grp, dispose: () => { const arr = CARDS[name].uis, i = arr.indexOf(u); if (i >= 0) arr.splice(i, 1); if (speed){ const k = SPEED_SEGS.indexOf(speed); if (k >= 0) SPEED_SEGS.splice(k, 1); } }};
}
const anyCardPlaying = () => Object.values(CARDS).some(c => c.playing);
function cardSettle(){   // ao pausar: os quadrados terminam a troca em 0,35 s e o resto do painel volta ao normal
  releaseTiles(); treeEl.classList.add("settle"); clearTimeout(cardSettle.t); cardSettle.t = setTimeout(() => treeEl.classList.remove("settle"), 700);
  if (!tm.playing){ tmBusy = false; treeEl.classList.remove("flow"); evoPanels(); }
}
function cardPause(name){
  const c = CARDS[name]; c.playing = false; cancelAnimationFrame(c.raf);
  if (!anyCardPlaying()) cardSettle();
  cardUI(name);
}
$("#tb-anim").addEventListener("click", () => { const k = $("#tb-anim").dataset.card; if (k) cardReset(k); });
/* "Cancelar": para a animação e manda o card direto pro final (playlist inteira); o ajuste pro melhor layout sai na mesma velocidade lenta da animação */
function cardCancel(name){
  const c = CARDS[name]; if (c.n == null && !c.playing) return;
  c.playing = false; cancelAnimationFrame(c.raf); c.n = null;
  if (!anyCardPlaying() && !tm.playing){ holdTiles(); tmBusy = false; evoPanels(); }
  cardUI(name); cardRender(name);
}
function cardReset(name){
  const c = CARDS[name]; if (c.n == null && !c.playing) return;
  c.playing = false; cancelAnimationFrame(c.raf); c.n = null;
  if (!anyCardPlaying() && !tm.playing){ tmBusy = false; treeEl.classList.remove("flow"); }
  cardUI(name); cardRender(name);
  if (name === "evo") evoPanels();
}
function cardsResetAll(){ for (const k in CARDS) cardReset(k); }
function cardFrame(name, ts){
  const c = CARDS[name]; if (!c.playing) return;
  const dt = Math.min(100, ts - c.t0); c.t0 = ts;
  const max = state.playlistIds ? NN : TM_N;
  const end = state.upTo == null ? max : state.upTo;
  c.pos += (max / 20) * tm.speed * dt / 1000;
  const n = Math.min(end, Math.floor(c.pos));
  if (n !== c.n && (ts - c.last >= 90 || n >= end)){ c.n = n; c.last = ts; cardRender(name); cardUI(name); }
  if (n >= end){   // terminou: o card volta pra playlist inteira e o gráfico se ajusta pro melhor layout na mesma velocidade lenta da animação
    c.playing = false; c.n = null; cardUI(name);
    if (!anyCardPlaying() && !tm.playing){ holdTiles(); tmBusy = false; evoPanels(); }
    cardRender(name); return;
  }
  c.raf = requestAnimationFrame(ts2 => cardFrame(name, ts2));
}
function cardStart(name, from){
  for (const k in CARDS) if (k !== name) cardReset(k);   // só um card anima por vez
  if (tm.playing){ tmStop(); }
  tm.paused = false; tmSync();
  const c = CARDS[name];
  c.n = from; c.pos = from; c.playing = true; c.t0 = performance.now(); c.last = 0;
  releaseTiles(); tmBusy = true;
  cardUI(name); cardRender(name);
  c.raf = requestAnimationFrame(ts => cardFrame(name, ts));
}
// fileira de controles do card (onde ficam os outros botões/opções): a do gráfico de quadrados, a da onda, ou uma nova embaixo do texto de ajuda
function cardToolsHost(host){
  if (host.classList.contains("wave-cap")) return host;
  const own = host.querySelector(".tree-tools"); if (own) return own;
  let tools = host.querySelector(".card-tools");
  if (!tools){ tools = document.createElement("div"); tools.className = "card-tools"; host.appendChild(tools); }
  return tools;
}
// coluna direita do cabeçalho: "Ver insight" (prepend) + ícone Animar + Tela cheia (append)
function getHdrRight(header){
  let r = header.querySelector(':scope > .card-hdr-right');
  if (!r){ r = document.createElement('div'); r.className = 'card-hdr-right'; header.appendChild(r); }
  return r;
}
// 4.3: botão "Limpar filtros" fica só na barra do topo; exceção na mensagem de vazio já existe em #empty-clear
(function addCardButtons(){
  if (TM_N < 2 || TM_REDUCE) return;
  const nameOf = art => art.id === "evo-card" ? "evo" : art.querySelector("#years") ? "years" : art.querySelector("#tree") ? "tree" : art.querySelector("#albums") ? "albums"
    : art.querySelector("#rank") ? "rank" : art.querySelector("#genres") ? "genres" : art.querySelector("#decades") ? "decades" : art.querySelector("#profile") ? "profile" : null;
  const targets = [...document.querySelectorAll("article.chart:not(#filtered-list-card) > header")].map(h => [h, nameOf(h.parentElement)]);
  const wave = document.querySelector(".hero .wave-cap"); if (wave) targets.push([wave, "wave"]);
  for (const [host, name] of targets){
    if (!name) continue;
    if (host.classList.contains("wave-cap")){
      const ctrl = makeCardControls(name, false, false, false);  // play fica no grp (onda não tem header grid)
      host.appendChild(ctrl.grp);
    } else {
      const ctrl = makeCardControls(name, false, false, true);  // splitPlay=true: play separado do grp
      const right = getHdrRight(host);
      right.appendChild(ctrl.play);  // ícone Animar → coluna direita
      const treeExp = host.querySelector(':scope > .tree-exp');
      if (treeExp) right.appendChild(treeExp);  // Tela cheia → último na coluna direita
      cardToolsHost(host).appendChild(ctrl.grp); // Cancelar → segunda linha
    }
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) for (const k in CARDS) if (CARDS[k].playing) cardPause(k); });
})();
/* chip "Tempo · Até a #n ×": fica na linha de filtros (em cima do player) enquanto ela está visível; quando a tela desce e a linha sai de vista,
   ele sobe para o cabeçalho colado (barra fixa; no celular, etiqueta flutuante). Só troca o texto quando o número muda (não pisca) */
const ROW_TIME = (() => {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.id = "row-time"; b.style.display = "none"; b.title = "Voltar o painel para a playlist inteira";
  b.addEventListener("click", () => tmCancel());
  return b;
})();
function rowTimeInView(){
  const r = ROW_TIME.getBoundingClientRect(), tb = document.querySelector(".toolbar");
  const lim = innerWidth >= 900 && tb ? tb.getBoundingClientRect().bottom : 0;   // a barra fixa cobre o topo da tela nas telas largas
  return r.height > 0 && r.bottom > lim + 2 && r.top < innerHeight;
}
function timeChip(){
  const hdr = $("#tb-time"); if (!hdr) return;
  const on = state.upTo != null;
  const html = on ? `<b>Tempo</b><span>Até a #${state.upTo}</span><span class="x">×</span>` : "";
  ROW_TIME.style.display = on ? "" : "none";
  if (on && ROW_TIME._html !== html){ ROW_TIME._html = html; ROW_TIME.innerHTML = html; }
  const showHdr = on && !rowTimeInView();
  hdr.style.display = showHdr ? "" : "none";
  if (showHdr && hdr._html !== html){ hdr._html = html; hdr.innerHTML = html; }
}
addEventListener("scroll", () => { if (state.upTo != null) requestAnimationFrame(timeChip); requestAnimationFrame(tbPlayVis); }, {passive: true});
/* toolbar sticky: fundo só aparece quando o header com logo sai de vista */
(function(){
  const tb = document.querySelector('.toolbar'), hd = document.querySelector('header.top'), wr = document.querySelector('.wrap');
  if (!tb || !hd || innerWidth < 900) return;
  new IntersectionObserver(([e]) => tb.classList.toggle('bar-on', !e.isIntersecting),
    {threshold:0, rootMargin:'18px 0px 0px 0px'}).observe(hd);
})();
addEventListener("resize", () => { if (state.upTo != null) timeChip(); tbPlayVis(); });
/* botão de tocar/pausar da máquina do tempo no cabeçalho: aparece quando a barra da máquina do tempo saiu de vista (tela desceu) e só no Painel */
function tbPlayVis(){
  const b = $("#tb-play"), box = $("#tm"); if (!b || !box) return;
  let show = false;
  if (!box.hidden && !TM_REDUCE && TM_N >= 2 && $("#painel").classList.contains("on")){
    const r = box.getBoundingClientRect(), tb = document.querySelector(".toolbar");
    const lim = innerWidth >= 900 && tb ? tb.getBoundingClientRect().bottom : 0;
    show = r.bottom <= lim + 2 || r.top >= innerHeight;
  }
  b.style.display = show ? "" : "none";
}
// cancela a animação (se estiver tocando) e volta o painel direto pro final, com o ajuste lento do layout
function tmCancel(){
  tm.paused = false; tm.playing = false; cancelAnimationFrame(tm.raf);
  holdTiles(); tmBusy = false; tmGo(TM_N); evoPanels();
}
$("#tb-time").addEventListener("click", tmCancel);
function tmGo(n){
  tm.paused = false;
  const max = state.playlistIds ? NN : TM_N;
  n = Math.min(max, Math.max(1, Math.round(n)));
  state.upTo = n >= max ? null : n;
  tmSync(); render();
}
function tmStop(natural = false){
  const was = tm.playing;
  tm.playing = false; cancelAnimationFrame(tm.raf);
  if (tmBusy && natural){
    // a animação acabou sozinha: o gráfico se ajusta pro melhor layout NA MESMA velocidade lenta da animação
    holdTiles(); tmBusy = false; tmSync(); render(); evoPanels();
  } else if (tmBusy){
    // pausou: o último desenho sai SEM animações (números e listas param na hora) e os quadrados terminam a troca em 0,35 s
    releaseTiles(); treeEl.classList.add("settle"); clearTimeout(tmStop.t); tmStop.t = setTimeout(() => treeEl.classList.remove("settle"), 700);
    tmSync(); render();
    tmBusy = false; treeEl.classList.remove("flow"); evoPanels();
  } else tmSync();
  return was;
}
function tmFrame(ts){
  if (!tm.playing) return;
  const dt = Math.min(100, ts - tm.t0); tm.t0 = ts;
  const max = state.playlistIds ? NN : TM_N;
  tm.pos += (max / 20) * tm.speed * dt / 1000;   // 1x percorre a playlist inteira em ~20 s
  const n = Math.min(max, Math.floor(tm.pos));
  if (n !== tm.shown && (ts - tm.lastRender >= 90 || n >= max)){
    tm.shown = n; tm.lastRender = ts;
    state.upTo = n >= max ? null : n;
    const keep = tm.pos; tmSync(); tm.pos = keep; tm.shown = n;
    render();
  }
  if (n >= max){ tmStop(true); return; }
  tm.raf = requestAnimationFrame(tmFrame);
}
function tmPlay(){
  if (TM_N < 2) return;
  if (tm.playing){ tmStop(); tm.paused = true; tmSync(); return; }   // pausou: o botão da barra volta a ser o play (retoma de onde parou)
  tm.paused = false;
  cardsResetAll();   // o botão de cima anima TODOS os cards
  if (state.upTo == null){ state.upTo = 1; tm.pos = 1; }
  releaseTiles();
  tmBusy = true; tm.playing = true; tm.t0 = performance.now(); tm.lastRender = 0;
  tmSync(); render();
  tm.raf = requestAnimationFrame(tmFrame);
}
(function initTimeMachine(){
  const box = $("#tm"), r = $("#tm-range");
  if (TM_N < 2){ box.hidden = true; return; }
  r.max = TM_N;
  if (TM_REDUCE){ $("#tm-play").style.display = "none"; $("#tm-speed").style.display = "none"; }
  $("#tm-play").addEventListener("click", tmPlay);
  $("#tb-play").addEventListener("click", tmPlay);
  document.querySelector("nav.tabs").addEventListener("click", () => setTimeout(tbPlayVis, 80));
  tbPlayVis();
  $("#tm-now").addEventListener("click", () => { tmStop(); tmGo(TM_N); });
  $("#tm-speed").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setSpeed(+b.dataset.s); });
  SPEED_SEGS.push($("#tm-speed"));
  // scroll em container sem overflow passa para a página
  document.addEventListener("wheel", e => {
    const el = e.target.closest(".list, .dec-wrap, .prof");
    if (!el || el.scrollHeight > el.clientHeight) return;
    window.scrollBy({ top: e.deltaY, left: 0, behavior: "instant" });
  }, { passive: true });
  // clique em qualquer parte do .seg (fora dos botões) avança para o próximo botão
  document.addEventListener("click", e => {
    if (e.target.closest("button")) return;
    const seg = e.target.closest(".seg");
    if (!seg) return;
    const btns = [...seg.querySelectorAll("button:not([disabled])")];
    if (!btns.length) return;
    const cur = btns.findIndex(b => b.getAttribute("aria-pressed") === "true");
    btns[(cur + 1) % btns.length].click();
  });
  let drag = false;
  r.addEventListener("pointerdown", () => { drag = true; tmBusy = true; });
  const endDrag = () => { if (drag){ drag = false; if (!tm.playing){ tmBusy = false; render(); } } };
  addEventListener("pointerup", endDrag); addEventListener("pointercancel", endDrag);
  r.addEventListener("input", () => {
    if (tm.playing){ tm.playing = false; cancelAnimationFrame(tm.raf); tmBusy = drag; }
    tmGo(+r.value);
  });
  r.addEventListener("keydown", e => { if (e.key === " "){ e.preventDefault(); tmPlay(); } });
  document.addEventListener("visibilitychange", () => { if (document.hidden && tm.playing) tmStop(); });
  tmSync();
})();

/* ---------------- chart 7: evolução por banda/gênero (linhas acumuladas pela ordem de adição; banda = artista principal) ---------------- */
// as 8 primeiras linhas usam as cores categóricas validadas (versão escura), em ordem fixa; da 9ª em diante
// (dá pra marcar todas) as cores são geradas espalhando o matiz. Cada linha mantém a cor enquanto está marcada
const EVO_COLORS = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#008300", "#9085e9", "#e66767"];
// 9 paletas categóricas — uma por preset de tema (ordem: Vermelho, Laranja, Amarelo, Lima, Verde, Ciano, Azul, Roxo, Rosa)
const EVO_PALETTES = [
  ["#e05555","#e07830","#d4c040","#60c860","#4898e0","#a050d0","#d060a8","#40b8c0"], // 0 Vermelho
  ["#e0782a","#e0c038","#c0d840","#40c870","#4080e0","#9040d0","#e04080","#40c8c8"], // 1 Laranja
  ["#d8c030","#e08820","#a0d840","#38b870","#3878d8","#9838d0","#d84888","#38c8c0"], // 2 Amarelo
  ["#80c830","#c8d020","#e08020","#38a870","#3878d8","#9838d0","#d84888","#e05050"], // 3 Lima
  ["#3987e5","#d95926","#199e70","#c98500","#d55181","#008300","#9085e9","#e66767"], // 4 Verde (padrão)
  ["#30b8c8","#3870d0","#70d838","#d0c830","#e07820","#d04080","#9040d0","#e05050"], // 5 Ciano
  ["#3878d8","#30b8d0","#7830d0","#d04080","#d87020","#c0d030","#38b840","#e05050"], // 6 Azul
  ["#9040d0","#c030a0","#3870d8","#30b8c8","#38b840","#d0c030","#e08020","#e05050"], // 7 Roxo
  ["#d040a0","#e05050","#d86020","#3878d8","#30b0c0","#9030c8","#78c030","#c0d030"], // 8 Rosa
];
function getThemePaletteIdx(){
  const h = +(getComputedStyle(document.documentElement).getPropertyValue('--h').trim()) || 153;
  const hues = [0, 25, 50, 100, 153, 185, 210, 265, 320];
  let best = 4, bestDist = 999;
  hues.forEach((ph, i) => {
    const dist = Math.abs(((ph - h + 180 + 360) % 360) - 180);
    if (dist < bestDist){ bestDist = dist; best = i; }
  });
  return best;
}
const EVO_DEFAULT = 10, EVO_TOPS = [1, 3, 5, 10, 25, 50, 100, 250, 500, 750, 1000];
const evoCol = s => { const pal = EVO_PALETTES[getThemePaletteIdx()]; return s < pal.length ? pal[s] : `hsl(${Math.round(((s - pal.length) * 137.5 + 20) % 360)}, 62%, 62%)`; };
const evo = {mode: "band", dyn: {band: null, genre: null}, sel: {band: null, genre: null}, slot: {band: new Map(), genre: new Map()}, list: [], map: new Map(), R: [], N: 0, showPhases: false, phaseCache: null, phaseCfg: {minPct: 0.63, spanLg: 0.0225, spanSm: 0.065, floor: 6}};
const evoName = k => evo.mode === "genre" ? capFirst(k) : k;
const EVO_ABBREVS = {"avenged sevenfold": "A7X"};
const evoAbbr = k => EVO_ABBREVS[k.toLowerCase()] || null;
function evoBuild(R){
  evo.phaseCache = null;
  const sorted = [...R].sort((a, b) => tPos(a) - tPos(b)), idx = new Map();
  if (evo.mode === "genre"){
    /* modo subgênero: acumula pelo nome exato do subgênero, sem categorias pai */
    sorted.forEach((t, posIdx) => {
      for (const [g, w] of getTrackGenres(t)){
        if (!idx.has(g)) idx.set(g, {ix: [], wx: []});
        idx.get(g).ix.push(posIdx); idx.get(g).wx.push(w);
      }
    });
    evo.R = sorted; evo.N = sorted.length;
    evo.full = state.upTo == null ? sorted : rows(true, true, true, false).sort((a, b) => tPos(a) - tPos(b));
    evo.axisN = evo.full.length;
    evo.list = [...idx].map(([k, {ix, wx}]) => ({k, ix, wx, c: wx.reduce((s,w)=>s+w,0)}))
      .sort((a, b) => b.c - a.c || coll.compare(a.k, b.k));
  } else {
    sorted.forEach((t, i) => {
      const keys = t.artist === NI ? [] : (splitArtistsRaw(t.artist).length ? splitArtistsRaw(t.artist) : [t.artist]);
      for (const k of keys) (idx.get(k) || idx.set(k, {ix: [], wx: null}).get(k)).ix.push(i);
    });
    evo.R = sorted; evo.N = sorted.length;
    evo.full = state.upTo == null ? sorted : rows(true, true, true, false).sort((a, b) => tPos(a) - tPos(b));
    evo.axisN = evo.full.length;
    evo.list = [...idx].map(([k, {ix}]) => ({k, ix, wx: null, c: ix.length}))
      .sort((a, b) => b.c - a.c || coll.compare(a.k, b.k));
  }
  evo.map = new Map(evo.list.map(s => [s.k, s]));
  evoSel(); evoApplyDyn();
}
/* "Top N" é dinâmico: as linhas mostradas são as N maiores NO MOMENTO (na máquina do tempo mudam conforme o gráfico
   avança), e não as N maiores do final. Escolher/tirar uma linha à mão, ou clicar em "Fixar top", congela a escolha */
function evoApplyDyn(){
  const m = evo.mode, n = evo.dyn[m]; if (!n || !evo.sel[m]) return;
  const want = evo.list.slice(0, n).map(s => s.k), wantSet = new Set(want);
  for (const k of [...evo.sel[m]]) if (!wantSet.has(k)) evoDel(k);
  for (const k of want) if (!evo.sel[m].has(k)) evoAdd(k);
}
function evoAdd(k){
  const m = evo.mode, used = new Set();
  for (const [kk, s] of evo.slot[m]) if (evo.map.has(kk)) used.add(s);
  let s = 0; while (used.has(s)) s++;
  evo.sel[m].add(k); evo.slot[m].set(k, s); return true;
}
function evoDel(k){ evo.sel[evo.mode].delete(k); evo.slot[evo.mode].delete(k); }
function evoTop(n){ const m = evo.mode; evo.sel[m] = new Set(); evo.slot[m] = new Map(); evo.dyn[m] = n; evo.list.slice(0, n).forEach(s => evoAdd(s.k)); }
function evoReset(){ evoTop(EVO_DEFAULT); }
function evoSel(){ if (!evo.sel[evo.mode]) evoReset(); return evo.sel[evo.mode]; }
const evoColor = k => evoCol(evo.slot[evo.mode].get(k));
const EVO_SPLIT = 25;
const evoOptHtml = s => { const on = evoSel().has(s.k); const cnt = s.wx ? Math.round(s.c) : s.c; return `<button type="button" class="evo-opt${on ? " on" : ""}" data-k="${esc(s.k)}" aria-pressed="${on}"${on ? ` style="--sc:${evoColor(s.k)}"` : ""}>${on ? "<i></i>" : ""}${esc(evoName(s.k))}<em>${cnt}</em></button>`; };
let _evoHidden = []; // itens cortados pelas 2 linhas + singles — atualizado em evoPanels
let _panelInsTopics = new Set(); // panelCard topics que existem em alguma regra — atualizado em buildCards
let _panelScrollY = 0;    // scroll do painel salvo ao sair
let _insightsScrollY = 0; // scroll de insights salvo ao sair
function openEvoSingles(){
  const word = evo.mode === "band" ? "Artistas" : "Subgêneros";
  const body = document.createElement("div");
  body.innerHTML = `<p class="mdesc">${word} que ficaram fora da lista principal — os que não couberam nas primeiras linhas e os com só 1 faixa. Clique para ligar ou desligar a linha no gráfico.</p>
    <input type="search" id="evs-q" placeholder="Buscar…" aria-label="Buscar" style="width:100%;max-width:340px;border:1px solid var(--line-2);background:hsla(var(--h),55%,9%,.8);color:var(--ink);font:500 13px var(--body);padding:9px 12px;border-radius:12px;outline:none">
    <div class="evo-opts big" id="evs-list"></div>`;
  const md = openModal({title: `${word} ocultos`, body, size: "md"});
  const list = md.m.querySelector("#evs-list"), inp = md.m.querySelector("#evs-q");
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    const pool = _evoHidden.length ? _evoHidden : evo.list.filter(s => s.c === 1);
    list.innerHTML = pool.filter(s => !q || _evoN(evoName(s.k)).includes(q)).map(evoOptHtml).join("") || `<span class="muted" style="font-size:var(--fs-sm)">Nada encontrado.</span>`;
  };
  list.addEventListener("click", e => { const b = e.target.closest(".evo-opt"); if (b){ evoToggle(b.dataset.k); draw(); } });
  inp.addEventListener("input", draw);
  draw();
}
function evoPanels(){
  const sel = evoSel();
  const _evoN=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""); const q = _evoN($("#evo-q").value.trim());
  // com mais de 25 bandas/gêneros, os de 1 faixa só saem da lista (ficam atrás do botão/modal) enquanto não há busca
  const split = evo.list.length > EVO_SPLIT, singles = split ? evo.list.filter(s => s.c === 1) : [];
  const opts = evo.list.filter(s => q ? _evoN(evoName(s.k)).includes(q) : !split || s.c > 1);
  $("#evo-opts").innerHTML = opts.map(evoOptHtml).join("") || `<span class="muted" style="font-size:var(--fs-sm)">Nada encontrado.</span>`;
  const optsEl = $("#evo-opts"), sb = $("#evo-singles"), row = $("#evo-singles-row");
  requestAnimationFrame(() => {
    const allBtns = [...optsEl.querySelectorAll(".evo-opt")];
    if (!allBtns.length){ _evoHidden = evo.list.filter(s => !sel.has(s.k)); const total = _evoHidden.length; row.style.display = total ? "" : "none"; $("#evo-singles-x").style.display = "none"; const word2 = evo.mode === "band" ? "artistas" : "subgêneros"; sb.textContent = `Ver os ${total} ${word2} ocultos`; return; }
    const firstH = allBtns[0].offsetHeight;
    const twoRowCut = (firstH + 6) * 2; // offsetTop onde começa a 3ª linha
    const overflowBtns = allBtns.filter(b => b.offsetTop >= twoRowCut);
    const overflowKeys = new Set(overflowBtns.map(b => b.dataset.k));
    overflowBtns.forEach(b => b.remove());
    _evoHidden = evo.list.filter(s => !sel.has(s.k));
    const total = _evoHidden.length;
    row.style.display = total ? "" : "none";
    $("#evo-singles-x").style.display = "none";
    const word = evo.mode === "band" ? "artistas" : "subgêneros";
    sb.textContent = `Ver os ${total} ${word} ocultos`;
  });
  $("#evo-what").textContent = evo.mode === "band" ? "banda" : "subgênero";
  $("#evo-hint").textContent = `${evo.list.length} ${evo.mode === "band" ? "bandas/artistas" : "subgêneros"} · acumulado de faixas pela ${_plFilterName && !_plOrderByAdded ? "ordem da playlist" : "ordem de adição"}`;
  document.querySelectorAll("#evo-mode button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === evo.mode));
  // atalhos "Top N": só os que cabem nesta playlist (N menor que o total de bandas/gêneros); "Todas" mostra o total.
  // O atalho fica marcado quando as linhas escolhidas são exatamente as N maiores
  const total = evo.list.length, cur = [...sel].filter(k => evo.map.has(k));
  const isTop = n => cur.length === Math.min(n, total) && evo.list.slice(0, n).every(s => sel.has(s.k));
  $("#evo-tops").innerHTML = [...EVO_TOPS.filter(n => n < total).map(n => `<button type="button" data-n="${n}" aria-pressed="${isTop(n)}">Top ${n}</button>`),
    ...(total ? [`<button type="button" data-n="all" aria-pressed="${isTop(total)}">Todas · ${total}</button>`] : [])].join("");
  const trg = $("#evo-tops-trg"); if (trg){ const active = EVO_TOPS.find(n => n < total && isTop(n)); const lbl = active ? `Top ${active}` : (isTop(total) ? "Todas" : "Exibir"); trg.firstChild.textContent = lbl; }
}
function evoToggle(k){
  evo.dyn[evo.mode] = null;   // escolha manual: deixa de acompanhar o top
  if (evoSel().has(k)) evoDel(k);
  else evoAdd(k);
  evoPanels(); drawEvo();
}
const evoPin = (() => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "gbtn"; b.hidden = true; b.setAttribute("aria-pressed", "false");
  b.textContent = "Fixar top"; b.title = "Congela as linhas que estão no gráfico agora, mesmo com a máquina do tempo andando";
  b.addEventListener("click", () => {
    const pinned = b.getAttribute("aria-pressed") === "true";
    if (pinned) {
      // desafixar: retoma o top dinâmico salvo
      const n = b._savedDyn;
      b._savedDyn = null;
      b.setAttribute("aria-pressed", "false");
      b.textContent = "Fixar top";
      if (n != null) { evo.dyn[evo.mode] = n; evoTop(n); }
      evoPanels(); drawEvo();
    } else {
      // fixar: congela a seleção atual
      b._savedDyn = evo.dyn[evo.mode];
      evo.dyn[evo.mode] = null;
      b.setAttribute("aria-pressed", "true");
      b.textContent = "Top fixado";
      toast("Top fixado: as linhas não mudam mais com o tempo.");
      evoPanels(); drawEvo();
    }
  });
  const row = $("#evo-tops"); if (row) (row.closest(".dtool-grp") || row).insertAdjacentElement("afterend", b);
  return b;
})();
function drawEvo(){
  const box = $("#evo"); if (!box) return;
  evoPin.hidden = state.upTo == null;
  // se o dyn voltou (usuário escolheu Top N manualmente), desmarca o pin
  if (evo.dyn[evo.mode] != null && evoPin.getAttribute("aria-pressed") === "true") {
    evoPin.setAttribute("aria-pressed", "false"); evoPin.textContent = "Fixar top"; evoPin._savedDyn = null;
  }
  const W = box.clientWidth, N = evo.N;
  if (!evo.list.length){ box.innerHTML = `<p class="none">${evo.mode === "genre" ? "Ainda não há subgêneros. Use o botão Gênero IA para classificar as faixas." : "Sem dados para este recorte."}</p>`; return; }
  if (!W) return;
  const shown = [...evoSel()].filter(k => evo.map.has(k)).sort((a, b) => evo.slot[evo.mode].get(a) - evo.slot[evo.mode].get(b));
  if (!shown.length){ box.innerHTML = `<p class="none">Nenhuma linha ativa. Escolha ${evo.mode === "genre" ? "subgêneros" : "bandas"} nos botões acima.</p>`; return; }
  const H = 420, L = 38, Rm = Math.round(Math.min(160, Math.max(60, W * 0.22))), Tp = 14, Bt = 26;   // margem da direita comporta os rótulos empurrados
  // durante a animação o eixo escala pro track atual (gráfico "estica"); fora dela mantém o tamanho total
  const NA = state.upTo == null ? Math.max(N, evo.axisN || N) : N;
  const X = i => L + (NA <= 1 ? 0 : i / (NA - 1)) * (W - L - Rm);
  const cum = shown.map(k => {
    const s = evo.map.get(k);
    if (s.wx){
      /* modo gênero: acumula pesos (Float32Array) */
      const a = new Float32Array(N); let p = 0, c = 0;
      for (let i = 0; i < N; i++){ while (p < s.ix.length && s.ix[p] === i){ c += s.wx[p]; p++; } a[i] = c; }
      return a;
    }
    const ix = s.ix, a = new Int32Array(N); let p = 0, c = 0;
    for (let i = 0; i < N; i++){ if (p < ix.length && ix[p] === i){ c++; p++; } a[i] = c; }
    return a;
  });
  const mx = Math.max(1, ...cum.map(a => a[N - 1]));
  const raw = mx / 4, pow = Math.pow(10, Math.floor(Math.log10(raw))), step = Math.max(1, [1, 2, 5, 10].map(m => m * pow).find(s => s >= raw));
  const top = Math.ceil(mx / step) * step;
  const Y = v => Tp + (1 - v / top) * (H - Tp - Bt);
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução acumulada de faixas por ${evo.mode === "band" ? "banda" : "subgênero"}, pela ${_plFilterName && !_plOrderByAdded ? "ordem da playlist" : "ordem de adição"}">`;
  // Phase stripes — only when the toggle is on
  if (evo.showPhases) {
    const PHASE_MIN_PCT = evo.phaseCfg.minPct;
    // N<100: usa spanSm; N>=100: decai suavemente de spanSm→spanLg conforme N cresce (escala 100/N), piso em spanLg
    const spanPct = N < 100 ? evo.phaseCfg.spanSm : Math.max(evo.phaseCfg.spanLg, evo.phaseCfg.spanSm * (100 / N));
    const PHASE_MIN_SPAN = Math.max(evo.phaseCfg.floor, Math.ceil(N * spanPct));
    const cacheKey = shown.slice().sort().join("|") + ":" + N;
    if (!evo.phaseCache || evo.phaseCache.key !== cacheKey) {
      const intervals = [];
      for (const k of shown) {
        const s = evo.map.get(k); if (!s || !s.ix || !s.ix.length) continue;
        const p = Array.from(s.ix).sort((a, b) => a - b);
        const m = p.length; if (m < 2) continue;
        const valid = [];
        for (let l = 0; l < m; l++) {
          // start r at the first index where span is large enough
          let r = l + 1;
          while (r < m && p[r] - p[l] + 1 < PHASE_MIN_SPAN) r++;
          for (; r < m; r++) {
            const count = r - l + 1, span = p[r] - p[l] + 1;
            const density = count / span;
            if (density > PHASE_MIN_PCT) valid.push({start: p[l], end: p[r], count, density});
          }
        }
        if (!valid.length) continue;
        // keep largest non-overlapping intervals (greedy by count then span)
        valid.sort((a, b) => b.count - a.count || (b.end - b.start) - (a.end - a.start));
        const picked = [];
        for (const iv of valid) {
          if (picked.some(c => c.start <= iv.end && c.end >= iv.start)) continue;
          const kIn = p.filter(pos => pos >= iv.start && pos <= iv.end);
          const span = iv.end - iv.start + 1;
          const WIN = Math.max(3, Math.ceil(span * 0.25));
          const N_STOPS = 7;
          const rawDens = Array.from({length: N_STOPS}, (_, i) => {
            const center = iv.start + (span - 1) * i / (N_STOPS - 1);
            const wS = Math.max(iv.start, Math.round(center - WIN / 2));
            const wE = Math.min(iv.end,   Math.round(center + WIN / 2));
            const cnt = kIn.filter(x => x >= wS && x <= wE).length;
            return cnt / (wE - wS + 1);
          });
          const maxD = Math.max(...rawDens), minD = Math.min(...rawDens);
          const dRange = maxD - minD;
          const gradStops = rawDens.map((d, i) => ({
            pct: (i / (N_STOPS - 1) * 100).toFixed(1),
            norm: dRange > 0.05 ? (d - minD) / dRange : 1
          }));
          picked.push({key: k, start: iv.start, end: iv.end, count: iv.count, density: iv.density, gradStops});
        }
        intervals.push(...picked);
      }
      intervals.sort((a, b) => a.start - b.start);
      evo.phaseCache = {key: cacheKey, intervals};
    }
    const phaseStyle = 'personalizado';
    const phasePts = (ph) => { const j = shown.indexOf(ph.key); if (j < 0) return null; const a = cum[j], end = Math.min(ph.end, N-1); const pts = []; for (let i = ph.start; i <= end; i++) pts.push([X(i), Y(a[i])]); return pts.length >= 2 ? pts : null; };
    const _bgLum = (() => { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.fillStyle = getComputedStyle(document.documentElement).backgroundColor || '#121212'; x.fillRect(0,0,1,1); const d = x.getImageData(0,0,1,1).data; return 0.2126*(d[0]/255)**2.2 + 0.7152*(d[1]/255)**2.2 + 0.0722*(d[2]/255)**2.2; })();
    const _colLum = (css) => { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d'); x.fillStyle = css; x.fillRect(0,0,1,1); const d = x.getImageData(0,0,1,1).data; return 0.2126*(d[0]/255)**2.2 + 0.7152*(d[1]/255)**2.2 + 0.0722*(d[2]/255)**2.2; };
    const _phaseTextCol = (col, op) => { const bl = _colLum(col) * op + _bgLum * (1 - op); return bl > 0.179 ? '#000' : '#fff'; };
    const phaseLabel = (ph, cx, labelY) => { const stripeW = Math.max(1, X(Math.min(ph.end, N-1)) - X(ph.start)); if (stripeW <= 8) return ''; const charW = 6.2, availW = stripeW, abbr = evoAbbr(ph.key), words = ph.key.split(/\s+/); let raw = ''; for (const word of words) { const c = raw ? raw + ' ' + word : word; if (c.length * charW <= availW) raw = c; else break; } if (!raw && abbr && abbr.length * charW <= availW) raw = abbr; if (!raw) { let pre = ''; for (const ch of (words[0]||'')) { if ((pre+ch).length*charW<=availW) pre+=ch; else break; } raw=pre; } if (!raw) return ''; const lbl = raw.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); return `<text x="${cx}" y="${labelY}" text-anchor="middle" font-size="11" font-family="Manrope,sans-serif" font-weight="800" style="fill:#fff" paint-order="stroke" stroke="rgba(0,0,0,0.75)" stroke-width="3" stroke-linejoin="round">${lbl}</text>`; };
    let phaseDefs = '';
    for (const ph of evo.phaseCache.intervals) {
      const col = evoColor(ph.key); if (!col) continue;
      const opacity = 0.3;
      const px1 = X(ph.start), px2 = X(Math.min(ph.end, N-1));
      const stripeW = Math.max(1, px2 - px1);
      const cx = ((px1 + px2) / 2).toFixed(1);

      if (phaseStyle === 'blocao') {
        const gid = `phg_${ph.start}_${ph.end}_${ph.key.replace(/[^a-z0-9]/gi,'_')}`;
        const opE = opacity * 0.35;
        const stopsStr = ph.gradStops.map(s => `<stop offset="${s.pct}%" stop-color="${col}" stop-opacity="${(opE+(opacity-opE)*Math.pow(s.norm,3)).toFixed(2)}"/>`).join('');
        phaseDefs += `<linearGradient id="${gid}" x1="${px1.toFixed(1)}" y1="0" x2="${px2.toFixed(1)}" y2="0" gradientUnits="userSpaceOnUse">${stopsStr}</linearGradient>`;
        svg += `<rect x="${px1.toFixed(1)}" y="${Tp}" width="${stripeW.toFixed(1)}" height="${H-Tp-Bt}" fill="url(#${gid})" rx="2"/>`;
        svg += phaseLabel(ph, cx, (Tp+11).toFixed(1));

      } else if (phaseStyle === 'ribbon' || phaseStyle === 'glow') {
        const pts = phasePts(ph); if (!pts) continue;
        const halfW = Math.round(10 + (ph.density - 0.63) / 0.37 * 12);
        let d = `M${pts[0][0].toFixed(1)},${(pts[0][1]-halfW).toFixed(1)}`;
        for (const [x,y] of pts.slice(1)) d += ` L${x.toFixed(1)},${(y-halfW).toFixed(1)}`;
        for (let i = pts.length-1; i >= 0; i--) d += ` L${pts[i][0].toFixed(1)},${(pts[i][1]+halfW).toFixed(1)}`;
        d += ' Z';
        if (phaseStyle === 'glow') {
          const fid = `phf_${ph.start}_${ph.end}`;
          phaseDefs += `<filter id="${fid}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="6"/></filter>`;
          svg += `<path d="${d}" fill="${col}" opacity="${Math.min(0.55, opacity*2).toFixed(2)}" filter="url(#${fid})"/>`;
        }
        svg += `<path d="${d}" fill="${col}" opacity="${opacity.toFixed(2)}"/>`;
        const peakY = Math.max(Tp+11, Math.min(...pts.map(([,y])=>y)) - halfW - 4);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));

      } else if (phaseStyle === 'arco') {
        const pts = phasePts(ph); if (!pts) continue;
        const baseY = H - Bt;
        let d = `M${pts[0][0].toFixed(1)},${baseY}`;
        for (const [x,y] of pts) d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
        d += ` L${pts[pts.length-1][0].toFixed(1)},${baseY} Z`;
        const gid = `pha_${ph.start}_${ph.end}_${ph.key.replace(/[^a-z0-9]/gi,'_')}`;
        phaseDefs += `<linearGradient id="${gid}" x1="${px1.toFixed(1)}" y1="0" x2="${px2.toFixed(1)}" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${col}" stop-opacity="0"/><stop offset="50%" stop-color="${col}" stop-opacity="${opacity.toFixed(2)}"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient>`;
        svg += `<path d="${d}" fill="url(#${gid})"/>`;
        const peakY = Math.max(Tp+11, pts[pts.length-1][1] - 4);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));

      } else if (phaseStyle === 'faixa') {
        // faixa simples no topo
        const stripH = 6;
        const fid = `phfx_${ph.start}_${ph.end}`;
        phaseDefs += `<filter id="${fid}" x="-20%" y="-80%" width="140%" height="400%"><feGaussianBlur stdDeviation="4"/></filter>`;
        svg += `<rect x="${px1.toFixed(1)}" y="0" width="${stripeW.toFixed(1)}" height="${stripH}" fill="${col}" opacity="${Math.min(0.5, opacity*2).toFixed(2)}" filter="url(#${fid})"/>`;
        svg += `<rect x="${px1.toFixed(1)}" y="0" width="${stripeW.toFixed(1)}" height="${stripH}" fill="${col}" opacity="${opacity.toFixed(2)}"/>`;
        svg += phaseLabel(ph, cx, (stripH + 10).toFixed(1));

      } else if (phaseStyle === 'personalizado') {
        const pts = phasePts(ph); if (!pts) continue;
        const stripH = 12;
        // — glow na linha: segue o path mas clipado na largura do intervalo
        let dLine = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
        for (const [x,y] of pts.slice(1)) dLine += ` L${x.toFixed(1)},${y.toFixed(1)}`;
        const gcid = `phgc_${ph.start}_${ph.end}`;
        const gfid = `phgg_${ph.start}_${ph.end}`;
        const _hc = document.createElement('canvas'); _hc.width = _hc.height = 1;
        const _hx = _hc.getContext('2d'); _hx.fillStyle = col; _hx.fillRect(0,0,1,1);
        const _hd = _hx.getImageData(0,0,1,1).data;
        const _r = _hd[0]/255, _g = _hd[1]/255, _b = _hd[2]/255;
        const _mx = Math.max(_r,_g,_b), _mn = Math.min(_r,_g,_b), _dl = _mx - _mn;
        let _hue = 0;
        if (_dl > 0) { if (_mx===_r) _hue=(((_g-_b)/_dl)%6+6)%6*60; else if (_mx===_g) _hue=((_b-_r)/_dl+2)*60; else _hue=((_r-_g)/_dl+4)*60; }
        const _isYellow = _hue >= 25 && _hue <= 75;
        const _isPink   = _hue >= 300 || _hue <= 15;
        const _strokeW  = 8;
        const _blur     = 2;
        const _op       = _isYellow ? 0.75 : _isPink ? 0.82 : 0.55;
        phaseDefs += `<filter id="${gfid}" x="-10%" y="-150%" width="120%" height="400%"><feGaussianBlur stdDeviation="${_blur}"/></filter>`;
        phaseDefs += `<clipPath id="${gcid}"><rect x="${px1.toFixed(1)}" y="0" width="${stripeW.toFixed(1)}" height="${H}"/></clipPath>`;
        svg += `<path d="${dLine}" fill="none" stroke="${col}" stroke-width="${_strokeW}" stroke-opacity="${_op}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${gfid})" clip-path="url(#${gcid})"/>`;
        // — cortina: do fundo da faixa até a linha da banda (segue o path, não ultrapassa)
        const bottomY = Math.max(...pts.map(([,y]) => y));
        const cid = `phfc_${ph.start}_${ph.end}_${ph.key.replace(/[^a-z0-9]/gi,'_')}`;
        phaseDefs += `<linearGradient id="${cid}" x1="0" y1="${stripH}" x2="0" y2="${bottomY}" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${col}" stop-opacity="${(opacity*0.9).toFixed(2)}"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient>`;
        let dc = `M${px1.toFixed(1)},${stripH} L${px2.toFixed(1)},${stripH}`;
        for (let i = pts.length - 1; i >= 0; i--) dc += ` L${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)}`;
        dc += ' Z';
        svg += `<path d="${dc}" fill="url(#${cid})"/>`;
        // — faixa principal no topo (sem borda arredondada, cor sólida)
        const lfid = `phlg_${ph.start}_${ph.end}`;
        phaseDefs += `<filter id="${lfid}" x="-25%" y="-80%" width="150%" height="400%"><feGaussianBlur stdDeviation="5"/></filter>`;
        svg += `<rect x="${px1.toFixed(1)}" y="0" width="${stripeW.toFixed(1)}" height="${stripH}" fill="${col}" opacity="${Math.min(0.55, opacity*2.2).toFixed(2)}" filter="url(#${lfid})"/>`;
        svg += `<rect x="${px1.toFixed(1)}" y="0" width="${stripeW.toFixed(1)}" height="${stripH}" fill="${col}" opacity="${opacity.toFixed(2)}"/>`;
        svg += phaseLabel(ph, cx, (stripH - 2).toFixed(1));

      } else if (phaseStyle === 'espessa') {
        // linha da banda fica grossa durante o intervalo
        const pts = phasePts(ph); if (!pts) continue;
        const sw = (3 + (ph.density - 0.63) / 0.37 * 9).toFixed(1);
        let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
        for (const [x,y] of pts.slice(1)) d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
        svg += `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-opacity="${opacity.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
        const peakY = Math.max(Tp+11, Math.min(...pts.map(([,y])=>y)) - 6);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));

      } else if (phaseStyle === 'pontos') {
        // bolões semi-transparentes em cada track da banda no intervalo
        const j = shown.indexOf(ph.key); if (j < 0) continue;
        const a = cum[j];
        const r = (3 + (ph.density - 0.63) / 0.37 * 5).toFixed(1);
        const ixArr = Array.from(evo.map.get(ph.key).ix).filter(i => i >= ph.start && i <= ph.end && i < N);
        for (const i of ixArr) svg += `<circle cx="${X(i).toFixed(1)}" cy="${Y(a[i]).toFixed(1)}" r="${r}" fill="${col}" opacity="${(opacity * 1.4).toFixed(2)}"/>`;
        const peakY = Math.max(Tp+11, Math.min(...ixArr.map(i => Y(a[i]))) - parseFloat(r) - 4);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));

      } else if (phaseStyle === 'tick') {
        // triângulos na borda superior, um por música da banda no intervalo
        const ixArr = Array.from(evo.map.get(ph.key).ix).filter(i => i >= ph.start && i <= ph.end && i < N);
        for (const i of ixArr) { const tx = X(i).toFixed(1); svg += `<polygon points="${tx},${Tp} ${(X(i)-3).toFixed(1)},${Tp-5} ${(X(i)+3).toFixed(1)},${Tp-5}" fill="${col}" opacity="${(opacity*1.5).toFixed(2)}"/>`; }
        svg += phaseLabel(ph, cx, (Tp + 11).toFixed(1));

      } else if (phaseStyle === 'contorno') {
        // só a borda do blocão — sem preenchimento
        svg += `<rect x="${px1.toFixed(1)}" y="${Tp}" width="${stripeW.toFixed(1)}" height="${H-Tp-Bt}" fill="none" stroke="${col}" stroke-opacity="${(opacity*2).toFixed(2)}" stroke-width="1.5" rx="2"/>`;
        svg += phaseLabel(ph, cx, (Tp + 11).toFixed(1));

      } else if (phaseStyle === 'sombra') {
        // sombra colorida que cai abaixo da linha da banda
        const pts = phasePts(ph); if (!pts) continue;
        const fid = `phsf_${ph.start}_${ph.end}`;
        phaseDefs += `<filter id="${fid}" x="-5%" y="0%" width="110%" height="300%"><feOffset dy="6"/><feGaussianBlur stdDeviation="4"/><feFlood flood-color="${col}" flood-opacity="${opacity.toFixed(2)}" result="c"/><feComposite in="c" in2="SourceGraphic" operator="in"/></filter>`;
        let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
        for (const [x,y] of pts.slice(1)) d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
        svg += `<path d="${d}" fill="none" stroke="${col}" stroke-width="4" stroke-opacity="0" filter="url(#${fid})"/>`;
        // linha da banda mais brilhante no intervalo
        svg += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.5" stroke-opacity="${(opacity*1.8).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"/>`;
        const peakY = Math.max(Tp+11, Math.min(...pts.map(([,y])=>y)) - 6);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));

      } else if (phaseStyle === 'ancora') {
        // linha vertical fina em cada música da banda: histograma de baixo pra cima até a linha
        const j = shown.indexOf(ph.key); if (j < 0) continue;
        const a = cum[j];
        const ixArr = Array.from(evo.map.get(ph.key).ix).filter(i => i >= ph.start && i <= ph.end && i < N);
        const baseY = (H - Bt).toFixed(1);
        for (const i of ixArr) { const lx = X(i).toFixed(1), ly = Y(a[i]).toFixed(1); svg += `<line x1="${lx}" y1="${baseY}" x2="${lx}" y2="${ly}" stroke="${col}" stroke-width="2" stroke-opacity="${(opacity*1.6).toFixed(2)}" stroke-linecap="round"/>`; }
        const peakY = Math.max(Tp+11, Math.min(...ixArr.map(i => Y(a[i]))) - 4);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));

      } else if (phaseStyle === 'base') {
        // preenchimento entre a linha e o eixo zero (contribuição acumulada)
        const pts = phasePts(ph); if (!pts) continue;
        const zeroY = Y(0);
        let d = `M${pts[0][0].toFixed(1)},${zeroY.toFixed(1)}`;
        for (const [x,y] of pts) d += ` L${x.toFixed(1)},${y.toFixed(1)}`;
        d += ` L${pts[pts.length-1][0].toFixed(1)},${zeroY.toFixed(1)} Z`;
        const gid = `phb_${ph.start}_${ph.end}_${ph.key.replace(/[^a-z0-9]/gi,'_')}`;
        phaseDefs += `<linearGradient id="${gid}" x1="0" y1="${Tp}" x2="0" y2="${zeroY.toFixed(1)}" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${col}" stop-opacity="${opacity.toFixed(2)}"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient>`;
        svg += `<path d="${d}" fill="url(#${gid})"/>`;
        const peakY = Math.max(Tp+11, pts[pts.length-1][1] - 4);
        svg += phaseLabel(ph, cx, peakY.toFixed(1));
      }
    }
    if (phaseDefs) svg += `<defs>${phaseDefs}</defs>`;
  }
  for (let v = 0; v <= top; v += step) svg += `<line x1="${L}" x2="${W - Rm}" y1="${Y(v)}" y2="${Y(v)}" stroke="hsla(var(--h),60%,67%,.08)" stroke-dasharray="2 4"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  [0, .25, .5, .75, 1].forEach((f, j, arr) => { const i = Math.round(f * (NA - 1)); svg += `<text x="${X(i)}" y="${H - 6}" text-anchor="${j === 0 ? "start" : j === arr.length - 1 ? "end" : "middle"}">#${tPos(evo.full[i] || evo.R[Math.min(i, N - 1)])}</text>`; });
  const every = Math.max(1, Math.ceil(N / 500));
  // pré-computa pontos e cores para os dois passes
  const lineData = cum.map((a, j) => {
    const pts = []; for (let i = 0; i < N; i += every) pts.push(i); if (pts[pts.length - 1] !== N - 1) pts.push(N - 1);
    return {a, pts, col: evoColor(shown[j]), final: a[N - 1]};
  });
  // 1º passo — linhas: maior count por último (em cima) → banda dominante sempre sobrepõe
  const pathOrd = lineData.map((_, j) => j).sort((a, b) => lineData[a].final - lineData[b].final);
  for (const j of pathOrd) {
    const {a, pts, col} = lineData[j];
    svg += `<path d="M${pts.map(i => `${X(i).toFixed(1)},${Y(a[i]).toFixed(1)}`).join("L")}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  // 2º passo — bolinhas: maior count por último (em cima) → bolinha de quem chegou primeiro domina
  const circOrd = lineData.map((_, j) => j).sort((a, b) => lineData[a].final - lineData[b].final);
  for (const j of circOrd) {
    const {a, col} = lineData[j];
    svg += `<circle cx="${X(N - 1)}" cy="${Y(a[N - 1])}" r="4" fill="${col}" stroke="hsl(var(--h),55%,9%)" stroke-width="2"/>`;
  }
  /* rótulos na ponta das linhas: relaxação iterativa empurra verticalmente com linha-guia fina */
  const CH = 7.5, baseX = X(N - 1) + 9;
  const maxCh = Math.max(1, Math.floor((Rm - 16) / CH));
  const ends = shown.map((k, j) => {
    const nm = String(evoName(k)).trim();
    const count = cum[j][N - 1];
    return {nm, rawY: Y(count), col: evoColor(k), count, k};
  });
  ends.sort((a, b) => a.rawY - b.rawY);
  const endsVis = ends.filter(e => e.count > 1);
  // Inicializa posição e texto de cada rótulo — todos passam pela relaxação
  for (const e of endsVis) {
    const abbr = evoAbbr(e.k), nm = e.nm, first = nm.split(/\s+/)[0] || nm;
    e.lines = [nm.length <= maxCh ? nm : (abbr || (first.length > maxCh ? first.slice(0, maxCh - 1) + "…" : first))];
    e.finalX = baseX; e.finalY = e.rawY;
  }
  // Relaxação iterativa — afasta rótulos que se sobreporiam
  const GAP_MIN = 14, limMin = Tp + 5, limMax = H - Bt - 5;
  const byPos = endsVis.slice().sort((a, b) => a.finalY - b.finalY);
  for (let iter = 0; iter < 80; iter++) {
    let moved = false;
    for (let i = 0; i < byPos.length; i++) {
      for (let j = i + 1; j < byPos.length; j++) {
        const a = byPos[i], b = byPos[j];
        const dy = b.finalY - a.finalY;
        if (Math.abs(dy) < GAP_MIN) {
          const emp = (GAP_MIN - Math.abs(dy)) / 2 + 0.5;
          if (a.count > b.count) { a.finalY -= emp; b.finalY += emp; }
          else if (a.count < b.count) { a.finalY += emp; b.finalY -= emp; }
          else { const dir = dy >= 0 ? 1 : -1; a.finalY -= dir * emp; b.finalY += dir * emp; }
          moved = true;
        }
      }
    }
    byPos.forEach(p => { p.finalY = Math.max(limMin, Math.min(limMax, p.finalY)); });
    if (!moved) break;
  }
  // Render: linha-guia fina primeiro (atrás dos textos), depois os rótulos
  const circX = X(N - 1);
  endsVis.forEach(e => {
    if (Math.abs(e.finalY - e.rawY) > 2)
      svg += `<line x1="${(circX + 5).toFixed(1)}" y1="${e.rawY.toFixed(1)}" x2="${(baseX - 3).toFixed(1)}" y2="${e.finalY.toFixed(1)}" stroke="${e.col}" stroke-width="1" opacity="0.5" stroke-linecap="round"/>`;
  });
  endsVis.forEach(e => {
    const x = e.finalX.toFixed(1), y = (e.finalY + 4).toFixed(1);
    if (e.lines.length === 1) { svg += `<text class="evo-end" x="${x}" y="${y}" style="fill:${e.col}">${esc(e.lines[0])}</text>`; }
    else { svg += `<text class="evo-end" x="${x}" y="${y}" style="fill:${e.col}"><tspan x="${x}" dy="0">${esc(e.lines[0])}</tspan><tspan x="${x}" dy="13">${esc(e.lines[1])}</tspan></text>`; }
  });
  svg += `<g id="evo-hot" style="display:none"><line y1="${Tp}" y2="${H - Bt}" stroke="hsla(var(--h),80%,98%,.35)" stroke-dasharray="3 3"/>${cum.map((a, j) => `<circle r="4.5" fill="${evoColor(shown[j])}" stroke="hsl(var(--h),55%,9%)" stroke-width="2"/>`).join("")}</g>`;
  svg += `<rect id="evo-hit" x="${L}" y="0" width="${W - L - Rm}" height="${H - Bt}" fill="transparent"/></svg>`;
  box.innerHTML = svg;
  const s = box.querySelector("svg"), hot = s.querySelector("#evo-hot"), line = hot.querySelector("line"), dots = [...hot.querySelectorAll("circle")];
  const at = e => {
    const b = s.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W;
    const i = Math.min(N - 1, Math.max(0, Math.round((x - L) / (W - L - Rm) * (NA - 1))));
    hot.style.display = "";
    line.setAttribute("x1", X(i)); line.setAttribute("x2", X(i));
    dots.forEach((d, j) => { d.setAttribute("cx", X(i)); d.setAttribute("cy", Y(cum[j][i])); });
    const t = evo.R[i];
    const rows = shown.map((k, j) => [k, cum[j][i], evoCol(evo.slot[evo.mode].get(k))]).sort((p, q) => q[1] - p[1]);
    showTip(`<div class="eyebrow">Adição #${tPos(t)}</div><div class="t">${esc(t.title)}</div><div class="k"><span>${esc(t.artist)}</span></div>${rows.length ? "<hr>" : ""}
      ${rows.slice(0, 12).map(([k, v, col]) => `<div class="k"><span><i style="display:inline-block;width:10px;height:3px;border-radius:2px;margin-right:7px;vertical-align:middle;background:${col}"></i>${esc(evoName(k))}</span><b>${Math.round(v)}</b></div>`).join("")}${rows.length > 12 ? `<div class="k"><span>+ ${rows.length - 12} linhas</span></div>` : ""}`, e);
  };
  s.addEventListener("pointermove", at);
  s.addEventListener("pointerleave", () => { hot.style.display = "none"; hideTip(); });
}
function renderEvolution(R){ evoBuild(R); if (!tmBusy) evoPanels(); drawEvo(); }
$("#evo-mode").addEventListener("click", e => { const b = e.target.closest("button"); if (!b || b.dataset.m === evo.mode) return; evo.mode = b.dataset.m; evoBuild(rows()); evoPanels(); drawEvo(); });
$("#evo-tops").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; evoTop(b.dataset.n === "all" ? Infinity : +b.dataset.n); evoPanels(); drawEvo(); });
$("#evo-none").addEventListener("click", () => { evo.dyn[evo.mode] = null; evo.sel[evo.mode] = new Set(); evo.slot[evo.mode] = new Map(); evoPanels(); drawEvo(); });
$("#evo-phases").addEventListener("click", () => { evo.showPhases = !evo.showPhases; evo.phaseCache = null; $("#evo-phases").setAttribute("aria-pressed", evo.showPhases); drawEvo(); });
$("#evo-opts").addEventListener("click", e => { const b = e.target.closest(".evo-opt"); if (b) evoToggle(b.dataset.k); });
$("#evo-q").addEventListener("input", evoPanels);
$("#evo-singles").addEventListener("click", openEvoSingles);
$("#evo-singles-x").addEventListener("click", () => { evo.dyn[evo.mode] = null; evo.list.filter(s => s.c === 1).forEach(s => { if (evoSel().has(s.k)) evoDel(s.k); }); evoPanels(); drawEvo(); });

/* ---------------- tabs ---------------- */
const tabs = [...document.querySelectorAll(".tabs button")];
function placePill(){ const on = tabs.find(t => t.getAttribute("aria-selected") === "true"); const p = $(".tabs .pill"); p.style.left = on.offsetLeft + "px"; p.style.width = on.offsetWidth + "px"; }
function showTab(id){
  // Salvar posição da aba atual antes de sair
  const prevIsInsights = !!document.querySelector('#insights.on');
  if (prevIsInsights && id !== "insights") _insightsScrollY = window.scrollY;
  else if (!prevIsInsights && id === "insights") _panelScrollY = window.scrollY;
  tabs.forEach(t => t.setAttribute("aria-selected", t.getAttribute("aria-controls") === id));
  document.querySelectorAll(".tabpanel").forEach(p => p.classList.toggle("on", p.id === id));
  placePill(); hideTip();
  document.title = id === "insights" ? "Dashbeat — Insights" : "Dashbeat — Painel";
  try { history.replaceState(null, "", id === "insights" ? "#insights" : "#"); } catch (e) {}
  if (id === "insights") { window.scrollTo(0, _insightsScrollY); animateInsights(); } else requestAnimationFrame(() => { renderTree(); renderYears(rows()); drawEvo(); window.scrollTo({top: _panelScrollY, behavior: "smooth"}); });
  dispatchEvent(new Event("fx:refresh"));
}
tabs.forEach(t => t.addEventListener("click", () => showTab(t.getAttribute("aria-controls"))));
addEventListener("hashchange", () => {
  const h = location.hash;
  if (h === '#ouvindo-agora' || h === '#meu-top' || h === '#tiers') return;
  showTab(h === "#insights" ? "insights" : "painel");
});
// setTabScroll detecta a aba ativa e salva na variável correta
window.setTabScroll = y => {
  if (document.querySelector('#insights.on')) _insightsScrollY = y;
  else _panelScrollY = y;
};

/* ================= INSIGHTS ENGINE =================
   Every sentence on the Insights tab is written here from rules over the current list,
   so a new or edited playlist produces a different reading. Numbers are always computed. */
let NN = BY_PLAYLIST.length;
function median(a){ if (!a.length) return NaN; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
function blocks(k){ k = Math.max(1, Math.min(k, NN)); const out = []; for (let i = 0; i < k; i++){ const a = Math.floor(i * NN / k), b = Math.floor((i + 1) * NN / k); out.push(BY_PLAYLIST.slice(a, b)); } return out; }
function chapCount(n){ return Math.max(3, Math.min(10, Math.round(1.5 + Math.log2(n / 15)))); }
function chapPos(i, total){ const p = i / Math.max(1, total - 1); return p < 0.33 ? "no início" : p < 0.67 ? "no meio" : "no final"; }
const seedOf = s => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const pickV = (key, arr) => arr[seedOf(key + "|" + NN + "|" + (IS_TOP || "")) % arr.length];
let IS_TOP = "";
const B = s => `<strong>${esc(s)}</strong>`;
const nf = n => fmtInt(n);
const pc0 = (a, b) => pct(a, b, 0), pc1 = (a, b) => pct(a, b, 1);
const decLabel = d => d >= 2000 ? `anos ${d}` : `anos ${String(d).slice(2)}`;
const listPt = arr => arr.length <= 1 ? (arr[0] || "") : arr.slice(0, -1).join(", ") + " e " + arr[arr.length - 1];
const fracWord = f => f >= .45 ? "quase metade" : f >= .3 ? "um terço" : f >= .2 ? "um quarto" : `${Math.round(f * 100)}%`;
const faixas = n => `${nf(n)} faixa${n === 1 ? "" : "s"}`;
const yearsSpan = rs => { const ys = rs.map(r => r.year).filter(y => y !== NI); return ys.length ? [Math.min(...ys), Math.max(...ys)] : [null, null]; };

/* ---------- statistics shared by all rules ---------- */
const NOW_Y = new Date().getFullYear();
function _computeIS(){
  const S = {N: NN};
  S.art = (() => {
    const m = new Map();
    for (const t of _activeT){
      const parts = splitArtists(t.artist), raw = splitArtistsRaw(t.artist);
      parts.forEach((p, i) => {
        if (!m.has(p)) m.set(p, {rs: [], names: new Map()});
        const e = m.get(p);
        e.rs.push(t);
        const disp = raw[i] || t.artist;
        e.names.set(disp, (e.names.get(disp) || 0) + 1);
      });
    }
    return [...m.values()].map(e => ({k: [...e.names].sort((a, b) => b[1] - a[1])[0][0], rs: [...e.rs].sort((a, b) => tPos(a) - tPos(b)), c: e.rs.length}))
      .sort((a, b) => b.c - a.c || coll.compare(a.k, b.k));
  })();
  S.artMap = new Map(S.art.map(a => [a.k, a]));
  S.alb = [...groupBy(_activeT, "album")].map(([k, rs]) => ({k, rs, c: rs.length, sec: sum(rs, r => r.sec), artist: modeOf(rs, "artist").best || rs[0].artist})).sort((a, b) => b.c - a.c || coll.compare(a.k, b.k));
  S.dated = _activeT.filter(t => t.year !== NI);
  S.years = [...groupBy(S.dated, "year")].map(([y, rs]) => ({y, rs, c: rs.length})).sort((a, b) => b.c - a.c || a.y - b.y);
  S.minY = S.dated.length ? Math.min(...S.dated.map(t => t.year)) : null;
  S.maxY = S.dated.length ? Math.max(...S.dated.map(t => t.year)) : null;
  const dm = new Map(); for (const t of S.dated){ const d = Math.floor(t.year / 10) * 10; dm.set(d, (dm.get(d) || 0) + 1); }
  S.dec = [...dm].map(([d, c]) => ({d, c})).sort((a, b) => a.d - b.d);
  S.runs = []; S.albRuns = [];
  if (NN){
    let cur = [_activeByPl[0]], ca = [_activeByPl[0]];
    for (const t of _activeByPl.slice(1)){
      if (t.artist === cur[cur.length - 1].artist) cur.push(t); else { S.runs.push(cur); cur = [t]; }
      const p = ca[ca.length - 1];
      if (t.album === p.album && t.artist === p.artist && t.album !== NI) ca.push(t); else { S.albRuns.push(ca); ca = [t]; }
    }
    S.runs.push(cur); S.albRuns.push(ca);
  }
  S.runsSorted = [...S.runs].sort((a, b) => b.length - a.length || tPos(a[0]) - tPos(b[0]));
  S.collabsOf = name => {
    const nameLC = name.toLowerCase(), others = new Set();
    for (const t of _activeT){ const parts = splitArtists(t.artist); if (parts.length > 1 && parts.includes(nameLC)) parts.forEach(p => { if (p !== nameLC) others.add(p); }); }
    return S.art.filter(a => others.has(a.k.toLowerCase()));
  };
  S.journey = NN >= 30;
  S.chap = S.journey ? blocks(chapCount(NN)) : [];
  return S;
}
let IS = _computeIS();
IS_TOP = IS.art.length ? IS.art[0].k : "";

/* ---------- chapters with names chosen by what happened in each ---------- */
function _computeCHI(){
  const seen = new Set();
  const ch = IS.chap.map((seg, i) => {
    const g = [...groupBy(seg, "artist")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1] || coll.compare(a[0], b[0]));
    const fresh = new Set(seg.map(r => r.artist).filter(a => !seen.has(a))); seg.forEach(r => seen.add(r.artist));
    return {i, seg, g, top: g[0], share: g[0][1] / seg.length, arts: g.length, fresh: fresh.size, yr: median(seg.filter(r => r.year !== NI).map(r => r.year))};
  });
  const maxArts = Math.max(0, ...ch.map(c => c.arts)), used = new Set();
  ch.forEach((c, i) => {
    let name;
    if (i === 0) name = "A porta de entrada";
    else if (i === ch.length - 1 && c.share >= .3) name = `Era ${c.top[0]}`;
    else if (c.share >= .35) name = `A febre ${c.top[0]}`;
    else if (i === 1 && c.arts >= ch[0].arts * 1.5) name = "A expansão";
    else if (c.arts === maxArts) name = "Exploração máxima";
    else if (c.share < .2) name = "Transição";
    else if (i === ch.length - 1) name = "O agora";
    else name = `${c.top[0]} em alta`;
    if (used.has(name)) name = ["Novos ares", "A virada", "Mistura", "Respiro"][i % 4];
    used.add(name); c.name = name;
  });
  return ch;
}
let CHI = _computeCHI();

/* ---------- 5-step oklch shade scale ---------- */
const SH5 = [[.35,.10],[.47,.13],[.59,.15],[.71,.12],[.85,.07]].map(([l,c]) => `oklch(from hsl(var(--h) 60% 64%) ${l} ${c} h)`);
const SHt = ['#fff','#fff','#fff','#000','#000'];

/* ---------- small visual builders (HTML strings) ---------- */
const V = {
  decades(){
    if (!IS.dec.length) return "";
    const mx = Math.max(...IS.dec.map(d => d.c));
    return `<div class="viz decades">${IS.dec.map(({d, c}) => `<div><b>${c}</b><i data-h="${(c / mx) * 100}" class="${c === mx ? "pk" : ""}"></i><span>${String(d).slice(2)}s</span></div>`).join("")}</div>`;
  },
  topAlb(list){
    const mx = list[0].c;
    return list.map(a => `<div class="sb" style="margin:8px 0"><div class="l" style="display:flex;justify-content:space-between;gap:12px;font-size:var(--fs-md)"><span>${esc(a.k)} <span style="color:var(--ink-3)">· ${esc(a.artist)}</span></span><em style="font-style:normal;color:var(--ink-2);white-space:nowrap">${faixas(a.c)}</em></div>
      <div style="height:6px;border-radius:6px;background:hsla(var(--h),60%,67%,.08);margin-top:5px;overflow:hidden"><i data-w="${(a.c / mx) * 100}" style="display:block;height:100%;width:0;border-radius:6px;background:var(--accent-fill);transition:width 1.1s cubic-bezier(.2,.75,.15,1)"></i></div></div>`).join("");
  },
  stack(seg, tot = NN){
    return `<div class="stack">${seg.filter(s => s[0] > 0).map(([n, c]) => `<i style="background:${c};flex-grow:0" data-g="${n}"></i>`).join("")}</div>
      <div class="legend">${seg.filter(s => s[0] > 0).map(([n, c, l]) => `<span><i style="background:${c}"></i>${l} · ${n} (${pc1(n, tot)})</span>`).join("")}</div>`;
  },
  bars(rows, max){
    return rows.map(([label, sub, v]) => `<div class="hrow"><div class="hl"><span>${esc(label)} <em>${esc(sub)}</em></span><b>${v}</b></div><div class="ht"><i style="width:${Math.max(2, v / max * 100)}%"></i></div></div>`).join("");
  },
  decComp(arts){
    const decs = IS.dec.map(d => d.d).slice(-5), shade = SH5.slice(-decs.length), shTxt = SHt.slice(-decs.length);
    return arts.map(a => {
      const rs = a.rs.filter(t => t.year !== NI);
      const seg = decs.map(d => rs.filter(t => Math.floor(t.year / 10) * 10 === d).length);
      return `<div class="drow"><span class="dn">${esc(a.k)}</span><div class="dbar">${seg.map((v, i) => v ? `<i style="flex:${v};background:${shade[i]};color:${shTxt[i]}" title="${decs[i]}s: ${v}">${rs.length && v / rs.length >= .14 ? v : ""}</i>` : "").join("")}</div></div>`;
    }).join("") + `<div class="lg">${decs.map((d, i) => `<span><i style="background:${shade[i]}"></i>${String(d).slice(2)}s</span>`).join("")}<span class="r">faixas por década de lançamento</span></div>`;
  },
  strips(names){
    const bounds = IS.chap.slice(1).map(seg => tPos(seg[0]) - 1);
    return names.map(nm => {
      const a = IS.artMap.get(nm); if (!a) return "";
      const ticks = a.rs.map(t => `<rect x="${tPos(t) - 1}" y="0" width="1" height="14" style="fill:var(--accent-fill)"/>`).join("");
      const seps = bounds.map(x => `<rect x="${x}" y="0" width=".6" height="14" fill="hsla(var(--h),80%,98%,.12)"/>`).join("");
      return `<div class="strip"><div class="sl"><span>${esc(nm)}</span><em>#${tPos(a.rs[0])} → #${tPos(a.rs[a.rs.length - 1])} · ${faixas(a.c)}</em></div>
        <svg viewBox="0 0 ${NN} 14" preserveAspectRatio="none" class="strip-svg" aria-hidden="true"><rect width="${NN}" height="14" rx="3" fill="hsla(var(--h),60%,67%,.06)"/>${seps}${ticks}</svg></div>`;
    }).join("") + `<div class="sx"><span>#1</span><span>início → fim</span><span>#${NN}</span></div>`;
  },
  cells(win, a1, a2){
    const col = t => hasBand(t, a1) ? SH5[3] : hasBand(t, a2) ? SH5[1] : "hsla(var(--h),60%,67%,.14)";
    return `<div class="cells">${win.map(t => `<i style="background:${col(t)}" title="#${tPos(t)} ${esc(t.title)} — ${esc(t.artist)}"></i>`).join("")}</div>
      <div class="lg"><span><i style="background:${SH5[3]}"></i>${esc(a1)}</span>${a2 ? `<span><i style="background:${SH5[1]}"></i>${esc(a2)}</span>` : ""}<span><i style="background:hsla(var(--h),60%,67%,.14)"></i>outros</span><span class="r">primeiras ${win.length} adições</span></div>`;
  },
  mbars(vals, labels, cap, tips = []){
    const pm = Math.max(1, ...vals);
    return `<div class="mbars">${vals.map((v, i) => `<div${tips[i] ? ` title="${tips[i]}"` : ""}><b>${v}</b><i style="height:${Math.max(3, v / pm * 56)}px"></i><span>${labels[i]}</span></div>`).join("")}</div><div class="cap2">${cap}</div>`;
  },
  runs(list, cap, vals){
    const display = vals || list.map(r => r.length);
    const rm = Math.max(...display);
    const fmt = vals ? (v => pc0(v * 100, 100)) : (v => v);
    const hdr = vals ? "% das faixas do artista" : "Faixas seguidas";
    return `<div class="pf-h"><span>Artista · posições na playlist</span><b>${hdr}</b></div>` + list.map((r, i) => `<div class="hrow"><div class="hl"><span>${esc(r[0].artist)} <em>#${tPos(r[0])}–${tPos(r[r.length - 1])}</em></span><b>${fmt(display[i])}</b></div><div class="ht"><i style="width:${display[i] / rm * 100}%"></i></div></div>`).join("") + `<div class="cap2">${cap}</div>`;
  },
  dur(rows, max){
    return rows.map(([label, sub, v]) => `<div class="hrow"><div class="hl"><span>${esc(label)} <em>${esc(sub)}</em></span><b>${fmtDur(v)}</b></div><div class="ht"><i style="width:${Math.max(2, v / max * 100)}%"></i></div></div>`).join("");
  },
  pairs(list){
    return `<div class="pairs">${list.map(p => `<div class="pair"><b>${esc(p.title)}</b><span>${esc(p.a.artist)} <em>#${tPos(p.a)}</em></span><i>→</i><span>${esc(p.b.artist)} <em>#${tPos(p.b)}</em></span></div>`).join("")}</div>`;
  },
  disc(){ return `<div id="disc"></div>`; },
  insDonut(label, pct, sub, segs, total){
    // usa <path> arc — sem dasharray, sem bugs de offset
    const r = 62, cx = 76, cy = 76, sw = 13, GAP = 2.5;
    const toRad = d => (d - 90) * Math.PI / 180;
    const pt = d => `${(cx + r * Math.cos(toRad(d))).toFixed(2)},${(cy + r * Math.sin(toRad(d))).toFixed(2)}`;
    let paths = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="hsla(var(--h),60%,67%,.12)" stroke-width="${sw}"/>`;
    let cumDeg = 0;
    for (const [v, c] of segs){
      if (!v) continue;
      const seg = v / total * 360;
      const a0 = cumDeg + GAP / 2, a1 = cumDeg + seg - GAP / 2;
      if (a1 - a0 > 1) paths += `<path d="M${pt(a0)} A${r},${r},0,${seg - GAP > 180 ? 1 : 0},1,${pt(a1)}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
      cumDeg += seg;
    }
    const leg = segs.filter(([v]) => v > 0).map(([v, c, l]) => `<span><i style="background:${c}"></i>${l} · ${pc0(v, total)}</span>`).join("");
    return `<div class="ins-donut"><div class="ins-donut-ring"><svg viewBox="0 0 152 152" aria-hidden="true">${paths}</svg><div class="ins-donut-ctr"><b>${pct}</b><small>${sub}</small></div></div><div class="ins-donut-side"><div class="ins-donut-lbl">${label}</div><div class="ins-donut-leg">${leg}</div></div></div>`;
  }
};
const cleanTitle = s => s.replace(/\s+-\s+(\d{4}\s+)?(remaster(ed)?|remix|live|ao vivo|demo|bonus track|single version|radio edit|mono|stereo).*$/i, "").replace(/\s+\((\d{4}\s+)?(remaster(ed)?|live|ao vivo|bonus\s*track)[^)]*\)$/i, "").replace(/\s+[-–—]\s*from\s+["””"].+$/i, "").trim();

/* ---------- rules ---------- */
/* (definidos aqui em cima porque as regras de insights abaixo já usam coverIgnored ao carregar a página) */
const DUPIGN_KEY = "catalogo-musical:dups-ignored";
const DUPIGN = (() => { try { return new Set(JSON.parse(localStorage.getItem(DUPIGN_KEY) || "[]")); } catch (e) { return new Set(); } })();
const saveDupIgn = () => { try { localStorage.setItem(DUPIGN_KEY, JSON.stringify([...DUPIGN])); } catch (e) {} };
/* "é a mesma música, só outra versão" (ao vivo, remaster, deluxe…): sai das listas como as ignoradas (entra no mesmo DUPIGN, então também
   não conta como cover nem como repetida) e guarda o tipo da versão pra mostrar em "Tratados" */
const VERS_KEY = "catalogo-musical:dups-versions";
const VERS = (() => { try { return JSON.parse(localStorage.getItem(VERS_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveVers = () => { try { localStorage.setItem(VERS_KEY, JSON.stringify(VERS)); } catch (e) {} };
const VERS_LABEL = {live: "versão ao vivo", remaster: "remasterizada / Remix", deluxe: "edição deluxe/especial", bonus: "bonus track", other: "outra versão (acústica, demo, instrumental…)"};
/* "é um cover" confirmado pela pessoa: sai da lista de pendências (vai pra "Tratados") mas NÃO é ignorado, então continua contando como cover nos insights */
const CONF_KEY = "catalogo-musical:dups-confirmed";
const CONF = (() => { try { return new Set(JSON.parse(localStorage.getItem(CONF_KEY) || "[]")); } catch (e) { return new Set(); } })();
const saveConf = () => { try { localStorage.setItem(CONF_KEY, JSON.stringify([...CONF])); } catch (e) {} };
const COVER_IND_KEY = "catalogo-musical:cover-ind";
const COVER_IND = (() => { try { return new Set(JSON.parse(localStorage.getItem(COVER_IND_KEY) || "[]")); } catch(e) { return new Set(); } })();
const saveCoverInd = () => { try { localStorage.setItem(COVER_IND_KEY, JSON.stringify([...COVER_IND])); } catch(e) {} };
const coverIgnored = key => DUPIGN.has("c|" + normC(key));
const RULES = [];
const rule = fn => RULES.push(fn);

// CATÁLOGO · peak year explained by whole albums
rule(() => {
  if (IS.years.length < 3 || IS.years[0].c < 5) return null;
  const pk = IS.years[0], albs = [...groupBy(pk.rs, "album")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1]);
  const top = albs.slice(0, 3), topSum = sum(top, x => x[1]), conc = topSum / pk.c;
  const li = [`<li>${B(`${pk.y} é o pico, com ${faixas(pk.c)}`)}: ${conc >= .6 ? `${nf(topSum)} delas vêm de ${top.length === 1 ? "um único álbum" : `só ${top.length} álbuns`} (${top.map(([a, n]) => `${esc(a)} ${n}`).join(", ")}).` : `distribuídas em ${albs.length} álbuns diferentes, sem um dominante.`}</li>`];
  const p2 = IS.years[1];
  if (p2){
    const a2 = [...groupBy(p2.rs, "album")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1])[0];
    li.push(`<li>${B(`${p2.y} é o segundo pico (${p2.c})`)}${a2[1] / p2.c >= .4 ? `, e ${esc(a2[0])} sozinho responde por ${a2[1]} dessas faixas.` : `, espalhado por vários álbuns.`}</li>`);
  }
  const pd = [...IS.dec].sort((a, b) => b.c - a.c)[0], after = IS.dec.filter(d => d.d > pd.d);
  if (after.length) li.push(after.every(d => d.c < pd.c)
    ? `<li>Depois dos ${decLabel(pd.d)} o volume cai: ${after.map((d, i) => `${B(`${faixas(d.c)} nos ${decLabel(d.d)}`)}`).join(" e ")}.</li>`
    : `<li>O volume se mantém depois dos ${decLabel(pd.d)}: ${after.map(d => `${faixas(d.c)} nos ${decLabel(d.d)}`).join(" e ")}.</li>`);
  return {kind: "cat", theme: 0, score: 90, wide: true,
    title: conc >= .6 ? pickV("peak", ["Os picos de lançamento vêm de álbuns inteiros, não de volume espalhado", "Um ano-pico construído por poucos álbuns"]) : "O ano-pico é espalhado, sem um álbum dominante",
    body: `<ul>${li.join("")}</ul>`, viz: V.decades(), kick: [nf(pk.c), `faixas lançadas em ${pk.y}, o ano-pico do catálogo`]};
});

// CATÁLOGO · who carries the catalogue and who lost strength
rule(() => {
  if (IS.art.length < 3 || !IS.dec.length) return null;
  const [a1, a2] = IS.art, top2 = a1.c + a2.c;
  const lostCut = IS.maxY - 20;
  const lost = IS.art.slice(0, 12).filter(a => a.c >= 5 && a !== a1 && a !== a2).map(a => {
    const [, mx] = yearsSpan(a.rs); const dg = [...groupBy(a.rs.filter(t => t.year !== NI).map(t => ({d: Math.floor(t.year / 10) * 10})), "d")].map(([d, rs]) => [d, rs.length]).sort((x, y) => y[1] - x[1])[0];
    return {a, mx, dg};
  }).filter(x => x.mx !== null && x.mx <= lostCut).slice(0, 3);
  const [lo1, hi1] = yearsSpan(a1.rs), decs1 = new Set(a1.rs.filter(t => t.year !== NI).map(t => Math.floor(t.year / 10)));
  const newest = IS.dated.reduce((m, t) => (t.date > m.date ? t : m), IS.dated[0]);
  const col2 = IS.collabsOf(a2.k);
  const li = [`<li>${B(`${a1.k} lidera com ${faixas(a1.c)} (${pc1(a1.c, NN)})`)}${decs1.size >= 3 ? ` e é o único grande nome com lançamentos em ${decs1.size} décadas (${lo1} a ${hi1}).` : `.`}</li>`,
    `<li>${B(`${a2.k} tem ${a2.c}`)}${newest && newest.artist === a2.k ? `, as faixas mais recentes do catálogo (${newest.year})` : ""}${col2.length ? ` e mais ${col2.length} parceria${col2.length > 1 ? "s" : ""}` : ""}.</li>`];
  if (lost.length) li.push(`<li>${B("Perderam força:")} ${lost.map(({a, mx, dg}) => dg && dg[1] / a.c >= .6 ? `${esc(a.k)} tem ${dg[1]} de ${a.c} faixas nos ${decLabel(dg[0])}` : `${esc(a.k)} para em ${mx}`).join("; ")}.</li>`);
  return {kind: "cat", theme: 1, score: 85, wide: true,
    title: `${a1.k} e ${a2.k} ${top2 / NN >= .2 ? "carregam" : "lideram"} o catálogo${lost.length ? "; os clássicos ficaram no passado" : ""}`,
    body: `<ul>${li.join("")}</ul>`, viz: V.decComp(IS.art.filter(a => a.c >= 3).slice(0, 6)), kick: [nf(top2), `faixas somadas de ${a1.k} e ${a2.k}, ${pc1(top2, NN)} do catálogo`]};
});

// CATÁLOGO · albums that hold the repertoire
rule(() => {
  if (IS.alb.length < 6) return null;
  const k = Math.min(10, IS.alb.length), topK = IS.alb.slice(0, k), s = sum(topK, a => a.c), f = s / NN;
  const top5 = IS.alb.slice(0, 5), own = [...groupBy(top5, "artist")].sort((a, b) => b[1].length - a[1].length)[0];
  const longest = [...IS.alb].filter(a => a.k !== NI).sort((a, b) => b.sec - a.sec)[0];
  const singles = IS.alb.filter(a => a.c === 1).length;
  const li = [];
  if (own && own[1].length >= 2) li.push(`<li>${B(`${own[0]} tem ${own[1].length} dos 5 maiores álbuns`)} (${listPt(own[1].map(a => esc(a.k)))}).</li>`);
  if (longest) li.push(`<li>${B(`${longest.k} é o álbum mais longo`)}: ${faixas(longest.c)} e ${fmtDur(longest.sec)} de duração somada.</li>`);
  if (singles / IS.alb.length >= .2) li.push(`<li>Na outra ponta, ${B(`${singles} dos ${IS.alb.length} álbuns aparecem com uma única faixa`)}: uma cauda longa de singles avulsos.</li>`);
  return {kind: "cat", theme: 3, score: 75, wide: true,
    title: `${k === 10 ? "Dez" : nf(k)} álbuns seguram ${fracWord(f)} do repertório`,
    body: `<ul>${li.join("")}</ul>`, viz: V.topAlb(top5), kick: [pc1(s, NN), `das faixas estão nos ${k} maiores álbuns (${nf(s)} de ${nf(NN)})`]};
});

// CATÁLOGO · concentration
rule(() => {
  if (IS.art.length < 6) return null;
  const c = IS.art.map(a => a.c), top = n => sum(c.slice(0, n), x => x);
  const t5 = top(5), singles = IS.art.filter(a => a.c === 1).length, hhi = sum(c, x => (x / NN) ** 2);
  const seg = [[c[0], SH5[4], "Líder"], [t5 - c[0], SH5[3], "2º ao 5º"], [top(10) - t5, SH5[2], "6º ao 10º"], [NN - top(10), "hsla(var(--h),60%,67%,.16)", `Demais ${Math.max(0, IS.art.length - 10)}`]];
  const f5 = t5 / NN;
  const capTxt = `${singles ? `${singles} dos ${IS.art.length} artistas têm uma faixa só. Peso equivale a ${Math.round(1 / hhi)} artistas de mesmo tamanho (HHI ${Math.round(hhi * 10000)}).` : ""}`;
  const blockSeg = [
    [c[0],         SH5[4], SHt[4], "Líder"],
    [t5 - c[0],    SH5[3], SHt[3], "2º ao 5º"],
    [top(10) - t5, SH5[2], SHt[2], "6º ao 10º"],
    [NN - top(10), "hsla(var(--h),35%,55%,.18)", "var(--ink-2)", `Demais ${Math.max(0, IS.art.length - 10)}`]
  ];
  const segBlocks = `<div class="seg-fill">` +
    blockSeg.map(([cnt, bg, fg, lbl]) =>
      `<div style="flex:${cnt};background:${bg};color:${fg}"><b>${esc(lbl)}</b><span>${nf(cnt)} · ${pc1(cnt, NN)}</span></div>`
    ).join('') + `</div>`;
  return {tech: true, kind: "cat", theme: 4, score: 70, pairWith: "cat-conc",
    title: f5 >= .5 ? "Metade do catálogo está em cinco artistas" : f5 >= .35 ? "Cinco artistas respondem por mais de um terço do catálogo" : "Um catálogo pulverizado entre muitos artistas",
    body: capTxt ? `<p>${capTxt}</p>` : '',
    mvClass: 'mv-top',
    viz: segBlocks, kick: [pc1(t5, NN), `das faixas estão nos 5 maiores artistas (${nf(t5)} de ${nf(NN)})`]};
});

// CATÁLOGO · how recent the catalogue is
rule(() => {
  if (!IS.dated.length || IS.maxY - IS.minY < 8) return null;
  const thr = Math.min(IS.maxY, NOW_Y) - 6, rec = IS.dated.filter(t => t.year >= thr), f = rec.length / NN;
  const who = [...groupBy(rec, "artist")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const ys = []; for (let y = thr; y <= Math.min(IS.maxY, NOW_Y); y++) ys.push(y);
  return {kind: "cat", theme: 0, score: f < .1 || f > .3 ? 62 : 45,
    title: f < .1 ? "Pouca renovação: o catálogo vive de lançamentos antigos" : f > .3 ? "Um catálogo atualizado, cheio de lançamentos recentes" : "Renovação moderada de lançamentos",
    body: `<p>${f < .1 ? "Só" : ""} ${B(faixas(rec.length))} (${pc0(rec.length, NN)}) foram lançadas de ${thr} em diante${who.length ? `, puxadas por ${listPt(who.map(([k, n]) => `${esc(k)} (${n})`))}` : ""}.</p>`,
    viz: V.mbars(ys.map(y => rec.filter(t => t.year === y).length), ys.map(y => "’" + String(y).slice(2)), `faixas por ano de lançamento desde ${thr}`),
    kick: [pc0(rec.length, NN), `das faixas foram lançadas de ${thr} em diante`]};
});

// CATÁLOGO + PLAYLIST · duration extremes vs. order
rule(() => {
  const withDur = _activeT.filter(t => t.sec > 0); if (withDur.length < 10) return null;
  const lo = withDur.reduce((m, t) => t.sec < m.sec ? t : m), hi = withDur.reduce((m, t) => t.sec > m.sec ? t : m), avg = sum(withDur, t => t.sec) / withDur.length;
  const xs = withDur.map(t => tPos(t)), ys = withDur.map(t => t.sec), mx = sum(xs, x => x) / xs.length, my = avg;
  const r = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)), v => v) / Math.sqrt(sum(xs, x => (x - mx) ** 2) * sum(ys, y => (y - my) ** 2) || 1);
  const ratio = hi.sec / lo.sec, rs = r.toLocaleString("pt-BR", {maximumFractionDigits: 2, minimumFractionDigits: 2});
  const durBlocks = [
    [cleanTitle(hi.title), hi.artist, hi.sec, SH5[4], SHt[4]],
    ["Média do catálogo",  faixas(withDur.length), avg, "hsla(var(--h),40%,60%,.22)", "var(--ink-2)"],
    [cleanTitle(lo.title), lo.artist, lo.sec, SH5[1], SHt[1]]
  ];
  const durViz = `<div class="seg-fill">` +
    durBlocks.map(([lbl, sub, v, bg, fg]) =>
      `<div style="flex:${Math.round(v)};background:${bg};color:${fg}"><b>${esc(lbl)}</b><span>${esc(sub)} · ${fmtDur(v)}</span></div>`
    ).join('') + `</div>`;
  return {tech: true, kind: "both", theme: 3, score: 50, mvClass: 'mv-top',
    title: Math.abs(r) < .1 ? "O gosto mudou de banda, não de formato" : r > 0 ? "As faixas ficaram mais longas com o tempo" : "As faixas ficaram mais curtas com o tempo",
    body: `<p>${Math.abs(r) < .1 ? `Os extremos são distantes, mas a duração média não acompanha a ordem de entrada (correlação de ${rs}).` : `A duração acompanha a ordem de entrada (correlação de ${rs}): as adições ${r > 0 ? "recentes são mais longas" : "recentes são mais curtas"}.`}</p>`,
    viz: durViz,
    kick: [`${Math.round(ratio)}×`, `a faixa mais longa dura ${Math.round(ratio)} vezes a mais curta`]};
});

// PLAYLIST · who opened the playlist
rule(() => {
  if (!IS.journey) return null;
  const run = IS.runs[0], a0 = bandsOfRow(run[0])[0], k = run.length, art = IS.artMap.get(a0);
  const later = art.c - k, last = tPos(art.rs[art.rs.length - 1]);
  const win = BY_PLAYLIST.slice(0, Math.min(60, NN));
  const g = [...groupBy(win, "artist")].map(([x, rs]) => [x, rs.length]).sort((a, b) => b[1] - a[1]);
  const second = (g.find(([x]) => x !== a0) || [])[0];
  if (k < 4){
    const w20 = BY_PLAYLIST.slice(0, 20), na = new Set(w20.flatMap(bandsOfRow)).size;
    return {kind: "pl", theme: 1, score: 55, title: "A playlist começou plural", body: `<p>As primeiras ${w20.length} faixas já reuniam ${B(`${na} artistas`)}, sem um dono da abertura.</p>`, viz: V.cells(win, g[0][0], g[1] && g[1][0]), kick: [nf(na), `artistas nas primeiras ${w20.length} adições`]};
  }
  const gone = later <= k / 2;
  return {kind: "pl", theme: 1, score: 80,
    title: gone ? `${a0} abriu a playlist e saiu de cena` : `${a0} abriu a playlist e nunca saiu`,
    body: `<p>${gone ? `Depois da abertura, vieram só ${B(faixas(later))} de ${esc(a0)} em ${nf(NN - k)} adições; a última foi a #${last}.` : `Depois da abertura, ${esc(a0)} seguiu presente: ${B(faixas(later))} a mais, até a #${last}.`}</p>`,
    viz: V.cells(win, a0, second), kick: [`${k}/${k}`, `primeiras faixas da playlist são de ${a0}`]};
});

// PLAYLIST · the catalogue leader that stopped (or that still rules)
rule(() => {
  if (!IS.journey) return null;
  const a1 = IS.art[0], last = tPos(a1.rs[a1.rs.length - 1]), tail = NN - last;
  const myRun = IS.runsSorted.find(r => hasBand(r[0], a1.k)), isBiggest = myRun && IS.runsSorted[0] === myRun;
  if (tail >= Math.max(15, NN * .15)){
    return {kind: "pl", theme: 1, score: 82,
      title: pickV("faded", ["O líder do catálogo ficou no passado", "O maior artista do catálogo parou de crescer"]),
      body: `<p>${myRun && myRun.length >= 5 ? `${esc(a1.k)} tem ${isBiggest ? "a maior maratona da lista" : `uma maratona de ${myRun.length}`} (${B(`${myRun.length} seguidas, #${tPos(myRun[0])} a #${tPos(myRun[myRun.length - 1])}`)}) e depois some.` : `${esc(a1.k)} lidera o total, mas a última faixa entrou na ${B("#" + last)}.`}</p>`,
      viz: V.strips([a1.k]), kick: ["0", `faixas de ${a1.k} nas últimas ${nf(tail)} adições`]};
  }
  const lastCh = CHI[CHI.length - 1], x = lastCh.seg.filter(t => hasBand(t, a1.k)).length;
  if (lastCh.top[0] === a1.k) return {kind: "pl", theme: 1, score: 78, title: `${a1.k} lidera o catálogo e também o agora`,
    body: `<p>O maior artista do catálogo continua dominando as adições recentes: é o artista mais presente no final da playlist.</p>`, viz: V.strips([a1.k]), kick: [nf(x), `das últimas ${lastCh.seg.length} adições são de ${a1.k}`]};
  return null;
});

// PLAYLIST · slow burner
let SLOW = null;
rule(() => {
  if (!IS.journey) return null;
  const cut = Math.round(NN * .78);
  const cands = IS.art.filter(a => a.c >= 8).map(a => {
    const early = a.rs.filter(t => tPos(t) <= cut).length, late = a.c - early;
    return {a, early, late, first: tPos(a.rs[0])};
  }).filter(x => x.first <= NN * .5 && x.late / x.a.c >= .6).sort((x, y) => (y.late - y.early) - (x.late - x.early));
  const c = cands[0]; if (!c) return null;
  SLOW = c.a.k;
  const turn = c.a.rs[c.early] ? tPos(c.a.rs[c.early]) : cut;
  const wait = turn - c.first, waitTxt = wait >= 50 ? `mais de ${Math.floor(wait / 50) * 50}` : nf(wait);
  const run = IS.runsSorted.find(r => hasBand(r[0], c.a.k) && tPos(r[0]) > cut * .9);
  const col = IS.collabsOf(c.a.k).flatMap(x => x.rs).filter(t => tPos(t) > cut).map(t => "#" + tPos(t));
  return {kind: "pl", theme: 2, score: 76,
    title: `${c.a.k} levou ${waitTxt} adições para engrenar`,
    body: `<p>Chegou na #${c.first}, mas teve só ${B(faixas(c.early))} nas primeiras ${nf(cut)} adições${run && run.length >= 5 ? `; depois explodiu, com maratona de ${run.length} (#${tPos(run[0])} a #${tPos(run[run.length - 1])})` : ""}${col.length ? ` e a playlist seguiu a banda até as parcerias (${listPt(col.slice(0, 3))})` : ""}. ${pickV("slow" + c.a.k, ["Foi conversão lenta, não amor à primeira vista.", "Um gosto adquirido, não instantâneo.", ""])}</p>`,
    viz: V.strips([c.a.k]), kick: [`${c.early} → ${c.late}`, `faixas nas primeiras ${nf(cut)} vs. nas últimas ${nf(NN - cut)} adições`]};
});

// PLAYLIST · passions in waves
rule(() => {
  if (!IS.journey) return null;
  const skip = new Set([IS.art[0].k, SLOW]);
  const cands = IS.art.filter(a => a.c >= 8 && !skip.has(a.k)).map(a => {
    const need = Math.max(2, a.c - 1); let best = null;
    for (let i = 0; i + need - 1 < a.rs.length; i++){ const w = tPos(a.rs[i + need - 1]) - tPos(a.rs[i]) + 1; if (!best || w < best.w) best = {w, from: tPos(a.rs[i]), to: tPos(a.rs[i + need - 1])}; }
    return {a, need, ...best};
  }).filter(x => x.w <= NN * .35).sort((x, y) => (y.need / y.w) - (x.need / x.w));
  const c = cands[0]; if (!c) return null;
  const stopped = IS.art.filter(a => a.c >= 6 && !skip.has(a.k) && a.k !== c.a.k && tPos(a.rs[a.rs.length - 1]) <= NN * .7).slice(0, 3);
  return {tech: true, kind: "pl", theme: 2, score: 72,
    title: stopped.length >= 2 ? pickV("waves", ["Cada fase teve um dono, e as ondas não voltam", "Paixões em ondas: intensas e passageiras"]) : `${c.a.k} foi uma febre concentrada`,
    body: `<p>${esc(c.a.k)} ${pickV("wv" + c.a.k, ["foi uma febre concentrada.", "chegou como uma onda."])}${stopped.length ? ` ${stopped.map((a, i) => `${esc(a.k)} parou na #${tPos(a.rs[a.rs.length - 1])}`).join(", ")}.` : ""}</p>`,
    viz: V.strips([c.a.k, ...stopped.map(a => a.k)]), kick: [`${c.need}/${c.a.c}`, `faixas de ${c.a.k} entraram entre #${c.from} e #${c.to}`]};
});

// PLAYLIST · the loyal ones
rule(() => {
  if (NN < 36) return null;
  const bl = blocks(12);
  const cands = IS.art.filter(a => a.c >= 6).map(a => {
    const cov = bl.filter(seg => seg.some(t => hasBand(t, a.k))).length, span = tPos(a.rs[a.rs.length - 1]) - tPos(a.rs[0]);
    let gap = 0, gi = 0; for (let i = 1; i < a.rs.length; i++){ const g = tPos(a.rs[i]) - tPos(a.rs[i - 1]); if (g > gap){ gap = g; gi = i; } }
    return {a, cov, span, gap, back: a.rs.slice(gi).length};
  }).filter(x => x.span >= NN * .6).sort((x, y) => y.cov - x.cov || y.span - x.span).slice(0, 3);
  if (cands.length < 2) return null;
  const arc = [...cands].sort((x, y) => y.span - x.span)[0];
  const ret = [...cands].sort((x, y) => y.gap - x.gap)[0];
  const lastW = NN - tPos(ret.a.rs[ret.a.rs.length - ret.back]) + 1;
  return {kind: "pl", theme: 2, score: 74,
    title: `${cands.length === 3 ? "Três" : "Duas"} bandas atravessam a playlist inteira`,
    body: `<p>${esc(cands[0].a.k)} aparece em ${cands[0].cov} dos 12 trechos${ret.gap >= NN * .2 ? `; ${esc(ret.a.k)} sumiu por ${ret.gap} posições e voltou com ${faixas(ret.back)} nas últimas ${nf(lastW)}` : ""}.</p>`,
    viz: V.strips(cands.map(x => x.a.k)), kick: [nf(arc.span), `posições de arco de ${arc.a.k}, do #${tPos(arc.a.rs[0])} ao #${tPos(arc.a.rs[arc.a.rs.length - 1])}`]};
});

// PLAYLIST · does the taste get newer or older?
rule(() => {
  if (!IS.journey || IS.dated.length < 30) return null;
  const decs = IS.dec.map(d => d.d);
  const pivot = decs.find(d => { const b = IS.dated.filter(t => t.year < d).length / IS.dated.length; return b >= .15 && b <= .85; }) ?? Math.round(median(IS.dated.map(t => t.year)) / 10) * 10;
  const pre = CHI.map(c => c.seg.filter(t => t.year !== NI && t.year < pivot).length);
  const w = Math.min(60, Math.floor(NN / 6));
  const mf = Math.round(median(BY_PLAYLIST.slice(0, w).filter(t => t.year !== NI).map(t => t.year)));
  const ml = Math.round(median(BY_PLAYLIST.slice(-w).filter(t => t.year !== NI).map(t => t.year)));
  const back = pre[pre.length - 1] > pre[pre.length - 2];
  const oldLbl = decLabel(pivot - 10);
  const title = ml > mf + 1 ? (back ? `Menos ${oldLbl} com o tempo, até o passado voltar` : "O gosto ficou mais novo com o tempo") : ml < mf - 1 ? "A playlist foi ficando mais nostálgica" : "O gosto mudou de artista, não de época";
  const backers = back ? [...groupBy(CHI[CHI.length - 1].seg.filter(t => t.year !== NI && t.year < pivot), "artist")].sort((a, b) => b[1].length - a[1].length).slice(0, 3).map(x => esc(x[0])) : [];
  return {kind: "pl", theme: 0, score: 78, title,
    body: `<p>${ml > mf + 1 ? "A mediana do ano de lançamento sobe ao longo da playlist" : ml < mf - 1 ? "A mediana do ano de lançamento cai ao longo da playlist" : "A mediana do ano de lançamento quase não muda"}${backers.length ? `, mas o final da playlist resgata ${listPt(backers)}` : ""}.</p>`,
    viz: V.mbars(pre, CHI.map((_, i) => `${i + 1}`), `faixas lançadas antes de ${pivot}, por parte da playlist`),
    kick: [`${mf} → ${ml}`, `ano mediano de lançamento: primeiras ${w} vs. últimas ${w} adições`]};
});

// PLAYLIST · binge adding
rule(() => {
  if (!IS.journey) return null;
  const big = IS.runs.filter(r => r.length >= 5), inBig = sum(big, r => r.length), f = inBig / NN;
  const ar = [...IS.albRuns].filter(r => r.length >= 5).sort((a, b) => b.length - a.length).slice(0, 7);
  const albTxt = ar.length ? (() => { const g = []; for (const r of ar){ const last = g[g.length - 1]; if (last && last.n === r.length) last.names.push(r[0].album); else g.push({n: r.length, names: [r[0].album]}); } return g.map(x => `${listPt(x.names.map(esc))} (${x.n}${x.names.length > 1 ? " cada" : " seguidas"})`).join(", "); })() : "";
  const top = IS.runsSorted; if (!top.length || top[0].length < 3) return null;
  const artTotals = new Map(); MT.forEach(t => artTotals.set(t.artist, (artTotals.get(t.artist) || 0) + 1));
  const byArt = new Map();
  for (const r of top) { const k = r[0].artist; if (!byArt.has(k)) byArt.set(k, []); byArt.get(k).push(r); }
  const grouped = [...byArt.entries()].map(([artist, runs]) => {
    const at = artTotals.get(artist) || runs.reduce((s, r) => s + r.length, 0);
    const blockRuns = runs.filter(r => r.length >= 2);
    const tc = blockRuns.reduce((s, r) => s + r.length, 0);
    // posições ordenadas de TODAS as faixas do artista na playlist
    const allPos = runs.flatMap(r => r.map(t => tPos(t))).sort((a, b) => a - b);
    const n = allPos.length;
    // passo 1 — gravidade entre pares consecutivos; bond decai com faixas alheias entre elas
    const LAMBDA = 0.18, MERGE_MIN = Math.exp(-LAMBDA * 4);
    const parent = Array.from({length: n}, (_, i) => i);
    const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    const unite = (a, b) => { parent[find(a)] = find(b); };
    for (let i = 0; i < n - 1; i++) {
      const bond = Math.exp(-LAMBDA * (allPos[i + 1] - allPos[i] - 1));
      if (bond >= MERGE_MIN) unite(i, i + 1);
    }
    // passo 2 — Union-Find determina k (número de clusters) e rótulo inicial de cada faixa
    const rootSet = new Set(); for (let i = 0; i < n; i++) rootSet.add(find(i));
    const roots = [...rootSet];
    const k = roots.length;
    const rootToCluster = new Map(roots.map((r, ci) => [r, ci]));
    let labels = Array.from({length: n}, (_, i) => rootToCluster.get(find(i)));
    // passo 3 — k-means 1D até convergência (refina os centros de gravidade com k fixo)
    let centers = Array.from({length: k}, (_, ci) => {
      const pts = allPos.filter((_, i) => labels[i] === ci);
      return pts.reduce((s, p) => s + p, 0) / pts.length;
    });
    for (let iter = 0; iter < 100; iter++) {
      const newLabels = allPos.map(p => {
        let best = 0, bestD = Infinity;
        for (let ci = 0; ci < k; ci++) { const d = Math.abs(centers[ci] - p); if (d < bestD) { bestD = d; best = ci; } }
        return best;
      });
      if (newLabels.every((l, i) => l === labels[i])) break;
      labels = newLabels;
      centers = Array.from({length: k}, (_, ci) => {
        const pts = allPos.filter((_, i) => labels[i] === ci);
        return pts.length ? pts.reduce((s, p) => s + p, 0) / pts.length : centers[ci];
      });
    }
    // f1: faixas por cluster (mais = mais denso)
    const f1 = at / k;
    // f2: soma das distâncias de cada faixa ao centro do cluster mais próximo (coesão intra-cluster)
    const f2 = allPos.reduce((s, p, i) => s + Math.abs(centers[labels[i]] - p), 0);
    // f3: soma das distâncias entre clusters consecutivos (dispersão inter-cluster)
    const sortedCenters = [...centers].sort((a, b) => a - b);
    const f3 = sortedCenters.reduce((s, c, i) => i > 0 ? s + (c - sortedCenters[i - 1]) : s, 0);
    // f4: presença total na playlist
    const f4 = at / NN;
    return { artist, runs: blockRuns, allRunsCount: runs.length, clusterCount: k, tc, at, f1, f2, f3, f4 };
  }).filter(x => x.at >= 2);
  if (!grouped.length) return null;
  const mx = [0,1,2,3].map(i => Math.max(...grouped.map(x => [x.f1,x.f2,x.f3,x.f4][i]), 1e-9));
  grouped.forEach(x => { x.score = (x.f1/mx[0] * 25 + (1 - x.f2/mx[1]) * 25 + (1 - x.f3/mx[2]) * 20 + x.f4/mx[3] * 30) / 100; });
  grouped.sort((a, b) => b.score - a.score);
  const top8 = grouped.slice(0, 5);
  const top1 = top8[0], top2 = top8[1];
  const groupedViz = `<div class="pf-h"><span>Artista · clusters</span><b>Gravitação do artista</b></div>` +
    top8.map(x => {
      const sub = `${x.at} faixa${x.at !== 1 ? 's' : ''} · ${x.clusterCount} cluster${x.clusterCount !== 1 ? 's' : ''}`;
      const pct = Math.round(x.score * 100) + "%";
      return `<div class="hrow"><div class="hl"><span>${esc(x.artist)} <em>${sub}</em></span><b>${pct}</b></div><div class="ht"><i style="width:${x.score * 100}%"></i></div></div>`;
    }).join("");
  const bodyTxt = top1 ? `<p>${esc(top1.artist)} lidera: ${top1.at} faixa${top1.at !== 1 ? 's' : ''} em ${top1.clusterCount} cluster${top1.clusterCount !== 1 ? 's' : ''}, gravitação ${Math.round(top1.score * 100)}%.${top2 ? ` ${esc(top2.artist)} aparece logo atrás com ${top2.at} faixas.` : ''}</p>` : '';
  return {tech: true, kind: "pl", theme: 5, score: f >= .25 ? 68 : 48, pairWith: "disc-row", rowBreak: true, insId: "blocos",
    title: f >= .3 ? "Você adiciona em blocos, não em singles" : f >= .15 ? "Maratonas pontuais no meio de faixas soltas" : "Você monta a playlist música a música",
    body: bodyTxt,
    viz: groupedViz, kick: [pc0(inBig, NN), `das faixas entraram em sequências do mesmo artista`]};
});

// PLAYLIST · richest discovery segment
rule(() => {
  if (!IS.journey || !CHI || !CHI.length) return null;
  const best = [...CHI].sort((a, b) => b.arts - a.arts)[0];
  if (!best || best.arts < 3) return null;
  const seg = best.seg, segStart = tPos(seg[0]), segEnd = tPos(seg[seg.length - 1]);
  const seen = new Set(), newInSeg = [];
  for (const t of BY_PLAYLIST) {
    if (!seen.has(t.artist)) { seen.add(t.artist); if (tPos(t) >= segStart && tPos(t) <= segEnd) newInSeg.push(t.artist); }
  }
  if (newInSeg.length < 2) return null;
  const findKey = name => (IS.art.find(a => a.k === name) || IS.art.find(a => a.k.toLowerCase() === name.toLowerCase()) || {}).k;
  const keys = newInSeg.slice(0, 6).map(findKey).filter(Boolean);
  if (keys.length < 2) return null;
  const pos = chapPos(best.i, CHI.length);
  const density = (best.arts / best.seg.length * 10).toLocaleString('pt-BR',{maximumFractionDigits:1});
  return {tech: false, kind: "pl", theme: 4, score: 67,
    title: "O trecho mais fértil",
    body: `<p>${pos.replace(/^./, c => c.toUpperCase())} da playlist — faixas #${segStart} a #${segEnd} — foram apresentados ${best.arts} artistas novos em apenas ${best.seg.length} faixas: 1 novo a cada ${(best.seg.length / best.arts).toLocaleString('pt-BR',{maximumFractionDigits:1})} músicas.</p><p>Nenhum outro trecho chegou perto dessa densidade de descobertas.</p>`,
    viz: V.strips(keys),
    kick: [nf(best.arts), `artistas novos em ${nf(best.seg.length)} faixas — ${density} a cada 10`]};
});

// PLAYLIST · discovery pace
rule(() => {
  if (!IS.journey) return null;
  const seen = new Set(), firstAt = []; for (const t of BY_PLAYLIST){ if (!seen.has(t.artist)){ seen.add(t.artist); firstAt.push(t); } }
  const total = seen.size, half = firstAt[Math.ceil(total / 2) - 1], cut = Math.round(NN * 2 / 3);
  const fresh = firstAt.filter(t => tPos(t) > cut), col = fresh.filter(t => splitArtistsAll(t.artist).length > 1);
  const best = [...CHI].sort((a, b) => b.arts - a.arts)[0], slow = fresh.length <= Math.max(2, total * .2);
  const colOwner = col.length ? (splitArtists(col[0].artist).map(p => IS.art.find(a => a.k.toLowerCase() === p)).find(Boolean) || {}).k : null;
  const halfPct = (tPos(half) / NN * 100).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
  const lastNew = firstAt[firstAt.length - 1];
  const rate = Math.round(NN / total);
  const q1count = firstAt.filter(t => tPos(t) <= Math.round(NN / 4)).length;
  const q1pct = Math.round(q1count / total * 100);
  const earlyRate = (Math.ceil(total / 2)) / (tPos(half));
  const lateRate = (total - Math.ceil(total / 2)) / (NN - tPos(half));
  const linearity = Math.min(earlyRate, lateRate) / Math.max(earlyRate, lateRate);
  const curveShape = linearity > 0.75 ? "linha quase reta" : linearity > 0.5 ? "curva suave" : "curva acentuada";
  const midArtPctRaw = firstAt.filter(t => tPos(t) <= Math.round(NN / 2)).length / total * 100;
  const midArtPct = Math.round(midArtPctRaw);
  const midArtPctStr = midArtPctRaw.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
  const curveInterpretShort = midArtPct >= 65
    ? `Curva acima da linha — ${midArtPct}% dos artistas já descobertos na 1ª metade da playlist`
    : midArtPct <= 40
    ? `Curva abaixo da linha — só ${midArtPct}% dos artistas na 1ª metade; exploração maior no final`
    : `Curva próxima da linha — ${midArtPct}% dos artistas na 1ª metade, ritmo equilibrado`;

  return {tech: true, kind: "pl", theme: 5, score: 66,
    title: slow ? "A descoberta desacelerou" : "A playlist segue descobrindo artistas",
    body: `<div class="dsc-keys"><div class="dsc-key"><svg width="28" height="10" aria-hidden="true"><path d="M0,5L28,5" fill="none" stroke="var(--accent-text)" stroke-width="2"/></svg>artistas únicos acumulados</div><div class="dsc-key"><svg width="28" height="10" aria-hidden="true"><line x1="0" y1="5" x2="28" y2="5" stroke="hsla(var(--h),50%,80%,.5)" stroke-width="1.5" stroke-dasharray="4 3"/></svg>ritmo ideal constante</div></div><p class="dsc-how">Cada ponto da curva mostra quantos artistas únicos já entraram até aquela faixa da playlist.</p><div class="dsc-stats"><div class="dsc-chip" id="dsc-rate-chip"><b>${rate}</b><span>faixas por artista novo</span></div><div class="dsc-chip" id="dsc-avg-chip"><b>${(total / NN * 100).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})}%</b><span>média de novidades por faixa</span></div><div class="dsc-chip" id="dsc-half-chip"><b>${halfPct}%</b><span>da playlist até a metade dos artistas</span></div><div class="dsc-chip" id="dsc-last-chip"><b>#${tPos(lastNew)}</b><span>último artista novo</span></div><div class="dsc-chip" id="dsc-gap-chip"><b>—</b><span>faixas seguidas sem artista novo</span></div>${(() => { const [t] = curveInterpretShort.split(' — '); return `<div class="dsc-chip" id="dsc-curve-chip"><b>${midArtPctStr}%</b><span>dos artistas na 1ª metade · ${t.toLowerCase()}</span></div>`; })()}</div><div class="dsc-zones"></div>`,
    wide: true, noSplit: true, viz: V.disc(), mvClass: "disc", pairWith: "disc-row",
    kick: [nf(fresh.length), `artista${fresh.length === 1 ? "" : "s"} novo${fresh.length === 1 ? "" : "s"} nas últimas ${nf(NN - cut)} adições${col.length ? `, ${col.length} ${col.length > 1 ? "deles parcerias" : "deles parceria"}${colOwner ? ` de ${colOwner}` : ""}` : ""}`]};
});

// PLAYLIST · same title recorded by different artists
rule(() => {
  if (!IS.journey) return null;
  const g = groupBy(_activeT.map(t => ({...t, key: cleanTitle(t.title).toLowerCase()})).filter(t => t.key.length > 2), "key");
  const pairs = [...g.values()].filter(rs => new Set(rs.map(r => r.artist)).size > 1 && !coverIgnored(cleanTitle(rs[0].title))).map(rs => {
    const s = [...rs].sort((a, b) => tPos(a) - tPos(b)), a = s[0], b = s.find(x => x.artist !== a.artist);
    return {title: cleanTitle(a.title), a, b, older: a.year !== NI && b.year !== NI && a.year <= b.year};
  });
  if (!pairs.length) return null;
  const k = pairs.filter(p => p.older).length, m = pairs.length;
  return {tech: true, kind: "pl", theme: 5, score: 58 + Math.min(m, 4) * 3,
    title: k === m ? "A versão mais antiga sempre chega primeiro" : k === 0 ? "A gravação mais nova sempre chegou primeiro" : "Títulos repetidos, ordens diferentes",
    body: `<p>${m === 1 ? "Um título aparece" : `${m} títulos aparecem`} gravado${m > 1 ? "s" : ""} por dois artistas, e ${k === m ? "a gravação mais antiga sempre entrou antes" : k === 0 ? "a gravação mais recente entrou antes" : `em ${k} de ${m} casos a gravação mais antiga entrou antes`}.</p>`,
    viz: V.pairs(pairs.slice(0, 4)), kick: [`${k} de ${m}`, `versões mais antigas entraram primeiro na playlist`]};
});

/* ---------- rules from the extra Spotify data (only when enough tracks have it) ---------- */
let MT = T.filter(t => t.m && t.m.x !== undefined);
const covNote = M => M.length < NN ? `<p class="muted" style="margin-top:10px">Com base nas ${nf(M.length)} faixas que têm esse dado (importadas por link ou atualizadas).</p>` : "";

// CATÁLOGO · profile (duração + tipo de lançamento + explícitas)
rule(() => {
  if (MT.length < 20) return null;
  const ex = MT.filter(t => t.m.x).length, f = ex / MT.length;

  // --- duração ---
  const withSec = _activeT.filter(t => t.sec > 0);
  const dur = {short: 0, normal: 0, long: 0, epic: 0};
  for (const t of withSec){ if (t.sec < 180) dur.short++; else if (t.sec < 300) dur.normal++; else if (t.sec < 480) dur.long++; else dur.epic++; }
  const dTotal = withSec.length;
  const domDurKey = Object.entries(dur).sort((a, b) => b[1] - a[1])[0][0];
  const durLabel = {short: "curtas (< 3min)", normal: "normais (3–5min)", long: "longas (5–8min)", epic: "épicas (> 8min)"};
  const longest = dTotal ? [...withSec].sort((a, b) => b.sec - a.sec)[0] : null;

  // --- tipo de lançamento ---
  const tyM = MT.filter(t => t.m.ty);
  const ty = {album: 0, single: 0, compilation: 0};
  tyM.forEach(t => { if (t.m.ty in ty) ty[t.m.ty]++; });
  const tyN = ty.album + ty.single + ty.compilation;

  // --- explícitas por artista ---
  const by = IS.art.map(a => { const mm = a.rs.filter(t => t.m && t.m.x !== undefined); return {a, n: mm.length, e: mm.filter(t => t.m.x).length}; })
    .filter(x => x.n >= 5).map(x => ({...x, f: x.e / x.n})).sort((p, q) => q.f - p.f || q.e - p.e);
  const topEx    = by.filter(x => x.e > 0).slice(0, 3);
  const topClean = by.filter(x => x.e === 0).sort((p, q) => q.n - p.n).slice(0, 3);
  const all100   = by.filter(x => x.f >= 1).length;
  const allClean = by.filter(x => x.e === 0).length;

  // viz: 3 donuts lado a lado (usa <path> arc — confiável)
  const durDomLbl = {short: "curtas", normal: "normais", long: "longas", epic: "épicas"}[domDurKey];
  let viz = `<div class="ins-donuts">`;
  if (dTotal >= 10)
    viz += V.insDonut("Duração", pc0(dur[domDurKey], dTotal), durDomLbl,
      [[dur.short,  "var(--accent-fill)",                                           "< 3min"],
       [dur.normal, "color-mix(in srgb,var(--accent-fill) 70%,transparent)",       "3–5min"],
       [dur.long,   "color-mix(in srgb,var(--accent-fill) 45%,transparent)",       "5–8min"],
       [dur.epic,   "color-mix(in srgb,var(--accent-fill) 25%,transparent)",       "> 8min"]], dTotal);
  if (tyN >= 10){
    const domTy = ty.album >= ty.single ? "álbuns" : "singles";
    viz += V.insDonut("Origem", pc0(Math.max(ty.album, ty.single), tyN), domTy,
      [[ty.album,       "var(--accent-fill)",                                    "Álbum"],
       [ty.single,      "var(--ink-2)",                                          "Single/EP"],
       [ty.compilation, "color-mix(in srgb,var(--accent-fill) 50%,var(--bg))", "Coletânea"]], tyN);
  }
  viz += V.insDonut("Linguagem", pc0(ex, MT.length), "explícitas",
    [[ex,             "var(--accent-fill)",                                     "Explícitas"],
     [MT.length - ex, "color-mix(in srgb,var(--accent-fill) 70%,transparent)", "Limpas"]], MT.length);
  viz += `</div>`;

  // body: destaques concisos
  const li = [];
  if (longest) li.push(`<li>Faixa mais longa: ${B(esc(longest.title))} (${durTxt(longest.sec)}) de ${esc(longest.artist)}.</li>`);
  if (topEx.length)   li.push(`<li>${B("Mais explícitos")}: ${topEx.map(x => `${esc(x.a.k)} (${pc0(x.e, x.n)})`).join("; ")}.</li>`);
  if (topClean.length) li.push(`<li>${B("Zero explícitas")}: ${topClean.map(x => `${esc(x.a.k)}${x.n >= 8 ? ` (${faixas(x.n)})` : ""}`).join(", ")}.</li>`);
  if (all100 > 0 || allClean > 0){
    const parts = [];
    if (all100  > 0) parts.push(`${nf(all100)} com 100% explícitas`);
    if (allClean > 0) parts.push(`${nf(allClean)} 100% limpos`);
    li.push(`<li>Dos artistas com 5+ faixas: ${parts.join("; ")}.</li>`);
  }

  const title = f >= .5 ? "Mais da metade da playlist tem palavrão" : f >= .25 ? "Uma playlist de linguagem pesada" : f <= .05 ? "Uma playlist quase sem palavrão" : "Explícitas são minoria";
  return {extra: true, wide: true, splitClass: "split-donuts-top", kind: "cat", theme: 5, score: f >= .4 || f <= .05 ? 64 : 50, title,
    body: `<ul>${li.join("")}</ul>${covNote(MT)}`,
    viz,
    kick: [pc0(ex, MT.length), "das faixas são marcadas como explícitas no Spotify"]};
});

// CATÁLOGO · album person or single person
rule(() => {
  const M = MT.filter(t => t.m.ty); if (M.length < 20) return null;
  const c = {album: 0, single: 0, compilation: 0}; M.forEach(t => { if (t.m.ty in c) c[t.m.ty]++; });
  const fs = c.single / M.length;
  const singArt = [...groupBy(M.filter(t => t.m.ty === "single"), "artist")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1])[0];
  const li = [];
  if (singArt && singArt[1] >= 2) li.push(`<li>${B(`${singArt[0]} é quem mais aparece em single`)}: ${faixas(singArt[1])}.</li>`);
  if (c.compilation) li.push(`<li>${B(`${faixas(c.compilation)} vieram de coletâneas`)} (greatest hits, trilhas sonoras…).</li>`);
  li.push(`<li>${B(`${faixas(c.album)} vêm de álbuns de estúdio`)}.</li>`);
  return {extra: true, kind: "cat", theme: 3, score: fs >= .35 || fs <= .08 ? 63 : 49,
    title: fs >= .35 ? "Você é de single, não de álbum" : fs <= .08 ? "Você é de álbum: quase nada vem de single solto" : "Álbuns na base, singles no tempero",
    body: `<ul>${li.join("")}</ul>${covNote(M)}`,
    viz: V.stack([[c.album, SH5[2], "Álbum"], [c.single, SH5[1], "Single/EP"], [c.compilation, SH5[0], "Coletânea"]], M.length),
    kick: [pc0(c.single, M.length), "das faixas vieram de singles ou EPs"]};
});

// CATÁLOGO · genre profile (ponderado por IA)
let GT = T.filter(t => getTrackGenres(t).length > 0);
let GCOUNT = (() => { const m = new Map(); for (const t of GT) for (const [g,w] of getTrackGenres(t)) m.set(g,(m.get(g)||0)+w); return [...m].sort((a,b) => b[1]-a[1]); })();
rule(() => {
  if (GT.length < 20 || GCOUNT.length < 2) return null;
  const [g1, n1] = GCOUNT[0], f1 = n1 / GT.length;
  const top = GCOUNT.slice(0, 5).map(([k, c]) => {
    const art = [...groupBy(GT.filter(t => getTrackGenreNames(t).includes(k)), "artist")].sort((a, b) => b[1].length - a[1].length)[0];
    return {k, c: Math.round(c), artist: art ? art[0] : ""};
  });
  const solo = GCOUNT.filter(([, c]) => Math.round(c) < 2).length;
  return {extra: true, kind: "cat", theme: 4, score: 80, wide: true,
    title: f1 >= .4 ? `${g1} domina a playlist` : f1 >= .2 ? `${g1} lidera, mas tem companhia` : `${nf(GCOUNT.length)} gêneros e nenhum dominante`,
    body: `<ul><li>${B(`${g1} é ${pc0(n1, GT.length)} da playlist`)} (peso ponderado dos gêneros da IA).</li>
      <li>${B(`${nf(GCOUNT.length)} gêneros diferentes`)} no total${solo ? `, ${solo} deles com menos de 2 faixas` : ""}.</li></ul>
      ${GT.length < NN ? `<p class="muted" style="margin-top:8px">Base: ${nf(GT.length)} faixas classificadas.</p>` : ""}`,
    viz: V.topAlb(top), kick: [nf(GCOUNT.length), "gêneros diferentes na playlist"]};
});

// PLAYLIST · the genre that grew over time
rule(() => {
  if (!IS.journey || GT.length < 40) return null;
  const G = BY_PLAYLIST.filter(t => getTrackGenres(t).length > 0), half = Math.floor(G.length / 2);
  /* share ponderado: peso do gênero / total de faixas com gênero na fatia — mesma conta do card 06 */
  const share = (rs, g) => { const tot = rs.filter(t => getTrackGenres(t).length > 0).length; if (!tot) return 0; return rs.reduce((s, t) => { for (const [gg, w] of getTrackGenres(t)) if (gg === g) return s + w; return s; }, 0) / tot; };
  const a = G.slice(0, half), b = G.slice(half);
  const deltas = GCOUNT.filter(([, c]) => c >= 8).map(([g]) => ({g, from: share(a, g), to: share(b, g)})).map(x => ({...x, d: x.to - x.from})).sort((x, y) => y.d - x.d);
  if (!deltas.length) return null;
  const up = deltas[0], down = deltas[deltas.length - 1];
  if (up.d < .04) return null;
  const perCh = CHI.map(c => Math.round(c.seg.reduce((s, t) => { for (const [g, w] of getTrackGenres(t)) if (g === up.g) return s + w; return s; }, 0)));
  return {extra: true, kind: "pl", theme: 0, score: 77,
    title: `${capFirst(up.g)} ganhou espaço com o tempo`,
    body: `<p>Na primeira metade da playlist, ${esc(up.g)} era ${B(pc0(up.from, 1))} da playlist; na segunda, ${B(pc0(up.to, 1))}.${down.d <= -.04 ? ` No caminho contrário, ${esc(down.g)} recuou de ${pc0(down.from, 1)} para ${pc0(down.to, 1)}.` : ""}</p>`,
    viz: V.mbars(perCh, CHI.map((_, i) => `${i + 1}`), `peso de ${up.g} por parte da playlist`),
    kick: [`${pc0(up.from, 1)} → ${pc0(up.to, 1)}`, `da playlist: ${esc(up.g)} na 1ª vs. 2ª metade`]};
});

// FAVORITAS · resumo pessoal
rule(() => {
  const favs = _activeT.filter(isFavT);
  if (!favs.length) return null;
  const artsFavAll = [...groupBy(favs, "artist")].map(([k, rs]) => [k, rs.length]).sort((a, b) => b[1] - a[1]);
  const artsFav = artsFavAll.slice(0, 3);
  const nArtsFav = artsFavAll.length;
  const genFav = new Map(); for (const t of favs) for (const [g,w] of getTrackGenres(t)) genFav.set(g,(genFav.get(g)||0)+w);
  const topG = [...genFav].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([g]) => g);
  const decFav = favs.filter(t => t.year !== NI).reduce((m, t) => { const d = Math.floor(t.year / 10) * 10; m.set(d, (m.get(d) || 0) + 1); return m; }, new Map());
  const topD = [...decFav].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([d]) => d + "s");
  // donut arc — cor varia com o percentual: quanto mais favoritas, mais intensa
  const rr = 30, ccx = 40, ccy = 40;
  const circ = +(2 * Math.PI * rr).toFixed(1);
  const pct = favs.length / _activeT.length;
  const filled = +(circ * pct).toFixed(1);
  const favS = Math.round(40 + pct * 45), favL = Math.round(48 + pct * 22);
  const artMax = artsFav[0] ? artsFav[0][1] : 1;
  const viz = `<div class="fav-viz" style="--fav-s:${favS}%;--fav-l:${favL}%">
    <svg class="fav-donut" viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="${ccx}" cy="${ccy}" r="${rr}" fill="none" stroke="hsla(var(--h),60%,67%,.12)" stroke-width="8"/>
      <circle class="fav-arc" cx="${ccx}" cy="${ccy}" r="${rr}" fill="none" stroke-width="8"
        stroke-dasharray="0 ${circ}" data-arc="${filled} ${circ}"
        stroke-linecap="round" transform="rotate(-90 ${ccx} ${ccy})"/>
      <text x="${ccx}" y="${ccy - 3}" text-anchor="middle" font-size="13" font-weight="700" class="fav-pct" font-family="inherit">${pc1(favs.length, _activeT.length)}</text>
      <text x="${ccx}" y="${ccy + 10}" text-anchor="middle" font-size="7.5" fill="var(--ink-3)" font-family="inherit">favoritas</text>
    </svg>
    <div class="fav-arts">${artsFav.map(([a, n]) => `<div class="fav-art-row">
      <span class="fav-art-name">${esc(a)}</span>
      <div class="fav-art-bar"><i data-w="${Math.round(n / artMax * 100)}" style="width:0"></i></div>
      <b class="fav-art-n">♥${n}</b></div>`).join("")}</div>
  </div>`;
  const genChips = topG.length ? `<div class="fav-genres">${topG.map(g => `<span class="fav-chip">${esc(capFirst(g))}</span>`).join("")}</div>` : "";
  const decLine = topD.length ? `<p class="fav-dec">Décadas: <strong>${topD.join(" e ")}</strong></p>` : "";
  return {kind: "pl", theme: 0, score: 98, wide: true,
    title: "Suas favoritas",
    body: `<div><p>${B(faixas(favs.length))} da playlist favoritadas.</p>${genChips}${decLine}</div>`,
    viz,
    kick: [`${nf(nArtsFav)} de ${nf([...groupBy(_activeT, "artist")].length)}`, `artista${nArtsFav === 1 ? "" : "s"} são favoritados`]};
});

// EVOLUÇÃO · fases de dominância
rule(() => {
  if (!IS.journey || BY_PLAYLIST.length < 20) return null;
  const N = BY_PLAYLIST.length;
  const PHASE_MIN_PCT = 0.63;
  const spanPct = N < 100 ? 0.065 : Math.max(0.0225, 0.065 * (100 / N));
  const PHASE_MIN_SPAN = Math.max(6, Math.ceil(N * spanPct));
  const artIdx = new Map();
  BY_PLAYLIST.forEach((t, i) => {
    if (!t.artist || t.artist === NI) return;
    const keys = splitArtistsRaw(t.artist).length ? splitArtistsRaw(t.artist) : [t.artist];
    for (const k of keys) { if (!artIdx.has(k)) artIdx.set(k, []); artIdx.get(k).push(i); }
  });
  const allPhases = [];
  for (const [k, positions] of artIdx) {
    if (positions.length < 2) continue;
    const p = positions, m = p.length;
    const valid = [];
    for (let l = 0; l < m; l++) {
      let r = l + 1;
      while (r < m && p[r] - p[l] + 1 < PHASE_MIN_SPAN) r++;
      for (; r < m; r++) { const count = r - l + 1, span = p[r] - p[l] + 1, density = count / span; if (density > PHASE_MIN_PCT) valid.push({start: p[l], end: p[r], count, density}); }
    }
    if (!valid.length) continue;
    valid.sort((a, b) => b.count - a.count || (b.end - b.start) - (a.end - a.start));
    const picked = [];
    for (const iv of valid) { if (picked.some(c => c.start <= iv.end && c.end >= iv.start)) continue; picked.push({key: k, start: iv.start, end: iv.end, count: iv.count, density: iv.density}); }
    allPhases.push(...picked);
  }
  if (!allPhases.length) return null;
  allPhases.sort((a, b) => b.count - a.count || b.density - a.density);
  const nBands = new Set(allPhases.map(ph => ph.key)).size;
  const topPhases = allPhases.slice(0, 5);
  const maxCount = topPhases[0].count;
  const rows = topPhases.map(ph => `<div class="fav-art-row"><span class="fav-art-name">${esc(ph.key)}</span><div class="fav-art-bar"><i data-w="${Math.round(ph.count / maxCount * 100)}" style="width:0"></i></div><b class="fav-art-n">${ph.count} de ${ph.end - ph.start + 1}</b></div>`).join('');
  const topBand = allPhases[0], topPct = Math.round(topBand.density * 100);
  return {kind: "pl", theme: 1, score: 82, wide: true,
    title: nBands === 1 ? "Uma banda dominou a playlist" : `${nf(nBands)} bandas com fases de dominância`,
    body: `<p>${B(nf(allPhases.length))} ${allPhases.length === 1 ? "fase" : "fases"} detectadas em ${B(nBands === 1 ? "1 banda" : `${nf(nBands)} bandas`)}. Uma fase é um trecho em que pelo menos ${Math.round(PHASE_MIN_PCT * 100)}% das adições vieram da mesma banda.</p>`,
    viz: `<div class="fav-arts" style="min-width:140px">${rows}</div>`,
    kick: [`${topPct}% de densidade`, `na maior fase (${esc(topBand.key)}, ${topBand.count} faixas)`]};
});

// EVOLUÇÃO · fallback jornada (exibe quando não há fases de dominância)
rule(() => {
  if (!IS.journey || !CHI || CHI.length < 2) return null;
  const nc = CHI.length;
  const topArtByChap = CHI.map(c => c.top && c.top[0] ? c.top[0] : "?");
  if (new Set(topArtByChap).size < 2) return null;
  const first = topArtByChap[0], last = topArtByChap[nc - 1];
  const li = [];
  li.push(`<li>A playlist se divide em ${B(`${nc} fases`)}: ${CHI.slice(0, 3).map(c => `${B(esc(c.name))} (${nf(c.seg.length)} faixas, liderada por ${esc(c.top[0])})`).join("; ")}${nc > 3 ? "…" : ""}.</li>`);
  if (first !== last) li.push(`<li>O gosto evoluiu: começou em ${B(esc(first))} e hoje respira ${B(esc(last))}.</li>`);
  const tips = CHI.map(c => c.name.split(" ").slice(0, 2).join(" "));
  const labels = CHI.map((_, i) => String(i + 1));
  return {kind: "pl", theme: 1, score: 55, evoCard: true,
    title: `A playlist cresceu em ${nc} fases`,
    body: `<ul>${li.join("")}</ul>`,
    viz: V.mbars(CHI.map(c => c.seg.length), labels, `${nc} fases · ${NN} faixas`, tips),
    kick: [nf(nc), `fases de crescimento na playlist`]};
});

// CATÁLOGO · distribuição por décadas
rule(() => {
  if (IS.dec.length < 2) return null;
  const decsSorted = [...IS.dec].sort((a, b) => b.c - a.c);
  const peak = decsSorted[0], second = decsSorted[1];
  const total = sum(IS.dec, d => d.c);
  const nDec = IS.dec.length;
  const oldest = IS.dec[0], newest = IS.dec[IS.dec.length - 1];
  // artistas e suas décadas de atuação (top 15 com ano registrado)
  const artDecs = IS.art.slice(0, 15).map(a => {
    const decs = [...new Set(a.rs.filter(t => t.year !== NI).map(t => Math.floor(t.year / 10) * 10))].sort((x, y) => x - y);
    return {a, decs};
  }).filter(x => x.decs.length);
  const multiDec = artDecs.filter(x => x.decs.length >= 3);
  const singleDec = artDecs.filter(x => x.decs.length === 1 && x.a.c >= 5);
  const li = [];
  li.push(`<li>${B(`Os ${decLabel(peak.d)} lideram com ${faixas(peak.c)} (${pc1(peak.c, total)})`)} do catálogo datado${nDec >= 3 ? `, distribuído entre ${nDec} décadas (${oldest.d}–${newest.d})` : ""}${second ? ` — os ${decLabel(second.d)} vêm logo atrás com ${faixas(second.c)}` : ""}.</li>`);
  if (multiDec.length)
    li.push(`<li>${B(multiDec.length === 1 ? `${multiDec[0].a.k} atravessa ${multiDec[0].decs.length} décadas` : `${multiDec.length} artistas aparecem em 3+ décadas`)}: ${multiDec.slice(0, 3).map(x => `${esc(x.a.k)} (${x.decs.map(d => String(d).slice(-2) + "s").join(", ")})`).join("; ")}.</li>`);
  if (singleDec.length)
    li.push(`<li>${B(singleDec.length === 1 ? `${singleDec[0].a.k} é filho único dos ${decLabel(singleDec[0].decs[0])}` : `${singleDec.length} artistas são específicos de uma era`)}: ${singleDec.slice(0, 3).map(x => `${esc(x.a.k)} (${decLabel(x.decs[0])})`).join("; ")}.</li>`);
  const span = newest.d - oldest.d;
  return {kind: "cat", theme: 6, score: 73, wide: false,
    title: span >= 30 ? `Catálogo de ${nDec} décadas, com pico nos ${decLabel(peak.d)}` : `Concentrado nos ${decLabel(peak.d)}${nDec >= 2 ? ` com presença nos ${decLabel(second.d)}` : ""}`,
    body: `<ul>${li.join("")}</ul>`, viz: V.decades(),
    kick: [pc1(peak.c, total), `das faixas datadas são dos ${decLabel(peak.d)} (${faixas(peak.c)})`]};
});

// CATÁLOGO · cobertura de álbuns (quantas faixas do original estão na playlist)
rule(() => {
  const byAlb = new Map();
  for (const t of rows()){
    if (t.album === NI || t.ty === "compilation") continue;
    const k = albtotKey(t.artist, t.album);
    if (!byAlb.has(k)) byAlb.set(k, {album: t.album, artist: splitArtistsRaw(t.artist)[0], n: 0});
    byAlb.get(k).n++;
  }
  const items = [];
  for (const [k, {album, artist, n}] of byAlb){
    const data = ALBTOTS[k]; if (!data || !data.tt) continue;
    const pctVal = Math.min(1, n / data.tt);
    items.push({album, artist, n, tt: data.tt, pctVal});
  }
  if (items.length < 3) return null;
  items.sort((a, b) => b.pctVal - a.pctVal || b.n - a.n);
  const complete = items.filter(x => x.pctVal >= 1).length;
  const avg = Math.round(sum(items, x => x.pctVal) / items.length * 100);
  const shown = items.slice(0, 8), more = items.length - shown.length;
  const viz = shown.map(x =>
    `<div class="hrow"><div class="hl"><span>${esc(x.album)} <em>${esc(x.artist)}</em></span><b>${x.n}/${x.tt} · ${Math.round(x.pctVal * 100)}%</b></div><div class="ht"><i style="width:${Math.max(2, x.pctVal * 100)}%;background:var(--accent-fill)"></i></div></div>`
  ).join("") + (more > 0 ? `<div class="cap2">+ ${more} álbu${more > 1 ? "ns" : "m"}</div>` : "");
  const pending = [...byAlb.keys()].filter(k => !(k in ALBTOTS)).length;
  const bodyExtra = pending ? `<p style="color:var(--ink-3);font-size:var(--fs-sm)">${pending} álbu${pending > 1 ? "ns" : "m"} ainda sendo buscado${pending > 1 ? "s" : ""} na Apple Music…</p>` : "";
  return {kind: "cat", theme: 3, score: 68, wide: true,
    title: complete >= items.length && !pending ? "Cobertura de álbuns — coleção completa" : `Cobertura de álbuns: ${avg}% de média`,
    body: `<p>${complete ? `${B(`${complete} álbu${complete > 1 ? "ns" : "m"}`)} ${complete > 1 ? "completos" : "completo"} (100%). ` : ""}Média de ${B(`${avg}%`)} de cobertura — das faixas do álbum original sem contar bônus de edições deluxe.</p>${bodyExtra}`,
    viz,
    kick: [nf(complete), `álbu${complete > 1 ? "ns" : "m"} com 100% das faixas originais na playlist`]};
});

/* ---------- selection, ordering and row packing ---------- */
/* a aba Insights tem duas visões: simples (resumo e cards principais) e técnica (jornada,
   cards avançados, metodologia). Cada bloco leva data-ins="simple|tech" no HTML, cada card leva tech: true;
   o botão do topo alterna e a escolha fica salva neste navegador */
const TECH_KEY = "catalogo-musical:tech-insights";
let techOn = false; try { techOn = localStorage.getItem(TECH_KEY) === "1"; } catch (e) {}
let techCount = 0;
function buildCards(){
  let cards = RULES.map(fn => { try { return fn(); } catch (e) { console.warn("regra ignorada", e); return null; } }).filter(Boolean);
  techCount = cards.filter(c => c.tech).length;
  // mapear panelCard antes do filtro tech para syncInsightBtns ter a visão completa
  const _t2p = {0:"years",1:"ranking",2:"ranking",3:"albums",4:"ranking",5:"profile",6:"decades"};
  cards.forEach(c => {
    if (c.title === "Suas favoritas") return;
    if (c.extra){ c.panelCard = c.theme === 4 ? "genres" : c.theme === 3 ? "albums" : c.theme === 5 ? "profile" : (c.theme === 0 && c.kind === "pl") ? "genres" : null; }
    else { c.panelCard = _t2p[c.theme] || null; if (c.panelCard === "ranking" && (c.title.includes("fases de dominância") || c.title.includes("Uma banda dominou"))) c.panelCard = "evo"; }
    if (c.evoCard) c.panelCard = "evo";
  });
  _panelInsTopics = new Set(cards.filter(c => c.panelCard).map(c => c.panelCard));
  cards = cards.filter(c => c.extra || !!c.tech === techOn);
  // os cards dos dados extras (gênero, explícita…) sempre entram em ambos os modos, por cima dos 14 clássicos de maior nota
  cards.sort((a, b) => b.score - a.score);
  cards = [...cards.filter(c => !c.extra).slice(0, 14), ...cards.filter(c => c.extra)];
  // interleave: by theme, catalogue first then playlist, so related readings sit side by side
  cards.sort((a, b) => a.theme - b.theme || (a.kind === "cat" ? 0 : 1) - (b.kind === "cat" ? 0 : 1) || b.score - a.score);
  // pairWith: move each companion immediately after the first card in its pair group
  const pairFirstIdx = new Map();
  for (let i = 0; i < cards.length; i++) { if (cards[i].pairWith && !pairFirstIdx.has(cards[i].pairWith)) pairFirstIdx.set(cards[i].pairWith, i); }
  for (const [key, firstIdx] of pairFirstIdx) {
    const companions = cards.filter((c, i) => c.pairWith === key && i !== firstIdx);
    for (const comp of companions) { const ci = cards.indexOf(comp); if (ci > firstIdx + 1) { cards.splice(ci, 1); cards.splice(firstIdx + 1, 0, comp); } }
  }
  const rows = [];
  for (const c of cards){ if (c.rowBreak) rows.push({items: [], free: 3}); const w = c.wide ? 2 : 1; let r = rows.find(r => r.free >= w); if (!r){ r = {items: [], free: 3}; rows.push(r); } r.items.push(c); r.free -= w; }
  const filledRows = rows.filter(r => r.items.length > 0);
  const last = filledRows[filledRows.length - 1];
  if (last && last.free && last.items.length){
    const normal = last.items.find(c => !c.wide);
    if (last.free === 1 && normal) normal.wide = true; else last.items[0].full = true;
  }
  return filledRows.flatMap(r => r.items);
}
function renderCards(){
  const cards = buildCards().filter(c => Array.isArray(c.kick) && c.kick.length >= 2);
  const tag = k => k === "cat" ? `<span class="tag">Catálogo</span>` : k === "pl" ? `<span class="tag pl">Playlist</span>` : `<span class="tag">Catálogo</span> <span class="tag pl">Playlist</span>`;
  $("#mix").innerHTML = cards.map((c, i) => {
    const wide = c.wide || c.full;
    return `<article class="card ic${wide ? " wide" : ""}${c.full ? " full" : ""} rise" style="--d:${i + 3}"${c.panelCard ? ` data-panel="${c.panelCard}"` : ""}${c.insId ? ` data-ins="${c.insId}"` : ""}>
      <div class="num">${String(i + 1).padStart(2, "0")} ${tag(c.kind)}</div><h3>${esc(c.title)}</h3>
      ${c.noSplit ? `<div class="disc-row"><div class="mv${c.mvClass ? " " + c.mvClass : ""}">${c.viz}</div><div class="disc-side">${c.body}</div></div>` : wide ? `<div class="split${c.splitClass ? " " + c.splitClass : ""}"><div class="mv${c.mvClass ? " " + c.mvClass : ""}">${c.viz}</div>${c.body}</div>` : `<div class="mv${c.mvClass ? " " + c.mvClass : ""}">${c.viz}</div>${c.body}`}
      <div class="kick"><b>${esc(c.kick[0])}</b><span>${esc(c.kick[1])}</span></div></article>`;
  }).join("");
  syncInsightBtns();
  return cards;
}

function syncInsightBtns(){
  document.querySelectorAll(".card-ins-btn").forEach(btn => {
    btn.style.display = _panelInsTopics.has(btn.dataset.for) ? "inline-block" : "none";
  });
}

/* ---------- hero ---------- */
function renderHero(){
  const N = NN, a0run = IS.runs[0] || [], a0 = a0run.length ? a0run[0].artist : "";
  const pd = [...IS.dec].sort((a, b) => b.c - a.c)[0];
  const c5 = sum(IS.art.slice(0, 5), a => a.c), f5 = c5 / N;
  const conc = f5 >= .5 ? "concentrado em poucos artistas" : f5 >= .35 ? "puxado por um grupo de artistas" : "espalhado por muitos artistas";
  const lastCh = CHI[CHI.length - 1], opener = a0run.length >= 3 ? a0 : (CHI[0] ? CHI[0].top[0] : a0), current = lastCh ? lastCh.top[0] : "";
  let h2 = `Um catálogo ${pd ? `forte nos <em>${decLabel(pd.d)}</em>, ` : ""}${conc}`;
  if (IS.journey) h2 += opener === current ? `, fiel a <em>${esc(opener)}</em> do começo ao fim.` : `, que começou com <em>${esc(opener)}</em> e hoje respira <em>${esc(current)}</em>.`;
  else h2 += ".";
  const tot = sum(_activeT, t => t.sec);
  const facts = [];
  const add = (lbl, n, d) => facts.push(`<div class="fact"><div class="eyebrow">${esc(lbl)}</div><div class="n">${esc(n)}</div><div class="d">${esc(d)}</div></div>`);
  const cat = [], pl = [];
  if (pd) cat.push([`Faixas dos ${decLabel(pd.d)}`, pc0(pd.c, N), `${nf(pd.c)} de ${nf(N)}`]);
  if (IS.art.length >= 5) cat.push(["Top 5 artistas", pc0(c5, N), `${nf(c5)} de ${nf(N)} faixas`]);
  if (IS.dated.length && IS.maxY - IS.minY >= 8){ const thr = Math.min(IS.maxY, NOW_Y) - 6, r = IS.dated.filter(t => t.year >= thr).length; cat.push([`Lançadas desde ${thr}`, pc0(r, N), `${nf(r)} de ${nf(N)}`]); }
  const sAlb = IS.alb.filter(a => a.c === 1).length; if (IS.alb.length >= 6) cat.push(["Álbuns com 1 faixa", nf(sAlb), `de ${nf(IS.alb.length)} álbuns`]);
  cat.push(["Artistas únicos", nf(IS.art.length), `em ${nf(IS.alb.length)} álbuns`], ["Tempo de música", fmtLong(tot), `${nf(N)} faixas`]);
  if (IS.journey){
    if (a0run.length >= 3) pl.push([`Primeiras ${a0run.length} faixas`, `${a0run.length}/${a0run.length}`, `todas de ${a0}`]);
    const a1 = IS.art[0], tail = N - tPos(a1.rs[a1.rs.length - 1]);
    if (tail >= Math.max(15, N * .15)) pl.push([`${a1.k} nas últimas ${nf(tail)}`, "0", `o líder parou em #${tPos(a1.rs[a1.rs.length - 1])}`]);
    if (SLOW && IS.artMap.get(SLOW)){ const cut = Math.round(N * .78), late = IS.artMap.get(SLOW).rs.filter(t => tPos(t) > cut).length; pl.push([`${SLOW} nas últimas ${nf(N - cut)}`, nf(late), `${pc0(late, N - cut)} das adições recentes`]); }
    const big = sum(IS.runs.filter(r => r.length >= 5), r => r.length); if (big) pl.push(["Entraram em maratonas", pc0(big, N), `${nf(big)} faixas em sequências de 5+`]);
    if (lastCh) pl.push([`Mais presente no final`, lastCh.top[0], `${lastCh.top[1]} de ${lastCh.seg.length} adições`]);
  }
  for (let i = 0; facts.length < 8 && (i < cat.length || i < pl.length); i++){ if (cat[i]) add(...cat[i]); if (pl[i] && facts.length < 8) add(...pl[i]); }
  $("#ins-hero").innerHTML = `<div class="eyebrow">Leitura executiva · catálogo${IS.journey ? " e playlist" : ""}</div><h2>${h2}</h2>
    <p>${nf(N)} faixas, ${nf(IS.art.length)} artistas e ${nf(IS.alb.length)} álbuns, somando ${fmtLong(tot)} de música.${IS.journey ? ` A coluna "número" é a ordem de entrada na playlist: a #1 foi a primeira faixa adicionada e a #${nf(N)}, a mais recente.` : ""} Todos os números vêm exclusivamente da lista.</p>
    <div class="facts">${facts.join("")}</div>`;
}

/* ---------- journey visuals ---------- */
function renderJourney(){
  $("#journey").style.display = IS.journey ? "" : "none";
  if (!IS.journey) return;
  $("#chapters").innerHTML = CHI.map(c => `<div class="chap" style="--o:${(.25 + .75 * c.share / Math.max(...CHI.map(x => x.share))).toFixed(2)}" data-i="${c.i}" data-art="${esc(c.top[0])}">
      <div class="chap-cov"></div>
      <div class="cn">${c.i + 1}</div><div class="ct">${esc(c.name)}</div><div class="cr">#${tPos(c.seg[0])} → #${tPos(c.seg[c.seg.length - 1])}</div>
      <div class="cw"><b>${esc(c.top[0])}</b>${c.top[1]} de ${c.seg.length} faixas${c.g[1] ? ` · depois ${esc(c.g[1][0])} (${c.g[1][1]})` : ""}</div>
      <div class="cs"><span><b>${c.arts}</b> artistas</span><span><b>${c.fresh}</b> novos</span>${isNaN(c.yr) ? "" : `<span>lanç. mediano <b>${Math.round(c.yr)}</b></span>`}</div></div>`).join("");
  document.querySelectorAll(".chap").forEach(el => {
    const artist = el.dataset.art;
    if (artist) {
      const artObj = IS.artMap.get(artist);
      const topAlb = artObj ? topAlbumOf(artObj.rs) : null;
      const covEl = el.querySelector(".chap-cov");
      if (covEl && topAlb) getCover(artist, topAlb, url => { if (url && covEl) covEl.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
    }
  });
  document.querySelectorAll(".chap").forEach(el => bindTip(el, () => {
    const c = CHI[+el.dataset.i];
    return `<div class="eyebrow">Parte ${c.i + 1} · #${tPos(c.seg[0])} a #${tPos(c.seg[c.seg.length - 1])}</div><div class="t">${esc(c.name)}</div>
      <div class="k"><span>Tempo adicionado</span><b>${fmtLong(sum(c.seg, r => r.sec))}</b></div><hr>
      <div class="eyebrow">Quem mais entrou</div>${sbars(c.g.slice(0, 4).map(([a, n]) => [a, `${n} · ${pc0(n, c.seg.length)}`, n / c.seg.length]))}`;
  }));
  const HEAT_OPTS = [6, 8, 10, 12, 16, 20].filter(n => n <= NN);
  const heatColKey = "catalogo-musical:heat-cols";
  const _hcDef = NN >= 10 ? 10 : HEAT_OPTS[0];
  const _hcSaved = (() => { try { return +localStorage.getItem(heatColKey) || 0; } catch(e){ return 0; } })();
  let heatCols = HEAT_OPTS.includes(_hcSaved) ? _hcSaved : (HEAT_OPTS.includes(_hcDef) ? _hcDef : HEAT_OPTS[HEAT_OPTS.length - 1]);
  const colsRow = $("#heat-cols");
  colsRow.innerHTML = HEAT_OPTS.map(n => `<button type="button" data-n="${n}" aria-pressed="${n === heatCols}">${n}</button>`).join("");

  function renderHeat(){
    const BL = blocks(heatCols);
    const top = IS.art.slice(0, 10).map(a => a.k);
    const grid = top.map(a => BL.map(seg => seg.filter(r => hasBand(r, a))));
    const mx = Math.max(1, ...grid.flat().map(x => x.length));
    let html = "";
    top.forEach((a, ai) => {
      html += `<div class="hn"><div class="hn-cov" id="hn-cov-${ai}"></div>${esc(a)}</div>`;
      grid[ai].forEach((rs, bi) => {
        const k = rs.length / mx;
        const l = .28 + k * .50, c = .06 + k * .07;
        const hasRelOklch = CSS.supports("color", "oklch(from red l c h)");
        const bg = rs.length ? (hasRelOklch ? `oklch(from hsl(var(--h) 60% 64%) ${l.toFixed(2)} ${c.toFixed(2)} h)` : `hsla(var(--h),70%,${Math.round(18+50*k)}%,${(.35+.65*k).toFixed(2)})`) : "hsla(var(--h),60%,67%,.04)";
        const textColor = rs.length ? (l < .565 ? '#fff' : '#000') : 'var(--ink-3)';
        html += `<div class="hc" data-a="${ai}" data-b="${bi}" data-bg="${bg}" style="background:hsla(var(--h),60%,67%,.04);color:${textColor}">${rs.length || ""}</div>`;
      });
    });
    const narrowHeat = window.innerWidth <= 360;
    html += `<div></div>` + BL.map((seg, i) => { const show = narrowHeat ? (i === 0 || i === BL.length - 1) : i % 3 === 0; return `<div class="hx">${show ? "#" + tPos(seg[0]) : ""}</div>`; }).join("");
    const heat = $("#heat"); heat.style.gridTemplateColumns = `auto repeat(${BL.length},minmax(0,1fr))`; heat.innerHTML = html;
    top.forEach((a, ai) => {
      const artObj = IS.artMap.get(a);
      const topAlb = artObj ? topAlbumOf(artObj.rs) : null;
      if (!topAlb) return;
      const covEl = heat.querySelector(`#hn-cov-${ai}`);
      if (covEl) getCover(a, topAlb, url => { if (url && covEl) covEl.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`; });
    });
    $("#heat-hint").textContent = `cada coluna = ~${Math.round(NN / BL.length)} adições · passe o mouse`;
    heat.querySelectorAll(".hc").forEach(el => bindTip(el, () => {
      const a = top[+el.dataset.a], seg = BL[+el.dataset.b], rs = grid[+el.dataset.a][+el.dataset.b];
      return `<div class="eyebrow">Adições #${tPos(seg[0])} a #${tPos(seg[seg.length - 1])}</div><div class="t">${esc(a)}</div>
        <div class="k"><span>Faixas neste trecho</span><b>${rs.length} de ${seg.length} · ${pc0(rs.length, seg.length)}</b></div>
        ${rs.length ? `<hr><div class="eyebrow">Entraram aqui</div>${rs.slice(0, 4).map(r => `<div class="k"><span style="color:var(--ink)">#${tPos(r)} ${esc(r.title)}</span></div>`).join("")}${rs.length > 4 ? `<div class="k"><span>+ ${rs.length - 4} faixas</span></div>` : ""}` : `<hr><div class="k"><span>Nenhuma faixa neste trecho</span></div>`}`;
    }));
    requestAnimationFrame(() => heat.querySelectorAll(".hc").forEach((el, k) => setTimeout(() => el.style.background = el.dataset.bg, k * 6)));
  }
  renderHeat();
  colsRow.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    heatCols = +b.dataset.n;
    try { localStorage.setItem(heatColKey, heatCols); } catch(e2){}
    colsRow.querySelectorAll("button").forEach(btn => btn.setAttribute("aria-pressed", btn.dataset.n === String(heatCols)));
    renderHeat();
  });
}
function drawScatter(){
  const box = $("#scatter"); if (!box || !IS.journey) return;
  const W = box.clientWidth, H = box.clientHeight; if (!W) return;
  const pts = BY_PLAYLIST.filter(t => t.year !== NI);
  if (pts.length < 10){ box.innerHTML = `<p style="color:var(--ink-3);font-size:var(--fs-md)">Poucas faixas com data de lançamento para este gráfico.</p>`; return; }
  const y0 = Math.floor(Math.min(...pts.map(t => t.year)) / 10) * 10, y1 = Math.ceil((Math.max(...pts.map(t => t.year)) + 1) / 10) * 10;
  const L = 36, R = 8, Tp = 20, Bt = 22;
  const X = n => L + (n - 1) / Math.max(1, NN - 1) * (W - L - R);
  const Y = y => Tp + (1 - (y - y0) / (y1 - y0)) * (H - Tp - Bt);
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ano de lançamento de cada faixa pela ordem de entrada na playlist">`;
  CHI.forEach((c, i) => { const xa = X(tPos(c.seg[0])), xb = X(tPos(c.seg[c.seg.length - 1]));
    if (i % 2) svg += `<rect x="${xa}" y="${Tp - 16}" width="${xb - xa}" height="${H - Tp - Bt + 16}" fill="hsla(var(--h),60%,67%,.04)" rx="6"/>`;
    svg += `<text x="${(xa + xb) / 2}" y="${Tp - 6}" text-anchor="middle">${i + 1}</text>`; });
  const step = (y1 - y0) > 60 ? 20 : 10;
  for (let y = y0; y <= y1; y += step) svg += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}" stroke="hsla(var(--h),60%,67%,.07)" stroke-dasharray="2 4"/><text x="${L - 8}" y="${Y(y) + 3}" text-anchor="end">${y}</text>`;
  const ticks = [1, Math.round(NN / 4), Math.round(NN / 2), Math.round(NN * 3 / 4), NN];
  ticks.forEach((n, i, arr) => svg += `<text x="${X(n)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === arr.length - 1 ? "end" : "middle"}">#${n}</text>`);
  const pivot = IS.dec.length > 1 ? IS.dec[Math.floor(IS.dec.length / 2)].d : 2000;
  pts.forEach(t => svg += `<circle cx="${X(tPos(t))}" cy="${Y(t.year)}" r="3" style="fill:var(--accent-text)" opacity=".55"/>`);
  const win = Math.max(5, Math.min(41, Math.floor(pts.length / 8) | 1));
  const med = pts.map((t, i) => { const w = pts.slice(Math.max(0, i - (win >> 1)), i + (win >> 1) + 1).map(x => x.year); return [X(tPos(t)), Y(median(w))]; });
  svg += `<path d="M${med.map(p => p.map(v => v.toFixed(1)).join(",")).join("L")}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  svg += `<circle id="sc-hot" r="6" fill="none" stroke="var(--accent-text)" stroke-width="2" opacity="0"/></svg>`;
  box.innerHTML = svg;
  const s = box.querySelector("svg"), hot = s.querySelector("#sc-hot");
  s.addEventListener("pointermove", e => {
    const b = s.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    let best = null, bd = 1e9;
    for (const t of pts){ const d = Math.hypot(X(tPos(t)) - x, (Y(t.year) - y) * .6); if (d < bd){ bd = d; best = t; } }
    if (!best || bd > 40){ hot.setAttribute("opacity", 0); hideTip(); return; }
    hot.setAttribute("cx", X(tPos(best))); hot.setAttribute("cy", Y(best.year)); hot.setAttribute("opacity", 1);
    const i = pts.indexOf(best), md = Math.round(median(pts.slice(Math.max(0, i - (win >> 1)), i + (win >> 1) + 1).map(x => x.year)));
    showTip(`<div class="eyebrow">#${tPos(best)} na playlist</div><div class="t">${esc(best.title)}</div>
      <div class="k"><span>${esc(best.artist)}</span></div><div class="k"><span>${best.ty === "single" ? TYPE_PT.single : esc(best.album)}</span></div><hr>
      <div class="k"><span>Lançada em</span><b>${best.year}</b></div>
      <div class="k"><span>Mediana do trecho</span><b>${md}</b></div>
      <div class="k"><span>Vs. o trecho</span><b>${best.year === md ? "na média" : (best.year > md ? "+" : "−") + Math.abs(best.year - md) + " anos"}</b></div>`, e);
  });
  s.addEventListener("pointerleave", () => { hot.setAttribute("opacity", 0); hideTip(); });
}
function renderDisc(){
  const el = $("#disc"); if (!el) return;
  const pl = state.upTo != null ? _activeByPl.filter(t => tPos(t) <= state.upTo) : _activeByPl;
  const seen = new Set(); const cum = pl.map(t => (seen.add(t.artist), seen.size));
  const contW = el.parentElement?.offsetWidth || 0; if (contW === 0) return;
  const mobile = contW < 420;
  const W = mobile ? 200 : 300, n = cum.length, mx = cum[n - 1];
  const H = Math.max(Math.round(W * 0.5), Math.min(W, Math.round(mx * W / Math.max(n, 1) + 8)));
  // Curva começa em (0, H-4) = origem do gráfico (0 faixas → 0 artistas)
  const pts = cum.map((c, i) => `${(i / Math.max(1, n - 1) * W).toFixed(1)},${(H - 4 - (c / mx) * (H - 8)).toFixed(1)}`);
  const P = `0,${(H - 4).toFixed(1)}L` + pts.join("L");
  const half = cum.findIndex(c => c >= Math.ceil(mx / 2));
  const halfX = (half / Math.max(1, n - 1) * W).toFixed(1);
  const pad = mobile ? 28 : 36;
  const NSEG = mobile ? 6 : 12;
  const segRates = Array.from({length: NSEG}, (_, s) => {
    const a = Math.floor(s * n / NSEG), b = Math.min(n - 1, Math.floor((s + 1) * n / NSEG) - 1);
    return (cum[b] - (a > 0 ? cum[a - 1] : 0)) / Math.max(1, b - a + 1);
  });
  const rMax = Math.max(...segRates, 0.001);

  // Busca exaustiva: todas as janelas contíguas de segmentos [s1..s2] (78 combinações)
  // Para cada janela: taxa = artistas novos no trecho / faixas do trecho
  // Pega as 2 janelas com maior taxa (Exploração) e as 2 com menor (Território Familiar),
  // sem sobreposição, com mínimo de ~6% da playlist (mínimo 8 faixas)
  const minZoneSpan = Math.max(8, Math.ceil(n * 0.06));
  const tX = k => k / Math.max(1, n - 1) * W;
  const tY = k => H - 4 - (cum[Math.min(k, n-1)] / mx) * (H - 8);
  const abbr = (name, maxW) => { const cw = 4.8; if (name.length * cw <= maxW) return name; let r = ''; for (const ch of name) { if ((r+ch).length*cw <= maxW) r += ch; else break; } return r; };
  // Mesmo algoritmo das fases de dominância do evo:
  // itera sobre as posições de faixas do tipo (novas / repetidas),
  // janela deslizante [l..r] sobre esse array, density = count / span,
  // span mínimo igual ao evo (piso 6, decai com tamanho da playlist)
  // Ordenação: maior % primeiro; desempate = maior intervalo (mais músicas)
  const PHASE_MIN_SPAN = Math.max(10, Math.ceil(n * 0.125));
  const isNew = cum.map((c, i) => i === 0 || c > cum[i - 1]);
  const newPos = isNew.reduce((a, v, i) => { if (v)  a.push(i); return a; }, []);
  const famPos = isNew.reduce((a, v, i) => { if (!v) a.push(i); return a; }, []);
  // Coleta todos os candidatos iterando sobre âncoras novas E familiares,
  // mas mede todos com a mesma métrica: % de artistas novos no intervalo.
  // Pool unificado → top-2 maior % = Exploração, bottom-2 menor % = Território Familiar.
  // Desempate de %: maior span (mais músicas) vence.
  const collectCandidates = (p) => {
    const m = p.length; if (m < 2) return [];
    const out = [];
    for (let l = 0; l < m; l++) {
      let r = l + 1;
      while (r < m && p[r] - p[l] + 1 < PHASE_MIN_SPAN) r++;
      for (; r < m; r++) {
        const tS = p[l], tE = p[r], span = tE - tS + 1;
        const newInWin = cum[tE] - (tS > 0 ? cum[tS - 1] : 0);
        out.push({tS, tE, span, density: newInWin / span});
      }
    }
    return out;
  };
  const allCandidates = [...collectCandidates(newPos), ...collectCandidates(famPos)];
  const pickBest = (sorted, count) => {
    const picked = [];
    for (const c of sorted) {
      if (picked.some(q => q.tS <= c.tE && q.tE >= c.tS)) continue;
      picked.push(c);
      if (picked.length >= count) break;
    }
    return picked;
  };
  const discSorted = pickBest([...allCandidates].sort((a, b) => b.density - a.density || b.span - a.span), 2).map((z, ri) => ({...z, type: 'disc', label: 'Expansão', rank: ri + 1}));
  const famSorted  = pickBest([...allCandidates].sort((a, b) => a.density - b.density || b.span - a.span), 2).map((z, ri) => ({...z, type: 'fam',  label: 'Familiar',  rank: ri + 1}));
  const zones = [...discSorted, ...famSorted];
  const dMax = discSorted[0]?.density || 1;
  const fMax = 1 - (famSorted[0]?.density ?? 0); // "familiaridade" do 1º
  const zoneCol = z => z.type === 'disc' ? 'var(--accent-fill)' : 'var(--ink-2)';
  let phaseDefs = '', phaseSvg = '';
  const phaseMusX = [], phaseArtY = [], phaseMusRanges = [], phaseArtRanges = []; // centros e ranges p/ colisão
  zones.forEach((z, i) => {
    const {tS, tE} = z;
    const px1 = tX(tS), px2 = tX(tE);
    const stripeW = Math.max(1, px2 - px1);
    const col = zoneCol(z);
    const cid = `dc_${i}`, gcid = `dg_cl_${i}`;
    phaseDefs += `<clipPath id="${gcid}"><rect x="${px1.toFixed(1)}" y="0" width="${stripeW.toFixed(1)}" height="${H}"/></clipPath>`;

    if (z.type === 'disc') {
      const yTop = tY(tE), yBot = tY(tS), zoneH = yBot - yTop;
      const sw = 10;
      let dc = `M0,${yBot.toFixed(1)}`;
      for (let k = tS; k <= tE; k++) dc += ` L${tX(k).toFixed(1)},${tY(k).toFixed(1)}`;
      dc += ` L0,${yTop.toFixed(1)} Z`;
      phaseSvg += `<path d="${dc}" fill="${col}" opacity="0.08"/>`;
      phaseSvg += `<rect x="${-sw}" y="${yTop.toFixed(1)}" width="${sw}" height="${zoneH.toFixed(1)}" fill="${col}" opacity="0.12"/>`;
      const discCy = (yTop + yBot) / 2;
      phaseArtY.push(discCy);
      phaseArtRanges.push([yTop, yBot]);
      const discLbl = z.label.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      const dlx = (-(sw + 4)).toFixed(1), dly = discCy.toFixed(1);
      if (discLbl) phaseSvg += `<text transform="rotate(-90,${dlx},${dly})" x="${dlx}" y="${dly}" text-anchor="middle" dominant-baseline="central" font-size="9" font-family="var(--body)" font-weight="800" fill="${col}">${discLbl}</text>`;
    } else {
      const bottomY = Math.max(...Array.from({length: tE-tS+1}, (_,k) => tY(tS+k)));
      const stripH = 10;
      phaseDefs += `<linearGradient id="${cid}" x1="0" y1="0" x2="0" y2="${bottomY.toFixed(1)}" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${col}" stop-opacity="0.08"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient>`;
      let dc = `M${px1.toFixed(1)},0 L${px2.toFixed(1)},0`;
      for (let k = tE; k >= tS; k--) dc += ` L${tX(k).toFixed(1)},${tY(k).toFixed(1)}`;
      dc += ' Z';
      phaseSvg += `<path d="${dc}" fill="url(#${cid})"/>`;
      phaseSvg += `<rect x="${px1.toFixed(1)}" y="${-stripH}" width="${stripeW.toFixed(1)}" height="${stripH}" fill="${col}" opacity="0.12"/>`;
      const famCx = (px1 + px2) / 2;
      phaseMusX.push(famCx);
      phaseMusRanges.push([px1, px2]);
      const famLbl = z.label.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
      if (famLbl) phaseSvg += `<text x="${famCx.toFixed(1)}" y="${(-(stripH + 3)).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="9" font-family="var(--body)" font-weight="800" fill="${col}">${famLbl}</text>`;
    }
  });

  const gradStops = segRates.map((r, i) => {
    const t = r / rMax, pct = (i / NSEG * 100).toFixed(1);
    return `<stop offset="${pct}%" stop-color="hsla(var(--h),${Math.round(25 + t * 60)}%,${Math.round(32 + t * 32)}%,${(0.06 + t * 0.44).toFixed(2)})"/>`;
  }).join("") + (() => { const t = segRates[NSEG - 1] / rMax; return `<stop offset="100%" stop-color="hsla(var(--h),${Math.round(25 + t * 60)}%,${Math.round(32 + t * 32)}%,${(0.06 + t * 0.44).toFixed(2)})">`; })();
  // Maior sequência consecutiva sem artista novo
  let maxGap = 0, curGap = 0;
  for (let i = 0; i < n; i++) { if (isNew[i]) { maxGap = Math.max(maxGap, curGap); curGap = 0; } else curGap++; }
  maxGap = Math.max(maxGap, curGap);

  // "artistas →" rotacionado: ~77px de comprimento → raio visual ~40px
  const ART_GAP = 50;
  const ART_AVOID = [10, H, ...phaseArtY];
  const collidesY = y => ART_AVOID.some(ay => Math.abs(y - ay) < ART_GAP);
  let artLblY = H / 3;
  if (collidesY(artLblY)) {
    let t = artLblY;
    while (collidesY(t) && t <= H - ART_GAP) t++;
    if (!collidesY(t)) { artLblY = t; }
    else {
      t = artLblY;
      while (collidesY(t) && t >= ART_GAP) t--;
      if (!collidesY(t)) artLblY = t;
    }
  }

  // "músicas →": ~80px → raio ~40px; gap = 55px
  const MUS_GAP = 55;
  const MUS_AVOID = [0, W, ...phaseMusX];
  const collidesX = x => MUS_AVOID.some(ax => Math.abs(x - ax) < MUS_GAP);
  let musLblX = W / 2;
  if (collidesX(musLblX)) {
    let t = musLblX;
    while (collidesX(t) && t >= MUS_GAP) t--;
    if (!collidesX(t)) { musLblX = t; }
    else {
      t = musLblX;
      while (collidesX(t) && t <= W - MUS_GAP) t++;
      if (!collidesX(t)) musLblX = t;
    }
  }

  // Eixos e marcações — step "redondo" que dá 3–7 divisões
  const niceStep = max => { const [lo,hi] = mobile ? [2,4] : [3,7]; for (const s of [500,200,100,50,25,20,10,5,2,1]) if (max/s>=lo && max/s<=hi) return s; return 1; };
  const xStep = niceStep(n), yStep = niceStep(mx);
  const aS = `hsla(var(--h),40%,70%,`; // prefixo de cor dos eixos
  let gridSvg = '', xLblSvg = '', yLblSvg = '';
  // Linhas dos eixos (x em baixo, y na esquerda)
  gridSvg += `<line x1="0" y1="${H-4}" x2="${W}" y2="${H-4}" stroke="${aS}.22)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  gridSvg += `<line x1="0" y1="4" x2="0" y2="${H-4}" stroke="${aS}.22)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  // Meios dos eixos — calculados antes de desenhar para usar posições finais dos labels
  const midCurveCol = `var(--ink)`;
  const midX = (W/2).toFixed(1), midY = ((H-4+4)/2).toFixed(1);
  const midKx = Math.min(Math.round((n-1)/2), cum.length-1);
  const midCurveArt = cum[midKx];
  const midCurveTrack = pl[half] ? pl[half].n : half + 1;
  let midTrackLeftX = -5;
  const midTrackCollides = x =>
    phaseArtRanges.some(([yt, yb]) => parseFloat(midY) >= yt - 5 && parseFloat(midY) <= yb + 5 && x > -15);
  while (midTrackCollides(midTrackLeftX) && midTrackLeftX > -120) midTrackLeftX--;
  const midCurveArtPct = Math.round(midCurveArt / mx * 100);
  const midCurveTrackPct = Math.round(half / Math.max(1, n - 1) * 100);
  // Linhas tracejadas; pct% do artista fica abaixo do eixo x (evita colisão com rótulos de fases no topo)
  gridSvg += `<line x1="${midX}" y1="4" x2="${midX}" y2="${H-4}" stroke="${midCurveCol}" stroke-width="1" stroke-dasharray="4 4" opacity=".35" vector-effect="non-scaling-stroke"/>`;
  gridSvg += `<line x1="${midTrackLeftX}" y1="${midY}" x2="${W}" y2="${midY}" stroke="${midCurveCol}" stroke-width="1" stroke-dasharray="4 4" opacity=".35" vector-effect="non-scaling-stroke"/>`;
  gridSvg += `<text font-size="9" fill="${midCurveCol}" font-family="var(--body)" text-anchor="start" dominant-baseline="middle" x="${midTrackLeftX + 4}" y="${midY}">${midCurveTrackPct}%</text>`;
  // Marcações do eixo X — midLblHalf: zona de exclusão ao redor do rótulo central (maior no mobile)
  const midLblHalf = mobile ? Math.round(("#" + Math.round(n/2) + " · " + midCurveArtPct + "%").length * 4.5 / 2) + 30 : 20;
  for (let v = xStep; v < n; v += xStep) {
    const tx = (v / (n-1) * W).toFixed(1);
    gridSvg += `<line x1="${tx}" x2="${tx}" y1="4" y2="${H-4}" stroke="${aS}.05)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    gridSvg += `<line x1="${tx}" x2="${tx}" y1="${H-4}" y2="${H-1}" stroke="${aS}.35)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    if (Math.abs(+tx) >= 20 && Math.abs(+tx - W) >= 20 && Math.abs(+tx - W/2) >= midLblHalf)
      xLblSvg += `<text font-size="9" fill="${aS}.4)" font-family="var(--body)" text-anchor="middle" x="${(pad + +tx).toFixed(1)}" y="${H+11}">#${v}</text>`;
  }
  // Marcações do eixo Y
  for (let v = yStep; v < mx; v += yStep) {
    const ty = (H - 4 - (v/mx)*(H-8)).toFixed(1);
    gridSvg += `<line x1="0" x2="${W}" y1="${ty}" y2="${ty}" stroke="${aS}.05)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    gridSvg += `<line x1="-3" x2="0" y1="${ty}" y2="${ty}" stroke="${aS}.35)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    if (Math.abs(+ty - 10) >= 12 && Math.abs(+ty - (H - 4)) >= 12 && Math.abs(+ty - H/2) >= 14)
      yLblSvg += `<text font-size="9" fill="${aS}.4)" font-family="var(--body)" text-anchor="start" dominant-baseline="middle" x="${pad+W+6}" y="${ty}">${v}</text>`;
  }
  // Labels do ponto médio — desviam se colidirem com outros labels
  // Ticks próximos de W/2 omitidos; label do pico fica acima do gráfico — sem colisão possível
  const xMidCollides = false;
  xLblSvg += `<text font-size="9" fill="hsl(var(--h),55%,68%)" font-family="var(--body)" text-anchor="middle" x="${(pad + W/2).toFixed(1)}" y="${xMidCollides ? H+21 : H+11}">#${Math.round(n/2)} · ${midCurveArtPct}%</text>`;
  const yMidTy = (H-4+4)/2;
  const yMidCollides = (() => {
    for (let v = yStep; v < mx; v += yStep) { if (Math.abs(yMidTy - (H-4-(v/mx)*(H-8))) < 12) return true; }
    return false;
  })();
  yLblSvg += `<text font-size="9" fill="hsl(var(--h),55%,68%)" font-family="var(--body)" text-anchor="start" dominant-baseline="middle" x="${yMidCollides ? pad+W+16 : pad+W+6}" y="${yMidTy.toFixed(1)}">${Math.round(mx/2)}</text>`;

  // Setas dos eixos — ficam acima das fases e dos labels do pico
  // Setas ficam além de TODOS os labels relevantes de cada eixo
  // Baixo (músicas): coleta todos os y de labels abaixo do gráfico
  const belowLabelsY = [H + 11]; // tick labels, #0, #n (sempre em H+11)
  if (xMidCollides) belowLabelsY.push(H + 21); // mid x-label deslocado para H+21
  const arrowBotY = Math.max(...belowLabelsY) + 11;
  // Direita (artistas): coleta todos os x-extent de labels à direita do gráfico
  const yNumW = Math.ceil(Math.max(String(mx).length, String(Math.round(mx/2)).length) * 4.5) + 2;
  const rightLabelsX = [W + 6 + yNumW]; // tick labels, mx, 0 (text-anchor="start" a partir de W+6)
  if (yMidCollides) rightLabelsX.push(W + 16 + yNumW); // mid y-label deslocado para W+16
  const arrowRightX = Math.max(...rightLabelsX) + 3;
  const axCol = `hsla(var(--h),40%,70%,.7)`;
  const arrowMidY = ((H - 4 + 4) / 2).toFixed(1);
  let axisArrowsSvg = '';
  // Seta horizontal → (eixo músicas) — abaixo dos labels do eixo X
  axisArrowsSvg += `<line x1="0" y1="${arrowBotY}" x2="${W - 10}" y2="${arrowBotY}" stroke="${axCol}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
  axisArrowsSvg += `<path d="M${W-12},${arrowBotY-4} L${W},${arrowBotY} L${W-12},${arrowBotY+4}" fill="none" stroke="${axCol}" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  if (!mobile) axisArrowsSvg += `<text font-size="9" fill="${axCol}" font-family="var(--body)" text-anchor="middle" dominant-baseline="hanging" x="${(W/2).toFixed(1)}" y="${arrowBotY + 4}">músicas</text>`;
  // Seta vertical ↑ (eixo artistas) — à direita dos labels do eixo Y
  axisArrowsSvg += `<line x1="${arrowRightX}" y1="${H-4}" x2="${arrowRightX}" y2="12" stroke="${axCol}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
  axisArrowsSvg += `<path d="M${arrowRightX-4},12 L${arrowRightX},4 L${arrowRightX+4},12" fill="none" stroke="${axCol}" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  if (!mobile) axisArrowsSvg += `<text font-size="9" fill="${axCol}" font-family="var(--body)" text-anchor="middle" dominant-baseline="middle" transform="rotate(90,${arrowRightX+5},${arrowMidY})" x="${arrowRightX+5}" y="${arrowMidY}">artistas</text>`;

  el.innerHTML = `<svg viewBox="0 0 ${W + pad * 2} ${H + pad}" style="width:100%;height:100%;display:block;overflow:visible" aria-label="Artistas acumulados ao longo da playlist">
    <defs>
      <linearGradient id="dg" x1="0" x2="1" y1="0" y2="0" gradientUnits="objectBoundingBox">${gradStops}</linearGradient>
      ${phaseDefs}
    </defs>
    <g transform="translate(${pad},0)">
      ${gridSvg}
      ${phaseSvg}
      <path d="M${P}" fill="none" stroke="var(--accent-text)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
      ${axisArrowsSvg}
    </g>
    <text font-size="9" fill="hsla(var(--h),40%,70%,.55)" font-family="var(--body)" text-anchor="middle" x="${pad}"      y="${H + 11}">#0</text>
    <text font-size="9" fill="hsla(var(--h),40%,70%,.55)" font-family="var(--body)" text-anchor="end"    x="${pad + W}" y="${H + 11}">#${n}</text>
    <text font-size="9" fill="hsla(var(--h),40%,70%,.55)" font-family="var(--body)" text-anchor="start"   x="${pad+W+6}"  y="10">${mx}</text>
    <text font-size="9" fill="hsla(var(--h),40%,70%,.55)" font-family="var(--body)" text-anchor="start"   x="${pad+W+6}"  y="${H}"  dominant-baseline="middle">0</text>
    ${xLblSvg}${yLblSvg}
  </svg>`;
  el.parentElement.style.aspectRatio = `${W + pad * 2}/${H + pad}`;
  el.style.display = "flex"; el.style.flexDirection = "column";
  const gapChip = document.getElementById('dsc-gap-chip');
  if (gapChip) gapChip.innerHTML = `<b>${maxGap}</b><span>faixas seguidas sem artista novo</span>`;
  // Atualizar chips do card durante a animação
  const rateChip  = document.getElementById('dsc-rate-chip');
  const avgChip   = document.getElementById('dsc-avg-chip');
  const halfChip  = document.getElementById('dsc-half-chip');
  const lastChip  = document.getElementById('dsc-last-chip');
  const curveChip = document.getElementById('dsc-curve-chip');
  if (rateChip || avgChip || halfChip || lastChip || curveChip) {
    const liveRate = Math.round(n / Math.max(1, mx));
    const ptBR1 = v => v.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
    const liveAvg  = mx / Math.max(1, n) * 100;
    const liveHalf = cum.findIndex(c => c >= Math.ceil(mx / 2));
    const liveHalfPct = liveHalf / Math.max(1, n - 1) * 100;
    let lastNewK = 0; for (let k = n - 1; k > 0; k--) if (cum[k] > cum[k - 1]) { lastNewK = k; break; }
    const liveLastN = pl[lastNewK] ? tPos(pl[lastNewK]) : lastNewK + 1;
    const midK = Math.round((n - 1) / 2);
    const liveMidArtRaw = cum[midK] / Math.max(1, mx) * 100;
    const curveT = liveMidArtRaw >= 65 ? 'curva acima da linha' : liveMidArtRaw <= 40 ? 'curva abaixo da linha' : 'curva próxima da linha';
    if (rateChip)  rateChip.innerHTML  = `<b>${liveRate}</b><span>faixas por artista novo</span>`;
    if (avgChip)   avgChip.innerHTML   = `<b>${ptBR1(liveAvg)}%</b><span>média de novidades por faixa</span>`;
    if (halfChip)  halfChip.innerHTML  = `<b>${ptBR1(liveHalfPct)}%</b><span>da playlist até a metade dos artistas</span>`;
    if (lastChip)  lastChip.innerHTML  = `<b>#${liveLastN}</b><span>último artista novo</span>`;
    if (curveChip) curveChip.innerHTML = `<b>${ptBR1(liveMidArtRaw)}%</b><span>dos artistas na 1ª metade · ${curveT}</span>`;
  }

  const zonesEl = el.closest('.disc-row')?.querySelector('.dsc-zones');
  if (zonesEl) {
    const tn = k => pl[k] ? `#${tPos(pl[k])}` : `#${k+1}`;
    const ptBR1 = v => v.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
    const pct = z => `${ptBR1(z.density * 100)}%`;
    const row = z => { const c = zoneCol(z); return `<div class="dsc-zrow" style="color:${c}"><span class="dsc-zrank">${z.rank}ª</span><span class="dsc-zrange">${tn(z.tS)}–${tn(z.tE)}</span><span class="dsc-zpct">${pct(z)} novas</span></div>`; };
    const disc = zones.filter(z => z.type === 'disc');
    const fam  = zones.filter(z => z.type === 'fam');
    const avgDensity = cum[n - 1] / n;
    const contrastRatio = (disc[0]?.density ?? 0) > 0 && (fam[0]?.density ?? 0) > 0
      ? +((disc[0].density / fam[0].density).toFixed(1)) : null;
    const five = [
      {z: fam[0],  label: 'Familiar 1ª', numVal: fam[0]?.density ?? 0},
      {z: fam[1],  label: 'Familiar 2ª', numVal: fam[1]?.density ?? 0},
      {z: null,    label: 'Média',        density: avgDensity, numVal: avgDensity, col: 'var(--ink)'},
      {z: disc[1], label: 'Expansão 2ª', numVal: disc[1]?.density ?? 0},
      {z: disc[0], label: 'Expansão 1ª', numVal: disc[0]?.density ?? 0},
      {z: null,    label: 'Contraste',    val: contrastRatio ? `${contrastRatio.toLocaleString('pt-BR',{maximumFractionDigits:1})}×` : '—', numVal: -1, col: 'var(--ink)'},
    ].filter(p => p.z !== undefined).sort((a, b) => b.numVal - a.numVal);
    const fiveHtml = five.map(p => {
      const c = p.z ? zoneCol(p.z) : p.col;
      const valStr = p.val ?? `${ptBR1((p.z ? p.z.density : p.density) * 100)}%`;
      const rangeStr = p.z ? `${tn(p.z.tS)}–${tn(p.z.tE)}` : (p.rangeStr ?? '');
      return `<div class="dsc-five-item" style="color:${c}"><span class="dsc-five-pct">${valStr}</span><span class="dsc-five-lbl">${p.label}</span>${rangeStr ? `<span class="dsc-five-range">${rangeStr}</span>` : ''}</div>`;
    }).join('');
    zonesEl.innerHTML = `<div class="dsc-five">${fiveHtml}</div>`;
  }
  if (TM_N >= 2 && !TM_REDUCE) {
    const article = el.closest('article');
    if (article && !article._discCtrl) {
      let tools = article.querySelector(':scope > .card-tools');
      if (!tools) {
        tools = document.createElement('div'); tools.className = 'card-tools';
        const discRow = article.querySelector('.disc-row');
        article.insertBefore(tools, discRow || article.querySelector('.kick') || null);
      }
      const ctrl = makeCardControls('disc', false, true);
      tools.appendChild(ctrl.grp);
      article._discCtrl = ctrl;
    }
  }
}
function renderNote(){
  const nc = chapCount(NN); $("#ins-note").textContent = `${IS.journey ? `Ordem de entrada = coluna "número" da lista (#1 é a mais antiga na playlist). Partes = ${nc} blocos de ~${Math.round(NN / nc)} adições. ` : ""}Cada faixa conta uma vez para o artista exatamente como está escrito na lista. Índice de concentração = soma dos quadrados das participações (HHI). Os textos desta aba são gerados por regras a partir dos dados atuais e mudam quando a lista muda.`;
}
function renderTechBar(){
  const b = $("#tech-toggle"), bc = $("#ins-tech-cta-btn");
  b.setAttribute("aria-pressed", techOn);
  b.textContent = techOn ? "Ver insights simples" : "Ver insights técnicos";
  if (bc){ bc.setAttribute("aria-pressed", techOn); bc.textContent = techOn ? "Insights simples" : "Insights técnicos"; }
  $("#insights").dataset.view = techOn ? "tech" : "simple";
  $("#tech-hint").textContent = techOn ? "Mostrando só a análise técnica: jornada da playlist, cards avançados e metodologia." : "Mostrando a leitura simples: resumo e cards principais.";
}
$("#tech-toggle").addEventListener("click", () => {
  techOn = !techOn;
  try { localStorage.setItem(TECH_KEY, techOn ? "1" : "0"); } catch (e) {}
  try { renderCards(); } catch(e){ console.error("renderCards:", e); }
  try { renderDisc(); } catch(e){ console.error("renderDisc:", e); }
  renderTechBar(); animateInsights();
  dispatchEvent(new Event("fx:refresh"));
});
(function buildInsights(){
  try { renderHero(); renderJourney(); renderCards(); renderDisc(); renderTechBar(); renderNote(); }
  catch (e){ console.error(e); $("#mix").innerHTML = `<article class="card ic"><h3>Não foi possível gerar os insights</h3><p>${esc(e.message)}</p></article>`; }
})();

function animateInsights(){
  _updateJourneyNote();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll("#insights .decades i").forEach(i => i.style.height = `${Math.max(4, i.dataset.h / 100 * 80)}px`);
    document.querySelectorAll("#insights .stack i").forEach(i => i.style.flexGrow = i.dataset.g);
    document.querySelectorAll("#insights i[data-w]").forEach(i => i.style.width = i.dataset.w + "%");
    document.querySelectorAll("#insights .fav-arc[data-arc]").forEach(el => el.setAttribute("stroke-dasharray", el.dataset.arc));
    document.querySelectorAll("#heat .hc").forEach((el, k) => setTimeout(() => el.style.background = el.dataset.bg, k * 6));
    drawScatter();
    try { renderDisc(); } catch(e){ console.error('renderDisc:', e); }
  }));
}


/* ================= DATA TOOLS: import · table · export ================= */
const ICON = {
  list: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3.5h12M2 8h12M2 12.5h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>',
  up: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 11V2.5M4.5 6 8 2.5 11.5 6M2.5 13.5h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  down: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5V11M4.5 7.5 8 11l3.5-3.5M2.5 13.5h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  x: '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  sync: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 6.5A5.5 5.5 0 0 0 3.3 4.6M2.5 9.5a5.5 5.5 0 0 0 10.2 1.9M3 2v3h3M13 14v-3h-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  palette: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 4.4 11.4c.6-.5.5-1.4-.2-1.7a1 1 0 0 1 .8-1.8h.8c.7 0 1.2-.6 1.2-1.4A6.5 6.5 0 0 0 8 1.5z" stroke="currentColor" stroke-width="1.3" fill="none"/><circle cx="5.5" cy="5.5" r=".95" fill="currentColor"/><circle cx="8" cy="4" r=".95" fill="currentColor"/><circle cx="10.5" cy="5.5" r=".95" fill="currentColor"/><circle cx="5" cy="9.5" r=".95" fill="currentColor"/></svg>',
  reset: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 1 0 .8-2.7M3 3.5V6h2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  tag: '<svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h6l6 6-6 6-6-6V2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="none"/><circle cx="5.5" cy="5.5" r="1" fill="currentColor"/></svg>',
  tools: '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" fill="none"><line x1="2" y1="4" x2="14" y2="4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="2" y1="12" x2="14" y2="12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="6" cy="4" r="2" fill="currentColor"/><circle cx="10" cy="8" r="2" fill="currentColor"/><circle cx="6" cy="12" r="2" fill="currentColor"/></svg>'
};
function pad2(n){ return String(n).padStart(2, "0"); }
function durTxt(s){ return !s ? "" : `${Math.floor(s / 60)}:${pad2(s % 60)}`; }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; };
const currentRows = (useCorrected = false) => BY_PLAYLIST.map(t => { const alb = useCorrected ? (t.album === NI ? "" : t.album) : (t.albumRaw === NI ? "" : t.albumRaw); const r = [t.n, t.title, t.artistRaw, alb, t.sec, useCorrected ? t.date : t.dateRaw]; if (t.m){ const {p, ...rest} = t.m; r.push(rest); } return r; });

/* ---------- modal system ---------- */
const modalStack = [];
function openModal({title, sub = "", body, foot, size = "", headerExtra = "", onClose}){
  const bg = document.createElement("div");
  bg.className = "mbg";
  bg.innerHTML = `<div class="modal${size ? " m-" + size : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <header class="mh"><div class="mh-left"><div><h3>${esc(title)}</h3>${sub ? `<p>${sub}</p>` : ""}</div>${headerExtra ? `<div class="mh-extra">${headerExtra}</div>` : ""}</div><button class="mx" type="button" aria-label="Fechar">${ICON.x}</button></header>
    <div class="mb"></div><footer class="mf"></footer></div>`;
  const m = bg.querySelector(".modal");
  if (typeof body === "string") m.querySelector(".mb").innerHTML = body; else m.querySelector(".mb").appendChild(body);
  if (foot) { if (typeof foot === "string") m.querySelector(".mf").innerHTML = foot; else m.querySelector(".mf").appendChild(foot); } else m.querySelector(".mf").remove();
  const close = () => { bg.classList.remove("on"); setTimeout(() => bg.remove(), 250); const i = modalStack.indexOf(api); if (i >= 0) modalStack.splice(i, 1); onClose && onClose(); if (!modalStack.length) document.body.style.overflow = ""; };
  const api = {bg, m, close, q: s => m.querySelector(s)};
  bg.addEventListener("pointerdown", e => { if (e.target === bg) close(); });
  const mb = m.querySelector(".mb");
  if (mb) bg.addEventListener("wheel", e => {
    // Se o evento vem de um elemento interno com scroll próprio e ainda tem conteúdo para rolar, não interceptar
    const inner = e.target.closest('.ptab, .list, .tbscroll, .cd-side, .cov-singles-modal, .ti-wrap, .gm-modal-col-scroll-queue, .gm-modal-col-scroll-done');
    if (inner && inner.scrollHeight > inner.clientHeight) {
      const atTop = inner.scrollTop <= 0 && e.deltaY < 0;
      const atBottom = inner.scrollTop + inner.clientHeight >= inner.scrollHeight - 1 && e.deltaY > 0;
      if (!atTop && !atBottom) return;
    }
    e.preventDefault();
    mb.scrollTop += e.deltaY;
  }, {passive: false});
  m.querySelector(".mx").addEventListener("click", close);
  document.body.appendChild(bg); document.body.style.overflow = "hidden";
  requestAnimationFrame(() => bg.classList.add("on"));
  modalStack.push(api);
  setTimeout(() => { const f = m.querySelector("[autofocus], textarea, input[type=search]"); f && f.focus({preventScroll: true}); }, 80);
  return api;
}
document.addEventListener("keydown", e => { if (e.key === "Escape" && modalStack.length){ e.stopPropagation(); modalStack[modalStack.length - 1].close(); } }, true);
function confirmModal({title, html, ok = "Confirmar", cancel = "Cancelar", danger = false, extra}){
  return new Promise(res => {
    let done = false;
    const foot = document.createElement("div"); foot.className = "mfrow";
    foot.innerHTML = `${extra ? `<button class="gbtn" type="button" data-x>${extra.label}</button>` : ""}<span class="sp"></span><button class="gbtn" type="button" data-c>${cancel}</button><button class="pbtn ${danger ? "danger" : ""}" type="button" data-o autofocus>${ok}</button>`;
    const md = openModal({title, body: `<div class="confirm">${html}</div>`, foot, size: "sm", onClose: () => { if (!done) res(false); }});
    foot.querySelector("[data-c]").onclick = () => md.close();
    foot.querySelector("[data-o]").onclick = () => { done = true; md.close(); res(true); };
    if (extra) foot.querySelector("[data-x]").onclick = extra.run;
  });
}

/* ---------- commit: save the new list and rebuild the whole dashboard ---------- */
async function commitRows(rows, flash, allowRemove = false){
  const sorted = [...rows].sort((a, b) => a[0] - b[0]).map((r, i) => r[6] ? [i + 1, r[1], r[2], r[3], r[4], r[5], r[6]] : [i + 1, r[1], r[2], r[3], r[4], r[5]]);
  if (!sorted.length){ toast("A playlist não pode ficar vazia."); return; }
  writeStore({rows: sorted, updated: Date.now(), ...(allowRemove ? {_allowRemove: true} : {})});
  /* confere se o navegador realmente gravou (abrir o arquivo via file:// pode bloquear
     localStorage em alguns navegadores/modos de privacidade) antes de recarregar */
  const verify = readStore();
  const persisted = verify && Array.isArray(verify.rows) && verify.rows.length === sorted.length;
  if (!persisted){
    const proceed = await confirmModal({title: "O navegador pode estar bloqueando o salvamento", danger: true, ok: "Continuar mesmo assim",
      html: `<p>Não foi possível confirmar que os dados foram gravados no navegador. Isso costuma acontecer quando o arquivo é aberto direto (<code>file://</code>) e o navegador restringe o armazenamento local nesse modo.</p><p><strong>Se continuar, as músicas podem sumir ao recarregar ou fechar a página.</strong></p><p class="muted">Exporte um backup agora, ou cancele e tente em outro navegador.</p>`,
      extra: {label: `${ICON.down} Exportar backup`, run: () => exportTxt()}});
    if (!proceed) return;
  }
  setFlash(flash);
  document.body.classList.add("leaving");
  setTimeout(() => safeReload('import-done'), 260);
}
const RESET_PHRASE = "EU ACEITO RESETAR A LISTA DE MÚSICAS";
// apagar a playlist inteira não tem volta: só libera depois de digitar a frase (sem diferenciar maiúscula/acento)
function confirmReset(){
  const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim().toUpperCase();
  return new Promise(res => {
    let done = false;
    const foot = document.createElement("div"); foot.className = "mfrow";
    foot.innerHTML = `<button class="gbtn" type="button" data-x>${ICON.down} Exportar atual</button><span class="sp"></span><button class="gbtn" type="button" data-c autofocus>Cancelar</button><button class="pbtn danger" type="button" data-o disabled>Apagar e restaurar</button>`;
    const md = openModal({title: "Apagar a sua playlist?", size: "sm", foot, onClose: () => { if (!done) res(false); },
      body: `<div class="confirm">
        <p><strong>Isso apaga as ${faixas(NN)} da sua playlist</strong> e o painel volta para a lista de exemplo do site. Não dá pra desfazer.</p>
        <p class="muted">Se quiser guardar a lista, clique em "Exportar atual" antes.</p>
        <p style="margin-top:14px">Para confirmar, digite <strong class="rs-phrase">${RESET_PHRASE}</strong></p>
        <div class="imrow"><input type="text" id="rs-in" autocomplete="off" spellcheck="false" placeholder="${RESET_PHRASE}"></div></div>`});
    const inp = md.q("#rs-in"), go = foot.querySelector("[data-o]");
    inp.addEventListener("input", () => { go.disabled = norm(inp.value) !== norm(RESET_PHRASE); });
    inp.addEventListener("paste", e => e.preventDefault());   // tem que digitar, não colar
    foot.querySelector("[data-x]").onclick = () => exportTxt();
    foot.querySelector("[data-c]").onclick = () => md.close();
    go.onclick = () => { done = true; md.close(); res(true); };
  });
}
async function restoreOriginal(){
  const ok = await confirmReset();
  if (!ok) return;
  clearStore(); setFlash(`Playlist original restaurada · ${faixas(DEFAULT_RAW.length)}`);
  document.body.classList.add("leaving"); setTimeout(() => safeReload('restore-original'), 260);
}

/* ---------- parsing: TSV / CSV / XLSX into rows ---------- */
function splitCSV(line, sep){
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++){
    const ch = line[i];
    if (q){ if (ch === '"' && line[i + 1] === '"'){ cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
    else if (ch === '"') q = true; else if (ch === sep){ out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur); return out;
}
function textToCells(text){
  const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter(l => l.trim());
  if (!lines.length) return [];
  const sample = lines.slice(0, 5).join("\n");
  const sep = sample.includes("\t") ? "\t" : (sample.split(";").length > sample.split(",").length ? ";" : ",");
  return lines.map(l => sep === "\t" ? l.split("\t") : splitCSV(l, sep));
}
function parseDur(v){
  if (v == null) return null; const s = String(v).trim(); if (!s) return null;
  let m;
  if ((m = s.match(/^(\d{1,2}):(\d{1,2}):(\d{2})$/))) return +m[1] * 3600 + +m[2] * 60 + +m[3];
  if ((m = s.match(/^(\d{1,3}):(\d{2})$/))) return +m[1] * 60 + +m[2];
  if (/^0?[.,]\d+$/.test(s)) return Math.round(parseFloat(s.replace(",", ".")) * 86400);   // Excel time fraction
  if (/^\d+$/.test(s) && +s >= 20 && +s < 36000) return +s;                                  // plain seconds
  return undefined;
}
function parseDate(v){
  if (v == null) return ""; const s = String(v).trim(); if (!s) return "";
  let m;
  if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) return `${m[1]}-${pad2(m[2])}-${pad2(m[3])}`;
  if ((m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/))) return `${m[3]}-${pad2(m[2])}-${pad2(m[1])}`;
  if ((m = s.match(/^(\d{4})[-/.](\d{1,2})$/))) return `${m[1]}-${pad2(m[2])}-01`;
  if (/^\d{4}$/.test(s) && +s > 1900 && +s < 2100) return s;
  if (/^\d{5}(\.\d+)?$/.test(s)){ const d = new Date(Date.UTC(1899, 11, 30) + Math.round(parseFloat(s)) * 864e5); return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`; }   // Excel serial
  return undefined;
}
const HDR = {n: /^(n[uú]mero|numero|n[ºo°]?|#|pos(i[cç][aã]o)?|ordem|index)$/i, title: /^(m[uú]sicas?|faixas?|t[ií]tulo|title|track|song|nome(_da_m[uú]sica)?)$/i, artist: /^(bandas?|artistas?|banda_artista|banda\/artista|artist|int[eé]rprete)$/i,
  album: /^([aá]lbum|album)$/i, dur: /^(dura[cç][aã]o|tempo|duration|length|dur)$/i, date: /^(data|lan[cç]amento|data_(de_)?lan[cç]amento|release(_date)?|ano|year|date)$/i,
  meta: /^(dados_spotify|meta)$/i};
// coluna extra que a própria exportação em texto grava: os dados do Spotify em JSON (explícita, tipo…)
function parseMeta(v){
  if (!v || v[0] !== "{") return null;
  try { const m = JSON.parse(v); return m && typeof m === "object" && !Array.isArray(m) ? m : null; } catch (e) { return null; }
}
function cellsToRows(cells){
  const warnings = []; let start = 0, map = null;
  const h = cells[0] ? cells[0].map(c => String(c).trim().toLowerCase().replace(/\s+/g, "_")) : [];
  // a header row names at least two known columns and has no value that looks like data (a duration)
  const hasHeader = Object.keys(HDR).filter(k => h.some(c => HDR[k].test(c))).length >= 2 && !h.some(c => /^\d{1,3}:\d{2}$/.test(c));
  if (hasHeader){
    map = {}; start = 1;
    h.forEach((c, i) => { for (const k of Object.keys(HDR)) if (map[k] === undefined && HDR[k].test(c)) { map[k] = i; break; } });
  }
  const rows = [];
  for (let li = start; li < cells.length; li++){
    const c = cells[li].map(x => String(x == null ? "" : x).trim());
    if (!c.some(Boolean)) continue;
    let n, title, artist, album, dur, date, metaTxt;
    if (map){ n = c[map.n]; title = c[map.title]; artist = c[map.artist]; album = c[map.album]; dur = c[map.dur]; date = c[map.date]; metaTxt = map.meta !== undefined ? c[map.meta] : undefined; }
    else if (c.length >= 6 && /^\d+$/.test(c[0])) [n, title, artist, album, dur, date, metaTxt] = c;
    else if (c.length >= 5) [title, artist, album, dur, date] = c;
    else if (c.length >= 2){ [title, artist, album, dur, date] = c; }
    else { warnings.push({line: li + 1, msg: "linha com poucas colunas, ignorada"}); continue; }
    if (!title){ warnings.push({line: li + 1, msg: "sem nome da música, ignorada"}); continue; }
    let sec = parseDur(dur);
    if (sec === undefined){ warnings.push({line: li + 1, msg: `duração "${dur}" não reconhecida (fica 0:00)`}); sec = 0; }
    if (sec === null){ warnings.push({line: li + 1, msg: "sem duração (fica 0:00 e não entra na média)"}); sec = 0; }
    let d = parseDate(date);
    if (d === undefined){ warnings.push({line: li + 1, msg: `data "${date}" não reconhecida (fica "${NI}")`}); d = ""; }
    if (!artist) warnings.push({line: li + 1, msg: `sem artista (fica "${NI}")`});
    const meta = parseMeta(metaTxt);
    rows.push({n: /^\d+$/.test(n || "") ? +n : null, title, artist: artist || "", album: album || "", sec, date: d, ...(meta ? {meta} : {})});
  }
  return {rows, warnings};
}
// texto solto colado sem querer vira poucas "faixas" sem duração nem data reconhecidas, com
// título/artista com cara de frase cortada no meio — nesse caso é melhor avisar do que fingir
// que importou música de verdade (uma vírgula no meio da frase pode virar um "artista" falso)
function looksLikeGarbage(parsed){
  if (!parsed || !parsed.rows.length || parsed.rows.length > 3) return false;
  return parsed.rows.every(r => {
    if (r.sec || r.date) return false; // duração ou data reconhecidas: provavelmente é dado de verdade
    const text = `${r.title || ""} ${r.artist || ""}`.trim();
    const words = text.split(/\s+/).filter(Boolean).length;
    return text.length > 60 || words > 9 || /[.!?]\s|\.\)|\)\./.test(text);
  });
}
/* minimal XLSX reader (ZIP + XML), using the browser's own inflater */
async function xlsxToCells(buf){
  const dv = new DataView(buf), u8 = new Uint8Array(buf);
  let eocd = -1; for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) if (dv.getUint32(i, true) === 0x06054b50){ eocd = i; break; }
  if (eocd < 0) throw new Error("arquivo .xlsx inválido");
  const cnt = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true);
  const files = {}; const dec = new TextDecoder();
  for (let i = 0; i < cnt; i++){
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nlen = dv.getUint16(p + 28, true), elen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const name = dec.decode(u8.slice(p + 46, p + 46 + nlen));
    files[name] = {method, csize, off}; p += 46 + nlen + elen + clen;
  }
  const read = async name => {
    const f = files[name]; if (!f) return null;
    const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), data = u8.slice(start, start + f.csize);
    if (f.method === 0) return dec.decode(data);
    if (typeof DecompressionStream === "undefined") throw new Error("este navegador não lê .xlsx compactado; exporte como texto");
    const ds = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return await new Response(ds).text();
  };
  const xml = s => new DOMParser().parseFromString(s, "application/xml");
  const ssXml = await read("xl/sharedStrings.xml");
  const ss = ssXml ? [...xml(ssXml).getElementsByTagName("si")].map(si => [...si.getElementsByTagName("t")].map(t => t.textContent).join("")) : [];
  const sheetName = Object.keys(files).filter(n => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/)))[0];
  if (!sheetName) throw new Error("planilha sem abas");
  const doc = xml(await read(sheetName));
  const colIdx = ref => { let n = 0; for (const ch of ref.replace(/\d+/g, "")) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
  return [...doc.getElementsByTagName("row")].map(r => {
    const out = [];
    for (const c of r.getElementsByTagName("c")){
      const t = c.getAttribute("t"), v = c.getElementsByTagName("v")[0], is = c.getElementsByTagName("is")[0];
      out[colIdx(c.getAttribute("r") || "A")] = t === "s" ? ss[+v.textContent] : t === "inlineStr" ? (is ? is.textContent : "") : (v ? v.textContent : "");
    }
    return Array.from(out, x => x == null ? "" : x);
  });
}

/* ---------- import by Spotify link: fetch title/artist/album/duration/release date from the Web API ---------- */
const SPOTIFY_CREDS_KEY = "catalogo-musical:spotify-creds";
const SPOTIFY_APP_OK_KEY = "catalogo-musical:spotify-app-ok"; // marca que esse navegador já autenticou com um app do Spotify, mesmo sem salvar as credenciais
function hasSpotifyApp(){ try { return !!localStorage.getItem(SPOTIFY_APP_OK_KEY) || !!loadSpotifyCreds().id; } catch (e) { return false; } }
const SPOTIFY_ID_RE = /^[0-9a-f]{32}$/i; // Client ID e Client Secret do Spotify são sempre 32 caracteres hexadecimais
function loadSpotifyCreds(){ try { return JSON.parse(localStorage.getItem(SPOTIFY_CREDS_KEY) || "null") || {}; } catch (e) { return {}; } }
function saveSpotifyCreds(id, secret){ try { localStorage.setItem(SPOTIFY_CREDS_KEY, JSON.stringify({id, secret})); } catch (e) {} }
function clearSpotifyCreds(){ try { localStorage.removeItem(SPOTIFY_CREDS_KEY); } catch (e) {} }

/* ---------- login com Spotify (Authorization Code + PKCE): controle de acesso a links de playlist ---------- */
const SPOTIFY_OAUTH_KEY = "catalogo-musical:spotify-oauth";
const SPOTIFY_PKCE_KEY = "catalogo-musical:spotify-pkce";
const SPOTIFY_PENDING_KEY = "catalogo-musical:spotify-pending-import";
function spotifyRedirectUri(){ return location.origin + (location.pathname.replace(/[^/]*$/, '') || '/') + 'painel_musical.html'; }

function isAllowedSpotifyUser(name){
  if (!name || typeof name !== "string") return false;
  // normaliza removendo acentos, espaços extras e deixando em minúsculas
  const norm = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
  return ["crowd goes wild", "juia", "arthur ambrosio", "luis.tv"].includes(norm);
}
function currentSpotifyUser(){
  const oauth = loadSpotifyOAuth();
  if (oauth && oauth.profile && (oauth.profile.name || oauth.profile.id)) return oauth.profile.name || oauth.profile.id;
  return spotifyUserDisplay;
}

function b64url(buf){ return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
function spotifyRandToken(len = 64){ const a = new Uint8Array(len); crypto.getRandomValues(a); return b64url(a); }
async function spotifyPkceChallenge(verifier){ return b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))); }
function loadSpotifyOAuth(){ try { return JSON.parse(localStorage.getItem(SPOTIFY_OAUTH_KEY) || "null"); } catch (e) { return null; } }
function saveSpotifyOAuth(j, clientId){
  const prev = loadSpotifyOAuth();
  const obj = {access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Date.now() + ((j.expires_in || 3600) * 1000) - 30000, client_id: clientId, scope: j.scope || (prev && prev.scope) || '', profile: (prev && prev.profile) || null};
  try { localStorage.setItem(SPOTIFY_OAUTH_KEY, JSON.stringify(obj)); } catch (e) {}
  return obj;
}
function saveSpotifyProfile(profile){
  const oauth = loadSpotifyOAuth();
  if (!oauth) return;
  oauth.profile = {name: profile.display_name || profile.id || "", avatar: (profile.images && profile.images[0] && profile.images[0].url) || "", id: profile.id || ""};
  try { localStorage.setItem(SPOTIFY_OAUTH_KEY, JSON.stringify(oauth)); } catch (e) {}
}
function clearSpotifyOAuth(){ try { localStorage.removeItem(SPOTIFY_OAUTH_KEY); } catch (e) {} }
async function spotifyFetchProfile(token){
  let r; try { r = await fetch("https://api.spotify.com/v1/me", {headers: {Authorization: `Bearer ${token}`}}); } catch (e) { return null; }
  return r.ok ? r.json() : null;
}
const SPOTIFY_GLYPH = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#1DB954" style="flex:none"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.308c-.217.356-.677.469-1.033.252-2.829-1.729-6.39-2.12-10.584-1.162-.407.094-.813-.158-.906-.566-.094-.407.158-.813.566-.906 4.593-1.05 8.528-.604 11.705 1.349.356.217.469.677.252 1.033zm1.472-3.272c-.273.444-.855.586-1.299.313-3.238-1.99-8.175-2.566-12.003-1.404-.499.152-1.025-.133-1.176-.631-.152-.499.133-1.025.631-1.176 4.38-1.33 9.814-.687 13.534 1.644.443.273.586.855.313 1.298zm.126-3.41c-3.882-2.305-10.292-2.518-14.004-1.391-.595.181-1.223-.157-1.404-.752-.181-.595.157-1.223.752-1.404 4.269-1.296 11.344-1.045 15.82 1.613.535.317.709 1.012.392 1.547-.317.535-1.012.709-1.547.392z"/></svg>`;
function spotifyChipHtml(profile){
  const avatar = profile.avatar ? `<img src="${esc(profile.avatar)}" alt="" style="width:22px;height:22px;border-radius:50%;object-fit:cover;flex:none">`
    : `<span style="width:22px;height:22px;border-radius:50%;background:var(--accent-fill);color:var(--on-accent);display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:var(--fs-xs);flex:none">${esc((profile.name || "?").slice(0, 1).toUpperCase())}</span>`;
  return `${SPOTIFY_GLYPH}${avatar}<span class="sp-name">${esc(profile.name || "Conta Spotify")}</span><button type="button" class="sp-logout-x" title="Sair da conta Spotify" aria-label="Sair da conta Spotify">${ICON.x}</button>`;
}
function renderSpAccountBar(){
  const bar = $("#sp-account-bar");
  const loginBtn = $("#sp-login-btn");
  if (!bar) return;
  const oauth = loadSpotifyOAuth();
  if (!oauth || !oauth.profile){
    bar.style.display = "none"; bar.innerHTML = "";
    if (loginBtn) loginBtn.style.display = "";
    if (typeof window._renderOuvintoBtn === "function") window._renderOuvintoBtn();
    return;
  }
  if (loginBtn) loginBtn.style.display = "none";
  bar.innerHTML = spotifyChipHtml(oauth.profile);
  bar.style.display = "";
  if (typeof window._renderOuvintoBtn === "function") window._renderOuvintoBtn();
  const btn = bar.querySelector(".sp-logout-x");
  if (btn) btn.addEventListener("click", () => {
    const name = (loadSpotifyOAuth()?.profile?.name) || "sua conta Spotify";
    const body = document.createElement("div");
    body.innerHTML = `<div class="confirm"><p>Sair de <strong>${esc(name)}</strong>?</p><p class="muted">Você não perderá os dados da playlist, só a conexão com o Spotify.</p></div>`;
    const foot = document.createElement("div"); foot.className = "mfrow";
    foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Cancelar</button><button class="pbtn nm-red" type="button" data-ok>Sair</button>`;
    const md = openModal({title: "Sair do Spotify", body, foot, size: "sm"});
    foot.querySelector("[data-c]").onclick = () => md.close();
    foot.querySelector("[data-ok]").onclick = () => { md.close(); clearSpotifyOAuth(); spotifyUserDisplay = null; renderSpAccountBar(); toast("Você saiu da conta Spotify."); };
  });
}
async function spotifyLoginForce(clientId){
  /* igual ao spotifyLogin mas com show_dialog=true para forçar tela de permissões do Spotify */
  const verifier = spotifyRandToken(), state = spotifyRandToken(16);
  const challenge = await spotifyPkceChallenge(verifier);
  try { sessionStorage.setItem(SPOTIFY_PKCE_KEY, JSON.stringify({verifier, state, clientId})); } catch (e) {}
  const p = new URLSearchParams({client_id: clientId, response_type: "code", redirect_uri: spotifyRedirectUri(), code_challenge_method: "S256", code_challenge: challenge, scope: "playlist-read-private playlist-read-collaborative playlist-modify-public playlist-modify-private user-read-private user-read-currently-playing user-read-playback-state user-modify-playback-state user-top-read user-read-recently-played", state, show_dialog: "true"});
  location.href = "https://accounts.spotify.com/authorize?" + p.toString();
}
async function spotifyLogin(clientId, pendingText, pendingMode){
  const verifier = spotifyRandToken(), state = spotifyRandToken(16);
  const challenge = await spotifyPkceChallenge(verifier);
  try { sessionStorage.setItem(SPOTIFY_PKCE_KEY, JSON.stringify({verifier, state, clientId})); } catch (e) {}
  try { sessionStorage.setItem(SPOTIFY_PENDING_KEY, JSON.stringify({text: pendingText || "", mode: pendingMode || "add"})); } catch (e) {}
  const p = new URLSearchParams({client_id: clientId, response_type: "code", redirect_uri: spotifyRedirectUri(), code_challenge_method: "S256", code_challenge: challenge, scope: "playlist-read-private playlist-read-collaborative playlist-modify-public playlist-modify-private user-read-private user-read-currently-playing user-read-playback-state user-modify-playback-state user-top-read user-read-recently-played", state});
  location.href = "https://accounts.spotify.com/authorize?" + p.toString();
}
async function spotifyExchangeCode(code, verifier, clientId){
  const body = new URLSearchParams({grant_type: "authorization_code", code, redirect_uri: spotifyRedirectUri(), client_id: clientId, code_verifier: verifier});
  let r; try { r = await fetch("https://accounts.spotify.com/api/token", {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded"}, body}); }
  catch (e) { throw new Error("Não foi possível conectar ao Spotify para concluir o login."); }
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error(j.error_description || "Falha ao concluir o login com o Spotify.");
  return j;
}
async function spotifyRefreshToken(oauth){
  const body = new URLSearchParams({grant_type: "refresh_token", refresh_token: oauth.refresh_token, client_id: oauth.client_id});
  let r; try { r = await fetch("https://accounts.spotify.com/api/token", {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded"}, body}); }
  catch (e) { throw new Error("Não foi possível renovar o login do Spotify."); }
  const j = await r.json();
  if (!r.ok || !j.access_token){ clearSpotifyOAuth(); throw new Error("Sua sessão do Spotify expirou; entre novamente."); }
  if (!j.refresh_token) j.refresh_token = oauth.refresh_token;
  return saveSpotifyOAuth(j, oauth.client_id);
}
async function spotifyUserToken(){
  let oauth = loadSpotifyOAuth();
  if (!oauth) return null;
  if (Date.now() >= oauth.expires_at) oauth = await spotifyRefreshToken(oauth);
  return oauth.access_token;
}
async function handleSpotifyRedirectAndResume(){
  const url = new URL(location.href);
  const code = url.searchParams.get("code"), state = url.searchParams.get("state"), err = url.searchParams.get("error");
  if (!code && !err) return;
  let pkce = null; try { pkce = JSON.parse(sessionStorage.getItem(SPOTIFY_PKCE_KEY) || "null"); } catch (e) {}
  try { sessionStorage.removeItem(SPOTIFY_PKCE_KEY); } catch (e) {}
  url.searchParams.delete("code"); url.searchParams.delete("state"); url.searchParams.delete("error");
  history.replaceState({}, "", url.pathname + (url.searchParams.toString() ? "?" + url.searchParams.toString() : "") + url.hash);
  let pending = null; try { pending = JSON.parse(sessionStorage.getItem(SPOTIFY_PENDING_KEY) || "null"); } catch (e) {}
  try { sessionStorage.removeItem(SPOTIFY_PENDING_KEY); } catch (e) {}
  if (err){
    toast(`Login com o Spotify cancelado ou recusado (${err}).`);
    if (pending) openImport(pending.text);
    return;
  }
  if (!pkce || pkce.state !== state){
    toast("Não foi possível concluir o login do Spotify (sessão expirada); tente novamente.");
    if (pending) openImport(pending.text);
    return;
  }
  try {
    const j = await spotifyExchangeCode(code, pkce.verifier, pkce.clientId);
    saveSpotifyOAuth(j, pkce.clientId);
    const prof = await spotifyFetchProfile(j.access_token);
    if (prof) saveSpotifyProfile(prof);
    const dispName = (prof && (prof.display_name || prof.id)) || "";
    spotifyUserDisplay = dispName;
    renderSpAccountBar();
    if (isAllowedSpotifyUser(dispName) || (prof && isAllowedSpotifyUser(prof.id))){
      toast(`Login concluído! Bem-vindo(a), ${dispName} ✓ (acesso a links de playlist liberado)`);
    } else {
      toast(`Conectado como ${dispName}. Sua conta não tem permissão para links de playlist.`);
    }
  } catch (e) {
    toast(e.message || "Falha ao concluir login com o Spotify.");
    if (pending) openImport(pending.text);
    return;
  }
  openImport(pending ? pending.text : null);
}

function openPlaylistAuthModal(pendingText = "", pendingMode = "add"){
  const creds = loadSpotifyCreds();
  let clientId = creds.id || "";
  const body = document.createElement("div");
  body.innerHTML = `<div class="confirm">
    <p style="margin:0 0 8px;font-size:var(--fs-md);font-weight:700;color:var(--ink)">Apenas alguns usuários são habilitados a usar links de playlist.</p>
    <p class="muted" style="margin:0 0 16px">Faça login com a sua conta do Spotify para verificar se você está apto:</p>
    <div style="margin:16px 0">
      <label for="pl-auth-cid" style="display:block;font-size:var(--fs-sm);font-weight:600;margin-bottom:6px">Client ID do seu app Spotify</label>
      <input type="text" id="pl-auth-cid" value="${esc(clientId)}" placeholder="Ex: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d" autocomplete="off" spellcheck="false" style="width:100%;box-sizing:border-box">
      <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center">
        <small class="muted" id="pl-auth-cid-st"></small>
        <button type="button" class="lnk" id="pl-auth-help" style="font-size:var(--fs-sm)">Não sei meu Client ID</button>
      </div>
    </div>
    <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:10px 12px;margin:12px 0;font-size:var(--fs-sm)" class="muted">
      <strong>Redirect URI cadastrada no app:</strong><br>
      <code style="word-break:break-all">${esc(spotifyRedirectUri())}</code>
      <button type="button" class="lnk" id="pl-auth-copy-uri" style="margin-left:8px;font-size:var(--fs-sm)">Copiar</button>
    </div>
    <p class="sp-status" id="pl-auth-status" style="margin:8px 0 0"></p>
  </div>`;
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<button class="gbtn" type="button" id="pl-auth-manual">Usar método manual</button><span class="sp"></span><button class="pbtn" type="button" id="pl-auth-go">Entrar com Spotify</button>`;
  const md = openModal({title: "Acesso a links de playlist", body, foot, size: "sm"});

  body.querySelector("#pl-auth-copy-uri").onclick = () => copyText(spotifyRedirectUri());
  body.querySelector("#pl-auth-help").onclick = () => openSpotifyAppHelp();
  foot.querySelector("#pl-auth-manual").onclick = () => { md.close(); openPlaylistLinkHelp(); };
  foot.querySelector("#pl-auth-go").onclick = () => {
    const cid = body.querySelector("#pl-auth-cid").value.trim();
    const st = body.querySelector("#pl-auth-status");
    st.classList.remove("err");
    if (!cid){ st.classList.add("err"); st.textContent = "Informe o Client ID do seu app no Spotify."; return; }
    if (!SPOTIFY_ID_RE.test(cid)){ st.classList.add("err"); st.textContent = "O Client ID deve ter 32 letras/números."; return; }
    saveSpotifyCreds(cid, creds.secret || "");
    md.close();
    spotifyLogin(cid, pendingText, pendingMode);
  };
}
/* metadados já buscados, por ID da faixa: links repetidos não gastam requisição (o limite do Spotify é o gargalo) */
const SPOTIFY_TRACK_CACHE_KEY = "catalogo-musical:spotify-tracks";
function loadTrackCache(){ try { return JSON.parse(localStorage.getItem(SPOTIFY_TRACK_CACHE_KEY) || "null") || {}; } catch (e) { return {}; } }
function saveTrackCache(rows){
  const c = loadTrackCache();
  for (const r of rows) if (r.id) c[r.id] = {title: r.title, artist: r.artist, album: r.album, sec: r.sec, date: r.date, cover: r.cover, meta: r.meta};
  try { localStorage.setItem(SPOTIFY_TRACK_CACHE_KEY, JSON.stringify(c)); } catch (e) {}
}
function parseSpotifyIds(text){
  const ids = [];
  for (const tok of text.split(/\s+/)){ const m = tok.match(/track[/:]([A-Za-z0-9]{22})/); if (m) ids.push(m[1]); }
  return [...new Set(ids)];
}
function parseSpotifyPlaylistIds(text){
  const ids = [];
  for (const tok of text.split(/\s+/)){ const m = tok.match(/playlist[/:]([A-Za-z0-9]{22})/); if (m) ids.push(m[1]); }
  return [...new Set(ids)];
}
function parseSpotifyAlbumIds(text){
  const ids = [];
  for (const tok of text.split(/\s+/)){ const m = tok.match(/album[/:]([A-Za-z0-9]{22})/); if (m) ids.push(m[1]); }
  return [...new Set(ids)];
}
async function spotifyToken(id, secret){
  let r;
  try { r = await fetch("https://accounts.spotify.com/api/token", {method: "POST", headers: {"Content-Type": "application/x-www-form-urlencoded", "Authorization": "Basic " + btoa(`${id}:${secret}`)}, body: "grant_type=client_credentials"}); }
  catch (e) { throw new Error("Não foi possível conectar ao Spotify (sem internet ou bloqueado pelo navegador)."); }
  if (!r.ok) throw new Error(r.status === 400 ? "Client ID ou Client Secret inválidos." : `Falha ao autenticar no Spotify (HTTP ${r.status}).`);
  const j = await r.json();
  if (!j.access_token) throw new Error("Resposta inesperada do Spotify ao autenticar.");
  try { localStorage.setItem(SPOTIFY_APP_OK_KEY, "1"); } catch (e) {}
  return j.access_token;
}
/* tudo isso já vem na mesma resposta da faixa/álbum — guardar não custa pedido nenhum.
   */
function spotifyMeta(t, album){
  const m = {};
  if (typeof t.explicit === 'boolean') m.x = t.explicit ? 1 : 0;
  if (album && album.album_type) m.ty = album.album_type;
  if (t.track_number) m.tn = t.track_number;
  if (album && album.total_tracks) m.tt = album.total_tracks;
  const aid = (t.artists || []).map(a => a.id).filter(Boolean);
  if (aid.length) m.aid = aid;
  if (t.id) m.id = t.id;   // ID da faixa: é com ele que os links batem com as músicas já salvas (sem gastar requisição)
  return m;
}
function spotifyDate(album){
  const d = (album && album.release_date) || ""; if (!d) return "";
  if (d.length >= 10) return d.slice(0, 10);
  if (d.length === 7) return d + "-01";
  if (d.length === 4) return d + "-01-01";
  return "";
}
/* controle da busca por links. As buscas chamam gate() antes de cada pedido ao Spotify:
   - cancel(): lança o erro de cancelamento (nada é importado);
   - suspend(): fechou a tela de importar. Lança um erro "keepPartial", que devolve o que já veio (e o
     cache de faixas guarda), sem gastar mais nenhuma requisição; ao reabrir, a busca recomeça só do que falta */
function makeFetchCtl(){
  const c = {stop: null,
    cancel(){ c.stop = "cancel"; },
    suspend(){ if (!c.stop) c.stop = "suspend"; },
    gate(){
      if (!c.stop) return;
      const e = new Error(c.stop === "cancel" ? "Busca cancelada: nenhuma música foi adicionada." : "Busca pausada.");
      if (c.stop === "cancel") e.cancelled = true; else e.keepPartial = true;
      throw e;
    }};
  return c;
}
async function spotifyFetchTracks(ids, token, onProgress, onWait, ctl){
  /* desde fev/2026 o Spotify removeu a busca em lote (GET /tracks?ids=...) para apps em
     Development Mode; agora só GET /tracks/{id}, uma faixa por vez. Com listas grandes isso
     esbarra no limite de requisições (HTTP 429). O header Retry-After do Spotify, nesse modo,
     costuma vir baixo (2-3s) mesmo quando o bloqueio real dura bem mais — respeitar só ele faz
     martelar o mesmo erro sem avançar. Por isso a espera cresce (backoff) a cada 429 seguido,
     e só volta a diminuir depois de uma faixa bem-sucedida. */
  const rows = [], warnings = [];
  let backoff = 0, attempt = 0;
  try {
    for (let i = 0; i < ids.length; i++){
      const id = ids[i];
      for (let tries = 0; ; tries++){
        if (ctl) ctl.gate();
        let r; try { r = await fetch(`https://api.spotify.com/v1/tracks/${id}`, {headers: {Authorization: `Bearer ${token}`}}); }
        catch (e) { throw new Error("Não foi possível buscar as faixas no Spotify."); }
        if (r.status === 429){
          attempt++;
          if (attempt > 40) throw new Error("O Spotify manteve o limite de requisições por tempo demais seguidas; tente de novo em alguns minutos.");
          const headerWait = parseInt(r.headers.get("Retry-After") || "", 10);
          backoff = Math.min(90, Math.max(Number.isFinite(headerWait) && headerWait > 0 ? headerWait : 2, backoff ? backoff * 1.7 : 2));
          const wait = Math.max(1, Math.round(backoff));
          onWait && await onWait(wait, i, ids.length, attempt);
          continue;
        }
        backoff = Math.max(0, backoff - 3); attempt = 0;
        if (r.status === 404){ warnings.push({line: i + 1, msg: `faixa ${id} não encontrada no Spotify`}); onProgress && onProgress(i + 1, ids.length); break; }
        if (r.status === 403) throw new Error("Spotify recusou o acesso (HTTP 403). Confira se a conta dona do app tem Spotify Premium (exigido para apps em modo de desenvolvimento) e se o Client ID/Secret estão corretos.");
        if (!r.ok) throw new Error(`Falha ao buscar faixas no Spotify (HTTP ${r.status}).`);
        const t = await r.json();
        rows.push({n: null, id, title: t.name, artist: (t.artists || []).map(a => a.name).join(", "), album: t.album ? t.album.name : "", sec: Math.round(t.duration_ms / 1000), date: spotifyDate(t.album), cover: spotifyCover(t.album && t.album.images), meta: spotifyMeta(t, t.album)});
        onProgress && onProgress(i + 1, ids.length);
        break;
      }
    }
  } catch (e) {
    if (e && e.keepPartial) return {rows, warnings, partial: true};
    throw e;
  }
  return {rows, warnings};
}
async function spotifyFetchPlaylistTracks(playlistIds, token, onProgress, onWait, ctl){
  const rows = [], warnings = [];
  let backoff = 0, attempt = 0;
  for (let pi = 0; pi < playlistIds.length; pi++){
    const pid = playlistIds[pi];
    const plRows = [];
    let offset = 0, total = Infinity;
    while (offset < total){
      let r;
      for (;;){
        if (ctl) ctl.gate();
        try {
          r = await fetch(`https://api.spotify.com/v1/playlists/${pid}/items?limit=100&offset=${offset}&fields=total,items(added_at,item(id,name,artists(id,name),album(name,release_date,images,album_type,total_tracks),duration_ms,is_local,explicit,track_number),track(id,name,artists(id,name),album(name,release_date,images,album_type,total_tracks),duration_ms,is_local,explicit,track_number))`, {headers: {Authorization: `Bearer ${token}`}});
        } catch (e) { throw new Error("Não foi possível buscar a playlist no Spotify."); }
        if (r.status === 429){
          attempt++;
          if (attempt > 40) throw new Error("O Spotify manteve o limite de requisições por tempo demais seguidas; tente de novo em alguns minutos.");
          const headerWait = parseInt(r.headers.get("Retry-After") || "", 10);
          backoff = Math.min(90, Math.max(Number.isFinite(headerWait) && headerWait > 0 ? headerWait : 2, backoff ? backoff * 1.7 : 2));
          const wait = Math.max(1, Math.round(backoff));
          onWait && await onWait(wait, rows.length + plRows.length, total === Infinity ? rows.length + plRows.length : total, attempt);
          continue;
        }
        backoff = Math.max(0, backoff - 3); attempt = 0;
        if (r.status === 404) throw new Error("Playlist não encontrada (verifique o link).");
        if (r.status === 403) throw new Error("Spotify recusou o acesso à playlist (HTTP 403). Confira se a conta tem acesso a ela.");
        if (!r.ok) throw new Error(`Falha ao buscar a playlist no Spotify (HTTP ${r.status}).`);
        break;
      }
      const j = await r.json();
      total = typeof j.total === "number" ? j.total : offset + (j.items || []).length;
      for (const it of (j.items || [])){
        const t = it.item || it.track;
        if (!t || t.is_local){ warnings.push({line: rows.length + plRows.length + warnings.length + 1, msg: "faixa local ou indisponível ignorada"}); continue; }
        plRows.push({
          n: null,
          id: t.id || "",
          title: t.name,
          artist: (t.artists || []).map(a => a.name).join(", "),
          album: t.album ? t.album.name : "",
          sec: Math.round(t.duration_ms / 1000),
          date: spotifyDate(t.album),
          cover: spotifyCover(t.album && t.album.images),
          meta: spotifyMeta(t, t.album),
          addedAt: it.added_at || null
        });
      }
      offset += 100;
      onProgress && onProgress(Math.min(offset, total), total, pi + 1, playlistIds.length);
    }
    plRows.sort((a, b) => {
      if (a.addedAt && b.addedAt) return a.addedAt < b.addedAt ? -1 : a.addedAt > b.addedAt ? 1 : 0;
      if (a.addedAt) return -1;
      if (b.addedAt) return 1;
      return 0;
    });
    const noDate = plRows.filter(r => !r.addedAt).length;
    if (noDate) warnings.push({line: rows.length + 1, msg: `${noDate} faixa${noDate > 1 ? "s" : ""} dessa playlist sem data de adição registrada pelo Spotify; foram colocadas no fim`});
    plRows.forEach(r => rows.push(r));
  }
  return {rows, warnings};
}
async function spotifyFetchAlbumTracks(albumIds, token, onProgress, onWait, ctl){
  /* álbum é catálogo público (como uma faixa avulsa), não precisa de login — e GET /albums/{id}
     já devolve o nome/data do álbum junto com a primeira página de faixas numa única chamada */
  const rows = [], warnings = [];
  let backoff = 0, attempt = 0;
  try {
    for (let ai = 0; ai < albumIds.length; ai++){
      const id = albumIds[ai];
      let url = `https://api.spotify.com/v1/albums/${id}?limit=50`, first = true;
      let albumName = "", albumDate = "", albumCover = null, albumObj = null, total = Infinity, got = 0;
      while (url){
        let r;
        for (;;){
          if (ctl) ctl.gate();
          try { r = await fetch(url, {headers: {Authorization: `Bearer ${token}`}}); }
          catch (e) { throw new Error("Não foi possível buscar o álbum no Spotify."); }
          if (r.status === 429){
            attempt++;
            if (attempt > 40) throw new Error("O Spotify manteve o limite de requisições por tempo demais seguidas; tente de novo em alguns minutos.");
            const headerWait = parseInt(r.headers.get("Retry-After") || "", 10);
            backoff = Math.min(90, Math.max(Number.isFinite(headerWait) && headerWait > 0 ? headerWait : 2, backoff ? backoff * 1.7 : 2));
            const wait = Math.max(1, Math.round(backoff));
            onWait && await onWait(wait, rows.length, total === Infinity ? rows.length : total, attempt);
            continue;
          }
          backoff = Math.max(0, backoff - 3); attempt = 0;
          if (r.status === 404) throw new Error("Álbum não encontrado (verifique o link).");
          if (r.status === 403) throw new Error("Spotify recusou o acesso ao álbum (HTTP 403).");
          if (!r.ok) throw new Error(`Falha ao buscar o álbum no Spotify (HTTP ${r.status}).`);
          break;
        }
        const j = await r.json();
        const page = first ? j.tracks : j;
        if (first){ albumName = j.name || ""; albumDate = spotifyDate({release_date: j.release_date}); albumCover = spotifyCover(j.images); albumObj = {album_type: j.album_type, total_tracks: j.total_tracks}; }
        total = typeof page.total === "number" ? page.total : got + (page.items || []).length;
        for (const t of (page.items || [])){
          if (!t) continue;
          rows.push({n: null, id: t.id, title: t.name, artist: (t.artists || []).map(a => a.name).join(", "), album: albumName, sec: Math.round(t.duration_ms / 1000), date: albumDate, cover: albumCover, meta: spotifyMeta(t, albumObj)});
        }
        got += (page.items || []).length;
        url = page.next || null;
        first = false;
        onProgress && onProgress(Math.min(got, total), total, ai + 1, albumIds.length);
      }
    }
  } catch (e) {
    if (e && e.keepPartial) return {rows, warnings, partial: true};
    throw e;
  }
  return {rows, warnings};
}

function copyText(text){
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("Copiado!"); } catch (e) { toast("Não deu pra copiar — selecione o texto e copie manualmente."); }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => toast("Copiado!"), fallback);
  else fallback();
}
function openSpotifyAppHelp({id = "", secret = "", onDone, returning = false} = {}){
  /* o Spotify exige uma Redirect URI no cadastro do app, mas o fluxo Client Credentials nunca a usa */
  const redirect = spotifyRedirectUri();
  const vals = {name: "Dashbeat", desc: "Busca dados das faixas para o meu painel de playlist", redirect};
  const copyRow = (label, key) => `<div class="wz-copy"><span>${label}</span><code>${esc(vals[key])}</code><button class="gbtn" type="button" data-copy="${key}">Copiar</button></div>`;
  const steps = [
    {t: "Entre no painel do Spotify", h: `<p class="mdesc">Abra o painel de desenvolvedor em outra aba e faça login com a <strong>sua conta Spotify</strong> (a mesma que você usa pra ouvir música). Se for o primeiro acesso, aceite os termos de desenvolvedor.</p>
      <p style="margin:16px 0"><a class="pbtn" href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener" style="text-decoration:none">Abrir o painel do Spotify ↗</a></p>
      <p class="muted">Deixe esta janela aberta — você volta aqui no próximo passo. É grátis e leva uns 2 minutos.</p>`},
    {t: "Crie o app", h: `<p class="mdesc">No painel, clique em <strong>Create app</strong> e preencha copiando os valores abaixo:</p>
      ${copyRow("App name", "name")}${copyRow("App description", "desc")}${copyRow("Redirect URI", "redirect")}
      <p class="mdesc">Depois de colar a Redirect URI, clique em <strong>Add</strong>. Em <strong>Which API/SDKs are you planning to use?</strong> marque <strong>Web API</strong>, aceite os termos e clique em <strong>Save</strong>.</p>
      <p class="muted">A Redirect URI é obrigatória no formulário do Spotify, mas esta ferramenta não usa — por isso qualquer valor válido serve.</p>`},
    {t: "Cole o Client ID e o Secret", h: `${returning ? `<p class="mdesc">Você já usou um app do Spotify aqui antes, então abrimos o <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener" style="color:var(--accent-text)">painel do Spotify</a> direto em outra aba. Ainda não tem um app? Clique em <strong>Voltar</strong> para ver como criar.</p>` : ""}<p class="mdesc">Na tela do app, clique em <strong>Settings</strong>. Em <strong>Basic Information</strong> aparece o <strong>Client ID</strong>; clique em <strong>View client secret</strong> para ver o <strong>Client Secret</strong>. Cole os dois aqui:</p>
      <div class="wz-field"><label for="wz-id">Client ID</label><input type="text" id="wz-id" autocomplete="off" spellcheck="false" placeholder="32 letras/números"><small id="wz-id-st"></small></div>
      <div class="wz-field"><label for="wz-secret">Client Secret</label><input type="password" id="wz-secret" autocomplete="new-password" spellcheck="false" placeholder="32 letras/números"><small id="wz-secret-st"></small></div>
      <p class="sp-status" id="wz-status"></p>`}
  ];
  let step = returning ? steps.length - 1 : 0;
  const body = document.createElement("div");
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<button class="gbtn" type="button" data-back>Voltar</button><span class="sp"></span><button class="pbtn" type="button" data-next>Próximo</button>`;
  const md = openModal({title: "Assistente: criar seu app no Spotify", body, foot, size: "sm"});
  const back = foot.querySelector("[data-back]"), next = foot.querySelector("[data-next]");
  const clean = v => v.replace(/\s+/g, "");
  function checkField(inp, st){
    const v = clean(inp.value);
    st.className = "";
    if (!v){ st.textContent = ""; return false; }
    if (SPOTIFY_ID_RE.test(v)){ st.textContent = "✓ formato certo"; st.className = "ok"; return true; }
    st.textContent = /[^0-9a-f]/i.test(v) ? "Tem caracteres que não deveriam estar aí — copie de novo pelo botão do Spotify." : `Deveria ter 32 caracteres (tem ${v.length}).`;
    st.className = "err"; return false;
  }
  function render(){
    body.innerHTML = `<ol class="wz-dots">${steps.map((s, i) => `<li class="${i === step ? "on" : i < step ? "done" : ""}"><b>${i < step ? "✓" : i + 1}</b><span>${s.t}</span></li>`).join("")}</ol>${steps[step].h}`;
    back.style.visibility = step ? "" : "hidden";
    next.textContent = step === steps.length - 1 ? "Testar e usar" : "Próximo";
    next.disabled = false;
    body.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", () => copyText(vals[b.dataset.copy])));
    if (step === steps.length - 1){
      const fi = body.querySelector("#wz-id"), fs = body.querySelector("#wz-secret");
      fi.value = id; fs.value = secret;
      const sync = () => { id = clean(fi.value); secret = clean(fs.value); checkField(fi, body.querySelector("#wz-id-st")); checkField(fs, body.querySelector("#wz-secret-st")); };
      fi.addEventListener("input", sync); fs.addEventListener("input", sync); sync();
      setTimeout(() => (id ? fs : fi).focus({preventScroll: true}), 60);
    }
  }
  back.addEventListener("click", () => { if (step){ step--; render(); } });
  next.addEventListener("click", async () => {
    if (step < steps.length - 1){ step++; render(); return; }
    const st = body.querySelector("#wz-status");
    st.classList.remove("err");
    if (!SPOTIFY_ID_RE.test(id) || !SPOTIFY_ID_RE.test(secret)){ st.classList.add("err"); st.textContent = "Confira os dois campos: cada um tem 32 letras/números."; return; }
    if (id.toLowerCase() === secret.toLowerCase()){ st.classList.add("err"); st.textContent = "Você colou o mesmo valor nos dois campos — o Secret aparece em \"View client secret\"."; return; }
    next.disabled = true; st.textContent = "Testando com o Spotify…";
    try { await spotifyToken(id, secret); }
    catch (e){ next.disabled = false; st.classList.add("err"); st.textContent = e.message + (/inválidos/.test(e.message) ? " Confira se copiou do app certo e se clicou em Save." : ""); return; }
    md.close();
    if (onDone) onDone(id, secret);
    toast("Tudo certo! Credenciais conferidas com o Spotify.");
  });
  render();
}
function openPlaylistLinkHelp(){
  const md = openModal({
    title: "Como importar uma playlist inteira",
    body: `<ol class="mdesc" style="padding-left:18px;display:flex;flex-direction:column;gap:10px;margin:0">
        <li>Abra a playlist no <strong>Spotify do PC</strong>.</li>
        <li>No topo da coluna com a data em que cada música foi adicionada, clique em <strong>"Adicionada em"</strong> até as mais antigas ficarem no topo. <button type="button" class="lnk" data-no-added style="padding:0;font:inherit;vertical-align:baseline">Não encontrei "Adicionada em"</button></li>
        <li>Aperte <strong>Ctrl+A</strong> e depois <strong>Ctrl+C</strong>.</li>
        <li>Volte aqui e cole (<strong>Ctrl+V</strong>).</li>
      </ol>
      <p class="muted" style="margin-top:14px">Link da playlist não funciona: o Spotify não informa a ordem em que você adicionou as músicas.</p>`,
    size: "sm"
  });
  md.q("[data-no-added]").addEventListener("click", () => openModal({
    title: "Não encontrei \"Adicionada em\"",
    body: `<p class="mdesc">Se ela não aparece no topo da lista de músicas da playlist:</p>
      <ol class="mdesc" style="padding-left:18px;display:flex;flex-direction:column;gap:10px;margin:10px 0 0">
        <li>Clique nos <strong>3 tracinhos</strong> (☰) ao lado da lupa de pesquisar.</li>
        <li>Escolha <strong>"Adicionado recentemente"</strong> e clique de novo nele até a <strong>setinha ficar para cima</strong>.</li>
      </ol>`,
    size: "sm"
  }));
}
function openRateLimitModal({done, total, update = false}){
  /* só aparece depois de algumas tentativas seguidas (não a cada 429 isolado, que é normal
     e resolve em poucos segundos) — e volta a aparecer periodicamente se continuar travado,
     caso a pessoa escolha "continuar esperando" e o bloqueio persista. */
  return new Promise(res => {
    let decided = false;
    const foot = document.createElement("div"); foot.className = "mfrow"; foot.style.flexWrap = "wrap";
    const hasSome = done > 0;
    const keepLbl = done === 1 ? (update ? "Salvar a 1 atualizada" : "Usar a 1 carregada") : update ? `Salvar as ${done} atualizadas` : `Usar as ${done} carregadas`;
    foot.innerHTML = `<button class="gbtn" type="button" data-cancel>${hasSome ? "Cancelar tudo" : "Cancelar"}</button><span class="sp"></span>${hasSome ? `<button class="gbtn" type="button" data-keep>${keepLbl}</button>` : ""}<button class="pbtn" type="button" data-wait autofocus>Esperar</button>`;
    const md = openModal({
      title: "O Spotify pediu uma pausa",
      body: `<div class="confirm">
          <p>O Spotify limita quantas buscas dá pra fazer em pouco tempo. Isso costuma acontecer quando <strong>já foram buscadas muitas músicas hoje</strong> ou agora há pouco.</p>
          <p>${hasSome ? `Já ${update ? "atualizamos" : "carregamos"} <strong>${done} de ${total}</strong>. ${update ? "O resto só vai ser atualizado" : "As outras só vão carregar"} quando o Spotify liberar` : `${update ? `Nada foi atualizado ainda (${total} buscas na fila)` : `Nenhuma das <strong>${total}</strong> músicas carregou`}. ${update ? "Só vai continuar" : "Elas só vão carregar"} quando o Spotify liberar`} — pode levar minutos ou até horas.</p>
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:14px">
            <div><strong>Esperar:</strong> <span class="muted">continua sozinho quando o Spotify liberar.</span></div>
            ${hasSome ? `<div><strong>${keepLbl}:</strong> <span class="muted">${update ? "guarda o que já veio e para." : "importa só essas agora."}</span></div>` : ""}
            <div><strong>${hasSome ? "Cancelar tudo" : "Cancelar"}:</strong> <span class="muted">${hasSome ? (update ? "não salva nada desta atualização." : "não importa nenhuma.") : "para tudo. Tente de novo mais tarde."}</span></div>
          </div>
        </div>`,
      foot, size: "sm",
      onClose: () => { if (!decided) res("wait"); }
    });
    const pick = v => { decided = true; md.close(); res(v); };
    foot.querySelector("[data-wait]").onclick = () => pick("wait");
    if (hasSome) foot.querySelector("[data-keep]").onclick = () => pick("keep");
    foot.querySelector("[data-cancel]").onclick = () => pick("cancel");
  });
}
// known = músicas da mesma colagem que já vieram do que está salvo (não passam pelo Spotify, mas contam como "carregadas")
async function spotifyRunFetch({token, ids, plIds = [], albumIds, status, btn, known = 0, ctl}){
  status.classList.remove("err");
  btn.disabled = true;
  status.textContent = plIds.length ? `Buscando playlist${plIds.length > 1 ? "s" : ""}…` : albumIds.length ? `Buscando álbum${albumIds.length > 1 ? "ns" : ""}…` : `Buscando ${faixas(ids.length)}…`;
  /* cronômetro: sempre recalcula o restante a partir de "quando deve terminar" (timestamp real),
     em vez de só subtrair 1s por tick — assim não trava/atrasa mesmo se o navegador atrasar
     o timer (ex.: aba em segundo plano) */
  let t0 = performance.now(), done = 0, total = 1, etaEndTs = null, waitEndTs = null, waitAttempt = 0, tick = null;
  const fmtEta = ms => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };
  const render = () => {
    if (waitEndTs != null){
      status.textContent = `Spotify pediu espera por limite de requisições${waitAttempt > 1 ? ` (tentativa ${waitAttempt})` : ""} — aguardando para tentar de novo (faixa ${done + 1} de ${total})…`;
      return;
    }
    status.textContent = `Buscando faixa ${done} de ${total}…${etaEndTs != null ? ` cerca de ${fmtEta(etaEndTs - performance.now())} restante` : ""}`;
  };
  const startTick = () => { clearInterval(tick); tick = setInterval(render, 1000); };
  const onWait = async (secs, i, t, attempt) => {
    done = i; total = t;
    const shouldPrompt = attempt === 3 || (attempt > 3 && (attempt - 3) % 5 === 0);
    if (shouldPrompt){
      clearInterval(tick);
      const decision = await openRateLimitModal({done: known + i, total: known + t, attempt});
      startTick();
      if (decision === "keep"){ const e = new Error("keep"); e.keepPartial = true; throw e; }
      if (decision === "cancel"){ const e = new Error("Importação cancelada: nenhuma música foi adicionada."); e.cancelled = true; throw e; }
    }
    waitAttempt = attempt; waitEndTs = performance.now() + secs * 1000;
    render();
    return new Promise(res => { const left = waitEndTs - performance.now(); setTimeout(() => { waitEndTs = null; res(); }, Math.max(0, left)); });
  };
  try {
    startTick();
    const results = [];
    if (plIds.length){
      const base = results.reduce((s, r) => s + r.rows.length + r.warnings.length, 0);
      results.push(await spotifyFetchPlaylistTracks(plIds, token, (d, t, pi, pn) => {
        done = base + d; total = base + t;
        etaEndTs = performance.now() + ((performance.now() - t0) / Math.max(done, 1)) * (total - done);
        status.textContent = `Buscando faixa ${done} de ${total}${pn > 1 ? ` (playlist ${pi} de ${pn})` : ""}…${etaEndTs != null ? ` cerca de ${fmtEta(etaEndTs - performance.now())} restante` : ""}`;
      }, onWait, ctl));
    }
    const stoppedPl = results.length && results[results.length - 1].partial;
    if (albumIds.length && !stoppedPl){
      const base = results.reduce((s, r) => s + r.rows.length + r.warnings.length, 0);
      results.push(await spotifyFetchAlbumTracks(albumIds, token, (d, t, ai, an) => {
        done = base + d; total = base + t;
        etaEndTs = performance.now() + ((performance.now() - t0) / Math.max(done, 1)) * (total - done);
        status.textContent = `Buscando faixa ${done} de ${total}${an > 1 ? ` (álbum ${ai} de ${an})` : ""}…${etaEndTs != null ? ` cerca de ${fmtEta(etaEndTs - performance.now())} restante` : ""}`;
      }, onWait, ctl));
    }
    const stoppedEarly = results.length && results[results.length - 1].partial;
    if (ids.length && !stoppedEarly){
      const base = results.reduce((s, r) => s + r.rows.length + r.warnings.length, 0);
      results.push(await spotifyFetchTracks(ids, token, (d, t) => {
        done = base + d; total = base + t;
        etaEndTs = performance.now() + ((performance.now() - t0) / Math.max(done, 1)) * (total - done);
        render();
      }, onWait, ctl));
    }
    clearInterval(tick);
    const rows = results.flatMap(r => r.rows), warnings = results.flatMap(r => r.warnings);
    saveTrackCache(rows);
    const partial = results.some(r => r.partial);
    if (!rows.length && partial && known){ status.textContent = "Carregamento parado: o Spotify está limitando."; return {rows, warnings, partial}; }   // nenhuma nova, mas as já salvas valem
    if (!rows.length){ status.classList.add("err"); status.textContent = "Nenhuma faixa encontrada."; return null; }
    status.textContent = partial
      ? `${faixas(rows.length)} encontrada${rows.length > 1 ? "s" : ""} até você parar o carregamento${warnings.length ? ` · ${warnings.length} não encontrada(s)` : ""}.`
      : `${faixas(rows.length)} encontrada${rows.length > 1 ? "s" : ""}${warnings.length ? ` · ${warnings.length} não encontrada(s)` : ""}.`;
    return {rows, warnings, partial};
  } catch (e) {
    clearInterval(tick);
    if (e.cancelled){ status.textContent = e.message; return null; }
    status.classList.add("err"); status.textContent = e.message || "Erro ao buscar no Spotify.";
    return null;
  } finally { btn.disabled = false; }
}

/* ---------- dados extras: gênero (por artista) e "Atualizar dados" (músicas antigas, sem ID) ---------- */
const GENRE_ON_KEY = "catalogo-musical:genre-on";
const genreOn = () => { try { return localStorage.getItem(GENRE_ON_KEY) !== "0"; } catch (e) { return true; } };
const setGenreOn = v => { try { localStorage.setItem(GENRE_ON_KEY, v ? "1" : "0"); } catch (e) {} };
const hasMeta = t => !!(t.m && t.m.x !== undefined);   // {nf:1} = procurada no Spotify e não achada
/* GET com a mesma espera crescente da importação; depois de muitos 429 seguidos desiste com
   e.limited = true, pra quem chamou salvar o que já veio em vez de travar a tela */
async function spotifyGetJSON(url, token, onWait){
  let backoff = 0;
  for (let attempt = 1; ; attempt++){
    let r; try { r = await fetch(url, {headers: {Authorization: `Bearer ${token}`}}); }
    catch (e) { throw new Error("Não foi possível conectar ao Spotify."); }
    if (r.status === 429){
      if (attempt > 40){ const e = new Error("O Spotify pediu uma pausa longa."); e.limited = true; throw e; }
      const hw = parseInt(r.headers.get("Retry-After") || "", 10);
      backoff = Math.min(90, Math.max(Number.isFinite(hw) && hw > 0 ? hw : 2, backoff ? backoff * 1.7 : 2));
      if (onWait) await onWait(Math.round(backoff), attempt);   // pode abrir o modal e lançar (parar/cancelar)
      await coverSleep(backoff * 1000);
      continue;
    }
    if (r.status === 404) return null;
    if (r.status === 401) throw new Error("A autorização do Spotify expirou. Tente de novo.");
    if (!r.ok) throw new Error(`Falha ao consultar o Spotify (HTTP ${r.status}).`);
    return r.json();
  }
}
// artistas (por nome minúsculo, igual ao GENRES) que ainda não têm gênero pesquisado
function genreTargets(list){
  const m = new Map();
  for (const r of list){
    const artist = (r.artist || "").trim(); if (!artist || artist === NI) continue;
    const all = splitArtistsAll(artist), idx = countedIdx(all), aid = (r.meta && r.meta.aid) || [];
    idx.forEach(i => { const p = all[i].toLowerCase(); if (!hasGenre(p) && !m.has(p)) m.set(p, {key: p, name: all[i], id: all.length === aid.length ? aid[i] : null}); });
  }
  return [...m.values()];
}
async function spotifyFetchGenres(list, token, onProgress){
  let done = 0;
  for (const a of list){
    const wait = (s, att) => onProgress && onProgress(done, list.length, s, att);
    const j = await spotifyGetJSON(a.id ? `https://api.spotify.com/v1/artists/${a.id}` : `https://api.spotify.com/v1/search?type=artist&limit=5&q=${encodeURIComponent(a.name)}`, token, wait);
    const art = !j ? null : a.id ? j : ((j.artists && j.artists.items) || []).find(x => normC(x.name || "") === normC(a.name));
    GENRES[a.key] = art && Array.isArray(art.genres) ? art.genres : [];
    saveGenres(); done++;
    onProgress && onProgress(done, list.length);
  }
  return done;
}
async function spotifyFetchUserProfile(token){
  try {
    const profile = await spotifyGetJSON("https://api.spotify.com/v1/me", token);
    if (profile && profile.display_name) spotifyUserDisplay = profile.display_name;
  } catch (e) {}  // ignorar erros ao buscar o perfil
}
// música antiga não tem ID do Spotify: procura pelo título + artista e só aceita se o artista bater
function pickTrack(items, title, artist){
  const nt = normC(cleanTitle(title)), arts = splitArtists(artist).map(normC);
  const ok = (items || []).filter(it => it && (it.artists || []).some(a => arts.includes(normC(a.name || ""))));
  return ok.find(it => normC(cleanTitle(it.name || "")) === nt) || ok.find(it => { const n = normC(cleanTitle(it.name || "")); return n && (n.includes(nt) || nt.includes(n)); }) || null;
}
/* música que já tem os dados do Spotify mas não guardou o ID da faixa (importada antes de o site guardar o link):
   o ID é o que faz um link colado bater com ela depois (ex.: "Consertar ordem da playlist") */
const needsLink = t => !!t.m && t.m.x !== undefined && !t.m.id && t.artist !== NI && !!t.title;
const needsMeta = t => !!t.m && !!t.m.id && t.m.x === undefined && t.artist !== NI;
const needsUpdate = t => (!t.m && t.artist !== NI && !!t.title) || needsLink(t) || needsMeta(t);
// ID já conhecido pelo cache de faixas (título + artista principal): recupera sem gastar busca
function cachedIdFor(t, idx){ return idx.get(ownKey(t.title, t.artist)) || null; }
function cacheKeyIndex(){
  const idx = new Map();
  for (const [id, c] of Object.entries(loadTrackCache())){ const k = ownKey(c.title, c.artist); if (!idx.has(k)) idx.set(k, id); }
  return idx;
}
function openDataUpdate(){
  const tracks = BY_PLAYLIST.filter(needsUpdate);
  // as que já têm dados e o cache sabe o ID: só recuperar o link (grátis). O resto vai pro Spotify: pelo ID quando existe, senão pelo nome
  const keyIdx = cacheKeyIndex(), free = new Map();
  for (const t of tracks) if (needsLink(t)){ const id = cachedIdFor(t, keyIdx); if (id) free.set(t.n, id); }
  const todo = tracks.filter(t => !free.has(t.n));
  const genreArts = () => genreTargets(BY_PLAYLIST.map(t => ({artist: t.artist, meta: t.m})));
  const ga = genreArts().length;
  if (!tracks.length && !ga){ toast("Todas as músicas já estão com os dados completos."); return; }
  let useGenre = genreOn() && ga > 0;
  const incomplete = BY_PLAYLIST.filter(t => !t.m || !t.gs);
  const body = document.createElement("div");
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Cancelar</button><button class="pbtn" type="button" data-go autofocus>Atualizar dados</button>`;
  const md = openModal({title: "Atualizar dados das músicas", body, foot, size: "sm"});
  const total = () => todo.length + (useGenre ? ga : 0);
  const metaCount = tracks.filter(needsMeta).length;
  const drawConfirm = () => {
    body.innerHTML = `<div class="confirm">
      <p>Vamos buscar no Spotify o que falta nas suas músicas (explícita, single ou álbum${ga ? " e gênero" : ""}).</p>
      <div class="du-rows">
        ${todo.length ? `<div><b>${nf(todo.length)}</b><span>música${todo.length > 1 ? "s" : ""} sem dados ou sem o link guardado · <strong>1 busca por música</strong> (pelo link quando existe, senão pelo nome)</span></div>` : ""}
        ${free.size ? `<div><b>${nf(free.size)}</b><span>música${free.size > 1 ? "s" : ""} com o link recuperado do que já foi buscado · <strong>sem gastar busca</strong></span></div>` : ""}
        ${ga ? `<label class="chk"><input type="checkbox" id="du-genre" ${useGenre ? "checked" : ""}><span><b>${nf(ga)}</b> artista${ga > 1 ? "s" : ""} sem gênero · <strong>1 busca por artista</strong></span></label>` : ""}
      </div>
      <p>Total: <strong id="du-total">${nf(total())} busca${total() === 1 ? "" : "s"}</strong>. Cada uma conta no limite do Spotify, igual a importar uma música.</p>
      ${metaCount ? `<p class="muted">Dica: <b>${nf(metaCount)}</b> música${metaCount > 1 ? 's têm' : ' tem'} dados parciais. Se estiverem em uma playlist do Spotify, clique em "Analisar no Painel" nela para completar sem gastar buscas.</p>` : ""}
      <p><button type="button" class="lnk" id="du-list" style="padding:0">Ver as ${faixas(incomplete.length)} com dados faltando</button></p>
      <p class="muted">Se o Spotify pedir uma pausa longa, o que já veio fica salvo e dá pra continuar depois.</p></div>`;
    const cb = body.querySelector("#du-genre");
    if (cb) cb.addEventListener("change", () => { useGenre = cb.checked; setGenreOn(cb.checked); const n = total(); body.querySelector("#du-total").textContent = `${nf(n)} busca${n === 1 ? "" : "s"}`; foot.querySelector("[data-go]").disabled = !n; });
    body.querySelector("#du-list").addEventListener("click", () => openModal({title: `${faixas(incomplete.length)} com dados faltando`, size: "lg",
      sub: "\u201c—\u201d é o que ainda falta buscar", body: songTable(incomplete)}));
  };
  drawConfirm();
  foot.querySelector("[data-c]").onclick = () => md.close();
  foot.querySelector("[data-go]").onclick = () => {
    const c = loadSpotifyCreds();
    if (SPOTIFY_ID_RE.test(c.id || "") && SPOTIFY_ID_RE.test(c.secret || "")) run(c.id, c.secret);
    else openSpotifyAppHelp({returning: hasSpotifyApp(), onDone: (id, secret) => run(id, secret)});
  };
  async function run(id, secret){
    let stop = false, found = 0, nf_ = 0, gDone = 0, limited = false, healed = 0;
    const metaByN = new Map();
    body.innerHTML = `<div class="confirm"><p id="du-st">Conectando ao Spotify…</p><p class="muted" id="du-eta" style="margin-top:4px;min-height:1.4em"></p><div class="ht" style="margin-top:12px"><i id="du-bar" style="width:0%"></i></div><p class="muted" style="margin-top:12px">Pode parar quando quiser: o que já veio fica salvo.</p></div>`;
    foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-stop>Parar e salvar</button>`;
    foot.querySelector("[data-stop]").onclick = () => { stop = true; foot.querySelector("[data-stop]").disabled = true; foot.querySelector("[data-stop]").textContent = "Parando…"; };
    const st = body.querySelector("#du-st"), bar = body.querySelector("#du-bar");
    const all = Math.max(1, total()), t0 = performance.now();
    // recupera de graça o ID das que o cache já conhece (os dados delas ficam como estão)
    for (const t of tracks) if (free.has(t.n)){ const meta = {...t.m, id: free.get(t.n)}; metaByN.set(t.n, meta); t.m = meta; healed++; }
    /* estimativa pela média real de cada busca até aqui (já contando as pausas do Spotify),
       então se ajusta sozinha se o Spotify começar a segurar */
    // a cada busca recalcula "quando termina"; entre uma busca e outra o relógio só desce de segundo em segundo
    let endTs = null;
    const etaEl = body.querySelector("#du-eta");
    const drawEta = () => {
      if (endTs === null){ etaEl.textContent = ""; return; }
      const s = Math.max(0, Math.round((endTs - performance.now()) / 1000)), m = Math.floor(s / 60);
      etaEl.textContent = `Faltam cerca de ${m ? `${m} min ` : ""}${s % 60} s`;
    };
    const tick = setInterval(drawEta, 1000);
    const show = (txt, k) => {
      st.textContent = txt;
      endTs = k >= 3 && k < all ? performance.now() + (performance.now() - t0) / k * (all - k) : null;
      drawEta();
      bar.style.width = (all ? 100 * k / all : 100) + "%";
    };
    const save = () => {
      if (!metaByN.size) return;
      const rowsNow = currentRows().map(r => metaByN.has(r[0]) ? [r[0], r[1], r[2], r[3], r[4], r[5], metaByN.get(r[0])] : r);
      writeStore({rows: rowsNow, updated: Date.now()});
    };
    // "Cancelar tudo" desfaz o que esta atualização já tinha gravado (o progresso é salvo aos poucos)
    const storeBefore = readStore(), genresBefore = JSON.stringify(GENRES);
    /* pausa do Spotify: igual à importação — some a estimativa (não dá pra prever o bloqueio) e,
       depois de 3 tentativas seguidas (e a cada 5 depois), a pessoa escolhe esperar, salvar ou cancelar */
    const pause = async (label, attempt, k) => {
      st.textContent = `O Spotify pediu uma pausa… (${label})`;
      endTs = null; drawEta();
      if (attempt === 3 || (attempt > 3 && (attempt - 3) % 5 === 0)){
        const choice = await openRateLimitModal({done: k, total: all, update: true});
        if (choice === "keep"){ const e = new Error("stop"); e.stopped = true; throw e; }
        if (choice === "cancel"){ const e = new Error("cancel"); e.cancelled = true; throw e; }
      }
    };
    try {
      const token = (todo.length || useGenre) ? await spotifyToken(id, secret) : null;
      for (let i = 0; i < todo.length && !stop; i++){
        const t = todo[i];
        show(`Buscando música ${i + 1} de ${todo.length}: ${t.title}`, i);
        let it = null;
        const wait = (_, att) => pause(`música ${i + 1} de ${todo.length}`, att, i);
        if (t.m && t.m.id){
          // 1º o link (ID da faixa): vem exatamente a música certa, sem adivinhar
          it = await spotifyGetJSON(`https://api.spotify.com/v1/tracks/${t.m.id}`, token, wait);
        } else {
          // sem link guardado: procura pelo nome e já guarda o ID da que achar
          const q = `track:${cleanTitle(t.title)} artist:${splitArtistsRaw(t.artist)[0]}`;
          const j = await spotifyGetJSON(`https://api.spotify.com/v1/search?type=track&limit=5&q=${encodeURIComponent(q)}`, token, wait);
          it = pickTrack(j && j.tracks && j.tracks.items, t.title, t.artist);
        }
        if (it){
          const nm = spotifyMeta(it, it.album);
          const meta = hasMeta(t) ? {...nm, ...t.m, id: nm.id || t.m.id} : nm;   // quem já tinha dados mantém os seus e só ganha o link
          metaByN.set(t.n, meta); t.m = meta; found++;
          const cv = spotifyCover(it.album && it.album.images);
          if (cv && it.album && normC(it.album.name || "") === normC(t.album)) rememberSpotifyCovers([{artist: t.artist, album: t.album, cover: cv}]);
        } else if (!hasMeta(t)){ metaByN.set(t.n, {nf: 1}); t.m = {nf: 1}; nf_++; }
        else nf_++;   // já tinha dados: continua como está, só não achou o link
        if (metaByN.size % 20 === 0) save();
      }
      save();
      if (useGenre && !stop){
        const arts = genreArts();   // recalculado: as músicas achadas agora trazem o ID do artista (busca mais certeira)
        gDone = await spotifyFetchGenres(arts, token, (d, n, s, att) => {
          if (stop){ const e = new Error("stop"); e.stopped = true; throw e; }
          if (s) return pause(`gênero ${d + 1} de ${n}`, att, tracks.length + d);
          show(`Buscando gênero: artista ${Math.min(d + 1, n)} de ${n}`, tracks.length + d);
        });
      }
    } catch (e){
      if (e.cancelled){
        clearInterval(tick);
        if (storeBefore) writeStore(storeBefore); else clearStore();
        try { localStorage.setItem(GENRE_KEY, genresBefore); } catch (e2) {}
        setFlash("Atualização cancelada: nada foi salvo");
        document.body.classList.add("leaving"); setTimeout(() => safeReload('update-cancel'), 260);
        return;
      }
      save();
      if (e.limited) limited = true;
      else if (!e.stopped){ clearInterval(tick); show(e.message, 0); foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Fechar</button>`; foot.querySelector("[data-c]").onclick = () => md.close(); return; }
    }
    const parts = [];
    if (found) parts.push(`${faixas(found)} com dados novos ou link guardado`);
    if (healed) parts.push(`${faixas(healed)} com o link recuperado sem gastar busca`);
    if (nf_) parts.push(`${nf_} não encontrada${nf_ > 1 ? "s" : ""} no Spotify`);
    if (gDone) parts.push(`gênero de ${gDone} artista${gDone > 1 ? "s" : ""}`);
    setFlash(`${parts.join(" · ") || "Nada novo"}${limited ? " · o Spotify pediu pausa: continue depois em Atualizar dados" : stop ? " · parado por você" : ""}`);
    clearInterval(tick);
    document.body.classList.add("leaving"); setTimeout(() => safeReload('update-done'), 260);
  }
}

/* ---------- import modal ---------- */
let importSession = null;   // {text, mode}: busca por links pausada porque a pessoa fechou a tela de importar
function openImport(prefillText = null){
  // somar músicas à playlist de exemplo misturaria o exemplo com as da pessoa: aí só dá pra substituir
  // e com playlist própria o modal sempre abre em "Adicionar": substituir só passando pela confirmação da aba
  // busca por links que ficou pausada porque a pessoa fechou esta tela: volta com os mesmos links e pergunta se continua
  const sess = prefillText == null ? importSession : null;
  if (sess){ importSession = null; prefillText = sess.text; }
  let mode = sess ? sess.mode : STORE ? "add" : "replace", parsed = null;
  const body = document.createElement("div");
  body.innerHTML = `<div id="im-src-tabs" class="im-src-tabs"><button class="im-src-tab im-src-tab-on" data-src="link" type="button">Por link / arquivo</button><button class="im-src-tab" data-src="playlists" type="button">Minhas playlists</button></div>
    <div id="im-link-area">
    <p class="mdesc" id="im-desc"></p>
    <div class="imrow"><label class="chk" id="im-dupwrap"><input type="checkbox" id="im-dup" checked><span>Ignorar faixas que já estão na playlist (mesmo título e artista)</span></label></div>
    <label class="drop" id="im-drop"><textarea id="im-text" spellcheck="false" placeholder="Aceita: link de faixa/álbum do Spotify (um por linha), lista colada (1 faixa por linha, colunas separadas por TAB), ou arquivo .txt/.tsv/.csv/.xlsx (arraste para cá). Links de playlist não são aceitos — veja como importar uma playlist inteira.&#10;&#10;Link do Spotify:&#10;https://open.spotify.com/track/0G7mYkFpOp7HFRfiuNzoru&#10;https://open.spotify.com/track/0G7mYkFpOp7HFRfiuNew73&#10;&#10;Ou lista colada:&#10;1&#9;Nome da música&#9;Artista&#9;Álbum&#9;4:51&#9;2004-08-26"></textarea></label>
    <div class="imrow"><label class="gbtn file">${ICON.up}<span>Escolher arquivo</span><input type="file" id="im-file" accept=".txt,.tsv,.csv,.xlsx,text/plain,text/csv"></label><button class="lnk" type="button" id="im-copy-help">Não sei copiar minhas músicas</button></div>
    <div id="sp-fields" style="display:none">
      <p class="mdesc" id="sp-detect-msg"></p>
      <div id="sp-cc">
        <p class="mdesc">Informe o <strong>Client ID</strong> e o <strong>Client Secret</strong> do seu app no Spotify — <strong>Não é seu usuário nem senha de login</strong>.</p>
        <div class="imrow"><input type="text" id="sp-id" name="spotify-client-id" placeholder="Ex: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d" autocomplete="off"><input type="password" id="sp-secret" name="spotify-client-secret" placeholder="Ex: 9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c" autocomplete="new-password">
          <label class="chk" style="flex:none"><input type="checkbox" id="sp-remember" checked><span>Salvar neste navegador</span></label></div>
        <div class="imrow" style="margin:0"><label class="chk"><input type="checkbox" id="sp-genre"><span>Buscar gênero musical <span class="muted">· 1 busca a mais por artista novo (não por música)</span></span></label></div>
        <div class="imrow" style="gap:18px;margin:4px 0 8px"><button class="lnk" type="button" id="sp-why">Pra que pedimos isso?</button><button class="lnk" type="button" id="sp-id-help">Não sei meu ID/Secret</button></div>
        <div class="imrow"><span class="sp-status" id="sp-status"></span></div>
      </div>
    </div>
    <div id="im-prev" class="prev"></div>
    </div>
    <div id="im-pl-area" hidden>
      <div id="im-pl-state" class="im-pl-state"></div>
      <div id="im-pl-grid" class="im-pl-grid" hidden></div>
    </div>`;
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" id="im-cancel">Cancelar</button><button class="gbtn" type="button" id="im-cancel-fetch" style="display:none">Cancelar busca</button><button class="pbtn" type="button" id="im-go" disabled>Importar</button>`;
  const isAllowedUser = isAllowedSpotifyUser(currentSpotifyUser());
  const headerExtra = `<div class="seg" role="tablist" id="im-mode-seg"><button type="button" data-m="add"${STORE || isAllowedUser ? "" : ` disabled title="A playlist atual é só um exemplo: primeiro substitua pela sua"`}>Adicionar músicas</button><button type="button" data-m="replace">Substituir playlist</button></div>`;
  const md = openModal({title: "Importar músicas", sub: `Playlist atual: ${faixas(NN)} · ${IS.art.length} artistas`, body, foot, size: "md", headerExtra,
    onClose: () => {
      // fechar a tela no meio da busca (ou com ela adiada) não cancela: pausa e guarda os links pra quando reabrir
      if (fetchCtl) fetchCtl.suspend();
      if (fetchCtl || pendingResume) importSession = {text: ta.value, mode};
    }});
  const q = s => md.m.querySelector(s), ta = q("#im-text");
  const existing = new Set(BY_PLAYLIST.map(t => (t.title + "|" + t.artist).toLowerCase()));
  /* busca por links: fechar esta tela no meio PAUSA (não cancela). Ao reabrir, os links voltam e um modal pergunta
     se continua; "Agora não" deixa pendente: o botão vira "Continuar busca" e "Cancelar busca" aparece ao lado */
  let fetchCtl = null, pendingResume = false, lastStop = null, preNeed = null;
  function syncFetchUI(){
    q("#im-cancel-fetch").style.display = fetchCtl || pendingResume ? "" : "none";
    ta.readOnly = !!fetchCtl;
    const go = q("#im-go");
    if (fetchCtl){ go.disabled = true; go.classList.remove("danger"); go.textContent = "Buscando…"; }
    else if (pendingResume){ go.disabled = false; go.classList.remove("danger"); go.textContent = "Continuar busca"; }
  }
  async function askResumeSession(){
    pendingResume = true; syncFetchUI();
    const ok = await confirmModal({title: "Continuar o carregamento?", ok: "Continuar", cancel: "Agora não",
      html: `<p>A busca das músicas foi <strong>pausada</strong> quando você fechou esta tela. Seus links continuam aqui, e as músicas que já tinham carregado não são buscadas de novo.</p>`});
    if (ok){ pendingResume = false; syncFetchUI(); runCcFetch(); }
  }
  function update(){
    if (fetchCtl || pendingResume) return syncFetchUI();
    md.m.querySelectorAll("#im-mode-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === mode));
    q("#im-desc").innerHTML = mode === "add"
      ? `As músicas novas entram <strong>no fim da playlist</strong>, como as adições mais recentes (a partir da #${NN + 1}). Nada do que já existe é apagado.`
      : !STORE && !isAllowedUser ? `A playlist atual é só um <strong>exemplo</strong>: a sua lista entra no lugar dela. Depois disso, "Adicionar músicas" fica liberado pra ir somando novas.`
      : `A lista colada <strong>substitui toda a playlist atual</strong>. Painel, gráficos e insights são recalculados do zero com as músicas novas.`;
    q("#im-dupwrap").style.display = mode === "add" ? "" : "none";
    const go = q("#im-go");
    const spOn = q("#sp-fields").style.display !== "none";
    if (!parsed || !parsed.rows.length){
      go.style.display = "";
      if (spOn){ go.disabled = false; go.textContent = preNeed === 0 ? "Conferir com a playlist" : "Buscar dados no Spotify"; go.classList.remove("danger"); }
      else if (parsed && parsed.playlistAuthNeeded){ go.disabled = false; go.textContent = "Entrar com Spotify para verificar"; go.classList.remove("danger"); }
      else { go.disabled = true; go.textContent = mode === "add" ? "Adicionar" : "Substituir playlist"; go.classList.toggle("danger", mode === "replace"); }
      q("#im-prev").innerHTML = parsed && parsed.playlistAuthNeeded
        ? `<div class="pv info" style="text-align:left;border-left:4px solid var(--accent-text);padding:14px;background:var(--accent-soft);border-radius:8px">
            <div style="font-weight:700;font-size:var(--fs-md);margin-bottom:6px;color:var(--ink)">Apenas alguns usuários são habilitados a usar links de playlist.</div>
            <p style="margin:0 0 12px;font-size:var(--fs-md);color:var(--ink-2)">Faça login com a sua conta do Spotify para verificar se você está apto:</p>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <button type="button" class="pbtn" id="im-pl-login-btn">Entrar com Spotify</button>
              <button type="button" class="gbtn" id="im-pl-manual-btn">Como copiar pelo PC</button>
            </div>
          </div>`
        : parsed && parsed.playlistBlocked
        ? `<div class="pv bad" style="text-align:left">
            <div>${esc(parsed.error)}</div>
            <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">
              ${parsed.notAllowed ? `<button type="button" class="pbtn" id="im-pl-switch-btn">Trocar conta Spotify</button>` : ""}
              <button type="button" class="gbtn" id="im-pl-help">Ver método manual</button>
            </div>
          </div>`
        : parsed && parsed.error
        ? `<div class="pv bad">${esc(parsed.error)}</div>`
        : "";
      if (parsed && parsed.playlistAuthNeeded){
        const lb = q("#im-pl-login-btn"), mb = q("#im-pl-manual-btn");
        lb && lb.addEventListener("click", () => openPlaylistAuthModal(ta.value, mode));
        mb && mb.addEventListener("click", openPlaylistLinkHelp);
      }
      if (parsed && parsed.playlistBlocked){
        const b = q("#im-pl-help"), sb = q("#im-pl-switch-btn");
        b && b.addEventListener("click", openPlaylistLinkHelp);
        sb && sb.addEventListener("click", () => {
          clearSpotifyOAuth();
          renderSpAccountBar();
          openPlaylistAuthModal(ta.value, mode);
        });
      }
      return;
    }
    go.style.display = "";
    // links que já batem com músicas salvas (pelo ID) viram "reordenar", não duplicata nem faixa nova
    const hitIds = new Set(mode === "add" ? matchLinkIds(parsed.rows.filter(r => r.id).map(r => r.id)).matched.map(m => m.id) : []);
    const isHit = r => !!r.id && hitIds.has(r.id);
    const isDup = r => !isHit(r) && existing.has((r.title + "|" + (r.artist || NI)).toLowerCase());
    const dedupeOn = mode === "add" && q("#im-dup").checked;
    const dup = dedupeOn ? parsed.rows.filter(isDup) : [];
    const fresh = (dedupeOn ? parsed.rows.filter(r => !isDup(r)) : parsed.rows).filter(r => !isHit(r));
    const n = fresh.length;
    const arts = new Set(parsed.rows.map(r => r.artist || NI)).size;
    go.disabled = n === 0 && !hitIds.size; go.classList.toggle("danger", mode === "replace");
    const same = mode === "add" && hitIds.size > 0 && pairLinks(parsed.rows, q("#im-dup").checked).sameOrder;   // tudo já está na playlist, na mesma ordem
    go.textContent = mode === "add" ? (same ? "Conferir com a playlist" : hitIds.size ? `Reordenar${n ? ` e adicionar ${faixas(n)}` : ""}…` : `Adicionar ${faixas(n)}`) : `Substituir por ${faixas(n)}…`;
    q("#im-prev").innerHTML = `<div class="pv ok"><b>${faixas(parsed.rows.length)}</b> reconhecidas · ${arts} artistas${hitIds.size ? ` · <b>${hitIds.size}</b> já ${hitIds.size > 1 ? "estão" : "está"} na playlist e ${hitIds.size > 1 ? "serão reordenadas" : "será reordenada"} pela ordem dos links` : ""}${dup.length ? ` · <b>${dup.length}</b> já estão na playlist e serão ignoradas` : ""}${parsed.warnings.length ? ` · <span class="warn">${parsed.warnings.length} aviso${parsed.warnings.length > 1 ? "s" : ""}</span>` : ""}</div>
      ${parsed.warnings.length ? `<details class="warns"><summary>Ver avisos</summary><ul>${parsed.warnings.slice(0, 30).map(w => `<li>Linha ${w.line}: ${esc(w.msg)}</li>`).join("")}${parsed.warnings.length > 30 ? `<li>+ ${parsed.warnings.length - 30} avisos</li>` : ""}</ul></details>` : ""}
      ${dup.length ? `<details class="warns"><summary>Ver as ${dup.length} já existentes (ignoradas)</summary><ul>${dup.slice(0, 30).map(r => `<li>${esc(r.title)} — ${esc(r.artist || NI)}</li>`).join("")}${dup.length > 30 ? `<li>+ ${dup.length - 30} faixas</li>` : ""}</ul></details>` : ""}
      <p class="muted" style="margin:10px 0 4px">${dedupeOn && dup.length ? `Serão adicionadas (${faixas(fresh.length)}):` : "Faixas:"}</p>
      <div class="ptab"><table><thead><tr>${songHead(false)}</tr></thead><tbody>
      ${fresh.slice(0, 8).map(r => `<tr>${songCells(songView(r))}</tr>`).join("")}</tbody></table>
      ${fresh.length > 8 ? `<div class="more">+ ${fresh.length - 8} faixas</div>` : ""}</div>`;
  }
  function setSpotifyMode(on, n, an, ids, plIds = []){
    q("#sp-fields").style.display = on ? "" : "none";
    preNeed = null;
    if (!on) return;
    const parts = [];
    if (plIds && plIds.length) parts.push(`${plIds.length} playlist${plIds.length > 1 ? "s" : ""}`);
    if (an) parts.push(`${an} álbu${an > 1 ? "ns" : "m"}`);
    if (n) parts.push(faixas(n));
    const single = n === 1 && !an && !plIds.length;
    let known = "";
    if (ids && ids.length && !an && !plIds.length){
      const own = ownTracksById(), cache = loadTrackCache(), k = ids.filter(id => own[id] || cache[id]).length;
      preNeed = ids.length - k;
      known = ` <strong>${k}</strong> já ${k === 1 ? "é conhecida" : "são conhecidas"} (não ${k === 1 ? "gasta" : "gastam"} busca)${preNeed ? ` · <strong>${preNeed}</strong> ${preNeed === 1 ? "precisa" : "precisam"} ser buscada${preNeed > 1 ? "s" : ""} no Spotify` : " · nenhuma precisa de busca: é só conferir com a playlist"}.`;
    }
    const user = currentSpotifyUser();
    const userBadge = user && isAllowedSpotifyUser(user) ? ` · Conectado como <strong>${esc(user)}</strong> ✓ (usuário autorizado)` : "";
    q("#sp-detect-msg").innerHTML = `Detectei ${parts.join(" e ")} do Spotify nessa lista.${known}${userBadge}${single ? ` <button type="button" class="lnk" id="sp-whole-pl" style="padding:0;font:inherit;vertical-align:baseline">Quer adicionar a playlist inteira?</button>` : ""}`;
    if (single) q("#sp-whole-pl").addEventListener("click", openPlaylistLinkHelp);
  }
  const fromText = () => {
    const t = ta.value;
    if (!t.trim()){ parsed = null; setSpotifyMode(false); return update(); }
    const ids = parseSpotifyIds(t);
    const plIds = parseSpotifyPlaylistIds(t);
    const albIds = parseSpotifyAlbumIds(t);
    if (plIds.length){
      const oauth = loadSpotifyOAuth();
      const user = oauth && oauth.profile ? (oauth.profile.name || oauth.profile.id || "") : "";
      const allowed = user && (isAllowedSpotifyUser(user) || (oauth.profile.id && isAllowedSpotifyUser(oauth.profile.id)));
      if (!oauth || !oauth.profile){
        parsed = {rows: [], warnings: [], playlistAuthNeeded: true, error: "Apenas alguns usuários são habilitados a usar links de playlist. Faça login com a sua conta do Spotify para verificar se você está apto."};
        setSpotifyMode(false);
        return update();
      }
      if (!allowed){
        parsed = {rows: [], warnings: [], playlistBlocked: true, notAllowed: true, userName: user, error: `Conectado como "${user}". Apenas usuários autorizados têm acesso a links diretos de playlist.`};
        setSpotifyMode(false);
        return update();
      }
    }
    const lines = t.split(/\r?\n/).filter(l => l.trim());
    if ((ids.length || plIds.length || albIds.length) && (ids.length + plIds.length + albIds.length) / lines.length >= 0.5){ parsed = null; setSpotifyMode(true, ids.length, albIds.length, ids, plIds); return update(); }
    setSpotifyMode(false);
    try {
      parsed = cellsToRows(textToCells(t));
      if (!parsed.rows.length) parsed.error = "Nenhuma faixa reconhecida. Confira se as colunas estão separadas por TAB, ponto e vírgula ou vírgula.";
      else if (looksLikeGarbage(parsed)) parsed = {rows: [], warnings: [], error: "Isso não parece ser uma lista de músicas, um link do Spotify ou um arquivo reconhecido. Confira o que foi colado e tente de novo."};
    } catch (e) { parsed = {rows: [], warnings: [], error: e.message}; }
    update();
  };
  let tmr; ta.addEventListener("input", () => { if (pendingResume){ pendingResume = false; syncFetchUI(); } clearTimeout(tmr); tmr = setTimeout(fromText, 200); });
  async function loadFile(f){
    try {
      if (/\.xlsx$/i.test(f.name)){ const cells = await xlsxToCells(await f.arrayBuffer()); parsed = cellsToRows(cells); ta.value = cells.map(r => r.join("\t")).join("\n"); setSpotifyMode(false); }
      else { ta.value = await f.text(); fromText(); return; }
      if (!parsed.rows.length) parsed.error = "Nenhuma faixa reconhecida no arquivo.";
      else if (looksLikeGarbage(parsed)) parsed = {rows: [], warnings: [], error: "Isso não parece ser uma lista de músicas reconhecível. Confira o conteúdo do arquivo e tente de novo."};
    } catch (e) { parsed = {rows: [], warnings: [], error: `Não foi possível ler o arquivo: ${e.message}`}; }
    update();
  }
  q("#im-file").addEventListener("change", e => e.target.files[0] && loadFile(e.target.files[0]));
  const drop = q("#im-drop");
  ["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => { const f = e.dataTransfer.files[0]; if (f) loadFile(f); });
  md.m.querySelectorAll("#im-mode-seg button").forEach(b => b.addEventListener("click", async () => {
    // com uma playlist própria salva, entrar em "Substituir" pede confirmação (a lista atual vai ser apagada)
    if (b.dataset.m === "replace" && mode !== "replace" && STORE){
      const ok = await confirmModal({title: "Substituir a playlist inteira?", danger: true, ok: "Quero substituir",
        html: `<p>Nesse modo, a lista que você subir <strong>apaga as ${faixas(NN)} da playlist atual</strong> e fica no lugar delas.</p>
          <p>Se a ideia é só colocar músicas novas, use <strong>Adicionar músicas</strong>: nada do que já existe é apagado.</p>
          <p class="muted">Você ainda vai confirmar mais uma vez antes de apagar.</p>`,
        extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}});
      if (!ok) return;
    }
    mode = b.dataset.m; update();
  }));
  const creds = loadSpotifyCreds();
  q("#sp-id").value = creds.id || ""; q("#sp-secret").value = creds.secret || "";
  const openWizard = (returning = false) => openSpotifyAppHelp({returning, id: q("#sp-id").value.trim(), secret: q("#sp-secret").value.trim(), onDone: (id, secret) => {
    q("#sp-id").value = id; q("#sp-secret").value = secret;
    if (q("#sp-remember").checked) saveSpotifyCreds(id, secret);
    const st = q("#sp-status"); st.classList.remove("err");
    st.textContent = "Credenciais conferidas com o Spotify ✓ — agora é só clicar em \"Buscar dados no Spotify\".";
  }});
  async function runCcFetch(){
    const id = q("#sp-id").value.trim(), secret = q("#sp-secret").value.trim();
    const ids = parseSpotifyIds(ta.value), albumIds = parseSpotifyAlbumIds(ta.value), plIds = parseSpotifyPlaylistIds(ta.value);
    const status = q("#sp-status"), btn = q("#im-go");
    status.classList.remove("err");
    if (!ids.length && !albumIds.length && !plIds.length){ status.classList.add("err"); status.textContent = "Nenhum link do Spotify reconhecido."; return; }
    const cache = {...ownTracksById(), ...loadTrackCache()}, toFetch = ids.filter(x => !cache[x]), known = ids.length - toFetch.length;
    let res = {rows: [], warnings: []};
    if (toFetch.length || albumIds.length || plIds.length){
      res = await fetchFromSpotify(id, secret, toFetch, albumIds, plIds, status, btn, known);
      if (lastStop === "suspend") return;
      if (!res){ parsed = null; update(); return; }
    }
    const fetchedSet = new Set(toFetch), got = new Map(res.rows.filter(r => fetchedSet.has(r.id)).map(r => [r.id, r]));
    const nonTrackRows = res.rows.filter(r => !fetchedSet.has(r.id));
    const trackRows = ids.map(x => cache[x] ? {n: null, id: x, ...cache[x]} : got.get(x)).filter(Boolean);
    parsed = {rows: [...nonTrackRows, ...trackRows], warnings: res.warnings};
    parsed.rows.forEach(r => { if (r.id && r.meta && !r.meta.id) r.meta = {...r.meta, id: r.id}; });
    rememberSpotifyCovers(parsed.rows);
    if (known){
      status.classList.remove("err");
      const msg = `${known === 1 ? "1 música já era conhecida" : `${known} músicas já eram conhecidas`} — não precisou buscar no Spotify.`;
      status.textContent = toFetch.length || albumIds.length ? `${status.textContent} ${msg}` : msg;
    }
    // as músicas aparecem (e já dá pra adicionar) antes do gênero: gênero é extra e nunca pode segurar a importação
    update();
    const arts = q("#sp-genre").checked && id && secret && parsed.rows.length ? genreTargets(parsed.rows) : [];
    if (!arts.length) return;
    const before = status.textContent;
    // se o Spotify já estava limitando (a pessoa parou e ficou com o que carregou), pedir gênero agora só travaria de novo
    if (res.partial){ status.textContent = `${before} Gênero fica pra depois: use "Atualizar dados" quando o Spotify liberar.`; return; }
    const token = await getToken(id, secret, status);
    if (!token) return;
    try {
      const n = await spotifyFetchGenres(arts, token, (d, tot, s) => {
        // primeiro sinal de limite: para os gêneros na hora (sem modal) — as músicas continuam prontas pra adicionar
        if (s){ const e = new Error("limite"); e.limited = true; throw e; }
        status.textContent = `${before} Buscando gênero musical: artista ${Math.min(d + 1, tot)} de ${tot}…`;
      });
      status.textContent = n ? `${before} Gênero de ${n} artista${n > 1 ? "s" : ""} encontrado.` : before;
    } catch (e){
      status.textContent = `${before} ${e.limited ? "O Spotify pediu uma pausa, então o gênero ficou pra depois" : "Não deu pra buscar todos os gêneros"} — complete em "Atualizar dados".`;
    }
  }
  let lastToken = null;
  async function getToken(id, secret, status){
    if (lastToken) return lastToken;
    if (!id && !secret){ status.classList.add("err"); status.textContent = "Informe o Client ID e o Client Secret."; return; }
    if (id && !SPOTIFY_ID_RE.test(id)){ status.classList.add("err"); status.textContent = "Esse Client ID não parece válido: deveria ter 32 letras/números (ex: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d)."; openWizard(); return; }
    if (!id){ status.classList.add("err"); status.textContent = "Informe o Client ID."; return; }
    if (secret && !SPOTIFY_ID_RE.test(secret)){ status.classList.add("err"); status.textContent = "Esse Client Secret não parece válido: deveria ter 32 letras/números."; openWizard(); return; }
    if (!secret){ status.classList.add("err"); status.textContent = "Informe o Client Secret."; return; }
    if (q("#sp-remember").checked) saveSpotifyCreds(id, secret); else clearSpotifyCreds();
    try { lastToken = await spotifyToken(id, secret); } catch (e2) { status.classList.add("err"); status.textContent = e2.message; return; }
    // busca o perfil do usuário pra saber quem está logado (usado pra "Crowd Goes Wild")
    spotifyFetchUserProfile(lastToken);
    setTimeout(() => { lastToken = null; }, 50 * 60 * 1000);   // token do Spotify vale 1h
    return lastToken;
  }
  async function fetchFromSpotify(id, secret, ids, albumIds, plIds = [], status, btn, known = 0){
    let token = null;
    const oauth = loadSpotifyOAuth();
    if (oauth && oauth.profile){
      try { token = await spotifyUserToken(); } catch (e) {}
    }
    if (!token){
      if (plIds && plIds.length){
        openPlaylistAuthModal(ta.value, mode);
        return null;
      }
      token = await getToken(id, secret, status);
      if (!token) return null;
    }
    fetchCtl = makeFetchCtl(); syncFetchUI();
    const ctl = fetchCtl;
    try { return await spotifyRunFetch({token, ids, plIds, albumIds, status, btn, known, ctl}); }
    finally { lastStop = ctl.stop; fetchCtl = null; syncFetchUI(); }
  }
  q("#im-cancel-fetch").addEventListener("click", async () => {
    if (!fetchCtl && !pendingResume) return;
    const ok = await confirmModal({title: "Cancelar a busca?", danger: true, ok: "Cancelar busca", cancel: "Voltar",
      html: `<p>Se cancelar agora, o carregamento das músicas <strong>terá sido à toa</strong>: nenhuma música será importada.</p>
        <p>E as requisições ao Spotify que já foram usadas só voltam a ficar disponíveis daqui a cerca de <strong>24 horas</strong>.</p>`});
    if (!ok) return;
    if (fetchCtl){ fetchCtl.cancel(); return; }
    pendingResume = false; parsed = null;
    q("#sp-status").textContent = "Busca cancelada: nenhuma música foi adicionada.";
    update();
  });
  q("#im-copy-help").addEventListener("click", openPlaylistLinkHelp);
  // ---- Minhas playlists source tab ----
  let imPlLoaded = false;
  const imLinkArea = q('#im-link-area'), imPlArea = q('#im-pl-area');
  if (imLinkArea && imPlArea) q('#im-src-tabs').addEventListener('click', async e => {
    const btn = e.target.closest('.im-src-tab'); if (!btn) return;
    const src = btn.dataset.src;
    md.m.querySelectorAll('.im-src-tab').forEach(b => b.classList.toggle('im-src-tab-on', b === btn));
    imLinkArea.hidden = src !== 'link'; imPlArea.hidden = src !== 'playlists';
    if (src === 'playlists' && !imPlLoaded){ imPlLoaded = true; await imLoadPlaylists(); }
  });
  async function imLoadPlaylists(){
    const stEl = q('#im-pl-state'), gridEl = q('#im-pl-grid');
    stEl.textContent = 'Verificando conexão com Spotify…'; stEl.hidden = false; gridEl.hidden = true;
    const token = await spotifyUserToken();
    if (!token){
      stEl.innerHTML = `<p style="margin:0 0 8px">Sua conta Spotify não está conectada.</p><button class="pbtn" type="button" id="im-pl-sp-btn">Conectar ao Spotify</button>`;
      q('#im-pl-sp-btn')?.addEventListener('click', () => { md.close(); openPlaylistAuthModal(null, mode); }); return;
    }
    stEl.textContent = 'Carregando suas playlists…';
    let pls = [];
    try {
      let url = 'https://api.spotify.com/v1/me/playlists?limit=50';
      while (url){ const r = await spotifyGetJSON(url, token); pls = pls.concat(r.items||[]); url = r.next; }
    } catch(e){ stEl.textContent = 'Erro ao carregar playlists. Tente novamente.'; return; }
    if (!pls.length){ stEl.textContent = 'Nenhuma playlist encontrada.'; return; }
    stEl.hidden = true; gridEl.hidden = false;
    try {
      gridEl.innerHTML = pls.map(pl => {
        const img = pl.images && pl.images.length ? pl.images[pl.images.length-1].url : '';
        const tot = pl.items?.total ?? pl.tracks?.total ?? pl.total ?? pl.track_count ?? 0;
        return `<div class="im-pl-card" data-id="${esc(pl.id)}" data-name="${esc(pl.name)}" data-tot="${tot}"><div class="im-pl-cover"${img?` style="background-image:url('${esc(img)}')"`:''} ></div><div class="im-pl-name">${esc(pl.name)}</div><div class="im-pl-cnt">${tot} faixas</div></div>`;
      }).join('');
    } catch(e){ gridEl.hidden = true; stEl.innerHTML = `Não foi possível carregar suas playlists. <button class="lnk" type="button" id="im-pl-retry">Tentar de novo</button>`; stEl.hidden = false; q('#im-pl-retry')?.addEventListener('click', () => { imPlLoaded = false; imLoadPlaylists(); }); return; }
    gridEl.addEventListener('click', async e => {
      const card = e.target.closest('.im-pl-card');
      if (!card || card.dataset.fetching) return;
      card.dataset.fetching = '1';
      const plId = card.dataset.id, plName = card.dataset.name, plTot = parseInt(card.dataset.tot)||100;
      gridEl.hidden = true; stEl.hidden = false;
      stEl.innerHTML = `<b style="display:block;margin-bottom:6px">Buscando faixas de "${esc(plName)}"…</b><div class="pbar-wrap"><div id="im-pl-pbar" class="pbar-fill" style="width:0%"></div></div><p id="im-pl-ptxt" class="muted" style="margin:6px 0 0">0 de ${plTot}…</p>`;
      const tk = await spotifyUserToken(); if (!tk){ stEl.textContent = 'Sessão expirou. Recarregue a página.'; return; }
      let tracks = [];
      try {
        let url = `https://api.spotify.com/v1/playlists/${plId}/items?limit=100`;
        while (url){
          const r = await spotifyGetJSON(url, tk);
          for (const it of (r.items||[])){const tr=it.item||it.track;if(tr&&tr.id)tracks.push(tr);}
          url = r.next;
          const pct = Math.min(100, Math.round(tracks.length/plTot*100));
          const pb = document.getElementById('im-pl-pbar'), pt = document.getElementById('im-pl-ptxt');
          if (pb) pb.style.width = pct+'%'; if (pt) pt.textContent = `${tracks.length} de ${plTot} faixas`;
          await new Promise(res => setTimeout(res, 0));
        }
      } catch(e2){ stEl.textContent = 'Erro ao buscar faixas. Tente novamente.'; gridEl.hidden = false; stEl.hidden = true; delete card.dataset.fetching; return; }
      if (!tracks.length){ stEl.textContent = 'Playlist vazia ou sem faixas acessíveis.'; return; }
      md.m.querySelectorAll('.im-src-tab').forEach(b => b.classList.toggle('im-src-tab-on', b.dataset.src==='link'));
      imPlArea.hidden = true; imLinkArea.hidden = false;
      ta.value = tracks.map(t => [t.name||'',(t.artists&&t.artists.length?t.artists[0].name:''),(t.album&&t.album.name?t.album.name:''),(t.duration_ms?fmtMs(t.duration_ms):'')].join('\t')).join('\n');
      ta.dispatchEvent(new Event('input'));
    });
  }
  q("#sp-genre").checked = genreOn();
  q("#sp-genre").addEventListener("change", e => setGenreOn(e.target.checked));
  q("#sp-why").addEventListener("click", () => {
    openModal({
      title: "Por que pedimos isso?",
      body: `<p class="mdesc">O Client ID (e o Client Secret, quando pedido) servem só para autenticar a busca de música, artista, álbum, duração e lançamento direto na API oficial do Spotify. Essa busca acontece aqui mesmo, no seu navegador — nada passa por um servidor nosso.</p>
        <p class="mdesc">Este site nem tem banco de dados: não existe nenhum lugar nosso guardando essas informações, então não há como o dono do site acessar o que você digita aqui. Tudo fica salvo só no seu próprio navegador (localStorage), e some quando você desmarcar "Salvar neste navegador" ou limpar os dados do site.</p>`,
      size: "sm"
    });
  });
  q("#sp-id-help").addEventListener("click", () => {
    if (!hasSpotifyApp()) return openWizard();
    window.open("https://developer.spotify.com/dashboard", "_blank", "noopener");
    openWizard(true);
  });
  if (prefillText){
    ta.value = prefillText;
    fromText();
  }
  q("#im-dup").addEventListener("change", update);
  q("#im-cancel").addEventListener("click", md.close);
  if (sess) setTimeout(askResumeSession, 0);
  q("#im-go").addEventListener("click", async () => {
    if (fetchCtl) return;
    if (pendingResume){ pendingResume = false; syncFetchUI(); return runCcFetch(); }
    if (!parsed || !parsed.rows.length){
      if (parsed && parsed.playlistAuthNeeded) return openPlaylistAuthModal(ta.value, mode);
      if (q("#sp-fields").style.display !== "none") return runCcFetch();
      return;
    }
    const toRow = (r, n) => r.meta ? [n, r.title, r.artist, r.album, r.sec, r.date, r.meta] : [n, r.title, r.artist, r.album, r.sec, r.date];
    if (mode === "add"){
      const skip = q("#im-dup").checked;
      const ordered = parsed.rows.every(r => r.n != null) ? [...parsed.rows].sort((a, b) => a.n - b.n) : parsed.rows;
      // links que já batem com músicas salvas (pelo ID, ou título + artista) não são adicionadas de novo: a música é reposicionada na ordem dos links
      const pr = pairLinks(ordered, skip), hit = pr.hit, missing = pr.onlyPlaylist;
      const seen = new Set(existing), fresh = [], dropped = new Set();
      for (const r of pr.onlyLinks){ const k = (r.title + "|" + (r.artist || NI)).toLowerCase(); if (skip && seen.has(k)){ dropped.add(r); continue; } seen.add(k); fresh.push(r); }
      const seq = pr.seq.filter(s => s.t || !dropped.has(s.r));
      if (pr.hasIds && !fresh.length && !missing.length && seq.every((s, i) => s.t && s.t.n === i + 1)){
        return infoModal("Nada a fazer: já está tudo na playlist", `<p>As <strong>${faixas(seq.length)}</strong> dos links já estão na playlist, <strong>na mesma ordem</strong>. Nenhuma busca foi gasta e nada foi alterado.</p>
          <p class="muted">Se achava que faltava alguma, confira se ela estava mesmo na lista que você copiou do Spotify.</p>`);
      }
      if (!fresh.length && !hit.size) return toast("Todas as faixas já estão na playlist.");
      const total = NN + fresh.length;
      const diff = hit.size ? `${dlist(fresh, "Só nos links (serão adicionadas)", lkRow)}${dlist(missing, "Estão na playlist mas NÃO vieram nos links", plRow)}
        ${missing.length ? `<label class="chk" style="margin-top:8px"><input type="checkbox" id="im-rm-missing"><span>Remover da playlist ${missing.length === 1 ? "a música que não veio" : `as ${missing.length} músicas que não vieram`} nos links</span></label>` : ""}` : "";
      const pending = confirmModal({title: hit.size ? "Reordenar e adicionar?" : `Adicionar ${faixas(fresh.length)}?`, ok: hit.size ? "Confirmar" : "Adicionar",
        html: hit.size
          ? `<p>Comparando os links com a playlist: <strong>${faixas(hit.size)}</strong> ${hit.size > 1 ? "são as mesmas" : "é a mesma"} (${hit.size > 1 ? "vão" : "vai"} ser <strong>reordenada${hit.size > 1 ? "s" : ""} pela ordem em que você colou</strong>, sem gastar busca), <strong>${fresh.length}</strong> ${fresh.length === 1 ? "só está" : "só estão"} nos links e <strong>${missing.length}</strong> ${missing.length === 1 ? "só está" : "só estão"} na playlist.</p>
            ${diff}
            <p class="muted">O que só está na playlist fica no começo, na ordem atual, a não ser que você marque para remover.</p>
            ${fresh.length ? `<p class="muted">As ${fresh.length === 1 ? "música nova também será marcada" : `${faixas(fresh.length)} novas também serão marcadas`} como favorita${fresh.length > 1 ? "s" : ""}. Lembre-se de adicioná-las no Spotify também.</p>` : ""}`
          : `<p>As faixas entram no fim da playlist, da <strong>#${NN + 1}</strong> à <strong>#${NN + fresh.length}</strong>, e o painel será recalculado com ${faixas(NN + fresh.length)}.</p><p class="muted">As músicas novas também serão marcadas como favoritas. Lembre-se de adicioná-las no Spotify também.</p>`});
      const rmCb = document.querySelector("#im-rm-missing");
      const ok = await pending;
      if (!ok) return;
      const dropMissing = !!(rmCb && rmCb.checked);
      ssSet("verify", "1");
      // auto-fav fresh tracks before reload so they survive the page reset
      for (const r of fresh){
        const k = r.id || ((r.title||"").trim().toLowerCase()+"|"+(typeof splitArtists==="function"?splitArtists(r.artist||"")[0]:r.artist||"").toLowerCase());
        if (!k) continue;
        if (!TAGS.musicas[k]) TAGS.musicas[k] = {f:1};
        else if (!TAGS.musicas[k].f) TAGS.musicas[k].f = 1;
      }
      if (fresh.length) saveTags();
      if (hit.size){
        const cache = loadTrackCache(), out = []; let n = 0;
        if (!dropMissing) for (const t of missing) out.push(rowOf(t, ++n, null, cache));
        for (const s of seq) out.push(s.t ? rowOf(s.t, ++n, s.id, cache) : toRow(s.r, ++n));
        return commitRows(applyOrderPlan(out, Infinity), `${faixas(hit.size)} reordenada${hit.size > 1 ? "s" : ""}${fresh.length ? ` · ${faixas(fresh.length)} adicionada${fresh.length > 1 ? "s" : ""}` : ""}${dropMissing && missing.length ? ` · ${faixas(missing.length)} removida${missing.length > 1 ? "s" : ""}` : ""} · playlist com ${faixas(out.length)}`, !!(dropMissing && missing.length));
      }
      commitRows(applyOrderPlan([...currentRows(), ...fresh.map((r, i) => toRow(r, NN + i + 1))], NN), `${faixas(fresh.length)} adicionada${fresh.length > 1 ? "s" : ""} · playlist com ${faixas(NN + fresh.length)}`);
    } else {
      const rows = parsed.rows.every(r => r.n != null) && new Set(parsed.rows.map(r => r.n)).size === parsed.rows.length ? parsed.rows.map(r => toRow(r, r.n)) : parsed.rows.map((r, i) => toRow(r, i + 1));
      const arts = new Set(parsed.rows.map(r => r.artist || NI)).size;
      const pr = pairLinks(parsed.rows, true);
      if (pr.sameOrder){
        return infoModal("Nada a substituir: a playlist já é essa", `<p>As <strong>${faixas(pr.seq.length)}</strong> dos links já estão na playlist, <strong>na mesma ordem</strong>. Nenhuma busca foi gasta e nada foi alterado.</p>`);
      }
      const diffTxt = pr.hasIds ? `<p>Comparando com a playlist atual: <strong>${faixas(pr.hit.size)}</strong> ${pr.hit.size === 1 ? "é a mesma" : "são as mesmas"}, <strong>${pr.onlyLinks.length}</strong> ${pr.onlyLinks.length === 1 ? "só está" : "só estão"} nos links e <strong>${pr.onlyPlaylist.length}</strong> ${pr.onlyPlaylist.length === 1 ? "só está" : "só estão"} na playlist atual (${pr.onlyPlaylist.length === 1 ? "será apagada" : "serão apagadas"}).</p>${dlist(pr.onlyLinks, "Só nos links (novas)", lkRow)}${dlist(pr.onlyPlaylist, "Só na playlist atual (serão apagadas)", plRow)}` : "";
      const ok = await confirmModal({title: "Substituir a playlist inteira?", danger: true, ok: "Apagar e substituir",
        html: `${diffTxt}<div class="cmp"><div><span>Atual</span><b>${faixas(NN)}</b><em>${IS.art.length} artistas</em></div><i>→</i><div><span>Nova</span><b>${faixas(rows.length)}</b><em>${arts} artistas</em></div></div>
          <p>Todas as músicas atuais serão <strong>apagadas</strong> e substituídas pela lista nova. Painel, gráficos e insights serão gerados do zero.</p>
          <p class="muted">Não dá para desfazer. Se quiser guardar a lista atual, exporte antes.</p>`,
        extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}});
      if (!ok) return;
      ssSet("verify", "1");
      commitRows(rows, `Nova playlist carregada · ${faixas(rows.length)} de ${arts} artistas`, true);
    }
  });
  update();
}

/* ---------- ordem da playlist: bater links com as músicas já salvas (nenhuma requisição ao Spotify) ---------- */
/* compara os links colados com a playlist: iguais (batem pelo ID, ou pelo título + artista principal), só nos links, só na playlist */
function pairLinks(rows, useKey){
  const idRows = rows.filter(r => r.id);
  const mt = idRows.length ? matchLinkIds(idRows.map(r => r.id)) : {matched: [], missing: BY_PLAYLIST};
  const hit = new Map(mt.matched.map(m => [m.id, m.t])), free = new Map();
  for (const t of mt.missing){ const k = ownKey(t.title, t.artist); (free.get(k) || free.set(k, []).get(k)).push(t); }
  const onlyLinks = [], seq = [];
  for (const r of rows){
    if (r.id && hit.has(r.id)){ seq.push({id: r.id, t: hit.get(r.id), r}); continue; }
    if (useKey && r.id){ const arr = free.get(ownKey(r.title, r.artist)); if (arr && arr.length){ const t = arr.shift(); hit.set(r.id, t); seq.push({id: r.id, t, r}); continue; } }
    onlyLinks.push(r); seq.push({r});
  }
  const usedN = new Set([...hit.values()].map(t => t.n));
  const onlyPlaylist = BY_PLAYLIST.filter(t => !usedN.has(t.n));
  const sameOrder = !!idRows.length && !onlyLinks.length && !onlyPlaylist.length && seq.every((s, i) => s.t && s.t.n === i + 1);
  return {hit, seq, onlyLinks, onlyPlaylist, sameOrder, hasIds: idRows.length > 0};
}
const dlist = (arr, label, f) => arr.length ? `<details class="warns"><summary>${label} (${arr.length})</summary><ul>${arr.slice(0, 40).map(x => `<li>${esc(f(x))}</li>`).join("")}${arr.length > 40 ? `<li>+ ${arr.length - 40} faixas</li>` : ""}</ul></details>` : "";
const lkRow = r => `${r.title} — ${r.artist || NI}`, plRow = t => `#${t.n} ${t.title} — ${t.artist}`;
const infoModal = (title, html) => confirmModal({title, html, ok: "Entendi", cancel: "Fechar"});
const ownKey = (title, artist) => (title || "").trim().toLowerCase() + "|" + (splitArtists(artist || "")[0] || "");
// faixas que já estão na playlist e carregam o próprio ID, no mesmo formato do cache de faixas
function ownTracksById(){
  const o = {};
  for (const t of BY_PLAYLIST) if (t.m && t.m.id) o[t.m.id] = {title: t.title, artist: t.artistRaw, album: t.albumRaw === NI ? "" : t.albumRaw, sec: t.sec, date: t.dateRaw, meta: t.m};
  return o;
}
/* id → música da playlist. 1º pelo ID guardado na música (meta.id); 2º, pras antigas sem ID, pelo cache de faixas
   já buscadas (título + artista principal). matched = na ordem dos links; fresh = links que não estão na playlist;
   missing = músicas da playlist que não vieram nos links */
function matchLinkIds(ids){
  const cache = loadTrackCache(), byId = new Map(), byKey = new Map(), used = new Set(), matched = [], fresh = [];
  for (const t of BY_PLAYLIST){
    if (t.m && t.m.id) byId.set(t.m.id, t);
    else { const k = ownKey(t.title, t.artist); (byKey.get(k) || byKey.set(k, []).get(k)).push(t); }
  }
  for (const id of ids){
    let t = byId.get(id);
    if (!t && cache[id]){ const arr = byKey.get(ownKey(cache[id].title, cache[id].artist)); t = arr && arr.find(x => !used.has(x.n)); }
    if (t && !used.has(t.n)){ used.add(t.n); matched.push({id, t}); } else fresh.push(id);
  }
  return {matched, fresh, missing: BY_PLAYLIST.filter(t => !used.has(t.n))};
}
// linha pra gravar de uma música já salva; com o id, guarda o ID dentro dos dados dela (dá pra bater de novo depois)
function rowOf(t, n, id, cache){
  const c = id && cache[id], base = {...(c && c.meta || {}), ...(t.m || {})};
  const m = id && Object.keys(base).length ? {...base, id} : t.m;
  const r = [n, t.title, t.artistRaw, t.albumRaw === NI ? "" : t.albumRaw, t.sec, t.dateRaw];
  if (m) r.push(m);
  return r;
}
const ssGet = k => { try { return sessionStorage.getItem(STORE_KEY + ":" + k); } catch (e) { return null; } };
const ssSet = (k, v) => { try { sessionStorage.setItem(STORE_KEY + ":" + k, v); } catch (e) {} };
const ssDel = k => { try { sessionStorage.removeItem(STORE_KEY + ":" + k); } catch (e) {} };
const linksText = ids => ids.map(id => `https://open.spotify.com/track/${id}`).join("\n");
/* plano de ordem (ids na ordem dos links): usado quando faltaram músicas que ainda precisam ser buscadas e
   entram na posição certa, e não no fim */
function applyOrderPlan(rows, oldCount){
  let plan = null; try { plan = JSON.parse(ssGet("plan") || "null"); } catch (e) {}
  ssDel("plan");
  if (!Array.isArray(plan) || !plan.length) return rows;
  const pos = new Map(plan.map((id, i) => [id, i]));
  const inPlan = r => r[6] && r[6].id && pos.has(r[6].id);
  const front = rows.filter(r => !inPlan(r) && r[0] <= oldCount), mid = rows.filter(inPlan).sort((a, b) => pos.get(a[6].id) - pos.get(b[6].id)), tail = rows.filter(r => !inPlan(r) && r[0] > oldCount);
  return [...front, ...mid, ...tail].map((r, i) => [i + 1, ...r.slice(1)]);
}
function openFixOrder(){
  const body = document.createElement("div");
  body.innerHTML = `<div class="ordnote"><div class="ordcaps">ATENÇÃO: AS MÚSICAS PRECISAM ESTAR NA ORDEM DE ADIÇÃO — DA PRIMEIRA MÚSICA ADICIONADA À PLAYLIST (#1) ATÉ A ÚLTIMA (#${NN}). SE VIEREM NA ORDEM ERRADA, A PLAYLIST VAI FICAR ERRADA DE NOVO.</div></div>
    <ol class="ordsteps">
      <li>Abra a playlist no <strong>Spotify do PC</strong>.</li>
      <li>No topo da coluna com a data de adição, clique em <strong>"Adicionada em"</strong> até as <strong>MAIS ANTIGAS ficarem NO TOPO</strong> (seta para cima). Se não aparecer, clique nos <strong>3 tracinhos</strong> (☰) ao lado da lupa, escolha <strong>"Adicionado recentemente"</strong> e clique de novo nele até a <strong>setinha ficar para cima</strong>.</li>
      <li>Aperte <strong>Ctrl+A</strong> e depois <strong>Ctrl+C</strong>: o Spotify copia o <strong>link de cada música</strong>.</li>
      <li>Volte aqui e cole no campo abaixo (<strong>Ctrl+V</strong>).</li>
    </ol>
    <textarea class="ordta" id="fo-text" spellcheck="false" placeholder="https://open.spotify.com/track/…&#10;https://open.spotify.com/track/…"></textarea>
    <p class="muted" id="fo-status" style="margin:8px 0 0">Nada é buscado no Spotify: o site só confere os links com as músicas que já estão salvas aqui.</p>`;
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" id="fo-cancel">Cancelar</button><button class="pbtn" type="button" id="fo-go" disabled>Reordenar playlist</button>`;
  const md = openModal({title: "Consertar a ordem da playlist", body, foot, size: "md"});
  const q = s => md.m.querySelector(s), ta = q("#fo-text"), st = q("#fo-status"), go = q("#fo-go");
  const ids = () => parseSpotifyIds(ta.value);
  ta.addEventListener("input", () => { const n = ids().length; st.classList.remove("err"); st.textContent = n ? `${n} link${n > 1 ? "s" : ""} reconhecido${n > 1 ? "s" : ""}.` : "Nada é buscado no Spotify: o site só confere os links com as músicas que já estão salvas aqui."; go.disabled = !n; });
  q("#fo-cancel").addEventListener("click", md.close);
  go.addEventListener("click", async () => {
    const list = ids(); if (!list.length) return;
    const mt = matchLinkIds(list), cache = loadTrackCache();
    if (!mt.matched.length){
      // as músicas salvas antes do site guardar o link do Spotify não têm ID: dá pra descobrir quais são buscando os links UMA vez
      const ok = await confirmModal({title: "Os links ainda não batem com as músicas salvas", ok: "Buscar e reordenar", cancel: "Agora não",
        html: `<p>O site só passou a <strong>guardar o link de cada música agora</strong>. As ${nf(NN)} músicas que já estavam salvas ainda não têm o link guardado, então não dá para bater sem consultar o Spotify.</p>
          <p>Posso buscar esses <strong>${list.length} link${list.length > 1 ? "s" : ""}</strong> no Spotify <strong>uma única vez</strong> (1 busca por música) para descobrir quais são, e reordenar a playlist na ordem em que você colou. A busca pode ser pausada e retomada.</p>
          <p class="muted">Depois disso o link fica salvo junto com cada música e esse conserto nunca mais gasta busca.</p>`});
      if (!ok) return;
      ssSet("plan", JSON.stringify(list));
      md.close();
      return openImport(linksText(list));
    }
    // mandou a mesma ordem que já está salva: ou a playlist já estava certa, ou a ordem dos links está errada de novo
    if (!mt.missing.length && mt.matched.every((m, i) => m.t.n === i + 1)){
      const f = mt.fresh.length;
      const again = await confirmModal({title: "Essa é a mesma ordem que já está salva", ok: f ? "Buscar e adicionar" : "Entendi", cancel: f ? "Fechar" : "Voltar",
        html: `<p>Os links que você colou estão <strong>exatamente na mesma ordem</strong> da playlist atual. Então uma de duas: <strong>a ordem já está certa</strong>, ou você <strong>mandou a ordem errada de novo</strong>.</p>
          <p>Confira no Spotify se as <strong>MAIS ANTIGAS estão NO TOPO</strong> (a primeira adicionada em cima, a última embaixo) e cole de novo se precisar.</p>
          ${f ? `<p>${f === 1 ? "1 link não está" : `${f} links não estão`} na playlist: se quiser, o site busca ${f === 1 ? "essa música" : "essas músicas"} e ${f === 1 ? "a adiciona" : "as adiciona"}.</p>` : ""}`});
      if (f && again){ md.close(); askFetchFresh({ids: mt.fresh, plan: list}); }
      return;
    }
    const rows = []; let n = 0;
    for (const t of mt.missing) rows.push(rowOf(t, ++n, null, cache));
    for (const {id, t} of mt.matched) rows.push(rowOf(t, ++n, id, cache));
    const ok = await confirmModal({title: "Reordenar a playlist?", ok: "Reordenar",
      html: `<p><strong>${faixas(mt.matched.length)}</strong> de ${nf(NN)} batem com os links e vão ficar na ordem em que você colou: a primeira do que você colou vira a <strong>#${mt.missing.length + 1}</strong> e a última, a <strong>#${NN}</strong>. Nenhuma busca no Spotify é feita.</p>
        ${mt.missing.length ? `<p><strong>${faixas(mt.missing.length)}</strong> da playlist não estavam nos links: ficam no começo (#1 a #${mt.missing.length}), na ordem atual.</p>` : ""}
        ${mt.fresh.length ? `<p><strong>${mt.fresh.length} link${mt.fresh.length > 1 ? "s" : ""}</strong> não ${mt.fresh.length > 1 ? "estão" : "está"} na playlist. Depois de reordenar eu pergunto se você quer buscar ${mt.fresh.length > 1 ? "essas músicas" : "essa música"} e adicionar.</p>` : ""}
        <p class="muted">Para guardar a lista atual antes, exporte primeiro.</p>`,
      extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}});
    if (!ok) return;
    if (mt.fresh.length){ ssSet("fresh", JSON.stringify({ids: mt.fresh, plan: list})); }
    commitRows(rows, `Playlist reordenada · ${faixas(mt.matched.length)} conferidas com os links`);
  });
}
async function askFetchFresh({ids, plan}){
  const n = ids.length;
  const ok = await confirmModal({title: `${n === 1 ? "Sobrou 1 link" : `Sobraram ${n} links`} fora da playlist`, ok: "Buscar e adicionar", cancel: "Agora não",
    html: `<p>${n === 1 ? "Esse link não está" : "Esses links não estão"} na playlist. Quer que o site ${n === 1 ? "busque essa música" : "busque essas músicas"} no Spotify e ${n === 1 ? "a adicione" : "as adicione"}, na posição certa pela ordem dos links que você colou?</p><p class="muted">Gasta 1 busca no Spotify por música nova.</p>`});
  if (!ok) return;
  ssSet("plan", JSON.stringify(plan));
  openImport(linksText(ids));
}
function askVerifyOrder(){
  confirmModal({title: "Verifique se você salvou suas músicas na ordem certa", ok: "Verificar", cancel: "Agora não",
    html: `<p>A playlist precisa estar na <strong>ordem em que as músicas foram adicionadas</strong>: a primeira adicionada é a <strong>#1</strong> e a última é a <strong>#${NN}</strong>.</p><p>Quer conferir agora?</p>`})
    .then(ok => { if (ok) openTable({verify: true}); });
}

async function askReverse(){
  const first = BY_PLAYLIST[0], last = BY_PLAYLIST[NN - 1];
  const ok = await confirmModal({title: "Inverter a ordem da playlist?", ok: "Inverter ordem",
    html: `<p>A ordem de entrada das <strong>${faixas(NN)}</strong> vai ser invertida: <strong>${esc(last.title)}</strong> (hoje a #${NN}) passa a ser a <strong>#1</strong> e <strong>${esc(first.title)}</strong> (hoje a #1) passa a ser a <strong>#${NN}</strong>.</p>
      <p>Painel e insights são recalculados com a nova ordem (o que depende de "quem entrou primeiro" muda).</p>
      <p class="muted">Para voltar ao que era antes, é só inverter de novo. Para guardar a lista atual, exporte primeiro.</p>`,
    extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}});
  if (!ok) return;
  commitRows(currentRows().map(r => [NN + 1 - r[0], ...r.slice(1)]), `Ordem invertida · ${faixas(NN)}`);
}

/* ---------- song table with removal ---------- */
function openTable({verify = false, query: q0 = ""} = {}){
  const marked = new Set(); let sortK = "n", sortDir = 1, query = q0, onlyFav = false;
  const body = document.createElement("div"); body.className = "tbwrap";
  body.innerHTML = `${verify ? `<div class="ordnote">Confira a coluna <strong>#</strong>: a playlist deve ir da <strong>primeira música adicionada (#1)</strong> até a <strong>última (#${NN})</strong>. Se estiver fora de ordem, clique em <strong>CONSERTAR ORDEM DA PLAYLIST</strong>.</div>` : ""}<div class="tbtools"><input type="search" id="tb-q" placeholder="Buscar por música, artista ou álbum…" aria-label="Buscar"><button class="gbtn" type="button" id="tb-fav-only" aria-pressed="false">♡ Só favoritas</button><button class="gbtn" type="button" id="tb-markall">Marcar resultados</button><button class="gbtn" type="button" id="tb-clear" disabled>Desmarcar tudo</button>${STORE ? `<button class="gbtn" type="button" id="tb-reverse" title="A #1 vira a última e a última vira a #1">Inverter ordem</button><button class="pbtn" type="button" id="tb-fix" title="Cole os links da playlist do Spotify e a ordem é refeita, sem buscar nada">CONSERTAR ORDEM DA PLAYLIST</button>` : ""}<button class="gbtn" type="button" id="tb-expand">Mostrar todos os dados</button><span class="tbcount" id="tb-count"></span></div>
    <div class="tbscroll"><table class="tb compact"><thead><tr><th class="fv"></th><th class="ck"></th>${songHead()}</tr></thead><tbody></tbody></table></div>`;
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<span class="hintf" id="tb-hint">Marque as faixas que quer remover. Nada é apagado até você salvar.</span><span class="sp"></span><button class="gbtn" type="button" id="tb-cancel">Fechar</button><button class="pbtn danger" type="button" id="tb-save" disabled>Remover faixas</button>`;
  const md = openModal({title: "Músicas da playlist", sub: `${faixas(NN)} · ${IS.art.length} artistas · ${IS.alb.length} álbuns`, body, foot, size: "lg"});
  const q = s => md.m.querySelector(s), tbody = q("tbody");
  const rowsHtml = list => list.map(t => {
    const fav = isFavTrack(t); const tgs = trackTagsOf(t);
    return `<tr data-n="${t.n}" class="${marked.has(t.n) ? "mk" : ""}"><td class="fv"><button type="button" class="hrt-btn fv-hrt${fav ? " on" : ""}" aria-pressed="${fav}" aria-label="Favoritar ${esc(t.title)}" data-n="${t.n}">${fav ? "♥" : "♡"}</button><button type="button" class="tag-btn" aria-label="Etiquetas de ${esc(t.title)}" data-n="${t.n}">${ICON.tag}${tgs.length ? `<span class="tag-ct">${tgs.length}</span>` : ""}</button></td><td class="ck"><button type="button" class="rm" aria-pressed="${marked.has(t.n)}" aria-label="${marked.has(t.n) ? "Manter" : "Remover"} ${esc(t.title)}">${ICON.x}</button></td>${songCells(t)}</tr>`;
  }).join("");
  let visible = [];
  function draw(){
    const qq = query.trim().toLowerCase();
    visible = BY_PLAYLIST.filter(t => (!qq || (t.title + " " + t.artist + " " + t.album + " " + t.genre).toLowerCase().includes(qq)) && (!onlyFav || isFavT(t)));
    visible.sort(cmpSong(sortK, sortDir));
    tbody.innerHTML = visible.length ? rowsHtml(visible) : `<tr><td colspan="${SONG_COLS.length + 1}" class="none">Nenhuma faixa encontrada.</td></tr>`;
    md.m.querySelectorAll("th[data-k]").forEach(th => th.setAttribute("aria-sort", th.dataset.k === sortK ? (sortDir > 0 ? "ascending" : "descending") : "none"));
    counts();
  }
  function counts(){
    q("#tb-count").textContent = query ? `${visible.length} de ${NN}` : `${NN} faixas`;
    const k = marked.size, save = q("#tb-save");
    save.disabled = !k || k >= NN; save.textContent = k ? `Remover ${faixas(k)}…` : "Remover faixas";
    q("#tb-clear").disabled = !k;
    q("#tb-hint").innerHTML = k >= NN ? `<span class="warn">A playlist não pode ficar vazia.</span>` : k ? `<strong>${faixas(k)}</strong> marcada${k > 1 ? "s" : ""} para remover.` : "Marque as faixas que quer remover. Nada é apagado até você salvar.";
  }
  tbody.addEventListener("click", e => {
    if (e.target.closest(".fv-hrt")){ const n = +e.target.closest(".fv-hrt").dataset.n; const t = BY_PLAYLIST.find(x => x.n === n); if (t){ const added = toggleTrackFav(t); draw(); if (added && window.openTagPopover) window.openTagPopover(t, e, () => draw()); else if (!added && window.maybySuggestRemoveCategories) window.maybySuggestRemoveCategories({ label: t.title, getTags: () => trackTagsOf(t), removeAllTags: () => [...trackTagsOf(t)].forEach(tag => removeTagFromTrack(t, tag)), onDone: () => draw() }); } return; }
    if (e.target.closest(".tag-btn")){ const n = +e.target.closest(".tag-btn").dataset.n; const t = BY_PLAYLIST.find(x => x.n === n); if (t && window.openTagPopover) window.openTagPopover(t, e, () => draw()); return; }
    const b = e.target.closest(".rm"); if (!b) return;
    const tr = b.closest("tr"), n = +tr.dataset.n;
    marked.has(n) ? marked.delete(n) : marked.add(n);
    tr.classList.toggle("mk", marked.has(n)); b.setAttribute("aria-pressed", marked.has(n)); counts();
  });
  md.m.querySelectorAll("th[data-k]").forEach(th => { const go = () => { if (sortK === th.dataset.k) sortDir *= -1; else { sortK = th.dataset.k; sortDir = 1; } draw(); };
    th.addEventListener("click", go); th.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); go(); } }); });
  q("#tb-q").value = q0;
  let tmr; q("#tb-q").addEventListener("input", e => { clearTimeout(tmr); tmr = setTimeout(() => { query = e.target.value; draw(); }, 120); });
  q("#tb-fav-only").addEventListener("click", () => { onlyFav = !onlyFav; q("#tb-fav-only").setAttribute("aria-pressed", onlyFav); q("#tb-fav-only").textContent = onlyFav ? "♥ Só favoritas" : "♡ Só favoritas"; draw(); });
  q("#tb-markall").addEventListener("click", () => { visible.forEach(t => marked.add(t.n)); draw(); });
  q("#tb-clear").addEventListener("click", () => { marked.clear(); draw(); });
  q("#tb-expand").addEventListener("click", () => {
    const compact = q(".tb").classList.toggle("compact");
    q("#tb-expand").textContent = compact ? "Mostrar todos os dados" : "Ocultar colunas extras";
  });
  q("#tb-cancel").addEventListener("click", md.close);
  if (STORE) q("#tb-fix").addEventListener("click", openFixOrder);
  if (STORE) q("#tb-reverse").addEventListener("click", askReverse);
  q("#tb-save").addEventListener("click", async () => {
    const k = marked.size; if (!k || k >= NN) return;
    const gone = BY_PLAYLIST.filter(t => marked.has(t.n));
    const arts = [...groupBy(gone, "artist")].map(([a, rs]) => [a, rs.length]).sort((x, y) => y[1] - x[1]);
    const pending = confirmModal({title: `Remover ${faixas(k)}?`, danger: true, ok: "Remover",
      html: `<p>${k <= 3 ? gone.map(t => `<strong>${esc(t.title)}</strong> (${esc(t.artist)})`).join(", ") : `Faixas de ${listPt(arts.slice(0, 3).map(([a, n]) => `${esc(a)} (${n})`))}${arts.length > 3 ? ` e mais ${arts.length - 3} artistas` : ""}`} sairão da playlist.</p>
        ${k > 3 ? `<p><button type="button" class="lnk" id="rm-see-all" style="padding:0">Ver todas as ${faixas(k)} que serão apagadas</button></p>` : ""}
        <p>A playlist fica com <strong>${faixas(NN - k)}</strong>, renumeradas de 1 a ${NN - k} mantendo a ordem de entrada. Painel e insights serão recalculados.</p><p class="muted">Para guardar a lista antes, exporte primeiro.</p>`,
      extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}});
    const seeAll = document.querySelector("#rm-see-all");
    if (seeAll) seeAll.addEventListener("click", () => openModal({
      title: `${faixas(k)} serão apagadas`,
      body: songTable(gone),
      size: "lg"
    }));
    const ok = await pending;
    if (!ok) return;
    commitRows(currentRows().filter(r => !marked.has(r[0])), `${faixas(k)} removida${k > 1 ? "s" : ""} · playlist com ${faixas(NN - k)}`, true);
  });
  draw();
}

/* ---------- export ---------- */
function download(name, blob){
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
// nome dos arquivos baixados: 358-msc_DD-MM-AA (quantidade de músicas + data de hoje com ano de 2 dígitos)
const exportName = () => { const d = new Date(); return `${NN}-msc_${pad2(d.getDate())}-${pad2(d.getMonth() + 1)}-${pad2(d.getFullYear() % 100)}`; };
function exportTxt(){
  const txt = currentRows(true).map(r => [r[0], r[1], r[2], r[3], durTxt(r[4]), r[5], ...(r[6] ? [JSON.stringify(r[6])] : [])].map(v => String(v ?? "").replace(/[\t\r\n]+/g, " ")).join("\t")).join("\n") + "\n";
  download(`${exportName()}.txt`, new Blob([txt], {type: "text/plain;charset=utf-8"}));
  toast(`Lista exportada em texto · ${faixas(NN)}`);
}
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++){ let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files, type = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"){
  const enc = new TextEncoder(), parts = [], central = []; let off = 0;
  for (const f of files){
    const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, 0, true); h.setUint16(12, 0x21, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, 0, true); c.setUint16(14, 0x21, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true);
    c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), name);
    off += 30 + name.length + data.length;
  }
  const csize = central.reduce((s, p) => s + p.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], {type});
}
function exportXlsx(){
  const x = s => String(s ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const col = i => String.fromCharCode(65 + i);
  const head = ["numero", "musica", "banda_artista", "album", "duração", "data_lançamento", "gêneros", "explícita", "tipo_lançamento", "link_spotify", "favorita", "etiquetas"];
  const rows = currentRows(true);
  const trackByN = new Map(BY_PLAYLIST.map(t => [t.n, t]));
  const extra = r => {
    const m = r[6] || {}, gs = shownGenres((r[2] || "").trim() || NI);
    const t = trackByN.get(r[0]);
    const fav = t ? (isFavT(t) ? "Sim" : "Não") : "";
    const tgs = t ? trackTagsOf(t).join(", ") : "";
    return [gs ? gs.join(", ") : "", m.x === undefined ? "" : m.x ? "Sim" : "Não", TYPE_PT[m.ty] || "", m.id ? `https://open.spotify.com/track/${m.id}` : "", fav, tgs];
  };
  const cell = (v, r, i, s) => typeof v === "number" ? `<c r="${col(i)}${r}"${s ? ` s="${s}"` : ""}><v>${v}</v></c>` : `<c r="${col(i)}${r}" t="inlineStr"${s ? ` s="${s}"` : ""}><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<cols><col min="1" max="1" width="9" customWidth="1"/><col min="2" max="2" width="48" customWidth="1"/><col min="3" max="3" width="26" customWidth="1"/><col min="4" max="4" width="38" customWidth="1"/><col min="5" max="5" width="10" customWidth="1"/><col min="6" max="6" width="16" customWidth="1"/><col min="11" max="11" width="12" customWidth="1"/><col min="12" max="12" width="30" customWidth="1"/></cols>
<sheetData><row r="1">${head.map((h, i) => cell(h, 1, i, 1)).join("")}</row>${rows.map((r, k) => `<row r="${k + 2}">${[r[0], r[1], r[2], r[3], durTxt(r[4]), r[5], ...extra(r)].map((v, i) => cell(v, k + 2, i)).join("")}</row>`).join("")}</sheetData>
<autoFilter ref="A1:${col(head.length - 1)}${rows.length + 1}"/></worksheet>`;
  const files = [
    {name: "[Content_Types].xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`},
    {name: "_rels/.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
    {name: "xl/workbook.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Músicas" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'Músicas'!$A$1:$F$${rows.length + 1}</definedName></definedNames></workbook>`},
    {name: "xl/_rels/workbook.xml.rels", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
    {name: "xl/styles.xml", data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF064E3B"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`},
    {name: "xl/worksheets/sheet1.xml", data: sheet}
  ];
  download(`${exportName()}.xlsx`, zipStore(files));
  toast(`Planilha exportada · ${faixas(NN)}`);
}
function openExport(){
  const body = `<div class="xopts">
    <button type="button" class="xopt" data-f="xlsx"><span class="xi">XLSX</span><b>Planilha do Excel</b><em>Abre no Excel, Google Sheets ou LibreOffice. Uma linha por faixa, com cabeçalho e filtro.</em></button>
    <button type="button" class="xopt" data-f="txt"><span class="xi">TXT</span><b>Texto para importar</b><em>Mesmo formato que o painel aceita (colunas separadas por TAB). Ideal para guardar ou mandar para uma nova análise.</em></button></div>
    <p class="muted" style="margin-top:14px">A exportação usa a lista atual: ${faixas(NN)}, já com as músicas adicionadas ou removidas.</p>`;
  const md = openModal({title: "Exportar lista de músicas", body, size: "sm"});
  md.m.querySelectorAll(".xopt").forEach(b => b.addEventListener("click", () => { b.dataset.f === "xlsx" ? exportXlsx() : exportTxt(); md.close(); }));
}

/* ---------- duplicadas e covers: títulos parecidos (sem versão/remaster) agrupados por artista principal ---------- */
/* o usuário pode marcar um caso como "não é cover" / "não é repetida": fica salvo no navegador (ids "c|título" e
   "d|título|artista") e o caso sai das listas, da contagem do botão e da análise de covers; dá pra desfazer em "Ignoradas" */
function similarTitles(){
  const g = new Map();
  for (const t of BY_PLAYLIST){
    const key = normC(cleanTitle(t.title)); if (key.length < 2 || t.artist === NI) continue;
    if (!g.has(key)) g.set(key, []);
    g.get(key).push(t);
  }
  const dups = [], covers = [], ignored = [];
  const independent = new Map();
  const put = (item) => (DUPIGN.has(item.id) || CONF.has(item.id) ? ignored : item.kind === "d" ? dups : covers).push(item);
  for (const [key, rs] of g){
    if (rs.length < 2) continue;
    const mains = new Map();
    for (const t of rs){ const m = splitArtists(t.artist)[0]; if (!mains.has(m)) mains.set(m, []); mains.get(m).push(t); }
    for (const [m, list] of mains) if (list.length > 1) put({kind: "d", id: `d|${key}|${m}`, title: cleanTitle(list[0].title), rs: list});
    if (mains.size > 1){
      const gid = `c|${key}`;
      const ind = rs.filter(t => COVER_IND.has(ownKey(t.title, t.artist)));
      if (ind.length) independent.set(gid, {title: cleanTitle(rs[0].title), rs: ind});
      const rsFiltrado = rs.filter(t => !COVER_IND.has(ownKey(t.title, t.artist)));
      if (new Set(rsFiltrado.map(t => splitArtists(t.artist)[0])).size < 2) continue;
      const titles = rsFiltrado.map(t => t.title.trim().toLowerCase());
      const allSame = titles.every(t => t === titles[0]);
      const hasDash = rsFiltrado.some(t => t.title.includes("-"));
      const fuzzy = !allSame && !hasDash;
      put({kind: "c", id: gid, title: cleanTitle(rsFiltrado[0].title), rs: rsFiltrado, fuzzy});
    }
  }
  const by = (a, b) => b.rs.length - a.rs.length || coll.compare(a.title, b.title);
  return {dups: dups.sort(by), covers: covers.sort(by), ignored: ignored.sort(by), independent};
}
/* juntar nomes de artista que são a mesma banda: pergunta qual nome fica e aplica (só na visualização; o salvo não muda) */
function pickBandName(names, title, lead){
  return new Promise(res => {
    let done = false;
    const pb = document.createElement("div"), foot = document.createElement("div"); foot.className = "mfrow";
    pb.innerHTML = `<div class="confirm"><p>${lead}</p>
      <div class="du-rows">${names.map((n, i) => `<label class="chk"><input type="radio" name="band" value="${esc(n.name)}"${i === 0 ? " checked" : ""}><span>${esc(n.name)} <em>${faixas(n.count)}</em></span></label>`).join("")}</div>
      <p class="muted">Em todo o painel os outros nomes passam a contar como esse. O que está salvo na playlist e nos arquivos baixados não muda. Dá para desfazer na Saúde, em "Grafias parecidas do mesmo artista".</p></div>`;
    foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Cancelar</button><button class="pbtn" type="button" data-o autofocus>Juntar</button>`;
    const pm = openModal({title, body: pb, foot, size: "sm", onClose: () => { if (!done) res(null); }});
    foot.querySelector("[data-c]").onclick = pm.close;
    foot.querySelector("[data-o]").onclick = () => { done = true; res(pb.querySelector("input:checked").value); pm.close(); };
  });
}
/* o que a pessoa classificou como "Duplicada" (nomes de artista juntados a partir de um cover): id do grupo → {title, names, canon} */
const DUPMARK_KEY = "catalogo-musical:dups-joined";
const DUPMARK = (() => { try { return JSON.parse(localStorage.getItem(DUPMARK_KEY) || "null") || {}; } catch (e) { return {}; } })();
const saveDupMark = () => { try { localStorage.setItem(DUPMARK_KEY, JSON.stringify(DUPMARK)); } catch (e) {} };
function undoDupMark(id){
  const r = DUPMARK[id]; if (!r) return;
  for (const n of r.names) if (n !== r.canon.toLowerCase()) delete ALIAS[n];
  delete DUPMARK[id]; saveDupMark(); saveAlias(); setFlash("Nomes separados de novo: voltou para a lista."); ssSet("health", "1"); safeReload('undo-dupmark');
}
function applyAlias(canon, names){
  for (const n of names) if (n.name.toLowerCase() !== canon.toLowerCase()) ALIAS[n.name.toLowerCase()] = canon;
  saveAlias(); setFlash(`Nomes juntados: agora tudo conta como ${canon}.`); ssSet("health", "1"); safeReload('apply-alias');
}
function undoAlias(key){ delete ALIAS[key]; saveAlias(); setFlash("Nome separado de novo."); ssSet("health", "1"); safeReload('undo-alias'); }
/* escolher quais faixas de um grupo apagar (sempre fica pelo menos uma); pede confirmação antes, como qualquer remoção */
function openDeleteList(item, intro, preChecked, onDone){
  const isChk = (t, i) => preChecked ? preChecked.has(t.n) : i > 0;
  const body = document.createElement("div"), foot = document.createElement("div"); foot.className = "mfrow";
  body.innerHTML = `<div class="confirm"><p>${intro}</p><div class="du-rows">${item.rs.map((t, i) => `<label class="chk"><input type="checkbox" data-n="${t.n}"${isChk(t, i) ? " checked" : ""}><span><b>#${t.n}</b> ${esc(t.title)} · ${esc(t.artist)} · (${esc(t.albumRaw === NI ? "—" : t.albumRaw)}) · ${t.sec ? durTxt(t.sec) : "—"}</span></label>`).join("")}</div><p class="muted">Fica pelo menos uma faixa. Nada é apagado até você confirmar.</p></div>`;
  foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Cancelar</button><button class="pbtn danger" type="button" data-ok>Apagar</button>`;
  const md = openModal({title: "Quais faixas apagar?", body, foot, size: "sm"});
  const ok = foot.querySelector("[data-ok]"), boxes = [...body.querySelectorAll("input")];
  const picked = () => boxes.filter(b => b.checked).map(b => +b.dataset.n);
  const sync = () => { const k = picked().length; ok.disabled = !k || k >= boxes.length; ok.textContent = k ? `Apagar ${faixas(k)}…` : "Apagar"; };
  body.addEventListener("change", sync); sync();
  foot.querySelector("[data-c]").onclick = md.close;
  ok.onclick = async () => {
    const del = new Set(picked()), gone = item.rs.filter(t => del.has(t.n));
    const go = await confirmModal({title: `Apagar ${faixas(gone.length)}?`, danger: true, ok: "Apagar",
      html: `<p>Vão sair da playlist: ${gone.map(t => `<strong>${esc(t.title)}</strong> (#${t.n}, ${esc(t.artist)})`).join(", ")}.</p><p>A playlist fica com <strong>${faixas(NN - gone.length)}</strong>, renumeradas mantendo a ordem. Painel e insights serão recalculados.</p><p class="muted">Para guardar a lista antes, exporte primeiro.</p>`,
      extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}});
    if (!go) return;
    ssSet("dups", "1");
    commitRows(currentRows().filter(r => !del.has(r[0])), `${faixas(gone.length)} removida${gone.length > 1 ? "s" : ""} · playlist com ${faixas(NN - gone.length)}`, true);
    md.close(); if (onDone) onDone();
  };
}
function openDups(opt = {}){
  let sim = similarTitles();
  let tab = sim.dups.length || sim.covers.length ? "dups" : "ignored";   // nada para tratar: abre direto em Tratados
  const body = document.createElement("div");
  let kind = "songs", ai = analyzeAlbums(RAW), atab = ai.doubts.length || ai.groups.some(g => !g.confirmed) ? "doubt" : "done", albChanged = false;
  const seg = `<div class="seg" role="group" aria-label="O que comparar" data-g="kind"><button type="button" data-k="songs">Músicas</button><button type="button" data-k="albums"></button></div>
    <div class="seg" role="group" aria-label="Situação" data-g="state"><button type="button" data-s="pend"></button><button type="button" data-s="done"></button></div>
    <div class="seg" role="group" aria-label="Tipo" data-g="tab"><button type="button" data-t="dups"></button><button type="button" data-t="covers"></button><button type="button" data-t="ignored"></button></div>`;
  const md = openModal({title: "Duplicadas e covers", sub: "Títulos iguais ou parecidos (ignorando remaster, live, remix…) e álbuns que são o mesmo", body, headerExtra: seg, size: "lg",
    onClose: () => { if (albChanged){ setFlash("Álbuns atualizados: a junção das edições já vale no painel."); ssSet("health", "1"); safeReload('album-update'); } else if (opt.back) opt.back(); }});
  md.m.style.width = "min(1480px,100%)";
  const sg = n => md.m.querySelector('.seg[data-g="' + n + '"]');
  let lastPend = tab === "ignored" ? "dups" : tab;   // última aba de "Para tratar" (pra voltar a ela)
  const albRow = (x, btns) => `<div class="alb-row"><div class="alb-main">${x}</div><div class="alb-btns">${btns}</div></div>`;
  const chips = vs => vs.map(v => `<span class="alb-chip">${esc(v.name)} <em>${faixas(v.count)}</em></span>`).join("");
  const drawAlbums = () => {
    const autoG = ai.groups.filter(g => !g.confirmed), nDoneA = ai.groups.length - autoG.length + ai.rejected.length;
    sg("state").hidden = false; sg("tab").hidden = true;
    sg("state").querySelectorAll("button").forEach(x => { const done = x.dataset.s === "done"; x.textContent = done ? `Tratados (${nDoneA})` : `Para tratar (${ai.doubts.length + autoG.length})`; x.setAttribute("aria-pressed", done === (atab === "done")); });
    const pair = e => `<strong>${esc(e.a)}</strong> <em>${faixas(e.ca)}</em> <span class="alb-x">×</span> <strong>${esc(e.b)}</strong> <em>${faixas(e.cb)}</em> <span class="alb-art">${esc(e.artName || "")}</span>`;
    if (atab !== "done"){
      const chipsA = vs => vs.map(v => `<span class="alb-chip">${esc(v.name)} <em>${faixas(v.count)}</em></span>`).join("");
      body.innerHTML = (ai.doubts.length + autoG.length ? ai.doubts.map(e => albRow(`<div>${pair(e)}</div>`, `<button class="gbtn dup-act" type="button" data-a="alb-yes" data-id="${esc(e.id)}">Mesmo álbum</button><button class="gbtn dup-act" type="button" data-a="alb-no" data-id="${esc(e.id)}">Álbuns diferentes</button>`)).join("")
          + autoG.map(g => albRow(`<div class="alb-art">${esc(g.artName || "")}</div><div class="alb-vars">${chipsA(g.variants)}</div>`, `<button class="gbtn dup-act" type="button" data-a="alb-confirm" data-id="${esc(g.ids.join("§"))}">Mesmo álbum</button><button class="gbtn dup-act" type="button" data-a="alb-split" data-id="${esc(g.ids.join("§"))}">Álbuns diferentes</button>`)).join("")
          : `<p class="muted">Nada para tratar: o site não encontrou álbuns parecidos.</p>`);
      return;
    }
    // "Tratados": uma coluna por classificação, lado a lado; só nome do álbum e quantas faixas
    const rows = vs => `<table><tbody>${vs.map(v => `<tr><td>${esc(v.name)}</td><td class="muted">${faixas(v.count)}</td></tr>`).join("")}</tbody></table>`;
    const grp = (title, art, vs, btn) => `<div class="trt-g"><div class="trt-h"><span>${esc(title)}${art ? ` <em>${esc(art)}</em>` : ""}</span><span class="trt-b">${btn}</span></div>${rows(vs)}</div>`;
    const undo = id => `<button class="gbtn dup-act" type="button" data-a="alb-undo" data-id="${esc(id)}">Desfazer</button>`;
    const cols = [
      ["Álbuns diferentes", ai.rejected.map(e => grp(e.artName || "Artista", "", [{name: e.a, count: e.ca}, {name: e.b, count: e.cb}], undo(e.id)))],
      ["Mesmo álbum", ai.groups.filter(g => g.confirmed).map(g => grp(g.canon, g.artName, g.variants, undo(g.ids.join("§"))))]
    ];
    body.innerHTML = `<div class="trt">${cols.map(([t, gs]) => `<section class="trt-c"><h4>${t} <em>${gs.length}</em></h4>${gs.length ? gs.join("") : `<p class="muted">Nada aqui.</p>`}</section>`).join("")}</div>`;
  };
  // "Tratados": uma coluna por classificação, lado a lado; cada grupo mostra só música e banda
  const drawTreated = () => {
    const tbl = rs => `<table><tbody>${rs.map(t => `<tr><td>${esc(t.title)}</td><td class="muted">${esc(t.artist)}</td></tr>`).join("")}</tbody></table>`;
    const grp = (x, sub) => `<div class="trt-g"><div class="trt-h"><span>${esc(x.title)} <em>${faixas(x.rs.length)}</em>${sub ? `<small>${sub}</small>` : ""}</span><span class="trt-b">${VERS[x.id] ? `<button class="gbtn dup-act" type="button" data-id="${esc(x.id)}" data-a="delv">Apagar…</button>` : ""}<button class="gbtn dup-act" type="button" data-id="${esc(x.id)}" data-a="undo">Desfazer</button></span></div>${tbl(x.rs)}</div>`;
    // Duplicadas: grupos que a pessoa disse serem a mesma banda (os nomes foram juntados); acha as faixas pelo título e pelo nome que ficou
    const dupCol = Object.keys(DUPMARK).map(id => { const r = DUPMARK[id], rs = BY_PLAYLIST.filter(t => "c|" + normC(cleanTitle(t.title)) === id && splitArtists(t.artist)[0] === r.canon.toLowerCase()); return rs.length ? {id, title: r.title, rs} : null; }).filter(Boolean);
    const cols = [
      ["Outra música", sim.ignored.filter(x => !CONF.has(x.id) && !VERS[x.id]).map(x => grp(x))],
      ["Cover", sim.ignored.filter(x => CONF.has(x.id)).map(x => grp(x))],
      ["Outra versão", sim.ignored.filter(x => !CONF.has(x.id) && VERS[x.id]).map(x => grp(x, versDesc(VERS[x.id])))],
      ["Duplicadas", dupCol.map(x => grp(x, "nomes juntados").replace('data-a="undo"', 'data-a="dup-undo"'))]
    ];
    body.innerHTML = `<div class="trt">${cols.map(([t, gs]) => `<section class="trt-c"><h4>${t} <em>${gs.length}</em></h4>${gs.length ? gs.join("") : `<p class="muted">Nada aqui.</p>`}</section>`).join("")}</div>`;
  };
  // ── Design C: estado em memória por grupo ──
  const GRP_STATE = {};
  const grpSt = id => { if (!GRP_STATE[id]) GRP_STATE[id] = {roles: null, expanded: false}; return GRP_STATE[id]; };
  const bigDurDiffC = x => { const s = x.rs.map(r => r.sec).filter(Boolean); if (s.length < 2) return false; const mn = Math.min(...s), mx = Math.max(...s); return mx - mn > 60 || (mn > 0 && (mx - mn) / mn > 0.35); };
  const computeDupSuggestion = x => {
    if (x.kind === "c") {
      if (bigDurDiffC(x) || x.fuzzy) {
        const roles = {}; x.rs.forEach(t => roles[t.n] = "different");
        return {type: "dif", roles, conf: "l", msg: "Durações muito diferentes — provável coincidência"};
      }
      const sorted = [...x.rs].sort((a, b) => { const ay = a.year === NI ? 9999 : +a.year, by = b.year === NI ? 9999 : +b.year; return ay - by || a.n - b.n; });
      const roles = {}; sorted.forEach((t, i) => roles[t.n] = i === 0 ? "original" : "cover");
      const o = sorted[0];
      return {type: "cov", roles, conf: "l", msg: `${o.artist} (${o.year !== NI ? o.year : "?"}) — sugerida como original`};
    }
    if (bigDurDiffC(x)) {
      const roles = {}; x.rs.forEach(t => roles[t.n] = "different");
      return {type: "dif", roles, conf: "x", msg: "Durações muito diferentes — confirme se são a mesma música"};
    }
    const tmp = {}; let hasVer = false;
    x.rs.forEach(t => {
      const titleHasSuffix = cleanTitle(t.title) !== t.title || /\s+-\s+/.test(t.title);
      const keywordVer = /\b(live|ao\s+vivo|concerto?|showlivre|remix|acoustic|acústico|instrumental)\b/.test(t.title.toLowerCase());
      // R1: parêntese não-numérico e não-feat indica versão alternativa
      const parenVer = /\([^0-9)][^)]*\)/i.test(t.title) && !/\(feat\./i.test(t.title) && !/\(ft\./i.test(t.title) && !/\(with\s/i.test(t.title);
      if (titleHasSuffix || keywordVer || parenVer) { tmp[t.n] = "version"; hasVer = true; }
    });
    const left = x.rs.filter(t => !tmp[t.n]);
    // R3: entre os tracks limpos, prefere o mais antigo como original
    left.sort((a, b) => { const ay = a.year === NI ? 9999 : +a.year, by = b.year === NI ? 9999 : +b.year; return ay - by || a.n - b.n; });
    if (left.length > 0) {
      left.forEach((t, i) => tmp[t.n] = i === 0 ? (hasVer ? "original" : "keep") : "remove");
    } else if (hasVer) {
      // R2: todos têm marcador de versão — o mais antigo vira original
      const byYear = [...x.rs].sort((a, b) => { const ay = a.year === NI ? 9999 : +a.year, by = b.year === NI ? 9999 : +b.year; return ay - by || a.n - b.n; });
      byYear.forEach((t, i) => tmp[t.n] = i === 0 ? "original" : "version");
    }
    const nR = Object.values(tmp).filter(r => r === "remove").length;
    const oT = x.rs.find(t => tmp[t.n] === "original");
    const msg = oT ? `${oT.artist} (${oT.year !== NI ? oT.year : "?"}) — sugerida como original` : `Manter ${x.rs.length - nR}, remover ${nR}`;
    return {type: hasVer ? "ver" : "rep", roles: tmp, conf: "h", msg};
  };
  const computeDupBadges = roles => {
    const v = Object.values(roles);
    const hasRem = v.includes("remove"), hasVer = v.includes("version"), hasCov = v.includes("cover"), hasDif = v.includes("different");
    const bs = [];
    if (hasRem && hasVer) { bs.push({cls: "dcb-rep", l: "repetida"}); bs.push({cls: "dcb-ver", l: "outra versão"}); }
    else if (hasVer) bs.push({cls: "dcb-ver", l: "outra versão"});
    else if (hasRem) bs.push({cls: "dcb-rep", l: "repetida"});
    if (hasCov) bs.push({cls: "dcb-cov", l: "cover"});
    if (hasDif && !hasCov) bs.push({cls: "dcb-dif", l: "coincidência"});
    if (!bs.length) bs.push({cls: "dcb-rep", l: "repetida"});
    return bs;
  };
  const renderDupCard = x => {
    const st = grpSt(x.id), sug = computeDupSuggestion(x), roles = st.roles || sug.roles;
    const tr = s => s.length > 36 ? s.slice(0, 35) + "…" : s;
    const dur = t => t.sec ? durTxt(t.sec) : "—";
    const rCls = {original: "dcr-orig", keep: "dcr-keep", remove: "dcr-rem", version: "dcr-ver", cover: "dcr-cov", different: "dcr-dif"};
    const rBadgeCls = {original: "dcrb-orig", keep: "dcrb-keep", remove: "dcrb-rem", version: "dcrb-ver", cover: "dcrb-cov", different: "dcrb-dif"};
    const rLabel = {original: "★ Original", keep: "✓ Manter", remove: "✕ Remover", version: "♪ Versão", cover: "◎ Cover", different: "≠ Diferente"};
    const badges = computeDupBadges(roles);
    const bHtml = badges.map(b => `<span class="dcb ${b.cls}">${b.l}</span>`).join("");
    const hdr = `<div class="dup-c-head"><div class="dup-c-title">${esc(x.title)}<span class="dup-c-cnt">· ${faixas(x.rs.length)}</span>${bHtml}</div></div>`;
    const confCls = {h: "dcc-h", m: "dcc-m", l: "dcc-l", x: "dcc-x"}[sug.conf];
    const confLabel = {h: "Alta confiança", m: "Confiança média", l: "Baixa confiança — verifique", x: "Confiança mínima"}[sug.conf];
    const confBtnStyle = {
      h: "background:#2e9e58;border-color:#1e6e3c;color:#fff;",
      m: "background:hsl(var(--h),65%,65%);border-color:hsl(var(--h),65%,50%);color:hsl(var(--h),90%,8%);",
      l: "background:#f87171;border-color:rgba(248,113,113,.8);color:#3f0000;",
      x: "background:#555;border-color:#444;color:#ccc;"
    }[sug.conf];
    if (st.expanded) {
      const sameArt = new Set(x.rs.map(t => t.artist.toLowerCase().split(",")[0].trim())).size === 1;
      const makeRoleBtns = t => {
        const r = roles[t.n] || "keep";
        const on = role => r === role ? ` on-${role === "original" ? "orig" : role === "version" ? "ver" : role === "remove" ? "rem" : role === "different" ? "dif" : role}` : "";
        const covBtn = sameArt ? "" : `<button class="drb${on("cover")}" type="button" data-dc="role" data-id="${esc(x.id)}" data-n="${t.n}" data-role="cover">◎ Cover</button>`;
        return `<button class="drb${on("original")}" type="button" data-dc="role" data-id="${esc(x.id)}" data-n="${t.n}" data-role="original">★ Original</button><button class="drb${on("version")}" type="button" data-dc="role" data-id="${esc(x.id)}" data-n="${t.n}" data-role="version">♪ Versão</button><button class="drb${on("keep")}" type="button" data-dc="role" data-id="${esc(x.id)}" data-n="${t.n}" data-role="keep">✓ Manter</button><button class="drb${on("remove")}" type="button" data-dc="role" data-id="${esc(x.id)}" data-n="${t.n}" data-role="remove">✕ Remover</button>${covBtn}<button class="drb${on("different")}" type="button" data-dc="role" data-id="${esc(x.id)}" data-n="${t.n}" data-role="different">≠ Diferente</button>`;
      };
      const tbl = `<div class="ptab" style="margin:0;border-radius:0;border:0;border-top:1px solid var(--line)"><table>
        <thead><tr><th>#</th><th>Música</th><th>Artista</th><th>Ano</th><th>Dur.</th><th>Papel</th></tr></thead>
        <tbody>${x.rs.map(t => `<tr><td class="muted">${t.n}</td><td>${esc(tr(t.title))}</td><td class="muted">${esc(t.artist)}</td><td class="muted">${t.year !== NI ? t.year : "—"}</td><td class="muted">${dur(t)}</td><td><div style="display:flex;gap:3px;flex-wrap:wrap">${makeRoleBtns(t)}</div></td></tr>`).join("")}</tbody>
      </table></div>`;
      return `<div class="dup-c-card">${hdr}${tbl}<div class="dup-c-foot"><div style="flex:1"></div><button class="gbtn" type="button" style="padding:5px 10px;font-size:var(--fs-sm)" data-dc="col" data-id="${esc(x.id)}">↩ Voltar</button><button class="pbtn" type="button" style="padding:5px 14px;font-size:var(--fs-sm);${confBtnStyle}" data-dc="conf" data-id="${esc(x.id)}">✓ Confirmar</button></div></div>`;
    }
    const rows = x.rs.map(t => { const r = roles[t.n] || "keep"; return `<div class="dup-c-row ${rCls[r] || ""}"><div class="dcr-info"><div class="dcr-name">${esc(tr(t.title))}</div><div class="dcr-sub"><span class="muted">#${t.n}</span> · ${esc(t.artist)} · ${t.year !== NI ? t.year : "—"} · ${dur(t)}</div></div><span class="dcr-lbl ${rBadgeCls[r] || ""}">${rLabel[r] || r}</span></div>`; }).join("");
    return `<div class="dup-c-card">${hdr}<div class="dup-c-sug">${rows}</div><div class="dup-c-foot"><div class="dup-c-conf ${confCls}"><span class="dcc-dot"></span><span>${confLabel} — ${esc(sug.msg)}</span></div><div style="flex:1"></div><button class="gbtn" type="button" style="padding:5px 11px;font-size:var(--fs-sm)" data-dc="adj" data-id="${esc(x.id)}">✎ Ajustar faixa por faixa</button><button class="pbtn" type="button" style="padding:5px 14px;font-size:var(--fs-sm);${confBtnStyle}" data-dc="conf" data-id="${esc(x.id)}">✓ Confirmar sugestão</button></div></div>`;
  };
  const draw = () => {
    md.m.querySelectorAll('.seg[data-g="kind"] button').forEach(b => { if (b.dataset.k === "albums") b.textContent = `Álbuns (${ai.doubts.length + ai.groups.filter(g => !g.confirmed).length})`; b.setAttribute("aria-pressed", b.dataset.k === kind); });
    if (kind === "albums"){ body.closest(".mb")?.classList.remove("mb-dupcols"); body.style.cssText = ""; drawAlbums(); return; }
    const nDone = sim.ignored.length + Object.keys(DUPMARK).length;
    const _hasVerMark = x => x.rs.some(t => cleanTitle(t.title) !== t.title || /\s+-\s+/.test(t.title) || /\b(live|ao\s+vivo|concerto?|showlivre|remix|acoustic|acústico|instrumental)\b/.test(t.title.toLowerCase()) || (/\([^0-9)][^)]*\)/i.test(t.title) && !/\(feat\./i.test(t.title) && !/\(ft\./i.test(t.title) && !/\(with\s/i.test(t.title)));
    const _sortPri = x => { if (x.kind === "c") return (bigDurDiffC(x) || x.fuzzy) ? 4 : 3; if (bigDurDiffC(x)) return 2; return _hasVerMark(x) ? 1 : 0; };
    const pend = [...sim.dups, ...sim.covers].sort((a, b) => _sortPri(a) - _sortPri(b) || b.rs.length - a.rs.length || coll.compare(a.title, b.title));
    sg("state").hidden = false;
    sg("state").querySelectorAll("button").forEach(x => { const done = x.dataset.s === "done"; x.textContent = done ? `Tratados (${nDone})` : `Para tratar (${pend.length})`; x.setAttribute("aria-pressed", done === (tab === "ignored")); });
    sg("tab").hidden = true;   // em "Para tratar" duplicadas e covers vêm juntas: a pessoa é que diz qual é o problema
    if (tab === "ignored"){ body.closest(".mb")?.classList.remove("mb-dupcols"); body.style.cssText = ""; drawTreated(); return; }
    const list = pend;
    const B = (x, a, l, extra = "") => `<button class="gbtn dup-act" type="button" data-id="${esc(x.id)}" data-a="${a}"${extra}>${l}</button>`;
    const P = (x, a, l, extra = "") => `<button class="pbtn dup-act" type="button" data-id="${esc(x.id)}" data-a="${a}"${extra}>${l}</button>`;
    const bigDurDiff = x => { const s = x.rs.map(r => r.sec).filter(Boolean); if (s.length < 2) return false; const mn = Math.min(...s), mx = Math.max(...s); return mx - mn > 60 || (mn > 0 && (mx - mn) / mn > 0.35); };
    const detectBestAction = x => {
      if (x.kind === "c"){ if (bigDurDiff(x) || x.fuzzy) return {action: "ign", vd: null}; return {action: "conf", vd: null}; }
      const vd = detectVersionType(x);
      if (vd) return {action: "ver", vd};
      if (bigDurDiff(x)) return {action: "ign", vd: null};
      return {action: "rep", vd: null};
    };
    const btn = x => {
      const {action, vd} = detectBestAction(x);
      const pri = a => action === a;
      if (x.kind === "c") return `<span class="dup-btns">${(pri("conf") ? P : B)(x, "conf", "Cover")}${B(x, "band", "Duplicada")}${(pri("ign") ? P : B)(x, "ign", "Outra música")}</span>`;
      const vExtra = vd ? ` data-ver="${vd.type}"` : "";
      const vLabel = vd ? vd.label : "Outra versão";
      return `<span class="dup-btns">${(pri("rep") ? P : B)(x, "rep", "Repetida")}${(pri("ver") ? P : B)(x, "ver", vLabel, vExtra)}${B(x, "conf", "Cover")}${(pri("ign") ? P : B)(x, "ign", "Outra música")}</span>`;
    };
    const tag = x => x.fuzzy
      ? ` · <span style="text-transform:none;letter-spacing:0;color:var(--ink-3)">nomes diferentes</span>`
      : ` · <span style="text-transform:none;letter-spacing:0">${x.kind === "c" ? "cover" : "repetida"}</span>`;
    const covTable = x => {
      const ind = sim.independent.get(x.id) || {rs: []};
      const canRemove = x.rs.length >= 3 || ind.rs.length > 0;
      const dur = t => t.sec ? fmtDur(t.sec) : "—";
      const mainNames = x.rs.map(t => splitArtists(t.artist)[0]);
      const titleCell = t => {
        const clean = cleanTitle(t.title);
        const extra = t.title !== clean ? t.title.slice(clean.length).trim() : "";
        const myMain = splitArtists(t.artist)[0].toLowerCase();
        const mentioned = extra && mainNames.find(n => n.toLowerCase() !== myMain && n.length > 3 && extra.toLowerCase().includes(n.toLowerCase()));
        const badge = mentioned ? `<span class="cov-hint">cover de ${esc(mentioned)}</span>` : "";
        return `${esc(clean)}${extra ? `<span class="cov-title-extra"> ${esc(extra)}</span>` : ""}${badge}`;
      };
      const inRows = x.rs.map(t => `<tr>
        <td class="cov-col-n muted">#${t.n}</td>
        <td class="cov-col-title">${titleCell(t)}</td>
        <td class="cov-col-artist muted">${esc(t.artist)}</td>
        <td class="cov-col-year muted">${t.year !== NI ? t.year : "—"}</td>
        <td class="cov-col-dur muted">${dur(t)}</td>
        <td class="cov-col-act">${canRemove ? `<button class="gbtn dup-act cov-x-btn" type="button" data-a="ind-mark" data-ok="${esc(ownKey(t.title, t.artist))}" data-gid="${esc(x.id)}" title="Tirar do grupo">×</button>` : ""}</td>
      </tr>`).join("");
      const outChips = ind.rs.length ? `<div class="cov-out">
        <span class="cov-out-lbl">Fora do grupo:</span>
        ${ind.rs.map(t => `<span class="cov-out-chip">${esc(t.artist)} ${t.year !== NI ? t.year : ""}<button class="dup-act" type="button" data-a="ind-undo" data-ok="${esc(ownKey(t.title, t.artist))}" title="Voltar ao grupo">↩</button></span>`).join("")}
        <button class="gbtn dup-act" type="button" data-a="ind-undo-all" data-id="${esc(x.id)}" style="font-size:var(--fs-sm);padding:2px 8px">Desfazer tudo</button>
      </div>` : "";
      return `<div class="ptab"><table class="cov-table">
        <colgroup><col class="cov-col-n"><col class="cov-col-title"><col class="cov-col-artist"><col class="cov-col-year"><col class="cov-col-dur"><col class="cov-col-act"></colgroup>
        <thead><tr><th></th><th>Música</th><th>Artista</th><th>Ano</th><th>Duração</th><th></th></tr></thead>
        <tbody>${inRows}</tbody>
      </table></div>${outChips}`;
    };
    if (!list.length){ body.innerHTML = `<p class="muted">Nenhum caso encontrado.</p>`; }
    else {
      const o = {l: 0, m: 1, h: 2};
      const sorted = [...list].sort((a, b) => o[computeDupSuggestion(b).conf] - o[computeDupSuggestion(a).conf]);
      const sameBand = sorted.filter(x => x.kind === "d");
      const diffBand = sorted.filter(x => x.kind === "c");
      const treatedOfKind = k => sim.ignored.filter(x => x.kind === k);
      const col = (title, items, k) => { const tr = treatedOfKind(k); const revBtn = tr.length ? `<button class="dup-col-rev dup-act" type="button" data-a="rev-col" data-kind="${k}">Reverter (${tr.length})</button>` : ""; return `<div class="dup-col"><div class="dup-col-hdr"><span>${title}</span><em>${items.length} ${items.length === 1 ? "caso" : "casos"}</em>${revBtn}</div><div class="dup-c-wrap">${items.map(x => renderDupCard(x)).join("")}</div></div>`; };
      const activeCols = [["Mesma banda", sameBand, "d"], ["Artistas diferentes", diffBand, "c"]].filter(([, items]) => items.length);
      body.innerHTML = `<div class="dup-cols">${activeCols.map(([t, items, k]) => col(t, items, k)).join("")}</div>`;
      const mb = body.closest(".mb");
      if (mb) { mb.classList.add("mb-dupcols"); body.style.cssText = "flex:1;min-height:0;display:flex;flex-direction:column"; }
      body.querySelectorAll(".dup-col").forEach(col => {
        col.addEventListener("wheel", e => { e.preventDefault(); e.stopPropagation(); col.scrollTop += e.deltaY * 0.55; }, {passive: false});
      });
    }
  };
  const yr = r => r.year === NI ? "ano desconhecido" : r.year;
  const who = r => `<strong>"${esc(cleanTitle(r.title))}"</strong> de <strong>${esc(r.artist)}</strong> (${yr(r)})`;
  // pergunta antes de marcar: no cover, a faixa de lançamento mais nova é a "cover" e a mais antiga é a original
  async function confirmIgnore(item){
    if (item.kind === "c"){
      const byAge = [...item.rs].sort((a, b) => (b.year === NI ? -1 : a.year === NI ? 1 : b.year - a.year) || b.n - a.n);
      const nova = byAge[0], orig = [...byAge].reverse().find(r => splitArtists(r.artist)[0] !== splitArtists(nova.artist)[0]) || byAge[byAge.length - 1];
      const versoes = new Set(item.rs.map(r => splitArtists(r.artist)[0])).size;
      return confirmModal({title: "Outra música?", ok: "Sim, marcar", cancel: "Cancelar",
        html: `<p>Deseja marcar ${who(nova)} como <strong>não sendo um cover</strong> de ${who(orig)}?</p>
          <p class="muted" style="margin-top:10px">${versoes > 2 ? `Vale para as ${versoes} versões deste título. ` : ""}O caso sai da lista de covers e você pode desfazer em "Ignoradas".</p>`});
    }
    const a = item.rs[0];
    return confirmModal({title: "Outra música?", ok: "Sim, marcar", cancel: "Cancelar",
      html: `<p>Deseja marcar as ${item.rs.length} faixas <strong>"${esc(item.title)}"</strong> de <strong>${esc(a.artist)}</strong> como <strong>não repetidas</strong>?</p>
        <p class="muted" style="margin-top:10px">O caso sai da lista de duplicadas e você pode desfazer em "Ignoradas".</p>`});
  }
  // nomes (artista principal) que aparecem no grupo, com o nº de faixas de cada um
  const mainNames = item => { const m = new Map(); for (const t of item.rs){ const n = splitArtistsRaw(t.artist)[0]; m.set(n, (m.get(n) || 0) + 1); } return [...m].map(([name, count]) => ({name, count})).sort((a, b) => b.count - a.count); };
  // infere o tipo de versão pelos títulos das faixas do grupo → {type, label} ou null
  const detectVersionType = item => {
    const text = item.rs.map(r => r.title || "").join(" ").toLowerCase();
    if (/\b(live|ao\s+vivo|concerto?)\b/.test(text)) return {type: "live", label: "Ao vivo"};
    if (/\bremaster(?:ed|izada?|ized)?|\d{4}\s+remaster/.test(text)) return {type: "remaster", label: "Remaster"};
    if (/\b(deluxe|super\s+deluxe|expanded|anniversary|special\s+edition|limited\s+edition|platinum|collector)/.test(text)) return {type: "deluxe", label: "Deluxe"};
    if (/\bbonus\s+track/.test(text)) return {type: "bonus", label: "Bonus track"};
    if (/\bdemos?\b/.test(text)) return {type: "other", label: "Demo"};
    if (/\b(acoustic|acústic[ao])\b/.test(text)) return {type: "other", label: "Acústica"};
    if (/\bremix\b/.test(text)) return {type: "other", label: "Remix"};
    if (/\binstrumental\b/.test(text)) return {type: "other", label: "Instrumental"};
    if (/\b(mono|hyper|single\s+version|radio\s+(?:edit|version)|alternate(?:ive)?\s+(?:version|mix)|early\s+version)\b/.test(text)) return {type: "other", label: "Outra versão"};
    return null;
  };
  // pergunta que tipo de versão é (ao vivo, remaster, deluxe, outra)
  const versDesc = v => { if (!v) return ""; if (typeof v === "string") return VERS_LABEL[v] || v; const types = [...new Set(Object.values(v))]; return types.map(t => VERS_LABEL[t] || t).join(" · "); };
  const pickVersion = (item, verTracks) => new Promise(res => {
    verTracks = verTracks || item.rs;
    let done = false;
    const opts = `<option value="" disabled selected>Selecione a versão…</option>` + Object.entries(VERS_LABEL).map(([k, l]) => `<option value="${k}">${l[0].toUpperCase() + l.slice(1)}</option>`).join("");
    const pb = document.createElement("div"), foot = document.createElement("div"); foot.className = "mfrow";
    if (verTracks.length === 1) {
      const detected = detectVersionType(item);
      pb.innerHTML = `<div class="confirm"><p>Que tipo de versão é a faixa <b>#${verTracks[0].n}</b> em <strong>"${esc(item.title)}"</strong>?</p>
        <div class="du-rows">${Object.entries(VERS_LABEL).map(([k, l]) => `<label class="chk"><input type="radio" name="vers" value="${k}"${detected && k === detected.type ? " checked" : ""}><span>${l[0].toUpperCase() + l.slice(1)}</span></label>`).join("")}</div>
        ${detected ? `<p class="muted" style="margin-top:8px;font-size:var(--fs-sm)">Sugerido automaticamente — confirme se está certo.</p>` : ""}</div>`;
      foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Cancelar</button><button class="pbtn" type="button" data-o${detected ? "" : " disabled"}>Marcar</button>`;
      const pm = openModal({title: "Mesma música, outra versão", body: pb, foot, size: "sm", onClose: () => { if (!done) res(null); }});
      const okBtn = foot.querySelector("[data-o]");
      pb.addEventListener("change", () => { okBtn.disabled = !pb.querySelector("input:checked"); });
      foot.querySelector("[data-c]").onclick = pm.close;
      okBtn.onclick = () => { done = true; const r = {}; r[verTracks[0].n] = pb.querySelector("input:checked").value; res(r); pm.close(); };
    } else {
      pb.innerHTML = `<div class="confirm"><p>Classifique cada faixa marcada como versão em <strong>"${esc(item.title)}"</strong>:</p>
        <div class="du-rows">${verTracks.map(t => `<div style="display:flex;align-items:center;gap:10px;padding:3px 0"><span style="flex:1;font-size:var(--fs-md)"><b>#${t.n}</b> ${esc(t.title)}${t.albumRaw && t.albumRaw !== NI ? ` <span class="muted" style="font-size:var(--fs-sm)">(${esc(t.albumRaw)})</span>` : ""}</span><select data-vn="${t.n}" style="font-size:var(--fs-sm);padding:4px 7px;border-radius:6px;border:1px solid var(--line-2);background:var(--bg);color:var(--ink);cursor:pointer">${opts}</select></div>`).join("")}</div></div>`;
      foot.innerHTML = `<span class="sp"></span><button class="gbtn" type="button" data-c>Cancelar</button><button class="pbtn" type="button" data-o disabled>Marcar</button>`;
      const pm = openModal({title: "Mesma música, outra versão", body: pb, foot, size: "sm", onClose: () => { if (!done) res(null); }});
      const okBtn = foot.querySelector("[data-o]"), sels = () => [...pb.querySelectorAll("select[data-vn]")];
      pb.addEventListener("change", () => { okBtn.disabled = sels().some(s => !s.value); });
      foot.querySelector("[data-c]").onclick = pm.close;
      okBtn.onclick = () => { done = true; const r = {}; sels().forEach(sel => { r[+sel.dataset.vn] = sel.value; }); res(r); pm.close(); };
    }
  });
  body.addEventListener("click", async e => {
    const dc = e.target.closest("[data-dc]");
    if (dc) {
      const a = dc.dataset.dc, gid = dc.dataset.id;
      const x = [...sim.dups, ...sim.covers].find(item => item.id === gid);
      const st = grpSt(gid);
      if (a === "adj") { st.expanded = true; draw(); return; }
      if (a === "col") { st.expanded = false; draw(); return; }
      if (a === "role") {
        const n = +dc.dataset.n, role = dc.dataset.role;
        if (!st.roles) st.roles = {...computeDupSuggestion(x).roles};
        if (role === "original") Object.keys(st.roles).forEach(k => { if (st.roles[k] === "original") st.roles[k] = "cover"; });
        st.roles[n] = st.roles[n] === role ? "keep" : role;
        draw(); return;
      }
      if (a === "conf") {
        if (!x) return;
        const sug = computeDupSuggestion(x);
        const roles = st.roles || sug.roles;
        const vals = Object.values(roles);
        const hasRem = vals.includes("remove"), hasVer = vals.includes("version");
        const hasCov = vals.includes("cover"), hasDif = vals.includes("different"), hasOrig = vals.includes("original");
        if (hasDif && !hasOrig && !hasCov && !hasVer) {
          if (!(await confirmIgnore(x))) return;
          DUPIGN.add(gid); saveDupIgn();
        } else if (hasCov && !hasVer && !hasRem) {
          CONF.add(gid); saveConf();
        } else if (hasVer || hasRem) {
          let typeMap = null;
          if (hasVer) {
            const verTracks = x.rs.filter(t => roles[t.n] === "version");
            const vd = !st.roles && detectVersionType(x);
            typeMap = vd ? Object.fromEntries(verTracks.map(t => [t.n, vd.type])) : (await pickVersion(x, verTracks));
            if (!typeMap) return;
          }
          if (hasRem) {
            const toRemove = new Set(Object.entries(roles).filter(([,r]) => r === "remove").map(([n]) => +n));
            const gone = x.rs.filter(t => toRemove.has(t.n));
            if (typeMap) { VERS[gid] = typeMap; saveVers(); }
            const go = await confirmModal({
              title: `Apagar ${faixas(gone.length)} marcada${gone.length > 1 ? "s" : ""} como repetida${gone.length > 1 ? "s" : ""}?`,
              danger: true, ok: "Apagar",
              html: `<p>${gone.map(t => `<strong>${esc(t.title)}</strong> (#${t.n} · ${esc(t.artist)})`).join(", ")} vai sair da playlist.</p><p>A playlist fica com <strong>${faixas(NN - gone.length)}</strong>, renumeradas mantendo a ordem.</p><p class="muted">Para guardar a lista antes, exporte primeiro.</p>`,
              extra: {label: `${ICON.down} Exportar atual`, run: () => exportTxt()}
            });
            if (!go) return;
            ssSet("dups", "1");
            commitRows(currentRows().filter(r => !toRemove.has(r[0])), `${faixas(gone.length)} removida${gone.length > 1 ? "s" : ""} · playlist com ${faixas(NN - gone.length)}`, true);
            if (typeMap) { DUPIGN.add(gid); saveDupIgn(); }
            sim = similarTitles(); draw();
            toast("Tratado. Veja em \"Tratados\" para desfazer.");
            return;
          }
          DUPIGN.add(gid); VERS[gid] = typeMap; saveVers(); saveDupIgn();
        } else {
          if (!(await confirmIgnore(x))) return;
          DUPIGN.add(gid); saveDupIgn();
        }
        sim = similarTitles(); draw();
        toast("Tratado. Veja em \"Tratados\" para desfazer.");
        return;
      }
      return;
    }
    const b = e.target.closest(".dup-act"); if (!b) return;
    if (b.dataset.a.startsWith("alb-")){
      const ids = b.dataset.id.split("§");
      if (b.dataset.a === "alb-yes") ALBMERGE[ids[0]] = "sim";
      else if (b.dataset.a === "alb-confirm") ids.forEach(id => { ALBMERGE[id] = "sim"; });   // o site já contava como o mesmo: só confirma
      else if (b.dataset.a === "alb-no" || b.dataset.a === "alb-split") ids.forEach(id => { ALBMERGE[id] = "nao"; });
      else ids.forEach(id => { delete ALBMERGE[id]; });
      saveAlbMerge(); ai = analyzeAlbums(RAW); if (b.dataset.a !== "alb-confirm") albChanged = true; draw();
      toast(b.dataset.a === "alb-confirm" ? "Confirmado como o mesmo álbum." : b.dataset.a === "alb-yes" ? "Álbuns juntados. O painel atualiza quando você fechar esta tela." : b.dataset.a === "alb-undo" ? "Voltou para as listas." : "Mantidos como álbuns diferentes. O painel atualiza quando você fechar esta tela.");
      return;
    }

    if (b.dataset.a === "ind-mark"){
      COVER_IND.add(b.dataset.ok); saveCoverInd();
      sim = similarTitles(); draw();
      toast("Marcada como independente. Desfaça dentro do grupo se quiser reverter.");
      return;
    }
    if (b.dataset.a === "ind-undo"){
      COVER_IND.delete(b.dataset.ok); saveCoverInd();
      sim = similarTitles(); draw();
      return;
    }
    if (b.dataset.a === "ind-undo-all"){
      const grp = sim.independent.get(b.dataset.id);
      if (grp) grp.rs.forEach(t => COVER_IND.delete(ownKey(t.title, t.artist)));
      saveCoverInd(); sim = similarTitles(); draw();
      return;
    }
    if (b.dataset.a === "dup-undo"){ undoDupMark(b.dataset.id); return; }
    if (b.dataset.a === "band"){
      const item = sim.covers.find(x => x.id === b.dataset.id);
      const names = item && mainNames(item);
      const canon = item && await pickBandName(names, "Duplicada: qual nome fica?", `Os artistas de <strong>"${esc(item.title)}"</strong> são a <strong>mesma banda</strong> escrita de jeitos diferentes? Então é a mesma música, <strong>duplicada</strong>. Escolha o <strong>nome que fica</strong> (depois ela aparece em Duplicadas):`);
      if (canon){ DUPMARK[item.id] = {title: item.title, names: names.map(n => n.name.toLowerCase()), canon}; saveDupMark(); applyAlias(canon, names); }
      return;
    }
    if (b.dataset.a === "rev-col"){
      const k = b.dataset.kind;
      sim.ignored.filter(x => x.kind === k).forEach(x => { DUPIGN.delete(x.id); CONF.delete(x.id); delete VERS[x.id]; });
      saveDupIgn(); saveConf(); saveVers(); sim = similarTitles(); draw();
      return;
    }
    if (b.dataset.a === "rep"){
      const item = sim.dups.find(x => x.id === b.dataset.id);
      if (item) openDeleteList(item, `As ${item.rs.length} faixas <strong>"${esc(item.title)}"</strong> são a mesma música repetida. Marque as que quer apagar. <strong>Enquanto existirem, a repetida continua pesando na nota da Saúde.</strong>`);
      return;
    }
    if (b.dataset.a === "delv"){
      const item = sim.ignored.find(x => x.id === b.dataset.id);
      if (item) openDeleteList(item, `As ${item.rs.length} faixas <strong>"${esc(item.title)}"</strong> são a mesma música em versões diferentes. Marque as que quer apagar (não afeta a nota da Saúde).`);
      return;
    }
    if (b.dataset.a === "conf"){ CONF.add(b.dataset.id); saveConf(); }
    else if (b.dataset.a === "ver"){
      const item = [...sim.dups, ...sim.covers].find(x => x.id === b.dataset.id);
      const type = item && (b.dataset.ver || await pickVersion(item));
      if (!type){ return; }
      DUPIGN.add(item.id); VERS[item.id] = type; saveVers();
    } else if (b.dataset.a === "ign"){
      const item = [...sim.dups, ...sim.covers].find(x => x.id === b.dataset.id);
      if (!item || !(await confirmIgnore(item))) return;
      DUPIGN.add(b.dataset.id);
    } else { DUPIGN.delete(b.dataset.id); if (CONF.delete(b.dataset.id)) saveConf(); if (VERS[b.dataset.id]){ delete VERS[b.dataset.id]; saveVers(); } }
    if (b.dataset.a !== "conf") saveDupIgn(); sim = similarTitles(); draw();
    toast(b.dataset.a === "undo" ? "Voltou para as listas." : "Tratado. Ele foi para \"Tratados\" (a análise de covers atualiza ao recarregar a página).");
  });
  md.m.querySelectorAll('.seg[data-g="tab"] button').forEach(b => b.addEventListener("click", () => { if (kind === "albums") atab = b.dataset.t; else tab = b.dataset.t; draw(); }));
  sg("state").querySelectorAll("button").forEach(b => b.addEventListener("click", () => { if (kind === "albums") atab = b.dataset.s === "done" ? "done" : "doubt"; else tab = b.dataset.s === "done" ? "ignored" : lastPend; draw(); }));
  md.m.querySelectorAll('.seg[data-g="kind"] button').forEach(b => b.addEventListener("click", () => { kind = b.dataset.k; draw(); }));
  const albPend = ai.doubts.length + ai.groups.filter(g => !g.confirmed).length;
  if (!sim.dups.length && !sim.covers.length && (albPend || !sim.ignored.length && (ai.groups.length || ai.rejected.length))) kind = "albums";
  if (opt.kind) kind = opt.kind;
  if (opt.tab) tab = opt.tab;
  if (opt.atab) atab = opt.atab === "doubt" ? "doubt" : "done";
  draw();
}

/* ---------- theme color ---------- */
const THEME_KEY = "catalogo-musical:theme-hue";
const THEME_DEFAULT = 153;
const THEME_PRESETS = [
  {h: 0,   label: "Vermelho"},
  {h: 25,  label: "Laranja"},
  {h: 50,  label: "Amarelo"},
  {h: 100, label: "Lima"},
  {h: 153, label: "Verde (padrão)"},
  {h: 185, label: "Ciano"},
  {h: 210, label: "Azul"},
  {h: 265, label: "Roxo"},
  {h: 320, label: "Rosa"},
];
function applyThemeHue(h){ document.documentElement.style.setProperty("--h", h); const hue = ((Number(h) % 360) + 360) % 360; document.documentElement.toggleAttribute("data-warm-theme", hue >= 20 && hue <= 90); }
function resetThemeHue(){ document.documentElement.style.removeProperty("--h"); }
async function extractImgHue(url){
  return new Promise(res => {
    const img = new Image(); img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = c.height = 20;
        c.getContext("2d").drawImage(img, 0, 0, 20, 20);
        const d = c.getContext("2d").getImageData(0, 0, 20, 20).data;
        const hist = new Float32Array(360);
        for (let i = 0; i < d.length; i += 4){
          const [r,g,b,a] = [d[i],d[i+1],d[i+2],d[i+3]]; if (a < 128) continue;
          const max = Math.max(r,g,b), min = Math.min(r,g,b), df = max - min;
          if (df < 25 || max < 30) continue;
          const sat = df / max; if (sat < 0.25) continue;
          let h;
          if (max===r) h=((g-b)/df%6)*60;
          else if (max===g) h=((b-r)/df+2)*60;
          else h=((r-g)/df+4)*60;
          h=((h%360)+360)%360;
          hist[Math.round(h)%360] += sat;
        }
        let best = -1, bestV = 0;
        for (let i = 0; i < 360; i++){
          const v = hist[(i+359)%360] + hist[i]*2 + hist[(i+1)%360];
          if (v > bestV){ bestV = v; best = i; }
        }
        res(best >= 0 ? best : null);
      } catch { res(null); }
    };
    img.onerror = () => res(null);
    img.src = url;
  });
}
async function themeAutoDetect(){
  const cnt = new Map();
  for (const t of BY_PLAYLIST){ if (t.artist !== NI) cnt.set(t.artist, (cnt.get(t.artist)||0)+1); }
  const top = [...cnt].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([a])=>a);
  const urls = [];
  for (const art of top){
    const prefix = art + "|";
    for (const k of Object.keys(COVERS)){ const v = COVERS[k]; if (k.startsWith(prefix) && typeof v === "string"){ urls.push(v); break; } }
  }
  if (!urls.length) return null;
  const hues = (await Promise.all(urls.map(extractImgHue))).filter(h => h !== null);
  if (!hues.length) return null;
  // média circular para não confundir 359° e 1°
  const sin = hues.reduce((s,h)=>s+Math.sin(h*Math.PI/180),0);
  const cos = hues.reduce((s,h)=>s+Math.cos(h*Math.PI/180),0);
  return Math.round(((Math.atan2(sin,cos)*180/Math.PI)+360)%360);
}
function openTheme(){
  let saved; try { saved = localStorage.getItem(THEME_KEY); } catch {}
  const curH = saved && saved !== "auto" ? +saved : THEME_DEFAULT;
  const body = document.createElement("div");
  body.innerHTML = `
    <div class="thm-preview" id="thm-prev"></div>
    <div class="thm-slider-row">
      <span class="eyebrow">Matiz</span>
      <input type="range" id="thm-sl" class="thm-sl" min="0" max="359" value="${curH}">
    </div>
    <div class="thm-swatches">${THEME_PRESETS.map(p=>`<button type="button" class="thm-sw" data-h="${p.h}" title="${p.label}" style="background:hsl(${p.h},75%,55%)"></button>`).join("")}</div>
    <div class="thm-actions">
      <button type="button" class="gbtn" id="thm-auto">${ICON.palette} Cor automática das capas</button>
      <button type="button" class="gbtn" id="thm-def">${ICON.reset} Restaurar padrão</button>
    </div>`;
  const setPreview = h => {
    const p = body.querySelector("#thm-prev");
    p.style.background = "";
    p.innerHTML = `<span style="flex:1;background:var(--accent-fill);border-radius:inherit"></span><span style="flex:1;background:var(--accent-text)"></span><span style="flex:1;background:var(--accent-soft);border-radius:inherit"></span>`;
    p.style.display = "flex"; p.style.overflow = "hidden"; p.style.borderRadius = "8px";
  };
  setPreview(curH);
  const md = openModal({title: "Cor do site", sub: "Ajusta a matiz de todas as cores", body});
  body.querySelector("#thm-sl").addEventListener("input", e => {
    const h = +e.target.value;
    applyThemeHue(h); setPreview(h);
    try { localStorage.setItem(THEME_KEY, String(h)); } catch {}
  });
  body.addEventListener("click", async e => {
    const sw = e.target.closest(".thm-sw");
    if (sw){ const h = +sw.dataset.h; applyThemeHue(h); setPreview(h); body.querySelector("#thm-sl").value = h; try { localStorage.setItem(THEME_KEY, String(h)); } catch {} return; }
    if (e.target.id === "thm-def"){ resetThemeHue(); setPreview(THEME_DEFAULT); body.querySelector("#thm-sl").value = THEME_DEFAULT; try { localStorage.removeItem(THEME_KEY); } catch {} md.close(); return; }
    if (e.target.id === "thm-auto"){
      const btn = e.target; btn.textContent = "Detectando…"; btn.disabled = true;
      const h = await themeAutoDetect();
      btn.disabled = false; btn.innerHTML = `${ICON.palette} Cor automática das capas`;
      if (h === null){ toast("Não foi possível extrair a cor. Tente com mais capas carregadas."); return; }
      applyThemeHue(h); setPreview(h); body.querySelector("#thm-sl").value = h;
      try { localStorage.setItem(THEME_KEY, String(h)); } catch {}
      toast(`Cor ajustada automaticamente (matiz ${h}°)`);
    }
  });
}
function bootTheme(){
  let saved; try { saved = localStorage.getItem(THEME_KEY); } catch {}
  if (saved && saved !== "auto") applyThemeHue(+saved);
}
bootTheme();

/* ---------- wire the header buttons ---------- */
$("#clear").innerHTML = `${ICON.x}<span>Limpar filtros</span>`;
$("#dt-theme").innerHTML = `<span class="thm-dot"></span><span>Cor do site</span>`;
$("#dt-theme").addEventListener("click", openTheme);
const _npIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 4h9M2 8h9M2 12h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M13.5 7.5v4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="13.5" cy="12.5" r="1.5" fill="currentColor"/></svg>';
window._renderOuvintoBtn = function() {
  const btn = $("#dt-ouvindo");
  if (!btn) return;
  const _switchIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 5h12M2 8h9M5 11h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M11 2l3 3-3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  btn.innerHTML = `${_switchIcon}<span>Trocar playlist</span>`;
  btn.setAttribute("title", "Trocar playlist — escolher qual playlist analisar");
  btn.setAttribute("aria-label", "Trocar playlist");
};
window._renderOuvintoBtn();
$("#dt-ouvindo").addEventListener("click", () => {
  if (loadSpotifyOAuth()?.profile) {
    Promise.resolve(window.openOrStartNpPage && window.openOrStartNpPage()).then(() => {
      if (window.npmNavBackToList) window.npmNavBackToList();
    });
  } else openImport();
});
$("#dt-tags").innerHTML = `${ICON.tag}<span>Favoritas</span>`;
$("#dt-clear").innerHTML = `${ICON.x}<span>Limpar filtros</span>`;
$("#dt-clear").addEventListener("click", clearFilters);
$("#dt-table").innerHTML = `${ICON.list}<span>Músicas</span>`;
$("#dt-import").innerHTML = `${ICON.up}<span>Adicionar músicas</span>`;
$("#dt-export").innerHTML = `${ICON.down}<span>Baixar lista</span>`;
$("#dt-export-pl").innerHTML = `${ICON.down}<span>Baixar lista</span>`;
$("#dt-table").addEventListener("click", () => openTable());
$("#dt-import").addEventListener("click", () => openImport());
// Mover dt-import e dt-table para Ferramentas; ocultar grupo Playlist (substituto: dt-ouvindo = "Trocar playlist")
(function(){
  const _toolsDrop = document.querySelector('#dt-grp-tools .dtool-drop');
  if (_toolsDrop) {
    const _sep = document.createElement('div');
    _sep.style.cssText = 'height:1px;background:hsla(var(--h),40%,55%,.12);margin:4px 6px';
    const _importBtn = document.getElementById('dt-import');
    const _tableBtn  = document.getElementById('dt-table');
    if (_tableBtn)  _toolsDrop.prepend(_tableBtn);
    if (_importBtn) _toolsDrop.prepend(_importBtn);
    if (_importBtn || _tableBtn) _toolsDrop.insertBefore(_sep, (_tableBtn||_importBtn).nextSibling);
  }
  const _plGrp = document.getElementById('dt-grp-playlist');
  if (_plGrp) _plGrp.style.display = 'none';
})();
// Clique no banner de filtro de playlist abre o painel de playlists
(function(){
  const _banner = document.getElementById('pl-filter-banner');
  if (_banner) _banner.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    if (window.openOrStartNpPage) window.openOrStartNpPage(); else openImport();
  });
})();
// Group dropdown triggers
const _chev = '<svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
$("#dt-grp-playlist").innerHTML = `${ICON.list}<span>Playlist</span>${_chev}`;
const _analysisIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1" y="8" width="3" height="7" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="6" y="4" width="3" height="11" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="11" y="1" width="3" height="14" rx="1" stroke="currentColor" stroke-width="1.4"/></svg>';
$("#dt-grp-analysis").innerHTML = `${_analysisIcon}<span>Análises</span>${_chev}`;
$("#dt-grp-export").innerHTML = `${ICON.down}<span>Exportar</span>${_chev}`;
$("#dt-grp-tools").innerHTML = `${ICON.tools}<span>Ferramentas</span>${_chev}`;
function _positionDrop(d){d.style.left="0";d.style.right="auto";var vw=document.documentElement.clientWidth,r=d.getBoundingClientRect(),gl=d.closest(".dtool-grp").getBoundingClientRect().left;if(r.right>vw-8){var newL=(vw-8-r.width)-gl;if(newL<8-gl)newL=8-gl;d.style.left=newL+"px";}else if(r.left<8){d.style.left=Math.max(8-gl,0)+"px";}}
(function(){
  function closeAll(){ document.querySelectorAll(".dtool-grp .dtool-drop").forEach(d => { if (!d.hidden){ d.hidden = true; d.closest(".dtool-grp").querySelector(".dtool-trg").setAttribute("aria-expanded","false"); } }); }
  document.querySelectorAll(".dtool-grp").forEach(grp => {
    const trg = grp.querySelector(".dtool-trg"), drop = grp.querySelector(".dtool-drop");
    if (!trg || !drop) return;
    trg.addEventListener("click", e => { e.stopPropagation(); const was = !drop.hidden; closeAll(); if (!was){ drop.hidden = false; trg.setAttribute("aria-expanded","true"); _positionDrop(drop); } });
    drop.addEventListener("click", () => setTimeout(() => { drop.hidden = true; trg.setAttribute("aria-expanded","false"); }, 80));
  });
  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".dtool-grp .dtool-drop:not([hidden])").forEach(d => { d.hidden = true; const t = d.closest(".dtool-grp").querySelector(".dtool-trg"); t?.setAttribute("aria-expanded","false"); t?.focus(); }); });
})();
// dúvidas de álbum: avisa uma vez por sessão que dá pra decidir na tela de duplicadas
if (ALBUM_INFO.doubts.length){ try { if (!sessionStorage.getItem("catalogo-musical:alb-doubt-toast")){ sessionStorage.setItem("catalogo-musical:alb-doubt-toast", "1"); setTimeout(() => toast(`${ALBUM_INFO.doubts.length} álbum${ALBUM_INFO.doubts.length > 1 ? "ns podem" : " pode"} ser o mesmo que outro: veja em Saúde › Álbuns.`), 1800); } } catch (e) {} }
$("#dt-export").addEventListener("click", openExport);
$("#dt-export-pl").addEventListener("click", openExport);
$("#dt-update").innerHTML = `${ICON.sync}<span>Atualizar dados</span>`;
$("#dt-update").addEventListener("click", openDataUpdate);
// mesma conta do openDataUpdate: música sem dados do Spotify ou artista sem gênero pesquisado
// playlist de exemplo (nada salvo no navegador): baixar ou completar dados não faz sentido
$("#dt-export").hidden = !STORE;
$("#dt-export-pl").hidden = !STORE;
$("#dt-update").hidden = !STORE || !BY_PLAYLIST.some(needsUpdate) && !genreTargets(BY_PLAYLIST.map(t => ({artist: t.artist, meta: t.m}))).length;
const _syncIcon = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8A5 5 0 1 1 8 3h3m0 0-2-2m2 2-2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const _dtSync = $("#dt-sync"); if (_dtSync){ _dtSync.innerHTML = `${_syncIcon}<span>Verificar mudanças</span>`; _dtSync.hidden = !STORE; }
$("#foot-src").textContent = STORE ? `Catálogo: ${faixas(NN)} · editado neste navegador · ${new Date(STORE.updated || Date.now()).toLocaleDateString("pt-BR")}` : `Catálogo: ${faixas(NN)} · lista fornecida · sem dados externos`;

/* ---------------- boot ---------------- */
let rz;
addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { document.querySelectorAll(".dtool-grp .dtool-drop:not([hidden])").forEach(_positionDrop); placePill(); if ($("#insights").classList.contains("on")) drawScatter(); if ($("#painel").classList.contains("on") && rows().length){ renderTree(); renderYears(rows()); renderKPIs(rows()); drawEvo(); } }, 120); });
function boot(){
  placePill();
  renderSpAccountBar();
  // auto-sync refresh button
  const _syncRefreshBtn = $("#sync-refresh-btn");
  if (_syncRefreshBtn) {
    _syncRefreshBtn.hidden = false;
    _syncRefreshBtn.addEventListener("click", function () {
      const lastCheck = window._syncAuto && window._syncAuto.getLastCheck();
      if (lastCheck) {
        const mins = Math.round((Date.now() - Number(lastCheck)) / 60000);
        _syncRefreshBtn.title = mins <= 0 ? "Verificar agora" : "Conferida há " + mins + " min";
      }
      if (window._syncAuto) window._syncAuto.checkNow();
    });
  }
    const _spLoginBtn = $("#sp-login-btn");
  if (_spLoginBtn) _spLoginBtn.addEventListener("click", () => {
    const creds = loadSpotifyCreds();
    if (creds && creds.id) spotifyLogin(creds.id, "", "");
    else openPlaylistAuthModal();
  });
  queueAppleGenres();
  queueMBGenres();
  queueTADBGenres();
  if (STORE){ queueAppleDates(); queueAppleSingles(); }
  queueAlbumTots();
  const flash = takeFlash(); if (flash) setTimeout(() => toast(flash), 900);
  if (STORE){
    let fresh = null; try { fresh = JSON.parse(ssGet("fresh") || "null"); } catch (e) {}
    const verify = ssGet("verify") === "1"; ssDel("fresh"); ssDel("verify");
    if (fresh && fresh.ids && fresh.ids.length) setTimeout(() => askFetchFresh(fresh), 1400);
    else if (verify) setTimeout(askVerifyOrder, 1400);
  }
  /* limpeza única de mistura DEFAULT_RAW: remove faixas de exemplo gravadas junto com a playlist real */
  (function _cleanupExampleMix(){
    if (!STORE) return; // usuário sem dados = nada a limpar
    const rows = STORE.rows;
    if (!rows || !rows.length) return;
    // normaliza título: remove sufixos tipo " - Remastered", " - Live", " - Single Version", etc.
    const _normTitle = s => String(s).toLowerCase().trim().replace(/ - [^([\]]+$/, '').trim();
    // mapa de DEFAULT_RAW por título normalizado+artista para identificação
    const exSet = new Set(DEFAULT_RAW.map(r => _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim()));
    // mapa de duração dos exemplos para tolerância ±15s
    const exSecMap = new Map(DEFAULT_RAW.map(r => [_normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim(), Number(r[4]) || 0]));
    // candidatas a remoção: coincidem com DEFAULT_RAW E não têm ID do Spotify (m.id)
    const toRemove = rows.filter(r => {
      if (r[6] && r[6].id) return false; // tem ID do Spotify — real, nunca remover
      const key = _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim();
      if (!exSet.has(key)) return false;
      const exSec = exSecMap.get(key) || 0;
      const rSec = Number(r[4]) || 0;
      return exSec === 0 || rSec === 0 || Math.abs(rSec - exSec) <= 15;
    });
    if (!toRemove.length) return;
    // verificar se há playlist salva com total declarado
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(LAST_PL_KEY) || 'null'); } catch(e) {}
    let shouldClean = false;
    if (saved && saved.total && Array.isArray(saved.ids) && saved.ids.length) {
      // com last-playlist: catálogo claramente inflado (> 1,5× o tamanho da playlist)
      shouldClean = rows.length > saved.total * 1.5;
    } else {
      // sem last-playlist: 80%+ das faixas sem ID coincidem com DEFAULT_RAW
      const noIdCount = rows.filter(r => !(r[6] && r[6].id)).length;
      shouldClean = noIdCount > 0 && toRemove.length >= DEFAULT_RAW.length * 0.8;
    }
    if (!shouldClean) return;
    // guardar cópia antes de qualquer alteração
    const backupKey = 'dashbeat:pre-mix-backup-' + new Date().toISOString().slice(0, 10);
    try { localStorage.setItem(backupKey, JSON.stringify({rows, savedAt: Date.now()})); } catch(e) {}
    // remover apenas as de exemplo (título normalizado + artista + duração ±15s)
    const removeKeys = new Set(toRemove.map(r => _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim()));
    const cleaned = rows.filter(r => {
      if (r[6] && r[6].id) return true;
      const key = _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim();
      if (!removeKeys.has(key)) return true;
      const exSec = exSecMap.get(key) || 0;
      const rSec = Number(r[4]) || 0;
      return exSec !== 0 && rSec !== 0 && Math.abs(rSec - exSec) > 15;
    });
    if (cleaned.length === rows.length) return;
    const renumbered = cleaned.map((r, i) => [i + 1, r[1], r[2], r[3], r[4], r[5], ...(r[6] ? [r[6]] : [])]);
    if (!writeStore({rows: renumbered, updated: Date.now()})) return; // se gravação falhou, não recarregar
    setFlash(`Catálogo corrigido: ${toRemove.length} faixa${toRemove.length !== 1 ? 's' : ''} de exemplo removida${toRemove.length !== 1 ? 's' : ''} · ${renumbered.length} faixas no catálogo`);
    document.body.classList.add('leaving');
    setTimeout(() => safeReload('cleanup-mix'), 260);
  })();
  /* restaura a última playlist selecionada (se o usuário tinha filtrado antes de recarregar) */
  (function _restoreLastPlaylist(){
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(LAST_PL_KEY) || "null"); } catch(e) {}
    if (!saved || !saved.name || !Array.isArray(saved.ids) || !saved.ids.length) return;
    const ids = new Set(saved.ids);
    const matched = T.filter(t => t.m && ids.has(t.m.id));
    if (!matched.length) { try { localStorage.removeItem(LAST_PL_KEY); } catch(e) {} return; }
    // se todos os IDs da playlist estão no catálogo mas o total salvo difere, usar matched.length
    const realTotal = (matched.length === ids.size && matched.length !== (saved.total ?? ids.size)) ? matched.length : (saved.total ?? ids.size);
    setPlaylistFilter(saved.name, ids, realTotal, saved.orderedIds || null);
    state.playlistSpId = saved.spotifyId || null;
  })();
  /* renderização progressiva: mostra KPIs + onda imediatamente e adia os cards pesados
     um por vez, cedendo ao browser entre cada um para não travar a UI com 2300+ músicas */
  renderFilters();
  const _bootR = rows();
  const _bootEmpty = !_bootR.length;
  $("#content").style.display = _bootEmpty ? "none" : "";
  $("#empty").classList.toggle("on", _bootEmpty);
  if (!_bootEmpty){
    renderKPIs(_bootR);
    cardRender("wave");
    renderFilteredList(_bootR);
    const _deferCards = ["years", "tree", "albums", "rank", "genres", "dna", "decades", "profile"];
    let _di = 0;
    const _bootGen = ++_bootDefer;
    function _nextCard(){
      if (_bootDefer !== _bootGen) return;   // render() foi chamado no meio, abandona
      if (_di < _deferCards.length){ cardRender(_deferCards[_di++]); setTimeout(_nextCard, 0); return; }
      const _evoOff = state.bands.size + state.albums.size + state.genres.size + state.years.size > 0;
      $("#evo-card").style.display = _evoOff ? "none" : "";
      if (!_evoOff) cardRender("evo");
      $("#tm-note").textContent = state.upTo != null ? `Máquina do tempo ligada no Painel (até a #${state.upTo}): os insights usam a playlist inteira.` : "";
    }
    setTimeout(_nextCard, 0);
  }
  if (location.hash === "#insights") showTab("insights");
  // botões "Ver insight" nos cards do painel
  [["card-years","years"],["card-part","ranking"],["card-albums","albums"],["card-ranking","ranking"],["card-profile","profile"],["card-genres","genres"],["card-decades","decades"],["evo-card","evo"]].forEach(([id, topic]) => {
    const article = document.getElementById(id); if (!article) return;
    const target = article.querySelector("header");
    if (!target) return;
    const btn = document.createElement('button'); btn.className = 'card-ins-btn'; btn.type = 'button'; btn.dataset.for = topic; btn.textContent = 'Ver insight →'; getHdrRight(target).prepend(btn);
  });
  syncInsightBtns();
  document.addEventListener("click", e => {
    const btn = e.target.closest(".card-ins-btn"); if (!btn) return;
    const topic = btn.dataset.for;
    showTab("insights");
    setTimeout(() => {
      let target = document.querySelector(`#mix [data-panel="${topic}"]`);
      if (!target) {
        // insight está no outro modo — troca e re-renderiza
        techOn = !techOn;
        try { localStorage.setItem(TECH_KEY, techOn ? "1" : "0"); } catch(e2) {}
        renderCards(); renderDisc(); renderTechBar(); animateInsights();
        target = document.querySelector(`#mix [data-panel="${topic}"]`);
      }
      if (target) {
        let el = target, docTop = 0; while (el){ docTop += el.offsetTop; el = el.offsetParent; }
        window.scrollTo({top: Math.max(0, docTop - 80), behavior: "smooth"});
        setTimeout(() => { target.classList.add("ins-pulse"); target.addEventListener("animationend", () => target.classList.remove("ins-pulse"), {once: true}); }, 700);
      } else scrollTo({top: 0, behavior: "smooth"});
    }, 80);
  });
  $("#ins-cta-btn").addEventListener("click", () => { showTab("insights"); scrollTo({top: 0, behavior: "smooth"}); });
  $("#ins-tech-cta-btn").addEventListener("click", () => { techOn = !techOn; try { localStorage.setItem(TECH_KEY, techOn ? "1" : "0"); } catch(e){} try { renderCards(); } catch(e){ console.error("renderCards:", e); } try { renderDisc(); } catch(e){ console.error("renderDisc:", e); } renderTechBar(); animateInsights(); dispatchEvent(new Event("fx:refresh")); scrollTo({top: 0, behavior: "smooth"}); });
  $("#ins-painel-cta-btn").addEventListener("click", () => { _panelScrollY = 0; showTab("painel"); });
  const untouched = !STORE && !touchedExample();   // exemplo do site sem nenhuma alteração
  const params = new URLSearchParams(location.search);
  if (params.get("import") === "nova-playlist"){
    params.delete("import");
    const qs = params.toString();
    history.replaceState({}, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    if (untouched) openImport();   // quem já tem dados (playlist própria ou qualquer decisão guardada) não leva modal nenhum ao entrar
  } else if (untouched && !loadSpotifyOAuth()?.profile) openExampleNotice();
  window._syncRows = BY_PLAYLIST.map(t => ({id: t.m&&t.m.id, n: t.n, title: t.title, artist: t.artistRaw, album: t.albumRaw, date: t.dateRaw, sec: t.sec, m: t.m}));
}
window.syncDoUpdate = function(newRows){
  if (!Array.isArray(newRows)||!newRows.length){ toast('Nenhuma faixa para atualizar.'); return; }
  const obj = readStore()||{rows:[]};
  obj.rows = newRows;
  if (writeStore(obj)){ if (!window._autoSyncApplying) setFlash('Playlist atualizada ✓'); safeReload('sync-update'); }
  else toast('Erro ao salvar a atualização.');
};
window.syncLinkPlaylistId = function(id){
  if (!id) return;
  state.playlistSpId = id;
  try { const s = JSON.parse(localStorage.getItem(LAST_PL_KEY)||'{}'); s.spotifyId = id; localStorage.setItem(LAST_PL_KEY, JSON.stringify(s)); } catch(e) {}
};
/* o aviso "esta playlist é só um exemplo" só vale pra quem ainda não mexeu em nada nos dados do exemplo:
   qualquer decisão guardada (álbuns, duplicadas, covers, versões, nomes juntados, sugestões recusadas) já conta como mexida */
const TOUCH_KEYS = ["album-merges", "dups-ignored", "dups-versions", "dups-confirmed", "artist-alias", "dups-joined", "apple-singles-ignored"];
function touchedExample(){
  try {
    return TOUCH_KEYS.some(k => { const v = JSON.parse(localStorage.getItem("catalogo-musical:" + k) || "null"); return v && (Array.isArray(v) ? v.length : Object.keys(v).length); });
  } catch (e) { return false; }
}
function openExampleNotice(){
  const foot = document.createElement("div"); foot.className = "mfrow";
  foot.innerHTML = `<button class="gbtn" type="button" data-ex>Ver o exemplo</button><span class="sp"></span><button class="pbtn" type="button" data-mine autofocus>Adicionar minha playlist</button>`;
  const md = openModal({
    title: "Esta playlist é só um exemplo",
    body: `<div class="confirm"><p>As músicas que você está vendo são de demonstração.</p><p>Para ver o painel com a <strong>SUA PLAYLIST</strong>, clique em <strong>Adicionar músicas</strong> no topo da página e depois em <strong>Substituir playlist</strong>.</p><p class="muted">Ou, mais rápido: clique em <strong>Adicionar minha playlist</strong> aqui embaixo.</p></div>`,
    foot, size: "sm"
  });
  foot.querySelector("[data-ex]").onclick = () => md.close();
  foot.querySelector("[data-mine]").onclick = () => { md.close(); openImport(); };
}
window._readyPromise = (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(boot).then(handleSpotifyRedirectAndResume);

(function initNowPlaying(){
  const el = document.getElementById('now-playing');
  const npTrack = document.getElementById('np-track');
  const npArtist = document.getElementById('np-artist');
  const npArt = document.getElementById('np-art');
  const npProg = document.getElementById('np-prog');
  const npPrev = document.getElementById('np-prev');
  const npPP = document.getElementById('np-playpause');
  const npPPIcon = document.getElementById('np-pp-icon');
  const npNext = document.getElementById('np-next');
  if (!el || !npTrack || !npArtist || !npArt || !npProg) return;

  /* modal refs */
  const npmBg = document.getElementById('npm-bg');
  const npmArt2 = document.getElementById('npm-art2');
  const npmTrackEl = document.getElementById('npm-track');
  const npmArtist2 = document.getElementById('npm-artist2');
  const npmAlbum2 = document.getElementById('npm-album2');
  const npmTCur = document.getElementById('npm-t-cur');
  const npmTTot = document.getElementById('npm-t-tot');
  const npmPBar = document.getElementById('npm-pbar');
  const npmPFill = document.getElementById('npm-pfill');
  const npBar = document.getElementById('np-bar');
  const npmPrev2 = document.getElementById('npm-prev2');
  const npmBk15 = document.getElementById('npm-bk15');
  const npmPP2 = document.getElementById('npm-pp2');
  const npmPP2Icon = document.getElementById('npm-pp2-icon');
  const npmFw15 = document.getElementById('npm-fw15');
  const npmNext2 = document.getElementById('npm-next2');
  const npmSaveFav = document.getElementById('npm-save-fav');
  const npmSfIcon = document.getElementById('npm-sf-icon');
  const npmSfLabel = document.getElementById('npm-sf-label');
  const npmSearchInp = document.getElementById('npm-search-inp');
  const npmSortBtns = document.querySelectorAll('.npm-col-sort');
  const npmFiltArtist = document.getElementById('npm-filt-artist');
  const npmFiltGenre = document.getElementById('npm-filt-genre');
  const npmBrowseList = document.getElementById('npm-browse-list');
  const npmBrowseCount = document.getElementById('npm-browse-count');
  const npmBrowseClear = document.getElementById('npm-browse-clear');
  const npmRowMenu = document.getElementById('npm-row-menu');
  const npmCopyNm = document.getElementById('npm-copy-nm');
  const npmCopyLk = document.getElementById('npm-copy-lk');
  const npmOpenSp = document.getElementById('npm-open-sp');
  const npmCat = document.getElementById('npm-cat');
  const npmQList = document.getElementById('npm-q-list');
  if (npmQList) new IntersectionObserver(([e]) => { npmQueueVisible = e.isIntersecting; }, {threshold: 0.1}).observe(npmQList);
  const npmClose = null; /* removed: replaced by npm-back */

  const PLAY_PATH = 'M8 5v14l11-7z';
  const PAUSE_PATH = 'M6 19h4V5H6zm8-14v14h4V5z';
  let isPlaying = false;
  let lastTrackId = null;
  let endTimer = null;
  let skipTimes = [];
  let ctrlLocked = false;
  let lastProgressMs = 0, lastProgressTs = 0, lastDurationMs = 0, lastVolumePercent = 50;
  let lastTrackData = null;
  let npmIsOpen = false;
  let _npmOpenScrollY = 0;
  let npmQueueVisible = false;
  let npmLiked = false;
  let npWasDragging = false;
  let npFollowMode = false;
  let npAbsMode = false;
  let npDocked = false;
  let npJustUndocked = false;
  let npAutoDockedByScroll = false;
  let npPreAutoDocPos = null;
  let npPreScrollDock = null;
  let _npManuallyUndocked = false;
  let npmRafId = null;
  let npmSortKey = 'n', npmSortDir = 1, npmSearchQ = '', npmFilterArtist = '';
  let npmPageRows = [], npmRenderedCount = 0, npmIsAppending = false, npmSentinelObs = null;
  const NPM_BATCH = 40;
  let npmAlbumMode = 'count', npmArtistMode = 'count', npmYearMode = 'year';
  const npmExpandedGroups = new Set(), npmExpandedSubgroups = new Set();
  const npmHueCache = {}; // key: "artist|album" → hue 0-359 or null
  const SKIP_LIMIT = 5, SKIP_WINDOW = 20000, COOLDOWN = 6000;

  function fmtMs(ms){ return fmtDur(Math.floor(ms / 1000)); }

  let npProgRafId = null;
  function _npPillTick(){
    if (!lastDurationMs) return;
    npProg.style.width = (currentProgressMs() / lastDurationMs * 100) + '%';
    if (isPlaying) npProgRafId = requestAnimationFrame(_npPillTick);
  }
  function setPlaying(v){
    isPlaying = v;
    if (npPPIcon) npPPIcon.querySelector('path').setAttribute('d', v ? PAUSE_PATH : PLAY_PATH);
    if (npmPP2Icon) npmPP2Icon.querySelector('path').setAttribute('d', v ? PAUSE_PATH : PLAY_PATH);
    cancelAnimationFrame(npProgRafId);
    if (v) npProgRafId = requestAnimationFrame(_npPillTick);
    else npProgRafId = null;
  }
  function lockControls(){
    ctrlLocked = true;
    [npPrev, npPP, npNext, npmPrev2, npmPP2, npmNext2].forEach(b => { if (b){ b.disabled = true; b.style.opacity = '.35'; } });
    toast('Muitos skips seguidos! Aguarde alguns segundos para não sobrecarregar a API do Spotify.');
    setTimeout(() => {
      ctrlLocked = false; skipTimes = [];
      [npPrev, npPP, npNext, npmPrev2, npmPP2, npmNext2].forEach(b => { if (b){ b.disabled = false; b.style.opacity = ''; } });
    }, COOLDOWN);
  }
  function checkSkipRate(){
    const now = Date.now();
    skipTimes = skipTimes.filter(t => now - t < SKIP_WINDOW);
    skipTimes.push(now);
    if (skipTimes.length >= SKIP_LIMIT){ lockControls(); return false; }
    return true;
  }
  async function spCtrl(method, endpoint, body){
    try {
      const token = await spotifyUserToken(); if (!token) return null;
      const opts = {method, headers:{Authorization:`Bearer ${token}`}};
      if (body !== undefined){ opts.headers['Content-Type']='application/json'; opts.body=JSON.stringify(body); }
      const r = await fetch(`https://api.spotify.com/v1/me/player/${endpoint}`, opts);
      return r;
    } catch(e){ return null; }
  }
  function currentProgressMs(){ return isPlaying ? Math.min(lastProgressMs + (Date.now() - lastProgressTs), lastDurationMs) : lastProgressMs; }

  let nextQueuedTrack = null, prevTrackData = null, _npSkipPending = false;
  async function fetchQueue(){
    try {
      const token = await spotifyUserToken(); if (!token) return;
      const r = await fetch('https://api.spotify.com/v1/me/player/queue', {headers:{Authorization:`Bearer ${token}`}});
      if (!r.ok) return;
      const d = await r.json();
      nextQueuedTrack = d.queue && d.queue[0] ? d.queue[0] : null;
    } catch(e){}
  }
  function _npOptimisticTrack(track){
    _npSkipPending = true;
    prevTrackData = lastTrackData;
    npTrack.textContent = npmCleanTitle(track.name);
    npArtist.textContent = track.artists.map(a => a.name).join(', ');
    const imgs = track.album && track.album.images;
    if (imgs && imgs.length) npArt.style.backgroundImage = `url("${imgs[0].url}")`;
    lastTrackId = track.id;
    npmSyncPlayingRows();
    lastDurationMs = track.duration_ms;
    lastProgressMs = 0; lastProgressTs = Date.now();
    npProg.style.width = '0%';
    el.classList.add('np-fade');
    el.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('np-fade')));
    if (npmIsOpen) openNpPage(false);
  }
  let seekTimer = null, seekTargetPos = null, _seekTs = 0;
  function _applySeekBars(pos){
    if (!lastDurationMs) return;
    const pct = (pos / lastDurationMs * 100) + '%';
    npProg.style.transition = 'none';
    npProg.style.width = pct;
    if (npmPFill){ npmPFill.style.width = pct; }
    if (npmTCur) npmTCur.textContent = fmtMs(pos);
  }
  async function _execSeek(){
    const pos = seekTargetPos; seekTargetPos = null;
    try {
      const token = await spotifyUserToken(); if (!token) return;
      await fetch(`https://api.spotify.com/v1/me/player/seek?position_ms=${pos}`, {method:'PUT', headers:{Authorization:`Bearer ${token}`}});
      lastProgressMs = pos; lastProgressTs = Date.now();
    } catch(e){}
    requestAnimationFrame(() => { npProg.style.transition = ''; });
  }
  function spSeek(deltaMs){
    seekTargetPos = Math.round(Math.max(0, Math.min((seekTargetPos ?? currentProgressMs()) + deltaMs, lastDurationMs)));
    _seekTs = Date.now();
    lastProgressMs = seekTargetPos; lastProgressTs = _seekTs;
    _applySeekBars(seekTargetPos);
    clearTimeout(seekTimer);
    seekTimer = setTimeout(_execSeek, 300);
  }
  function spSeekTo(posMs){
    seekTargetPos = Math.round(Math.max(0, Math.min(posMs, lastDurationMs)));
    _seekTs = Date.now();
    lastProgressMs = seekTargetPos; lastProgressTs = _seekTs;
    _applySeekBars(seekTargetPos);
    clearTimeout(seekTimer);
    seekTimer = setTimeout(_execSeek, 300);
  }

  let volTimer = null, pendingVol = null;
  function spVolume(delta){
    pendingVol = Math.max(0, Math.min((pendingVol ?? lastVolumePercent) + delta, 100));
    clearTimeout(volTimer);
    volTimer = setTimeout(async () => {
      const vol = pendingVol; pendingVol = null;
      try {
        const token = await spotifyUserToken(); if (!token) return;
        await fetch(`https://api.spotify.com/v1/me/player/volume?volume_percent=${vol}`, {method:'PUT', headers:{Authorization:`Bearer ${token}`}});
        lastVolumePercent = vol;
      } catch(e){}
    }, 300);
  }

  /* ---- mini widget controls ---- */
  if (npPrev) npPrev.addEventListener('click', e => {
    e.stopPropagation(); if (ctrlLocked || !checkSkipRate()) return;
    if (currentProgressMs() >= 3000){
      spSeekTo(0);
    } else {
      if (!_npSkipPending && prevTrackData) _npOptimisticTrack(prevTrackData);
      spCtrl('POST', 'previous'); setTimeout(poll, 1300);
    }
  });
  if (npNext) npNext.addEventListener('click', e => {
    e.stopPropagation(); if (ctrlLocked || !checkSkipRate()) return;
    if (!_npSkipPending && nextQueuedTrack) _npOptimisticTrack(nextQueuedTrack);
    spCtrl('POST', 'next'); setTimeout(poll, 1300);
  });
  if (npPP) npPP.addEventListener('click', async e => {
    e.stopPropagation();
    if (ctrlLocked) return;
    if (isPlaying){
      const r = await spCtrl('PUT', 'pause');
      if (r && (r.status === 404 || r.status === 403)){ toast('Abra o Spotify em algum dispositivo primeiro.'); return; }
    } else {
      const ok = await spResumeOrTransfer(); if (!ok) return;
    }
    setPlaying(!isPlaying);
    setTimeout(poll, 1000);
  });
  el.addEventListener('click', () => { if (lastTrackId && !npWasDragging) openNpPage(); });

  /* ---- progress update RAF (modal) ---- */
  function npmTickProgress(){
    if (!npmIsOpen || !lastDurationMs) return;
    const prog = currentProgressMs();
    const pct = (prog / lastDurationMs * 100) + '%';
    if (npmPFill) npmPFill.style.width = pct;
    if (npmTCur) npmTCur.textContent = fmtMs(prog);
    if (npmTTot) npmTTot.textContent = fmtMs(lastDurationMs);
    npmRafId = requestAnimationFrame(npmTickProgress);
  }

  /* ---- progress bar click to seek ---- */
  if (npmPBar) npmPBar.addEventListener('click', e => {
    if (!lastDurationMs) return;
    const rect = npmPBar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    spSeekTo(Math.round(pct * lastDurationMs));
  });

  /* ---- header bar click + drag to seek ---- */
  if (npBar) {
    let _npBarDrag = false;
    const _npBarSeek = e => {
      if (!lastDurationMs) return;
      const rect = npBar.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      spSeekTo(Math.round(pct * lastDurationMs));
    };
    npBar.addEventListener('pointerdown', e => {
      if (!lastDurationMs) return;
      e.stopPropagation();
      _npBarDrag = true;
      npBar.setPointerCapture(e.pointerId);
      _npBarSeek(e);
    });
    npBar.addEventListener('pointermove', e => { if (_npBarDrag) _npBarSeek(e); });
    npBar.addEventListener('pointerup', () => { _npBarDrag = false; });
    npBar.addEventListener('pointercancel', () => { _npBarDrag = false; });
  }

  /* ---- modal controls ---- */
  const npmModeBtn = document.getElementById('npm-mode');
  let npmRepeatState = 'off';
  const _NPM_MODE_ICONS = {
    off:     `<path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>`,
    shuffle: `<path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>`,
    context: `<path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v5z"/>`,
    track:   `<path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v5zm-4-2v-5h-1l-2 1v1h1.5v3H13z"/>`
  };
  function npmUpdateModeBtn(shuffle, repeat) {
    if (!npmModeBtn) return;
    const mode = shuffle ? 'shuffle' : (repeat === 'context' ? 'context' : (repeat === 'track' ? 'track' : 'off'));
    npmModeBtn.dataset.mode = mode;
    npmModeBtn.classList.toggle('npm-mode--on', mode !== 'off');
    const ico = document.getElementById('npm-mode-icon');
    if (ico) ico.innerHTML = _NPM_MODE_ICONS[mode];
    const titles = { off:'Reprodução normal', shuffle:'Aleatório', context:'Repetir playlist', track:'Repetir música' };
    npmModeBtn.title = titles[mode] || 'Modo de reprodução';
  }
  if (npmModeBtn) npmModeBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    try {
      const token = await spotifyUserToken(); if (!token) return;
      const cur = npmModeBtn.dataset.mode || 'off';
      const ORDER = ['off','shuffle','context','track'];
      const next = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
      const nextShuffle = next === 'shuffle';
      const nextRepeat = next === 'context' ? 'context' : (next === 'track' ? 'track' : 'off');
      const curShuffle = cur === 'shuffle';
      const curRepeat = cur === 'context' ? 'context' : (cur === 'track' ? 'track' : 'off');
      npmRepeatState = nextRepeat;
      npmUpdateModeBtn(nextShuffle, nextRepeat);
      const shufBtn2 = document.getElementById('npm-shuf2');
      if (shufBtn2) shufBtn2.classList.toggle('npm-shuf-on', nextShuffle);
      if (nextShuffle !== curShuffle)
        await fetch(`https://api.spotify.com/v1/me/player/shuffle?state=${nextShuffle}`, {method:'PUT', headers:{Authorization:`Bearer ${token}`}});
      if (nextRepeat !== curRepeat)
        await fetch(`https://api.spotify.com/v1/me/player/repeat?state=${nextRepeat}`, {method:'PUT', headers:{Authorization:`Bearer ${token}`}});
    } catch(e){ toast('Erro ao alterar modo.'); }
  });
  const npmShuf2 = document.getElementById('npm-shuf2');
  if (npmShuf2) npmShuf2.addEventListener('click', async () => {
    try {
      const token = await spotifyUserToken(); if (!token) return;
      const next = !npmShuf2.classList.contains('npm-shuf-on');
      npmShuf2.classList.toggle('npm-shuf-on', next);
      await fetch(`https://api.spotify.com/v1/me/player/shuffle?state=${next}`, {method:'PUT', headers:{Authorization:`Bearer ${token}`}});
      setTimeout(fetchQueue, 400);
    } catch(e){ toast('Erro ao alterar aleatório.'); }
  });
  if (npmPrev2) npmPrev2.addEventListener('click', () => { if (ctrlLocked || !checkSkipRate()) return; spCtrl('POST', 'previous'); });
  if (npmNext2) npmNext2.addEventListener('click', () => { if (ctrlLocked || !checkSkipRate()) return; spCtrl('POST', 'next'); });
  if (npmBk15) npmBk15.addEventListener('click', () => spSeek(-15000));
  if (npmFw15) npmFw15.addEventListener('click', () => spSeek(15000));
  if (npmPP2) npmPP2.addEventListener('click', async () => {
    if (ctrlLocked) return;
    if (isPlaying){
      const r = await spCtrl('PUT', 'pause');
      if (r && (r.status === 404 || r.status === 403)){ toast('Abra o Spotify em algum dispositivo primeiro.'); return; }
    } else {
      const ok = await spResumeOrTransfer(); if (!ok) return;
    }
    setPlaying(!isPlaying);
    setTimeout(poll, 1000);
  });

  /* ---- save button ---- */
  function npmUpdateSaveFav(){
    if (!npmSaveFav) return;
    if (!STORE){ npmSaveFav.hidden = true; return; }
    npmSaveFav.hidden = false;
    if (npmSaveFav._prevHandler){ npmSaveFav.removeEventListener('click', npmSaveFav._prevHandler); npmSaveFav._prevHandler = null; }
    if (npmSfIcon) npmSfIcon.querySelector('path').setAttribute('d','M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z');
    if (npmSfLabel) npmSfLabel.textContent = 'Salvar';
    npmSaveFav.classList.remove('npm-is-fav');
    npmSaveFav.setAttribute('title', 'Salvar em playlist');
    const handler = () => { if (lastTrackData) npmShowPlaylistPicker(lastTrackData); };
    npmSaveFav._prevHandler = handler;
    npmSaveFav.addEventListener('click', handler);
  }

  /* ---- playlist picker ---- */
  let _npmPlSheet = null;
  let _npmPlRenderGrid = null;

  function npmShowPlaylistPicker(trackData){
    if (!_npmPlSheet){
      _npmPlSheet = document.createElement('div');
      _npmPlSheet.className = 'npm-pl-sheet';
      if (npmBg) npmBg.appendChild(_npmPlSheet);
    }
    _npmPlSheet.innerHTML = `
      <div class="npm-pl-inner">
        <div class="npm-pl-hdr">
          <span class="npm-pl-ttl">Salvar em playlist</span>
          <button class="npm-pl-x" type="button" aria-label="Fechar">${ICON.x}</button>
        </div>
        <div class="npm-pl-track-pill">${(()=>{const img=trackData.album&&trackData.album.images&&trackData.album.images[0]?trackData.album.images[0].url:''; return img?`<img class="npm-pl-track-img" src="${esc(img)}" alt="">`:'';})()}
          <div class="npm-pl-track-info">
            <span class="npm-pl-track-name">${esc(trackData.name||'')}</span>
            <span class="npm-pl-track-art">${esc((trackData.artists&&trackData.artists[0])?trackData.artists[0].name:'')}</span>
          </div>
        </div>
        <div class="npm-pl-search-wrap">
          <input class="npm-pl-search" type="search" placeholder="Buscar playlist…" autocomplete="off">
        </div>
        <div class="npm-pl-body"><div class="npm-pl-status">Carregando playlists…</div></div>
      </div>`;
    _npmPlSheet.hidden = false;
    requestAnimationFrame(() => _npmPlSheet.classList.add('npm-pl-on'));
    _npmPlSheet.querySelector('.npm-pl-x').addEventListener('click', npmHidePlSheet);
    _npmPlSheet.addEventListener('click', e => { if (e.target === _npmPlSheet) npmHidePlSheet(); });
    npmLoadPlaylists(trackData);
  }

  function npmHidePlSheet(){
    if (!_npmPlSheet) return;
    _npmPlSheet.classList.remove('npm-pl-on');
    setTimeout(() => { if (_npmPlSheet) _npmPlSheet.hidden = true; }, 280);
  }

  async function npmLoadPlaylists(trackData){
    const body = _npmPlSheet.querySelector('.npm-pl-body');
    const token = await spotifyUserToken();
    if (!token){
      body.innerHTML = `<div class="npm-pl-status">Faça login com o Spotify para salvar em playlist.<br><br><small>Use o botão de login do Spotify no painel.</small></div>`;
      return;
    }
    try {
      const lists = await npmFetchPlaylistsData();
      if (!lists || lists === NPM_PL_SCOPE_ERR || lists.err){
        body.innerHTML = `<div class="npm-pl-status">Erro ao carregar playlists.<br><small>${lists && lists.err ? esc(lists.err) : 'Tente novamente.'}</small></div>`;
        return;
      }
      const valid = lists.filter(pl => pl && pl.id);
      if (!valid.length){ body.innerHTML = `<div class="npm-pl-status">Nenhuma playlist encontrada.</div>`; return; }

      /* garante que temos o ID do usuário antes de filtrar */
      if (!npmMySpotifyId){
        try {
          const meR = await fetch('https://api.spotify.com/v1/me', {headers:{Authorization:`Bearer ${token}`}});
          if (meR.ok){ const meJ = await meR.json(); npmMySpotifyId = meJ.id || null; }
        } catch(e){}
      }
      if (!npmMySpotifyId) npmMySpotifyId = loadSpotifyOAuth()?.profile?.id || null;

      const isMine = pl => npmMySpotifyId && pl.owner && pl.owner.id === npmMySpotifyId;
      const plTot = pl => pl.tracks?.total ?? pl.items?.total ?? pl.total ?? null;
      /* mesma ordenação do painel direito: minhas primeiro, mais faixas primeiro, depois npmApplyOrder */
      let allMine = valid.filter(isMine);
      allMine.sort((a, b) => (plTot(b)||0) - (plTot(a)||0));
      allMine = npmApplyOrder(allMine);

      const renderGrid = (q) => {
        const mine = q ? allMine.filter(pl => (pl.name||'').toLowerCase().includes(q.toLowerCase())) : allMine;
        if (!mine.length){ body.innerHTML = `<div class="npm-pl-status">Nenhuma playlist sua encontrada${q ? ` para "${esc(q)}"` : ''}.</div>`; return; }
        body.innerHTML = `<div class="npm-pl-grid">${mine.map(pl => {
          const img = pl.images && pl.images[0] ? pl.images[0].url : '';
          const cnt = plTot(pl);
          const cntTxt = cnt != null ? `${cnt} faixa${cnt !== 1 ? 's' : ''}` : '';
          return `<div class="npm-pl-card" data-id="${esc(pl.id)}" data-name="${esc(pl.name||'')}">
            <div class="npm-pl-card-cover" ${img ? `style="background-image:url('${esc(img)}')"` : ''}></div>
            <div class="npm-pl-card-body">
              <div class="npm-pl-card-name">${esc(pl.name||'')}</div>
              ${cntTxt ? `<div class="npm-pl-card-cnt">${cntTxt}</div>` : ''}
            </div>
          </div>`;
        }).join('')}</div>`;
        body.querySelectorAll('.npm-pl-card').forEach(el => {
          el.addEventListener('click', () => npmSelectPlaylist(el.dataset.id, el.dataset.name, trackData, token));
        });
      };

      _npmPlRenderGrid = renderGrid;
      renderGrid('');
      const searchInp = _npmPlSheet.querySelector('.npm-pl-search');
      if (searchInp){
        searchInp.addEventListener('input', () => renderGrid(searchInp.value.trim()));
        searchInp.focus();
      }
    } catch(e){
      body.innerHTML = `<div class="npm-pl-status">Erro ao carregar playlists.<br><small>${esc(e.message)}</small></div>`;
    }
  }

  async function npmSelectPlaylist(playlistId, playlistName, trackData, token){
    const body = _npmPlSheet.querySelector('.npm-pl-body');
    body.innerHTML = `<div class="npm-pl-status">Verificando duplicatas…</div>`;
    try {
      const dup = await npmCheckPlaylistDup(token, playlistId, trackData);
      if (dup.exact){
        npmShowDupConfirm(body, `"${esc(trackData.name)}" já está nessa playlist.`, playlistId, playlistName, trackData, token);
      } else if (dup.similar){
        npmShowDupConfirm(body, `"${esc(dup.similar.name)}" por ${esc(dup.similar.artist)} parece ser a mesma música.`, playlistId, playlistName, trackData, token);
      } else {
        await npmDoSavePlaylist(playlistId, playlistName, trackData, token);
      }
    } catch(e){
      body.innerHTML = `<div class="npm-pl-status">Erro: ${esc(e.message)}<br><br><button class="npm-pl-btn-sec" type="button">Voltar</button></div>`;
      body.querySelector('.npm-pl-btn-sec')?.addEventListener('click', () => _npmPlRenderGrid?.(''));
    }
  }

  function npmShowDupConfirm(body, msg, playlistId, playlistName, trackData, token){
    body.innerHTML = `
      <div class="npm-pl-confirm">
        <p class="npm-pl-dup-msg">${msg}</p>
        <p class="npm-pl-dup-sub">Adicionar mesmo assim?</p>
        <div class="npm-pl-confirm-row">
          <button class="npm-pl-btn-sec" type="button">Voltar</button>
          <button class="npm-pl-btn-pri" type="button">Adicionar mesmo assim</button>
        </div>
      </div>`;
    body.querySelector('.npm-pl-btn-sec').addEventListener('click', () => _npmPlRenderGrid?.(''));
    body.querySelector('.npm-pl-btn-pri').addEventListener('click', () => npmDoSavePlaylist(playlistId, playlistName, trackData, token));
  }

  async function npmCheckPlaylistDup(token, playlistId, trackData){
    const id = trackData.id;
    const tName = (trackData.name || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
    const tArtist = (trackData.artists && trackData.artists[0] ? trackData.artists[0].name : '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
    let url = `https://api.spotify.com/v1/playlists/${playlistId}/items?fields=items(track(id,name,artists(name)),item(id,name,artists(name))),next&limit=100`;
    while (url){
      const r = await fetch(url, {headers: {Authorization: `Bearer ${token}`}});
      if (!r.ok) return {exact:false, similar:null};
      const j = await r.json();
      for (const item of (j.items || [])){
        const t = item && (item.item || item.track); if (!t) continue;
        if (t.id === id) return {exact:true, similar:null};
        const n = (t.name||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
        const a = (t.artists&&t.artists[0]?t.artists[0].name:'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
        const maxD = Math.max(2, Math.floor(tName.length * 0.15));
        if (npmEditDist(tName, n, maxD) <= maxD && (a.startsWith(tArtist.slice(0,4)) || tArtist.startsWith(a.slice(0,4))))
          return {exact:false, similar:{name:t.name, artist:t.artists&&t.artists[0]?t.artists[0].name:''}};
      }
      url = j.next || null;
    }
    return {exact:false, similar:null};
  }

  async function npmDoSavePlaylist(playlistId, playlistName, trackData, token){
    const body = _npmPlSheet.querySelector('.npm-pl-body');
    body.innerHTML = `<div class="npm-pl-status">Salvando…</div>`;
    try {
      const r = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/items`, {
        method:'POST', headers:{Authorization:`Bearer ${token}`,'Content-Type':'application/json'},
        body: JSON.stringify({uris:[`spotify:track:${trackData.id}`]})
      });
      if (!r.ok){
        const err = await r.json().catch(() => ({}));
        const msg = (err.error&&err.error.message)||'';
        const reason = (err.error&&err.error.reason)||'';
        if (r.status === 403){
          const oauthNow = loadSpotifyOAuth();
          const clientId = oauthNow?.client_id || loadSpotifyCreds?.()?.id;
          const scopeLine = oauthNow?.scope || '(não salvo — autorize novamente)';
          body.innerHTML = `<div class="npm-pl-status" style="text-align:left;padding:16px">
            <b>Erro 403 do Spotify</b><br>
            <small style="opacity:.8">Mensagem: ${esc(msg||'Forbidden')}</small><br>
            ${reason ? `<small style="opacity:.8">Razão: ${esc(reason)}</small><br>` : ''}
            <small style="opacity:.6;word-break:break-all;display:block;margin-top:4px">Playlist: ${esc(playlistId)}</small>
            <small style="opacity:.6;word-break:break-all;display:block">Track URI: spotify:track:${esc(trackData.id||'(null)')}</small>
            <small style="opacity:.6;word-break:break-all;display:block;margin-top:4px">Escopos:<br>${esc(scopeLine)}</small>
            <div style="display:flex;gap:8px;margin-top:14px">
              <button class="npm-pl-btn-sec" type="button" style="flex:1">Voltar</button>
              <button class="npm-pl-btn-pri" type="button" style="flex:1">Autorizar novamente</button>
            </div></div>`;
          body.querySelector('.npm-pl-btn-sec')?.addEventListener('click', () => _npmPlRenderGrid?.(''));
          body.querySelector('.npm-pl-btn-pri')?.addEventListener('click', () => { if (clientId) spotifyLoginForce(clientId); });
          return;
        }
        throw new Error(msg||`HTTP ${r.status}`);
      }
      /* also add to site catalog if not already there */
      const normK = s => (s||'').toLowerCase().trim();
      const artist = trackData.artists.map(a=>a.name).join(', ');
      const inCatalog = RAW0.some(row => normK(row[1])===normK(trackData.name) && normK(row[2])===normK(artist));
      if (!inCatalog){
        const sec = Math.round((trackData.duration_ms||0)/1000);
        const year = trackData.album&&trackData.album.release_date ? trackData.album.release_date.slice(0,4) : '';
        try { commitRows([...RAW0,[null,trackData.name,artist,trackData.album?trackData.album.name:'',sec,year]],true); } catch(_){}
      }
      npmHidePlSheet();
      toast(`Adicionado a "${playlistName}"!`);
    } catch(e){
      body.innerHTML = `<div class="npm-pl-status">${esc(e.message)}<br><br><button class="npm-pl-btn-sec" type="button">Fechar</button></div>`;
      body.querySelector('.npm-pl-btn-sec').addEventListener('click', npmHidePlSheet);
    }
  }

  async function npmDoRemoveFromPlaylist(playlistId, trackUri, onSuccess){
    const token = await spotifyUserToken();
    if (!token){ toast('Sem sessão do Spotify'); return; }
    try {
      const r = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/items`, {
        method: 'DELETE',
        headers: {Authorization:`Bearer ${token}`, 'Content-Type':'application/json'},
        body: JSON.stringify({tracks:[{uri: trackUri}]})
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      if (onSuccess) onSuccess();
    } catch(e){ toast('Não foi possível remover da playlist'); }
  }

  /* ---- fuzzy search helpers ---- */
  function npmEditDist(a, b, maxD){
    if (Math.abs(a.length - b.length) > maxD) return maxD + 1;
    let row = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++){
      let prev = i, minRow = prev;
      for (let j = 1; j <= b.length; j++){
        const cur = a[i-1] === b[j-1] ? row[j-1] : 1 + Math.min(row[j-1], row[j], prev);
        row[j-1] = prev; prev = cur; minRow = Math.min(minRow, cur);
      }
      row[b.length] = prev;
      if (minRow > maxD) return maxD + 1;
    }
    return row[b.length];
  }
  function npmFuzzyMatch(q, text){
    if (!q) return true;
    if (text.includes(q)) return true;
    const qWords = q.split(/\s+/);
    const tWords = text.split(/[\s\-·,.()/]+/).filter(Boolean);
    for (const qw of qWords){
      if (qw.length < 4){ if (!text.includes(qw)) return false; continue; }
      const maxD = qw.length <= 5 ? 1 : qw.length <= 8 ? 2 : 3;
      let found = false;
      for (const tw of tWords){
        if (npmEditDist(qw, tw, maxD) <= maxD){ found = true; break; }
      }
      if (!found) return false;
    }
    return true;
  }

  /* ---- lazy-render helpers ---- */
  function npmMakeTrowOuter(t, ri, hidden, sgId){
    const playing = lastTrackData && t.m && t.m.id && t.m.id === lastTrackId;
    const artist = t.bands[0]||''; const year = t.date ? t.date.slice(0,4) : '—';
    const dur = typeof fmtDur==='function' ? fmtDur(t.sec) : '';
    return `<tr class="npm-trow${playing?' npm-trow--playing':''}" data-ri="${ri}"${sgId?` data-sgid="${esc(sgId)}"`:''} ${hidden?' hidden':''}${t.m&&t.m.id?` data-tid="${esc(t.m.id)}"`:''}>
      <td class="npm-trow-n">${tPos(t)}</td>
      <td class="npm-trow-art"><div class="npm-trow-art-bg" data-artist="${esc(artist)}" data-album="${esc(t.album||'')}"></div></td>
      <td class="npm-col-nm"><div class="npm-trow-info"><span class="npm-trow-nm">${esc(t.title)}</span><span class="npm-trow-alb">${esc(t.album&&t.album!=='—'?t.album:'')}</span></div></td>
      <td class="npm-trow-ar">${esc(artist)}</td>
      <td class="npm-trow-yr">${year}</td>
      <td class="npm-trow-dur">${dur}</td>
    </tr>`;
  }

  function npmApplyCoversBatch(container){
    if (typeof getCover !== 'function') return;
    const root = container || npmBrowseList;
    root.querySelectorAll('.npm-trow-art-bg:not([data-cv])').forEach(bg => {
      bg.dataset.cv = '1';
      const artist = bg.dataset.artist, album = bg.dataset.album;
      if (!artist || !album) return;
      getCover(artist, album, url => {
        if (!url) return;
        bg.style.backgroundImage = `url("${url.replace(/"/g, '\\"')}")`;
        const hk = artist + '|' + album;
        if (npmHueCache[hk] !== undefined) return;
        npmHueCache[hk] = null;
        const img = new Image(); img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const c = document.createElement('canvas'); c.width = c.height = 16;
            c.getContext('2d').drawImage(img, 0, 0, 16, 16);
            const d = c.getContext('2d').getImageData(0, 0, 16, 16).data;
            const hist = new Float32Array(360);
            for (let i = 0; i < d.length; i += 4){
              const [r,g,b,a] = [d[i],d[i+1],d[i+2],d[i+3]]; if (a < 128) continue;
              const max = Math.max(r,g,b), min = Math.min(r,g,b), df = max - min;
              if (df < 20 || max < 30) continue;
              const sat = df / max; if (sat < 0.2) continue;
              let h;
              if (max===r) h=((g-b)/df%6)*60;
              else if (max===g) h=((b-r)/df+2)*60;
              else h=((r-g)/df+4)*60;
              h=((h%360)+360)%360;
              hist[Math.round(h)%360] += sat;
            }
            let best = -1, bestV = 0;
            for (let i = 0; i < 360; i++){
              const v = hist[(i+359)%360] + hist[i]*2 + hist[(i+1)%360];
              if (v > bestV){ bestV = v; best = i; }
            }
            npmHueCache[hk] = best >= 0 ? best : null;
          } catch(e){}
        };
        img.src = url;
      });
    });
  }

  function npmAppendBatch(){
    if (npmIsAppending) return;
    const start = npmRenderedCount, end = Math.min(start + NPM_BATCH, npmPageRows.length);
    if (start >= npmPageRows.length) return;
    npmIsAppending = true;
    const tmp = document.createElement('tbody');
    tmp.innerHTML = npmPageRows.slice(start, end).map((t, i) => npmMakeTrowOuter(t, start + i, false)).join('');
    const frag = document.createDocumentFragment();
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);
    const sentinel = npmBrowseList.querySelector('.npm-sentinel');
    if (sentinel) npmBrowseList.insertBefore(frag, sentinel);
    else npmBrowseList.appendChild(frag);
    npmRenderedCount = end;
    npmApplyCoversBatch();
    npmIsAppending = false;
  }

  function npmStartSentinel(){
    if (npmSentinelObs){ npmSentinelObs.disconnect(); npmSentinelObs = null; }
    const sentinel = document.createElement('tr');
    sentinel.className = 'npm-sentinel';
    sentinel.innerHTML = '<td colspan="6"></td>';
    npmBrowseList.appendChild(sentinel);
    npmSentinelObs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      npmAppendBatch();
      if (npmRenderedCount >= npmPageRows.length){
        npmSentinelObs.disconnect(); npmSentinelObs = null;
        sentinel.remove();
      }
    }, {rootMargin: '200px'});
    npmSentinelObs.observe(sentinel);
  }

  /* ---- catalog browser ---- */
  function npmBuildBrowseList(){
    if (!npmBrowseList) return;
    const _T = npmPlOverrideT || T;
    // popula/atualiza dropdown de gêneros
    if (npmFiltGenre) {
      const genres = [...new Set(_T.flatMap(t => getTrackGenreNames(t)))].sort((a, b) => a.localeCompare(b));
      const cur = npmFiltGenre.value;
      npmFiltGenre.innerHTML = '<option value="">Todos os gêneros</option>';
      genres.forEach(g => { const o = document.createElement('option'); o.value = g; o.textContent = g; npmFiltGenre.appendChild(o); });
      if (cur && genres.includes(cur)) npmFiltGenre.value = cur;
    }
    const q = npmSearchQ.toLowerCase();
    const selGenre = npmFiltGenre ? npmFiltGenre.value : '';
    let rows = _T.filter(t => {
      if (npmFilterArtist && !t.bands.some(b => b.toLowerCase() === npmFilterArtist.toLowerCase())) return false;
      if (selGenre && !getTrackGenreNames(t).includes(selGenre)) return false;
      if (q){
        const haystack = [t.title, t.bands.join(' '), t.album||''].join(' ').toLowerCase();
        if (!npmFuzzyMatch(q, haystack)) return false;
      }
      return true;
    });
    // pré-calcula hue único por álbum para garantir que faixas do mesmo álbum ficam coladas
    const _albumHueMap = {};
    if (npmSortKey === 'cor'){
      for (const k of Object.keys(npmHueCache)){
        const hue = npmHueCache[k];
        if (hue === null || hue === undefined) continue;
        const alb = k.includes('|') ? k.slice(k.indexOf('|') + 1).toLowerCase() : k.toLowerCase();
        if (_albumHueMap[alb] === undefined) _albumHueMap[alb] = hue;
      }
    }
    const _artistCountMap = {}, _yearCountMap = {}, _albumCountMap = {};
    _T.forEach(t => {
      const a = (t.bands[0]||'').toLowerCase();
      _artistCountMap[a] = (_artistCountMap[a]||0) + 1;
      const y = t.date ? t.date.slice(0,4) : '—';
      _yearCountMap[y] = (_yearCountMap[y]||0) + 1;
      const alb = (t.album||'').toLowerCase();
      _albumCountMap[alb] = (_albumCountMap[alb]||0) + 1;
    });
    rows = rows.slice().sort((a, b) => {
      let va, vb;
      if (npmSortKey === 'n'){ va = tPos(a); vb = tPos(b); }
      else if (npmSortKey === 'title'){ va = a.title.toLowerCase(); vb = b.title.toLowerCase(); }
      else if (npmSortKey === 'artist'){
        if (npmArtistMode === 'count'){
          const ca = _artistCountMap[(a.bands[0]||'').toLowerCase()]||0;
          const cb = _artistCountMap[(b.bands[0]||'').toLowerCase()]||0;
          if (ca !== cb) return (cb - ca) * npmSortDir;
          const ar1 = (a.bands[0]||'').toLowerCase(), ar2 = (b.bands[0]||'').toLowerCase();
          if (ar1 !== ar2) return ar1 < ar2 ? -1 : 1;
          const al1 = (a.album||'').toLowerCase(), al2 = (b.album||'').toLowerCase();
          if (al1 !== al2) return al1 < al2 ? -1 : 1;
          return ((a.m&&a.m.tn)||9999) - ((b.m&&b.m.tn)||9999) || a.n - b.n;
        } else { va = (a.bands[0]||'').toLowerCase(); vb = (b.bands[0]||'').toLowerCase(); }
      }
      else if (npmSortKey === 'year'){
        if (npmYearMode === 'count'){
          const ya = a.date ? a.date.slice(0,4) : '—', yb = b.date ? b.date.slice(0,4) : '—';
          const ca = _yearCountMap[ya]||0, cb = _yearCountMap[yb]||0;
          if (ca !== cb) return (cb - ca) * npmSortDir;
          if (ya !== yb) return ya < yb ? -npmSortDir : npmSortDir;
          const al1 = (a.album||'').toLowerCase(), al2 = (b.album||'').toLowerCase();
          if (al1 !== al2) return al1 < al2 ? -1 : 1;
          return ((a.m&&a.m.tn)||9999) - ((b.m&&b.m.tn)||9999) || a.n - b.n;
        } else { va = a.date || ''; vb = b.date || ''; }
      }
      else if (npmSortKey === 'sec'){ va = a.sec; vb = b.sec; }
      else if (npmSortKey === 'cor' && npmAlbumMode === 'alpha'){
        const al1 = (a.album||'').toLowerCase(), al2 = (b.album||'').toLowerCase();
        if (al1 !== al2){ va = al1; vb = al2; }
        else return ((a.m&&a.m.tn)||9999) - ((b.m&&b.m.tn)||9999) || a.n - b.n;
      }
      else if (npmSortKey === 'cor' && npmAlbumMode === 'count'){
        const ca = _albumCountMap[(a.album||'').toLowerCase()]||0;
        const cb = _albumCountMap[(b.album||'').toLowerCase()]||0;
        if (ca !== cb) return (cb - ca) * npmSortDir;
        const al1 = (a.album||'').toLowerCase(), al2 = (b.album||'').toLowerCase();
        if (al1 !== al2) return al1 < al2 ? -1 : 1;
        return ((a.m&&a.m.tn)||9999) - ((b.m&&b.m.tn)||9999) || a.n - b.n;
      }
      else if (npmSortKey === 'cor'){
        // hue por álbum já pré-calculado antes do sort (ver abaixo)
        const ha = _albumHueMap[(a.album||'').toLowerCase()];
        const hb = _albumHueMap[(b.album||'').toLowerCase()];
        const hasA = ha !== null && ha !== undefined;
        const hasB = hb !== null && hb !== undefined;
        if (!hasA && !hasB){ va = (a.album||'').toLowerCase(); vb = (b.album||'').toLowerCase(); }
        else if (!hasA) return npmSortDir;
        else if (!hasB) return -npmSortDir;
        else if (ha !== hb){ va = ha; vb = hb; }
        else {
          // mesmo hue (álbuns diferentes com cor igual): mantém álbuns juntos por nome
          const sameAlbum = (a.album||'') === (b.album||'');
          if (!sameAlbum){ va = (a.album||'').toLowerCase(); vb = (b.album||'').toLowerCase(); }
          else {
            const ta = (a.m && a.m.tn) || 9999, tb = (b.m && b.m.tn) || 9999;
            return ta !== tb ? ta - tb : a.n - b.n;
          }
        }
      }
      else { va = a.n; vb = b.n; }
      if (va < vb) return -npmSortDir;
      if (va > vb) return npmSortDir;
      return 0;
    });
    const hasFilter = !!(npmSearchQ || npmFilterArtist || selGenre);
    if (npmBrowseCount) { npmBrowseCount.textContent = hasFilter ? `${rows.length} de ${_T.length}` : (_T.length ? `${_T.length}` : ''); npmBrowseCount.hidden = !npmBrowseCount.textContent.trim(); }
    if (npmBrowseClear) npmBrowseClear.hidden = !hasFilter;
    if (!rows.length){ npmBrowseList.innerHTML = '<tr><td colspan="6" class="npm-browse-empty">Nenhuma faixa encontrada</td></tr>'; return; }

    const npmMakeTrow = npmMakeTrowOuter;

    const isGroupMode = ['artist','cor','year','sec'].includes(npmSortKey);
    if (isGroupMode){
      const getDurKey = s => s<180?'Curtas < 3min':s<300?'Normais 3–5min':s<480?'Longas 5–8min':'Épicas > 8min';
      const getKey = t => npmSortKey==='artist'?(t.bands[0]||'—'):npmSortKey==='year'?(t.date?t.date.slice(0,4):'—'):npmSortKey==='sec'?getDurKey(t.sec||0):(t.album||'—');
      const groups=[], groupMap=new Map();
      for (const t of rows){ const k=getKey(t); if(!groupMap.has(k)){groupMap.set(k,[]);groups.push(k);} groupMap.get(k).push(t); }
      const html=[];
      groups.forEach(key => {
        const tracks=groupMap.get(key), isOpen=npmExpandedGroups.has(key);
        let artArtist=(tracks[0].bands[0]||'');
        let artAlbum='', yearRange='', groupAr='', groupYr='';
        const cnt=tracks.length, cntLbl=`${cnt}`;

        if (npmSortKey==='artist'){
          // build album map sorted by count desc
          const albMap=new Map();
          tracks.forEach(t=>{const a=t.album||'—';if(!albMap.has(a))albMap.set(a,[]);albMap.get(a).push(t);});
          const albums=[...albMap.entries()].sort((a,b)=>b[1].length-a[1].length);
          artAlbum=albums[0][0];
          const years=tracks.map(t=>t.date?t.date.slice(0,4):'').filter(Boolean);
          if(years.length){const mn=Math.min(...years),mx=Math.max(...years);yearRange=mn===mx?String(mn):`${mn}–${mx}`;}
          const artistPlaying = tracks.some(t => t.m && t.m.id && t.m.id === lastTrackId);
          html.push(`<tr class="npm-group-row${isOpen?' npm-group-open':''}${artistPlaying?' npm-trow--playing':''}" data-gkey="${esc(key)}">
            <td class="npm-trow-n"><span class="npm-group-arr">▶</span></td>
            <td class="npm-trow-art"><div class="npm-trow-art-bg" data-artist="${esc(artArtist)}" data-album="${esc(artAlbum)}"></div></td>
            <td class="npm-col-nm"><div class="npm-trow-info"><span class="npm-group-label">${esc(key)}</span></div></td>
            <td class="npm-trow-ar">${yearRange}</td>
            <td class="npm-trow-yr"></td>
            <td class="npm-trow-dur">${cntLbl}</td>
          </tr>`);
          const singleAlbum = albums.length===1;
          albums.forEach(([albKey, albTracks])=>{
            const sgId=key+'|'+albKey;
            const isAlbOpen = isOpen && (singleAlbum || npmExpandedSubgroups.has(sgId));
            const albAr = albTracks[0].bands[0]||'';
            const albYr = albTracks[0].date?albTracks[0].date.slice(0,4):'';
            const albPlaying = albTracks.some(t => t.m && t.m.id && t.m.id === lastTrackId);
            if(!singleAlbum){
              html.push(`<tr class="npm-subgroup-row${isAlbOpen?' npm-group-open':''}${albPlaying?' npm-trow--playing':''}" data-gkey="${esc(key)}" data-sgid="${esc(sgId)}"${isOpen?'':' hidden'}>
                <td class="npm-trow-n npm-subgroup-indent"><span class="npm-group-arr">▶</span></td>
                <td class="npm-trow-art"><div class="npm-trow-art-bg" data-artist="${esc(albAr)}" data-album="${esc(albKey)}"></div></td>
                <td class="npm-col-nm"><div class="npm-trow-info"><span class="npm-group-label">${esc(albKey)}</span></div></td>
                <td class="npm-trow-ar">${esc(albAr)}</td>
                <td class="npm-trow-yr">${albYr}</td>
                <td class="npm-trow-dur">${albTracks.length}</td>
              </tr>`);
            }
            albTracks.forEach(t=>html.push(npmMakeTrow(t,rows.indexOf(t),!isAlbOpen,sgId)));
          });
        } else {
          if (npmSortKey==='cor'){
            artAlbum=key; groupAr=esc(artArtist);
            groupYr=tracks[0].date?tracks[0].date.slice(0,4):'';
          }
          if (npmSortKey==='year'){
            const albMap=new Map();
            tracks.forEach(t=>{const a=t.album||'—';if(!albMap.has(a))albMap.set(a,[]);albMap.get(a).push(t);});
            const topAlb=[...albMap.entries()].sort((a,b)=>b[1].length-a[1].length)[0];
            artAlbum=topAlb[0];
            artArtist=topAlb[1][0].bands[0]||artArtist;
          }
          const hasPhoto=npmSortKey==='cor'||npmSortKey==='year';
          const durSymMap={'Curtas < 3min':'▂','Normais 3–5min':'▄','Longas 5–8min':'▆','Épicas > 8min':'█'};
          const artEl=hasPhoto
            ?`<div class="npm-trow-art-bg" data-artist="${esc(artArtist)}" data-album="${esc(artAlbum)}"></div>`
            :npmSortKey==='sec'&&durSymMap[key]
              ?`<div class="npm-dur-symbol">${durSymMap[key]}</div>`
              :'';
          const tdAr=npmSortKey==='cor'?groupAr:''; const tdYr=npmSortKey==='cor'?(groupYr||''):'';
          const groupPlaying = tracks.some(t => t.m && t.m.id && t.m.id === lastTrackId);
          html.push(`<tr class="npm-group-row${isOpen?' npm-group-open':''}${groupPlaying?' npm-trow--playing':''}" data-gkey="${esc(key)}">
            <td class="npm-trow-n"><span class="npm-group-arr">▶</span></td>
            <td class="npm-trow-art">${artEl}</td>
            <td class="npm-col-nm"><div class="npm-trow-info"><span class="npm-group-label">${esc(key)}</span></div></td>
            <td class="npm-trow-ar">${tdAr}</td>
            <td class="npm-trow-yr">${tdYr}</td>
            <td class="npm-trow-dur">${cntLbl}</td>
          </tr>`);
          tracks.forEach(t=>html.push(npmMakeTrow(t,rows.indexOf(t),!isOpen)));
        }
      });
      npmBrowseList.innerHTML = html.join('');

      // artist group toggle → show/hide sub-groups (or tracks if single album)
      npmBrowseList.querySelectorAll('.npm-group-row').forEach(row => {
        row.addEventListener('click', () => {
          const key=row.dataset.gkey, isOpen=row.classList.toggle('npm-group-open');
          if(isOpen) npmExpandedGroups.add(key); else npmExpandedGroups.delete(key);
          if(npmSortKey==='artist'){
            npmBrowseList.querySelectorAll(`.npm-subgroup-row[data-gkey="${CSS.escape(key)}"]`).forEach(tr=>{tr.hidden=!isOpen;});
            npmBrowseList.querySelectorAll(`.npm-trow[data-sgid]`).forEach(tr=>{
              const sgId=tr.dataset.sgid||''; if(!sgId.startsWith(key+'|')) return;
              if(!isOpen){ tr.hidden=true; return; } // fechou artista → esconde todas as faixas
              const subRow=npmBrowseList.querySelector(`.npm-subgroup-row[data-sgid="${CSS.escape(sgId)}"]`);
              tr.hidden = subRow ? !subRow.classList.contains('npm-group-open') : false;
            });
          } else {
            npmBrowseList.querySelectorAll('.npm-trow[data-ri]').forEach(tr=>{
              const ri=parseInt(tr.dataset.ri); const t=rows[ri]; if(!t||getKey(t)!==key) return;
              tr.hidden=!isOpen;
            });
          }
        });
      });

      // album sub-group toggle → show/hide tracks
      npmBrowseList.querySelectorAll('.npm-subgroup-row').forEach(row=>{
        row.addEventListener('click', e=>{
          e.stopPropagation();
          const sgId=row.dataset.sgid, isOpen=row.classList.toggle('npm-group-open');
          if(isOpen) npmExpandedSubgroups.add(sgId); else npmExpandedSubgroups.delete(sgId);
          npmBrowseList.querySelectorAll(`.npm-trow[data-sgid="${CSS.escape(sgId)}"]`).forEach(tr=>{tr.hidden=!isOpen;});
        });
      });

      npmBrowseList.querySelectorAll('.npm-trow').forEach(el => {
        el.addEventListener('click', e => { e.stopPropagation(); npmShowRowMenu(e, rows[parseInt(el.dataset.ri)]); });
      });
    } else {
      if (npmSentinelObs){ npmSentinelObs.disconnect(); npmSentinelObs = null; }
      const scrollEl = npmBrowseList.closest('[id]');
      if (scrollEl) scrollEl.scrollTop = 0;
      npmPageRows = rows;
      npmRenderedCount = 0;
      npmBrowseList.innerHTML = '';
      npmAppendBatch();
      if (npmPageRows.length > NPM_BATCH) npmStartSentinel();
    }
    if (isGroupMode) npmApplyCoversBatch();
    /* disable sort headers when only 1 unique album or artist */
    const hdrRow = document.getElementById('npm-browse-cols-hdr');
    if (hdrRow){
      const uniqueAlbums  = new Set(_T.map(t => t.album  || '')).size;
      const uniqueArtists = new Set(_T.map(t => (t.bands && t.bands[0]) || '')).size;
      hdrRow.querySelector('[data-sort="cor"]')   ?.classList.toggle('npm-col-sort-disabled', uniqueAlbums  <= 1);
      hdrRow.querySelector('[data-sort="artist"]')?.classList.toggle('npm-col-sort-disabled', uniqueArtists <= 1);
    }
  }

  async function npmPlayTrack(id){
    const token = await spotifyUserToken(); if (!token) return;
    await spPlayWithFallback(token, {uris:[`spotify:track:${id}`]}, false,
      `https://open.spotify.com/track/${id}`, 'Tocando…');
  }

  async function npmQueueTrack(id){
    try {
      const token = await spotifyUserToken(); if (!token) return;
      await fetch(`https://api.spotify.com/v1/me/player/queue?uri=${encodeURIComponent('spotify:track:' + id)}`, {method:'POST', headers:{Authorization:`Bearer ${token}`}});
      toast('Adicionada à fila!');
    } catch(e){ toast('Não foi possível adicionar à fila'); }
  }

  function npmHideRowMenu(){ if (npmRowMenu) npmRowMenu.hidden = true; }

  function npmShowRowMenu(e, t){
    e.stopPropagation();
    if (!npmRowMenu) return;
    const hasId = !!(t.m && t.m.id);
    const icon = {
      play: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
      queue: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z"/></svg>',
      filter: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/></svg>',
      copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>'
    };
    const artist = t.bands[0] || '';
    const saveIco = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>';
    const trashIco = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
    const items = [];
    if (hasId) items.push(`<button class="npm-rmenu-btn" data-action="play">${icon.play} Tocar agora</button>`);
    if (hasId) items.push(`<button class="npm-rmenu-btn" data-action="queue">${icon.queue} Adicionar à fila</button>`);
    if (hasId) items.push(`<div class="npm-rmenu-sep"></div>`);
    if (hasId) items.push(`<button class="npm-rmenu-btn" data-action="save-to-pl">${saveIco} Salvar em playlist</button>`);
    if (hasId && state.playlistIds) items.push(`<button class="npm-rmenu-btn npm-rmenu-btn--warn" data-action="remove-from-pl">${trashIco} Remover desta playlist</button>`);
    if (hasId && (artist || state.playlistIds)) items.push(`<div class="npm-rmenu-sep"></div>`);
    items.push(`<button class="npm-rmenu-btn" data-action="copy-name">${icon.copy} Copiar nome</button>`);
    if (artist) items.push(`<button class="npm-rmenu-btn" data-action="filter-artist">${icon.filter} Ver só ${esc(artist)}</button>`);
    npmRowMenu.innerHTML = items.join('');
    npmRowMenu.hidden = false;

    // position near click, keep inside viewport
    const W = window.innerWidth, H = window.innerHeight;
    const mw = 180, mh = npmRowMenu.offsetHeight || 160;
    const x = Math.min(e.clientX, W - mw - 8);
    const y = e.clientY + mh > H - 8 ? e.clientY - mh : e.clientY + 4;
    npmRowMenu.style.left = x + 'px';
    npmRowMenu.style.top = y + 'px';

    npmRowMenu.querySelectorAll('.npm-rmenu-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        npmHideRowMenu();
        const act = btn.dataset.action;
        if (act === 'play') npmPlayTrack(t.m.id);
        else if (act === 'queue') npmQueueTrack(t.m.id);
        else if (act === 'save-to-pl'){
          const td = {id: t.m.id, name: t.title, artists: t.bands.map(b => ({name: b})), duration_ms: (t.sec||0)*1000};
          npmShowPlaylistPicker(td);
        } else if (act === 'remove-from-pl'){
          if (t.m && t.m.id){
            const plId = state.playlistSpId || (npmPlData && _plFilterName && (npmPlData.find(p => p.name === _plFilterName) || {}).id) || null;
            if (!plId){ toast('ID da playlist não encontrado; reanalise a playlist'); return; }
            npmDoRemoveFromPlaylist(plId, `spotify:track:${t.m.id}`, () => {
              state.playlistIds.delete(t.m.id);
              npmBuildBrowseList();
              toast(`"${t.title}" removida da playlist`);
            });
          }
        } else if (act === 'copy-name'){
          const txt = `${t.title} — ${t.bands.join(', ')}`;
          navigator.clipboard && navigator.clipboard.writeText(txt).then(() => toast('Nome copiado!')).catch(() => toast('Não foi possível copiar'));
        } else if (act === 'filter-artist'){
          npmFilterArtist = artist;
          if (npmFiltArtist) npmFiltArtist.value = artist;
          npmBuildBrowseList();
        }
      });
    });
  }

  document.addEventListener('click', e => {
    if (npmRowMenu && !npmRowMenu.hidden && !npmRowMenu.contains(e.target)) npmHideRowMenu();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && npmRowMenu && !npmRowMenu.hidden){ npmHideRowMenu(); } });

  function npmUpdateSortUI(){
    npmSortBtns.forEach(b => {
      const active = b.dataset.sort === npmSortKey;
      b.classList.toggle('npm-sort-active', active);
      b.classList.toggle('npm-sort-desc', active && npmSortDir === -1);
    });
    const tbl = document.getElementById('npm-browse-table');
    if (tbl) tbl.classList.toggle('npm-sort-sec', npmSortKey === 'sec');
  }
  const npmSortModePop = document.getElementById('npm-sort-mode-pop');
  const npmSortModesCfg = {
    cor:    { title: 'Ordenação — Álbum',   get: ()=>npmAlbumMode,  set: v=>{npmAlbumMode=v;},  opts: [{ key:'cor',   lbl:'Por cor da capa'},{ key:'alpha', lbl:'Alfabética'},{ key:'count', lbl:'Por quantidade'}] },
    artist: { title: 'Ordenação — Artista', get: ()=>npmArtistMode, set: v=>{npmArtistMode=v;}, opts: [{ key:'alpha', lbl:'Alfabética'},     { key:'count', lbl:'Por quantidade'}] },
    year:   { title: 'Ordenação — Ano',     get: ()=>npmYearMode,   set: v=>{npmYearMode=v;},   opts: [{ key:'year',  lbl:'Cronológica'},     { key:'count', lbl:'Por quantidade'}] }
  };
  function npmShowSortModePop(e, sortKey){
    const cfg = npmSortModesCfg[sortKey];
    if (!cfg || !npmSortModePop) return;
    npmSortModePop.innerHTML =
      `<div class="npm-smp-title">${cfg.title}</div>` +
      cfg.opts.map(o => `<button class="npm-smp-btn${cfg.get()===o.key?' npm-smp-active':''}" data-mode="${o.key}"><span class="npm-smp-dot"></span>${o.lbl}</button>`).join('');
    npmSortModePop.hidden = false;
    const pw = npmSortModePop.offsetWidth, ph = npmSortModePop.offsetHeight;
    npmSortModePop.style.left = Math.min(e.clientX, innerWidth - pw - 8) + 'px';
    npmSortModePop.style.top  = Math.min(e.clientY + 8, innerHeight - ph - 8) + 'px';
    npmSortModePop.querySelectorAll('.npm-smp-btn').forEach(btn => {
      btn.addEventListener('click', ev => {
        ev.stopPropagation();
        cfg.set(btn.dataset.mode);
        npmSortModePop.hidden = true;
        npmBuildBrowseList();
      });
    });
  }
  npmSortBtns.forEach(btn => {
    btn.addEventListener('click', e => {
      if (btn.dataset.sort === npmSortKey){
        npmSortDir *= -1;
      } else {
        npmSortKey = btn.dataset.sort;
        npmSortDir = parseInt(btn.dataset.dir) || 1;
      }
      npmUpdateSortUI();
      npmBuildBrowseList();
    });
    btn.addEventListener('contextmenu', e => {
      if (!npmSortModesCfg[btn.dataset.sort]) return;
      e.preventDefault();
      e.stopPropagation();
      npmShowSortModePop(e, btn.dataset.sort);
    });
  });
  document.addEventListener('click', e => {
    if (npmSortModePop && !npmSortModePop.hidden && !npmSortModePop.contains(e.target)) npmSortModePop.hidden = true;
  });
  document.addEventListener('keydown', e => { if (e.key==='Escape' && npmSortModePop && !npmSortModePop.hidden) npmSortModePop.hidden = true; });
  if (npmBrowseClear) npmBrowseClear.addEventListener('click', () => {
    npmSearchQ = ''; npmFilterArtist = '';
    if (npmSearchInp) npmSearchInp.value = '';
    if (npmFiltArtist) npmFiltArtist.value = '';
    if (npmFiltGenre) npmFiltGenre.value = '';
    npmBuildBrowseList();
  });
  if (npmSearchInp) npmSearchInp.addEventListener('input', () => { npmSearchQ = npmSearchInp.value.trim(); npmBuildBrowseList(); });
  if (npmFiltArtist) npmFiltArtist.addEventListener('change', () => { npmFilterArtist = npmFiltArtist.value; npmBuildBrowseList(); npmFiltArtist.blur(); });
  if (npmFiltGenre) npmFiltGenre.addEventListener('change', () => { npmBuildBrowseList(); npmFiltGenre.blur(); });
  if (npmBrowseList) npmBrowseList.addEventListener('click', e => {
    const row = e.target.closest('.npm-trow');
    if (!row) return;
    const ri = +row.dataset.ri;
    const t = npmPageRows[ri];
    if (!t) return;
    npmShowRowMenu(e, t);
  });

  /* ---- copy / open ---- */
  if (npmCopyNm) npmCopyNm.addEventListener('click', () => {
    const txt = lastTrackData ? `${lastTrackData.name} — ${lastTrackData.artists.map(a=>a.name).join(', ')}` : npTrack.textContent;
    navigator.clipboard && navigator.clipboard.writeText(txt).then(() => toast('Nome copiado!')).catch(() => toast('Não foi possível copiar'));
  });
  if (npmCopyLk) npmCopyLk.addEventListener('click', () => {
    const url = lastTrackData && lastTrackData.external_urls && lastTrackData.external_urls.spotify;
    if (!url){ toast('Link não disponível'); return; }
    navigator.clipboard && navigator.clipboard.writeText(url).then(() => toast('Link copiado!')).catch(() => toast('Não foi possível copiar'));
  });

  /* ---- queue fetch ---- */
  async function npmFetchQueue(silent = false){
    if (!npmQList) return;
    if (!silent) npmQList.innerHTML = '<span class="npm-q-loading">Carregando…</span>';
    try {
      const token = await spotifyUserToken(); if (!token){ npmQList.innerHTML = '<span class="npm-q-empty">Sem autenticação</span>'; return; }
      const r = await fetch('https://api.spotify.com/v1/me/player/queue', {headers:{Authorization:`Bearer ${token}`}});
      if (!r.ok){ npmQList.innerHTML = '<span class="npm-q-empty">Fila indisponível</span>'; return; }
      const d = await r.json();
      const next5 = (d.queue || []).slice(0, 5);
      if (!next5.length){ npmQList.innerHTML = '<span class="npm-q-empty">Fila vazia</span>'; return; }
      npmQList.innerHTML = next5.map((t, i) => {
        const img = t.album && t.album.images && t.album.images.length ? t.album.images[t.album.images.length - 1].url : '';
        const artists = t.artists.map(a => a.name).join(', ');
        return `<div class="npm-q-item">
          <span class="npm-q-num">${i + 1}</span>
          <div class="npm-q-art"${img ? ` style="background-image:url('${img}')"` : ''}></div>
          <div class="npm-q-info">
            <span class="npm-q-track">${esc(t.name)}</span>
            <span class="npm-q-artist">${esc(artists)}</span>
          </div>
        </div>`;
      }).join('');
    } catch(e){ npmQList.innerHTML = '<span class="npm-q-empty">Erro ao carregar fila</span>'; }
  }

  /* ---- catalog section ---- */
  function npmCleanTitle(name){
    if (!name) return name;
    return name
      .replace(/\s*\([^)]*(?:remaster|deluxe|edition|box\s*set|bonus|single\s+version|radio\s+edit|anniversary|expanded|special)[^)]*\)/gi, '')
      .replace(/\s*[-–—]\s*(?:remaster|deluxe|edition|bonus|single\s+version|radio\s+edit|anniversary|expanded|special).*/gi, '')
      .trim();
  }

  function npmUpdateCatalog(track){
    if (!npmCat || !track) return;
    const artistName = track.artists[0].name;
    const artistLower = artistName.toLowerCase();
    const artistTracks = T.filter(t => t.bands.some(b => b.toLowerCase() === artistLower));
    const cleanedName = npmCleanTitle(track.name || '').toLowerCase();
    const exactTrack =
      (track.id ? T.find(t => t.m && t.m.id && t.m.id === track.id) : null) ||
      T.find(t =>
        t.bands.some(b => b.toLowerCase() === artistLower) &&
        npmCleanTitle(t.title).toLowerCase() === cleanedName
      );
    const displayArtist = artistTracks.length > 0
      ? (artistTracks[0].bands.find(b => b.toLowerCase() === artistLower) || artistName)
      : artistName;
    const nTracks = artistTracks.length;
    const inCatalog = !!exactTrack;
    const hasArtist = nTracks > 0;

    let html = `<div class="npm-cat-ttl">No catálogo</div><div class="npm-cat-row">`;
    if (inCatalog){
      html += `<div class="npm-cat-item npm-cat-yes"><svg class="npm-cat-ic" viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg><span>Faixa #${exactTrack.n} do catálogo</span></div>`;
    } else {
      html += `<div class="npm-cat-item npm-cat-no"><svg class="npm-cat-ic" viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg><span>Faixa fora do catálogo</span></div>`;
    }
    if (hasArtist){
      html += `<div class="npm-cat-item"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="opacity:.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg><span>${nTracks} ${nTracks === 1 ? 'faixa' : 'faixas'} de ${esc(displayArtist)} no catálogo</span></div>`;
      html += `<button class="npm-cat-filter-btn" data-artist="${esc(displayArtist)}">Filtrar por artista →</button>`;
    } else {
      html += `<div class="npm-cat-item npm-cat-no"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="opacity:.5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg><span>${esc(displayArtist)} não está no catálogo</span></div>`;
    }
    html += `</div>`;
    npmCat.innerHTML = html;

    const filterBtn = npmCat.querySelector('.npm-cat-filter-btn');
    if (filterBtn){
      filterBtn.addEventListener('click', () => {
        closeNpPage();
        if (typeof showTab === 'function') showTab('painel');
        if (typeof clearFilters === 'function') clearFilters();
        if (typeof toggle === 'function') toggle('band', displayArtist);
      });
    }
    if (exactTrack && npmAlbum2){
      const catYear = exactTrack.date ? exactTrack.date.slice(0, 4) : '';
      const catAlbum = exactTrack.album && exactTrack.album !== '—' ? exactTrack.album : (track.album ? npmCleanTitle(track.album.name) : '');
      npmAlbum2.textContent = catAlbum + (catYear ? ' · ' + catYear : '');
    }
    npmUpdateSaveFav();
  }

  /* ---- spotify playlists view ---- */
  let npmPlData = null, npmPlCacheTs = 0, npmPlDetailId = null, npmPlDetailTracks = null, npmPlPlayIdx = -1, npmRightView = 'list';
  let npmPlOverrideT = null, npmPlOverrideImgs = {};
  let npmMySpotifyId = null;
  let npmCurrentPlayCtx = null;
  function npmUpdatePlPlayingState(ctxUri){
    if (ctxUri === npmCurrentPlayCtx) return;
    npmCurrentPlayCtx = ctxUri;
    if (!npmPlListView) return;
    npmPlListView.querySelectorAll('.npm-pl-row--playing,.npm-pl-card--playing').forEach(r => r.classList.remove('npm-pl-row--playing','npm-pl-card--playing'));
    if (!ctxUri || !ctxUri.startsWith('spotify:playlist:')) return;
    const matchId = ctxUri.slice('spotify:playlist:'.length);
    const row = npmPlListView.querySelector(`.npm-pl-row[data-id="${matchId}"],.npm-pl-card[data-id="${matchId}"]`);
    if (row) row.classList.add(row.classList.contains('npm-pl-card') ? 'npm-pl-card--playing' : 'npm-pl-row--playing');
  }
  const NPM_VIEW_KEY = 'catalogo-musical:npm-view-mode';
  let npmViewMode = (() => { try { return localStorage.getItem(NPM_VIEW_KEY) || 'list'; } catch(e){ return 'list'; } })();
  const NPM_ORDER_KEY = 'catalogo-musical:npm-playlist-order';
  let npmPlOrder = (() => { try { return JSON.parse(localStorage.getItem(NPM_ORDER_KEY)||'null'); } catch(e){ return null; } })();
  function npmSavePlOrder(ids){ npmPlOrder = ids; try { localStorage.setItem(NPM_ORDER_KEY, JSON.stringify(ids)); } catch(e){} }
  function npmApplyOrder(items){
    if (!npmPlOrder || !npmPlOrder.length) return items;
    const idx = {};
    npmPlOrder.forEach((id, i) => idx[id] = i);
    return items.slice().sort((a, b) => {
      const ia = idx[a.__cat ? NPM_CAT_ID : a.id];
      const ib = idx[b.__cat ? NPM_CAT_ID : b.id];
      if (ia === undefined && ib === undefined) return 0;
      if (ia === undefined) return 1;
      if (ib === undefined) return -1;
      return ia - ib;
    });
  }
  function npmSetViewMode(mode){
    npmViewMode = mode;
    try { localStorage.setItem(NPM_VIEW_KEY, mode); } catch(e){}
    const btnList = document.getElementById('npm-vt-list');
    const btnGrid = document.getElementById('npm-vt-grid');
    if (btnList) btnList.classList.toggle('npm-vt-btn--active', mode === 'list');
    if (btnGrid) btnGrid.classList.toggle('npm-vt-btn--active', mode === 'grid');
    if (npmPlData) npmShowPlList();
  }
  document.getElementById('npm-vt-list')?.addEventListener('click', () => npmSetViewMode('list'));
  document.getElementById('npm-vt-grid')?.addEventListener('click', () => npmSetViewMode('grid'));
  /* aplica estado inicial dos botões conforme preferência salva */
  if (npmViewMode === 'grid'){
    document.getElementById('npm-vt-list')?.classList.remove('npm-vt-btn--active');
    document.getElementById('npm-vt-grid')?.classList.add('npm-vt-btn--active');
  }

  const NPM_PL_SCOPE_ERR = Symbol('scope');
  async function npmFetchPlaylistsData(){
    let token; try { token = await spotifyUserToken(); } catch(e) { return {err: `token: ${e.message}`}; }
    if (!token) return null;
    const now = Date.now();
    if (npmPlData && now - npmPlCacheTs < 5 * 60 * 1000) return npmPlData;
    try {
      /* dispara /me em paralelo para obter o ID do usuário */
      const mePromise = npmMySpotifyId ? null :
        fetch('https://api.spotify.com/v1/me', {headers:{Authorization:`Bearer ${token}`}}).catch(() => null);
      let pls = [], url = 'https://api.spotify.com/v1/me/playlists?limit=50';
      while (url){
        const r = await fetch(url, {headers:{Authorization:`Bearer ${token}`}});
        if (r.status === 403) return NPM_PL_SCOPE_ERR;
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const j = await r.json(); pls = pls.concat(j.items||[]); url = j.next;
      }
      if (mePromise){
        try {
          const meR = await mePromise;
          if (meR && meR.ok){ const meJ = await meR.json(); npmMySpotifyId = meJ.id || null; }
        } catch(e){}
      }
      npmPlData = pls; npmPlCacheTs = Date.now(); return pls;
    } catch(e){ return {err: e.message || String(e)}; }
  }

  async function npmFetchPlTracks(plId){
    let token; try { token = await spotifyUserToken(); } catch(e){ return null; }
    if (!token) return null;
    const tracks = [];
    const tryEndpoint = async (base) => {
      let url = `${base}?limit=100`;
      while (url){
        const r = await fetch(url, {headers:{Authorization:`Bearer ${token}`}});
        if (r.status === 403) return 403;
        if (!r.ok) return null;
        const j = await r.json();
        for (const it of (j.items||[])){
          const tr = it.item || it.track;
          if (tr && tr.id){ tr._addedAt = it.added_at || null; tr._plIdx = tracks.length; tracks.push(tr); }
        }
        url = j.next;
      }
      return 200;
    };
    try {
      const status = await tryEndpoint(`https://api.spotify.com/v1/playlists/${plId}/items`);
      if (status === 403) return {forbidden: true};
      if (status === null) return null;
    } catch(e){ return null; }
    return tracks;
  }

  const npmPlPanel = document.getElementById('npm-playlists-panel');
  const npmPlListView = document.getElementById('npm-pl-list-view');
  const npmPlDetailView = document.getElementById('npm-pl-detail-view');
  const npmPlDhCover = document.getElementById('npm-pl-dh-cover');
  const npmPlDhName = document.getElementById('npm-pl-dh-name');
  const npmPlDhCount = document.getElementById('npm-pl-dh-count');
  const npmPlTracksEl = document.getElementById('npm-pl-tracks');
  const npmPlBack = document.getElementById('npm-pl-back');
  const npmPlPlayAll = document.getElementById('npm-pl-play-all');
  const npmPlShuffle = document.getElementById('npm-pl-shuffle');

  /* ---- drag-to-reorder (iOS homescreen style) ---- */
  (function npmInitPlDrag(){
    if (!npmPlListView) return;
    let ghost = null, srcEl = null, holdTimer = null;
    let oX = 0, oY = 0;
    let active = false;
    let lastTargetEl = null;
    let didDrag = false;

    function itemSel(){ return npmViewMode === 'grid' ? '.npm-pl-card' : '.npm-pl-row'; }
    function allItems(){ return [...npmPlListView.querySelectorAll(itemSel())]; }

    function snapRects(els){ return els.map(el => ({ el, rect: el.getBoundingClientRect() })); }

    function flipAnimate(before, after){
      before.forEach(({ el, rect: r0 }) => {
        const r1 = after.find(x => x.el === el)?.rect;
        if (!r1) return;
        const dx = r0.left - r1.left, dy = r0.top - r1.top;
        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        el.style.transition = 'none';
        el.style.transform = `translate(${dx}px,${dy}px)`;
        el.getBoundingClientRect();
        el.style.transition = 'transform .18s ease';
        el.style.transform = '';
      });
    }

    function activate(el, cx, cy){
      active = true;
      didDrag = false;
      srcEl = el;
      const rect = el.getBoundingClientRect();
      oX = cx - rect.left;
      oY = cy - rect.top;

      ghost = el.cloneNode(true);
      ghost.classList.add('npm-drag-ghost-el');
      ghost.style.left  = rect.left + 'px';
      ghost.style.top   = rect.top  + 'px';
      ghost.style.width = rect.width + 'px';
      ghost.style.height= rect.height + 'px';
      document.body.appendChild(ghost);

      el.classList.add('npm-drag-src');
      npmPlListView.classList.add('npm-drag-active');
      navigator.vibrate && navigator.vibrate(30);
    }

    function deactivate(commit){
      if (!active) return;
      active = false;

      const rect = srcEl.getBoundingClientRect();
      ghost.style.transition = 'left .18s ease, top .18s ease, transform .18s ease, opacity .15s .05s';
      ghost.style.left    = rect.left + 'px';
      ghost.style.top     = rect.top  + 'px';
      ghost.style.transform = 'scale(1)';
      ghost.style.opacity = '0';
      setTimeout(() => { ghost?.remove(); ghost = null; }, 220);

      srcEl.classList.remove('npm-drag-src');
      npmPlListView.classList.remove('npm-drag-active');
      allItems().forEach(el => { el.style.transition = ''; el.style.transform = ''; });

      if (commit){
        const ids = allItems().map(el => el.dataset.id || NPM_CAT_ID);
        npmSavePlOrder(ids);
      }
      srcEl = null; lastTargetEl = null; didDrag = false;
    }

    npmPlListView.addEventListener('pointerdown', e => {
      const item = e.target.closest(itemSel());
      if (!item || item.dataset.foreign) return;
      if (e.target.closest('.npm-pl-open-btn')) return;
      clearTimeout(holdTimer);
      const cx = e.clientX, cy = e.clientY;
      holdTimer = setTimeout(() => { activate(item, cx, cy); }, e.pointerType === 'mouse' ? 100 : 260);
    });

    npmPlListView.addEventListener('pointermove', e => {
      if (!active) {
        if (holdTimer && (Math.abs(e.movementX) > 6 || Math.abs(e.movementY) > 6)){
          clearTimeout(holdTimer); holdTimer = null;
        }
        return;
      }
      e.preventDefault();
      didDrag = true;

      ghost.style.left = (e.clientX - oX) + 'px';
      ghost.style.top  = (e.clientY - oY) + 'px';

      const gRect = ghost.getBoundingClientRect();
      const gCX = gRect.left + gRect.width  / 2;
      const gCY = gRect.top  + gRect.height / 2;

      let nearest = null, minD = Infinity;
      allItems().filter(el => el !== srcEl).forEach(el => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(gCX - (r.left + r.width/2), gCY - (r.top + r.height/2));
        if (d < minD){ minD = d; nearest = el; }
      });

      if (nearest && nearest !== lastTargetEl){
        if (lastTargetEl) {
          const rL = lastTargetEl.getBoundingClientRect();
          const dL = Math.hypot(gCX - (rL.left + rL.width/2), gCY - (rL.top + rL.height/2));
          if (dL - minD < 28) return;
        }
        lastTargetEl = nearest;
        const before = snapRects(allItems().filter(el => el !== srcEl));
        const items = allItems();
        const srcIdx = items.indexOf(srcEl);
        const tgtIdx = items.indexOf(nearest);
        if (tgtIdx > srcIdx) nearest.after(srcEl); else nearest.before(srcEl);
        const after = snapRects(allItems().filter(el => el !== srcEl));
        flipAnimate(before, after);
      }
    }, { passive: false });

    document.addEventListener('pointerup', e => {
      clearTimeout(holdTimer); holdTimer = null;
      if (!active) return;
      deactivate(true);
      if (didDrag) {
        const suppress = ev => { ev.stopImmediatePropagation(); npmPlListView.removeEventListener('click', suppress, true); };
        npmPlListView.addEventListener('click', suppress, { capture: true, once: true });
      }
    });

    document.addEventListener('pointercancel', () => {
      clearTimeout(holdTimer); holdTimer = null;
      if (active) deactivate(false);
    });
  })();
  /* ---- fim drag-to-reorder ---- */

  async function npmBuildPlaylistsView(){
    if (!npmPlListView) return;
    const browseHdr = document.getElementById('npm-browse-hdr');
    const browseScroll = document.getElementById('npm-browse-scroll');
    const catBackBar = document.getElementById('npm-catalog-back-bar');
    if (browseHdr) browseHdr.hidden = true;
    if (browseScroll) browseScroll.hidden = true;
    if (catBackBar) catBackBar.hidden = true;
    if (npmPlPanel) npmPlPanel.hidden = false;
    if (npmPlDetailView) npmPlDetailView.hidden = true;
    npmPlListView.hidden = false;
    npmRightView = 'list';
    if (npmPlData){ npmShowPlList(); return; }
    npmPlListView.innerHTML = npmBuildCatalogCard() + '<p class="npm-pl-state" id="npm-pl-sp-state" style="padding:8px 16px;text-align:left;border-top:1px solid hsla(var(--h),40%,55%,.1);margin:4px 0 0">Carregando playlists do Spotify…</p>';
    const setSpState = (html, isHtml = false) => { const el = document.getElementById('npm-pl-sp-state'); if (el) isHtml ? (el.innerHTML = html) : (el.textContent = html); };
    try {
      let token;
      try { token = await spotifyUserToken(); } catch(e) { token = null; }
      if (!token){
        setSpState('Conta Spotify não conectada.<br><button class="pbtn" type="button" id="npm-pl-conn-btn" style="margin-top:8px;display:inline-block;font-size:var(--fs-xs);padding:4px 10px">Conectar ao Spotify</button>', true);
        document.getElementById('npm-pl-conn-btn')?.addEventListener('click', () => openPlaylistAuthModal(null, null));
        return;
      }
      const pls = await npmFetchPlaylistsData();
      if (pls === NPM_PL_SCOPE_ERR){
        setSpState('Sua conta Spotify precisa ser reconectada para acessar playlists.<br><button class="pbtn" type="button" id="npm-pl-reauth-btn" style="margin-top:8px;display:inline-block;font-size:var(--fs-xs);padding:4px 10px">Reconectar ao Spotify</button>', true);
        document.getElementById('npm-pl-reauth-btn')?.addEventListener('click', () => { clearSpotifyOAuth(); renderSpAccountBar(); openPlaylistAuthModal(null, null); });
        return;
      }
      if (pls && pls.err){ setSpState(`Erro: ${pls.err}`); return; }
      if (!pls || !pls.length){ setSpState('Nenhuma playlist encontrada.'); return; }
      npmShowPlList();
    } catch(e){ setSpState(`Erro: ${e.message || String(e)}`); }
  }

  const NPM_CAT_ID = '__catalog__';
  function npmBuildCatalogCard(){
    const _st = readStore();
    const count = _st ? _st.rows.length : (window.BY_PLAYLIST?.length || (typeof T !== 'undefined' ? T.length : 0));
    const _fOn = !!window._syncPlFilterName;
    const _badge = _fOn ? '' : ' <span class="pp-active-badge">No painel agora</span>';
    const _vt = _fOn ? `<button class="npm-pl-analyze-btn pp-ver-tudo-btn" type="button" aria-label="Ver catálogo inteiro no painel">Ver tudo</button>` : '';
    return `<div class="npm-pl-row npm-pl-catalog" data-catalog="1">
      <div class="npm-pl-cover"><img src="img/logo.png" class="npm-cat-logo-img" alt=""><span class="npm-eq-anim"><i></i><i></i><i></i><i></i></span></div>
      <div class="npm-pl-info"><div class="npm-pl-name">Catálogo${_badge}</div><div class="npm-pl-cnt">${count} músicas</div></div>
      ${_vt}<button class="npm-pl-open-btn" type="button"><svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
    </div>`;
  }

  function npmNavBackToList(){
    const browseHdr = document.getElementById('npm-browse-hdr');
    const browseScroll = document.getElementById('npm-browse-scroll');
    const catBackBar = document.getElementById('npm-catalog-back-bar');
    const catBackBtn = document.getElementById('npm-catalog-back');
    if (browseHdr) browseHdr.hidden = true;
    if (browseScroll) browseScroll.hidden = true;
    if (catBackBar) catBackBar.hidden = true;
    if (catBackBtn) catBackBtn.textContent = '← Playlists';
    const _ab = catBackBar && catBackBar.querySelector('.npm-analyze-detail-btn'); if (_ab) _ab.hidden = true;
    if (npmPlOverrideT){ npmPlOverrideT = null; npmPlOverrideImgs = {}; npmPlDetailId = null; npmFilterArtist = ''; if (npmFiltArtist) npmFiltArtist.value = ''; if (npmSearchInp){ npmSearchQ = ''; npmSearchInp.value = ''; } }
    if (npmPlPanel) npmPlPanel.hidden = false;
    if (npmPlListView) npmPlListView.hidden = false;
    if (npmPlDetailView) npmPlDetailView.hidden = true;
    npmRightView = 'list';
  }

  function npmOpenCatalog(){
    const browseHdr = document.getElementById('npm-browse-hdr');
    const browseScroll = document.getElementById('npm-browse-scroll');
    const catBackBar = document.getElementById('npm-catalog-back-bar');
    const _abCat = catBackBar && catBackBar.querySelector('.npm-analyze-detail-btn'); if (_abCat) _abCat.hidden = true;
    if (catBackBar) catBackBar.hidden = false;
    if (browseHdr) browseHdr.hidden = false;
    if (browseScroll) browseScroll.hidden = false;
    if (npmPlPanel) npmPlPanel.hidden = true;
    if (npmIsOpen) history.pushState({npmOpen: true, npmView: 'catalog'}, '', '#ouvindo-agora');
    npmRightView = 'catalog';
    npmBuildBrowseList();
  }

  function npmShowPlList(){
    if (!npmPlListView) return;
    const myId = npmMySpotifyId || loadSpotifyOAuth()?.profile?.id || '';
    const _stNow = readStore();
    const catalogTot = _stNow ? _stNow.rows.length : (window.BY_PLAYLIST?.length || (typeof T !== 'undefined' ? T.length : 0));
    const activePlName = window._syncPlFilterName || null;
    const filterOn = !!activePlName;
    const plTot = pl => pl.__cat ? pl._tot : (pl.items?.total ?? pl.tracks?.total ?? pl.total ?? 0);
    const catObj = {__cat: true, id: NPM_CAT_ID, _tot: catalogTot};
    const allItems = [catObj, ...(npmPlData || [])];
    const _isItemMine = pl => pl.__cat || !myId || pl.owner?.id === myId;
    const restItems = (npmPlData || []);
    if (!npmPlOrder || !npmPlOrder.length) {
      const _mine = restItems.filter(_isItemMine).sort((a, b) => plTot(b) - plTot(a));
      const _foreign = restItems.filter(pl => !_isItemMine(pl)).sort((a, b) => plTot(b) - plTot(a));
      allItems.length = 0; allItems.push(catObj, ..._mine, ..._foreign);
    } else {
      const _kSet = new Set(npmPlOrder);
      const _pi = {}; npmPlOrder.forEach((id, i) => _pi[id] = i);
      // mine conhecidas: respeitam a ordem salva por drag
      const _kMine = restItems.filter(pl => _kSet.has(pl.id) && _isItemMine(pl)).sort((a, b) => (_pi[a.id]??Infinity)-(_pi[b.id]??Infinity));
      // mine novas (não estavam na ordem salva): vão logo após o catálogo
      const _nMine = restItems.filter(pl => !_kSet.has(pl.id) && _isItemMine(pl)).sort((a, b) => plTot(b) - plTot(a));
      // bloqueadas: sempre por nº de faixas, ordem salva ignorada
      const _foreign = restItems.filter(pl => !_isItemMine(pl)).sort((a, b) => plTot(b) - plTot(a));
      allItems.length = 0; allItems.push(catObj, ..._kMine, ..._nMine, ..._foreign);
    }
    const _plHdr = document.getElementById('npm-pl-panel-hdr');
    if (_plHdr) {
      _plHdr.textContent = filterOn
        ? `${activePlName} · ${typeof T !== 'undefined' ? T.length : 0} músicas`
        : `Catálogo · ${catalogTot} músicas`;
    }
    if (npmViewMode === 'grid'){
      const html = allItems.map(pl => {
        const isCat = pl.__cat;
        const img = isCat ? 'img/logo.png' : (pl.images && pl.images.length ? pl.images[0].url : '');
        const name = isCat ? 'Catálogo' : pl.name;
        const tot = isCat ? catalogTot : plTot(pl);
        const isMine = isCat || !myId || pl.owner?.id === myId;
        const isPlaying = isCat ? false : (npmCurrentPlayCtx === `spotify:playlist:${pl.id}`);
        const foreignAttr = isMine ? '' : ' data-foreign="1"';
        const coverStyle = (!isCat && img) ? `background-image:url('${esc(img)}')` : '';
        const coverInner = isCat ? `<img src="img/logo.png" class="npm-cat-logo-img" alt="">` : '';
        let cardActionBtn;
        if (isCat) {
          cardActionBtn = filterOn
            ? `<button class="npm-pl-analyze-btn npm-pl-analyze-btn--card pp-ver-tudo-btn" type="button">Ver tudo</button>`
            : '';
        } else {
          cardActionBtn = isMine ? `<button class="npm-pl-analyze-btn npm-pl-analyze-btn--card" type="button" aria-label="Analisar esta playlist no painel">Analisar</button>` : '';
        }
        const isActive = !isCat && activePlName && pl.name === activePlName;
        const activeBadge = isCat
          ? (filterOn ? '' : ' <span class="pp-active-badge">No painel agora</span>')
          : (isActive ? ' <span class="pp-active-badge">No painel agora</span>' : '');
        return `<div class="npm-pl-card${isCat?' npm-pl-catalog':''}${isMine?'':' npm-pl-card--foreign'}${isPlaying?' npm-pl-card--playing':''}"
          data-id="${esc(pl.id||NPM_CAT_ID)}" data-name="${esc(name)}" data-tot="${tot}" data-img="${esc(img)}" data-catalog="${isCat?'1':''}"${foreignAttr}>
          <div class="npm-pl-card-cover"${coverStyle?` style="${coverStyle}"`:''}>${coverInner}<span class="npm-eq-anim"><i></i><i></i><i></i><i></i></span></div>
          <div class="npm-pl-card-body">
            <div class="npm-pl-card-name">${esc(name)}${isMine?'':'<span class="npm-pl-lock">🔒</span>'}${activeBadge}</div>
            <div class="npm-pl-card-cnt">${tot} faixas</div>
            ${cardActionBtn}
          </div>
        </div>`;
      }).join('');
      npmPlListView.innerHTML = `<div class="npm-pl-grid">${html}</div>`;
    } else {
      const html = allItems.map(pl => {
        if (pl.__cat) return npmBuildCatalogCard();
        const img = pl.images && pl.images.length ? pl.images[0].url : '';
        const tot = plTot(pl);
        const isMine = !myId || pl.owner?.id === myId;
        const foreignAttr = isMine ? '' : ' data-foreign="1"';
        const lockBadge = isMine ? '' : '<span class="npm-pl-lock" title="Playlist de outro usuário — acesso restrito no modo de desenvolvimento">🔒</span>';
        const isPlaying = npmCurrentPlayCtx === `spotify:playlist:${pl.id}`;
        const rowAnalyzeBtn = isMine ? `<button class="npm-pl-analyze-btn" type="button" aria-label="Analisar no painel" title="Analisar no Painel">Analisar</button>` : '';
        const isActive = activePlName && pl.name === activePlName;
        const activeBadge = isActive ? ' <span class="pp-active-badge">No painel agora</span>' : '';
        return `<div class="npm-pl-row${isMine?'':' npm-pl-row--foreign'}${isPlaying?' npm-pl-row--playing':''}" data-id="${esc(pl.id)}" data-name="${esc(pl.name)}" data-tot="${tot}" data-img="${esc(img)}"${foreignAttr}>
          <div class="npm-pl-cover"${img?` style="background-image:url('${esc(img)}')"`:''} ><span class="npm-eq-anim"><i></i><i></i><i></i><i></i></span></div>
          <div class="npm-pl-info"><div class="npm-pl-name">${esc(pl.name)}${lockBadge}${activeBadge}</div><div class="npm-pl-cnt">${tot} faixas · de ${esc(pl.owner?.display_name||pl.owner?.id||'?')}</div></div>
          ${rowAnalyzeBtn}
          <button class="npm-pl-open-btn" type="button" aria-label="Ver faixas"><svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
        </div>`;
      }).join('');
      npmPlListView.innerHTML = html;
    }
  }

  async function npmOpenPlaylist(id, name, img, total){
    npmPlDetailId = id; npmPlPlayIdx = -1; npmRightView = 'detail';
    if (npmIsOpen) history.pushState({npmOpen: true, npmView: 'detail'}, '', '#ouvindo-agora');
    /* show browse area with loading state */
    const browseHdr = document.getElementById('npm-browse-hdr');
    const browseScroll = document.getElementById('npm-browse-scroll');
    const catBackBar = document.getElementById('npm-catalog-back-bar');
    const catBackBtn = document.getElementById('npm-catalog-back');
    if (catBackBtn) catBackBtn.textContent = `← ${name}`;
    // Adicionar botão "Analisar" na barra de retorno da playlist
    let _existingAnalyzeBtn = catBackBar && catBackBar.querySelector('.npm-analyze-detail-btn');
    if (catBackBar && !_existingAnalyzeBtn){
      _existingAnalyzeBtn = document.createElement('button');
      _existingAnalyzeBtn.className = 'pbtn npm-analyze-detail-btn';
      _existingAnalyzeBtn.type = 'button';
      _existingAnalyzeBtn.style.cssText = 'font:600 var(--fs-xs) var(--body);padding:4px 12px;margin-left:auto;flex-shrink:0';
      _existingAnalyzeBtn.textContent = 'Analisar';
      catBackBar.appendChild(_existingAnalyzeBtn);
    }
    if (_existingAnalyzeBtn){
      _existingAnalyzeBtn.hidden = false;
      _existingAnalyzeBtn.onclick = () => npmAnalyzePlaylistInPanel(id, name);
    }
    if (catBackBar) catBackBar.hidden = false;
    if (browseHdr) browseHdr.hidden = false;
    if (browseScroll) browseScroll.hidden = false;
    if (npmPlPanel) npmPlPanel.hidden = true;
    if (npmBrowseList) npmBrowseList.innerHTML = '<tr><td colspan="6" class="npm-browse-empty">Carregando faixas…</td></tr>';
    const tracks = await npmFetchPlTracks(id);
    if (!tracks){
      if (npmBrowseList) npmBrowseList.innerHTML = '<tr><td colspan="6" class="npm-browse-empty">Erro ao carregar faixas.</td></tr>';
      return;
    }
    if (tracks.forbidden){
      if (npmBrowseList) npmBrowseList.innerHTML = `<tr><td colspan="6" class="npm-browse-empty" style="padding:20px 16px;line-height:1.6">
        🔒 Sem acesso às faixas desta playlist.<br>
        <span style="font-size:var(--fs-xs);opacity:.7">Playlist privada de outro usuário. Para acessar, adicione o criador ao painel do Spotify Developer, ou converta a playlist para pública.</span>
      </td></tr>`;
      return;
    }
    if (!tracks.length){
      if (npmBrowseList) npmBrowseList.innerHTML = '<tr><td colspan="6" class="npm-browse-empty">Nenhuma faixa encontrada.</td></tr>';
      return;
    }
    npmOpenSpPlaylistBrowse(tracks);
  }

  function npmOpenSpPlaylistBrowse(spTracks){
    const imgs = {};
    npmPlOverrideT = spTracks.map((t, i) => {
      const ia = t.album && t.album.images;
      if (ia && ia.length) imgs[i] = ia[ia.length - 1].url;
      return {
        n: i + 1,
        title: t.name || '',
        bands: t.artists ? t.artists.map(a => a.name) : ['—'],
        album: t.album ? (t.album.name || '—') : '—',
        date: t.album ? (t.album.release_date || '') : '',
        sec: t.duration_ms ? Math.round(t.duration_ms / 1000) : 0,
        m: { id: t.id, spotifyUri: t.uri, aid: [] }
      };
    });
    npmPlOverrideImgs = imgs;
    npmBuildBrowseList();
    requestAnimationFrame(() => {
      if (!npmBrowseList) return;
      npmBrowseList.querySelectorAll('.npm-trow').forEach(row => {
        const ri = parseInt(row.dataset.ri);
        const imgUrl = npmPlOverrideImgs[ri];
        if (!imgUrl) return;
        const bg = row.querySelector('.npm-trow-art-bg');
        if (bg && !bg.dataset.cv){ bg.style.backgroundImage = `url('${imgUrl}')`; bg.dataset.cv = '1'; }
      });
    });
  }

  function npmRenderPlTracks(){
    if (!npmPlTracksEl || !npmPlDetailTracks) return;
    if (!npmPlDetailTracks.length){ npmPlTracksEl.innerHTML = '<p class="npm-pl-state" style="padding:16px">Nenhuma faixa.</p>'; return; }
    const hdr = `<table class="npm-browse-table" style="table-layout:fixed;width:100%"><thead><tr>
      <th class="npm-col-n">#</th>
      <th class="npm-col-art">Álbum</th>
      <th class="npm-col-nm">Música</th>
      <th class="npm-col-ar">Artista</th>
      <th class="npm-col-yr">Ano</th>
      <th class="npm-col-dur">Dur</th>
    </tr></thead><tbody>`;
    const rows = npmPlDetailTracks.map((t, i) => {
      const playing = npmPlPlayIdx === i;
      const artists = t.artists && t.artists.length ? t.artists.map(a => esc(a.name)).join(', ') : '';
      const dur = t.duration_ms ? fmtMs(t.duration_ms) : '';
      const imgs = t.album && t.album.images;
      const img = imgs && imgs.length ? imgs[imgs.length - 1].url : '';
      const year = t.album && t.album.release_date ? t.album.release_date.slice(0, 4) : '—';
      return `<tr class="npm-trow${playing?' npm-trow--playing':''}" data-idx="${i}" data-uri="${esc(t.uri||'')}">
        <td class="npm-trow-n">${i+1}</td>
        <td class="npm-trow-art"><div class="npm-trow-art-bg"${img?` style="background-image:url('${esc(img)}')"`:''}></div></td>
        <td class="npm-col-nm"><div class="npm-trow-info"><span class="npm-trow-nm">${esc(t.name||'')}</span><span class="npm-trow-alb">${esc(t.album&&t.album.name?t.album.name:'')}</span></div></td>
        <td class="npm-trow-ar">${esc(artists)}</td>
        <td class="npm-trow-yr">${year}</td>
        <td class="npm-trow-dur">${dur}</td>
      </tr>`;
    }).join('');
    npmPlTracksEl.innerHTML = hdr + rows + '</tbody></table>';
  }

  /* retorna id do device ativo, ou 1º disponível, ou null se nenhum */
  async function spGetDeviceId(token){
    try {
      const r = await fetch('https://api.spotify.com/v1/me/player/devices', {headers:{Authorization:`Bearer ${token}`}});
      if (!r.ok) return null;
      const {devices=[]} = await r.json();
      const active = devices.find(d => d.is_active);
      return (active || devices[0] || null)?.id ?? null;
    } catch(e){ return null; }
  }

  /* aplica shuffle e faz PUT play; se 404 sem device tenta com device_id;
     se ainda falhar: abre o app via URI scheme, aguarda virar device ativo
     e manda o play via API; se app não instalado, abre o web player */
  async function spPlayWithFallback(token, body, shuffle, fallbackUrl, successMsg){
    const headers = {Authorization:`Bearer ${token}`, 'Content-Type':'application/json'};
    const shufBtn = document.getElementById('npm-shuf2');
    const alreadyShuffling = shufBtn ? shufBtn.classList.contains('npm-shuf-on') : false;
    if (shuffle !== alreadyShuffling)
      await fetch(`https://api.spotify.com/v1/me/player/shuffle?state=${shuffle}`, {method:'PUT', headers:{Authorization:`Bearer ${token}`}}).catch(()=>{});

    let r = await fetch('https://api.spotify.com/v1/me/player/play', {method:'PUT', headers, body:JSON.stringify(body)}).catch(()=>null);
    if (r && r.ok){ toast(successMsg); setTimeout(poll, 1500); return; }

    if (r && r.status === 404){
      /* sem device ativo — tenta pegar um já disponível */
      const devId = await spGetDeviceId(token);
      if (devId){
        r = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${devId}`, {method:'PUT', headers, body:JSON.stringify(body)}).catch(()=>null);
        if (r && r.ok){ toast(successMsg); setTimeout(poll, 1500); return; }
      }

      /* nenhum device disponível → abre o app do Spotify via URI scheme */
      toast('Abrindo no Spotify…');
      const m = fallbackUrl.match(/open\.spotify\.com\/(playlist|track|album|artist)\/([^?#/]+)/);
      const appUri = m ? `spotify:${m[1]}:${m[2]}` : 'spotify:';
      window.location.href = appUri;

      /* aguarda o app abrir e se registrar como device (~2,5s) */
      await new Promise(res => setTimeout(res, 2500));

      if (document.hidden){
        /* app abriu e tomou o foco → tenta o play agora */
        const newDevId = await spGetDeviceId(token);
        if (newDevId){
          r = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${newDevId}`, {method:'PUT', headers, body:JSON.stringify(body)}).catch(()=>null);
          if (r && r.ok){ window.focus(); setTimeout(poll, 1500); return; }
        }
      } else {
        /* app não instalado → abre o web player */
        window.open(fallbackUrl, '_blank');
      }
      return;
    }
    toast('Erro ao iniciar reprodução.');
  }

  async function npmPlayContext(contextUri, shuffle){
    const token = await spotifyUserToken(); if (!token) return;
    const plId = contextUri.startsWith('spotify:playlist:') ? contextUri.split(':')[2] : null;
    const fallback = plId ? `https://open.spotify.com/playlist/${plId}` : 'https://open.spotify.com/';
    await spPlayWithFallback(token, {context_uri: contextUri}, shuffle, fallback,
      shuffle ? 'Aleatório iniciado ✓' : 'Playlist iniciada ✓');
    if (shuffle) setTimeout(async () => {
      const btn = document.getElementById('npm-shuf2');
      if (btn && !btn.classList.contains('npm-shuf-on')) {
        try { const t = await spotifyUserToken(); if (t) { await fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true`, {method:'PUT', headers:{Authorization:`Bearer ${t}`}}); btn.classList.add('npm-shuf-on'); } } catch(e){}
      }
    }, 600);
  }

  async function npmPlayCatalogTracks(shuffle){
    const allTracks = typeof T !== 'undefined' ? T : [];
    let uris = allTracks.map(t => t.m && (t.m.spotifyUri || (t.m.id && `spotify:track:${t.m.id}`))).filter(Boolean);
    if (!uris.length){ toast('Nenhuma faixa com URI do Spotify no catálogo.'); return; }
    if (shuffle) uris = uris.slice().sort(() => Math.random() - 0.5);
    const token = await spotifyUserToken(); if (!token) return;
    await spPlayWithFallback(token, {uris: uris.slice(0, 100)}, shuffle, 'https://open.spotify.com/',
      shuffle ? 'Aleatório iniciado ✓' : 'Catálogo iniciado ✓');
    if (shuffle) setTimeout(async () => {
      const btn = document.getElementById('npm-shuf2');
      if (btn && !btn.classList.contains('npm-shuf-on')) {
        try { const t = await spotifyUserToken(); if (t) { await fetch(`https://api.spotify.com/v1/me/player/shuffle?state=true`, {method:'PUT', headers:{Authorization:`Bearer ${t}`}}); btn.classList.add('npm-shuf-on'); } } catch(e){}
      }
    }, 600);
  }

  async function npmPlayFromPl(uri, idx){
    const token = await spotifyUserToken(); if (!token) return;
    await spPlayWithFallback(token,
      {context_uri:`spotify:playlist:${npmPlDetailId}`, offset:{uri}}, false,
      `https://open.spotify.com/playlist/${npmPlDetailId}`, 'Tocando…');
    npmPlPlayIdx = idx; npmRenderPlTracks();
  }

  /* ---- open / close page ---- */
  const npmBack = document.getElementById('npm-back');
  const npmMobTabs = document.querySelectorAll('.npm-mtab');
  const npmLeftCol = document.getElementById('npm-left');
  const npmRightCol = document.getElementById('npm-right');

  function openNpPage(pushState = true){
    if (!npmBg) return;
    const wasOpen = npmIsOpen;
    npmIsOpen = true;
    if (!wasOpen) _npmOpenScrollY = window.scrollY;
    if (pushState && !wasOpen) history.pushState({npmOpen: true}, '', '#ouvindo-agora');
    if (!wasOpen) document.body.classList.add('npm-page-open');
    /* populate from stored data */
    const track = lastTrackData;
    if (track) {
      if (npmArt2) npmArt2.style.backgroundImage = npArt.style.backgroundImage;
      if (npmTrackEl) npmTrackEl.textContent = npmCleanTitle(track.name);
      if (npmArtist2) npmArtist2.textContent = track.artists.map(a => a.name).join(', ');
      const year = track.album && track.album.release_date ? track.album.release_date.slice(0, 4) : '';
      if (npmAlbum2) npmAlbum2.textContent = (track.album ? npmCleanTitle(track.album.name) : '') + (year ? ' · ' + year : '');
      if (npmOpenSp) npmOpenSp.href = track.external_urls && track.external_urls.spotify ? track.external_urls.spotify : '#';
      npmUpdateCatalog(track);
      if (npmTTot) npmTTot.textContent = fmtMs(lastDurationMs);
    }
    /* populate artist filter (once) */
    if (npmFiltArtist && npmFiltArtist.options.length <= 1){
      const names = typeof ALL_BANDS !== 'undefined' ? ALL_BANDS : [...new Set(T.flatMap(t => t.bands))].sort((a,b) => a.localeCompare(b));
      names.forEach(n => { const o = document.createElement('option'); o.value = n; o.textContent = n; npmFiltArtist.appendChild(o); });
    }
    if (!wasOpen){
      /* when no track playing, open on catalog/playlists column on mobile */
      const startRight = !lastTrackData;
      npmMobTabs.forEach((t, i) => t.classList.toggle('npm-mtab-on', startRight ? i === 1 : i === 0));
      if (npmLeftCol) npmLeftCol.classList.toggle('npm-col-hidden', startRight);
      if (npmRightCol) npmRightCol.classList.toggle('npm-col-hidden', !startRight);
      /* show with slide-up */
      npmBg.hidden = false;
      requestAnimationFrame(() => npmBg.classList.add('npm-on'));
      /* start RAF loop */
      if (npmRafId) cancelAnimationFrame(npmRafId);
      npmTickProgress();
    }
    /* async + browse */
    npmFetchQueue();
    if (npmRightView === 'catalog') npmBuildBrowseList();
    else if (npmRightView !== 'detail') npmBuildPlaylistsView();
  }
  function closeNpPage(goBack = true){
    if (!npmBg || !npmIsOpen) return;
    npmIsOpen = false;
    document.body.classList.remove('npm-page-open');
    window.setTabScroll(_npmOpenScrollY);
    npmBg.classList.remove('npm-on');
    if (npmRafId){ cancelAnimationFrame(npmRafId); npmRafId = null; }
    setTimeout(() => { if (!npmIsOpen) npmBg.hidden = true; }, 280);
    if (goBack && location.hash === '#ouvindo-agora') history.back();
  }
  window.openNpPage = openNpPage;
  window.closeNpPage = closeNpPage;
  window.npmNavBackToList = npmNavBackToList;
  async function spResumeOrTransfer(){
    /* tenta retomar; se não houver device ativo, pega o 1º disponível e transfere */
    const token = await spotifyUserToken(); if (!token) return false;
    const headers = {Authorization:`Bearer ${token}`, 'Content-Type':'application/json'};
    /* 1ª tentativa: retomar sem body */
    let r = await fetch('https://api.spotify.com/v1/me/player/play', {method:'PUT', headers, body:JSON.stringify({})}).catch(()=>null);
    if (r && r.ok) return true;
    /* se 404 → sem device ativo: buscar devices */
    if (r && r.status === 404){
      const dr = await fetch('https://api.spotify.com/v1/me/player/devices', {headers:{Authorization:`Bearer ${token}`}}).catch(()=>null);
      if (!dr || !dr.ok) return false;
      const {devices=[]} = await dr.json();
      const dev = devices[0]; /* pega o primeiro disponível */
      if (!dev){ toast('Nenhum dispositivo Spotify encontrado. Abra o Spotify primeiro.'); return false; }
      /* transfere e dá play */
      r = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${dev.id}`, {method:'PUT', headers, body:JSON.stringify({})}).catch(()=>null);
      if (r && r.ok) return true;
    }
    if (r && r.status === 403) toast('Conta Spotify Premium necessária para controle remoto.');
    return false;
  }
  window.openOrStartNpPage = async function(){
    if (!lastTrackData){
      const ok = await spResumeOrTransfer();
      if (ok) await new Promise(res => setTimeout(res, 900));
    }
    openNpPage();
  };
  window.npmAnalyzePlaylistInPanel = npmAnalyzePlaylistInPanel;
  if (npmBack) npmBack.addEventListener('click', () => closeNpPage());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && npmIsOpen){
      e.stopPropagation();
      if (_npmPlSheet && !_npmPlSheet.hidden){ npmHidePlSheet(); return; }
      if (npmRightView === 'detail' || npmRightView === 'catalog'){ npmNavBackToList(); return; }
      closeNpPage();
    }
  }, true);
  window.addEventListener('popstate', () => {
    if (!npmIsOpen) return;
    if (location.hash !== '#ouvindo-agora') { closeNpPage(false); return; }
    if (npmRightView === 'detail' || npmRightView === 'catalog') npmNavBackToList();
  });
  npmMobTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      npmMobTabs.forEach(t => t.classList.remove('npm-mtab-on'));
      tab.classList.add('npm-mtab-on');
      const col = tab.dataset.col;
      if (npmLeftCol) npmLeftCol.classList.toggle('npm-col-hidden', col !== 'left');
      if (npmRightCol) npmRightCol.classList.toggle('npm-col-hidden', col !== 'right');
    });
  });
  /* ---- playlists panel event wiring ---- */
  document.getElementById('npm-catalog-back')?.addEventListener('click', () => {
    if (history.state?.npmView) history.back(); else npmNavBackToList();
  });
  /* ---- context menu ---- */
  let npmCtxMenuEl = null;
  function npmHidePlCtxMenu(){ if (npmCtxMenuEl) npmCtxMenuEl.hidden = true; }
  function npmShowPlCtxMenu(x, y, row){
    if (!npmCtxMenuEl){
      npmCtxMenuEl = document.createElement('div');
      npmCtxMenuEl.className = 'npm-pl-ctx-menu';
      npmCtxMenuEl.hidden = true;
      document.body.appendChild(npmCtxMenuEl);
      document.addEventListener('mousedown', ev => { if (npmCtxMenuEl && !npmCtxMenuEl.contains(ev.target)) npmHidePlCtxMenu(); });
      document.addEventListener('keydown', ev => { if (ev.key === 'Escape') npmHidePlCtxMenu(); });
    }
    const isCat = !!row.dataset.catalog, isForeign = !!row.dataset.foreign;
    const id = row.dataset.id, name = row.dataset.name, img = row.dataset.img, tot = parseInt(row.dataset.tot)||0;
    const PLAY_ICO = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
    const SHUF_ICO = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>`;
    const OPEN_ICO = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>`;
    let html = '';
    html += `<button class="npm-ctx-item" data-ctx="play">${PLAY_ICO}Tocar agora</button>`;
    html += `<button class="npm-ctx-item" data-ctx="shuffle">${SHUF_ICO}Tocar aleatório</button>`;
    if (!isForeign){ html += `<div class="npm-ctx-sep"></div>`; html += `<button class="npm-ctx-item" data-ctx="open">${OPEN_ICO}${isCat?'Ver músicas':'Ver faixas'}</button>`; }
    if (!isForeign && !isCat){
      const ANALYZE_ICO = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm5-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>`;
      html += `<button class="npm-ctx-item" data-ctx="analyze">${ANALYZE_ICO}Analisar no Painel</button>`;
    }
    if (state.playlistIds) html += `<button class="npm-ctx-item npm-ctx-item--warn" data-ctx="clear-analyze">✕ Voltar ao catálogo completo</button>`;
    npmCtxMenuEl.innerHTML = html;
    npmCtxMenuEl.hidden = false;
    npmCtxMenuEl.style.left = '0'; npmCtxMenuEl.style.top = '0';
    const mw = npmCtxMenuEl.offsetWidth, mh = npmCtxMenuEl.offsetHeight;
    npmCtxMenuEl.style.left = Math.min(x, window.innerWidth  - mw - 8) + 'px';
    npmCtxMenuEl.style.top  = Math.min(y, window.innerHeight - mh - 8) + 'px';
    npmCtxMenuEl.onclick = ev => {
      const btn = ev.target.closest('[data-ctx]');
      if (!btn) return;
      npmHidePlCtxMenu();
      const a = btn.dataset.ctx;
      if (a === 'play')    isCat ? npmPlayCatalogTracks(false) : npmPlayContext(`spotify:playlist:${id}`, false);
      else if (a === 'shuffle') isCat ? npmPlayCatalogTracks(true)  : npmPlayContext(`spotify:playlist:${id}`, true);
      else if (a === 'open'){ if (isCat) npmOpenCatalog(); else npmOpenPlaylist(id, name, img, tot); }
      else if (a === 'analyze') npmAnalyzePlaylistInPanel(id, name);
      else if (a === 'clear-analyze') clearPlaylistFilter();
    };
  }

  const NPM_MIN_ANALYZE = 10;

  const _catalogRowFrom = t => { const alb = t.albumRaw === NI ? '' : t.albumRaw; const r = [t.n, t.title, t.artistRaw, alb, t.sec, t.dateRaw]; if (t.m){ const {p, ...rest} = t.m; r.push(rest); } return r; };

  function npmAddMissingToCatalog(spotifyTracks){
    // usa sempre o catálogo completo — se estiver em modo playlist, _savedCatalog.T é a fonte correta
    // quando STORE é null (usuário sem dados), começa do zero — DEFAULT_RAW não pertence ao usuário
    const baseT = (_savedCatalog && _savedCatalog.T) || (STORE ? T : []);
    const catalogById = new Map(baseT.filter(t => t.m && t.m.id).map(t => [t.m.id, t]));
    const seenIds = new Set();
    const missing = spotifyTracks.filter(t => { if (!t.id || catalogById.has(t.id) || seenIds.has(t.id)) return false; seenIds.add(t.id); return true; });
    if (!missing.length) return 0;
    let nextN = baseT.reduce((mx, t) => t.n > mx ? t.n : mx, 0) + 1;
    for (const track of missing){
      const artistStr = track.artists ? track.artists.map(a => a.name).join(', ') : '';
      const a = aliasArtist(artistStr) || NI;
      const album = track.album ? (track.album.name || '') : '';
      const dateRaw = spotifyDate(track.album);
      const sec = Math.round((track.duration_ms || 0) / 1000);
      const m = {...spotifyMeta(track, track.album), uri: track.uri || ''};
      if (!_mGS.has(a)) _mGS.set(a, genresOf(a));
      if (!_mGE.has(a)) _mGE.set(a, shownGenres(a));
      const gs = _mGS.get(a), ge = _mGE.get(a);
      const dfx = DFIX[adateKey(a, album)];
      const dateUse = dfx && (yearOnly(dateRaw) || dfx.force) ? dfx.d : adateFor(a, album, dateRaw);
      baseT.push({
        n: nextN++,
        title: track.name || '',
        artist: a,
        artistRaw: artistStr,
        dfix: !!(dfx && dfx.review && yearOnly(dateRaw)),
        bands: bandsOf(a),
        album: albumCanon(a, album),
        albumRaw: album || NI,
        sec,
        date: dateUse,
        dateRaw,
        year: dateUse ? +dateUse.slice(0, 4) : NI,
        m, gs, ge,
        ...extraProps(m, ge)
      });
    }
    if (!_savedCatalog){
      // quando usuário não tinha dados, T ainda aponta para DEFAULT_RAW — substituir pelo baseT real
      if (!STORE) T = baseT;
      // modo catálogo normal: atualiza globals e persiste
      ALL_BANDS  = [...new Set(T.flatMap(t => t.bands))].sort(niLast);
      ALL_ALBUMS = [...new Set(T.map(t => t.album))].sort(niLast);
      ALL_YEARS  = [...new Set(T.map(t => t.year))].sort((a, b) => a === NI ? 1 : b === NI ? -1 : a - b);
      BY_PLAYLIST = [...T].sort((a, b) => a.n - b.n);
      BY_RELEASE  = [...T].sort((a, b) => (a.date || "9999").localeCompare(b.date || "9999") || a.n - b.n);
      _activeByPl = BY_PLAYLIST; NN = BY_PLAYLIST.length;
      // expõe catálogo completo para módulos externos (banco de gêneros, auto-sync)
      window.T = T; window.BY_PLAYLIST = BY_PLAYLIST;
    }
    // persiste o catálogo completo com as novas faixas
    writeStore({rows: [...baseT].sort((a, b) => a.n - b.n).map(_catalogRowFrom), updated: Date.now()});
    return missing.length;
  }

  function npmBackfillPartialMeta(tracks){
    const baseT = (_savedCatalog && _savedCatalog.T) || T;
    const trackMap = new Map(tracks.filter(t => t.id).map(t => [t.id, t]));
    const toFill = baseT.filter(t => t.m && t.m.id && t.m.x === undefined);
    if (!toFill.length) return 0;

    let changed = 0;
    for (const t of toFill){
      const src = trackMap.get(t.m.id);
      if (!src) continue;
      const nm = spotifyMeta(src, src.album);
      let updated = false;
      for (const [k, v] of Object.entries(nm)){
        if (t.m[k] === undefined){ t.m[k] = v; updated = true; }
      }
      if (updated){ const p = extraProps(t.m, t.ge); t.ex = p.ex; t.ty = p.ty; changed++; }
    }
    if (!changed) return 0;

    // verificação de segurança antes de salvar
    const before = readStore();
    const beforeRows = before ? before.rows : null;
    const afterRows = [...baseT].sort((a, b) => a.n - b.n).map(_catalogRowFrom);
    if (beforeRows){
      if (afterRows.length !== beforeRows.length){
        console.error('[backfill] contagem diferente: antes', beforeRows.length, 'depois', afterRows.length);
        return 0;
      }
      const beforeNs = new Set(beforeRows.map(r => r[0]));
      const beforeById = new Map(beforeRows.map(r => [r[0], r]));
      for (const r of afterRows){
        if (!beforeNs.has(r[0])){ console.error('[backfill] n inesperado:', r[0]); return 0; }
        const b = beforeById.get(r[0]);
        // verifica campos escalares e chaves do m que já existiam
        for (let i = 0; i < 6; i++){
          if (b[i] !== undefined && b[i] !== '' && (r[i] === undefined || r[i] === '')){
            console.error('[backfill] campo', i, 'perdeu valor em n=', r[0]); return 0;
          }
        }
        if (b[6] && r[6]){
          for (const k of Object.keys(b[6])){
            if (r[6][k] === undefined){ console.error('[backfill] m.' + k + ' perdido em n=', r[0]); return 0; }
          }
        }
      }
    }

    writeStore({rows: afterRows, updated: Date.now()});
    // verificar se o save foi bem
    try {
      const check = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      if (!check || check.rows.length !== afterRows.length){ console.error('[backfill] falha ao verificar save'); return 0; }
    } catch(e){ console.error('[backfill] falha ao ler de volta:', e); return 0; }
    return changed;
  }

  function npmShowOrderModal(name, onConfirm, onCancel){
    const overlay = document.createElement('div');
    overlay.className = 'npm-order-overlay';
    overlay.innerHTML = `
      <div class="npm-order-box">
        <h3>Analisar "${name}"</h3>
        <p>Em qual ordem as músicas devem aparecer no painel?</p>
        <div class="npm-order-opts">
          <label class="npm-order-opt npm-order-opt--active">
            <input type="radio" name="npm-order" value="playlist" checked>
            <span class="npm-order-opt-label">
              <span class="npm-order-opt-title">Na ordem da playlist</span>
              <span class="npm-order-opt-desc">Exatamente como estão arranjadas no Spotify agora.</span>
            </span>
          </label>
          <label class="npm-order-opt">
            <input type="radio" name="npm-order" value="added">
            <span class="npm-order-opt-label">
              <span class="npm-order-opt-title">Na ordem em que adicionei</span>
              <span class="npm-order-opt-desc">Sequência em que as músicas foram adicionadas à playlist.</span>
            </span>
          </label>
        </div>
        <div class="npm-order-actions">
          <button class="npm-order-cancel">Cancelar</button>
          <button class="npm-order-confirm">Analisar</button>
        </div>
      </div>`;
    const opts = overlay.querySelectorAll('.npm-order-opt');
    overlay.querySelectorAll('input[type=radio]').forEach(radio => {
      radio.addEventListener('change', () => {
        opts.forEach(o => o.classList.remove('npm-order-opt--active'));
        radio.closest('.npm-order-opt').classList.add('npm-order-opt--active');
      });
    });
    opts.forEach(opt => {
      opt.addEventListener('click', () => {
        const radio = opt.querySelector('input[type=radio]');
        if (radio && !radio.checked){ radio.checked = true; radio.dispatchEvent(new Event('change')); }
      });
    });
    const closeOverlay = () => { overlay.remove(); if (onCancel) onCancel(); };
    overlay.querySelector('.npm-order-cancel').addEventListener('click', closeOverlay);
    overlay.querySelector('.npm-order-confirm').addEventListener('click', () => {
      const val = overlay.querySelector('input[name="npm-order"]:checked')?.value || 'playlist';
      const btn = overlay.querySelector('.npm-order-confirm');
      btn.disabled = true;
      btn.textContent = 'Aguardando…';
      onConfirm(val, overlay);
    });
    overlay.addEventListener('click', e => { if (e.target === overlay) closeOverlay(); });
    document.body.appendChild(overlay);
  }

  let _npmAnalyzing = false;
  async function npmAnalyzePlaylistInPanel(id, name){
    const banner = document.getElementById('pl-filter-banner');
    const showErr = msg => {
      if (!banner) return;
      banner.innerHTML = `${msg} &nbsp;<button onclick="clearPlaylistFilter()" title="Fechar">✕</button>`;
      banner.hidden = false;
    };

    const fetchPromise = npmFetchPlTracks(id);

    npmShowOrderModal(name, async (order, overlay) => {
      if (_npmAnalyzing) return;
      _npmAnalyzing = true;
      try {
        if (banner){ banner.innerHTML = `Carregando faixas de <strong>${name}</strong>…`; banner.hidden = false; }
        const tracks = await fetchPromise;
        overlay.remove();
        if (!tracks || tracks.forbidden || tracks.length === 0){
          showErr(`Não foi possível carregar as faixas de <strong>${name}</strong>.`);
          return;
        }
        if (tracks.length < NPM_MIN_ANALYZE){
          showErr(`<strong>${name}</strong> tem apenas ${tracks.length} faixa${tracks.length !== 1 ? 's' : ''} — mínimo para análise é ${NPM_MIN_ANALYZE}.`);
          return;
        }
        if (banner) banner.hidden = true;
        const added = npmAddMissingToCatalog(tracks);
        if (added > 0) toast(`${added} música${added !== 1 ? 's' : ''} adicionada${added !== 1 ? 's' : ''} ao catálogo`);
        const ids = new Set(tracks.map(t => t.id).filter(Boolean));
        let orderedIds = null;
        if (order === 'playlist'){
          // ordem visual exata do Spotify (_plIdx = posição atual na playlist)
          const sorted = [...tracks].sort((a, b) => (a._plIdx ?? Infinity) - (b._plIdx ?? Infinity));
          orderedIds = sorted.map(t => t.id).filter(Boolean);
        } else if (order === 'added'){
          const sorted = [...tracks].sort((a, b) => {
            const da = a._addedAt ? new Date(a._addedAt).getTime() : Infinity;
            const db = b._addedAt ? new Date(b._addedAt).getTime() : Infinity;
            return da - db || (a._plIdx ?? 0) - (b._plIdx ?? 0);
          });
          orderedIds = sorted.map(t => t.id).filter(Boolean);
        }
        if (window.closeNpPage) window.closeNpPage();
        setPlaylistFilter(name, ids, tracks.length, orderedIds);
        state.playlistSpId = id;
        try { const s = JSON.parse(localStorage.getItem(LAST_PL_KEY)||'{}'); s.spotifyId = id; localStorage.setItem(LAST_PL_KEY, JSON.stringify(s)); } catch(e){}
        const filled = npmBackfillPartialMeta(tracks);
        if (filled > 0){ _recomputeStats(); _refreshViews(); toast(`${filled} faixa${filled !== 1 ? 's' : ''} completada${filled !== 1 ? 's' : ''} com dados do Spotify`); }
        // garantir que o card de gêneros reflita os dados da nova playlist imediatamente
        try { cardRender('genres'); } catch(e) {}
        // disparar consulta ao banco de gêneros sempre após análise (atualiza window.T completo)
        setTimeout(() => dispatchEvent(new Event('fx:refresh')), 500);
        if (!_activeT.length){
          showErr(`<strong>${name}</strong>: nenhuma faixa pôde ser adicionada ao catálogo.`);
          clearPlaylistFilter();
        }
      } finally {
        _npmAnalyzing = false;
      }
    });
  }

  let npmPlClickTimer = null;
  function npmPlDoOpen(isCat, isForeign, id, name, img, tot){
    if (isCat) { npmOpenCatalog(); return; }
    if (isForeign) return;
    npmOpenPlaylist(id, name, img, tot);
  }
  if (npmPlListView) npmPlListView.addEventListener('click', e => {
    /* botão Ver tudo — limpa filtro e fecha NPM */
    if (e.target.closest('.pp-ver-tudo-btn')){
      e.stopPropagation();
      if (window.clearPlaylistFilter) window.clearPlaylistFilter();
      if (window.closeNpPage) window.closeNpPage();
      return;
    }
    /* botão Analisar — intercepta antes do open/timer */
    if (e.target.closest('.npm-pl-analyze-btn')){
      const card = e.target.closest('.npm-pl-card');
      const row  = e.target.closest('.npm-pl-row');
      const el   = card || row;
      if (!el || el.dataset.foreign || el.dataset.catalog) return;
      if (npmPlClickTimer){ clearTimeout(npmPlClickTimer); npmPlClickTimer = null; }
      e.stopPropagation();
      npmAnalyzePlaylistInPanel(el.dataset.id, el.dataset.name);
      return;
    }
    /* modo grade: clique direto no card */
    const card = e.target.closest('.npm-pl-card');
    if (card){
      if (card.dataset.foreign) return;
      npmPlDoOpen(!!card.dataset.catalog, false, card.dataset.id, card.dataset.name, card.dataset.img, parseInt(card.dataset.tot)||0);
      return;
    }
    const row = e.target.closest('.npm-pl-row');
    if (!row) return;
    /* botão ▶ abre imediato sem timer; para playlists de outros, toca direto */
    if (e.target.closest('.npm-pl-open-btn')){
      if (npmPlClickTimer){ clearTimeout(npmPlClickTimer); npmPlClickTimer = null; }
      if (row.dataset.foreign){ npmPlayContext(`spotify:playlist:${row.dataset.id}`, false); return; }
      npmPlDoOpen(!!row.dataset.catalog, !!row.dataset.foreign, row.dataset.id, row.dataset.name, row.dataset.img, parseInt(row.dataset.tot)||0);
      return;
    }
    /* segundo clique de duplo-clique — cancela o timer e deixa o dblclick tratar */
    if (npmPlClickTimer){ clearTimeout(npmPlClickTimer); npmPlClickTimer = null; return; }
    /* primeiro clique — aguarda para ver se vira duplo */
    const isCat = !!row.dataset.catalog, isForeign = !!row.dataset.foreign;
    const id = row.dataset.id, name = row.dataset.name, img = row.dataset.img, tot = parseInt(row.dataset.tot)||0;
    npmPlClickTimer = setTimeout(() => { npmPlClickTimer = null; npmPlDoOpen(isCat, isForeign, id, name, img, tot); }, 240);
  });
  if (npmPlListView) npmPlListView.addEventListener('contextmenu', e => {
    const row = e.target.closest('.npm-pl-row') || e.target.closest('.npm-pl-card');
    if (!row) return;
    e.preventDefault();
    npmShowPlCtxMenu(e.clientX, e.clientY, row);
  });
  if (npmPlListView) npmPlListView.addEventListener('dblclick', e => {
    if (e.target.closest('.npm-pl-open-btn')) return;
    const row = e.target.closest('.npm-pl-row');
    if (!row || row.dataset.foreign || row.dataset.catalog) return;
    if (npmPlClickTimer){ clearTimeout(npmPlClickTimer); npmPlClickTimer = null; }
    npmPlayContext(`spotify:playlist:${row.dataset.id}`, false);
  });
  window.addEventListener('pl:filter-change', () => {
    if (npmPlListView && !npmPlListView.hidden) npmShowPlList();
  });
  if (npmPlBack) npmPlBack.addEventListener('click', () => {
    if (history.state?.npmView) history.back(); else npmNavBackToList();
  });
  if (npmPlPlayAll) npmPlPlayAll.addEventListener('click', () => {
    if (!npmPlDetailId) return;
    npmPlayContext(`spotify:playlist:${npmPlDetailId}`, false);
  });
  if (npmPlShuffle) npmPlShuffle.addEventListener('click', () => {
    if (!npmPlDetailId) return;
    npmPlayContext(`spotify:playlist:${npmPlDetailId}`, true);
  });
  if (npmPlTracksEl) npmPlTracksEl.addEventListener('click', e => {
    const row = e.target.closest('.npm-trow');
    if (!row || !npmPlDetailTracks) return;
    const idx = parseInt(row.dataset.idx);
    const t = npmPlDetailTracks[idx];
    if (!t) return;
    npmShowPlRowMenu(e, t, idx);
  });

  function npmShowPlRowMenu(e, t, idx){
    if (!npmRowMenu) return;
    e.stopPropagation();
    const artists = t.artists ? t.artists.map(a => esc(a.name)).join(', ') : '';
    const spUrl = t.external_urls && t.external_urls.spotify ? t.external_urls.spotify : '';
    const icon = {
      play: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
      sp:   '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/></svg>',
      copy: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>'
    };
    const saveIco = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>';
    const trashIco = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
    const items = [
      `<button class="npm-rmenu-btn" data-action="pl-play">${icon.play} Tocar</button>`,
    ];
    if (spUrl) items.push(`<a class="npm-rmenu-btn" href="${esc(spUrl)}" target="_blank" rel="noopener">${icon.sp} Abrir no Spotify</a>`);
    items.push(`<div class="npm-rmenu-sep"></div>`);
    if (t.id) items.push(`<button class="npm-rmenu-btn" data-action="pl-save">${saveIco} Salvar em playlist</button>`);
    if (t.id && npmPlDetailId) items.push(`<button class="npm-rmenu-btn npm-rmenu-btn--warn" data-action="pl-remove">${trashIco} Remover desta playlist</button>`);
    items.push(`<div class="npm-rmenu-sep"></div>`);
    items.push(`<button class="npm-rmenu-btn" data-action="pl-copy">${icon.copy} Copiar nome</button>`);
    npmRowMenu.innerHTML = items.join('');
    npmRowMenu.hidden = false;
    const W = window.innerWidth, H = window.innerHeight;
    const mw = 190, mh = npmRowMenu.offsetHeight || 120;
    const x = Math.min(e.clientX, W - mw - 8);
    const y = e.clientY + mh > H - 8 ? e.clientY - mh : e.clientY + 4;
    npmRowMenu.style.left = x + 'px'; npmRowMenu.style.top = y + 'px';
    npmRowMenu.querySelectorAll('.npm-rmenu-btn[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        npmHideRowMenu();
        if (btn.dataset.action === 'pl-play') npmPlayFromPl(t.uri, idx);
        else if (btn.dataset.action === 'pl-save'){
          npmShowPlaylistPicker({id: t.id, name: t.name, artists: t.artists || [], duration_ms: t.duration_ms || 0});
        } else if (btn.dataset.action === 'pl-remove'){
          npmDoRemoveFromPlaylist(npmPlDetailId, t.uri || `spotify:track:${t.id}`, () => {
            npmPlDetailTracks.splice(idx, 1);
            npmRenderPlTracks();
            toast(`"${t.name}" removida da playlist`);
          });
        } else if (btn.dataset.action === 'pl-copy') navigator.clipboard?.writeText(t.name || '');
      });
    });
  }

  /* clean hash on load if page was refreshed with #ouvindo-agora */
  if (location.hash === '#ouvindo-agora') history.replaceState(null, '', location.pathname + location.search);
  document.addEventListener('keydown', e => {
    if (!npmIsOpen || e.key !== 'Backspace') return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    const hasFilter = npmSearchQ || npmFilterArtist || (npmFiltGenre && npmFiltGenre.value);
    if (!hasFilter) return;
    e.preventDefault();
    npmSearchQ = ''; npmFilterArtist = '';
    if (npmSearchInp) npmSearchInp.value = '';
    if (npmFiltArtist) npmFiltArtist.value = '';
    if (npmFiltGenre) npmFiltGenre.value = '';
    npmBuildBrowseList();
  });

  /* ---- sync playing highlight in browse list ---- */
  function npmSyncPlayingRows(){
    if (!npmBrowseList) return;
    npmBrowseList.querySelectorAll('.npm-trow--playing').forEach(r => r.classList.remove('npm-trow--playing'));
    if (!lastTrackId) return;
    const tRow = npmBrowseList.querySelector(`tr.npm-trow[data-tid="${CSS.escape(lastTrackId)}"]`);
    if (!tRow) return;
    tRow.classList.add('npm-trow--playing');
    const sgId = tRow.dataset.sgid;
    if (sgId) {
      const sg = npmBrowseList.querySelector(`.npm-subgroup-row[data-sgid="${CSS.escape(sgId)}"]`);
      if (sg) sg.classList.add('npm-trow--playing');
      const groupKey = sgId.includes('|') ? sgId.slice(0, sgId.indexOf('|')) : sgId;
      const gr = npmBrowseList.querySelector(`.npm-group-row[data-gkey="${CSS.escape(groupKey)}"]`);
      if (gr) gr.classList.add('npm-trow--playing');
    } else {
      let prev = tRow.previousElementSibling;
      while (prev) {
        if (prev.classList.contains('npm-group-row')) { prev.classList.add('npm-trow--playing'); break; }
        prev = prev.previousElementSibling;
      }
    }
  }

  /* ---- poll ---- */
  async function poll(){
    try {
      const token = await spotifyUserToken();
      if (!token){ el.hidden = true; return; }
      const r = await fetch('https://api.spotify.com/v1/me/player', {headers: {Authorization: `Bearer ${token}`}});
      if (r.status === 204 || !r.ok){ el.hidden = true; return; }
      const d = await r.json();
      if (!d || !d.item){ el.hidden = true; return; }
      setPlaying(d.is_playing);
      npmUpdatePlPlayingState(d.context?.uri || null);
      const _shufBtn = document.getElementById('npm-shuf2');
      const _prevShuf = _shufBtn ? _shufBtn.classList.contains('npm-shuf-on') : null;
      if (_shufBtn) _shufBtn.classList.toggle('npm-shuf-on', !!d.shuffle_state);
      if (_prevShuf !== null && _prevShuf !== !!d.shuffle_state) fetchQueue();
      npmRepeatState = d.repeat_state || 'off';
      npmUpdateModeBtn(!!d.shuffle_state, npmRepeatState);
      const _inSeekCooldown = Date.now() - _seekTs < 1500;
      if (!_inSeekCooldown) { lastProgressMs = d.progress_ms; lastProgressTs = Date.now(); }
      const track = d.item;
      const isNewTrack = track.id !== lastTrackId;
      if (isNewTrack) prevTrackData = lastTrackData;
      lastDurationMs = track.duration_ms;
      lastTrackData = track;
      if (d.device) lastVolumePercent = d.device.volume_percent ?? lastVolumePercent;
      if (!npmPlData) npmFetchPlaylistsData(); // prefetch silencioso no 1º poll com token válido
      if (npmQueueVisible) npmFetchQueue(true); // atualiza fila silenciosamente enquanto a seção está visível
      npTrack.textContent = npmCleanTitle(track.name);
      npArtist.textContent = track.artists.map(a => a.name).join(', ');
      const imgs = track.album && track.album.images;
      if (imgs && imgs.length) npArt.style.backgroundImage = `url("${imgs[0].url}")`;
      const pct = (d.progress_ms / track.duration_ms * 100) + '%';
      if (d.is_playing){
        const remaining = track.duration_ms - d.progress_ms;
        clearTimeout(endTimer);
        endTimer = setTimeout(poll, Math.max(remaining + 1200, 1000));
      }
      _npSkipPending = false;
      if (isNewTrack){
        lastTrackId = track.id;
        window.nowPlayingId = track.id; if (window.tocarNowPlayingChanged) window.tocarNowPlayingChanged(track.id);
        npmSyncPlayingRows();
        npProg.style.transition = 'none';
        npProg.style.width = pct;
        requestAnimationFrame(() => { npProg.style.transition = ''; });
        el.classList.add('np-fade');
        el.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('np-fade')));
        if (el.dataset.npRestoreDocked){ const _sk = el.dataset.npRestoreDocked; delete el.dataset.npRestoreDocked; const _srm = {'header':npDockSlotHd,'toolbar':npDockSlot,'band':npDockSlotBand,'tabs':npDockSlotTabs,'mid':npDockSlot,'filt-r':npDockSlotFiltR,'1':npDockSlot}; setTimeout(() => { npDock(_srm[_sk] || npDockSlot); _npAdjustForScroll(); }, 0); }
        /* update page if open */
        if (npmIsOpen){ openNpPage(false); }
        fetchQueue();
      } else {
        if (!_inSeekCooldown) npProg.style.width = pct;
        el.hidden = false;
        if (el.dataset.npRestoreDocked){ const _sk = el.dataset.npRestoreDocked; delete el.dataset.npRestoreDocked; const _srm = {'header':npDockSlotHd,'toolbar':npDockSlot,'band':npDockSlotBand,'tabs':npDockSlotTabs,'mid':npDockSlot,'filt-r':npDockSlotFiltR,'1':npDockSlot}; setTimeout(() => { npDock(_srm[_sk] || npDockSlot); _npAdjustForScroll(); }, 0); }
      }
    } catch(e){ el.hidden = true; }
  }

  /* ---- draggable pill ---- */
  const NP_PILL_KEY = 'np_pill_pos';
  const NP_SNAP_PX = 80;
  const NP_DRAG_THRESHOLD = 5;
  const npPillHandle = document.getElementById('np-pill');
  const npDockSlot = document.getElementById('np-dock-slot');
  const npDockSlotHd = document.getElementById('np-dock-slot-hd');
  const npDockSlotBand = document.getElementById('np-dock-slot-band');
  const npDockSlotTabs = document.getElementById('np-dock-slot-tabs');
  const npDockSlotFiltR = document.getElementById('np-dock-slot-filt-r');
  const npToolbarEl = document.querySelector('.toolbar');
  const npHeaderEl = document.querySelector('header.top');
  const npFiltersEl = document.querySelector('.filters');
  const npTabsEl = document.querySelector('.tabs-play');
  const npDtoolsEl = document.querySelector('.dtools');
  const npBrandEl = npHeaderEl ? npHeaderEl.querySelector('.brand') : null;
  let npCurrentDockSlot = null;
  let _npBrandObs = null;
  function _npUpdatePillLeft(){
    if (!npHeaderEl || !npBrandEl) return;
    const br = npBrandEl.getBoundingClientRect();
    const hr = npHeaderEl.getBoundingClientRect();
    npHeaderEl.style.setProperty('--np-pill-l', (br.right - hr.left + 8) + 'px');
  }
  function npPillClamp(x, y){
    const w = el.offsetWidth || 220, h = el.offsetHeight || 50;
    return {x: Math.round(Math.max(0, Math.min(window.innerWidth - w, x))), y: Math.round(Math.max(0, Math.min(window.innerHeight - h, y)))};
  }
  function npPillSnap(x, y){
    const w = el.offsetWidth || 220, h = el.offsetHeight || 50;
    return {
      x: x < NP_SNAP_PX ? 0 : window.innerWidth  - x - w < NP_SNAP_PX ? window.innerWidth  - w : x,
      y: y < NP_SNAP_PX ? 0 : window.innerHeight - y - h < NP_SNAP_PX ? window.innerHeight - h : y
    };
  }
  function npPillUpdateShape(x, y){
    const w = el.offsetWidth || 220, h = el.offsetHeight || 50, R = 18;
    const onL = x < 10;
    const onR = window.innerWidth  - x - w < 10;
    const onT = y < 10;
    const onB = window.innerHeight - y - h < 10;
    el.style.borderRadius = `${onT||onL?0:R}px ${onT||onR?0:R}px ${onB||onR?0:R}px ${onB||onL?0:R}px`;
  }
  function npPillSetPos(x, y){ // x/y = coordenadas de viewport
    if (npAbsMode){
      // position:absolute em body — converte viewport → coords de página via scroll
      el.style.left = (x + window.scrollX) + 'px';
      el.style.top  = (y + window.scrollY) + 'px';
    } else {
      el.style.left = x + 'px';
      el.style.top  = y + 'px';
    }
    el.style.bottom = 'auto'; el.style.right = 'auto';
    npPillUpdateShape(x, y);
  }
  (function(){
    try {
      const s = JSON.parse(localStorage.getItem(NP_PILL_KEY));
      if (s){
        if (s.docked){ el.dataset.npRestoreDocked = s.docked; return; }
        if (s.abs){
          npAbsMode = true; el.classList.add('np-absolute');
          document.body.appendChild(el);
        }
        const c = npPillClamp(s.x, s.y); npPillSetPos(c.x, c.y);
      } else {
        el.dataset.npRestoreDocked = '1'; // padrão: encaixado na toolbar
      }
    } catch{ el.dataset.npRestoreDocked = '1'; }
  })();
  function npSavePos(){
    if (npAutoDockedByScroll) return;
    if (npDocked){
      const _skm = [[npDockSlotHd,'header'],[npDockSlot,'toolbar'],[npDockSlotBand,'band'],[npDockSlotTabs,'tabs'],[npDockSlotFiltR,'filt-r']];
      const slotKey = (_skm.find(([s]) => s === npCurrentDockSlot) || [,'toolbar'])[1];
      try { localStorage.setItem(NP_PILL_KEY, JSON.stringify({docked:slotKey})); } catch{}
      return;
    }
    const r = el.getBoundingClientRect();
    try { localStorage.setItem(NP_PILL_KEY, JSON.stringify({x: r.left, y: r.top, abs: npAbsMode})); } catch{}
  }
  function _npAdjustForScroll(){
    if (!npDocked) return;
    if (npCurrentDockSlot === npDockSlotHd && npHeaderEl){
      const r = npHeaderEl.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight){
        npPreScrollDock = 'header'; npUndock(true); npDock(npDockSlot, true);
      }
    } else if ((npCurrentDockSlot === npDockSlotBand || npCurrentDockSlot === npDockSlotFiltR) && npFiltersEl){
      const r = npFiltersEl.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight){
        npPreScrollDock = npCurrentDockSlot === npDockSlotBand ? 'filt-l' : 'filt-r';
        npUndock(true); npDock(npDockSlot, true);
      }
    }
  }
  function npDock(slot, isAutoScroll){
    slot = slot || npDockSlot;
    if (npDocked || !slot) return;
    if (npFollowMode) _npFollowDrop();
    npDocked = true; npCurrentDockSlot = slot;
    npAutoDockedByScroll = !!isAutoScroll;
    el.classList.remove('np-dragging','np-follow');
    el.style.left = el.style.top = el.style.bottom = el.style.right = el.style.borderRadius = '';
    el.classList.add('np-docked');
    slot.appendChild(el);
    el.hidden = false;
    if (slot === npDockSlotHd && npHeaderEl){
      const npBarEl = el.querySelector('#np-bar');
      if (npBarEl) npHeaderEl.appendChild(npBarEl);
      npHeaderEl.classList.add('np-hd-active');
      _npUpdatePillLeft();
      if (npBrandEl && window.ResizeObserver && !_npBrandObs){
        _npBrandObs = new ResizeObserver(_npUpdatePillLeft);
        _npBrandObs.observe(npBrandEl);
      }
    }
    npSavePos();
  }
  function npUndock(isAutoScroll = false){
    if (!npDocked || !npCurrentDockSlot) return;
    // captura posição visual ANTES de mudar DOM/CSS
    const isHd = npCurrentDockSlot === npDockSlotHd;
    const pr = isHd && npPillHandle ? npPillHandle.getBoundingClientRect() : el.getBoundingClientRect();
    if (isHd){
      const npBarEl = document.getElementById('np-bar');
      if (npBarEl && npBarEl.parentNode !== el) el.appendChild(npBarEl);
      if (npHeaderEl){
        npHeaderEl.classList.remove('np-hd-active');
        npHeaderEl.style.removeProperty('--np-pill-l');
      }
      if (_npBrandObs){ _npBrandObs.disconnect(); _npBrandObs = null; }
    }
    npDocked = false; npCurrentDockSlot = null;
    if (!isAutoScroll) _npManuallyUndocked = true;
    npAutoDockedByScroll = false; npPreAutoDocPos = null;
    el.classList.remove('np-docked');
    el.classList.add('np-dragging');
    document.body.appendChild(el);
    void el.offsetLeft;
    npPillSetPos(pr.left, pr.top);
    void el.offsetLeft;
    el.classList.remove('np-dragging');
    if (!isAutoScroll) npSavePos();
  }
  let npDragOn = false, npDragOX = 0, npDragOY = 0, npDragStartX = 0, npDragStartY = 0, npDragMoved = false;
  if (npPillHandle){
    function _npDS(cx, cy){
      npDragOn = true; npDragMoved = false;
      const r = el.getBoundingClientRect();
      npDragOX = cx - r.left; npDragOY = cy - r.top;
      npDragStartX = cx; npDragStartY = cy;
    }
    npPillHandle.addEventListener('mousedown', e => {
      if (e.button !== 0 || e.target.closest('button')) return;
      e.preventDefault(); _npDS(e.clientX, e.clientY);
    });
    npPillHandle.addEventListener('touchstart', e => {
      if (e.target.closest('button')) return;
      _npDS(e.touches[0].clientX, e.touches[0].clientY);
    }, {passive: true});
  }
  function _npSlotRect(slot){
    // slot tem width:0 quando vazio — expande temporariamente para medir posição real
    const had = slot.style.width;
    slot.style.width = '1px';
    const r = slot.getBoundingClientRect();
    slot.style.width = had;
    return r;
  }
  function _npDist2(cx, cy, r){ return Math.hypot(cx - (r.left + r.width/2), cy - (r.top + r.height/2)); }
  function _npUpdateDockHints(cx, cy){
    let winner = null, bestDist = Infinity;
    const allSlots = [npDockSlot, npDockSlotTabs, npDockSlotHd, npDockSlotBand, npDockSlotFiltR];
    for (const slot of allSlots){
      if (!slot) continue;
      const r = _npSlotRect(slot);
      if (r.bottom <= 0 || r.top >= window.innerHeight) continue;
      if (cy < r.top - 40 || cy > r.bottom + 40) continue;
      const d = _npDist2(cx, cy, r);
      if (d < bestDist){ bestDist = d; winner = slot; }
    }
    for (const slot of allSlots) if (slot) slot.classList.toggle('np-dock-ready', slot === winner);
  }
  document.addEventListener('mousemove', e => {
    if (npFollowMode){
      const w = el.offsetWidth || 220, h = el.offsetHeight || 50;
      npPillSetPos(...Object.values(npPillClamp(e.clientX - w / 2, e.clientY - h / 2)));
      if (window.innerWidth >= 900) _npUpdateDockHints(e.clientX, e.clientY);
      return;
    }
    if (!npDragOn) return;
    if (!npDragMoved){
      const dx = e.clientX - npDragStartX, dy = e.clientY - npDragStartY;
      if (dx*dx + dy*dy < NP_DRAG_THRESHOLD * NP_DRAG_THRESHOLD) return;
      npDragMoved = true;
      if (npDocked){ const _wasHd = npCurrentDockSlot === npDockSlotHd; npUndock(); npJustUndocked = true; const w = el.offsetWidth || 220, h = el.offsetHeight || 50; if (_wasHd){ npDragOX = w / 2; npDragOY = h / 2; } else { const r2 = el.getBoundingClientRect(); npDragOX = e.clientX - r2.left; npDragOY = e.clientY - r2.top; } }
      el.classList.add('np-dragging');
    }
    npPillSetPos(...Object.values(npPillClamp(e.clientX - npDragOX, e.clientY - npDragOY)));
    if (window.innerWidth >= 900){
      const r = el.getBoundingClientRect();
      _npUpdateDockHints(r.left + r.width / 2, r.top + r.height / 2);
    }
  });
  document.addEventListener('touchmove', e => {
    if (npFollowMode){
      const t = e.touches[0];
      e.preventDefault();
      const w = el.offsetWidth || 220, h = el.offsetHeight || 50;
      npPillSetPos(...Object.values(npPillClamp(t.clientX - w / 2, t.clientY - h / 2)));
      return;
    }
    if (!npDragOn) return;
    if (!npDragMoved){
      const t = e.touches[0];
      const dx = t.clientX - npDragStartX, dy = t.clientY - npDragStartY;
      if (dx*dx + dy*dy < NP_DRAG_THRESHOLD * NP_DRAG_THRESHOLD) return;
      npDragMoved = true;
      if (npDocked){ const _wasHd = npCurrentDockSlot === npDockSlotHd; npUndock(); npJustUndocked = true; const w = el.offsetWidth || 220, h = el.offsetHeight || 50; if (_wasHd){ npDragOX = w / 2; npDragOY = h / 2; } else { const r2 = el.getBoundingClientRect(); npDragOX = t.clientX - r2.left; npDragOY = t.clientY - r2.top; } }
      el.classList.add('np-dragging');
    }
    e.preventDefault();
    npPillSetPos(...Object.values(npPillClamp(e.touches[0].clientX - npDragOX, e.touches[0].clientY - npDragOY)));
  }, {passive: false});
  function _npDE(){
    if (!npDragOn) return;
    npDragOn = false;
    if (npDragMoved){
      npWasDragging = true; setTimeout(() => { npWasDragging = false; }, 60);
      el.classList.remove('np-dragging');
      npJustUndocked = false;
      if (npDockSlot) npDockSlot.classList.remove('np-dock-ready');
      if (npDockSlotHd) npDockSlotHd.classList.remove('np-dock-ready');
      if (npDockSlotBand) npDockSlotBand.classList.remove('np-dock-ready');
      if (npDockSlotTabs) npDockSlotTabs.classList.remove('np-dock-ready');
      if (npDockSlotFiltR) npDockSlotFiltR.classList.remove('np-dock-ready');
      if (window.innerWidth >= 900){
        const r = el.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
        let dockTarget = null, dockDist = Infinity;
        for (const slot of [npDockSlot, npDockSlotTabs, npDockSlotHd, npDockSlotBand, npDockSlotFiltR]){
          if (!slot) continue;
          const sr = _npSlotRect(slot);
          if (sr.bottom <= 0 || sr.top >= window.innerHeight) continue;
          if (cy < sr.top - 40 || cy > sr.bottom + 40) continue;
          const d = _npDist2(cx, cy, sr);
          if (d < dockDist){ dockDist = d; dockTarget = slot; }
        }
        if (dockTarget){ npDragMoved = false; npDock(dockTarget); return; }
      }
      if (!npAbsMode){
        const r = el.getBoundingClientRect(), s = npPillSnap(r.left, r.top);
        void el.offsetLeft;
        npPillSetPos(s.x, s.y);
      }
      npSavePos();
    } else {
      el.classList.remove('np-dragging');
      if (npDockSlot) npDockSlot.classList.remove('np-dock-ready');
      if (npDockSlotHd) npDockSlotHd.classList.remove('np-dock-ready');
      if (npDockSlotBand) npDockSlotBand.classList.remove('np-dock-ready');
      if (npDockSlotTabs) npDockSlotTabs.classList.remove('np-dock-ready');
      if (npDockSlotFiltR) npDockSlotFiltR.classList.remove('np-dock-ready');
    }
    npDragMoved = false;
  }
  document.addEventListener('mouseup', _npDE);
  document.addEventListener('touchend', _npDE);
  window.addEventListener('resize', () => {
    if (el.hidden || npAbsMode || npDocked) return;
    const r = el.getBoundingClientRect(), c = npPillClamp(r.left, r.top);
    npPillSetPos(c.x, c.y);
    npSavePos();
  }, {passive: true});

  /* ---- follow mode (bolinha) ---- */
  const npDotBtn = document.getElementById('np-dot-btn');
  function _npFollowDrop(){
    npFollowMode = false;
    el.classList.remove('np-follow', 'np-dragging');
    for (const s of [npDockSlot, npDockSlotTabs, npDockSlotHd, npDockSlotBand, npDockSlotFiltR]) if (s) s.classList.remove('np-dock-ready');
    if (window.innerWidth >= 900){
      const r = el.getBoundingClientRect(), cx = r.left + r.width/2, cy = r.top + r.height/2;
      let dockTarget = null, dockDist = Infinity;
      for (const slot of [npDockSlot, npDockSlotTabs, npDockSlotHd, npDockSlotBand, npDockSlotFiltR]){
        if (!slot) continue;
        const sr = _npSlotRect(slot);
        if (sr.bottom <= 0 || sr.top >= window.innerHeight) continue;
        if (cy < sr.top - 40 || cy > sr.bottom + 40) continue;
        const d = _npDist2(cx, cy, sr);
        if (d < dockDist){ dockDist = d; dockTarget = slot; }
      }
      if (dockTarget){ npDock(dockTarget); return; }
    }
    if (!npAbsMode){
      const r = el.getBoundingClientRect(), s = npPillSnap(r.left, r.top);
      void el.offsetLeft;
      npPillSetPos(s.x, s.y);
      npPillUpdateShape(s.x, s.y);
    }
    npSavePos();
  }
  function _npToggleAbsMode(){
    if (npDocked){ npAbsMode = !npAbsMode; el.classList.toggle('np-absolute', npAbsMode); npSavePos(); return; }
    const r = el.getBoundingClientRect();
    el.classList.add('np-dragging');
    npAbsMode = !npAbsMode;
    el.classList.toggle('np-absolute', npAbsMode);
    document.body.appendChild(el); // sempre em body para evitar stacking context do .wrap
    void el.offsetLeft;
    npPillSetPos(r.left, r.top);
    void el.offsetLeft;
    el.classList.remove('np-dragging');
    npSavePos();
  }
  if (npDotBtn){
    let _npDotTimer = null;
    npDotBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (npFollowMode){ _npFollowDrop(); return; }
      clearTimeout(_npDotTimer);
      _npDotTimer = setTimeout(() => {
        _npDotTimer = null;
        if (npDocked) npUndock();
        npFollowMode = true;
        el.classList.add('np-follow', 'np-dragging');
      }, 220);
    });
    npDotBtn.addEventListener('dblclick', e => {
      e.stopPropagation();
      clearTimeout(_npDotTimer); _npDotTimer = null;
      if (npFollowMode) _npFollowDrop();
      _npToggleAbsMode();
    });
    npDotBtn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); npDotBtn.click(); }
    });
  }
  document.addEventListener('click', e => {
    if (!npFollowMode || e.target === npDotBtn) return;
    npWasDragging = true; setTimeout(() => { npWasDragging = false; }, 60);
    _npFollowDrop();
  }, true);

  document.addEventListener('keydown', e => {
    if (!lastTrackId) return;
    if (e.target.closest('input,textarea,select,[contenteditable]')) return;
    const ctrl = e.ctrlKey || e.metaKey, shift = e.shiftKey;
    if (e.key === ' ' && !ctrl && !shift){
      e.preventDefault();
      spCtrl('PUT', isPlaying ? 'pause' : 'play'); setPlaying(!isPlaying); setTimeout(poll, 1000);
      toast(isPlaying ? 'Pausado' : 'Reproduzindo');
    } else if (e.key === 'ArrowRight' && ctrl && !shift){
      e.preventDefault();
      if (!ctrlLocked && checkSkipRate()){ spCtrl('POST', 'next'); toast('Próxima faixa'); }
    } else if (e.key === 'ArrowLeft' && ctrl && !shift){
      e.preventDefault();
      if (!ctrlLocked && checkSkipRate()){ spCtrl('POST', 'previous'); toast('Faixa anterior'); }
    } else if (e.key === 'ArrowRight' && shift && !ctrl){
      e.preventDefault(); spSeek(15000); toast('+15 segundos');
    } else if (e.key === 'ArrowLeft' && shift && !ctrl){
      e.preventDefault(); spSeek(-15000); toast('-15 segundos');
    } else if (e.key === 'ArrowUp' && ctrl && !shift){
      e.preventDefault(); spVolume(5); toast(`Volume: ${Math.min(lastVolumePercent+5,100)}%`);
    } else if (e.key === 'ArrowDown' && ctrl && !shift){
      e.preventDefault(); spVolume(-5); toast(`Volume: ${Math.max(lastVolumePercent-5,0)}%`);
    }
  });

  if (npHeaderEl){
    new IntersectionObserver(([e]) => {
      if (el.hidden || npAbsMode) return;
      const gone = e.intersectionRatio < 0.5;
      if (!gone) _npManuallyUndocked = false;
      if (gone && npDocked && npCurrentDockSlot === npDockSlotHd){
        npPreScrollDock = 'header';
        npUndock(true);
        npDock(npDockSlot, true);
      } else if (gone && !npDocked && !_npManuallyUndocked && npAbsMode){
        const r = el.getBoundingClientRect();
        npPreAutoDocPos = {x: r.left, y: r.top};
        npDock(npDockSlotTabs, true);
      } else if (!gone && npDocked && npAutoDockedByScroll && (npCurrentDockSlot === npDockSlotTabs || (npCurrentDockSlot === npDockSlot && npPreScrollDock === 'header'))){
        if (npPreScrollDock === 'header'){
          npPreScrollDock = null;
          npUndock(true);
          npDock(npDockSlotHd);
        } else {
          const savedPos = npPreAutoDocPos;
          npPreScrollDock = null;
          npUndock(true);
          if (savedPos){ void el.offsetLeft; npPillSetPos(savedPos.x, savedPos.y); npSavePos(); }
        }
      }
    }, {threshold: [0, 0.5, 1]}).observe(npHeaderEl);
  }

  if (npFiltersEl){
    new IntersectionObserver(([e]) => {
      if (el.hidden || npAbsMode) return;
      const gone = e.intersectionRatio < 0.5;
      if (gone && npDocked && npCurrentDockSlot === npDockSlotBand){
        npPreScrollDock = 'filt-l';
        npUndock(true);
        npDock(npDockSlot, true);
      } else if (gone && npDocked && npCurrentDockSlot === npDockSlotFiltR){
        npPreScrollDock = 'filt-r';
        npUndock(true);
        npDock(npDockSlot, true);
      } else if (!gone && npDocked && npAutoDockedByScroll && npCurrentDockSlot === npDockSlot){
        if (npPreScrollDock === 'filt-l'){
          npPreScrollDock = null;
          npUndock(true);
          npDock(npDockSlotBand);
        } else if (npPreScrollDock === 'filt-r'){
          npPreScrollDock = null;
          npUndock(true);
          npDock(npDockSlotFiltR);
        }
      }
    }, {threshold: [0, 0.5, 1]}).observe(npFiltersEl);
  }

  window.nowPlayingId = null;
  window.playFilteredTracks = async (uris, shuffle) => {
    const tk = await spotifyUserToken(); if (!tk){ toast('Conecte o Spotify para reproduzir.'); return; }
    await spPlayWithFallback(tk, {uris: uris.slice(0, 100)}, shuffle, 'https://open.spotify.com/', shuffle ? 'Aleatório iniciado ✓' : 'Faixas iniciadas ✓');
  };
  poll();
  setInterval(poll, 5000);
})();
