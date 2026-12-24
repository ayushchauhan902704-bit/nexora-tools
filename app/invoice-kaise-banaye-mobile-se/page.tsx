import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/invoice-kaise-banaye-mobile-se";
export const metadata:Metadata={title:"Invoice Kaise Banaye Mobile Se Free | NEXORA",description:"Invoice kaise banaye mobile se? Bina app professional bill banaye aur PDF download kare.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="Invoice Kaise Banaye Mobile Se" subHeading="Bina app mobile se professional invoice free banaye"/>;}
