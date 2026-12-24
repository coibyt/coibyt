// The introduction of each kitchen's pages by country. Finland's texts (countries.ts) speak about
// Finland; other countries get the neutral ones below, with the same dishes.
import { KITCHEN } from "./countries";
import type { Region } from "./regions";
import type { FoodLang, Lang } from "./types";

type Kitchen = { text: string; dishes: [string, string][] };

/** Kitchens whose text in countries.ts is about Finland. */
const NEUTRAL: Record<string, Record<Lang, string>> = {
  vietnam: {
    vi: "Món Việt xoay quanh phở, bún và cơm, với rau thơm tươi, nước mắm chua ngọt và nước dùng ninh lâu. Buổi trưa nhiều quán bán suất nhanh, buổi tối thực đơn thường rộng hơn.",
    en: "Vietnamese cooking centres on noodle soups, rice noodle bowls and rice plates, with fresh herbs, sweet and sour fish sauce and slowly simmered broth. Many places serve quick lunches at midday and a wider menu in the evening.",
    fi: "Vietnamilaisen keittiön perusta ovat nuudelikeitot, riisinuudelikulhot ja riisiannokset, joita maustavat tuoreet yrtit, hapanimelä kalakastike ja pitkään keitetty liemi.",
  },
  thailand: {
    vi: "Bếp Thái cân bằng cay, chua, mặn và ngọt. Nước cốt dừa, sả, riềng, lá chanh và ớt tươi có mặt trong hầu hết món cà ri và súp. Bạn nên nói trước mình ăn cay được đến đâu.",
    en: "Thai cooking balances hot, sour, salty and sweet. Coconut milk, lemongrass, galangal, lime leaves and fresh chilli are in most curries and soups. It is worth saying how hot you want your food.",
    fi: "Thaimaalaisessa ruoassa tulinen, hapan, suolainen ja makea ovat tasapainossa. Kookosmaito, sitruunaruoho, galangal, limetinlehdet ja tuore chili kuuluvat useimpiin curryihin ja keittoihin.",
  },
  china: {
    vi: "Bếp Trung Hoa trải từ quán bình dân đến quán chuyên món vùng miền như Tứ Xuyên cay tê, mì kéo tay miền bắc hay dim sum Quảng Đông. Gọi nhiều món ăn chung là cách dễ nhất để thử được nhiều.",
    en: "Chinese cooking runs from simple everyday places to restaurants that specialise in one region: numbing-hot Sichuan dishes, hand-pulled noodles from the north or Cantonese dim sum. Ordering several dishes for the table is the best way to try more.",
    fi: "Kiinalaisia ravintoloita on arkisista paikoista yhden alueen keittiöön erikoistuneisiin: tulista Sichuanin ruokaa, pohjoisen käsin vedettyjä nuudeleita tai kantonilaista dim sumia. Eniten makuja saa, kun pöytään tilaa useita ruokia.",
  },
  japan: {
    vi: "Phần lớn quán Nhật bán sushi. Bên cạnh đó là các quán ramen nấu nước dùng riêng và izakaya, nơi bạn gọi nhiều đĩa nhỏ ăn cùng rượu sake hoặc bia.",
    en: "Most Japanese restaurants serve sushi. Alongside them are ramen shops that make their own broth, and izakaya where you order small plates to share with sake or beer.",
    fi: "Useimmat japanilaiset ravintolat tarjoavat sushia. Lisäksi on omat liemensä keittäviä ramenpaikkoja ja izakayoja, joissa jaetaan pieniä annoksia.",
  },
  korea: {
    vi: "Món Hàn đậm vị tương ớt lên men, tỏi và dầu mè, luôn có kim chi đi kèm. Có quán nướng tại bàn, quán gà rán và quán cơm trộn. Nướng tại bàn hợp nhất khi đi từ hai người.",
    en: "Korean food gets its depth from fermented chilli paste, garlic and sesame oil, and kimchi comes with almost everything. There are table-grill restaurants, fried chicken places and rice bowl spots. A table grill is best for two or more.",
    fi: "Korealainen ruoka saa syvyytensä fermentoidusta chilitahnasta, valkosipulista ja seesamiöljystä, ja kimchi kuuluu melkein kaikkeen. Pöytägrilli sopii parhaiten vähintään kahdelle.",
  },
  nepal: {
    vi: "Bếp Nepal gần gũi với bếp Ấn Độ: cà ri, thịt nướng lò tandoori và bánh naan. Món thường dịu hơn và có nhiều món chay.",
    en: "Nepalese cooking shares much with Indian: curries, tandoor-grilled meat and naan bread. The food is often milder and there are many vegetarian dishes.",
    fi: "Nepalilainen keittiö on lähellä intialaista: curryja, tandooriuunissa kypsennettyä lihaa ja naan-leipää. Ruoka on usein miedompaa, ja kasvisruokia on paljon.",
  },
  india: {
    vi: "Phần lớn quán Ấn nấu theo kiểu miền bắc với sốt kem, naan và tandoori, một số quán có thêm dosa và cà ri dừa miền nam. Người ăn chay dễ chọn món vì luôn có đậu và phô mai paneer.",
    en: "Most Indian restaurants follow the north, with creamy sauces, naan and tandoori dishes, while some add southern dosas and coconut curries. Vegetarians choose easily, as beans, lentils and paneer cheese are always on the menu.",
    fi: "Intialaiset ravintolat ovat useimmiten pohjoisintialaisia: kermaisia kastikkeita, naania ja tandooria. Osa tarjoaa myös eteläintialaisia dosia ja kookoscurryja.",
  },
  asian: {
    vi: "Các quán trong nhóm này gộp nhiều nền bếp châu Á trên một thực đơn: món xào chảo, mì, cà ri và nhiều khi có sushi. Tiện khi mỗi người trong nhóm thích một món khác nhau.",
    en: "Restaurants in this group bring several Asian kitchens together on one menu: wok dishes, noodles, curries and often sushi. Handy when everyone in the group wants something different.",
    fi: "Näissä ravintoloissa samalla listalla on useita aasialaisia keittiöitä: wokkeja, nuudeleita, curryja ja usein sushia. Hyvä valinta, kun seurueessa jokainen haluaa jotain muuta.",
  },
};

const PL: Record<string, Kitchen> = {
  vietnam: { text: "Kuchnia wietnamska to przede wszystkim zupy z makaronem, miski bún i dania z ryżem, a do tego świeże zioła, słodko-kwaśny sos rybny i długo gotowany bulion. W porze lunchu wiele lokali podaje szybkie zestawy, wieczorem karta bywa szersza.", dishes: [["Pho", "makaron ryżowy w bulionie wołowym lub drobiowym, z ziołami i limonką"], ["Bún chả i bún thịt nướng", "grillowana wieprzowina z makaronem ryżowym, sałatą i sosem rybnym"], ["Gỏi cuốn", "krewetki, wieprzowina i zioła w papierze ryżowym, z sosem orzechowym"], ["Bánh mì", "chrupiąca bagietka z mięsem, marynowanymi warzywami i kolendrą"]] },
  thailand: { text: "Kuchnia tajska łączy ostre, kwaśne, słone i słodkie. W większości curry i zup znajdziesz mleko kokosowe, trawę cytrynową, galangal, liście limonki i świeże chili. Warto powiedzieć, jak ostre ma być danie.", dishes: [["Pad thai", "makaron ryżowy smażony z tamaryndowcem, jajkiem, kiełkami i orzeszkami"], ["Tom yum", "ostro-kwaśna zupa z trawą cytrynową i krewetkami"], ["Zielone i czerwone curry", "curry na mleku kokosowym z kurczakiem, wołowiną lub tofu"], ["Som tam", "sałatka z zielonej papai"]] },
  china: { text: "Kuchnia chińska to zarówno proste bary, jak i restauracje jednego regionu: piekące dania z Syczuanu, ręcznie ciągnięty makaron z północy czy kantońskie dim sum. Najwięcej smaków poznasz, zamawiając kilka dań na wspólny stół.", dishes: [["Pierożki", "z mięsem lub warzywami, na parze albo smażone"], ["Mapo tofu", "tofu w ostrym syczuańskim sosie"], ["Ręcznie ciągnięty makaron", "świeży makaron z duszoną wołowiną lub olejem chili"], ["Kaczka po pekińsku", "pieczona kaczka z chrupiącą skórką w cienkich naleśnikach"]] },
  japan: { text: "Większość japońskich restauracji podaje sushi. Obok nich są bary z ramenem, które same gotują bulion, oraz izakaye, gdzie zamawia się małe dania do podziału, z sake lub piwem.", dishes: [["Sushi i sashimi", "surowa ryba, ryż z octem, wasabi i imbir"], ["Ramen", "makaron pszenny w bulionie shoyu, miso lub tonkotsu"], ["Donburi", "miska ryżu z mięsem, rybą lub tempurą"], ["Gyoza i karaage", "smażone pierożki i kurczak po japońsku"]] },
  korea: { text: "Smak kuchni koreańskiej budują fermentowana pasta chili, czosnek i olej sezamowy, a kimchi pojawia się przy niemal każdym daniu. Są restauracje z grillem w stole, lokale ze smażonym kurczakiem i z miskami ryżu. Grill w stole najlepiej zamówić przynajmniej we dwoje.", dishes: [["Koreańskie BBQ", "wołowina i wieprzowina grillowane przy stole, zawijane w sałatę"], ["Bibimbap", "ryż z warzywami, mięsem, jajkiem i pastą chili"], ["Kurczak po koreańsku", "chrupiący kurczak w słodko-ostrej lub czosnkowej glazurze"], ["Kimchi jjigae", "gorący gulasz z kimchi, tofu i wieprzowiną"]] },
  nepal: { text: "Kuchnia nepalska ma wiele wspólnego z indyjską: curry, mięsa z pieca tandoor i chleb naan. Dania są często łagodniejsze, a wybór wegetariański duży.", dishes: [["Momo", "pierożki na parze z mięsem lub warzywami i ostrym sosem pomidorowym"], ["Thali", "taca małych dań z ryżem, soczewicą i naanem"], ["Dania tandoori", "mięso marynowane w jogurcie i przyprawach, pieczone w glinianym piecu"], ["Butter chicken", "grillowany kurczak w sosie pomidorowo-maślanym"]] },
  india: { text: "Większość indyjskich restauracji gotuje po północnemu: kremowe sosy, naan i dania z pieca tandoor. Niektóre podają też dosy i kokosowe curry z południa. Wegetarianie mają łatwy wybór, bo w karcie zawsze są strączki i ser paneer.", dishes: [["Tikka masala", "grillowane mięso w sosie pomidorowo-śmietanowym"], ["Palak paneer", "świeży ser w sosie szpinakowym"], ["Biryani", "ryż gotowany z przyprawami i mięsem lub warzywami"], ["Samosa", "smażony pierożek z ziemniakami i groszkiem"]] },
  philippines: { text: "Kuchnia filipińska łączy kwaśność octu i cytrusów z sytymi, słodko-słonymi smakami, a do dań podaje się ryż.", dishes: [["Adobo", "kurczak lub wieprzowina duszone w occie i sosie sojowym"], ["Sinigang", "kwaśna zupa z tamaryndowcem"], ["Lumpia", "filipińskie sajgonki"]] },
  malaysia: { text: "W kuchni malezyjskiej spotykają się tradycje malajska, chińska i indyjska: ryż kokosowy, ostre zupy z makaronem i chleb roti.", dishes: [["Nasi lemak", "ryż kokosowy z sambalem, jajkiem i anchois"], ["Laksa", "makaron w kokosowej zupie curry"], ["Roti canai", "smażony placek z curry"]] },
  indonesia: { text: "Kuchnia indonezyjska opiera się na paście chili sambal, orzeszkach ziemnych, słodkim sosie sojowym i suszonych przyprawach.", dishes: [["Nasi goreng", "smażony ryż ze słodkim sosem sojowym i jajkiem"], ["Satay", "grillowane szaszłyki z sosem orzechowym"], ["Rendang", "wołowina długo duszona w mleku kokosowym"]] },
  taiwan: { text: "Tajwan słynie z bubble tea i większość miejsc na tej liście to właśnie herbaciarnie.", dishes: [["Bubble tea", "herbata z mlekiem i kulkami tapioki"], ["Gua bao", "bułeczki na parze z boczkiem"], ["Zupa wołowa z makaronem", "makaron w długo gotowanym bulionie"]] },
  laos: { text: "Kuchnia laotańska jest bliska tej z północno-wschodniej Tajlandii: kleisty ryż, ostre sałatki i dużo ziół.", dishes: [["Larb", "siekane mięso z limonką, prażonym ryżem i ziołami"], ["Kleisty ryż", "jedzony palcami do grillowanych dań"]] },
  afghanistan: { text: "Kuchnia afgańska jest łagodnie przyprawiona: ryż, grillowane mięso i chleb z pieca.", dishes: [["Kabuli pulao", "ryż z jagnięciną, marchewką i rodzynkami"], ["Mantu", "pierożki na parze z mięsem i jogurtem"]] },
  pakistan: { text: "Kuchnia pakistańska jest wyrazista: grillowane mięso, ryż biryani i naan.", dishes: [["Karahi", "mięso z pomidorami i imbirem z żelaznej patelni"], ["Biryani", "ryż gotowany z przyprawami i mięsem"]] },
  bangladesh: { text: "W kuchni Bangladeszu jest dużo ryb, soczewicy i curry na oleju musztardowym.", dishes: [["Bhuna", "mięso w gęstym, zredukowanym sosie curry"], ["Dal", "soczewica z przyprawami"]] },
  uzbekistan: { text: "Kuchnia uzbecka to tradycja Azji Środkowej: plow, szaszłyki i ręcznie robiony makaron.", dishes: [["Plow", "ryż gotowany z jagnięciną i marchewką"], ["Lagman", "ręcznie ciągnięty makaron z mięsem i warzywami"]] },
  asian: { text: "Restauracje z tej grupy łączą kilka kuchni azjatyckich w jednym menu: dania z woka, makarony, curry, a często też sushi. To wygodny wybór, gdy każdy przy stole ma ochotę na coś innego.", dishes: [["Dania z woka", "mięso, krewetki lub tofu smażone z warzywami na dużym ogniu"], ["Smażony makaron i ryż", "szybki posiłek w porze lunchu"], ["Sajgonki", "chrupiące, z farszem mięsnym lub warzywnym"]] },
};

export function kitchenOf(country: string, lang: FoodLang, region: Region): Kitchen {
  if (lang === "pl") return PL[country];
  const k = KITCHEN[country][lang];
  return region.id === "FI" || !NEUTRAL[country] ? k : { text: NEUTRAL[country][lang], dishes: k.dishes };
}
