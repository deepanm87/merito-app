import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import PeepsClient from "@/components/team/PeepsClient"
import { peeps } from "@/lib/contents"

const peepElements = peeps.map( peep => (
  <PeepsClient 
    key={peep.id}
    peep={peep}
  />
))

export default function Team() {
  return (
    <Card className="w-full mx-auto border-purple-200 shadow-lg xl:scale-105 mt-5 mb-5">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-purple-600 to-pinnk-600 bg-clip-text text-transparent">
          Our Team
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {peepElements}
      </CardContent>
    </Card>
  )
}