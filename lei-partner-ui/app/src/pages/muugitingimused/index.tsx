"use client";

import { useLanguages } from "@/hooks/use-languages";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Link from "next/link";
import Head from "next/head";

export default function TermsPageEt() {
  const { selectedLanguage } = useLanguages();
  const { push, locale } = useRouter();

  useEffect(() => {
    if (selectedLanguage === "EN") {
      push("/terms-conditions", "/terms-conditions", { locale: locale });
    }
  }, [selectedLanguage]);

  return selectedLanguage === "ET" ? (
    <>
      <Head>
        <title>Müügitingimused</title>
        <meta property="og:url" content="https://leipartner.com/et-ee/muugitingimused" />
      </Head>
      <div className="w-full flex justify-center overflow-hidden !text-[16px] [&_h2]:font-bold [&_h2]:text-[18px] [&_p]:mb-5 [&_a]:text-primary [&_a]:underline">
        <div className="w-[80%] mb:w-[60%] main:w-[50%] text-left my-14 overflow-hidden ">
          <h1 className="text-[30px] font-bold mb-4">Müügitingimused</h1>

          <p>
            Lepingu pooleks on Leipartner OÜ (LEI kood{" "}
            <Link href="https://search.gleif.org/#/record/98450073703F59B5E047">
              {" "}
              98450073703F59B5E047
            </Link>{" "}
            ). Tegutseme Eestis nime LEI Partner brändi nime all. LEI Partner on
            LEI registreerimisagent. Teeme koostööd LOU (Local Operating Unit)
            Ubisecure Oy (RapidLEI)-ga, (LEI kood{" "}
            <Link href="https://search.gleif.org/#/record/529900T8BM49AURSDO55">
              {" "}
              529900T8BM49AURSDO55
            </Link>{" "}
            ).
          </p>
          <p className="!mb-0">Leipartner OÜ</p>
          <p className="!mb-0">
            Aadress: Männi tee 13a, Kastre vald, Haaslava küla, Tartumaa, 62107
          </p>
          <p>Meiliaadress: info@leipartner.com</p>

          <h2>1. Uue LEI taotlemine, LEI uuendamine või LEI ületoomine</h2>
          <p>
            1.1. Uue LEI koodi taotlemiseks, olemasoleva LEI koodi uuendamiseks
            või ületoomiseks LEI Registri haldusesse, tuleb täita vastava
            taotluse vorm, kinnitada oma andmed ning maksta krediitkaardi, arve
            või pangalingi kaudu.
          </p>
          <p>
            1.2. Taotluse esitamisel nõustub taotleja Leipartner OÜ
            tingimustega. Taotleja kinnitab, et tal on kõik õigused esindada
            ettevõtet LEI koodi taotlemisel ning tal on voli taotlust esitada.
            Taotleja kinnitab esitatud andmete õigsust ning teadlikkust, et tema
            kontaktandmeid võidakse jagada LOU’ga (LEI väljastaja).
          </p>
          <p>
            1.3. Taotleja on teadlik ja annab kõik õigused Leipartner OÜ’le
            valitud LOU kasutajatingimuste allkirjastamiseks. Näiteks võib
            RapidLEI kasutajatingimused leida{" "}
            <Link href="https://rapidlei.com/documents/global-lei-system-terms/">
              siit
            </Link>
            . Erinevate LOU’de kasutajatingimused on väga sarnased, kuna kõik
            LOU’d jälgivad GLEIFi (Global Legal Entity Identifier Foundation)
            juhiseid.
          </p>
          <p>
            1.4. Taotleja annab kõik õigused Leipartner OÜ’le, et hallata LEI
            koodi ettevõtte nimel. Näiteks annab uue LEI taotleja kõik õigused
            Leipartner OÜ’le LEI koodi taotlemiseks ettevõtte nimel. LEI
            uuenduse taotleja annab kõik õigused Leipartner OÜ’le LEI
            uuendamiseks ettevõtte nimel. LEI ületoomise taotleja annab loa LEI
            ületoomiseks Leipartner OÜ haldusesse.
          </p>
          <p>
            1.5. LEI ületoomise taotleja on teadlik, et LEI ületoomine toob
            kaasa/võib kaasa tuua LOU vahetuse. Kui LEI koodi uuenduse taotleja
            taotleb LEI koodi uuendamist, siis tuleb LEI üle tuua Leipartner OÜ
            haldusesse juhul, kui LEI ei ole Leipartner OÜ halduses. LEI saab
            üle tuua enne LEI uuendamist või uuendamise protsessi käigus. LEI
            Partner ei saa uuendada LEI koodi, mis ei kuulu tema haldusesse.
          </p>
          <p>
            1.6. Leipartner OÜ halduses olevat LEI koodi saab uuendada
            maksimaalselt 60 päeva enne, kui see aegub. Kui klient toob üle ja
            uuendab oma teise teenusepakkuja juures oleva LEI koodi ning LEI
            “next renewal date” (järgmine uuendamise kuupäev) on kaugemal kui 60
            päeva, võib LEI uuendamise periood lüheneda vastava arvu päevade
            võrra.
          </p>
          <p>
            1.7. LEI Partner alustab LEI registreerimise, uuendamise ja/või
            ületoomise protsessi lühidalt pärast seda, kui on kätte saanud
            taotluse ja makse.
          </p>
          <p>
            1.8. Taotleja on teadlik, et temaga võidakse võtta ühendust
            volikirja allkirjastamiseks või dokumendi saatmiseks, mis näitaks,
            et ta on volitatud taotlema ettevõtte nimel LEI koodi.
          </p>
          <p>
            1.8.1. Taotleja on teadlik, et dokumenti saavad allkirjastada ainult
            ettevõtte volitatud esindajad. Volitatud esindajana esinemine on
            keelatud seaduse ja meie üldtingimustega ning kujutab endast
            identiteedipettust.
          </p>
          <p>
            1.9. Taotleja on teadlik, et temaga võidakse võtta ühendust
            lisadokumentide küsimiseks. Näiteks võib LEI Partner küsida
            dokumente, mis tõestaksid, et ettevõte on registreeritud, näitaksid
            antud ettevõtte volitatud isikuid, ettevõtte registreerimise
            kuupäeva või dokumente, mis nätaksid, millal leidsid aset muudatused
            ettevõtte andmetes.
          </p>
          <p>
            1.10. Taotleja on teadlik, et kui ettevõttel on otsene ja/või lõplik
            emaettevõte, mis omab tütarettevõtte osakuid (enamasti {">"}50%) ja
            konsolideerib tütarettevõtte tulemusi oma aastaaruandes, siis peab
            taotleja esitama vanemate (teise taseme) andmed. Juhul kui
            ettevõttel pole emaettevõtteid või ei saa emaettevõtte(-te) andmeid
            esitada, siis tuleb valida põhjus, miks ema-tütre suhte kohta käivad
            andmeid ei avaldata.
          </p>
          <p>
            1.10.1. LEI Partner võib kontakteeruda taotlejaga lisadokumentide
            küsimiseks, et kontrollida konsolideerimist.
          </p>
          <p>
            1.11. Taotleja on teadlik, et kui ettevõtte on välismaa äriühingu
            filiaal, siis on taotleja kohustatud esitama peakontori LEI koodi.
            LEI Partner ei saa taotlusega jätkata, kui peakontori LEI koodi ei
            esitata. Peakontori LEI kood peab olema olekus ISSUED (väljastatud).
          </p>
          <p>
            1.12. Taotleja on teadlik, et kui ettevõte on fond, võib LEI Partner
            küsida lisainformatsiooni fondi suhete kohta (fondi valitsev
            ettevõte, allfondi katusfond ja/või investorfondi ühisfond).
          </p>
          <p>
            1.12.1. LEI Partner võib kontakteeruda taotlejaga lisadokumentide
            küsimiseks, et kontrollida fondi suhteid.
          </p>
          <p>
            1.12.2. Fondi valitsevalt ettevõttelt, katusfondilt ja ühisfondilt
            nõutakse fondisuhete esitamisel LEI koodi.
          </p>
          <p>
            1.13. LEI kood edastatakse peale makse tegemist niipea kui võimalik.
            Enamikel juhtudel võtab uue LEI koodi väljastamine 1-3 tundi.
            Emaettevõtete ja fondisuhete olemasolul võib LEI väljastamine aega
            võtta kuni 48 tundi. LEI koodi uuendamine ja/või ületoomine võib
            aega võtta kuni seitse päeva. Juhul kui ettevõtte andmete
            kontrollimisega tekib probleeme või muudel harvadel juhtudel, võib
            taotluse töötlemine aega võtta kauem.
          </p>
          <p>
            1.14. Kui taotlus on täidetud, saab taotleja meili koos arvega
            meiliaadressile, mis oli taotluses.
          </p>
          <p>
            1.15. Taotleja on teadlik ja nõustub, et taotlust peetakse
            lõplikuks, kui andmed on esitatud, taotleja on nõustunud üld-ja
            ostutingimustega ning makse on sooritatud. Kui LEI Partner on saanud
            taotluse LEI ületoomiseks, siis taotlust loetakse lõplikuks ja seda
            ei saa tühistada. Kui LEI Partner on saanud kätte makse uue LEI, LEI
            uuendamise või uuendamise ja ületoomise eest, siis taotlus loetakse
            lõplikuks ja kliendil pole võimalik taotlust tühistada. Kui taotleja
            on andnud piisavalt informatsiooni LEI väljastamiseks, siis pole
            võimalik protsessi peatada ja LEI väljastatakse.
          </p>
          <p>
            1.16. Taotleja on teadlik ja nõustub, et kui taotleja ei esita
            nõutud informatsiooni, sealhulgas kõiki eelnimetatud nõudeid,
            proovivad LEI Partner ja valitud LOU LEI väljastada. Selle
            tulemuseks võib olla vanemate (teise taseme) andmete mitteavalikuks
            seadmine või fondisuhete mitteavaldamine. Juhul kui LEI koodi ei saa
            väljastada, uuendada ja/või üle tuua põhjusel, et taotleja ei esita
            nõutud informatsiooni, ei vastuta LEI Partner ja valitud LOU LEI
            koodiga seotud kahjude eest.
          </p>
          <p>
            1.17. Taotleja on teadlik ja nõustub, et kui LEI kood on
            väljastatud, siis on LEI koodi ja ettevõtte LEI koodiga seotuid
            andmeid näha GLEIF’i andmebaasis ja Leipartner OÜ kodulehel. Kui LEI
            kood on väljastatud, siis ei saa seda kustutada või üle viia teisele
            ettevõttele.
          </p>
          <p>
            1.18. LEI Partner saadab meili taotluses olnud meiliaadressile 60
            päeva enne LEI koodi aegumist (s.t 60 päeva enne kui LEI kood
            lõpetab kehtivuse).
          </p>

          <h2>2. Mitmeaastased paketid ja automaatne uuendamine</h2>
          <p>
            2.1. Oma klientide mugavuseks pakub LEI Partner võimalust ette
            maksta uuendustasu kuni viieks aastaks.
          </p>
          <p>
            2.1.2. Kui klient on ostnud LEI uuendamise teenuse mitmeks aastaks,
            katab LEI Partner ostetud perioodi uuendamise kulud.
          </p>
          <p>
            2.1.3. Kui klient tellib LEI mitmeaastase uuendamisteenuse (näiteks
            5 aastaks) ning soovib viia oma LEI koodi üle teise teenusepakkuja
            juurde, siis üleviimine on võimalik, kuid mitmeaastane pakett
            tühistatakse automaatselt ning makse ei kuulu tagastamisele.
          </p>
          <p>
            2.2. LEI andmeid uuendatakse iga-aastaselt, vaatamata sellele, et
            klient on ostnud uuendamisteenuse mitmeks aastaks (2-5). Seetõttu
            järgmine uuendamise kuupäev GLEIF’i andmebaasis on tavaliselt LEI
            väljastamise/viimase uuendamise kuupäev +365 päeva, kuid mitte
            rohkem kui 425 päeva tulevikus.
          </p>
          <p>2.3. Klient saab valida oma LEI koodi automaatse uuendamise.</p>
          <p>
            2.3.1. Kui klient on valinud oma LEI iga-aastase automaatse
            uuendamise, võetakse temalt tasu 60 päeva enne lepingu lõppemist.
            Makseid võetakse maha samalt kontolt, millelt tehti esimene makse.
          </p>
          <p>
            2.3.2. Klienti teavitatakse eesootavast automaatsest uuendamisest
            meili teel. Kliendil on viis päeva aega, et teha vajadusel muudatusi
            oma LEI koodi andmetes või tühistada oma LEI koodi automaatne
            uuendamine. Peale viiendat päeva alustab LEI Partner uuendamise
            protsessiga. Kui uuendamine on lõppenud, saab klient kinnituse koos
            arvega oma meilile. Kui LEI kood on uuendatud, siis uuendamist
            tagasi võtta ei saa.
          </p>
          <p>
            2.4. Leipartner OÜ’l on täielik õigus uuendada ettevõtte LEI koodi
            ja uuendada ettevõtte andmeid GLEIF’i andmebaasis läbi valitud LOU.
          </p>
          <p>
            2.4.1. Kui ettevõtte on registreeritud, siis võivad LEI Partner ja
            valitud LOU uuendada ettevõtte andmeid Äriregistri andmete alusel.
          </p>
          <p>
            2.4.2. Kui ettevõtte andmeid ei saa registrist kontrollida, siis
            proovivad LEI Partner ja valitud LOU uuendada LEI koodi kasutades
            selleks olemasolevat informatsiooni. See võib tähendada emaettevõtte
            kohta käiva informatsiooni muutmist mitteavalikuks või fondisuhete
            andmete mitte esitamist.
          </p>
          <p>
            2.4.3. Klient nõustub teavitama Leipartner OÜ’d juhul, kui ettevõtte
            andmetes on toimunud muudatusi, mis ei ole nähtavad Äriregistris, ja
            edastama Leipartner OÜ’le ajakohase informatsiooni.
          </p>
          <p>
            2.4.4. LEI Partner võib küsida kliendilt ajakohast informatsiooni
            ja/või dokumente (näiteks uusim konsolideeritud majandusaasta
            aruanne, põhjus, miks emaettevõtte andmeid ei avalikustata,
            volikiri, volitust tõendav dokument või muu informatsioon).
          </p>
          <p>
            2.4.5. Kui klient ei saada ajakohast informatsiooni ja/või
            dokumente, ei saa LEI Partner jätkata LEI koodi uuendamisega. Kui
            LEI koodi ei saa uuendada põhjusel, et klient pole saatnud vajalikku
            informatsiooni, siis ei vastuta LEI Partner ja valitud LOU LEI
            koodiga seotud kahjude eest. Kui klient ei esita vajalikku
            informatsiooni 60 päevaga, on Leipartner OÜ’l õigus leping
            tühistada.
          </p>

          <h2>3. Kiirendatud teenus</h2>
          <p>
            3.1. Kiirendatud teenust pakutakse ainult uue LEI koodi
            taotlejatele. Kiirendatud teenust saavad valida kliendid, kelle
            ettevõtte on registreeritud Äriregistris ega kellel pole või kes ei
            esita teise taseme andmeid või fondisuhete kohta käivat
            informatsiooni. Kui klient vastab Kiirendatud teenuse nõuetele,
            kuvatakse makselehel Kiirendatud teenuse valikut.
          </p>
          <p>
            3.2. Kui Kiirendatud teenuse valikut makselehel pole, siis ei leitud
            sobivust ettevõtte registrikoodi ja Äriregistri andmete vahel või
            oli taotluses esitatud teise taseme andmed. Sel juhul käsitletakse
            LEI taotlust tavataotlusena.
          </p>
          <p>
            3.3. LEI Partner garanteerib Kiirendatud teenuse valinud klientidele
            uue LEI koodi kolme tunniga.
          </p>
          <p>
            3.4. LEI Partner teeb mõistlikke pingutusi, et väljastada LEI
            lubatud aja jooksul.
          </p>

          <h2>4. Hinnad</h2>
          <p>
            4.1. Hinnad LEI taotlemiseks, ületoomiseks või uuendamiseks on
            leitavad siin. Uue LEI hind sisaldab uue LEI registreerimise ja
            iga-aastase uuendamise tasu vastavalt valitud perioodile. LEI
            uuendamise hind sisaldab LEI koodi iga-aastast uuendamist vastavalt
            valitud perioodile. LEI koodi ületoomine on tasuta.
          </p>
          <p>4.2 Välja toodud hinnad sisaldavad GLEIF’i tasu.</p>
          <p>4.3 Hinnad ei sisalda käibemaksu.</p>
          <p>4.4. Taotleja saab lisatasu eest osta lisateenuseid.</p>
          <p>
            4.4.1. Ettevõtte vanema(-te) struktuuri (teise taseme) andmete
            valideerimine ühe vanema kohta maksab 10 € aastas.
          </p>
          <p>4.4.2. Ettevõtte fondisuhete valideerimine maksab 10 € aastas.</p>
          <p>
            4.4.3. Kui makselehel valitakse Kiirendatud teenus, rakendub
            lisatasu 15 €.
          </p>

          <h2>5. Tagasimakse tingimused</h2>
          <p>
            5.1. Tagasimakse saamiseks kirjutage meilile info@leipartner.com.
          </p>
          <p>
            5.2. Tagasimaksed teostatakse 7 päeva jooksul. Tagasimakse saabumine
            erineb eri pankade ja maksevahendajate puhul. Tagasimakse jõuab
            kliendi kontole 30 päeva jooksul.
          </p>
          <p>
            5.3. Leipartner OÜ’l on õigus võtta iga tagasimakse eest 30 €
            teenustasu.
          </p>
          <p>
            5.4. Kliendil on õigus taotleda tagasimakset, kui tema puhul ei
            kehti ükski punktis 6.5 välja toodud tingimus.
          </p>
          <p>5.5. Leipartner OÜ’l on õigus tagasimaksmisest keelduda, kui:</p>
          <p>5.5.1. Taotlus on loetud lõplikuks.</p>
          <p>
            5.5.2. LEI koodi automaatne uuendamine on lõppenud ja LEI kood on
            uuendatud.
          </p>
          <p>
            5.5.3. Klient on ostnud mitmeaastase paketi (näiteks LEI koodi
            viieks aastaks) ja avastab hiljem, et tal pole enam aktiivset LEI
            koodi vaja.
          </p>
          <p>
            5.5.4. Klient viib oma LEI koodi üle teise teenusepakkuja juurde
            enne ettemakstud perioodi lõppu.
          </p>
          <p>
            5.5.5. Klient kaotab uuendamise perioodist päevi, kuna toob üle ja
            uuendab LEI koodi, mille järgmine uuendamise kuupäev on kaugemal kui
            60 päeva ja LEI koodi haldab Leipartner OÜ asemel teine
            teenusepakkuja.
          </p>
          <p>
            5.5.6. Rahvusvaheline filiaal kaotab uuendamise perioodist päevi,
            kuna peakontori LEI staatuseks on seatud LAPSED ja seejärel on
            rahvusvahelise filiaali LEI staatus LAPSED.
          </p>
          <p>
            5.5.7. LEI koodi ei saa väljastada, uuendada või üle tuua, kui
            klient ei esita 60 päeva jooksul nõutud informatsiooni. Nõutav
            informatsioon võib hõlmata allolevat, kuid ei piirdu ainult sellega:
          </p>
          <ul className="list-disc ml-6 mb-5">
            <li>volikiri;</li>
            <li>volitust tõendav dokument;</li>
            <li>dokumendid, mis näitavad ettevõtte volitatud isikuid;</li>
            <li>registridokumendid;</li>
            <li>
              dokumendid, mis näitavad ettevõtte registreerimise kuupäeva;
            </li>
            <li>
              dokumendid, mis näitavad, millal toimusid ettevõtte andmetes
              muudatused;
            </li>
            <li>
              dokumendid, mis tõestavad konsolideerimist või fondisuhteid;
            </li>
            <li>peakontori või katusfondi LEI kood;</li>
            <li>muud ettevõttega seotud dokumendid/informatsioon.</li>
          </ul>
          <p>
            5.5.8. Pärast emaettevõtete (teise taseme) andmete kontrollimist
            selgub, et vähemalt üks emaettevõte ei konsolideeri majandusaasta
            tulemusi oma aastaaruandes.
          </p>
          <p>
            5.5.9. Klient ei võta oma LEI sertifikaadi tarnet paberkandjal vastu
            või kui kliendi esitatud andmed ei ole korrektsed.
          </p>
          <p>
            5.6. Leipartner OÜ jälgib GLEIF RA juhtimisraamistikus kirjeldatud
            tagasimakseperioodi.
          </p>

          <h2>6. Kolmandast isikust teenusepakkujate kasutamine</h2>
          <p>6.1 Kolmandate isikute kaasamine</p>
          <p>
            Et pakkuda kvaliteetseid teenuseid, võib LEI Partner teatavatel
            juhtudel kasutada kolmandate isikute abi. See hõlmab näiteks
            veebimajutust, sidet ja muid funktsioone, mis on LEI Registri
            teenuste osutamisega lahutamatult seotud.
          </p>
          <p>Näiteid kolmandate isikute kaasamise kohta:</p>
          <ul className="list-disc ml-6 mb-5">
            <li>
              veebimajutusteenused, et käitada ja majutada meie veebiplatvormi;
            </li>
            <li>
              küsitlus- ja tagasisidevahendid, et koguda klientidelt tagasisidet
              ning teha turu-uuringuid;
            </li>
            <li>
              maksete töötlemise teenused, et hõlbustada turvalisi
              maksetehinguid;
            </li>
            <li>
              sideteenused, et hallata kliendisuhtluskanaleid, nagu e-post ja
              sõnumite saatmine;
            </li>
            <li>
              koostöö investeerimisteenuste osutajatega, et tagada kasutajate
              juurdepääs investeerimisteenuste platvormidele.
            </li>
          </ul>
          <p>6.2 Kolmandast isikust teenusepakkujate juurdepääs andmetele</p>
          <p>
            Et kokkulepitud teenuseid tõhusalt osutada, võivad kolmandast
            isikust teenusepakkujad vajada juurdepääsu teatavatele andmetele,
            mis klient on meile edastanud. Nende hulgas võivad olla ettevõtte
            andmed, kasutusandmed ja muu teave, mida on nende teenuste
            osutamiseks vaja. Kinnitame, et kolmandad isikud pääsevad juurde
            ainult nendele andmetele, mida nad oma teenuste osutamiseks vajavad,
            ning see on meie privaatsuspoliitikas ja kohaldatavates seadustes
            rangelt reguleeritud.
          </p>
          <p>6.3 Otsesuhtlus klientidega</p>
          <p>
            Võib esineda olukordi, kus kolmandast isikust teenusepakkujail on
            vaja kliendiga otse ühendust võtta, et meie teenuseid tõhusalt
            osutada. See otsesuhtlus võib toimuda telefoni, e-posti või muude
            sidevahendite abil. Näiteks võivad ühendust võtta
            investeerimisteenuste osutajad, et pakkuda oma
            investeerimisplatvormiga seotud teenuseid.
          </p>
          <p>6.4 Meie võetud privaatsus- ja turvalisuskohustus</p>
          <p>
            Kohustume järgima kõrgeimaid privaatsus- ja turvastandardeid. Kõiki
            kolmandast isikust teenusepakkujaid hinnatakse rangelt ning neid
            seovad konfidentsiaalsuslepingud ja andmekaitsepõhimõtted, mis on
            kooskõlas meie ettevõtte standardite ja juriidiliste kohustustega.
          </p>
          <p>6.5 Kliendi nõusolek</p>
          <p>
            LEI Registri teenuseid kasutades tunnistab ja nõustub klient, et
            need kolmandast isikust teenusepakkujad on kaasatud eespool
            kirjeldatud viisil. Klient nõustub, et kolmandate isikute juurdepääs
            tema andmetele ja otsesuhtlus temaga on vajalik meie teenuste
            osutamiseks.
          </p>

          <h2>7. Kohalduv seadus</h2>
          <p>
            7.1 Käesolevat lepingut ja mistahes vaidlusi või nõudeid (sealhulgas
            lepinguväliseid vaidlusi ja nõudeid), mis tulenevad sellest
            lepingust või on selle lepinguga seotud, lahendatakse järgides Eesti
            seadusandlust.
          </p>
          <p>Lõppsätted</p>
          <p>
            Klient vastutab täielikult kõigi tema poolt esindatava ettevõtte LEI
            koodiga seonduvate tegevuste eest. LEI Partner ei ole vastutav ühegi
            võimaliku LEI koodiga seotud kahju eest. LEI Partner tegutseb LEI
            registreerimisagendina oma kliendi nimel ning teeb koostööd GLEIF’i
            poolt akredeeritud LOU’dega LEI koodi taotlemiseks, uuendamiseks,
            ületoomiseks või andmete muutmiseks. LEI Partner jätab endale õiguse
            muuta kasutustingimusi igal ajal.
          </p>
        </div>
      </div>
    </>
  ) : (
    <div className="min-h-screen"></div>
  );
}
