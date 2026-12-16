import SuumoTestPanel from "@/components/suumo/SuumoTestPanel";
import grandCity from "@/data/suumo/extracted/grand-city-shinjuku.json";
import parksideResidence from "@/data/suumo/extracted/parkside-residence-shinjuku.json";
import lumiere from "@/data/suumo/extracted/lumiere-nishishinjuku.json";

export const metadata = {
  title: { absolute: "SUUMO掲載準備AI デモ" },
  description: "募集図面から掲載準備データへの変換デモ",
};

export default function SuumoPage() {
  return (
    <SuumoTestPanel properties={[grandCity, parksideResidence, lumiere]} />
  );
}
