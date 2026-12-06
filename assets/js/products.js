/*
  Treamis product list: edit this file to add, remove or update pieces.

  Each product:
    name        what shows under the photo
    price       number in pesos, e.g. 1000  (leave out or null to hide the price)
    comparePrice  optional old price, shown crossed out
    image       path to the photo, e.g. "assets/img/products/silver-ring.jpg"
    badge       optional label on the photo: "Sale", "Sold out", "New"...
    comingSoon  true = blurred photo with "COMING SOON" over it

  Categories: rings, necklaces, bracelets, featured (home page row)
*/
window.TREAMIS_PRODUCTS = {
  featured: [
    { name: 'Hand-crafted Silver Ring', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Necklace', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Bracelet', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Pendant', price: null, image: '', comingSoon: true },
  ],
  rings: [
    { name: 'Hand-crafted Silver Ring', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Ring', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Ring', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Ring', price: null, image: '', comingSoon: true },
  ],
  necklaces: [
    { name: 'Hand-crafted Silver Necklace', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Necklace', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Necklace', price: null, image: '', comingSoon: true },
  ],
  bracelets: [
    { name: 'Hand-crafted Silver Bracelet', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Bracelet', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Bracelet', price: null, image: '', comingSoon: true },
    { name: 'Hand-crafted Silver Bracelet', price: null, image: '', comingSoon: true },
  ],
};
