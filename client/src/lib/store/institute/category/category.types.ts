import { Status } from "@/lib/types/types"

export interface ICategoryAddData{
  categoryName: string,
  categoryDescription: string
}

export interface IcategoryData extends ICategoryAddData{
 id: string,
  createdAt: string
}

export interface IcategoryInitialData{
 data : IcategoryData[]
 status: Status
}