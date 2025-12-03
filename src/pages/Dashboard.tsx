import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { BookOpen, ShoppingCart, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  rating?: number;
}

const Dashboard = () => {
  const [myLibrary, setMyLibrary] = useState<Book[]>([
    { id: "1", title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 12.99, rating: 5 },
  ]);

  const [wishlist, setWishlist] = useState<Book[]>([
    { id: "2", title: "1984", author: "George Orwell", price: 14.99 },
  ]);

  const [cart, setCart] = useState<Book[]>([]);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    price: "",
  });

  const handleAddToLibrary = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBook.title && newBook.author && newBook.price) {
      const book: Book = {
        id: Date.now().toString(),
        title: newBook.title,
        author: newBook.author,
        price: parseFloat(newBook.price),
      };
      setMyLibrary([...myLibrary, book]);
      setNewBook({ title: "", author: "", price: "" });
      toast.success("Book added to your library!");
    }
  };

  const handleAddToWishlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (newBook.title && newBook.author && newBook.price) {
      const book: Book = {
        id: Date.now().toString(),
        title: newBook.title,
        author: newBook.author,
        price: parseFloat(newBook.price),
      };
      setWishlist([...wishlist, book]);
      setNewBook({ title: "", author: "", price: "" });
      toast.success("Book added to your wishlist!");
    }
  };

  const handleAddToCart = (book: Book) => {
    setCart([...cart, book]);
    toast.success(`${book.title} added to cart!`);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(cart.filter((book) => book.id !== id));
    toast.success("Book removed from cart");
  };

  const calculateTotal = () => {
    return cart.reduce((total, book) => total + book.price, 0).toFixed(2);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">
            My{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              BookHaven
            </span>{" "}
            Dashboard
          </h1>

          <Tabs defaultValue="library" className="space-y-8">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="library">
                <BookOpen className="h-4 w-4 mr-2" />
                My Library
              </TabsTrigger>
              <TabsTrigger value="wishlist">
                <Star className="h-4 w-4 mr-2" />
                Wishlist
              </TabsTrigger>
              <TabsTrigger value="cart">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart ({cart.length})
              </TabsTrigger>
            </TabsList>

            {/* My Library Tab */}
            <TabsContent value="library" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Book to Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddToLibrary} className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="library-title">Book Title</Label>
                        <Input
                          id="library-title"
                          placeholder="e.g., To Kill a Mockingbird"
                          value={newBook.title}
                          onChange={(e) =>
                            setNewBook({ ...newBook, title: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="library-author">Author</Label>
                        <Input
                          id="library-author"
                          placeholder="e.g., Harper Lee"
                          value={newBook.author}
                          onChange={(e) =>
                            setNewBook({ ...newBook, author: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="library-price">Price ($)</Label>
                        <Input
                          id="library-price"
                          type="number"
                          step="0.01"
                          placeholder="e.g., 15.99"
                          value={newBook.price}
                          onChange={(e) =>
                            setNewBook({ ...newBook, price: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button type="submit">Add to Library</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-4">
                {myLibrary.map((book) => (
                  <Card key={book.id}>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold text-lg">{book.title}</h3>
                      <p className="text-muted-foreground">by {book.author}</p>
                      <p className="text-primary font-medium mt-2">${book.price}</p>
                      {book.rating && (
                        <div className="flex items-center mt-2">
                          {[...Array(book.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                          ))}
                        </div>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={() => handleAddToCart(book)}
                      >
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Wishlist Tab */}
            <TabsContent value="wishlist" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add to Wishlist</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddToWishlist} className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="wishlist-title">Book Title</Label>
                        <Input
                          id="wishlist-title"
                          placeholder="e.g., Pride and Prejudice"
                          value={newBook.title}
                          onChange={(e) =>
                            setNewBook({ ...newBook, title: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="wishlist-author">Author</Label>
                        <Input
                          id="wishlist-author"
                          placeholder="e.g., Jane Austen"
                          value={newBook.author}
                          onChange={(e) =>
                            setNewBook({ ...newBook, author: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="wishlist-price">Price ($)</Label>
                        <Input
                          id="wishlist-price"
                          type="number"
                          step="0.01"
                          placeholder="e.g., 13.99"
                          value={newBook.price}
                          onChange={(e) =>
                            setNewBook({ ...newBook, price: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button type="submit">Add to Wishlist</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-4">
                {wishlist.map((book) => (
                  <Card key={book.id}>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold text-lg">{book.title}</h3>
                      <p className="text-muted-foreground">by {book.author}</p>
                      <p className="text-primary font-medium mt-2">${book.price}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4"
                        onClick={() => handleAddToCart(book)}
                      >
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Shopping Cart Tab */}
            <TabsContent value="cart" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Shopping Cart</CardTitle>
                </CardHeader>
                <CardContent>
                  {cart.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      Your cart is empty. Add some books to get started!
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((book) => (
                        <div
                          key={book.id}
                          className="flex items-center justify-between border-b pb-4"
                        >
                          <div>
                            <h4 className="font-medium">{book.title}</h4>
                            <p className="text-sm text-muted-foreground">{book.author}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-medium">${book.price}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveFromCart(book.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      <div className="pt-4 border-t">
                        <div className="flex justify-between items-center text-lg font-semibold">
                          <span>Total:</span>
                          <span className="text-primary">${calculateTotal()}</span>
                        </div>
                        <Button className="w-full mt-4" size="lg">
                          Proceed to Checkout
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
