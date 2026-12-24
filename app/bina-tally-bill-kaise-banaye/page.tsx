import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/bina-tally-bill-kaise-banaye`;
export const metadata:Metadata={title:"Bina Tally Bill Kaise Banaye Online Free | NEXORA",description:"Bina Tally bill kaise banaye? Bina software professional GST invoice online free banaye, PDF download kare.",keywords:["bina tally bill kaise banaye","bina software invoice banaye"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Bina Tally Bill Kaise Banaye",description:"Bina software free bill banaye.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"hi_IN"}};
export default function Page(){return <InvoiceClient/>;}
