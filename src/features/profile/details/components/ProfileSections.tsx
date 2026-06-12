import type { ProfileSection } from '../models/profile.model';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/shared/utils/classnames';

interface ProfileSectionsProps {
  sections: Array<ProfileSection>;
}

const ProfileSections = ({ sections }: ProfileSectionsProps) => {
  if (sections.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4">
      {sections.map((section) => (
        <Card key={section.title} className="h-fit">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">
              {section.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            {section.items.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase text-muted-foreground">
                  {item.label}
                </span>
                <span
                  className={cn(
                    'font-medium tracking-tight text-foreground',
                    item.muted && 'text-muted-foreground',
                  )}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ProfileSections;
