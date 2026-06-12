import { BadgeCheck, Fingerprint, Mail, Phone, UserRound } from 'lucide-react';
import type { ProfileModel } from '../models/profile.model';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/shared/utils/classnames';

interface ProfileSummaryCardProps {
  profile: ProfileModel;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

const ProfileSummaryCard = ({
  profile,
  onRefresh,
  isRefreshing,
}: ProfileSummaryCardProps) => {
  const hasVerifiedEmail = Boolean(profile.emailVerifiedAt);

  return (
    <Card className="h-fit">
      <CardHeader className="flex flex-col gap-4 border-b border-border/60 pb-6">
        <div className="flex items-start gap-4">
          <Avatar className="size-16">
            <AvatarImage alt={profile.fullName} />
            <AvatarFallback className="text-lg font-semibold">
              {profile.avatarInitials}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col gap-2">
            <CardTitle className="text-2xl font-semibold">
              {profile.fullName}
            </CardTitle>
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <UserRound className="size-4" />
              <span className="font-medium">{profile.username}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {profile.roles.length > 0 ? (
                profile.roles.map((role) => (
                  <Badge key={role} variant="secondary" className="capitalize">
                    {role.replace('-', ' ')}
                  </Badge>
                ))
              ) : (
                <Badge variant="outline">No role</Badge>
              )}
            </div>
          </div>
        </div>
        {onRefresh && (
          <Button
            onClick={onRefresh}
            variant="outline"
            size="sm"
            className="self-start"
            disabled={isRefreshing}
          >
            {isRefreshing ? 'Refreshing...' : 'Refresh profile'}
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-6 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <Mail className="size-4 text-muted-foreground" />
          <span className="font-medium text-foreground">{profile.email}</span>
          <div className="flex items-center gap-1 text-xs">
            <BadgeCheck
              className={cn(
                'h-3.5 w-3.5',
                hasVerifiedEmail ? 'text-emerald-500' : 'text-muted-foreground',
              )}
            />
            <span
              className={cn(
                'font-medium uppercase',
                hasVerifiedEmail ? 'text-emerald-600' : 'text-muted-foreground',
              )}
            >
              {hasVerifiedEmail ? 'Verified' : 'Pending'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="size-4 text-muted-foreground" />
          <span className="text-foreground">
            {profile.mobileNumber || 'No phone number'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Fingerprint className="size-4 text-muted-foreground" />
          <span className="text-foreground">
            National Code: {profile.nationalCode || 'Not provided'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileSummaryCard;
