import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown } from "lucide-react";
import Stars from "./Stars";

export default function CardItem({ item }) {
  return (
    <Card className="overflow-hidden rounded-2xl shadow-sm">
      <div className="relative aspect-[3/2]">
        <img src={item.image} alt={item.title} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute top-2 left-2 flex gap-2">
          <Badge variant="secondary">{item.category}</Badge>
        </div>
      </div>
      <CardHeader className="space-y-1">
        <h3 className="font-semibold text-lg leading-tight line-clamp-1">{item.title}</h3>
        <div className="flex items-center justify-between">
          <Stars value={item.rating} />
          <span className="text-sm font-medium">${item.price.toFixed(2)}</span>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button className="flex-1">Ver detalle</Button>
        <Button variant="secondary" className="gap-1">
          Más <ChevronDown className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}