import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/freelancer-invoice-kaise-banaye";
export const metadata:Metadata={title:"Freelancer Invoice Kaise Banaye Free | NEXORA",description:"Freelancer invoice kaise banaye? Client ko bhejne ke liye professional invoice free banaye.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Freelancer Invoice Kaise Banaye" subHeading="Client ko bhejne ke liye professional invoice free banaye"/>;}
