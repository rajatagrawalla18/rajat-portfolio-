import type { ScrollSmoother } from "gsap/ScrollSmoother";

let smootherInstance: ScrollSmoother | null = null;

export const getSmoother = () => smootherInstance;

export const setSmoother = (instance: ScrollSmoother | null) => {
  smootherInstance = instance;
};
