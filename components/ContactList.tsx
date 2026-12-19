import { getSiteConfig, toBanglaDigits } from "@/lib/app-config";

export default async function ContactList() {
  const { support } = await getSiteConfig();
  return (
    <ul>
      <li>
        হেল্পলাইন: <a href={`tel:${support.phone}`}>{toBanglaDigits(support.phone)}</a>
      </li>
      <li>
        WhatsApp:{" "}
        <a href={`https://wa.me/${support.whatsapp}`} target="_blank" rel="noopener noreferrer">
          {toBanglaDigits(support.whatsapp)}
        </a>
      </li>
      <li>
        Telegram:{" "}
        <a href={`https://t.me/${support.telegram}`} target="_blank" rel="noopener noreferrer">
          @{support.telegram}
        </a>
      </li>
    </ul>
  );
}
