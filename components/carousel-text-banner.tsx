'use client'

import { useRouter } from "next/navigation";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import { Card, CardContent } from "./ui/card";
import Autoplay from "embla-carousel-autoplay"

export const dataCarouselTop = [
    {
        id: 1,
        title: "Envío en 24/48 h",
        description: "Como cliente VIP, tus envios llegan mas rapido. ¿Que esperas para unirte?",
        link: "#",
    },
    {
        id: 2,
        title: "Consgue hasta un -25%en compras superiores a $60",
        description: "-20% al gastar $100 o -30% al gastar $150, APLICA CODIGOS PROMOCIONALES.",
        link: "#",
    },
    {
        id: 3,
        title: "Devoluciones y entregas gratuitas",
        description: "Como cliente, tienes envios y devoluciones gratis.",
        link: "#",
    },
    {
        id: 4,
        title: "Comprar novedades",
        description: "Todas las novedades tiene 50% de descuento.",
        link: "#",
    },
]

const CarrouselTextBanner = () => {
    const router = useRouter()
    return (
        <div className="bg-gray-200 dark:bg-primary">
            <Carousel className="w-full max-w-4xl mx-auto"
            plugins={[
                Autoplay({
                    delay: 2500
                })
            ]}
            >
                <CarouselContent>
                {dataCarouselTop.map(({id, title, link, description}) =>(
                <CarouselItem key={id} onClick={() => router.push(link)} className="cursor-pointer">
                    <div>
                        <Card className="shadow-none border-none bg-transparent">
                            <CardContent className="flex flex-col justify-center p-2 items-center text-center">
                                <p className="sm:text-lg text-wrap dark:text-secondary">{title}</p>
                                <p className="text-xs sm:text-sm text-wrap dark:text-secondary">{description}</p>
                            </CardContent>
                        </Card>
                    </div>
                </CarouselItem>
                ))}
                </CarouselContent>
            </Carousel>
        </div>
    )
}

export default CarrouselTextBanner