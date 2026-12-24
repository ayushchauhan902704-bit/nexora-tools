import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/dukaan-ka-bill-kaise-banaye";
export const metadata:Metadata={title:"Dukaan Ka Bill Kaise Banaye Online Free | NEXORA",description:"Dukaan ka bill kaise banaye? Shop ke liye professional bill online free banaye.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Dukaan Ka Bill Kaise Banaye" subHeading="Apni dukaan ke liye professional bill free banaye"/>;}
