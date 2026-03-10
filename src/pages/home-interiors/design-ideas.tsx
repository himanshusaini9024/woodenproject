import { ReactElement } from "react";
import Layout from "@/layout/Layout";
import DesignPage from "@/components/interior-design/design-ideas/DesignPage";

function DesginideaRoute() {
    // Example props (replace with real ones or fetch client-side if needed)
    const data: any[] = [];
    const isMobile = false;

    return <DesignPage data={data} isMobile={isMobile} />;
}

DesginideaRoute.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default DesginideaRoute;
