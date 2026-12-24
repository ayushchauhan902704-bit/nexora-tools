import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/freelancer-invoice-kaise-banaye`;
export const metadata:Metadata={title:"Freelancer Invoice Kaise Banaye Online Free | NEXORA",description:"Freelancer invoice kaise banaye? Client ko bhejne ke liye professional invoice free banaye, PDF download kare.",keywords:["freelancer invoice kaise banaye","freelance bill kaise banaye"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Freelancer Invoice Kaise Banaye",description:"Client ke liye free invoice banaye.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"hi_IN"}};
export default function Page(){return <InvoiceClient/>;}
