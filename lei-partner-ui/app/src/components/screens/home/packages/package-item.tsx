import React, { FC } from "react";
import { CategoryItemProps } from "@/lib/api/category.api";

export interface PackageItemProps {
  data: CategoryItemProps;
}

const PackageItem: FC<PackageItemProps> = ({ data }) => {
  return <div> PackageItem </div>;
};

export default PackageItem;
