/**
 * about.mjs — "About us": who makes the guide, in the blocks and the markup of the blog posts
 * (rich-text.mjs). Who we are, where we live and whom we are partners with come from the user; the
 * rest says how the guide works today. Change it, and `updated`, when any of that changes.
 */
import { BRAND, EMAIL, SISTER } from '../site.mjs';
import { photoCredits } from './media.mjs';

/** One line of the photo credits: author, license and what the photo shows. */
const credit = ({ credit: { url, author, license, licenseUrl }, shows }) => {
  const link = `[${author}](${url.replaceAll('(', '%28').replaceAll(')', '%29')}), [${license}](${licenseUrl})`;
  return { en: `${link}. ${shows.en}.`, es: `${link}. ${shows.es}.` };
};

export const ABOUT = {
  id: 'about',
  /** The day the text last changed, YYYY-MM-DD. */
  updated: '2026-12-31',
  sources: [{ by: 'user', checked: '2026-12-27' }, { by: 'internal', checked: '2026-12-27' }],
  sections: [
    {
      id: 'the-guides',
      heading: { en: 'What we do', es: 'Qué hacemos' },
      body: [{
        p: {
          en: `${BRAND} brings together what you need to plan your visit: where to [eat](page:eat), where to [dance](page:dance), [what to do](page:activities), [how to get around](page:getting-around) and where to go if you need [a doctor or an ATM](page:services). Our sister guide, [${SISTER.name}](${SISTER.url.en}), does the same for the town next door. Both are free to read, in English and Spanish.`,
          es: `${BRAND} reúne lo que necesitas para organizar tu visita: dónde [comer](page:eat), dónde [bailar](page:dance), [qué hacer](page:activities), [cómo moverte](page:getting-around) y adónde ir si necesitas [un médico o un cajero](page:services). Nuestra guía hermana, [${SISTER.name}](${SISTER.url.es}), hace lo mismo con el pueblo de al lado. Las dos se leen gratis, en español y en inglés.`,
        },
      }],
    },
    {
      id: 'how-we-check',
      heading: { en: 'How we check the facts', es: 'Cómo revisamos los datos' },
      body: [{
        list: [
          { en: 'The pages of the guide say at the top what day their facts were last checked.',
            es: 'Las páginas de la guía dicen arriba qué día se revisaron sus datos por última vez.' },
          { en: 'The [blog](page:blog) articles list their sources at the end.',
            es: 'Los artículos del [blog](page:blog) llevan sus fuentes al final.' },
          { en: 'The [top 5 restaurants](page:eat) come from Restaurant Guru and local food guides.',
            es: 'Los [5 restaurantes destacados](page:eat) salen de Restaurant Guru y de guías gastronómicas locales.' },
          { en: 'Some facts we add ourselves, because we live here, such as [the ATM with the lowest fee](page:tips#atm-fee) for cards from abroad.',
            es: 'Algunos datos los ponemos nosotros, porque vivimos aquí, como [el cajero que menos cobra](page:tips#atm-fee) a las tarjetas de otros países.' },
        ],
      }, {
        p: {
          en: 'Prices and hours change, so confirm the important ones before you go.',
          es: 'Los precios y los horarios cambian, así que confirma los importantes antes de ir.',
        },
      }],
    },
    {
      id: 'photos',
      heading: { en: 'The photos', es: 'Las fotos' },
      body: [{
        p: {
          en: 'We do not pass off a photo of another place as one of Cabarete. Where we still lack a real one, you will see a drawing until we have it.',
          es: 'No ponemos una foto de otro lugar como si fuera de Cabarete. Donde todavía nos falta una real, verás un dibujo hasta que la tengamos.',
        },
      }],
    },
    {
      id: 'photo-credits',
      heading: { en: 'Photo credits', es: 'Créditos de las fotos' },
      body: [{
        p: {
          en: 'Other people took these photos and share them under a Creative Commons license. We cropped them to fit the page. The list includes the ones on the home page, which have no credit under them.',
          es: 'Otras personas hicieron estas fotos y las comparten con una licencia Creative Commons. Las recortamos para que encajen en la página. La lista incluye las de la portada, que no llevan el crédito debajo.',
        },
      }, { list: photoCredits().map(credit) }],
    },
    {
      id: 'partners',
      heading: { en: 'Excursions and our partners', es: 'Las excursiones y nuestros socios' },
      body: [{
        p: {
          en: 'You book the [excursions](page:excursions) in this guide with us, by form, WhatsApp or email, except the private catamaran, which is booked on the website of [Pop Catamaran Tours](https://popcatamarantours.com/). **We are partners of that company and of [SG Caribbean](https://caribbeansgtransferstours.com/)**, which offers transfers and tours, and we want you to know it before you book.',
          es: 'Las [excursiones](page:excursions) de esta guía las reservas con nosotros, por formulario, WhatsApp o correo, menos el catamarán privado, que se reserva en la web de [Pop Catamaran Tours](https://popcatamarantours.com/es/). **Estamos asociados a esa empresa y a [SG Caribbean](https://caribbeansgtransferstours.com/es/)**, que ofrece traslados y tours, y queremos que lo sepas antes de reservar.',
        },
      }, {
        p: {
          en: 'The guide may also show [Google ads](page:privacy#ads), which help keep it free.',
          es: 'La guía también puede mostrar [anuncios de Google](page:privacy#ads), que ayudan a que siga siendo gratis.',
        },
      }],
    },
    {
      id: 'write-to-us',
      heading: { en: 'Write to us', es: 'Escríbenos' },
      body: [{
        p: {
          en: `Did you find something that has changed, or a place that should be here? Use the [contact form](page:home#contact) or write to **${EMAIL}**. If there is a mistake, we will correct it.`,
          es: `¿Viste algo que ha cambiado o un lugar que debería estar aquí? Usa el [formulario de contacto](page:home#contact) o escribe a **${EMAIL}**. Si hay un error, lo corregimos.`,
        },
      }],
    },
  ],
};
