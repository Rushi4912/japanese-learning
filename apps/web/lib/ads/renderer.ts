/**
 * Swappable ad network implementation.
 * To move from AdSense → Ezoic / Mediavine, replace this file only.
 */
import { isAdNetworkConfigured } from "./is-ad-network-configured";
import type { AdPlacement, AdRenderer } from "./types";

const ADSENSE_SLOT_IDS: Partial<Record<AdPlacement, string>> = {
  "in-content": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT,
  end: process.env.NEXT_PUBLIC_ADSENSE_SLOT_END,
  "tool-results": process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL_RESULTS,
};

function loadAdSenseScript(clientId: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("AdSense can only load in the browser"));
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-ad-network="adsense"]',
    );
    if (existing) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.adNetwork = "adsense";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load AdSense script"));
    document.head.appendChild(script);
  });
}

async function renderAdSense(
  placement: AdPlacement,
  container: HTMLElement,
): Promise<void> {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim();
  const slotId = ADSENSE_SLOT_IDS[placement]?.trim();

  if (!clientId || !slotId) {
    return;
  }

  await loadAdSenseScript(clientId);

  container.innerHTML = "";

  const ins = document.createElement("ins");
  ins.className = "adsbygoogle";
  ins.style.display = "block";
  ins.dataset.adClient = clientId;
  ins.dataset.adSlot = slotId;
  ins.dataset.adFormat = "auto";
  ins.dataset.fullWidthResponsive = "true";

  container.appendChild(ins);

  const w = window as Window & {
    adsbygoogle?: Array<Record<string, unknown>>;
  };
  w.adsbygoogle = w.adsbygoogle ?? [];
  w.adsbygoogle.push({});
}

const adsenseRenderer: AdRenderer = {
  renderAd(placement, container) {
    void renderAdSense(placement, container);
  },
  destroyAd(_placement, container) {
    container.innerHTML = "";
  },
};

/** No-op renderer used when no network is configured (placeholders handle display). */
const noopRenderer: AdRenderer = {
  renderAd() {},
};

export const adRenderer: AdRenderer = isAdNetworkConfigured()
  ? adsenseRenderer
  : noopRenderer;
