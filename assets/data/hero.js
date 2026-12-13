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
    { src: "assets/img/showcase/hikrobot/semiconductor-integrated-circuit-pcb-printed-circuit-detection.jpg", caption: "PCB inspection — traces, pads and component presence on dense boards" },
    { src: "assets/img/showcase/hikrobot/semiconductor-integrated-circuit-chip-appearance-inspection.jpg", caption: "Chip appearance checks — pin pitch, count and coplanarity" },
    { src: "assets/img/showcase/hikrobot/semiconductor-integrated-circuit-electronic-component-appearance-inspection.jpg", caption: "Electronic component appearance inspection in electronics assembly" },
    { src: "assets/img/showcase/hikrobot/electronics-electronic-defect-detection.jpg", caption: "Deep-learning OK / NG verdicts on electronic component defects" },
    { src: "assets/img/showcase/hikrobot/electronics-vision-positioning-guidance.jpg", caption: "Vision-guided robotics — cameras that guide the arm before it moves" },
    { src: "assets/img/showcase/hikrobot/fpd-display-lcd-aoi-visual-inspection.jpg", caption: "Automated optical inspection of smartphone displays" },
    { src: "assets/img/showcase/hikrobot/fpd-display-screen-defect-detection.jpg", caption: "Display glass inspection — cracks, edge damage, mura" },
    { src: "assets/img/showcase/hikrobot/fpd-display-display-screen-production-management-code-readin.jpg", caption: "Code reading and traceability in display panel production" },
    { src: "assets/img/showcase/hikrobot/electronics-code-system-identification.jpg", caption: "Component code identification through phone assembly — glass, FPC, connectors" },
    { src: "assets/img/showcase/hikrobot/logistics-automatic-cargo-sensing-dws.png", caption: "DWS stations — every parcel weighed, measured and read" },
    { src: "assets/img/showcase/hikrobot/logistics-logistics-perception.jpg", caption: "Parcel code reading in-line on the sorter conveyor" },
    { src: "assets/img/showcase/hikrobot/logistics-visual-tracking-management.jpg", caption: "Logistics tracking management — from arrival scan to sortation" }
  ]
};
