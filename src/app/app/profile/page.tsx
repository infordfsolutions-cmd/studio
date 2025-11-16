import { ProfileHeader } from "@/components/profile/profile-header";
import { SavedCourses } from "@/components/profile/saved-courses";
import { Settings } from "@/components/profile/settings";

export default function ProfilePage() {
    return (
        <div className="space-y-8">
            <ProfileHeader />
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <SavedCourses />
                </div>
                <div>
                    <Settings />
                </div>
            </div>
        </div>
    )
}
