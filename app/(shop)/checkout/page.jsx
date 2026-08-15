// app/(shop)/checkout/page.jsx

import { createClient } from "@/lib/utils/supabase/server";
import { redirect } from "next/navigation";
import CheckoutClientPage from "./CheckoutClientPage";

export default async function CheckoutPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If no user is logged in, redirect them away.
  if (!user) {
    redirect("/login?redirect=/checkout");
  }

  // If they are logged in, pass the user object down to the interactive client page.
  return <CheckoutClientPage user={user} />;
}
