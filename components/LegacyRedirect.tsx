// Old-design routes now live as homepage sections. Static export has no server
// redirects, so emit a meta refresh (works without JS) plus a visible fallback link.
export default function LegacyRedirect({ to }: { to: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <link rel="canonical" href={`https://agapelabs.co.uk${to}`} />
      <p style={{ padding: 24 }}>
        This page has moved. <a href={to}>Continue to agapelabs.co.uk</a>.
      </p>
    </>
  );
}
