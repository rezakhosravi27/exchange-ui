import { useMemo } from 'react';
import { buildProfileSections } from '../models/profile.model';
import { useProfile } from '../services/getProfile';

const profileViewModel = () => {
  const profileQuery = useProfile();

  const sections = useMemo(() => {
    if (!profileQuery.data) return [];

    return buildProfileSections(profileQuery.data);
  }, [profileQuery.data]);

  return {
    profileQuery,
    profile: profileQuery.data,
    sections,
  };
};

export default profileViewModel;
