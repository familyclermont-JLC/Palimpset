/* Common words people pick when asked to think of a word: everyday nouns,
   animals, colours, food, places, feelings and first names, then a wider
   set of everyday words. Word assist only chooses a word from these lists
   when it fits the letters actually read. */
(function (root) {
const W = `
cat dog cow pig hen fox owl bat bee ant rat elk yak emu ape eel cod ram ewe kid cub pup kit
bear wolf lion deer frog fish bird duck goat lamb mole mule seal swan toad crab moth wasp worm hare kiwi dove crow lark mink puma orca newt slug flea gnat boar bull calf colt foal mare pony
horse tiger zebra camel whale shark snake mouse sheep moose otter panda koala eagle goose heron raven robin finch hippo rhino llama lemur hyena bison squid trout salmon lobster oyster parrot pigeon rabbit monkey donkey turtle beetle spider spider kitten puppy badger beaver ferret gerbil hamster jaguar leopard cheetah giraffe gorilla penguin dolphin octopus ostrich peacock pelican panther buffalo chicken lizard falcon walrus weasel toucan iguana gecko
dragon unicorn phoenix griffin mermaid vampire ghost zombie witch wizard goblin troll fairy angel demon devil monster alien robot
red blue green pink gold grey gray black white brown amber azure beige coral cream ivory jade khaki lemon lilac mauve navy ochre olive peach plum rose ruby rust sand teal violet yellow orange purple silver indigo scarlet crimson maroon magenta cyan turquoise
apple pear plum fig lime kiwi date grape melon mango peach berry cherry banana orange lemon papaya guava olive onion leek bean pea corn rice bread cake pie tart bun roll toast jam honey milk tea coffee juice soup salad pasta pizza curry taco sushi noodle burger cheese butter egg salt sugar flour pepper garlic ginger carrot potato tomato pumpkin squash radish celery lettuce cabbage spinach broccoli mushroom avocado coconut walnut almond peanut cashew chestnut chocolate candy cookie biscuit muffin donut waffle pancake popcorn pretzel cereal yogurt cream sauce gravy mustard ketchup vinegar oil wine beer cider water lemonade tofu vegan
car bus van cab taxi truck train tram ship boat yacht canoe kayak raft plane jet rocket bike cycle scooter tractor wagon sled
house home room door wall roof floor stair hall bed sofa desk lamp chair table shelf clock bath sink tap oven fridge cup mug bowl plate fork knife spoon pan pot jar jug vase box bag key lock mat rug sock shoe boot hat cap coat scarf glove dress skirt shirt jeans belt ring watch purse wallet pen pencil paper book card note letter stamp map globe phone radio tv camera laptop screen mirror window candle torch rope chain wheel hammer nail screw drill saw axe brush comb soap towel pillow blanket basket bucket ladder bottle ticket coin money gift toy ball doll kite drum harp flute piano guitar violin trumpet bell whistle balloon
sun moon star sky cloud rain snow wind storm fog mist ice fire heat frost hail thunder lightning rainbow planet comet galaxy earth mars venus jupiter saturn pluto
sea ocean lake river pond creek bay beach coast shore island cliff cave hill mountain valley canyon desert forest jungle meadow field farm garden park road street lane path bridge tower castle palace church temple school college library museum hospital office bank shop market hotel cafe bar pub zoo prison station airport harbour harbor city town village country world
tree leaf root seed bush vine moss fern rose lily tulip daisy poppy orchid lotus iris ivy oak elm ash pine palm maple willow birch cedar flower grass weed thorn petal
head hair face eye ear nose mouth lip tooth teeth tongue neck arm hand finger thumb leg knee foot toe heart lung brain bone skin blood back chest
love hate hope fear joy rage calm peace war life death time dream sleep wish luck fate soul mind spirit truth faith grace magic secret mystery silence shadow light dark night day dawn dusk noon morning evening summer winter spring autumn fall year month week hour minute second today tomorrow yesterday
happy sad angry brave proud shy kind wild free lost cold hot warm cool soft hard loud quiet fast slow big small tall short young old new rich poor sweet sour bitter fresh clean dirty empty full heavy light strong weak bright smart funny crazy lucky lonely
mother father mum mom dad sister brother baby child family friend king queen prince princess knight soldier doctor nurse teacher farmer pilot sailor pirate cowboy ninja chef artist singer dancer actor writer poet judge police thief clown
run walk jump swim fly sing dance read write draw paint cook bake eat drink play work rest laugh cry smile kiss hug talk shout listen think know feel help give take make find lose win open close start stop
gold silver iron steel stone rock sand glass wood metal clay brick diamond pearl crystal emerald sapphire marble
one two three four five six seven eight nine ten twelve hundred thousand million zero
england london paris rome berlin madrid tokyo dublin wales scotland ireland france spain italy japan china india egypt brazil canada mexico peru chile cuba kenya ghana russia greece norway sweden poland america africa europe asia texas york
football soccer tennis golf rugby cricket chess poker hockey boxing karate yoga music movie film song poem story game party holiday birthday wedding christmas easter halloween
jake john james jack harry oliver george noah leo oscar charlie henry thomas william arthur alfie freddie theo archie joshua luke mark paul peter david daniel michael matthew andrew adam ryan sam ben tom tim joe max dan rob bob bill steve chris simon kevin gary ian lee neil tony alan colin keith frank fred ray roy alex ethan liam lucas mason logan aiden jacob elijah jayden owen dylan caleb ella emma olivia amelia isla ava mia ivy lily grace sophie sophia chloe ruby poppy evie rosie daisy freya alice florence emily jessica hannah holly katie lucy molly amy anna beth claire emma jane jenny julie kate laura lisa mary nicola rachel sarah sue susan zoe helen karen linda maria rose eve jade abby megan ellie
elephant kangaroo crocodile alligator flamingo butterfly dinosaur caterpillar hedgehog squirrel reindeer antelope chimpanzee platypus scorpion jellyfish starfish seahorse tortoise vulture sparrow swallow magpie pheasant hamster bunny piglet unicorn
umbrella scissors computer keyboard telephone television backpack necklace bracelet earring diamond treasure crown sword shield arrow bow dagger wand potion cauldron broom skull bone coffin grave tomb cross mask cloak hood lantern compass anchor feather quill ink parchment scroll sword spear helmet armour armor
apron button zipper pocket jacket sweater hoodie trousers pyjamas slipper sandal sneaker trainer glasses goggles helmet
breakfast lunch dinner supper sandwich omelette spaghetti lasagne lasagna risotto sausage bacon steak chips fries crisps nachos burrito kebab dumpling ramen hummus falafel smoothie milkshake icecream jelly custard pudding brownie cupcake crumpet scone trifle
strawberry raspberry blueberry blackberry pineapple watermelon apricot nectarine tangerine grapefruit cucumber aubergine eggplant courgette zucchini beetroot parsnip turnip sprout asparagus
kitchen bedroom bathroom garage attic cellar basement balcony chimney fireplace garden fence gate window curtain carpet ceiling staircase corridor
volcano earthquake tornado hurricane avalanche glacier iceberg waterfall rainforest swamp marsh prairie tundra oasis lagoon reef horizon sunset sunrise twilight midnight eclipse universe cosmos nebula asteroid meteor
dragonfly ladybird ladybug grasshopper cricket firefly hornet mosquito
pyramid cathedral lighthouse windmill skyscraper cottage mansion igloo tent cabin barn stable
wizard sorcerer witch warlock shaman oracle prophet psychic medium magician illusion mentalist trick spell curse hex charm tarot crystal rune omen ritual seance spirit phantom spectre poltergeist banshee
journey adventure memory birthday holiday vacation festival carnival circus theatre theater concert orchestra symphony ballet opera
emerald topaz amethyst opal onyx obsidian quartz bronze copper platinum
mountain island desert forest jungle ocean river castle palace temple bridge tunnel tower kingdom empire
london manchester liverpool glasgow edinburgh cardiff belfast bristol leeds brighton oxford cambridge vegas hollywood australia germany holland portugal turkey thailand vietnam korea jamaica iceland
olivia charlotte isabella amelia jasmine scarlett victoria elizabeth catherine katherine samantha rebecca natalie jennifer stephanie michelle nicole christine patricia margaret barbara dorothy
benjamin alexander sebastian nathaniel christopher jonathan nicholas anthony richard robert joseph edward charles george frederick patrick timothy jeremy gregory raymond lawrence
happiness sadness anger courage wisdom freedom justice beauty kindness friendship family promise secret wonder silence whisper thunder lightning whiskey whisky vodka
`;
// A wider set of everyday words. These only win when they clearly fit better
// than any word above, so the common picks stay favoured.
const MORE = `
able about above accept accident account acid act action active actor add address adult advice afraid after afternoon again age agent agree ahead aim air alarm album alive allow alone along already also always amazing amount angle angry animal ankle answer anybody anything apart appear argue arm army around arrive arrow art article artist ask asleep attack attic aunt autumn avenue awake award away awful
baby back bad badge bag bake balance bald ball ballet balloon band bank bar bare bark barn base basket bath battle beach beak beam bean beard beat bed bedroom beef beer begin behind believe bell belly belt bench bend berry best better bike bill bin birth bite bitter black blade blame blank blanket blast blind block blond blood blow blue blush board boat body boil bold bolt bomb bone bonus boot border boring borrow boss bottle bottom bounce bow bowl boy brain brake branch brand brass brave bread break breath breeze brick bride bridge brief bright bring broad broken brother brush bubble bucket build bullet bunch burn burst bury bus bush busy butter button buy
cab cabin cable cage call calm camel camp can canal candy cap captain card care carpet carry cart case cash castle catch cattle cause cave ceiling cell cellar cent centre chain chair chalk champion chance change channel chapter charge chart chase cheap check cheek cheer chest chicken chief child chin chip choice choose chop church circle city claim clap class claw clay clean clear clerk clever cliff climb clock close cloth cloud clown club coach coal coat code coffee coin cold collar colour comb come comfort comic common company cook cool copy cord core corn corner cost costume cotton couch cough count country couple course court cousin cover crack craft crash crazy cream crew crime cross crowd crown cruel crush cry cube cup cupboard cure curl curtain curve cushion custom cut cute
dad damage damp dance danger dare dark date daughter dawn day dead deaf deal dear death debt decide deck deep delay demon dense desert design desk detail devil diamond diary dig dinner dirt dirty dish dive doctor dollar donkey door double doubt down dozen draft drag drain drama draw drawer dress drift drill drink drip drive drop drug drum dry dust duty
ear early earth east easy eat edge egg elbow empty end enemy energy engine enjoy enough enter entry equal error escape even evening event evil exam exit expert extra eye
face fact fade fail faint fair faith fake fall false fame fancy far farm fashion fast fat fault fear feast feather fee feed feel fence fever few field fierce fight figure file fill film final find fine finger finish fire firm first fist fit fix flag flame flash flat flavour flesh flight float flood floor flour flow fluid fly foam fog fold folk food fool foot force forest forget fork form fort fortune frame free fresh friend fright front frost fruit fuel full fun funny fur future
gain game gang gap garage garden gas gate gather gear gem gentle ghost giant gift girl give glad glass glove glow glue goal gold golf good goose grab grace grade grain grand grass grave gravy great greed green grey grid grief grin grip ground group grow growl guard guess guest guide guilt gun gym
habit hair half hall hammer hand handle hang happy harbour hard harm harp hat hate hay heal health heap hear heat heaven heavy hedge heel height hell hello help hero hide high hill hint hip hire hit hobby hold hole holiday hollow holy home honest honey hood hook hope horn horror host hot hotel hour house huge human humour hunger hunt hurry hurt husband hut
ice idea idle ill image inch ink inner insect inside iron island item ivory
jacket jail jam jar jaw jazz jeans jelly jet jewel job join joke journey joy judge juice jump jungle junior junk jury just
keen keep kettle key kick kill kind king kiss kitchen knee knife knock knot know
label lace ladder lady lake lamb land lane large laser last late laugh law lawn layer lazy lead leaf lean learn leather leave left leg lemon lend length lesson letter level library lid lie life lift light like limb limit line link lip liquid list listen little live liver load loaf loan local lock lodge log lonely long look loose lord lose loss lost loud lounge lucky lump lunch lung
machine mad magnet maid mail main major make male mall man map marble march mark market marry mask mass master match mate maze meal mean meat medal medium meet melt member memory mental menu mercy mess metal method middle midnight mild mile milk mind mine mint minute mirror miss mist mix model moment money monk monster month mood mother motor mountain mouse mouth move mud muscle museum must mystery myth
nail name narrow nation native nature navy near neat neck need needle nerve nest net never news next nice night noble noise none noon north nose note nothing notice novel number nurse nut
oak object ocean odd offer office oil old onion open opera orange orbit order organ other outer oval oven owner
pack page pain paint pair palace pale palm pan panel panic paper parent park part party pass past paste path patient pause paw pay peace peak pearl pen pencil people pepper perfect person pet phone photo piano pick picnic picture pie piece pile pill pillow pilot pin pink pipe pit pity place plain plan plane planet plant plate play plenty plot plug plum pocket poem point poison pole police polite pond pool poor pop porch port post pot potato pour powder power praise prayer present press pretty price pride priest prince print prison prize problem proof proud pull pulse pump punch pupil puppet purple purse push puzzle
quarter queen question quick quiet quilt quite quiz
race rack radio rage rail rain raise range rare rate raw ray razor reach read ready real reason record red relax remote rent rest result return reward rhythm rib rice rich ride right ring riot rise risk river road roar roast robe rock roll roof room root rope rose rot rough round route row royal rub rubber rude rug rule rumour run rush rust
sack sad safe sail salad salt same sand sauce save saw say scale scar scare scarf scene scent school score scrap scratch scream sea search season seat second seed seek self sell send sense serve set shade shadow shake shame shape share sharp shave sheep sheet shelf shell shift shine shirt shock shoe shoot shop shore short shot shout show shower shut shy sick side sight sign signal silk silly silver simple sing single sink sister sit size skate skill skin skirt skull sky slave sleep sleeve slice slide slim slip slope slow small smart smell smile smoke smooth snack snake snap sneeze snow soap sock sofa soft soil soldier solid son song sorry sort soul sound soup sour south space spare spark speak speed spell spend spice spider spill spin spine spirit spit spoon sport spot spray spring spy square squeeze stable staff stage stair stamp stand star start state station stay steak steal steam steel steep stem step stick stiff still sting stitch stock stomach stone stool stop store storm story stove straw stream street stress string strip stripe strong student study stuff style sugar suit summer sun supper sure surf surprise swamp sweat sweet swim swing switch sword
table tail tale talent talk tall tank tap tape target task taste tax tea team tear teeth temple tent term test text thank thick thief thin thing think thirst thorn thread throat throne thumb ticket tide tie tight tile time tin tiny tip tired title toast today toe toilet tomato tomb tone tongue tool tooth top torch total touch tough tour towel tower town toy track trade trail train trap trash travel tray treat tree trend trial trick trip trophy trouble truck true trunk trust truth try tube tune tunnel turn twin twist
ugly uncle under uniform union unit upper upset urban use useful usual
vacuum valley value van vase vast vault verse vessel victim video view village vine violin virus visit voice volume vote voyage
wage wagon waist wait wake walk wall wallet wander want war warm warn wash waste watch water wave wax way weak wealth weapon wear weather web wedding week weight well west wet whale wheat wheel whip white whole wide wife wild will win wind window wine wing winter wire wise wish witch woman wood wool word work world worry wound wrap wreck wrist write wrong
yard yawn year yell yellow young youth zone zoo
`;
const main = Array.from(new Set(W.split(/\s+/).filter(w => w.length > 1).map(w => w.toUpperCase())));
const seen = new Set(main);
const MORE2 = `
ability absence academy accent access accuracy achieve acre active activity actress adapt addition adventure advert advertise affair afford agenda agreement aircraft airline airport aisle alley alliance allergy alphabet altar amateur ambition ambulance analysis ancestor anchor ancient animation anniversary announce annual anthem antique anxiety apology apparent appeal appetite applause appliance appoint approach approval architect archive area arena argument arrival arrest article ash aspect assembly asset assistant athlete atlas atmosphere atom attempt attention attitude attorney audience audio author authority automatic average avocado
background bacon bacteria badger baggage bakery balcony bamboo bandage banjo banner banquet barber bargain barrel barrier basin battery bay beast beauty bedtime beetle beggar beginning behaviour being belief bicycle billion binder biology biscuit bishop blizzard blossom blouse boulder boundary bouquet boxer bracelet brain breakfast breed brochure broom brunch budget buffalo buffet bulb bulldog bundle burger burglar business butcher butterfly buzz
cabbage cafe cake calculator calendar camera campaign campus cancer candidate candle cannon canoe canvas canyon capacity capital capsule caravan carbon career cargo carnival carpenter carrot cartoon cashier casino cassette catalogue category cathedral cavern celebrity cement cemetery census century ceremony certificate chamber chaos chapel character charity charm chef chemical chemist cherry chess chestnut chimney chocolate choir chorus cigar cinema circus citizen civil clarinet classic classroom client climate clinic clue coast cobra cockpit cocoa coconut collection college colony column combat comedy comet command comment commerce committee community compass competition complaint computer concept concert condition conference confidence conflict congress connection conscience contact content contest context contract control conversation cookie copper cottage council counter courage cowboy crayon creature credit cricket crisis critic crocodile crop cruise crystal culture cupcake current curry customer cycle cyclone
daisy dancer database deadline debate decade decision decoration defence degree delivery dentist department deposit depth deputy description desire dessert destiny detective device dialogue diamond dictionary diet difference dinosaur diploma direction director disaster disco discount discovery disease disguise display distance district dolphin domain dome dose download dragonfly drawing dream dresser driver drought duet dungeon dwarf dynamite
eagle earring earthquake echo economy edition editor education effect effort election electricity element elevator email embassy emerald emergency emotion emperor empire employee engineer entrance envelope environment episode equation equipment era essay estate evidence evolution example exercise exhibition existence expansion experience experiment explosion export expression
fabric factory failure fairy falcon family famine fantasy farmer favour feature festival fiction file finance firework fisherman fitness flamingo flask fleet flock flute folder football footprint forecast formula fossil fountain fox fraction fragment freezer freight frequency fridge friendship function funeral furniture
galaxy gallery gambler garlic garment gazelle generation genius gentleman geography gesture giraffe glacier glance globe glory goblin goddess gorilla gossip government governor gown grammar granite grape graph grasshopper gravity grocery guitar gutter
haircut hamburger hamster handbag handshake harvest hazard headline headphone heart heater hedgehog helicopter helmet heritage highway hippo history hockey honour horizon hospital hostage household hurricane hydrogen hymn
iceberg icon identity igloo illusion impact import impression incident income index industry infant infection influence information injury inn innocence input inquiry insurance intelligence interest internet interview invention investment invitation issue
jaguar janitor jellyfish jockey journal journalist joystick judgment juggler jumper justice
kangaroo karate kayak kernel keyboard kidney kingdom kitten knight knowledge koala
laboratory labour landscape language lantern laptop lava lawyer leader league legend leisure leopard liberty licence lifestyle lighthouse lily limousine linen lizard lobster locker locket logic lollipop luggage lyrics
magazine magician magnitude majority mammal management manager mango mansion manual manuscript marathon margin marine marshmallow mascot material mathematics mattress mayor meadow measure mechanic media medicine meeting melody melon memorial merchant message meteor microphone microscope military million minister minority miracle mission mixture mobile moment monarch monitor monkey monument mosquito motel motion motorbike movement movie mushroom musician mustard
napkin narrator necklace negotiation neighbour nephew network newspaper niece nightmare noodle notebook novelist nugget nursery nutrition
oasis objective observation occasion octopus offence officer olive omelette operation opinion opportunity orchard orchestra orchid ornament ostrich outfit outline output owl oxygen oyster
paddle padlock painter painting pajamas pancake panda panther parade paradise paragraph parcel parliament parrot participant partner passage passenger passport password pasta pastry patch pattern pavement payment peacock peanut pebble pedal peel pelican penguin pension pepper percent performance perfume period permission personality perspective petrol pharmacy phase phenomenon philosophy photograph phrase physics pickle pigeon pineapple pirate pistol pizza planet plastic platform plaza pleasure poet poetry policy politics pollution popcorn population portrait position possibility postcard poster pottery poverty practice predator preference premium presence president pressure princess principle priority privacy procedure process producer product production profession professor profile profit program progress project promotion property proposal prospect protein protest province psychology public pudding pumpkin puppy purpose pyramid python
quality quantity quarrel quest queue quote
rabbit raccoon racket radar radiation raft railway rainbow raisin ranch reaction reality receipt recipe recording recovery reference reflection region rehearsal reindeer relation relationship relief religion remedy reply report reptile request rescue research reservation resident resource response restaurant revenge revolution rhino ribbon riddle ritual rival robot rocket romance rooster routine ruby ruler
saddle sailor salmon sample sandal sandwich satellite sausage saxophone scandal scenery schedule scholar science scientist scissors scooter scorpion screen script sculpture seafood secretary section security segment selection seminar senator sensation sentence sequence series servant service session settlement shampoo shark shelter sheriff shopping shoulder shrimp signature silhouette situation skeleton sketch skyline skyscraper sledge slipper slogan smartphone snail snowflake society software solution sorrow souvenir spaghetti speaker species spectacle speech sphere spinach sponge spotlight squad squirrel stadium stairs statement statue status stereo sticker stomach strategy strawberry strength structure studio subject submarine substance suburb subway success suitcase summary summit sunflower sunrise sunset supermarket supply surface surgeon survey survival suspect swallow sweater symbol symphony system
tablet tactic tadpole tailor tambourine tangerine tattoo taxi teacher teapot technique technology teenager telephone telescope television temperature tennis tension terminal territory terror textbook theatre theme theory therapy thermometer thought thriller thunderstorm timber timetable toaster toddler tornado tortoise tourist tournament tractor tradition traffic tragedy trailer transport treasure treaty triangle tribe tribute trolley trombone tropical trousers trumpet tuition tulip turkey turtle tutor tuxedo
umbrella unicorn universe university upstairs
vacation vampire vanilla variety vegetable vehicle velvet venue version veteran victory viewer villain vinegar vision vitamin volcano volunteer vulture
waiter waitress wallpaper walnut wardrobe warehouse warrior waterfall watermelon weekend welcome whisker whistle widow wilderness windmill wizard wolf wonder woodpecker workshop wrestler writer
yacht yoghurt yogurt zebra zombie
`;
const extra = Array.from(new Set((MORE + ' ' + MORE2).split(/\s+/).filter(w => w.length > 1).map(w => w.toUpperCase()))).filter(w => !seen.has(w));
// Places, first names, famous people and characters, brands, and a few
// other favourites (star signs, planets, gods, months, football clubs).
// Never made plural. Prior: how readily each kind is chosen.
const PROPER = {
    PLACES: [-0.8, `
afghanistan albania algeria andorra angola argentina armenia australia austria azerbaijan bahamas bahrain bangladesh barbados belarus belgium belize
benin bhutan bolivia bosnia botswana brazil brunei bulgaria burundi cambodia cameroon canada chad chile china colombia congo croatia cuba cyprus
czechia denmark djibouti dominica ecuador egypt eritrea estonia eswatini ethiopia fiji finland france gabon gambia georgia germany ghana greece
grenada guatemala guinea guyana haiti honduras hungary iceland india indonesia iran iraq ireland israel italy jamaica japan jordan kazakhstan kenya
kiribati kosovo kuwait kyrgyzstan laos latvia lebanon lesotho liberia libya liechtenstein lithuania luxembourg madagascar malawi malaysia maldives
mali malta mauritania mauritius mexico micronesia moldova monaco mongolia montenegro morocco mozambique myanmar burma namibia nauru nepal netherlands
holland nicaragua niger nigeria norway oman pakistan palau palestine panama paraguay peru philippines poland portugal qatar romania russia rwanda
samoa senegal serbia seychelles singapore slovakia slovenia somalia spain sudan suriname sweden switzerland syria taiwan tajikistan tanzania thailand
togo tonga trinidad tobago tunisia turkey turkmenistan tuvalu uganda ukraine uruguay uzbekistan vanuatu vatican venezuela vietnam yemen zambia
zimbabwe england scotland wales britain america usa uk europe asia africa antarctica oceania arctic atlantic pacific siberia scandinavia caribbean
hawaii alaska greenland tibet bali tenerife majorca mallorca ibiza menorca minorca crete corfu rhodes sicily sardinia corsica madeira lanzarote
fuerteventura algarve tuscany provence normandy brittany bavaria lapland patagonia amazon sahara himalayas alps everest kilimanjaro niagara yosemite
yellowstone serengeti galapagos bermuda phuket zanzibar london paris rome madrid barcelona lisbon porto berlin munich hamburg frankfurt cologne
vienna prague budapest warsaw krakow amsterdam rotterdam brussels bruges antwerp copenhagen stockholm oslo helsinki reykjavik dublin cork galway
belfast edinburgh glasgow aberdeen dundee inverness cardiff swansea newport athens istanbul ankara moscow kiev kyiv minsk riga tallinn vilnius
bucharest sofia belgrade zagreb dubrovnik split ljubljana sarajevo bratislava zurich geneva basel bern lucerne milan venice florence naples turin
bologna verona pisa genoa palermo seville valencia malaga granada bilbao marbella benidorm magaluf salzburg innsbruck lyon marseille nice cannes
bordeaux toulouse strasbourg salamanca toledo cordoba newyork york boston chicago houston dallas austin denver phoenix seattle portland miami orlando
tampa atlanta nashville memphis detroit cleveland philadelphia pittsburgh baltimore washington vegas lasvegas reno sacramento hollywood brooklyn
manhattan bronx queens harlem malibu honolulu anchorage toronto montreal vancouver ottawa calgary quebec winnipeg havana kingston nassau cancun
acapulco tijuana lima bogota caracas quito santiago buenos aires rio janeiro saopaulo brasilia montevideo tokyo kyoto osaka hiroshima nagasaki seoul
beijing shanghai hongkong macau taipei bangkok hanoi saigon manila jakarta kualalumpur delhi mumbai bombay calcutta kolkata chennai madras bangalore
goa karachi lahore islamabad dhaka kathmandu colombo dubai abudhabi doha riyadh mecca medina jerusalem telaviv beirut damascus baghdad tehran kabul
cairo alexandria luxor giza marrakech casablanca tangier tunis algiers lagos accra nairobi mombasa addis capetown johannesburg durban pretoria sydney
melbourne brisbane perth adelaide darwin canberra hobart auckland wellington christchurch queenstown manchester liverpool birmingham leeds sheffield
bristol newcastle sunderland nottingham leicester coventry derby stoke wolverhampton bradford hull lancaster blackpool blackburn bolton bury burnley
preston wigan warrington chester crewe stockport oldham rochdale salford huddersfield halifax wakefield doncaster rotherham barnsley harrogate
scarborough whitby durham middlesbrough carlisle kendal oxford cambridge brighton bournemouth southampton portsmouth plymouth exeter torquay truro
penzance falmouth bath swindon reading slough luton watford norwich ipswich colchester chelmsford southend canterbury dover margate maidstone
guildford woking croydon wimbledon camden soho kensington chelsea fulham hackney islington greenwich westminster windsor eton ascot gloucester
cheltenham worcester hereford shrewsbury telford lincoln grimsby peterborough northampton milton keynes bedford stevenage cornwall devon dorset
somerset kent essex sussex surrey yorkshire lancashire cumbria norfolk suffolk wiltshire cotswolds snowdonia anglesey tenby llandudno wrexham bangor
aberystwyth stirling stonehenge
`],
    NAMES: [-0.8, `
aaron abbie abby abigail ada adam adele adrian agnes aidan aiden ailsa alan albert alex alexa alexander alexandra alfie alfred alice alicia alison
alistair amanda amber amelia amy andrea andrew andy angela angus anita ann anna annabel anne annie anthony antonio archie arthur ashley audrey ava
barbara barry beatrice becky belinda ben benjamin bernard beth bethany betty beverley bill billy bob bobby bonnie brad bradley brandon brenda brendan
brian bridget brooke bruce bryan caitlin callum calvin cameron camilla carl carla carlos carmen carol caroline carrie catherine cathy charles charlie
charlotte chelsea cheryl chloe chris christian christina christine christopher cindy claire clara colin connor courtney craig daisy dale daniel
danielle danny darren dave david dawn dean debbie deborah declan denise dennis derek diana diane dominic donald donna dorothy doug douglas dylan
eddie edward eileen elaine eleanor elena eli elijah elizabeth ella ellie elliot elsie emily emma eric erica erin ethan eva evan eve evelyn evie ezra
faith felix fiona florence frances francesca frank freddie freya gabriel gail gareth gary gavin gemma george georgia gerald gina glen gloria gordon
grace graham grant greg gregory hannah harold harriet harry harvey hayley hazel heather heidi helen henry holly hugh hugo ian imogen irene isaac
isabel isabella isla ivy jack jackie jacob jade jake james jamie jane janet janice jasmine jason jay jean jeff jennifer jenny jeremy jesse jessica
jill jim jimmy jo joan joanne jodie joe joel john johnny jon jonathan jordan joseph josephine josh joshua joy joyce judith judy julia julian julie
june justin karen kate katherine kathleen kathryn katie kay keith kelly ken kenneth kerry kevin kieran kim kirsty kyle larry laura lauren lawrence
leah lee leo leon lewis liam lily linda lisa liz logan lola lorraine louis louise lucas lucy luke lydia lynn maddie madison maisie malcolm mandy
marcus margaret maria marie marilyn mark martha martin mary matilda matt matthew max maya megan melanie melissa mia michael michelle mike millie
miranda molly monica morgan nadia naomi natalie nathan neil nicholas nick nicola nicole nigel noah norman olive oliver olivia oscar owen pamela
patricia patrick paul paula pauline penny peter philip phoebe pippa poppy rachel ralph raymond rebecca reece rhys richard rita rob robert robin
rodney roger ronald rory rosa rose rosie ross ruby rupert russell ruth ryan sally sam samantha samuel sandra sara sarah scarlett scott sean sebastian
seth shane sharon shaun sheila shirley sian simon sophia sophie stacey stanley stella stephanie stephen steve steven stuart sue susan suzanne sylvia
tara teresa terry theo thomas tim timothy tina toby todd tom tommy tony tracey tracy trevor tyler valerie vanessa vera victor victoria vincent violet
wayne wendy william willow yvonne zach zara zoe dan phil ricky mick rick ted fred ed pete stan len ray roy ron don will mason harrison finley ollie
teddy louie luca reggie frankie alf bert ernie walter clive howard leonard gerry jerry les des kai zac jamal omar ali mohammed ahmed hassan yusuf
ibrahim imran bilal tariq raj ravi arjun rohan kofi femi tunde marek piotr tomasz lukas marco paolo diego pablo miguel ivan huw dewi iwan aled gethin
dafydd ieuan emyr rhodri osian elis tomos bryn glyn wyn gwyn euan ewan hamish duncan fraser calum ciaran niall seamus padraig eoin cian conor fergus
finn quinn neville lionel giles miles jasper rufus otis ozzy vinnie vic dick nicky ned nat nate noel nathaniel kev gaz daz shawn mitch mitchell russ
geoff geoffrey graeme wes wesley lloyd lyndon lenny kenny benny denny ronnie donnie sonny elliott jayden riley bailey zachary xavier xander yuri zane
umar quentin ivor jude abe barney basil byron cedric clark cody curtis cyril damian dom drew dwayne francis glenn guy hal harley herbert jared jez
jerome jonah jules karl lance laurence leslie lou mario marvin maurice melvin murray pat percy perry randy reg rex rich rod roland rowan ruben rudy
sid sidney spencer stefan terence travis troy vernon warren wilf taylor jody remy jess vicky pam gill kath polly niamh cerys ffion seren nia carys
lowri bethan rhian leanne maureen maggie doris edith ethel iris aria luna nova esme eliza lottie hattie libby tilly yasmin aisha amira sana priya
anya leila layla noor fatima ayesha neha pooja riya sonia tanya olga kasia ewa marta lucia sofia ana natasha irina ama kemi aoife siobhan roisin orla
sinead maeve saoirse kayleigh paige kayla nora dora cora flora lara nina dina lena jenna jemma bella nell mel val sal tess bess fran dot fay faye may
dee bea flo sandy mindy ally dolly connie nancy nikki greta petra debra sabrina selena serena helena rowena davina nadine geraldine justine bryony
yvette zena ursula uma una ida iona isobel isabelle sienna harper philippa penelope rosemary sadie shannon shelley tessa thelma vivienne wanda winnie
gwen glenda hilary hollie jacqueline janine jolene josie juliet kara karina katrina keeley kimberley kirsten kylie lacey lesley lilian lindsay lois
lorna lynne mabel marion michaela moira norma pearl peggy phyllis robyn rochelle roxanne sasha shona steph susie tamara tania tamsin toni trudy
verity veronica vicki viv angie annette bernadette beryl bev billie bronwen cara cassie celia chantelle charlene colette daphne darcy dionne elise
ellen eloise elsa esther felicity freda gabby georgina gillian ginny gladys
`],
    FAMOUS: [-1.2, `
einstein newton darwin tesla edison galileo hawking curie shakespeare dickens austen tolkien rowling orwell hemingway tolstoy dante homer plato
socrates aristotle picasso monet vangogh rembrandt dali warhol banksy leonardo michelangelo raphael davinci mozart beethoven bach chopin vivaldi
elvis madonna beyonce rihanna adele shakira prince bowie lennon mccartney beatles queen abba oasis blur coldplay metallica nirvana eminem drake
taylor swift sheeran jagger hendrix marley sinatra presley jackson freddie mercury elton dolly cher oprah obama trump lincoln kennedy churchill
napoleon caesar cleopatra gandhi mandela hitler stalin columbus houdini dracula frankenstein sherlock holmes watson batman superman spiderman hulk
thor loki wolverine joker yoda vader skywalker gandalf frodo harry potter hermione dumbledore voldemort hagrid pikachu mario luigi sonic zelda barbie
mickey minnie donald goofy pluto simba nemo shrek elsa olaf woody buzz gollum bond jamesbond tarzan zorro hercules achilles merlin arthur lancelot
robinhood ronaldo messi pele beckham rooney kane salah federer nadal djokovic serena murray bolt ali tyson jordan tiger woods hamilton schumacher
senna brady chaplin monroe hepburn brando depp cruise pitt clooney dicaprio hanks streep jolie roberts spielberg hitchcock tarantino kubrick
attenborough diana charles camilla william kate meghan elizabeth victoria henry anne edward george
`],
    BRANDS: [-1.5, `
apple google amazon facebook instagram twitter tiktok youtube netflix spotify microsoft windows samsung sony nokia nintendo playstation xbox disney
pixar marvel lego barbie nike adidas puma reebok gucci prada chanel dior versace armani rolex omega cartier tiffany ikea tesco asda aldi lidl
waitrose sainsburys morrisons boots primark zara gap levis ferrari porsche lamborghini bentley jaguar audi bmw mercedes volkswagen toyota honda
nissan ford fiat volvo mini tesla vauxhall skoda kia hyundai peugeot renault boeing airbus cocacola coca cola pepsi fanta sprite redbull starbucks
costa greggs mcdonalds burgerking kfc subway dominos pizzahut nandos heinz kelloggs cadbury nestle mars snickers twix kitkat skittles haribo oreo
nutella pringles doritos walkers guinness heineken carlsberg budweiser stella smirnoff baileys jameson bacardi nespresso dyson hoover kodak canon
nikon intel nvidia visa mastercard paypal ebay uber tinder whatsapp snapchat pinterest reddit linkedin zoom roblox minecraft fortnite tetris pokemon
`],
    MISC: [-1, `
aries taurus gemini cancer leo virgo libra scorpio sagittarius capricorn aquarius pisces mercury venus earth mars jupiter saturn uranus neptune pluto
moon sun milkyway zeus hera poseidon hades athena apollo artemis ares aphrodite hermes hephaestus dionysus odin thor loki freya frigg ra osiris isis
anubis horus monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november
december christmas easter halloween arsenal chelsea liverpool everton tottenham spurs united city villa newcastle leeds celtic rangers barcelona
madrid juventus bayern ajax tarot magic mentalism houdini
`],
};
// Plurals of everything, a little less likely than the word itself.
const plural = w => /(S|X|Z|CH|SH)$/.test(w) ? w + 'ES' : /[^AEIOU]Y$/.test(w) ? w.slice(0, -1) + 'IES' : w + 'S';
const all = new Set(main.concat(extra));
const plurals = [];
main.forEach(w => { const p = plural(w); if (!all.has(p) && w.length > 2) { all.add(p); plurals.push({ w: p, p: -1.2 }); } });
extra.forEach(w => { const p = plural(w); if (!all.has(p) && w.length > 2) { all.add(p); plurals.push({ w: p, p: -2 }); } });
const proper = [];
Object.values(PROPER).forEach(([p, list]) => list.split(/\s+/).filter(w => w.length > 1).map(w => w.toUpperCase()).forEach(w => { if (!all.has(w)) { all.add(w); proper.push({ w, p }); } }));
const words = main.concat(extra.map(w => ({ w, p: -1 })), proper, plurals);
words.main = main;
if (typeof module !== 'undefined' && module.exports) module.exports = words; else root.PALIMPSEST_WORDS = words;
})(typeof window !== 'undefined' ? window : this);
