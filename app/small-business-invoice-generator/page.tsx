import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/small-business-invoice-generator";
export const metadata:Metadata={title:"Small Business Invoice Generator Free | NEXORA",description:"Small business invoice generator free. Create professional business invoices online.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Small Business Invoice Generator" subHeading="Professional invoices for your small business"/>;}
