'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Package,
  ShoppingCart,
  ArrowLeft,
  Minus,
  Plus,
  Store,
  Tag,
  Box,
  Check,
  TrendingUp,
  Shield,
  Truck,
  Star,
  Heart,
  Share2,
  Info,
  FileText,
  MessageSquare,
  ChevronRight,
  Zap,
  Award,
  RotateCcw
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    if (params.id) {
      fetchProduct();
      fetchRelatedProducts();
    }
  }, [params.id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setProduct(data);
      } else {
        router.push('/');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedProducts = async () => {
    try {
      const response = await fetch('/api/products');
      if (response.ok) {
        const data = await response.json();
        // Filter out current product and limit to 4
        const filtered = data
          .filter((p: Product) => p.id !== params.id)
          .sort(() => 0.5 - Math.random())
          .slice(0, 4);
        setRelatedProducts(filtered);
      }
    } catch (error) {
      console.error('Error fetching related products:', error);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
      
      toast.success('Added to cart!', {
        description: `${quantity} x ${product.name} added to your cart.`,
      });
    }
  };

  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: product?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  // Mock images - en producción podrías tener múltiples imágenes
  const productImages = product ? [product.imageUrl, product.imageUrl, product.imageUrl] : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="container mx-auto px-4 max-w-7xl py-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Skeleton */}
            <div className="space-y-4">
              <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl animate-pulse" />
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg animate-pulse" />
                ))}
              </div>
            </div>
            {/* Info Skeleton */}
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/4 animate-pulse" />
              <div className="h-12 bg-gray-200 rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Product Not Found</CardTitle>
            <CardDescription>The product you're looking for doesn't exist.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Shop
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 max-w-7xl py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Link href="/" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors group">
            <Store className="h-4 w-4 group-hover:scale-110 transition-transform" />
            <span>Shop</span>
          </Link>
          <ChevronRight className="h-3 w-3 text-muted-foreground" />
          <span className="text-muted-foreground hover:text-foreground transition-colors cursor-default">{product.category}</span>
          <ChevronRight className="h-3 w-3 text-muted-foreground" />
          <span className="font-medium text-foreground truncate max-w-xs">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Section */}
          <div className="space-y-4 animate-in fade-in slide-in-from-left duration-700">
            {/* Main Image */}
            <Card className="overflow-hidden border-2 shadow-2xl hover:shadow-3xl transition-all duration-300 group">
              <CardContent className="p-0 relative">
                <div className="aspect-square relative bg-gradient-to-br from-white via-gray-50 to-gray-100">
                  <img
                    src={productImages[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Stock Badge */}
                  {product.stock < 10 && product.stock > 0 && (
                    <Badge variant="warning" className="absolute top-4 right-4 text-sm py-2 px-4 shadow-lg backdrop-blur-sm bg-opacity-90 animate-in fade-in slide-in-from-top-2">
                      <Zap className="h-4 w-4 mr-1" />
                      Only {product.stock} left!
                    </Badge>
                  )}
                  {product.stock === 0 && (
                    <Badge variant="destructive" className="absolute top-4 right-4 text-sm py-2 px-4 shadow-lg backdrop-blur-sm bg-opacity-90">
                      Out of Stock
                    </Badge>
                  )}
                  {product.stock >= 10 && (
                    <Badge variant="success" className="absolute top-4 right-4 text-sm py-2 px-4 shadow-lg backdrop-blur-sm bg-opacity-90">
                      <Check className="h-4 w-4 mr-1" />
                      In Stock
                    </Badge>
                  )}

                  {/* Action Buttons */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Button
                      size="icon"
                      variant={isFavorite ? "default" : "secondary"}
                      className="h-10 w-10 rounded-full shadow-lg backdrop-blur-sm bg-opacity-90 hover:scale-110 transition-all"
                      onClick={handleToggleFavorite}
                    >
                      <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </Button>
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-10 w-10 rounded-full shadow-lg backdrop-blur-sm bg-opacity-90 hover:scale-110 transition-all"
                      onClick={handleShare}
                    >
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-4">
              {productImages.map((img, idx) => (
                <Card
                  key={idx}
                  className={`cursor-pointer overflow-hidden border-2 transition-all duration-300 hover:shadow-lg ${
                    selectedImage === idx ? 'border-primary shadow-lg ring-2 ring-primary ring-offset-2' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <CardContent className="p-0">
                    <div className="aspect-square bg-gradient-to-br from-white to-gray-50">
                      <img
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-contain p-3 hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="border-2 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl group-hover:scale-110 transition-transform">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Secure Payment</p>
                    <p className="text-xs text-muted-foreground">Crypto & Cards</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-green-100 to-green-200 rounded-xl group-hover:scale-110 transition-transform">
                    <Truck className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Fast Delivery</p>
                    <p className="text-xs text-muted-foreground">2-3 Days</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl group-hover:scale-110 transition-transform">
                    <Award className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Quality Guarantee</p>
                    <p className="text-xs text-muted-foreground">Certified</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-2 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl group-hover:scale-110 transition-transform">
                    <RotateCcw className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Easy Returns</p>
                    <p className="text-xs text-muted-foreground">30 Days</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            {/* Header */}
            <div className="space-y-4">
              <Badge variant="secondary" className="text-sm px-3 py-1.5">
                <Tag className="h-3.5 w-3.5 mr-1.5" />
                {product.category}
              </Badge>

              <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">
                {product.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="font-semibold">4.8</span>
                </div>
                <Separator orientation="vertical" className="h-5" />
                <button className="text-sm text-muted-foreground hover:text-primary transition-colors underline-offset-4 hover:underline">
                  256 reviews
                </button>
              </div>

              {/* Price Section */}
              <Card className="border-2 bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="p-6">
                  <div className="flex items-end justify-between mb-2">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Price</p>
                      <span className="text-5xl font-black text-primary">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                    <Badge variant="success" className="text-sm py-2 px-4 shadow-lg">
                      <TrendingUp className="h-4 w-4 mr-1.5" />
                      Best Price
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">Tax included. Shipping calculated at checkout.</p>
                </CardContent>
              </Card>
            </div>

            <Separator className="my-6" />

            {/* Tabs for Product Information */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 h-auto p-1">
                <TabsTrigger value="description" className="flex items-center gap-2 py-3">
                  <FileText className="h-4 w-4" />
                  <span className="hidden sm:inline">Description</span>
                </TabsTrigger>
                <TabsTrigger value="details" className="flex items-center gap-2 py-3">
                  <Info className="h-4 w-4" />
                  <span className="hidden sm:inline">Details</span>
                </TabsTrigger>
                <TabsTrigger value="reviews" className="flex items-center gap-2 py-3">
                  <MessageSquare className="h-4 w-4" />
                  <span className="hidden sm:inline">Reviews</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6 space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {product.description}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Premium Quality</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Fast Shipping</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Money Back Guarantee</span>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="details" className="mt-6">
                <div className="space-y-1">
                  <div className="flex items-center justify-between py-3 border-b hover:bg-gray-50 px-2 rounded transition-colors">
                    <span className="text-muted-foreground flex items-center gap-2 font-medium">
                      <Tag className="h-4 w-4" />
                      Category
                    </span>
                    <span className="font-semibold">{product.category}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b hover:bg-gray-50 px-2 rounded transition-colors">
                    <span className="text-muted-foreground flex items-center gap-2 font-medium">
                      <Package className="h-4 w-4" />
                      Availability
                    </span>
                    {product.stock > 0 ? (
                      <Badge variant="success" className="gap-1">
                        <Check className="h-3 w-3" />
                        {product.stock} in stock
                      </Badge>
                    ) : (
                      <Badge variant="destructive">Out of stock</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between py-3 border-b hover:bg-gray-50 px-2 rounded transition-colors">
                    <span className="text-muted-foreground font-medium">Product ID</span>
                    <span className="font-mono text-sm font-semibold bg-gray-100 px-3 py-1 rounded">#{product.id}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b hover:bg-gray-50 px-2 rounded transition-colors">
                    <span className="text-muted-foreground flex items-center gap-2 font-medium">
                      <Shield className="h-4 w-4" />
                      Warranty
                    </span>
                    <span className="font-semibold">1 Year</span>
                  </div>
                  <div className="flex items-center justify-between py-3 hover:bg-gray-50 px-2 rounded transition-colors">
                    <span className="text-muted-foreground flex items-center gap-2 font-medium">
                      <Truck className="h-4 w-4" />
                      Shipping
                    </span>
                    <span className="font-semibold">2-3 Business Days</span>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {/* Review Summary */}
                  <Card className="border-2">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="text-5xl font-black text-primary mb-2">4.8</div>
                          <div className="flex mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">256 reviews</p>
                        </div>
                        <Separator orientation="vertical" className="h-24" />
                        <div className="flex-1 space-y-2">
                          {[5, 4, 3, 2, 1].map((star) => (
                            <div key={star} className="flex items-center gap-3">
                              <span className="text-sm w-3">{star}</span>
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-yellow-400"
                                  style={{ width: `${star === 5 ? 80 : star === 4 ? 15 : 5}%` }}
                                />
                              </div>
                              <span className="text-sm text-muted-foreground w-12 text-right">
                                {star === 5 ? 205 : star === 4 ? 38 : 13}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Sample Review */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold">
                          JD
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">John Doe</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">Amazing product! Exceeded my expectations.</p>
                          <p className="text-xs text-muted-foreground">Verified Purchase • 2 days ago</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>

            <Separator className="my-6" />

            {/* Add to Cart Section */}
            <Card className="border-2 shadow-2xl bg-gradient-to-br from-white to-gray-50 sticky top-4">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <label className="text-base font-bold flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Quantity
                    </label>
                    <div className="flex items-center border-2 rounded-xl overflow-hidden shadow-md bg-white">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={decrementQuantity}
                        disabled={quantity <= 1}
                        className="h-12 w-12 rounded-none hover:bg-primary hover:text-white transition-all"
                      >
                        <Minus className="h-5 w-5" />
                      </Button>
                      <div className="px-6 py-3 font-black text-xl min-w-[80px] text-center border-x-2">
                        {quantity}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={incrementQuantity}
                        disabled={quantity >= product.stock}
                        className="h-12 w-12 rounded-none hover:bg-primary hover:text-white transition-all"
                      >
                        <Plus className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {product.stock > 0 && product.stock < 10 && (
                    <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 p-3 rounded-lg border border-orange-200">
                      <Zap className="h-4 w-4" />
                      <span className="font-medium">Hurry! Only {product.stock} items left in stock</span>
                    </div>
                  )}

                  <div className="p-6 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-xl border-2 border-primary/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-muted-foreground">Subtotal</span>
                      <span className="font-bold text-xl">${(product.price * quantity).toFixed(2)}</span>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg">Total Price:</span>
                      <span className="font-black text-3xl text-primary">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Button
                    className="w-full h-16 text-lg font-bold shadow-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] active:scale-[0.98]"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || addedToCart}
                  >
                    {addedToCart ? (
                      <>
                        <Check className="mr-2 h-6 w-6 animate-in zoom-in" />
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="mr-2 h-6 w-6" />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </>
                    )}
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Link href="/cart" className="block">
                      <Button variant="outline" className="w-full h-12 font-semibold border-2 hover:bg-gray-100 transition-all" size="lg">
                        <Box className="mr-2 h-5 w-5" />
                        View Cart
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="w-full h-12 font-semibold border-2 hover:bg-gray-100 transition-all"
                      size="lg"
                      onClick={handleToggleFavorite}
                    >
                      <Heart className={`mr-2 h-5 w-5 ${isFavorite ? 'fill-current text-red-500' : ''}`} />
                      {isFavorite ? 'Saved' : 'Save'}
                    </Button>
                  </div>

                  <div className="pt-4 border-t-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Shield className="h-4 w-4" />
                      <span>Secure checkout powered by Cryptomus</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Truck className="h-4 w-4" />
                      <span>Free shipping on orders over $100</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mb-16 animate-in fade-in slide-in-from-bottom duration-700">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4 text-sm px-4 py-2">
                <Star className="h-3.5 w-3.5 mr-1.5" />
                Recommended
              </Badge>
              <h2 className="text-4xl font-black mb-3 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-600 bg-clip-text text-transparent">
                You May Also Like
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Discover similar gaming products handpicked just for you
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, idx) => (
                <Link
                  key={relatedProduct.id}
                  href={`/products/${relatedProduct.id}`}
                  className="group animate-in fade-in slide-in-from-bottom duration-700"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <Card className="h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer border-2 overflow-hidden bg-gradient-to-br from-white to-gray-50">
                    <CardContent className="p-0">
                      <div className="aspect-square relative bg-gradient-to-br from-white via-gray-50 to-gray-100 overflow-hidden">
                        <img
                          src={relatedProduct.imageUrl}
                          alt={relatedProduct.name}
                          className="w-full h-full object-contain p-6 group-hover:scale-125 group-hover:rotate-3 transition-all duration-500"
                        />
                        {relatedProduct.stock < 10 && relatedProduct.stock > 0 && (
                          <Badge variant="warning" className="absolute top-3 right-3 text-xs shadow-lg backdrop-blur-sm">
                            <Zap className="h-3 w-3 mr-1" />
                            Low Stock
                          </Badge>
                        )}
                        {relatedProduct.stock === 0 && (
                          <Badge variant="destructive" className="absolute top-3 right-3 text-xs shadow-lg">
                            Sold Out
                          </Badge>
                        )}
                        {relatedProduct.stock >= 10 && (
                          <Badge variant="success" className="absolute top-3 right-3 text-xs shadow-lg backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                            <Check className="h-3 w-3 mr-1" />
                            Available
                          </Badge>
                        )}

                        {/* Quick view overlay */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="text-white text-sm font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            <Package className="h-4 w-4" />
                            View Details
                          </div>
                        </div>
                      </div>

                      <div className="p-5 space-y-3 bg-white">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="text-xs px-2 py-1">
                            {relatedProduct.category}
                          </Badge>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>

                        <h3 className="font-bold text-base line-clamp-2 min-h-[3rem] group-hover:text-primary transition-colors leading-tight">
                          {relatedProduct.name}
                        </h3>

                        <p className="text-muted-foreground text-xs line-clamp-2 min-h-[2.5rem] leading-relaxed">
                          {relatedProduct.description}
                        </p>

                        <Separator />

                        <div className="flex items-center justify-between pt-2">
                          <div>
                            <p className="text-xs text-muted-foreground mb-0.5">Price</p>
                            <span className="text-2xl font-black text-primary">
                              ${relatedProduct.price.toFixed(2)}
                            </span>
                          </div>
                          <Button
                            size="sm"
                            className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0 shadow-lg"
                          >
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            Add
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-16 text-center pb-16">
          <Link href="/">
            <Button
              variant="outline"
              size="lg"
              className="border-2 hover:bg-primary hover:text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl px-8 h-14 text-base font-semibold group"
            >
              <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              Back to All Products
              <Store className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>
          </Link>

          {/* Footer Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-3">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold mb-1">Secure Payments</h3>
              <p className="text-sm text-muted-foreground">Safe & encrypted transactions</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-3">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold mb-1">Fast Delivery</h3>
              <p className="text-sm text-muted-foreground">2-3 business days shipping</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-orange-100 mb-3">
                <RotateCcw className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-bold mb-1">Easy Returns</h3>
              <p className="text-sm text-muted-foreground">30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

