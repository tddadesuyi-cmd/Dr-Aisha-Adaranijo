import Image from "next/image";
import { UserRound } from "lucide-react";
import { profilePhoto } from "@/data/profile";
import ResearchBackdrop from "@/components/research-backdrop";

export default function ProfilePhoto() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-line bg-warm shadow-sm">
      {profilePhoto.configured ? (
        <Image
          src={profilePhoto.src}
          alt={profilePhoto.alt}
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
          <ResearchBackdrop />
          <div className="relative flex flex-col items-center gap-4 px-8">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-line bg-white text-teal">
              <UserRound className="h-9 w-9" aria-hidden="true" />
            </span>
            <div>
              <p className="font-serif text-lg font-medium text-navy">Professional Photograph</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Replace with Dr. Adaranijo’s official photograph by adding an image and enabling it in
                <code className="mx-1 rounded bg-line/50 px-1.5 py-0.5 text-[0.7rem]">src/data/profile.ts</code>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
