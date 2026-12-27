import type { Locale } from "@/i18n/config";

/**
 * Privacy policy and terms of "AIO9 Publicador", the private tool that
 * publishes approved videos on Facebook Pages. Meta asks for both links in the
 * app's settings. Each statement matches what the tool does today: update the
 * text and `publisherUpdated` when the tool starts reading or storing more.
 * General wording: have it reviewed by a lawyer before offering it to clients.
 */
export const publisherDocuments = ["privacy", "terms"] as const;
export type PublisherDocument = (typeof publisherDocuments)[number];

export const isPublisherDocument = (value: string): value is PublisherDocument =>
  (publisherDocuments as readonly string[]).includes(value);

/** Date of the current version, ISO format. */
export const publisherUpdated = "2026-12-26";

interface Section {
  /** Also the anchor: Meta's data deletion link points to #data-deletion. */
  id: string;
  title: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
}

export interface PublisherText {
  title: string;
  lead: string;
  metaTitle: string;
  metaDescription: string;
  sections: readonly Section[];
}

const es: Record<PublisherDocument, PublisherText> = {
  privacy: {
    title: "Política de privacidad.",
    lead: "De la aplicación AIO9 Publicador: qué datos usa, para qué y cómo pedir que se borren.",
    metaTitle: "Política de privacidad de AIO9 Publicador",
    metaDescription: "Qué datos usa la aplicación AIO9 Publicador, para qué, con quién se comparten y cómo pedir que se borren.",
    sections: [
      {
        id: "app",
        title: "Qué es y quién responde",
        paragraphs: [
          "AIO9 Publicador es una herramienta privada de AIO9. Publica videos en páginas de Facebook y en las cuentas profesionales de Instagram conectadas a ellas, solo con la autorización de la persona que administra cada página.",
          "El responsable de los datos es AIO9. La aplicación no está abierta al público: solo la usan las personas que AIO9 autoriza y que administran esas páginas.",
        ],
      },
      {
        id: "data",
        title: "Qué datos usa",
        paragraphs: ["Con el permiso de quien administra la página, y a través de Meta, la aplicación usa:"],
        list: [
          "El nombre y el identificador de las páginas que esa persona administra, y los permisos que tiene en ellas.",
          "El identificador y el nombre de usuario de la cuenta profesional de Instagram conectada a la página, si hay una.",
          "La llave de acceso que Meta entrega al dar el permiso.",
          "De cada publicación que hace la propia aplicación: el nombre del video, el texto, el identificador, el enlace, la fecha y si salió bien.",
        ],
      },
      {
        id: "not-collected",
        title: "Qué no lee",
        paragraphs: [
          "No lee mensajes privados ni guarda datos de seguidores, de visitantes de la página o de quienes comentan. No pide ni guarda contraseñas de Facebook o Instagram.",
        ],
      },
      {
        id: "use",
        title: "Para qué los usa",
        paragraphs: [
          "Para publicar los videos autorizados en la página elegida, comprobar que salieron, no publicarlos dos veces y dar el enlace a quien los autorizó. No los vendemos, no los usamos para mostrar publicidad a otras personas ni los usamos para crear perfiles.",
        ],
      },
      {
        id: "providers",
        title: "Con quién se comparten",
        paragraphs: ["Solo con los proveedores que hacen funcionar la herramienta, y solo lo que cada uno necesita:"],
        list: [
          "Meta, que recibe el video y el texto para publicarlos.",
          "GitHub, donde corre la herramienta y se guarda cifrada la llave de acceso.",
          "Supabase, donde queda el registro de lo publicado.",
          "Telegram, por donde se pide y se da la autorización para publicar.",
          "Google Drive, de donde se toman los videos, y Anthropic, que ayuda a redactar el texto a partir del guion. No reciben datos de las cuentas de Meta.",
        ],
      },
      {
        id: "retention",
        title: "Cuánto tiempo se guardan",
        paragraphs: [
          "La llave de acceso se guarda mientras el permiso esté vigente y se reemplaza al renovarlo. El registro de lo publicado se guarda mientras se use la herramienta con esa página, o hasta que se pida borrarlo.",
        ],
      },
      {
        id: "data-deletion",
        title: "Cómo borrar tus datos",
        paragraphs: ["Puedes hacerlo en cualquier momento, sin dar un motivo:"],
        list: [
          "Quita el acceso desde Facebook: Configuración y privacidad → Configuración → Integraciones comerciales (o Apps y sitios web) → AIO9 Publicador → Eliminar. Desde ese momento la llave deja de funcionar.",
          "Pide que borremos el registro: escríbenos por el formulario de contacto de este sitio con el asunto «Borrar datos de AIO9 Publicador» y el nombre de tu página. Borramos la llave y el registro en un máximo de 30 días y te lo confirmamos.",
        ],
      },
      {
        id: "published",
        title: "Lo que ya se publicó",
        paragraphs: [
          "Los videos publicados quedan en tu página y los controlas tú: puedes editarlos o borrarlos desde Facebook o Instagram. Meta trata esos datos según su propia política.",
        ],
      },
      {
        id: "changes",
        title: "Cambios",
        paragraphs: ["Si la aplicación empieza a usar otros datos, publicaremos aquí la nueva versión con su fecha antes de hacerlo."],
      },
    ],
  },
  terms: {
    title: "Términos de uso.",
    lead: "De la aplicación AIO9 Publicador: quién puede usarla y qué se espera de cada parte.",
    metaTitle: "Términos de uso de AIO9 Publicador",
    metaDescription: "Quién puede usar la aplicación AIO9 Publicador, cómo se autorizan las publicaciones y qué se espera de cada parte.",
    sections: [
      {
        id: "service",
        title: "Qué hace",
        paragraphs: [
          "AIO9 Publicador publica videos en páginas de Facebook y en las cuentas profesionales de Instagram conectadas a ellas. Propone un texto para cada video y lo publica solo con la autorización de la persona que administra la página, que puede darla video por video o para un grupo de videos programados.",
        ],
      },
      {
        id: "who",
        title: "Quién puede usarla",
        paragraphs: [
          "Solo las personas que AIO9 autoriza y que tienen permiso para publicar en la página. Al dar el permiso en Facebook, confirmas que administras esa página.",
        ],
      },
      {
        id: "content",
        title: "Tu contenido",
        paragraphs: [
          "El video y el texto siguen siendo tuyos. Antes de autorizar, revisa que sean correctos y que tengas derecho a usarlos, incluidas la música, las voces y las imágenes de personas.",
          "Lo que se publica debe cumplir las normas de Meta y las leyes que correspondan.",
        ],
      },
      {
        id: "health",
        title: "Contenido de salud",
        paragraphs: ["Los videos de salud son información general. No reemplazan la consulta con un profesional."],
      },
      {
        id: "availability",
        title: "Disponibilidad",
        paragraphs: [
          "La aplicación depende de servicios de otras empresas, como Meta, y puede fallar o pausarse. Si una publicación no sale, se avisa a quien la autorizó.",
        ],
      },
      {
        id: "stop",
        title: "Dejar de usarla",
        paragraphs: [
          "Puedes quitar el permiso cuando quieras desde la configuración de Facebook. AIO9 puede retirar el acceso si se usa para engañar, para dañar a otros o en contra de las normas de Meta.",
        ],
      },
      {
        id: "contact",
        title: "Contacto y cambios",
        paragraphs: [
          "Para cualquier duda, escríbenos por el formulario de contacto de este sitio. Si cambiamos estos términos, publicaremos aquí la nueva versión con su fecha.",
        ],
      },
    ],
  },
};

const en: Record<PublisherDocument, PublisherText> = {
  privacy: {
    title: "Privacy policy.",
    lead: "For the AIO9 Publicador app: what data it uses, what for and how to ask for its deletion.",
    metaTitle: "AIO9 Publicador privacy policy",
    metaDescription: "What data the AIO9 Publicador app uses, what for, who it is shared with and how to ask for its deletion.",
    sections: [
      {
        id: "app",
        title: "What it is and who is responsible",
        paragraphs: [
          "AIO9 Publicador is a private AIO9 tool. It publishes videos on Facebook Pages and on the professional Instagram accounts connected to them, only with the authorization of the person who manages each Page.",
          "The controller of the data is AIO9. The app is not open to the public: only people authorized by AIO9 who manage those Pages use it.",
        ],
      },
      {
        id: "data",
        title: "What data it uses",
        paragraphs: ["With the permission of the person who manages the Page, and through Meta, the app uses:"],
        list: [
          "The name and ID of the Pages that person manages, and the permissions they have on them.",
          "The ID and username of the professional Instagram account connected to the Page, if there is one.",
          "The access token Meta issues when permission is given.",
          "For each post the app itself makes: the video's name, the text, the ID, the link, the date and whether it succeeded.",
        ],
      },
      {
        id: "not-collected",
        title: "What it doesn't read",
        paragraphs: [
          "It doesn't read private messages or store data about followers, Page visitors or people who comment. It doesn't ask for or store Facebook or Instagram passwords.",
        ],
      },
      {
        id: "use",
        title: "What it uses it for",
        paragraphs: [
          "To publish the authorized videos on the chosen Page, check that they went out, avoid publishing them twice and give the link to the person who authorized them. We don't sell it, use it to show ads to other people or use it to build profiles.",
        ],
      },
      {
        id: "providers",
        title: "Who it is shared with",
        paragraphs: ["Only with the providers that run the tool, and only what each one needs:"],
        list: [
          "Meta, which receives the video and the text to publish them.",
          "GitHub, where the tool runs and the access token is stored encrypted.",
          "Supabase, which keeps the record of what was published.",
          "Telegram, where the authorization to publish is requested and given.",
          "Google Drive, where the videos come from, and Anthropic, which helps write the text from the script. They receive no data from Meta accounts.",
        ],
      },
      {
        id: "retention",
        title: "How long it is kept",
        paragraphs: [
          "The access token is kept while the permission is valid and is replaced when it is renewed. The record of what was published is kept while the tool is used with that Page, or until its deletion is requested.",
        ],
      },
      {
        id: "data-deletion",
        title: "How to delete your data",
        paragraphs: ["You can do it at any time, without giving a reason:"],
        list: [
          "Remove access from Facebook: Settings & privacy → Settings → Business integrations (or Apps and websites) → AIO9 Publicador → Remove. From then on the token stops working.",
          "Ask us to delete the record: write to us through this site's contact form with the subject “Delete AIO9 Publicador data” and the name of your Page. We delete the token and the record within 30 days and confirm it to you.",
        ],
      },
      {
        id: "published",
        title: "What was already published",
        paragraphs: [
          "Published videos stay on your Page and you control them: you can edit or delete them from Facebook or Instagram. Meta handles that data under its own policy.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        paragraphs: ["If the app starts using other data, we will publish the new version here with its date before doing so."],
      },
    ],
  },
  terms: {
    title: "Terms of use.",
    lead: "For the AIO9 Publicador app: who can use it and what is expected of each side.",
    metaTitle: "AIO9 Publicador terms of use",
    metaDescription: "Who can use the AIO9 Publicador app, how posts are authorized and what is expected of each side.",
    sections: [
      {
        id: "service",
        title: "What it does",
        paragraphs: [
          "AIO9 Publicador publishes videos on Facebook Pages and on the professional Instagram accounts connected to them. It suggests a text for each video and publishes it only with the authorization of the person who manages the Page, given video by video or for a group of scheduled videos.",
        ],
      },
      {
        id: "who",
        title: "Who can use it",
        paragraphs: [
          "Only people authorized by AIO9 who have permission to publish on the Page. By giving permission on Facebook, you confirm that you manage that Page.",
        ],
      },
      {
        id: "content",
        title: "Your content",
        paragraphs: [
          "The video and the text remain yours. Before authorizing, check that they are correct and that you have the right to use them, including music, voices and images of people.",
          "What is published must follow Meta's rules and any applicable laws.",
        ],
      },
      {
        id: "health",
        title: "Health content",
        paragraphs: ["Health videos are general information. They don't replace seeing a professional."],
      },
      {
        id: "availability",
        title: "Availability",
        paragraphs: [
          "The app depends on other companies' services, such as Meta, and may fail or be paused. If a post doesn't go out, the person who authorized it is told.",
        ],
      },
      {
        id: "stop",
        title: "Stop using it",
        paragraphs: [
          "You can remove the permission whenever you want from Facebook's settings. AIO9 may withdraw access if the app is used to deceive, to harm others or against Meta's rules.",
        ],
      },
      {
        id: "contact",
        title: "Contact and changes",
        paragraphs: [
          "For any question, write to us through this site's contact form. If we change these terms, we will publish the new version here with its date.",
        ],
      },
    ],
  },
};

export const publisher: Record<Locale, Record<PublisherDocument, PublisherText>> = { es, en };
