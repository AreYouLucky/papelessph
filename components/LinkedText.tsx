/** Names a browser translator would turn into ordinary words, such as Pag-IBIG into "Love". */
const NAMES = /((?:Virtual )?Pag-IBIG(?: Fund)?|BARISTA|Negosyo Center|PapelessPH|AreYouLucky|Cody)/;

/*
 * Browser translators replace text nodes that React still holds, so changing one in place shows
 * old text or crashes. Both components key their wrapper by the text, which swaps it whole.
 */

/** Text that may mention one of those names. The name itself is never translated. */
export function KeepNames({ children }: { children: string }) {
  // With one capture group, split puts every name at an odd position.
  return (
    <span key={children}>
      {children.split(NAMES).map((part, i) =>
        i % 2 ? (
          <span key={i} translate="no">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}

/** Shows [text](url) inside the paper data as a link. Phone numbers open the dialer. */
export function LinkedText({ children }: { children: string }) {
  // With two capture groups, split returns text, label, url, text, label, url, …
  const parts = children.split(/\[([^\]]+)\]\(([^)\s]+)\)/);
  return (
    <span key={children}>
      {parts.map((part, i) => {
        if (part === "" || i % 3 === 2) return null;
        if (i % 3 === 0) return <KeepNames key={i}>{part}</KeepNames>;
        const url = parts[i + 1];
        return (
          <a
            key={i}
            href={url}
            className="paper-link"
            {...(url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <KeepNames>{part}</KeepNames>
          </a>
        );
      })}
    </span>
  );
}
