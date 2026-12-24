import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/dukaan-ka-bill-kaise-banaye`;
export const metadata:Metadata={title:"Dukaan Ka Bill Kaise Banaye Online Free | NEXORA",description:"Dukaan ka bill kaise banaye? Chhoti dukaan aur shop ke liye professional bill online free banaye, PDF download kare.",keywords:["dukaan ka bill kaise banaye","shop bill maker","dukan bill format"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Dukaan Ka Bill Kaise Banaye",description:"Shop ke liye free bill banaye.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"hi_IN"}};
export default function Page(){return <InvoiceClient/>;}
