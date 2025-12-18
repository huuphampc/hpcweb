import Image from "next/image";
import { ShoppingCart, Eye, Cpu, Layers } from "lucide-react"; // Icon mặc định của shadcn

// Import các component shadcn đã cài ở Bước 0
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// 1. Giả lập dữ liệu sản phẩm PC (Thường sẽ lấy từ API/Database)
const products = [
  {
    id: "vga-01",
    name: "NVIDIA GeForce RTX 4090 Founder Edition",
    category: "VGA",
    price: "45.990.000đ",
    image: "https://placehold.co/600x400/1a1a1a/ffffff?text=RTX+4090+FE", // Ảnh placeholder
    specs: ["24GB GDDR6X", "DLSS 3.0", "Ray Tracing Gen 3"],
    tag: "Flagship",
    tagColor: "default", // Dùng màu mặc định của shadcn (đen/trắng)
  },
  {
    id: "case-01",
    name: "HYTE Y60 Mid-Tower Case - Snow White",
    category: "Case",
    price: "4.890.000đ",
    image: "https://placehold.co/600x400/ffffff/000000?text=HYTE+Y60+White",
    specs: ["ATX Support", "3 Slot GPU Vertical", "Panoramic Glass"],
    tag: "Best Seller",
    tagColor: "secondary", // Màu xám nhẹ
  },
  {
    id: "cpu-01",
    name: "Intel Core i9-14900K Processor",
    category: "CPU",
    price: "15.200.000đ",
    image: "https://placehold.co/600x400/00549f/ffffff?text=i9-14900K",
    specs: ["24 Cores (8P+16E)", "Max Turbo 6.0 GHz", "LGA1700"],
    tag: "New Arrival",
    tagColor: "destructive", // Màu đỏ nổi bật
  },
  {
    id: "vga-02",
    name: "ASUS ROG Strix RTX 4070 Ti Super OC",
    category: "VGA",
    price: "26.500.000đ",
    image: "https://placehold.co/600x400/222222/ff0000?text=ROG+4070Ti+Super",
    specs: ["16GB GDDR6X", "Axial-tech Fans", "Aura Sync RGB"],
    tag: null, // Không có tag
  },
];

// 2. Component hiển thị 1 thẻ sản phẩm (Có thể tách ra file riêng)
function ProductCard({ product }: { product: any }) {
  return (
    <Card className="group relative overflow-hidden border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Phần Ảnh & Badge */}
      <div className="relative h-56 w-full bg-zinc-100 dark:bg-zinc-900 overflow-hidden flex items-center justify-center p-4">
        {product.tag && (
          <Badge
            variant={product.tagColor as any}
            className="absolute top-3 left-3 z-10 font-semibold shadow-sm"
          >
            {product.tag}
          </Badge>
        )}
        {/* Hiệu ứng hover zoom ảnh nhẹ */}
        <div className="relative h-full w-full group-hover:scale-105 transition-transform duration-500">
          {/* Sử dụng Next Image để tối ưu. Cần cấu hình domain trong next.config.mjs nếu dùng ảnh ngoài */}
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain drop-shadow-xl"
          />
        </div>
      </div>

      {/* Phần Thông tin */}
      <CardHeader className="p-4 pb-2 space-y-1">
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs text-zinc-500 dark:text-zinc-400 font-normal">
            {product.category === 'VGA' ? <Layers className="w-3 h-3 mr-1" /> : <Cpu className="w-3 h-3 mr-1" />}
            {product.category}
          </Badge>
        </div>
        <CardTitle className="text-lg font-bold line-clamp-2 leading-tight h-14 flex items-center">
          {product.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4 pt-2 space-y-3">
        {/* List thông số kỹ thuật gọn gàng */}
        <div className="flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          {product.specs.map((spec: string, index: number) => (
            <span key={index} className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md font-medium flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-400 mr-1.5"></div>
              {spec}
            </span>
          ))}
        </div>

        <Separator className="my-2" />

        <div className="font-bold text-xl text-blue-600 dark:text-blue-400">
          {product.price}
        </div>
      </CardContent>

      {/* Phần Nút bấm action */}
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button className="w-full font-semibold gap-2" size="sm">
          <ShoppingCart className="w-4 h-4" /> Thêm vào giỏ
        </Button>
        <Button variant="outline" size="icon" className="shrink-0">
          <Eye className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}


// 3. Trang chính
export default function Home() {
  return (

    <main className="min-h-screen flex items-center justify-center">
      <h1 className="text-6xl font-extrabold">
        COMING SOON
      </h1>
    </main>


    // <main className="min-h-screen bg-zinc-50 dark:bg-zinc-900 py-12">
    //   <div className="container mx-auto px-4 max-w-6xl">

    //     {/* Tiêu đề Section */}
    //     <div className="mb-8 flex items-center justify-between">
    //       <div>
    //         <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
    //           Linh Kiện Nổi Bật
    //         </h1>
    //         <p className="text-zinc-500 dark:text-zinc-400 mt-2">
    //           Những mảnh ghép mạnh mẽ nhất cho bộ PC trong mơ của bạn.
    //         </p>
    //       </div>
    //       <Button variant="ghost">Xem tất cả &rarr;</Button>
    //     </div>


    //     {/* Grid sản phẩm: Responsive từ 1 cột -> 2 -> 3 -> 4 cột */}
    //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    //       {products.map((product) => (
    //         <ProductCard key={product.id} product={product} />
    //       ))}
    //     </div>

    //   </div>
    // </main>
  );
}
