import fujifilm from "../../assets/Fujifilm.png";
import fujifilm1 from "../../assets/Fujifilm1.png";
import fujifilm3 from "../../assets/Fujifilm3.png";
import fujifilm4 from "../../assets/Fujifilm4.png";

import google from "../../assets/Google.png";
import google2 from "../../assets/Google2.png";
import google3 from "../../assets/Google3.png";
import google4 from "../../assets/Google4.png";

import keychron1 from "../../assets/Keychron1.png";
import keychron2 from "../../assets/Keychron2.png";
import keychron3 from "../../assets/Keychron3.png";

import macbook1 from "../../assets/MacBook1.png";
import macbook2 from "../../assets/MacBook2.png";

import nothing from "../../assets/Nothing.png";
import nothing1 from "../../assets/Nothing1.png";
import nothing2 from "../../assets/Nothing2.png";

import sonos from "../../assets/Sonos.png";
import sonos2 from "../../assets/Sonos2.png";
import sonos3 from "../../assets/Sonos3.png";

const bundledMatchers = [
  { keywords: ["nothing"], images: [nothing, nothing1, nothing2] },
  { keywords: ["macbook air"], images: [macbook1, macbook2] },
  { keywords: ["sonos"], images: [sonos, sonos2, sonos3] },
  { keywords: ["pixel watch"], images: [google, google2, google3, google4] },
  { keywords: ["fujifilm"], images: [fujifilm, fujifilm1, fujifilm3, fujifilm4] },
  { keywords: ["keychron"], images: [keychron1, keychron2, keychron3] },
];

export function getBundledProductImages(name) {
  if (!name) return null;
  const lower = String(name).toLowerCase();
  const match = bundledMatchers.find(({ keywords }) =>
    keywords.some((kw) => lower.includes(kw))
  );
  return match ? match.images : null;
}
