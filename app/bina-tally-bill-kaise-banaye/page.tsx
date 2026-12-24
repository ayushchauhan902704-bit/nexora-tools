import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/bina-tally-bill-kaise-banaye";
export const metadata:Metadata={title:"Bina Tally Bill Kaise Banaye Online Free | NEXORA",description:"Bina Tally bill kaise banaye? Bina software GST invoice online free banaye.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Bina Tally Bill Kaise Banaye" subHeading="Bina software professional GST bill free banaye"/>;}
