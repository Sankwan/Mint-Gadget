import mockData from '../data/mock.json';
import { config } from './config';

export interface Collection {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  image: { asset: { _ref: string } };
}

export interface ProductVariant {
  title: string;
  price: number;
  sku: string;
  images: Array<{ asset: { _ref: string } }>;
}

export interface Product {
  _id: string;
  title: string;
  slug: { current: string };
  defaultProductVariant: ProductVariant;
  description: string;
  // Sanity-style references to collections
  collections?: Array<{ _ref: string }>;
}

export interface SiteConfig {
  title: string;
  description: string;
  logo: { asset: { _ref: string } };
  navigation: {
    main: Array<{ title: string; slug: string }>;
    footer: Array<{ title: string; slug: string }>;
  };
}

// Collection with attached products (GROQ-like shape for collection page)
export interface CollectionWithProducts extends Collection {
  products: Product[];
}

// Function to get collections
export async function getCollections(): Promise<Collection[]> {
  if (config.useMockData) {
    return mockData.collections;
  }
  // Add your Sanity query here
  // return await client.fetch(`*[_type == "collection"]{ ... }`);
  throw new Error('Live CMS data fetching not implemented');
}

// Function to get a single collection by slug
export async function getCollectionBySlug(slug: string): Promise<CollectionWithProducts | null> {
  if (config.useMockData) {
    const collection = mockData.collections.find(
      (collection) => collection.slug?.current === slug
    )

  if (!collection) return null

    // Find products that reference this collection
    const products = mockData.products.filter((product: Product) =>
      product.collections?.some((c) => c._ref === collection._id)
    )

    // Return collection with an attached `products` field similar to the GROQ query
    return {
      ...collection,
      products,
    }
  }
  // Add your Sanity query here
  // return await client.fetch(`*[_type == "collection" && slug.current == $slug][0]`, { slug });
  throw new Error('Live CMS data fetching not implemented');
}

// Function to get all products
export async function getProducts(): Promise<Product[]> {
  if (config.useMockData) {
    return mockData.products;
  }
  // Add your Sanity query here
  // return await client.fetch(`*[_type == "product"]{ ... }`);
  throw new Error('Live CMS data fetching not implemented');
}

// Function to get a single product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (config.useMockData) {
    return mockData.products.find(product => product.slug.current === slug) || null;
  }
  // Add your Sanity query here
  // return await client.fetch(`*[_type == "product" && slug.current == $slug][0]`, { slug });
  throw new Error('Live CMS data fetching not implemented');
}

// Function to get site configuration
export async function getSiteConfig(): Promise<SiteConfig> {
  if (config.useMockData) {
    return mockData.site;
  }
  // Add your Sanity query here
  // return await client.fetch(`*[_type == "siteSettings"][0]`);
  throw new Error('Live CMS data fetching not implemented');
}

// Function to get products by collection
export async function getProductsByCollection(collectionId: string): Promise<Product[]> {
  if (config.useMockData) {
    return mockData.products.filter((product: Product) =>
      product.collections?.some((c) => c._ref === collectionId)
    )
  }
  // Add your Sanity query here
  // return await client.fetch(`*[_type == "product" && references($collectionId)]`, { collectionId });
  throw new Error('Live CMS data fetching not implemented');
}