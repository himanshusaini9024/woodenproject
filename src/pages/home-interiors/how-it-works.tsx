import { ReactElement } from "react";
import Layout from "@/layout/Layout";
import HowItWorkPage from "@/components/interior-design/how-it-works";

function HowItWorksRoute() {
    // Example props (replace with real ones or fetch client-side if needed)
    const data: any[] = [];
    const isMobile = false;

    return <HowItWorkPage data={data} isMobile={isMobile} />;
}

HowItWorksRoute.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default HowItWorksRoute;
