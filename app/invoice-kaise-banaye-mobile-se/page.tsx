import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/invoice-kaise-banaye-mobile-se`;
export const metadata:Metadata={title:"Invoice Kaise Banaye Mobile Se Free | NEXORA",description:"Invoice kaise banaye mobile se? Bina app professional bill banaye aur PDF download kare online free.",keywords:["invoice kaise banaye","mobile se invoice kaise banaye","bill kaise banaye mobile se"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Invoice Kaise Banaye Mobile Se",description:"Mobile se free invoice banaye.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"hi_IN"}};
export default function Page(){return <InvoiceClient/>;}
