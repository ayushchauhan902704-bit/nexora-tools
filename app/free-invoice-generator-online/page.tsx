import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/free-invoice-generator-online";
export const metadata:Metadata={title:"Free Invoice Generator Online | NEXORA",description:"Free invoice generator online. Create professional invoices and download PDF, no signup.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Free Invoice Generator Online" subHeading="Create professional invoices in seconds, no signup"/>;}
