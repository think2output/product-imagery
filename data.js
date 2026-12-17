/*
  PORTFOLIO DATA
  Everything the page shows is listed here. To add a project, copy one block
  inside "projects", change the text and file paths, and save.

  comparison:
    "slider"        draggable before/after. Use only when both crops line up.
    "side-by-side"  reference next to the result. Use for different angles.
  visible: false hides a block without deleting it.
  order: lower numbers come first.
  Every image needs its real pixel size (w, h) so the page never jumps.
*/
window.PORTFOLIO = {
  projects: [
    {
      id: "matte-bottle",
      order: 1,
      visible: true,
      featured: true,
      title: "Matte bottle, wet light",
      category: "Scalp care / Packaging",
      materials: "Matte black body, gloss cap, white label type, water on the surface",
      challenge:
        "A near-black matte bottle can lose its outline against skin and white porcelain. The aim was to keep the silhouette, keep the logotype and label layout in their original positions, and add water that looks natural on a matte finish.",
      status: "Concept imagery created for a client proposal. Not a commissioned campaign.",
      tool: "Higgsfield",
      comparison: "slider",
      motion: "matte-bottle",
      slider: {
        before: { src: "assets/projects/01-matte-bottle/compare-reference.webp", w: 606, h: 979 },
        after: { src: "assets/projects/01-matte-bottle/compare-result.webp", w: 606, h: 979 },
        alt: "The same bottle crop from the reference photograph and from the generated scene",
        caption: "Drag to compare. The same crop of the bottle, taken from the reference and from the generated scene."
      },
      references: [
        {
          src: "assets/projects/01-matte-bottle/reference-720.webp",
          full: "assets/projects/01-matte-bottle/reference.webp",
          w: 1280, h: 1280, surface: "photo",
          alt: "Reference: black shampoo bottle on a grey studio background"
        }
      ],
      results: [
        {
          src: "assets/projects/01-matte-bottle/result-01-720.webp",
          full: "assets/projects/01-matte-bottle/result-01.webp",
          w: 1280, h: 2267,
          alt: "Result: the bottle on a wet bath ledge with a model resting behind it"
        }
      ]
    },
    {
      id: "moulded-clog",
      order: 2,
      visible: true,
      featured: true,
      title: "Moulded clog, winter street",
      category: "Footwear",
      materials: "Ribbed moulded upper, sculpted sole, fleece lining",
      challenge:
        "An all-black shoe easily reads as a flat shape. The ribbing on the upper and the cut lines of the sole needed to stay visible in a walking pose on a snow-lit street.",
      status: "",
      tool: "Higgsfield",
      comparison: "side-by-side",
      motion: "winter-street",
      references: [
        {
          src: "assets/projects/02-moulded-clog/reference-720.webp",
          full: "assets/projects/02-moulded-clog/reference.webp",
          w: 1280, h: 1837, surface: "photo",
          alt: "Reference: a pair of black ribbed clogs with cream fleece lining on white"
        }
      ],
      results: [
        {
          src: "assets/projects/02-moulded-clog/result-01-720.webp",
          full: "assets/projects/02-moulded-clog/result-01.webp",
          w: 1280, h: 2293,
          alt: "Result: the clogs worn with dark denim and a shearling jacket, walking on snow"
        }
      ]
    },
    {
      id: "fleece-set",
      order: 3,
      visible: true,
      featured: false,
      title: "Fleece set, city street",
      category: "Apparel",
      materials: "Brushed fleece, two-way zip, cargo pockets, drawcords",
      challenge:
        "The reference photograph crops the figure at the neck. The result shows the full figure in a new location and pose, keeping the cargo pocket placement, the two-way zip and the oversized proportions.",
      status: "",
      tool: "Higgsfield",
      comparison: "side-by-side",
      references: [
        {
          src: "assets/projects/03-fleece-set/reference-720.webp",
          full: "assets/projects/03-fleece-set/reference.webp",
          w: 1280, h: 1280, surface: "photo",
          alt: "Reference: grey fleece zip hoodie and wide cargo trousers photographed on a street"
        }
      ],
      results: [
        {
          src: "assets/projects/03-fleece-set/result-01-720.webp",
          full: "assets/projects/03-fleece-set/result-01.webp",
          w: 1280, h: 2293,
          alt: "Result: a model wearing the same grey fleece set outside a concrete cafe"
        }
      ]
    },
    {
      id: "fleece-jackets",
      order: 4,
      visible: true,
      featured: false,
      title: "Two colourways, one frame",
      category: "Apparel",
      materials: "Brushed fleece, stand collar, full zip, elastic cuff",
      challenge:
        "Two flat product shots placed on two models in a single scene. Each jacket keeps its own colour, collar height and cuff under the same daylight.",
      status: "",
      tool: "Higgsfield",
      comparison: "side-by-side",
      references: [
        {
          src: "assets/projects/04-fleece-jackets/reference-01-720.webp",
          full: "assets/projects/04-fleece-jackets/reference-01.webp",
          w: 1280, h: 1599, surface: "cutout",
          alt: "Reference: ivory fleece zip jacket, flat product shot"
        },
        {
          src: "assets/projects/04-fleece-jackets/reference-02-720.webp",
          full: "assets/projects/04-fleece-jackets/reference-02.webp",
          w: 1280, h: 1599, surface: "cutout",
          alt: "Reference: olive fleece zip jacket, flat product shot"
        }
      ],
      results: [
        {
          src: "assets/projects/04-fleece-jackets/result-01-720.webp",
          full: "assets/projects/04-fleece-jackets/result-01.webp",
          w: 1280, h: 2276,
          alt: "Result: two models wearing the olive and ivory fleece jackets outside a corner shop"
        }
      ]
    },
    {
      // Hidden for now: the leather patch lettering did not carry over cleanly.
      id: "corduroy-trouser",
      order: 5,
      visible: false,
      featured: false,
      title: "Corduroy trouser, campus autumn",
      category: "Apparel",
      materials: "Wide-wale corduroy, patch pocket, leather label",
      challenge:
        "Keeping the vertical wale readable across a full walking stride, with the patch pocket and label in the right place.",
      status: "",
      tool: "Higgsfield",
      comparison: "side-by-side",
      references: [
        {
          src: "assets/projects/05-corduroy-trouser/reference-720.webp",
          full: "assets/projects/05-corduroy-trouser/reference.webp",
          w: 1280, h: 1280, surface: "photo",
          alt: "Reference: navy corduroy trousers photographed from the side"
        }
      ],
      results: [
        {
          src: "assets/projects/05-corduroy-trouser/result-01-720.webp",
          full: "assets/projects/05-corduroy-trouser/result-01.webp",
          w: 1280, h: 2293,
          alt: "Result: a model wearing the navy corduroy trousers on a tree-lined campus road"
        }
      ]
    }
  ],

  /* Material studies: real crops of the images above, never upscaled. */
  studies: [
    {
      visible: true,
      span: 5,
      title: "Leather & shearling",
      caption: "Scene styling generated around the product: pebbled leather, shearling pile, zip teeth and buckle hardware.",
      frames: [
        { label: "Result", src: "assets/projects/02-moulded-clog/detail-02.webp", w: 580, h: 580,
          full: "assets/projects/02-moulded-clog/result-01.webp", fw: 1280, fh: 2293,
          alt: "Crop of a black leather jacket with shearling collar and metal buckles" }
      ]
    },
    {
      visible: true,
      span: 7,
      title: "Moulded ribbing",
      caption: "The fine diagonal texture inside each rib and the grey inset of the sole, from studio light to snow.",
      frames: [
        { label: "Reference", src: "assets/projects/02-moulded-clog/detail-reference.webp", w: 680, h: 680,
          full: "assets/projects/02-moulded-clog/reference.webp", fw: 1280, fh: 1837,
          alt: "Crop of the reference clog showing concentric ribs" },
        { label: "Result", src: "assets/projects/02-moulded-clog/detail-01.webp", w: 470, h: 470,
          full: "assets/projects/02-moulded-clog/result-01.webp", fw: 1280, fh: 2293,
          alt: "Crop of the generated clog in snow showing the same ribs" }
      ]
    },
    {
      visible: true,
      span: 7,
      title: "Brushed fleece",
      caption: "Pocket flap, bound edges and the nap of the fabric, from a standing pose to a walking one.",
      frames: [
        { label: "Reference", src: "assets/projects/03-fleece-set/detail-reference.webp", w: 320, h: 320,
          full: "assets/projects/03-fleece-set/reference.webp", fw: 1280, fh: 1280,
          alt: "Crop of the reference cargo pocket" },
        { label: "Result", src: "assets/projects/03-fleece-set/detail-01.webp", w: 440, h: 440,
          full: "assets/projects/03-fleece-set/result-01.webp", fw: 1280, fh: 2293,
          alt: "Crop of the generated cargo pocket" }
      ]
    },
    {
      visible: true,
      span: 5,
      title: "Matte finish & water",
      caption: "Gloss cap against a matte body, with water droplets resting on the surface.",
      frames: [
        { label: "Result", src: "assets/projects/01-matte-bottle/detail-01.webp", w: 380, h: 475,
          full: "assets/projects/01-matte-bottle/result-01.webp", fw: 1280, fh: 2267,
          alt: "Crop of the bottle cap and shoulder with water droplets" }
      ]
    }
  ],

  /*
    Films. The first five visible films play together, muted, at the top of the page.
    loop   = small silent copy used on the page
    src    = full-quality copy with sound, opened in the viewer
    poster = still shown before the film loads
    A project can show one of these next to its result: add  motion: "film id"  to the project.
  */
  films: [
    { id: "winter-street", order: 1, visible: true, title: "Winter street", note: "Shearling jacket, moulded clog",
      loop: "assets/videos/film-01-winter-street-loop.mp4", src: "assets/videos/film-01-winter-street.mp4",
      poster: "assets/posters/film-01-winter-street.webp", w: 1080, h: 1920 },
    { id: "night-bridge", order: 2, visible: true, focus: "46% 50%", title: "Night bridge", note: "Quilted puffer under street light",
      loop: "assets/videos/film-02-night-bridge-loop.mp4", src: "assets/videos/film-02-night-bridge.mp4",
      poster: "assets/posters/film-02-night-bridge.webp", w: 1080, h: 1920 },
    // featured: true opens this film wide when the page loads.
    // focus: which part stays visible while the film is a narrow strip (left-right, top-bottom).
    { id: "matte-bottle", order: 3, visible: true, featured: true, focus: "30% 50%", title: "Matte bottle, wet light", note: "Concept film for a client proposal",
      loop: "assets/videos/film-05-matte-bottle-loop.mp4", src: "assets/videos/film-05-matte-bottle.mp4",
      poster: "assets/posters/film-05-matte-bottle.webp", w: 1080, h: 1920 },
    { id: "first-snow", order: 4, visible: true, title: "First snow", note: "Puffer jacket, wide trouser",
      loop: "assets/videos/film-03-first-snow-loop.mp4", src: "assets/videos/film-03-first-snow.mp4",
      poster: "assets/posters/film-03-first-snow.webp", w: 1080, h: 1920 },
    { id: "rib-knit", order: 5, visible: true, title: "Rib knit, one take", note: "Outfit change in a single shot",
      loop: "assets/videos/film-04-rib-knit-loop.mp4", src: "assets/videos/film-04-rib-knit.mp4",
      poster: "assets/posters/film-04-rib-knit.webp", w: 1080, h: 1920 }
  ]
};
