import { db } from "../db";
import { products } from "../db/schema";

async function seed() {
  await db.delete(products);

  await db.insert(products).values([
    { name: "Маргарита", price: 450, image: "pizza1.jpg" },
    { name: "Пепперони", price: 590, image: "pizza2.jpg" },
    { name: "4 сыра", price: 620, image: "pizza3.jpg" },
    { name: "Гавайская", price: 550, image: "pizza4.jpg" },
    { name: "Мясная", price: 690, image: "pizza5.jpg" },

    { name: "Барбекю", price: 640, image: "pizza6.jpg" },
    { name: "Цыплёнок ранч", price: 610, image: "pizza7.jpg" },
    { name: "Острая пепперони", price: 650, image: "pizza8.jpg" },
    { name: "Вегетарианская", price: 500, image: "pizza9.jpg" },
    { name: "Морская", price: 720, image: "pizza10.jpg" },

    { name: "Салями", price: 580, image: "pizza11.jpg" },
    { name: "Четыре сезона", price: 630, image: "pizza12.jpg" },
    { name: "Баварская", price: 700, image: "pizza13.jpg" },
    { name: "Дьявола", price: 680, image: "pizza14.jpg" },
    { name: "Карбонара пицца", price: 660, image: "pizza15.jpg" },

    { name: "Салями", price: 580, image: "pizza11.jpg" },
    { name: "Четыре сезона", price: 630, image: "pizza12.jpg" },
    { name: "Баварская", price: 700, image: "pizza13.jpg" },
    { name: "Дьявола", price: 680, image: "pizza14.jpg" },
    { name: "Карбонара пицца", price: 660, image: "pizza15.jpg" },

    { name: "Салями", price: 580, image: "pizza11.jpg" },
    { name: "Четыре сезона", price: 630, image: "pizza12.jpg" },
    { name: "Баварская", price: 700, image: "pizza13.jpg" },
    { name: "Дьявола", price: 680, image: "pizza14.jpg" },
    { name: "Карбонара пицца", price: 660, image: "pizza15.jpg" },
  ]);

  console.log("Pizza seed done");
}

seed();