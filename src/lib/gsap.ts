"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const STILL = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
