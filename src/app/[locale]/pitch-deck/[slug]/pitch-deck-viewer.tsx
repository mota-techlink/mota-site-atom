"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { TransitionType } from "@/components/pitch-deck";
import type { PitchDeckMeta, DeckAccess } from "@/config/pitch-decks";
import { DEFAULT_PREVIEW_SLIDES } from "@/config/pitch-decks";

// 动态导入 Deck 组件，禁用 SSR 以避免水合不匹配，并实现代码分割
const MarketIntelDeck = dynamic(
  () => import("@content/pitch-decks/mota-market-intel/deck").then(mod => mod.MarketIntelDeck),
  { loading: () => <LoadingSpinner /> }
);

const MarketDesignDeck = dynamic(
  () => import("@content/pitch-decks/market-design/deck").then(mod => mod.MarketDesignDeck),
  { loading: () => <LoadingSpinner /> }
);

const ElmsInvestorDeck = dynamic(
  () => import("@content/pitch-decks/elmsflow/deck").then(mod => mod.ElmsInvestorDeck),
  { loading: () => <LoadingSpinner /> }
);

const RfdmsDeck = dynamic(
  () => import("@content/pitch-decks/rfdms/deck").then(mod => mod.RfdmsDeck),
  { loading: () => <LoadingSpinner /> }
);

const SmartElevatorDeck = dynamic(
  () => import("@content/pitch-decks/smart-elevator/deck").then(mod => mod.SmartElevatorDeck),
  { loading: () => <LoadingSpinner /> }
);

const WaterfordDeck = dynamic(
  () => import("@content/pitch-decks/waterford/deck").then(mod => mod.WaterfoldDeck),
  { loading: () => <LoadingSpinner /> }
);

const IrelandGatewayDeck = dynamic(
  () => import("@content/pitch-decks/ireland-gateway/deck").then(mod => mod.IrelandGatewayDeck),
  { loading: () => <LoadingSpinner /> }
);

const MotaTechLinkDeck = dynamic(
  () => import("@content/pitch-decks/mota-tech-link/deck").then(mod => mod.MotaTechLinkDeck),
  { loading: () => <LoadingSpinner /> }
);

const AiSmartCaneDeck = dynamic(
  () => import("@content/pitch-decks/ai-smart-cane/deck").then(mod => mod.AiSmartCaneDeck),
  { loading: () => <LoadingSpinner /> }
);

function LoadingSpinner() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-black">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );
}

interface PitchDeckViewerProps {
  slug: string;
  meta: PitchDeckMeta;
  isAuthenticated: boolean;
  userRole?: string;
}

// Client component that renders the correct deck based on slug
export function PitchDeckViewer({ slug, meta, isAuthenticated, userRole }: PitchDeckViewerProps) {
  const transition = (meta.defaultTransition || "slide") as TransitionType;
  const access = (meta.access ?? "admin") as DeckAccess;
  const preview = meta.previewSlides ?? DEFAULT_PREVIEW_SLIDES;

  // Deck component registry (client-side)
  switch (slug) {
    case "mota-market-intel":
      return (
        <MarketIntelDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "market-design":
      return (
        <MarketDesignDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );    
    case "elmsflow":
      return (
        <ElmsInvestorDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "rfdms":
      return (
        <RfdmsDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "smart-elevator":
      return (
        <SmartElevatorDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "waterford":
      return (
        <WaterfordDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "ireland-gateway":
      return (
        <IrelandGatewayDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "mota-tech-link":
      return (
        <MotaTechLinkDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    case "ai-smart-cane":
      return (
        <AiSmartCaneDeck
          access={access}
          previewSlides={preview}
          isAuthenticated={isAuthenticated}
          userRole={userRole}
        />
      );
    default:
      return (
        <div className="w-full h-full flex items-center justify-center text-white">
          <p>Deck not found: {slug}</p>
        </div>
      );
  }
}
