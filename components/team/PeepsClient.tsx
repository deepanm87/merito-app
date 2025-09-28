import type { Peep } from "@/types"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

export default function PeepsClient({ peep }: { peep: Peep }) {
  <Card className="overflow-hidden h-full border-2 hover:border-purple-300 transition-colors">
    <div className="relative aspect-[4/3] w-full">
      <Image
        src={peep.image}
        alt={peep.title}
        fill
        className="object-contain"
        priority 
      />
    </div>
    <CardContent className="px-4">
      <h3 className="text-xl text-center font-bold mb-2 font-japanese">
        {peep.title}
      </h3>
    </CardContent>
  </Card>
}
