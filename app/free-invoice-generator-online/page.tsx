import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/free-invoice-generator-online`;
export const metadata:Metadata={title:"Free Invoice Generator Online | Create Invoice PDF | NEXORA",description:"Free invoice generator online. Create professional invoices in seconds, add tax and discount, download PDF, no signup.",keywords:["free invoice generator","invoice generator online","create invoice free"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Free Invoice Generator Online",description:"Create professional invoice free, no signup.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"en_US"}};
export default function Page(){return <InvoiceClient/>;}
