import type { Contact } from "./types";

// Numbers come from each agency's own site or official document, read on 2026-12-22.
const psa: Contact = {
  who: "PSA",
  phone: "(02) 8461-0500",
  tel: "+63284610500",
  note: "Trunkline. Hanapin ang civil registration.",
};
const prc: Contact = { who: "PRC", phone: "(02) 5310-0026", tel: "+63253100026", note: "General inquiries." };

/** Who issues each paper. Papers missing here come from a barangay or city hall. */
export const contacts: Record<string, Contact> = {
  "birth-certificate": psa,
  "marriage-certificate": psa,
  cenomar: psa,
  "death-certificate": psa,
  "national-id": { who: "PhilSys", phone: "1388", tel: "1388", note: "May bayad ang tawag." },
  passport: {
    who: "DFA",
    phone: "(02) 8651-9400",
    tel: "+63286519400",
    note: "Kung problema sa online appointment, tumawag sa [(02) 8234-3488](tel:+63282343488).",
  },
  "drivers-license": { who: "LTO", phone: "(02) 8922-9061", tel: "+63289229061", note: "Trunkline ng central office." },
  "postal-id": {
    who: "PHLPost",
    phone: "(02) 8288-7678",
    tel: "+63282887678",
    note: "Para sa Postal ID, puwede rin sa [0953-993-9247](tel:+639539939247). Monday–Friday, 8 AM–5 PM.",
  },
  "voters-certification": {
    who: "COMELEC",
    url: "https://www.comelec.gov.ph/?r=ContactInformation",
    note: "Iba-iba ang number kada COMELEC office.",
  },
  "nbi-clearance": {
    who: "NBI Clearance Center",
    phone: "(02) 8524-1277",
    tel: "+63285241277",
    note: "Monday–Friday, 7 AM–5 PM.",
  },
  "police-clearance": {
    who: "National Police Clearance",
    phone: "(02) 8723-0401",
    tel: "+63287230401",
    note: "Local 7663. Monday–Friday, 8 AM–5 PM.",
  },
  tin: { who: "BIR", phone: "(02) 8538-3200", tel: "+63285383200" },
  sss: { who: "SSS", phone: "1455", tel: "1455" },
  philhealth: { who: "PhilHealth", phone: "(02) 8662-2588", tel: "+63286622588", note: "Bukas 24/7." },
  "pag-ibig": { who: "Pag-IBIG", phone: "(02) 8724-4244", tel: "+63287244244", note: "Bukas 24/7." },
  "civil-service-exam": {
    who: "CSC",
    url: "https://csc.gov.ph/contact-us",
    note: "Iba-iba ang number kada region. Piliin ang CSC office mo.",
  },
  "prc-board-exam": prc,
  "prc-id": prc,
  "napolcom-exam": {
    who: "NAPOLCOM",
    phone: "(02) 8899-9074",
    tel: "+63288999074",
    note: "Para ito sa problema sa online registration.",
  },
  "tesda-nc": { who: "TESDA", phone: "8887-7777", tel: "+63288877777" },
  "bar-exam": {
    who: "Office of the Bar Confidant",
    phone: "(02) 8552-9690",
    tel: "+63285529690",
    note: "Helpdesk para sa 2027 Bar.",
  },
  "dti-business-name": {
    who: "DTI BNRS Help Desk",
    phone: "0917-863-0669",
    tel: "+639178630669",
    note: "Puwede rin sa DTI hotline na [1-384](tel:1384).",
  },
};
