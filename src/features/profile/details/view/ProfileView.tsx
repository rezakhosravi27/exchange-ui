import { RotateCw } from 'lucide-react';
import ProfileSections from '../components/ProfileSections';
import ProfileSkeleton from '../components/ProfileSkeleton';
import ProfileSummaryCard from '../components/ProfileSummaryCard';
import profileViewModel from '../view-models/profileViewModel';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

const ProfileView = () => {
  const { profileQuery, profile, sections } = profileViewModel();

  if (profileQuery.isPending || profileQuery.isLoading) {
    return <ProfileSkeleton />;
  }

  if (profileQuery.isError) {
    const message =
      profileQuery.error instanceof Error
        ? profileQuery.error.message
        : 'Unable to load profile.';

    return (
      <Alert variant="destructive" className="flex flex-col gap-4">
        <div>
          <AlertTitle>Failed to load profile</AlertTitle>
          <AlertDescription>{message}</AlertDescription>
        </div>
        <Button
          onClick={() => profileQuery.refetch()}
          variant="outline"
          className="w-fit"
          size="sm"
        >
          <RotateCw className="mr-2 size-4" />
          Try again
        </Button>
      </Alert>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <ProfileSections sections={sections} />
      <ProfileSummaryCard
        profile={profile}
        onRefresh={() => profileQuery.refetch()}
        isRefreshing={profileQuery.isRefetching}
      />
    </div>
  );
};

export default ProfileView;
