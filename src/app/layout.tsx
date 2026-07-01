'use client'

import "bootstrap/dist/css/bootstrap.min.css"
import React, { useEffect } from "react"
import "../styles/globals.css"
import Toast from "../componen/toast/Toast"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <html lang="en">
      <body>
        {children}
        <Toast />
      </body>
    </html>
  );
}