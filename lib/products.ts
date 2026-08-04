export type Product = {
  title: string;
  price: number;
  image: string;
  preview: string;
  category: string;
  free: boolean;
};

export const products: Record<string, Product> = {
  "1": {
    title: "An apology",
    price: 49,
    image: "/p1.jpg",
    preview: "https://sachinrathod-favorite-persion.vercel.app/",
    category: "Social",
    free: false,
  },
  "2": {
    title: "Birthday Special",
    price: 49,
    image: "/p2.jpg",
    preview: "https://benevolent-meerkat-aecb0c.netlify.app/",
    category: "Social",
    free: false,
  },
  "3": {
    title: "A beautiful confession",
    price: 49,
    image: "/p3.jpg",
    preview: "https://brilliant-snickerdoodle-465c3b.netlify.app/",
    category: "Social",
    free: false,
  },
  "4": {
    title: "Valentine special",
    price: 29,
    image: "/p4.jpg",
    preview: "https://merry-squirrel-210483.netlify.app/",
    category: "Social",
    free: false,
  },
  "5": {
    title: "Glowing Flower",
    price: 0,
    image: "/p5.jpg",
    preview: "https://phooool.netlify.app/",
    category: "Social",
    free: true,
  },
  "6": {
    title: "When she is Angry",
    price: 29,
    image: "/p6.jpg",
    preview: "https://so-5orry.netlify.app/",
    category: "Social",
    free: false,
  },
  "7": {
    title: "A 3D Birthday room",
    price: 59,
    image: "/p7.jpg",
    preview: "https://3-d-birthday-site.vercel.app/",
    category: "Social",
    free: false,
  },
};