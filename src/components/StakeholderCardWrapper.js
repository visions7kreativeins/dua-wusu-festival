'use client';
import dynamic from "next/dynamic";


const StakeholderCard = dynamic(() => import("@/components/StakeholderCard"), { ssr: false });
export default function StakeholderCardWrapper({ stakeholders }) {
    return <StakeholderCard {...stakeholders} />;
};