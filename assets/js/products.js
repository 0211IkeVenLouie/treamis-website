/*
  Treamis product list: edit this file to add, remove or update pieces.

  Each product:
    name          what shows under the photo
    price         number in pesos, e.g. 2500   (null = price hidden, "Message us for price")
    comparePrice  optional old price, shown crossed out
    image         main photo (small version, used on the product tile)
    hoverImage    optional photo shown when the mouse is over the tile
    gallery       large photos shown when the tile is clicked
    description   short paragraph in the product window
    details       bullet points in the product window
    badge         optional label on the photo: "Sale", "Sold out", "New"...
    comingSoon    true = blurred tile with "COMING SOON" over it (not clickable)

  Categories: featured (home page row), rings, necklaces, bracelets
*/
(function () {
  const P = 'assets/img/products/';

  const haloNecklace = {
    id: 'halo-pendant-necklace',
    name: 'Halo Pendant Necklace',
    price: null,
    image: P + 'necklace-halo-1-sm.jpg',
    hoverImage: P + 'necklace-halo-model-sm.jpg',
    gallery: [
      P + 'necklace-halo-1.jpg',
      P + 'necklace-halo-model.jpg',
      P + 'necklace-halo-2.jpg',
      P + 'necklace-halo-3.jpg',
      P + 'necklace-halo-4.jpg',
    ],
    description:
      'A faceted black stone framed by a halo of clear stones, hung on a heavy rolo chain and finished with our signature Treamis clasp plate.',
    details: ['Faceted black stone with clear-stone halo', 'Rolo chain with Treamis oval clasp plate', 'Handcrafted in the Philippines'],
  };

  const wingedRing = {
    id: 'winged-black-stone-ring',
    name: 'Winged Black Stone Ring',
    price: null,
    image: P + 'ring-winged-1-sm.jpg',
    hoverImage: P + 'ring-winged-model-sm.jpg',
    gallery: [P + 'ring-winged-1.jpg', P + 'ring-winged-model.jpg', P + 'ring-winged-2.jpg', P + 'ring-winged-3.jpg'],
    description:
      'A polished black cabochon held between four sculpted wings, with deep oxidised feather detail and the Treamis name hidden along the side.',
    details: ['925 sterling silver', 'Black cabochon stone', 'Hand-finished oxidised feather detail', 'Made in the Philippines'],
  };

  const soon = (name) => ({ name, price: null, image: '', comingSoon: true });

  window.TREAMIS_PRODUCTS = {
    featured: [wingedRing, haloNecklace, soon('Hand-crafted Silver Bracelet'), soon('Hand-crafted Silver Ring')],
    rings: [wingedRing, soon('Hand-crafted Silver Ring'), soon('Hand-crafted Silver Ring'), soon('Hand-crafted Silver Ring')],
    necklaces: [haloNecklace, soon('Hand-crafted Silver Necklace'), soon('Hand-crafted Silver Necklace')],
    bracelets: [
      soon('Hand-crafted Silver Bracelet'),
      soon('Hand-crafted Silver Bracelet'),
      soon('Hand-crafted Silver Bracelet'),
      soon('Hand-crafted Silver Bracelet'),
    ],
  };
})();
