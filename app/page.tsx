import BannerDiscount from "@/components/banner-discount";
import BannerProduct from "@/components/banner-product";
import CarrouselTextBanner from "@/components/carousel-text-banner";
import ChooseCategory from "@/components/choose-category";
import FeaturedProducts from "@/components/featured-product";

export default function Home() {
  return (
    <div>
      <CarrouselTextBanner/>
      <FeaturedProducts />
      <BannerDiscount/>
      <ChooseCategory/>
      <BannerProduct/>
    </div>
  );
}
