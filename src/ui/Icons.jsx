/* Inline SVG icon set — no icon library, no network request.
   One visual language throughout: 24-box, 1.6 stroke, round caps, no fills,
   so every icon sits at the same optical weight as the text beside it.
   Each is decorative here (a visible label always sits next to it), so they
   carry aria-hidden and the label does the talking for a screen reader. */

const S = ({ children, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
       aria-hidden="true" focusable="false">{children}</svg>
)

export const IChat = (p) => <S {...p}><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.4 9.4 0 0 1-2.9-.4L3 21l1.6-4.6A8.3 8.3 0 0 1 3 11.5 8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z" /></S>
export const IPhone = (p) => <S {...p}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.8a2 2 0 0 1 1.7 2Z" /></S>
export const IMail = (p) => <S {...p}><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="m3 7 8.1 5.6a2 2 0 0 0 2.3 0L21 7" /></S>
export const IBox = (p) => <S {...p}><path d="M21 8v8a2 2 0 0 1-1 1.7l-7 4a2 2 0 0 1-2 0l-7-4A2 2 0 0 1 3 16V8a2 2 0 0 1 1-1.7l7-4a2 2 0 0 1 2 0l7 4A2 2 0 0 1 21 8Z" /><path d="m3.3 7 8.7 5 8.7-5M12 22V12" /></S>
export const IReturn = (p) => <S {...p}><path d="M3 8h13a5 5 0 0 1 0 10h-5" /><path d="m7 4-4 4 4 4" /></S>
export const IKey = (p) => <S {...p}><circle cx="7.5" cy="15.5" r="4" /><path d="m10.5 12.5 8-8M16 7l2.5 2.5M19 4.5 21.5 7" /></S>
export const IWrench = (p) => <S {...p}><path d="M14.7 6.3a4.6 4.6 0 0 0 6 6l-8.4 8.4a2.5 2.5 0 0 1-3.6-3.6Z" /><path d="M14.7 6.3 18 3a4.6 4.6 0 0 0-3.3 3.3Z" /></S>
export const IClock = (p) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5.2l3.2 2" /></S>
export const IShield = (p) => <S {...p}><path d="M12 22s8-3.3 8-9.6V5.6L12 2.5 4 5.6v6.8C4 18.7 12 22 12 22Z" /><path d="m9 12 2.1 2.1L15.2 10" /></S>
export const IChart = (p) => <S {...p}><path d="M3 20h18" /><path d="M6.5 20v-6M11 20V8M15.5 20v-9M20 20V5" /></S>
export const IUsers = (p) => <S {...p}><circle cx="9.5" cy="8" r="3.5" /><path d="M2.5 20a7 7 0 0 1 14 0" /><path d="M17 5.2a3.5 3.5 0 0 1 0 6.6M18.5 20a6.9 6.9 0 0 0-2-4.9" /></S>
export const IBook = (p) => <S {...p}><path d="M4 4.5A2 2 0 0 1 6 2.5h13v15H6a2 2 0 0 0-2 2Z" /><path d="M4 19.5a2 2 0 0 0 2 2h13v-4" /></S>
export const IRocket = (p) => <S {...p}><path d="M12.5 2.5c3.8 1.4 6.4 5 6.6 9l.1 2.4-4 3.3-5.2.2-3.5-3.8.5-2.4A11.7 11.7 0 0 1 12.5 2.5Z" /><circle cx="13" cy="9" r="1.9" /><path d="M8.6 16.6c-1.6.6-2.4 2-2.6 4.4 2.4-.2 3.8-1 4.4-2.6" /></S>
export const ISpark = (p) => <S {...p}><path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5L3.5 11 10 9Z" /><path d="M19 3v3M17.5 4.5h3" /></S>
export const ITag = (p) => <S {...p}><path d="M12.6 2.5H21v8.4l-9.3 9.3a2 2 0 0 1-2.8 0l-5.6-5.6a2 2 0 0 1 0-2.8Z" /><circle cx="16.8" cy="6.8" r="1.4" /></S>
export const IGlobe = (p) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M3.2 10h17.6M3.2 14h17.6" /><path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z" /></S>
export const IBell = (p) => <S {...p}><path d="M18 8.6a6 6 0 1 0-12 0c0 5.1-2 6.6-2 6.6h16s-2-1.5-2-6.6Z" /><path d="M13.7 19a2 2 0 0 1-3.4 0" /></S>
export const IRoute = (p) => <S {...p}><circle cx="5.5" cy="5.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /><path d="M8 5.5h6.5a3.5 3.5 0 0 1 0 7h-5a3.5 3.5 0 0 0 0 7H16" /></S>
export const ICheck = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="m4 12.5 5 5L20 6.5" /></svg>
)
export const IArrow = ({ size = 17 }) => (
  <svg className="arw" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M4 12h15M13 6l6 6-6 6" /></svg>
)
export const IChevron = ({ cls = 'chev' }) => (
  <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="m6 9 6 6 6-6" /></svg>
)
export const ILeft = ({ size = 19 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M19 12H5M11 6l-6 6 6 6" /></svg>
)
export const IRight = ({ size = 19 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M5 12h14M13 6l6 6-6 6" /></svg>
)

/* ---- brand marks ----
   These break the no-fill rule on purpose. A brand mark is recognised by its
   silhouette, so an outlined approximation of the LinkedIn "in" or the
   Facebook "f" reads as a slightly wrong version of a logo everyone knows,
   which is worse than a filled one. The compromise: the container keeps the
   house stroke so the optical weight matches the icons beside it, and only
   the letterform inside is solid. Instagram needs no compromise — its own
   mark is an outline already. */
export const IInstagram = (p) => (
  <S {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
  </S>
)
export const ILinkedIn = (p) => (
  <S {...p}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <circle cx="7.6" cy="7.9" r="1.2" fill="currentColor" stroke="none" />
    <path d="M6.5 10.4h2.2v7.2H6.5z" fill="currentColor" stroke="none" />
    <path d="M10.7 17.6v-7.2h2.1v1a2.7 2.7 0 0 1 2.3-1.2c1.9 0 3 1.2 3 3.3v4.1h-2.2v-3.8c0-1-.4-1.7-1.3-1.7s-1.6.6-1.6 1.8v3.7Z"
          fill="currentColor" stroke="none" />
  </S>
)
export const IFacebook = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M13.2 20.4v-6.6h2.2l.4-2.6h-2.6V9.5c0-.75.3-1.2 1.3-1.2h1.4V6a18 18 0 0 0-2-.1c-2 0-3.3 1.2-3.3 3.3v1.9H8.5v2.6h2.1v6.6Z"
          fill="currentColor" stroke="none" />
  </S>
)
