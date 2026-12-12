import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-hoa-hong/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "provize-realitniho-maklere",
  lesson: "web-moi-gioi-hoa-hong",
  category: "website",
  title: "Provize realitního makléře: automatické rozdělení provize a sdílení zájemců podle pořadí, obchody, podíly a zaměstnanci",
  metaTitle: "Provize realitního makléře: rozdělení a sdílení zájemců",
  metaDescription:
    "Rozdělujte zájemce mezi makléře podle pořadí, předávejte je dál po 15 minutách bez hovoru, vytvářejte obchody, dělte provizi 20/40/5/35 a pozvěte tým.",
  keyword: "provize realitního makléře",
  keywords: [
    "rozdělování zájemců mezi makléře",
    "jak rozdělit provizi v realitní kanceláři",
    "správa zájemců v realitách",
    "provize makléře, který nabídku přivedl, a makléře, který prodal",
    "správa zaměstnanců realitní kanceláře",
  ],
  excerpt: "Klienti, kteří zanechají číslo, se rozdělují mezi makléře podle pořadí a předají se dál, pokud nikdo nezavolá do 15 minut. Po uzavření obchodu se provize automaticky rozdělí mezi makléře, který nemovitost přivedl, toho, kdo prodal, vedoucího týmu a firmu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("van-phong-cong-ty-moi-gioi-bat-dong-san", 1200, 675),
    alt: "Kancelář realitní firmy se zaměstnanci u počítačů a skleněnými okny s výhledem na vysoké budovy",
  },
  takeaways: [
    "Klienti, kteří na webu zanechají číslo, se **rozdělují podle pořadí** mezi makléře, kteří právě pracují.",
    "Pokud do **15 minut** nikdo neklepne na volání, zájemce **přejde** na dalšího.",
    "Když se obchod uzavře, vedoucí vytvoří **obchod**. Provize, kterou firma obdrží, se dělí **20 % makléři, který nemovitost přivedl, 40 % tomu, kdo prodal, 5 % vedoucímu týmu a 35 % firmě**.",
    "Provize prochází třemi stavy: **„Deposit · pending“**, **„Earned“** a **„Paid“**. Každý makléř vidí jen svůj podíl.",
    "Ředitel v **„Nastavení“** mění rozdělení, bonusy, dobu, po které zájemce přejde dál, a přidává zaměstnance.",
  ],
  intro: [
    "Nejvíc třenic v realitní kanceláři způsobují dvě věci: rozdělování zájemců a provize realitního makléře. Klient, který vyplní formulář na webu a nikdo mu nezavolá, je ztracený klient. Když zájemci putují jen k několika lidem, ostatní odcházejí. A když se provize počítá ručně, na konci měsíce má vždycky někdo otázky. Šablona VaraaAi pro realitní kanceláře řeší obojí jasnými pravidly, která vidí všichni.",
    "Návod prochází záložky **„Leads“**, **„Commission“** a **„Nastavení“** v části „Staff area“. Snímky obrazovky pocházejí z ukázky [An Cu Realty](/estate/agency/an-cu-realty/team). Pokud jste ještě neviděli přehled, nejdřív si přečtěte návod na [web pro realitní kancelář](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "zajemci-se-mezi-maklere-rozdeluji-podle-poradi",
      title: "Zájemci se mezi makléře rozdělují podle pořadí",
      blocks: [
        { p: "Když klient odešle na webu formulář **„Book a viewing“**, systém hned vybere, kdo zájemce dostane: mezi obchodními zástupci a vedoucími týmů, kteří právě pracují, ho dostane ten, kdo **nejdéle nedostal zájemce**. Pokračuje se podle pořadí, takže se zájemci rozdělují rovnoměrně a nikdo je nemusí rozdávat." },
        { p: "Makléř vidí zájemce v záložce **„Today“** pod **„New leads to call“** a v záložce **„Leads“**. Každý zájemce má jméno, telefon, zdroj (Web, Facebook, Zalo, Referral, Walk-in), nemovitost, o kterou se zajímá, a to, co potřebuje." },
        { img: { ...img("moi-gioi-khach-duoc-chia"), alt: "Záložka Leads s My leads a All leads, zájemce z webu paní My, která se zajímá o nabídku AC110, označená Not called, s tlačítky Call lead, Change status a Give to", caption: "Každý zájemce má zdroj, požadovanou nemovitost, odpovědného makléře a tlačítko volání." } },
        { p: "Makléř klepne na **„Call lead“** a otevře se hovor. Od té chvíle zájemce patří tomuto makléři. Po hovoru klepne na **„Change status“**: Called, Viewed, Won nebo Lost." },
        { p: "U klientů z Facebooku, Zalo, doporučení nebo osobní návštěvy v kanceláři makléř klepne na **„+ Add lead“** a zadá je ručně. Tak je každý klient v systému a nejen v telefonu jednoho člověka." },
      ],
    },
    {
      id: "nikdo-nezavolal-do-15-minut-zajemce-prejde-na-nekoho-jineho",
      title: "Nikdo nezavolal do 15 minut: zájemce přejde na někoho jiného",
      blocks: [
        { p: "Lidé hledající domov se často ptají v několika kancelářích najednou a obvykle vyhrává ten, kdo zavolá první. Proto každý nový zájemce ukazuje řádek s **počtem minut, které zbývají, než přejde na někoho jiného**. Pokud uplyne 15 minut a makléř neklepl na „Call lead“, zájemce automaticky přejde na dalšího v seznamu." },
        { p: "Vedoucí týmů a ředitel vidí **„All leads“** a mohou zájemce kdykoli předat někomu jinému tlačítkem **„Give to“**, například když je makléř na dovolené." },
        { note: "Makléři by měli zapnout upozornění a mít „Staff area“ na ploše telefonu. 15 minut uplyne velmi rychle, když zrovna ukazujete jinému klientovi dům.", kind: "tip", title: "Nenechte své zájemce propadnout" },
        { p: "Počet minut mění ředitel v **„Nastavení“** v poli **„Pass a lead on if not called after (min)“**." },
      ],
    },
    {
      id: "uzavreni-prodeje-a-vytvoreni-obchodu",
      title: "Uzavření prodeje a vytvoření obchodu",
      blocks: [
        { p: "Když klient zaplatí zálohu, vedoucí týmu nebo ředitel otevře nemovitost v části „Staff area“ a klepne na **„Close a deal“**. Vyplní:" },
        {
          ul: [
            "**„Sale price (VND)“**. Provize firmy se vypočte automaticky jako prodejní cena krát procento provize, které majitel souhlasil zaplatit a které se zadalo při přidání nemovitosti.",
            "**„Sold by“**: makléř, který nemovitost ukázal a prodej uzavřel.",
            "**„Buyer's name“** a **„From lead“**, pokud kupující přišel ze záložky Leads.",
          ],
        },
        { p: "Klepněte na **„Create deal“**. Systém hned spočítá podíl každého, zapíše obchod ve stavu **„Deposit · pending“** a přesune nemovitost do **„Deposit paid“**, aby k ní nikdo nevodil další klienty." },
      ],
    },
    {
      id: "provize-realitniho-maklere-jak-funguje-rozdeleni-20-40-5-35",
      title: "Provize realitního makléře: jak funguje rozdělení 20/40/5/35",
      blocks: [
        { p: "Provize, kterou firma obdrží, se dělí na čtyři podíly podle sazeb nastavených ředitelem. Výchozí hodnoty jsou:" },
        {
          table: {
            head: ["Podíl", "Sazba", "Příklad: nemovitost za 9,5 mld VND, provize 190 milionů VND"],
            rows: [
              ["Makléř, který nemovitost přivedl", "20 %", "38 milionů VND"],
              ["Makléř, který ji prodal", "40 %", "76 milionů VND"],
              ["Vedoucí týmu makléře, který prodal", "5 %", "9,5 milionu VND"],
              ["Firma", "35 %", "66,5 milionu VND"],
            ],
          },
        },
        { p: "Pokud jedna osoba nemovitost přivedla i prodala, dostane oba podíly. Pokud tým nemá vedoucího, podíl vedoucího připadne firmě." },
        { img: { ...img("moi-gioi-hoa-hong"), alt: "Záložka Commission ředitele s 210 miliony VND čekajícími, 312 miliony VND získanými, zatím nic vyplaceno a obchodem AC103 rozděleným mezi makléře, který nemovitost přivedl, toho, kdo prodal, vedoucího týmu a firmu", caption: "Ředitel vidí každý obchod a podíl každého." } },
        { p: "Obchod prochází třemi stavy a ředitel ho klepnutím posouvá dál:" },
        {
          ol: [
            "**„Deposit · pending“**: klient zaplatil zálohu, peníze ještě nepřišly.",
            "**„Earned“**: klepněte na **„Notarised & fee received“**, jakmile firma obdrží provizi.",
            "**„Paid“**: klepněte na **„Paid to staff“**, jakmile je provize vyplacena.",
          ],
        },
        { p: "Každý makléř vidí jen **„My commission“**: součty Pending, Earned a Paid a každý obchod, na kterém má podíl. Záložka **„Today“** ukazuje jeho celkovou provizi za tento měsíc a **„This month's ranking“** podle přivedených nabídek a uzavřených obchodů." },
        { img: { ...img("moi-gioi-hoa-hong-nhan-vien"), alt: "Záložka My commission makléře se 125 miliony VND získanými a obchodem AC109 s podílem prodávajícího 124,8 milionu VND zvýrazněným tučně", caption: "Makléři vidí svůj podíl zvýrazněný tučně." } },
      ],
    },
    {
      id: "nastaveni-provizi-a-pravidla",
      title: "Nastavení provizí a pravidla",
      blocks: [
        { p: "Záložku **„Nastavení“** vidí jen ředitel. Obsahuje:" },
        {
          ul: [
            "**„Commission split (% of the firm's fee)“**: čtyři pole s procenty. Musí dávat dohromady 100 %.",
            "**„Bonus per approved listing (VND)“**, ve výchozím nastavení 100 000.",
            "**„Default hold (months)“**, ve výchozím nastavení 3.",
            "**„Pass a lead on if not called after (min)“**, ve výchozím nastavení 15.",
            "**„Hide a listing if the owner wasn't called for (days)“**, ve výchozím nastavení 30.",
          ],
        },
        { img: { ...img("moi-gioi-cai-dat-hoa-hong"), alt: "Nastavení provizí a pravidel se čtyřmi poli rozdělení 20, 40, 5 a 35 procent dávajícími dohromady 100 procent, bonusem 100000 za nabídku a blokací na 3 měsíce", caption: "Ředitel nastavuje rozdělení a pravidla." } },
        { note: "Nové rozdělení platí jen pro obchody vytvořené po uložení. Starší obchody si ponechají už spočítané částky, takže se nikomu provize po uzavření prodeje nezmění.", kind: "info" },
      ],
    },
    {
      id: "pridani-zamestnancu-pres-pozvankovy-odkaz",
      title: "Přidání zaměstnanců přes pozvánkový odkaz",
      blocks: [
        { p: "Dole v záložce **„Nastavení“** je seznam **„Staff“**. Ředitel klepne na **„Add staff“** a zadá jméno, telefon, roli (Director, Team leader, Sales agent) a tým." },
        { img: { ...img("moi-gioi-them-nhan-vien"), alt: "Seznam zaměstnanců s tlačítkem Add staff, ředitelem Tran Minh Quan, vedoucí týmu Le Thu Ha a obchodním zástupcem Pham Van Tai s tlačítkem Deactivate", caption: "Seznam zaměstnanců v „Nastavení“." } },
        { p: "Systém vytvoří osobní **pozvánkový odkaz**. Klepněte na **„Copy“** a pošlete ho přes Zalo. Osoba se přihlásí do VaraaAi, odkaz otevře a klepnutím na **„Join“** vstoupí do „Staff area“. Každý odkaz funguje jen jednou. V seznamu je jasně vidět, kdo je **„Joined“** a kdo **„Not joined“**." },
        { p: "Když někdo odejde, klepněte na **„Deactivate“**. Nemůže se už přihlásit a nedostává nové zájemce, ale nemovitosti, které přidal, a historie jeho obchodů zůstávají firmě. Pokud se vrátí, klepněte na **„Reactivate“**." },
      ],
    },
  ],
  howTo: {
    title: "Nastavení nové firmy za 10 minut",
    steps: [
      { name: "Otevřete „Nastavení“", text: "Přihlaste se jako ředitel a klepněte na záložku Settings." },
      { name: "Nastavte rozdělení", text: "Zadejte procenta pro makléře, který nemovitost přivedl, toho, kdo prodal, vedoucího týmu a firmu tak, aby dávala dohromady 100 %." },
      { name: "Nastavte pravidla", text: "Bonus za nabídku, dobu blokace, počet minut, po kterých zájemce přejde dál, a počet dní, po kterých se nabídka skryje. Klepněte na Save." },
      { name: "Přidejte zaměstnance", text: "Klepněte na Add staff a zadejte jméno, telefon, roli a tým." },
      { name: "Pošlete pozvánkové odkazy", text: "Klepněte na Copy a pošlete odkaz každé osobě přes Zalo." },
      { name: "Ověřte, že to funguje", text: "Počkejte, až seznam ukáže Joined, a pak na webu odešlete zkušební žádost o prohlídku, abyste viděli rozdělení zájemce." },
    ],
  },
  faq: [
    { q: "Je rozdělení provize realitního makléře 20/40/5/35 povinné?", a: "Ne. Je to výchozí hodnota. Ředitel ji může v Settings změnit, pokud je součet 100 %." },
    { q: "Kdo může vytvořit obchod?", a: "Vedoucí týmů a ředitel. Obchod na Earned a Paid posouvá jen ředitel." },
    { q: "Vidí makléři provize ostatních?", a: "Ne. Makléři vidí jen obchody, na kterých mají podíl. Ředitel vidí všechny." },
    { q: "Dostává zájemce i ředitel?", a: "Ne. Zájemci se rozdělují jen mezi obchodní zástupce a vedoucí týmů, kteří právě pracují." },
    { q: "Co když zaměstnanec ztratí pozvánkový odkaz?", a: "Ředitel zkopíruje odkaz ze seznamu zaměstnanců znovu, pokud se osoba ještě nepřipojila." },
    { q: "Předávají se zájemci, které makléř přidal ručně, po 15 minutách dál?", a: "Zájemce, kterého makléř přidal ručně, patří tomuto makléři. Přesto musí do 15 minut klepnout na „Call lead“, jinak zájemce přejde dál stejně jako zájemce z webu. Zájemci přidaní vedoucím se rozdělují podle pořadí." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
