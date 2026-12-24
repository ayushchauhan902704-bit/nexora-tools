import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/freelancer-invoice-generator";
export const metadata:Metadata={title:"Freelancer Invoice Generator Free | NEXORA",description:"Freelancer invoice generator free. Bill clients professionally and download PDF.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Freelancer Invoice Generator" subHeading="Bill your clients professionally for free"/>;}
