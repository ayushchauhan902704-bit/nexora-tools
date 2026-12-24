import type { Metadata } from "next";
import InvoiceClient from "../invoice-generator/InvoiceClient";
const PAGE_URL="https://thenexoratools.com/gst-bill-kaise-banaye-online";
export const metadata:Metadata={title:"GST Bill Kaise Banaye Online Free | NEXORA",description:"GST bill kaise banaye online? GST number ke saath professional invoice free banaye, PDF download kare.",alternates:{canonical:PAGE_URL},robots:{index:true,follow:true}};
export default function Page(){return <InvoiceClient heading="GST Bill Kaise Banaye Online" subHeading="GST number ke saath professional bill free banaye, PDF download kare"/>;}
