import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockProducts } from '../data/mockData';
import type { Product, Review } from '../data/mockData';

interface ProductContextType {
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategories: string[];
  toggleCategory: (category: string) => void;
  selectedBrands: string[];
  toggleBrand: (brand: string) => void;
  selectedRAMs: string[];
  toggleRAM: (ram: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  getProductById: (id: string) => Product | undefined;
  addProductReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;
  clearFilters: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRAMs, setSelectedRAMs] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [sortBy, setSortBy] = useState('featured');

  // Load products (from static mock or local storage if reviews are added)
  useEffect(() => {
    const storedProducts = localStorage.getItem('electro_products');
    if (storedProducts) {
      try {
        setProducts(JSON.parse(storedProducts));
      } catch (e) {
        setProducts(mockProducts);
      }
    } else {
      setProducts(mockProducts);
      localStorage.setItem('electro_products', JSON.stringify(mockProducts));
    }
  }, []);

  // Update localStorage when products state changes
  const saveProducts = (updatedProducts: Product[]) => {
    setProducts(updatedProducts);
    localStorage.setItem('electro_products', JSON.stringify(updatedProducts));
  };

  // Toggle Filters helpers
  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleRAM = (ram: string) => {
    setSelectedRAMs((prev) =>
      prev.includes(ram) ? prev.filter((r) => r !== ram) : [...prev, ram]
    );
  };

  // Filtering Logic
  useEffect(() => {
    let result = [...products];

    // Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.tagline.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.brand.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      );
    }

    // Category Multi-select
    if (selectedCategories.length > 0) {
      result = result.filter((product) => selectedCategories.includes(product.category));
    }

    // Brand Multi-select
    if (selectedBrands.length > 0) {
      result = result.filter((product) => selectedBrands.includes(product.brand));
    }

    // RAM Multi-select (parse specifications RAM string e.g. "16GB Unified Memory" or "32GB LPDDR5X")
    if (selectedRAMs.length > 0) {
      result = result.filter((product) => {
        const productRamStr = product.specifications['RAM'] || '';
        return selectedRAMs.some(ram => productRamStr.toLowerCase().includes(ram.toLowerCase()));
      });
    }

    // Price Range
    result = result.filter(
      (product) => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sorting
    if (sortBy === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // Default / Featured: by database order
      const mockOrderMap = new Map(products.map((p, index) => [p.id, index]));
      result.sort((a, b) => (mockOrderMap.get(a.id) ?? 0) - (mockOrderMap.get(b.id) ?? 0));
    }

    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategories, selectedBrands, selectedRAMs, priceRange, sortBy]);

  const getProductById = (id: string) => {
    return products.find((product) => product.id === id);
  };

  const addProductReview = (productId: string, reviewData: Omit<Review, 'id' | 'date'>) => {
    const updatedProducts = products.map((product) => {
      if (product.id === productId) {
        const newReview: Review = {
          ...reviewData,
          id: String(product.reviews.length + 1),
          date: new Date().toISOString().split('T')[0],
        };
        const updatedReviews = [newReview, ...product.reviews];
        
        // Calculate new rating
        const totalRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0);
        const newRating = parseFloat((totalRating / updatedReviews.length).toFixed(1));

        return {
          ...product,
          reviews: updatedReviews,
          reviewsCount: updatedReviews.length,
          rating: newRating,
        };
      }
      return product;
    });

    saveProducts(updatedProducts);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedRAMs([]);
    setPriceRange([0, 3000]);
    setSortBy('featured');
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        filteredProducts,
        searchQuery,
        setSearchQuery,
        selectedCategories,
        toggleCategory,
        selectedBrands,
        toggleBrand,
        selectedRAMs,
        toggleRAM,
        priceRange,
        setPriceRange,
        sortBy,
        setSortBy,
        getProductById,
        addProductReview,
        clearFilters,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
