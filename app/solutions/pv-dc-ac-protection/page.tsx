import Breadcrumbs from '@/components/Breadcrumbs'
import OptimizedImage from '@/components/OptimizedImage'
import { buildPageMetadata } from '@/lib/seo'
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_WHATSAPP_E164 } from '@/lib/site-config'
import {
  internalProtection,
  overview,
  productFamilies,
  quoteIntro,
  selectionColumns,
  selectionIntro,
  selectionNotes,
  selectionRows,
} from './content'

const title = 'PV DC/AC Protection Solutions'
const pagePath = '/solutions/pv-dc-ac-protection'
const imageBase = '/optimized/display/images/solutions/pv-dc-ac-protection'
const sectionHeading = 'border-b-2 border-[#15803D] pb-3 text-2xl font-bold tracking-tight text-[#15803D] sm:text-3xl'

export const metadata = buildPageMetadata({
  title,
  description:
    'Source pre-wired PV combiner boxes, DC/AC combiner boxes, lightning protection boxes, breaker boxes, battery combiners, solar isolator switches, and DC/AC components through UPprocure.',
  path: pagePath,
  absoluteTitle: true,
  ogImage: `${imageBase}/pv-combiner-box.webp`,
})

export default function PvDcAcProtectionPage() {
  return (
    <main className="bg-white text-gray-900 [&_code]:font-sans">
      <div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-12 lg:px-8">
        <Breadcrumbs
          items={[
            { name: 'Home', href: '/', path: '/' },
            { name: 'Solutions', href: '/solutions', path: '/solutions' },
            { name: title, path: pagePath },
          ]}
        />
        <h1 className="mt-4 border-b-2 border-[#15803D] pb-5 text-3xl font-bold tracking-tight text-[#15803D] sm:text-5xl">
          {title}
        </h1>

        <section aria-labelledby="overview" className="mt-8">
          <h2 id="overview" className="text-xl font-bold text-[#15803D]">Overview</h2>
          {overview.map((paragraph, index) => (
            <p key={index} className="mt-3 max-w-5xl leading-7">{paragraph}</p>
          ))}
        </section>

        <section aria-labelledby="product-families" className="mt-12">
          <h2 id="product-families" className={sectionHeading}>Ten Product Families</h2>
          <div className="mt-6 grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {productFamilies.map((family) => (
              <details key={family.title} className="group min-w-0 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <summary className="cursor-pointer list-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#15803D] [&::-webkit-details-marker]:hidden">
                  <h3>
                    <span className="relative block aspect-[4/5] bg-[#f7f7f7]">
                      <OptimizedImage
                        src={`${imageBase}/${family.image}`}
                        alt=""
                        fill
                        className="object-contain"
                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                      />
                    </span>
                    <span className="flex min-h-16 items-center justify-center gap-2.5 px-2 py-3 text-center text-sm font-bold leading-tight transition-colors group-hover:text-[#166534] sm:px-3 sm:text-base">
                      {family.title}
                      <span
                        aria-hidden="true"
                        className="mb-1 size-2 shrink-0 rotate-45 border-r-2 border-b-2 border-gray-500 transition-transform group-open:rotate-225"
                      />
                    </span>
                  </h3>
                </summary>
                <p className="border-t border-gray-100 px-3 py-4 text-sm leading-6 sm:px-4">{family.description}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="selection-guide" className="mt-14">
          <h2 id="selection-guide" className={sectionHeading}>Selection Guide by Voltage and Circuit Count</h2>
          <p className="mt-4 max-w-4xl leading-7">{selectionIntro}</p>
          <div
            role="region"
            aria-labelledby="selection-guide"
            tabIndex={0}
            className="mt-5 overflow-x-auto rounded-lg border border-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          >
            <table className="w-full min-w-[54rem] text-left text-sm leading-6">
              <thead className="bg-gray-50">
                <tr>
                  {selectionColumns.map((column) => (
                    <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {selectionRows.map(([family, ...cells]) => (
                  <tr key={family} className="border-t border-gray-200 align-top">
                    <th scope="row" className="px-4 py-3 font-semibold">{family}</th>
                    {cells.map((cell, index) => (
                      <td key={selectionColumns[index + 1]} className="px-4 py-3">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-6 text-lg font-bold text-[#15803D]">Practical Selection Notes</h3>
          <ul className="mt-3 max-w-5xl list-disc space-y-2 pl-5 leading-7">
            {selectionNotes.map(({ title: note, description }) => (
              <li key={note}><strong>{note}</strong> {description}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="compare-protection" className="mt-14">
          <h2 id="compare-protection" className={sectionHeading}>Compare Internal Protection</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {internalProtection.map((item) => (
              <article
                key={item.title}
                className="flex min-h-36 flex-col justify-between gap-4 rounded-lg border border-gray-200 border-t-4 border-t-[#15803D] bg-white px-4 py-6 text-center shadow-sm sm:min-h-44"
              >
                <h3 className="text-lg font-bold leading-tight sm:text-xl">{item.title}</h3>
                <p className="leading-7">{item.configuration}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="request-quote" className="mt-12 text-center">
          <h2 id="request-quote" className="text-2xl font-bold text-[#15803D] sm:text-3xl">Request a Quote</h2>
          <p className="mx-auto mt-4 max-w-4xl leading-7">{quoteIntro}</p>
          <a href="https://www.upprocure.com/contact#rfq" className="btn-primary-lg mt-6 w-full sm:w-auto sm:min-w-64">
            Request a quote
          </a>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <li>
              Email: <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-[#15803D] underline hover:text-[#166534]">{CONTACT_EMAIL}</a>
            </li>
            <li>
              WhatsApp: <a href={`https://wa.me/${CONTACT_WHATSAPP_E164}`} className="font-medium text-[#15803D] underline hover:text-[#166534]">{CONTACT_PHONE_DISPLAY}</a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  )
}
