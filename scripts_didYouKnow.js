const didYouKnowScripts = [
        "Did you know the largest pumpkin ever grown weighed more than 2,700 pounds? Farmers use special techniques and lots of care to grow these giants. At that size, one pumpkin could feed hundreds of people. It’s amazing how far patience and dedication can push even something as simple as a vegetable.",
        "Did you know giraffes only sleep about 30 minutes a day? They take tiny naps standing up, often lasting just a few minutes at a time. Yet they still manage to live healthy, active lives in the wild. It’s proof that sometimes even a little rest is enough when survival depends on staying alert.",
        "Did you know some turtles can breathe through their butts? During winter, certain turtles hibernate underwater and absorb oxygen through blood vessels in their cloacas. It sounds strange, but it’s an incredible adaptation for survival. Nature always finds a way—even in the weirdest forms.",
            "Did you know octopuses have three hearts, and two of them stop beating when they swim? The third heart keeps blood flowing to the organs, while the others rest during motion. Their blood is even blue because it carries copper instead of iron. These creatures are so alien that scientists often call them the closest thing to extraterrestrials on Earth.",
            "Did you know Napoleon was once attacked by a group of rabbits? He had arranged a rabbit hunt for his men, but instead of running away, hundreds of rabbits charged at them because they thought they were being fed. Even the most powerful leaders can be humbled by the strangest things. It’s a funny reminder that nature doesn’t always respect authority.",
            "Did you know the human body contains enough carbon to make about 900 pencils? Our bodies are built from the same basic elements found in stars and soil. This connection to the universe reminds us that we’re not separate from nature—we’re part of it. Next time you write with a pencil, remember that your body carries that same stardust.",
            "Did you know cats cannot taste sweetness? Unlike humans, their taste buds don’t respond to sugar, which explains why cats aren’t drawn to candy or desserts. For them, the appeal is always in proteins and fats. It’s proof that evolution shapes even the smallest details of how we experience life.",
            "Did you know a bolt of lightning contains enough energy to toast over 100,000 slices of bread? Each strike releases an enormous amount of power, hotter than the surface of the sun. Yet it usually vanishes in less than a second. Nature’s energy is both destructive and creative—it just depends on how we look at it.",
            "Did you know penguins propose with pebbles? A male penguin searches for the smoothest, most perfect stone and offers it to the female as a sign of love. If she accepts, they form a bond and start building a nest together. It’s nature’s version of an engagement ring, proving romance exists even in the coldest places on Earth.",
            "Did you know hummingbirds are the only birds that can fly backwards? Their unique wing structure allows them to hover, move sideways, and dart in any direction. This incredible skill helps them sip nectar from flowers with precision. Watching one is like seeing nature’s version of a tiny helicopter in action.",
            "Did you know astronauts grow taller in space? Without gravity compressing their spines, astronauts can gain up to two inches in height. Unfortunately, the effect goes away when they return to Earth. Still, it shows how much gravity shapes our bodies in ways we never even notice.",
            "Did you know giant pandas have fingerprints almost identical to humans? Their prints are so similar that they could confuse forensic investigators. This small detail shows how different species can evolve surprisingly similar traits. It’s another reminder of how interconnected life on Earth really is.",
            "Did you know your stomach gets a new lining every three to four days? This constant renewal prevents your stomach from digesting itself with its powerful acids. Your body is always repairing and replacing itself behind the scenes. It’s like carrying around a factory that never stops working for your survival.",
            "Did you know jellyfish have been around for over 500 million years? That makes them older than dinosaurs, trees, and even sharks. Despite their simple bodies with no brain or bones, they’ve survived multiple mass extinctions. Their resilience shows that sometimes simplicity is the ultimate strength.",
            "Did you know the average person eats about 35 tons of food in a lifetime? That’s the weight of about six fully grown elephants. Our bodies process an incredible amount of energy and fuel to keep us alive. Every meal adds to a lifetime story of nourishment and growth.",
            "Did you know kangaroos don’t fart the same way most animals do? Their unique digestive systems produce less methane, which scientists study to reduce greenhouse gases. In their own way, kangaroos might be teaching us how to fight climate change. Even nature’s quirks can inspire solutions to global problems.",
            "Did you know the Earth rotates at about 1,000 miles per hour at the equator? Yet we don’t feel this motion because it’s smooth and constant. This speed gives us day and night, shaping the rhythm of life itself. The ground feels still, but we’re really spinning through space at breathtaking speed.",
            "Did you know sharks rarely get cancer? Their unique immune systems seem to resist many diseases that affect other animals. Scientists study them in hopes of finding clues for human medicine. These ancient creatures might one day help us fight illnesses more effectively.",
            "Did you know bees have been to space? NASA once sent bees into orbit to study how they built hives without gravity. The results showed that even in zero gravity, bees still managed to create their familiar honeycombs. It proves that nature’s instincts are strong enough to work even beyond Earth.",
            "Did you know raindrops don’t actually fall in the teardrop shape we draw? In reality, they are round when small, and larger ones flatten like hamburger buns as they fall. The shapes change with air resistance, giving each drop a unique form. It’s a reminder that reality often differs from the symbols we create.",
            "Did you know the loudest sound ever recorded was the eruption of Krakatoa in 1883? The blast was so powerful it ruptured eardrums of sailors 40 miles away and was heard over 3,000 miles from the volcano. The Earth literally shook with its force. It remains one of the most dramatic reminders of nature’s raw power.",
            "Did you know ants can lift objects 50 times their body weight? If a human had that strength, we could carry a car on our shoulders. Ants work together using this ability to build colonies and defend against threats. Their teamwork and strength prove that even the smallest creatures can achieve incredible feats.",
            "Did you know the human nose can detect over 50,000 different scents? Our sense of smell is deeply connected to memory and emotion. A single scent can instantly bring back childhood memories or powerful feelings. It shows how senses are more than tools—they’re connections to our past.",

                "Did you know that laughter doesn’t just lighten your mood—it physically reduces stress hormones in your body? Scientists discovered that even expecting something funny can boost your immune system and lower blood pressure. So when life feels heavy, remember, laughter is more than fun—it’s healing medicine from within.",
              
                "Did you know that trees talk to each other through underground networks of fungi? They exchange nutrients, send signals when danger approaches, and even feed weaker trees. This invisible wood-wide web makes forests feel less like collections of trees and more like families looking out for one another.",
              
                "Did you know your brain reacts to rejection the same way it reacts to physical pain? That’s why a heartbreak or being left out hurts so deeply. But here’s the bright side: the more you practice self-love and build healthy bonds, the stronger your brain becomes at bouncing back.",
              
                "Did you know that astronauts grow taller in space? Without gravity pressing their spine, they can gain almost two inches in height. Sadly, when they return to Earth, gravity compresses them back to their normal size. It’s proof of how much invisible forces shape our very bodies.",
              
                "Did you know honey never spoils? Ancient jars found in Egyptian tombs, thousands of years old, were still edible. Honey’s chemistry makes it resistant to bacteria, turning it into one of the rare foods that can truly last forever.",
              
                "Did you know music can change the rhythm of your heart? Slow songs calm the body, lowering blood pressure, while upbeat songs act like fuel, energizing you. That’s why the right playlist can either relax your soul or make you feel unstoppable.",
              
                "Did you know that humans share about 60 percent of their DNA with bananas? Strange as it sounds, this shows how life is deeply connected. From fruits to humans, the blueprint of existence is more shared than separate.",
              
                "Did you know octopuses have three hearts and blue blood? Two hearts pump to the gills, while the third pushes blood through the body. When they swim, the main heart stops beating, making them one of the ocean’s most alien-like creatures.",
              
                "Did you know practicing gratitude daily can rewire your brain? Neuroscience shows focusing on thankfulness strengthens pathways that promote optimism and joy. Gratitude isn’t just good manners—it’s mental exercise for happiness.",
              
                "Did you know the Sahara Desert was once a lush green land filled with rivers, lakes, and wild animals? Thousands of years ago, people farmed and thrived there, until climate shifts slowly turned it into the vast desert we see today.",
              
                "Did you know sharks existed before trees? These ancient predators have been swimming the oceans for over 400 million years, making them older than entire forests. Their survival shows just how adaptable and resilient nature can be.",
              
                "Did you know that babies are born with about 300 bones, but adults only have 206? As we grow, many bones fuse together to form stronger structures. It’s a reminder of how our bodies transform as we age.",
              
                "Did you know that your stomach gets a new lining every three to four days? Without this constant renewal, the strong acids needed for digestion would eat right through you. Your body is constantly rebuilding itself in ways you never notice.",
              
                "Did you know sea otters hold hands while they sleep so they don’t drift apart? This adorable behavior, called rafting, helps them stick together as families on the open water. It’s nature’s way of teaching us about connection and care.",
              
                "Did you know lightning strikes the Earth about 8 million times a day? That’s around 100 strikes every second, delivering more raw energy than we can even imagine. Each flash reminds us of the power constantly moving through our skies.",
              
                "Did you know the human brain uses about 20 percent of your body’s energy, even though it makes up only two percent of your weight? Thinking, daydreaming, and problem solving take massive energy, which is why mental rest is just as important as physical rest.",
              
                "Did you know dolphins give each other names? They use unique whistles to identify themselves, almost like humans use names. This shows just how intelligent and socially complex these animals really are.",
              
                "Did you know that Mount Everest grows about four millimeters taller every year? The movement of tectonic plates continues to push it upward. Even the tallest mountain in the world is still growing, reminding us that Earth is never truly still.",
              
                "Did you know sloths can hold their breath longer than dolphins? While dolphins average about ten minutes, sloths can slow their heart rate and stay underwater for up to forty minutes. Their laziness is actually survival genius.",
              
                "Did you know that the fingerprints of koalas are so similar to humans that they can confuse forensic scientists? Even under a microscope, the ridges and patterns look nearly identical. Nature sometimes repeats its best designs in unexpected places.",
              
                "Did you know some turtles can breathe through their butts? During hibernation in cold water, certain species use specialized areas to absorb oxygen. It may sound funny, but it’s a survival trick that keeps them alive through harsh winters.",
              
                "Did you know the Great Wall of China is not a single wall, but a series of walls built over centuries? Stretching over 13,000 miles, it was constructed by different dynasties, each adding their part to create one of history’s longest-lasting monuments.",
              
                "Did you know that cats don’t just meow randomly? Adult cats mostly use meows to communicate with humans, not each other. It’s as if they developed a language specifically to talk to us.",
              
                "Did you know the tongue is one of the strongest muscles in your body, relative to its size? It’s essential not only for taste, but for speech, swallowing, and expression. Without it, communication as we know it would be impossible.",
              
                "Did you know that butterflies can taste with their feet? Tiny sensors on their legs allow them to detect chemicals on plants, helping them know where to lay eggs. It’s a reminder that nature designs creatures in the most creative ways.",
              
                "Did you know the heart of a blue whale is so large that a human could crawl through its arteries? Weighing over 400 pounds, it beats slowly but powerfully, pumping life through the largest animal ever known to exist.",
              
                "Did you know your body contains enough iron to make a small nail? It may not sound like much, but it’s a powerful reminder that the same minerals that make up the Earth are flowing through your veins.",
              
                "Did you know that jellyfish are older than dinosaurs? They’ve been floating in Earth’s oceans for over 500 million years, surviving mass extinctions. Their simple design proves that sometimes the most basic systems are the most effective.",
              
                "Did you know there’s a species of immortal jellyfish? When threatened or injured, it can revert its cells back to a younger state, essentially starting its life cycle over. It’s one of nature’s closest examples to real immortality.",
              
                "Did you know penguins propose to their mates with pebbles? A male penguin will carefully choose a small stone and present it to a female. If she accepts, they build their nest together. It’s one of nature’s sweetest love stories.",
              
                "Did you know the average cloud weighs about a million pounds? Though they float effortlessly in the sky, clouds carry massive amounts of water vapor. It’s a wonder how something so heavy can appear so light above us.",
              
                "Did you know that your skin is your body’s largest organ? Covering about 20 square feet, it protects you, regulates temperature, and even helps you sense the world. It’s more than a covering—it’s your first line of defense.",
              
                "Did you know that owls can rotate their heads almost 270 degrees? Special bone structures and blood vessels keep them safe while turning. Their unique ability allows them to see nearly everything around them without moving their bodies.",
              
                "Did you know there’s a lake in Tanzania that turns animals into stone? Lake Natron’s mineral-rich waters preserve creatures almost like statues. It’s a haunting yet fascinating reminder of how powerful natural chemistry can be.",
              
                "Did you know spiders are not insects? They belong to a group called arachnids, which also includes scorpions and ticks. Unlike insects with six legs, spiders have eight, and their design has been perfected for millions of years.",
              
                "Did you know that the Eiffel Tower grows taller in the summer? Heat expands the metal structure, making it rise by up to six inches during hot days. Even famous landmarks are constantly changing with the seasons.",
              
                "Did you know that hummingbirds are the only birds that can fly backward? Their wings rotate in a unique way that lets them hover in place, dart forward, and even reverse with ease. It’s flying agility no plane could ever match.",
              
                "Did you know your body has more bacteria cells than human cells? Most of them live in your gut, helping you digest food and fight off diseases. You’re not just one organism—you’re an ecosystem.",
              
                "Did you know some frogs can freeze solid in the winter and thaw back to life in spring? Their bodies produce special chemicals that protect their organs from damage, allowing them to survive being frozen. It’s real-life hibernation magic.",
              
                "Did you know that dragonflies can see in almost every direction at once? Their enormous compound eyes give them near 360-degree vision, making them incredible hunters in the air. It’s like having built-in radar.",
              
                "Did you know that peanuts aren’t actually nuts? They’re legumes, related to beans and lentils, growing underground instead of on trees. It’s a small fact that shows how often names can trick us.",
              
                "Did you know the moon is slowly drifting away from Earth? Every year it moves about an inch farther, changing tides and subtly altering our planet’s rhythms. Millions of years from now, lunar eclipses won’t even be possible.",
              
                "Did you know starfish don’t have brains? Instead, their entire nervous system coordinates movement. Despite this, they can regenerate lost arms, proving intelligence comes in many forms.",
              
                "Did you know that elephants can recognize themselves in mirrors? This rare trait shows self-awareness, a sign of advanced intelligence shared with only a handful of animals, including humans, dolphins, and apes.",
              
                "Did you know bees can recognize human faces? Studies show they use the same pattern recognition humans do. That means to a bee, you’re not just another blur—you’re actually remembered.",
              
                "Did you know water can boil and freeze at the same time? This rare phenomenon, called the triple point, only happens under precise conditions of temperature and pressure. It’s science at its strangest.",
              
                "Did you know bananas are naturally radioactive? The potassium inside them contains a small amount of radiation, but it’s harmless. You’d need to eat millions at once to be affected, so don’t worry—your breakfast is safe.",
              
                "Did you know that giraffes only sleep about 30 minutes a day? They take short naps standing up, always ready to react. It’s a survival tactic in the wild that lets them stay alert to predators.",
              
                "Did you know the fingerprints of identical twins are never exactly the same? Even with shared DNA, the tiny details of finger ridges are unique to each person, proving every individual truly is one of a kind.",
              
                "Did you know Venus is the hottest planet in our solar system, even though Mercury is closer to the sun? Thick clouds trap heat in a runaway greenhouse effect, making Venus a blazing world of fire and storms.",
              
                "Did you know snails can sleep for up to three years? In harsh conditions, they enter a deep hibernation, waiting for the environment to improve. Patience, for them, is a literal survival tool.",
              
                "Did you know that crocodiles can’t stick out their tongues? A membrane holds it down, keeping it in place. It may seem strange, but it helps them hunt without distractions.",
              
                "Did you know Antarctica is technically a desert? Despite all the ice, it receives so little precipitation that it qualifies as one of the driest places on Earth. It’s a frozen desert at the bottom of the world.",
              
                "Did you know that wombat poop is cube-shaped? The odd shape keeps it from rolling away, helping wombats mark their territory more effectively. It’s one of the strangest facts in the animal kingdom.",
              
                "Did you know that Saturn could float in water? Its low density means if you had a giant enough bathtub, the whole planet would bob like a ball. Of course, no tub that size exists, but the thought is mind-blowing.",
              
                "Did you know the world’s largest living organism is a fungus? Spanning over two miles underground in Oregon, this ‘humongous fungus’ is thousands of years old and still growing. It’s nature’s hidden giant.",
              
                "Did you know that glass isn’t technically a solid? It’s an amorphous material that flows incredibly slowly over time. Old windows sometimes look thicker at the bottom because of this gradual movement.",
              
                "Did you know ants never sleep? Instead of long rests, they take short micro-naps throughout the day, always keeping the colony active. Their teamwork and endurance make them some of nature’s hardest workers.",
              
                "Did you know jelly beans take about 7 to 21 days to make? Each shiny coating is applied layer by layer until it becomes the candy we know. Something so small actually requires an amazing amount of patience and detail.",
              
                "Did you know sharks don’t have bones? Their skeletons are made of cartilage, the same material in your nose and ears. This makes them lighter and faster in the water, perfect for hunting.",
              
                "Did you know camels have three eyelids to protect their eyes from sandstorms? Two with lashes and one thin, clear lid that acts like built-in goggles. They’re perfectly designed for desert survival.",
              
                "Did you know strawberries aren’t technically berries, but bananas are? In botanical terms, strawberries don’t meet the criteria, but bananas do. Nature’s naming system is full of surprises.",
              
                "Did you know the Amazon rainforest produces about 20 percent of the world’s oxygen? It’s often called the lungs of the Earth, reminding us of how vital it is to protect this natural wonder.",
              
                "Did you know kangaroos can’t walk backward? Their powerful legs and tails only move forward, making them a symbol of progress in Australian culture.",
              
                "Did you know rainbows actually appear as full circles? From the ground, we only see half of them, but from an airplane, you might catch the complete ring.",
              
                "Did you know some fish can climb waterfalls? The Hawaiian goby uses its mouth and fins to inch its way up rocks, proving persistence pays off even in the animal world.",
              
                "Did you know that sand from the Sahara Desert travels across the ocean to fertilize the Amazon rainforest? Dust carried by winds feeds nutrients to faraway lands, showing how deeply connected Earth’s systems really are.",
              
                "Did you know that some metals can explode on contact with water? Elements like sodium react so violently they burst into flames. It’s chemistry with serious firepower.",
              
                "Did you know bees can sense the Earth’s magnetic field? This helps them navigate and return to their hives over great distances. They have a built-in compass inside their tiny bodies.",
              
                "Did you know that the oldest known creature was a clam that lived for over 500 years? It was discovered in Iceland and nicknamed Ming because it was born around the Ming dynasty. Nature can outlast entire human histories.",
              
                "Did you know the human nose can detect over a trillion different scents? Your sense of smell is far more powerful than most people realize, playing a huge role in memory and emotion.",
              
                "Did you know there are more stars in the universe than grains of sand on all the Earth’s beaches? The vastness of the cosmos stretches far beyond what we can comprehend.",
              
                "Did you know the tongue prints of every person are unique, just like fingerprints? This means no two tongues in the world are alike, adding another layer to human individuality.",
              
                "Did you know that ice cream was once considered medicine? In the 16th century, it was prescribed to cool the body and improve health. Sweetness has always been part of healing.",
              
                "Did you know that volcano lightning is real? During eruptions, ash and particles create static charges, sparking lightning bolts inside massive clouds of fire and smoke.",
              
                "Did you know there’s a species of ant that can explode itself to protect the colony? It sacrifices its life by releasing sticky chemicals that trap enemies, proving even the smallest creatures can be heroic.",
              
                "Did you know that rain has a smell? The scent, called petrichor, comes from oils released by plants and bacteria in the soil, creating the refreshing fragrance after a storm.",
              
                "Did you know the largest desert in the world is actually Antarctica? With its lack of rainfall, it beats the Sahara in size, reminding us deserts aren’t always made of sand.",
              
                "Did you know that the fingerprints of a panda’s paw look like human fingerprints? Even close examination can confuse them with human prints, showing how designs repeat across species.",
              
                "Did you know that carrots used to be purple, not orange? The orange variety was selectively bred in the Netherlands as a tribute to the royal family centuries ago.",
              
                "Did you know that lightning can heat the air around it to five times hotter than the surface of the sun? For a split second, the atmosphere becomes a fiery furnace.",
              
                "Did you know that crows can remember human faces for years? They can recognize kindness and cruelty, teaching their young who to trust and who to avoid.",
              
                "Did you know that your heartbeat syncs to the music you listen to? Slow songs relax the rhythm, while fast songs speed it up, creating a natural bond between sound and body.",
              
                "Did you know oysters can change their gender multiple times throughout their lives? This helps them adapt and reproduce successfully in shifting environments.",
              
                "Did you know some mountains grow and shrink with the seasons? Snow weight and underground shifts can subtly alter their height, proving nature is never fixed.",
              
                "Did you know the oldest tree on Earth is over 5,000 years old? This ancient bristlecone pine has stood since before the pyramids, a living witness to human history.",
              
                "Did you know your taste buds only live for about 10 to 14 days? They’re constantly replaced, which is why your sense of taste can slowly change as you grow.",
              
                "Did you know whales have cultural traditions, just like humans? Pods pass down songs and hunting techniques through generations, creating ocean cultures hidden from our eyes.",
              
                "Did you know the world’s smallest frog is smaller than a dime? Found in Papua New Guinea, it can sit comfortably on a fingertip, proving size doesn’t define uniqueness.",
                    "Did you know that laughter isn’t just about joy—it actually reduces stress hormones, boosts immunity, and can even relieve mild pain? A genuine laugh is nature’s free medicine.",
                  
                    "Did you know that the ancient library of Alexandria, which burned down centuries ago, contained texts from across civilizations that could have advanced humanity hundreds of years earlier than we are today?",
                  
                    "Did you know that trees communicate underground using fungal networks, sending nutrients to weaker trees and even warning each other about pests? They’re more connected than we think.",
                  
                    "Did you know that your brain consumes about 20 percent of your daily energy, even when you’re resting? It’s like running a high-powered computer around the clock without shutting it off.",
                  
                    "Did you know that astronauts returning from space often struggle to walk because their bodies adapted to zero gravity, and they have to relearn basic balance on Earth?",
                  
                    "Did you know that music can influence your heart rate and breathing? A slow rhythm can calm your body, while fast beats can energize you like caffeine.",
                  
                    "Did you know that octopuses have three hearts and their blood is blue because it uses copper instead of iron to carry oxygen? They’re like aliens living in our oceans.",
                  
                    "Did you know that most people underestimate how much water they need daily, and mild dehydration can reduce focus, memory, and mood before you even feel thirsty?",
                  
                    "Did you know that the Eiffel Tower grows taller in summer? The heat makes the metal expand, and it can increase in height by up to 15 centimeters.",
                  
                    "Did you know that people who practice gratitude regularly show measurable improvements in sleep, happiness, and even lower blood pressure compared to those who don’t?",
                  
                    "Did you know that the tongue is one of the strongest muscles in proportion to its size, and without it, we wouldn’t just lose speech—we’d also struggle to eat and swallow food properly?",
                  
                    "Did you know that some turtles can breathe through their butts? It’s a survival trick during long winters when oxygen levels in frozen ponds get dangerously low.",
                  
                    "Did you know that memories aren’t like video recordings? Each time you recall one, your brain edits it slightly, meaning your memories can change over time without you realizing.",
                  
                    "Did you know that sharks existed before trees, surviving multiple mass extinctions that wiped out most species on Earth? They’ve been nature’s survivors for over 400 million years.",
                  
                    "Did you know that holding hands with someone you care about can lower physical pain, ease anxiety, and even sync your heartbeats together?",
                  
                    "Did you know that butterflies can taste with their feet? When they land on plants, they’re actually checking if it’s safe and nutritious to lay their eggs.",
                  
                    "Did you know that sleep deprivation affects your brain the same way alcohol does, slowing down reaction times and impairing judgment after just one bad night?",
                  
                    "Did you know that the Great Wall of China isn’t a single wall but a series of walls built over different dynasties, stretching more than 13,000 miles in total?",
                  
                    "Did you know that scientists believe the universe has more stars than all the grains of sand on every beach on Earth combined? It’s nearly beyond human imagination.",
                  
                    "Did you know that when you blush, the lining of your stomach blushes too? Your entire body responds to embarrassment, not just your face.",
                  
                    "Did you know that honey never spoils? Archaeologists have found pots of honey in ancient Egyptian tombs that are still perfectly edible after thousands of years.",
                  
                    "Did you know that dolphins give themselves unique names using signature whistles, and they can even recognize and respond to those calls years later?",
                  
                    "Did you know that sleep strengthens the immune system, repairs damaged cells, and even cleans toxins from the brain that build up during the day?",
                  
                    "Did you know that a day on Venus is longer than a year on Venus? It takes the planet more time to rotate once than it does to orbit the Sun.",
                  
                    "Did you know that elephants can mourn their dead, showing grief, touching the bones of lost herd members, and even pausing silently as if in respect?",
                  
                    "Did you know that water makes up about 60 percent of the human body, and even a small drop in hydration can make you feel tired, cranky, and unfocused?",
                  
                    "Did you know that penguins propose to their mates with a pebble, carefully chosen and presented as a symbol of love and commitment?",
                  
                    "Did you know that the human nose can detect over one trillion different scents, far more than scientists once believed possible?",
                  
                    "Did you know that lightning can strike the same place more than once, and tall structures like the Empire State Building are hit hundreds of times per year?",
                  
                    "Did you know that crows can recognize human faces and will even pass that information down to their offspring, essentially teaching them who to trust or avoid?",
                  
                    "Did you know that tears caused by emotions contain different chemicals than tears caused by irritants, showing that your body processes sadness uniquely?",
                  
                    "Did you know that whales sing across entire oceans, and their songs can travel for thousands of miles underwater like an ancient form of communication?",
                  
                    "Did you know that drinking coffee before a nap can actually boost alertness afterward, because the caffeine kicks in just as you’re waking up?",
                  
                    "Did you know that Rome had fast-food stands called thermopolia, where busy citizens grabbed hot meals, not so different from today’s takeout culture?",
                  
                    "Did you know that your fingerprints are unique, but so are your tongue prints—no two humans have the same?",
                  
                    "Did you know that owls can rotate their heads up to 270 degrees without cutting off blood flow, thanks to special adaptations in their necks and arteries?",
                  
                    "Did you know that camels store fat, not water, in their humps, and that fat acts as a reserve when food and water are scarce?",
                  
                    "Did you know that jellyfish have been around for more than 500 million years, making them older than dinosaurs and even trees?",
                  
                    "Did you know that the human stomach replaces its lining every few days to prevent it from digesting itself with strong acid?",
                  
                    "Did you know that the longest recorded flight of a chicken is just over 13 seconds, proving they can manage short bursts but are not natural fliers?",
                  
                    "Did you know that brain cells send signals to each other at speeds of up to 268 miles per hour, faster than the average speed of a Formula 1 car?",
                  
                    "Did you know that flamingos are actually born gray, and they turn pink over time from the pigments in the food they eat like shrimp and algae?",
                  
                    "Did you know that starfish can regenerate lost arms, and in some cases, a single arm can grow into an entirely new starfish?",
                  
                    "Did you know that bananas are technically berries, while strawberries aren’t considered true berries in the scientific sense?",
                  
                    "Did you know that astronauts grow taller in space because the lack of gravity allows the spinal discs to expand slightly?",
                  
                    "Did you know that wombat poop is cube-shaped, which helps it stay in place and mark territory without rolling away?",
                  
                    "Did you know that sloths can slow their heart rate so much that they can hold their breath longer than dolphins?",
                  
                    "Did you know that the fingerprints of koalas are so similar to humans that they can confuse crime scene investigators?",
                  
                    "Did you know that glass is technically a supercooled liquid, and ancient glass windows are often thicker at the bottom because of how it flows over centuries?",
                  
                    "Did you know that sea otters hold hands while sleeping in the water to keep from drifting apart, a behavior called ‘rafting’?",
                  
                    "Did you know that dragonflies have nearly 360-degree vision thanks to their massive compound eyes made up of thousands of lenses?",
                  
                    "Did you know that human bones are about five times stronger than steel of the same density, making them incredibly durable?",
                  
                    "Did you know that sharks don’t have bones at all—their skeletons are made entirely of cartilage, which is lighter and helps them swim faster?",
                  
                    "Did you know that giraffes have the same number of neck vertebrae as humans—seven—but each one is over 10 inches long?",
                  
                    "Did you know that rainbows can actually appear as full circles, but we usually only see half of them from the ground?",
                  
                    "Did you know that polar bears have black skin under their white fur, which helps them absorb heat and stay warm in freezing climates?",
                  
                    "Did you know that ants can lift objects up to 50 times their body weight, making them some of the strongest creatures in proportion to size?",
                  
                    "Did you know that an ostrich’s eye is bigger than its brain, giving it excellent vision but limited reasoning skills?",
                  
                    "Did you know that Venus is the hottest planet in our solar system, even though Mercury is closer to the Sun?",
                  
                    "Did you know that spiders don’t have muscles in their legs—instead, they use hydraulic pressure to extend them?",
                  
                    "Did you know that human DNA is 60 percent similar to bananas, showing just how interconnected life on Earth is?",
                  
                    "Did you know that the longest hiccuping spree lasted nearly 68 years, experienced by a man named Charles Osborne?",
                  
                    "Did you know that pufferfish create stunning circular sand patterns on the sea floor to attract mates, earning them the nickname ‘underwater artists’?",
                  
                    "Did you know that crocodiles can go months without eating, thanks to their slow metabolism and efficient energy storage?",
                  
                    "Did you know that spiders can recycle their webs by eating the silk and using it to make new ones?",
                  
                    "Did you know that Mount Everest grows taller every year by a few millimeters due to shifting tectonic plates?",
                  
                    "Did you know that cats have a special reflective layer in their eyes called the tapetum lucidum, which gives them night vision?",
                  
                    "Did you know that lightning is hotter than the surface of the Sun, reaching temperatures of up to 30,000 kelvins?",
                  
                    "Did you know that the human brain generates about 20 watts of electricity while awake, enough to power a small light bulb?",
                  
                    "Did you know that snails can sleep for up to three years if the conditions aren’t right for survival?",
                  
                    "Did you know that the fingerprints of twins are not identical, even though their DNA is nearly the same?",
                  
                    "Did you know that penguins can drink seawater, filtering out the salt through special glands near their eyes?",
                  
                    "Did you know that hummingbirds are the only birds that can fly backward due to the unique structure of their wings?",
                  
                    "Did you know that Earth’s oceans contain nearly 20 million tons of gold dissolved in the water, but it’s too spread out to extract economically?",
                  
                    "Did you know that kangaroos can’t walk backward, and that’s why they’re featured on Australia’s coat of arms along with the emu?",
                  
                    "Did you know that mushrooms are genetically closer to humans than to plants, sharing many of the same enzymes and DNA sequences?",
                  
                    "Did you know that a cockroach can live for weeks without its head, eventually dying only because it can’t drink water?",
                  
                    "Did you know that the longest word in English without a vowel is ‘rhythms,’ which relies entirely on consonants and the letter y?",
                  
                    "Did you know that Saturn’s density is so low that if there were a bathtub big enough, the planet would float in water?",
                  
                    "Did you know that blue whales are the loudest animals on Earth, producing sounds that can travel hundreds of miles underwater?",
                  
                    "Did you know that owls have specialized feathers that allow them to fly silently, giving them an advantage when hunting prey at night?",
                  
                    "Did you know that astronauts’ suits are so complex they take about 45 minutes to put on, and each one costs millions of dollars to build?",
                  
                    "Did you know that a shrimp’s heart is located in its head, tucked inside the cephalothorax just behind the eyes?",
                  
                    "Did you know that earthquakes can make rivers change direction, as happened with the Mississippi River in the 1811 quake?",
                  
                    "Did you know that bees can recognize human faces, linking features like eyes, nose, and mouth much like people do?",
                  
                    "Did you know that Venus rotates backward compared to most planets, meaning if you stood there the Sun would rise in the west and set in the east?",
                  
                    "Did you know that jellyfish don’t have brains, hearts, or bones, yet they’ve survived for hundreds of millions of years?",
                  
                    "Did you know that the footprints left on the Moon by astronauts will likely remain for millions of years because there’s no wind or water to erase them?",
                  
                    "Did you know that some fish can change gender depending on environmental or social conditions, ensuring survival of their group?",
                  
                    "Did you know that sunflowers can actually move to track the Sun’s path across the sky, a process known as heliotropism?",
                  
                    "Did you know that your stomach gets a new lining every few days to prevent it from digesting itself with strong acid?",
                  
                    "Did you know that dogs’ noses are so sensitive they can detect diseases like cancer and diabetes in humans?",
                  
                    "Did you know that Saturn has storms that last for decades, with winds reaching over 1,000 miles per hour?",
                  
                    "Did you know that human saliva contains a natural painkiller called opiorphin, which is several times stronger than morphine?",
                  
                    "Did you know that chameleons don’t just change color to blend in, but also to communicate mood, temperature, and even attract mates?",
                  
                    "Did you know that Neptune has the fastest winds in the solar system, reaching speeds of over 1,500 miles per hour?",
                  
                    "Did you know that butterflies remember being caterpillars, carrying memories even after going through metamorphosis?",
                  
                    "Did you know that ants have been farming fungi for millions of years, long before humans discovered agriculture?",
                  
                    "Did you know that sea cucumbers can eject their internal organs as a defense mechanism, then regrow them later?",
                  
                    "Did you know that Earth’s magnetic field is slowly shifting, and the north and south poles have flipped many times in the planet’s history?",
                        "Did you know that the world’s largest desert isn’t the Sahara but Antarctica? Despite all the ice, it qualifies as a desert because it gets so little rain.",
                      
                        "Did you know that sharks can go into a trance-like state called tonic immobility when flipped upside down?",
                      
                        "Did you know that parrots can learn not just words but also context, allowing them to use phrases at the right time?",
                      
                        "Did you know that the average cloud weighs over a million pounds, but stays afloat because the water droplets are spread out?",
                      
                        "Did you know that turtles can live for weeks without oxygen by switching to anaerobic respiration during hibernation?",
                      
                        "Did you know that Saturn’s rings are made mostly of ice, dust, and rock, and they may disappear in the next 100 million years?",
                      
                        "Did you know that ants don’t have lungs? They breathe through tiny holes in their bodies called spiracles.",
                      
                        "Did you know that giraffes only sleep for about 30 minutes to 2 hours per day, often standing up while they nap?",
                      
                        "Did you know that the human liver can regenerate itself, even if up to 70 percent of it is removed?",
                      
                        "Did you know that crocodiles can’t stick their tongues out because it’s attached to the roof of their mouth?",
                      
                        "Did you know that Saturn has a hexagon-shaped storm at its north pole that has lasted for decades?",
                      
                        "Did you know that kangaroos can pause their pregnancies, keeping embryos in stasis until conditions improve?",
                      
                        "Did you know that the fingerprints of giant pandas are so similar to humans that they can confuse forensic experts?",
                      
                        "Did you know that bees can’t see the color red, but they can see ultraviolet patterns on flowers invisible to humans?",
                      
                        "Did you know that sharks never stop moving while sleeping, as they need constant water flow over their gills to breathe?",
                      
                        "Did you know that the human heart creates enough pressure to squirt blood up to 30 feet when it beats?",
                      
                        "Did you know that the oldest living tree on Earth is over 4,800 years old and still growing in California?",
                      
                        "Did you know that flamingos bend their legs at the ankle, not the knee, which is much higher up their body?",
                      
                        "Did you know that Venus is the only planet that rotates clockwise, opposite most others in our solar system?",
                      
                        "Did you know that dolphins sleep with one half of their brain awake, so they can keep swimming and avoid danger?",
                      
                        "Did you know that human hair is nearly indestructible and doesn’t decompose easily, which is why it lasts for centuries in archaeological finds?",
                      
                        "Did you know that the first oranges weren’t orange but green? Even today, many oranges in warm regions stay green when ripe.",
                      
                        "Did you know that camels have three sets of eyelids and two rows of eyelashes to protect their eyes from sand?",
                      
                        "Did you know that some frogs can survive being frozen solid and thaw back to life in spring?",
                      
                        "Did you know that the Earth is hit by lightning about 8 million times every day?",
                      
                        "Did you know that sharks existed before trees, making them some of the most ancient creatures alive today?",
                      
                        "Did you know that dragonflies can fly in all six directions—up, down, forward, backward, and sideways?",
                      
                        "Did you know that the fingerprints of identical twins are different, even though their DNA is almost the same?",
                      
                        "Did you know that penguins can jump up to six feet in the air despite being flightless birds?",
                      
                        "Did you know that spiders use the Earth’s electric field to “fly” through the air in a process called ballooning?",
                      
                        "Did you know that kangaroo rats can survive their entire lives without ever drinking water?",
                      
                        "Did you know that elephants can detect thunderstorms from over 100 miles away using low-frequency sounds?",
                      
                        "Did you know that the Great Barrier Reef is the largest living structure on Earth, so big it can be seen from space?",
                      
                        "Did you know that the fingerprints of cats’ noses are unique, just like human fingerprints?",
                      
                        "Did you know that some fish can climb waterfalls using suction power from their fins and mouths?",
                      
                        "Did you know that jellyfish are 95 percent water and have no brain, bones, or heart?",
                      
                        "Did you know that starfish don’t have blood? Instead, they pump seawater through their bodies for circulation.",
                      
                        "Did you know that dogs have a sense of smell 40 times stronger than humans, allowing them to detect scents we can’t imagine?",
                      
                        "Did you know that the human brain has about 86 billion neurons, each capable of thousands of connections?",
                      
                        "Did you know that ostriches can run faster than horses and have been clocked at speeds of 45 miles per hour?",
                      
                        "Did you know that squirrels accidentally plant thousands of trees every year by forgetting where they hide their nuts?",
                      
                        "Did you know that hummingbirds have the highest metabolism of any animal, needing to eat constantly to survive?",
                      
                        "Did you know that snails have thousands of microscopic teeth on their tongues, called a radula, to scrape food?",
                      
                        "Did you know that the Sun makes up 99.8 percent of the mass in our solar system?",
                      
                        "Did you know that the average person produces enough saliva in their lifetime to fill two swimming pools?",
                      
                        "Did you know that the mantis shrimp has the most complex eyes in the animal kingdom, seeing colors humans can’t even imagine?",
                      
                        "Did you know that lobsters can live for over 100 years and keep growing their entire lives?",
                      
                        "Did you know that ants never sleep, but they take tiny power naps throughout the day?",
                      
                        "Did you know that caterpillars completely liquefy inside their cocoons before transforming into butterflies?",
                      
                        "Did you know that Earth’s core is as hot as the surface of the Sun, reaching up to 6,000 degrees Celsius?",
                      
                        "Did you know that seahorses are the only animals where the males give birth?",
                      
                        "Did you know that the Moon is slowly drifting away from Earth at about 1.5 inches per year?",
                      
                        "Did you know that bats are the only mammals naturally capable of sustained flight?",
                      
                        "Did you know that jellyfish have been around for more than 500 million years, making them older than dinosaurs?",
                      
                        "Did you know that cats can make over 100 different sounds, while dogs can only make about 10?",
                      
                        "Did you know that human bones are stronger than concrete, ounce for ounce?",
                      
                        "Did you know that sharks can live for centuries, with Greenland sharks living up to 400 years?",
                      
                        "Did you know that lightning strikes can create glass in sand, forming structures called fulgurites?",
                      
                        "Did you know that frogs can breathe through their skin as well as their lungs?",
                      
                        "Did you know that Antarctica holds about 70 percent of the world’s freshwater in its ice sheets?",
                      
                        "Did you know that whales have belly buttons just like humans?",
                      
                        "Did you know that the smallest bone in your body is in your ear and is smaller than a grain of rice?",
                      
                        "Did you know that bees have five eyes—two large compound eyes and three small ones on top of their heads?",
                      
                        "Did you know that your taste buds have a lifespan of about 10 days before being replaced?",
                      
                        "Did you know that Earth’s oceans produce more than half of the world’s oxygen thanks to tiny plankton?",
                      
                        "Did you know that giraffes have no vocal cords and communicate using low-frequency sounds humans can’t hear?",
                      
                        "Did you know that cockroaches existed alongside dinosaurs and survived the asteroid impact that wiped them out?",
                      
                        "Did you know that butterflies can see ultraviolet light, helping them find nectar and mates?",
                      
                        "Did you know that Saturn has at least 145 moons, making it the planet with the most in our solar system?",
                      
                        "Did you know that your brain uses about 20 percent of your body’s oxygen and calorie intake, even at rest?",
                      
                        "Did you know that owls’ eyes are fixed in place, so they turn their whole heads to look around?",
                      
                        "Did you know that dolphins have names for each other and respond to their unique whistles?",
                      
                        "Did you know that ants are the longest-living insects, with queens living up to 30 years?",
                      
                        "Did you know that the fingerprints of koalas are nearly indistinguishable from humans under a microscope?",
                      
                        "Did you know that trees can live for thousands of years, with bristlecone pines being some of the oldest?",
                      
                        "Did you know that the Amazon rainforest produces 20 percent of the world’s oxygen?",
                      
                        "Did you know that frogs can survive without food for more than a year in extreme conditions?",
                      
                        "Did you know that volcanoes can create new islands, as seen in Iceland and Hawaii?",
                      
                        "Did you know that sharks don’t get cancer as often as other animals, and scientists study them to learn why?",
                      
                        "Did you know that human fingernails grow faster than toenails, and men’s nails grow faster than women’s?",
                      
                        "Did you know that sea otters use rocks as tools to crack open shellfish?",
                      
                        "Did you know that the largest living organism on Earth is a fungus in Oregon that covers over 2,000 acres?",
                      
                        "Did you know that crocodiles can hold their breath underwater for up to two hours?",
                      
                        "Did you know that camels can drink up to 40 gallons of water in one go?",
                      
                        "Did you know that hippos produce their own natural sunscreen, a reddish oily fluid that protects their skin?",
                      
                        "Did you know that the Earth’s atmosphere extends over 10,000 kilometers into space, but most of it is within 50 kilometers?",
                      
                        "Did you know that the blue whale’s tongue weighs as much as an elephant?",
                      
                        "Did you know that ants outnumber humans by an estimated 1 million to 1?",
                      
                        "Did you know that the largest snowflake ever recorded was 15 inches wide?",
                      
                        "Did you know that some turtles can live for more than 150 years?",
                      
                        "Did you know that Saturn could float in water because it’s mostly made of gas?",
                      
                        "Did you know that the Sun accounts for about 99.8 percent of the solar system’s mass?",
                      
                        "Did you know that humans share about 98.8 percent of their DNA with chimpanzees?",
                      
                        "Did you know that Earth is the only known planet where fire can burn because of its oxygen-rich atmosphere?",
                      
                        "Did you know that sloths can take up to a month to digest a single leaf?",
                      
                        "Did you know that dragonflies were once the size of seagulls during prehistoric times?",
                      
                        "Did you know that Saturn’s moon Titan has lakes of liquid methane and ethane?",
                      
                        "Did you know that the first computer virus was created in 1986 and was called Brain?",
                      
                        "Did you know that the Milky Way galaxy is on a collision course with the Andromeda galaxy, expected to merge in about 4 billion years?",
                            "Did you know that octopuses have three hearts, and two of them stop beating when they swim? Even more fascinating, their blood is blue because it uses copper instead of iron to carry oxygen.",
                          
                            "Did you know that the Eiffel Tower grows taller in summer? Heat causes the metal to expand, making it rise by as much as six inches before shrinking back in winter.",
                          
                            "Did you know that whales have earwax plugs inside their ears that record their life history, similar to the rings on a tree?",
                          
                            "Did you know that hummingbirds are the only birds that can fly backward, and their wings beat so fast that they can hover like tiny helicopters?",
                          
                            "Did you know that some turtles can breathe through their bottoms? It’s a survival adaptation that lets them stay underwater longer during winter months.",
                          
                            "Did you know that bananas are technically berries, while strawberries are not? Botanically speaking, the categories are completely flipped from what most people think.",
                          
                            "Did you know that Mount Everest is growing taller every year because of the movement of tectonic plates pushing it upward?",
                          
                            "Did you know that human stomachs produce a new lining every three to four days, protecting us from digesting ourselves with stomach acid?",
                          
                            "Did you know that penguins propose to their mates with a pebble, offering it as a gift to begin nesting together?",
                          
                            "Did you know that sharks don’t have bones at all? Their skeletons are made entirely of cartilage, which makes them lighter and faster in water.",
                          
                            "Did you know that the fingerprints of no two humans are alike, but even more surprising, no two snowflakes are exactly the same either?",
                          
                            "Did you know that your body has more bacterial cells than human cells, making you a walking ecosystem of trillions of microbes?",
                          
                            "Did you know that Earth’s rotation is gradually slowing down, adding a fraction of a second to our days every century?",
                          
                            "Did you know that the Great Wall of China isn’t a single wall, but a series of walls built over centuries, stretching over 13,000 miles?",
                          
                            "Did you know that water can boil and freeze at the same time under special conditions known as the triple point?",
                          
                            "Did you know that lightning is hotter than the surface of the Sun, reaching temperatures up to 30,000 Kelvin in a single strike?",
                          
                            "Did you know that the human nose can detect over a trillion different scents, making it far more powerful than most people realize?",
                          
                            "Did you know that dolphins have been observed using tools, such as covering their snouts with sponges to protect themselves while foraging?",
                          
                            "Did you know that potatoes were the first vegetables grown in space, chosen because they’re hardy and highly nutritious?",
                          
                            "Did you know that Earth is the only known planet with liquid water on its surface, a key ingredient for life as we know it?",
                          
                            "Did you know that jellyfish can clone themselves? If cut in half, some species can regenerate into two fully grown jellyfish.",
                          
                            "Did you know that astronauts can grow up to two inches taller in space because the lack of gravity allows their spines to expand?",
                          
                            "Did you know that the Amazon rainforest is sometimes called the planet’s lungs, producing about 20 percent of the world’s oxygen?",
                          
                            "Did you know that cats spend about 70 percent of their lives sleeping, which adds up to roughly 13 to 16 hours a day?",
                          
                            "Did you know that the fingerprints of dogs’ noses are unique, so no two are exactly alike, just like human fingerprints?",
                          
                            "Did you know that sloths can hold their breath longer than dolphins, sometimes slowing their heart rate to last up to 40 minutes underwater?",
                          
                            "Did you know that the largest volcano in the solar system isn’t on Earth, but on Mars? Olympus Mons stands nearly three times taller than Mount Everest.",
                          
                            "Did you know that giraffes have the same number of neck bones as humans—seven—despite their necks being much longer?",
                          
                            "Did you know that the Arctic Ocean is the smallest and shallowest ocean in the world, yet it plays a huge role in regulating the global climate?",
                          
                            "Did you know that honey never spoils? Archaeologists have found pots of honey in ancient Egyptian tombs that are still perfectly edible thousands of years later.",
                          
                            "Did you know that spiders recycle their webs by eating them, using the protein to spin new silk the next day?",
                          
                            "Did you know that ants can lift objects up to fifty times their own body weight, making them some of the strongest creatures relative to size?",
                          
                            "Did you know that sea cucumbers can eject their internal organs to distract predators, and then regenerate them later?",
                          
                            "Did you know that human bones are constantly regenerating, and your entire skeleton is replaced approximately every ten years?",
                          
                            "Did you know that the Sahara Desert was once covered in grasslands and lakes, supporting ancient civilizations and wildlife?",
                          
                            "Did you know that elephants are the only mammals that can’t jump, though their immense size makes up for it in strength and intelligence?",
                          
                            "Did you know that the Moon has moonquakes, similar to earthquakes, caused by gravitational pull and temperature changes?",
                          
                            "Did you know that octopuses can taste with their arms, sensing chemicals on surfaces just by touching them?",
                          
                            "Did you know that hot water can freeze faster than cold water under certain conditions, a phenomenon known as the Mpemba effect?",
                          
                            "Did you know that butterflies can remember things they learned as caterpillars, even after transforming inside their cocoons?",
                          
                            "Did you know that wolves have been known to adopt lone coyotes and foxes into their packs, showing social flexibility in nature?",
                          
                            "Did you know that space smells like seared steak and hot metal, according to astronauts who reported the scent on their suits after spacewalks?",
                          
                            "Did you know that humans are born with 300 bones, but as we grow, some fuse together, leaving us with 206 in adulthood?",
                          
                            "Did you know that sharks can detect a drop of blood in an Olympic-size pool, thanks to their highly sensitive sense of smell?",
                          
                            "Did you know that the speed of light is so fast that it can travel around Earth’s equator more than seven times in a single second?",
                          
                            "Did you know that some frogs can completely stop their hearts during winter hibernation and restart them when spring arrives?",
                          
                            "Did you know that Saturn’s moon Enceladus has geysers that shoot water vapor into space, hinting at an ocean beneath its icy crust?",
                          
                            "Did you know that the average person walks about 100,000 miles in a lifetime, enough to circle the Earth four times?",
                          
                            "Did you know that the tongue is the only muscle in the human body that’s attached at only one end?",
                          
                            "Did you know that kangaroos can’t walk backward, which is why they appear on Australia’s coat of arms along with emus?",
                          
                            "Did you know that polar bears have black skin under their white fur to better absorb the sun’s heat?",
                          
                            "Did you know that the Earth has more trees than stars in the Milky Way, with an estimated three trillion trees compared to 100 billion stars?",
                          
                            "Did you know that crows can recognize human faces and even remember whether a person was kind or threatening to them?",
                          
                            "Did you know that the sound of snapping shrimp is so loud it can disrupt submarine communication under the ocean?",
                          
                            "Did you know that Venus has a day longer than its year because it takes more time to rotate once on its axis than to orbit the Sun?",
                          
                            "Did you know that the blue whale’s heartbeat can be detected from two miles away, as its heart is the size of a small car?",
                          
                            "Did you know that some ants farm aphids, protecting them from predators in exchange for a sweet liquid the aphids produce?",
                          
                            "Did you know that a day on Jupiter is only about 10 hours long, making it the fastest spinning planet in the solar system?",
                          
                            "Did you know that horseshoe crabs have blue blood, which is used in medicine to test for bacterial contamination?",
                          
                            "Did you know that some trees can communicate through underground fungal networks, sharing nutrients with weaker neighbors?",
                          
                            "Did you know that the coldest inhabited place on Earth is a village in Siberia, where temperatures drop below minus 60 degrees Celsius?",
                          
                            "Did you know that owls have tubular eyes instead of round ones, giving them incredible vision but locking them into looking straight ahead?",
                          
                            "Did you know that starfish can regrow entire arms, and in some cases, an arm can regrow into a whole new starfish?",
                          
                            "Did you know that humans and bananas share about 60 percent of the same DNA, showing how connected all life really is?",
                          
                            "Did you know that the Pacific Ocean is shrinking by about an inch every year, while the Atlantic Ocean is slowly growing?",
                          
                            "Did you know that the first alarm clocks could only ring at 4 a.m., because that was the only time they were designed to strike?",
                          
                            "Did you know that some lizards can shoot blood from their eyes as a defense mechanism to scare off predators?",
                          
                            "Did you know that the fingerprints of raccoons are so human-like that they can fool forensic equipment?",
                          
                            "Did you know that some frogs don’t lay eggs in water but instead carry them on their backs until they hatch?",
                          
                            "Did you know that platypuses produce venom, one of the few mammals that can, and it’s strong enough to incapacitate predators?",
                          
                            "Did you know that sea turtles use the Earth’s magnetic field as a guide, allowing them to travel thousands of miles back to the same beach they were born on?",
                          
                            "Did you know that the Sahara Desert expands and shrinks each year depending on rainfall, moving its edges by hundreds of miles over time?",
                          
                            "Did you know that human saliva contains a natural painkiller called opiorphin, which is several times more powerful than morphine?",
                          
                            "Did you know that some species of ants explode themselves as a defense mechanism, releasing sticky chemicals to stop attackers?",
                          
                            "Did you know that dolphins can put half their brains to sleep while the other half stays awake, allowing them to rest and breathe at the same time?",
                          
                            "Did you know that the Amazon River is so wide in some parts that you can’t see the opposite bank, stretching over 30 miles across?",
                          
                            "Did you know that the first footprints on the Moon will probably last for millions of years, because there’s no wind or rain to erase them?",
                          
                            "Did you know that the mantis shrimp can punch with the speed of a bullet, breaking glass aquariums with its strike?",
                          
                            "Did you know that the Earth once had a twin planet named Theia, which scientists believe collided with Earth to form the Moon?",
                          
                            "Did you know that your stomach gets a new layer of mucus every few hours to keep it from digesting itself?",
                          
                            "Did you know that the ocean has more artifacts and treasures than all the world’s museums combined, because of countless shipwrecks?",
                          
                            "Did you know that the Great Pyramid of Giza was the tallest man-made structure on Earth for over 3,800 years?",
                          
                            "Did you know that chickens are the closest living relatives to the mighty Tyrannosaurus rex?",
                          
                            "Did you know that the coldest temperature ever recorded on Earth was minus 128.6 degrees Fahrenheit in Antarctica?",
                          
                            "Did you know that humans shed about 600,000 particles of skin every hour, which adds up to about a pound of skin every year?",
                          
                            "Did you know that Saturn could float in water if you had a big enough ocean, because it’s mostly made of gas?",
                          
                            "Did you know that bees communicate by dancing, using movements to tell others where to find food?",
                          
                            "Did you know that in space, astronauts can’t cry the way we do on Earth, because tears don’t fall but instead stick to their eyes?",
                          
                            "Did you know that the Earth’s oceans cover more than 70 percent of the planet, yet we’ve explored less than 10 percent of them?",
                          
                            "Did you know that the northern lights, or auroras, are caused by charged particles from the Sun colliding with Earth’s atmosphere?",
                          
                            "Did you know that giraffes only need to drink water once every few days, getting most of their moisture from plants they eat?",
                          
                            "Did you know that cockroaches can live for weeks without their heads, eventually dying only from starvation or dehydration?",
                          
                            "Did you know that the largest canyon in the solar system isn’t the Grand Canyon, but Valles Marineris on Mars, stretching 2,500 miles long?",
                          
                            "Did you know that pearls are made when oysters coat irritating particles with layers of nacre, turning discomfort into beauty?",
                          
                            "Did you know that sharks existed on Earth before trees, making them one of the oldest surviving species in history?",
                          
                            "Did you know that water covers over 70 percent of Earth, but less than one percent is drinkable fresh water for humans and animals?"
                          ];

