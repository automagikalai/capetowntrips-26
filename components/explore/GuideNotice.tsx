/**
 * The "recommendations only" notice.
 *  - variant "full": a visible box (used at the top of the safety guide)
 *  - variant "short": one line at the end of every guide
 * Have the wording reviewed before launch (see the notes that came with this update).
 */
export function GuideNotice({ variant }: { variant: "full" | "short" }) {
  if (variant === "short") {
    return (
      <p className="mt-12 max-w-[68ch] border-t border-line pt-6 text-[0.85rem] leading-relaxed">
        <strong className="text-cape-slate">Please note:</strong> our guides share general suggestions based on our local experience and public sources. They are not professional advice, and conditions change, so it could be worth checking current official advice before you travel. To the extent the law allows, Cape Town Trips can’t accept liability for loss or injury arising from reliance on this information.
      </p>
    );
  }
  return (
    <aside className="mb-8 rounded-card border border-seafoam bg-seafoam/35 p-5 sm:p-6">
      <p className="mb-1.5 font-heading text-[1.05rem] font-bold text-cape-slate">Please note</p>
      <p className="text-[0.95rem] text-cape-slate!">
        This guide shares general suggestions drawn from official travel advice and our local experience. It is not professional safety, legal or medical advice, it can’t take your personal circumstances into account, and conditions change. Each section names its source, and the links at the end let you read the latest official advice yourself. You travel and make decisions at your own risk. To the extent the law allows, Cape Town Trips can’t accept liability for loss or injury arising from reliance on this information.
      </p>
    </aside>
  );
}
