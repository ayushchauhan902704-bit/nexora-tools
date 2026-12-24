import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/invoice-maker-online-free`;
export const metadata:Metadata={title:"Invoice Maker Online Free | Make Invoice in Seconds | NEXORA",description:"Invoice maker online free. Make professional bill for clients, add items, tax, discount and download PDF instantly.",keywords:["invoice maker","invoice maker online free","bill maker online"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Invoice Maker Online Free",description:"Make invoice in seconds free.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"en_US"}};
export default function Page(){return <InvoiceClient/>;}
