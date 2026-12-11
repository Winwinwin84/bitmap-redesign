/* Bitmap Engineering — Product catalogue data
   Single source of truth for the shop (products.html), product pages (product.html)
   and the admin studio (admin.html). Hikrobot area-scan entries and product images
   were generated from hikrobotics.com public product APIs on 2026-12-11 (image usage
   per distributor permission). To publish admin changes: Export catalog.js from
   admin.html and replace this file. */
window.BITMAP_CATALOG = {
  "version": 3,
  "updatedAt": "2026-12-11",
  "tabs": [
    {
      "id": "cameras",
      "label": "Cameras",
      "blurb": "Industrial area, line-scan and smart cameras — the full Basler range plus Hikrobot."
    },
    {
      "id": "lenses",
      "label": "Lenses",
      "blurb": "Fixed and motorised machine-vision lenses, matched to sensor format and working distance."
    },
    {
      "id": "lighting",
      "label": "Lighting",
      "blurb": "Bar, ring and dome lights with controllers — the part of vision everyone underestimates."
    },
    {
      "id": "acquisition",
      "label": "Acquisition Cards",
      "blurb": "Frame grabbers and interface cards for Camera Link, CoaXPress and 10GigE."
    },
    {
      "id": "accessories",
      "label": "Accessories",
      "blurb": "Cables, stands, filters and the small parts that keep a line running."
    },
    {
      "id": "software",
      "label": "Software",
      "blurb": "Vision software and SDKs — from turnkey inspection runtime to developer libraries."
    }
  ],
  "subcategories": {
    "cameras": [
      "Area Scan Cameras",
      "Line Scan Cameras",
      "Smart Cameras"
    ],
    "lenses": [
      "Fixed Focal Length",
      "Motorised Zoom"
    ],
    "lighting": [
      "Bar Lights",
      "Ring Lights",
      "Dome Lights",
      "Controllers & Power"
    ],
    "acquisition": [
      "Frame Grabbers",
      "Interfaces"
    ],
    "accessories": [
      "Cables",
      "Stands & Mounts",
      "Filters & Optics"
    ],
    "software": [
      "Vision Software",
      "SDKs"
    ]
  },
  "filterGroups": [
    "Brand",
    "Product Type",
    "Interface",
    "Light Type",
    "Colour",
    "Mount",
    "Shutter",
    "Ingress Rating"
  ],
  "cardAttributes": [
    "Product Type",
    "Interface",
    "Light Type",
    "Colour",
    "Mount",
    "Resolution",
    "Max Frame Rate"
  ],
  "products": [
    {
      "id": "basler-ace2-a2503-20gm",
      "name": "ace 2 A2503-20gm",
      "brand": "Basler",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "Basler partner",
      "price": "",
      "art": "camera",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2.3 MP",
        "Sensor": "Sony Pregius",
        "Max Frame Rate": "22 fps"
      },
      "description": "The workhorse of factory GigE vision. ace 2 pairs a proven Sony Pregius sensor with Basler's day-of-life tooling — the camera we install most often when a line needs stable, long-life inspection.",
      "pros": [
        "Proven GigE stability over long cable runs",
        "Long Basler availability window — spares for years",
        "PoE-capable: one cable to the camera"
      ],
      "cons": [
        "Needs a PoE+ switch port or separate power",
        "GigE bandwidth limits frame rate at full resolution"
      ]
    },
    {
      "id": "basler-ace2-a1920-25uc",
      "name": "ace 2 A1920-25uc",
      "brand": "Basler",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "Basler partner",
      "price": "",
      "art": "camera",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "1.9 MP",
        "Sensor": "Sony Pregius",
        "Max Frame Rate": "25 fps"
      },
      "description": "Compact USB3 area-scan camera for bench work and compact stations where a network drop is inconvenient. Plug in, calibrate, inspect.",
      "pros": [
        "High frame rate at 1080p-class resolution",
        "No network configuration — plug and inspect",
        "Small C-mount body fits tight heads"
      ],
      "cons": [
        "USB3 cable runs limited to ~5 m active",
        "Cable routing needs strain relief on moving axes"
      ]
    },
    {
      "id": "basler-dart-daa2500-14uc",
      "name": "dart daA2500-14uc",
      "brand": "Basler",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "Basler partner",
      "price": "",
      "art": "camera",
      "attributes": {
        "Product Type": "Board Camera",
        "Interface": "USB3 Vision",
        "Resolution": "2.3 MP",
        "Sensor": "Sony Pregius",
        "Max Frame Rate": "14 fps"
      },
      "description": "Palm-sized board camera for embedded and space-constrained designs. Solder-ready board format with the same Pylon software stack as every Basler camera.",
      "pros": [
        "Smallest Basler footprint — fits inside enclosures",
        "Very low power draw",
        "Same Pylon SDK as full-size cameras"
      ],
      "cons": [
        "Board format needs a carrier or custom mount",
        "S-mount lenses only — smaller lens selection"
      ]
    },
    {
      "id": "basler-racer2-pro-hs",
      "name": "racer 2 Pro HS",
      "brand": "Basler",
      "tab": "cameras",
      "sub": "Line Scan Cameras",
      "badge": "Basler partner",
      "price": "",
      "art": "camera",
      "attributes": {
        "Product Type": "Line Scan Camera",
        "Interface": "Camera Link HS",
        "Resolution": "4K (4096 px)",
        "Sensor": "TDI line sensor",
        "Max Line Rate": "28 kHz"
      },
      "description": "High-speed line-scan camera for web, PCB and label inspection. True TDI sensitivity keeps exposure short even at production line speeds.",
      "pros": [
        "4K TDI sensitivity at high line rates",
        "Camera Link HS keeps data integrity at speed",
        "Ideal for continuous web and moving parts"
      ],
      "cons": [
        "Requires a compatible frame grabber",
        "Needs careful lighting for line-scan uniformity"
      ]
    },
    {
      "id": "basler-boost-x165-lc",
      "name": "boost X165-LC",
      "brand": "Basler",
      "tab": "cameras",
      "sub": "Smart Cameras",
      "badge": "Basler partner",
      "price": "",
      "art": "camera",
      "attributes": {
        "Product Type": "Smart Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "On-camera processing": "Yes (Linux runtime)",
        "I/O": "4 in / 4 out"
      },
      "description": "Smart camera with on-board processing — run the whole inspection inside the camera and report pass/fail over the network. No industrial PC required.",
      "pros": [
        "No IPC needed — processing runs on the camera",
        "Full Linux inside: run your own algorithms",
        "Hardware I/O triggers directly on the line"
      ],
      "cons": [
        "Heavier algorithms need careful CPU budgeting",
        "On-camera UI is slower than desktop tooling"
      ]
    },
    {
      "id": "hikrobot-mml2-hd125-12mp",
      "name": "MML2-HD125-12MP",
      "brand": "Hikrobot",
      "tab": "lenses",
      "sub": "Fixed Focal Length",
      "badge": "",
      "price": "",
      "art": "lens",
      "attributes": {
        "Product Type": "Fixed Focal Lens",
        "Mount": "CS",
        "Resolution": "12 MP",
        "Focal Length": "12 mm",
        "Format": "2/3\""
      },
      "description": "12 MP-corrected fixed focal lens for high-resolution area-scan setups. Low distortion, locked focus — set it once and forget it."
    },
    {
      "id": "hikrobot-mml3-hd162-5mp",
      "name": "MML3-HD162-5MP",
      "brand": "Hikrobot",
      "tab": "lenses",
      "sub": "Fixed Focal Length",
      "badge": "",
      "price": "",
      "art": "lens",
      "attributes": {
        "Product Type": "Fixed Focal Lens",
        "Mount": "CS",
        "Resolution": "5 MP",
        "Focal Length": "16 mm",
        "Format": "2/3\""
      },
      "description": "Mid-tele fixed lens for 5 MP cameras on medium working distances — a common fit for label and assembly verification."
    },
    {
      "id": "hikrobot-hf-h2824-12mp",
      "name": "HF-H2824-12MP",
      "brand": "Hikrobot",
      "tab": "lenses",
      "sub": "Motorised Zoom",
      "badge": "",
      "price": "",
      "art": "lens",
      "attributes": {
        "Product Type": "Motorised Lens",
        "Mount": "CS",
        "Resolution": "12 MP",
        "Focal Length": "28–24 mm",
        "Control": "Step motor (LVDS)"
      },
      "description": "Motorised zoom lens for cells that inspect multiple product variants. Recall focus and zoom per recipe from software — no operator touching the lens."
    },
    {
      "id": "moritex-mbl440r-bar",
      "name": "MBL-440R Bar Light",
      "brand": "Moritex",
      "tab": "lighting",
      "sub": "Bar Lights",
      "badge": "",
      "price": "",
      "art": "bar",
      "attributes": {
        "Product Type": "Bar Light",
        "Light Type": "Bar Light",
        "Colour": "Red",
        "Width": "440 mm",
        "Protection": "IP65"
      },
      "description": "Wide red bar light for darkfield-ish edge and scratch detection on flat parts. 440 mm field covers most conveyor widths in one pass.",
      "pros": [
        "Uniform output across the full 440 mm",
        "IP65 survives washdown lines",
        "Red wavelength cuts through ambient light with filters"
      ],
      "cons": [
        "Needs a controller and diffuser for specular parts"
      ]
    },
    {
      "id": "moritex-irs160-ring",
      "name": "IRS-160 Ring Light",
      "brand": "Moritex",
      "tab": "lighting",
      "sub": "Ring Lights",
      "badge": "",
      "price": "",
      "art": "ring",
      "attributes": {
        "Product Type": "Ring Light",
        "Light Type": "Ring Light",
        "Colour": "White",
        "Diameter": "160 mm",
        "Segments": "4-quadrant"
      },
      "description": "The classic on-axis ring light for code reading and assembly checks. Four independently dimmable quadrants let you shape shadows to reveal embossed marks.",
      "pros": [
        "Quadrant control shapes shadows on demand",
        "Fits standard C-mount filter rings"
      ],
      "cons": [
        "On-axis lighting washes out glossy defects — pair with a dome for those"
      ]
    },
    {
      "id": "bitmap-dome300-diffuse",
      "name": "Dome Light 300 Diffuse",
      "brand": "Bitmap Select",
      "tab": "lighting",
      "sub": "Dome Lights",
      "badge": "",
      "price": "",
      "art": "dome",
      "attributes": {
        "Product Type": "Dome Light",
        "Light Type": "Dome Light",
        "Colour": "White",
        "Diameter": "300 mm",
        "Port": "C-mount"
      },
      "description": "Fully diffuse dome for glossy, curved or reflective surfaces — the fix when bar and ring lights just produce glare.",
      "pros": [
        "Kills specular glare on curved parts",
        "Even illumination for OCR on shiny packaging"
      ],
      "cons": [
        "Bulkier than a ring light in tight heads"
      ]
    },
    {
      "id": "bitmap-lc4d-controller",
      "name": "LC-4D Lighting Controller",
      "brand": "Bitmap Select",
      "tab": "lighting",
      "sub": "Controllers & Power",
      "badge": "",
      "price": "",
      "art": "controller",
      "attributes": {
        "Product Type": "Light Controller",
        "Light Type": "Controller",
        "Channels": "4",
        "Triggering": "Hardware strobe",
        "Input": "24 VDC"
      },
      "description": "Four-channel digital controller with hardware strobing — fire the lights exactly on the camera's exposure window to double effective brightness without heat.",
      "pros": [
        "Hardware strobe extends LED life and brightness",
        "Per-channel dimming saved in profiles"
      ],
      "cons": [
        "DIN-rail space and 24 V supply required"
      ]
    },
    {
      "id": "bitmap-fg-10ge",
      "name": "10GigE Vision Frame Grabber",
      "brand": "Bitmap Select",
      "tab": "acquisition",
      "sub": "Frame Grabbers",
      "badge": "",
      "price": "",
      "art": "grabber",
      "attributes": {
        "Product Type": "Frame Grabber",
        "Interface": "10GigE",
        "Bus": "PCIe x4",
        "Ports": "2 × SFP+",
        "Optimisation": "Filtering & DMA"
      },
      "description": "Dual-port 10GigE PCIe card with on-card packet filtering — pulls full bandwidth from modern Basler 10G cameras without loading the CPU.",
      "pros": [
        "Full 10Gbps per port, two cameras per card",
        "On-card filtering keeps CPU free for algorithms"
      ],
      "cons": [
        "Needs an open PCIe x4 slot in the IPC"
      ]
    },
    {
      "id": "bitmap-fg-clhs",
      "name": "Camera Link HS Frame Grabber",
      "brand": "Bitmap Select",
      "tab": "acquisition",
      "sub": "Frame Grabbers",
      "badge": "",
      "price": "",
      "art": "grabber",
      "attributes": {
        "Product Type": "Frame Grabber",
        "Interface": "Camera Link HS",
        "Bus": "PCIe x8",
        "Ports": "1 × SFP+"
      },
      "description": "CLHS acquisition card matched to Basler racer line-scan cameras — deterministic capture at line rates that USB and standard GigE cannot hold.",
      "pros": [
        "Deterministic capture for line-scan",
        "Fibre runs up to 100 m between camera and IPC"
      ],
      "cons": [
        "CLHS cameras and grabbers cost more than GigE equivalents"
      ]
    },
    {
      "id": "bitmap-visionstudio-runtime",
      "name": "Vision Studio Runtime",
      "brand": "Bitmap Select",
      "tab": "software",
      "sub": "Vision Software",
      "badge": "Built in KL",
      "price": "",
      "art": "software",
      "attributes": {
        "Product Type": "Vision Software",
        "Licence": "Per PC (dongle or soft)",
        "Runtime": "Windows 10/11 64-bit",
        "Support": "Malaysian engineers"
      },
      "description": "Turnkey inspection runtime configured by Bitmap for your station: recipes, camera control, tools, logging and PLC handshakes — operator UI included.",
      "pros": [
        "Configured for your line, not a generic toolbox",
        "Direct support from the engineers who integrate it"
      ],
      "cons": [
        "Custom tooling beyond the standard set is a paid change"
      ]
    },
    {
      "id": "bitmap-vision-sdk",
      "name": "Bitmap Vision SDK (C++/.NET)",
      "brand": "Bitmap Select",
      "tab": "software",
      "sub": "SDKs",
      "badge": "",
      "price": "",
      "art": "software",
      "attributes": {
        "Product Type": "SDK",
        "Licence": "Per developer seat",
        "Runtime": "Windows / Linux",
        "Bindings": "C++ and .NET"
      },
      "description": "Developer library for teams building their own vision applications — camera abstraction, calibration, pattern matching and measurement primitives without re-solving GigE plumbing.",
      "pros": [
        "Clean C++ and .NET APIs",
        "Hides camera-vendor plumbing"
      ],
      "cons": [
        "No GUI — you bring the application shell"
      ]
    },
    {
      "id": "bitmap-cable-gige-m12-5m",
      "name": "GigE Camera Cable CAT6A M12 — 5 m",
      "brand": "Bitmap Select",
      "tab": "accessories",
      "sub": "Cables",
      "badge": "",
      "price": "RM 185.00",
      "art": "cable",
      "attributes": {
        "Product Type": "Camera Cable",
        "Interface": "GigE (CAT6A)",
        "Length": "5 m",
        "Connector": "M12 X-coded",
        "Rating": "Drag-chain"
      },
      "description": "Shielded CAT6A camera cable with M12 X-coded connectors, rated for continuous flex in drag chains. The failure rate of a vision line is a cable statistic — buy the right one.",
      "pros": [
        "Drag-chain rated for moving axes",
        "M12 X-coded keeps GigE at full bandwidth"
      ],
      "cons": ""
    },
    {
      "id": "bitmap-stand-cs60",
      "name": "Camera Stand CS-60",
      "brand": "Bitmap Select",
      "tab": "accessories",
      "sub": "Stands & Mounts",
      "badge": "",
      "price": "RM 420.00",
      "art": "stand",
      "attributes": {
        "Product Type": "Camera Stand",
        "Mount": "C-mount camera",
        "Travel": "600 mm vertical",
        "Base": "400 × 200 mm plate"
      },
      "description": "Rigid aluminium stand for bench and inline camera positioning — coarse height, fine focus slide, and lock knobs that actually hold under vibration.",
      "pros": [
        "Holds alignment under conveyor vibration",
        "Quick-release plate for lens swaps"
      ],
      "cons": [
        "Bench footprint larger than profile-friction arm mounts"
      ]
    },
    {
      "id": "bitmap-filter-set-cir",
      "name": "Optical Filter Set — Clear / IR-pass",
      "brand": "Bitmap Select",
      "tab": "accessories",
      "sub": "Filters & Optics",
      "badge": "",
      "price": "RM 240.00",
      "art": "filter",
      "attributes": {
        "Product Type": "Lens Filter",
        "Mount": "C-mount thread set",
        "Contents": "Clear, IR-pass 715 nm, polariser pair"
      },
      "description": "The filter kit every vision drawer needs: block ambient light, kill reflections with cross-polarisation, and see through inks with IR-pass.",
      "pros": [
        "Cross-polarisers solve 80% of glare problems",
        "Full C-mount thread range in one kit"
      ],
      "cons": ""
    },
    {
      "id": "hikrobot-mv-ct0mg0004-g-nn-nn",
      "name": "MV-CT0MG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mg0004-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7830",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "0.4 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "6.9 μm × 6.9 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "200.5 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 0.4 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209593&appId=OR:wt.content.ApplicationData:603209711"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587776&appId=OR:wt.content.ApplicationData:698587793"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0004-g-nn-nn",
      "name": "MV-CT0CG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cg0004-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7829",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "0.4 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "6.9 μm × 6.9 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "200.5 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 0.4 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209593&appId=OR:wt.content.ApplicationData:603209711"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587776&appId=OR:wt.content.ApplicationData:698587793"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0004-g-nn-nn",
      "name": "MV-CT1CG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cg0004-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7914",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "0.4 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "6.9 μm × 6.9 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "200.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 0.4 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209593&appId=OR:wt.content.ApplicationData:603209711"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587776&appId=OR:wt.content.ApplicationData:698587793"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0004-g-nn-nn",
      "name": "MV-CT1MG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mg0004-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7916",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "0.4 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "6.9 μm × 6.9 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "200.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 0.4 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209593&appId=OR:wt.content.ApplicationData:603209711"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587776&appId=OR:wt.content.ApplicationData:698587793"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0004-g-nn-nn",
      "name": "MV-CT2MG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0004-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7915",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "0.4 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "6.9 μm × 6.9 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "200.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 0.4 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209593&appId=OR:wt.content.ApplicationData:603209711"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587776&appId=OR:wt.content.ApplicationData:698587793"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0004-g-nn-nn",
      "name": "MV-CT2CG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0004-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7917",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "0.4 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "6.9 μm × 6.9 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "200.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 0.4 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209593&appId=OR:wt.content.ApplicationData:603209711"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587776&appId=OR:wt.content.ApplicationData:698587793"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0016-g-nn-nn",
      "name": "MV-CT0MG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mg0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7832",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "78.2 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588056&appId=OR:wt.content.ApplicationData:698588073"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209739&appId=OR:wt.content.ApplicationData:603209757"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0016-g-nn-nn",
      "name": "MV-CT0CG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cg0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7831",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "78.2 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588056&appId=OR:wt.content.ApplicationData:698588073"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209739&appId=OR:wt.content.ApplicationData:603209757"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0016-g-nn-nn",
      "name": "MV-CT0MU0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mu0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7864",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "1.6 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "249 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586276&appId=OR:wt.content.ApplicationData:698586293"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:645333516&appId=OR:wt.content.ApplicationData:645333529"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0016-g-nn-nn",
      "name": "MV-CT0CU0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cu0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7863",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "1.6 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "249 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586276&appId=OR:wt.content.ApplicationData:698586293"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:645333516&appId=OR:wt.content.ApplicationData:645333529"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0016-g-nn-nn",
      "name": "MV-CT1MG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mg0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7920",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "78.2 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588056&appId=OR:wt.content.ApplicationData:698588073"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209739&appId=OR:wt.content.ApplicationData:603209757"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0016-g-nn-nn",
      "name": "MV-CT1CG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cg0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7919",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "78.2 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588056&appId=OR:wt.content.ApplicationData:698588073"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209739&appId=OR:wt.content.ApplicationData:603209757"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0016-g-nn-nn",
      "name": "MV-CT2MG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7918",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "78.2 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588056&appId=OR:wt.content.ApplicationData:698588073"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209739&appId=OR:wt.content.ApplicationData:603209757"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0016-g-nn-nn",
      "name": "MV-CT2CG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0016-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7921",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "1.6 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.9\"",
        "Max Frame Rate": "78.2 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 1.6 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588056&appId=OR:wt.content.ApplicationData:698588073"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209739&appId=OR:wt.content.ApplicationData:603209757"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0020-g-nn-nn",
      "name": "MV-CT0MG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mg0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7833",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "60.3 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 2 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588016&appId=OR:wt.content.ApplicationData:698588033"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209785&appId=OR:wt.content.ApplicationData:603210003"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0020-g-nn-nn",
      "name": "MV-CT0CG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cg0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7834",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "60.3 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 2 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588016&appId=OR:wt.content.ApplicationData:698588033"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209785&appId=OR:wt.content.ApplicationData:603210003"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0020-g-nn-nn",
      "name": "MV-CT0MU0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mu0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7866",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "2 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "180.1 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 2 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586516&appId=OR:wt.content.ApplicationData:698586533"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:645333535&appId=OR:wt.content.ApplicationData:645333548"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0020-g-nn-nn",
      "name": "MV-CT0CU0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cu0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7865",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "2 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "180.1 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 2 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586516&appId=OR:wt.content.ApplicationData:698586533"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:645333535&appId=OR:wt.content.ApplicationData:645333548"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0020-g-nn-nn",
      "name": "MV-CT1MG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mg0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7922",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "60.3 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 2 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588016&appId=OR:wt.content.ApplicationData:698588033"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209785&appId=OR:wt.content.ApplicationData:603210003"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0020-g-nn-nn",
      "name": "MV-CT1CG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cg0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7923",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "60.3 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 2 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588016&appId=OR:wt.content.ApplicationData:698588033"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209785&appId=OR:wt.content.ApplicationData:603210003"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0020-g-nn-nn",
      "name": "MV-CT2MG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7925",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "60.3 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 2 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588016&appId=OR:wt.content.ApplicationData:698588033"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209785&appId=OR:wt.content.ApplicationData:603210003"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0020-g-nn-nn",
      "name": "MV-CT2CG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0020-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7924",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "2 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/2.53\"",
        "Max Frame Rate": "60.3 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 2 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588016&appId=OR:wt.content.ApplicationData:698588033"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603209785&appId=OR:wt.content.ApplicationData:603210003"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0032-g-nn-nn",
      "name": "MV-CT0MG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mg0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7650",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0032-g-nn-nn",
      "name": "MV-CT0CG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cg0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7651",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0032-g-nn-nn",
      "name": "MV-CT0MU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mu0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7868",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "104.8 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336270&appId=OR:wt.content.ApplicationData:616336283"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586556&appId=OR:wt.content.ApplicationData:698586573"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0032-g-nn-nn",
      "name": "MV-CT0CU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cu0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7867",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "104.8 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336270&appId=OR:wt.content.ApplicationData:616336283"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586556&appId=OR:wt.content.ApplicationData:698586573"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0032-g-nn-nn",
      "name": "MV-CT1MG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mg0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7733",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0032-g-nn-nn",
      "name": "MV-CT1CG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cg0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7734",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mu0032-g-nn-nn",
      "name": "MV-CT1MU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mu0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7927",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "104.8 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336270&appId=OR:wt.content.ApplicationData:616336283"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586556&appId=OR:wt.content.ApplicationData:698586573"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cu0032-g-nn-nn",
      "name": "MV-CT1CU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cu0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7926",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "104.8 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336270&appId=OR:wt.content.ApplicationData:616336283"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586556&appId=OR:wt.content.ApplicationData:698586573"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0032-g-nn-nn",
      "name": "MV-CT2MG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7731",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0032-g-nn-nn",
      "name": "MV-CT2CG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7732",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0032-g-16lc-wn",
      "name": "MV-CT2MG0032/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0032-g-16lc-wn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8124",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0032-g-16lc-wn",
      "name": "MV-CT2CG0032/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0032-g-16lc-wn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8125",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "39 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414801&appId=OR:wt.content.ApplicationData:606414814"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210077&appId=OR:wt.content.ApplicationData:603210095"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414742&appId=OR:wt.content.ApplicationData:606414755"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588745&appId=OR:wt.content.ApplicationData:698588762"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mu0032-g-nn-nn",
      "name": "MV-CT2MU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mu0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8134",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "3.1 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "104.8 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336270&appId=OR:wt.content.ApplicationData:616336283"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586556&appId=OR:wt.content.ApplicationData:698586573"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cu0032-g-nn-nn",
      "name": "MV-CT2CU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cu0032-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8133",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "3.1 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "1/1.8\"",
        "Max Frame Rate": "104.8 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 3.1 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336270&appId=OR:wt.content.ApplicationData:616336283"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698586556&appId=OR:wt.content.ApplicationData:698586573"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0050-g-nn-nn",
      "name": "MV-CT0MG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mg0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7652",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0050-g-nn-nn",
      "name": "MV-CT0CG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cg0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7653",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0050-g-nn-nn",
      "name": "MV-CT0MU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0mu0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7869",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "80 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336289&appId=OR:wt.content.ApplicationData:616336502"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368570&appId=OR:wt.content.ApplicationData:638368583"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368532&appId=OR:wt.content.ApplicationData:638368545"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587316&appId=OR:wt.content.ApplicationData:698587333"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0050-g-nn-nn",
      "name": "MV-CT0CU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct0cu0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7870",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "80 fps",
        "Ingress Rating": "IP40"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. BASE tier is the cost-optimised variant with standard connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368532&appId=OR:wt.content.ApplicationData:638368545"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587316&appId=OR:wt.content.ApplicationData:698587333"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336289&appId=OR:wt.content.ApplicationData:616336502"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368570&appId=OR:wt.content.ApplicationData:638368583"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0050-g-nn-nn",
      "name": "MV-CT1MG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mg0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7736",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0050-g-nn-nn",
      "name": "MV-CT1CG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cg0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7737",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cu0050-g-nn-nn",
      "name": "MV-CT1CU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1cu0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7928",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "80 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368532&appId=OR:wt.content.ApplicationData:638368545"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587316&appId=OR:wt.content.ApplicationData:698587333"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336289&appId=OR:wt.content.ApplicationData:616336502"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368570&appId=OR:wt.content.ApplicationData:638368583"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mu0050-g-nn-nn",
      "name": "MV-CT1MU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct1mu0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7929",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "80 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. PRO tier adds IP67 sealing, waterproof M12 X-coded connectors and precision temperature control for fast heat balance. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368532&appId=OR:wt.content.ApplicationData:638368545"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587316&appId=OR:wt.content.ApplicationData:698587333"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336289&appId=OR:wt.content.ApplicationData:616336502"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368570&appId=OR:wt.content.ApplicationData:638368583"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0050-g-nn-nn",
      "name": "MV-CT2MG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7738",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0050-g-nn-nn",
      "name": "MV-CT2CG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7735",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0050-g-16lc-wn",
      "name": "MV-CT2MG0050/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mg0050-g-16lc-wn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8122",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0050-g-16lc-wn",
      "name": "MV-CT2CG0050/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cg0050-g-16lc-wn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8123",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "GigE Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "24.5 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on GigE Vision. BASE tier is the cost-optimised variant with standard connectors. PoE means one cable carries power and data over long runs.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts GigE interface and max. transmission distance of 100 meters without relay.",
        "Compatible with GigE Vision V2.0 Protocol, GenlCam Standard, and third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:603210031&appId=OR:wt.content.ApplicationData:603210049"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698588785&appId=OR:wt.content.ApplicationData:698589102"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414762&appId=OR:wt.content.ApplicationData:606414775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373125&appId=OR:wt.content.ApplicationData:704373142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:606414821&appId=OR:wt.content.ApplicationData:606414834"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mu0050-g-nn-nn",
      "name": "MV-CT2MU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2mu0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8136",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "5 MP",
        "Colour": "Mono",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "80 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP mono area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368532&appId=OR:wt.content.ApplicationData:638368545"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587316&appId=OR:wt.content.ApplicationData:698587333"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336289&appId=OR:wt.content.ApplicationData:616336502"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368570&appId=OR:wt.content.ApplicationData:638368583"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cu0050-g-nn-nn",
      "name": "MV-CT2CU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "cameras",
      "sub": "Area Scan Cameras",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-ct2cu0050-g-nn-nn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8135",
      "attributes": {
        "Product Type": "Area Scan Camera",
        "Interface": "USB3 Vision",
        "Resolution": "5 MP",
        "Colour": "Colour",
        "Shutter": "Global shutter",
        "Sensor": "Stacked BSI",
        "Pixel Size": "3.45 μm × 3.45 μm",
        "Sensor Size": "2/3\"",
        "Max Frame Rate": "80 fps",
        "Ingress Rating": "IP67"
      },
      "description": "Hikrobot 3rd Gen. 5 MP colour area-scan camera with a Stacked BSI global shutter sensor on USB3 Vision. MAX tier adds a control interface for motorised lenses and on-camera lighting, plus IP67 sealing with waterproof M12 connectors. Type-C USB3 Vision connection suits bench work and compact stations.",
      "features": [
        "The devices with PRO version and MAX version support waterproof connector.",
        "The devices with PRO version and MAX version adopt precision temperature control design for fast heat balance.",
        "The color devices with PRO version and MAX version support auto color correction based on multi-spectral fusion technology.",
        "The device with MAX version supports lens focusing and light source control, which are sold separately.",
        "Adopts Type-C interface and supports higher transmission bandwidth.",
        "Compatible with USB3 Vision Protocol, GenlCam Standard, and the third-party software based on the protocol and standard."
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368532&appId=OR:wt.content.ApplicationData:638368545"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698587316&appId=OR:wt.content.ApplicationData:698587333"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:616336289&appId=OR:wt.content.ApplicationData:616336502"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:638368570&appId=OR:wt.content.ApplicationData:638368583"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:704373436&appId=OR:wt.content.ApplicationData:704373450"
        }
      ]
    }
  ]
};
