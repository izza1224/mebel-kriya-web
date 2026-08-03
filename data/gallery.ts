import { GalleryData } from "@/lib/types/gallery";

export const GALLERY_DATA: GalleryData = {
  categories: ["Semua Proyek", "Ruang Tamu", "Kamar Tidur", "Ruang Makan", "Ruang Kerja"],
  items: [
    {
      id: "mayfair-residence",
      category: "Ruang Tamu",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoAl3K654JX1NxtRPzWMH8QSSlxzDY0KOk59-bWPhmEocyZ9r7VRQcdtL-tVfsweVe522LfNp5Tn-067uudgA966P-cV1m05KMgfbKdotCkK-WAfKAGaC4-xg9Go44iVlXOKJhU9zI0HAQ5VirX5R5KwCWmWJ9kADJhUbUZQqxYCNL0gnA3tL0EcI23OkG5OwXoSNWMQfitoWXsq1RaYBKoz-LY9iMba3rQFCvry07dcTQPPWHQllB",
      altText: "A sun-drenched, minimalist living room featuring a bespoke walnut coffee table and a plush cream-colored modular sofa.",
      label: "Proyek Selesai",
      title: "Kediaman Mayfair",
      description: "Set Ruang Tamu kustom berbahan kayu Kenari solid."
    },
    {
      id: "artistic-banquet",
      category: "Ruang Makan",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD6WqhEdRfDxoAM8MgwT26Q4umR7B9gkapYzIypOOkl0GSnwSDexZuw9J_YEpnxgDJLkDr9SoCg0f6ruzvdxR2SVWiTHwCaLgUpZJidEzp4NQ3tYa7PiiJUFAfSqyNMtVkOlhYIfbi9ntMfz-lVJX8Hw4JG2-g-wo5bTIEElVq8zVbTTOgVMvA2i5PqNw6s3vGH4s0panqExS0D8IQoxUPfjrpxC1N72z1RpF5is60RsaFMqZ1qgT0x",
      altText: "Close-up of a high-end dining table setup.",
      label: "Inspirasi Interior",
      title: "Jamuan Artistik",
      description: "Tekstur terkurasi untuk momen yang intim."
    },
    {
      id: "kyoto-suite",
      category: "Kamar Tidur",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCl8cd_bC_fDDPLjPOSI5QJ2xgBeXHVTlRYQuLCvIM2C9vS534kHo-s4dWTMalSougI-g0PDBNB802-IjsLbRnDqLOXMwQaXD96P6Nj0Asx_8dXQmbqhQjeetmelK26UXvZIIZzrqwEwA7z0HMrX6Ipu_G_H5ALK3E5Nycx-8BZyXtOa-tSnkiUvd6D-cVJPFkI0KBPsUsHcud-zRfALlLWKYwpVBJw9OUCUS96ZWebIkwclleNv8q9",
      altText: "A serene master bedroom with a low-profile platform bed.",
      label: "Proyek Selesai",
      title: "Suite Kyoto",
      description: "Kamar tidur minimalis dengan tekstur linen yang menenangkan."
    },
    {
      id: "creative-atelier",
      category: "Ruang Kerja",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTLWqQaYEeDeZpaSoXfEM3LE8GmRJbXyLBjrQxK0ULdKHXsyjOcW1-5FJmR5jKErUHsrHDAO1_KyHDPwL4nk2d1PhKtOJZGq87EMVoIav6n94DPbxF0tnxL7HtQVkjKQI0lE7_0CjKgcsm5f08GtVCweGCPYHZGbLIvuPfVwGV0gEjNmHo9aGcN9diaUqeV9iE70oVyfbl2e3TK-AGtxAmvKGInxk1aHOuDV8UG7T8K-hk16MqXpve",
      altText: "A modern home office with a floating walnut desk.",
      label: "Inspirasi Interior",
      title: "Atelier Kreatif",
      description: "Di mana produktivitas berpadu dengan desain abadi."
    },
    {
      id: "aspen-villa",
      category: "Ruang Tamu",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHacRjgW9upPicWzgtL8opzaiPzeyu0gFVKjEWDuz8D7V5IhuivikI5BhW1DAtkeji0tz1caFKDmdqJc1b9WE9NEph2Z7lK2Inw7ApoSAwRunTopJMtXRrgwVETsTPNfzVIHDPtMjfp8cqp-f6fA871Wr4-SIesI9XHcAoIJwahPclpr20VduRFyuLGyK_dI8dm_9olc8aYM7fx0QwJxajXZQBhaso-hivu5EsXUR7DTLr_0oXZvsB",
      altText: "An expansive open-concept living area with soaring ceilings.",
      label: "Proyek Selesai",
      title: "Vila Aspen",
      description: "Furnitur skala besar untuk ruang yang monumental."
    },
    {
      id: "material-study",
      category: "Kamar Tidur", // The image shows a cabinet with a leather handle, could be bedroom or living room, I'll assign Kamar Tidur just to balance categories
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8lJ1-qZWe1MVN4UxmKcqgyfh0eWCYgMfIutA0fP2hN5uzNoRy6E6xMeYFT6K_0L7S1OZyn7ArXZ1XGmKeKo2gMNfGTSJTA-luUxU49n-7wtxBDfptl6Zim3F7AziZbq08kBPc8NzPM7ItXs-w8a2LrMJSKvOWN1bsUuxGJPbgw8tOUWDobxgdPa0uNquO6Qy8ZkMVDZqfsrhqIwKzjAhqzikCXVxvkrSG8CHNHt_yBHt3QoPcqJlu",
      altText: "Close-up detail of a hand-stitched leather cabinet handle.",
      label: "Inspirasi Interior",
      title: "Studi Material",
      description: "Harmoni sempurna antara kulit dan kayu ek."
    }
  ]
};
