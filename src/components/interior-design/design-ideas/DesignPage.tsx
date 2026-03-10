

import React from "react";
import DesignGrid from "./DesignGrid";
import WhyChooseUs from "../WhyChooseUs";
import HappyWords from "@/components/home/happy-words";

type DesignPageProps = {
    data: any;
    isMobile: boolean;
};

const DesignPage: React.FC<DesignPageProps> = () => {
    return (
        <>
            <DesignGrid />
            <WhyChooseUs />
            <HappyWords />
        </>
    );
};

export default DesignPage;
