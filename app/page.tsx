import { Cover } from "@/components/cover";
import {
  IntroductionContents,
  IntroductionWelcome,
} from "@/components/introduction";
import { FlipPage } from "@/components/menu-flip-book";
import { MenuExperience } from "@/components/menu-experience";
import { MenuCardContent, MenuCardImagesPage } from "@/components/menu-card";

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

      <FlipPage>
        <MenuCardImagesPage
          images={["/jollof.jpg", "/spag.jpg"]}
          backgroundClassName="bg-secondary"
        />
      </FlipPage>

      <FlipPage>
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

      <FlipPage>
        <MenuCardImagesPage
          images="/bean-nd-plantain.jpg"
          backgroundClassName="bg-orange-bg"
        />
      </FlipPage>
    </MenuExperience>
  );
}
