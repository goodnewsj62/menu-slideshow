import { Cover } from "@/components/cover";
import {
  IntroductionContents,
  IntroductionWelcome,
} from "@/components/introduction";
import { MenuBack } from "@/components/menu-back";
import { MenuCardContent, MenuCardImagesPage } from "@/components/menu-card";
import { MenuExperience } from "@/components/menu-experience";
import { FlipPage } from "@/components/menu-flip-book";

export default function Home() {
  return (
    <MenuExperience>
      <FlipPage>
        <Cover />
      </FlipPage>

      <FlipPage>
        <IntroductionWelcome />
      </FlipPage>

      <FlipPage>
        <IntroductionContents />
      </FlipPage>

      <FlipPage>
        <MenuCardContent
          title="Rice & Pastas"
          description="A selection of Thai/Nigerian finest grains and pastas, served in sizable portions."
          backgroundClassName="bg-secondary"
          primaryColorClass="dark"
          secondaryColorClass="text-gold-highlight"
          items={[
            {
              title: "White Rice",
              subtitle:
                "Steamed Rice, fluffy and light, served with a hint of sea salt",
              page: "8",
            },
            {
              title: "Coconut Rice",
              subtitle: "Coconut-infused rice with a subtle tropical aroma",
              page: "9",
            },
            {
              title: "Jollof Rice",
              subtitle: "Jollof rice with chicken",
              page: "22",
            },
            {
              title: "Fried Rice",
              subtitle: "Nigerian fried rice",
              page: "20",
            },
            {
              title: "Spaghetti",
              subtitle: "Traditional spaghetti with a Nigerian twist",
              page: "18",
            },
            {
              title: "Rice & Beans",
              subtitle: "Classic Nigerian rice and beans combination",
              page: "19",
            },
            {
              title: "Abacha",
              subtitle: "African salad with fish and spices",
              page: "20",
            },
            {
              title: "Chinese Rice",
              subtitle: "A unique blend of Chinese and Nigerian flavors",
              page: "25",
            },
          ]}
        />
      </FlipPage>

      <FlipPage imagePage>
        <MenuCardImagesPage
          images={["/jollof.jpg", "/spag.jpg"]}
          backgroundClassName="bg-secondary"
        />
      </FlipPage>
      <FlipPage imagePage>
        <MenuCardImagesPage
          images={["/soup-1.jpg", "/soup-2.jpg"]}
          backgroundClassName="bg-secondary"
        />
      </FlipPage>
      <FlipPage>
        <MenuCardContent
          title="Soups"
          description="Ogbono, egusi, and okra soups prepared fresh daily."
          backgroundClassName="bg-secondary"
          primaryColorClass="dark"
          secondaryColorClass="text-gold-highlight"
          items={[
            {
              title: "Oha",
              subtitle:
                "Oha leaves, assorted meats, smoked fish, cocoyam, and spices",
              page: "09",
            },
            {
              title: "Bitter-leaf",
              subtitle:
                "Bitter leaves, assorted meats, smoked fish, cocoyam, and spices",
              page: "10",
            },
            {
              title: "Okra",
              subtitle:
                "Okra, assorted meats, smoked fish, cocoyam, and spices",
              page: "11",
            },
            {
              title: "Ogbono",
              subtitle:
                "Ogbono seeds, assorted meats, smoked fish, red pepper, and spices",
              page: "12",
            },
            {
              title: "Vegetable",
              subtitle:
                "Spinach, waterleaf, assorted meats, ground crayfish, and spices",
              page: "13",
            },
            {
              title: "Vegetable Okra",
              subtitle:
                "Okra, assorted meats, smoked fish, ground crayfish, and spices",
              page: "14",
            },
            {
              title: "Afang",
              subtitle:
                "Afang leaves, waterleaf, assorted meats, ground crayfish, and spices",
              page: "15",
            },
            {
              title: "Fisherman",
              subtitle:
                "Assorted seafood, tomatoes, peppers, herbs, and traditional spices",
              page: "16",
            },
            {
              title: "Nsala",
              subtitle:
                "Catfish, utazi leaves, ground crayfish, pepper, and traditional spices",
              page: "17",
            },
            {
              title: "Egusi",
              subtitle:
                "Egusi seeds, assorted meats, smoked fish, red pepper, and spices",
              page: "18",
            },
            {
              title: "Ewedu",
              subtitle:
                "Jute leaves, ground crayfish, iru, pepper, and traditional spices",
              page: "19",
            },
          ]}
        />
      </FlipPage>

      <FlipPage imagePage>
        <MenuCardImagesPage
          images={["/eba.jpg", "/amala.jpg"]}
          backgroundClassName="bg-primary"
        />
      </FlipPage>

      <FlipPage>
        <MenuCardContent
          title="Swallow"
          description="A taste of Nigeria: expertly prepared Eba, pounded yam, and semovita."
          backgroundClassName="bg-primary"
          primaryColorClass="light"
          secondaryColorClass="text-secondary/90"
          items={[
            {
              title: "Oat meal",
              subtitle: "A warm, hearty bowl of smooth oats, lightly seasoned",
              page: "15",
            },
            {
              title: "Eba",
              subtitle: "A traditional Nigerian swallow made from garri",
              page: "12",
            },
            {
              title: "Wheat",
              subtitle:
                "Soft, pliable wheat swallow, perfect for pairing with soups",
              page: "12",
            },
            {
              title: "Semovita",
              subtitle: "Smooth semovita, a popular Nigerian swallow",
              page: "12",
            },
            {
              title: "Pounded Yam",
              subtitle: "Classic Nigerian swallow, soft and stretchy",
              page: "20",
            },
            {
              title: "Amala",
              subtitle: "Dark, earthy amala made from yam flour",
              page: "20",
            },
          ]}
        />
      </FlipPage>

      <FlipPage>
        <MenuCardContent
          title="Proteins"
          description="From classic beef and chicken to the more adventurous stockfish, tripe, and cow skin"
          backgroundClassName="bg-secondary"
          primaryColorClass="dark"
          secondaryColorClass="text-gold-highlight"
          items={[
            {
              title: "Stockfish",
              subtitle: "Mascarpone, espresso-soaked savoiardi, cocoa, Marsala",
              page: "27",
            },
            {
              title: "Croaker fish",
              subtitle: "Vanilla bean cream, macerated strawberries, basil",
              page: "28",
            },
            {
              title: "Dry fish",
              subtitle:
                "Fior di latte gelato drowned in espresso, amaretto biscotti",
              page: "29",
            },
            {
              title: "Titus fish",
              subtitle:
                "Crisp shells, sweet ricotta, candied orange, pistachio",
              page: "30",
            },
            {
              title: "Kote fish",
              subtitle:
                "Warm flourless chocolate, olive oil, Maldon salt, gelato",
              page: "31",
            },
            {
              title: "Fresh fish (Cat fish)",
              subtitle:
                "Warm flourless chocolate, olive oil, Maldon salt, gelato",
              page: "32",
            },
            {
              title: "Chicken",
              subtitle: "Tender, juicy, and seasoned to the bone",
              page: "33",
            },
            {
              title: "Turkey",
              subtitle:
                "Our turkey is slow-cooked to draw out its full, deep flavour before being finished",
              page: "34",
            },
            {
              title: "Chevon",
              subtitle:
                "Our chevon is marinated in traditional spices and slow-cooked",
              page: "35",
            },
            {
              title: "Beef",
              subtitle: "Prime cuts of beef, carefully seasoned and cooked low",
              page: "36",
            },
            {
              title: "Assorted Meat",
              subtitle:
                "Our assorted meat brings together a curated selection of beef, shaki, ponmo, and more",
              page: "37",
            },
          ]}
        />
      </FlipPage>
      <FlipPage imagePage>
        <MenuCardImagesPage
          images="/chicken.jpg"
          backgroundClassName="bg-secondary"
        />
      </FlipPage>

      <FlipPage>
        <MenuCardContent
          title="Sauces, Igbo delicacies"
          description="A taste of Nigeria: expertly prepared sauces"
          backgroundClassName="bg-primary"
          primaryColorClass="light"
          secondaryColorClass="text-secondary/90"
          items={[
            {
              title: "Vegetable Sauce",
              subtitle: "Fresh, vibrant, and packed with garden goodness",
              page: "38",
            },
            {
              title: "Tomato Stew",
              subtitle:
                "A rich, slow-cooked base of blended tomatoes, peppers, and onions",
              page: "39",
            },
            {
              title: "Banga",
              subtitle: "Velvety, aromatic, and unmistakably Delta",
              page: "40",
            },
            {
              title: "Egg sauce",
              subtitle: "Simple, comforting, and full of homestyle charm",
              page: "41",
            },
            {
              title: "Ukwa Only",
              subtitle: "Earthy, hearty, and steeped in Igbo tradition",
              page: "42",
            },
            {
              title: "Ugba Only",
              subtitle:
                "Fermented oil bean at its finest — bold, nutty, and full of character",
              page: "43",
            },
            {
              title: "Abacha",
              subtitle:
                "Crisp strips of dried shredded cassava, dressed in a rich palm oil sauce",
              page: "44",
            },
          ]}
        />
      </FlipPage>

      <FlipPage imagePage>
        <MenuCardImagesPage
          images={["/nkwobi.jpg", "/abacha-oyibo.jpg"]}
          backgroundClassName="bg-primary"
        />
      </FlipPage>
      <FlipPage>
        <MenuCardContent
          title="Grills & Combos"
          backgroundClassName="bg-orange-bg"
          primaryColorClass="light"
          secondaryColorClass="text-secondary/90"
          items={[
            {
              title: "Grilled Croaker Fish",
              subtitle: "Large whole croaker, flame-grilled with spices",
              page: "45",
            },
            {
              title: "Grilled Tilapia",
              subtitle: "Generous whole tilapia, grilled to perfection",
              page: "25",
            },
            {
              title: "Grilled Chicken (Half)",
              subtitle: "Perfectly charred half chicken with bold seasoning",
              page: "20",
            },
            {
              title: "Grilled Chicken (Full)",
              subtitle: "Full flame-grilled chicken, great for sharing",
              page: "35",
            },
            {
              title: "Grilled Turkey",
              subtitle: "Smoky, flame-grilled turkey with rich flavor",
              page: "35",
            },
            {
              title: "Asun",
              subtitle: "Spicy, peppered goat meat grilled and chopped",
              page: "35",
            },
            {
              title: "Boiled Unripe Plaintain/Vegetable Sauce",
              subtitle: "Boiled unripe plantain with rich vegetable sauce",
              page: "20",
            },
            {
              title: "Boiled Yam/Vegetable Sauce",
              subtitle: "Soft boiled yam with a hearty vegetable sauce",
              page: "20",
            },
            {
              title: "Boiled Sweet Potato/Veg Sauce",
              subtitle: "Sweet potato with vegetable sauce",
              page: "21",
            },
            {
              title: "Boiled Irish Potato Coleslaw",
              subtitle: "Irish potato with fresh coleslaw",
              page: "20",
            },
            {
              title: "Fried Plantain with Vegetable Sauce",
              subtitle: "Fried plantain with vegetable sauce",
              page: "21",
            },
          ]}
        />
      </FlipPage>

      <FlipPage imagePage>
        <MenuCardImagesPage
          images="/bean-nd-plantain.jpg"
          backgroundClassName="bg-orange-bg"
        />
      </FlipPage>
      <FlipPage>
        <MenuCardContent
          title="Extras"
          description="From classic beef and chicken to the more adventurous stockfish, tripe, and cow skin"
          backgroundClassName="bg-secondary"
          primaryColorClass="dark"
          secondaryColorClass="text-gold-highlight"
          items={[
            {
              title: "Pap, Milk and Sugar",
              subtitle:
                "Smooth, silky fermented corn porridge with milk and a touch of sweetness",
              page: "62",
            },
            {
              title: "Custard, Milk & Sugar",
              subtitle:
                "Creamy, velvety custard blended with fresh milk and sweetened to taste",
              page: "63",
            },
            {
              title: "Quaker Oat, Milk and Sugar",
              subtitle:
                "Wholesome rolled oats finished with milk and sugar for a hearty, nutritious start to your meal.",
              page: "64",
            },
            {
              title: "Catfish Pepper Soup",
              subtitle: "Bold, fiery, and deeply aromatic",
              page: "65",
            },
            {
              title: "Goatmeat Pepper Soup",
              subtitle:
                "Tender chunks of goat meat slow-cooked in a rich, spiced pepper soup broth",
              page: "66",
            },
            {
              title: "Peppered Chicken / Turkey",
              subtitle:
                "Succulent chicken or turkey in a hot, seasoned pepper sauce with a bold, lingering finish.",
              page: "67",
            },
            {
              title: "Peppered Chevron / Beef",
              subtitle:
                "Juicy goat meat or prime beef, in a thick, fiery pepper sauce that is as bold as it is irresistible.",
              page: "68",
            },
            {
              title: "Salad",
              subtitle:
                "A crisp, fresh mix of garden vegetables, lightly dressed and served chilled",
              page: "69",
            },
            {
              title: "Chicken Salad",
              subtitle:
                "Tender seasoned chicken served over a bed of fresh, crisp greens",
              page: "70",
            },
            {
              title: "Boiled Noodles Only",
              subtitle:
                "Soft, perfectly cooked noodles served plain and simple",
              page: "71",
            },
            {
              title: "Fried Noodles Only",
              subtitle:
                "Stir-fried noodles with a satisfying bite and a gentle smoky finish from the pan.",
              page: "72",
            },
          ]}
        />
      </FlipPage>

      <FlipPage imagePage>
        <MenuCardImagesPage
          images="/spag.jpg"
          backgroundClassName="bg-secondary"
        />
      </FlipPage>
      <FlipPage>
        <MenuCardContent
          title="Drinks"
          backgroundClassName="bg-orange-bg"
          primaryColorClass="light"
          secondaryColorClass="text-secondary/90"
          className="justify-stretch"
          items={[
            {
              title: "Tiger Nuts",
              subtitle: "Freshly squeezed tiger nuts with dates and coconuts",
              page: "73",
            },
            {
              title: "Bottle Water",
              subtitle: "Quality spring water, safe for drinking",
              page: "74",
            },
            {
              title: "Malt Drinks",
              subtitle: "Amstel, Malta Guinness, Maltina",
              page: "75",
            },
            {
              title: "Soft Drinks",
              subtitle: "Coke, Fanta, Sprite, Schweppes",
              page: "76",
            },
            {
              title: "Juices",
              subtitle: "Chi Exotic, Chivita Nectar",
              page: "77",
            },
            {
              title: "Canned Beers",
              subtitle: "Trophy, Budweiser, Goldberg etc",
              page: "78",
            },
            {
              title: "Yoghurt",
              subtitle: "Hollandia Yoghurt",
              page: "79",
            },
            {
              title: "Smirnoff Drink",
              page: "80",
            },
            {
              title: "Star Radler",
              page: "81",
            },
            {
              title: "Flying Fish",
              page: "82",
            },
          ]}
          secondaryItems={[
            {
              title: "Castle Light",
              page: "83",
            },
            {
              title: "Wine",
              page: "84",
            },
          ]}
        />
      </FlipPage>

      <FlipPage imagePage>
        <MenuCardImagesPage
          images="/wine.jpg"
          backgroundClassName="bg-orange-bg"
        />
      </FlipPage>

      <FlipPage>
        <MenuBack />
      </FlipPage>
    </MenuExperience>
  );
}
