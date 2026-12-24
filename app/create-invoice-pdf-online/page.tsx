import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/create-invoice-pdf-online`;
export const metadata:Metadata={title:"Create Invoice PDF Online Free | Download Invoice | NEXORA",description:"Create invoice PDF online free. Fill details, preview professional invoice and download PDF, no account required.",keywords:["create invoice pdf","invoice pdf generator","download invoice pdf"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Create Invoice PDF Online Free",description:"Create and download invoice PDF free.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"en_US"}};
export default function Page(){return <InvoiceClient/>;}
