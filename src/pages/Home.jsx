import AffiliatedCompanies from "../component/AffiliatedCompanies";
import NewsletterSection from "../component/NewsletterSection";
import PopularSection from "../component/PopularSection";
import Slider from "../component/Slider";

const Home = () => {
    return (
        <div>
            <Slider />
            <PopularSection />
            <NewsletterSection />
            <AffiliatedCompanies />
        </div>
    );
};

export default Home;