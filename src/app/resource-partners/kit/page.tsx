import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { CopyButton } from "@/components/shared/copy-button";
import { KitPrintButton } from "@/components/resource-partners/kit-print-button";
import { KitGraphic } from "@/components/resource-partners/kit-graphic";
import { QrCode, qrMatrix } from "@/components/resource-partners/qr-code";
import {
  ALL_KIT_LINKS,
  KIT_COPY,
  RESOURCE_NETWORK_NAME,
  RESOURCE_PARTNERS_KIT_PATH,
  RESOURCE_PARTNERS_PATH,
  displayUrl,
  findKitLink,
  parsePartnerCode,
  trackedLinkUrl,
  type AudienceLink,
} from "@/lib/content/resource-partners";
import { SITE_URL } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${RESOURCE_NETWORK_NAME} Distribution Kit`,
  description:
    "Free printable posters, pocket resource cards, QR codes, and ready-to-send copy for sharing For The 22's reviewed resource directory with veterans, first responders, and their families.",
  canonical: RESOURCE_PARTNERS_KIT_PATH,
});

const POSTER_TOPICS = ["Mental health", "Peer support", "Family support", "Financial help", "Housing", "Physical wellness"] as const;
const CRISIS_LINE = "In crisis right now? Call or text 988, then press 1.";
const CARDS_PER_SHEET = 10;

const sectionHeading = "font-display text-[clamp(26px,3vw,36px)] uppercase leading-none text-navy";
const sheetFrame = "kit-sheet mx-auto bg-white text-navy shadow-[0_1px_8px_rgba(18,30,61,0.18)] print:shadow-none";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Print-first distribution kit (Save as PDF from the browser). Sheets are
 * sized in inches and marked [data-kit-sheet]; globals.css gives them their
 * own letter-size @page and drops the site chrome when printing. QR codes are
 * rendered on the server; their links carry utm_* params so scans show up in
 * the admin analytics UTM breakdown, only ever as aggregate counts.
 *
 * ?audience=<id> switches the poster and cards (see ALL_KIT_LINKS);
 * ?partner=<code> tags every link with that partner's source.
 */
export default async function ResourceKitPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const partner = parsePartnerCode(params.partner);
  const audience = findKitLink(typeof params.audience === "string" ? params.audience : null);
  const qrUrl = (link: AudienceLink) => trackedLinkUrl(SITE_URL, link, { partner, medium: "qr" });

  const webLink = trackedLinkUrl(SITE_URL, audience, { partner, medium: "web" });
  const widgetUrl = new URL(trackedLinkUrl(SITE_URL, audience, { partner, medium: "widget" }));
  const widgetHidden = [...widgetUrl.searchParams.entries()]
    .map(([name, value]) => `  <input type="hidden" name="${name}" value="${value}">`)
    .join("\n");
  const badgeSnippet = `<a href="${webLink}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;padding:10px 16px;border:2px solid #121e3d;border-radius:6px;color:#121e3d;font:600 15px/1.2 system-ui,sans-serif;text-decoration:none;background:#fff">
  <img src="${SITE_URL}/logo.png" alt="" width="36" height="36">
  ${audience.cardLabel}: find free, reviewed resources
</a>`;
  const widgetSnippet = `<form action="${widgetUrl.origin}${widgetUrl.pathname}" method="get" target="_blank" style="display:flex;flex-wrap:wrap;gap:8px;max-width:520px;font:15px system-ui,sans-serif">
  <label for="ft22-q" style="width:100%;font-weight:600;color:#121e3d">${audience.cardLabel}</label>
  <input id="ft22-q" name="q" type="search" placeholder="Try: counseling, peer support, rent help" style="flex:1;min-width:200px;padding:10px;border:1px solid #9aa3b5;border-radius:6px">
${widgetHidden}
  <button type="submit" style="padding:10px 18px;border:0;border-radius:6px;background:#121e3d;color:#fff;font-weight:700">Search</button>
  <small style="width:100%;color:#555">For The 22 resource directory. No account needed. Nothing you search is saved.</small>
</form>`;

  return (
    <div data-print-sheet className="py-12 print:py-0">
      {/* Controls (screen only) */}
      <Container className="flex flex-col gap-8 print:hidden">
        <div className="flex flex-col gap-3">
          <Link href={RESOURCE_PARTNERS_PATH} className="text-sm font-semibold text-help hover:underline">
            &larr; {RESOURCE_NETWORK_NAME}
          </Link>
          <h1 className="font-display text-[clamp(36px,5vw,60px)] uppercase leading-none text-navy">Distribution kit</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-copy">
            Free materials for sharing the For The 22 resource directory. Print them on letter paper or save them as PDFs. Choose an audience to tailor the
            poster and cards. Every QR code opens the directory already filtered for that audience.
          </p>
        </div>

        <form method="get" action={RESOURCE_PARTNERS_KIT_PATH} className="flex flex-wrap items-end gap-4 rounded-xl border border-line bg-white p-5">
          <div className="flex flex-col gap-1">
            <label htmlFor="kit-audience" className="text-sm font-semibold text-navy">
              Audience
            </label>
            <select id="kit-audience" name="audience" defaultValue={audience.id} className="min-h-11 rounded-md border border-line bg-white px-3 text-sm">
              {ALL_KIT_LINKS.map((link) => (
                <option key={link.id} value={link.id}>
                  {link.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="kit-partner" className="text-sm font-semibold text-navy">
              Partner code <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id="kit-partner"
              name="partner"
              type="text"
              defaultValue={partner ?? ""}
              maxLength={40}
              pattern="[a-z0-9][a-z0-9\-]*"
              placeholder="madison-fire"
              aria-describedby="kit-partner-hint"
              className="min-h-11 rounded-md border border-line bg-white px-3 text-sm"
            />
          </div>
          <button type="submit" className="action-control min-h-11 border-2 border-navy px-5 text-[15px] font-bold text-navy hover:bg-paper">
            Update kit
          </button>
          <p id="kit-partner-hint" className="w-full text-xs text-muted">
            Network partners get a code from us so we can count, in total only, how many visits their materials bring in. We never see who scanned or what
            they searched.
          </p>
        </form>

        <div className="flex flex-wrap gap-3">
          <KitPrintButton label="Print the whole kit" />
          <a href="#copy" className="action-control inline-flex min-h-[44px] items-center border-2 border-navy px-5 text-[15px] font-bold text-navy hover:bg-white">
            Email, social &amp; website copy
          </a>
        </div>
      </Container>

      {/* Sheet 1: poster */}
      <KitSheetHeading id="poster" title="Awareness poster" detail="8.5 × 11 in · breakrooms, lobbies, common areas" />
      <div className="overflow-x-auto px-4 print:overflow-visible print:px-0">
        <section data-kit-sheet="poster" aria-label="Awareness poster" className={`${sheetFrame} flex h-[10in] w-[7.5in] flex-col`}>
          <div className="flex items-center gap-3 bg-navy px-[0.45in] py-[0.3in] text-white">
            <Image src="/logo-white.png" alt="" width={56} height={56} className="h-[0.6in] w-[0.6in]" />
            <p className="font-display text-[26px] uppercase leading-none tracking-wide">For The 22</p>
          </div>
          <div className="flex flex-1 flex-col gap-[0.25in] px-[0.45in] py-[0.4in]">
            <h2 className="font-display text-[54px] uppercase leading-[0.95]">{audience.cardLabel}</h2>
            <p className="text-[20px] leading-snug text-copy">
              Free, reviewed resources for veterans, first responders, and their families. Find help on your own time, in your own way.
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[17px] font-semibold">
              {POSTER_TOPICS.map((topic) => (
                <li key={topic} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-help" />
                  {topic}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center gap-[0.35in]">
              <QrCode value={qrUrl(audience)} label={`QR code: ${audience.cardLabel}`} className="h-[2.3in] w-[2.3in] shrink-0" />
              <div className="flex flex-col gap-2">
                <p className="font-display text-[28px] uppercase leading-none">Scan to find support</p>
                <p className="break-all font-mono text-[14px] text-copy">{displayUrl(SITE_URL, audience)}</p>
                <p className="text-[14px] text-muted">No account needed. Nothing you search is saved.</p>
              </div>
            </div>
          </div>
          <p className="bg-help px-[0.45in] py-[0.22in] text-[19px] font-bold text-white">{CRISIS_LINE}</p>
        </section>
      </div>
      <SheetPrintRow sheet="poster" label="Print the poster" />

      {/* Sheet 2: pocket cards */}
      <KitSheetHeading id="cards" title="Pocket resource cards" detail="3.5 × 2 in · ten per sheet · cut on the dashed lines" />
      <div className="overflow-x-auto px-4 print:overflow-visible print:px-0">
        <section data-kit-sheet="cards" aria-label="Pocket resource cards" className={`${sheetFrame} grid w-[7in] grid-cols-2`}>
          {Array.from({ length: CARDS_PER_SHEET }, (_, index) => (
            <PocketCard key={index} link={audience} qrValue={qrUrl(audience)} />
          ))}
        </section>
      </div>
      <SheetPrintRow sheet="cards" label="Print the cards" />

      {/* Sheet 3: every audience link */}
      <KitSheetHeading id="qr-sheet" title="Audience QR sheet" detail="8.5 × 11 in · every audience link on one page" />
      <div className="overflow-x-auto px-4 print:overflow-visible print:px-0">
        <section data-kit-sheet="qr-sheet" aria-label="Audience QR sheet" className={`${sheetFrame} flex h-[10in] w-[7.5in] flex-col gap-[0.2in] p-[0.35in]`}>
          <div className="flex items-end justify-between border-b-2 border-navy pb-2">
            <p className="font-display text-[28px] uppercase leading-none">Find support for those who serve</p>
            <p className="label-caps text-[10px] text-muted">For The 22 · {RESOURCE_NETWORK_NAME}</p>
          </div>
          <ul className="grid flex-1 grid-cols-4 gap-[0.15in]">
            {ALL_KIT_LINKS.map((link) => (
              <li key={link.id} className="flex flex-col items-center gap-1 text-center">
                <QrCode value={qrUrl(link)} label={`QR code: ${link.cardLabel}`} className="h-[1.3in] w-[1.3in]" />
                <p className="text-[12px] font-bold uppercase leading-tight">{link.label}</p>
              </li>
            ))}
          </ul>
          <p className="rounded bg-help px-3 py-2 text-center text-[14px] font-bold text-white">{CRISIS_LINE}</p>
        </section>
      </div>
      <SheetPrintRow sheet="qr-sheet" label="Print the QR sheet" />

      {/* Copy & web (screen only) */}
      <Container className="mt-16 flex flex-col gap-10 print:hidden">
        <section id="graphics" aria-labelledby="graphics-h" className="scroll-mt-24 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="graphics-h" className={sectionHeading}>
              Social &amp; signage graphics
            </h2>
            <p className="max-w-3xl text-copy">
              A square graphic for social posts and a widescreen slide for lobby screens and digital signage. Both use the audience and partner code
              chosen above.
            </p>
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.6fr]">
            <KitGraphic
              kind="social"
              headline={audience.cardLabel}
              url={displayUrl(SITE_URL, audience)}
              qr={qrMatrix(trackedLinkUrl(SITE_URL, audience, { partner, medium: "social" }))}
              fileName={`for-the-22-${audience.id}-social.png`}
            />
            <KitGraphic
              kind="signage"
              headline={audience.cardLabel}
              url={displayUrl(SITE_URL, audience)}
              qr={qrMatrix(trackedLinkUrl(SITE_URL, audience, { partner, medium: "signage" }))}
              fileName={`for-the-22-${audience.id}-signage.png`}
            />
          </div>
        </section>

        <section id="copy" aria-labelledby="copy-h" className="scroll-mt-24 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="copy-h" className={sectionHeading}>
              Ready-to-send copy
            </h2>
            <p className="max-w-3xl text-copy">
              Links below open the directory for <strong>{audience.label.toLowerCase()}</strong>
              {partner ? (
                <>
                  {" "}
                  and are tagged with partner code <code className="font-mono">{partner}</code>
                </>
              ) : null}
              . Edit anything you like.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {KIT_COPY.map((block) => {
              const text = block.text.replaceAll("{link}", trackedLinkUrl(SITE_URL, audience, { partner, medium: block.medium }));
              return (
                <article key={block.id} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-5">
                  <h3 className="font-display text-[20px] uppercase leading-none text-navy">{block.title}</h3>
                  <pre className="flex-1 whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-copy">{text}</pre>
                  <CopyButton text={text} label={`Copy ${block.title.toLowerCase()}`} analyticsEvent="resource_kit_copy" className="self-start" />
                </article>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="web-h" className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 id="web-h" className={sectionHeading}>
              For your website or intranet
            </h2>
            <p className="max-w-3xl text-copy">
              Paste either snippet into any page that accepts HTML. Neither loads scripts or sets cookies on your site. Searches open the For The 22 directory
              in a new tab.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <SnippetCard title="Link badge" snippet={badgeSnippet} />
            <SnippetCard title="Search box" snippet={widgetSnippet} />
          </div>
          <div className="flex flex-col gap-2 rounded-xl border border-line bg-white p-5">
            <h3 className="font-display text-[20px] uppercase leading-none text-navy">Direct link</h3>
            <p className="break-all font-mono text-sm text-copy">{webLink}</p>
            <CopyButton text={webLink} label="Copy link" analyticsEvent="resource_kit_copy" className="self-start" />
          </div>
        </section>

        <p className="text-sm text-muted">
          Need printed cards or a version for an audience we don&apos;t list?{" "}
          <Link href={`${RESOURCE_PARTNERS_PATH}#enroll`} className="font-semibold text-help underline underline-offset-2 hover:text-help-dark">
            Join the network
          </Link>{" "}
          and tell us what you need.
        </p>
      </Container>
    </div>
  );
}

function KitSheetHeading({ id, title, detail }: { id: string; title: string; detail: string }) {
  return (
    <Container className="mb-4 mt-14 flex flex-col gap-1 print:hidden">
      <h2 id={`${id}-h`} className={sectionHeading}>
        {title}
      </h2>
      <p className="text-sm text-muted">{detail}</p>
    </Container>
  );
}

function SheetPrintRow({ sheet, label }: { sheet: string; label: string }) {
  return (
    <Container className="mt-4 flex justify-center print:hidden">
      <KitPrintButton sheet={sheet} label={label} />
    </Container>
  );
}

function PocketCard({ link, qrValue }: { link: AudienceLink; qrValue: string }) {
  return (
    <div className="flex h-[2in] w-[3.5in] gap-[0.12in] border border-dashed border-steel/60 p-[0.16in]">
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-1.5">
          <Image src="/logo.png" alt="" width={24} height={24} className="h-[0.26in] w-[0.26in]" />
          <p className="font-display text-[11px] uppercase leading-none tracking-wide">For The 22</p>
        </div>
        <p className="mt-[0.08in] font-display text-[17px] uppercase leading-[0.95]">{link.cardLabel}</p>
        <p className="mt-[0.05in] text-[8.5px] leading-snug text-copy">Free, reviewed resources. No account needed. Nothing you search is saved.</p>
        <p className="mt-auto rounded-sm bg-help px-1.5 py-1 text-[8.5px] font-bold leading-tight text-white">In crisis? Call or text 988, press 1.</p>
      </div>
      <div className="flex w-[1.15in] shrink-0 flex-col items-center gap-1">
        <QrCode value={qrValue} label={`QR code: ${link.cardLabel}`} className="h-[1.15in] w-[1.15in]" />
        <p className="text-center text-[7px] font-semibold leading-tight">Scan to find support</p>
      </div>
    </div>
  );
}

function SnippetCard({ title, snippet }: { title: string; snippet: string }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-line bg-white p-5">
      <h3 className="font-display text-[20px] uppercase leading-none text-navy">{title}</h3>
      {/* A live preview of exactly what the snippet renders: our own static markup, no scripts. */}
      <div className="rounded-lg border border-dashed border-line p-4" dangerouslySetInnerHTML={{ __html: snippet }} />
      <pre className="max-h-48 overflow-auto rounded-lg bg-paper p-3 font-mono text-xs leading-relaxed text-copy">{snippet}</pre>
      <CopyButton text={snippet} label={`Copy ${title.toLowerCase()} HTML`} analyticsEvent="resource_kit_copy" className="self-start" />
    </article>
  );
}
