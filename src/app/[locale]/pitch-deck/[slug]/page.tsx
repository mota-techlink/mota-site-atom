import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PitchDeckViewer } from "./pitch-deck-viewer";
import { PITCH_DECK_REGISTRY } from "@/config/pitch-decks";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug !== "ai-smart-cane") return {};
  const meta = PITCH_DECK_REGISTRY[slug];
  return { title: meta.title, description: meta.description };
}

export default async function PitchDeckPage({ params }: PageProps) {
  const { slug } = await params;

  // Check if deck exists in static registry
  const meta = PITCH_DECK_REGISTRY[slug];
  if (!meta) {
    notFound();
  }

  // Check authentication — allow public preview but restrict full access
  let isAuthenticated = false;
  let userRole: string | undefined;
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();
      userRole = profile?.role ?? undefined;
      if (profile && (profile.role === "admin" || profile.role === "staff")) {
        isAuthenticated = true;
      } else if (user) {
        // Logged-in user but not admin/staff — still "authenticated"
        isAuthenticated = true;
      }
    }
  } catch {
    // Not authenticated
  }

  return (
    <PitchDeckViewer
      slug={slug}
      meta={meta}
      isAuthenticated={isAuthenticated}
      userRole={userRole}
    />
  );
}

// Generate static params for known decks
export function generateStaticParams() {
  return Object.keys(PITCH_DECK_REGISTRY).map((slug) => ({ slug }));
}
