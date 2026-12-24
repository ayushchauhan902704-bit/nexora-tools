import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/gst-bill-kaise-banaye-online`;
export const metadata:Metadata={title:"GST Bill Kaise Banaye Online Free | GST Invoice Maker | NEXORA",description:"GST bill kaise banaye online? GST number ke saath professional invoice free banaye, PDF download kare, bina Tally.",keywords:["gst bill kaise banaye","gst invoice maker online","gst bill format"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"GST Bill Kaise Banaye Online Free",description:"GST invoice free banaye, PDF download kare.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"hi_IN"}};
export default function Page(){return <InvoiceClient/>;}
