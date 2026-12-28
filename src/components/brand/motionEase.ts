import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

export const easeOut = CustomEase.create("dna-out", "M0,0 C0.22,1 0.36,1 1,1");
export const easeIn = CustomEase.create("dna-in", "M0,0 C0.4,0 1,1 1,1");
