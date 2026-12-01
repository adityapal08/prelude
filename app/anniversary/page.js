import AnniversaryExperience from "@/components/anniversary/AnniversaryExperience";
import { ANNIVERSARY_INFO } from "@/lib/preludeData";

export const metadata = {
  title: "18th Year Anniversary | PRELUDE – Guitar Institute",
  description: `18 YEARS OF MUSIC. ONE BEAUTIFUL JOURNEY. Celebrate PRELUDE's 18th Year Anniversary on 02 January 2027 at ${ANNIVERSARY_INFO.venueFull}.`,
  openGraph: {
    title: "PRELUDE – 18th Year Anniversary | 02 January 2027",
    description:
      "18 years of passion, dedication, music, and unforgettable memories at PRELUDE – Guitar Institute.",
    type: "website",
    locale: "en_IN",
  },
};

export default function AnniversaryPage() {
  return <AnniversaryExperience />;
}
