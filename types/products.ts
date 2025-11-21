export type ProductType = {
    id: number;
    productName: string;
    slug: string;
    description: string;
    active: boolean;
    isFeatured: boolean;
    taste: string;
    origin: string;
    price: number;
    images: {
        id: number;
        url: string;
        name: string;
        ext: string;
        size: number;
        mime: string;
        createdAt: string;
        updatedAt: string;
        publishedAt: string;
        documentId: string;
    }[];
    category: {
        categoryName: string;
    };
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    documentId: string;
};
