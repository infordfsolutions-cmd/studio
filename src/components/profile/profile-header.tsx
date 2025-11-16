import Image from "next/image";
import { user } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import { Flame, Star, CheckCircle } from "lucide-react";

export function ProfileHeader() {
    const avatar = PlaceHolderImages.find(p => p.id === user.avatarUrl);
    
    return (
        <div className="flex flex-col md:flex-row items-center gap-6">
            {avatar && (
                <div className="relative">
                    <Image 
                        src={avatar.imageUrl} 
                        alt={user.name} 
                        width={128} 
                        height={128} 
                        className="rounded-full"
                        data-ai-hint={avatar.imageHint}
                    />
                    <Button size="icon" className="absolute bottom-0 right-0 rounded-full h-8 w-8 border-2 border-background">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L14.732 3.732z"></path></svg>
                    </Button>
                </div>
            )}
            <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold">{user.name}</h1>
                <p className="text-muted-foreground">{user.email}</p>
                <div className="flex justify-center md:justify-start items-center gap-6 mt-4 text-sm">
                    <div className="flex items-center gap-2">
                        <Flame className="h-5 w-5 text-orange-500" />
                        <div>
                            <p className="font-bold">{user.streak}</p>
                            <p className="text-muted-foreground">Streak</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 text-yellow-400" />
                        <div>
                            <p className="font-bold">{user.xp.toLocaleString()}</p>
                            <p className="text-muted-foreground">XP</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <div>
                            <p className="font-bold">{user.completedLessons.length}</p>
                            <p className="text-muted-foreground">Lessons</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
