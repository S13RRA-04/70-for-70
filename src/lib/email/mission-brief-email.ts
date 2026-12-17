import { CONTACT_EMAIL, SITE_URL } from "@/lib/constants";
import { MISSION_BRIEF_MAILING_ADDRESS, MISSION_BRIEF_NAME } from "@/lib/content/mission-brief";
import { issuePath, type IssueBlock, type IssueLink, type MissionBriefIssue } from "@/lib/content/mission-brief-issues";

/**
 * Renders a Mission Brief issue as an email: table layout and inline styles
 * (what email clients actually honor), hosted PNGs, absolute links. Mirrors
 * the design of the original December 2026 send. Pure functions, no I/O.
 */

const NAVY = "#121E3D";
const INK = "#0C1424";
const COPY = "#252D39";
const MUTED = "#4F5B6A";
const OLIVE = "#505B32";
const BLUE = "#1265A1";
const GOLD = "#C5A04A";
const SAND = "#F4F2EC";
const LINE = "#DDE1E4";
const PAGE = "#E9ECF0";

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
}

function abs(href: string): string {
  return /^(https?:|mailto:)/.test(href) ? href : `${SITE_URL}${href}`;
}

function button(link: IssueLink, primary: boolean): string {
  const colors = primary ? `background:${NAVY};color:#FFFFFF;` : `background:#E9EEF3;color:${NAVY};`;
  return `<a href="${esc(abs(link.href))}" style="display:inline-block;margin:0 10px 8px 0;${colors}padding:12px 17px;border-radius:3px;font-size:14px;font-weight:bold;text-decoration:none;">${esc(link.label)} &rarr;</a>`;
}

function block(b: IssueBlock): string {
  switch (b.type) {
    case "p":
      return `<p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:${COPY};">${esc(b.text)}</p>`;
    case "h3":
      return `<h3 style="margin:22px 0 9px;color:${NAVY};font-size:18px;line-height:1.4;">${esc(b.text)}</h3>`;
    case "link":
      return `<p style="margin:0 0 16px;"><a href="${esc(abs(b.link.href))}" style="font-size:15px;font-weight:bold;color:${BLUE};text-decoration:underline;">${esc(b.link.label)} &rarr;</a></p>`;
    case "buttons":
      return `<div style="margin-top:8px;">${b.links.map((link, i) => button(link, i === 0)).join("")}</div>`;
    case "stats": {
      const cell = (s: { value: string; label: string }) =>
        `<td align="center" valign="top" width="50%" style="padding:14px 4px 15px;border-bottom:1px solid #D5DCE3;"><div style="font:bold 27px Arial,sans-serif;color:${NAVY};">${esc(s.value)}</div><div style="font:13px/1.4 Arial,sans-serif;color:${MUTED};">${esc(s.label)}</div></td>`;
      const rows: string[] = [];
      for (let i = 0; i < b.stats.length; i += 2) rows.push(`<tr>${b.stats.slice(i, i + 2).map(cell).join("")}</tr>`);
      return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;">${rows.join("")}</table><div style="font-size:11px;color:${MUTED};margin-top:12px;text-align:center;">${esc(b.note)}</div>`;
    }
    case "signature":
      return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:21px 0 17px;"><tr><td width="80" valign="middle" style="padding:0 14px 0 0;"><img src="${abs("/newsletter/black-logo.png")}" width="68" height="68" alt="For The 22" style="display:block;width:68px;height:auto;border:0;outline:none;" /></td><td valign="middle"><p style="margin:0 0 3px;color:${NAVY};font-size:18px;font-weight:bold;">${esc(b.name)}</p><p style="margin:0;color:${MUTED};font-size:14px;">${esc(b.title)}</p></td></tr></table>`;
  }
}

export type MissionBriefEmailOptions = {
  /** Shown above the issue for a new subscriber. Plain text; escaped here. */
  welcomeName?: string;
  /** Where "Unsubscribe" points. Defaults to a reply-to-unsubscribe mailto, which the privacy policy promises. */
  unsubscribeHref?: string;
};

export function missionBriefSubject(issue: MissionBriefIssue): string {
  return `${MISSION_BRIEF_NAME} | ${issue.title}`;
}

function unsubscribeHref(options: MissionBriefEmailOptions): string {
  if (options.unsubscribeHref) return options.unsubscribeHref;
  return CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}?subject=Unsubscribe` : abs("/contact");
}

export function renderMissionBriefHtml(issue: MissionBriefIssue, options: MissionBriefEmailOptions = {}): string {
  const webUrl = abs(issuePath(issue));
  const welcome = options.welcomeName
    ? `<tr><td class="mobile-pad" style="background:#FFFFFF;padding:22px 35px 4px;"><p style="margin:0;font-size:15px;line-height:1.6;color:${COPY};">Thanks for signing up, ${esc(options.welcomeName)}. Here's the latest issue of ${esc(MISSION_BRIEF_NAME)}. The next one comes about a month from now.</p></td></tr>`
    : "";

  const sections = issue.sections
    .map((section) => {
      if (section.kind === "banner") {
        return `<tr><td align="center" style="background:${INK};padding:18px 24px 20px;"><img src="${abs(section.image)}" width="450" alt="${esc(section.alt)}" style="display:block;width:450px;max-width:100%;height:auto;border:0;outline:none;margin:0 auto;" /></td></tr>`;
      }
      const bg = section.tone === "sand" ? SAND : "#FFFFFF";
      return `<tr><td class="mobile-pad" style="background:${bg};padding:30px 35px;border-top:1px solid ${LINE};"><div style="font-size:12px;letter-spacing:1.8px;font-weight:bold;color:${OLIVE};text-transform:uppercase;margin:0 0 8px;">${esc(section.kicker)}</div><h2 style="font-family:Arial,Helvetica,sans-serif;font-size:25px;line-height:1.23;letter-spacing:-.4px;color:${NAVY};margin:0 0 16px;">${esc(section.heading)}</h2>${section.blocks.map(block).join("")}</td></tr>`;
    })
    .join("");

  const address = MISSION_BRIEF_MAILING_ADDRESS
    ? `<p style="margin:0;color:#D3DCE8;font-size:11px;">${esc(MISSION_BRIEF_MAILING_ADDRESS)}</p>`
    : "";

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${esc(missionBriefSubject(issue))}</title><style>body{margin:0;padding:0;background:${PAGE};} @media(max-width:600px){.mobile-pad{padding:24px 20px!important;} h1{font-size:31px!important;} h2{font-size:23px!important;}}</style></head><body style="margin:0;padding:0;background:${PAGE};font-family:Arial,Helvetica,sans-serif;color:${COPY};">
<div aria-hidden="true" style="display:none!important;visibility:hidden;opacity:0;color:transparent;max-height:0;max-width:0;overflow:hidden;">${esc(issue.summary)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="${PAGE}"><tr><td align="center" style="padding:20px 8px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#FFFFFF;">
<tr><td align="center" style="background:${PAGE};padding:0 0 10px;font-size:12px;color:${MUTED};"><a href="${esc(webUrl)}" style="color:${MUTED};text-decoration:underline;">View this issue in your browser</a></td></tr>
<tr><td style="background:${INK};padding:33px 32px 29px;text-align:center;color:#FFFFFF;"><img src="${abs("/newsletter/ring-logo.png")}" width="132" alt="For The 22" style="display:block;width:132px;max-width:100%;height:auto;border:0;outline:none;margin:0 auto 21px;" /><h1 style="font-family:Arial,Helvetica,sans-serif;font-size:37px;margin:0;letter-spacing:-1.4px;line-height:1.04;color:#FFFFFF;">${esc(MISSION_BRIEF_NAME.toUpperCase())}</h1><p style="font-size:13px;letter-spacing:1px;margin:14px 0 0;line-height:1.25;color:#EDF0F6;">${esc(issue.edition.toUpperCase()).replace(" | ", " &nbsp;|&nbsp; ")}</p></td></tr>
<tr><td style="padding:0;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td height="5" style="background:${OLIVE};width:33%;font-size:0;line-height:0;">&nbsp;</td><td height="5" style="background:${BLUE};width:34%;font-size:0;line-height:0;">&nbsp;</td><td height="5" style="background:${GOLD};width:33%;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
${welcome}${sections}
<tr><td class="mobile-pad" style="padding:27px 35px 29px;background:${INK};color:#F9FAFB;text-align:center;"><img src="${abs("/newsletter/because-22-white.png")}" width="174" alt="Because 22 ≠ 0" style="display:block;width:174px;max-width:100%;height:auto;border:0;outline:none;margin:0 auto 21px;" /><p style="font-weight:bold;letter-spacing:1.2px;font-size:13px;margin:0 0 6px;">FOR THE 22</p><p style="font-size:13px;line-height:1.5;margin:0 0 12px;color:#E5E7EB;">Connection &middot; Mobilization &middot; Impact</p><p style="font-size:12px;line-height:1.6;margin:0 0 12px;color:#D3DCE8;">For the 22 is an independent initiative.<br/>You&rsquo;re receiving this email because you signed up for mission updates.</p><p style="font-size:12px;line-height:1.6;color:#FFFFFF;margin:0 0 10px;"><a href="${esc(abs("/"))}" style="color:#FFFFFF;text-decoration:underline;">Website</a> &nbsp;&middot;&nbsp; <a href="${esc(abs("/privacy"))}" style="color:#FFFFFF;text-decoration:underline;">Privacy</a> &nbsp;&middot;&nbsp; <a href="${esc(abs("/contact"))}" style="color:#FFFFFF;text-decoration:underline;">Contact</a> &nbsp;&middot;&nbsp; <a href="${esc(unsubscribeHref(options))}" style="color:#FFFFFF;text-decoration:underline;">Unsubscribe</a></p>${address}</td></tr>
</table></td></tr></table></body></html>`;
}

export function renderMissionBriefText(issue: MissionBriefIssue, options: MissionBriefEmailOptions = {}): string {
  const lines: string[] = [`${MISSION_BRIEF_NAME.toUpperCase()}`, issue.edition, ""];
  if (options.welcomeName) {
    lines.push(`Thanks for signing up, ${options.welcomeName}. Here's the latest issue of ${MISSION_BRIEF_NAME}. The next one comes about a month from now.`, "");
  }
  lines.push(`Read it in your browser: ${abs(issuePath(issue))}`, "");
  for (const section of issue.sections) {
    if (section.kind === "banner") continue;
    lines.push(section.kicker.toUpperCase(), section.heading, "");
    for (const b of section.blocks) {
      if (b.type === "p") lines.push(b.text, "");
      else if (b.type === "h3") lines.push(b.text);
      else if (b.type === "link") lines.push(`${b.link.label}: ${abs(b.link.href)}`, "");
      else if (b.type === "buttons") lines.push(...b.links.map((l) => `${l.label}: ${abs(l.href)}`), "");
      else if (b.type === "stats") lines.push(...b.stats.map((s) => `${s.value}  ${s.label}`), b.note, "");
      else lines.push(b.name, b.title, "");
    }
  }
  lines.push("For The 22 is an independent initiative. You're receiving this email because you signed up for mission updates.");
  lines.push(`Unsubscribe: ${unsubscribeHref(options).startsWith("mailto:") ? "reply to this email with \"unsubscribe\"" : unsubscribeHref(options)}`);
  if (MISSION_BRIEF_MAILING_ADDRESS) lines.push(MISSION_BRIEF_MAILING_ADDRESS);
  return lines.join("\n");
}
