"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

/* The QR code is a data URL produced in the browser, so next/image cannot be used. */
/* eslint-disable @next/next/no-img-element */

/** QR for the address this app is actually served from (works on any host). */
export function HandoutQR({ size = 176 }: { size?: number }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    const url = window.location.origin + "/";
    QRCode.toDataURL(url, {
      margin: 1,
      width: 512,
      color: { dark: "#1e293b", light: "#ffffff" },
    })
      .then(setSrc)
      .catch(() => setSrc(""));
  }, []);

  if (!src)
    return (
      <div
        className="grid place-items-center text-sm text-stone-500"
        style={{ width: size, height: size }}
      >
        Making the QR code…
      </div>
    );

  return (
    <img
      src={src}
      alt="QR code that opens the app"
      width={size}
      height={size}
      className="mx-auto"
    />
  );
}
