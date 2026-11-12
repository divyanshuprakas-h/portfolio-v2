import HomeHero from "./HomeHero";
import SelectedWork from "./SelectedWork";

export default function HomeView() {
  return (
    <div className="flex flex-col gap-6">
      <HomeHero />
      <SelectedWork />
    </div>
  );
}
