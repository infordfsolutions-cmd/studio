import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { badges, user } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function BadgesGrid() {
    const userBadges = badges.slice(0, 3); // Mock: user has first 3 badges
    
  return (
    <Card>
        <CardHeader>
            <CardTitle>Your Badge Collection</CardTitle>
            <CardDescription>You've earned {userBadges.length} out of {badges.length} badges. Keep it up!</CardDescription>
        </CardHeader>
        <CardContent>
            <TooltipProvider>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                    {badges.map(badge => {
                        const earned = userBadges.some(b => b.id === badge.id);
                        const image = PlaceHolderImages.find(p => p.id === badge.iconUrl);
                        return (
                            <Tooltip key={badge.id}>
                                <TooltipTrigger>
                                    <div className={`flex flex-col items-center gap-2 p-2 rounded-lg ${earned ? '' : 'opacity-30'}`}>
                                        {image && <Image src={image.imageUrl} alt={badge.name} width={80} height={80} className="rounded-full" data-ai-hint={image.imageHint} />}
                                        <p className="text-xs font-medium text-center">{badge.name}</p>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="font-semibold">{badge.name}</p>
                                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                                    {!earned && <p className="text-xs text-accent mt-1">Not yet earned</p>}
                                </TooltipContent>
                            </Tooltip>
                        )
                    })}
                </div>
            </TooltipProvider>
        </CardContent>
    </Card>
  );
}
