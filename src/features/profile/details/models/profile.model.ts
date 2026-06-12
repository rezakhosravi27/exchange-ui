import type { ProfileType } from '../types/profile.type';
import type { UserRole } from '@/shared/types/userRoles.type';

export type ProfileModel = {
  id: number;
  fullName: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  mobileNumber: string;
  nationalCode: string;
  roles: Array<UserRole>;
  createdAt: string;
  updatedAt: string;
  emailVerifiedAt: string | null;
  deletedAt: string | null;
  avatarInitials: string;
};

export type ProfileSectionItem = {
  label: string;
  value: string;
  muted?: boolean;
};

export type ProfileSection = {
  title: string;
  items: Array<ProfileSectionItem>;
};

const buildInitials = (firstName?: string, lastName?: string, username?: string) => {
  const initials = `${firstName?.[0] ?? ''}${lastName?.[0] ?? ''}`
    .trim()
    .toUpperCase();

  if (initials.length > 0) {
    return initials;
  }

  return (username ?? '')
    .slice(0, 2)
    .toUpperCase();
};

export const mapProfileToModel = (profile: ProfileType): ProfileModel => {
  const fullName = `${profile.first_name ?? ''} ${profile.last_name ?? ''}`
    .trim()
    .replace(/\s+/g, ' ');

  return {
    id: profile.id,
    firstName: profile.first_name,
    lastName: profile.last_name,
    fullName: fullName.length > 0 ? fullName : profile.username,
    username: profile.username,
    email: profile.email,
    mobileNumber: profile.mobile_number,
    nationalCode: profile.national_code,
    roles: profile.role ?? [],
    createdAt: profile.created_at,
    updatedAt: profile.updated_at,
    emailVerifiedAt: profile.email_verified_at ?? null,
    deletedAt: profile.deleted_at ?? null,
    avatarInitials: buildInitials(
      profile.first_name,
      profile.last_name,
      profile.username,
    ),
  };
};

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const formatDate = (value: string | null) => {
  if (!value) return 'N/A';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return dateFormatter.format(date);
};

export const buildProfileSections = (
  profile: ProfileModel,
): Array<ProfileSection> => {
  const sections: Array<ProfileSection> = [
    {
      title: 'Account Details',
      items: [
        { label: 'Username', value: profile.username },
        { label: 'Email', value: profile.email },
        { label: 'Mobile Number', value: profile.mobileNumber || 'N/A' },
        { label: 'National Code', value: profile.nationalCode || 'N/A' },
      ],
    },
    {
      title: 'Lifecycle',
      items: [
        { label: 'Created At', value: formatDate(profile.createdAt) },
        { label: 'Updated At', value: formatDate(profile.updatedAt) },
        {
          label: 'Email Verified',
          value: formatDate(profile.emailVerifiedAt),
          muted: !profile.emailVerifiedAt,
        },
      ],
    },
  ];

  if (profile.deletedAt) {
    sections[1].items.push({
      label: 'Deleted At',
      value: formatDate(profile.deletedAt),
      muted: false,
    });
  }

  return sections;
};
