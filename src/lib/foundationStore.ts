import { COMMUNITY_STORIES, type CommunityStory, type ProgramCategory } from '@/data/foundationData';

export interface DonationRecord {
  id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  frequency: 'once' | 'monthly';
  programFocus: string;
  receiptNo: string;
  createdAt: string;
}

export interface VolunteerRecord {
  id: string;
  name: string;
  email: string;
  city: string;
  interest: string;
  availability: string;
  createdAt: string;
}

export interface PartnerInquiry {
  id: string;
  organization: string;
  contactName: string;
  email: string;
  partnershipType: string;
  message: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

const KEYS = {
  donations: 'divyaswapn_donations_v1',
  volunteers: 'divyaswapn_volunteers_v1',
  partners: 'divyaswapn_partners_v1',
  contacts: 'divyaswapn_contacts_v1',
  stories: 'divyaswapn_custom_stories_v1',
  eventRsvps: 'divyaswapn_event_rsvps_v1',
  savedGallery: 'divyaswapn_saved_gallery_v1',
};

export interface EventRsvpRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  role: string;
  passCode: string;
  createdAt: string;
}

function readStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function loadDonations(): DonationRecord[] {
  return readStorage<DonationRecord>(KEYS.donations, []);
}

export function saveDonation(entry: Omit<DonationRecord, 'id' | 'receiptNo' | 'createdAt'>): DonationRecord {
  const existing = loadDonations();
  const record: DonationRecord = {
    ...entry,
    id: `don-${Date.now()}`,
    receiptNo: `DSF-80G-${String(1042 + existing.length).padStart(4, '0')}`,
    createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
  };
  writeStorage(KEYS.donations, [record, ...existing]);
  return record;
}

export function loadVolunteers(): VolunteerRecord[] {
  return readStorage<VolunteerRecord>(KEYS.volunteers, []);
}

export function saveVolunteer(entry: Omit<VolunteerRecord, 'id' | 'createdAt'>): VolunteerRecord {
  const existing = loadVolunteers();
  const record: VolunteerRecord = {
    ...entry,
    id: `vol-${Date.now()}`,
    createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
  };
  writeStorage(KEYS.volunteers, [record, ...existing]);
  return record;
}

export function loadPartnerInquiries(): PartnerInquiry[] {
  return readStorage<PartnerInquiry>(KEYS.partners, []);
}

export function savePartnerInquiry(entry: Omit<PartnerInquiry, 'id' | 'createdAt'>): PartnerInquiry {
  const existing = loadPartnerInquiries();
  const record: PartnerInquiry = {
    ...entry,
    id: `ptr-${Date.now()}`,
    createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
  };
  writeStorage(KEYS.partners, [record, ...existing]);
  return record;
}

export function loadContacts(): ContactSubmission[] {
  return readStorage<ContactSubmission>(KEYS.contacts, []);
}

export function saveContact(entry: Omit<ContactSubmission, 'id' | 'createdAt'>): ContactSubmission {
  const existing = loadContacts();
  const record: ContactSubmission = {
    ...entry,
    id: `msg-${Date.now()}`,
    createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
  };
  writeStorage(KEYS.contacts, [record, ...existing]);
  return record;
}

export function loadAllStories(): CommunityStory[] {
  const custom = readStorage<CommunityStory>(KEYS.stories, []);
  return [...custom, ...COMMUNITY_STORIES];
}

export function saveCustomStory(entry: {
  name: string;
  role: string;
  location: string;
  category: ProgramCategory;
  quote: string;
}): CommunityStory[] {
  const custom = readStorage<CommunityStory>(KEYS.stories, []);
  const next: CommunityStory = {
    id: `story-${Date.now()}`,
    ...entry,
    image: '/images/program-community.jpg',
  };
  const updatedCustom = [next, ...custom];
  writeStorage(KEYS.stories, updatedCustom);
  return [...updatedCustom, ...COMMUNITY_STORIES];
}

export function loadEventRsvps(): EventRsvpRecord[] {
  return readStorage<EventRsvpRecord>(KEYS.eventRsvps, []);
}

export function saveEventRsvp(entry: {
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  role: string;
}): EventRsvpRecord {
  const existing = loadEventRsvps();
  const record: EventRsvpRecord = {
    ...entry,
    id: `rsvp-${Date.now()}`,
    passCode: `DSF-EVT-${String(201 + existing.length).padStart(3, '0')}`,
    createdAt: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  };
  writeStorage(KEYS.eventRsvps, [record, ...existing]);
  return record;
}

export function loadSavedGalleryIds(): string[] {
  return readStorage<string>(KEYS.savedGallery, []);
}

export function toggleSavedGalleryId(itemId: string): string[] {
  const existing = loadSavedGalleryIds();
  const next = existing.includes(itemId)
    ? existing.filter((id) => id !== itemId)
    : [...existing, itemId];
  writeStorage(KEYS.savedGallery, next);
  return next;
}
