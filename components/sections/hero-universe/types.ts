import React from "react";

export interface UniverseProduct {
  id: string;
  name: string;
  badge: string;
  tag: string;
  role: string;
  description: string;
  route: string;
  iconName: "radio" | "layers" | "clock" | "shopping-cart";
  positionClass: string;
  conduitPath: string; // SVG path definition
}

export const UNIVERSE_PRODUCTS: UniverseProduct[] = [
  {
    id: "caltrack",
    name: "CALTRACK",
    badge: "OPERATIONS DOMAIN",
    tag: "#01",
    role: "Operations & Fleet",
    description:
      "CALTRACK is an end-to-end platform for managing field operations, automated timesheets, and payroll compliance. Built for enterprises with distributed workforces.",
    route: "/products/caltrack",
    iconName: "radio",
    positionClass: "top-2.5 left-2.5 sm:top-5 sm:left-5",
    conduitPath: "M 105 52 C 140 100, 160 160, 200 200",
  },
  {
    id: "calbuy",
    name: "CALBUY",
    badge: "PROCUREMENT DOMAIN",
    tag: "#02",
    role: "Procurement & SCM",
    description:
      "CalBuy automates the entire industrial procurement lifecycle from engineering drawing intake to final purchase order execution. Powered by OCR drawing analysis, multi-vendor quote comparison, and automated PO generation.",
    route: "/products/calbuy",
    iconName: "layers",
    positionClass: "top-2.5 right-2.5 sm:top-5 sm:right-5",
    conduitPath: "M 395 52 C 360 100, 340 160, 300 200",
  },
  {
    id: "caltims",
    name: "CALTIMS",
    badge: "WORKFORCE DOMAIN",
    tag: "#03",
    role: "Workforce & Pay",
    description:
      "Our core timesheet and payroll automation engine. CalTIMS bridges the gap between daily work logs and month-end payroll by calculating leaves, task allocations, and tax deductions automatically.",
    route: "/products/caltims",
    iconName: "clock",
    positionClass: "bottom-2.5 left-2.5 sm:bottom-5 sm:left-5",
    conduitPath: "M 105 448 C 140 400, 160 340, 200 300",
  },
  {
    id: "calcart",
    name: "CALCART",
    badge: "COMMERCE DOMAIN",
    tag: "#04",
    role: "Digital Commerce",
    description:
      "A multi-tenant, modular commerce platform that enables businesses to manage online stores, product catalogues, inventory, orders, payments, shipping, GST and customer experiences.",
    route: "/products/calcart",
    iconName: "shopping-cart",
    positionClass: "bottom-2.5 right-2.5 sm:bottom-5 sm:right-5",
    conduitPath: "M 395 448 C 360 400, 340 340, 300 300",
  },
];

