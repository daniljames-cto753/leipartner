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

export default function InternalTransferAgreement({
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
      fontSize: 8,
      fontFamily: "CustomFont",
      lineHeight: 1.5,
    },
    title: {
      fontSize: 14,
      fontWeight: "bold",
      // marginBottom: 10,
    },
    subtitle: {
      marginBottom: 10,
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
      marginBottom: 0,
    },
    formLine: {
      display: "flex",
      flexDirection: "row",
      // justifyContent: "flex-start",
      gap: 10,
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
      marginTop: 30,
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
        title="Internal Transfer Agreements"
      >
        <Page style={styles.page} wrap={false}>
          {/* Title */}
          <Text style={styles.title}>
            Letter of Authorisation for Transfer of LEI via an Authorised Third
            Party
          </Text>

          {/* Introduction */}
          <Text style={[styles.subtitle, styles.boldText]}>
            LEGAL ENTITY DETAILS
          </Text>
          <Text style={styles.italicText}>
            Detail the Legal Entity to whom the LEI is issued.
          </Text>

          <View style={styles.formLine}>
            <Text style={styles.labelText}>Legal Name:</Text>
            <View style={styles.inputLine}>
              <Text>{data?.name}</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>
          <View style={styles.formLine}>
            <Text style={styles.labelText}>Address:</Text>
            <View style={styles.inputLine}>
              <Text>{data?.addressLine1}</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>
          <View style={styles.formLine}>
            <Text style={styles.labelText}>LEI Number:</Text>
            <View style={styles.inputLine}>
              <Text>{data?.leiNumber}</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>

          <Text style={styles.text}>
            I, the undersigned representative of the stated Legal Entity,
            certify that I have full authorisation to provide power of authority
            to the stated Third Party for the following powers and
            responsibilities on our behalf:
          </Text>

          <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
            <Text style={{ marginHorizontal: 8 }}>•</Text>
            <Text>
              To apply for, manage and/or transfer its Legal Entity Identifiers
              (LEI)
            </Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
            <Text style={{ marginHorizontal: 8 }}>•</Text>
            <Text>
              To enter into the Ubisecure RapidLEI Terms of Service contract
              published at
            </Text>
          </View>
          <Text
            style={[styles.linkText, { marginBottom: 8, marginHorizontal: 20 }]}
          >
            https://rapidlei.com/documents/global-lei-system-terms/
          </Text>

          <Text style={[styles.subtitle, styles.boldText]}>
            AUTHORISED THIRD PARTY ENTITY
          </Text>
          <Text style={styles.italicText}>
            Detail the Third Party to whom the Legal Entity is providing power
            of authority to manage/transfer its LEI:
          </Text>

          <View style={styles.formLine}>
            <Text style={styles.labelText}>Legal Name:</Text>
            <View style={styles.inputLine}>
              {/* {data?.name} */}
              <Text>Leipartner OÜ</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>
          <View style={styles.formLine}>
            <Text style={styles.labelText}>Address:</Text>
            <View style={styles.inputLine}>
              {/* {data?.addressLine1} */}
              <Text>Männi tee 13a, Haaslava, Kastre vald</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>
          <View style={styles.formLine}>
            <Text style={styles.labelText}>LEI Number:</Text>
            <View style={styles.inputLine}>
              {/* {data?.leiNumber} */}
              <Text>98450073703F59B5E047</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>
          <View style={styles.formLine}>
            <Text style={styles.labelText}>URL:</Text>
            <View style={styles.inputLine}>
              <Text>{}</Text>
            </View>
            <View style={{ flex: 2 }}></View>
          </View>

          <Text style={[styles.subtitle, styles.boldText]}>
            TRANSFER OF LEI REQUEST
          </Text>

          <Text style={styles.text}>
            We confirm that we wish to transfer our LEI from our current LEI
            provider to Ubisecure RapidLEI with assistance of the Third Party,
            which is a Registration Agent (RA) of Ubisecure RapidLEI. After the
            transfer, we agree to renew our LEI number with Ubisecure RapidLEI.
            We consent to the contact details of our Legal Entity stated below
            being shared with Ubisecure RapidLEI and the contact held for the
            LEI by the current LEI provider to meet the obligations of the
            transfer process.
          </Text>

          {/* Transfer Details */}
          <View style={styles.formSection}>
            <Text style={styles.boldText}>TRANSFER DETAILS:</Text>
            <View
              style={{
                flexDirection: "row",
              }}
            >
              <Text style={[styles.text, { flex: 1 }]}>Transferred from: </Text>
              <View style={{ flex: 3 }}>
                <View style={{ flexDirection: "row" }}>
                  <Text>RA: </Text>
                  <Text style={styles.boldText}>
                    {data.leiIssuer.marketingName}
                  </Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <Text>LOU: </Text>
                  <Text style={styles.boldText}>Ubisecure Oy (RapidLEI)</Text>
                </View>
              </View>
            </View>
            <View style={{ flexDirection: "row" }}>
              <Text style={[styles.text, { flex: 1 }]}>Transferred to: </Text>
              <View style={{ flex: 3 }}>
                <View style={{ flexDirection: "row" }}>
                  <Text>RA: </Text>
                  <Text style={styles.boldText}>Ubisecure RapidLEI</Text>
                </View>
                <View style={{ flexDirection: "row" }}>
                  <Text>LOU: </Text>
                  <Text style={styles.boldText}>
                    RapidLEI, owned by Ubisecure Inc, LEI: 529900T8BM49AURSDO55,
                    www.rapidlei.com
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{ display: "flex", flex: 1, flexDirection: "row", gap: 30 }}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.subtitle}>
                AUTHORISED REPRESENTATIVE OF LEGAL ENTITY
              </Text>
              <Text style={styles.italicText}>
                The individual at the Legal Entity with signing authority.
              </Text>
              <View style={{ flexDirection: "column", gap: 10 }}>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Full Name:</Text>
                  <View style={styles.inputLine}>
                    <Text style={{ marginBottom: "15px" }}>
                      {data.firstName} {data.lastName}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}></View>
                </View>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Position:</Text>
                  <View style={styles.inputLine}></View>
                  <View style={{ flex: 1 }}></View>
                </View>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Email:</Text>
                  <View style={styles.inputLine}>
                    <Text style={{ marginBottom: "15px" }}>{data.email}</Text>
                  </View>
                  <View style={{ flex: 1 }}></View>
                </View>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Phone:</Text>
                  <View style={styles.inputLine}>
                    <Text style={{ marginBottom: "15px" }}>{data.phone}</Text>
                  </View>
                  <View style={{ flex: 1 }}></View>
                </View>
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.subtitle}>
                AUTHORISED REPRESENTATIVE OF LEGAL ENTITY
              </Text>
              <Text style={styles.italicText}>
                The individual at the Legal Entity with signing authority.
              </Text>
              <View style={{ flexDirection: "column", gap: 10 }}>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Full Name:</Text>
                  <View style={styles.inputLine}></View>
                  <View style={{ flex: 1 }}></View>
                </View>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Position:</Text>
                  <View style={styles.inputLine}></View>
                  <View style={{ flex: 1 }}></View>
                </View>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Email:</Text>
                  <View style={styles.inputLine}></View>
                  <View style={{ flex: 1 }}></View>
                </View>
                <View style={{ flexDirection: "row", display: "flex" }}>
                  <Text style={{ flex: 1 }}>Phone:</Text>
                  <View style={styles.inputLine}></View>
                  <View style={{ flex: 1 }}></View>
                </View>
              </View>
            </View>
          </View>
          <View
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "row",
              marginTop: 30,
            }}
          >
            <View style={{ flexDirection: "column", gap: 10, flex: 1 }}>
              <View style={{ flexDirection: "row", display: "flex" }}>
                <Text style={{ flex: 1 }}>Signature:</Text>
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
                <View style={{ flex: 1 }}></View>
              </View>
              <View style={{ flexDirection: "row", display: "flex" }}>
                <Text style={{ flex: 1 }}>Date:</Text>
                <View style={styles.inputLine}>
                  <Text>{date}</Text>
                </View>
                <View style={{ flex: 1 }}></View>
              </View>
            </View>
            <View style={{ flex: 1 }}></View>
          </View>
        </Page>
      </Document>
    ),
    [file?.size, signature]
  );
}
