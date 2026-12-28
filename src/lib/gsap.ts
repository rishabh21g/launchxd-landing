"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const STILL = "(prefers-reduced-motion: reduce)";

export { gsap, useGSAP };
