// Anime data for anistream.to - Popular Anime Collection
const animeData = [
    // Action (30+ titles)
    { id: 1, title: "Attack on Titan", category: "action", rating: 9.0, episodes: 75, description: "Humanity fights for survival against the Titans.", year: 2013 },
    { id: 2, title: "Demon Slayer", category: "action", rating: 8.7, episodes: 44, description: "A boy becomes a demon slayer to save his sister.", year: 2019 },
    { id: 3, title: "Jujutsu Kaisen", category: "action", rating: 8.6, episodes: 24, description: "High school students fight cursed spirits.", year: 2020 },
    { id: 4, title: "One Punch Man", category: "action", rating: 8.7, episodes: 24, description: "A hero who can defeat any enemy with one punch.", year: 2015 },
    { id: 5, title: "My Hero Academia", category: "action", rating: 8.4, episodes: 113, description: "A world where almost everyone has superpowers.", year: 2016 },
    { id: 6, title: "Naruto", category: "action", rating: 8.4, episodes: 220, description: "A young ninja seeks recognition from his peers.", year: 2002 },
    { id: 7, title: "One Piece", category: "action", rating: 9.0, episodes: 1000, description: "Pirates search for the ultimate treasure.", year: 1999 },
    { id: 8, title: "Dragon Ball Z", category: "action", rating: 8.7, episodes: 291, description: "Goku and friends defend Earth from powerful enemies.", year: 1989 },
    { id: 9, title: "Bleach", category: "action", rating: 8.2, episodes: 366, description: "A teenager becomes a Soul Reaper.", year: 2004 },
    { id: 10, title: "Hunter x Hunter", category: "action", rating: 9.0, episodes: 148, description: "A boy searches for his missing father.", year: 2011 },
    { id: 11, title: "Fullmetal Alchemist: Brotherhood", category: "action", rating: 9.1, episodes: 64, description: "Two brothers search for the Philosopher's Stone.", year: 2009 },
    { id: 12, title: "Tokyo Ghoul", category: "action", rating: 7.8, episodes: 48, description: "A student becomes half-ghoul after an attack.", year: 2014 },
    { id: 13, title: "Mob Psycho 100", category: "action", rating: 8.7, episodes: 37, description: "A psychic middle schooler tries to live a normal life.", year: 2016 },
    { id: 14, title: "Chainsaw Man", category: "action", rating: 8.6, episodes: 12, description: "A young man becomes a devil hunter.", year: 2022 },
    { id: 15, title: "Black Clover", category: "action", rating: 7.9, episodes: 170, description: "A magicless boy aims to become the Wizard King.", year: 2017 },
    { id: 16, title: "Fire Force", category: "action", rating: 7.6, episodes: 48, description: "Firefighters fight infernals in a world where people spontaneously combust.", year: 2019 },
    { id: 17, title: "Vinland Saga", category: "action", rating: 8.8, episodes: 24, description: "A young Viking seeks revenge for his father's death.", year: 2019 },
    { id: 18, title: "Parasyte", category: "action", rating: 8.3, episodes: 24, description: "A high schooler's hand is taken over by an alien parasite.", year: 2014 },
    { id: 19, title: "Akame ga Kill", category: "action", rating: 7.8, episodes: 24, description: "An assassin group fights against a corrupt empire.", year: 2014 },
    { id: 20, title: "Kill la Kill", category: "action", rating: 7.9, episodes: 24, description: "A girl seeks revenge with a sentient school uniform.", year: 2013 },
    { id: 21, title: "Gurren Lagann", category: "action", rating: 8.6, episodes: 27, description: "Humans fight against the Spiral King in mechs.", year: 2007 },
    { id: 22, title: "Code Geass", category: "action", rating: 8.7, episodes: 50, description: "A prince gains the power of absolute obedience.", year: 2006 },
    { id: 23, title: "Death Note", category: "action", rating: 9.0, episodes: 37, description: "A student finds a notebook that can kill anyone.", year: 2006 },
    { id: 24, title: "Cowboy Bebop", category: "action", rating: 8.8, episodes: 26, description: "Bounty hunters travel through space.", year: 1998 },
    { id: 25, title: "Samurai Champloo", category: "action", rating: 8.5, episodes: 26, description: "Three travelers search for a samurai who smells of sunflowers.", year: 2004 },
    { id: 26, title: "Trigun", category: "action", rating: 8.2, episodes: 26, description: "A pacifist with a huge bounty on his head.", year: 1998 },
    { id: 27, title: "Hellsing Ultimate", category: "action", rating: 8.3, episodes: 10, description: "Vampire Alucard fights supernatural threats.", year: 2006 },
    { id: 28, title: "JoJo's Bizarre Adventure", category: "action", rating: 8.4, episodes: 190, description: "Multiple generations of the Joestar family fight evil.", year: 2012 },
    { id: 29, title: "Berserk", category: "action", rating: 8.7, episodes: 25, description: "A mercenary seeks revenge against his former friend.", year: 1997 },
    { id: 30, title: "Dragon Ball Super", category: "action", rating: 7.9, episodes: 131, description: "Goku and friends face new threats after defeating Buu.", year: 2015 },
    { id: 31, title: "Naruto Shippuden", category: "action", rating: 8.7, episodes: 500, description: "Naruto returns after training to save his friend.", year: 2007 },
    { id: 32, title: "Boruto: Naruto Next Generations", category: "action", rating: 6.5, episodes: 293, description: "Naruto's son faces new challenges as a ninja.", year: 2017 },
    { id: 33, title: "Blue Exorcist", category: "action", rating: 7.5, episodes: 37, description: "The son of Satan becomes an exorcist.", year: 2011 },
    { id: 34, title: "Soul Eater", category: "action", rating: 7.8, episodes: 51, description: "Students at a school for weapons and meisters.", year: 2008 },
    { id: 35, title: "Fairy Tail", category: "action", rating: 7.5, episodes: 328, description: "A wizard guild goes on magical adventures.", year: 2009 },
    
    // Romance (25+ titles)
    { id: 36, title: "Your Name", category: "romance", rating: 8.8, episodes: 1, description: "Two teenagers swap bodies and fall in love.", year: 2016 },
    { id: 37, title: "Toradora!", category: "romance", rating: 8.1, episodes: 25, description: "Two high schoolers help each other with their crushes.", year: 2008 },
    { id: 38, title: "Fruits Basket", category: "romance", rating: 8.2, episodes: 63, description: "A girl discovers a family's zodiac curse.", year: 2019 },
    { id: 39, title: "Kaguya-sama: Love is War", category: "romance", rating: 8.5, episodes: 37, description: "Two student council members try to make each other confess.", year: 2019 },
    { id: 40, title: "Clannad", category: "romance", rating: 8.1, episodes: 47, description: "A delinquent helps a lonely girl revive the drama club.", year: 2007 },
    { id: 41, title: "Your Lie in April", category: "romance", rating: 8.6, episodes: 22, description: "A pianist meets a violinist who changes his life.", year: 2014 },
    { id: 42, title: "Horimiya", category: "romance", rating: 8.2, episodes: 13, description: "Two high schoolers discover each other's secret sides.", year: 2021 },
    { id: 43, title: "Oregairu", category: "romance", rating: 8.2, episodes: 38, description: "A loner helps others with their problems.", year: 2013 },
    { id: 44, title: "Rent-A-Girlfriend", category: "romance", rating: 6.5, episodes: 24, description: "A college student rents a girlfriend.", year: 2020 },
    { id: 45, title: "Weathering With You", category: "romance", rating: 8.2, episodes: 1, description: "A boy meets a girl who can control the weather.", year: 2019 },
    { id: 46, title: "5 Centimeters Per Second", category: "romance", rating: 7.5, episodes: 1, description: "A story about distance and time separating two lovers.", year: 2007 },
    { id: 47, title: "The Garden of Words", category: "romance", rating: 7.6, episodes: 1, description: "A student and a woman meet in a garden on rainy mornings.", year: 2013 },
    { id: 48, title: "A Silent Voice", category: "romance", rating: 8.9, episodes: 1, description: "A former bully seeks redemption and reconnects with a deaf girl.", year: 2016 },
    { id: 49, title: "Lovely Complex", category: "romance", rating: 7.8, episodes: 24, description: "A tall girl and short boy navigate high school romance.", year: 2007 },
    { id: 50, title: "Kimi ni Todoke", category: "romance", rating: 8.0, episodes: 38, description: "A misunderstood girl makes friends and finds love.", year: 2009 },
    { id: 51, title: "Nisekoi", category: "romance", rating: 7.4, episodes: 20, description: "A fake relationship turns into real feelings.", year: 2014 },
    { id: 52, title: "Golden Time", category: "romance", rating: 7.8, episodes: 24, description: "College students navigate love and amnesia.", year: 2013 },
    { id: 53, title: "ReLIFE", category: "romance", rating: 8.0, episodes: 13, description: "A man gets a second chance at high school life.", year: 2016 },
    { id: 54, title: "Wotakoi: Love is Hard for Otaku", category: "romance", rating: 7.8, episodes: 11, description: "Office workers who are also otaku find love.", year: 2018 },
    { id: 55, title: "Tsuki ga Kirei", category: "romance", rating: 8.1, episodes: 12, description: "Two middle schoolers experience first love.", year: 2017 },
    { id: 56, title: "Tonikawa: Over the Moon For You", category: "romance", rating: 7.9, episodes: 12, description: "A boy marries a mysterious girl he saved.", year: 2020 },
    { id: 57, title: "My Dress-Up Darling", category: "romance", rating: 8.1, episodes: 12, description: "A cosplayer and a doll maker become friends.", year: 2022 },
    { id: 58, title: "Komi Can't Communicate", category: "romance", rating: 7.8, episodes: 24, description: "A boy helps a girl with communication anxiety.", year: 2021 },
    { id: 59, title: "Spy x Family", category: "romance", rating: 8.5, episodes: 25, description: "A spy creates a fake family for a mission.", year: 2022 },
    { id: 60, title: "The Quintessential Quintuplets", category: "romance", rating: 7.8, episodes: 24, description: "A tutor teaches five identical quintuplet sisters.", year: 2019 },
    
    // Comedy (25+ titles)
    { id: 61, title: "Gintama", category: "comedy", rating: 9.0, episodes: 367, description: "Samurai in an alternate-history Japan.", year: 2006 },
    { id: 62, title: "The Disastrous Life of Saiki K", category: "comedy", rating: 8.4, episodes: 120, description: "A psychic tries to live a normal life.", year: 2016 },
    { id: 63, title: "Konosuba", category: "comedy", rating: 8.1, episodes: 20, description: "A gamer is reincarnated in a fantasy world.", year: 2016 },
    { id: 64, title: "Nichijou", category: "comedy", rating: 8.3, episodes: 26, description: "The daily lives of high school students.", year: 2011 },
    { id: 65, title: "Grand Blue", category: "comedy", rating: 8.3, episodes: 12, description: "College students join a diving club.", year: 2018 },
    { id: 66, title: "Daily Lives of High School Boys", category: "comedy", rating: 8.1, episodes: 12, description: "Three friends navigate high school life.", year: 2012 },
    { id: 67, title: "Asobi Asobase", category: "comedy", rating: 7.8, episodes: 12, description: "Three girls play games after school.", year: 2018 },
    { id: 68, title: "Hinamatsuri", category: "comedy", rating: 8.1, episodes: 12, description: "A yakuza member adopts a psychic girl.", year: 2018 },
    { id: 69, title: "Gekkan Shoujo Nozaki-kun", category: "comedy", rating: 8.0, episodes: 12, description: "A girl discovers her crush is a shoujo manga artist.", year: 2014 },
    { id: 70, title: "Barakamon", category: "comedy", rating: 8.2, episodes: 12, description: "A calligrapher moves to a remote island.", year: 2014 },
    { id: 71, title: "Working!!", category: "comedy", rating: 7.6, episodes: 39, description: "Employees at a family restaurant.", year: 2010 },
    { id: 72, title: "The Devil is a Part-Timer!", category: "comedy", rating: 7.8, episodes: 13, description: "The Devil works at a fast food restaurant.", year: 2013 },
    { id: 73, title: "Lucky Star", category: "comedy", rating: 7.4, episodes: 24, description: "Four high school girls discuss everyday topics.", year: 2007 },
    { id: 74, title: "Azumanga Daioh", category: "comedy", rating: 7.8, episodes: 26, description: "Six high school girls and their daily lives.", year: 2002 },
    { id: 75, title: "Ouran High School Host Club", category: "comedy", rating: 8.1, episodes: 26, description: "A girl joins a host club to pay off a debt.", year: 2006 },
    { id: 76, title: "GTO: Great Teacher Onizuka", category: "comedy", rating: 8.6, episodes: 43, description: "A former gang member becomes a teacher.", year: 1999 },
    { id: 77, title: "Prison School", category: "comedy", rating: 7.5, episodes: 12, description: "Five boys attend an all-girls school.", year: 2015 },
    { id: 78, title: "Shimoneta", category: "comedy", rating: 7.2, episodes: 12, description: "A world where dirty jokes are illegal.", year: 2015 },
    { id: 79, title: "Haven't You Heard? I'm Sakamoto", category: "comedy", rating: 7.8, episodes: 12, description: "A perfect student who's cool at everything.", year: 2016 },
    { id: 80, title: "Aho-Girl", category: "comedy", rating: 6.8, episodes: 12, description: "An idiot girl and her childhood friend.", year: 2017 },
    { id: 81, title: "Miss Kobayashi's Dragon Maid", category: "comedy", rating: 7.8, episodes: 13, description: "A dragon becomes a maid for an office worker.", year: 2017 },
    { id: 82, title: "K-On!", category: "comedy", rating: 7.9, episodes: 41, description: "High school girls form a light music club.", year: 2009 },
    { id: 83, title: "Love, Chunibyo & Other Delusions", category: "comedy", rating: 7.7, episodes: 24, description: "A boy tries to leave his chuunibyou past behind.", year: 2012 },
    { id: 84, title: "No Game No Life", category: "comedy", rating: 8.0, episodes: 12, description: "Siblings are transported to a world where everything is decided by games.", year: 2014 },
    { id: 85, title: "The Melancholy of Haruhi Suzumiya", category: "comedy", rating: 7.9, episodes: 28, description: "A high schooler forms a club to find aliens and espers.", year: 2006 },
    
    // Drama (25+ titles)
    { id: 86, title: "Violet Evergarden", category: "drama", rating: 8.7, episodes: 13, description: "A former soldier becomes an auto memory doll.", year: 2018 },
    { id: 87, title: "Anohana", category: "drama", rating: 8.3, episodes: 11, description: "A ghost helps friends reconcile.", year: 2011 },
    { id: 88, title: "March Comes in Like a Lion", category: "drama", rating: 8.6, episodes: 44, description: "A shogi player finds a new family.", year: 2016 },
    { id: 89, title: "Clannad: After Story", category: "drama", rating: 8.9, episodes: 24, description: "The continuation of Tomoya and Nagisa's story.", year: 2008 },
    { id: 90, title: "Erased", category: "drama", rating: 8.5, episodes: 12, description: "A man travels back in time to save his mother.", year: 2016 },
    { id: 91, title: "Plastic Memories", category: "drama", rating: 7.9, episodes: 13, description: "A man works with androids that have limited lifespans.", year: 2015 },
    { id: 92, title: "I Want to Eat Your Pancreas", category: "drama", rating: 8.2, episodes: 1, description: "A boy befriends a girl with a terminal illness.", year: 2018 },
    { id: 93, title: "Grave of the Fireflies", category: "drama", rating: 8.5, episodes: 1, description: "Two siblings struggle to survive during WWII.", year: 1988 },
    { id: 94, title: "Wolf Children", category: "drama", rating: 8.2, episodes: 1, description: "A mother raises half-wolf children alone.", year: 2012 },
    { id: 95, title: "The Boy and the Beast", category: "drama", rating: 7.8, episodes: 1, description: "A boy is raised by a beast in a parallel world.", year: 2015 },
    { id: 96, title: "Maquia: When the Promised Flower Blooms", category: "drama", rating: 7.9, episodes: 1, description: "An immortal girl raises a human child.", year: 2018 },
    { id: 97, title: "In This Corner of the World", category: "drama", rating: 7.9, episodes: 1, description: "A young woman's life during WWII in Hiroshima.", year: 2016 },
    { id: 98, title: "Colorful", category: "drama", rating: 7.6, episodes: 1, description: "A soul gets a second chance at life.", year: 2010 },
    { id: 99, title: "The Girl Who Leapt Through Time", category: "drama", rating: 7.8, episodes: 1, description: "A girl gains the ability to time travel.", year: 2006 },
    { id: 100, title: "5 Centimeters Per Second", category: "drama", rating: 7.5, episodes: 1, description: "A story about distance and time separating two lovers.", year: 2007 },
    { id: 101, title: "Tokyo Magnitude 8.0", category: "drama", rating: 7.8, episodes: 11, description: "Siblings survive a massive earthquake in Tokyo.", year: 2009 },
    { id: 102, title: "Angel Beats!", category: "drama", rating: 7.8, episodes: 13, description: "Students in the afterlife fight against God.", year: 2010 },
    { id: 103, title: "Charlotte", category: "drama", rating: 7.7, episodes: 13, description: "Teenagers with special abilities face challenges.", year: 2015 },
    { id: 104, title: "Re:Zero", category: "drama", rating: 8.2, episodes: 50, description: "A boy is transported to a fantasy world with a reset ability.", year: 2016 },
    { id: 105, title: "Steins;Gate", category: "drama", rating: 9.1, episodes: 24, description: "A group of friends accidentally invent time travel.", year: 2011 },
    { id: 106, title: "Monster", category: "drama", rating: 8.8, episodes: 74, description: "A doctor hunts down a serial killer he once saved.", year: 2004 },
    { id: 107, title: "Psycho-Pass", category: "drama", rating: 8.4, episodes: 22, description: "Police use a system that measures criminal intent.", year: 2012 },
    { id: 108, title: "Paranoia Agent", category: "drama", rating: 7.9, episodes: 13, description: "A mysterious assailant attacks people with a golden bat.", year: 2004 },
    { id: 109, title: "Perfect Blue", category: "drama", rating: 8.0, episodes: 1, description: "An idol's transition to acting leads to psychological horror.", year: 1997 },
    { id: 110, title: "Paprika", category: "drama", rating: 7.7, episodes: 1, description: "A device that allows therapists to enter patients' dreams is stolen.", year: 2006 },
    
    // Fantasy (30+ titles)
    { id: 111, title: "Spirited Away", category: "fantasy", rating: 8.6, episodes: 1, description: "A girl must work in a spirit world to save her parents.", year: 2001 },
    { id: 112, title: "Made in Abyss", category: "fantasy", rating: 8.7, episodes: 13, description: "Children explore a mysterious abyss.", year: 2017 },
    { id: 113, title: "Overlord", category: "fantasy", rating: 7.9, episodes: 52, description: "A gamer is trapped in his favorite game.", year: 2015 },
    { id: 114, title: "That Time I Got Reincarnated as a Slime", category: "fantasy", rating: 8.1, episodes: 48, description: "A man is reincarnated as a slime in a fantasy world.", year: 2018 },
    { id: 115, title: "Mushoku Tensei", category: "fantasy", rating: 8.3, episodes: 23, description: "A man is reincarnated in a fantasy world with magic.", year: 2021 },
    { id: 116, title: "The Rising of the Shield Hero", category: "fantasy", rating: 7.9, episodes: 25, description: "A gamer is summoned as the Shield Hero.", year: 2019 },
    { id: 117, title: "Sword Art Online", category: "fantasy", rating: 7.2, episodes: 96, description: "Players are trapped in a virtual reality game.", year: 2012 },
    { id: 118, title: "Howl's Moving Castle", category: "fantasy", rating: 8.2, episodes: 1, description: "A young woman is cursed and seeks help from a wizard.", year: 2004 },
    { id: 119, title: "Princess Mononoke", category: "fantasy", rating: 8.4, episodes: 1, description: "A prince becomes involved in a struggle between humans and forest gods.", year: 1997 },
    { id: 120, title: "Castle in the Sky", category: "fantasy", rating: 8.0, episodes: 1, description: "A girl and boy search for a floating castle.", year: 1986 },
    { id: 121, title: "The Ancient Magus' Bride", category: "fantasy", rating: 7.9, episodes: 24, description: "A girl becomes an apprentice to a mage.", year: 2017 },
    { id: 122, title: "Fate/Zero", category: "fantasy", rating: 8.7, episodes: 25, description: "Mages summon historical heroes to fight in a war.", year: 2011 },
    { id: 123, title: "Fate/stay night: Unlimited Blade Works", category: "fantasy", rating: 8.2, episodes: 26, description: "A high schooler is drawn into a war for the Holy Grail.", year: 2014 },
    { id: 124, title: "Fate/stay night: Heaven's Feel", category: "fantasy", rating: 8.3, episodes: 3, description: "The dark route of the Holy Grail War.", year: 2017 },
    { id: 125, title: "The Seven Deadly Sins", category: "fantasy", rating: 7.6, episodes: 100, description: "Knights with the power of the seven deadly sins.", year: 2014 },
    { id: 126, title: "Is It Wrong to Try to Pick Up Girls in a Dungeon?", category: "fantasy", rating: 7.5, episodes: 37, description: "An adventurer explores a dungeon with gods.", year: 2015 },
    { id: 127, title: "Goblin Slayer", category: "fantasy", rating: 7.4, episodes: 12, description: "An adventurer specializes in killing goblins.", year: 2018 },
    { id: 128, title: "The Saga of Tanya the Evil", category: "fantasy", rating: 7.7, episodes: 12, description: "A salaryman is reincarnated as a girl in a war-torn world.", year: 2017 },
    { id: 129, title: "Log Horizon", category: "fantasy", rating: 7.8, episodes: 62, description: "Players are trapped in an MMORPG.", year: 2013 },
    { id: 130, title: "Overlord", category: "fantasy", rating: 7.9, episodes: 52, description: "A gamer is trapped in his favorite game.", year: 2015 },
    { id: 131, title: "Re:Zero", category: "fantasy", rating: 8.2, episodes: 50, description: "A boy is transported to a fantasy world with a reset ability.", year: 2016 },
    { id: 132, title: "The Promised Neverland", category: "fantasy", rating: 8.3, episodes: 23, description: "Orphans discover the dark truth about their orphanage.", year: 2019 },
    { id: 133, title: "Made in Abyss", category: "fantasy", rating: 8.7, episodes: 13, description: "Children explore a mysterious abyss.", year: 2017 },
    { id: 134, title: "Land of the Lustrous", category: "fantasy", rating: 8.0, episodes: 12, description: "Gem people fight against moon people.", year: 2017 },
    { id: 135, title: "Houseki no Kuni", category: "fantasy", rating: 8.0, episodes: 12, description: "Immortal gem beings fight against the Lunarians.", year: 2017 },
    { id: 136, title: "Somali and the Forest Spirit", category: "fantasy", rating: 7.6, episodes: 12, description: "A golem and a human child travel together.", year: 2020 },
    { id: 137, title: "The Misfit of Demon King Academy", category: "fantasy", rating: 7.3, episodes: 13, description: "A demon king reincarnates and enrolls in an academy.", year: 2020 },
    { id: 138, title: "So I'm a Spider, So What?", category: "fantasy", rating: 7.4, episodes: 24, description: "A student is reincarnated as a spider in a fantasy world.", year: 2021 },
    { id: 139, title: "Jobless Reincarnation", category: "fantasy", rating: 8.3, episodes: 23, description: "A man is reincarnated in a fantasy world with magic.", year: 2021 },
    { id: 140, title: "Tower of God", category: "fantasy", rating: 7.7, episodes: 13, description: "A boy climbs a tower to find his friend.", year: 2020 },
    
    // More Popular Anime
    { id: 141, title: "Haikyuu!!", category: "action", rating: 8.7, episodes: 85, description: "A high school volleyball team aims for nationals.", year: 2014 },
    { id: 142, title: "Kuroko's Basketball", category: "action", rating: 8.2, episodes: 75, description: "A high school basketball team with extraordinary players.", year: 2012 },
    { id: 143, title: "Dr. Stone", category: "action", rating: 8.2, episodes: 35, description: "Humanity is petrified, and a scientist tries to rebuild civilization.", year: 2019 },
    { id: 144, title: "The Promised Neverland", category: "action", rating: 8.3, episodes: 23, description: "Orphans discover the dark truth about their orphanage.", year: 2019 },
    { id: 145, title: "Tokyo Revengers", category: "action", rating: 7.8, episodes: 24, description: "A man travels back in time to save his girlfriend.", year: 2021 },
    { id: 146, title: "Hell's Paradise", category: "action", rating: 7.9, episodes: 13, description: "Criminals are sent to an island to find the elixir of life.", year: 2023 },
    { id: 147, title: "Blue Lock", category: "action", rating: 8.0, episodes: 24, description: "A soccer player joins a program to create the world's best striker.", year: 2022 },
    { id: 148, title: "Classroom of the Elite", category: "action", rating: 7.8, episodes: 25, description: "A high school student hides his true abilities.", year: 2017 },
    { id: 149, title: "Assassination Classroom", category: "action", rating: 8.2, episodes: 47, description: "Students must assassinate their alien teacher.", year: 2015 },
    { id: 150, title: "Seraph of the End", category: "action", rating: 7.4, episodes: 24, description: "Humanity fights vampires in a post-apocalyptic world.", year: 2015 },
    { id: 151, title: "Noragami", category: "action", rating: 7.9, episodes: 25, description: "A minor god seeks to become famous.", year: 2014 },
    { id: 152, title: "Darker than Black", category: "action", rating: 7.8, episodes: 25, description: "Contractors with special abilities work as spies.", year: 2007 },
    { id: 153, title: "Psycho-Pass", category: "action", rating: 8.4, episodes: 22, description: "Police use a system that measures criminal intent.", year: 2012 },
    { id: 154, title: "Ghost in the Shell", category: "action", rating: 8.0, episodes: 26, description: "Cyborg police officers fight cybercrime.", year: 1995 },
    { id: 155, title: "Akira", category: "action", rating: 8.1, episodes: 1, description: "A biker gains telekinetic powers in Neo-Tokyo.", year: 1988 },
    { id: 156, title: "Neon Genesis Evangelion", category: "action", rating: 8.5, episodes: 26, description: "Teenagers pilot mechs to fight mysterious beings.", year: 1995 },
    { id: 157, title: "Gurren Lagann", category: "action", rating: 8.6, episodes: 27, description: "Humans fight against the Spiral King in mechs.", year: 2007 },
    { id: 158, title: "FLCL", category: "action", rating: 7.9, episodes: 6, description: "A boy's life changes when an alien arrives on a Vespa.", year: 2000 },
    { id: 159, title: "Kabaneri of the Iron Fortress", category: "action", rating: 7.3, episodes: 12, description: "Humans fight zombie-like creatures on a train.", year: 2016 },
    { id: 160, title: "God Eater", category: "action", rating: 6.9, episodes: 13, description: "Humans fight monsters called Aragami.", year: 2015 },
    
    // More Romance
    { id: 161, title: "Orange", category: "romance", rating: 7.8, episodes: 13, description: "A girl receives letters from her future self.", year: 2016 },
    { id: 162, title: "Ao Haru Ride", category: "romance", rating: 7.7, episodes: 12, description: "A girl reunites with her middle school crush.", year: 2014 },
    { id: 163, title: "Say I Love You", category: "romance", rating: 7.6, episodes: 13, description: "A loner girl makes friends and finds love.", year: 2012 },
    { id: 164, title: "Kaichou wa Maid-sama!", category: "romance", rating: 7.9, episodes: 26, description: "A student council president works at a maid cafe.", year: 2010 },
    { id: 165, title: "Sukitte Ii na yo", category: "romance", rating: 7.6, episodes: 13, description: "A loner girl makes friends and finds love.", year: 2012 },
    { id: 166, title: "Kamisama Kiss", category: "romance", rating: 7.8, episodes: 25, description: "A girl becomes a land god and meets a fox familiar.", year: 2012 },
    { id: 167, title: "Snow White with the Red Hair", category: "romance", rating: 7.9, episodes: 24, description: "A herbalist runs away and meets a prince.", year: 2015 },
    { id: 168, title: "Yona of the Dawn", category: "romance", rating: 8.0, episodes: 24, description: "A princess goes on a journey to reclaim her kingdom.", year: 2014 },
    { id: 169, title: "Fruits Basket (2001)", category: "romance", rating: 7.8, episodes: 26, description: "A girl discovers a family's zodiac curse.", year: 2001 },
    { id: 170, title: "Ouran High School Host Club", category: "romance", rating: 8.1, episodes: 26, description: "A girl joins a host club to pay off a debt.", year: 2006 },
    
    // More Comedy
    { id: 171, title: "Cromartie High School", category: "comedy", rating: 7.6, episodes: 26, description: "A normal student attends a school full of delinquents.", year: 2003 },
    { id: 172, title: "Excel Saga", category: "comedy", rating: 7.2, episodes: 26, description: "A girl works for an organization trying to conquer the world.", year: 1999 },
    { id: 173, title: "Panty & Stocking with Garterbelt", category: "comedy", rating: 7.5, episodes: 13, description: "Two angels fight ghosts in a crude comedy style.", year: 2010 },
    { id: 174, title: "Beelzebub", category: "comedy", rating: 7.6, episodes: 60, description: "A delinquent becomes the caretaker of the demon lord's son.", year: 2011 },
    { id: 175, title: "SKET Dance", category: "comedy", rating: 7.5, episodes: 77, description: "A school club helps students with their problems.", year: 2011 },
    { id: 176, title: "Danshi Koukousei no Nichijou", category: "comedy", rating: 8.1, episodes: 12, description: "Three friends navigate high school life.", year: 2012 },
    { id: 177, title: "Arakawa Under the Bridge", category: "comedy", rating: 7.4, episodes: 26, description: "A man lives under a bridge with eccentric people.", year: 2010 },
    { id: 178, title: "Baka and Test", category: "comedy", rating: 7.4, episodes: 26, description: "Students battle using avatars based on test scores.", year: 2010 },
    
    // More Drama
    { id: 181, title: "Banana Fish", category: "drama", rating: 8.3, episodes: 24, description: "A street gang leader investigates a mysterious drug.", year: 2018 },
    { id: 182, title: "Given", category: "drama", rating: 8.0, episodes: 11, description: "A boy joins a band and finds love.", year: 2019 },
    { id: 183, title: "Yuri on Ice", category: "drama", rating: 8.0, episodes: 12, description: "A figure skater makes a comeback with a new coach.", year: 2016 },
    { id: 184, title: "Run with the Wind", category: "drama", rating: 8.4, episodes: 23, description: "College students form a running team.", year: 2018 },
    { id: 185, title: "Ping Pong the Animation", category: "drama", rating: 8.6, episodes: 11, description: "Two friends compete in table tennis.", year: 2014 },
    { id: 186, title: "Shouwa Genroku Rakugo Shinjuu", category: "drama", rating: 8.6, episodes: 25, description: "A former yakuza becomes a rakugo performer.", year: 2016 },
    { id: 187, title: "Nana", category: "drama", rating: 8.5, episodes: 47, description: "Two women named Nana become roommates.", year: 2006 },
    { id: 188, title: "Honey and Clover", category: "drama", rating: 8.0, episodes: 36, description: "Art students navigate love and life.", year: 2005 },
    { id: 189, title: "Kids on the Slope", category: "drama", rating: 8.1, episodes: 12, description: "Three friends bond over jazz music.", year: 2012 },
    { id: 190, title: "Beck: Mongolian Chop Squad", category: "drama", rating: 8.2, episodes: 26, description: "A boy joins a rock band.", year: 2004 },
    
    // More Fantasy
    { id: 191, title: "The Eminence in Shadow", category: "fantasy", rating: 7.8, episodes: 20, description: "A boy pretends to be a mastermind in a fantasy world.", year: 2022 },
    { id: 192, title: "Arifureta", category: "fantasy", rating: 6.8, episodes: 25, description: "A student is transported to a fantasy world and becomes overpowered.", year: 2019 },
    { id: 193, title: "Wise Man's Grandchild", category: "fantasy", rating: 6.9, episodes: 12, description: "A man is reincarnated with modern knowledge in a fantasy world.", year: 2019 },
    { id: 194, title: "How Not to Summon a Demon Lord", category: "fantasy", rating: 6.7, episodes: 24, description: "A gamer is transported to his game world.", year: 2018 },
    { id: 195, title: "The World's Finest Assassin Gets Reincarnated", category: "fantasy", rating: 7.3, episodes: 12, description: "An assassin is reincarnated to kill a hero.", year: 2021 },
    { id: 196, title: "Trapped in a Dating Sim", category: "fantasy", rating: 7.2, episodes: 12, description: "A man is reincarnated in an otome game world.", year: 2022 },
    { id: 197, title: "The Strongest Sage with the Weakest Crest", category: "fantasy", rating: 6.5, episodes: 12, description: "A sage is reincarnated with a weak crest.", year: 2022 },
    { id: 198, title: "Black Summoner", category: "fantasy", rating: 6.6, episodes: 12, description: "A man is reincarnated as a summoner.", year: 2022 },
    { id: 199, title: "Parallel World Pharmacy", category: "fantasy", rating: 7.0, episodes: 12, description: "A pharmacist is reincarnated in a fantasy world.", year: 2022 },
    { id: 200, title: "Reincarnated as a Sword", category: "fantasy", rating: 7.1, episodes: 12, description: "A man is reincarnated as a sword and meets a cat girl.", year: 2022 }
];

// Current filter state
let currentCategory = 'all';
let currentType = 'all';
let currentSearch = '';

// Add type information to anime data (TV, Movie, OVA)
animeData.forEach(anime => {
    if (!anime.type) {
        // Movies are usually single episode
        if (anime.episodes === 1) {
            anime.type = 'movie';
        } else if (anime.episodes <= 10) {
            anime.type = 'ova';
        } else {
            anime.type = 'tv';
        }
    }
    
    // Map categories to match filter genres
    if (anime.category === 'action') anime.genres = ['action', 'adventure'];
    else if (anime.category === 'fantasy') anime.genres = ['fantasy', 'supernatural'];
    else if (anime.category === 'drama') anime.genres = ['drama'];
    else if (anime.category === 'romance') anime.genres = ['romance', 'drama'];
    else if (anime.category === 'comedy') anime.genres = ['comedy'];
    else anime.genres = [anime.category];
});

// Get popular anime (top rated and recent)
function getPopularAnime() {
    const sorted = [...animeData].sort((a, b) => {
        if (b.rating !== a.rating) {
            return b.rating - a.rating;
        }
        return b.year - a.year;
    });
    return sorted.slice(0, 12);
}

// Get new releases (recent anime)
function getNewReleases() {
    const sorted = [...animeData].sort((a, b) => b.year - a.year);
    return sorted.slice(0, 12);
}

// Get ongoing anime (recent with many episodes)
function getOnGoingAnime() {
    const sorted = [...animeData]
        .filter(a => a.year >= 2020 && a.episodes > 12)
        .sort((a, b) => b.year - a.year);
    return sorted.slice(0, 12);
}

// Get recent updates (latest added)
function getRecentUpdates() {
    const sorted = [...animeData].sort((a, b) => b.id - a.id);
    return sorted.slice(0, 12);
}

// Display anime in grid
function displayAnimeGrid(animeList, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    
    grid.innerHTML = '';
    
    animeList.forEach(anime => {
        const card = document.createElement('div');
        card.className = 'anime-card';
        card.onclick = () => openAnimeModal(anime);
        
        const firstLetter = anime.title.charAt(0).toUpperCase();
        const episodeText = anime.episodes === 1 ? 'Movie' : `${anime.episodes} eps`;
        
        card.innerHTML = `
            <div class="anime-card-image">${firstLetter}</div>
            <div class="anime-card-info">
                <div class="anime-card-title">${anime.title}</div>
                <div class="anime-card-meta">
                    <span class="anime-card-rating">⭐ ${anime.rating}</span>
                    <span class="anime-card-episodes">${episodeText}</span>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Display popular anime
function displayPopularAnime() {
    displayAnimeGrid(getPopularAnime(), 'popularAnimeGrid');
}

// Display new releases
function displayNewReleases() {
    displayAnimeGrid(getNewReleases(), 'newReleasesGrid');
}

// Display ongoing anime
function displayOnGoing() {
    displayAnimeGrid(getOnGoingAnime(), 'ongoingGrid');
}

// Display recent updates
function displayRecentUpdates() {
    displayAnimeGrid(getRecentUpdates(), 'recentGrid');
}

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Display all sections
    displayPopularAnime();
    displayNewReleases();
    displayOnGoing();
    displayRecentUpdates();
    displayAnime(animeData);
    
    // Search functionality (hero search)
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        searchInput.addEventListener('input', function() {
            if (this.value === '') {
                currentSearch = '';
                filterAnime();
            }
        });
    }
    
    // Nav search functionality
    const searchBtnNav = document.getElementById('searchBtnNav');
    const searchInputNav = document.getElementById('searchInputNav');
    
    if (searchBtnNav) {
        searchBtnNav.addEventListener('click', function() {
            currentSearch = searchInputNav.value.trim();
            filterAnime();
            document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (searchInputNav) {
        searchInputNav.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                currentSearch = this.value.trim();
                filterAnime();
                document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Genre filter buttons
    const genreButtons = document.querySelectorAll('#genreFilters .filter-btn');
    genreButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            genreButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-filter');
            filterAnime();
        });
    });
    
    // Type filter buttons
    const typeButtons = document.querySelectorAll('#typeFilters .filter-btn');
    typeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            typeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentType = this.getAttribute('data-type');
            filterAnime();
        });
    });
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            const target = this.getAttribute('href');
            if (target.startsWith('#')) {
                const section = document.querySelector(target);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Modal functionality
    const modal = document.getElementById('videoModal');
    const closeBtn = document.querySelector('.close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (modal) modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Display anime cards
function displayAnime(animeList) {
    const animeGrid = document.getElementById('animeGrid');
    const animeCount = document.getElementById('animeCount');
    
    if (!animeGrid) return;
    
    animeGrid.innerHTML = '';
    
    // Update count
    if (animeCount) {
        animeCount.textContent = `Showing ${animeList.length} anime${animeList.length !== 1 ? '' : ''}`;
    }
    
    animeList.forEach(anime => {
        const card = document.createElement('div');
        card.className = 'anime-card';
        card.onclick = () => openAnimeModal(anime);
        
        // Get first letter for placeholder
        const firstLetter = anime.title.charAt(0).toUpperCase();
        
        card.innerHTML = `
            <div class="anime-card-image">${firstLetter}</div>
            <div class="anime-card-info">
                <div class="anime-card-title">${anime.title}</div>
                <div class="anime-card-meta">
                    <span class="anime-card-rating">⭐ ${anime.rating}</span>
                    <span class="anime-card-episodes">${anime.episodes} eps</span>
                </div>
            </div>
        `;
        
        animeGrid.appendChild(card);
    });
}

// Filter anime by category, type, and search
function filterAnime() {
    let filtered = animeData;
    
    // Filter by genre/category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(anime => {
            if (anime.genres) {
                return anime.genres.includes(currentCategory) || anime.category === currentCategory;
            }
            return anime.category === currentCategory;
        });
    }
    
    // Filter by type
    if (currentType !== 'all') {
        filtered = filtered.filter(anime => anime.type === currentType);
    }
    
    // Filter by search
    if (currentSearch) {
        const searchLower = currentSearch.toLowerCase();
        filtered = filtered.filter(anime => 
            anime.title.toLowerCase().includes(searchLower) ||
            anime.description.toLowerCase().includes(searchLower)
        );
    }
    
    displayAnime(filtered);
}

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        currentSearch = searchInput.value.trim();
        filterAnime();
    }
}

// Open anime modal
function openAnimeModal(anime) {
    const modal = document.getElementById('videoModal');
    const videoTitle = document.getElementById('videoTitle');
    const videoDescription = document.getElementById('videoDescription');
    const videoPlayer = document.getElementById('videoPlayer');
    
    if (modal && videoTitle && videoDescription) {
        videoTitle.textContent = anime.title;
        videoDescription.innerHTML = `
            <strong>Rating:</strong> ${anime.rating}/10 ⭐<br>
            <strong>Episodes:</strong> ${anime.episodes}<br>
            <strong>Year:</strong> ${anime.year}<br>
            <strong>Category:</strong> ${anime.category.charAt(0).toUpperCase() + anime.category.slice(1)}<br><br>
            ${anime.description}
        `;
        
        // Note: In a real implementation, you would set the video source here
        // videoPlayer.src = anime.videoUrl;
        
        modal.style.display = 'block';
    }
}
