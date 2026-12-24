import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const SITE_URL="https://thenexoratools.com";const PAGE_URL=`${SITE_URL}/freelancer-invoice-generator`;
export const metadata:Metadata={title:"Freelancer Invoice Generator Free | Bill Clients Online | NEXORA",description:"Freelancer invoice generator free. Bill clients professionally, add services, tax, discount and download PDF.",keywords:["freelancer invoice generator","freelance invoice maker"],alternates:{canonical:PAGE_URL},robots:{index:true,follow:true},openGraph:{title:"Freelancer Invoice Generator Free",description:"Bill clients professionally free.",url:PAGE_URL,type:"website",siteName:"NEXORA",locale:"en_US"}};
export default function Page(){return <InvoiceClient/>;}
