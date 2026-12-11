/* ------------------------------------------------------------------
   HERO SHOWCASE DATA — the images that cycle in the homepage hero.
   Shipped defaults; the Image Manager page (image-manager.html) can
   add/remove/reorder these in the browser (localStorage key
   "bitmap-hero"), then export this file to publish changes.

   src    — path relative to the site root
   caption— short line shown on the slide (also used as alt text)
   ------------------------------------------------------------------ */
window.BITMAP_HERO = {
  interval: 5200,
  images: [
    { src: "assets/img/showcase/basler/pcb-1-small.webp", caption: "Fine-pitch circuit inspection on flexible PCBs" },
    { src: "assets/img/showcase/hikrobot/semiconductor-integrated-circuit-chip-appearance-inspection.jpg", caption: "Chip appearance checks — pin pitch, count and coplanarity" },
    { src: "assets/img/showcase/basler/tdi-based-wafer-surface-inspection.webp", caption: "High-speed wafer surface defect inspection" },
    { src: "assets/img/showcase/basler/car-paint-3200x1800.webp", caption: "Surface and paint inspection in automotive finishing" },
    { src: "assets/img/showcase/basler/battery-inspection-stacking.webp", caption: "Electrode and stacking checks in battery cell assembly" },
    { src: "assets/img/showcase/basler/industry-applications-robotics-draft01.webp", caption: "Vision-guided robotics — robots that see before they move" },
    { src: "assets/img/showcase/basler/bin-picking.webp", caption: "AI bin picking with 3D grasp-point detection" },
    { src: "assets/img/showcase/hikrobot/logistics-automatic-cargo-sensing-dws.png", caption: "DWS stations — every parcel weighed, measured and read" },
    { src: "assets/img/showcase/basler/industry-applications-mls-pharmaceutical-industr.webp", caption: "Blister and carton checks on pharmaceutical lines" },
    { src: "assets/img/showcase/basler/industry-applications-food-beverage-industry.webp", caption: "Fill, seal and label inspection at bottling speed" },
    { src: "assets/img/showcase/hikrobot/fpd-display-screen-defect-detection.jpg", caption: "Display glass inspection — cracks, edge damage, mura" },
    { src: "assets/img/showcase/basler/amr-and-agv-in-warehouse-logistics.webp", caption: "3D vision keeps warehouse robots moving" }
  ]
};
