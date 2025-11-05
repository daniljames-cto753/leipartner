import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
  Font,
  Image,
} from "@react-pdf/renderer";
import { useEffect, useMemo, useState } from "react";

export default function TransferAgreement({
  signature,
  data,
  setAgreement,
}: {
  signature: string;
  data: any;
  setAgreement?: (file: File) => void;
}) {
  Font.register({
    family: "CustomFont",
    fonts: [
      {
        src: "/fonts/Helvetica.otf",
        fontWeight: 400,
      },
      {
        src: "/fonts/Helvetica-Bold.ttf",
        fontWeight: 700,
      },
      {
        src: "/fonts/Helvetica-Italic.otf",
        fontStyle: "italic",
      },
    ],
  });

  const styles = StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 11,
      fontFamily: "CustomFont",
      lineHeight: 1.5,
    },
    title: {
      fontSize: 14,
      fontWeight: "bold",
      // marginBottom: 10,
    },
    subtitle: {
      marginBottom: 12,
    },
    boldText: {
      fontWeight: 600,
      marginBottom: 6,
    },
    text: {
      marginBottom: 10,
    },
    italicText: {
      fontStyle: "italic",
      marginBottom: 10,
    },
    linkText: {
      color: "blue",
      textDecoration: "underline",
    },
    formSection: {
      marginBottom: 10,
    },
    formLine: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    labelText: {
      fontWeight: "bold",
      flex: 1,
    },
    inputLine: {
      borderBottom: "1px solid black",
      flex: 2,
    },
    signatureSection: {
      marginTop: 10,
    },
    footerLink: {
      marginTop: 40,
      fontSize: 10,
      color: "blue",
      textDecoration: "underline",
    },
  });

  const [file, setFile] = useState<File | null>(null);
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = (today.getMonth() + 1).toString(); // Months start at 0!
    let dd = today.getDate().toString();

    if (parseInt(dd) < 10) dd = "0" + dd;
    if (parseInt(mm) < 10) mm = "0" + mm;

    setDate(dd + "/" + mm + "/" + yyyy);
  }, []);

  return useMemo(
    () => (
      <Document
        onRender={({ blob }) => {
          const newFile = new File([blob as Blob], "Transfer_Agreement.pdf", {
            type: blob?.type,
          });
          setFile(newFile);
          setAgreement && setAgreement(newFile);
        }}
        title="Transfer Agreements"
      >
        <Page style={styles.page} wrap={false}>
          {/* Title */}
          <Text style={styles.title}>Letter of Authorisation</Text>

          {/* Introduction */}
          <Text style={styles.text}>To whom it may concern:</Text>
          <Text style={styles.text}>
            We authorise the following Legal Entity and/or persons acting on
            behalf of said Legal Entity to apply for and/or manage Legal Entity
            Identifiers (LEI) on our behalf. In addition, they are authorised to
            sign the RapidLEI Terms of Service contract published{" "}
            <Link
              src="https://rapidlei.com/documents/global-lei-system-terms/"
              style={styles.linkText}
            >
              here
            </Link>
            , and they can perform all duties required to manage the LEI on our
            behalf.
          </Text>
          <Text style={styles.text}>
            We confirm that we wish to maintain our LEI with RapidLEI, a GLEIF
            accredited LEI issuer (LOU) with assistance of the Authorised Entity
            detailed below, which is a Registration Agent and Partner of
            RapidLEI.
          </Text>
          <Text style={styles.text}>
            After the transfer, we agree to renew our LEI number with RapidLEI.
          </Text>
          <Text style={styles.text}>
            We understand that to complete the LEI renewal process our LEI will
            be transferred from the current LEI provider to RapidLEI. We also
            agree that the contact details of the Legal Entity representative
            will be forwarded to the current LEI provider for transfer approval.
          </Text>

          {/* Transfer Details */}
          <View style={styles.formSection}>
            <Text style={styles.boldText}>TRANSFER DETAILS:</Text>
            <Text style={styles.text}>
              Transferred from:{" "}
              <Link src={data.leiIssuer.website} style={styles.linkText}>
                {data.leiIssuer.marketingName}
              </Link>
            </Text>
            <View
              style={{ flexDirection: "row", justifyContent: "flex-start" }}
            >
              <Text>Transferred to: </Text>
              <Text style={styles.boldText}>
                RapidLEI, owned by Ubisecure Inc, LEI: 529900T8BM49AURSDO55,
                www.rapidlei.com
              </Text>
            </View>
          </View>

          {/* Authorised Entity Section */}
          <View style={styles.formSection}>
            <Text style={styles.boldText}>AUTHORISED ENTITY:</Text>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>RA Name:</Text>
              <View style={styles.inputLine}>
                {/* {data.name} */}
                <Text>Leipartner OÜ</Text>
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>RA Address:</Text>
              <View style={styles.inputLine}>
                {/* {data.addressLine1} */}
                <Text>Männi tee 13a, Haaslava, Kastre vald</Text>
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>LEI Number:</Text>
              <View style={styles.inputLine}>
                {/* {data.leiIssuer.lei} */}
                <Text>98450073703F59B5E047</Text>
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>URL:</Text>
              <View style={styles.inputLine} />
            </View>
          </View>

          {/* Power of Authorisation Section */}
          <View style={styles.formSection}>
            <Text style={styles.boldText}>POWER OF AUTHORISATION DETAILS:</Text>
            <Text style={styles.italicText}>
              We certify that we are authorised to grant to the following Legal
              Entity, permission as described above.
            </Text>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>Legal Entity Name:</Text>
              <View style={styles.inputLine}>
                <Text>{data.name}</Text>
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>Legal Entity Address:</Text>
              <View style={styles.inputLine}>
                <Text>{data.addressLine1}</Text>
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>LEI Number:</Text>
              <View style={styles.inputLine}>
                <Text>{data.leiIssuer.lei}</Text>
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>
                First Name(s), Last Name(s) (print):
              </Text>
              <View style={styles.inputLine}>
                <Text>
                  {data.firstName} {data.lastName}
                </Text>
              </View>
            </View>
          </View>

          {/* Signature Section */}
          <View style={styles.signatureSection}>
            <View style={{ ...styles.formLine, position: "relative" }}>
              <Text style={styles.labelText}>Signature(s), Position:</Text>
              <View style={[styles.inputLine, { position: "relative" }]}>
                {signature && (
                  <Image
                    src={signature}
                    style={{
                      position: "absolute",
                      bottom: 0,
                      width: 100,
                      height: 40,
                    }}
                  />
                )}
              </View>
            </View>
            <View style={styles.formLine}>
              <Text style={styles.labelText}>Date:</Text>
              <View style={styles.inputLine}>
                <Text>{date}</Text>
              </View>
            </View>
          </View>
        </Page>
      </Document>
    ),
    [file?.size, signature]
  );
}
