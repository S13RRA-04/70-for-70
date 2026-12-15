/** Scopes STAGES For the 22's visual identity (data-property stays "live", its pre-rename slug) to its own pages — see [data-property] in src/app/globals.css. */
export default function CampaignLayout({ children }: { children: React.ReactNode }) {
  return <div data-property="live">{children}</div>;
}
