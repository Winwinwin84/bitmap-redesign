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
      "id": "area-scan",
      "label": "Area Scan Camera",
      "blurb": "Area scan cameras for inspection, measurement and guidance — GigE, 10GigE, Camera Link and USB3."
    },
    {
      "id": "line-scan",
      "label": "Line Scan Camera",
      "blurb": "Line scan cameras for continuous webs, rollers and conveyors — resolution matched to line speed."
    },
    {
      "id": "smart-camera",
      "label": "Smart Camera",
      "blurb": "All-in-one vision sensors with integrated optics, lighting and inspection tools in one housing."
    },
    {
      "id": "fixed-code",
      "label": "Fixed Code Reader",
      "blurb": "Fixed-mount industrial code readers for 1D, 2D and direct-part-mark codes on the line."
    },
    {
      "id": "handheld-code",
      "label": "Handheld Code Reader",
      "blurb": "Handheld industrial code readers for warehouse, logistics and line-side verification."
    },
    {
      "id": "binocular-3d",
      "label": "Binocular Structured Light Stereo Camera",
      "blurb": "Binocular structured-light stereo cameras for high-accuracy 3D reconstruction and robot guidance."
    },
    {
      "id": "3d-laser",
      "label": "3D Laser Profile Sensor",
      "blurb": "Laser profile sensors for height, width, volume and presence measurement on moving lines."
    },
    {
      "id": "3d-logistics",
      "label": "3D Cameras for Logistics",
      "blurb": "Multi-camera 3D dimensioning systems for parcels, totes and warehouse automation."
    },
    {
      "id": "ai-system",
      "label": "AI Training & Inference System",
      "blurb": "Turnkey AI training and inference appliances for deep-learning vision tasks."
    },
    {
      "id": "vision-controller",
      "label": "Vision Controller",
      "blurb": "Vision controllers and industrial PCs running full vision runtime software."
    },
    {
      "id": "vision-components",
      "label": "Vision Components",
      "blurb": "Cables, frame grabbers and photoelectric sensors that complete the vision system."
    },
    {
      "id": "lens",
      "label": "Lens",
      "blurb": "Machine-vision lenses — fixed focal, megapixel and telecentric — matched to sensor format."
    },
    {
      "id": "light-source",
      "label": "Light Source",
      "blurb": "Bar, ring, dome and line lights with digital controllers — the part of vision everyone underestimates."
    },
    {
      "id": "software",
      "label": "Software",
      "blurb": "Vision software and SDKs — from turnkey inspection runtime to developer libraries."
    },
    {
      "id": "accessories",
      "label": "Accessories",
      "blurb": "Cables, stands, filters and the small parts that keep a line running."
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
      "id": "hikrobot-mml2-hd125-12mp",
      "name": "MML2-HD125-12MP",
      "brand": "Hikrobot",
      "tab": "lens",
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
      "tab": "lens",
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
      "tab": "lens",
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
      "tab": "light-source",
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
      "tab": "light-source",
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
      "tab": "light-source",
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
      "tab": "light-source",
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
      "tab": "vision-components",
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
      "description": "Dual-port 10GigE PCIe card with on-card packet filtering — pulls full bandwidth from modern 10G cameras without loading the CPU.",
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
      "tab": "vision-components",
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
      "description": "CLHS acquisition card matched to high-end line-scan cameras — deterministic capture at line rates that USB and standard GigE cannot hold.",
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
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "0.4MP Area Scan Camera, 3rd Gen., GigE, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "6.9 μm × 6.9 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "720 × 540"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "200.5 fps @ 720 × 540 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "62.3 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "43.8 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0004-g-nn-nn",
      "name": "MV-CT0CG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "0.4MP Area Scan Camera, 3rd Gen., GigE, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "6.9 μm × 6.9 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "720 × 540"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "200.5 fps @ 720 × 540 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "62.6 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "43.9 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0004-g-nn-nn",
      "name": "MV-CT1CG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "0.4MP Area Scan Camera, 3rd Gen., GigE, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "6.9 μm × 6.9 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "720 × 540"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "200.5 fps @ 720 × 540 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "62.6 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "43.9 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.8 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0004-g-nn-nn",
      "name": "MV-CT1MG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "0.4MP Area Scan Camera, 3rd Gen., GigE, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "6.9 μm × 6.9 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "720 × 540"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "200.5 fps @ 720 × 540 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "62.3 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "43.8 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0004-g-nn-nn",
      "name": "MV-CT2MG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "0.4MP Area Scan Camera, 3rd Gen., GigE, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "6.9 μm × 6.9 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "720 × 540"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "200.5 fps @ 720 × 540 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "62.3 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "43.8 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.8 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0004-g-nn-nn",
      "name": "MV-CT2CG0004/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "0.4MP Area Scan Camera, 3rd Gen., GigE, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "6.9 μm × 6.9 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "720 × 540"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "200.5 fps @ 720 × 540 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "62.6 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "43.9 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Not supported"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.9 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0016-g-nn-nn",
      "name": "MV-CT0MG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., GigE, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "78.2 fps @ 1440 × 1080 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.4 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0016-g-nn-nn",
      "name": "MV-CT0CG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., GigE, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "78.2 fps @ 1440 × 1080 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.3 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.4 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0016-g-nn-nn",
      "name": "MV-CT0MU0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., USB3.0, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "249 fps @ 1440 × 1080 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "61 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.4 W @ 5 VDC\n(USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0016-g-nn-nn",
      "name": "MV-CT0CU0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., USB3.0, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "249 fps @ 1440 × 1080 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "61 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 5 VDC\n(USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0016-g-nn-nn",
      "name": "MV-CT1MG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., GigE, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "78.2 fps @ 1440 × 1080 Mono 8\n180 fps @ 1440 × 1080 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0016-g-nn-nn",
      "name": "MV-CT1CG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., GigE, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "78.2 fps @ 1440 × 1080 Bayer GB 8\n180 fps @ 1440 × 1080 Bayer GB 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.3 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0016-g-nn-nn",
      "name": "MV-CT2MG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., GigE, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "78.2 fps @ 1440 × 1080 Mono 8\n180 fps @ 1440 × 1080 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0016-g-nn-nn",
      "name": "MV-CT2CG0016/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "1.6MP Area Scan Camera, 3rd Gen., GigE, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.9\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1440 × 1080"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "78.2 fps @ 1440 × 1080 Bayer GB 8\n180 fps @ 1440 × 1080 Bayer GB 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.3 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0020-g-nn-nn",
      "name": "MV-CT0MG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., GigE, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60.3 fps @ 1624 × 1240 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.1 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.4 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0020-g-nn-nn",
      "name": "MV-CT0CG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., GigE, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60.3 fps @ 1624 × 1240 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.7 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.1 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.4 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0020-g-nn-nn",
      "name": "MV-CT0MU0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., USB3.0, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "180.1 fps @ 1624 × 1240 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "BASE: Typ. 1.5 W @ 5 VDC\n(USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0020-g-nn-nn",
      "name": "MV-CT0CU0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., USB3.0, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "180.1 fps @ 1624 × 1240 Bayer GB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "BASE: Typ. 1.6 W @ 5 VDC\n(USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0020-g-nn-nn",
      "name": "MV-CT1MG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., GigE, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60.3 fps @ 1624 × 1240 Mono 8\n177.3 fps @ 1624 × 1240 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.1 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0020-g-nn-nn",
      "name": "MV-CT1CG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., GigE, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60.3 fps @ 1624 × 1240 Bayer GB 8\n177.3 fps @ 1624 × 1240 Bayer GB 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.7 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.1 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0020-g-nn-nn",
      "name": "MV-CT2MG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., GigE, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60.3 fps @ 1624 × 1240 Mono 8\n177.3 fps @ 1624 × 1240 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.5 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.1 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0020-g-nn-nn",
      "name": "MV-CT2CG0020/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2MP Area Scan Camera, 3rd Gen., GigE, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1624 × 1240"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60.3 fps @ 1624 × 1240 Bayer GB 8\n177.3 fps @ 1624 × 1240 Bayer GB 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68.7 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.1 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "23 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GB 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0032-g-nn-nn",
      "name": "MV-CT0MG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0032-g-nn-nn",
      "name": "MV-CT0CG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0032-g-nn-nn",
      "name": "MV-CT0MU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., USB3.0, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "104.8 fps @ 2048 × 1536 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0032-g-nn-nn",
      "name": "MV-CT0CU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., USB3.0, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "104.8 fps @ 2048 × 1536 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0032-g-nn-nn",
      "name": "MV-CT1MG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Mono 8\n77.5 fps @ 2048 × 1536 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0032-g-nn-nn",
      "name": "MV-CT1CG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Bayer GR 8\n77.5 fps @ 2048 × 1536 Bayer GR 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mu0032-g-nn-nn",
      "name": "MV-CT1MU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., USB3.0, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "104.8 fps @ 2048 × 1536 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply and fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 70 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cu0032-g-nn-nn",
      "name": "MV-CT1CU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., USB3.0, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "104.8 fps @ 2048 × 1536 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply and fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 70 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0032-g-nn-nn",
      "name": "MV-CT2MG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Mono 8\n77.5 fps @ 2048 × 1536 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0032-g-nn-nn",
      "name": "MV-CT2CG0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Bayer GR 8\n77.5 fps @ 2048 × 1536 Bayer GR 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0032-g-16lc-wn",
      "name": "MV-CT2MG0032/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, mono, MAX, 16mm liquid lens, white lighting, with lens cover"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Mono 8\n77.5 fps @ 2048 × 1536 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0032-g-16lc-wn",
      "name": "MV-CT2CG0032/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., GigE, color, MAX, 16mm liquid lens, white lighting, with lens cover"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "39 fps @ 2048 × 1536 Bayer GR 8\n77.5 fps @ 2048 × 1536 Bayer GR 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mu0032-g-nn-nn",
      "name": "MV-CT2MU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., USB3.0, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "104.8 fps @ 2048 × 1536 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply, fast heat balance not enabled, and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 109 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cu0032-g-nn-nn",
      "name": "MV-CT2CU0032/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "3.2MP Area Scan Camera, 3rd Gen., USB3.0, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "1/1.8\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1536"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "104.8 fps @ 2048 × 1536 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply, fast heat balance not enabled, and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 109 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mg0050-g-nn-nn",
      "name": "MV-CT0MG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cg0050-g-nn-nn",
      "name": "MV-CT0CG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "RJ45 connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 116 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0mu0050-g-nn-nn",
      "name": "MV-CT0MU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., USB3.0, Mono, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "80 fps @ 2448 × 2048 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC\n(USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct0cu0050-g-nn-nn",
      "name": "MV-CT0CU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., USB3.0, Color, BASE"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "80 fps @ 2448 × 2048 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 5 VDC\n(USB 3.0 provides power supply)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 72 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mg0050-g-nn-nn",
      "name": "MV-CT1MG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Mono 8\n59.2 fps @ 2448 × 2048 Mono 8\n(lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cg0050-g-nn-nn",
      "name": "MV-CT1CG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Bayer GR 8\n59.2 fps @ 2448 × 2048 Bayer GR 8\n(lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not support"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.5 W @ 12 VDC (fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 42 mm (1.1\" × 1.1\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 124 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1cu0050-g-nn-nn",
      "name": "MV-CT1CU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., USB3.0, Color, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "80 fps @ 2448 × 2048 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 5 VDC (USB 3.0 provides power supply and fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 70 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct1mu0050-g-nn-nn",
      "name": "MV-CT1MU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., USB3.0, Mono, PRO"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "80 fps @ 2448 × 2048 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "Not supported"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply and fast heat balance not enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "29 mm × 29 mm × 30 mm (1.1\" × 1.1\" × 1.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 70 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0050-g-nn-nn",
      "name": "MV-CT2MG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Mono 8\n59.2 fps @ 2448 × 2048 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0050-g-nn-nn",
      "name": "MV-CT2CG0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Bayer GR 8\n59.2 fps @ 2448 × 2048 Bayer GR 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mg0050-g-16lc-wn",
      "name": "MV-CT2MG0050/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, mono, MAX, 16mm liquid lens, white lighting, with lens cover"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Mono 8\n59.2 fps @ 2448 × 2048 Mono 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cg0050-g-16lc-wn",
      "name": "MV-CT2CG0050/G/16LC/WN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., GigE, color, MAX, 16mm liquid lens, white lighting, with lens cover"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "24.5 fps @ 2448 × 2048 Bayer GR 8\n59.2 fps @ 2448 × 2048 Bayer GR 8 (lossless compression mode enabled)"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "73.9 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "8-pin M12 X-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 24 VDC (fast heat balance not enabled and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 120 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with GigE Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2mu0050-g-nn-nn",
      "name": "MV-CT2MU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., USB3.0, Mono, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "80 fps @ 2448 × 2048 Mono 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/10Packed/12/12Packed"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.6 W @ 5 VDC (USB 3.0 provides power supply, fast heat balance not enabled, and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 109 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ct2cu0050-g-nn-nn",
      "name": "MV-CT2CU0050/G/NN/NN",
      "brand": "Hikrobot",
      "tab": "area-scan",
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
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "5MP Area Scan Camera, 3rd Gen., USB3.0, Color, MAX"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Performance",
          "name": "Sensor model",
          "value": "Stacked BSI"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Sensor size",
          "value": "2/3\""
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "80 fps @ 2448 × 2048 Bayer GR 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "74.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "42.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "High full well capacity: 0 dB to 12.8 dB\nHigh sensitivity: 0 dB to 24 dB"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "High full well capacity: 30 μs to 10 sec\nHigh sensitivity: 5 μs to 10 sec"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, supports Trigger Width and Trigger Controlled"
        },
        {
          "group": "Performance",
          "name": "Mono/color",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8,\nBayer GR 8/10/10Packed/12/12Packed, YUV422Packed, YUV422_YUYV_Packed,\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Decimation",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal and vertical reverse image output"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 3.0, compatible with USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface type",
          "value": "Type-C interface"
        },
        {
          "group": "Electrical feature",
          "name": "Control interface",
          "value": "8-pin M12 A-Code waterproof aviation connector"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "8-pin M8 A-Code aviation connector provides power and I/O, including opto-isolated input × 1 (Line 0), opto-isolated output × 1 (Line 1), bi-directional non-isolated I/O × 1 (Line 2)."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "9 VDC to 24 VDC, supports USB 3.0 power supply"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 1.7 W @ 5 VDC (USB 3.0 provides power supply, fast heat balance not enabled, and external device not be controlled)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "42 mm × 42 mm × 43 mm (1.7\" × 1.7\" × 1.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 109 g (0.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper lens and lens cap installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –30 °C to 60 °C (–22 °F to 140 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or third-party software meeting with USB3 Vision Protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "USB3 Vision, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ]
    },
    {
      "id": "hikrobot-mv-cl022-91gm",
      "name": "MV-CL022-91GM",
      "brand": "Hikrobot",
      "tab": "line-scan",
      "sub": "2K GigE Line Scan Cameras，Mono",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7234",
      "attributes": {
        "Product Type": "Line Scan Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureSupports image high-bandwidth, trigger-width exposure.Supports manual adjustment for Gamma correction, PRNU correction, LUT, black level offset, etc.Adopts bi-directional I/O connection, flexible configuration for Input/Output.Compact design and...",
      "features": [
        "Supports image high-bandwidth, trigger-width exposure.",
        "Supports manual adjustment for Gamma correction, PRNU correction, LUT, black level offset, etc.",
        "Adopts bi-directional I/O connection, flexible configuration for Input/Output.",
        "Compact design and flexible installation.",
        "Compatible with GigE Vision V2.0 and GenlCam standard."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2K GigE Line Scan Cameras，Mono"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "14 μm × 14 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 1"
        },
        {
          "group": "Performance",
          "name": "Max. line rate",
          "value": "Standard mode: 56 kHz @ Mono 8, 28 kHz @ Mono 10/12\nHigh-bandwidth mode: 100 kHz @ Mono 8/10/12"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "63.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "39.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "1.0 ×, 1.4 ×, 1.6 ×, 2.4 ×, 3.2 ×"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "5 μs to 10 ms"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, and supports trigger-width exposure"
        },
        {
          "group": "Performance",
          "name": "Mono",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/12"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 1 × 2, 2 × 1, 2 × 2"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal reverse image output"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "External trigger, internal trigger"
        },
        {
          "group": "Performance",
          "name": "External trigger mode",
          "value": "Line trigger, frame trigger, line + frame trigger"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin P10 connector provides power and I/O: Configurable input/output × 4 (Line 0/1/3/4) and single-ended/differential is supported."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 5 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M42*1.0, flange back length 12 mm, applicable to F-mount, C-mount and others via lens adapter"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "62 mm × 62 mm × 41 mm (2.4\" × 2.4\" × 1.6\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (9.9 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –20 °C to 55 °C (32 °F to 131 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 90% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or the third-party software meeting with GigE Vision protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, 32/64-bit Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:563854664&appId=OR:wt.content.ApplicationData:563854683"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:623108101&appId=OR:wt.content.ApplicationData:623108115"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:198194892&appId=OR:wt.content.ApplicationData:198195005"
        }
      ]
    },
    {
      "id": "hikrobot-mv-cl022-91gc",
      "name": "MV-CL022-91GC",
      "brand": "Hikrobot",
      "tab": "line-scan",
      "sub": "2K GigE Line Scan Cameras，Color",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7235",
      "attributes": {
        "Product Type": "Line Scan Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureSupports image high-bandwidth, trigger-width exposure.Supports manual adjustment for Gamma correction, PRNU correction, LUT, black level offset, etc.Adopts bi-directional I/O connection, flexible configuration for Input/Output.Compact design and...",
      "features": [
        "Supports image high-bandwidth, trigger-width exposure.",
        "Supports manual adjustment for Gamma correction, PRNU correction, LUT, black level offset, etc.",
        "Adopts bi-directional I/O connection, flexible configuration for Input/Output.",
        "Compact design and flexible installation.",
        "Compatible with GigE Vision V2.0 and GenlCam standard."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2K GigE Line Scan Cameras，Color"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "14 μm × 14 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 2"
        },
        {
          "group": "Performance",
          "name": "Max. line rate",
          "value": "Standard mode: 40 kHz @ Bayer RG 8/Mono 8, 29.7 kHz @ Bayer RG 10/12/Mono 10/12, 19.8 kHz @ RBG 8/BGR 8\nHigh-bandwidth mode: 40 kHz @ RBG 8/ Bayer RG 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "63.4 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "39.4 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "1.0 ×, 1.4 ×, 1.6 ×, 2.4 ×, 3.2 ×"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "5 μs to 10 ms"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, and supports trigger-width exposure"
        },
        {
          "group": "Performance",
          "name": "Mono",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/12\nBayer RG 8/10/12\nRGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 1 × 2, 2 × 1, 2 × 2"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal reverse image output"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "External trigger, internal trigger"
        },
        {
          "group": "Performance",
          "name": "External trigger mode",
          "value": "Line trigger, frame trigger, line + frame trigger"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin P10 connector provides power and I/O: Configurable input/output × 4 (Line 0/1/3/4) and single-ended/differential is supported."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 7.4 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M42*1.0, flange back length 12 mm, applicable to F-mount, C-mount and others via lens adapter"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "62 mm × 62 mm × 41 mm (2.4\" × 2.4\" × 1.6\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (9.9 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –20 °C to 55 °C (32 °F to 131 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 90% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or the third-party software meeting with GigE Vision protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, 32/64-bit Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:198194742&appId=OR:wt.content.ApplicationData:198194761"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:563855611&appId=OR:wt.content.ApplicationData:563855630"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:623108101&appId=OR:wt.content.ApplicationData:623108115"
        }
      ]
    },
    {
      "id": "hikrobot-mv-cl024-91gm",
      "name": "MV-CL024-91GM",
      "brand": "Hikrobot",
      "tab": "line-scan",
      "sub": "2k linescan camera，mono，GPixel，7μm",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6267",
      "attributes": {
        "Product Type": "Line Scan Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureSupports TDI and image high-bandwidth function.Supports Gamma correction, FFC correction, LUT, black level, etc.Adopts bi-directional I/O and flexible configuration for input/output signals.Supports flexible installation from different...",
      "features": [
        "Supports TDI and image high-bandwidth function.",
        "Supports Gamma correction, FFC correction, LUT, black level, etc.",
        "Adopts bi-directional I/O and flexible configuration for input/output signals.",
        "Supports flexible installation from different sides.",
        "Compatible with GigE Vision V2.0 protocol and GenlCam standard."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2k  linescan camera，mono，GPixel，7μm"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "7 μm × 7 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 2"
        },
        {
          "group": "Performance",
          "name": "Image mode",
          "value": "Supports 1-line, 2-TDI"
        },
        {
          "group": "Performance",
          "name": "Max. line rate",
          "value": "Standard mode: 58 kHz @ Mono 8, 29 kHz @ Mono 10/12\nHigh-bandwidth mode: 86 kHz @ Mono 8, 58 kHz @ Mono 10/12"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.7 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "1.0 ×"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "3 μs to 10 ms"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, and supports trigger-width exposure"
        },
        {
          "group": "Performance",
          "name": "Mono",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/12"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal reverse image output"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "External trigger, internal trigger"
        },
        {
          "group": "Performance",
          "name": "External trigger mode",
          "value": "Line trigger, frame trigger, line + frame trigger"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin P10 connector provides power and I/O: Configurable input/output × 4 (Line 0/1/3/4) and single-ended/differential is supported."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 5.2 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M42*1.0, flange back length 12 mm, applicable to F-mount, C-mount and others via lens adapter"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "62 mm × 62 mm × 40.5 mm (2.4\" × 2.4\" × 1.6\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 256 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –20 °C to 55 °C (–4 °F to 131 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 90% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or the third-party software meeting with GigE Vision protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, 32/64-bit Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:198195439&appId=OR:wt.content.ApplicationData:198195457"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:623108101&appId=OR:wt.content.ApplicationData:623108115"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:564470243&appId=OR:wt.content.ApplicationData:564470262"
        }
      ]
    },
    {
      "id": "hikrobot-mv-cl024-91gc",
      "name": "MV-CL024-91GC",
      "brand": "Hikrobot",
      "tab": "line-scan",
      "sub": "2k linescan camera，color，GPixel，7μm",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-cl024-91gc.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6266",
      "attributes": {
        "Product Type": "Line Scan Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureSupports RGB true color output and image high-bandwidth function.Supports Gamma correction, FFC correction, LUT, black level, etc.Adopts bi-directional I/O and flexible configuration for input/output signals.Supports flexible installation from...",
      "features": [
        "Supports RGB true color output and image high-bandwidth function.",
        "Supports Gamma correction, FFC correction, LUT, black level, etc.",
        "Adopts bi-directional I/O and flexible configuration for input/output signals.",
        "Supports flexible installation from different sides.",
        "Compatible with GigE Vision V2.0 protocol and GenlCam standard."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "2k  linescan camera，color，GPixel，7μm"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "7 μm × 7 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "2048 × 3"
        },
        {
          "group": "Performance",
          "name": "Max. line rate",
          "value": "Standard mode: 58 kHz @ Mono 8/Bayer RG 8, 29 kHz @ Bayer RG 10/12, 19 kHz @ RGB 8/BGR 8\nHigh-bandwidth mode: 70 kHz @ Bayer RG 8/Mono 8, 40 kHz @ RGB 8"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "68 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "44.7 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "1.0 ×"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "3 μs to 10 ms"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/Once/Continuous exposure mode, and supports trigger-width exposure"
        },
        {
          "group": "Performance",
          "name": "Mono",
          "value": "Color"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8, Bayer RG 8/10/12, RGB 8, BGR 8"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 2 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal reverse image output"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "External trigger, internal trigger"
        },
        {
          "group": "Performance",
          "name": "External trigger mode",
          "value": "Line trigger, frame trigger, line + frame trigger"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin P10 connector provides power and I/O: Configurable input/output × 4 (Line 0/1/3/4) and single-ended/differential is supported."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 5.7 W @12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M42*1.0, flange back length 12 mm, applicable to F-mount, C-mount and others via lens adapter"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "62 mm × 62 mm × 40.5 mm (2.4\" × 2.4\" × 1.6\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 256 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –20 °C to 55 °C (–4 °F to 131 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 90% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or the third-party software meeting with GigE Vision protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, 32/64-bit Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:564469196&appId=OR:wt.content.ApplicationData:564470215"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:198195709&appId=OR:wt.content.ApplicationData:198195726"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:623108101&appId=OR:wt.content.ApplicationData:623108115"
        }
      ]
    },
    {
      "id": "hikrobot-mv-cl042-91gm",
      "name": "MV-CL042-91GM",
      "brand": "Hikrobot",
      "tab": "line-scan",
      "sub": "4K GigE Line Scan Cameras，Mono",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7233",
      "attributes": {
        "Product Type": "Line Scan Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureSupports image high-bandwidth mode, trigger-width exposure.Supports manual adjustment for Gamma correction, PRNU correction, LUT, black level offset, etc.Adopts bi-directional I/O connection, flexible configuration for Input/Output.Compact...",
      "features": [
        "Supports image high-bandwidth mode, trigger-width exposure.",
        "Supports manual adjustment for Gamma correction, PRNU correction, LUT, black level offset, etc.",
        "Adopts bi-directional I/O connection, flexible configuration for Input/Output.",
        "Compact design and flexible installation.",
        "Compatible with GigE Vision V2.0 and GenlCam standard."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "4K GigE Line Scan Cameras，Mono"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Pixel size",
          "value": "7 μm × 7 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "4096 × 2"
        },
        {
          "group": "Performance",
          "name": "Image mode",
          "value": "Supports 1 Line/2 TDI"
        },
        {
          "group": "Performance",
          "name": "Max. line rate",
          "value": "Standard mode: 28 kHz @ Mono 8, 14 kHz @ Mono 10/12\nHigh-bandwidth mode: 80 kHz @ Mono 8/10/12"
        },
        {
          "group": "Performance",
          "name": "Dynamic range",
          "value": "65.6 dB"
        },
        {
          "group": "Performance",
          "name": "SNR",
          "value": "40 dB"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "Supports 1.0 ×, 1.4 ×, 1.6 ×, 2.4 ×, 3.2 ×"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "5 μs to 10 ms"
        },
        {
          "group": "Performance",
          "name": "Exposure mode",
          "value": "Off/ Once/ Continuous exposure mode, and supports trigger-width exposure"
        },
        {
          "group": "Performance",
          "name": "Mono",
          "value": "Mono"
        },
        {
          "group": "Performance",
          "name": "Pixel format",
          "value": "Mono 8/10/12"
        },
        {
          "group": "Performance",
          "name": "Binning",
          "value": "Supports 1 × 1, 1 × 2, 1 × 4, 2 × 1, 2 × 2, 2 × 4, 4 × 1, 4 × 2, 4 × 4"
        },
        {
          "group": "Performance",
          "name": "Reverse image",
          "value": "Supports horizontal reverse image output"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "External trigger, internal trigger"
        },
        {
          "group": "Performance",
          "name": "External trigger mode",
          "value": "Line trigger, frame trigger, line + frame trigger"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin Hirose connector provides power and I/O: configurable output and input × 4 (Line 0/1/3/4), supports single-end/differential"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC, supports PoE"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 5.8 W @ 12 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M42*1.0, flange back length 12 mm, applicable to F-mount, C-mount and others via lens adapter"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "62 mm × 62 mm × 41 mm (2.4\" × 2.4\" × 1.6\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP40 (under proper lens installation and wiring)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –20 °C to 55 °C (–4 °F to 131 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 90% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS or the third-party software meeting with GigE Vision protocol"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11, and 32/64-bit Linux"
        },
        {
          "group": "General",
          "name": "Compatibility",
          "value": "GigE Vision V2.0, GenICam"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Firmware (ZIP)",
          "url": "https://software.hikvision.com/version-api/packagems?path=/RBC_机器视觉产品业务部/MV工业相机/V3.4.x/V3.4.73_GEV/CP2026020601191/MV_CL042_91GM_S1_STD_V3.4.73_260206_HIKROBOT.zip"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:198196037&appId=OR:wt.content.ApplicationData:198196050"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:623108101&appId=OR:wt.content.ApplicationData:623108115"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:561615414&appId=OR:wt.content.ApplicationData:561615432"
        }
      ]
    },
    {
      "id": "hikrobot-mv-sc5020xm-06m-wbn",
      "name": "MV-SC5020XM-06M-WBN",
      "brand": "Hikrobot",
      "tab": "smart-camera",
      "sub": "SC5000X series Smart Camera，2MP，Mono, M12-06mm focal length",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-sc5020xm-06m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7698",
      "attributes": {
        "Product Type": "Smart Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.Integrates VM functions, and supports more than 140 algorithms.Adopts multiple I/O interfaces, such as multiple input/output signals.Supports multiple...",
      "features": [
        "Adopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.",
        "Integrates VM functions, and supports more than 140 algorithms.",
        "Adopts multiple I/O interfaces, such as multiple input/output signals.",
        "Supports multiple communication protocols.",
        "Supports indicators displaying device status for easy debugging and maintenance.",
        "Supports ingress protection IP67."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "SC5000X series Smart Camera，2MP，Mono, M12-06mm focal length"
        },
        {
          "group": "Tool",
          "name": "Function module",
          "value": "Vision Master Platform (include deep learning module)"
        },
        {
          "group": "Tool",
          "name": "Communication protocol",
          "value": "TCP, UDP, Modbus, Serial Port, PROFINET, EtherNet/IP, Fins, MC, FTP, etc."
        },
        {
          "group": "Camera",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Camera",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Camera",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Camera",
          "name": "Resolution",
          "value": "1600 × 1216"
        },
        {
          "group": "Camera",
          "name": "Max. frame rate",
          "value": "100 fps"
        },
        {
          "group": "Camera",
          "name": "Gain",
          "value": "0 dB to 37 dB"
        },
        {
          "group": "Camera",
          "name": "Exposure time",
          "value": "15 μs to 1 sec"
        },
        {
          "group": "Camera",
          "name": "Pixel format",
          "value": "Mono 8"
        },
        {
          "group": "Camera",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Platform",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Platform",
          "name": "Storage",
          "value": "64 GB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including opto-isolated input × 3 (Line 0/1/2), opto-isolated output × 3 (Line 3/4/5), and RS-232 × 1"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg. 12.3 W @ 24 VDC (with included light source on)\nMax. 48 W @ 24 VDC (with included light source on)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focusing"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "6 mm"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half polarization lens cap by default. Transparent or full polarization lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light source by default. Red, blue, or IR light source is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), and user-defined indicator (U1/U2)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Straight angle: 112.3 mm × 54 mm × 60.2 mm (4.4\" × 2.1\" × 2.4\")\nRight angle: 88.7 mm × 54 mm × 82.5 mm (3.5\" × 2.1\" × 3.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 370 g (0.8 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Meets standard IEC 60068-2-6:2007.\nDevice only (without installation bracket): 10 Hz to 55 Hz, 1.5 mm peak-to-peak amplitude, 2 hours per axis (X, Y, Z)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Meets standard IEC 60068-2-27:2008.\nDevice only (without installation bracket): 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions)"
        },
        {
          "group": "Additional information",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:633852595&appId=OR:wt.content.ApplicationData:633853310"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:653918219&appId=OR:wt.content.ApplicationData:653918236"
        },
        {
          "label": "Quick Start Guide (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:626224461&appId=OR:wt.content.ApplicationData:626224478"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797121&appId=OR:wt.content.ApplicationData:703797136"
        }
      ]
    },
    {
      "id": "hikrobot-mv-sc5020xm-12m-wbn",
      "name": "MV-SC5020XM-12M-WBN",
      "brand": "Hikrobot",
      "tab": "smart-camera",
      "sub": "SC5000X series Smart Camera，2MP，Mono, M12-12mm focal length",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-sc5020xm-12m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7697",
      "attributes": {
        "Product Type": "Smart Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.Integrates VM functions, and supports more than 140 algorithms.Adopts multiple I/O interfaces, such as multiple input/output signals.Supports multiple...",
      "features": [
        "Adopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.",
        "Integrates VM functions, and supports more than 140 algorithms.",
        "Adopts multiple I/O interfaces, such as multiple input/output signals.",
        "Supports multiple communication protocols.",
        "Supports indicators displaying device status for easy debugging and maintenance.",
        "Supports ingress protection IP67."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "SC5000X series Smart Camera，2MP，Mono, M12-12mm focal length"
        },
        {
          "group": "Tool",
          "name": "Function module",
          "value": "Vision Master Platform (include deep learning module)"
        },
        {
          "group": "Tool",
          "name": "Communication protocol",
          "value": "TCP, UDP, Modbus, Serial Port, PROFINET, EtherNet/IP, Fins, MC, FTP, etc."
        },
        {
          "group": "Camera",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Camera",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Camera",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Camera",
          "name": "Resolution",
          "value": "1600 × 1216"
        },
        {
          "group": "Camera",
          "name": "Max. frame rate",
          "value": "100 fps"
        },
        {
          "group": "Camera",
          "name": "Gain",
          "value": "0 dB to 37 dB"
        },
        {
          "group": "Camera",
          "name": "Exposure time",
          "value": "15 μs to 1 sec"
        },
        {
          "group": "Camera",
          "name": "Pixel format",
          "value": "Mono 8"
        },
        {
          "group": "Camera",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Platform",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Platform",
          "name": "Storage",
          "value": "64 GB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including opto-isolated input × 3 (Line 0/1/2), opto-isolated output × 3 (Line 3/4/5), and RS-232 × 1"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg. 12.3 W @ 24 VDC (with included light source on)\nMax. 48 W @ 24 VDC (with included light source on)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focusing"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "12 mm"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half polarization lens cap by default. Transparent or full polarization lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light source by default. Red, blue, or IR light source is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), and user-defined indicator (U1/U2)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Straight angle: 112.3 mm × 54 mm × 60.2 mm (4.4\" × 2.1\" × 2.4\")\nRight angle: 88.7 mm × 54 mm × 82.5 mm (3.5\" × 2.1\" × 3.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 370 g (0.8 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Meets standard IEC 60068-2-6:2007.\nDevice only (without installation bracket): 10 Hz to 55 Hz, 1.5 mm peak-to-peak amplitude, 2 hours per axis (X, Y, Z)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Meets standard IEC 60068-2-27:2008.\nDevice only (without installation bracket): 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions)"
        },
        {
          "group": "Additional information",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:633852595&appId=OR:wt.content.ApplicationData:633853310"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:653918219&appId=OR:wt.content.ApplicationData:653918236"
        },
        {
          "label": "Quick Start Guide (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:626224461&appId=OR:wt.content.ApplicationData:626224478"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797121&appId=OR:wt.content.ApplicationData:703797136"
        }
      ]
    },
    {
      "id": "hikrobot-mv-sc5020xm-16m-wbn",
      "name": "MV-SC5020XM-16M-WBN",
      "brand": "Hikrobot",
      "tab": "smart-camera",
      "sub": "SC5000X series Smart Camera，2MP，Mono, M12-16mm focal length",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-sc5020xm-16m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7699",
      "attributes": {
        "Product Type": "Smart Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.Integrates VM functions, and supports more than 140 algorithms.Adopts multiple I/O interfaces, such as multiple input/output signals.Supports multiple...",
      "features": [
        "Adopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.",
        "Integrates VM functions, and supports more than 140 algorithms.",
        "Adopts multiple I/O interfaces, such as multiple input/output signals.",
        "Supports multiple communication protocols.",
        "Supports indicators displaying device status for easy debugging and maintenance.",
        "Supports ingress protection IP67."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "SC5000X series Smart Camera，2MP，Mono, M12-16mm focal length"
        },
        {
          "group": "Tool",
          "name": "Function module",
          "value": "Vision Master Platform (include deep learning module)"
        },
        {
          "group": "Tool",
          "name": "Communication protocol",
          "value": "TCP, UDP, Modbus, Serial Port, PROFINET, EtherNet/IP, Fins, MC, FTP, etc."
        },
        {
          "group": "Camera",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Camera",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Camera",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Camera",
          "name": "Resolution",
          "value": "1600 × 1216"
        },
        {
          "group": "Camera",
          "name": "Max. frame rate",
          "value": "100 fps"
        },
        {
          "group": "Camera",
          "name": "Gain",
          "value": "0 dB to 37 dB"
        },
        {
          "group": "Camera",
          "name": "Exposure time",
          "value": "15 μs to 1 sec"
        },
        {
          "group": "Camera",
          "name": "Pixel format",
          "value": "Mono 8"
        },
        {
          "group": "Camera",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Platform",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Platform",
          "name": "Storage",
          "value": "64 GB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including opto-isolated input × 3 (Line 0/1/2), opto-isolated output × 3 (Line 3/4/5), and RS-232 × 1"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg. 12.3 W @ 24 VDC (with included light source on)\nMax. 48 W @ 24 VDC (with included light source on)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focusing"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "16 mm"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half polarization lens cap by default. Transparent or full polarization lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light source by default. Red, blue, or IR light source is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), and user-defined indicator (U1/U2)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Straight angle: 112.3 mm × 54 mm × 60.2 mm (4.4\" × 2.1\" × 2.4\")\nRight angle: 88.7 mm × 54 mm × 82.5 mm (3.5\" × 2.1\" × 3.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 370 g (0.8 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Meets standard IEC 60068-2-6:2007.\nDevice only (without installation bracket): 10 Hz to 55 Hz, 1.5 mm peak-to-peak amplitude, 2 hours per axis (X, Y, Z)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Meets standard IEC 60068-2-27:2008.\nDevice only (without installation bracket): 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions)"
        },
        {
          "group": "Additional information",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:633852595&appId=OR:wt.content.ApplicationData:633853310"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:653918219&appId=OR:wt.content.ApplicationData:653918236"
        },
        {
          "label": "Quick Start Guide (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:626224461&appId=OR:wt.content.ApplicationData:626224478"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797121&appId=OR:wt.content.ApplicationData:703797136"
        }
      ]
    },
    {
      "id": "hikrobot-mv-sc5020xm-08l-wbn",
      "name": "MV-SC5020XM-08L-WBN",
      "brand": "Hikrobot",
      "tab": "smart-camera",
      "sub": "SC5000X series Smart Camera，2MP，Mono, M12-08mm focal length，Liquid Lens",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-sc5020xm-08l-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8349",
      "attributes": {
        "Product Type": "Smart Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.Integrates VM functions, and supports more than 140 algorithms.Adopts multiple I/O interfaces, such as multiple input/output signals.Supports multiple...",
      "features": [
        "Adopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.",
        "Integrates VM functions, and supports more than 140 algorithms.",
        "Adopts multiple I/O interfaces, such as multiple input/output signals.",
        "Supports multiple communication protocols.",
        "Supports indicators displaying device status for easy debugging and maintenance.",
        "Supports ingress protection IP67."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "SC5000X series Smart Camera，2MP，Mono, M12-08mm focal length，Liquid Lens"
        },
        {
          "group": "Tool",
          "name": "Function module",
          "value": "Vision Master Platform (include deep learning module)"
        },
        {
          "group": "Tool",
          "name": "Communication protocol",
          "value": "TCP, UDP, Modbus, Serial Port, PROFINET, EtherNet/IP, Fins, MC, FTP, etc."
        },
        {
          "group": "Camera",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Camera",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Camera",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Camera",
          "name": "Resolution",
          "value": "1600 × 1216"
        },
        {
          "group": "Camera",
          "name": "Max. frame rate",
          "value": "100 fps"
        },
        {
          "group": "Camera",
          "name": "Gain",
          "value": "0 dB to 37 dB"
        },
        {
          "group": "Camera",
          "name": "Exposure time",
          "value": "15 μs to 1 sec"
        },
        {
          "group": "Camera",
          "name": "Pixel format",
          "value": "Mono 8"
        },
        {
          "group": "Camera",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Platform",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Platform",
          "name": "Storage",
          "value": "64 GB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including opto-isolated input × 3 (Line 0/1/2), opto-isolated output × 3 (Line 3/4/5), and RS-232 × 1"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg. 12.3 W @ 24 VDC (with included light source on)\nMax. 48 W @ 24 VDC (with included light source on)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "D14-mount, liquid lens focusing"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "8 mm"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half polarization lens cap by default. Transparent or full polarization lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light source by default. Red, blue, or IR light source is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), and user-defined indicator (U1/U2)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Straight angle: 112.3 mm × 54 mm × 60.2 mm (4.4\" × 2.1\" × 2.4\")\nRight angle: 88.7 mm × 54 mm × 82.5 mm (3.5\" × 2.1\" × 3.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 370 g (0.8 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Meets standard IEC 60068-2-6:2007.\nDevice only (without installation bracket): 10 Hz to 55 Hz, 1.5 mm peak-to-peak amplitude, 2 hours per axis (X, Y, Z)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Meets standard IEC 60068-2-27:2008.\nDevice only (without installation bracket): 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions)"
        },
        {
          "group": "Additional information",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:633852595&appId=OR:wt.content.ApplicationData:633853310"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:653918219&appId=OR:wt.content.ApplicationData:653918236"
        },
        {
          "label": "Quick Start Guide (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:626224461&appId=OR:wt.content.ApplicationData:626224478"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797121&appId=OR:wt.content.ApplicationData:703797136"
        }
      ]
    },
    {
      "id": "hikrobot-mv-sc5020xm-12l-wbn",
      "name": "MV-SC5020XM-12L-WBN",
      "brand": "Hikrobot",
      "tab": "smart-camera",
      "sub": "SC5000X series Smart Camera，2MP，Mono, M12-12mm focal length，Liquid Lens",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-sc5020xm-12l-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8350",
      "attributes": {
        "Product Type": "Smart Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.Integrates VM functions, and supports more than 140 algorithms.Adopts multiple I/O interfaces, such as multiple input/output signals.Supports multiple...",
      "features": [
        "Adopts AI deep learning algorithm to achieve OCR, object recognition, defect detection, etc.",
        "Integrates VM functions, and supports more than 140 algorithms.",
        "Adopts multiple I/O interfaces, such as multiple input/output signals.",
        "Supports multiple communication protocols.",
        "Supports indicators displaying device status for easy debugging and maintenance.",
        "Supports ingress protection IP67."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "SC5000X series Smart Camera，2MP，Mono, M12-12mm focal length，Liquid Lens"
        },
        {
          "group": "Tool",
          "name": "Function module",
          "value": "Vision Master Platform (include deep learning module)"
        },
        {
          "group": "Tool",
          "name": "Communication protocol",
          "value": "TCP, UDP, Modbus, Serial Port, PROFINET, EtherNet/IP, Fins, MC, FTP, etc."
        },
        {
          "group": "Camera",
          "name": "Sensor type",
          "value": "CMOS, global shutter"
        },
        {
          "group": "Camera",
          "name": "Pixel size",
          "value": "3.45 μm × 3.45 μm"
        },
        {
          "group": "Camera",
          "name": "Sensor size",
          "value": "1/2.53\""
        },
        {
          "group": "Camera",
          "name": "Resolution",
          "value": "1600 × 1216"
        },
        {
          "group": "Camera",
          "name": "Max. frame rate",
          "value": "100 fps"
        },
        {
          "group": "Camera",
          "name": "Gain",
          "value": "0 dB to 37 dB"
        },
        {
          "group": "Camera",
          "name": "Exposure time",
          "value": "15 μs to 1 sec"
        },
        {
          "group": "Camera",
          "name": "Pixel format",
          "value": "Mono 8"
        },
        {
          "group": "Camera",
          "name": "Mono/color",
          "value": "Mono"
        },
        {
          "group": "Platform",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Platform",
          "name": "Storage",
          "value": "64 GB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including opto-isolated input × 3 (Line 0/1/2), opto-isolated output × 3 (Line 3/4/5), and RS-232 × 1"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg. 12.3 W @ 24 VDC (with included light source on)\nMax. 48 W @ 24 VDC (with included light source on)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "D14-mount, liquid lens focusing"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "12 mm"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half polarization lens cap by default. Transparent or full polarization lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light source by default. Red, blue, or IR light source is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), and user-defined indicator (U1/U2)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Straight angle: 112.3 mm × 54 mm × 60.2 mm (4.4\" × 2.1\" × 2.4\")\nRight angle: 88.7 mm × 54 mm × 82.5 mm (3.5\" × 2.1\" × 3.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 370 g (0.8 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Meets standard IEC 60068-2-6:2007.\nDevice only (without installation bracket): 10 Hz to 55 Hz, 1.5 mm peak-to-peak amplitude, 2 hours per axis (X, Y, Z)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Meets standard IEC 60068-2-27:2008.\nDevice only (without installation bracket): 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions)"
        },
        {
          "group": "Additional information",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:633852595&appId=OR:wt.content.ApplicationData:633853310"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:653918219&appId=OR:wt.content.ApplicationData:653918236"
        },
        {
          "label": "Quick Start Guide (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:626224461&appId=OR:wt.content.ApplicationData:626224478"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797121&appId=OR:wt.content.ApplicationData:703797136"
        }
      ]
    },
    {
      "id": "hikrobot-mv-id3013pm-06m-wbn",
      "name": "MV-ID3013PM-06M-WBN",
      "brand": "Hikrobot",
      "tab": "fixed-code",
      "sub": "6mm focal length 1.3MP Compact Industrial Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-id3013pm-06m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=5875",
      "attributes": {
        "Product Type": "Fixed Code Reader",
        "Interface": "Fast Ethernet (100 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm to read codes with good robustness.Adopts multiple I/O interfaces for input and output signals.Adopts 14 LED lights to provide light source.Supports polarized and non-polarized modes.Adopts 2 LED aiming...",
      "features": [
        "Adopts built-in deep learning algorithm to read codes with good robustness.",
        "Adopts multiple I/O interfaces for input and output signals.",
        "Adopts 14 LED lights to provide light source.",
        "Supports polarized and non-polarized modes.",
        "Adopts 2 LED aiming lights for easy installation and code aiming.",
        "Indicators on device display device status and code reading results."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "6mm focal length 1.3MP Compact Industrial Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, CodaBar, EAN 8, EAN 13, UPCA, UPCE, ITF 14, ITF 25, Matrix 25, MSI, China Post, Code 11, and Industrial 25\n2D matrix codes: QR Code (GS1-QR included), Data Matrix (GS1-DM included), MicroQR, AZTEC, HanXin, Maxi code\nStacked codes: PDF417, MicroPDF417"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60 fps"
        },
        {
          "group": "Performance",
          "name": "Max. reading speed",
          "value": "84 codes/sec"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "Global shutter, mono, 1/2.7\", 4 μm × 4 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "35 μs to 1 sec"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 28 dB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Communication protocol",
          "value": "SmartSDK, TCP Client, TCP Server, Serial, FTP, Profinet, Ethernet/IP, MELSEC/SLMP, ModBus, UDP, Fins, Modbus RTU"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "17-pin M12 connector provides power and I/O, including non-isolated input (LineIn 0/1/2) × 3, non-isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top.;17-pin M12 connector provides power and I/O, including isolated input (LineIn 0/1/2) × 3, isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg.: 9 W @ 24 VDC (light source enabled)\nMax.: 48 W @ 24 VDC (light source enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "6 mm"
        },
        {
          "group": "Mechanical",
          "name": "Field of view",
          "value": "46° (H) × 37° (V)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focus supported"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half-polarized lens cap by default. Transparent, fully-polarized, diffused, and long-wave IR lens caps are optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light by default. Red/blue/IR/UV light is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), status indicator (STS), result indicator (OK/NG)"
        },
        {
          "group": "Mechanical",
          "name": "Shell material",
          "value": "ADC12"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "65.2 mm × 65.2 mm × 47 mm (2.6\" × 2.6\" × 1.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Device only: 10 Hz to 55 Hz, 1.5 mm full amplitude, 2 hours per axis (X/Y/Z) (IEC 60068-2-6:2007\\GB/T 2423.10-2019)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Device only, 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions) (IEC 60068-2-27\\GB/T 2423.5-2019)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (RAR)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:100277866&appId=OR:wt.content.ApplicationData:100277880"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:642814449&appId=OR:wt.content.ApplicationData:642814466"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698147802&appId=OR:wt.content.ApplicationData:698147819"
        }
      ]
    },
    {
      "id": "hikrobot-mv-id3013pm-12m-wbn",
      "name": "MV-ID3013PM-12M-WBN",
      "brand": "Hikrobot",
      "tab": "fixed-code",
      "sub": "12mm focal length 1.3MP Compact Industrial Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-id3013pm-12m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=5876",
      "attributes": {
        "Product Type": "Fixed Code Reader",
        "Interface": "Fast Ethernet (100 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm to read codes with good robustness.Adopts multiple I/O interfaces for input and output signals.Adopts 14 LED lights to provide light source.Supports polarized and non-polarized modes.Adopts 2 LED aiming...",
      "features": [
        "Adopts built-in deep learning algorithm to read codes with good robustness.",
        "Adopts multiple I/O interfaces for input and output signals.",
        "Adopts 14 LED lights to provide light source.",
        "Supports polarized and non-polarized modes.",
        "Adopts 2 LED aiming lights for easy installation and code aiming.",
        "Indicators on device display device status and code reading results."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "12mm focal length 1.3MP Compact Industrial Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, CodaBar, EAN 8, EAN 13, UPCA, UPCE, ITF 14, ITF 25, Matrix 25, MSI, China Post, Code 11, and Industrial 25\n2D matrix codes: QR Code (GS1-QR included), Data Matrix (GS1-DM included), MicroQR, AZTEC, HanXin, Maxi code\nStacked codes: PDF417, MicroPDF417"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60 fps"
        },
        {
          "group": "Performance",
          "name": "Max. reading speed",
          "value": "84 codes/sec"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "Global shutter, mono, 1/2.7\", 4 μm × 4 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "35 μs to 1 sec"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 28 dB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Communication protocol",
          "value": "SmartSDK, TCP Client, TCP Server, Serial, FTP, Profinet, Ethernet/IP, MELSEC/SLMP, ModBus, UDP, Fins, Modbus RTU"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "17-pin M12 connector provides power and I/O, including non-isolated input (LineIn 0/1/2) × 3, non-isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top.;17-pin M12 connector provides power and I/O, including isolated input (LineIn 0/1/2) × 3, isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg.: 9 W @ 24 VDC (light source enabled)\nMax.: 48 W @ 24 VDC (light source enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "12 mm"
        },
        {
          "group": "Mechanical",
          "name": "Field of view",
          "value": "24° (H) × 19° (V)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focus supported"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half-polarized lens cap by default. Transparent, fully-polarized, diffused, and long-wave IR lens caps are optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light by default. Red/blue/IR/UV light is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), status indicator (STS), result indicator (OK/NG)"
        },
        {
          "group": "Mechanical",
          "name": "Shell material",
          "value": "ADC12"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "65.2 mm × 65.2 mm × 47 mm (2.6\" × 2.6\" × 1.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Device only: 10 Hz to 55 Hz, 1.5 mm full amplitude, 2 hours per axis (X/Y/Z) (IEC 60068-2-6:2007\\GB/T 2423.10-2019)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Device only, 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions) (IEC 60068-2-27\\GB/T 2423.5-2019)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (RAR)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:100277866&appId=OR:wt.content.ApplicationData:100277880"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:642814449&appId=OR:wt.content.ApplicationData:642814466"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698147802&appId=OR:wt.content.ApplicationData:698147819"
        }
      ]
    },
    {
      "id": "hikrobot-mv-id3013pm-15m-wbn",
      "name": "MV-ID3013PM-15M-WBN",
      "brand": "Hikrobot",
      "tab": "fixed-code",
      "sub": "15mm focal length 1.3MP Compct Industrial Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-id3013pm-15m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=5877",
      "attributes": {
        "Product Type": "Fixed Code Reader",
        "Interface": "Fast Ethernet (100 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm to read codes with good robustness.Adopts multiple I/O interfaces for input and output signals.Adopts 14 LED lights to provide light source.Supports polarized and non-polarized modes.Adopts 2 LED aiming...",
      "features": [
        "Adopts built-in deep learning algorithm to read codes with good robustness.",
        "Adopts multiple I/O interfaces for input and output signals.",
        "Adopts 14 LED lights to provide light source.",
        "Supports polarized and non-polarized modes.",
        "Adopts 2 LED aiming lights for easy installation and code aiming.",
        "Indicators on device display device status and code reading results."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "15mm focal length 1.3MP Compct Industrial Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, CodaBar, EAN 8, EAN 13, UPCA, UPCE, ITF 14, ITF 25, Matrix 25, MSI, China Post, Code 11, and Industrial 25\n2D matrix codes: QR Code (GS1-QR included), Data Matrix (GS1-DM included), MicroQR, AZTEC, HanXin, Maxi code\nStacked codes: PDF417, MicroPDF417"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60 fps"
        },
        {
          "group": "Performance",
          "name": "Max. reading speed",
          "value": "84 codes/sec"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "Global shutter, mono, 1/2.7\", 4 μm × 4 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "35 μs to 1 sec"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 28 dB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Communication protocol",
          "value": "SmartSDK, TCP Client, TCP Server, Serial, FTP, Profinet, Ethernet/IP, MELSEC/SLMP, ModBus, UDP, Fins, Modbus RTU"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "17-pin M12 connector provides power and I/O, including non-isolated input (LineIn 0/1/2) × 3, non-isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top.;17-pin M12 connector provides power and I/O, including isolated input (LineIn 0/1/2) × 3, isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg.: 9 W @ 24 VDC (light source enabled)\nMax.: 48 W @ 24 VDC (light source enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "14.8 mm"
        },
        {
          "group": "Mechanical",
          "name": "Field of view",
          "value": "19° (H) × 15° (V)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focus supported"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Half-polarized lens cap by default. Transparent, fully-polarized, diffused, and long-wave IR lens caps are optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light by default. Red/blue/IR/UV light is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), status indicator (STS), result indicator (OK/NG)"
        },
        {
          "group": "Mechanical",
          "name": "Shell material",
          "value": "ADC12"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "65.2 mm × 65.2 mm × 47 mm (2.6\" × 2.6\" × 1.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Device only: 10 Hz to 55 Hz, 1.5 mm full amplitude, 2 hours per axis (X/Y/Z) (IEC 60068-2-6:2007\\GB/T 2423.10-2019)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Device only, 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions) (IEC 60068-2-27\\GB/T 2423.5-2019)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (RAR)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:100277866&appId=OR:wt.content.ApplicationData:100277880"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:642814449&appId=OR:wt.content.ApplicationData:642814466"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698147802&appId=OR:wt.content.ApplicationData:698147819"
        }
      ]
    },
    {
      "id": "hikrobot-mv-id3016pm-06m-wbn",
      "name": "MV-ID3016PM-06M-WBN",
      "brand": "Hikrobot",
      "tab": "fixed-code",
      "sub": "6mm Mechanical Autofocus len 1.4MP PRO Series Compact Industrial Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-id3016pm-06m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6065",
      "attributes": {
        "Product Type": "Fixed Code Reader",
        "Interface": "Fast Ethernet (100 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm to read codes with good robustness.Adopts multiple I/O interfaces for input and output signals.Supports waterproof debugging button, and manual triggering.Adopts ring light on the top for viewing operation...",
      "features": [
        "Adopts built-in deep learning algorithm to read codes with good robustness.",
        "Adopts multiple I/O interfaces for input and output signals.",
        "Supports waterproof debugging button, and manual triggering.",
        "Adopts ring light on the top for viewing operation status.",
        "Adopts result indicator on both sides for viewing OK/NG code reading status.",
        "Adopts modularized light source design and easy to replace."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "6mm Mechanical Autofocus len 1.4MP PRO Series Compact Industrial Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, CodaBar, EAN 8, EAN 13, UPCA, UPCE, ITF 14, ITF 25, Matrix 25, MSI, China Post, Code 11, Industrial 25, and Pharmacode\n2D matrix codes: QR Code (GS1-QR included), Data Matrix (GS1-DM included), MicroQR, AZTEC, HanXin, Maxi code\nStacked codes: PDF417, MicroPDF417"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60 fps"
        },
        {
          "group": "Performance",
          "name": "Max. reading speed",
          "value": "84 codes/sec"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "Global shutter, mono, 1/2.9\", 3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1408 × 1024;1408 × 1200"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "16 μs to 1 sec"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 45 dB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Communication protocol",
          "value": "SmartSDK, TCP Client, TCP Server, Serial, FTP, Profinet, Ethernet/IP, MELSEC/SLMP, ModBus, UDP, Fins, Modbus RTU, KV"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "17-pin M12 connector provides power and I/O, including non-isolated input (LineIn 0/1/2) × 3, non-isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top.;17-pin M12 connector provides power and I/O, including isolated input (LineIn 0/1/2) × 3, isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg.: 9 W @ 24 VDC (light source enabled)\nMax.: 48 W @ 24 VDC (light source enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "6 mm"
        },
        {
          "group": "Mechanical",
          "name": "Field of view",
          "value": "44° (H) × 32° (V);44° (H) × 38° (V)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focus supported"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Transparent lens cap by default. Fully-polarized lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light by default. Red/blue/IR/UV/ two-color (red/blue) light is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), status indicator (STS), result indicator (OK/NG)"
        },
        {
          "group": "Mechanical",
          "name": "Shell material",
          "value": "ADC12"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "65.2 mm × 65.2 mm × 47 mm (2.6\" × 2.6\" × 1.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Device only: 10 Hz to 55 Hz, 1.5 mm full amplitude, 2 hours per axis (X/Y/Z) (IEC 60068-2-6:2007\\GB/T 2423.10-2019)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Device only, 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions) (IEC 60068-2-27\\GB/T 2423.5-2019)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:50584653&appId=OR:wt.content.ApplicationData:50584665"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:690775635&appId=OR:wt.content.ApplicationData:690775651"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698147802&appId=OR:wt.content.ApplicationData:698147819"
        }
      ]
    },
    {
      "id": "hikrobot-mv-id3016pm-12m-wbn",
      "name": "MV-ID3016PM-12M-WBN",
      "brand": "Hikrobot",
      "tab": "fixed-code",
      "sub": "12mm Mechanical Autofocus len 1.4MP PRO Series Compact Industrial Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-id3016pm-12m-wbn.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6125",
      "attributes": {
        "Product Type": "Fixed Code Reader",
        "Interface": "Fast Ethernet (100 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm to read codes with good robustness.Adopts multiple I/O interfaces for input and output signals.Supports waterproof debugging button, and manual triggering.Adopts ring light on the top for viewing operation...",
      "features": [
        "Adopts built-in deep learning algorithm to read codes with good robustness.",
        "Adopts multiple I/O interfaces for input and output signals.",
        "Supports waterproof debugging button, and manual triggering.",
        "Adopts ring light on the top for viewing operation status.",
        "Adopts result indicator on both sides for viewing OK/NG code reading status.",
        "Adopts modularized light source design and easy to replace."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "12mm Mechanical Autofocus len 1.4MP PRO Series Compact Industrial Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, CodaBar, EAN 8, EAN 13, UPCA, UPCE, ITF 14, ITF 25, Matrix 25, MSI, China Post, Code 11, Industrial 25, and Pharmacode\n2D matrix codes: QR Code (GS1-QR included), Data Matrix (GS1-DM included), MicroQR, AZTEC, HanXin, Maxi code\nStacked codes: PDF417, MicroPDF417"
        },
        {
          "group": "Performance",
          "name": "Max. frame rate",
          "value": "60 fps"
        },
        {
          "group": "Performance",
          "name": "Max. reading speed",
          "value": "84 codes/sec"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "Global shutter, mono, 1/2.9\", 3.45 μm × 3.45 μm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1408 × 1024;1408 × 1200"
        },
        {
          "group": "Performance",
          "name": "Exposure time",
          "value": "16 μs to 1 sec"
        },
        {
          "group": "Performance",
          "name": "Gain",
          "value": "0 dB to 45 dB"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Communication protocol",
          "value": "SmartSDK, TCP Client, TCP Server, Serial, FTP, Profinet, Ethernet/IP, MELSEC/SLMP, ModBus, UDP, Fins, Modbus RTU, KV"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "17-pin M12 connector provides power and I/O, including non-isolated input (LineIn 0/1/2) × 3, non-isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top.;17-pin M12 connector provides power and I/O, including isolated input (LineIn 0/1/2) × 3, isolated output (LineOut 3/4/5) × 3, RS-232 × 1. Supports device triggering via pressing button on top."
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg.: 9 W @ 24 VDC (light source enabled)\nMax.: 48 W @ 24 VDC (light source enabled)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "12 mm"
        },
        {
          "group": "Mechanical",
          "name": "Field of view",
          "value": "22° (H) × 16° (V);22° (H) × 19° (V)"
        },
        {
          "group": "Mechanical",
          "name": "Lens mount",
          "value": "M12-mount, mechanical focus supported"
        },
        {
          "group": "Mechanical",
          "name": "Lens cap",
          "value": "Transparent lens cap by default. Fully-polarized lens cap is optional."
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White light by default. Red/blue/IR/UV/ two-color (red/blue) light is optional."
        },
        {
          "group": "Mechanical",
          "name": "Indicator",
          "value": "Power indicator (PWR), network indicator (LNK), status indicator (STS), result indicator (OK/NG)"
        },
        {
          "group": "Mechanical",
          "name": "Shell material",
          "value": "ADC12"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "65.2 mm × 65.2 mm × 47 mm (2.6\" × 2.6\" × 1.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 280 g (0.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67 (under proper installation of waterproof lens cap)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 50 °C (32 °F to 122 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Vibration resistance",
          "value": "Device only: 10 Hz to 55 Hz, 1.5 mm full amplitude, 2 hours per axis (X/Y/Z) (IEC 60068-2-6:2007\\GB/T 2423.10-2019)"
        },
        {
          "group": "Mechanical",
          "name": "Shock resistance",
          "value": "Device only, 30 g / 11 ms, half-sine wave, 500 shocks per axis (6 directions) (IEC 60068-2-27\\GB/T 2423.5-2019)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:50584653&appId=OR:wt.content.ApplicationData:50584665"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:690775635&appId=OR:wt.content.ApplicationData:690775651"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:698147802&appId=OR:wt.content.ApplicationData:698147819"
        }
      ]
    },
    {
      "id": "hikrobot-mv-idh2000-03sr-03wn-u",
      "name": "MV-IDH2000/03SR/03WN/U",
      "brand": "Hikrobot",
      "tab": "handheld-code",
      "sub": "Enterprise USB-Wired Handheld Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-idh2000-03sr-03wn-u.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7144",
      "attributes": {
        "Product Type": "Handheld Code Reader",
        "Interface": "USB 2.0"
      },
      "description": "Key FeatureBuilt-in code reading algorithm for decoding different types of 1D codes and 2D codes.Provides good robustness to read codes with spots, defects and low contrast ratio.Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.Easy to...",
      "features": [
        "Built-in code reading algorithm for decoding different types of 1D codes and 2D codes.",
        "Provides good robustness to read codes with spots, defects and low contrast ratio.",
        "Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.",
        "Easy to replace components.",
        "IP42 and drop height of 1.8 m.",
        "Supports displaying device status via buzzer and indicator."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Enterprise USB-Wired Handheld Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, GS1-Code128, CodaBar, EAN 8, EAN 13, ISBN, ISSN, ITF 25, ITF 14, UPCA, UPCE\n2D codes: QR Code, Data Matrix, MicroQR, Aztec\nStacked code: PDF417"
        },
        {
          "group": "Performance",
          "name": "Min. accuracy",
          "value": "4 mil"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "640 × 480"
        },
        {
          "group": "Performance",
          "name": "Depth of field",
          "value": "EAN 13 (13 mil): 30 mm to 240 mm\nCode 39 (5 mil): 50 mm to 100 mm\nCode 128 (10 mil): 30 mm to 240 mm\nData Matrix (10 mil): 40 mm to 130 mm\nQR Code (15 mil): 15 mm to 205 mm"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "Horizontal 42°, vertical 32°"
        },
        {
          "group": "Performance",
          "name": "Detection angle",
          "value": "Tilt angle ± 60°, skew angle ± 60°, rotation angle 360°"
        },
        {
          "group": "Performance",
          "name": "Symbol contrast",
          "value": "20%"
        },
        {
          "group": "Performance",
          "name": "Communication protocol",
          "value": "SmartSDK, Serial, USB (HID/CDC)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "5 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Current consumption",
          "value": "0.9 A (max.), 0.5 A (typical)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "3.1 mm"
        },
        {
          "group": "Mechanical",
          "name": "Ambient illumination",
          "value": "0 lux to 100000 lux"
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White LED"
        },
        {
          "group": "Mechanical",
          "name": "Aiming system",
          "value": "Orange LED"
        },
        {
          "group": "Mechanical",
          "name": "Prompt",
          "value": "LED indicator, buzzer, vibrator"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "66.5 mm × 94 mm × 169.5 mm (2.6\" × 3.7\" × 6.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 160 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP42"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –10 °C to 50 °C (14 °F to 122 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 95% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Laser 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "650 nm"
        },
        {
          "group": "Laser",
          "name": "Pulse width",
          "value": "8 ms"
        },
        {
          "group": "Laser",
          "name": "Maximum power",
          "value": "1 mW"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:531247573&appId=OR:wt.content.ApplicationData:531247587"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:422574381&appId=OR:wt.content.ApplicationData:422574601"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:509880229&appId=OR:wt.content.ApplicationData:509880257"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        }
      ]
    },
    {
      "id": "hikrobot-mv-idh2000-13sr-05wn-u",
      "name": "MV-IDH2000/13SR/05WN/U",
      "brand": "Hikrobot",
      "tab": "handheld-code",
      "sub": "Industial Wired Handheld Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-idh2000-13sr-05wn-u.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7589",
      "attributes": {
        "Product Type": "Handheld Code Reader",
        "Interface": "USB 2.0"
      },
      "description": "Key FeatureBuilt-in code reading algorithm for decoding different types of 1D codes and 2D codes.Provides good robustness to read codes with spots, defects and low contrast ratio.Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.Easy to...",
      "features": [
        "Built-in code reading algorithm for decoding different types of 1D codes and 2D codes.",
        "Provides good robustness to read codes with spots, defects and low contrast ratio.",
        "Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.",
        "Easy to replace components.",
        "IP42 and drop height of 1.8 m.",
        "Supports displaying device status via buzzer and indicator."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Industial  Wired Handheld Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, GS1-Code128, CodaBar, EAN 8, EAN 13, ISBN, ISSN, ITF 25, ITF 14, UPCA, UPCE\n2D codes: QR Code, Data Matrix, MicroQR, Aztec\nStacked code: PDF417"
        },
        {
          "group": "Performance",
          "name": "Min. accuracy",
          "value": "1D codes: 3 mil\n2D codes: 5 mil"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Depth of field",
          "value": "Code 128 (3 mil): 70 mm to 160 mm\nCode 128 (10 mil): 30 mm to 440 mm\nQR Code (10 mil): 45 mm to 235 mm\nQR Code (15 mil): 20 mm to 360 mm\nQR Code (20 mil): 20 mm to 460 mm"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "Horizontal 39°, vertical 29°"
        },
        {
          "group": "Performance",
          "name": "Detection angle",
          "value": "Tilt angle ± 65°, skew angle ± 65°, rotation angle 360°"
        },
        {
          "group": "Performance",
          "name": "Symbol contrast",
          "value": "20%"
        },
        {
          "group": "Performance",
          "name": "Communication protocol",
          "value": "SmartSDK, Serial, USB (HID/CDC)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "5 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Current consumption",
          "value": "0.9 A (max.), 0.5 A (typical)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "4.9 mm"
        },
        {
          "group": "Mechanical",
          "name": "Ambient illumination",
          "value": "0 lux to 100000 lux"
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White LED"
        },
        {
          "group": "Mechanical",
          "name": "Aiming system",
          "value": "Cross laser aiming"
        },
        {
          "group": "Mechanical",
          "name": "Prompt",
          "value": "LED indicator, buzzer, vibrator"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "66.5 mm × 94 mm × 169.5 mm (2.6\" × 3.7\" × 6.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 160 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP42"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –10 °C to 50 °C (14 °F to 122 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 95% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Laser 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "650 nm"
        },
        {
          "group": "Laser",
          "name": "Pulse width",
          "value": "8 ms"
        },
        {
          "group": "Laser",
          "name": "Maximum power",
          "value": "1 mW"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:531247573&appId=OR:wt.content.ApplicationData:531247587"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:422574381&appId=OR:wt.content.ApplicationData:422574601"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:509880229&appId=OR:wt.content.ApplicationData:509880257"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        }
      ]
    },
    {
      "id": "hikrobot-mv-idh2000-13sr-05wp-u-pm",
      "name": "MV-IDH2000/13SR/05WP/U/PM",
      "brand": "Hikrobot",
      "tab": "handheld-code",
      "sub": "Compact Industrial Wired Handheld Code Reader（USB）",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-idh2000-13sr-05wp-u-pm.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7274",
      "attributes": {
        "Product Type": "Handheld Code Reader",
        "Interface": "USB 2.0"
      },
      "description": "Key FeatureBuilt-in code reading algorithm for decoding different types of 1D codes and 2D codes.Provides good robustness to read codes with spots, defects and low contrast ratio.Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.Easy to...",
      "features": [
        "Built-in code reading algorithm for decoding different types of 1D codes and 2D codes.",
        "Provides good robustness to read codes with spots, defects and low contrast ratio.",
        "Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.",
        "Easy to replace components.",
        "IP42 and drop height of 1.8 m.",
        "Supports displaying device status via buzzer and indicator."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Compact Industrial  Wired Handheld Code Reader（USB）"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, GS1-Code128, CodaBar, EAN 8, EAN 13, ISBN, ISSN, ITF 25, ITF 14, UPCA, UPCE\n2D codes: QR Code, Data Matrix, MicroQR, Aztec\nStacked code: PDF417"
        },
        {
          "group": "Performance",
          "name": "Min. accuracy",
          "value": "4 mil\n1D codes: 3 mil\n2D codes: 4 mil\n1D codes: 3 mil\n2D codes: 5 mil\n1D codes: 4 mil\n2D codes: 5 mil"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "640 × 480\n1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Depth of field",
          "value": "EAN 13 (13 mil): 30 mm to 240 mm\nCode 39 (5 mil): 50 mm to 100 mm\nCode 128 (10 mil): 30 mm to 240 mm\nData Matrix (10 mil): 40 mm to 130 mm\nQR Code (15 mil): 15 mm to 205 mm\nCode 128 (3 mil): 30 mm to 110 mm\nCode 128 (10 mil): 20 mm to 205 mm\nData Matrix (5 mil): 40 mm to 85 mm\nQR Code (10 mil): 20 mm to 140 mm\nQR Code (20 mil): 20 mm to 200 mm\nCode 128 (3 mil): 70 mm to 160 mm\nCode 128 (10 mil): 30 mm to 440 mm\nQR Code (10 mil): 45 mm to 235 mm\nQR Code (15 mil): 20 mm to 360 mm\nQR Code (20 mil): 20 mm to 460 mm\nCode 39 (5 mil): 45 mm to 175 mm\nCode 128 (10 mil): 10 mm to 415 mm\nQR Code (10 mil): 35 mm to 220 mm\nQR Code (15 mil): 10 mm to 350 mm\nQR Code (20 mil): 10 mm to 415 mm"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "Horizontal 42°, vertical 32°\nHorizontal 39°, vertical 29°\nHorizontal 47°, vertical 39°"
        },
        {
          "group": "Performance",
          "name": "Detection angle",
          "value": "Tilt angle ± 60°, skew angle ± 60°, rotation angle 360°\nTilt angle ± 65°, skew angle ± 65°, rotation angle 360°"
        },
        {
          "group": "Performance",
          "name": "Symbol contrast",
          "value": "20%"
        },
        {
          "group": "Performance",
          "name": "Communication protocol",
          "value": "SmartSDK, Serial, USB (HID/CDC)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "5 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Current consumption",
          "value": "0.9 A (max.), 0.5 A (typical)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "3.1 mm\n4.9 mm\n3.9 mm"
        },
        {
          "group": "Mechanical",
          "name": "Ambient illumination",
          "value": "0 lux to 100000 lux"
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White LED"
        },
        {
          "group": "Mechanical",
          "name": "Aiming system",
          "value": "Orange LED\nCross laser aiming"
        },
        {
          "group": "Mechanical",
          "name": "Prompt",
          "value": "LED indicator, buzzer, vibrator"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "66.5 mm × 94 mm × 169.5 mm (2.6\" × 3.7\" × 6.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 160 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP42"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –10 °C to 50 °C (14 °F to 122 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 95% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Laser 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "650 nm"
        },
        {
          "group": "Laser",
          "name": "Pulse width",
          "value": "8 ms"
        },
        {
          "group": "Laser",
          "name": "Maximum power",
          "value": "1 mW"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:531247573&appId=OR:wt.content.ApplicationData:531247587"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:422574381&appId=OR:wt.content.ApplicationData:422574601"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:509880229&appId=OR:wt.content.ApplicationData:509880257"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        }
      ]
    },
    {
      "id": "hikrobot-mv-idh2000-13nr-05wn-u",
      "name": "MV-IDH2000/13NR/05WN/U",
      "brand": "Hikrobot",
      "tab": "handheld-code",
      "sub": "Industial Wired Handheld Code Reader",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-idh2000-13nr-05wn-u.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7588",
      "attributes": {
        "Product Type": "Handheld Code Reader",
        "Interface": "USB 2.0"
      },
      "description": "Key FeatureBuilt-in code reading algorithm for decoding different types of 1D codes and 2D codes.Provides good robustness to read codes with spots, defects and low contrast ratio.Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.Easy to...",
      "features": [
        "Built-in code reading algorithm for decoding different types of 1D codes and 2D codes.",
        "Provides good robustness to read codes with spots, defects and low contrast ratio.",
        "Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.",
        "Easy to replace components.",
        "IP42 and drop height of 1.8 m.",
        "Supports displaying device status via buzzer and indicator."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Industial  Wired Handheld Code Reader"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, GS1-Code128, CodaBar, EAN 8, EAN 13, ISBN, ISSN, ITF 25, ITF 14, UPCA, UPCE\n2D codes: QR Code, Data Matrix, MicroQR, Aztec\nStacked code: PDF417"
        },
        {
          "group": "Performance",
          "name": "Min. accuracy",
          "value": "1D codes: 3 mil\n2D codes: 4 mil"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Depth of field",
          "value": "Code 128 (3 mil): 30 mm to 110 mm\nCode 128 (10 mil): 20 mm to 205 mm\nData Matrix (5 mil): 40 mm to 85 mm\nQR Code (10 mil): 20 mm to 140 mm\nQR Code (20 mil): 20 mm to 200 mm"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "Horizontal 39°, vertical 29°"
        },
        {
          "group": "Performance",
          "name": "Detection angle",
          "value": "Tilt angle ± 65°, skew angle ± 65°, rotation angle 360°"
        },
        {
          "group": "Performance",
          "name": "Symbol contrast",
          "value": "20%"
        },
        {
          "group": "Performance",
          "name": "Communication protocol",
          "value": "SmartSDK, Serial, USB (HID/CDC)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "5 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Current consumption",
          "value": "0.9 A (max.), 0.5 A (typical)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "4.9 mm"
        },
        {
          "group": "Mechanical",
          "name": "Ambient illumination",
          "value": "0 lux to 100000 lux"
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White LED"
        },
        {
          "group": "Mechanical",
          "name": "Aiming system",
          "value": "Cross laser aiming"
        },
        {
          "group": "Mechanical",
          "name": "Prompt",
          "value": "LED indicator, buzzer, vibrator"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "66.5 mm × 94 mm × 169.5 mm (2.6\" × 3.7\" × 6.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 160 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP42"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –10 °C to 50 °C (14 °F to 122 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 95% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Laser 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "650 nm"
        },
        {
          "group": "Laser",
          "name": "Pulse width",
          "value": "8 ms"
        },
        {
          "group": "Laser",
          "name": "Maximum power",
          "value": "1 mW"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:531247573&appId=OR:wt.content.ApplicationData:531247587"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:422574381&appId=OR:wt.content.ApplicationData:422574601"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:509880229&appId=OR:wt.content.ApplicationData:509880257"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        }
      ]
    },
    {
      "id": "hikrobot-mv-idh2000-13nr-05wp-u-pm",
      "name": "MV-IDH2000/13NR/05WP/U/PM",
      "brand": "Hikrobot",
      "tab": "handheld-code",
      "sub": "Compact Industrial Wired Handheld Code Reader（USB）",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-idh2000-13nr-05wp-u-pm.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7273",
      "attributes": {
        "Product Type": "Handheld Code Reader",
        "Interface": "USB 2.0"
      },
      "description": "Key FeatureBuilt-in code reading algorithm for decoding different types of 1D codes and 2D codes.Provides good robustness to read codes with spots, defects and low contrast ratio.Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.Easy to...",
      "features": [
        "Built-in code reading algorithm for decoding different types of 1D codes and 2D codes.",
        "Provides good robustness to read codes with spots, defects and low contrast ratio.",
        "Supports multiple output modes, such as USB-HID, USB-CDC, and RS-232.",
        "Easy to replace components.",
        "IP42 and drop height of 1.8 m.",
        "Supports displaying device status via buzzer and indicator."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Compact Industrial  Wired Handheld Code Reader（USB）"
        },
        {
          "group": "Performance",
          "name": "Symbologies",
          "value": "1D codes: Code 39, Code 93, Code 128, GS1-Code128, CodaBar, EAN 8, EAN 13, ISBN, ISSN, ITF 25, ITF 14, UPCA, UPCE\n2D codes: QR Code, Data Matrix, MicroQR, Aztec\nStacked code: PDF417"
        },
        {
          "group": "Performance",
          "name": "Min. accuracy",
          "value": "4 mil\n1D codes: 3 mil\n2D codes: 4 mil\n1D codes: 3 mil\n2D codes: 5 mil\n1D codes: 4 mil\n2D codes: 5 mil"
        },
        {
          "group": "Performance",
          "name": "Sensor type",
          "value": "CMOS"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "640 × 480\n1280 × 1024"
        },
        {
          "group": "Performance",
          "name": "Depth of field",
          "value": "EAN 13 (13 mil): 30 mm to 240 mm\nCode 39 (5 mil): 50 mm to 100 mm\nCode 128 (10 mil): 30 mm to 240 mm\nData Matrix (10 mil): 40 mm to 130 mm\nQR Code (15 mil): 15 mm to 205 mm\nCode 128 (3 mil): 30 mm to 110 mm\nCode 128 (10 mil): 20 mm to 205 mm\nData Matrix (5 mil): 40 mm to 85 mm\nQR Code (10 mil): 20 mm to 140 mm\nQR Code (20 mil): 20 mm to 200 mm\nCode 128 (3 mil): 70 mm to 160 mm\nCode 128 (10 mil): 30 mm to 440 mm\nQR Code (10 mil): 45 mm to 235 mm\nQR Code (15 mil): 20 mm to 360 mm\nQR Code (20 mil): 20 mm to 460 mm\nCode 39 (5 mil): 45 mm to 175 mm\nCode 128 (10 mil): 10 mm to 415 mm\nQR Code (10 mil): 35 mm to 220 mm\nQR Code (15 mil): 10 mm to 350 mm\nQR Code (20 mil): 10 mm to 415 mm"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "Horizontal 42°, vertical 32°\nHorizontal 39°, vertical 29°\nHorizontal 47°, vertical 39°"
        },
        {
          "group": "Performance",
          "name": "Detection angle",
          "value": "Tilt angle ± 60°, skew angle ± 60°, rotation angle 360°\nTilt angle ± 65°, skew angle ± 65°, rotation angle 360°"
        },
        {
          "group": "Performance",
          "name": "Symbol contrast",
          "value": "20%"
        },
        {
          "group": "Performance",
          "name": "Communication protocol",
          "value": "SmartSDK, Serial, USB (HID/CDC)"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "USB 2.0"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "5 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Current consumption",
          "value": "0.9 A (max.), 0.5 A (typical)"
        },
        {
          "group": "Mechanical",
          "name": "Focal length",
          "value": "3.1 mm\n4.9 mm\n3.9 mm"
        },
        {
          "group": "Mechanical",
          "name": "Ambient illumination",
          "value": "0 lux to 100000 lux"
        },
        {
          "group": "Mechanical",
          "name": "Light source",
          "value": "White LED"
        },
        {
          "group": "Mechanical",
          "name": "Aiming system",
          "value": "Orange LED\nCross laser aiming"
        },
        {
          "group": "Mechanical",
          "name": "Prompt",
          "value": "LED indicator, buzzer, vibrator"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "66.5 mm × 94 mm × 169.5 mm (2.6\" × 3.7\" × 6.7\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 160 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP42"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: –10 °C to 50 °C (14 °F to 122 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "5% RH to 95% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Laser 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "650 nm"
        },
        {
          "group": "Laser",
          "name": "Pulse width",
          "value": "8 ms"
        },
        {
          "group": "Laser",
          "name": "Maximum power",
          "value": "1 mW"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "IDMVS"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:531247573&appId=OR:wt.content.ApplicationData:531247587"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:422574381&appId=OR:wt.content.ApplicationData:422574601"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:509880229&appId=OR:wt.content.ApplicationData:509880257"
        },
        {
          "label": "Industrial Protocol (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:703797425&appId=OR:wt.content.ApplicationData:703797441"
        }
      ]
    },
    {
      "id": "hikrobot-mv-rs-base-s",
      "name": "MV-RS-Base-S",
      "brand": "Hikrobot",
      "tab": "binocular-3d",
      "sub": "Galvanometer Laser 3D Camera(MV-RS-Base-S)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-rs-base-s.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7811",
      "attributes": {
        "Product Type": "Binocular Structured Light Stereo Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureCustomized optical system provides high-quality image.Supports high-uniformity laser module to provide a more detailed point cloud.Supports multi-core parallel processing with high precision and high image acquisition rate.Supports alignment...",
      "features": [
        "Customized optical system provides high-quality image.",
        "Supports high-uniformity laser module to provide a more detailed point cloud.",
        "Supports multi-core parallel processing with high precision and high image acquisition rate.",
        "Supports alignment between depth images and RGB images, convenient for secondary development.",
        "Adopts light-weight design and small size with high stability for flexible installation and use."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Galvanometer Laser 3D Camera(MV-RS-Base-S)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "280 mm × 220 mm @ 400 mm"
        },
        {
          "group": "Performance",
          "name": "Typical field of view",
          "value": "480 mm × 320 mm @ 600 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "620 mm × 440 mm @ 800 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "400 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "400 mm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.03 mm @ 600 mm"
        },
        {
          "group": "Performance",
          "name": "VDI/VDE accuracy*",
          "value": "0.05 mm @ 600 mm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "RGB: 3200 × 1944\nDepth: 1632 × 1080"
        },
        {
          "group": "Performance",
          "name": "Data acquisition time",
          "value": "0.4 s to 0.9 s"
        },
        {
          "group": "Performance",
          "name": "Image output delay",
          "value": "0.8 s to 1.5 s"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, RGB-D image"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 15 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "236.3 mm × 79.8 mm × 98.5 mm (9.3\" × 3.1\" × 3.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1.3 kg (2.9 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Class 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "450 nm"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "RobotPilot, HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS, CE"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:585972074&appId=OR:wt.content.ApplicationData:585972092"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:643917673&appId=OR:wt.content.ApplicationData:643917690"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:585972320&appId=OR:wt.content.ApplicationData:585972339"
        }
      ]
    },
    {
      "id": "hikrobot-mv-rs-base-l",
      "name": "MV-RS-Base-L",
      "brand": "Hikrobot",
      "tab": "binocular-3d",
      "sub": "Galvanometer Laser 3D Camera(MV-RS-Base-L)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-rs-base-l.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7812",
      "attributes": {
        "Product Type": "Binocular Structured Light Stereo Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureCustomized optical system provides high-quality image.Supports high-uniformity laser module to provide a more detailed point cloud.Supports multi-core parallel processing with high precision and high image acquisition rate.Supports alignment...",
      "features": [
        "Customized optical system provides high-quality image.",
        "Supports high-uniformity laser module to provide a more detailed point cloud.",
        "Supports multi-core parallel processing with high precision and high image acquisition rate.",
        "Supports alignment between depth images and RGB images, convenient for secondary development.",
        "Adopts high-strength carbon fiber design with high stability."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Galvanometer Laser 3D Camera(MV-RS-Base-L)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "640 mm × 600 mm @ 1200 mm"
        },
        {
          "group": "Performance",
          "name": "Typical field of view",
          "value": "1100 mm × 900 mm @ 1800 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "1220 mm × 1000 mm @ 2200 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "1200 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "1000 mm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.08 mm @ 1800 mm"
        },
        {
          "group": "Performance",
          "name": "VDI/VDE accuracy*",
          "value": "0.15 mm @ 1800 mm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "RGB: 3200 × 1944\nDepth: 1632 × 1264"
        },
        {
          "group": "Performance",
          "name": "Data acquisition time",
          "value": "0.4 s to 0.9 s"
        },
        {
          "group": "Performance",
          "name": "Image output delay",
          "value": "0.8 s to 1.5 s"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, RGB-D image"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 15 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "456.1 mm × 79.8 mm × 98.5 mm (18.0\" × 3.1\" × 3.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1.5 kg (3.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Class 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "638 nm"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "RobotPilot, HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS, CE"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:585972367&appId=OR:wt.content.ApplicationData:585972385"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:585971634&appId=OR:wt.content.ApplicationData:585971653"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:643917673&appId=OR:wt.content.ApplicationData:643917690"
        }
      ]
    },
    {
      "id": "hikrobot-mv-rs-base-m",
      "name": "MV-RS-Base-M",
      "brand": "Hikrobot",
      "tab": "binocular-3d",
      "sub": "Galvanometer Laser 3D Camera(MV-RS-Base-M)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-rs-base-m.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8302",
      "attributes": {
        "Product Type": "Binocular Structured Light Stereo Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureCustomized optical system provides high-quality image.Supports high-uniformity laser module to provide a more detailed point cloud.Supports multi-core parallel processing with high precision and high image acquisition rate.Supports alignment...",
      "features": [
        "Customized optical system provides high-quality image.",
        "Supports high-uniformity laser module to provide a more detailed point cloud.",
        "Supports multi-core parallel processing with high precision and high image acquisition rate.",
        "Supports alignment between depth images and RGB images, convenient for secondary development.",
        "Adopts light-weight design and small size with high stability for flexible installation and use."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Galvanometer Laser 3D Camera(MV-RS-Base-M)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "430 mm × 380 mm @ 800 mm"
        },
        {
          "group": "Performance",
          "name": "Typical field of view",
          "value": "570 mm × 480 mm @ 1000 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "720 mm × 580 mm @ 1200 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "800 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "400 mm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.08 mm @ 1000 mm"
        },
        {
          "group": "Performance",
          "name": "VDI/VDE accuracy*",
          "value": "0.10 mm @ 1000 mm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "RGB: 3200 × 1944\nDepth: 1632 ×1264"
        },
        {
          "group": "Performance",
          "name": "Data acquisition time",
          "value": "0.4 s to 0.9 s"
        },
        {
          "group": "Performance",
          "name": "Image output delay",
          "value": "0.8 s to 1.5 s"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, RGB-D image"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 12 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "236.3 mm × 79.8 mm × 98.5 mm (9.3\" × 3.1\" × 3.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1.3 kg (2.9 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Class 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "450 nm"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "RobotPilot, HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:643917673&appId=OR:wt.content.ApplicationData:643917690"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:595017370&appId=OR:wt.content.ApplicationData:595017384"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:595017530&appId=OR:wt.content.ApplicationData:595017544"
        }
      ]
    },
    {
      "id": "hikrobot-mv-rs-pro-xl",
      "name": "MV-RS-Pro-XL",
      "brand": "Hikrobot",
      "tab": "binocular-3d",
      "sub": "Galvanometer Laser 3D Camera(MV-RS-Pro-XL)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-rs-pro-xl.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7813",
      "attributes": {
        "Product Type": "Binocular Structured Light Stereo Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureCustomized optical system provides high-quality image.Supports high-uniformity laser module to provide a more detailed point cloud.Supports multi-core parallel processing with high precision and high image acquisition rate.Supports alignment...",
      "features": [
        "Customized optical system provides high-quality image.",
        "Supports high-uniformity laser module to provide a more detailed point cloud.",
        "Supports multi-core parallel processing with high precision and high image acquisition rate.",
        "Supports alignment between depth images and RGB images, convenient for secondary development.",
        "Adopts high-strength carbon fiber design with high stability.",
        "Adopts large field of view for the long-distance scenarios."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Galvanometer Laser 3D Camera(MV-RS-Pro-XL)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "1360 mm × 1200 mm @ 1500 mm"
        },
        {
          "group": "Performance",
          "name": "Typical field of view",
          "value": "2200 mm × 2000 mm @ 2500 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "3200 mm × 2800 mm @ 3500 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "1500 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "2000 mm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.2 mm @ 2500 mm"
        },
        {
          "group": "Performance",
          "name": "VDI/VDE accuracy*",
          "value": "0.3 mm @ 2500 mm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "RGB: 3968 × 3000\nDepth: 1920 × 1536"
        },
        {
          "group": "Performance",
          "name": "Data acquisition time",
          "value": "0.4 s to 0.9 s"
        },
        {
          "group": "Performance",
          "name": "Image output delay",
          "value": "0.9 s to 1.6 s"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, RGB-D image"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 16 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "510.1 mm × 79.8 mm × 98.5 mm (20.1\" × 3.1\" × 3.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1.68 kg (3.7 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Class 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "638 nm"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "RobotPilot, HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS, CE"
        }
      ],
      "docs": [
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:643917673&appId=OR:wt.content.ApplicationData:643917690"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:585972028&appId=OR:wt.content.ApplicationData:585972046"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:585971681&appId=OR:wt.content.ApplicationData:585971700"
        }
      ]
    },
    {
      "id": "hikrobot-mv-rs-ultra-s",
      "name": "MV-RS-Ultra-S",
      "brand": "Hikrobot",
      "tab": "binocular-3d",
      "sub": "Galvanometer Laser 3D Camera(MV-RS-Ultra-S)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-rs-ultra-s.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8311",
      "attributes": {
        "Product Type": "Binocular Structured Light Stereo Camera",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureCustomized optical system provides high-quality image.Supports high-uniformity laser module to provide a more detailed point cloud.Supports multi-core parallel processing with high precision and high image acquisition rate.Supports alignment...",
      "features": [
        "Customized optical system provides high-quality image.",
        "Supports high-uniformity laser module to provide a more detailed point cloud.",
        "Supports multi-core parallel processing with high precision and high image acquisition rate.",
        "Supports alignment between depth images and RGB images, convenient for secondary development.",
        "Adopts light-weight design and small size with high stability for flexible installation and use."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Galvanometer Laser 3D Camera(MV-RS-Ultra-S)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "240 mm × 260 mm @ 500 mm"
        },
        {
          "group": "Performance",
          "name": "Typical field of view",
          "value": "320 mm × 320 mm @ 600 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "480 mm × 440 mm @ 800 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "500 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "300 mm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.03 mm @ 600 mm"
        },
        {
          "group": "Performance",
          "name": "VDI/VDE accuracy*",
          "value": "0.05 mm @ 600 mm"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "RGB: 4000 × 3000\nDepth: 2448 × 2048"
        },
        {
          "group": "Performance",
          "name": "Data acquisition time",
          "value": "0.4 s to 0.9 s"
        },
        {
          "group": "Performance",
          "name": "Image output delay",
          "value": "1.0 s to 1.7 s"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, RGB-D image"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 15 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "273.3 mm × 81.8 mm × 127 mm (10.8\" × 3.2\" × 5.0\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1.95 kg (4.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "Laser",
          "name": "Laser safety class",
          "value": "Class 2"
        },
        {
          "group": "Laser",
          "name": "Wavelength",
          "value": "450 nm"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "RobotPilot, HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS, CE"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:586016047&appId=OR:wt.content.ApplicationData:586016061"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:643917673&appId=OR:wt.content.ApplicationData:643917690"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:586016067&appId=OR:wt.content.ApplicationData:586016081"
        }
      ]
    },
    {
      "id": "hikrobot-mv-dp3023-01p-v2-0",
      "name": "MV-DP3023-01P V2.0",
      "brand": "Hikrobot",
      "tab": "3d-laser",
      "sub": "MV-DP3023-01P V2.0",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8427",
      "attributes": {
        "Product Type": "3D Laser Profile Sensor",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureBuilt-in high-accuracy algorithm and accuracy is up to submicron level.Adopts high frame rate chip with 46.7 kHz scan frame rate.Supports multiple exposure modes with good robustness.Adopts multiple-frame integration technology to provide...",
      "features": [
        "Built-in high-accuracy algorithm and accuracy is up to submicron level.",
        "Adopts high frame rate chip with 46.7 kHz scan frame rate.",
        "Supports multiple exposure modes with good robustness.",
        "Adopts multiple-frame integration technology to provide complete profiles.",
        "Provides multiple filter modes with stable data.",
        "Supports ROI selection and auto setting for easier operation."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-DP3023-01P V2.0"
        },
        {
          "group": "Performance",
          "name": "Data points/profile",
          "value": "3200"
        },
        {
          "group": "Performance",
          "name": "Reference distance",
          "value": "23.3 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (Z-axis)",
          "value": "7.8 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (X-axis)",
          "value": "14.5 mm @ near field of view\n16 mm @ reference distance\n17.5 mm @ far field of view"
        },
        {
          "group": "Performance",
          "name": "Resolution (Z-axis)",
          "value": "0.56 μm to 0.82 μm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.27 μm @ data that sensor tests gauge block on optical platform"
        },
        {
          "group": "Performance",
          "name": "Linearity Z-axis (±% of MR)",
          "value": "0.01"
        },
        {
          "group": "Performance",
          "name": "Profile data interval",
          "value": "4.5 μm to 5.9 μm"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "3.4 kHz to 46.7 kHz (in high frame rate mode)"
        },
        {
          "group": "Performance",
          "name": "Data output",
          "value": "Profile data, depth image, brightness image"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "Software trigger, hardware trigger (differential encoder)"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 3R"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "405 nm"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "17-pin M12 connector provides power and I/O, including differential input × 2 (Line 3/6), single-ended input × 1 (Line 0), and differential bi-directional I/O × 1 (Line 1)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 15.1 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "125.5 mm × 82 mm × 54 mm (4.9\" × 3.2\" × 2.1\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 750 g (1.7 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "3DMVS, VM3D, or third-party 3D software"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11 (8 GB memory and above, and i5 CPU recommended)"
        }
      ],
      "docs": [
        {
          "label": "3D MODEL (.MTL)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/12/1/3D/SM000109053/MV-DP3023-01P.mtl"
        },
        {
          "label": "3D MODEL (.OBJ)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/12/1/3D/SM000109053/MV-DP3023-01P.obj"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:657746814&appId=OR:wt.content.ApplicationData:657746831"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671999101&appId=OR:wt.content.ApplicationData:671999103"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671999133&appId=OR:wt.content.ApplicationData:671999135"
        }
      ]
    },
    {
      "id": "hikrobot-mv-dp3050-01p-v2-0",
      "name": "MV-DP3050-01P V2.0",
      "brand": "Hikrobot",
      "tab": "3d-laser",
      "sub": "MV-DP3050-01P V2.0",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-dp3050-01p-v2-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8428",
      "attributes": {
        "Product Type": "3D Laser Profile Sensor",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureBuilt-in high-accuracy algorithm and accuracy is up to submicron level.Adopts high frame rate chip with 46.7 kHz scan frame rate.Supports multiple exposure modes with good robustness.Adopts multiple-frame integration technology to provide...",
      "features": [
        "Built-in high-accuracy algorithm and accuracy is up to submicron level.",
        "Adopts high frame rate chip with 46.7 kHz scan frame rate.",
        "Supports multiple exposure modes with good robustness.",
        "Adopts multiple-frame integration technology to provide complete profiles.",
        "Provides multiple filter modes with stable data.",
        "Supports ROI selection and auto setting for easier operation."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-DP3050-01P V2.0"
        },
        {
          "group": "Performance",
          "name": "Data points/profile",
          "value": "3200"
        },
        {
          "group": "Performance",
          "name": "Reference distance",
          "value": "47 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (Z-axis)",
          "value": "6 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (X-axis)",
          "value": "30.5 mm @ near field of view\n31.5 mm @ reference distance\n32.5 mm @ far field of view"
        },
        {
          "group": "Performance",
          "name": "Resolution (Z-axis)",
          "value": "1.58 μm to 1.74 μm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.41 μm @ data that sensor tests gauge block on optical platform"
        },
        {
          "group": "Performance",
          "name": "Linearity Z-axis (±% of MR)",
          "value": "0.01"
        },
        {
          "group": "Performance",
          "name": "Profile data interval",
          "value": "9.9 μm to 10.4 μm"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "6.4 kHz to 46.7 kHz (in high frame rate mode)"
        },
        {
          "group": "Performance",
          "name": "Data output",
          "value": "Original image, profile data, depth image, brightness image"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "Software trigger, hardware trigger (differential encoder)"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 3R"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "405 nm"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including differential input × 2 (Line 3/6), opto-isolated input × 2 (Line 0/9), differential output × 1 (Line 1)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 17.2 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "155.5 mm × 101 mm × 53.5 mm (6.1\" × 4.0\" × 2.1\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 992 g (2.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "3DMVS, VM3D, or third-party 3D software"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11 (8 GB memory and above, and i5 CPU recommended)"
        }
      ],
      "docs": [
        {
          "label": "3D MODEL (.MTL)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/12/7/3D/SM000110042/MV-DP3050-01P.mtl"
        },
        {
          "label": "3D MODEL (.OBJ)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/12/7/3D/SM000110042/MV-DP3050-01P.obj"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651147979&appId=OR:wt.content.ApplicationData:651147992"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:657746814&appId=OR:wt.content.ApplicationData:657746831"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651147960&appId=OR:wt.content.ApplicationData:651147973"
        }
      ]
    },
    {
      "id": "hikrobot-mv-dp3061-01p-v2-0",
      "name": "MV-DP3061-01P V2.0",
      "brand": "Hikrobot",
      "tab": "3d-laser",
      "sub": "MV-DP3061-01P V2.0",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-dp3061-01p-v2-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8429",
      "attributes": {
        "Product Type": "3D Laser Profile Sensor",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureBuilt-in high-accuracy algorithm and accuracy is up to submicron level.Adopts high frame rate chip with 46.7 kHz scan frame rate.Supports multiple exposure modes with good robustness.Adopts multiple-frame integration technology to provide...",
      "features": [
        "Built-in high-accuracy algorithm and accuracy is up to submicron level.",
        "Adopts high frame rate chip with 46.7 kHz scan frame rate.",
        "Supports multiple exposure modes with good robustness.",
        "Adopts multiple-frame integration technology to provide complete profiles.",
        "Provides multiple filter modes with stable data.",
        "Supports ROI selection and auto setting for easier operation."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-DP3061-01P V2.0"
        },
        {
          "group": "Performance",
          "name": "Data points/profile",
          "value": "3200"
        },
        {
          "group": "Performance",
          "name": "Reference distance",
          "value": "60.2 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (Z-axis)",
          "value": "10.4 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (X-axis)",
          "value": "44.4 mm @ near field of view\n46.6 mm @ reference distance\n48.8 mm @ far field of view"
        },
        {
          "group": "Performance",
          "name": "Resolution (Z-axis)",
          "value": "2.71 μm to 3.26 μm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "0.74 μm @ data that sensor tests gauge block on optical platform"
        },
        {
          "group": "Performance",
          "name": "Linearity Z-axis (±% of MR)",
          "value": "0.01"
        },
        {
          "group": "Performance",
          "name": "Profile data interval",
          "value": "14.1 μm to 15.4 μm"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "6.4 kHz to 46.7 kHz (in high frame rate mode)"
        },
        {
          "group": "Performance",
          "name": "Data output",
          "value": "Original image, profile data, depth image, brightness image"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "Software trigger, hardware trigger (differential encoder)"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 3B"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "405 nm"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including differential input × 2 (Line 3/6), opto-isolated input × 2 (Line 0/9), differential output × 1 (Line 1)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 17.2 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "140 mm × 98 mm × 51 mm (5.5\" × 3.9\" × 2.0\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 850 g (1.9 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "3DMVS, VM3D, or third-party 3D software"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11 (8 GB memory and above, and i5 CPU recommended)"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651148336&appId=OR:wt.content.ApplicationData:651148349"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651148355&appId=OR:wt.content.ApplicationData:651148368"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:657746814&appId=OR:wt.content.ApplicationData:657746831"
        },
        {
          "label": "3D MODEL (.MTL)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/10/28/3D/SM000110043/MV-DP3061-01P.mtl"
        },
        {
          "label": "3D MODEL (.OBJ)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/10/28/3D/SM000110043/MV-DP3061-01P.obj"
        }
      ]
    },
    {
      "id": "hikrobot-mv-dp3080-01p-v2-0",
      "name": "MV-DP3080-01P V2.0",
      "brand": "Hikrobot",
      "tab": "3d-laser",
      "sub": "MV-DP3080-01P V2.0",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-dp3080-01p-v2-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8430",
      "attributes": {
        "Product Type": "3D Laser Profile Sensor",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureBuilt-in high-accuracy algorithm and accuracy is up to submicron level.Adopts high frame rate chip with 46.7 kHz scan frame rate.Supports multiple exposure modes with good robustness.Adopts multiple-frame integration technology to provide...",
      "features": [
        "Built-in high-accuracy algorithm and accuracy is up to submicron level.",
        "Adopts high frame rate chip with 46.7 kHz scan frame rate.",
        "Supports multiple exposure modes with good robustness.",
        "Adopts multiple-frame integration technology to provide complete profiles.",
        "Provides multiple filter modes with stable data.",
        "Supports ROI selection and auto setting for easier operation."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-DP3080-01P V2.0"
        },
        {
          "group": "Performance",
          "name": "Data points/profile",
          "value": "3200"
        },
        {
          "group": "Performance",
          "name": "Reference distance",
          "value": "80.2 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (Z-axis)",
          "value": "15.2 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (X-axis)",
          "value": "60 mm @ near field of view\n62.9 mm @ reference distance\n65.8 mm @ far field of view"
        },
        {
          "group": "Performance",
          "name": "Resolution (Z-axis)",
          "value": "3.77 μm to 4.54 μm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "1.03 μm @ data that sensor tests gauge block on optical platform"
        },
        {
          "group": "Performance",
          "name": "Linearity Z-axis (±% of MR)",
          "value": "0.01"
        },
        {
          "group": "Performance",
          "name": "Profile data interval",
          "value": "19.0 μm to 20.8 μm"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "6.4 kHz to 46.7 kHz (in high frame rate mode)"
        },
        {
          "group": "Performance",
          "name": "Data output",
          "value": "Original image, profile data, depth image, brightness image"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "Software trigger, hardware trigger (differential encoder)"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 3R"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "405 nm"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including differential input × 2 (Line 3/6), opto-isolated input × 2 (Line 0/9), differential output × 1 (Line 1)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 17.2 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "150 mm × 93 mm × 50.6mm (5.9\" × 3.7\" × 2.0\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 850 g (1.9 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "3DMVS, VM3D, or third-party 3D software"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11 (8 GB memory and above, and i5 CPU recommended)"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651148374&appId=OR:wt.content.ApplicationData:651148387"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651148393&appId=OR:wt.content.ApplicationData:651148406"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:657746814&appId=OR:wt.content.ApplicationData:657746831"
        },
        {
          "label": "3D MODEL (.MTL)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/10/28/3D/SM000110044/MV-DP3080-01P.mtl"
        },
        {
          "label": "3D MODEL (.OBJ)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/10/28/3D/SM000110044/MV-DP3080-01P.obj"
        }
      ]
    },
    {
      "id": "hikrobot-mv-dp3140-01p-v2-0",
      "name": "MV-DP3140-01P V2.0",
      "brand": "Hikrobot",
      "tab": "3d-laser",
      "sub": "MV-DP3140-01P V2.0",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-dp3140-01p-v2-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8431",
      "attributes": {
        "Product Type": "3D Laser Profile Sensor",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureBuilt-in high-accuracy algorithm and accuracy is up to submicron level.Adopts high frame rate chip with 46.7 kHz scan frame rate.Supports multiple exposure modes with good robustness.Adopts multiple-frame integration technology to provide...",
      "features": [
        "Built-in high-accuracy algorithm and accuracy is up to submicron level.",
        "Adopts high frame rate chip with 46.7 kHz scan frame rate.",
        "Supports multiple exposure modes with good robustness.",
        "Adopts multiple-frame integration technology to provide complete profiles.",
        "Provides multiple filter modes with stable data.",
        "Supports ROI selection and auto setting for easier operation."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-DP3140-01P V2.0"
        },
        {
          "group": "Performance",
          "name": "Data points/profile",
          "value": "3200"
        },
        {
          "group": "Performance",
          "name": "Reference distance",
          "value": "141 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (Z-axis)",
          "value": "26 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (X-axis)",
          "value": "91 mm @ near field of view\n97.5 mm @ reference distance\n104 mm @ far field of view"
        },
        {
          "group": "Performance",
          "name": "Resolution (Z-axis)",
          "value": "6.38 μm to 7.09 μm"
        },
        {
          "group": "Performance",
          "name": "Repeatability (Z-axis)*",
          "value": "2.07 μm @ data that sensor tests gauge block on optical platform"
        },
        {
          "group": "Performance",
          "name": "Linearity Z-axis (±% of MR)",
          "value": "0.01"
        },
        {
          "group": "Performance",
          "name": "Profile data interval",
          "value": "29.2 μm to 33.2 μm"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "6.4 kHz to 46.7 kHz (in high frame rate mode)"
        },
        {
          "group": "Performance",
          "name": "Data output",
          "value": "Original image, profile data, depth image, brightness image"
        },
        {
          "group": "Performance",
          "name": "Trigger mode",
          "value": "Software trigger, hardware trigger (differential encoder)"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 3R"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "405 nm"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s), compatible with Fast Ethernet (100 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power and I/O, including differential input × 2 (Line 3/6), opto-isolated input × 2 (Line 0/9), differential output × 1 (Line 1)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 17.2 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "158 mm × 93 mm × 53mm (6.2\" × 3.7\" × 2.1\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 900 g (2.0 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP67"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "3DMVS, VM3D, or third-party 3D software"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11 (8 GB memory and above, and i5 CPU recommended)"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651148412&appId=OR:wt.content.ApplicationData:651148425"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:651148431&appId=OR:wt.content.ApplicationData:651148444"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:657746814&appId=OR:wt.content.ApplicationData:657746831"
        },
        {
          "label": "3D MODEL (.MTL)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/10/28/3D/SM000110045/MV-DP3140-01P.mtl"
        },
        {
          "label": "3D MODEL (.OBJ)",
          "url": "https://www.hikrobotics.com/en2/source/vision/document/2026/10/28/3D/SM000110045/MV-DP3140-01P.obj"
        }
      ]
    },
    {
      "id": "hikrobot-mv-db500s-v",
      "name": "MV-DB500S-V",
      "brand": "Hikrobot",
      "tab": "3d-logistics",
      "sub": "RGB-D Smart 3D Camera (Volume Measurement)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-db500s-v.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8304",
      "attributes": {
        "Product Type": "3D Cameras for Logistics",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureHigh performance sensor and high efficient laser module to output millimeter-scale depth images.Built-in deep learning algorithm related with volume measurement and supports direct output of volume data.Provides multi-platform SDK for secondary...",
      "features": [
        "High performance sensor and high efficient laser module to output millimeter-scale depth images.",
        "Built-in deep learning algorithm related with volume measurement and supports direct output of volume data.",
        "Provides multi-platform SDK for secondary development.",
        "Supports synchronized output of RGB images and depth images.",
        "Adopts narrow band filters to have stronger anti-interference ability.",
        "Provides default internal parameters calibration.",
        "Ingress Protection (IP) 65."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "RGB-D Smart 3D Camera (Volume Measurement)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "580 mm × 470 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "2400 mm × 1800 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "500 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "1500 mm"
        },
        {
          "group": "Performance",
          "name": "Depth image detection accuracy",
          "value": "X, Y: 5 mm @ 1 m; 10 mm @ 2 m\nZ: 5 mm @ 1 m; 10 mm @ 2 m"
        },
        {
          "group": "Performance",
          "name": "Color image detection accuracy",
          "value": "X, Y: 2.6 mm @ 1 m; 5.5 mm @ 2 m"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "12 fps @ high precision mode"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, volume information"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 1"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 connector provides power supply and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 9 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "200 mm × 47 mm × 100 mm (7.9\" × 1.9\" × 3.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1 kg (2.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:395349185&appId=OR:wt.content.ApplicationData:395349198"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:656834754&appId=OR:wt.content.ApplicationData:656834767"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:567830819&appId=OR:wt.content.ApplicationData:567830835"
        }
      ]
    },
    {
      "id": "hikrobot-mv-db500s-s",
      "name": "MV-DB500S-S",
      "brand": "Hikrobot",
      "tab": "3d-logistics",
      "sub": "RGB-D Smart 3D Camera (Singulator)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-db500s-s.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=5927",
      "attributes": {
        "Product Type": "3D Cameras for Logistics",
        "Interface": "Gigabit Ethernet"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm to provide accurate instance segmentation and positioning results.High-efficient laser module and accurate exposure synchronization provide stable performance and wider dynamic range.Supports synchronized...",
      "features": [
        "Adopts built-in deep learning algorithm to provide accurate instance segmentation and positioning results.",
        "High-efficient laser module and accurate exposure synchronization provide stable performance and wider dynamic range.",
        "Supports synchronized output of RGB images and depth images for secondary development.",
        "Adopts narrow band filters to have stronger anti-interference ability.",
        "Support one-click system calibration of single camera or multiple cameras.",
        "Ingress Protection (IP) 65."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "RGB-D Smart 3D Camera (Singulator)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "580 mm × 470 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "2500 mm × 1800 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "500 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "1500 mm"
        },
        {
          "group": "Performance",
          "name": "Object detection range",
          "value": "50 mm × 50 mm × 10 mm to 1000 mm × 1000 mm × 1000 mm"
        },
        {
          "group": "Performance",
          "name": "Depth image detection accuracy",
          "value": "X, Y: 5 mm@ 1 m; 10 mm@ 2 m\nZ: 5 mm@ 1 m; 10 mm@ 2 m"
        },
        {
          "group": "Performance",
          "name": "Color image detection accuracy",
          "value": "X, Y: 2.6 mm@ 1 m; 5.5 mm@ 2 m"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "25 fps@ singulation mode"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, object posture information"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 1"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Avg. 5.5 W@24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "200 mm × 47 mm × 100 mm (7.9\" × 1.9\" × 3.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 1 kg (2.2 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH, non-condensing"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "robotic parcel-feeding system, HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "KC"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:395334877&appId=OR:wt.content.ApplicationData:395334899"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:567830819&appId=OR:wt.content.ApplicationData:567830835"
        },
        {
          "label": "Drawing (RAR)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:119174177&appId=OR:wt.content.ApplicationData:119174192"
        }
      ]
    },
    {
      "id": "hikrobot-mv-db500s-c-v3-0",
      "name": "MV-DB500S-C V3.0",
      "brand": "Hikrobot",
      "tab": "3d-logistics",
      "sub": "RGB-D Smart 3D Camera (EDP)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-db500s-c-v3-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8309",
      "attributes": {
        "Product Type": "3D Cameras for Logistics",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm and 3D image process algorithm.Large field of view, suitable for scenes with limited working distances.High-efficient laser module and accurate exposure synchronization provide stable performance and wider...",
      "features": [
        "Adopts built-in deep learning algorithm and 3D image process algorithm.",
        "Large field of view, suitable for scenes with limited working distances.",
        "High-efficient laser module and accurate exposure synchronization provide stable performance and wider dynamic range.",
        "Adopts narrow band filters to have stronger anti-interference ability.",
        "Support one-click system calibration of single camera.",
        "Ingress Protection (IP) 65."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "RGB-D Smart 3D Camera (EDP)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "580 mm × 470 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "2500 mm × 1800 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "500 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "1500 mm"
        },
        {
          "group": "Performance",
          "name": "Object detection range",
          "value": "700 mm installation height: 50 mm × 50 mm × 10 mm to 450 mm × 450 mm × 200 mm\n1800 mm installation height: 100 mm × 100 mm × 10 mm to 1000 mm × 1000 mm × 700 mm"
        },
        {
          "group": "Performance",
          "name": "Depth image detection accuracy",
          "value": "Z: 4 mm @ 1 m; 8 mm @ 2 m"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "Depth: 1408 × 1024 @ 30 fps\nRGB: 1526 × 1280 @ 30 fps"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "20 fps @ EDP mode"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, EDP detection result"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 1"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 6.76 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "184 mm × 55 mm × 53 mm (7.2\" × 2.2\" × 2.1\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 700 g (1.5 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "KC, CE"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:639020926&appId=OR:wt.content.ApplicationData:639020942"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:487988773&appId=OR:wt.content.ApplicationData:487988775"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:567830819&appId=OR:wt.content.ApplicationData:567830835"
        }
      ]
    },
    {
      "id": "hikrobot-mv-db700s-c-v3-0",
      "name": "MV-DB700S-C V3.0",
      "brand": "Hikrobot",
      "tab": "3d-logistics",
      "sub": "RGB-D Smart 3D Camera (Low Clearance EDP)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-db700s-c-v3-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8308",
      "attributes": {
        "Product Type": "3D Cameras for Logistics",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm and 3D image process algorithm.Large field of view, suitable for scenes with limited working distances.High-efficient laser module and accurate exposure synchronization provide stable performance and wider...",
      "features": [
        "Adopts built-in deep learning algorithm and 3D image process algorithm.",
        "Large field of view, suitable for scenes with limited working distances.",
        "High-efficient laser module and accurate exposure synchronization provide stable performance and wider dynamic range.",
        "Adopts narrow band filters to have stronger anti-interference ability.",
        "Support one-click system calibration of single camera.",
        "Ingress Protection (IP) 65."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "RGB-D Smart 3D Camera (Low Clearance EDP)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "590 mm × 470 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "2200 mm × 1500 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "300 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "700 mm"
        },
        {
          "group": "Performance",
          "name": "Object detection range",
          "value": "500 mm installation height: 50 mm × 50 mm × 10 mm to 450 mm × 450 mm × 200 mm"
        },
        {
          "group": "Performance",
          "name": "Depth image detection accuracy",
          "value": "Z: 2.5 mm @ 0.5 m, 5 mm @ 1 m"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "Depth: 1408 × 1024 @ 30 fps\nRGB: 1536 × 1280 @ 30 fps"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "30 fps @ EDP mode"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, EDP detection result"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 1"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 8.2 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "184 mm × 55 mm × 53 mm (7.2\" × 2.2\" × 2.1\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 700 g (1.5 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "KC, CE"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:487990951&appId=OR:wt.content.ApplicationData:487990964"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:497860682&appId=OR:wt.content.ApplicationData:497860904"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:567830819&appId=OR:wt.content.ApplicationData:567830835"
        }
      ]
    },
    {
      "id": "hikrobot-mv-db700s-s-v3-0",
      "name": "MV-DB700S-S V3.0",
      "brand": "Hikrobot",
      "tab": "3d-logistics",
      "sub": "RGB-D Smart 3D Camera (Low Clearance Singulator)",
      "badge": "",
      "price": "",
      "art": "camera",
      "image": "assets/img/hikrobot/hikrobot-mv-db700s-s-v3-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=8307",
      "attributes": {
        "Product Type": "3D Cameras for Logistics",
        "Interface": "Gigabit Ethernet (1000 Mbit/s)"
      },
      "description": "Key FeatureAdopts built-in deep learning algorithm and 3D image process algorithm.High-efficient laser module and accurate exposure synchronization provide stable performance and wider dynamic range.Achieves singulation in the large field of view via a...",
      "features": [
        "Adopts built-in deep learning algorithm and 3D image process algorithm.",
        "High-efficient laser module and accurate exposure synchronization provide stable performance and wider dynamic range.",
        "Achieves singulation in the large field of view via a single camera.",
        "Supports synchronized output of RGB images and depth images for secondary development.",
        "Adopts narrow band filters to have stronger anti-interference ability.",
        "Support one-click system calibration of single or multiple cameras.",
        "Ingress Protection (IP) 65."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "RGB-D Smart 3D Camera (Low Clearance Singulator)"
        },
        {
          "group": "Performance",
          "name": "Near field of view",
          "value": "590 mm × 470 mm"
        },
        {
          "group": "Performance",
          "name": "Far field of view",
          "value": "2200 mm × 1500 mm"
        },
        {
          "group": "Performance",
          "name": "Clearance distance (CD)",
          "value": "300 mm"
        },
        {
          "group": "Performance",
          "name": "Measurement range (MR)",
          "value": "700 mm"
        },
        {
          "group": "Performance",
          "name": "Object detection range",
          "value": "500 mm installation height: 50 mm × 50 mm × 10 mm to 450 mm × 450 mm × 200 mm"
        },
        {
          "group": "Performance",
          "name": "Depth image detection accuracy",
          "value": "Z: 2.5 mm @ 0.5 m, 5 mm @ 1 m"
        },
        {
          "group": "Performance",
          "name": "Resolution",
          "value": "Depth: 1408 × 1024 @ 30 fps\nRGB: 1536 × 1280 @ 30 fps"
        },
        {
          "group": "Performance",
          "name": "Scan frame rate",
          "value": "30 fps @ singulation mode"
        },
        {
          "group": "Performance",
          "name": "Data type",
          "value": "Original image (mono and color images), depth image, object position"
        },
        {
          "group": "Performance",
          "name": "Laser safety class",
          "value": "Class 1"
        },
        {
          "group": "Electrical feature",
          "name": "Data interface",
          "value": "Gigabit Ethernet (1000 Mbit/s)"
        },
        {
          "group": "Electrical feature",
          "name": "Digital I/O",
          "value": "12-pin M12 interface provides power and I/O, including opto-isolated input × 3 (Line 0/3/6), opto-isolated output × 3 (Line 1/4/7)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "12 VDC to 24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 9 W @ 24 VDC"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "184 mm × 55 mm × 53 mm (7.2\" × 2.2\" × 2.1\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 700 g (1.5 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Ingress protection",
          "value": "IP65"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 45 °C (32 °F to 113 °F)\nStorage temperature: –30 °C to 80 °C (–22 °F to 176 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 85% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "HiViewer"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "32/64-bit Windows 7/10, 64-bit Windows 11"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "KC, CE"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:497860622&appId=OR:wt.content.ApplicationData:497860646"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:493839306&appId=OR:wt.content.ApplicationData:493839323"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:567830819&appId=OR:wt.content.ApplicationData:567830835"
        }
      ]
    },
    {
      "id": "hikrobot-mv-vc3101x-128g60",
      "name": "MV-VC3101X-128G60",
      "brand": "Hikrobot",
      "tab": "vision-controller",
      "sub": "VC3000X Vision Controller，G6900，8GB+128G SSD，Unsupported POE&PCI-E",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-mv-vc3101x-128g60.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6900",
      "attributes": {
        "Product Type": "Vision Controller"
      },
      "description": "Key FeatureAdopts 12th generation Intel® CPU to offer strong performance.Provides extended slot to connect with image frame grabbers.Supports 24-channel GPIO and NPN/PNP switching for output.Adopts GigE interfaces for stable data transmission. Available...",
      "features": [
        "Adopts 12th generation Intel® CPU to offer strong performance.",
        "Provides extended slot to connect with image frame grabbers.",
        "Supports 24-channel GPIO and NPN/PNP switching for output.",
        "Adopts GigE interfaces for stable data transmission."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "VC3000X Vision Controller，G6900，8GB+128G SSD，Unsupported POE&PCI-E"
        },
        {
          "group": "Performance",
          "name": "CPU",
          "value": "Intel®@ Core 12th Celeron® G6900"
        },
        {
          "group": "Performance",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Performance",
          "name": "Storage",
          "value": "128 GB SSD"
        },
        {
          "group": "Performance",
          "name": "GPU",
          "value": "Intel® HD Graphics 710"
        },
        {
          "group": "Performance",
          "name": "Operating system",
          "value": "Unactivated 64-bit Windows 10"
        },
        {
          "group": "External interface",
          "name": "Video output",
          "value": "HDMI interface × 1, VGA interface × 1\nSupports independent display outputs at the same time\nMax. resolution 1920 × 1080 @ 60 Hz (HDMI interface)\nMax. resolution 1920 × 1440 @ 60 Hz (VGA interface)"
        },
        {
          "group": "External interface",
          "name": "Digital I/O",
          "value": "Opto-isolated input × 8, opto-isolated output × 16\nOutput supports NPN/PNP switch"
        },
        {
          "group": "External interface",
          "name": "Network interface",
          "value": "GigE interface × 6, including Intel® GigE interface × 2, Netswift GigE interface × 4"
        },
        {
          "group": "External interface",
          "name": "USB interface",
          "value": "USB 2.0 × 4, USB 3.0 × 4"
        },
        {
          "group": "External interface",
          "name": "Serial port",
          "value": "RS-232 × 2, supports switching to RS-485 and RS-422"
        },
        {
          "group": "External interface",
          "name": "Light interface",
          "value": "24 VDC constant voltage × 4\n(Max. power consumption of single channel is 72 W, total max. power consumption 80 W.)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 144 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 208.5 mm × 105.5 mm (6.4\" × 8.2\" × 4.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 2.1 kg (4.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "0 °C to 50 °C (32 °F to 122 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Firmware (ZIP)",
          "url": "https://192.0.0.240/MVICP-IPDPrj/2025/PJ07PM20250331211_VC系列接口板及IO板优化维护项目/04研发/02软件开发/04软件集成/光源IO控制板/MV_VC3000H_STD_V1.0.0_250605.zip"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671453446&appId=OR:wt.content.ApplicationData:671453463"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671452808&appId=OR:wt.content.ApplicationData:671452824"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:580722182&appId=OR:wt.content.ApplicationData:580722401"
        }
      ]
    },
    {
      "id": "hikrobot-mv-vc3102x-128g60",
      "name": "MV-VC3102X-128G60",
      "brand": "Hikrobot",
      "tab": "vision-controller",
      "sub": "VC3000X Vision Controller，G6900，8GB+128G SSD+2T HDD，Unsupported POE&PCI-E",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-mv-vc3102x-128g60.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6901",
      "attributes": {
        "Product Type": "Vision Controller"
      },
      "description": "Key FeatureAdopts 12th generation Intel® CPU to offer strong performance.Provides extended slot to connect with image frame grabbers.Supports 24-channel GPIO and NPN/PNP switching for output.Adopts GigE interfaces for stable data transmission. Available...",
      "features": [
        "Adopts 12th generation Intel® CPU to offer strong performance.",
        "Provides extended slot to connect with image frame grabbers.",
        "Supports 24-channel GPIO and NPN/PNP switching for output.",
        "Adopts GigE interfaces for stable data transmission."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "VC3000X Vision Controller，G6900，8GB+128G SSD+2T HDD，Unsupported POE&PCI-E"
        },
        {
          "group": "Performance",
          "name": "CPU",
          "value": "Intel®@ Core 12th Celeron® G6900"
        },
        {
          "group": "Performance",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Performance",
          "name": "Storage",
          "value": "128 GB SSD + 2 TB HDD, mSATA interface × 1"
        },
        {
          "group": "Performance",
          "name": "GPU",
          "value": "Intel® HD Graphics 710"
        },
        {
          "group": "Performance",
          "name": "Operating system",
          "value": "Unactivated 64-bit Windows 10"
        },
        {
          "group": "External interface",
          "name": "Video output",
          "value": "HDMI interface × 1, VGA interface × 1\nSupports independent display outputs at the same time\nMax. resolution 1920 × 1080 @ 60 Hz (HDMI interface)\nMax. resolution 1920 × 1440 @ 60 Hz (VGA interface)"
        },
        {
          "group": "External interface",
          "name": "Digital I/O",
          "value": "Opto-isolated input × 8, opto-isolated output × 16\nOutput supports NPN/PNP switch"
        },
        {
          "group": "External interface",
          "name": "Network interface",
          "value": "GigE interface × 6, including Intel® GigE interface × 2, Netswift GigE interface × 4"
        },
        {
          "group": "External interface",
          "name": "USB interface",
          "value": "USB 2.0 × 4, USB 3.0 × 4"
        },
        {
          "group": "External interface",
          "name": "Serial port",
          "value": "RS-232 × 2, supports switching to RS-485 and RS-422"
        },
        {
          "group": "External interface",
          "name": "Light interface",
          "value": "24 VDC constant voltage × 4\n(Max. power consumption of single channel is 72 W, total max. power consumption 80 W.)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 144 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 208.5 mm × 105.5 mm (6.4\" × 8.2\" × 4.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 2.1 kg (4.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "0 °C to 50 °C (32 °F to 122 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Firmware (ZIP)",
          "url": "https://192.0.0.240/MVICP-IPDPrj/2025/PJ07PM20250331211_VC系列接口板及IO板优化维护项目/04研发/02软件开发/04软件集成/光源IO控制板/MV_VC3000H_STD_V1.0.0_250605.zip"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:580722182&appId=OR:wt.content.ApplicationData:580722401"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671453446&appId=OR:wt.content.ApplicationData:671453463"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671452808&appId=OR:wt.content.ApplicationData:671452824"
        }
      ]
    },
    {
      "id": "hikrobot-mv-vc3201x-128g60",
      "name": "MV-VC3201X-128G60",
      "brand": "Hikrobot",
      "tab": "vision-controller",
      "sub": "VC3000X Vision Controller，G7400，8GB+128G SSD，Unsupported POE&PCI-E",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-mv-vc3201x-128g60.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6902",
      "attributes": {
        "Product Type": "Vision Controller"
      },
      "description": "Key FeatureAdopts 12th generation Intel® CPU to offer strong performance.Provides extended slot to connect with image frame grabbers.Supports 24-channel GPIO and NPN/PNP switching for output.Adopts GigE interfaces for stable data transmission. Available...",
      "features": [
        "Adopts 12th generation Intel® CPU to offer strong performance.",
        "Provides extended slot to connect with image frame grabbers.",
        "Supports 24-channel GPIO and NPN/PNP switching for output.",
        "Adopts GigE interfaces for stable data transmission."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "VC3000X Vision Controller，G7400，8GB+128G SSD，Unsupported POE&PCI-E"
        },
        {
          "group": "Performance",
          "name": "CPU",
          "value": "Intel®@ Core 12th CeleronTM G7400 @ LGA1700 type CPU.Max.65W TDP"
        },
        {
          "group": "Performance",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Performance",
          "name": "Storage",
          "value": "128 GB SSD"
        },
        {
          "group": "Performance",
          "name": "GPU",
          "value": "Intel® HD Graphics 710"
        },
        {
          "group": "Performance",
          "name": "Operating system",
          "value": "Unactivated 64-bit Windows 10"
        },
        {
          "group": "External interface",
          "name": "Video output",
          "value": "HDMI interface × 1, VGA interface × 1\nSupports independent display outputs at the same time\nMax. resolution 1920 × 1080 @ 60 Hz (HDMI interface)\nMax. resolution 1920 × 1440 @ 60 Hz (VGA interface)"
        },
        {
          "group": "External interface",
          "name": "Digital I/O",
          "value": "Opto-isolated input × 8\nOpto-isolated output × 16 (supports NPN/PNP switching)"
        },
        {
          "group": "External interface",
          "name": "Network interface",
          "value": "GigE interface × 6, including Intel® GigE interface × 2 and Netswift GigE interface × 4"
        },
        {
          "group": "External interface",
          "name": "USB interface",
          "value": "USB 2.0 × 4\nUSB 3.0 × 4"
        },
        {
          "group": "External interface",
          "name": "Serial port",
          "value": "RS-232 × 2, supports switching to RS-485 and RS-422"
        },
        {
          "group": "External interface",
          "name": "Light interface",
          "value": "24 VDC constant voltage × 4\n(Max. power consumption of single channel is 72 W, total max. power consumption 80 W.)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 144 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 208.5 mm × 105.5 mm (6.4\" × 8.2\" × 4.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 2.1 kg (4.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "0 °C to 50 °C (32 °F to 122 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Firmware (ZIP)",
          "url": "https://192.0.0.240/MVICP-IPDPrj/2025/PJ07PM20250331211_VC系列接口板及IO板优化维护项目/04研发/02软件开发/04软件集成/光源IO控制板/MV_VC3000H_STD_V1.0.0_250605.zip"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671452569&appId=OR:wt.content.ApplicationData:671452585"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671453406&appId=OR:wt.content.ApplicationData:671453423"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:580722182&appId=OR:wt.content.ApplicationData:580722401"
        }
      ]
    },
    {
      "id": "hikrobot-mv-vc3202x-128g60",
      "name": "MV-VC3202X-128G60",
      "brand": "Hikrobot",
      "tab": "vision-controller",
      "sub": "VC3000X Vision Controller，G7400，8GB+128G SSD+2T HDD，Unsupported POE&PCI-E",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-mv-vc3202x-128g60.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7488",
      "attributes": {
        "Product Type": "Vision Controller"
      },
      "description": "Key FeatureAdopts 12th generation Intel® CPU to offer strong performance.Provides extended slot to connect with image frame grabbers.Supports 24-channel GPIO and NPN/PNP switching for output.Adopts GigE interfaces for stable data transmission. Available...",
      "features": [
        "Adopts 12th generation Intel® CPU to offer strong performance.",
        "Provides extended slot to connect with image frame grabbers.",
        "Supports 24-channel GPIO and NPN/PNP switching for output.",
        "Adopts GigE interfaces for stable data transmission."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "VC3000X Vision Controller，G7400，8GB+128G SSD+2T HDD，Unsupported POE&PCI-E"
        },
        {
          "group": "Performance",
          "name": "CPU",
          "value": "Intel®@ Core 12th CeleronTM G7400 @ LGA1700 type CPU.Max.65W TDP"
        },
        {
          "group": "Performance",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Performance",
          "name": "Storage",
          "value": "128 GB SSD + 2 TB HDD, mSATA interface × 1"
        },
        {
          "group": "Performance",
          "name": "GPU",
          "value": "Intel® HD Graphics 710"
        },
        {
          "group": "Performance",
          "name": "Operating system",
          "value": "Unactivated 64-bit Windows 10"
        },
        {
          "group": "External interface",
          "name": "Video output",
          "value": "HDMI interface × 1, VGA interface × 1\nSupports independent display outputs at the same time\nMax. resolution 1920 × 1080 @ 60 Hz (HDMI interface)\nMax. resolution 1920 × 1440 @ 60 Hz (VGA interface)"
        },
        {
          "group": "External interface",
          "name": "Digital I/O",
          "value": "Opto-isolated input × 8\nOpto-isolated output × 16 (supports NPN/PNP switching)"
        },
        {
          "group": "External interface",
          "name": "Network interface",
          "value": "GigE interface × 6, including Intel® GigE interface × 2 and Netswift GigE interface × 4"
        },
        {
          "group": "External interface",
          "name": "USB interface",
          "value": "USB 2.0 × 4\nUSB 3.0 × 4"
        },
        {
          "group": "External interface",
          "name": "Serial port",
          "value": "RS-232 × 2, supports switching to RS-485 and RS-422"
        },
        {
          "group": "External interface",
          "name": "Light interface",
          "value": "24 VDC constant voltage × 4\n(Max. power consumption of single channel is 72 W, total max. power consumption 80 W.)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 144 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 208.5 mm × 105.5 mm (6.4\" × 8.2\" × 4.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 2.1 kg (4.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "0 °C to 50 °C (32 °F to 122 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Firmware (ZIP)",
          "url": "https://192.0.0.240/MVICP-IPDPrj/2025/PJ07PM20250331211_VC系列接口板及IO板优化维护项目/04研发/02软件开发/04软件集成/光源IO控制板/MV_VC3000H_STD_V1.0.0_250605.zip"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671452569&appId=OR:wt.content.ApplicationData:671452585"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671453406&appId=OR:wt.content.ApplicationData:671453423"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:580722182&appId=OR:wt.content.ApplicationData:580722401"
        }
      ]
    },
    {
      "id": "hikrobot-mv-vc3301x-128g60",
      "name": "MV-VC3301X-128G60",
      "brand": "Hikrobot",
      "tab": "vision-controller",
      "sub": "VC3000X Vision Controller，12th-I3，8GB+128G SSD，Unsupported POE&PCI-E",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-mv-vc3301x-128g60.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6904",
      "attributes": {
        "Product Type": "Vision Controller"
      },
      "description": "Key FeatureAdopts 12th generation Intel® CPU to offer strong performance.Provides extended slot to connect with image frame grabbers.Supports 24-channel GPIO and NPN/PNP switching for output.Adopts GigE interfaces for stable data transmission. Available...",
      "features": [
        "Adopts 12th generation Intel® CPU to offer strong performance.",
        "Provides extended slot to connect with image frame grabbers.",
        "Supports 24-channel GPIO and NPN/PNP switching for output.",
        "Adopts GigE interfaces for stable data transmission."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "VC3000X Vision Controller，12th-I3，8GB+128G SSD，Unsupported POE&PCI-E"
        },
        {
          "group": "Performance",
          "name": "CPU",
          "value": "Intel®@ Core 12th i3@ LGA1700 type CPU.Max.65W TDP"
        },
        {
          "group": "Performance",
          "name": "Memory",
          "value": "8 GB"
        },
        {
          "group": "Performance",
          "name": "Storage",
          "value": "128 GB SSD"
        },
        {
          "group": "Performance",
          "name": "GPU",
          "value": "Intel® HD Graphics 730"
        },
        {
          "group": "Performance",
          "name": "Operating system",
          "value": "Unactivated 64-bit Windows 10"
        },
        {
          "group": "External interface",
          "name": "Video output",
          "value": "HDMI interface × 1, VGA interface × 1\nSupports independent display outputs at the same time\nMax. resolution 1920 × 1080 @ 60 Hz (HDMI interface)\nMax. resolution 1920 × 1440 @ 60 Hz (VGA interface)"
        },
        {
          "group": "External interface",
          "name": "Digital I/O",
          "value": "Opto-isolated input × 8\nOpto-isolated output × 16 (supports NPN/PNP switching)"
        },
        {
          "group": "External interface",
          "name": "Network interface",
          "value": "GigE interface × 6, including Intel® GigE interface × 2, Netswift GigE interface × 4"
        },
        {
          "group": "External interface",
          "name": "USB interface",
          "value": "USB 2.0 × 4\nUSB 3.0 × 4"
        },
        {
          "group": "External interface",
          "name": "Serial port",
          "value": "RS-232 × 2, supports switching to RS-485 and RS-422"
        },
        {
          "group": "External interface",
          "name": "Light interface",
          "value": "24 VDC constant voltage × 4\n(Max. power consumption of single channel is 72 W, total max. power consumption 80 W.)"
        },
        {
          "group": "Electrical feature",
          "name": "Power supply",
          "value": "24 VDC"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 144 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 208.5 mm × 105.5 mm (6.4\" × 8.2\" × 4.2\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "Approx. 2.1 kg (4.6 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "0 °C to 50 °C (32 °F to 122 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Firmware (ZIP)",
          "url": "https://192.0.0.240/MVICP-IPDPrj/2025/PJ07PM20250331211_VC系列接口板及IO板优化维护项目/04研发/02软件开发/04软件集成/光源IO控制板/MV_VC3000H_STD_V1.0.0_250605.zip"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671452530&appId=OR:wt.content.ApplicationData:671452546"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:671453151&appId=OR:wt.content.ApplicationData:671453183"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:580722182&appId=OR:wt.content.ApplicationData:580722401"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ge1004",
      "name": "MV-GE1004",
      "brand": "Hikrobot",
      "tab": "vision-components",
      "sub": "Quad GigE Frame Grabber",
      "badge": "",
      "price": "",
      "art": "cable",
      "image": "assets/img/hikrobot/hikrobot-mv-ge1004.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6707",
      "attributes": {
        "Product Type": "Vision Components",
        "Interface": "RJ45 × 4"
      },
      "description": "Key FeatureSupports GigE Vision protocol with each GigE interface accessing up to 1 Gbps data transfer speed.Supports PoE with each channel providing 15 W at most.Various indicators indicate frame grabber status in real time.Adopts multiple I/O connectors...",
      "features": [
        "Supports GigE Vision protocol with each GigE interface accessing up to 1 Gbps data transfer speed.",
        "Supports PoE with each channel providing 15 W at most.",
        "Various indicators indicate frame grabber status in real time.",
        "Adopts multiple I/O connectors for input and output.",
        "Provides SDK for secondary development.",
        "Complies with Genlcam standard."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Quad GigE Frame Grabber"
        },
        {
          "group": "Memory",
          "name": "On-board memory",
          "value": "1 GB DDR3-RAM"
        },
        {
          "group": "Host interface",
          "name": "Interconnect",
          "value": "PCI-E gen2 × 4"
        },
        {
          "group": "Host interface",
          "name": "Delivery bandwidth",
          "value": "1720 MB/s (max. transmission bandwidth), 1600 MB/s (sustained transmission bandwidth)"
        },
        {
          "group": "Host interface",
          "name": "Indicator",
          "value": "1"
        },
        {
          "group": "Camera interface",
          "name": "Standard",
          "value": "GigE Vision"
        },
        {
          "group": "Camera interface",
          "name": "Interface",
          "value": "RJ45 × 4"
        },
        {
          "group": "Camera interface",
          "name": "Power output",
          "value": "PoE, each channel provides 15 W at most (ATX 6-pin power required for PoE)"
        },
        {
          "group": "Camera interface",
          "name": "Camera type supported",
          "value": "GigE industrial camera"
        },
        {
          "group": "Camera interface",
          "name": "Camera quantity supported",
          "value": "4 at most"
        },
        {
          "group": "Camera interface",
          "name": "Camera connection speed",
          "value": "1 Gbps"
        },
        {
          "group": "Camera interface",
          "name": "Stream",
          "value": "4"
        },
        {
          "group": "Camera interface",
          "name": "Stream indicator",
          "value": "4 pairs"
        },
        {
          "group": "Processing feature",
          "name": "Pixel format",
          "value": "Mono 8/10/10p/12/12p\nBayer 8/10/10p/12/12p\nYUV422Packed, YUV422_YUYV_Packed\nRGB 8, BGR 8"
        },
        {
          "group": "GPIO",
          "name": "I/O Type",
          "value": "Provides 24 I/O connectors, including opto-isolated input × 4 (4.5 VDC to 28 VDC), opto-isolated output × 4 (4.5 VDC to 28 VDC), RX422 input × 4, TX422 output × 4, TTL input × 4, and TTL output × 4"
        },
        {
          "group": "GPIO",
          "name": "Connector",
          "value": "Female header"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 10 W (without PoE)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "181 mm × 126.3 mm × 21.6 mm (7.1\" × 5.0\" × 0.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 60 °C (32 °F to 140 °F)\nStorage temperature: –20 °C to 70 °C (–4 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "10% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Client software",
          "value": "MVS"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "Windows 7/10/11, Ubuntu 16.04 to 20.04 on Linux"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "WEEE, RoHS, REACH"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:140761798&appId=OR:wt.content.ApplicationData:140762012"
        },
        {
          "label": "User Manual (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:697906294&appId=OR:wt.content.ApplicationData:697906608"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:580712017&appId=OR:wt.content.ApplicationData:580712035"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ge2004p",
      "name": "MV-GE2004P",
      "brand": "Hikrobot",
      "tab": "vision-components",
      "sub": "Quad GbE PoE Adaptor V2.0",
      "badge": "",
      "price": "",
      "art": "cable",
      "image": "",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6710",
      "attributes": {
        "Product Type": "Vision Components",
        "Interface": "RJ45 × 4"
      },
      "description": "Key FeatureSupports IEEE 802.3 protocol.Adopts multiple independent RJ45 connectors.Supports 3U and 4U chassis. Available ModelMV-GE2004PDimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not...",
      "features": [
        "Supports IEEE 802.3 protocol.",
        "Adopts multiple independent RJ45 connectors.",
        "Supports 3U and 4U chassis."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Quad GbE PoE Adaptor V2.0"
        },
        {
          "group": "Host interface",
          "name": "Interconnect",
          "value": "PCI-E gen2 × 4"
        },
        {
          "group": "Host interface",
          "name": "Delivery bandwidth",
          "value": "860 MB/s (max. transmission bandwidth)\n800 MB/s (sustained transmission bandwidth)"
        },
        {
          "group": "Camera interface",
          "name": "Standard",
          "value": "IEEE 802.3"
        },
        {
          "group": "Camera interface",
          "name": "Interface",
          "value": "RJ45 × 4"
        },
        {
          "group": "Camera interface",
          "name": "Camera type supported",
          "value": "GigE industrial camera"
        },
        {
          "group": "Camera interface",
          "name": "Camera quantity supported",
          "value": "4 at most"
        },
        {
          "group": "Camera interface",
          "name": "Camera connection speed",
          "value": "10/100/1000 Mbps"
        },
        {
          "group": "Camera interface",
          "name": "Stream",
          "value": "4"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 9 W (without PoE)"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "181 mm × 126.3 mm × 21.6 mm (7.1\" × 5.0\" × 0.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "201 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 60 °C (32 °F to 140 °F)\nStorage temperature: –20 °C to 70 °C (–4 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "10% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "Windows 7/10/11, Linux"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:540227124&appId=OR:wt.content.ApplicationData:540227142"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:422405419&appId=OR:wt.content.ApplicationData:422405433"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ge2002l-v2-0",
      "name": "MV-GE2002L V2.0",
      "brand": "Hikrobot",
      "tab": "vision-components",
      "sub": "Dual GbE Adaptor Low profile V2.0",
      "badge": "",
      "price": "",
      "art": "cable",
      "image": "assets/img/hikrobot/hikrobot-mv-ge2002l-v2-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7147",
      "attributes": {
        "Product Type": "Vision Components",
        "Interface": "RJ45 × 2"
      },
      "description": "Key FeatureSupports IEEE 802.3 protocol.Adopts multiple independent RJ45 connectors.Supports 2U chassis. Available ModelMV-GE2002L V2.0Dimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not...",
      "features": [
        "Supports IEEE 802.3 protocol.",
        "Adopts multiple independent RJ45 connectors.",
        "Supports 2U chassis."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Dual GbE Adaptor Low profile V2.0"
        },
        {
          "group": "Host interface",
          "name": "Interconnect",
          "value": "PCI-E gen2 × 4"
        },
        {
          "group": "Host interface",
          "name": "Delivery bandwidth",
          "value": "860 MB/s (max. transmission bandwidth)\n800 MB/s (sustained transmission bandwidth)"
        },
        {
          "group": "Camera interface",
          "name": "Standard",
          "value": "IEEE 802.3"
        },
        {
          "group": "Camera interface",
          "name": "Interface",
          "value": "RJ45 × 2"
        },
        {
          "group": "Camera interface",
          "name": "Camera type supported",
          "value": "GigE industrial camera"
        },
        {
          "group": "Camera interface",
          "name": "Camera quantity supported",
          "value": "2 at most"
        },
        {
          "group": "Camera interface",
          "name": "Camera connection speed",
          "value": "10/100/1000 Mbps"
        },
        {
          "group": "Camera interface",
          "name": "Stream",
          "value": "2"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 4.3 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 79.2 mm × 20.7 mm (6.4\" × 3.1\" × 0.8\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "125 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 60 °C (32 °F to 140 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "10% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "Windows 7/10/11, Linux"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:406697663&appId=OR:wt.content.ApplicationData:406697679"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:501423870&appId=OR:wt.content.ApplicationData:501424211"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ge2004l-v2-0",
      "name": "MV-GE2004L V2.0",
      "brand": "Hikrobot",
      "tab": "vision-components",
      "sub": "Quad GbE Adaptor Low profile",
      "badge": "",
      "price": "",
      "art": "cable",
      "image": "assets/img/hikrobot/hikrobot-mv-ge2004l-v2-0.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=7148",
      "attributes": {
        "Product Type": "Vision Components",
        "Interface": "RJ45 ×4"
      },
      "description": "Key FeatureSupports IEEE 802.3 protocol.Adopts multiple independent RJ45 connectors.Supports 2U chassis. Available ModelMV-GE2004L V2.0Dimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not...",
      "features": [
        "Supports IEEE 802.3 protocol.",
        "Adopts multiple independent RJ45 connectors.",
        "Supports 2U chassis."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Quad GbE Adaptor Low profile"
        },
        {
          "group": "Host interface",
          "name": "Interconnect",
          "value": "PCI-E gen2 × 4"
        },
        {
          "group": "Host interface",
          "name": "Delivery bandwidth",
          "value": "860 MB/s (max. transmission bandwidth)\n800 MB/s (sustained transmission bandwidth)"
        },
        {
          "group": "Camera interface",
          "name": "Standard",
          "value": "IEEE 802.3"
        },
        {
          "group": "Camera interface",
          "name": "Interface",
          "value": "RJ45 ×4"
        },
        {
          "group": "Camera interface",
          "name": "Camera type supported",
          "value": "GigE industrial camera"
        },
        {
          "group": "Camera interface",
          "name": "Camera quantity supported",
          "value": "4 at most"
        },
        {
          "group": "Camera interface",
          "name": "Camera connection speed",
          "value": "10/100/1000 Mbps"
        },
        {
          "group": "Camera interface",
          "name": "Stream",
          "value": "4"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 5.5 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "161.4 mm × 79.2 mm × 20.7 mm (6.4\" × 3.1\" × 0.8\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "130 g (0.3 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 60 °C (32 °F to 140 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "10% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "Windows 7/10/11, Linux"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, RoHS, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:406697663&appId=OR:wt.content.ApplicationData:406697679"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:501423870&appId=OR:wt.content.ApplicationData:501424211"
        }
      ]
    },
    {
      "id": "hikrobot-mv-ge2202",
      "name": "MV-GE2202",
      "brand": "Hikrobot",
      "tab": "vision-components",
      "sub": "Dual WX1860 Ehternet Adaptor W/O POE",
      "badge": "",
      "price": "",
      "art": "cable",
      "image": "assets/img/hikrobot/hikrobot-mv-ge2202.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6715",
      "attributes": {
        "Product Type": "Vision Components",
        "Interface": "RJ45 × 2"
      },
      "description": "Key FeatureSupports IEEE 802.3 protocol.Adopts multiple independent RJ45 connectors.Supports 3U and 4U chassis. Available ModelMV-GE2202Dimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not...",
      "features": [
        "Supports IEEE 802.3 protocol.",
        "Adopts multiple independent RJ45 connectors.",
        "Supports 3U and 4U chassis."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "Dual WX1860 Ehternet Adaptor W/O POE"
        },
        {
          "group": "Performance",
          "name": "Main chip",
          "value": "WX1860 chip"
        },
        {
          "group": "Host interface",
          "name": "Interconnect",
          "value": "PCI-E gen2 × 4"
        },
        {
          "group": "Host interface",
          "name": "Delivery bandwidth",
          "value": "860 MB/s (max. transmission bandwidth)\n800 MB/s (sustained transmission bandwidth)"
        },
        {
          "group": "Camera interface",
          "name": "Standard",
          "value": "IEEE 802.3"
        },
        {
          "group": "Camera interface",
          "name": "Interface",
          "value": "RJ45 × 2"
        },
        {
          "group": "Camera interface",
          "name": "Camera type supported",
          "value": "GigE industrial camera"
        },
        {
          "group": "Camera interface",
          "name": "Camera quantity supported",
          "value": "2 at most"
        },
        {
          "group": "Camera interface",
          "name": "Camera connection speed",
          "value": "10/100/1000 Mbps"
        },
        {
          "group": "Camera interface",
          "name": "Stream",
          "value": "2"
        },
        {
          "group": "Electrical feature",
          "name": "Power consumption",
          "value": "Typ. 2 W"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "181 mm × 126.3 mm × 21.6 mm (7.1\" × 5.0\" × 0.9\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "190 g (0.4 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 60 °C (32 °F to 140 °F)\nStorage temperature: –30 °C to 70 °C (–22 °F to 158 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "10% RH to 95% RH (no condensation)"
        },
        {
          "group": "General",
          "name": "Operating system",
          "value": "Windows 7, 64-bit Windows 10, Linux"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "CE, KC"
        }
      ],
      "docs": [
        {
          "label": "Drawing (RAR)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:157993830&appId=OR:wt.content.ApplicationData:157993847"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:501423215&appId=OR:wt.content.ApplicationData:501423236"
        }
      ]
    },
    {
      "id": "hikrobot-mvl-hf0628m-6mpe",
      "name": "MVL-HF0628M-6MPE",
      "brand": "Hikrobot",
      "tab": "lens",
      "sub": "6mm, F2.8, 1/1.8\", 6MP Lens, C-Mount",
      "badge": "",
      "price": "",
      "art": "lens",
      "image": "assets/img/hikrobot/hikrobot-mvl-hf0628m-6mpe.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=4871",
      "attributes": {
        "Product Type": "Lens"
      },
      "description": "Key FeatureHigher image clarity and contrast ratioUltra-low distortion and higher relative illumination rateGood optical performance at ultra-short working distanceCompact design, convenient for device integratio Available ModelMVL-HF0628M-6MPEDimension...",
      "features": [
        "Higher image clarity and contrast ratio",
        "Ultra-low distortion and higher relative illumination rate",
        "Good optical performance at ultra-short working distance",
        "Compact design, convenient for device integratio"
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "6mm, F2.8, 1/1.8\", 6MP Lens, C-Mount"
        },
        {
          "group": "Performance",
          "name": "Focal length",
          "value": "6 mm"
        },
        {
          "group": "Performance",
          "name": "F-number",
          "value": "F2.8 to F16"
        },
        {
          "group": "Performance",
          "name": "Image size",
          "value": "Ø9 mm (1/1.8'')"
        },
        {
          "group": "Performance",
          "name": "Distortion",
          "value": "–0.103%"
        },
        {
          "group": "Performance",
          "name": "Minimum object distance",
          "value": "0.1 m"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "D (8.96 mm): 73.49°\nH (7.38 mm): 63.11°\nV (4.92 mm): 44.59°"
        },
        {
          "group": "Mechanical",
          "name": "Iris control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Focus control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Filter thread",
          "value": "M37.5×P0.5"
        },
        {
          "group": "Mechanical",
          "name": "Mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Flange back length",
          "value": "17.526 mm"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Ø39 mm × 32.53 mm (Ø1.5\" × 1.3\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "65.8 g (0.1 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "–10 °C to 50 °C (14 °F to 122 °F)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS 2.0"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:135813478&appId=OR:wt.content.ApplicationData:135813490"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:574778231&appId=OR:wt.content.ApplicationData:574778250"
        }
      ]
    },
    {
      "id": "hikrobot-mvl-hf0828m-6mpe",
      "name": "MVL-HF0828M-6MPE",
      "brand": "Hikrobot",
      "tab": "lens",
      "sub": "8mm, F2.8, 1/1.8\", 6MP Lens, C-Mount",
      "badge": "",
      "price": "",
      "art": "lens",
      "image": "assets/img/hikrobot/hikrobot-mvl-hf0828m-6mpe.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=4875",
      "attributes": {
        "Product Type": "Lens"
      },
      "description": "Key FeatureHigher image clarity and contrast ratioUltra-low distortion and higher relative illumination rateGood optical performance at ultra-short working distanceCompact design, convenient for device integration Available ModelMVL-HF0828M-6MPEDimension...",
      "features": [
        "Higher image clarity and contrast ratio",
        "Ultra-low distortion and higher relative illumination rate",
        "Good optical performance at ultra-short working distance",
        "Compact design, convenient for device integration"
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "8mm, F2.8, 1/1.8\", 6MP Lens, C-Mount"
        },
        {
          "group": "Performance",
          "name": "Focal length",
          "value": "8 mm"
        },
        {
          "group": "Performance",
          "name": "F-number",
          "value": "F2.8 to F16"
        },
        {
          "group": "Performance",
          "name": "Image size",
          "value": "Ø9 mm (1/1.8\")"
        },
        {
          "group": "Performance",
          "name": "Distortion",
          "value": "0.049%"
        },
        {
          "group": "Performance",
          "name": "Minimum object distance",
          "value": "0.1 m"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "D(8.96mm):58.50°\nH(7.38mm):49.46°\nV(4.92mm):34.19°"
        },
        {
          "group": "Mechanical",
          "name": "Iris control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Focus control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Filter thread",
          "value": "M30.5 × P0.5"
        },
        {
          "group": "Mechanical",
          "name": "Mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Flange back length",
          "value": "17.526 mm"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Ø33 mm × 34.5 mm (Ø1.3\" × 1.4\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "63.3 g (0.1 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "–10 °C to 50 °C (14 °F to 122 °F)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS 2.0"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:574777984&appId=OR:wt.content.ApplicationData:574778203"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:59598542&appId=OR:wt.content.ApplicationData:59598554"
        }
      ]
    },
    {
      "id": "hikrobot-mvl-hf1228m-6mpe",
      "name": "MVL-HF1228M-6MPE",
      "brand": "Hikrobot",
      "tab": "lens",
      "sub": "12mm, F2.8, 1/1.8\", 6MP Lens, C-Mount",
      "badge": "",
      "price": "",
      "art": "lens",
      "image": "assets/img/hikrobot/hikrobot-mvl-hf1228m-6mpe.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=4879",
      "attributes": {
        "Product Type": "Lens"
      },
      "description": "Key FeatureHigher image clarity and contrast ratio.Ultra-low distortion and higher relative illumination rateGood optical performance at ultra-short working distanceCompact design, convenient for device integration Available ModelMVL-HF1228M-6MPEDimension...",
      "features": [
        "Higher image clarity and contrast ratio.",
        "Ultra-low distortion and higher relative illumination rate",
        "Good optical performance at ultra-short working distance",
        "Compact design, convenient for device integration"
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "12mm, F2.8, 1/1.8\", 6MP Lens, C-Mount"
        },
        {
          "group": "Performance",
          "name": "Focal length",
          "value": "12 mm"
        },
        {
          "group": "Performance",
          "name": "F-number",
          "value": "F2.8 to F16"
        },
        {
          "group": "Performance",
          "name": "Image size",
          "value": "Ø9 mm (1/1.8'')"
        },
        {
          "group": "Performance",
          "name": "Distortion",
          "value": "–0.005%"
        },
        {
          "group": "Performance",
          "name": "Minimum object distance",
          "value": "0.1 m"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "D(8.96mm):40.94°\nH(7.38mm):34.14°\nV(4.92mm):23.17°"
        },
        {
          "group": "Mechanical",
          "name": "Iris control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Focus control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Filter thread",
          "value": "M27 × P0.5"
        },
        {
          "group": "Mechanical",
          "name": "Mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Flange back length",
          "value": "17.526mm"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Ø33 mm × 40.2 mm (Ø1.3\" × 1.6\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "61.7 g (0.1 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "–10 °C to 50 °C (14 °F to 122 °F)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS 2.0"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:59598560&appId=OR:wt.content.ApplicationData:59598572"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:574777937&appId=OR:wt.content.ApplicationData:574777956"
        }
      ]
    },
    {
      "id": "hikrobot-mvl-hf1628m-6mpe",
      "name": "MVL-HF1628M-6MPE",
      "brand": "Hikrobot",
      "tab": "lens",
      "sub": "16mm, F2.8, 1/1.8\", 6MP Lens, C-Mount",
      "badge": "",
      "price": "",
      "art": "lens",
      "image": "assets/img/hikrobot/hikrobot-mvl-hf1628m-6mpe.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=4883",
      "attributes": {
        "Product Type": "Lens"
      },
      "description": "Key FeatureHigher image clarity and contrast ratioUltra-low distortion and higher relative illumination rateGood optical performance at ultra-short working distanceCompact design, convenient for device integration Available ModelMVL-HF1628M-6MPEDimension...",
      "features": [
        "Higher image clarity and contrast ratio",
        "Ultra-low distortion and higher relative illumination rate",
        "Good optical performance at ultra-short working distance",
        "Compact design, convenient for device integration"
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "16mm, F2.8, 1/1.8\", 6MP Lens, C-Mount"
        },
        {
          "group": "Performance",
          "name": "Focal length",
          "value": "16 mm"
        },
        {
          "group": "Performance",
          "name": "F-number",
          "value": "F2.8 to F16"
        },
        {
          "group": "Performance",
          "name": "Image size",
          "value": "Ø9 mm (1/1.8\")"
        },
        {
          "group": "Performance",
          "name": "Distortion",
          "value": "–0.018%"
        },
        {
          "group": "Performance",
          "name": "Minimum object distance",
          "value": "0.1 m"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "D(8.96mm):31.28°\nH(7.38mm):25.94°\nV(4.92mm):17.48°"
        },
        {
          "group": "Mechanical",
          "name": "Iris control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Focus control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Filter thread",
          "value": "M27 × P0.5"
        },
        {
          "group": "Mechanical",
          "name": "Mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Flange back length",
          "value": "17.526 mm"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Ø33 mm × 31.9 mm (Ø1.3\" × 1.3\")"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "56.1 g (0.1 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "–10 °C to 50 °C (14 °F to 122 °F)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS 2.0"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:59598578&appId=OR:wt.content.ApplicationData:59598590"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:574777790&appId=OR:wt.content.ApplicationData:574777909"
        }
      ]
    },
    {
      "id": "hikrobot-mvl-hf2528m-6mpe",
      "name": "MVL-HF2528M-6MPE",
      "brand": "Hikrobot",
      "tab": "lens",
      "sub": "25mm, F2.8, 1/1.8\", 6MP Lens, C-Mount",
      "badge": "",
      "price": "",
      "art": "lens",
      "image": "assets/img/hikrobot/hikrobot-mvl-hf2528m-6mpe.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=4887",
      "attributes": {
        "Product Type": "Lens"
      },
      "description": "Key FeatureHigher image clarity and contrast ratioUltra-low distortion and higher relative illumination rateGood optical performance at ultra-short working distanceCompact design, convenient for device integration Available ModelMVL-HF2528M-6MPEDimension...",
      "features": [
        "Higher image clarity and contrast ratio",
        "Ultra-low distortion and higher relative illumination rate",
        "Good optical performance at ultra-short working distance",
        "Compact design, convenient for device integration"
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "25mm, F2.8, 1/1.8\", 6MP Lens, C-Mount"
        },
        {
          "group": "Performance",
          "name": "Focal length",
          "value": "25 mm"
        },
        {
          "group": "Performance",
          "name": "F-number",
          "value": "F2.8 to F16"
        },
        {
          "group": "Performance",
          "name": "Image size",
          "value": "Ø9 mm (1/1.8'')"
        },
        {
          "group": "Performance",
          "name": "Distortion",
          "value": "–0.028%"
        },
        {
          "group": "Performance",
          "name": "Minimum object distance",
          "value": "0.2 m"
        },
        {
          "group": "Performance",
          "name": "Field of view",
          "value": "D (8.96 mm): 20.32°\nH (7.38 mm): 16.77°\nV (4.92 mm): 11.24°"
        },
        {
          "group": "Mechanical",
          "name": "Iris control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Focus control",
          "value": "Manual"
        },
        {
          "group": "Mechanical",
          "name": "Filter thread",
          "value": "M27 × P0.5"
        },
        {
          "group": "Mechanical",
          "name": "Mount",
          "value": "C-mount"
        },
        {
          "group": "Mechanical",
          "name": "Flange back length",
          "value": "17.526 mm"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Ø33 mm × 30.22 mm (Ø1.3'' x 1.2'')"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "48.1 g (0.1 lb.)"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "–10 °C to 50 °C (14 °F to 122 °F)"
        },
        {
          "group": "General",
          "name": "Certification",
          "value": "RoHS 2.0"
        }
      ],
      "docs": [
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:575451896&appId=OR:wt.content.ApplicationData:575452215"
        },
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:88807570&appId=OR:wt.content.ApplicationData:88807581"
        }
      ]
    },
    {
      "id": "hikrobot-mv-lrss-h-80-w",
      "name": "MV-LRSS-H-80-W",
      "brand": "Hikrobot",
      "tab": "light-source",
      "sub": "MV-LRSS-H-80-W",
      "badge": "",
      "price": "",
      "art": "ring",
      "image": "assets/img/hikrobot/hikrobot-mv-lrss-h-80-w.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6406",
      "attributes": {
        "Product Type": "Light Source"
      },
      "description": "Key FeatureProvides high uniformity illumination.Supports various sizes of outer diameter. Available ModelMV-LRSS-H-80-WDimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not assume the...",
      "features": [
        "Provides high uniformity illumination.",
        "Supports various sizes of outer diameter."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-LRSS-H-80-W"
        },
        {
          "group": "Performance",
          "name": "Color",
          "value": "White"
        },
        {
          "group": "Performance",
          "name": "Center illuminance",
          "value": "≥14000 Lux@WD=100 mm"
        },
        {
          "group": "Performance",
          "name": "Best working distance",
          "value": "30~50 mm"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "/"
        },
        {
          "group": "Performance",
          "name": "Color temperature",
          "value": "6000 ~ 7000K"
        },
        {
          "group": "Electrical feature",
          "name": "Power",
          "value": "8.7 W"
        },
        {
          "group": "Electrical feature",
          "name": "Connector type",
          "value": "SMR-03V-B"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Φ80 mm × 18 mm"
        },
        {
          "group": "Mechanical",
          "name": "Bore dimension",
          "value": "Φ40 mm"
        },
        {
          "group": "Mechanical",
          "name": "Emitting area length",
          "value": "Φ66 mm"
        },
        {
          "group": "Mechanical",
          "name": "LED rows",
          "value": "1"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "131 g"
        },
        {
          "group": "Mechanical",
          "name": "Cable length",
          "value": "1 m"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 90% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Diffuse plate included",
          "value": "PMMA"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924484&appId=OR:wt.content.ApplicationData:495924498"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924821&appId=OR:wt.content.ApplicationData:495924838"
        }
      ]
    },
    {
      "id": "hikrobot-mv-lrss-h-120-w",
      "name": "MV-LRSS-H-120-W",
      "brand": "Hikrobot",
      "tab": "light-source",
      "sub": "MV-LRSS-H-120-W",
      "badge": "",
      "price": "",
      "art": "ring",
      "image": "assets/img/hikrobot/hikrobot-mv-lrss-h-120-w.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6468",
      "attributes": {
        "Product Type": "Light Source"
      },
      "description": "Key FeatureProvides high uniformity illumination.Supports various sizes of outer diameter. Available ModelMV-LRSS-H-120-WDimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not assume the...",
      "features": [
        "Provides high uniformity illumination.",
        "Supports various sizes of outer diameter."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-LRSS-H-120-W"
        },
        {
          "group": "Performance",
          "name": "Color",
          "value": "White"
        },
        {
          "group": "Performance",
          "name": "Center illuminance",
          "value": "≥15000 Lux@WD=100 mm"
        },
        {
          "group": "Performance",
          "name": "Best working distance",
          "value": "30~60 mm"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "/"
        },
        {
          "group": "Performance",
          "name": "Color temperature",
          "value": "6000 ~ 7000K"
        },
        {
          "group": "Electrical feature",
          "name": "Power",
          "value": "13.1 W"
        },
        {
          "group": "Electrical feature",
          "name": "Connector type",
          "value": "SMR-03V-B"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Φ120 mm × 18 mm"
        },
        {
          "group": "Mechanical",
          "name": "Bore dimension",
          "value": "Φ75 mm"
        },
        {
          "group": "Mechanical",
          "name": "Emitting area length",
          "value": "Φ106 mm"
        },
        {
          "group": "Mechanical",
          "name": "LED rows",
          "value": "1"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "224 g"
        },
        {
          "group": "Mechanical",
          "name": "Cable length",
          "value": "1 m"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 90% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Diffuse plate included",
          "value": "PMMA"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924484&appId=OR:wt.content.ApplicationData:495924498"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924821&appId=OR:wt.content.ApplicationData:495924838"
        }
      ]
    },
    {
      "id": "hikrobot-mv-lrss-h-160-w",
      "name": "MV-LRSS-H-160-W",
      "brand": "Hikrobot",
      "tab": "light-source",
      "sub": "MV-LRSS-H-160-W",
      "badge": "",
      "price": "",
      "art": "ring",
      "image": "assets/img/hikrobot/hikrobot-mv-lrss-h-160-w.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6477",
      "attributes": {
        "Product Type": "Light Source"
      },
      "description": "Key FeatureProvides high uniformity illumination.Supports various sizes of outer diameter. Available ModelMV-LRSS-H-160-WDimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not assume the...",
      "features": [
        "Provides high uniformity illumination.",
        "Supports various sizes of outer diameter."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-LRSS-H-160-W"
        },
        {
          "group": "Performance",
          "name": "Color",
          "value": "White"
        },
        {
          "group": "Performance",
          "name": "Center illuminance",
          "value": "≥18000 Lux@WD=100 mm"
        },
        {
          "group": "Performance",
          "name": "Best working distance",
          "value": "30~80 mm"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "/"
        },
        {
          "group": "Performance",
          "name": "Color temperature",
          "value": "6000 ~ 7000K"
        },
        {
          "group": "Electrical feature",
          "name": "Power",
          "value": "17.4 W"
        },
        {
          "group": "Electrical feature",
          "name": "Connector type",
          "value": "SMR-03V-B"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Φ160 mm × 18 mm"
        },
        {
          "group": "Mechanical",
          "name": "Bore dimension",
          "value": "Φ116 mm"
        },
        {
          "group": "Mechanical",
          "name": "Emitting area length",
          "value": "Φ146 mm"
        },
        {
          "group": "Mechanical",
          "name": "LED rows",
          "value": "1"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "298 g"
        },
        {
          "group": "Mechanical",
          "name": "Cable length",
          "value": "1 m"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 90% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Diffuse plate included",
          "value": "PMMA"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924484&appId=OR:wt.content.ApplicationData:495924498"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924821&appId=OR:wt.content.ApplicationData:495924838"
        }
      ]
    },
    {
      "id": "hikrobot-mv-lrss-h-200-w",
      "name": "MV-LRSS-H-200-W",
      "brand": "Hikrobot",
      "tab": "light-source",
      "sub": "MV-LRSS-H-200-W",
      "badge": "",
      "price": "",
      "art": "ring",
      "image": "assets/img/hikrobot/hikrobot-mv-lrss-h-200-w.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6470",
      "attributes": {
        "Product Type": "Light Source"
      },
      "description": "Key FeatureProvides high uniformity illumination.Supports various sizes of outer diameter. Available ModelMV-LRSS-H-200-WDimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not assume the...",
      "features": [
        "Provides high uniformity illumination.",
        "Supports various sizes of outer diameter."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-LRSS-H-200-W"
        },
        {
          "group": "Performance",
          "name": "Color",
          "value": "White"
        },
        {
          "group": "Performance",
          "name": "Center illuminance",
          "value": "≥19000 Lux@WD=100 mm"
        },
        {
          "group": "Performance",
          "name": "Best working distance",
          "value": "30~80 mm"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "/"
        },
        {
          "group": "Performance",
          "name": "Color temperature",
          "value": "6000 ~ 7000K"
        },
        {
          "group": "Electrical feature",
          "name": "Power",
          "value": "21.8 W"
        },
        {
          "group": "Electrical feature",
          "name": "Connector type",
          "value": "SMR-03V-B"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Φ200 mm × 34 mm"
        },
        {
          "group": "Mechanical",
          "name": "Bore dimension",
          "value": "Φ148 mm"
        },
        {
          "group": "Mechanical",
          "name": "Emitting area length",
          "value": "Φ186 mm"
        },
        {
          "group": "Mechanical",
          "name": "LED rows",
          "value": "1"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "564 g"
        },
        {
          "group": "Mechanical",
          "name": "Cable length",
          "value": "1 m"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 90% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Diffuse plate included",
          "value": "PMMA"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924484&appId=OR:wt.content.ApplicationData:495924498"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924821&appId=OR:wt.content.ApplicationData:495924838"
        }
      ]
    },
    {
      "id": "hikrobot-mv-lrss-h-250-w",
      "name": "MV-LRSS-H-250-W",
      "brand": "Hikrobot",
      "tab": "light-source",
      "sub": "MV-LRSS-H-250-W",
      "badge": "",
      "price": "",
      "art": "ring",
      "image": "assets/img/hikrobot/hikrobot-mv-lrss-h-250-w.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/productdetail/?id=6479",
      "attributes": {
        "Product Type": "Light Source"
      },
      "description": "Key FeatureProvides high uniformity illumination.Supports various sizes of outer diameter. Available ModelMV-LRSS-H-250-WDimension *The data herein may vary based on the environment, objects and other various factors, and HIKROBOT shall not assume the...",
      "features": [
        "Provides high uniformity illumination.",
        "Supports various sizes of outer diameter."
      ],
      "specs": [
        {
          "group": "Model",
          "name": "Type",
          "value": "MV-LRSS-H-250-W"
        },
        {
          "group": "Performance",
          "name": "Color",
          "value": "White"
        },
        {
          "group": "Performance",
          "name": "Center illuminance",
          "value": "≥20000 Lux@WD=100 mm"
        },
        {
          "group": "Performance",
          "name": "Best working distance",
          "value": "60~120 mm"
        },
        {
          "group": "Performance",
          "name": "Wavelength",
          "value": "/"
        },
        {
          "group": "Performance",
          "name": "Color temperature",
          "value": "6000 ~ 7000K"
        },
        {
          "group": "Electrical feature",
          "name": "Power",
          "value": "26.2 W"
        },
        {
          "group": "Electrical feature",
          "name": "Connector type",
          "value": "SMR-03V-B"
        },
        {
          "group": "Mechanical",
          "name": "Dimension",
          "value": "Φ250 mm × 34 mm"
        },
        {
          "group": "Mechanical",
          "name": "Bore dimension",
          "value": "Φ190 mm"
        },
        {
          "group": "Mechanical",
          "name": "Emitting area length",
          "value": "Φ236 mm"
        },
        {
          "group": "Mechanical",
          "name": "LED rows",
          "value": "1"
        },
        {
          "group": "Mechanical",
          "name": "Weight",
          "value": "763 g"
        },
        {
          "group": "Mechanical",
          "name": "Cable length",
          "value": "1 m"
        },
        {
          "group": "Mechanical",
          "name": "Temperature",
          "value": "Working temperature: 0 °C to 40 °C (32 °F to 104 °F)\nStorage temperature: –20 °C to 60 °C (–4 °F to 140 °F)"
        },
        {
          "group": "Mechanical",
          "name": "Humidity",
          "value": "20% RH to 90% RH (no condensation)"
        },
        {
          "group": "Mechanical",
          "name": "Diffuse plate included",
          "value": "PMMA"
        }
      ],
      "docs": [
        {
          "label": "Drawing (ZIP)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924484&appId=OR:wt.content.ApplicationData:495924498"
        },
        {
          "label": "Data Sheet (PDF)",
          "url": "https://itapi.hikvision.com/api/?objId=OR:wt.doc.WTDocument:495924821&appId=OR:wt.content.ApplicationData:495924838"
        }
      ]
    },
    {
      "id": "hikrobot-vac3000-series",
      "name": "VAC3000 Series",
      "brand": "Hikrobot",
      "tab": "ai-system",
      "sub": "VAC3000 Series",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-vac3000-series.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/visionproduct/?firstModuleId=228&secondaryModuleId=229",
      "attributes": {
        "Product Type": "AI Training & Inference System"
      },
      "description": "The VAC3000 AI inference terminal is designed for edge deployment in industrial scenarios. It runs deep-learning inference workloads with dedicated AI accelerator cards and is deeply integrated with Hikrobot VisionMaster, covering positioning, measurement, identification and defect-detection tasks on an open X86 architecture.",
      "features": []
    },
    {
      "id": "hikrobot-vac5000-series",
      "name": "VAC5000 Series",
      "brand": "Hikrobot",
      "tab": "ai-system",
      "sub": "VAC5000 Series",
      "badge": "",
      "price": "",
      "art": "controller",
      "image": "assets/img/hikrobot/hikrobot-vac5000-series.png",
      "ref": "https://www.hikrobotics.com/en/machinevision/visionproduct/?firstModuleId=228&secondaryModuleId=230",
      "attributes": {
        "Product Type": "AI Training & Inference System"
      },
      "description": "The VAC5000 AI inference terminal carries two AI accelerator cards for concurrent inference of multiple AI modules. Deeply integrated with Hikrobot VisionMaster, it meets edge-deployment needs for high-resolution, high-throughput industrial inspection on an open X86 architecture.",
      "features": []
    }
  ]
};
