import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/small-business-invoice-generator`;
export const metadata:Metadata={title:"Small Business Invoice Generator Free Online | NEXORA",description:"Small business invoice generator free. Create professional invoices for your shop or business, download PDF, no signup.",keywords:["small business invoice generator","business invoice maker"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Small Business Invoice Generator",description:"Professional business invoice free.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"en_US"}};
export default function Page(){return <InvoiceClient/>;}
