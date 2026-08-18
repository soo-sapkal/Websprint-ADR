"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Plus,
  Search,
  Tag,
  MessageCircle,
  Sparkles,
  IndianRupee,
  CheckCircle,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { INITIAL_MARKETPLACE, MarketplaceItem } from "@/lib/constants";
import { getMarketplaceItems, createMarketplaceItem } from "@/lib/supabase-service";

export default function ExchangePage() {
  const [items, setItems] = useState<MarketplaceItem[]>(INITIAL_MARKETPLACE);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dialogOpen, setDialogOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<MarketplaceItem["category"]>("Books & Notes");
  const [condition, setCondition] = useState<MarketplaceItem["condition"]>("Good");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const categories = [
    "All",
    "Books & Notes",
    "Drawing & Drafting",
    "Calculators & Electronics",
    "Hardware & Dev Boards",
    "Hostel & Cycles",
    "Other",
  ];

  useEffect(() => {
    getMarketplaceItems().then(setItems);
  }, []);

  const handleCreateListing = async () => {
    if (!title.trim() || !price) return;
    const newItem = await createMarketplaceItem({
      itemname: title.trim(),
      price: Number(price),
      category,
      condition,
      description,
      image_url: imageUrl.trim() || undefined,
    });

    setItems((prev) => [newItem, ...prev]);
    setDialogOpen(false);
    setTitle("");
    setPrice("");
    setDescription("");
    setImageUrl("");
  };

  const filteredItems = items.filter((item) => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.itemname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.seller_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="size-4" /> PCCOE Student Marketplace
          </div>
          <h1 className="text-3xl font-extrabold font-heading tracking-tight mt-1">
            Exchange & Campus Shop
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Buy, sell, and hand down textbooks, mini drafters, scientific calculators, and electronics directly with peers.
          </p>
        </div>

        <Button onClick={() => setDialogOpen(true)} className="gap-2 font-semibold shadow-md">
          <Plus className="size-4" /> Sell an Item
        </Button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search drafters, Casio fx-991EX, books, Raspberry Pi, Arduino..."
            className="pl-9 text-sm"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === c
                  ? "bg-primary text-primary-foreground shadow-sm glow-primary"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="border border-border/80 bg-card rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Product Image */}
              <div className="relative h-44 w-full bg-muted overflow-hidden">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.itemname}
                    className="size-full object-cover transition-transform hover:scale-105 duration-300"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center text-muted-foreground">
                    <ShoppingBag className="size-12 opacity-30" />
                  </div>
                )}
                <span className="absolute top-2.5 right-2.5 rounded-full bg-background/90 backdrop-blur-md px-2.5 py-0.5 text-xs font-bold text-foreground border shadow-sm">
                  {item.condition}
                </span>
              </div>

              <CardContent className="p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wide">
                    {item.category}
                  </span>
                  <span className="text-[10px] text-muted-foreground">{item.created_at}</span>
                </div>

                <h3 className="font-bold text-base text-foreground leading-snug line-clamp-1">
                  {item.itemname}
                </h3>

                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-2 mt-1">
                  <div className="text-lg font-black font-heading text-emerald-600 dark:text-emerald-400 flex items-center">
                    ₹{item.price}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    By <strong className="text-foreground">{item.seller_name}</strong>
                  </span>
                </div>
              </CardContent>
            </div>

            <div className="p-4 pt-0">
              <Link href="/connect" className="w-full">
                <Button variant="outline" size="sm" className="w-full gap-2 text-xs font-semibold">
                  <MessageCircle className="size-3.5 text-primary" /> Contact Seller on Connect
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Post New Item Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg p-6 bg-card border border-border rounded-2xl shadow-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold font-heading">
              Sell or Donate Item
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-2">
            <div>
              <label className="text-xs font-semibold text-muted-foreground">Item Title</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Omega Mini Drafter with Sheet Holder"
                className="mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground">Price (₹ INR)</label>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 450 (0 for free/donation)"
                  className="mt-1"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground">Condition</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as MarketplaceItem["condition"])}
                  className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                >
                  <option value="Brand New">Brand New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as MarketplaceItem["category"])}
                className="mt-1 flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
              >
                <option value="Books & Notes">Books & Notes</option>
                <option value="Drawing & Drafting">Drawing & Drafting</option>
                <option value="Calculators & Electronics">Calculators & Electronics</option>
                <option value="Hardware & Dev Boards">Hardware & Dev Boards</option>
                <option value="Hostel & Cycles">Hostel & Cycles</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Image URL (Optional)</label>
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-muted-foreground">Description & Contact notes</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention condition, semester used, pickup point on campus (e.g. Canteen)..."
                className="mt-1 min-h-[80px]"
              />
            </div>

            <Button onClick={handleCreateListing} className="w-full mt-4 font-semibold">
              Publish Marketplace Listing
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
