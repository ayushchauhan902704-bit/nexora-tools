import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/invoice-maker-online-free";
export const metadata:Metadata={title:"Invoice Maker Online Free | NEXORA",description:"Invoice maker online free. Make professional bill and download PDF instantly.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Invoice Maker Online Free" subHeading="Make a professional invoice in seconds"/>;}
