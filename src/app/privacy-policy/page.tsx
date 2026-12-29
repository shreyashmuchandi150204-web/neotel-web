import { redirect } from "next/navigation";

export default function PrivacyRedirect() {
  redirect("/about-company/privacy-policy");
}
