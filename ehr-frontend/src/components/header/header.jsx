import React from "react";
import { usePageTitle } from "../../context/PageTitleContext";

const HeaderBar = () => {
    const { title } = usePageTitle();
    return (
        <div className="h-12 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
            <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        </div>
    );
};
export default HeaderBar;