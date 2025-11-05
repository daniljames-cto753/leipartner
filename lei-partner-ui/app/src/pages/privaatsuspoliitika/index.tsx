"use client";

import { useLanguages } from "@/hooks/use-languages";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function PolicyPageEt() {
  const { selectedLanguage } = useLanguages();
  const { push, locale } = useRouter();

  useEffect(() => {
    if (selectedLanguage === "EN") {
      push("/privacy-policy", "/privacy-policy", { locale: locale });
    }
  }, [selectedLanguage]);

  return selectedLanguage === "ET" ? (
    <>
      <Head>
        <title>Privacy Policy</title>
        <meta
          property="og:url"
          content={`https://leipartner.com/${locale}/privaatsuspoliitika`}
        />
      </Head>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">
          Privaatsuspoliitika – LEI Partner (Leipartner OÜ)
        </h1>
        <p className="mb-4 italic">Viimati uuendatud: 14.03.25</p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">1. Sissejuhatus</h2>
          <p className="mb-4">
            Leipartner OÜ (&quot;LEI Partner&quot;, &quot;meie&quot;, &quot;me&quot;, &quot;meie oma&quot;) on
            pühendunud teie privaatsuse kaitsmisele. See privaatsuspoliitika
            selgitab, kuidas me kogume, kasutame ja kaitseme teie isikuandmeid,
            kui kasutate meie teenuseid.
          </p>
          <p className="mb-4">
            Töötleme isikuandmeid vastavalt Euroopa Liidu üldisele
            andmekaitsemäärustikule (GDPR) (EL 2016/679) ja Eesti
            andmekaitseseadustele.
          </p>
          <p className="mb-4">
            <strong>Ettevõtte andmed:</strong>
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Ettevõtte nimi:</strong> Leipartner OÜ
            </li>
            <li>
              <strong>Registrikood:</strong> 16852053
            </li>
            <li>
              <strong>Aadress:</strong> Männi tee 13a, Kastre parish, Haaslava
              village, Tartumaa, 62107, Estonia
            </li>
            <li>
              <strong>E-post:</strong> info@leipartner.com
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            2. Milliseid isikuandmeid me kogume
          </h2>
          <p className="mb-4">
            Kogume LEI registreerimise ja uuendamise jaoks vajalikke avalikke
            ettevõtte andmeid, sealhulgas:
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border px-4 py-2">Kategooria</th>
                <th className="border px-4 py-2">Kogutavad andmed</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">Ettevõtte andmed</td>
                <td className="border px-4 py-2">
                  Ettevõtte nimi, registrikood, LEI-kood, aadress (vajadusel)
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Omaniku andmed</td>
                <td className="border px-4 py-2">
                  Eesnimi, perekonnanimi (LEI registreerimise eesmärgil)
                </td>
              </tr>
            </tbody>
          </table>
          <p className="mb-4">
            Me ei salvesta paroole, tundlikke isikuandmeid ega konfidentsiaalset
            teavet. Kõik kogutavad andmed on avalikult kättesaadavad ametlikes
            ettevõtteregistrites ja GLEIF veebilehel.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            3. Miks me kogume teie andmeid
          </h2>
          <p className="mb-4">
            Kasutame isikuandmeid ainult järgmistel eesmärkidel:
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border px-4 py-2">Eesmärk</th>
                <th className="border px-4 py-2">Õiguslik alus</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">
                  LEI registreerimine, uuendamine ja ületoomine
                </td>
                <td className="border px-4 py-2">Lepingu täitmine</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Makse töötlemine</td>
                <td className="border px-4 py-2">Seaduslik kohustus</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Klienditugi ja suhtlus</td>
                <td className="border px-4 py-2">Seaduslik huvi</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">
                  Finantsregulatsioonide (nt rahapesu tõkestamise seadused)
                  järgimine
                </td>
                <td className="border px-4 py-2">Seaduslik kohustus</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            4. Kuidas me jagame teie andmeid
          </h2>
          <p className="mb-4">
            Jagame ainult vajalikke andmeid usaldusväärsete kolmandate
            osapooltega, et teenuseid osutada:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>LOU Ubisecure Oy (RapidLEI)</strong> – LEI registreerimise
              töötlemiseks.
            </li>
            <li>
              <strong>Montonio (makseteenuse pakkuja)</strong> – Jagame ainult
              tehingu summat ja valuutat, mitte kliendi konfidentsiaalseid
              andmeid.
            </li>
            <li>
              <strong>Riiklikud asutused</strong> (nõudmisel, seadusega
              ettenähtud juhtudel).
            </li>
          </ul>
          <p className="mb-4">
            GLEIF regulatsioonide järgimiseks jagame LEI kontaktandmeid:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>RapidLEI (Ubisecure Oy)</strong>, meie akrediteeritud LEI
              väljaandja, et hallata LEI andmeid.
            </li>
            <li>
              <strong>GLEIF</strong>, (Global Legal Entity Identifier
              Foundation), mis haldab ülemaailmset LEI süsteemi (GLEIS).
            </li>
          </ul>
          <p className="mb-4">
            See sisaldab LEI lepinguhalduri, LEI taotleja ja volitatud esindaja
            andmeid, mida töödeldakse seadusliku huvi alusel (GDPR artikkel
            6(1)(f)) LEI registreerimise, uuendamise ja äriprotsesside
            jätkusuutlikkuse tagamiseks. Me ei kasuta neid andmeid turunduseks.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            5. Andmete säilitamine ja turvalisus
          </h2>
          <p className="mb-4">
            Salvestame ainult avalikke ettevõtte andmeid, mis on juba avalikult
            kättesaadavad. Siiski rakendame turvameetmeid:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Tundlikke andmeid ei salvestata</strong> – No passwords or
              confidential user data.
            </li>
            <li>
              <strong>Piiratud juurdepääs</strong> – Ainult volitatud töötajad
              saavad kliendiandmeid vaadata.
            </li>
            <li>
              <strong>Turvaline maksete töötlemine</strong> – Me ei salvesta
              makseandmeid oma serverites.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            6. Andmete säilitamine ja kustutamine
          </h2>
          <p className="mb-4">
            Säilitame teie andmeid ainult nii kaua, kui see on seaduslikult ja
            tegevuslikult vajalik.
          </p>
          <table className="w-full mb-4">
            <thead>
              <tr>
                <th className="border px-4 py-2">Andmetüüp</th>
                <th className="border px-4 py-2">Säilitamise periood</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">LEI registreerimise andmed</td>
                <td className="border px-4 py-2">
                  7 aastat (seaduslik kohustus)
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Makseandmed</td>
                <td className="border px-4 py-2">
                  7 aastat (raamatupidamisseadus)
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">Klienditoe e-kirjad</td>
                <td className="border px-4 py-2">1 aasta</td>
              </tr>
            </tbody>
          </table>
          <p className="mb-4">
            <strong>Andmete kustutamine:</strong> Kui klient soovib oma andmete
            kustutamist, saame need meie andmebaasist eemaldada. Siiski on
            ettevõtte ja omandiõiguse andmed avalikud ning need võivad olla
            endiselt saadaval ametlikes registrites. Kustutamistaotluste korral
            kirjutage meile: info@leipartner.com.
          </p>
          <p className="mb-4">
            To request data deletion, contact us at{" "}
            <strong>info@leipartner.com</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            7. GDPR õigused – Teie valikud
          </h2>
          <p className="mb-4">
            Kuna pakume teenuseid EL-is, on teil järgmised andmekaitseõigused:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Õigus juurdepääsule</strong> – Võite taotleda oma andmete
              koopiat.
            </li>
            <li>
              <strong>Õigus parandamisele</strong> – Võite paluda oma andmete
              parandamist.
            </li>
            <li>
              <strong>Õigus kustutamisele</strong> – Võite paluda oma andmete
              kustutamist (kui see on seaduslikult võimalik).
            </li>
            <li>
              <strong>Õigus töötluse piiramisele</strong> – Võite piirata oma
              andmete kasutamist.
            </li>
          </ul>
          <p className="mb-4">
            Nende õiguste kasutamiseks kirjutage meile:
            <strong>info@leipartner.com</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            8. Küpsised ja jälgimistehnoloogiad
          </h2>
          <p className="mb-4">
            Kasutame minimaalselt küpsiseid veebisaidi funktsionaalsuse ja
            analüütika jaoks.
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>Olulised küpsised</strong> – Vajalikud veebilehe
              korrektseks toimimiseks.
            </li>
            <li>
              <strong>Analüütikaküpsised</strong> – Kasutatakse teenuse
              parendamiseks (Google Analytics).
            </li>
          </ul>
          <p className="mb-4">
            Saate küpsised igal ajal brauseri seadetes keelata.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">9. Kontakt</h2>
          <p className="mb-4">
            Kui teil on privaatsuspoliitika kohta küsimusi, võtke meiega
            ühendust:
          </p>
          <ul className="list-disc pl-8 mb-4">
            <li>
              <strong>E-post:</strong> info@leipartner.com
            </li>
            <li>
              <strong>Aadress:</strong> Männi tee 13a, Kastre vald, Haaslava
              küla, Tartumaa, 62107, Eesti
            </li>
          </ul>
        </section>
      </div>
    </>
  ) : (
    <div className="min-h-screen"></div>
  );
}
