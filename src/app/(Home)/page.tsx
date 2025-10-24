import AboutUsBanner from "../Components/Home/AboutUsBanner";
import CategoriesBanner from "../Components/Home/CategoriesBanner";
import CollectionsWrapper from "../Components/Home/CollectionsWrapper";
import FeatureProductsWrapper from "../Components/Home/FeatureProductsWrapper";
import Testimonials from "../Components/Home/Testimonials";

function page() {
  return (
    <main className="ctn-width-base mx-auto space-y-10 md:space-y-20 flex-1 px-3 md:px-4">
      <CategoriesBanner />
      {/* Featured Products wrapper with products card */}
      <FeatureProductsWrapper />
      <CollectionsWrapper />
      <AboutUsBanner />
      <Testimonials />
    </main>
  );
}

export default page;
