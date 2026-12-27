/** Shows founder placeholders ("[...]") highlighted so none can be missed. */
export default function Fill({ children }: { children: string }) {
  return children.startsWith('[') ? <mark className="fill">{children}</mark> : <>{children}</>;
}
