import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/create-invoice-pdf-online";
export const metadata:Metadata={title:"Create Invoice PDF Online Free | NEXORA",description:"Create invoice PDF online free and download instantly, no account required.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Create Invoice PDF Online" subHeading="Fill details and download your invoice PDF free"/>;}
